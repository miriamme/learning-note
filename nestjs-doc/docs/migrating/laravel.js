registerDocument("/migrating/laravel", {
  ko: `<p>Nest는 공식 패키지와 같은 Node.js 및 TypeScript에서 동일한 배터리를 Laravel 개발자에게 제공합니다. 서명, 정책, 우편, 큐, 파일 저장 및 기타. 서비스 프로바이더는 모듈이되고, 양식 요청은 유효성 관 및 Sanctum, Fortify, 정책, 우편, 디스크, 번역, 작업 및 스케줄러가 Nest 핵심 팀에 의해 유지되는 부분이됩니다. 어떤 변경은 언어, TypeScript, runtime, Node.js, 그리고 하나의 습관입니다. Nest는 설치 및 가져 오기가 패키지로 나뉩니다.</p>
<p>Node.js, 또는 TypeScript 팀의 Laravel 대안인 Laravel과 같은 프레임워크를 찾고 있다면, 이 페이지는 Laravel 개념을 네트와 동일하게 구성하며, 짧은 코드 측과 동일하게 구성합니다. 그것은 다른 것, 이는 구문보다 더 많은 것. 공식 패키지의 전체 목록의 경우, 배터리가 포함되어 있습니다. <a href="#/migrating/laravel#whats-different">↗ 두 환경의 차이점</a> <a href="#/faq/batteries-included">↗ 기능별 공식 패키지</a></p>
<h2 id="at-a-glance">한눈에 비교하기</h2>
<table>
<thead>
<tr>
<th>Laravel</th>
<th>Nest</th>
<th>관련 문서</th>
</tr>
</thead>
<tbody><tr>
<td><code>laravel new</code>, <code>composer run dev</code></td>
<td><code>nest new</code>, <code>npm run start:dev</code></td>
<td><a href="#/first-steps">첫 프로젝트 만들기</a></td>
</tr>
<tr>
<td>Artisan <code>make:*</code> 명령, <code>tinker</code></td>
<td><code>nest generate</code>, REPL</td>
<td>CLI 사용, <a href="#/recipes/repl">REPL</a> <a href="#/cli/usages">↗ CLI usages</a></td>
</tr>
<tr>
<td>서비스 컨테이너 및 서비스 프로바이더</td>
<td>모듈 및 프로바이더</td>
<td><a href="#/modules">모듈</a>, <a href="#/providers">프로바이더</a></td>
</tr>
<tr>
<td>노선과 컨트롤러</td>
<td>경로 데코레이터와 컨트롤러</td>
<td><a href="#/controllers">컨트롤러</a></td>
</tr>
<tr>
<td>미들웨어</td>
<td>Middleware, 가드 및 인터셉터</td>
<td><a href="#/middleware">미들웨어</a></td>
</tr>
<tr>
<td>Form Requests</td>
<td>Zod 또는 class-validator와 함께 파이프</td>
<td><a href="#/application/validation">유효성 검사</a></td>
</tr>
<tr>
<td>API 리소스</td>
<td>일반 객체 또는 <code>ClassSerializerInterceptor</code></td>
<td><a href="#/application/serialization">직렬화</a></td>
</tr>
<tr>
<td>Eloquent 및 마이그레이션</td>
<td>Drizzle 또는 TypeORM 및 그 이전 도구</td>
<td><a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td>Sanctum, Fortify, Socialite</td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">인증</a></td>
</tr>
<tr>
<td>문 및 정책</td>
<td><code>@nestjs/authorization</code></td>
<td><a href="#/security/authorization">인가</a></td>
</tr>
<tr>
<td>요청 빈도 제한</td>
<td><code>@nestjs/throttler</code></td>
<td><a href="#/security/rate-limiting">요청 빈도 제한</a></td>
</tr>
<tr>
<td><code>config/</code>과 <code>.env</code></td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">설정</a></td>
</tr>
<tr>
<td>예외 핸들러</td>
<td>예외 필터</td>
<td><a href="#/exception-filters">예외 필터</a></td>
</tr>
<tr>
<td>Queues 및 작업</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">큐</a></td>
</tr>
<tr>
<td>스케줄러, <code>onOneServer()</code></td>
<td><code>@nestjs/schedule</code>, <code>@nestjs/locks</code>와 함께</td>
<td><a href="#/application/task-scheduling">작업 스케줄링</a></td>
</tr>
<tr>
<td>메일과 메일</td>
<td><code>@nestjs/mail</code></td>
<td><a href="#/application/mail">메일</a></td>
</tr>
<tr>
<td>스토리지 및 Flysystem 디스크</td>
<td><code>@nestjs/storage</code></td>
<td><a href="#/application/file-storage">파일 저장소</a></td>
</tr>
<tr>
<td>Localization</td>
<td><code>@nestjs/i18n</code></td>
<td><a href="#/application/i18n">국제화</a></td>
</tr>
<tr>
<td>캐시</td>
<td><code>@nestjs/cache-manager</code></td>
<td><a href="#/data/caching">캐싱</a></td>
</tr>
<tr>
<td>이벤트와 청취자</td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">이벤트</a></td>
</tr>
<tr>
<td>방송, Reverb</td>
<td>게이트웨이</td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
<tr>
<td><code>Http</code> 정면</td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP 클라이언트</a></td>
</tr>
<tr>
<td>Pest, PHPUnit</td>
<td><code>@nestjs/testing</code>을 Vitest로</td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
<tr>
<td>Telescope, Pulse, Nightwatch</td>
<td>NestJS Observe</td>
<td><a href="#/observability/overview">관측 가능성 개요</a></td>
</tr>
<tr>
<td>블레이드</td>
<td>A view 엔진과 <code>@Render()</code></td>
<td><a href="#/http/mvc">모델·뷰·컨트롤러(MVC)</a></td>
</tr>
<tr>
<td>웹훅, 워크플로우 및 API docs에 대한 커뮤니티 패키지</td>
<td><code>@nestjs/webhooks</code>, <code>@nestjs/workflows</code>, <code>@nestjs/swagger</code> 등</td>
<td><a href="#/migrating/laravel#beyond-laravels-defaults">Laravel의 기본값을 넘어</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">프로젝트 시작</h2>
<p><code>laravel new</code>은 애플리케이션을 생성하고 <code>composer run dev</code>는 <code>php artisan serve</code>, 큐 티브 작업자 및 Vite를 시작합니다. Nest CLI는 프로젝트 생성 및 코드를 생성, Artisan의 <code>make:*</code> 명령으로 수행 :</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api
$ cd orders-api
$ nest generate resource orders</code></pre>
<p><code>npm run start:dev</code>은 애플리케이션을 시작하고 파일 변경시 다시 시작합니다. Queue 노동자와 예정된 작업은 동일한 과정에서 실행되므로 두 번째 명령이 없습니다. <code>nest generate resource orders</code>는 컨트롤러, 서비스, DTO 및 테스트 파일, <code>make:model Order -crR</code>에 가까운 모듈을 만듭니다. <code>php artisan tinker</code>는 <a href="#/recipes/repl">REPL</a>이 되고, 모든 프로바이더가 손에 있습니다: <code>await get(OrdersService).findOne(...)</code>.</p>
<h2 id="service-providers-become-modules">서비스 프로바이더가 모듈이되었다는 것</h2>
<p>Laravel 애플리케이션은 컨벤션에 의해 컨트롤러, 정책 및 청취자, 및 서비스 프로바이더가 컨테이너에 바인딩을 등록합니다. Nest 애플리케이션은 <strong>모듈</strong>의 나무이며, 각 목록은 다음과 같습니다.</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { PaymentsModule } from '../payments/payments.module.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersRepository } from './orders.repository.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [PaymentsModule],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository, OrderPolicy],
})
export class OrdersModule {}</code></pre>
<p>루트 모듈, <code>AppModule</code>, 기능 모듈을 가져다. 아무것도 발견되지 않습니다 : 목록이없는 컨트롤러는 노선이 없습니다. 코드는 기능에 의해 그룹화, 친절 하 게: 주문 컨트롤러, 서비스 및 정책 <code>src/orders</code>에서 함께 라이브, <code>app/Http/Controllers</code> 및 <code>app/Policies</code>.</p>
<h3 id="bindings-and-dependency-injection">Bindings 및 의존성 주입</h3>
<p>서비스 제공업체는 구현에 대한 인터페이스를 결합합니다:</p>
<pre data-lang="php"><code>// app/Providers/AppServiceProvider.php
public function register(): void
{
    $this-&gt;app-&gt;bind(PaymentGateway::class, StripePaymentGateway::class);
}</code></pre>
<p>TypeScript 인터페이스는 runtime에 존재하지 않습니다. 그래서 Nest는 초기 클래스 또는 토큰을 대신합니다. 모듈은 <code>bind()</code>이 무엇인지, 그리고 그것을 가져올 모듈에 바인딩을 내보내는 것을:</p>
<pre data-lang='typescript title="payments/payments.module"'><code>import { Module } from '@nestjs/common';
import { PaymentGateway } from './payment-gateway.js';
import { StripePaymentGateway } from './stripe-payment-gateway.js';

@Module({
  providers: [{ provide: PaymentGateway, useClass: StripePaymentGateway }],
  exports: [PaymentGateway],
})
export class PaymentsModule {}</code></pre>
<p>Constructor injection은 Laravel에서 작동하며 모든 프로바이더는 기본적으로 단일 톤입니다. Custom Provider를 참조하십시오. <a href="#/fundamentals/custom-providers">↗ 사용자 정의 프로바이더</a></p>
<p>Nest는 정면이 없습니다. <code>Mail::to()</code>, <code>Cache::get()</code> 및 <code>Storage::disk()</code>는 우편물, 캐시 및 디스크가 사용 된 클래스로 주입되며, 테스트는 다른 값을 제공함으로써 교체합니다.</p>
<h2 id="routes-and-controllers">노선과 컨트롤러</h2>
<p>Laravel API는 <code>routes/api.php</code>의 리소스 컨트롤러를 등록합니다.</p>
<pre data-lang="php"><code>// routes/api.php
Route::apiResource('orders', OrderController::class)
    -&gt;only(['index', 'store', 'show', 'destroy'])
    -&gt;middleware('auth:sanctum');</code></pre>
<p>컨트롤러는 경로 모델-바운드 명령을 받고 그(것)들을 승인합니다:</p>
<pre data-lang="php"><code>// app/Http/Controllers/OrderController.php
public function show(Order $order)
{
    Gate::authorize('view', $order);

    return new OrderResource($order);
}

public function destroy(Order $order)
{
    Gate::authorize('cancel', $order);
    $this-&gt;orders-&gt;cancel($order);

    return response()-&gt;noContent();
}</code></pre>
<p>Nest에서 컨트롤러는 데코레이터와 경로 선언하므로 경로 파일이 없습니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import {
  createOrderSchema,
  type CreateOrderDto,
} from './create-order.schema.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
@Can.Anyone() // OrdersService checks each order against OrderPolicy
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.ordersService.findForUser(user);
  }

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post()
  create(
    @CurrentUser() user: User,
    @Body({ schema: createOrderSchema }) dto: CreateOrderDto,
  ) {
    return this.ordersService.place(user, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  cancel(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.cancel(user, id);
  }
}</code></pre>
<p>주요 차이는 다음과 같습니다.</p>
<ul>
<li><code>@Controller('orders')</code>은 URL 접두사이며, 각 방법 데코레이터는 경로를 추가합니다. 루트 매개 변수는 <code>:id</code>를 작성합니다. <code>app.setGlobalPrefix('api')</code>는 <code>routes/api.php</code>를 제공합니다.</li>
<li>리소스 경로와 경로 이름이 없습니다. 위의 4 가지 방법은 <code>Route::apiResource()</code> 등록자가 무엇인지, 작성되었습니다.</li>
<li>의 경로 모델 바인딩이 없습니다. <code>ParseUUIDPipe</code>와 같은 파이프는 매개 변수를 확인하고, 서비스는 레코드를로드하고 찾을 때 <code>NotFoundException</code>을 던집니다.</li>
<li>핸들러는 JSON으로 몸체를 반환합니다. <code>POST</code>은 <code>201</code>를 기본적으로 답변합니다. <code>@HttpCode()</code>는 변경합니다.</li>
<li><code>@nestjs/authentication</code>로, 모든 경로는 <code>@Public()</code>를 표시하지 않는 한 서명 된 사용자를 필요로하므로 <code>auth:sanctum</code>는 기본입니다. <code>@CurrentUser()</code>는 <code>$request-&gt;user()</code>입니다. <code>@Can.Anyone()</code>는 게이트 및 정책에 설명됩니다. <a href="#/migrating/laravel#gates-and-policies">↗ Gates and policies</a></li>
</ul>
<h3 id="middleware-guards-and-interceptors">Middleware, 가드 및 인터셉터</h3>
<p>Laravel 미들웨어는 요청을 포장하고 <code>auth</code> 및 <code>can</code>와 같은 일부 컨트롤러가 실행되는지 결정합니다. Nest는 이러한 명령에서 실행되는 구성 요소로 이러한 역할을 분할합니다.</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>실행 시점</th>
<th>Laravel 카운터</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">미들웨어</a></td>
<td>라우팅 전에, 원료 및 응답</td>
<td>Global Middleware</td>
</tr>
<tr>
<td><a href="#/guards">가드</a></td>
<td>여정 후, 핸들러가 실행 여부를 결정하기 위해</td>
<td><code>auth</code>, <code>can</code>, <code>throttle</code> 미들웨어</td>
</tr>
<tr>
<td><a href="#/interceptors">인터셉터</a></td>
<td>핸들러의 주위에, 그 결과에 대한 접근</td>
<td>응답을 변경하는 Middleware</td>
</tr>
<tr>
<td><a href="#/pipes">파이프</a></td>
<td>핸들러 앞에 각 인수</td>
<td>Form Requests</td>
</tr>
<tr>
<td><a href="#/exception-filters">예외 필터</a></td>
<td>위의 모든 것을 던질 때</td>
<td>예외 핸들러의 <code>render()</code> 콜백</td>
</tr>
</tbody></table>
<h2 id="form-requests-become-validation-pipes">Form Requests가 검증된 파이프가</h2>
<p>양식 요청은 요청의 규칙을 보유합니다.</p>
<pre data-lang="php"><code>// app/Http/Requests/StoreOrderRequest.php
public function rules(): array
{
    return [
        'items' =&gt; ['required', 'array', 'min:1'],
        'items.*.product_id' =&gt; ['required', 'uuid', 'exists:products,id'],
        'items.*.quantity' =&gt; ['required', 'integer', 'between:1,20'],
        'note' =&gt; ['nullable', 'string', 'max:500'],
    ];
}</code></pre>
<p>Nest에서 입력은 <strong>파이프</strong> 설명에 의해 검증됩니다. Zod와 같은 표준 Schema 라이브러리와 함께 몸을 설명하고 매개 변수의 유형은 스키마에서 인화됩니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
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
  note: z.string().max(500).nullish(),
});

export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<p>컨트롤러는 <code>@Body()</code>의 <code>schema</code> 옵션과 <code>main.ts</code>, <code>app.useGlobalPipes(new StandardSchemaValidationPipe())</code>의 1 라인으로 전달하여 전체 애플리케이션에 대한 유효성을 켭니다. 3 가지는 다르게 작동합니다.</p>
<ul>
<li>상태는 400, 422이 아닙니다. 응답의 <code>message</code> 목록은 모든 실패한 규칙, 각 필드의 경로로 접힙니다.</li>
<li>스키마 체크 모양, 데이터베이스가 아닙니다. <code>exists</code> 또는 <code>unique</code> 규칙이 없습니다. 서비스 체크 그.</li>
<li>권한은 요청에 없습니다. Form Request의 <code>authorize()</code>은 정책 확인이 됩니다.</li>
</ul>
<p>클래스를 선호한다면, 클래스 <a href="#/application/validation">유효성 검사</a>기와 <code>ValidationPipe</code>을 대신에 DTO를 작성하십시오. 유효성을 참조하십시오. <a href="https://github.com/typestack/class-validator">↗ class-validator</a></p>
<blockquote>
<p>경고 TypeScript 타입은 runtime에 존재하지 않습니다. 그래서 타입은 절대로 유효하지 않습니다. 유효성관이 없는 <code>@Body() dto: CreateOrderDto</code>은 JSON 클라이언트가 전송된 모든 JSON 클라이언트를 수신합니다.</p>
</blockquote>
<p>API 리소스는 직접적인 대응이 없습니다. 자원의 <code>toArray()</code>은 일반 객체에 행을 맵하거나 그 열만 선택하는 쿼리를 사용하는 함수가 됩니다. <a href="#/application/serialization">Serialization</a>을 참조하십시오.</p>
<h2 id="eloquent-becomes-drizzle-or-typeorm">Eloquent이 Drizzle 또는 TypeORM이 됩니다.</h2>
<p>Nest는 ORM을 통합하여 공식 패키지를 통해 선택합니다. 이 페이지는 <a href="#/data/drizzle">Drizzle</a>을 보여줍니다. schema는 TypeScript와 쿼리가 SQL, <a href="#/data/typeorm">TypeORM</a>과 같은 읽기, 모델이 장식 된 클래스; <a href="#/data/sequelize">Sequelize</a> 및 <a href="#/data/mongodb">Mongoose</a>는 패키지도 있습니다. Neither는 활성 레코드입니다 : 행은 일반 객체이며, 쿼리는 주입 된 데이터베이스를 통해 이동합니다.</p>
<p>Laravel 마이그레이션:</p>
<pre data-lang="php"><code>// database/migrations/2026_11_30_000000_create_orders_table.php
Schema::create('orders', function (Blueprint $table) {
    $table-&gt;uuid('id')-&gt;primary();
    $table-&gt;foreignUuid('user_id')-&gt;constrained()-&gt;cascadeOnDelete();
    $table-&gt;enum('status', ['pending', 'paid', 'shipped'])-&gt;default('pending');
    $table-&gt;integer('total_cents');
    $table-&gt;timestamps();
});</code></pre>
<p>Drizzle을 통해 테이블은 한 번 선언되며 TypeScript에서 마이그레이션이 생성됩니다.</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import { integer, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
});

export const orderStatus = pgEnum('order_status', ['pending', 'paid', 'shipped']);

export const orders = pgTable('orders', {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() =&gt; users.id, { onDelete: 'cascade' }),
  status: orderStatus().notNull().default('pending'),
  totalCents: integer('total_cents').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;</code></pre>
<p><code>make:migration</code>과 <code>migrate</code>는 <code>npx drizzle-kit generate</code>가 되고, 스키마와 <code>npx drizzle-kit migrate</code>의 변화에서 SQL 마이그레이션을 쓰게 됩니다. TypeORM, <code>migration:generate</code> 및 <code>migration:run</code>과 같은 작업을 수행. 컨벤션에 의해 채워지지 않은 것은 없습니다. <code>timestamps()</code>은 선언하고 날짜까지 유지되는 두 개의 열입니다. 기타 제품 <a href="#/data/drizzle#migrations">↗ Migrations</a></p>
<p><code>DrizzleModule.forRootAsync()</code>는 한 번 데이터베이스를 등록하고 루트 모듈에서 쿼리가 이동합니다. <code>$user-&gt;orders()-&gt;latest()-&gt;get()</code> 및 <code>Order::find($id)</code>가됩니다.</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders } from '../database/schema.js';

@Injectable()
export class OrdersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findForUser(userId: string) {
    return this.db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt));
  }

  async findById(id: string) {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    return order;
  }
}</code></pre>
<p>쿼리는 기다린 때 실행되며 게으른 로딩이 없습니다. <code>$order-&gt;user</code>는 첫 번째 액세스에 쿼리가 없다는 것을 반대하지 않습니다. 그래서 N+1는 템플릿에 숨길 수 없습니다. 참여 또는 Drizzle의 관계 쿼리와 관련된 행을로드하십시오. ()와 같이, db.transaction ()를 사용하여 DB ::transaction()를 사용합니다. 관련 정보 <a href="#/data/drizzle#relations">↗ Relations</a></p>
<h2 id="sign-in-sanctum-and-fortify">Sign-in : Sanctum 및 Fortify</h2>
<p>Laravel은 Sanctum, Fortify 및 Socialite의 표지판을 분할합니다. <code>@nestjs/authentication</code>은 하나의 패키지로 커버하고, 사용자가 테이블을 잎으로 나뉩니다.</p>
<ul>
<li><strong>사용자는 테이블입니다.</strong> 패키지는 결코 읽지 않습니다: 당신의의 자격 프로바이더는 Eloquent 사용자 프로바이더 같이 id에 의해 사용자를 적재합니다.</li>
<li>암호는 <code>PasswordHasher</code>과 함께 해시되며 OWASP의 매개 변수에서 암호화 된 것과 Laravel 기본값이 bcrypt로 나옵니다. <code>needsRehash()</code>는 <code>Hash::needsRehash()</code>과 같은 작동합니다.</li>
<li>세션은 서버 측이며 <code>HttpOnly</code> 쿠키입니다. <code>SignInService.signIn()</code>는 <code>Auth::login()</code> 및 <code>session()-&gt;regenerate()</code>입니다.</li>
<li>Fortify의 흐름은 자체 컨트롤러에서 호출하는 서비스입니다. 이메일 검증, 암호 재설정 링크 및 TOTP 두 팩 인증 복구 코드, 플러스 마법 링크.</li>
<li>Sanctum의 토큰은 모바일 앱을 위한 리프레드 토큰을 회전하고, <a href="#/security/authentication#issue-api-keys-to-partners">API 키</a>가 생성되고, 개인 액세스 토큰과 같은 리포크가 됩니다. Sanctum과 같은 패키지는 각 키의 SHA-256 해시만 저장합니다.</li>
<li>Socialite의 프로바이더는 OpenID Connect 프로바이더가 <code>google()</code>, <code>github()</code> 및 <code>microsoft()</code> 프리셋과 함께 되었습니다.</li>
</ul>
<p>Fortify는 경로에 등록합니다. <code>@nestjs/authentication</code>을 사용하면 컨트롤러를 작성하고 패키지는 확인을 수행합니다.</p>
<pre data-lang='typescript title="auth/auth.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { signInSchema, type SignInDto } from './auth.schemas.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
  ) {}

  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(user.id, { method: 'password' });
    return { mfaRequired: session.mfa === 'pending' };
  }
}</code></pre>
<p><code>CredentialsService</code>은 당신의 것입니다: <code>PasswordHasher</code>로 암호를 <code>Auth::attempt()</code>로 확인합니다. Fortify가 마이그레이션을 게시하는 경우, 패키지는 데이터베이스에서 세션과 토큰을 유지하여 인터페이스에 대해 구현합니다. 정통 장은 위의 모든 흐름을 구축, 단계별. <a href="#/security/authentication">↗ 인증</a></p>
<h3 id="gates-and-policies">문 및 정책</h3>
<p>Laravel 정책지도는 거의 하나 하나. <code>before()</code> 필터의 정책 :</p>
<pre data-lang="php"><code>// app/Policies/OrderPolicy.php
public function before(User $user, string $ability): bool|null
{
    return $user-&gt;is_admin ? true : null;
}

public function view(User $user, Order $order): bool
{
    return $user-&gt;id === $order-&gt;user_id;
}

public function cancel(User $user, Order $order): bool
{
    return $user-&gt;id === $order-&gt;user_id &amp;&amp; $order-&gt;status === 'pending';
}</code></pre>
<p><code>@nestjs/authorization</code>의 동일한 정책은, 그 방법의 능력은 다음과 같습니다.</p>
<pre data-lang='typescript title="orders/order.policy"'><code>import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { Order } from '../database/schema.js';
import type { User } from '../users/user.js';

@Policy()
export class OrderPolicy implements PolicyBefore&lt;User&gt; {
  // Admins pass every check of this policy.
  before(user: User | null) {
    if (user?.roles.includes('admin')) {
      return true;
    }
  }

  view(user: User, order: Order) {
    return order.userId === user.id;
  }

  cancel(user: User, order: Order) {
    return order.userId === user.id &amp;&amp; order.status === 'pending';
  }
}</code></pre>
<p><code>Gate::authorize('view', $order)</code>는 주입된 <code>AuthorizationService</code>에 <code>authorize()</code>가 됩니다. 경로 모델 바인딩 없이, 서비스 로드는 먼저 순서:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async findOne(user: User, id: string) {
  const order = await this.ordersRepository.findById(id);
  if (!order) {
    throw new NotFoundException();
  }
  await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
  return order;
}</code></pre>
<ul>
<li><code>authorize()</code>은 <code>403</code> 또는 <code>401</code>를 게스트에게 알리는 정책 데니가 될 때 던졌습니다. <code>can()</code>는 <code>true</code> 또는 <code>false</code>와 같은 <code>$user-&gt;can()</code>을 지원합니다.</li>
<li>사용자가 걸리는 <code>create</code> 능력과 같은 기록이 없는 체크는 <code>@Can(OrderPolicy, 'create')</code> 의 <code>can</code> 미들웨어와 같은 경로로 이동합니다. 능력 이름은 유형 검사됩니다.</li>
<li>Laravel과는 달리, 허가는 기본적으로 denies를 감시합니다: <code>@Can()</code>, <code>@Can.Anyone()</code> 또는 <code>@Public()</code>와 더불어 검사를 선언하는 노선은 닫힙니다. <code>OrdersController</code>가 <code>@Can.Anyone()</code>를 선언하고 서비스에 체크인하는 이유입니다.</li>
</ul>
<p>인증 받기 <a href="#/security/authorization">↗ 인가</a></p>
<p><code>RateLimiter::for()</code>과 <code>throttle</code> 미들웨어는 <code>@nestjs/throttler</code>가 됩니다: <code>ThrottlerModule.forRoot()</code>, Global <code>ThrottlerGuard</code>, <code>@Throttle()</code> 의 한계를 갖는 경로. 포리프의 로그인 제한을 위한 비율 제한 및 비율 제한 기호를 참조하십시오. <a href="#/security/rate-limiting">↗ 요청 빈도 제한</a> <a href="#/security/authentication#rate-limit-sign-in">↗ Rate-limit sign-in</a></p>
<h2 id="configuration-and-errors">구성과 오류</h2>
<p><code>@nestjs/config</code>은 <code>.env</code> 파일과 환경 변수를 읽고, 스키마와 검증되므로 누락된 <code>DATABASE_URL</code>는 시작시 애플리케이션을 중지하고, <code>config()</code>를 주입 가능한 <code>ConfigService</code>로 대체합니다. 구성 보기. <a href="#/application/configuration">↗ 설정</a></p>
<p><code>abort(404)</code>은 <code>NotFoundException</code>의 던지기가 되고, <code>HttpException</code>의 다른 하위 클래스는 JSON 오류 응답이 상태와 함께 되며 다른 예외는 <code>500</code>가 됩니다. 예외 핸들러의 <code>render()</code> 콜백은 <a href="#/exception-filters">예외 필터</a>가되고 <code>@Catch()</code>로 장식 된 클래스가됩니다. <strong>예외 필터</strong>를 참조하십시오.</p>
<h2 id="queues-and-jobs">Queues 및 작업</h2>
<p>Laravel 작업은 <code>handle()</code> 방법의 클래스이며, 큐에 파견 된 것입니다.</p>
<pre data-lang="php"><code>// app/Jobs/GenerateInvoice.php
class GenerateInvoice implements ShouldQueue
{
    use Queueable;

    public function __construct(public Order $order) {}

    public function handle(InvoiceRenderer $renderer): void
    {
        // ...
    }
}

GenerateInvoice::dispatch($order);</code></pre>
<p><code>@nestjs/bullmq</code>은 2에서 일 클래스를 분할합니다. 프로세서 클래스는 큐의 작업을 수행하고, 작업 자체는 일반 데이터입니다 :</p>
<pre data-lang='typescript title="invoices/invoice.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { InvoiceRenderer } from './invoice-renderer.js';

@Processor('invoices')
export class InvoiceProcessor extends WorkerHost {
  constructor(private readonly renderer: InvoiceRenderer) {
    super();
  }

  async process(job: Job&lt;{ orderId: string }&gt;) {
    await this.renderer.render(job.data.orderId);
  }
}</code></pre>
<p>서비스로 <code>dispatch()</code>이 주입하는 데 필요한 작업을 추가합니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(@InjectQueue('invoices') private readonly invoices: Queue) {}
await this.invoices.add('generate', { orderId: order.id }, { attempts: 5 });</code></pre>
<ul>
<li>ids를 통과하지, 모델. 작업 데이터는 JSON이며, Laravel의 퀴즈 작업으로 모델을 다시로드합니다. 프로세서는 필요한 것을로드합니다.</li>
<li>재량은 작업 옵션입니다: <code>attempts</code>, <code>backoff</code> 및 <code>delay</code>.</li>
<li>BullMQ는 Redis에서 실행하거나 PostgreSQL에서 <code>backendFactory</code> 옵션을 통해 데이터베이스에서 새로운 Laravel 응용 쿼리 작업을 수행합니다. <a href="#/application/queues">Queues</a>를 참조하십시오.</li>
<li>Workers는 애플리케이션의 프로세스에서 실행하거나 동일한 모듈을 시작하는 분리된 하나에서 실행합니다.</li>
</ul>
<p>Horizon 쇼에 대해 <a href="#/observability/overview">NestJS Observe</a>는 각 업무 대기 시간, 실행 시간, 시도 및 실패를 호스팅 서비스로 기록합니다.</p>
<h2 id="scheduling">Scheduling</h2>
<p>Laravel의 스케줄러는 <code>routes/console.php</code>에 살고 있으며 한 개의 cron 항목에서 실행합니다.</p>
<pre data-lang="php"><code>// routes/console.php
Schedule::job(new ExportInvoices)
    -&gt;dailyAt('02:00')
    -&gt;onOneServer()
    -&gt;withoutOverlapping();</code></pre>
<p>Nest에서 <code>@Cron()</code>은 <code>@nestjs/schedule</code>의 방법은 어떤 프로바이더의 방향으로 이동하고, 일정은 애플리케이션에 실행됩니다. <code>@OnOneInstance()</code> 및 <code>@WithoutOverlapping()</code> <code>@nestjs/locks</code>에서 <code>onOneServer()</code> 및 <code>withoutOverlapping()</code>이 무엇을하는지 :</p>
<pre data-lang='typescript title="invoices/invoice-export.job"'><code>import { Injectable } from '@nestjs/common';
import { OnOneInstance, WithoutOverlapping } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class InvoiceExportJob {
  @Cron('0 2 * * *', { name: 'invoice-export' })
  @OnOneInstance({ key: 'invoices:nightly-export' })
  @WithoutOverlapping()
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>Laravel은 캐시 저장소에서 이러한 잠금을받습니다. <code>@nestjs/locks</code>은 데이터베이스 또는 Redis에서 구현되는 저장소에서 가져 오기 때문에 데이터베이스 쇼에서 잠금을 유지하십시오. 작업 스케줄을 참조하십시오. <a href="#/reliability/locks#keep-locks-in-your-database">↗ Keep locks in your database</a> <a href="#/application/task-scheduling">↗ 작업 스케줄링</a></p>
<h2 id="mail">메일</h2>
<p>Laravel mailable에는 봉투 및 내용이 있습니다:</p>
<pre data-lang="php"><code>// app/Mail/OrderShipped.php
class OrderShipped extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Order $order) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Your order has shipped');
    }

    public function content(): Content
    {
        return new Content(view: 'mail.orders.shipped');
    }
}</code></pre>
<p><code>@nestjs/mail</code>의 메일 클래스는 제목을 반환, 템플릿의 이름과 값은 템플릿 읽기, 하나의 <code>render()</code> 방법에서:</p>
<pre data-lang='typescript title="notifications/order-shipped.mail"'><code>import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';
import type { Order } from '../database/schema.js';

@Injectable()
export class OrderShippedMail implements Mailable&lt;{ order: Order }&gt; {
  render({ order }: { order: Order }) {
    return {
      subject: 'Your order has shipped',
      template: 'order-shipped',
      context: { order },
    };
  }
}</code></pre>
<p><code>Mail::to($user)-&gt;send(new OrderShipped($order))</code>은 주입 <code>Mailer</code>에 전화를 갖게되며 <code>data</code>의 유형은 메일 클래스에서 제공됩니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>await this.mailer.send(OrderShippedMail, {
  to: { name: customer.name, address: customer.email },
  data: { order },
});</code></pre>
<ul>
<li><strong>템플릿</strong>은 논리가없는 HTML 파일이며, 모든 값을 탈출하는 Handlebars-style 문법이 있습니다.</li>
<li>수송: SMTP, Resend, Postmark, SendGrid 및 Amazon SES, 및 파일 및 로그는 개발을 위해 수송합니다.</li>
<li><strong>Mail::fake()</strong>은 <code>InMemoryMailTransport</code>가 됩니다. <code>assertSent()</code>는 수신자 또는 우편 클래스로 메일을 찾습니다.</li>
<li>Queued mail and <code>afterCommit()</code>. 작업에서 전송, 또는 <a href="#/reliability/outbox">@nestjs/outbox</a>를 사용, 같은 거래에서 메시지를 저장하고, 커밋 후 전송, retries.</li>
</ul>
<p><a href="#/application/mail">메일</a>을 보시려면</p>
<h2 id="files-and-translations">파일 및 번역</h2>
<p>Laravel의 Flysystem 디스크는 <code>@nestjs/storage</code>에서 디스크가됩니다. 로컬 폴더, S3 또는 R2와 같은 S3- 호환 저장소. <code>Storage::put()</code>는 <code>put()</code>이되고 <code>temporaryUrl()</code>는 <code>signedUrl()</code>가됩니다.</p>
<pre data-lang='typescript title="invoices/invoices.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDisk, StorageDisk } from '@nestjs/storage';

@Injectable()
export class InvoicesService {
  constructor(@InjectDisk('private') private readonly files: StorageDisk) {}

  async store(orderId: string, pdf: Buffer) {
    const key = \`invoices/\${orderId}.pdf\`;
    await this.files.put(key, pdf, { contentType: 'application/pdf' });
    return this.files.signedUrl(key, { expiresIn: '15m' });
  }
}</code></pre>
<p>로컬 디스크는 자체 URL을 표시하므로 <code>signedUrl()</code>은 S3없이 개발에서 작동하며 <code>Storage::fake()</code>는 <code>InMemoryDisk</code>이됩니다. 파일 저장을 참조하십시오. <a href="#/application/file-storage">↗ 파일 저장소</a></p>
<p><code>lang/en/orders.php</code>은 단일 브레이징의 위주와 복수형 형태로 Locale 및 namespace 당 JSON 카탈로그가 됩니다.</p>
<pre data-lang='json title="i18n/en/orders.json"'><code>{
  "notFound": "Order #{id} was not found.",
  "items": {
    "one": "{count} item",
    "other": "{count} items"
  }
}</code></pre>
<p><code>__('orders.not_found', ['id' =&gt; $id])</code>은 <code>t()</code>가 주입된 <code>I18nService</code>에 적용됩니다. 키는 영어 카탈로그에서 입력되어, 그리기 키가 컴파일을 실패합니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>throw new NotFoundException(this.i18n.t('orders.notFound', { args: { id } }));</code></pre>
<p>Plurals는 각 언어의 규칙을 따르고, Locale는 <code>Accept-Language</code>, 쿼리 매개 변수, 쿠키 또는 사용자의 저장된 언어에서 요청에 따라 해결됩니다. <a href="#/application/i18n">국제화</a> 참조.</p>
<h2 id="cache-events-broadcasting-and-http">캐시, 이벤트, 방송 및 HTTP</h2>
<ul>
<li><strong>캐시</strong>: <code>@nestjs/cache-manager</code>은 <code>get()</code>, <code>set()</code> 및 <code>del()</code>, 메모리 또는 Redis에서 주입 가능한 캐시를 제공합니다. TTLs는 밀리 초, 초가 아닙니다. <a href="#/data/caching">캐싱</a>을 참조하십시오.</li>
<li><a href="#/application/events">이벤트</a>: <code>OrderShipped::dispatch($order)</code>과 청취자의 <code>handle()</code>는 <code>emit()</code>이고 <code>@OnEvent('order.shipped')</code>로 장식 된 방법, <code>@nestjs/event-emitter</code>에서. 모델 <strong>이벤트</strong>가 없습니다 : 행을 저장하는 서비스에서 방출. 이벤트를 참조하십시오.</li>
<li>방송: Reverb 및 방송 이벤트는 <a href="#/websockets/gateways">게이트웨이</a>가되고, 내부의 WebSocket 서버는 소켓.IO 또는 <code>ws</code>과 함께. 인증 가드와 <code>@CurrentUser()</code>는 게이트웨이에서도 작동합니다.</li>
</ul>
<p><code>Http</code> 정면은 <code>@nestjs/http-client</code>가 Node.js에서 <code>fetch</code>에 내장되어 있습니다. <code>Http::withToken($key)-&gt;get(...)</code>는 기본 URL, 헤더 및 타임아웃을 가진 모듈에 등록되어 있는 클라이언트가 되고, 사용 중인 경우를 주입합니다.</p>
<pre data-lang='typescript title="shipping/shipping-rates.service"'><code>import { Injectable } from '@nestjs/common';
import { HttpClient, InjectHttpClient } from '@nestjs/http-client';

interface Rate {
  service: string;
  cents: number;
}

@Injectable()
export class ShippingRatesService {
  constructor(@InjectHttpClient('carrier') private readonly carrier: HttpClient) {}

  async rates(zip: string) {
    const { data } = await this.carrier.get&lt;Rate[]&gt;('/rates', { query: { zip } });
    return data;
  }
}</code></pre>
<p><code>Http</code>와 달리 클라이언트는 <code>GET</code>, <code>PUT</code> 및 <code>DELETE</code> 요청을 기본으로 3 시도하고 비-2xx 응답에 던져. <code>Http::fake()</code>는 테스트에서 <code>HttpClientModule.forRoot()</code>로 전달된 stub <code>fetch</code>가 됩니다. <a href="#/application/http-client">HTTP 클라이언트</a>를 참조하십시오.</p>
<h2 id="testing">테스트</h2>
<p>전체 애플리케이션에 Pest 기능 테스트 호출 <code>getJson()</code>, Nest 테스트는 테스트 아래 부분으로 테스트 모듈을 구축, 그것의 의존성의 장소에 가짜를 넣어, <a href="https://github.com/ladjs/supertest">Supertest</a>와 요청을 보냅니다. 이 테스트는 가짜 서비스와 컨트롤러 만 만듭니다.</p>
<pre data-lang='typescript title="orders/orders.controller.spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () =&gt; {
  let app: INestApplication;
  const ordersService = { findForUser: vi.fn() };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [{ provide: OrdersService, useValue: ordersService }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('lists orders', async () =&gt; {
    ordersService.findForUser.mockResolvedValue([]);
    await request(app.getHttpServer()).get('/orders').expect(200, []);
  });
});</code></pre>
<p>전체 애플리케이션에 대한, <code>AppModule</code> 가져 오기 및 <code>overrideProvider()</code>와 함께 프로바이더를 대체. <code>RefreshDatabase</code> 및 <code>actingAs()</code>가 없습니다. <a href="#/fundamentals/testing">테스트</a> 데이터베이스에서 <code>DATABASE_URL</code> 포인트가 없으며, 마이그레이션을 먼저 적용하고, 로그인 경로를 통해 로그인하십시오. 새로운 프로젝트는 <a href="https://vitest.dev/">Vitest</a>를 사용, 그의 <code>describe()</code> 및 <code>it()</code>는 Pest와 같은 많은 것을 읽었습니다. 테스트 보기</p>
<h2 id="monitoring-and-commands">모니터링 및 명령</h2>
<p><a href="#/observability/overview">NestJS Observe</a>는 펄스 및 Nightwatch의 장소를 취합니다. 요청과 작업의 추적은 클래스와 방법 및 오류를 처리하고 스택 추적 및 로그를 사용합니다. <code>nest new</code>은 SDK를 설정하고, 대쉬보드는 무료 플랜을 통해 호스팅 서비스입니다. Telescope와 같은 로컬 대시보드가 없습니다.</p>
<p>Artisan 명령 또는 seeder는 HTTP 서버 없이 애플리케이션의 모듈을 시작시키는 스크립트가 되고, 독립 애플리케이션: <code>NestFactory.createApplicationContext(AppModule)</code>, 그 <code>app.get(CartsService).closeStale()</code>. 인수, 옵션 및 도움말 텍스트를 위해, Nest-commander를 사용합니다. <a href="#/standalone-applications">↗ standalone application</a> <a href="#/recipes/nest-commander">↗ nest-commander</a></p>
<h2 id="beyond-laravels-defaults">Laravel의 기본값을 넘어</h2>
<p>여러 공식 패키지는 Laravel 애플리케이션을 지역 사회 패키지 또는 자체 코드로 채워집니다. 서명하고 재조립되고 검증 된 내구성있는 워크플로우는 다시 시작, 거래 아웃 박스, idempotency 키, retries 및 회로 차단기, <a href="#/reliability/locks">분산 잠금</a> 장치, OpenAPI 문서가 컨트롤러, <a href="#/graphql/quick-start">GraphQL</a>, Kafka, RabbitMQ, NATS 및 gRPC, <a href="#/ai/overview">AI</a> 및 <a href="#/mcp/overview">MCP</a> 패키지에 내장 된. 전체 목록에 포함 된 배터리를 참조하십시오. <a href="#/http/webhooks">↗ webhooks</a> <a href="#/reliability/workflows">↗ workflows</a> <a href="#/reliability/outbox">↗ transactional outbox</a> <a href="#/reliability/idempotency">↗ idempotency keys</a> <a href="#/reliability/resilience">↗ retries and circuit breakers</a> <a href="#/openapi/introduction">↗ OpenAPI documents</a> <a href="#/microservices/basics">↗ microservice transports</a> <a href="#/faq/batteries-included">↗ 기능별 공식 패키지</a></p>
<h2 id="frontend-admin-and-billing">Frontend, admin 및 청구</h2>
<p>Nest는 백엔드 프레임워크이므로 다른 것들에 몇 개의 Laravel 조각지도가 있습니다.</p>
<ul>
<li><strong>블레이드, Livewire 및 관성.</strong> Nest는 <a href="#/http/mvc">Model-View-Controller</a> 쇼와 같은 Handlebars 및 <code>@Render()</code>과 같은 뷰 엔진을 가진 서버 측 페이지를 렌더링합니다. 대부분의 Nest 애플리케이션은 다음과 같은 별도의 프론트엔드 뒤에 API입니다.js. <a href="#/recipes/nextjs">↗ Next.js</a></li>
<li><strong>Nova.</strong> Teams는 데이터베이스를 읽거나, 내부 페이지가 자체 프론트엔드에 읽는 admin 패널을 사용합니다.</li>
<li><strong>Cashier.</strong> 결제 프로바이더의 SDK를 호출하고, <code>@nestjs/webhooks</code>과 웹훅을 수신, 결제 튜토리얼이 수행됩니다. <a href="#/tutorials/payments-webhooks">↗ payments tutorial</a></li>
<li>알림. 메일, 게이트웨이 및 데이터베이스 행은 각 첫 번째 파티이며, 사용자당 작은 서비스로 <code>via()</code>이됩니다.</li>
<li>스타터 키트. <code>nest new</code>은 API를 만듭니다. <code>@nestjs/authentication</code>는 로그인을 제공하며, 프론트엔드는 화면을 제공합니다.</li>
</ul>
<h2 id="whats-different">두 환경의 차이점</h2>
<p>지금까지 살펴본 대응 관계는 애플리케이션 구조에 관한 것입니다. 다음은 실제 코드 작성에 영향을 주는 차이점입니다.</p>
<p><strong>애플리케이션은 메모리에 머물.</strong> PHP-FPM, 라라벨 부츠에서 모든 요청에 대해. Nest 신청은 한 번 시작하고 10 월 말과 같은 과정에서 각 요청을 봉사합니다. 프로바이더는 모든 요청에 의해 공유된 싱글턴입니다, 그래서 <code>this</code>에 모수에 있는 per-request 자료, 지킵니다.</p>
<p><strong>한 번에 많은 요청을 제공합니다.</strong> Node.js는 하나의 스레드에 코드를 실행하고, 요청이 데이터베이스에 대기하고있는 동안 다른 사람이 실행합니다. 잊어버린 <code>await</code>은 차단되지 않습니다. 쿼리가 완료되기 전에 코드가 계속됩니다. 핸들러의 CPU-heavy 작업은 다른 모든 요청에 배치하므로 큐로 이동하고 여러 코어를 사용하도록 여러 프로세스 또는 컨테이너를 실행합니다. <a href="#/application/queues">↗ queue</a></p>
<p><strong>글로벌 요청 없음, 외관 없음.</strong> <code>request()</code> 또는 <code>auth()</code> 헬퍼가 없습니다. 서비스로 사용자를 전달, 또는 <code>AsyncLocalStorage</code>에서 per-request 상태를 읽거나, 기다리는 것을 통해 요청을 따르십시오. Async 로컬 저장소를 참조하십시오. <a href="#/recipes/async-local-storage">↗ 비동기 로컬 스토리지</a></p>
<p><strong>모든 것이 명시적으로 유선입니다.</strong> Laravel은 정책, 청취자 및 패키지 서비스 프로바이더를 발견합니다. Nest에서 패키지가 설치되기 때문에 구성되지 않습니다. 애플리케이션이 시작될 수 있는 것은 모듈에서 읽을 수 있습니다.</p>
<p><strong>배터리는 별도의 패키지입니다.</strong> 각 공식 패키지는 별도로 설치되므로 프로젝트는 어떤 용도만 운반합니다. 배터리는 모두 나열합니다. <a href="#/faq/batteries-included">↗ 기능별 공식 패키지</a></p>
<p><strong>ORM을 선택하면 팀이 알고 있습니다.</strong> Eloquent는 Laravel의 일부이며, 모든 Laravel 패키지는 그것을 가정합니다. 세션 저장소와 같은 상태를 유지하고 잠금 저장소, 작은 상점 인터페이스를 통해 작업, 그래서 그들은 드리 즐, TypeORM, 또는 당신이 선택.</p>
<p><strong>장식 및 유형.</strong> <code>@Controller()</code> 및 <code>@Injectable()</code>는 <code>#[Fillable]</code>와 같은 PHP 속성의 역할을합니다. 프레임워크가 읽는 메타 데이터를 기록합니다. Types는 컴파일 시간에만 존재하므로 요청 체 또는 작업의 데이터는 전송되지 않았으며 유효성 관 또는 스키마가 실행 시간에 확인합니다. <a href="#/application/validation">↗ validation pipe</a></p>
<p>숫자는 두 배입니다. 자바 스크립트는 소수 유형이 없기 때문에 정수의 돈을 유지하십시오.</p>
<p><strong>ES 모듈과 npm.</strong> Nest 12 패키지는 ES 모듈이며, <code>.js</code> 확장 파일과 로컬 파일을 <code>.ts</code> 파일에서 컴파일된 파일 이름을 갖기 때문에 프로젝트는 로컬 파일로 가져옵니다. npm 및 <code>package.json</code>는 Composer와 <code>composer.json</code>의 장소를 가져갑니다. <a href="#/migration-guide#esm-packages">ESM 패키지</a>를 참조하십시오.</p>
`,
  en: `<p>Nest gives a Laravel developer the same batteries in Node.js and TypeScript, as first-party packages: sign-in, policies, mail, queues, file storage and more. Service providers become modules, Form Requests become validation pipes, and Sanctum, Fortify, policies, mailables, disks, translations, jobs and the scheduler have counterparts maintained by the Nest core team. What changes is the language, TypeScript, the runtime, Node.js, and one habit: Nest is split into packages that you install and import.</p>
<p>If you're looking for a framework like Laravel for Node.js, or a Laravel alternative for a TypeScript team, this page maps Laravel concepts to their Nest equivalents, with short code side by side. It ends with <a href="#/migrating/laravel#whats-different">what's different</a>, which matters more than the syntax. For the full list of first-party packages, see <a href="#/faq/batteries-included">Batteries included</a>.</p>
<h2 id="at-a-glance">At a glance</h2>
<table>
<thead>
<tr>
<th>Laravel</th>
<th>Nest</th>
<th>Read more</th>
</tr>
</thead>
<tbody><tr>
<td><code>laravel new</code>, <code>composer run dev</code></td>
<td><code>nest new</code>, <code>npm run start:dev</code></td>
<td><a href="#/first-steps">First steps</a></td>
</tr>
<tr>
<td>Artisan <code>make:*</code> commands, <code>tinker</code></td>
<td><code>nest generate</code>, the REPL</td>
<td><a href="#/cli/usages">CLI usages</a>, <a href="#/recipes/repl">REPL</a></td>
</tr>
<tr>
<td>The service container and service providers</td>
<td>Modules and providers</td>
<td><a href="#/modules">Modules</a>, <a href="#/providers">Providers</a></td>
</tr>
<tr>
<td>Routes and controllers</td>
<td>Controllers with route decorators</td>
<td><a href="#/controllers">Controllers</a></td>
</tr>
<tr>
<td>Middleware</td>
<td>Middleware, guards and interceptors</td>
<td><a href="#/middleware">Middleware</a></td>
</tr>
<tr>
<td>Form Requests</td>
<td>Pipes, with Zod or class-validator</td>
<td><a href="#/application/validation">Validation</a></td>
</tr>
<tr>
<td>API resources</td>
<td>Plain objects, or <code>ClassSerializerInterceptor</code></td>
<td><a href="#/application/serialization">Serialization</a></td>
</tr>
<tr>
<td>Eloquent and migrations</td>
<td>Drizzle or TypeORM, and their migration tools</td>
<td><a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td>Sanctum, Fortify, Socialite</td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">Authentication</a></td>
</tr>
<tr>
<td>Gates and policies</td>
<td><code>@nestjs/authorization</code></td>
<td><a href="#/security/authorization">Authorization</a></td>
</tr>
<tr>
<td>Rate limiting</td>
<td><code>@nestjs/throttler</code></td>
<td><a href="#/security/rate-limiting">Rate limiting</a></td>
</tr>
<tr>
<td><code>config/</code> and <code>.env</code></td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">Configuration</a></td>
</tr>
<tr>
<td>The exception handler</td>
<td>Exception filters</td>
<td><a href="#/exception-filters">Exception filters</a></td>
</tr>
<tr>
<td>Queues and jobs</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">Queues</a></td>
</tr>
<tr>
<td>The scheduler, <code>onOneServer()</code></td>
<td><code>@nestjs/schedule</code>, with <code>@nestjs/locks</code></td>
<td><a href="#/application/task-scheduling">Task scheduling</a></td>
</tr>
<tr>
<td>Mail and mailables</td>
<td><code>@nestjs/mail</code></td>
<td><a href="#/application/mail">Mail</a></td>
</tr>
<tr>
<td>Storage and Flysystem disks</td>
<td><code>@nestjs/storage</code></td>
<td><a href="#/application/file-storage">File storage</a></td>
</tr>
<tr>
<td>Localization</td>
<td><code>@nestjs/i18n</code></td>
<td><a href="#/application/i18n">Internationalization</a></td>
</tr>
<tr>
<td>Cache</td>
<td><code>@nestjs/cache-manager</code></td>
<td><a href="#/data/caching">Caching</a></td>
</tr>
<tr>
<td>Events and listeners</td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">Events</a></td>
</tr>
<tr>
<td>Broadcasting, Reverb</td>
<td>Gateways</td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
<tr>
<td>The <code>Http</code> facade</td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP client</a></td>
</tr>
<tr>
<td>Pest, PHPUnit</td>
<td><code>@nestjs/testing</code> with Vitest</td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
<tr>
<td>Telescope, Pulse, Nightwatch</td>
<td>NestJS Observe</td>
<td><a href="#/observability/overview">Observability</a></td>
</tr>
<tr>
<td>Blade</td>
<td>A view engine and <code>@Render()</code></td>
<td><a href="#/http/mvc">Model-View-Controller</a></td>
</tr>
<tr>
<td>Community packages for webhooks, workflows and API docs</td>
<td><code>@nestjs/webhooks</code>, <code>@nestjs/workflows</code>, <code>@nestjs/swagger</code> and more</td>
<td><a href="#/migrating/laravel#beyond-laravels-defaults">Beyond Laravel's defaults</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">Start a project</h2>
<p><code>laravel new</code> creates an application, and <code>composer run dev</code> starts <code>php artisan serve</code>, a queue worker and Vite. The Nest CLI creates a project and generates code, as Artisan's <code>make:*</code> commands do:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api
$ cd orders-api
$ nest generate resource orders</code></pre>
<p><code>npm run start:dev</code> starts the application and restarts it when a file changes. Queue workers and scheduled jobs run in the same process, so there's no second command. <code>nest generate resource orders</code> creates a module with a controller, a service, DTOs and test files, close to <code>make:model Order -crR</code>. <code>php artisan tinker</code> becomes the <a href="#/recipes/repl">REPL</a>, where every provider is at hand: <code>await get(OrdersService).findOne(...)</code>.</p>
<h2 id="service-providers-become-modules">Service providers become modules</h2>
<p>A Laravel application finds its controllers, policies and listeners by convention, and service providers register bindings in the container. A Nest application is a tree of <strong>modules</strong>, and each one lists what it contains:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { PaymentsModule } from '../payments/payments.module.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersRepository } from './orders.repository.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [PaymentsModule],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository, OrderPolicy],
})
export class OrdersModule {}</code></pre>
<p>The root module, <code>AppModule</code>, imports the feature modules. Nothing is discovered: a controller that isn't listed serves no routes. Code is grouped by feature, not by kind: the orders controller, service and policy live together in <code>src/orders</code>, not in <code>app/Http/Controllers</code> and <code>app/Policies</code>.</p>
<h3 id="bindings-and-dependency-injection">Bindings and dependency injection</h3>
<p>A service provider binds an interface to an implementation:</p>
<pre data-lang="php"><code>// app/Providers/AppServiceProvider.php
public function register(): void
{
    $this-&gt;app-&gt;bind(PaymentGateway::class, StripePaymentGateway::class);
}</code></pre>
<p>TypeScript interfaces don't exist at runtime, so Nest binds an abstract class or a token instead. The module does what <code>bind()</code> does, and exports the binding to the modules that import it:</p>
<pre data-lang='typescript title="payments/payments.module"'><code>import { Module } from '@nestjs/common';
import { PaymentGateway } from './payment-gateway.js';
import { StripePaymentGateway } from './stripe-payment-gateway.js';

@Module({
  providers: [{ provide: PaymentGateway, useClass: StripePaymentGateway }],
  exports: [PaymentGateway],
})
export class PaymentsModule {}</code></pre>
<p>Constructor injection then works as in Laravel, and every provider is a singleton by default. See <a href="#/fundamentals/custom-providers">Custom providers</a>.</p>
<p>Nest has no facades. <code>Mail::to()</code>, <code>Cache::get()</code> and <code>Storage::disk()</code> become a mailer, a cache and a disk injected into the class that uses them, and a test replaces them by providing another value.</p>
<h2 id="routes-and-controllers">Routes and controllers</h2>
<p>A Laravel API registers a resource controller in <code>routes/api.php</code>:</p>
<pre data-lang="php"><code>// routes/api.php
Route::apiResource('orders', OrderController::class)
    -&gt;only(['index', 'store', 'show', 'destroy'])
    -&gt;middleware('auth:sanctum');</code></pre>
<p>The controller receives route-model-bound orders and authorizes them:</p>
<pre data-lang="php"><code>// app/Http/Controllers/OrderController.php
public function show(Order $order)
{
    Gate::authorize('view', $order);

    return new OrderResource($order);
}

public function destroy(Order $order)
{
    Gate::authorize('cancel', $order);
    $this-&gt;orders-&gt;cancel($order);

    return response()-&gt;noContent();
}</code></pre>
<p>In Nest, a <strong>controller</strong> declares its routes with decorators, so there's no route file:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from '../users/user.js';
import {
  createOrderSchema,
  type CreateOrderDto,
} from './create-order.schema.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
@Can.Anyone() // OrdersService checks each order against OrderPolicy
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.ordersService.findForUser(user);
  }

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post()
  create(
    @CurrentUser() user: User,
    @Body({ schema: createOrderSchema }) dto: CreateOrderDto,
  ) {
    return this.ordersService.place(user, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  cancel(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.cancel(user, id);
  }
}</code></pre>
<p>The differences:</p>
<ul>
<li><code>@Controller('orders')</code> is the URL prefix, and each method decorator adds a path. Route parameters are written <code>:id</code>. <code>app.setGlobalPrefix('api')</code> adds the prefix that Laravel gives <code>routes/api.php</code>.</li>
<li>There are no resource routes and no route names. The four methods above are what <code>Route::apiResource()</code> registers, written out.</li>
<li>There's no route model binding. A pipe such as <code>ParseUUIDPipe</code> checks the parameter, and the service loads the record and throws <code>NotFoundException</code> when there's none, as <code>findOrFail()</code> does.</li>
<li>A handler returns the body as JSON. A <code>POST</code> answers <code>201</code> by default; <code>@HttpCode()</code> changes it.</li>
<li>With <code>@nestjs/authentication</code>, every route requires a signed-in user unless it's marked <code>@Public()</code>, so <code>auth:sanctum</code> is the default. <code>@CurrentUser()</code> is <code>$request-&gt;user()</code>. <code>@Can.Anyone()</code> is explained in <a href="#/migrating/laravel#gates-and-policies">Gates and policies</a>.</li>
</ul>
<h3 id="middleware-guards-and-interceptors">Middleware, guards and interceptors</h3>
<p>Laravel middleware wraps the request, and some of it, such as <code>auth</code> and <code>can</code>, decides whether the controller runs. Nest splits those roles into components that run in this order:</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>Runs</th>
<th>Laravel counterpart</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">Middleware</a></td>
<td>Before routing, with the raw request and response</td>
<td>Global middleware</td>
</tr>
<tr>
<td><a href="#/guards">Guards</a></td>
<td>After routing, to decide whether the handler runs</td>
<td><code>auth</code>, <code>can</code>, <code>throttle</code> middleware</td>
</tr>
<tr>
<td><a href="#/interceptors">Interceptors</a></td>
<td>Around the handler, with access to its result</td>
<td>Middleware that changes the response</td>
</tr>
<tr>
<td><a href="#/pipes">Pipes</a></td>
<td>On each argument, before the handler</td>
<td>Form Requests</td>
</tr>
<tr>
<td><a href="#/exception-filters">Exception filters</a></td>
<td>When anything above throws</td>
<td>The exception handler's <code>render()</code> callbacks</td>
</tr>
</tbody></table>
<h2 id="form-requests-become-validation-pipes">Form Requests become validation pipes</h2>
<p>A Form Request holds a request's rules:</p>
<pre data-lang="php"><code>// app/Http/Requests/StoreOrderRequest.php
public function rules(): array
{
    return [
        'items' =&gt; ['required', 'array', 'min:1'],
        'items.*.product_id' =&gt; ['required', 'uuid', 'exists:products,id'],
        'items.*.quantity' =&gt; ['required', 'integer', 'between:1,20'],
        'note' =&gt; ['nullable', 'string', 'max:500'],
    ];
}</code></pre>
<p>In Nest, input is validated by <strong>pipes</strong>. Describe the body with a <a href="https://standardschema.dev/">Standard Schema</a> library such as Zod, and the parameter's type is inferred from the schema:</p>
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
  note: z.string().max(500).nullish(),
});

export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<p>The controller passes it with the <code>schema</code> option of <code>@Body()</code>, and one line in <code>main.ts</code>, <code>app.useGlobalPipes(new StandardSchemaValidationPipe())</code>, turns validation on for the whole application. Three things work differently:</p>
<ul>
<li><strong>The status is 400, not 422.</strong> The response's <code>message</code> lists every failed rule, each prefixed with the field's path.</li>
<li><strong>A schema checks shape, not the database.</strong> There's no <code>exists</code> or <code>unique</code> rule: the service checks those.</li>
<li><strong>Authorization isn't in the request.</strong> A Form Request's <code>authorize()</code> becomes a policy check.</li>
</ul>
<p>If you prefer a class, write the DTO with <a href="https://github.com/typestack/class-validator">class-validator</a> decorators and bind <code>ValidationPipe</code> instead. See <a href="#/application/validation">Validation</a>.</p>
<blockquote>
<p><strong>Warning</strong> TypeScript types don't exist at runtime, so a type annotation alone validates nothing. Without a validation pipe, <code>@Body() dto: CreateOrderDto</code> receives whatever JSON the client sent.</p>
</blockquote>
<p>API resources have no direct counterpart: a resource's <code>toArray()</code> becomes a function that maps a row to a plain object, or a query that selects only those columns. See <a href="#/application/serialization">Serialization</a>.</p>
<h2 id="eloquent-becomes-drizzle-or-typeorm">Eloquent becomes Drizzle or TypeORM</h2>
<p>Nest integrates the ORM you choose through first-party packages. This page shows <a href="#/data/drizzle">Drizzle</a>, where the schema is TypeScript and queries read like SQL, and <a href="#/data/typeorm">TypeORM</a>, where models are decorated classes; <a href="#/data/sequelize">Sequelize</a> and <a href="#/data/mongodb">Mongoose</a> have packages too. Neither is an active record: rows are plain objects, and queries go through an injected database.</p>
<p>A Laravel migration:</p>
<pre data-lang="php"><code>// database/migrations/2026_11_30_000000_create_orders_table.php
Schema::create('orders', function (Blueprint $table) {
    $table-&gt;uuid('id')-&gt;primary();
    $table-&gt;foreignUuid('user_id')-&gt;constrained()-&gt;cascadeOnDelete();
    $table-&gt;enum('status', ['pending', 'paid', 'shipped'])-&gt;default('pending');
    $table-&gt;integer('total_cents');
    $table-&gt;timestamps();
});</code></pre>
<p>With Drizzle, the table is declared once, in TypeScript, and the migration is generated from it:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import { integer, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
});

export const orderStatus = pgEnum('order_status', ['pending', 'paid', 'shipped']);

export const orders = pgTable('orders', {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() =&gt; users.id, { onDelete: 'cascade' }),
  status: orderStatus().notNull().default('pending'),
  totalCents: integer('total_cents').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;</code></pre>
<p><code>make:migration</code> and <code>migrate</code> become <code>npx drizzle-kit generate</code>, which writes a SQL migration from the changes to the schema, and <code>npx drizzle-kit migrate</code>. With TypeORM, <code>migration:generate</code> and <code>migration:run</code> do the same. Nothing is filled in by convention: <code>timestamps()</code> is two columns you declare and keep up to date. See <a href="#/data/drizzle#migrations">Migrations</a>.</p>
<p><code>DrizzleModule.forRootAsync()</code> registers the database once, in the root module, and queries go through it. <code>$user-&gt;orders()-&gt;latest()-&gt;get()</code> and <code>Order::find($id)</code> become:</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders } from '../database/schema.js';

@Injectable()
export class OrdersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findForUser(userId: string) {
    return this.db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt));
  }

  async findById(id: string) {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    return order;
  }
}</code></pre>
<p>A query runs when it's awaited, and there's no lazy loading: <code>$order-&gt;user</code> has no counterpart that queries on first access, so an N+1 can't hide in a template. Load related rows with a join or Drizzle's relational queries, as <code>with()</code> does, and use <code>db.transaction()</code> where you'd use <code>DB::transaction()</code>. See <a href="#/data/drizzle#relations">Relations</a>.</p>
<h2 id="sign-in-sanctum-and-fortify">Sign-in: Sanctum and Fortify</h2>
<p>Laravel splits sign-in across Sanctum, Fortify and Socialite. <code>@nestjs/authentication</code> covers them in one package, and leaves the users table to you:</p>
<ul>
<li><strong>Users are your table.</strong> The package never reads it: a credential provider of yours loads a user by id, like the Eloquent user provider.</li>
<li><strong>Passwords</strong> are hashed with <code>PasswordHasher</code>, with scrypt at OWASP's parameters, where Laravel defaults to bcrypt. <code>needsRehash()</code> works like <code>Hash::needsRehash()</code>.</li>
<li><strong>Sessions</strong> are server-side, in an <code>HttpOnly</code> cookie. <code>SignInService.signIn()</code> is <code>Auth::login()</code> and <code>session()-&gt;regenerate()</code> in one call.</li>
<li><strong>Fortify's flows</strong> are services you call from your own controllers: email verification, password reset links and TOTP two-factor authentication with recovery codes, plus magic links.</li>
<li><strong>Sanctum's tokens</strong> become short-lived access tokens with rotating refresh tokens, for mobile apps, and <a href="#/security/authentication#issue-api-keys-to-partners">API keys</a> that users create and revoke, like personal access tokens. Like Sanctum, the package stores only a SHA-256 hash of each key.</li>
<li><strong>Socialite's providers</strong> become OpenID Connect providers, with <code>google()</code>, <code>github()</code> and <code>microsoft()</code> presets.</li>
</ul>
<p>Fortify registers its routes for you. With <code>@nestjs/authentication</code>, you write the controller, and the package does the checks:</p>
<pre data-lang='typescript title="auth/auth.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { signInSchema, type SignInDto } from './auth.schemas.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
  ) {}

  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(user.id, { method: 'password' });
    return { mfaRequired: session.mfa === 'pending' };
  }
}</code></pre>
<p><code>CredentialsService</code> is yours: it checks the password with <code>PasswordHasher</code>, as <code>Auth::attempt()</code> does. Where Fortify publishes its migrations, the package keeps sessions and tokens in your database through a store you implement against its interfaces. The <a href="#/security/authentication">Authentication</a> chapter builds every flow above, step by step.</p>
<h3 id="gates-and-policies">Gates and policies</h3>
<p>Laravel policies map almost one to one. A policy with a <code>before()</code> filter:</p>
<pre data-lang="php"><code>// app/Policies/OrderPolicy.php
public function before(User $user, string $ability): bool|null
{
    return $user-&gt;is_admin ? true : null;
}

public function view(User $user, Order $order): bool
{
    return $user-&gt;id === $order-&gt;user_id;
}

public function cancel(User $user, Order $order): bool
{
    return $user-&gt;id === $order-&gt;user_id &amp;&amp; $order-&gt;status === 'pending';
}</code></pre>
<p>The same policy for <code>@nestjs/authorization</code>, a class whose methods are <strong>abilities</strong>:</p>
<pre data-lang='typescript title="orders/order.policy"'><code>import { Policy, type PolicyBefore } from '@nestjs/authorization';
import type { Order } from '../database/schema.js';
import type { User } from '../users/user.js';

@Policy()
export class OrderPolicy implements PolicyBefore&lt;User&gt; {
  // Admins pass every check of this policy.
  before(user: User | null) {
    if (user?.roles.includes('admin')) {
      return true;
    }
  }

  view(user: User, order: Order) {
    return order.userId === user.id;
  }

  cancel(user: User, order: Order) {
    return order.userId === user.id &amp;&amp; order.status === 'pending';
  }
}</code></pre>
<p><code>Gate::authorize('view', $order)</code> becomes <code>authorize()</code> on the injected <code>AuthorizationService</code>. Without route model binding, the service loads the order first:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async findOne(user: User, id: string) {
  const order = await this.ordersRepository.findById(id);
  if (!order) {
    throw new NotFoundException();
  }
  await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
  return order;
}</code></pre>
<ul>
<li><code>authorize()</code> throws when the policy denies, which answers <code>403</code>, or <code>401</code> to a guest. <code>can()</code> answers <code>true</code> or <code>false</code>, like <code>$user-&gt;can()</code>.</li>
<li>A check that needs no record, such as a <code>create</code> ability that takes only the user, goes on the route as <code>@Can(OrderPolicy, 'create')</code>, like the <code>can</code> middleware. Ability names are type-checked.</li>
<li>Unlike Laravel, the authorization guard <strong>denies by default</strong>: a route that declares no check, with <code>@Can()</code>, <code>@Can.Anyone()</code> or <code>@Public()</code>, is closed. That's why <code>OrdersController</code> declares <code>@Can.Anyone()</code> and checks in the service.</li>
</ul>
<p>See <a href="#/security/authorization">Authorization</a>.</p>
<p><code>RateLimiter::for()</code> and the <code>throttle</code> middleware become <code>@nestjs/throttler</code>: named limits in <code>ThrottlerModule.forRoot()</code>, a global <code>ThrottlerGuard</code>, and <code>@Throttle()</code> per route. See <a href="#/security/rate-limiting">Rate limiting</a>, and <a href="#/security/authentication#rate-limit-sign-in">Rate-limit sign-in</a> for login limits like Fortify's.</p>
<h2 id="configuration-and-errors">Configuration and errors</h2>
<p><code>@nestjs/config</code> reads <code>.env</code> files and environment variables, validates them with a schema, so a missing <code>DATABASE_URL</code> stops the application at startup, and replaces <code>config()</code> with an injectable <code>ConfigService</code>. See <a href="#/application/configuration">Configuration</a>.</p>
<p><code>abort(404)</code> becomes a thrown <code>NotFoundException</code>, and the other subclasses of <code>HttpException</code> become JSON error responses with their status; any other exception becomes a <code>500</code>. The exception handler's <code>render()</code> callbacks become <strong>exception filters</strong>, classes decorated with <code>@Catch()</code>. See <a href="#/exception-filters">Exception filters</a>.</p>
<h2 id="queues-and-jobs">Queues and jobs</h2>
<p>A Laravel job is a class with a <code>handle()</code> method, dispatched onto a queue:</p>
<pre data-lang="php"><code>// app/Jobs/GenerateInvoice.php
class GenerateInvoice implements ShouldQueue
{
    use Queueable;

    public function __construct(public Order $order) {}

    public function handle(InvoiceRenderer $renderer): void
    {
        // ...
    }
}

GenerateInvoice::dispatch($order);</code></pre>
<p><code>@nestjs/bullmq</code> splits the job class in two. A processor class takes the queue's jobs, and the job itself is plain data:</p>
<pre data-lang='typescript title="invoices/invoice.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { InvoiceRenderer } from './invoice-renderer.js';

@Processor('invoices')
export class InvoiceProcessor extends WorkerHost {
  constructor(private readonly renderer: InvoiceRenderer) {
    super();
  }

  async process(job: Job&lt;{ orderId: string }&gt;) {
    await this.renderer.render(job.data.orderId);
  }
}</code></pre>
<p>A service adds a job to the queue it injects, as <code>dispatch()</code> does:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(@InjectQueue('invoices') private readonly invoices: Queue) {}
await this.invoices.add('generate', { orderId: order.id }, { attempts: 5 });</code></pre>
<ul>
<li><strong>Pass ids, not models.</strong> Job data is JSON, and nothing reloads a model for you as Laravel's queued jobs do: the processor loads what it needs.</li>
<li><strong>Retries are job options</strong>: <code>attempts</code>, <code>backoff</code> and <code>delay</code>.</li>
<li><strong>BullMQ runs on Redis</strong>, or on PostgreSQL through its <code>backendFactory</code> option, where a new Laravel application queues jobs in the database. See <a href="#/application/queues">Queues</a>.</li>
<li><strong>Workers run in the application's process</strong>, or in a separate one that starts the same modules.</li>
</ul>
<p>For what Horizon shows, <a href="#/observability/overview">NestJS Observe</a> records each job's wait time, run time, attempts and failures, as a hosted service.</p>
<h2 id="scheduling">Scheduling</h2>
<p>Laravel's scheduler lives in <code>routes/console.php</code> and runs from one cron entry:</p>
<pre data-lang="php"><code>// routes/console.php
Schedule::job(new ExportInvoices)
    -&gt;dailyAt('02:00')
    -&gt;onOneServer()
    -&gt;withoutOverlapping();</code></pre>
<p>In Nest, <code>@Cron()</code> from <code>@nestjs/schedule</code> goes on a method of any provider, and the schedule runs inside the application. <code>@OnOneInstance()</code> and <code>@WithoutOverlapping()</code> from <code>@nestjs/locks</code> do what <code>onOneServer()</code> and <code>withoutOverlapping()</code> do:</p>
<pre data-lang='typescript title="invoices/invoice-export.job"'><code>import { Injectable } from '@nestjs/common';
import { OnOneInstance, WithoutOverlapping } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class InvoiceExportJob {
  @Cron('0 2 * * *', { name: 'invoice-export' })
  @OnOneInstance({ key: 'invoices:nightly-export' })
  @WithoutOverlapping()
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>Laravel takes these locks from the cache store. <code>@nestjs/locks</code> takes them from a store you implement on your database or Redis, as <a href="#/reliability/locks#keep-locks-in-your-database">Keep locks in your database</a> shows. See <a href="#/application/task-scheduling">Task scheduling</a>.</p>
<h2 id="mail">Mail</h2>
<p>A Laravel mailable has an envelope and content:</p>
<pre data-lang="php"><code>// app/Mail/OrderShipped.php
class OrderShipped extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Order $order) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Your order has shipped');
    }

    public function content(): Content
    {
        return new Content(view: 'mail.orders.shipped');
    }
}</code></pre>
<p>A mail class from <code>@nestjs/mail</code> returns the subject, the template's name and the values the template reads, from one <code>render()</code> method:</p>
<pre data-lang='typescript title="notifications/order-shipped.mail"'><code>import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';
import type { Order } from '../database/schema.js';

@Injectable()
export class OrderShippedMail implements Mailable&lt;{ order: Order }&gt; {
  render({ order }: { order: Order }) {
    return {
      subject: 'Your order has shipped',
      template: 'order-shipped',
      context: { order },
    };
  }
}</code></pre>
<p><code>Mail::to($user)-&gt;send(new OrderShipped($order))</code> becomes a call on the injected <code>Mailer</code>, and the type of <code>data</code> comes from the mail class:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>await this.mailer.send(OrderShippedMail, {
  to: { name: customer.name, address: customer.email },
  data: { order },
});</code></pre>
<ul>
<li><strong>Templates</strong> are HTML files in a logic-less, Handlebars-style syntax that escapes every value.</li>
<li><strong>Transports</strong>: SMTP, Resend, Postmark, SendGrid and Amazon SES, plus file and log transports for development.</li>
<li><strong><code>Mail::fake()</code></strong> becomes <code>InMemoryMailTransport</code>, whose <code>assertSent()</code> finds a mail by recipient or mail class.</li>
<li><strong>Queued mail and <code>afterCommit()</code>.</strong> Send from a job, or use <a href="#/reliability/outbox"><code>@nestjs/outbox</code></a>, which saves the message in the same transaction as the order and sends it after the commit, with retries.</li>
</ul>
<p>See <a href="#/application/mail">Mail</a>.</p>
<h2 id="files-and-translations">Files and translations</h2>
<p>Laravel's Flysystem disks become <strong>disks</strong> from <code>@nestjs/storage</code>: a local folder, S3, or an S3-compatible store such as R2. <code>Storage::put()</code> becomes <code>put()</code>, and <code>temporaryUrl()</code> becomes <code>signedUrl()</code>:</p>
<pre data-lang='typescript title="invoices/invoices.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDisk, StorageDisk } from '@nestjs/storage';

@Injectable()
export class InvoicesService {
  constructor(@InjectDisk('private') private readonly files: StorageDisk) {}

  async store(orderId: string, pdf: Buffer) {
    const key = \`invoices/\${orderId}.pdf\`;
    await this.files.put(key, pdf, { contentType: 'application/pdf' });
    return this.files.signedUrl(key, { expiresIn: '15m' });
  }
}</code></pre>
<p>A local disk signs its own URLs, so <code>signedUrl()</code> works in development without S3, and <code>Storage::fake()</code> becomes <code>InMemoryDisk</code>. See <a href="#/application/file-storage">File storage</a>.</p>
<p><code>lang/en/orders.php</code> becomes a JSON catalog per locale and namespace, with placeholders in single braces and named plural forms:</p>
<pre data-lang='json title="i18n/en/orders.json"'><code>{
  "notFound": "Order #{id} was not found.",
  "items": {
    "one": "{count} item",
    "other": "{count} items"
  }
}</code></pre>
<p><code>__('orders.not_found', ['id' =&gt; $id])</code> becomes <code>t()</code> on the injected <code>I18nService</code>. Keys are typed from the English catalog, so a misspelled key fails to compile:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>throw new NotFoundException(this.i18n.t('orders.notFound', { args: { id } }));</code></pre>
<p>Plurals follow each language's rules, and the locale is resolved per request, from <code>Accept-Language</code>, a query parameter, a cookie or the user's saved language. See <a href="#/application/i18n">Internationalization</a>.</p>
<h2 id="cache-events-broadcasting-and-http">Cache, events, broadcasting and HTTP</h2>
<ul>
<li><strong>Cache</strong>: <code>@nestjs/cache-manager</code> gives an injectable cache with <code>get()</code>, <code>set()</code> and <code>del()</code>, in memory or on Redis. TTLs are milliseconds, not seconds. See <a href="#/data/caching">Caching</a>.</li>
<li><strong>Events</strong>: <code>OrderShipped::dispatch($order)</code> and a listener's <code>handle()</code> become <code>emit()</code> and a method decorated with <code>@OnEvent('order.shipped')</code>, from <code>@nestjs/event-emitter</code>. There are no model events: emit from the service that saved the row. See <a href="#/application/events">Events</a>.</li>
<li><strong>Broadcasting</strong>: Reverb and broadcast events become <a href="#/websockets/gateways">gateways</a>, WebSocket servers inside the application, with Socket.IO or <code>ws</code>. The authentication guard and <code>@CurrentUser()</code> work in gateways too.</li>
</ul>
<p>The <code>Http</code> facade becomes <code>@nestjs/http-client</code>, built on the <code>fetch</code> in Node.js. <code>Http::withToken($key)-&gt;get(...)</code> becomes a named client, registered in a module with its base URL, headers and timeout, and injected where it's used:</p>
<pre data-lang='typescript title="shipping/shipping-rates.service"'><code>import { Injectable } from '@nestjs/common';
import { HttpClient, InjectHttpClient } from '@nestjs/http-client';

interface Rate {
  service: string;
  cents: number;
}

@Injectable()
export class ShippingRatesService {
  constructor(@InjectHttpClient('carrier') private readonly carrier: HttpClient) {}

  async rates(zip: string) {
    const { data } = await this.carrier.get&lt;Rate[]&gt;('/rates', { query: { zip } });
    return data;
  }
}</code></pre>
<p>Unlike <code>Http</code>, the client retries <code>GET</code>, <code>PUT</code> and <code>DELETE</code> requests up to 3 attempts by default, and throws on a non-2xx response. <code>Http::fake()</code> becomes a stub <code>fetch</code> passed to <code>HttpClientModule.forRoot()</code> in the test. See <a href="#/application/http-client">HTTP client</a>.</p>
<h2 id="testing">Testing</h2>
<p>Where a Pest feature test calls <code>getJson()</code> on the whole application, a Nest test builds a testing module with the part under test, puts fakes in place of its dependencies, and sends requests with <a href="https://github.com/ladjs/supertest">Supertest</a>. This test creates only the controller, with a fake service:</p>
<pre data-lang='typescript title="orders/orders.controller.spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () =&gt; {
  let app: INestApplication;
  const ordersService = { findForUser: vi.fn() };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [{ provide: OrdersService, useValue: ordersService }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('lists orders', async () =&gt; {
    ordersService.findForUser.mockResolvedValue([]);
    await request(app.getHttpServer()).get('/orders').expect(200, []);
  });
});</code></pre>
<p>For the whole application, import <code>AppModule</code> and replace providers with <code>overrideProvider()</code>. There's no <code>RefreshDatabase</code> and no <code>actingAs()</code>: point <code>DATABASE_URL</code> at a test database, apply the migrations first, and sign in through your sign-in route. New projects use <a href="https://vitest.dev/">Vitest</a>, whose <code>describe()</code> and <code>it()</code> read much like Pest. See <a href="#/fundamentals/testing">Testing</a>.</p>
<h2 id="monitoring-and-commands">Monitoring and commands</h2>
<p><a href="#/observability/overview">NestJS Observe</a> takes the place of Pulse and Nightwatch: traces of requests and jobs down to the class and method, and errors with their stack trace and logs. <code>nest new</code> sets up its SDK, and the dashboard is a hosted service with a free plan. There's no local dashboard like Telescope.</p>
<p>An Artisan command, or a seeder, becomes a script that starts the application's modules without the HTTP server, a <a href="#/standalone-applications">standalone application</a>: <code>NestFactory.createApplicationContext(AppModule)</code>, then <code>app.get(CartsService).closeStale()</code>. For arguments, options and help text, use <a href="#/recipes/nest-commander">nest-commander</a>.</p>
<h2 id="beyond-laravels-defaults">Beyond Laravel's defaults</h2>
<p>Several first-party packages cover ground a Laravel application fills with community packages or its own code: <a href="#/http/webhooks">webhooks</a> that are signed, retried and verified, durable <a href="#/reliability/workflows">workflows</a> whose steps survive restarts, a <a href="#/reliability/outbox">transactional outbox</a>, <a href="#/reliability/idempotency">idempotency keys</a>, <a href="#/reliability/resilience">retries and circuit breakers</a>, <a href="#/reliability/locks">distributed locks</a>, <a href="#/openapi/introduction">OpenAPI documents</a> built from your controllers, <a href="#/graphql/quick-start">GraphQL</a>, <a href="#/microservices/basics">microservice transports</a> for Kafka, RabbitMQ, NATS and gRPC, and <a href="#/ai/overview">AI</a> and <a href="#/mcp/overview">MCP</a> packages. See <a href="#/faq/batteries-included">Batteries included</a> for the full list.</p>
<h2 id="frontend-admin-and-billing">Frontend, admin and billing</h2>
<p>Nest is a backend framework, so a few Laravel pieces map to something else:</p>
<ul>
<li><strong>Blade, Livewire and Inertia.</strong> Nest renders server-side pages with a view engine such as Handlebars and <code>@Render()</code>, as <a href="#/http/mvc">Model-View-Controller</a> shows. Most Nest applications are APIs behind a separate frontend, such as <a href="#/recipes/nextjs">Next.js</a>.</li>
<li><strong>Nova.</strong> Teams use an admin panel that reads the database, or internal pages in their own frontend.</li>
<li><strong>Cashier.</strong> Call your payment provider's SDK, and receive its webhooks with <code>@nestjs/webhooks</code>, as the <a href="#/tutorials/payments-webhooks">payments tutorial</a> does.</li>
<li><strong>Notifications.</strong> Mail, gateways and database rows are each first-party, and a small service of your own picks the channel per user, as <code>via()</code> does.</li>
<li><strong>Starter kits.</strong> <code>nest new</code> creates an API; <code>@nestjs/authentication</code> provides sign-in, and your frontend provides the screens.</li>
</ul>
<h2 id="whats-different">What's different</h2>
<p>The mappings above hold for structure. These are the differences that change how you write code.</p>
<p><strong>The application stays in memory.</strong> Under PHP-FPM, Laravel boots for every request. A Nest application starts once and serves every request from the same process, as under Octane. A provider is a singleton shared by all requests, so keep per-request data in parameters, not on <code>this</code>.</p>
<p><strong>One process serves many requests at once.</strong> Node.js runs your code on one thread, and while a request waits for the database, others run. A forgotten <code>await</code> doesn't block: the code continues before the query has finished. CPU-heavy work in a handler stalls every other request, so move it to a <a href="#/application/queues">queue</a>, and run several processes or containers to use several cores.</p>
<p><strong>No global request, no facades.</strong> There's no <code>request()</code> or <code>auth()</code> helper. Pass the user to the service, or read per-request state from <code>AsyncLocalStorage</code>, which follows a request through <code>await</code>s. See <a href="#/recipes/async-local-storage">Async local storage</a>.</p>
<p><strong>Everything is wired explicitly.</strong> Laravel discovers policies, listeners and package service providers. In Nest, nothing is configured because a package is installed: what an application does at startup can be read from its modules.</p>
<p><strong>Batteries are separate packages.</strong> Each first-party package is installed separately, so a project carries only what it uses. <a href="#/faq/batteries-included">Batteries included</a> lists them all.</p>
<p><strong>Pick the ORM your team knows.</strong> Eloquent is part of Laravel, and every Laravel package assumes it. Nest's packages that keep state, such as the session store and the lock store, work through a small store interface, so they run on Drizzle, TypeORM, or whichever you picked.</p>
<p><strong>Decorators and types.</strong> <code>@Controller()</code> and <code>@Injectable()</code> play the role of PHP attributes such as <code>#[Fillable]</code>: they record metadata that the framework reads. Types exist only at compile time, so a request body or a job's data is whatever was sent, and only a <a href="#/application/validation">validation pipe</a> or a schema checks it at runtime.</p>
<p><strong>Numbers are doubles.</strong> JavaScript has no decimal type, so keep money in integer cents.</p>
<p><strong>ES modules and npm.</strong> Nest 12 packages are ES modules, and a project imports local files with a <code>.js</code> extension, even from <code>.ts</code> files, because that's the name of the compiled file. npm and <code>package.json</code> take the place of Composer and <code>composer.json</code>. See <a href="#/migration-guide#esm-packages">ESM packages</a>.</p>
`
})
