registerDocument("/application/i18n", {
  ko: `<p><code>@nestjs/i18n</code>은 Nest 애플리케이션이 다시 전송하는 것을 번역합니다 (응답, 오류, 유효성 메시지, GraphQL 필드) 각 요청의 언어.</p>
<p>고양이 음식과 공급을위한 온라인 상점은 미국, 폴란드 및 독일에서 고객에게 판매하고 있으며 주문 API는 자신의 언어로 각 질문에 응답해야 합니다. 이 튜토리얼에서는 주문 확인 (정확한 폴란드어 복수), 오류 메시지, 유효성 메시지 (<code>class-validator</code> 또는 Zod에서) 및 GraphQL 필드에서 번역할 수 있습니다. 각 지역별로 가격과 날짜를 지정할 수 있습니다.</p>
<p>패키지는 요청에 따라 한 번 로컬를 해결하고 <code>AsyncLocalStorage</code> 저장소에 보관합니다. 서비스, 예외, 파이프 및 GraphQL 필드 해결자는 요청 객체에 액세스하지 않고 번역, 모든 프로바이더는 단일 톤을 유지합니다. Express 및 Fastify와 같은 작업을 수행하며 microservices 및 WebSocket Gateways에서도 작동합니다.</p>
<h2 id="installation">설치</h2>
<p>이 튜토리얼은 영어, 폴란드어, 독일어로 고객을 봉사하는 저장소의 주문 API를 확장합니다. 주문은 일반 객체가 메모리에 보관됩니다. 예 씨앗 순서 #1001: 연어 곱플의 두 가방과 거꾸로 묶는 벌레의 세 팩, 총 $97.95. 9 월 14 일, 2026 년에 배치 된 이후 배송되었습니다.</p>
<p>패키지 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/i18n</code></pre>
<p>JSON 파일에서 입력한 첫번째 섹션을 derives로 <code>resolveJsonModule</code>을 <code>tsconfig.json</code>로 활성화합니다.</p>
<h2 id="add-catalogs-and-register-the-module">카탈로그를 추가하고 모듈을 등록합니다.</h2>
<p>JSON 파일에 살고있는 번역, locale 당 하나의 디렉터리. 각 파일은 파일 이름을 지정하는 네임스페이스가되므로 <code>notFound</code> 메시지는 <code>orders.json</code> 키 <code>orders.notFound</code>가 있습니다.</p>
<pre data-lang="text"><code>src
├── i18n
│   ├── de
│   │   ├── orders.json
│   │   └── validation.json
│   ├── en
│   │   ├── orders.json
│   │   └── validation.json
│   ├── pl
│   │   ├── orders.json
│   │   └── validation.json
│   └── translations.ts
├── orders
└── app.module.ts</code></pre>
<p>주문에 대한 영어 카탈로그입니다. curly braces의 Words는 위주인이며, 번역할 때 전달되는 인수로부터 채워집니다. <code>items</code>은 주문 확인을 설명하는 복수 메시지입니다. <a href="#/application/i18n#translate-order-confirmations">↗ Translate order confirmations</a></p>
<pre data-lang='json title="src/i18n/en/orders.json"'><code>{
  "items": {
    "one": "{count} item",
    "other": "{count} items"
  },
  "confirmed": "Thank you! Order #{id} is confirmed: {items}.",
  "notFound": "Order #{id} was not found.",
  "invalidId": "The order number must be a whole number.",
  "unknownProduct": "Product {id} is not in our catalog.",
  "tooManyItems": {
    "one": "{path} must not exceed {count} item per product",
    "other": "{path} must not exceed {count} items per product"
  },
  "unsupportedCountry": "We only ship to the United States, Poland and Germany.",
  "status": {
    "pending": "Awaiting payment",
    "paid": "Paid",
    "shipped": "Shipped"
  }
}</code></pre>
<p>TypeScript 컴파일러는 JSON 파일을 <code>dist</code>로 복사하지 않습니다. <code>nest-cli.json</code>의 자산에 추가하십시오. <a href="#/cli/monorepo#assets">↗ assets</a></p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "assets": ["i18n/**/*.json"],
    "watchAssets": true
  }
}</code></pre>
<p>이제 루트 모듈에서 <code>I18nModule</code>을 등록하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import {
  AcceptLanguageLocaleResolver,
  HeaderLocaleResolver,
  I18nModule,
  JsonI18nLoader,
  QueryLocaleResolver,
} from '@nestjs/i18n';
import { join } from 'node:path';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    I18nModule.forRoot({
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl', 'de'],
      fallbacks: { 'de-AT': 'de' },
      loader: new JsonI18nLoader({
        path: join(import.meta.dirname, 'i18n'),
      }),
      resolvers: [
        new QueryLocaleResolver('lang'),
        new HeaderLocaleResolver('x-lang'),
        new AcceptLanguageLocaleResolver(),
      ],
    }),
    OrdersModule,
  ],
})
export class AppModule {}</code></pre>
<p>모듈은 글로벌이며, 감시, 상호명, 파이프 및 핸들러가 실행되기 전에 로컬을 해결하는 모든 경로에 미들웨어를 마운트합니다. 해결은 다음과 같습니다.</p>
<ul>
<li>해결자는 순서대로 실행됩니다. 각 한 번 또는 더 많은 후보를 반환하고 지원되는 Locale 승리와 일치하는 첫 번째 후보. 여기 <code>?lang=pl</code>는 <code>Accept-Language</code>를 이길 <code>x-lang</code> 헤더를 이길 수 있습니다.</li>
<li><code>Accept-Language</code>은 제대로 파고 있습니다. 언어는 <code>q</code> 값으로 주문되며 지원되지 않은 것은 <code>de</code>로 <code>fr-CH, fr;q=0.9, de;q=0.8</code>가 해결됩니다.</li>
<li>지역은 기본 언어로 일치합니다. <code>pl-PL</code>는 <code>pl</code>로 해결합니다. 구성할 수 없습니다.</li>
<li><code>fallbacks</code>은 지역이 자신의 지역으로 유지됩니다. <code>de-AT</code>는 <code>de-AT</code>로 해결되며 <code>de</code>에서 메시지가 나옵니다. 가격과 날짜를 포맷 할 때 Locale 사정 : Austrian 고객은 오스트리아 번호 포맷을받습니다. <code>de-CH</code>와 같은 나열되지 않은 지역은 일반 <code>de</code>에 해결합니다. <a href="#/application/i18n#format-prices-and-dates">↗ formatting prices and dates</a></li>
<li>아무것도 일치하지 않거나 전혀 요청에 없습니다 (cron job, 큐 소비자) : <code>defaultLocale</code>은 사용됩니다.</li>
</ul>
<p><code>CookieLocaleResolver</code>은 대신 쿠키를 읽습니다. <code>lang</code>는 기본적으로, 방문자가 선택한 언어를 기억하는 사이트입니다. 고객의 저장된 언어는 자신의 결의자를 추가합니다. <a href="#/application/i18n#use-the-customers-saved-language">↗ Use the customer's saved language</a></p>
<p>모든 응답은 로컬에 기록 된 것을 말한다. 미들웨어는 <code>Content-Language</code>을 해결한 로컬에 설정하고 헤더를 추가합니다. 이 해결자는 <code>Vary</code>, 여기에 <code>Vary: x-lang, Accept-Language</code>, 그래서 캐시는 언어 당 하나의 복사를 유지합니다. <code>responseHeaders: false</code>를 설정하여 이 꺼집니다.</p>
<p><code>supportedLocales</code>은 선택 사항이며, 기본적으로 로더가 찾아냅니다. 핀닝은 stray 디렉터리가 로컬이 없을 것입니다.</p>
<p>마지막으로, 키를 입력합니다. English 카탈로그는 진실의 근원이고, 유형 전용 가져오기품은 파일 적재 없이 컴파일 시간에 그것의 모양을 읽습니다. <code>declare module</code> 블록은 패키지로 모양을 등록합니다.</p>
<pre data-lang='typescript title="i18n/translations.ts"'><code>import type orders from './en/orders.json';
import type validation from './en/validation.json';

export interface Translations {
  orders: typeof orders;
  validation: typeof validation;
}

declare module '@nestjs/i18n' {
  interface I18nTypes {
    translations: Translations;
  }
}</code></pre>
<p>이제부터 <code>I18nService</code> 및 헬퍼 기능으로 예외 및 유효성 메시지를 로컬라이제이션, <code>t()</code>, <code>i18nValidationMessage()</code> 및 <code>i18nIssueMessage()</code>를 사용하며 영어 카탈로그에 존재하는 키만 허용됩니다. <code>orders.notFund</code>와 같은 태풍은 컴파일을 실패, 그래서 <code>orders.status</code>, 그것은 네임스페이스가 아니라 메시지입니다. 라이브러리와 같은 다른 형태의 카탈로그에서 번역하는 프로바이더는 <code>I18nService&lt;OtherTranslations&gt;</code>을 주입합니다. 대신 <code>OtherTranslations</code>에 키를 확인합니다.</p>
<h2 id="translate-order-confirmations">주문 확인을 번역합니다.</h2>
<p>고객이 주문할 때 API는 항목의 번호를 포함하는 메시지로 확인합니다. <code>I18nService</code>을 <code>OrdersService</code>로 주입하고 <code>t()</code>를 호출합니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>@Injectable()
export class OrdersService {
  // ...
  constructor(private readonly i18nService: I18nService) {}

  create(userId: number, dto: CreateOrderDto) {
    const order: Order = {
      id: this.nextId++,
      userId,
      items: dto.items,
      total: this.priceOf(dto.items),
      status: 'pending',
      createdAt: new Date(),
    };
    this.orders.push(order);

    return {
      id: order.id,
      message: this.i18nService.t('orders.confirmed', {
        args: { id: order.id, items: this.describeItems(order) },
      }),
    };
  }

  describeItems(order: Order): string {
    const count = order.items.reduce((sum, item) =&gt; sum + item.quantity, 0);
    return this.i18nService.t('orders.items', { args: { count } });
  }
  // ...
}</code></pre>
<p><code>locale</code>를 <code>t()</code>로 전달하지 않습니다. <code>OrdersService</code>가 요청을 보이지 않는 단일 톤이지만 현재 요청을 위해 해결 된 것을 읽습니다. <code>locale</code> 옵션을 override에 만 설정하면, 예를 들어, 백그라운드 작업이 프로필에 저장된 언어의 고객 이메일을 보낼 때. 옵션은 <code>locale</code> 요청을 일치시키는 방식입니다. <code>pl-PL</code>는 <code>pl</code>가되고 <code>locale</code>는 기본 <code>locale</code>가 아니라, 결과를 끊을 수 없습니다.</p>
<p>컨트롤러는 로컬 별이 없습니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    // The Authentication tutorial replaces the fixed customer with the signed-in user.
    return this.ordersService.create(1, dto);
  }
}</code></pre>
<p>영어와 독일어는 두 가지의 복수 형태가 있습니다. 폴란드어는 네 가지가 있으며, 숫자는 마지막 숫자에 따라 다릅니다. 복수 메시지는 복수 범주에 의해 키워진 객체입니다.</p>
<pre data-lang='json title="src/i18n/pl/orders.json"'><code>{
  "items": {
    "one": "{count} produkt",
    "few": "{count} produkty",
    "many": "{count} produktów",
    "other": "{count} produktu"
  },
  "confirmed": "Dziękujemy! Zamówienie #{id} zostało przyjęte: {items}.",
  "notFound": "Nie znaleziono zamówienia #{id}.",
  "invalidId": "Numer zamówienia musi być liczbą całkowitą.",
  "unknownProduct": "Produktu {id} nie ma w naszym katalogu.",
  "tooManyItems": {
    "one": "{path}: można zamówić najwyżej {count} sztukę jednego produktu",
    "few": "{path}: można zamówić najwyżej {count} sztuki jednego produktu",
    "many": "{path}: można zamówić najwyżej {count} sztuk jednego produktu",
    "other": "{path}: można zamówić najwyżej {count} sztuki jednego produktu"
  },
  "unsupportedCountry": "Wysyłamy tylko do Stanów Zjednoczonych, Polski i Niemiec.",
  "status": {
    "pending": "Oczekuje na płatność",
    "paid": "Opłacone",
    "shipped": "Wysłane"
  }
}</code></pre>
<p>인수가 숫자 <code>count</code>을 포함하면, 서비스는 <code>Intl.PluralRules</code>로 문자를 전달합니다. 카테고리가 누락되면 <code>other</code>가 사용됩니다. 독일어 파일은 <code>one</code> 및 <code>other</code> 양식과 함께 영어 <code>one</code>를 미러링합니다.</p>
<table>
<thead>
<tr>
<th>아이템</th>
<th>한국어</th>
<th>폴란드어</th>
<th>독일</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>1 항목</td>
<td>1 produkt</td>
<td>1 Produkt</td>
</tr>
<tr>
<td>2</td>
<td>2 개의 항목</td>
<td>2 produkty</td>
<td>2 Produkte</td>
</tr>
<tr>
<td>5</td>
<td>5 항목</td>
<td>5 produktów</td>
<td>5 Produkte</td>
</tr>
<tr>
<td>22</td>
<td>22 항목</td>
<td>22의 produkty</td>
<td>22 Produkte</td>
</tr>
</tbody></table>
<p>확인은 두 메시지로 구성됩니다: 복수 구문은 먼저 번역되고 문장에 삽입됩니다. Placeholders는 Nest가 될 수 있으므로 결합하는 방법은 무엇입니까?</p>
<p>위주회사의 이름은 문자, 숫자, 밑줄로 구성되어 있습니다. 의거주자 텍스트에 대한 의거를 얻지 못하고, 의문은 다른문을 의문을 의거합니다. 이름을 옆에 버팀목을 작성하려면, 두 배로 : <code>{{id}}</code>는 <code>{id}</code>를 인쇄합니다. 선택, ordinals 및 정확한 일치, 사용 ICU 메시지 구문. <a href="#/application/i18n#use-icu-message-syntax">↗ use ICU message syntax</a></p>
<blockquote>
<p><strong>Hint</strong> 만 <code>count</code> 인수는 복수 양식을 선택하므로 <code>t()</code>로 번역하는 모든 복수 메시지에서 <code>count</code> 이름을 지정합니다. 등록 된 카탈로그 유형 덕분에 <code>t()</code>는 복수 메시지가없는 컴파일하지 않습니다. 유효성 메시지는 <code>count</code>을 자동으로 가져옵니다. <a href="#/application/i18n#localize-validation-messages">Localize validation 메시지</a>가 표시됩니다.</p>
</blockquote>
<h2 id="localize-exceptions">Localize 예외</h2>
<p>누락된 순서는 고객의 언어에서 404을 생산해야 합니다. 당신이 던질 때 메시지를 번역:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>findOne(id: number): Order {
  const order = this.orders.find((order) =&gt; order.id === id);
  if (!order) {
    throw new NotFoundException(this.i18nService.t('orders.notFound', { args: { id } }));
  }
  return order;
}</code></pre>
<p>예외는 완성 된 텍스트를 운반하므로 구성 할 것은 없습니다. Nest의 기본 예외 필터, 자체 필터 및 GraphQL 오류 포맷은 모든 번역 된 메시지를 수신합니다. <code>GET /orders/999</code> <code>x-lang: pl</code> 반환:</p>
<pre data-lang="json"><code>{
  "message": "Nie znaleziono zamówienia #999.",
  "error": "Not Found",
  "statusCode": 404
}</code></pre>
<p><code>I18nService</code>이 아닌 코드는 <code>t()</code> 함수를 대신 사용할 수 있습니다. 그것은 같은 방법으로 현재 요청을 번역합니다. <code>ParseIntPipe</code> 생성 영어 메시지와 같은 내장 파이프, 그래서 주문 ID를 삽입하는 파이프를 제공합니다 예외 공장:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>const orderIdPipe = new ParseIntPipe({
  exceptionFactory: () =&gt; new BadRequestException(t('orders.invalidId')),
});

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}
  // ...

  @Get(':id')
  findOne(@Param('id', orderIdPipe) id: number) {
    return this.ordersService.getSummary(id);
  }
}</code></pre>
<p>파이프는 한 번, 외부 의존성 주입을 생성하고, 여전히 자신의 언어로 각 요청을 답변합니다. 당신은 <a href="#/application/i18n#format-prices-and-dates">형식 가격과 날짜</a>에 <code>getSummary()</code>을 작성할 것입니다.</p>
<p>API가 자체 예외 필터를 가진 오류를 발생하면 RFC 9457 문제 세부 사항과 같은 경우 필터는 다른 것과 같은 번역된 메시지를 읽습니다. <a href="#/exception-filters#binding-filters">↗ exception filter</a></p>
<pre data-lang='typescript title="common/problem-details.filter"'><code>import {
  Catch,
  NotFoundException,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Catch(NotFoundException)
export class ProblemDetailsFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: NotFoundException, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost;
    const response = host.switchToHttp().getResponse();
    httpAdapter.setHeader(response, 'Content-Type', 'application/problem+json');
    httpAdapter.reply(
      response,
      { type: 'about:blank', title: 'Not Found', status: 404, detail: exception.message },
      404,
    );
  }
}</code></pre>
<p>필터 등록, 같은 요청 반환:</p>
<pre data-lang="json"><code>{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "Nie znaleziono zamówienia #999."
}</code></pre>
<h2 id="localize-validation-messages">Localize validation 메시지</h2>
<p>이 단계는 <code>class-validator</code>과 함께 귀하의 애플리케이션을 검증하는 요청 몸을 가정합니다. Zod 또는 다른 표준 Schema 라이브러리와 검증하면 Zod로 읽습니다. I18n<a href="#/application/validation#using-the-built-in-validationpipe">ValidationPipe</a>는 Nest의 <code>ValidationPipe</code>에 대한 드롭 인 교체입니다. 동일한 옵션을 수락하고 메시지를 번역합니다. <code>ValidationPipe</code>이 <code>AppModule</code>의 <code>APP_PIPE</code> 프로바이더로 여기는 Bind: <a href="#/application/i18n#with-zod">↗ With Zod</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>providers: [
  {
    provide: APP_PIPE,
    useValue: new I18nValidationPipe({ whitelist: true, transform: true }),
  },
],</code></pre>
<p>새로운 주문에 대한 DTO로 시작하십시오. 그것은 어떤 메시지없이 <code>class-validator</code> 데코레이터를 사용합니다.</p>
<pre data-lang='typescript title="orders/dto/create-order.dto"'><code>import { i18nValidationMessage } from '@nestjs/i18n';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsInt, IsString, Max, Min, ValidateNested } from 'class-validator';

export class OrderItemDto {
  @IsString()
  productId: string;

  @IsInt()
  @Min(1)
  @Max(10, { message: i18nValidationMessage('orders.tooManyItems') })
  quantity: number;
}

export class CreateOrderDto {
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() =&gt; OrderItemDto)
  items: OrderItemDto[];
}</code></pre>
<p><code>message</code>없이 제약은 제약 이름에 의해 <code>validation</code> 네임스페이스에서 볼 수 있습니다. <code>@IsInt()</code>는 <code>validation.isInt</code>를 읽고 <code>@Min()</code>는 <code>validation.min</code>을 읽습니다. <code>i18nValidationMessage()</code>는 선택의 열쇠에 단일 제약을 점합니다. 여기에 아이템 제한을위한 상점 별 <code>message</code>. 일반 문자열로 작성한 메시지는 혼자 남아 있습니다. <code>message</code>는 이러한 주주를 사용할 수 있습니다.</p>
<ul>
<li><code>property</code>: <code>quantity</code>와 같은 필드 이름.</li>
<li><code>path</code>: <code>items.1.quantity</code>와 같은 DTO에서 도트 <code>path</code>. 최고 수준의 필드를 위해 <code>property</code>와 동일합니다.</li>
<li><code>value</code>: <code>value</code>을 거부한 경우 문자열, 숫자 또는 boolean이 있을 때.</li>
<li><code>constraint1</code>, <code>constraint2</code> 등: 데코레이터의 인수. 값 <code>@IsIn()</code>과 같은 목록은 <code>US, PL, DE</code>을 읽습니다.</li>
<li><code>count</code>: 첫 번째 숫자 인수이므로 복수 메시지는 동의한다. <code>@Max(10)</code>는 10의 형식을 선택합니다.</li>
</ul>
<p>아이템 제한은 복수 메시지 (주문 확인을 번역하는 폴란드어 카탈로그 참조)이므로 <code>@Max(10)</code>은 폴란드어에서 "10 sztuk"을 읽습니다. 이 튜토리얼을 사용하는 constraints에 대한 폴란드어 <code>validation</code> 카탈로그입니다. <code>minLength</code>는 복수 메시지이므로 <code>@MinLength(2)</code>는 "2 znaki"와 <code>@MinLength(5)</code> "5 znaków": <a href="#/application/i18n#translate-order-confirmations">↗ Translate order confirmations</a></p>
<pre data-lang='json title="src/i18n/pl/validation.json"'><code>{
  "isInt": "{path} musi być liczbą całkowitą",
  "isString": "{path} musi być tekstem",
  "min": "{path} musi wynosić co najmniej {constraint1}",
  "arrayNotEmpty": "{path} musi zawierać co najmniej jeden element",
  "minLength": {
    "one": "{path} musi mieć co najmniej {count} znak",
    "few": "{path} musi mieć co najmniej {count} znaki",
    "many": "{path} musi mieć co najmniej {count} znaków",
    "other": "{path} musi mieć co najmniej {count} znaku"
  },
  "matches": "{path} ma nieprawidłowy format"
}</code></pre>
<p>번역이 <code>class-validator</code> 메시지를 유지하지 않는 제약, 그래서 당신은 당신이 한 번에 사용 제약을 번역 할 수 있습니다.</p>
<p>Nest <code>ValidationPipe</code>은 각 메시지의 앞에 모회사 <code>path</code>를 넣습니다. <code>I18nValidationPipe</code>는 번역된 메시지로, 그래서 각 메시지는 스스로 결정합니다: <code>path</code>는 <code>items.1.quantity</code>를 주고, <code>property</code>는 <code>quantity</code>를 줍니다. 번역없이 메시지는 접두사를 유지합니다.</p>
<p>고객은 주문에 배송 주소를 설정합니다. DTO는 <code>minLength</code> 및 <code>matches</code> 항목에 대한 카탈로그를 제공하며 국가 별 저장소 별 메시지를 이름을 나타냅니다.</p>
<pre data-lang='typescript title="orders/dto/shipping-address.dto"'><code>import { i18nValidationMessage } from '@nestjs/i18n';
import { IsIn, Matches, MinLength } from 'class-validator';

export class ShippingAddressDto {
  @MinLength(2)
  recipient: string;

  @MinLength(2)
  city: string;

  @Matches(/^[0-9-]{5,6}$/)
  postalCode: string;

  @IsIn(['US', 'PL', 'DE'], { message: i18nValidationMessage('orders.unsupportedCountry') })
  country: 'US' | 'PL' | 'DE';
}</code></pre>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Put(':id/shipping-address')
updateShippingAddress(
  @Param('id', orderIdPipe) id: number,
  @Body() address: ShippingAddressDto,
) {
  return this.ordersService.updateShippingAddress(id, address);
}</code></pre>
<p>한 명의 편지 수신자 인 4 자리 우편 번호와 <code>AT</code>을 국가로 보내는 독일 고객은 3 개의 번역 된 메시지를 다시 가져옵니다. 시험은 섹션이 응답을 보여줍니다. <a href="#/application/i18n#try-it">↗ Try it</a></p>
<h3 id="with-zod">Zod와</h3>
<p>애플리케이션 Zod, Valibot, ArkType 또는 다른 표준 Schema 라이브러리로 유효성 검사를 받으면 <code>I18nValidationPipe</code> 대신 I18n<a href="#/application/validation#schema-based-validation">StandardSchemaValidationPipe</a>을 묶습니다. Nest의 <code>StandardSchemaValidationPipe</code>의 드롭 인 교체이며 두 개의 파이프 중 하나를 바인딩합니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>providers: [{ provide: APP_PIPE, useValue: new I18nStandardSchemaValidationPipe() }],</code></pre>
<p>Zod schemas와 같은 입력이 있습니다. Library 메시지는 일반 문자열이므로 <code>i18nIssueMessage()</code>는 메시지 자체에서 번역 키를 인코딩하여 표준 Schema 라이브러리와 함께 작동 :</p>
<pre data-lang='typescript title="orders/orders.schemas"'><code>import { i18nIssueMessage } from '@nestjs/i18n';
import { z } from 'zod';

export const orderItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1).max(10, i18nIssueMessage('orders.tooManyItems')),
});

export const createOrderSchema = z.object({
  items: z.array(orderItemSchema).nonempty(),
});
export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;

export const shippingAddressSchema = z.object({
  recipient: z.string().min(2),
  city: z.string().min(2),
  postalCode: z.string().regex(/^[0-9-]{5,6}$/),
  country: z.enum(['US', 'PL', 'DE'], i18nIssueMessage('orders.unsupportedCountry')),
});
export type ShippingAddress = z.infer&lt;typeof shippingAddressSchema&gt;;</code></pre>
<p>몸 모수는 클래스 대신 그들의 schema를 선언합니다:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  createOrderSchema,
  shippingAddressSchema,
  type CreateOrderDto,
  type ShippingAddress,
} from './orders.schemas.js';
// ...
@Post()
create(@Body({ schema: createOrderSchema }) dto: CreateOrderDto) {
  // ...
}

@Put(':id/shipping-address')
updateShippingAddress(
  @Param('id', orderIdPipe) id: number,
  @Body({ schema: shippingAddressSchema }) address: ShippingAddress,
) {
  return this.ordersService.updateShippingAddress(id, address);
}</code></pre>
<p>명시된 키가 없는 문제는 라이브러리가 할당된 코드로, 가장 특정 키에서 최소로:</p>
<ul>
<li>형식 첫째. 실패 regex는 <code>validation.invalid_format.regex</code>을 읽습니다.</li>
<li>그런 다음 <code>origin</code>. Zod는 짧은 문자열, 작은 숫자 및 짧은 배열과 같은 <code>too_small</code>을보고, <code>origin</code>에서 말한다. 짧은 문자열은 <code>validation.too_small.string</code>을 읽습니다. 카탈로그는 숫자가 잘못되지 않고 문자에 대해 이야기 할 수 있습니다.</li>
<li>그런 다음 혼자서 <code>validation.too_small</code>과 같은 코드.</li>
</ul>
<p>Valibot의 문제 <code>type</code>은 같은 방법을 사용합니다. 메시지는 <code>property</code> 및 <code>path</code> 위와 같이 <code>message</code>, <code>minimum</code> 또는 <code>expected</code>와 같은 문제의 매개 변수로 라이브러리의 자신의 텍스트를 사용할 수 있습니다. <code>count</code>는 수치 <code>minimum</code> 또는 <code>maximum</code>을 보유하므로 "2 znaki"와 "5 znaków"는 모두 오른쪽으로 나오며 <code>.max(10)</code>의 <code>orders.tooManyItems</code>를 사용합니다. 다음은 폴란드 카탈로그입니다. 이 항목의 앞에 문제가 코드 항목과 함께 제약 이름:</p>
<pre data-lang='json title="src/i18n/pl/validation.json"'><code>{
  "invalid_type": "{path} musi być typu {expected}",
  "too_small": {
    "string": {
      "one": "{path} musi mieć co najmniej {count} znak",
      "few": "{path} musi mieć co najmniej {count} znaki",
      "many": "{path} musi mieć co najmniej {count} znaków",
      "other": "{path} musi mieć co najmniej {count} znaku"
    },
    "number": "{path} musi wynosić co najmniej {minimum}",
    "array": "{path} musi zawierać co najmniej jeden element"
  },
  "invalid_format": {
    "regex": "{path} ma nieprawidłowy format"
  },
  "isInt": "{path} musi być liczbą całkowitą",
  "isString": "{path} musi być tekstem",
  "min": "{path} musi wynosić co najmniej {constraint1}",
  "arrayNotEmpty": "{path} musi zawierać co najmniej jeden element",
  "minLength": {
    "one": "{path} musi mieć co najmniej {count} znak",
    "few": "{path} musi mieć co najmniej {count} znaki",
    "many": "{path} musi mieć co najmniej {count} znaków",
    "other": "{path} musi mieć co najmniej {count} znaku"
  },
  "matches": "{path} ma nieprawidłowy format"
}</code></pre>
<p>이 항목으로, 시험에서 잘못된 배송 주소는 클래스와 동일한 세 독일어 메시지를 가져옵니다, 과 잘못된 순서는 읽기 : <a href="#/application/i18n#try-it">↗ Try it</a></p>
<pre data-lang="json"><code>{
  "message": [
    "items.0.quantity musi wynosić co najmniej 1",
    "items.1.productId musi być typu string",
    "items.1.quantity: można zamówić najwyżej 10 sztuk jednego produktu"
  ],
  "error": "Bad Request",
  "statusCode": 400
}</code></pre>
<p>번역없이 문제 Nest의 일반적인 형식을 유지, 경로를 따라 라이브러리의 메시지.</p>
<h2 id="localize-graphql-fields">GraphQL 필드를 Localize</h2>
<p>이 단계는 <code>@nestjs/graphql</code> GraphQL을 제공하는 애플리케이션에 적용됩니다. 모바일 앱은 Apollo 드라이버와 <code>AppModule</code>에 등록 된 코드 최초의 스키마를 통해 GraphQL에 대한 주문을 읽습니다. <a href="#/graphql/quick-start#code-first">↗ code first</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
}),</code></pre>
<p>object type은 raw order data를 노출시킵니다.</p>
<pre data-lang='typescript title="orders/order.model"'><code>import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

@ObjectType('Order')
export class OrderModel {
  @Field(() =&gt; Int)
  id: number;

  @Field()
  status: string;

  @Field(() =&gt; Float)
  total: number;
}</code></pre>
<p>로컬 필드는 필드의 해결사에 의해 계산되며, 동일한 <code>I18nService</code> REST 컨트롤러 사용:</p>
<pre data-lang='typescript title="orders/orders.resolver"'><code>import { Args, Int, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { I18nService } from '@nestjs/i18n';
import type { Order } from './order.entity.js';
import { OrderModel } from './order.model.js';
import { OrdersService } from './orders.service.js';

@Resolver(() =&gt; OrderModel)
export class OrdersResolver {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly i18nService: I18nService,
  ) {}

  @Query(() =&gt; OrderModel)
  order(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.ordersService.findOne(id);
  }

  @ResolveField(() =&gt; String)
  statusLabel(@Parent() order: Order) {
    return this.i18nService.t(\`orders.status.\${order.status}\`);
  }

  @ResolveField(() =&gt; String)
  items(@Parent() order: Order) {
    return this.ordersService.describeItems(order);
  }
}</code></pre>
<p><code>statusLabel</code> 키는 <code>OrderStatus</code> 조합에서 구축 된 템플릿 리터럴이므로 컴파일러는 여전히 모든 상태에는 라벨이 있는지 확인합니다.</p>
<p>Express에서 Apollo는 Nest의 Middleware가 장착 된 후, 추가 카탈로그에서 Locale Middleware를 설치하고 모듈을 모든 GraphQL 작업을 등록합니다. <code>?lang</code>, <code>x-lang</code> 및 <code>Accept-Language</code>는 REST를 위해 정확히 작동하며, 해결사, 현장 해결사 및 가드. <code>NotFoundException</code>가 <code>findOne()</code>에 의해 던지는 <code>errors[0].message</code>에서 클라이언트에 도달합니다. <a href="#/application/i18n#add-catalogs-and-register-the-module">↗ Add catalogs and register the module</a></p>
<blockquote>
<p>경고 Locale 미들웨어는 WebSockets를 실행하는 구독을 포장하지 않거나, GraphQL 드라이버를 설치했습니다. 즉, 글로벌 접두사의 일반적인 경우를 포함합니다: Nest는 접두사의 밑에 미들웨어를 거치하고, Apollo는 <code>/graphql</code>에 체재하고, 그래서 <code>useGlobalPrefix: true</code>에 <code>GraphQLModule</code>를 한 번 사용할 때 놓습니다. 미들웨어가 실행되지 않는 경우, 패키지는 GraphQL 컨텍스트 (클릭, WebSocket Handhake)에 요청에서 로컬을 읽는 글로벌 인터셉터로 돌아갑니다. 그리고 가드 후 실행됩니다. 구독 이벤트를 포함하여 현장 해결자는 <code>fieldResolverEnhancers: ['interceptors']</code>를 설정하면 만 커버되며, 해당 지역은 보이지 않으며 응답은 <code>Content-Language</code>를 수행하지 않습니다. <a href="#/faq/global-prefix">↗ global prefix</a></p>
</blockquote>
<h2 id="format-prices-and-dates">형식 가격과 날짜</h2>
<p>주문 요약은 상태를 보여줍니다, 항목의 수, 총 및 주문 날짜, 각 고객이 예상하는 방법을 포맷 :</p>
<pre data-lang='typescript title="orders/orders.service"'><code>getSummary(id: number) {
  const order = this.findOne(id);
  return {
    id: order.id,
    status: this.i18nService.t(\`orders.status.\${order.status}\`),
    items: this.describeItems(order),
    total: this.i18nService.formatNumber(order.total, { style: 'currency', currency: 'USD' }),
    placedAt: this.i18nService.formatDate(order.createdAt, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }),
  };
}</code></pre>
<p><code>formatNumber()</code> 및 <code>formatDate()</code> 포장 <code>Intl.NumberFormat</code> 및 <code>Intl.DateTimeFormat</code> 요청 <code>locale</code>. 그들은 <code>t()</code>에서 현재 <code>locale</code>을 overrides하는 <code>locale</code> 옵션과 일반 <code>Intl</code> 옵션을 가지고. 순서 #1001에 대한:</p>
<table>
<thead>
<tr>
<th>Locale</th>
<th><code>total</code></th>
<th><code>placedAt</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>en</code></td>
<td>$97.95</td>
<td>9 월 14, 2026에</td>
</tr>
<tr>
<td><code>pl</code></td>
<td>97,95 USD</td>
<td>14 września 2026</td>
</tr>
<tr>
<td><code>de</code></td>
<td>97,95 $</td>
<td>14. 9월 2026일</td>
</tr>
<tr>
<td><code>de-AT</code></td>
<td>$ 97,95</td>
<td>14. 9월 2026일</td>
</tr>
</tbody></table>
<p><code>de-AT</code>은 <code>fallbacks</code>에 나열된 모듈 등록이 된 이래 오스트리아 형식을 가져옵니다. 그 메시지는 여전히 독일 카탈로그에서 왔습니다.</p>
<p>locale가 결정하지 않는 두 가지:</p>
<ul>
<li><strong>Currency.</strong> locale는 양이 쓴지, 그것이 가치가 무엇인지 통제합니다. 미국 달러의 매장 요금이므로 모든 고객은 USD를 참조하십시오. 주문이나 상점에서 통화를 가져가면 현지에서 절대로.</li>
<li>시간대. <code>timeZone</code>없이 날짜는 서버 시간대에 형식되어있어 하루를 이동할 수 있습니다. 한 번 저장하거나 UTC의 형식을 여기에서 저장할 경우 고객의 시간대를 통과하십시오.</li>
</ul>
<h2 id="use-the-customers-saved-language">고객의 저장된 언어를 사용합니다.</h2>
<p>고객은 가입 할 때 언어를 선택, 그리고 고객 기록은 <code>locale</code> 필드에 유지, 메일 챕터의 <code>customers</code> 테이블과 같은. <code>CustomersService</code>는 <code>OrdersService</code>가 주문하는 것을 유지하면서 메모리에 <code>customers</code>를 유지한다. 서명된 고객에 대해서는, 그 선택은 <code>Accept-Language</code>를 이길 수 있어야 하며, 이는 브라우저의 기본입니다. <a href="#/security/authentication">@nestjs/authentication</a>의 가드, Passport 가드와 같은, <code>request.user</code>에 서명 된 사용자를 넣어. <a href="#/application/mail#send-it-in-the-customers-language">↗ mail chapter</a></p>
<p>Resolvers는 아직 로그인되지 않은 경우, 가드 전에 로컬 미들웨어에서 실행됩니다. <code>afterGuards</code>가 대신 가드 후 실행되는 해결자, 호출의 실행을받습니다 :</p>
<pre data-lang='typescript title="customers/customer-locale.resolver"'><code>import { Injectable } from '@nestjs/common';
import { LocaleResolver, type LocaleResolverInput } from '@nestjs/i18n';
import { CustomersService } from './customers.service.js';

@Injectable()
export class CustomerLocaleResolver extends LocaleResolver {
  // After guards, the authentication guard has put the signed-in user on the request
  readonly afterGuards = true;

  constructor(private readonly customersService: CustomersService) {
    super();
  }

  resolve({ executionContext }: LocaleResolverInput) {
    const request = executionContext?.switchToHttp().getRequest&lt;{ user?: { id: number } }&gt;();
    const user = request?.user;
    return user ? this.customersService.findOne(user.id)?.locale : undefined;
  }
}</code></pre>
<p>Nest는 해결자 클래스를 즉시 구현하므로 프로바이더를 주입 할 수 있습니다. <code>resolvers</code>로 넣으면서 모듈을 가져가서 주입를 제공하는 것을 제공합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRoot({
  // ...
  resolvers: [
    new QueryLocaleResolver('lang'),
    new HeaderLocaleResolver('x-lang'),
    CustomerLocaleResolver,
    new AcceptLanguageLocaleResolver(),
  ],
  imports: [CustomersModule],
  // ...
}),</code></pre>
<p>해결사의 순서는 여전히 결정합니다.</p>
<ul>
<li><code>?lang</code>과 <code>x-lang</code> 승리. 그들은 언어 스위처 링크 또는 앱 설정에 의해이 요청에 대한 선택이다. 그들 중 하나가 일치하면, 고객 결심자는 실행되지 않습니다.</li>
<li>저장된 언어는 <code>Accept-Language</code>을 이길. Zofia는 폴란드어를 저장, 그래서 그녀는 어떤 브라우저에서 폴란드어를 읽습니다. Lukas는 어떤 후보자든지 같이 일치한 <code>de-AT</code>를, 그래서 그는 오스트리아 형식을 얻었다.</li>
<li>익명 고객, 지원되는 저장된 언어없이 고객, <code>Accept-Language</code>에서 여기에있는 해결사 아래를 얻을.</li>
</ul>
<p>가드는 발견하기 전에 해결자가 발견되기 전에 로컬을 참조하고, 401과 같은 오류에 대한 응답을합니다. 핸들러와 그 후에 모든 것을 볼 수 있습니다. 해결자는 요청에 한 번 실행, 또한 여러 루트 필드와 GraphQL 작업. GraphQL 이상, 요청은 <code>GqlExecutionContext.create(executionContext).getContext().req</code>에 있습니다.</p>
<blockquote>
<p><strong>Hint</strong> 서명된 고객에 대한 응답은 누가 묻습니다. 이러한 응답은 일반적으로 개인 어쨌든이지만 공유 캐시가 저장되면, <code>Authorization</code>과 같은 고객을 식별하는 헤더를 나열하고, 해결자의 <code>varyHeaders</code>에서 중간웨어는 <code>Vary</code>에 추가합니다.</p>
</blockquote>
<p>고객이 언어를 변경할 때, 새로운 것을 즉시 대답하십시오. <code>I18nContext.setLocale()</code>는 요청의 나머지 부분에 대한 로컬 변경, <code>Content-Language</code> 포함 :</p>
<pre data-lang='typescript title="customers/customers.controller"'><code>@Controller('customers')
export class CustomersController {
  constructor(
    private readonly customersService: CustomersService,
    private readonly i18nContext: I18nContext,
    private readonly i18nService: I18nService,
  ) {}

  @Put('me/locale')
  updateLocale(@Req() request: { user: { id: number } }, @Body('locale') locale: string) {
    const supported = this.i18nContext.setLocale(locale);
    if (!supported) {
      throw new BadRequestException(this.i18nService.t('customers.unsupportedLocale'));
    }

    this.customersService.updateLocale(request.user.id, supported);
    return { locale: supported, message: this.i18nService.t('customers.localeUpdated') };
  }
}</code></pre>
<p><code>setLocale()</code>는 로컬에 대한 해상도가 일치하고 일치를 반환합니다 : <code>de-DE</code>는 <code>de</code>이됩니다. 언어에 대한 저장소는 작성되지 않습니다, 그것은 <code>undefined</code>을 반환하고 그것이로 locale를 나타낸다, 그래서 오류는 언어에 고객이 읽기입니다. <code>Translations</code>의 <code>customers: typeof customers</code>에 등록 된 각 언어의 새로운 <code>customers</code> 카탈로그에서 라이브 두 메시지 :</p>
<pre data-lang='json title="src/i18n/de/customers.json"'><code>{
  "localeUpdated": "Erledigt! Ab jetzt schreiben wir Ihnen auf Deutsch.",
  "unsupportedLocale": "Wir schreiben nur auf Englisch, Polnisch und Deutsch."
}</code></pre>
<h2 id="microservices-and-websocket-gateways">Microservices 및 WebSocket Gateways</h2>
<p>Message Handlers and WebSocket Gateways는 HTTP 미들웨어를 통해 전달하지 않습니다. 모듈은 글로벌 인터셉터의 로컬을 해결하여 동일한 해결사, 그래서 서비스, 예외 및 <code>t()</code> 기능 작업을 HTTP 요청에 대해 수행합니다.</p>
<p>메시지에는 헤더나 쿼리 문자열이 없습니다. <code>resolvers</code>는 <code>executionContext</code>을 수신하므로, 해결자는 로컬 프로듀서가 메시지를 자체로 넣을 수 있습니다. microservice의 <code>I18nModule</code>의 <code>resolvers</code>에 추가하십시오:</p>
<pre data-lang='typescript title="common/message-locale.resolver"'><code>import { LocaleResolver, type LocaleResolverInput } from '@nestjs/i18n';

export class MessageLocaleResolver extends LocaleResolver {
  resolve({ executionContext }: LocaleResolverInput) {
    if (executionContext?.getType() !== 'rpc') {
      return undefined;
    }
    return executionContext.switchToRpc().getData&lt;{ locale?: string }&gt;()?.locale;
  }
}</code></pre>
<p>해결자는 <code>executionContext.switchToRpc().getContext()</code>에서 NATS 또는 Kafka 메시지의 헤더와 같은 동일한 방식으로 메시지를 전송 메타 데이터를 읽을 수 있습니다.</p>
<p>게이트웨이의 경우, 내장된 리플렉서는 연결의 업그레이드 요청의 헤더와 쿼리 문자열을 읽습니다. Socket.IO는 핸디케이로 요청을 유지하고, 해결자는 그것을 찾아. <code>ws</code> 라이브러리는 <code>WsAdapter</code> 뒤에 <code>@nestjs/platform-ws</code>에서, 아무것도 유지, 그래서 클라이언트가 연결 할 때 <code>client.request</code>에 요청을 저장 (<code>WsAuthenticator</code> <code>@nestjs/authentication</code> 동일):</p>
<pre data-lang='typescript title="orders/order-updates.gateway"'><code>@WebSocketGateway({ path: '/orders/updates' })
export class OrderUpdatesGateway implements OnGatewayConnection {
  constructor(private readonly ordersService: OrdersService) {}

  handleConnection(client: WebSocket &amp; { request?: IncomingMessage }, request: IncomingMessage) {
    // The ws library keeps no reference to the upgrade request, whose headers and query the resolvers read
    client.request = request;
  }

  @SubscribeMessage('orders.summary')
  summary(@MessageBody() id: number) {
    return { event: 'orders.summary', data: this.ordersService.getSummary(id) };
  }
}</code></pre>
<p><code>/orders/updates?lang=de</code>에 연결하는 클라이언트는 독일의 summaries를 읽습니다. 이 경로에 대한 보안은 기본 로컬을 볼 수 있도록, 보안은 기본 로컬에 있습니다. 파이프 및 핸들러는 해결 된 것을보고 <code>afterGuards</code>와 결의자는 추가가 필요하지 않습니다. 모든 결의자는 이미 가드 후 실행됩니다.</p>
<h2 id="handle-missing-keys-and-reload-catalogs">핸들 누락 키와 재로드 카탈로그</h2>
<p>번역이 개발 및 CI에 구축을 중단하고, 프로덕션에서 조용히 degrade해야 합니다. 여기에 최종 <code>AppModule</code> :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { GraphQLModule } from '@nestjs/graphql';
import {
  AcceptLanguageLocaleResolver,
  HeaderLocaleResolver,
  I18nModule,
  I18nValidationPipe,
  JsonI18nLoader,
  QueryLocaleResolver,
} from '@nestjs/i18n';
import { join } from 'node:path';
import { CustomerLocaleResolver } from './customers/customer-locale.resolver.js';
import { CustomersModule } from './customers/customers.module.js';
import { OrdersModule } from './orders/orders.module.js';

const env = process.env.NODE_ENV ?? 'development';

@Module({
  imports: [
    I18nModule.forRoot({
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl', 'de'],
      fallbacks: { 'de-AT': 'de' },
      loader: new JsonI18nLoader({
        path: join(import.meta.dirname, 'i18n'),
        watch: env === 'development',
      }),
      resolvers: [
        new QueryLocaleResolver('lang'),
        new HeaderLocaleResolver('x-lang'),
        CustomerLocaleResolver,
        new AcceptLanguageLocaleResolver(),
      ],
      imports: [CustomersModule],
      missingKey: env === 'production' ? 'fallback' : 'throw',
    }),
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      autoSchemaFile: true,
    }),
    CustomersModule,
    OrdersModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new I18nValidationPipe({ whitelist: true, transform: true }),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>missingKey</code> 옵션은 요청한 locale에 대해 키가 발견되지 않을 때 무슨 일이 일어나는지 결정합니다.</p>
<ul>
<li><code>'throw'</code> 외부 생산. <code>t()</code> 및 <code>translate()</code>는 <code>I18nMissingKeyError</code>를 던지고 요청은 500으로 실패합니다. 영어에서만 존재하는 폴란드어 메시지는 너무 실패, 이 정책은 기본 locale로 다시 떨어지지 않기 때문에. <code>NODE_ENV</code>를 <code>test</code>로 설정하므로 <code>test</code> 스위트는이 정책으로 실행됩니다.</li>
<li>생산에 있는 <code>'fallback'</code>. 누락된 폴란드어 메시지는 기본 locale, English, 그리고 경고 이름은 키와 locale, 쌍 당 한 번에 촬영됩니다. 존재하지 않는 열쇠는 열쇠 자체를 돌려주고 경고를 기록합니다.</li>
</ul>
<p><code>de-AT</code>에서 <code>de</code>의 낙하 및 지역 기반 매칭은 모든 정책에 따라 적용됩니다. 유효성 메시지는 제약 이름이나 문제가 코드가 절대로 던지지 않습니다. 번역없이 제약 또는 문제는 라이브러리의 메시지를 유지합니다. <code>i18nValidationMessage()</code> 또는 <code>i18nIssueMessage()</code>로 이름을 입력하면 <code>t()</code>와 같은 정책이 따릅니다. 다른 정책은 <code>'key'</code>, <code>'empty'</code> 및 키와 로컬을 수신하는 기능입니다.</p>
<blockquote>
<p>힌트 폴백은 키 당 작동합니다. 메시지가 주문 확인으로 구성될 때 폴란드어 고객은 폴란드어 복수의 영어 문장을 받을 수 있습니다. 경고는 당신에게 일어난다; 시험에 있는 카탈로그 시험은 발송에서 그것을 지킵니다. <a href="#/application/i18n#translate-order-confirmations">↗ Translate order confirmations</a> <a href="#/application/i18n#testing">↗ 테스트</a></p>
</blockquote>
<p><code>watch: true</code>을 사용하면 JSON 로더가 카탈로그 디렉터리를보고 파일을 변경할 때 다시로드 할 수 있으므로 번역자는 앱을 다시 시작하지 않고 메시지를 편집 할 수 있습니다. 개발에서만 사용 가능:</p>
<ul>
<li>재로드는 원자입니다. 전체 카탈로그는 재읽고 한 단계로 교환되므로 요청은 오래된 새로운 메시지의 혼합을 볼 수 없습니다.</li>
<li>Broken 파일은 무시됩니다. 파일이 파싱되지 않으면 이전 카탈로그가 사용중인 유지되며 오류는 파일 경로로 로그인됩니다. 다음 유효 저장은 픽업됩니다.</li>
<li>종료에 중지를 시청. 애플리케이션이 닫을 때 시계는 닫습니다. <code>app.enableShutdownHooks()</code> <code>main.ts</code>에서 종료 신호에 닫을 수 있습니다.</li>
</ul>
<p><code>watchAssets</code>을 <code>nest-cli.json</code>에서 활성화한 상태에서, <code>dist</code>에 카탈로그를 편집한 CLI 사본은, 로더가 그들을 읽는 곳에.</p>
<h3 id="options-from-configuration">구성에서 옵션</h3>
<p>튜토리얼은 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서 검증 스키마 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드하고 <code>forRootAsync()</code> 모듈을 등록하십시오. 그것의 공장은 주입된 <code>ConfigService</code>를 받고 선택권을 돌려보냅니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) =&gt; {
    const env = configService.get&lt;string&gt;('NODE_ENV', 'development');
    return {
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl', 'de'],
      fallbacks: { 'de-AT': 'de' },
      loader: new JsonI18nLoader({
        path: join(import.meta.dirname, 'i18n'),
        watch: env === 'development',
      }),
      missingKey: env === 'production' ? 'fallback' : 'throw',
    };
  },
  // The list has a class, which Nest instantiates, so it stays next to useFactory
  resolvers: [
    new QueryLocaleResolver('lang'),
    new HeaderLocaleResolver('x-lang'),
    CustomerLocaleResolver,
    new AcceptLanguageLocaleResolver(),
  ],
  imports: [CustomersModule],
}),</code></pre>
<p>공장은 장전기, 결의자 및 체재자 예를 돌려보낼 수 있습니다, 그러나 종류: 어떤 공장든지 달리기 전에 단위를, 건축하는 동안 Nest 즉석 종류. <code>resolvers</code>을 나열하면 <code>CustomerLocaleResolver</code>를 <code>imports</code>로 최상위에 머물 수 있습니다. 클래스를 반환하는 공장, 또는 두 곳에서 설정된 옵션은 옵션 이름을 입력한 메시지와 함께 시작시에 실패합니다.</p>
<p>자신의 클래스에서 옵션을 유지하려면 <code>useClass</code>로 전달하십시오. <code>I18nOptionsFactory</code>를 구현하고 <code>createI18nOptions()</code> 메소드를 Nest 호출합니다.</p>
<pre data-lang='typescript title="i18n/i18n-config.service"'><code>@Injectable()
export class I18nConfigService implements I18nOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createI18nOptions(): I18nModuleOptions {
    const env = this.configService.get&lt;string&gt;('NODE_ENV', 'development');
    return {
      defaultLocale: 'en',
      // ...
    };
  }
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRootAsync({
  useClass: I18nConfigService,
  resolvers: [
    // ...
  ],
  imports: [CustomersModule],
}),</code></pre>
<p>옵션은 모듈이 <code>I18N_MODULE_OPTIONS</code> 토큰과 함께 주입되며, 해당 사용자의 프로바이더는 해당 사용자의 서버에 따라 다릅니다.</p>
<h3 id="a-custom-loader">사용자 정의 로더</h3>
<p>번역자는 종종 번역 플랫폼에서 작동, 이는 모든 카탈로그를 하나의 JSON 문서로 내보내. Loader는 <code>I18nLoader</code>을 확장합니다. <code>load()</code>는 locale에 의해 키가 큰 카탈로그를 반환하고, 선택 <code>watch()</code>는 콜백에 새로운 것을 전달합니다. 이 한 번은 시작에 내보내기을 태우고, 다시 5 분마다 :</p>
<pre data-lang='typescript title="i18n/remote-i18n.loader"'><code>import { Logger } from '@nestjs/common';
import { I18nLoader, type I18nCatalogs } from '@nestjs/i18n';

/** Catalogs a translation platform exports as one JSON document, fetched again every \`interval\` ms. */
export class RemoteI18nLoader extends I18nLoader {
  private readonly logger = new Logger(RemoteI18nLoader.name);

  constructor(
    private readonly url: string,
    private readonly interval = 5 * 60_000,
  ) {
    super();
  }

  async load(): Promise&lt;I18nCatalogs&gt; {
    const response = await fetch(this.url, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) {
      throw new Error(\`GET \${this.url} answered \${response.status}\`);
    }
    return (await response.json()) as I18nCatalogs;
  }

  watch(onChange: (catalogs: I18nCatalogs) =&gt; void): () =&gt; void {
    const timer = setInterval(() =&gt; {
      this.load().then(onChange, (err: Error) =&gt;
        this.logger.warn(\`Keeping the current catalogs: \${err.message}\`),
      );
    }, this.interval);
    // Polling alone doesn't keep the process alive
    timer.unref();
    return () =&gt; clearInterval(timer);
  }
}</code></pre>
<p><code>loader</code>로 인스턴스를 전달합니다. 창업에 실패한 흠집은 부트 스트랩을 실패하고 실패한 설문 조사는 사용중인 카탈로그를 유지합니다. 모듈은 <code>watch()</code>를 호출하면 초기화되고, <code>watch()</code> 함수는 종료될 때 반환합니다. 새 카탈로그는 첫번째 것 같이 검사되고, 기본 locale를 위한 카탈로그 없이 1개의 적합하지 않는 세트는, 기록되고 무시됩니다. 데이터베이스에서 카탈로그를 읽을려면 <code>loader</code> 클래스를 대신 통과하십시오. 저장소로 즉시 나타낸다. <code>imports</code>의 저장소 모듈을 나열합니다.</p>
<h2 id="use-icu-message-syntax">ICU 메시지 구문을 사용합니다.</h2>
<p>내장 문법은 위주자, 그리고 카탈로그 객체로 복수형을 가지고 있습니다. Crowdin과 Lokalise와 같은 번역 플랫폼은 ICU MessageFormat에서 종종 내보내기 카탈로그를 내보내고 <code>=0</code>, <code>select</code> (애완 동물 종과 같은 값에 따라되는 메시지에 대한), <code>selectordinal</code> (1st, 2nd, 3rd)와 같은 정확한 일치를 가지고 있습니다. 여기에 폴란드 <code>items</code> 메시지는 ICU에 있습니다.</p>
<pre data-lang="json"><code>{
  "items": "{count, plural, one {# produkt} few {# produkty} many {# produktów} other {# produktu}}"
}</code></pre>
<p>다른 구문에 <code>formatter</code> 옵션 플러그. <code>formatter</code>은 <code>I18nMessageFormatter</code>를 확장하고 <code>format()</code>를 구현합니다. 이는 메시지, 인수 및 로컬을 수신합니다. 이 하나의 손은 <a href="https://formatjs.github.io/docs/intl-messageformat/">intl-messageformat</a> 라이브러리에 메시지를, 이는 애플리케이션 설치:</p>
<pre data-lang='typescript title="i18n/icu-message.formatter"'><code>import { I18nMessageFormatter } from '@nestjs/i18n';
import { IntlMessageFormat } from 'intl-messageformat';

export class IcuMessageFormatter extends I18nMessageFormatter {
  // Parsing a message costs far more than formatting it, and the catalogs hold a fixed set
  private readonly compiled = new Map&lt;string, IntlMessageFormat&gt;();

  format(message: string, args: Record&lt;string, unknown&gt;, locale: string): string {
    const key = \`\${locale}\\u0000\${message}\`;
    let compiled = this.compiled.get(key);
    if (!compiled) {
      compiled = new IntlMessageFormat(message, locale, undefined, { ignoreTag: true });
      this.compiled.set(key, compiled);
    }
    return String(compiled.format&lt;unknown&gt;(args));
  }
}</code></pre>
<p><code>ignoreTag</code>은 <code>&lt;</code> 및 <code>&gt;</code>를 텍스트로 유지하며 라이브러리가 부유 한 텍스트 태그를 읽을 수 있습니다. 인스턴스를 통과하거나 <code>formatter</code>과 같은 클래스를 가져옵니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRoot({
  // ...
  formatter: new IcuMessageFormatter(),
}),</code></pre>
<p>장소의 formatter로:</p>
<ul>
<li><strong>튜토리얼 카탈로그는 변경되지 않습니다.</strong> placeholder는 간단한 ICU 인수이며, 복수 객체는 여전히 작동합니다. 모듈은 양식을 선택하고 형식 형식 형식을 선택합니다. 폴란드어 <code>items</code>은 "5 produktów"를 복수 객체로 읽고 위의 ICU 메시지로 읽습니다.</li>
<li><strong>locale는 요청의 것입니다.</strong> <code>de-AT</code>이 독일 카탈로그에서 읽는 메시지는 <code>de-AT</code>에 대한 형식이므로 통화 스타일이 <code>$ 97,95</code>를 읽는 숫자의 인가져오기니다. 기본적으로 locale로 돌아가는 메시지는 기본적으로 locale에 포맷되어 있는데, 문법은 쓰여져 있습니다.</li>
<li>Keys staycheck, 복수는 하지 않습니다. 컴파일러는 숫자 <code>count</code>을 복수 객체에 요구합니다, 하지만 ICU 복수는 문자열을 그것으로 전달합니다, 그래서 인수를 직접 전달합니다.</li>
</ul>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작하고 <code>Accept-Language</code>에서 폴란드어로 주문하십시오.</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -H 'Accept-Language: pl-PL,pl;q=0.9,en;q=0.8' \\
    -d '{"items":[{"productId":"salmon-kibble-2kg","quantity":2},{"productId":"sisal-scratching-post","quantity":3}]}'
{"id":1002,"message":"Dziękujemy! Zamówienie #1002 zostało przyjęte: 5 produktów."}</code></pre>
<p><code>lang</code> 쿼리 매개 변수는 어떤 헤더를 통해 승리합니다.</p>
<pre data-lang="bash"><code>$ curl -X POST 'http://localhost:3000/orders?lang=de' \\
    -H 'Content-Type: application/json' \\
    -d '{"items":[{"productId":"feather-wand","quantity":1}]}'
{"id":1003,"message":"Vielen Dank! Bestellung #1003 ist bestätigt: 1 Produkt."}</code></pre>
<p>순서의 요약을 읽으십시오 #1001 오스트리아 고객으로:</p>
<pre data-lang="bash"><code>$ curl http://localhost:3000/orders/1001 -H 'Accept-Language: de-AT'</code></pre>
<pre data-lang="json"><code>{
  "id": 1001,
  "status": "Versandt",
  "items": "5 Produkte",
  "total": "$ 97,95",
  "placedAt": "14. September 2026"
}</code></pre>
<p><code>x-lang</code> 헤더와 함께 존재하지 않는 주문에 대해 물어보십시오.</p>
<pre data-lang="bash"><code>$ curl http://localhost:3000/orders/999 -H 'x-lang: pl'</code></pre>
<pre data-lang="json"><code>{
  "message": "Nie znaleziono zamówienia #999.",
  "error": "Not Found",
  "statusCode": 404
}</code></pre>
<p>잘못된 명령을 보내:</p>
<pre data-lang="bash"><code>$ curl -X POST 'http://localhost:3000/orders?lang=pl' \\
    -H 'Content-Type: application/json' \\
    -d '{"items":[{"productId":"salmon-kibble-2kg","quantity":0},{"productId":42,"quantity":12}]}'</code></pre>
<pre data-lang="json"><code>{
  "message": [
    "items.0.quantity musi wynosić co najmniej 1",
    "items.1.productId musi być tekstem",
    "items.1.quantity: można zamówić najwyżej 10 sztuk jednego produktu"
  ],
  "error": "Bad Request",
  "statusCode": 400
}</code></pre>
<p>잘못된 배송 주소를 보내:</p>
<pre data-lang="bash"><code>$ curl -X PUT http://localhost:3000/orders/1001/shipping-address \\
    -H 'Content-Type: application/json' \\
    -H 'Accept-Language: de' \\
    -d '{"recipient":"A","city":"Wien","postalCode":"1010","country":"AT"}'</code></pre>
<pre data-lang="json"><code>{
  "message": [
    "recipient muss mindestens 2 Zeichen lang sein",
    "postalCode hat ein ungültiges Format",
    "Wir liefern nur in die USA, nach Polen und nach Deutschland."
  ],
  "error": "Bad Request",
  "statusCode": 400
}</code></pre>
<p>마지막으로, GraphQL에 순서를 쿼리:</p>
<pre data-lang="bash"><code>$ curl -X POST 'http://localhost:3000/graphql?lang=pl' \\
    -H 'Content-Type: application/json' \\
    -d '{"query":"{ order(id: 1001) { id status statusLabel items } }"}'</code></pre>
<pre data-lang="json"><code>{
  "data": {
    "order": {
      "id": 1001,
      "status": "shipped",
      "statusLabel": "Wysłane",
      "items": "5 produktów"
    }
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Intl</code>은 <code>97,95 USD</code>, <code>97,95 $</code> 및 <code>$ 97,95</code>의 공조 공간 (U+00A0)과 함께 양과 통화를 분리합니다. 위의 응답은 일반 공간을 보여줍니다. 테스트에서 포맷된 문자열을 비교할 때 주의하십시오.</p>
</blockquote>
<h2 id="testing">테스트</h2>
<p><a href="#/fundamentals/testing#end-to-end-testing">end-to-end test</a>는 같은 방식으로 언어를 설정한다.</p>
<pre data-lang='typescript title="test/orders.e2e.spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('Orders (e2e)', () =&gt; {
  let app: INestApplication;

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterAll(() =&gt; app.close());

  it('confirms an order in the language of the request', async () =&gt; {
    const res = await request(app.getHttpServer())
      .post('/orders')
      .set('Accept-Language', 'pl-PL,pl;q=0.9')
      .send({ items: [{ productId: 'salmon-kibble-2kg', quantity: 5 }] })
      .expect(201);

    expect(res.body.message).toBe(
      'Dziękujemy! Zamówienie #1002 zostało przyjęte: 5 produktów.',
    );
  });

  it('localizes errors', async () =&gt; {
    const res = await request(app.getHttpServer())
      .get('/orders/999?lang=de')
      .expect(404);

    expect(res.body.message).toBe('Bestellung #999 wurde nicht gefunden.');
  });
});</code></pre>
<p>요청 밖에서 <code>I18nService</code>은 기본 Locale을 사용합니다. HTTP없이 다른 언어로 서비스를 테스트하려면 <code>I18nContext.run()</code> 내부의 전화를 실행하면 요청으로 Locale 전류를 만듭니다.</p>
<pre data-lang='typescript title="test/orders.service.spec"'><code>import { I18nContext } from '@nestjs/i18n';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module.js';
import { OrdersService } from '../src/orders/orders.service.js';

describe('OrdersService', () =&gt; {
  let ordersService: OrdersService;
  let i18nContext: I18nContext;

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    ordersService = moduleRef.get(OrdersService);
    i18nContext = moduleRef.get(I18nContext);
  });

  it.each([
    [1, '1 produkt'],
    [2, '2 produkty'],
    [5, '5 produktów'],
    [22, '22 produkty'],
  ])('describes %i item(s) in Polish', (quantity, expected) =&gt; {
    const order = {
      ...ordersService.findOne(1001),
      items: [{ productId: 'salmon-kibble-2kg', quantity }],
    };
    expect(i18nContext.run('pl', () =&gt; ordersService.describeItems(order))).toBe(expected);
  });

  it('falls back to the default locale outside a request', () =&gt; {
    const order = ordersService.findOne(1001);
    expect(ordersService.describeItems(order)).toBe('5 items');
  });
});</code></pre>
<p>다른 카탈로그와 애플리케이션을 실행하려면, 예를 들어 번역이 누락 키 정책을 테스트하기 위해 제거, 테스트 모듈에로드를 교체 : <code>overrideProvider(I18nLoader).useValue(new InMemoryI18nLoader(catalogs))</code>.</p>
<p><code>'throw'</code> 정책은 테스트 연습 경로에 누락 된 키를 잡아. 카탈로그 테스트는 나머지를 잡습니다. 모든 Locale는 동일한 키와 위주자를 영어로 가지고 있어야하며, 모든 복수 메시지는 언어의 요구를 충족해야 합니다. <code>Intl.PluralRules</code>는 그 형태를 알고 있습니다.</p>
<pre data-lang='typescript title="test/catalogs.spec"'><code>import { JsonI18nLoader, type I18nCatalog } from '@nestjs/i18n';
import { join } from 'node:path';

type Message = string | Record&lt;string, string&gt;;

/** Flattens a catalog to [key, message] pairs; plural forms count as one message. */
function messages(tree: I18nCatalog, prefix = ''): [string, Message][] {
  return Object.entries(tree).flatMap(([name, value]): [string, Message][] =&gt;
    typeof value === 'string' || 'other' in value
      ? [[prefix + name, value as Message]]
      : messages(value, \`\${prefix}\${name}.\`),
  );
}

const placeholders = (message: Message) =&gt;
  [...new Set(JSON.stringify(message).match(/\\{\\w+\\}/g))].sort();

const loader = new JsonI18nLoader({ path: join(import.meta.dirname, '../src/i18n') });
const catalogs = await loader.load();
const english = new Map(messages(catalogs.en));

describe.each(Object.keys(catalogs))('the %s catalog', (lang) =&gt; {
  const translated = new Map(messages(catalogs[lang]));

  it('has the same keys and placeholders as the English one', () =&gt; {
    expect([...translated.keys()].sort()).toEqual([...english.keys()].sort());
    for (const [key, message] of translated) {
      expect(placeholders(message), key).toEqual(placeholders(english.get(key)!));
    }
  });

  it('has every plural form the language needs', () =&gt; {
    const forms = new Intl.PluralRules(lang).resolvedOptions().pluralCategories;
    for (const [key, message] of translated) {
      if (typeof message === 'object') {
        expect(Object.keys(message), key).toEqual(expect.arrayContaining(forms));
      }
    }
  });
});</code></pre>
<p>폴란드어 <code>items</code> 메시지에서 <code>many</code> 양식을 삭제하고 두 번째 테스트는 폴란드의 요구 목록과 실패합니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>카탈로그를 발송합니다. <code>dist/i18n</code>이 <code>nest build</code> 이후에 존재한다는 것을 확인하십시오. 로더는 시작시 디렉터리를 읽었으며 누락 된 디렉터리는 부트 스트랩을 실패합니다.</li>
<li><code>'fallback'</code>을 생산 및 <code>'throw'</code>에 다른 곳에서 사용하고 CI의 카탈로그 테스트를 실행합니다. 가을 경고에 대한 생산 로그를보십시오.</li>
<li><code>watch</code>을 생산합니다. 핫 리로드는 개발 도구입니다.</li>
<li>Pin <code>supportedLocales</code>. <code>i18n</code>의 다른 디렉터리는 <code>watch</code> 활성화를 사용하여 앱이 실행되는 동안 나타나는 것을 포함하여 로컬로됩니다.</li>
<li><code>fallbacks</code>에 서식하는 지역을 추가합니다. 이 지역은 나열되지 않는 기본 언어로 해결되며 기본 언어와 같은 형식입니다.</li>
<li><strong>로컬 외부 요청을 설정합니다.</strong> Cron 작업, 큐 소비자 및 아웃 고링 이메일은 요청이 없습니다, 그래서 <code>I18nService</code>은 기본 로컬로 돌아갑니다, 그리고 <code>t()</code> 기능은 키를 반환합니다. 각 고객의 선호한 Locale를 저장하고, <code>I18nContext.run()</code> 안쪽에 일을 달립니다.</li>
<li><strong>마음의 캐시.</strong> 동일한 URL에 대한 응답은 <code>Accept-Language</code>과 <code>x-lang</code>와 다릅니다. <code>Vary</code>에서 모두 Midware 목록; 캐시 또는 CDN이 그것을 영광으로 파악 확인. <code>lang</code> 쿼리 매개 변수는 URL의 일부이므로 추가가 필요하지 않습니다.</li>
<li><strong>글로벌 접두사에서 GraphQL을 유지하십시오.</strong> <code>setGlobalPrefix()</code>과, 로컬 미들웨어는 접두사 아래 경로만 다룹니다. <code>GraphQLModule</code> <code>useGlobalPrefix: true</code>를 제공하거나, 해결사에 가해지는 것은 로컬(<a href="#/application/i18n#localize-graphql-fields">GraphQL 필드를 Localize</a>)를 보도록 합니다.</li>
<li><strong>HTML에서 끝나는 메시지가 나옵니다.</strong> 고객의 이름과 같은 Arguments는 그들로 삽입됩니다. JSON 응답에 대한 권리는 있지만 HTML 이메일은 다른 텍스트와 같은 메시지를 탈출해야 합니다.</li>
<li>지역 주민의 손에 숫자와 날짜를 유지하고, 통화 및 시간대를 그들 중. <a href="#/application/i18n#format-prices-and-dates">형식 가격과 날짜</a>를 참조하십시오.</li>
</ul>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>I18nModule.forRoot()</code>는 이러한 옵션을 가지고 있습니다. <code>forRootAsync()</code>는 <code>I18nOptionsFactory</code>를 구현하는 사용Class 또는 <code>useExisting</code> 클래스에서 동일한 값을 가져다 줍니다. <code>imports</code>, <code>isGlobal</code> 및 Loader, fixr 또는 formatter 클래스는 최상위 수준에서 유지됩니다. 설정에서 옵션 보기. 해결된 옵션은 <code>I18N_MODULE_OPTIONS</code> 토큰과 함께 주입할 수 있습니다. <a href="#/application/i18n#options-from-configuration">↗ Options from configuration</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>loader</code></td>
<td>*필수</td>
<td>카탈로그가 어디에서 왔는지: <code>JsonI18nLoader</code>, 또는 로더 클래스 Nest 즉석과 같은 <code>I18nLoader</code> 인스턴스. 추가 카탈로그를 참조하고 모듈을 등록하십시오. <a href="#/application/i18n#add-catalogs-and-register-the-module">↗ Add catalogs and register the module</a></td>
</tr>
<tr>
<td><code>resolvers</code></td>
<td><code>[new AcceptLanguageLocaleResolver()]</code></td>
<td>Locale Resolutionrs, 순서에서 시도: 인스턴스, 또는 클래스 Nest 즉석.</td>
</tr>
<tr>
<td><code>formatter</code></td>
<td>내장된 문법</td>
<td><code>I18nMessageFormatter</code> 인스턴스 또는 클래스 Nest 즉석, 문자로 메시지를 변환합니다. ICU 메시지 문법을 참조하십시오. <a href="#/application/i18n#use-icu-message-syntax">↗ Use ICU message syntax</a></td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td><code>'en'</code></td>
<td>해결자가 지원되는 로컬 및 외부 요청을 찾을 때 사용.</td>
</tr>
<tr>
<td><code>supportedLocales</code></td>
<td>로드 된 로컬</td>
<td>로컬은 BCP 47 태그로 요청할 수 있습니다.</td>
</tr>
<tr>
<td><code>fallbacks</code></td>
<td>아무도</td>
<td>로컬에 지도하는 객체는 <code>'de-AT': 'de'</code>과 같은 메시지가 나옵니다. 지원되는 로컬로 키 수를 계산합니다.</td>
</tr>
<tr>
<td><code>missingKey</code></td>
<td><code>'fallback'</code></td>
<td>누락된 키 반환: <code>'fallback'</code>, <code>'key'</code>, <code>'empty'</code>, <code>'throw'</code>, 또는 키와 로컬을 수신 하는 기능. 핸들 누락 키와 다시 로드 카탈로그를 참조. <a href="#/application/i18n#handle-missing-keys-and-reload-catalogs">↗ Handle missing keys and reload catalogs</a></td>
</tr>
<tr>
<td><code>logMissingKeys</code></td>
<td><code>'once'</code></td>
<td>누락된 키와 기본 로컬 미백 <code>'once'</code> 키, <code>'always'</code> 또는 <code>'never'</code>에 대해 경고합니다.</td>
</tr>
<tr>
<td><code>responseHeaders</code></td>
<td><code>true</code></td>
<td><code>Content-Language</code> 및 <code>Vary</code>를 HTTP 응답에 설정합니다.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>아무도</td>
<td>내보내기된 프로바이더 장전기, 결심자 및 체재자 종류가 있는 단위.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>모듈을 세계로 등록합니다.</td>
</tr>
</tbody></table>
<p><code>JsonI18nLoader</code>은 <code>path</code>, 로컬당 하나의 하위디렉터리와 디렉터리를 가지고 <code>watch</code> (기본 <code>false</code>), 파일 변경 시 카탈로그를 다시로드합니다. <code>InMemoryI18nLoader</code>는 locale에 의해 키워진 객체로 카탈로그를 갖는다.</p>
<h3 id="locale-resolvers">Locale의 해결사</h3>
<table>
<thead>
<tr>
<th>Resolver</th>
<th>읽기</th>
<th>기본 이름</th>
</tr>
</thead>
<tbody><tr>
<td><code>QueryLocaleResolver</code></td>
<td>쿼리 매개 변수</td>
<td><code>lang</code></td>
</tr>
<tr>
<td><code>HeaderLocaleResolver</code></td>
<td>요청 헤더</td>
<td><code>x-lang</code></td>
</tr>
<tr>
<td><code>AcceptLanguageLocaleResolver</code></td>
<td><code>Accept-Language</code>, <code>q</code> 값으로 주문한 설명입니다.</td>
<td>아무도</td>
</tr>
<tr>
<td><code>CookieLocaleResolver</code></td>
<td><code>Cookie</code> 헤더의 쿠키</td>
<td><code>lang</code></td>
</tr>
</tbody></table>
<p>사용자 정의 결산자는 <code>LocaleResolver</code>을 확장하고 <code>resolve()</code>를 구현합니다. 이는 요청 <code>headers</code> 및 <code>query</code>를 수신하고 후보자 목록, 후보자 목록 또는 아무것도 반환합니다. <code>headers</code>를 <code>varyHeaders</code>로 읽습니다. <code>afterGuards</code> 세트로, 그것은 감시 후에, 그것의 순위를 지키고, <code>executionContext</code>를, microservices를 위해, WebSocket 출입구 및 GraphQL 구독을 받는다, 받습니다. 고객의 저장된 언어를 사용하십시오. <a href="#/application/i18n#use-the-customers-saved-language">↗ Use the customer's saved language</a></p>
<h3 id="translation-api">번역 API</h3>
<ul>
<li><code>I18nService.t(key, options)</code>: 현재 <code>locale</code>에 대한 번역. <code>options</code>는 <code>args</code>, placeholder 값 (숫자 <code>count</code>는 복수 양식을 선택), <code>locale</code>, 명시된 <code>locale</code>를 선택합니다. 주문 확인을 참조하십시오. <code>I18nService&lt;OtherTranslations&gt;</code>는 다른 카탈로그 모양에 대하여 열쇠를 검사합니다. <a href="#/application/i18n#translate-order-confirmations">↗ Translate order confirmations</a></li>
<li><code>I18nService.translate(key, options)</code>: 체크된 열쇠와 동일, 열쇠를 위한 runtime에 건축했습니다.</li>
<li><code>I18nService.exists(key, locale)</code>: 키가 메시지가 있는지 여부.</li>
<li><code>I18nService.formatNumber(value, options)</code> 및 <code>formatDate(value, options)</code> : <code>locale</code>의 <code>Intl</code> 포맷, 일반 <code>Intl</code> 옵션 플러스 <code>locale</code>. 형식 가격 및 날짜를 참조하십시오. <a href="#/application/i18n#format-prices-and-dates">↗ Format prices and dates</a></li>
<li><code>I18nService.matchLocale(candidate)</code>: 지원되는 것에, 섹션에 저장된 것과 같은 locale를, 또는 <code>undefined</code> 지도합니다.</li>
<li><code>I18nService.defaultLocale</code> 및 <code>supportedLocales</code> : 구성 된 로컬, 언어 선택기.</li>
<li><code>I18nContext.locale</code> 및 <code>I18nContext.run(locale, fn)</code> : 현재 Locale를 읽고, 또는 요청 이외의 코드에 대한 하나의 현재를 만듭니다.</li>
<li><code>I18nContext.setLocale(locale)</code>: 요청의 나머지 부분에 대한 locale를 변경하고 일치하는 locale를 반환, 또는 <code>undefined</code>는 지원되지 않는 한, 아무것도 변경. 요청 밖에서 던지고, microservices, WebSocket Gateways 및 GraphQL 구독을 통해 로컬이 해결되기 전에 실행됩니다.</li>
<li><code>@CurrentLocale()</code>: 현재 locale는 핸들러 매개변수로.</li>
<li><code>t(key, options)</code>: <code>I18nService.t()</code>는 신뢰할 수 없는 주입 없이 코드를 위해. 요청 밖에서, 그것은 열쇠를 반환합니다. 예외를 참조하십시오. <a href="#/application/i18n#localize-exceptions">↗ Localize exceptions</a></li>
</ul>
<h3 id="validation">유효성 검사</h3>
<table>
<thead>
<tr>
<th>내보내기</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>I18nValidationPipe</code></td>
<td><code>ValidationPipe</code> 옵션, <code>namespace</code>(기본 <code>'validation'</code>)과 제약 메시지. <a href="#/application/i18n#localize-validation-messages">Localize validation 메시지</a>를 참조하세요.</td>
</tr>
<tr>
<td><code>I18nStandardSchemaValidationPipe</code></td>
<td><code>StandardSchemaValidationPipe</code> 옵션, <code>namespace</code> 및 <code>issueKeys</code>, 문제의 추가 후보 키를 반환하는 기능을 가지고. Zod를 참조하십시오. <a href="#/application/i18n#with-zod">↗ With Zod</a></td>
</tr>
<tr>
<td><code>i18nValidationMessage(key, args)</code></td>
<td>키에 <code>class-validator</code> 제약을 점합니다.</td>
</tr>
<tr>
<td><code>i18nIssueMessage(key, args)</code></td>
<td>키에서 표준 Schema 문제를 점합니다.</td>
</tr>
<tr>
<td><code>translateValidationErrors(errors, options)</code></td>
<td><code>class-validator</code> 오류를 번역, 당신의 자신의 파이프에 대 한.</td>
</tr>
<tr>
<td><code>translateStandardSchemaIssues(issues, options)</code></td>
<td>Standard Schema 문제를 번역, 파이프를 위해 자신의.</td>
</tr>
</tbody></table>
<h3 id="errors">오류</h3>
<table>
<thead>
<tr>
<th>오류</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>I18nMissingKeyError</code></td>
<td><code>key</code>는 <code>missingKey: 'throw'</code> 아래가 누락되어 있습니다. <code>key</code> 및 <code>locale</code>를 운반하고 <code>HttpException</code>가 아닌 요청이 500으로 실패합니다.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>@nestjs/i18n</code> translates what a Nest application sends back (responses, errors, validation messages, GraphQL fields) into the language of each request.</p>
<p>An online store for cat food and supplies sells to customers in the United States, Poland and Germany, and its order API should answer each of them in their own language. In this tutorial, you'll translate order confirmations (with correct Polish plurals), error messages, validation messages (from <code>class-validator</code>, or from Zod) and GraphQL fields. You'll also format prices and dates for each locale.</p>
<p>The package resolves the locale once per request and keeps it in an <code>AsyncLocalStorage</code> store. Services, exceptions, pipes and GraphQL field resolvers translate without access to the request object, and every provider stays a singleton. It works the same on Express and Fastify, and for microservices and WebSocket gateways too.</p>
<h2 id="installation">Installation</h2>
<p>This tutorial extends the store's order API, which serves customers in English, Polish, and German. Orders are plain objects kept in memory. The example seeds order #1001: two bags of salmon kibble and three packs of clumping litter, $97.95 in total. It was placed on September 14, 2026 and has shipped since.</p>
<p>Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/i18n</code></pre>
<p>The first section derives a type from a JSON file, so enable <code>resolveJsonModule</code> in your <code>tsconfig.json</code>.</p>
<h2 id="add-catalogs-and-register-the-module">Add catalogs and register the module</h2>
<p>Translations live in JSON files, one directory per locale. Each file becomes a namespace named after the file, so the <code>notFound</code> message in <code>orders.json</code> has the key <code>orders.notFound</code>.</p>
<pre data-lang="text"><code>src
├── i18n
│   ├── de
│   │   ├── orders.json
│   │   └── validation.json
│   ├── en
│   │   ├── orders.json
│   │   └── validation.json
│   ├── pl
│   │   ├── orders.json
│   │   └── validation.json
│   └── translations.ts
├── orders
└── app.module.ts</code></pre>
<p>Here's the English catalog for orders. Words in curly braces are placeholders, filled from the arguments you pass when translating. <code>items</code> is a plural message, which <a href="#/application/i18n#translate-order-confirmations">Translate order confirmations</a> explains.</p>
<pre data-lang='json title="src/i18n/en/orders.json"'><code>{
  "items": {
    "one": "{count} item",
    "other": "{count} items"
  },
  "confirmed": "Thank you! Order #{id} is confirmed: {items}.",
  "notFound": "Order #{id} was not found.",
  "invalidId": "The order number must be a whole number.",
  "unknownProduct": "Product {id} is not in our catalog.",
  "tooManyItems": {
    "one": "{path} must not exceed {count} item per product",
    "other": "{path} must not exceed {count} items per product"
  },
  "unsupportedCountry": "We only ship to the United States, Poland and Germany.",
  "status": {
    "pending": "Awaiting payment",
    "paid": "Paid",
    "shipped": "Shipped"
  }
}</code></pre>
<p>The TypeScript compiler doesn't copy JSON files to <code>dist</code>. Add them to the <a href="#/cli/monorepo#assets">assets</a> in <code>nest-cli.json</code>:</p>
<pre data-lang="json"><code>{
  "compilerOptions": {
    "assets": ["i18n/**/*.json"],
    "watchAssets": true
  }
}</code></pre>
<p>Now register <code>I18nModule</code> in the root module:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import {
  AcceptLanguageLocaleResolver,
  HeaderLocaleResolver,
  I18nModule,
  JsonI18nLoader,
  QueryLocaleResolver,
} from '@nestjs/i18n';
import { join } from 'node:path';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    I18nModule.forRoot({
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl', 'de'],
      fallbacks: { 'de-AT': 'de' },
      loader: new JsonI18nLoader({
        path: join(import.meta.dirname, 'i18n'),
      }),
      resolvers: [
        new QueryLocaleResolver('lang'),
        new HeaderLocaleResolver('x-lang'),
        new AcceptLanguageLocaleResolver(),
      ],
    }),
    OrdersModule,
  ],
})
export class AppModule {}</code></pre>
<p>The module is global, and it mounts a middleware on every route that resolves the locale before guards, interceptors, pipes and handlers run. Resolution works like this:</p>
<ul>
<li><strong>Resolvers run in order.</strong> Each returns one or more candidates, and the first candidate that matches a supported locale wins. Here, <code>?lang=pl</code> beats an <code>x-lang</code> header, which beats <code>Accept-Language</code>.</li>
<li><strong><code>Accept-Language</code> is parsed properly.</strong> Languages are ordered by their <code>q</code> values, and unsupported ones are skipped, so <code>fr-CH, fr;q=0.9, de;q=0.8</code> resolves to <code>de</code>.</li>
<li><strong>Regions match their base language.</strong> <code>pl-PL</code> resolves to <code>pl</code>. Nothing to configure.</li>
<li><strong><code>fallbacks</code> keeps a region as a locale of its own.</strong> <code>de-AT</code> resolves to <code>de-AT</code>, and its messages come from <code>de</code>. The locale matters when <a href="#/application/i18n#format-prices-and-dates">formatting prices and dates</a>: Austrian customers get Austrian number formatting. A region that isn't listed, such as <code>de-CH</code>, resolves to plain <code>de</code>.</li>
<li><strong>Nothing matches, or there's no request at all</strong> (a cron job, a queue consumer): the <code>defaultLocale</code> is used.</li>
</ul>
<p><code>CookieLocaleResolver</code> reads a cookie instead, <code>lang</code> by default, for a site that remembers the language a visitor picked. <a href="#/application/i18n#use-the-customers-saved-language">Use the customer's saved language</a> adds a resolver of your own.</p>
<p>Every response says which locale it was written in. The middleware sets <code>Content-Language</code> to the resolved locale and adds the headers the resolvers read to <code>Vary</code>, here <code>Vary: x-lang, Accept-Language</code>, so caches keep one copy per language. Set <code>responseHeaders: false</code> to turn this off.</p>
<p><code>supportedLocales</code> is optional and defaults to the directories the loader finds. Pinning it means a stray directory never becomes a locale.</p>
<p>Finally, give your keys a type. The English catalog is the source of truth, and a type-only import reads its shape at compile time without loading the file. The <code>declare module</code> block registers that shape with the package:</p>
<pre data-lang='typescript title="i18n/translations.ts"'><code>import type orders from './en/orders.json';
import type validation from './en/validation.json';

export interface Translations {
  orders: typeof orders;
  validation: typeof validation;
}

declare module '@nestjs/i18n' {
  interface I18nTypes {
    translations: Translations;
  }
}</code></pre>
<p>From now on, <code>I18nService</code> and the helper functions you'll use to localize exceptions and validation messages, <code>t()</code>, <code>i18nValidationMessage()</code> and <code>i18nIssueMessage()</code>, accept only keys that exist in the English catalog. A typo such as <code>orders.notFund</code> fails to compile, and so does <code>orders.status</code>, because it's a namespace and not a message. A provider that translates from catalogs of another shape, such as a library's, injects <code>I18nService&lt;OtherTranslations&gt;</code>, which checks keys against <code>OtherTranslations</code> instead.</p>
<h2 id="translate-order-confirmations">Translate order confirmations</h2>
<p>When a customer places an order, the API confirms it with a message that includes the number of items. Inject <code>I18nService</code> into <code>OrdersService</code> and call <code>t()</code>:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>@Injectable()
export class OrdersService {
  // ...
  constructor(private readonly i18nService: I18nService) {}

  create(userId: number, dto: CreateOrderDto) {
    const order: Order = {
      id: this.nextId++,
      userId,
      items: dto.items,
      total: this.priceOf(dto.items),
      status: 'pending',
      createdAt: new Date(),
    };
    this.orders.push(order);

    return {
      id: order.id,
      message: this.i18nService.t('orders.confirmed', {
        args: { id: order.id, items: this.describeItems(order) },
      }),
    };
  }

  describeItems(order: Order): string {
    const count = order.items.reduce((sum, item) =&gt; sum + item.quantity, 0);
    return this.i18nService.t('orders.items', { args: { count } });
  }
  // ...
}</code></pre>
<p>You don't pass a locale to <code>t()</code>. It reads the one resolved for the current request, even though <code>OrdersService</code> is a singleton that never sees the request. Set the <code>locale</code> option only to override it, for example when a background job emails a customer in the language saved on their profile. The option is matched the way a request locale is: <code>pl-PL</code> becomes <code>pl</code>, and a locale you don't support becomes the default locale, so an outdated profile value can't break the job.</p>
<p>The controller has nothing locale-specific in it:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    // The Authentication tutorial replaces the fixed customer with the signed-in user.
    return this.ordersService.create(1, dto);
  }
}</code></pre>
<p>English and German have two plural forms. Polish has four, and which one a number takes depends on its last digits. A plural message is an object keyed by plural category:</p>
<pre data-lang='json title="src/i18n/pl/orders.json"'><code>{
  "items": {
    "one": "{count} produkt",
    "few": "{count} produkty",
    "many": "{count} produktów",
    "other": "{count} produktu"
  },
  "confirmed": "Dziękujemy! Zamówienie #{id} zostało przyjęte: {items}.",
  "notFound": "Nie znaleziono zamówienia #{id}.",
  "invalidId": "Numer zamówienia musi być liczbą całkowitą.",
  "unknownProduct": "Produktu {id} nie ma w naszym katalogu.",
  "tooManyItems": {
    "one": "{path}: można zamówić najwyżej {count} sztukę jednego produktu",
    "few": "{path}: można zamówić najwyżej {count} sztuki jednego produktu",
    "many": "{path}: można zamówić najwyżej {count} sztuk jednego produktu",
    "other": "{path}: można zamówić najwyżej {count} sztuki jednego produktu"
  },
  "unsupportedCountry": "Wysyłamy tylko do Stanów Zjednoczonych, Polski i Niemiec.",
  "status": {
    "pending": "Oczekuje na płatność",
    "paid": "Opłacone",
    "shipped": "Wysłane"
  }
}</code></pre>
<p>When the arguments include a numeric <code>count</code>, the service picks the form with <code>Intl.PluralRules</code> for the message's locale. If a category is missing, <code>other</code> is used. The German file mirrors the English one, with <code>one</code> and <code>other</code> forms only.</p>
<table>
<thead>
<tr>
<th>Items</th>
<th>English</th>
<th>Polish</th>
<th>German</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>1 item</td>
<td>1 produkt</td>
<td>1 Produkt</td>
</tr>
<tr>
<td>2</td>
<td>2 items</td>
<td>2 produkty</td>
<td>2 Produkte</td>
</tr>
<tr>
<td>5</td>
<td>5 items</td>
<td>5 produktów</td>
<td>5 Produkte</td>
</tr>
<tr>
<td>22</td>
<td>22 items</td>
<td>22 produkty</td>
<td>22 Produkte</td>
</tr>
</tbody></table>
<p>The confirmation is composed from two messages: the plural phrase is translated first and then inserted into the sentence. Placeholders can't nest, so this is how you combine them.</p>
<p>A placeholder's name is made of letters, digits and underscores. A placeholder you pass no argument for stays in the text as written, and so does any other text in braces. To write a brace next to a name, double it: <code>{{id}}</code> prints <code>{id}</code>. For select, ordinals and exact matches, <a href="#/application/i18n#use-icu-message-syntax">use ICU message syntax</a>.</p>
<blockquote>
<p><strong>Hint</strong> Only the <code>count</code> argument selects a plural form, so name it <code>count</code> in every plural message you translate with <code>t()</code>. Thanks to the registered catalog type, <code>t()</code> doesn't compile without it for plural messages. Validation messages get a <code>count</code> automatically, as <a href="#/application/i18n#localize-validation-messages">Localize validation messages</a> shows.</p>
</blockquote>
<h2 id="localize-exceptions">Localize exceptions</h2>
<p>A missing order should produce a 404 in the customer's language. Translate the message when you throw:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>findOne(id: number): Order {
  const order = this.orders.find((order) =&gt; order.id === id);
  if (!order) {
    throw new NotFoundException(this.i18nService.t('orders.notFound', { args: { id } }));
  }
  return order;
}</code></pre>
<p>The exception carries the finished text, so there is nothing to configure: Nest's default exception filter, your own filters and GraphQL error formatting all receive the translated message. <code>GET /orders/999</code> with <code>x-lang: pl</code> returns:</p>
<pre data-lang="json"><code>{
  "message": "Nie znaleziono zamówienia #999.",
  "error": "Not Found",
  "statusCode": 404
}</code></pre>
<p>Code that has no <code>I18nService</code> at hand can use the <code>t()</code> function instead. It translates for the current request in the same way. Built-in pipes such as <code>ParseIntPipe</code> produce English messages, so give the pipe that parses order IDs an exception factory:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>const orderIdPipe = new ParseIntPipe({
  exceptionFactory: () =&gt; new BadRequestException(t('orders.invalidId')),
});

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}
  // ...

  @Get(':id')
  findOne(@Param('id', orderIdPipe) id: number) {
    return this.ordersService.getSummary(id);
  }
}</code></pre>
<p>The pipe is created once, outside dependency injection, and still answers each request in its own language. You'll write <code>getSummary()</code> in <a href="#/application/i18n#format-prices-and-dates">Format prices and dates</a>.</p>
<p>If your API shapes errors with its own <a href="#/exception-filters#binding-filters">exception filter</a>, for example as RFC 9457 problem details, the filter reads the translated message like any other:</p>
<pre data-lang='typescript title="common/problem-details.filter"'><code>import {
  Catch,
  NotFoundException,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Catch(NotFoundException)
export class ProblemDetailsFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: NotFoundException, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost;
    const response = host.switchToHttp().getResponse();
    httpAdapter.setHeader(response, 'Content-Type', 'application/problem+json');
    httpAdapter.reply(
      response,
      { type: 'about:blank', title: 'Not Found', status: 404, detail: exception.message },
      404,
    );
  }
}</code></pre>
<p>With the filter registered, the same request returns:</p>
<pre data-lang="json"><code>{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "Nie znaleziono zamówienia #999."
}</code></pre>
<h2 id="localize-validation-messages">Localize validation messages</h2>
<p>This step assumes your application validates request bodies with <code>class-validator</code>; if it validates with Zod or another Standard Schema library, read on to <a href="#/application/i18n#with-zod">With Zod</a>. <code>I18nValidationPipe</code> is a drop-in replacement for Nest's <a href="#/application/validation#using-the-built-in-validationpipe"><code>ValidationPipe</code></a>: it accepts the same options and only translates the messages. Bind it where <code>ValidationPipe</code> was, here as an <code>APP_PIPE</code> provider of <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>providers: [
  {
    provide: APP_PIPE,
    useValue: new I18nValidationPipe({ whitelist: true, transform: true }),
  },
],</code></pre>
<p>Start with the DTO for new orders. It uses <code>class-validator</code> decorators without any messages:</p>
<pre data-lang='typescript title="orders/dto/create-order.dto"'><code>import { i18nValidationMessage } from '@nestjs/i18n';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsInt, IsString, Max, Min, ValidateNested } from 'class-validator';

export class OrderItemDto {
  @IsString()
  productId: string;

  @IsInt()
  @Min(1)
  @Max(10, { message: i18nValidationMessage('orders.tooManyItems') })
  quantity: number;
}

export class CreateOrderDto {
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() =&gt; OrderItemDto)
  items: OrderItemDto[];
}</code></pre>
<p>A constraint without a <code>message</code> is looked up in the <code>validation</code> namespace by constraint name: <code>@IsInt()</code> reads <code>validation.isInt</code>, and <code>@Min()</code> reads <code>validation.min</code>. <code>i18nValidationMessage()</code> points a single constraint at a key of your choice, here a store-specific message for the item limit. Messages you write as plain strings are left alone. A message can use these placeholders:</p>
<ul>
<li><code>property</code>: the field name, such as <code>quantity</code>.</li>
<li><code>path</code>: the dotted path from the DTO, such as <code>items.1.quantity</code>. For a top-level field, it's the same as <code>property</code>.</li>
<li><code>value</code>: the rejected value, when it's a string, number or boolean.</li>
<li><code>constraint1</code>, <code>constraint2</code> and so on: the decorator's arguments. A list, such as the values <code>@IsIn()</code> accepts, reads <code>US, PL, DE</code>.</li>
<li><code>count</code>: the first numeric argument, so a plural message agrees with it. <code>@Max(10)</code> selects the form for 10.</li>
</ul>
<p>The item limit is a plural message (see the Polish catalog in <a href="#/application/i18n#translate-order-confirmations">Translate order confirmations</a>), so <code>@Max(10)</code> reads "10 sztuk" in Polish. Here is the Polish <code>validation</code> catalog for the constraints this tutorial uses. <code>minLength</code> is a plural message too, so <code>@MinLength(2)</code> reads "2 znaki" and <code>@MinLength(5)</code> "5 znaków":</p>
<pre data-lang='json title="src/i18n/pl/validation.json"'><code>{
  "isInt": "{path} musi być liczbą całkowitą",
  "isString": "{path} musi być tekstem",
  "min": "{path} musi wynosić co najmniej {constraint1}",
  "arrayNotEmpty": "{path} musi zawierać co najmniej jeden element",
  "minLength": {
    "one": "{path} musi mieć co najmniej {count} znak",
    "few": "{path} musi mieć co najmniej {count} znaki",
    "many": "{path} musi mieć co najmniej {count} znaków",
    "other": "{path} musi mieć co najmniej {count} znaku"
  },
  "matches": "{path} ma nieprawidłowy format"
}</code></pre>
<p>A constraint that has no translation keeps the <code>class-validator</code> message, so you can translate the constraints you use one at a time.</p>
<p>For nested objects, Nest's <code>ValidationPipe</code> puts the parent path in front of each message. <code>I18nValidationPipe</code> leaves translated messages as they are, so each message decides for itself: <code>path</code> gives <code>items.1.quantity</code>, and <code>property</code> gives just <code>quantity</code>. Messages without a translation keep the prefix.</p>
<p>Customers set a shipping address on an order. Its DTO relies on the <code>minLength</code> and <code>matches</code> entries of the catalog, and names a store-specific message for the country:</p>
<pre data-lang='typescript title="orders/dto/shipping-address.dto"'><code>import { i18nValidationMessage } from '@nestjs/i18n';
import { IsIn, Matches, MinLength } from 'class-validator';

export class ShippingAddressDto {
  @MinLength(2)
  recipient: string;

  @MinLength(2)
  city: string;

  @Matches(/^[0-9-]{5,6}$/)
  postalCode: string;

  @IsIn(['US', 'PL', 'DE'], { message: i18nValidationMessage('orders.unsupportedCountry') })
  country: 'US' | 'PL' | 'DE';
}</code></pre>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Put(':id/shipping-address')
updateShippingAddress(
  @Param('id', orderIdPipe) id: number,
  @Body() address: ShippingAddressDto,
) {
  return this.ordersService.updateShippingAddress(id, address);
}</code></pre>
<p>A German customer who sends a one-letter recipient, a four-digit postal code and <code>AT</code> as the country gets three translated messages back. The <a href="#/application/i18n#try-it">Try it</a> section shows the response.</p>
<h3 id="with-zod">With Zod</h3>
<p>If your application validates with Zod, Valibot, ArkType or another <a href="https://standardschema.dev/">Standard Schema</a> library, bind <code>I18nStandardSchemaValidationPipe</code> instead of <code>I18nValidationPipe</code>. It's the drop-in replacement for Nest's <a href="#/application/validation#schema-based-validation"><code>StandardSchemaValidationPipe</code></a>, and an application binds one of the two pipes, not both:</p>
<pre data-lang='typescript title="app.module.ts"'><code>providers: [{ provide: APP_PIPE, useValue: new I18nStandardSchemaValidationPipe() }],</code></pre>
<p>Here are the same inputs as Zod schemas. Library messages are plain strings, so <code>i18nIssueMessage()</code> encodes a translation key in the message itself, which works with any Standard Schema library:</p>
<pre data-lang='typescript title="orders/orders.schemas"'><code>import { i18nIssueMessage } from '@nestjs/i18n';
import { z } from 'zod';

export const orderItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1).max(10, i18nIssueMessage('orders.tooManyItems')),
});

export const createOrderSchema = z.object({
  items: z.array(orderItemSchema).nonempty(),
});
export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;

export const shippingAddressSchema = z.object({
  recipient: z.string().min(2),
  city: z.string().min(2),
  postalCode: z.string().regex(/^[0-9-]{5,6}$/),
  country: z.enum(['US', 'PL', 'DE'], i18nIssueMessage('orders.unsupportedCountry')),
});
export type ShippingAddress = z.infer&lt;typeof shippingAddressSchema&gt;;</code></pre>
<p>The body parameters declare their schema instead of a class:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  createOrderSchema,
  shippingAddressSchema,
  type CreateOrderDto,
  type ShippingAddress,
} from './orders.schemas.js';
// ...
@Post()
create(@Body({ schema: createOrderSchema }) dto: CreateOrderDto) {
  // ...
}

@Put(':id/shipping-address')
updateShippingAddress(
  @Param('id', orderIdPipe) id: number,
  @Body({ schema: shippingAddressSchema }) address: ShippingAddress,
) {
  return this.ordersService.updateShippingAddress(id, address);
}</code></pre>
<p>An issue without an explicit key is looked up by the code the library assigns, from the most specific key to the least:</p>
<ul>
<li><strong>Format first.</strong> A failed regex reads <code>validation.invalid_format.regex</code>.</li>
<li><strong>Then the origin.</strong> Zod reports <code>too_small</code> for short strings, small numbers and short arrays alike, and says which in <code>origin</code>. A short string reads <code>validation.too_small.string</code>, so the catalog can talk about characters without getting numbers wrong.</li>
<li><strong>Then the code alone</strong>, such as <code>validation.too_small</code>.</li>
</ul>
<p>Valibot's issue <code>type</code> works the same way. Messages can use the <code>property</code> and <code>path</code> placeholders as above, the library's own text as <code>message</code>, and the issue's parameters, such as <code>minimum</code> or <code>expected</code>. <code>count</code> holds the numeric <code>minimum</code> or <code>maximum</code>, so "2 znaki" and "5 znaków" both come out right, and so does <code>orders.tooManyItems</code> for <code>.max(10)</code>. Here is the Polish catalog again, with the issue-code entries in front of the constraint names:</p>
<pre data-lang='json title="src/i18n/pl/validation.json"'><code>{
  "invalid_type": "{path} musi być typu {expected}",
  "too_small": {
    "string": {
      "one": "{path} musi mieć co najmniej {count} znak",
      "few": "{path} musi mieć co najmniej {count} znaki",
      "many": "{path} musi mieć co najmniej {count} znaków",
      "other": "{path} musi mieć co najmniej {count} znaku"
    },
    "number": "{path} musi wynosić co najmniej {minimum}",
    "array": "{path} musi zawierać co najmniej jeden element"
  },
  "invalid_format": {
    "regex": "{path} ma nieprawidłowy format"
  },
  "isInt": "{path} musi być liczbą całkowitą",
  "isString": "{path} musi być tekstem",
  "min": "{path} musi wynosić co najmniej {constraint1}",
  "arrayNotEmpty": "{path} musi zawierać co najmniej jeden element",
  "minLength": {
    "one": "{path} musi mieć co najmniej {count} znak",
    "few": "{path} musi mieć co najmniej {count} znaki",
    "many": "{path} musi mieć co najmniej {count} znaków",
    "other": "{path} musi mieć co najmniej {count} znaku"
  },
  "matches": "{path} ma nieprawidłowy format"
}</code></pre>
<p>With these entries, the invalid shipping address from the <a href="#/application/i18n#try-it">Try it</a> section gets the same three German messages as with the class, and the invalid order reads:</p>
<pre data-lang="json"><code>{
  "message": [
    "items.0.quantity musi wynosić co najmniej 1",
    "items.1.productId musi być typu string",
    "items.1.quantity: można zamówić najwyżej 10 sztuk jednego produktu"
  ],
  "error": "Bad Request",
  "statusCode": 400
}</code></pre>
<p>Issues without a translation keep Nest's usual format, the path followed by the library's message.</p>
<h2 id="localize-graphql-fields">Localize GraphQL fields</h2>
<p>This step applies to an application that serves GraphQL with <code>@nestjs/graphql</code>. The mobile app reads orders over GraphQL, through the Apollo driver and a <a href="#/graphql/quick-start#code-first">code first</a> schema registered in <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
}),</code></pre>
<p>The object type exposes raw order data:</p>
<pre data-lang='typescript title="orders/order.model"'><code>import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

@ObjectType('Order')
export class OrderModel {
  @Field(() =&gt; Int)
  id: number;

  @Field()
  status: string;

  @Field(() =&gt; Float)
  total: number;
}</code></pre>
<p>Localized fields are computed by field resolvers, with the same <code>I18nService</code> the REST controller uses:</p>
<pre data-lang='typescript title="orders/orders.resolver"'><code>import { Args, Int, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { I18nService } from '@nestjs/i18n';
import type { Order } from './order.entity.js';
import { OrderModel } from './order.model.js';
import { OrdersService } from './orders.service.js';

@Resolver(() =&gt; OrderModel)
export class OrdersResolver {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly i18nService: I18nService,
  ) {}

  @Query(() =&gt; OrderModel)
  order(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.ordersService.findOne(id);
  }

  @ResolveField(() =&gt; String)
  statusLabel(@Parent() order: Order) {
    return this.i18nService.t(\`orders.status.\${order.status}\`);
  }

  @ResolveField(() =&gt; String)
  items(@Parent() order: Order) {
    return this.ordersService.describeItems(order);
  }
}</code></pre>
<p>The <code>statusLabel</code> key is a template literal built from the <code>OrderStatus</code> union, so the compiler still checks that every status has a label.</p>
<p>On Express, Apollo is mounted after Nest's middleware, so the locale middleware from <a href="#/application/i18n#add-catalogs-and-register-the-module">Add catalogs and register the module</a> wraps every GraphQL operation. <code>?lang</code>, <code>x-lang</code> and <code>Accept-Language</code> work exactly as they do for REST, in resolvers, field resolvers and guards. The <code>NotFoundException</code> thrown by <code>findOne()</code> reaches the client translated, in <code>errors[0].message</code>.</p>
<blockquote>
<p><strong>Warning</strong> The locale middleware doesn't wrap subscriptions, which run over WebSockets, or a GraphQL driver that is mounted outside it. That includes the common case of a <a href="#/faq/global-prefix">global prefix</a>: Nest mounts the middleware under the prefix, while Apollo stays at <code>/graphql</code>, so set <code>useGlobalPrefix: true</code> on <code>GraphQLModule</code> when you use one. Where the middleware doesn't run, the package falls back to a global interceptor, which reads the locale from the request on the GraphQL context (for a subscription, the WebSocket handshake) and runs after guards. Field resolvers, including those of subscription events, are only covered if you set <code>fieldResolverEnhancers: ['interceptors']</code>, guards don't see the locale, and responses carry no <code>Content-Language</code>.</p>
</blockquote>
<h2 id="format-prices-and-dates">Format prices and dates</h2>
<p>The order summary shows the status, the number of items, the total and the order date, formatted the way each customer expects:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>getSummary(id: number) {
  const order = this.findOne(id);
  return {
    id: order.id,
    status: this.i18nService.t(\`orders.status.\${order.status}\`),
    items: this.describeItems(order),
    total: this.i18nService.formatNumber(order.total, { style: 'currency', currency: 'USD' }),
    placedAt: this.i18nService.formatDate(order.createdAt, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }),
  };
}</code></pre>
<p><code>formatNumber()</code> and <code>formatDate()</code> wrap <code>Intl.NumberFormat</code> and <code>Intl.DateTimeFormat</code> with the request's locale. They take the usual <code>Intl</code> options, plus a <code>locale</code> option that overrides the current locale, as in <code>t()</code>. For order #1001:</p>
<table>
<thead>
<tr>
<th>Locale</th>
<th><code>total</code></th>
<th><code>placedAt</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>en</code></td>
<td>$97.95</td>
<td>September 14, 2026</td>
</tr>
<tr>
<td><code>pl</code></td>
<td>97,95 USD</td>
<td>14 września 2026</td>
</tr>
<tr>
<td><code>de</code></td>
<td>97,95 $</td>
<td>14. September 2026</td>
</tr>
<tr>
<td><code>de-AT</code></td>
<td>$ 97,95</td>
<td>14. September 2026</td>
</tr>
</tbody></table>
<p><code>de-AT</code> gets Austrian formatting because the module registration listed it in <code>fallbacks</code>. Its messages still come from the German catalog.</p>
<p>Two things the locale doesn't decide:</p>
<ul>
<li><strong>Currency.</strong> The locale controls how an amount is written, not what it's worth. The store charges in US dollars, so every customer sees USD. Take the currency from the order or the store, never from the locale.</li>
<li><strong>Time zone.</strong> Without <code>timeZone</code>, dates are formatted in the server's time zone, which can shift the day. Pass the customer's time zone if you store one, or format in UTC as here.</li>
</ul>
<h2 id="use-the-customers-saved-language">Use the customer's saved language</h2>
<p>Customers pick a language when they sign up, and the customer record keeps it in a <code>locale</code> field, like the <code>customers</code> table of the <a href="#/application/mail#send-it-in-the-customers-language">mail chapter</a>. Here, <code>CustomersService</code> keeps customers in memory, as <code>OrdersService</code> keeps orders. For a signed-in customer, that choice should beat <code>Accept-Language</code>, which is only their browser's default. The guard of <a href="#/security/authentication"><code>@nestjs/authentication</code></a>, like a Passport guard, puts the signed-in user on <code>request.user</code>.</p>
<p>Resolvers run in the locale middleware, before guards, when nobody is signed in yet. A resolver that sets <code>afterGuards</code> runs after guards instead, and receives the <code>executionContext</code> of the call:</p>
<pre data-lang='typescript title="customers/customer-locale.resolver"'><code>import { Injectable } from '@nestjs/common';
import { LocaleResolver, type LocaleResolverInput } from '@nestjs/i18n';
import { CustomersService } from './customers.service.js';

@Injectable()
export class CustomerLocaleResolver extends LocaleResolver {
  // After guards, the authentication guard has put the signed-in user on the request
  readonly afterGuards = true;

  constructor(private readonly customersService: CustomersService) {
    super();
  }

  resolve({ executionContext }: LocaleResolverInput) {
    const request = executionContext?.switchToHttp().getRequest&lt;{ user?: { id: number } }&gt;();
    const user = request?.user;
    return user ? this.customersService.findOne(user.id)?.locale : undefined;
  }
}</code></pre>
<p>Nest instantiates a resolver class, so it can inject providers. Put it into <code>resolvers</code> at the rank it should have, and import the module that provides what it injects:</p>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRoot({
  // ...
  resolvers: [
    new QueryLocaleResolver('lang'),
    new HeaderLocaleResolver('x-lang'),
    CustomerLocaleResolver,
    new AcceptLanguageLocaleResolver(),
  ],
  imports: [CustomersModule],
  // ...
}),</code></pre>
<p>The order of the resolvers still decides:</p>
<ul>
<li><strong><code>?lang</code> and <code>x-lang</code> win.</strong> They're a choice made for this request, by a language switcher link or an app setting. When one of them matches, the customer resolver doesn't run.</li>
<li><strong>The saved language beats <code>Accept-Language</code>.</strong> Zofia saved Polish, so she reads Polish in any browser. Lukas saved <code>de-AT</code>, which is matched like any candidate, so he gets Austrian formatting.</li>
<li><strong>Anonymous customers, and customers without a supported saved language,</strong> get what the resolvers below it find, here from <code>Accept-Language</code>.</li>
</ul>
<p>Guards see the locale that the resolvers before guards found, and so does the response to an error a guard throws, such as a 401. The handler, and everything after it, sees the customer's. The resolver runs once per request, also for a GraphQL operation with several root fields. Over GraphQL, the request is at <code>GqlExecutionContext.create(executionContext).getContext().req</code>.</p>
<blockquote>
<p><strong>Hint</strong> A response to a signed-in customer now depends on who asks. Such responses are usually private anyway, but if a shared cache stores them, list the header that identifies the customer, such as <code>Authorization</code>, in the resolver's <code>varyHeaders</code>, and the middleware adds it to <code>Vary</code>.</p>
</blockquote>
<p>When customers change their language, answer them in the new one right away. <code>I18nContext.setLocale()</code> changes the locale for the rest of the request, <code>Content-Language</code> included:</p>
<pre data-lang='typescript title="customers/customers.controller"'><code>@Controller('customers')
export class CustomersController {
  constructor(
    private readonly customersService: CustomersService,
    private readonly i18nContext: I18nContext,
    private readonly i18nService: I18nService,
  ) {}

  @Put('me/locale')
  updateLocale(@Req() request: { user: { id: number } }, @Body('locale') locale: string) {
    const supported = this.i18nContext.setLocale(locale);
    if (!supported) {
      throw new BadRequestException(this.i18nService.t('customers.unsupportedLocale'));
    }

    this.customersService.updateLocale(request.user.id, supported);
    return { locale: supported, message: this.i18nService.t('customers.localeUpdated') };
  }
}</code></pre>
<p><code>setLocale()</code> matches the locale the way resolution does and returns the match: <code>de-DE</code> becomes <code>de</code>. For a language the store doesn't write in, it returns <code>undefined</code> and leaves the locale as it was, so the error is in the language the customer is reading. The two messages live in a new <code>customers</code> catalog in each language, registered with <code>customers: typeof customers</code> in <code>Translations</code>:</p>
<pre data-lang='json title="src/i18n/de/customers.json"'><code>{
  "localeUpdated": "Erledigt! Ab jetzt schreiben wir Ihnen auf Deutsch.",
  "unsupportedLocale": "Wir schreiben nur auf Englisch, Polnisch und Deutsch."
}</code></pre>
<h2 id="microservices-and-websocket-gateways">Microservices and WebSocket gateways</h2>
<p>Message handlers and WebSocket gateways don't pass through the HTTP middleware. There, the module resolves the locale in a global interceptor, with the same resolvers, so services, exceptions and the <code>t()</code> function work as they do for HTTP requests.</p>
<p>A message has no headers or query string, but resolvers receive the <code>executionContext</code>, so a resolver can read the locale a producer puts into the message itself. Add it to the <code>resolvers</code> of the microservice's <code>I18nModule</code>:</p>
<pre data-lang='typescript title="common/message-locale.resolver"'><code>import { LocaleResolver, type LocaleResolverInput } from '@nestjs/i18n';

export class MessageLocaleResolver extends LocaleResolver {
  resolve({ executionContext }: LocaleResolverInput) {
    if (executionContext?.getType() !== 'rpc') {
      return undefined;
    }
    return executionContext.switchToRpc().getData&lt;{ locale?: string }&gt;()?.locale;
  }
}</code></pre>
<p>A resolver can read a message's transport metadata the same way, such as the headers of a NATS or Kafka message, from <code>executionContext.switchToRpc().getContext()</code>.</p>
<p>For a gateway, the built-in resolvers read the headers and query string of the connection's upgrade request. Socket.IO keeps that request as the handshake, and the resolvers find it there. The <code>ws</code> library, behind <code>WsAdapter</code> from <code>@nestjs/platform-ws</code>, keeps nothing, so store the request on <code>client.request</code> when a client connects (<code>WsAuthenticator</code> of <code>@nestjs/authentication</code> does the same):</p>
<pre data-lang='typescript title="orders/order-updates.gateway"'><code>@WebSocketGateway({ path: '/orders/updates' })
export class OrderUpdatesGateway implements OnGatewayConnection {
  constructor(private readonly ordersService: OrdersService) {}

  handleConnection(client: WebSocket &amp; { request?: IncomingMessage }, request: IncomingMessage) {
    // The ws library keeps no reference to the upgrade request, whose headers and query the resolvers read
    client.request = request;
  }

  @SubscribeMessage('orders.summary')
  summary(@MessageBody() id: number) {
    return { event: 'orders.summary', data: this.ordersService.getSummary(id) };
  }
}</code></pre>
<p>A client that connects to <code>/orders/updates?lang=de</code> reads German summaries. Interceptors run after guards, so on these paths guards see the default locale, and an error a guard throws is in the default locale. Pipes and handlers see the resolved one, and resolvers with <code>afterGuards</code> need nothing extra: every resolver already runs after guards here.</p>
<h2 id="handle-missing-keys-and-reload-catalogs">Handle missing keys and reload catalogs</h2>
<p>A missing translation should break the build in development and CI, and degrade quietly in production. Here's the final <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { GraphQLModule } from '@nestjs/graphql';
import {
  AcceptLanguageLocaleResolver,
  HeaderLocaleResolver,
  I18nModule,
  I18nValidationPipe,
  JsonI18nLoader,
  QueryLocaleResolver,
} from '@nestjs/i18n';
import { join } from 'node:path';
import { CustomerLocaleResolver } from './customers/customer-locale.resolver.js';
import { CustomersModule } from './customers/customers.module.js';
import { OrdersModule } from './orders/orders.module.js';

const env = process.env.NODE_ENV ?? 'development';

@Module({
  imports: [
    I18nModule.forRoot({
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl', 'de'],
      fallbacks: { 'de-AT': 'de' },
      loader: new JsonI18nLoader({
        path: join(import.meta.dirname, 'i18n'),
        watch: env === 'development',
      }),
      resolvers: [
        new QueryLocaleResolver('lang'),
        new HeaderLocaleResolver('x-lang'),
        CustomerLocaleResolver,
        new AcceptLanguageLocaleResolver(),
      ],
      imports: [CustomersModule],
      missingKey: env === 'production' ? 'fallback' : 'throw',
    }),
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      autoSchemaFile: true,
    }),
    CustomersModule,
    OrdersModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new I18nValidationPipe({ whitelist: true, transform: true }),
    },
  ],
})
export class AppModule {}</code></pre>
<p>The <code>missingKey</code> option decides what happens when a key isn't found for the requested locale:</p>
<ul>
<li><strong><code>'throw'</code> outside production.</strong> <code>t()</code> and <code>translate()</code> throw an <code>I18nMissingKeyError</code>, and the request fails with a 500. A Polish message that exists only in English fails too, because this policy never falls back to the default locale. Vitest sets <code>NODE_ENV</code> to <code>test</code>, so your test suite runs with this policy.</li>
<li><strong><code>'fallback'</code> in production.</strong> A missing Polish message is taken from the default locale, English, and a warning names the key and the locale, once per pair. A key that exists nowhere returns the key itself and logs a warning, once per key.</li>
</ul>
<p>The <code>de-AT</code> to <code>de</code> fallback and region-to-base matching apply under every policy. Validation messages looked up by constraint name or issue code never throw either: a constraint or issue without a translation keeps the library's message. Keys you name with <code>i18nValidationMessage()</code> or <code>i18nIssueMessage()</code> follow the policy, like <code>t()</code>. The other policies are <code>'key'</code>, <code>'empty'</code> and a function that receives the key and the locale.</p>
<blockquote>
<p><strong>Hint</strong> Fallback works per key. When messages are composed as in <a href="#/application/i18n#translate-order-confirmations">Translate order confirmations</a>, a Polish customer can receive an English sentence around a Polish plural. The warning tells you it happened; the catalog test in <a href="#/application/i18n#testing">Testing</a> keeps it from shipping.</p>
</blockquote>
<p>With <code>watch: true</code>, the JSON loader watches the catalog directory and reloads it when a file changes, so translators can edit messages without restarting the app. Enable it in development only:</p>
<ul>
<li><strong>Reloads are atomic.</strong> The whole catalog is re-read and swapped in one step, so a request never sees a mix of old and new messages.</li>
<li><strong>Broken files are ignored.</strong> If a file fails to parse, the previous catalog stays in use, and the error is logged with the file path. The next valid save is picked up.</li>
<li><strong>Watching stops on shutdown.</strong> The watcher closes when the application closes. Call <code>app.enableShutdownHooks()</code> in <code>main.ts</code> to close it on termination signals as well.</li>
</ul>
<p>With <code>watchAssets</code> enabled in <code>nest-cli.json</code>, the CLI copies edited catalogs to <code>dist</code>, where the loader reads them.</p>
<h3 id="options-from-configuration">Options from configuration</h3>
<p>The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, and register the module with <code>forRootAsync()</code>. Its factory receives the injected <code>ConfigService</code> and returns the options:</p>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) =&gt; {
    const env = configService.get&lt;string&gt;('NODE_ENV', 'development');
    return {
      defaultLocale: 'en',
      supportedLocales: ['en', 'pl', 'de'],
      fallbacks: { 'de-AT': 'de' },
      loader: new JsonI18nLoader({
        path: join(import.meta.dirname, 'i18n'),
        watch: env === 'development',
      }),
      missingKey: env === 'production' ? 'fallback' : 'throw',
    };
  },
  // The list has a class, which Nest instantiates, so it stays next to useFactory
  resolvers: [
    new QueryLocaleResolver('lang'),
    new HeaderLocaleResolver('x-lang'),
    CustomerLocaleResolver,
    new AcceptLanguageLocaleResolver(),
  ],
  imports: [CustomersModule],
}),</code></pre>
<p>The factory can return loader, resolver and formatter instances, but not classes: Nest instantiates classes while it builds the module, before any factory runs. So <code>resolvers</code>, which lists <code>CustomerLocaleResolver</code>, stays at the top level with <code>imports</code>. A factory that returns a class, or an option set in both places, fails at startup with a message that names the option.</p>
<p>To keep the options in a class of their own, pass it as <code>useClass</code>. It implements <code>I18nOptionsFactory</code>, and Nest calls its <code>createI18nOptions()</code> method:</p>
<pre data-lang='typescript title="i18n/i18n-config.service"'><code>@Injectable()
export class I18nConfigService implements I18nOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createI18nOptions(): I18nModuleOptions {
    const env = this.configService.get&lt;string&gt;('NODE_ENV', 'development');
    return {
      defaultLocale: 'en',
      // ...
    };
  }
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRootAsync({
  useClass: I18nConfigService,
  resolvers: [
    // ...
  ],
  imports: [CustomersModule],
}),</code></pre>
<p>The options the module ends up with are injectable with the <code>I18N_MODULE_OPTIONS</code> token, for a provider of your own that depends on them.</p>
<h3 id="a-custom-loader">A custom loader</h3>
<p>Translators often work in a translation platform, which exports every catalog as one JSON document. A loader extends <code>I18nLoader</code>: <code>load()</code> returns the catalogs keyed by locale, and the optional <code>watch()</code> passes new ones to a callback, for hot reload. This one fetches the export at startup, and again every five minutes:</p>
<pre data-lang='typescript title="i18n/remote-i18n.loader"'><code>import { Logger } from '@nestjs/common';
import { I18nLoader, type I18nCatalogs } from '@nestjs/i18n';

/** Catalogs a translation platform exports as one JSON document, fetched again every \`interval\` ms. */
export class RemoteI18nLoader extends I18nLoader {
  private readonly logger = new Logger(RemoteI18nLoader.name);

  constructor(
    private readonly url: string,
    private readonly interval = 5 * 60_000,
  ) {
    super();
  }

  async load(): Promise&lt;I18nCatalogs&gt; {
    const response = await fetch(this.url, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) {
      throw new Error(\`GET \${this.url} answered \${response.status}\`);
    }
    return (await response.json()) as I18nCatalogs;
  }

  watch(onChange: (catalogs: I18nCatalogs) =&gt; void): () =&gt; void {
    const timer = setInterval(() =&gt; {
      this.load().then(onChange, (err: Error) =&gt;
        this.logger.warn(\`Keeping the current catalogs: \${err.message}\`),
      );
    }, this.interval);
    // Polling alone doesn't keep the process alive
    timer.unref();
    return () =&gt; clearInterval(timer);
  }
}</code></pre>
<p>Pass an instance as <code>loader</code>. A failed fetch at startup fails the bootstrap, and a failed poll keeps the catalogs in use. The module calls <code>watch()</code> when it initializes, and the function <code>watch()</code> returns when it shuts down. New catalogs are checked like the first ones, and a set that doesn't fit, such as one without a catalog for the default locale, is logged and ignored. To read catalogs from your database, pass a loader class instead, which Nest instantiates with the repository it injects, and list the repository's module in <code>imports</code>.</p>
<h2 id="use-icu-message-syntax">Use ICU message syntax</h2>
<p>The built-in syntax has placeholders, and plural forms as catalog objects. Translation platforms such as Crowdin and Lokalise often export catalogs in ICU MessageFormat instead, which also has exact matches such as <code>=0</code>, <code>select</code> (for a message that depends on a value, such as a pet's species), and <code>selectordinal</code> (1st, 2nd, 3rd). Here is the Polish <code>items</code> message in ICU:</p>
<pre data-lang="json"><code>{
  "items": "{count, plural, one {# produkt} few {# produkty} many {# produktów} other {# produktu}}"
}</code></pre>
<p>The <code>formatter</code> option plugs in another syntax. A formatter extends <code>I18nMessageFormatter</code> and implements <code>format()</code>, which receives the message, the arguments and the locale. This one hands the message to the <a href="https://formatjs.github.io/docs/intl-messageformat/"><code>intl-messageformat</code></a> library, which your application installs:</p>
<pre data-lang='typescript title="i18n/icu-message.formatter"'><code>import { I18nMessageFormatter } from '@nestjs/i18n';
import { IntlMessageFormat } from 'intl-messageformat';

export class IcuMessageFormatter extends I18nMessageFormatter {
  // Parsing a message costs far more than formatting it, and the catalogs hold a fixed set
  private readonly compiled = new Map&lt;string, IntlMessageFormat&gt;();

  format(message: string, args: Record&lt;string, unknown&gt;, locale: string): string {
    const key = \`\${locale}\\u0000\${message}\`;
    let compiled = this.compiled.get(key);
    if (!compiled) {
      compiled = new IntlMessageFormat(message, locale, undefined, { ignoreTag: true });
      this.compiled.set(key, compiled);
    }
    return String(compiled.format&lt;unknown&gt;(args));
  }
}</code></pre>
<p><code>ignoreTag</code> keeps <code>&lt;</code> and <code>&gt;</code> as text, where the library would otherwise read rich-text tags. Pass an instance, or a class that Nest instantiates, as <code>formatter</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>I18nModule.forRoot({
  // ...
  formatter: new IcuMessageFormatter(),
}),</code></pre>
<p>With the formatter in place:</p>
<ul>
<li><strong>The tutorial's catalogs work unchanged.</strong> A placeholder is a simple ICU argument, and plural objects still work: the module picks the form, and the formatter formats it. Polish <code>items</code> reads "5 produktów" as a plural object and as the ICU message above.</li>
<li><strong>The locale is the request's.</strong> A message that <code>de-AT</code> reads from the German catalog is formatted for <code>de-AT</code>, so a number argument with a currency style reads <code>$ 97,95</code>. A message that fell back to the default locale is formatted for the default locale, whose grammar it's written in.</li>
<li><strong>Keys stay checked, plural counts don't.</strong> The compiler requires a numeric <code>count</code> for a plural object, but an ICU plural is a string to it, so pass its argument yourself.</li>
</ul>
<h2 id="try-it">Try it</h2>
<p>Start the application and place an order with Polish in <code>Accept-Language</code>:</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -H 'Accept-Language: pl-PL,pl;q=0.9,en;q=0.8' \\
    -d '{"items":[{"productId":"salmon-kibble-2kg","quantity":2},{"productId":"sisal-scratching-post","quantity":3}]}'
{"id":1002,"message":"Dziękujemy! Zamówienie #1002 zostało przyjęte: 5 produktów."}</code></pre>
<p>The <code>lang</code> query parameter wins over any header:</p>
<pre data-lang="bash"><code>$ curl -X POST 'http://localhost:3000/orders?lang=de' \\
    -H 'Content-Type: application/json' \\
    -d '{"items":[{"productId":"feather-wand","quantity":1}]}'
{"id":1003,"message":"Vielen Dank! Bestellung #1003 ist bestätigt: 1 Produkt."}</code></pre>
<p>Read the summary of order #1001 as an Austrian customer:</p>
<pre data-lang="bash"><code>$ curl http://localhost:3000/orders/1001 -H 'Accept-Language: de-AT'</code></pre>
<pre data-lang="json"><code>{
  "id": 1001,
  "status": "Versandt",
  "items": "5 Produkte",
  "total": "$ 97,95",
  "placedAt": "14. September 2026"
}</code></pre>
<p>Ask for an order that doesn't exist, with the <code>x-lang</code> header:</p>
<pre data-lang="bash"><code>$ curl http://localhost:3000/orders/999 -H 'x-lang: pl'</code></pre>
<pre data-lang="json"><code>{
  "message": "Nie znaleziono zamówienia #999.",
  "error": "Not Found",
  "statusCode": 404
}</code></pre>
<p>Send an invalid order:</p>
<pre data-lang="bash"><code>$ curl -X POST 'http://localhost:3000/orders?lang=pl' \\
    -H 'Content-Type: application/json' \\
    -d '{"items":[{"productId":"salmon-kibble-2kg","quantity":0},{"productId":42,"quantity":12}]}'</code></pre>
<pre data-lang="json"><code>{
  "message": [
    "items.0.quantity musi wynosić co najmniej 1",
    "items.1.productId musi być tekstem",
    "items.1.quantity: można zamówić najwyżej 10 sztuk jednego produktu"
  ],
  "error": "Bad Request",
  "statusCode": 400
}</code></pre>
<p>Send an invalid shipping address:</p>
<pre data-lang="bash"><code>$ curl -X PUT http://localhost:3000/orders/1001/shipping-address \\
    -H 'Content-Type: application/json' \\
    -H 'Accept-Language: de' \\
    -d '{"recipient":"A","city":"Wien","postalCode":"1010","country":"AT"}'</code></pre>
<pre data-lang="json"><code>{
  "message": [
    "recipient muss mindestens 2 Zeichen lang sein",
    "postalCode hat ein ungültiges Format",
    "Wir liefern nur in die USA, nach Polen und nach Deutschland."
  ],
  "error": "Bad Request",
  "statusCode": 400
}</code></pre>
<p>Finally, query the order over GraphQL:</p>
<pre data-lang="bash"><code>$ curl -X POST 'http://localhost:3000/graphql?lang=pl' \\
    -H 'Content-Type: application/json' \\
    -d '{"query":"{ order(id: 1001) { id status statusLabel items } }"}'</code></pre>
<pre data-lang="json"><code>{
  "data": {
    "order": {
      "id": 1001,
      "status": "shipped",
      "statusLabel": "Wysłane",
      "items": "5 produktów"
    }
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Intl</code> separates the amount and the currency with a no-break space (U+00A0) in <code>97,95 USD</code>, <code>97,95 $</code> and <code>$ 97,95</code>. The responses above show a regular space. Keep that in mind when you compare formatted strings in tests.</p>
</blockquote>
<h2 id="testing">Testing</h2>
<p>An <a href="#/fundamentals/testing#end-to-end-testing">end-to-end test</a> sets the language the same way a client does:</p>
<pre data-lang='typescript title="test/orders.e2e.spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('Orders (e2e)', () =&gt; {
  let app: INestApplication;

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
  });

  afterAll(() =&gt; app.close());

  it('confirms an order in the language of the request', async () =&gt; {
    const res = await request(app.getHttpServer())
      .post('/orders')
      .set('Accept-Language', 'pl-PL,pl;q=0.9')
      .send({ items: [{ productId: 'salmon-kibble-2kg', quantity: 5 }] })
      .expect(201);

    expect(res.body.message).toBe(
      'Dziękujemy! Zamówienie #1002 zostało przyjęte: 5 produktów.',
    );
  });

  it('localizes errors', async () =&gt; {
    const res = await request(app.getHttpServer())
      .get('/orders/999?lang=de')
      .expect(404);

    expect(res.body.message).toBe('Bestellung #999 wurde nicht gefunden.');
  });
});</code></pre>
<p>Outside a request, <code>I18nService</code> uses the default locale. To test a service in another language without HTTP, run the call inside <code>I18nContext.run()</code>, which makes the locale current as a request would:</p>
<pre data-lang='typescript title="test/orders.service.spec"'><code>import { I18nContext } from '@nestjs/i18n';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module.js';
import { OrdersService } from '../src/orders/orders.service.js';

describe('OrdersService', () =&gt; {
  let ordersService: OrdersService;
  let i18nContext: I18nContext;

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    ordersService = moduleRef.get(OrdersService);
    i18nContext = moduleRef.get(I18nContext);
  });

  it.each([
    [1, '1 produkt'],
    [2, '2 produkty'],
    [5, '5 produktów'],
    [22, '22 produkty'],
  ])('describes %i item(s) in Polish', (quantity, expected) =&gt; {
    const order = {
      ...ordersService.findOne(1001),
      items: [{ productId: 'salmon-kibble-2kg', quantity }],
    };
    expect(i18nContext.run('pl', () =&gt; ordersService.describeItems(order))).toBe(expected);
  });

  it('falls back to the default locale outside a request', () =&gt; {
    const order = ordersService.findOne(1001);
    expect(ordersService.describeItems(order)).toBe('5 items');
  });
});</code></pre>
<p>To run the application with other catalogs, for example with a translation removed to test the missing-key policy, replace the loader on the testing module: <code>overrideProvider(I18nLoader).useValue(new InMemoryI18nLoader(catalogs))</code>.</p>
<p>The <code>'throw'</code> policy catches missing keys on the paths your tests exercise. A catalog test catches the rest: every locale must have the same keys and placeholders as English, and every plural message must have the forms its language needs. <code>Intl.PluralRules</code> knows which forms those are:</p>
<pre data-lang='typescript title="test/catalogs.spec"'><code>import { JsonI18nLoader, type I18nCatalog } from '@nestjs/i18n';
import { join } from 'node:path';

type Message = string | Record&lt;string, string&gt;;

/** Flattens a catalog to [key, message] pairs; plural forms count as one message. */
function messages(tree: I18nCatalog, prefix = ''): [string, Message][] {
  return Object.entries(tree).flatMap(([name, value]): [string, Message][] =&gt;
    typeof value === 'string' || 'other' in value
      ? [[prefix + name, value as Message]]
      : messages(value, \`\${prefix}\${name}.\`),
  );
}

const placeholders = (message: Message) =&gt;
  [...new Set(JSON.stringify(message).match(/\\{\\w+\\}/g))].sort();

const loader = new JsonI18nLoader({ path: join(import.meta.dirname, '../src/i18n') });
const catalogs = await loader.load();
const english = new Map(messages(catalogs.en));

describe.each(Object.keys(catalogs))('the %s catalog', (lang) =&gt; {
  const translated = new Map(messages(catalogs[lang]));

  it('has the same keys and placeholders as the English one', () =&gt; {
    expect([...translated.keys()].sort()).toEqual([...english.keys()].sort());
    for (const [key, message] of translated) {
      expect(placeholders(message), key).toEqual(placeholders(english.get(key)!));
    }
  });

  it('has every plural form the language needs', () =&gt; {
    const forms = new Intl.PluralRules(lang).resolvedOptions().pluralCategories;
    for (const [key, message] of translated) {
      if (typeof message === 'object') {
        expect(Object.keys(message), key).toEqual(expect.arrayContaining(forms));
      }
    }
  });
});</code></pre>
<p>Delete the <code>many</code> form from the Polish <code>items</code> message, and the second test fails with the list of forms Polish needs.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Ship the catalogs.</strong> Check that <code>dist/i18n</code> exists after <code>nest build</code>. The loader reads the directory at startup, and a missing directory fails the bootstrap.</li>
<li><strong>Use <code>'fallback'</code> in production and <code>'throw'</code> everywhere else</strong>, and run the catalog test in CI. Watch production logs for fallback warnings.</li>
<li><strong>Turn off <code>watch</code> in production.</strong> Hot reload is a development tool.</li>
<li><strong>Pin <code>supportedLocales</code>.</strong> Otherwise every directory under <code>i18n</code> becomes a locale, including one that appears while the app is running with <code>watch</code> enabled.</li>
<li><strong>Add formatting regions to <code>fallbacks</code>.</strong> A region resolves to its base language unless it's listed, and then it's formatted like the base language too.</li>
<li><strong>Set the locale outside requests.</strong> Cron jobs, queue consumers and outgoing emails have no request, so <code>I18nService</code> falls back to the default locale there, and the <code>t()</code> function returns the key. Save each customer's preferred locale, and run the work inside <code>I18nContext.run()</code>.</li>
<li><strong>Mind caches.</strong> Responses to the same URL differ by <code>Accept-Language</code> and <code>x-lang</code>. The middleware lists both in <code>Vary</code>; check that your cache or CDN honors it. The <code>lang</code> query parameter is part of the URL, so it needs nothing extra.</li>
<li><strong>Keep GraphQL under the global prefix.</strong> With <code>setGlobalPrefix()</code>, the locale middleware only covers routes under the prefix. Give <code>GraphQLModule</code> <code>useGlobalPrefix: true</code>, or guards on resolvers stop seeing the locale (see <a href="#/application/i18n#localize-graphql-fields">Localize GraphQL fields</a>).</li>
<li><strong>Escape messages that end up in HTML.</strong> Arguments such as a customer's name are inserted as they are. That's right for JSON responses, but an HTML email must escape the message like any other text.</li>
<li><strong>Keep numbers and dates in the locale's hands, and currency and time zone out of them.</strong> See <a href="#/application/i18n#format-prices-and-dates">Format prices and dates</a>.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>I18nModule.forRoot()</code> takes these options. <code>forRootAsync()</code> takes the same values from its factory (<code>useFactory</code> with <code>inject</code>, or a <code>useClass</code> or <code>useExisting</code> class that implements <code>I18nOptionsFactory</code>), while <code>imports</code>, <code>isGlobal</code> and loader, resolver or formatter classes stay at the top level. See <a href="#/application/i18n#options-from-configuration">Options from configuration</a>. The resolved options are injectable with the <code>I18N_MODULE_OPTIONS</code> token.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>loader</code></td>
<td>required</td>
<td>Where catalogs come from: an <code>I18nLoader</code> instance such as <code>JsonI18nLoader</code>, or a loader class Nest instantiates. See <a href="#/application/i18n#add-catalogs-and-register-the-module">Add catalogs and register the module</a>.</td>
</tr>
<tr>
<td><code>resolvers</code></td>
<td><code>[new AcceptLanguageLocaleResolver()]</code></td>
<td>Locale resolvers, tried in order: instances, or classes Nest instantiates.</td>
</tr>
<tr>
<td><code>formatter</code></td>
<td>the built-in syntax</td>
<td>An <code>I18nMessageFormatter</code> instance, or a class Nest instantiates, that turns messages into text. See <a href="#/application/i18n#use-icu-message-syntax">Use ICU message syntax</a>.</td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td><code>'en'</code></td>
<td>Used when no resolver finds a supported locale, and outside requests.</td>
</tr>
<tr>
<td><code>supportedLocales</code></td>
<td>the loaded locales</td>
<td>The locales a request can get, as BCP 47 tags.</td>
</tr>
<tr>
<td><code>fallbacks</code></td>
<td>none</td>
<td>An object that maps a locale to the one its messages come from, such as <code>'de-AT': 'de'</code>. Keys count as supported locales.</td>
</tr>
<tr>
<td><code>missingKey</code></td>
<td><code>'fallback'</code></td>
<td>What a missing key returns: <code>'fallback'</code>, <code>'key'</code>, <code>'empty'</code>, <code>'throw'</code>, or a function that receives the key and the locale. See <a href="#/application/i18n#handle-missing-keys-and-reload-catalogs">Handle missing keys and reload catalogs</a>.</td>
</tr>
<tr>
<td><code>logMissingKeys</code></td>
<td><code>'once'</code></td>
<td>Warn about missing keys and default-locale fallbacks <code>'once'</code> per key, <code>'always'</code>, or <code>'never'</code>.</td>
</tr>
<tr>
<td><code>responseHeaders</code></td>
<td><code>true</code></td>
<td>Set <code>Content-Language</code> and <code>Vary</code> on HTTP responses.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>none</td>
<td>Modules whose exported providers loader, resolver and formatter classes inject.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Register the module globally.</td>
</tr>
</tbody></table>
<p><code>JsonI18nLoader</code> takes <code>path</code>, the directory with one subdirectory per locale, and <code>watch</code> (default <code>false</code>), which reloads catalogs when a file changes. <code>InMemoryI18nLoader</code> takes the catalogs as an object keyed by locale.</p>
<h3 id="locale-resolvers">Locale resolvers</h3>
<table>
<thead>
<tr>
<th>Resolver</th>
<th>Reads</th>
<th>Default name</th>
</tr>
</thead>
<tbody><tr>
<td><code>QueryLocaleResolver</code></td>
<td>a query parameter</td>
<td><code>lang</code></td>
</tr>
<tr>
<td><code>HeaderLocaleResolver</code></td>
<td>a request header</td>
<td><code>x-lang</code></td>
</tr>
<tr>
<td><code>AcceptLanguageLocaleResolver</code></td>
<td><code>Accept-Language</code>, ordered by <code>q</code> values</td>
<td>none</td>
</tr>
<tr>
<td><code>CookieLocaleResolver</code></td>
<td>a cookie in the <code>Cookie</code> header</td>
<td><code>lang</code></td>
</tr>
</tbody></table>
<p>A custom resolver extends <code>LocaleResolver</code> and implements <code>resolve()</code>, which receives the request <code>headers</code> and <code>query</code>, and returns a candidate, a list of candidates, or nothing. It lists the headers it reads in <code>varyHeaders</code>. With <code>afterGuards</code> set, it runs after guards, keeping its rank, and receives the <code>executionContext</code>, as every resolver does for microservices, WebSocket gateways and GraphQL subscriptions. See <a href="#/application/i18n#use-the-customers-saved-language">Use the customer's saved language</a>.</p>
<h3 id="translation-api">Translation API</h3>
<ul>
<li><code>I18nService.t(key, options)</code>: translates for the current locale. <code>options</code> takes <code>args</code>, the placeholder values (a numeric <code>count</code> selects the plural form), and <code>locale</code>, an explicit locale. See <a href="#/application/i18n#translate-order-confirmations">Translate order confirmations</a>. <code>I18nService&lt;OtherTranslations&gt;</code> checks keys against another catalog shape.</li>
<li><code>I18nService.translate(key, options)</code>: the same with an unchecked key, for keys built at runtime.</li>
<li><code>I18nService.exists(key, locale)</code>: whether a key has a message.</li>
<li><code>I18nService.formatNumber(value, options)</code> and <code>formatDate(value, options)</code>: <code>Intl</code> formatting in the current locale, with the usual <code>Intl</code> options plus <code>locale</code>. See <a href="#/application/i18n#format-prices-and-dates">Format prices and dates</a>.</li>
<li><code>I18nService.matchLocale(candidate)</code>: maps a locale, such as one saved on a profile, to a supported one, or <code>undefined</code>.</li>
<li><code>I18nService.defaultLocale</code> and <code>supportedLocales</code>: the configured locales, for a language picker.</li>
<li><code>I18nContext.locale</code> and <code>I18nContext.run(locale, fn)</code>: read the current locale, or make one current for code outside a request.</li>
<li><code>I18nContext.setLocale(locale)</code>: changes the locale for the rest of the request and returns the matched locale, or <code>undefined</code> for an unsupported one, which changes nothing. It throws outside a request, and on microservices, WebSocket gateways and GraphQL subscriptions in guards, which run before the locale is resolved.</li>
<li><code>@CurrentLocale()</code>: the current locale as a handler parameter.</li>
<li><code>t(key, options)</code>: <code>I18nService.t()</code> for code without dependency injection. Outside a request, it returns the key. See <a href="#/application/i18n#localize-exceptions">Localize exceptions</a>.</li>
</ul>
<h3 id="validation">Validation</h3>
<table>
<thead>
<tr>
<th>Export</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>I18nValidationPipe</code></td>
<td>Takes the <code>ValidationPipe</code> options, plus <code>namespace</code> (default <code>'validation'</code>) for constraint messages. See <a href="#/application/i18n#localize-validation-messages">Localize validation messages</a>.</td>
</tr>
<tr>
<td><code>I18nStandardSchemaValidationPipe</code></td>
<td>Takes the <code>StandardSchemaValidationPipe</code> options, plus <code>namespace</code> and <code>issueKeys</code>, a function that returns extra candidate keys for an issue. See <a href="#/application/i18n#with-zod">With Zod</a>.</td>
</tr>
<tr>
<td><code>i18nValidationMessage(key, args)</code></td>
<td>Points a <code>class-validator</code> constraint at a key.</td>
</tr>
<tr>
<td><code>i18nIssueMessage(key, args)</code></td>
<td>Points a Standard Schema issue at a key.</td>
</tr>
<tr>
<td><code>translateValidationErrors(errors, options)</code></td>
<td>Translates <code>class-validator</code> errors, for pipes of your own.</td>
</tr>
<tr>
<td><code>translateStandardSchemaIssues(issues, options)</code></td>
<td>Translates Standard Schema issues, for pipes of your own.</td>
</tr>
</tbody></table>
<h3 id="errors">Errors</h3>
<table>
<thead>
<tr>
<th>Error</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>I18nMissingKeyError</code></td>
<td>A key is missing under <code>missingKey: 'throw'</code>. It carries <code>key</code> and <code>locale</code>, and isn't an <code>HttpException</code>, so the request fails with a 500.</td>
</tr>
</tbody></table>
`
})
