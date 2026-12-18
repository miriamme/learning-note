registerDocument("/migrating/fastapi", {
  ko: `<p>Nest는 대부분의 Node.js 프레임워크가 수행하기보다 FastAPI에 더 가까이있을 것입니다. 경로는 데코레이터와 선언되며, 요청 기관은 스키마에 대한 검증되며, API는 엔드에서 엔드로 동기화되며, OpenAPI 문서는 코드에서 생성됩니다. 어떤 변경은 언어, TypeScript, 그리고 코드의 모양입니다. FastAPI는 매개 변수로 의존성을 선언하는 함수의 집합입니다. Nest는 클래스의 집합이며, 모듈로 그룹화되어, 생성자에 의존성을 부여합니다. 로그인, 권한, 구성, 배경 작업 및 나머지는 공식 패키지에서 온다.</p>
<p>이 페이지는 FastAPI 개념을 Nest와 동일하게, 짧은 코드 측과 함께 사이드. 그것은 다른 것과 끝, 이는 문법보다 더 많은. <a href="#/migrating/fastapi#whats-different">↗ 두 환경의 차이점</a></p>
<h2 id="at-a-glance">한눈에 비교하기</h2>
<table>
<thead>
<tr>
<th>FastAPI</th>
<th>Nest</th>
<th>관련 문서</th>
</tr>
</thead>
<tbody><tr>
<td><code>uvicorn main:app --reload</code></td>
<td><code>npm run start:dev</code></td>
<td><a href="#/first-steps">첫 프로젝트 만들기</a></td>
</tr>
<tr>
<td><code>APIRouter</code>과 <code>include_router()</code></td>
<td>컨트롤러를 설명하고 모듈로 그룹화했습니다.</td>
<td><a href="#/controllers">컨트롤러</a>, <a href="#/modules">모듈</a></td>
</tr>
<tr>
<td>경로 작업 설명 : <code>@router.get()</code>, <code>@router.post()</code>.</td>
<td>루트 데코레이터에 대해 설명합니다. <code>@Get()</code>, <code>@Post()</code>.</td>
<td><a href="#/controllers">컨트롤러</a></td>
</tr>
<tr>
<td>Pydantic 요청 모델</td>
<td><code>@Body()</code>의 스키마, Zod 또는 다른 표준 슈마 라이브러리</td>
<td><a href="#/application/validation">유효성 검사</a></td>
</tr>
<tr>
<td><code>response_model</code></td>
<td><code>StandardSchemaSerializerInterceptor</code></td>
<td><a href="#/application/serialization">직렬화</a></td>
</tr>
<tr>
<td><code>Depends()</code></td>
<td>프로바이더를 설명하고, 생성자에 주입.</td>
<td><a href="#/providers">프로바이더</a></td>
</tr>
<tr>
<td>요청을 읽는 종속</td>
<td>가드, 파이프 및 매개 변수의 데코레이터</td>
<td><a href="#/guards">가드</a>, <a href="#/custom-decorators">사용자 정의 데코레이터</a></td>
</tr>
<tr>
<td><code>yield</code>과의 의존도</td>
<td>Lifecycle 걸이, 또는 요구된 프로바이더</td>
<td><a href="#/fundamentals/lifecycle-events">생명주기 이벤트</a></td>
</tr>
<tr>
<td><code>app.dependency_overrides</code></td>
<td>테스트 모듈에서 <code>overrideProvider()</code></td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
<tr>
<td><code>HTTPException</code>, <code>@app.exception_handler()</code></td>
<td><code>HttpException</code>, 예외 필터</td>
<td><a href="#/exception-filters">예외 필터</a></td>
</tr>
<tr>
<td>Middleware, <code>CORSMiddleware</code></td>
<td>Middleware, <code>app.enableCors()</code></td>
<td><a href="#/middleware">Middleware</a>, <a href="#/security/cors">CORS</a></td>
</tr>
<tr>
<td><code>OAuth2PasswordBearer</code>, <code>Security()</code>를 범위로</td>
<td><code>@nestjs/authentication</code>과 <code>@nestjs/authorization</code></td>
<td><a href="#/security/authentication">인증</a>, <a href="#/security/authorization">인가</a></td>
</tr>
<tr>
<td>pydantic-settings <code>BaseSettings</code></td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">설정</a></td>
</tr>
<tr>
<td>SQLAlchemy 또는 SQLModel 및 Alembic</td>
<td>Drizzle 또는 TypeORM 및 그 이전 도구</td>
<td><a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td><code>BackgroundTasks</code>, Celery, ARQ</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">큐</a></td>
</tr>
<tr>
<td><code>lifespan</code></td>
<td><code>onModuleInit()</code>, <code>onApplicationShutdown()</code></td>
<td><a href="#/fundamentals/lifecycle-events">생명주기 이벤트</a></td>
</tr>
<tr>
<td><code>StreamingResponse</code>, 서버 상태 이벤트</td>
<td>Async 발전기, <code>@Sse()</code></td>
<td>스트리밍 응답, Server-Sent 이벤트 <a href="#/http/streaming-responses">↗ 응답 스트리밍</a> <a href="#/http/server-sent-events">↗ 서버 전송 이벤트(SSE)</a></td>
</tr>
<tr>
<td><code>@app.websocket()</code></td>
<td>게이트웨이</td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
<tr>
<td><code>/docs</code>과 <code>/openapi.json</code></td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td><code>TestClient</code></td>
<td><code>@nestjs/testing</code>과 Supertest</td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">프로젝트 시작</h2>
<p>FastAPI 프로젝트는 종종 <code>main.py</code>을 시작합니다. Nest CLI는 루트 모듈, 컨트롤러, 서비스 및 테스트를 사용하여 프로젝트를 생성합니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api
$ cd orders-api
$ npm run start:dev</code></pre>
<p><code>npm run start:dev</code>는 <code>uvicorn --reload</code>와 같은 파일 변경이 있을 때 애플리케이션을 다시 시작합니다. <code>nest generate resource orders</code>는 컨트롤러, 서비스, DTO 및 테스트 파일이있는 모듈을 추가합니다. CLI 사용량을 참조하십시오. <a href="#/cli/usages">↗ CLI usages</a></p>
<p>입력점은 <code>main.ts</code>이며, <code>app = FastAPI()</code> 및 <code>uvicorn</code> 명령을 함께 생성하는 경우:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h2 id="routers-become-controllers-and-modules">라우터가 컨트롤러 및 모듈이되었습니다.</h2>
<p>QuickAPI 라우터 그룹 경로 작업은 접두사에서, 애플리케이션은 다음과 같습니다:</p>
<pre data-lang="python"><code># orders/router.py
router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("/{order_id}", response_model=OrderOut)
async def get_order(
    order_id: UUID,
    user: User = Depends(get_current_user),
    orders: OrdersService = Depends(get_orders_service),
):
    order = await orders.find_one(user, order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@router.post("", status_code=201, response_model=OrderOut)
async def create_order(
    body: CreateOrder,
    user: User = Depends(get_current_user),
    orders: OrdersService = Depends(get_orders_service),
):
    return await orders.place(user, body)

# main.py
app.include_router(orders.router)</code></pre>
<p>Nest에서 라우터는 컨트롤러 클래스입니다. 접두사는 <code>@Controller()</code>에 이동, 각 방법은 경로 작동, 그리고 각 작업이 한 번 주입되는 의존성, 생성기로:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { createOrderSchema, type CreateOrder } from './create-order.schema.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post()
  create(
    @CurrentUser() user: User,
    @Body({ schema: createOrderSchema }) body: CreateOrder,
  ) {
    return this.ordersService.place(user, body);
  }
}</code></pre>
<p>컨트롤러는 프로바이더와 함께 모듈에 나열되어 있습니다. 루트 모듈은 <code>include_router()</code>이 라우터를 추가하므로 기능 모듈을 가져옵니다.</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>주요 차이는 다음과 같습니다.</p>
<ul>
<li>Route 매개 변수는 <code>:id</code>을 작성하고, FastAPI는 버팀대의 이름을 넣어. 매개변수의 유형 표기는 변환되지 않습니다: 경로 및 쿼리 매개 변수는 문자열로 도착, <code>ParseUUIDPipe</code> 또는 <code>ParseIntPipe</code>와 같은 파이프는 변환하고 하나를 확인합니다.</li>
<li><code>POST</code> 핸들러는 <code>201 Created</code>를 기본으로 하고, 다른 모든 방법 <code>200 OK</code>. <code>@HttpCode()</code>가 <code>status_code</code>가 동작합니다.</li>
<li><code>raise HTTPException(404)</code>은 <code>throw new NotFoundException()</code>, 일반적으로 서비스. 예외를 참조하십시오. <a href="#/migrating/fastapi#exceptions">↗ Exceptions</a></li>
<li><code>@CurrentUser()</code>은 <code>@nestjs/authentication</code>에서 제공되며, 모든 경로는 기본적으로 익명 요청으로 닫습니다. <a href="#/migrating/fastapi#security">보안</a>을 참조하십시오.</li>
<li>모듈의 모든 경로에 접두사를 추가하려면 <code>include_router(prefix=...)</code>이 사용되며 <a href="#/recipes/router-module">RouterModule</a> 또는 <code>app.setGlobalPrefix('api')</code>을 전체 애플리케이션에 사용합니다.</li>
</ul>
<h2 id="pydantic-models-become-schemas">Pydantic 모델이 스키마가됩니다.</h2>
<p>FastAPI는 함수의 서명에서 Pydantic 모델에 대한 요청 몸을 검증합니다.</p>
<pre data-lang="python"><code># orders/schemas.py
class OrderItem(BaseModel):
    product_id: UUID
    quantity: int = Field(ge=1, le=20)

class CreateOrder(BaseModel):
    items: list[OrderItem] = Field(min_length=1)
    note: str | None = Field(default=None, max_length=500)</code></pre>
<p>Nest의 가장 가까운 경기는 Zod와 같은 표준 Schema 도서관입니다. 런타임에 스키마를 유효하며 TypeScript 유형은 Pydantic 모델이 모두 있습니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang='typescript title="orders/create-order.schema"'><code>import { z } from 'zod';

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.uuid(),
        quantity: z.int().min(1).max(20),
      }),
    )
    .min(1),
  note: z.string().max(500).optional(),
});

export type CreateOrder = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<p>위의 컨트롤러는 <code>schema</code> 옵션 <code>@Body()</code> <code>schema</code>을 통과합니다. 전체 애플리케이션에 대한 한 번 Bind <code>StandardSchemaValidationPipe</code> 및 <code>schema</code>의 모든 매개 변수는 유효성 검사됩니다.</p>
<pre data-lang='typescript title="main.ts"'><code>app.useGlobalPipes(new StandardSchemaValidationPipe());</code></pre>
<p>잘못된 신체는 <code>400 Bad Request</code>을 얻습니다. 즉, 모든 실패한 규칙을 나열합니다. FastAPI가 <code>422</code>를 대답합니다. Valibot와 ArkType은 동일한 방법을 일합니다. 클래스를 선호한다면, 클래스 <a href="#/application/validation">유효성 검사</a>기와 <code>ValidationPipe</code>를 가진 DTOs는 대안입니다. 인증 확인 <a href="https://github.com/typestack/class-validator">↗ class-validator</a></p>
<blockquote>
<p>경고 이것은 FastAPI 개발자를위한 가장 큰 변화입니다. FastAPI는 유형 표기 때문에 유효합니다. TypeScript에서, 타입의 주석은 컴파일 시간에만 존재합니다. schema가 보내지 않고 <code>@Body() body: CreateOrder</code>은 JSON 클라이언트가 수신하지 않는 JSON이 수신됩니다. 유효성 검사는 스키마를 통과하는 유일한 (또는 <code>ValidationPipe</code>를 가진 DTO 종류를 사용합니다).</p>
</blockquote>
<h3 id="response-models">응답 모델</h3>
<p><code>response_model</code> 필터 경로 작동 반환, 그래서 같은 필드는 암호 해시 결코 API를 나타. Nest는 <code>StandardSchemaSerializerInterceptor</code>와 동일합니다. 응답 스키마는 허용 목록입니다 : <code>z.object()</code>는 모든 속성을 방울하지 않습니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  SerializeOptions,
  StandardSchemaSerializerInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { orderResponseSchema } from './order-response.schema.js';

@Controller('orders')
@UseInterceptors(StandardSchemaSerializerInterceptor)
export class OrdersController {
  // constructor as above

  @Get(':id')
  @SerializeOptions({ schema: orderResponseSchema })
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }
}</code></pre>
<p>핸들러가 배열을 반환하면, 스키마는 각 요소에 적용합니다. 인터셉터 없이 핸들러의 반환 값은 JSON으로 전송됩니다. <a href="#/application/serialization#schema-based-serialization">Schema 기반 serialization</a>을 참조하십시오.</p>
<h2 id="depends-becomes-dependency-injection">의존성 주입이됩니다.</h2>
<p><code>Depends()</code>은 FastAPI의 의존성 주입입니다. 함수는 매개변수로 필요한 것을 선언하고, FastAPI는 각 요청에 의존성을 호출합니다. Nest에서, 종점은 <strong>프로바이더</strong>입니다: 신청이 시작되고 그(것)들을 요구한 건축업자에게 통과될 때 한 번 창조된 종류에 의하여 표시된 <code>@Injectable()</code>.</p>
<pre data-lang="python"><code># orders/service.py
class OrdersService:
    def __init__(self, db: AsyncSession, mailer: Mailer):
        self.db = db
        self.mailer = mailer

def get_orders_service(
    db: AsyncSession = Depends(get_db),
    mailer: Mailer = Depends(get_mailer),
) -&gt; OrdersService:
    return OrdersService(db, mailer)</code></pre>
<p>Nest에서 클래스는 구성 요소에 의존성을 선언하고 다른 것은 필요하지 않습니다. 공장 기능, <code>Depends()</code>은 모든 경로에 없습니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { Mailer } from '@nestjs/mail';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(
    private readonly ordersRepository: OrdersRepository,
    private readonly mailer: Mailer,
  ) {}
}</code></pre>
<p>Nest는 constructor의 매개 변수 유형을 읽고 각 <a href="#/providers">프로바이더</a>를 찾습니다. 프로바이더는 자체 <a href="#/modules">모듈</a>에서 볼 수 있으며, 모듈이 <code>exports</code>에 목록이 될 때 다른 모듈은 모듈을 <code>imports</code>에 추가합니다. 프로바이더와 단위를 보십시오.</p>
<p>프로바이더가 한 번 생성되기 때문에, FastAPI가 모듈 레벨 글로벌 또는 <code>app.state</code>에서 유지되는 것을 위한 장소입니다. 데이터베이스 풀, HTTP 클라이언트, 모델 클라이언트. 요청에 따라 달라집니다.</p>
<table>
<thead>
<tr>
<th>FastAPI 의존성 ...</th>
<th>Nest에</th>
</tr>
</thead>
<tbody><tr>
<td>서비스 또는 클라이언트를 구축합니다.</td>
<td>구성자로 주입 된 프로바이더</td>
</tr>
<tr>
<td>토큰 또는 쿠키에서 현재 사용자를 읽으십시오.</td>
<td><code>@nestjs/authentication</code>, <code>@CurrentUser()</code>와 함께</td>
</tr>
<tr>
<td>요청을 거부, 권한 확인과 같은</td>
<td><code>@Can()</code>을 가진 감시 또는 정책 <a href="#/guards">↗ guard</a></td>
</tr>
<tr>
<td>파스를 설명하거나 하나의 매개 변수를 확인합니다.</td>
<td>관 <a href="#/pipes">↗ pipe</a></td>
</tr>
<tr>
<td>요청에서 값을 추출합니다.</td>
<td>사용자 정의 매개 변수 데코레이터 <a href="#/custom-decorators">↗ custom parameter decorator</a></td>
</tr>
<tr>
<td>요청 당 무언가를 열고 닫습니다. <code>yield</code></td>
<td>상호명, 또는 요청면 프로바이더 <a href="#/interceptors">↗ interceptor</a> <a href="#/fundamentals/injection-scopes">↗ request-scoped provider</a></td>
</tr>
<tr>
<td>애플리케이션의 수명을 위해 뭔가를 열고 닫습니다.</td>
<td><code>onModuleInit()</code> 및 <code>onApplicationShutdown()</code>와 함께 프로바이더</td>
</tr>
</tbody></table>
<p><code>yield</code>를 가진 고전적인 <code>get_db()</code>는 보통 아무 반대도 필요로 합니다. <code>DrizzleModule</code>와 같은 데이터베이스 모듈은 애플리케이션의 수명에 대한 연결 풀을 보유하며 각 쿼리는 연결이 되며 반환합니다. 요청된 프로바이더는 존재하지만, Nest는 그것을 만들고, 모든 요청을 위해 다시 주입하는 모든 것을 만듭니다. 그래서 필요한 경우를 유지합니다. <a href="#/fundamentals/injection-scopes">주입 범위</a>를 보십시오.</p>
<h2 id="exceptions">이름 *</h2>
<p><code>HTTPException</code>은 <code>HttpException</code> 및 <code>NotFoundException</code>, <code>ConflictException</code> 및 <code>ForbiddenException</code>와 같은 하위 클래스가됩니다. 제어기 또는 서비스에 깊은 곳에서 하나씩 던져, Nest는 JSON 응답으로 상태를 변경합니다. 다른 예외는 <code>500</code>가 됩니다.</p>
<p><code>@app.exception_handler()</code>은 예외 필터가 됩니다. <code>@Catch()</code>는 예외 클래스를 지정합니다.</p>
<pre data-lang='typescript title="common/order-not-found.filter"'><code>import {
  Catch,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import { OrderNotFoundError } from '../orders/order-not-found.error.js';

@Catch(OrderNotFoundError)
export class OrderNotFoundFilter implements ExceptionFilter {
  catch(exception: OrderNotFoundError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    response.status(404).json({ detail: exception.message });
  }
}</code></pre>
<p><code>app.useGlobalFilters()</code>로 등록하거나 다른 프로바이더를 주입할 때 <code>APP_FILTER</code> 프로바이더로 등록하십시오. <a href="#/exception-filters">예외 필터</a>를 참조하십시오.</p>
<h2 id="middleware-and-cors">Middleware와 CORS</h2>
<p><code>@app.middleware("http")</code>은 배열하기 전에 요청과 응답을 수신하는 Nestware가됩니다. 핸들러 주변, Nest는 더 구체적인 장소가, 이 순서에서 실행: <a href="#/guards">가드</a>가 핸들러가 실행 여부를 결정하고, 결과가 표시되고, <a href="#/pipes">파이프</a>는 각 인수를 확인합니다. 요청 수명주기를 참조하십시오. <a href="#/interceptors">↗ interceptors</a> <a href="#/faq/request-lifecycle">↗ 요청 생명주기</a></p>
<p><code>CORSMiddleware</code>은 <code>main.ts</code>에서 하나의 호출이됩니다.</p>
<pre data-lang='typescript title="main.ts"'><code>app.enableCors({ origin: ['https://shop.example.com'], credentials: true });</code></pre>
<p><a href="#/security/cors">CORS</a>를 참조하십시오.</p>
<h2 id="security">보안</h2>
<p>FastAPI는 건물 블록을 제공합니다 : <code>OAuth2PasswordBearer</code>는 베어 토큰을 읽고, 사용자가 디코딩을 작성하고로드하는 <code>get_current_user</code> 의존성. Hashing 암호, 토큰을 발행하고 세션을 저장하면 선택한 라이브러리에 남아 있습니다. <code>@nestjs/authentication</code>는 그 부속을 발송합니다:</p>
<ul>
<li>모든 경로는 현재에서 닫히는 단위가 등록됩니다. <code>@Public()</code>는 한 번 열립니다. FastAPI는 다른 방법 원형입니다: 루트는 <code>get_current_user</code>에 따라 공개 될 때까지 공개됩니다.</li>
<li><strong>@CurrentUser()</strong>는 <code>Depends(get_current_user)</code>가 사용하므로 사용자를 주입합니다.</li>
<li>Credential 프로바이더는 Bearer 토큰, 세션 쿠키 또는 API 키를 읽고 코드를 통해 사용자를로드합니다. 사용자는 자신의 테이블입니다. 패키지는 ID로 사용자를 요청합니다.</li>
<li><strong>TokenService</strong>은 짧은 라이브 액세스 토큰과 회전 재생 토큰을 보내고 <strong>PasswordHasher</strong>는 암호를 암호화합니다. FastAPI 애플리케이션이 PyJWT 및 passlib와 같은 라이브러리에 제공되는 작업.</li>
<li>Server-side Sessions, 이메일 검증, 비밀번호 재설정 링크, TOTP 2단계 인증, 마법 링크, OpenID Connect 및 API 키가 함께 제공됩니다.</li>
</ul>
<p><a href="#/security/authentication">인증</a> 참조.</p>
<p><code>Security()</code>의 OAuth2 범위는 토큰이 허용되는지 확인합니다. <code>@nestjs/authorization</code>는 사용자가 정책과 어떻게 할 수 있는지 확인합니다. 어떤 방법 결정, 사용자를 부여하고 종종 기록 :</p>
<pre data-lang='typescript title="orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Order } from './order.js';

@Policy()
export class OrderPolicy {
  view(user: User | null, order: Order) {
    if (!user) {
      return false;
    }
    return user.roles.includes('staff') || order.customerId === user.id;
  }

  refund(user: User | null) {
    return !!user?.roles.includes('staff');
  }
}</code></pre>
<p>사용자가 <code>@Can(OrderPolicy, 'refund')</code>과 함께 경로를 따라갈 수 있는 체크. 기록이 서비스에 들어가야 할 수 있는 체크는 <a href="#/security/authorization">Authorization</a>Service.authorize(OrderPolicy, 'view', user, order)로 한 번 기록이 로드되고, 정책이 거부될 때 던집니다. 인증 가드는 확인을 선언하는 경로에 대해. 인증 받기</p>
<h2 id="settings-become-configuration">설정이 구성되었다.</h2>
<p>pydantic-settings 클래스는 환경을 읽고 그것을 검증합니다.</p>
<pre data-lang="python"><code># settings.py
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    database_url: PostgresDsn
    openai_api_key: SecretStr
    debug: bool = False</code></pre>
<p><code>@nestjs/config</code>은 schema와 동일하며, 변수가 누락되거나 잘못된 경우 시작시 애플리케이션을 중지합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({
        DATABASE_URL: z.url(),
        OPENAI_API_KEY: z.string().min(1),
        DEBUG: z.stringbool().default(false),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>FastAPI 코드가 <code>Depends(get_settings)</code>을 호출하는 경우, Nest 프로바이더는 <code>ConfigService</code>를 주입하고 <code>get()</code>를 호출하거나 <code>getOrThrow()</code>를 호출합니다. 구성을 참조하십시오. <a href="#/application/configuration">↗ 설정</a></p>
<h2 id="databases-and-migrations">데이터베이스와 마이그레이션</h2>
<p>Nest는 ORM이 아니고. 드리즐, 그의 스키마는 TypeScript이며, SQL과 같은 쿼리가 가장 가까운 경기이며, SQLAlchemy Core와 그 표현 언어입니다. <a href="#/data/typeorm">TypeORM</a>, 장식 된 엔티티티 클래스와 함께 SQLModel에 더 가까이 있습니다. Alembic의 <code>revision --autogenerate</code>은 <code>npx drizzle-kit generate</code>가 되고, 스키마의 변화에서 SQL 마이그레이션을 쓰며 <code>upgrade head</code>는 <code>npx drizzle-kit migrate</code>가 됩니다. <a href="#/data/drizzle">↗ Drizzle</a></p>
<p>데이터베이스는 일단 등록하고 필요한 곳에 주입됩니다:</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders } from '../database/schema.js';

@Injectable()
export class OrdersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async findForCustomer(id: string, customerId: string) {
    const [order] = await this.db
      .select()
      .from(orders)
      .where(and(eq(orders.id, id), eq(orders.customerId, customerId)));
    return order;
  }
}</code></pre>
<p>대부분의 Node.js 데이터베이스 드라이버는 비동기이므로 SQLAlchemy와 같이 선택하기 위해 sync와 async 변형이 거의 없습니다. SQLite의 <code>node:sqlite</code> 및 <code>better-sqlite3</code>는 예외입니다. 큐리언스는 이벤트 루프를 차단합니다. 거래는 콜백, <code>this.db.transaction(async (tx) =&gt; ...)</code>, 그것이 해결하고 다시 롤 때에 투입됩니다. Drizzle 거래 보기 <a href="#/data/drizzle#drizzle-transactions">↗ Drizzle transactions</a></p>
<h2 id="background-work-and-lifespan">배경 일 및 수명</h2>
<p><code>BackgroundTasks</code>은 응답이 전송된 후 기능을 실행합니다. Node.js에서 약속을 기다리지 않고 동일한 작업을 수행 할 수 있지만, 프로세스가 중지되면 작업을 잃어 버리고 오류가 발생하지 않습니다. 대신 큐에 보내주세요. <code>@nestjs/bullmq</code>는 Redis에서 작업을 실행하고, retries와 함께, Celery 또는 ARQ의 역할을합니다.</p>
<pre data-lang='typescript title="invoices/invoice.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';

@Processor('invoices')
export class InvoiceProcessor extends WorkerHost {
  async process(job: Job&lt;{ orderId: string }&gt;) {
    // ...
  }
}</code></pre>
<p>서비스에는 FastAPI 코드가 <code>background_tasks.add_task()</code>을 호출하는 데 필요한 주입를 할 수 있습니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(@InjectQueue('invoices') private readonly invoices: Queue) {}
await this.invoices.add('generate', { orderId: order.id });</code></pre>
<p><a href="#/application/queues">Queues</a>를 참조하십시오. <code>@nestjs/schedule</code>에서 일정한 작업 사용 <code>@Cron()</code>. <a href="#/application/task-scheduling">작업 스케줄링</a>을 참조하십시오.</p>
<p><code>lifespan</code> 컨텍스트 매니저는 모든 프로바이더에 수명주기 후크가됩니다. <code>onModuleInit()</code>는 애플리케이션 듣기 전에 시작에서 실행되며 <code>onApplicationShutdown()</code>는 종료시 실행되며 <code>app.enableShutdownHooks()</code>가 <code>main.ts</code>라고합니다. Lifecycle 이벤트를 참조하십시오. <a href="#/fundamentals/lifecycle-events">↗ 생명주기 이벤트</a></p>
<h2 id="streaming-and-server-sent-events">스트리밍 및 서버 기반 이벤트</h2>
<p>Async 발전기를 가진 <code>StreamingResponse</code>는 async 발전기가 handler가 됩니다. 각 값은 클라이언트가 그것을 가지고 갈 수 있는 것처럼 산출됩니다:</p>
<pre data-lang='typescript title="chat/chat.controller"'><code>@Get('story')
async *story() {
  for await (const token of this.llm.stream('Tell me a story')) {
    yield token;
  }
}</code></pre>
<p>핸들러는 <code>ReadableStream</code> 또는 AI SDK <code>toTextStreamResponse()</code> 리턴과 같은 웹 <code>Response</code>를 반환할 수 있습니다. 서버 상태 이벤트의 경우 <code>@Sse()</code>는 이벤트로 <code>Observable</code>의 각 값을 보냅니다. 스트리밍 응답 및 Server-Sent 이벤트를 참조하십시오. <a href="#/http/streaming-responses">↗ 응답 스트리밍</a> <a href="#/http/server-sent-events">↗ 서버 전송 이벤트(SSE)</a></p>
<h2 id="websockets">WebSockets</h2>
<p><code>@app.websocket()</code>은 <a href="#/websockets/gateways">게이트웨이</a>가 됩니다: 그 메서드는 소켓.IO 또는 <code>ws</code> 라이브러리를 사용하여 메시지를 처리하는 클래스입니다. 게이트웨이는 프로바이더이므로 서비스, 보안, 파이프 및 인터셉터가 경로에 수행 할 때 작업합니다. Gateways를 참조하세요.</p>
<h2 id="ai-backends">AI 백엔드</h2>
<p>많은 FastAPI 애플리케이션은 언어 모델을 제공합니다. Nest에서 <code>@nestjs/ai</code>은 이름과 <code>AiService</code>를 주입하여 모델에 등록하고, retries, timeouts, fallback 모델과 <a href="#/ai/overview">AI</a> SDK의 상단에 schema에 의해 검증 된 답변을 사용하여, Claude, GPT, Gemini 및 기타 프로바이더가 작동합니다. 프로바이더의 방법은 <code>@AgentFunction()</code>가 동일한 가드와 파이프를 통해 모델 통화가됩니다. <code>@nestjs/mcp</code>는 <a href="#/mcp/overview">MCP</a> 서버와 동일한 방법을 제공합니다. AI, MCP 및 AI 채팅 백엔드 튜토리얼을 참조하십시오. <a href="#/tutorials/ai-chat-backend">↗ AI chat backend tutorial</a></p>
<h2 id="openapi">OpenAPI</h2>
<p>FastAPI는 <code>/docs</code>과 <code>/openapi.json</code>를 설정하지 않습니다. Nest에서 문서는 <code>@nestjs/swagger</code>에서 제공되며 <code>main.ts</code>에서 설정됩니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder().setTitle('Orders API').build();
SwaggerModule.setup('docs', app, () =&gt;
  SwaggerModule.createDocument(app, config),
);</code></pre>
<p>Swagger UI는 <code>/docs</code>에서 그 때입니다. <code>@Body()</code>, <code>@Query()</code> 및 <code>@Param()</code>에 전달 된 Zod 스키마는 문서 요청 기관 및 매개 변수가되고 CLI 플러그인은 TypeScript 소스에서 DTO 클래스와 반환 유형을 읽습니다. 그래서 대부분의 루트에는 추가 데코레이터 필요하지 않습니다. 응답은 <code>@ApiResponse()</code>로 문서화되며 플러그인이 그에 포함되지 않는 짧은 기능입니다. <a href="#/openapi/introduction">OpenAPI</a>를 참조하십시오. <a href="#/openapi/cli-plugin">↗ CLI plugin</a></p>
<h2 id="testing">테스트</h2>
<p><code>TestClient</code> <code>app.dependency_overrides</code>는 <code>overrideProvider()</code>, <a href="https://github.com/ladjs/supertest">Supertest</a>를 가진 테스트 모듈이 되고, 요청을 위한 테스트 모듈이 됩니다.</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { OrdersRepository } from '../src/orders/orders.repository.js';

describe('Orders', () =&gt; {
  let app: INestApplication;
  const ordersRepository = { findForCustomer: vi.fn() };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(OrdersRepository)
      .useValue(ordersRepository)
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('answers 404 for an unknown order', async () =&gt; {
    ordersRepository.findForCustomer.mockResolvedValue(undefined);
    await request(app.getHttpServer())
      .get('/orders/7c9e6679-7425-40de-944b-e07fc1f90ae7')
      .expect(404);
  });
});</code></pre>
<p><code>overrideProvider()</code>은 <code>dependency_overrides</code>의 항목으로 주입 된 모든 프로바이더를 대체합니다. <a href="#/fundamentals/testing">테스트</a> 러너로 새로운 프로젝트는 테스트 러너로 <a href="https://vitest.dev/">Vitest</a>를 사용합니다. 테스트 참조.</p>
<h2 id="whats-different">두 환경의 차이점</h2>
<p>지금까지 살펴본 대응 관계는 애플리케이션 구조에 관한 것입니다. 다음은 실제 코드 작성에 영향을 주는 차이점입니다.</p>
<p><strong>유형은 유효하지 않습니다.</strong> FastAPI 및 Pydantic 읽기 유형은 실행 시간에 주석을 읽습니다. 그래서 매개 변수의 유형은 또한 검증입니다. TypeScript의 유형은 코드 컴파일 때 지워집니다. 그들은 코드를 확인, 데이터가 아닙니다 : 요청 몸, 쿼리 매개 변수, 데이터베이스 행 또는 큐 메시지가 전송 될 때까지, 스키마 체크까지.</p>
<p><strong>의존도는 한 번 해결되어 요청 당하지 않습니다.</strong> FastAPI는 각 요청의 의존성 함수를 호출합니다. Nest는 애플리케이션이 시작될 때 제공업체를 만들고, 동일한 인스턴스를 각 요청에 전달합니다. 그것은 저렴하고, 그것은 프로바이더가 그것의 분야에서 per-request 국가를 유지하지 않아야한다. Per-request 값은 핸들러의 매개 변수에서 <code>@CurrentUser()</code> 또는 <code>AsyncLocalStorage</code>에서 나온다. Async 로컬 저장소를 참조하십시오. <a href="#/recipes/async-local-storage">↗ 비동기 로컬 스토리지</a></p>
<p><strong>클래스 및 모듈, 기능하지.</strong> FastAPI 애플리케이션은 기능의 평면 세트를 유지할 수 있습니다. Nest는 컨트롤러와 프로바이더를 클래스로 기대하며 모듈로 그룹화하여 어떤 것을 포함하든 내보내기할 수 있습니다. 그것은 전면 구조, 그리고 그것은 큰 애플리케이션을 유지 하는 것은 navigable.</p>
<p><strong>sync 부호를 위한 실 수영장이 없습니다.</strong> FastAPI는 스레드 풀에서 <code>def</code> 경로 작동을 실행하므로 코드를 차단하면 이벤트 루프를 넣지 않습니다. Node.js는 이러한 탈출이 없습니다. 모든 코드는 이벤트 루프에서 실행되며 CPU-heavy 작업은 이미지 또는 긴 루프를 재구성하고 프로세스의 모든 요청을 배치합니다. 큐 또는 노동자 스레드로 이동합니다. I/O에 대기는 아무 것도 갖지 않습니다, 드라이버가 비동기적 인 경우. <a href="#/application/queues">↗ queue</a></p>
<p>핵심 당 1개의 과정. <code>uvicorn --workers 4</code>는 4개의 과정을 시작합니다. Node.js 과정은 당신의 부호를 위한 1개의 핵심을 너무 사용하고, 그래서 짐 밸런서의 뒤에 몇몇 과정 또는 콘테이너를 달립니다.</p>
<p><strong>번호는 두 배입니다.</strong> JavaScript의 <code>number</code>은 64 비트 플로트이며 <code>Decimal</code>는 없습니다. integer 센트에 돈을 유지하거나, 소수 라이브러리 및 데이터베이스의 <code>numeric</code> 유형을 사용하여 대부분의 드라이버가 문자열로 돌아갑니다.</p>
<p><strong>ES 모듈과 npm.</strong> Nest 12 패키지는 ES 모듈이며, 컴파일된 파일의 이름이기 때문에 <code>.js</code> 확장을 가진 ESM 가져오기 로컬 파일로 생성된 프로젝트는 <code>.ts</code> 파일에서 컴파일된 파일 이름을 갖기 때문입니다. npm과 <code>package.json</code>는 pip 또는 uv 및 <code>pyproject.toml</code>, <code>tsc</code> 또는 <a href="#/recipes/swc">SWC</a>가 실행하기 전에 코드를 컴파일합니다. <a href="#/migration-guide#esm-packages">ESM 패키지</a>를 참조하십시오.</p>
`,
  en: `<p>Nest will feel closer to FastAPI than most Node.js frameworks do: routes are declared with decorators, request bodies are validated against a schema, dependencies are injected, the API is async from end to end, and the OpenAPI document is generated from the code. What changes is the language, TypeScript, and the shape of the code. FastAPI is a set of functions that declare their dependencies as parameters; Nest is a set of classes, grouped into modules, that receive their dependencies in the constructor. Sign-in, permissions, configuration, background jobs and the rest come from first-party packages.</p>
<p>This page maps FastAPI concepts to their Nest equivalents, with short code side by side. It ends with <a href="#/migrating/fastapi#whats-different">what's different</a>, which matters more than the syntax.</p>
<h2 id="at-a-glance">At a glance</h2>
<table>
<thead>
<tr>
<th>FastAPI</th>
<th>Nest</th>
<th>Read more</th>
</tr>
</thead>
<tbody><tr>
<td><code>uvicorn main:app --reload</code></td>
<td><code>npm run start:dev</code></td>
<td><a href="#/first-steps">First steps</a></td>
</tr>
<tr>
<td><code>APIRouter</code> and <code>include_router()</code></td>
<td>Controllers, grouped into modules</td>
<td><a href="#/controllers">Controllers</a>, <a href="#/modules">Modules</a></td>
</tr>
<tr>
<td>Path operations: <code>@router.get()</code>, <code>@router.post()</code></td>
<td>Route decorators: <code>@Get()</code>, <code>@Post()</code></td>
<td><a href="#/controllers">Controllers</a></td>
</tr>
<tr>
<td>Pydantic request models</td>
<td>A schema on <code>@Body()</code>, with Zod or another Standard Schema library</td>
<td><a href="#/application/validation">Validation</a></td>
</tr>
<tr>
<td><code>response_model</code></td>
<td><code>StandardSchemaSerializerInterceptor</code></td>
<td><a href="#/application/serialization">Serialization</a></td>
</tr>
<tr>
<td><code>Depends()</code></td>
<td>Providers, injected into constructors</td>
<td><a href="#/providers">Providers</a></td>
</tr>
<tr>
<td>Dependencies that read the request</td>
<td>Guards, pipes and parameter decorators</td>
<td><a href="#/guards">Guards</a>, <a href="#/custom-decorators">Custom decorators</a></td>
</tr>
<tr>
<td>Dependencies with <code>yield</code></td>
<td>Lifecycle hooks, or request-scoped providers</td>
<td><a href="#/fundamentals/lifecycle-events">Lifecycle events</a></td>
</tr>
<tr>
<td><code>app.dependency_overrides</code></td>
<td><code>overrideProvider()</code> in a testing module</td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
<tr>
<td><code>HTTPException</code>, <code>@app.exception_handler()</code></td>
<td><code>HttpException</code>, exception filters</td>
<td><a href="#/exception-filters">Exception filters</a></td>
</tr>
<tr>
<td>Middleware, <code>CORSMiddleware</code></td>
<td>Middleware, <code>app.enableCors()</code></td>
<td><a href="#/middleware">Middleware</a>, <a href="#/security/cors">CORS</a></td>
</tr>
<tr>
<td><code>OAuth2PasswordBearer</code>, <code>Security()</code> with scopes</td>
<td><code>@nestjs/authentication</code> and <code>@nestjs/authorization</code></td>
<td><a href="#/security/authentication">Authentication</a>, <a href="#/security/authorization">Authorization</a></td>
</tr>
<tr>
<td>pydantic-settings <code>BaseSettings</code></td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">Configuration</a></td>
</tr>
<tr>
<td>SQLAlchemy or SQLModel, and Alembic</td>
<td>Drizzle or TypeORM, and their migration tools</td>
<td><a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td><code>BackgroundTasks</code>, Celery, ARQ</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">Queues</a></td>
</tr>
<tr>
<td><code>lifespan</code></td>
<td><code>onModuleInit()</code>, <code>onApplicationShutdown()</code></td>
<td><a href="#/fundamentals/lifecycle-events">Lifecycle events</a></td>
</tr>
<tr>
<td><code>StreamingResponse</code>, server-sent events</td>
<td>Async generators, <code>@Sse()</code></td>
<td><a href="#/http/streaming-responses">Streaming responses</a>, <a href="#/http/server-sent-events">Server-Sent Events</a></td>
</tr>
<tr>
<td><code>@app.websocket()</code></td>
<td>Gateways</td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
<tr>
<td><code>/docs</code> and <code>/openapi.json</code></td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td><code>TestClient</code></td>
<td><code>@nestjs/testing</code> and Supertest</td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">Start a project</h2>
<p>A FastAPI project is often one <code>main.py</code> to begin with. The Nest CLI generates a project with a root module, a controller, a service and tests:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api
$ cd orders-api
$ npm run start:dev</code></pre>
<p><code>npm run start:dev</code> restarts the application when a file changes, like <code>uvicorn --reload</code>. <code>nest generate resource orders</code> adds a module with a controller, a service, DTOs and test files. See <a href="#/cli/usages">CLI usages</a>.</p>
<p>The entry point is <code>main.ts</code>, which creates the application, the job of <code>app = FastAPI()</code> and the <code>uvicorn</code> command together:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h2 id="routers-become-controllers-and-modules">Routers become controllers and modules</h2>
<p>A FastAPI router groups path operations under a prefix, and the application includes it:</p>
<pre data-lang="python"><code># orders/router.py
router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("/{order_id}", response_model=OrderOut)
async def get_order(
    order_id: UUID,
    user: User = Depends(get_current_user),
    orders: OrdersService = Depends(get_orders_service),
):
    order = await orders.find_one(user, order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@router.post("", status_code=201, response_model=OrderOut)
async def create_order(
    body: CreateOrder,
    user: User = Depends(get_current_user),
    orders: OrdersService = Depends(get_orders_service),
):
    return await orders.place(user, body)

# main.py
app.include_router(orders.router)</code></pre>
<p>In Nest, the router is a <strong>controller</strong> class. The prefix goes on <code>@Controller()</code>, each method is a path operation, and the dependencies that every operation needs are injected once, into the constructor:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { createOrderSchema, type CreateOrder } from './create-order.schema.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post()
  create(
    @CurrentUser() user: User,
    @Body({ schema: createOrderSchema }) body: CreateOrder,
  ) {
    return this.ordersService.place(user, body);
  }
}</code></pre>
<p>The controller is listed in a <strong>module</strong>, with the providers it uses. The root module imports the feature modules, as <code>include_router()</code> adds the routers:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>The differences:</p>
<ul>
<li>Route parameters are written <code>:id</code>, where FastAPI puts the name in braces. A parameter's type annotation doesn't convert it: route and query parameters arrive as strings, and a pipe such as <code>ParseUUIDPipe</code> or <code>ParseIntPipe</code> converts and checks one.</li>
<li>A <code>POST</code> handler answers <code>201 Created</code> by default, and every other method <code>200 OK</code>. <code>@HttpCode()</code> changes it, as <code>status_code</code> does.</li>
<li><code>raise HTTPException(404)</code> becomes <code>throw new NotFoundException()</code>, usually in the service. See <a href="#/migrating/fastapi#exceptions">Exceptions</a>.</li>
<li><code>@CurrentUser()</code> comes from <code>@nestjs/authentication</code>, which also closes every route to anonymous requests by default. See <a href="#/migrating/fastapi#security">Security</a>.</li>
<li>To add a prefix to every route of a module, as <code>include_router(prefix=...)</code> does, use <a href="#/recipes/router-module"><code>RouterModule</code></a>, or <code>app.setGlobalPrefix('api')</code> for the whole application.</li>
</ul>
<h2 id="pydantic-models-become-schemas">Pydantic models become schemas</h2>
<p>FastAPI validates a request body against the Pydantic model in the function's signature:</p>
<pre data-lang="python"><code># orders/schemas.py
class OrderItem(BaseModel):
    product_id: UUID
    quantity: int = Field(ge=1, le=20)

class CreateOrder(BaseModel):
    items: list[OrderItem] = Field(min_length=1)
    note: str | None = Field(default=None, max_length=500)</code></pre>
<p>The closest match in Nest is a <a href="https://standardschema.dev/">Standard Schema</a> library such as Zod. The schema validates at runtime, and the TypeScript type is inferred from it, as a Pydantic model is both:</p>
<pre data-lang='typescript title="orders/create-order.schema"'><code>import { z } from 'zod';

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.uuid(),
        quantity: z.int().min(1).max(20),
      }),
    )
    .min(1),
  note: z.string().max(500).optional(),
});

export type CreateOrder = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<p>The controller above passes the schema with the <code>schema</code> option of <code>@Body()</code>. Bind <code>StandardSchemaValidationPipe</code> once for the whole application, and every parameter with a schema is validated:</p>
<pre data-lang='typescript title="main.ts"'><code>app.useGlobalPipes(new StandardSchemaValidationPipe());</code></pre>
<p>An invalid body gets a <code>400 Bad Request</code> that lists every failed rule, where FastAPI answers <code>422</code>. Valibot and ArkType work the same way. If you prefer classes, DTOs with <a href="https://github.com/typestack/class-validator">class-validator</a> decorators and <code>ValidationPipe</code> are the alternative. See <a href="#/application/validation">Validation</a>.</p>
<blockquote>
<p><strong>Warning</strong> This is the biggest change for a FastAPI developer. FastAPI validates because of the type annotation. In TypeScript, a type annotation exists only at compile time: <code>@Body() body: CreateOrder</code> without a schema receives whatever JSON the client sent, unchecked. Validation happens only where you pass a schema (or use a DTO class with <code>ValidationPipe</code>).</p>
</blockquote>
<h3 id="response-models">Response models</h3>
<p><code>response_model</code> filters what a path operation returns, so a field such as a password hash never leaves the API. Nest does the same with <code>StandardSchemaSerializerInterceptor</code>. The response schema is an allowlist: <code>z.object()</code> drops every property it doesn't declare:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  SerializeOptions,
  StandardSchemaSerializerInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { orderResponseSchema } from './order-response.schema.js';

@Controller('orders')
@UseInterceptors(StandardSchemaSerializerInterceptor)
export class OrdersController {
  // constructor as above

  @Get(':id')
  @SerializeOptions({ schema: orderResponseSchema })
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }
}</code></pre>
<p>When a handler returns an array, the schema applies to each element. Without the interceptor, a handler's return value is sent as JSON as it is. See <a href="#/application/serialization#schema-based-serialization">Schema-based serialization</a>.</p>
<h2 id="depends-becomes-dependency-injection">Depends becomes dependency injection</h2>
<p><code>Depends()</code> is FastAPI's dependency injection. A function declares what it needs as parameters, and FastAPI calls the dependency functions on every request. In Nest, the dependencies are <strong>providers</strong>: classes marked <code>@Injectable()</code>, created once when the application starts and passed to the constructors that ask for them.</p>
<pre data-lang="python"><code># orders/service.py
class OrdersService:
    def __init__(self, db: AsyncSession, mailer: Mailer):
        self.db = db
        self.mailer = mailer

def get_orders_service(
    db: AsyncSession = Depends(get_db),
    mailer: Mailer = Depends(get_mailer),
) -&gt; OrdersService:
    return OrdersService(db, mailer)</code></pre>
<p>In Nest, the class declares its dependencies in its constructor, and nothing else is needed. No factory function, no <code>Depends()</code> in every route:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { Mailer } from '@nestjs/mail';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(
    private readonly ordersRepository: OrdersRepository,
    private readonly mailer: Mailer,
  ) {}
}</code></pre>
<p>Nest reads the constructor's parameter types and finds a provider for each. A provider is visible in its own module, and in other modules when its module lists it in <code>exports</code> and the other module adds the module to its <code>imports</code>. See <a href="#/providers">Providers</a> and <a href="#/modules">Modules</a>.</p>
<p>Because providers are created once, they are the place for what FastAPI keeps in module-level globals or in <code>app.state</code>: database pools, HTTP clients, model clients. What depends on the request goes elsewhere:</p>
<table>
<thead>
<tr>
<th>A FastAPI dependency that...</th>
<th>In Nest</th>
</tr>
</thead>
<tbody><tr>
<td>Builds a service or a client</td>
<td>A provider, injected into constructors</td>
</tr>
<tr>
<td>Reads the current user from a token or a cookie</td>
<td><code>@nestjs/authentication</code>, with <code>@CurrentUser()</code></td>
</tr>
<tr>
<td>Rejects the request, such as a permission check</td>
<td>A <a href="#/guards">guard</a>, or a policy with <code>@Can()</code></td>
</tr>
<tr>
<td>Parses or checks one parameter</td>
<td>A <a href="#/pipes">pipe</a></td>
</tr>
<tr>
<td>Extracts a value from the request</td>
<td>A <a href="#/custom-decorators">custom parameter decorator</a></td>
</tr>
<tr>
<td>Opens and closes something per request, with <code>yield</code></td>
<td>An <a href="#/interceptors">interceptor</a>, or a <a href="#/fundamentals/injection-scopes">request-scoped provider</a></td>
</tr>
<tr>
<td>Opens and closes something for the application's lifetime</td>
<td>A provider with <code>onModuleInit()</code> and <code>onApplicationShutdown()</code></td>
</tr>
</tbody></table>
<p>The classic <code>get_db()</code> with <code>yield</code> usually needs no counterpart. A database module, such as <code>DrizzleModule</code>, holds a connection pool for the application's lifetime, and each query takes a connection from it and returns it. A request-scoped provider exists, but Nest creates it, and everything that injects it, again for every request, so keep it for the cases that need it. See <a href="#/fundamentals/injection-scopes">Injection scopes</a>.</p>
<h2 id="exceptions">Exceptions</h2>
<p><code>HTTPException</code> becomes <code>HttpException</code> and its subclasses, such as <code>NotFoundException</code>, <code>ConflictException</code> and <code>ForbiddenException</code>. Throw one anywhere, in the controller or deep in a service, and Nest turns it into a JSON response with its status. Any other exception becomes a <code>500</code>.</p>
<p><code>@app.exception_handler()</code> becomes an <strong>exception filter</strong>. <code>@Catch()</code> names the exception classes it handles:</p>
<pre data-lang='typescript title="common/order-not-found.filter"'><code>import {
  Catch,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import { OrderNotFoundError } from '../orders/order-not-found.error.js';

@Catch(OrderNotFoundError)
export class OrderNotFoundFilter implements ExceptionFilter {
  catch(exception: OrderNotFoundError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    response.status(404).json({ detail: exception.message });
  }
}</code></pre>
<p>Register it with <code>app.useGlobalFilters()</code>, or as an <code>APP_FILTER</code> provider when it injects other providers. See <a href="#/exception-filters">Exception filters</a>.</p>
<h2 id="middleware-and-cors">Middleware and CORS</h2>
<p><code>@app.middleware("http")</code> becomes Nest middleware, which receives the request and the response before routing. Around the handler, Nest has more specific places, run in this order: <a href="#/guards">guards</a> decide whether the handler runs, <a href="#/interceptors">interceptors</a> wrap it and see its result, and <a href="#/pipes">pipes</a> check each argument. See <a href="#/faq/request-lifecycle">Request lifecycle</a>.</p>
<p><code>CORSMiddleware</code> becomes one call in <code>main.ts</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>app.enableCors({ origin: ['https://shop.example.com'], credentials: true });</code></pre>
<p>See <a href="#/security/cors">CORS</a>.</p>
<h2 id="security">Security</h2>
<p>FastAPI gives you the building blocks: <code>OAuth2PasswordBearer</code> reads a bearer token, and a <code>get_current_user</code> dependency that you write decodes it and loads the user. Hashing passwords, issuing tokens and storing sessions are left to libraries you choose. <code>@nestjs/authentication</code> ships those parts:</p>
<ul>
<li><strong>Every route is closed</strong> from the moment the module is registered. <code>@Public()</code> opens one. FastAPI is the other way round: a route is public until it depends on <code>get_current_user</code>.</li>
<li><strong><code>@CurrentUser()</code></strong> injects the user, as <code>Depends(get_current_user)</code> does.</li>
<li><strong>Credential providers</strong> read a bearer token, a session cookie or an API key, and load the user through your code. Users are your own table: the package asks for a user by id.</li>
<li><strong><code>TokenService</code></strong> issues short-lived access tokens and rotating refresh tokens, and <strong><code>PasswordHasher</code></strong> hashes passwords with scrypt: the jobs that FastAPI applications give to libraries such as PyJWT and passlib.</li>
<li>Server-side sessions, email verification, password reset links, TOTP two-factor authentication, magic links, OpenID Connect and API keys come with it.</li>
</ul>
<p>See <a href="#/security/authentication">Authentication</a>.</p>
<p>OAuth2 scopes on <code>Security()</code> check what a token allows. <code>@nestjs/authorization</code> checks what a user may do with <strong>policies</strong>: classes whose methods decide, given the user and often the record:</p>
<pre data-lang='typescript title="orders/order.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import type { Order } from './order.js';

@Policy()
export class OrderPolicy {
  view(user: User | null, order: Order) {
    if (!user) {
      return false;
    }
    return user.roles.includes('staff') || order.customerId === user.id;
  }

  refund(user: User | null) {
    return !!user?.roles.includes('staff');
  }
}</code></pre>
<p>A check that needs only the user goes on the route, with <code>@Can(OrderPolicy, 'refund')</code>. A check that needs the record goes in the service, once the record is loaded, with <code>AuthorizationService.authorize(OrderPolicy, 'view', user, order)</code>, which throws when the policy denies. The authorization guard denies a route that declares no check. See <a href="#/security/authorization">Authorization</a>.</p>
<h2 id="settings-become-configuration">Settings become configuration</h2>
<p>A pydantic-settings class reads the environment and validates it:</p>
<pre data-lang="python"><code># settings.py
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    database_url: PostgresDsn
    openai_api_key: SecretStr
    debug: bool = False</code></pre>
<p><code>@nestjs/config</code> does the same with a schema, and stops the application at startup when a variable is missing or invalid:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({
        DATABASE_URL: z.url(),
        OPENAI_API_KEY: z.string().min(1),
        DEBUG: z.stringbool().default(false),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Where FastAPI code calls <code>Depends(get_settings)</code>, a Nest provider injects <code>ConfigService</code> and calls <code>get()</code>, or <code>getOrThrow()</code> for a required value. See <a href="#/application/configuration">Configuration</a>.</p>
<h2 id="databases-and-migrations">Databases and migrations</h2>
<p>Nest has no ORM of its own. <a href="#/data/drizzle">Drizzle</a>, whose schema is TypeScript and whose queries read like SQL, is the closest match to SQLAlchemy Core and its expression language. <a href="#/data/typeorm">TypeORM</a>, with decorated entity classes, is closer to SQLModel. Alembic's <code>revision --autogenerate</code> becomes <code>npx drizzle-kit generate</code>, which writes SQL migrations from the changes to the schema, and <code>upgrade head</code> becomes <code>npx drizzle-kit migrate</code>.</p>
<p>The database is registered once and injected where it's needed:</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders } from '../database/schema.js';

@Injectable()
export class OrdersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async findForCustomer(id: string, customerId: string) {
    const [order] = await this.db
      .select()
      .from(orders)
      .where(and(eq(orders.id, id), eq(orders.customerId, customerId)));
    return order;
  }
}</code></pre>
<p>Most Node.js database drivers are asynchronous, so there's rarely a sync and async variant to choose between, as there is with SQLAlchemy. SQLite's <code>node:sqlite</code> and <code>better-sqlite3</code> are the exception: their queries block the event loop. A transaction is a callback, <code>this.db.transaction(async (tx) =&gt; ...)</code>, that commits when it resolves and rolls back when it throws. See <a href="#/data/drizzle#drizzle-transactions">Drizzle transactions</a>.</p>
<h2 id="background-work-and-lifespan">Background work and lifespan</h2>
<p><code>BackgroundTasks</code> runs a function after the response is sent, in the same process. In Node.js, you could do the same by not awaiting a promise, but the work is lost if the process stops, and an error has nowhere to go. Send it to a queue instead. <code>@nestjs/bullmq</code> runs jobs on Redis, with retries, and plays the role of Celery or ARQ as well:</p>
<pre data-lang='typescript title="invoices/invoice.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';

@Processor('invoices')
export class InvoiceProcessor extends WorkerHost {
  async process(job: Job&lt;{ orderId: string }&gt;) {
    // ...
  }
}</code></pre>
<p>A service adds a job to the queue it injects, where FastAPI code calls <code>background_tasks.add_task()</code>:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(@InjectQueue('invoices') private readonly invoices: Queue) {}
await this.invoices.add('generate', { orderId: order.id });</code></pre>
<p>See <a href="#/application/queues">Queues</a>. Scheduled jobs use <code>@Cron()</code> from <code>@nestjs/schedule</code>. See <a href="#/application/task-scheduling">Task scheduling</a>.</p>
<p>The <code>lifespan</code> context manager becomes lifecycle hooks on any provider: <code>onModuleInit()</code> runs at startup, before the application listens, and <code>onApplicationShutdown()</code> runs on shutdown, once <code>app.enableShutdownHooks()</code> is called in <code>main.ts</code>. See <a href="#/fundamentals/lifecycle-events">Lifecycle events</a>.</p>
<h2 id="streaming-and-server-sent-events">Streaming and server-sent events</h2>
<p><code>StreamingResponse</code> with an async generator becomes a handler that is an async generator. Each value it yields is sent as soon as the client can take it:</p>
<pre data-lang='typescript title="chat/chat.controller"'><code>@Get('story')
async *story() {
  for await (const token of this.llm.stream('Tell me a story')) {
    yield token;
  }
}</code></pre>
<p>A handler can also return a <code>ReadableStream</code>, or a web <code>Response</code>, such as the one the AI SDK's <code>toTextStreamResponse()</code> returns. For server-sent events, <code>@Sse()</code> sends each value of an <code>Observable</code> as an event. See <a href="#/http/streaming-responses">Streaming responses</a> and <a href="#/http/server-sent-events">Server-Sent Events</a>.</p>
<h2 id="websockets">WebSockets</h2>
<p><code>@app.websocket()</code> becomes a <strong>gateway</strong>: a class whose methods handle messages, with Socket.IO or the <code>ws</code> library. Gateways are providers, so they inject services, and guards, pipes and interceptors work on them as they do on routes. See <a href="#/websockets/gateways">Gateways</a>.</p>
<h2 id="ai-backends">AI backends</h2>
<p>Many FastAPI applications serve language models. In Nest, <code>@nestjs/ai</code> registers models by name and injects <code>AiService</code>, with retries, timeouts, fallback models and answers validated by a schema, on top of the AI SDK, so Claude, GPT, Gemini and other providers work. A provider's methods marked <code>@AgentFunction()</code> become tools the model calls, through the same guards and pipes as your routes. <code>@nestjs/mcp</code> serves the same methods as an MCP server. See <a href="#/ai/overview">AI</a>, <a href="#/mcp/overview">MCP</a> and the <a href="#/tutorials/ai-chat-backend">AI chat backend tutorial</a>.</p>
<h2 id="openapi">OpenAPI</h2>
<p>FastAPI serves <code>/docs</code> and <code>/openapi.json</code> with no setup. In Nest, the document comes from <code>@nestjs/swagger</code>, and you set it up in <code>main.ts</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder().setTitle('Orders API').build();
SwaggerModule.setup('docs', app, () =&gt;
  SwaggerModule.createDocument(app, config),
);</code></pre>
<p>Swagger UI is then at <code>/docs</code>. Zod schemas passed to <code>@Body()</code>, <code>@Query()</code> and <code>@Param()</code> become the document's request bodies and parameters, and the <a href="#/openapi/cli-plugin">CLI plugin</a> reads DTO classes and return types from the TypeScript source, so most routes need no extra decorators. Responses are documented with <code>@ApiResponse()</code> and its shorthands where the plugin can't infer them. See <a href="#/openapi/introduction">OpenAPI</a>.</p>
<h2 id="testing">Testing</h2>
<p><code>TestClient</code> with <code>app.dependency_overrides</code> becomes a testing module with <code>overrideProvider()</code>, and <a href="https://github.com/ladjs/supertest">Supertest</a> for the requests:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { OrdersRepository } from '../src/orders/orders.repository.js';

describe('Orders', () =&gt; {
  let app: INestApplication;
  const ordersRepository = { findForCustomer: vi.fn() };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(OrdersRepository)
      .useValue(ordersRepository)
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('answers 404 for an unknown order', async () =&gt; {
    ordersRepository.findForCustomer.mockResolvedValue(undefined);
    await request(app.getHttpServer())
      .get('/orders/7c9e6679-7425-40de-944b-e07fc1f90ae7')
      .expect(404);
  });
});</code></pre>
<p><code>overrideProvider()</code> replaces a provider everywhere it's injected, as an entry in <code>dependency_overrides</code> replaces a dependency. New projects use <a href="https://vitest.dev/">Vitest</a> as the test runner, in place of pytest. See <a href="#/fundamentals/testing">Testing</a>.</p>
<h2 id="whats-different">What's different</h2>
<p>The mappings above hold for structure. These are the differences that change how you write code.</p>
<p><strong>Types don't validate.</strong> FastAPI and Pydantic read type annotations at runtime, so a parameter's type is also its validation. TypeScript's types are erased when the code compiles. They check your code, not the data: a request body, a query parameter, a database row or a queue message is whatever was sent, until a schema checks it.</p>
<p><strong>Dependencies are resolved once, not per request.</strong> FastAPI calls the dependency functions of every request. Nest creates its providers when the application starts, and passes the same instances to every request. That's cheaper, and it means a provider must not keep per-request state in its fields. Per-request values come from the parameters of the handler, from <code>@CurrentUser()</code>, or from <code>AsyncLocalStorage</code>. See <a href="#/recipes/async-local-storage">Async local storage</a>.</p>
<p><strong>Classes and modules, not functions.</strong> A FastAPI application can stay a flat set of functions. Nest expects controllers and providers as classes, grouped into modules that list what they contain and what they export. It's more structure up front, and it's what keeps a large application navigable.</p>
<p><strong>There's no thread pool for sync code.</strong> FastAPI runs a <code>def</code> path operation in a thread pool, so blocking code doesn't stall the event loop. Node.js has no such escape: all of your code runs on the event loop, and CPU-heavy work, such as resizing an image or a long loop, stalls every request in the process. Move it to a <a href="#/application/queues">queue</a> or a worker thread. Waiting on I/O doesn't stall anything, unless the driver is synchronous.</p>
<p><strong>One process per core.</strong> <code>uvicorn --workers 4</code> starts four processes. A Node.js process uses one core for your code too, so run several processes or containers behind the load balancer.</p>
<p><strong>Numbers are doubles.</strong> JavaScript's <code>number</code> is a 64-bit float, and there's no <code>Decimal</code>. Keep money in integer cents, or use a decimal library and your database's <code>numeric</code> type, which most drivers return as a string.</p>
<p><strong>ES modules and npm.</strong> Nest 12 packages are ES modules, and a project generated as ESM imports local files with a <code>.js</code> extension, even from <code>.ts</code> files, because that's the name of the compiled file. npm and <code>package.json</code> take the place of pip or uv and <code>pyproject.toml</code>, and <code>tsc</code> or <a href="#/recipes/swc">SWC</a> compiles the code before it runs. See <a href="#/migration-guide#esm-packages">ESM packages</a>.</p>
`
})
