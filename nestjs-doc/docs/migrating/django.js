registerDocument("/migrating/django", {
  ko: `<p>Nest는 Django 개발자가 백엔드에 도달하는 가장 많은 것을 포함합니다: 앱은 모듈이 되고, views는 Controllers, serializers는 유효하게 된 DTOs, sign-in, permissions, email, file storage, translations, background jobs, caching 및 rate limiting가 공식 패키지에서 제공됩니다. 어떤 변경은 언어, TypeScript, runtime, Node.js, 그리고 하나의 습관입니다. Nest는 설치 및 가져 오기가 패키지로 나뉩니다. ORM을 배지하고 자체의 관리자는 없습니다.</p>
<p>이 페이지는 Django와 Django REST Framework 개념을 네크로 짧게 코드 측과 동일하게 맵니다. 그것은 다른 것, 이는 구문보다 더 많은 것. <a href="#/migrating/django#whats-different">↗ 두 환경의 차이점</a></p>
<h2 id="at-a-glance">한눈에 비교하기</h2>
<table>
<thead>
<tr>
<th>Django</th>
<th>Nest</th>
<th>관련 문서</th>
</tr>
</thead>
<tbody><tr>
<td><code>django-admin startproject</code>, <code>manage.py runserver</code></td>
<td><code>nest new</code>, <code>npm run start:dev</code></td>
<td><a href="#/first-steps">첫 프로젝트 만들기</a></td>
</tr>
<tr>
<td>앱과 <code>INSTALLED_APPS</code></td>
<td>모듈과 <code>imports</code></td>
<td><a href="#/modules">모듈</a></td>
</tr>
<tr>
<td>모델과 <code>makemigrations</code> / <code>migrate</code></td>
<td>Drizzle 또는 TypeORM 스키마 및 그 이전 도구</td>
<td><a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td>조회, 조회 및 <code>urls.py</code></td>
<td>경로 데코레이터와 컨트롤러</td>
<td><a href="#/controllers">컨트롤러</a></td>
</tr>
<tr>
<td>Forms 및 DRF serializers</td>
<td>class-validator 기반 DTO 또는 Zod 같은 표준 스키마를 사용하는 파이프</td>
<td><a href="#/application/validation">유효성 검사</a></td>
</tr>
<tr>
<td>serializer와 응답을 넣는 설명.</td>
<td>일반 객체 또는 <code>ClassSerializerInterceptor</code>을 반환합니다.</td>
<td><a href="#/application/serialization">직렬화</a></td>
</tr>
<tr>
<td>미들웨어</td>
<td>Middleware, 가드 및 인터셉터</td>
<td><a href="#/middleware">미들웨어</a></td>
</tr>
<tr>
<td><code>django.contrib.auth</code>, 세션, <code>login_required</code></td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">인증</a></td>
</tr>
<tr>
<td>권한, DRF 권한 클래스</td>
<td><code>@nestjs/authorization</code> 정책</td>
<td><a href="#/security/authorization">인가</a></td>
</tr>
<tr>
<td><code>settings.py</code> 및 환경 변수</td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">설정</a></td>
</tr>
<tr>
<td><code>send_mail()</code>, <code>EmailMessage</code></td>
<td><code>@nestjs/mail</code></td>
<td><a href="#/application/mail">메일</a></td>
</tr>
<tr>
<td><code>default_storage</code>, django-storages</td>
<td><code>@nestjs/storage</code></td>
<td><a href="#/application/file-storage">파일 저장소</a></td>
</tr>
<tr>
<td><code>gettext</code>, <code>.po</code> 파일, <code>LocaleMiddleware</code></td>
<td><code>@nestjs/i18n</code></td>
<td><a href="#/application/i18n">국제화</a></td>
</tr>
<tr>
<td>Celery 작업</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">큐</a></td>
</tr>
<tr>
<td>Celery beat</td>
<td><code>@nestjs/schedule</code>, <code>@nestjs/locks</code>와 함께</td>
<td><a href="#/application/task-scheduling">작업 스케줄링</a></td>
</tr>
<tr>
<td>제품정보</td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">이벤트</a></td>
</tr>
<tr>
<td><code>transaction.on_commit()</code></td>
<td><code>@nestjs/outbox</code></td>
<td><a href="#/reliability/outbox">Outbox</a></td>
</tr>
<tr>
<td>캐시 프레임워크, <code>cache_page</code></td>
<td><code>@nestjs/cache-manager</code></td>
<td><a href="#/data/caching">캐싱</a></td>
</tr>
<tr>
<td>DRF 스로틀링</td>
<td><code>@nestjs/throttler</code></td>
<td><a href="#/security/rate-limiting">요청 빈도 제한</a></td>
</tr>
<tr>
<td><code>CsrfViewMiddleware</code></td>
<td><code>app.enableCsrfProtection()</code></td>
<td><a href="#/security/csrf">CSRF 보호</a></td>
</tr>
<tr>
<td>템플릿과 <code>render()</code></td>
<td>A view 엔진과 <code>@Render()</code></td>
<td><a href="#/http/mvc">모델·뷰·컨트롤러(MVC)</a></td>
</tr>
<tr>
<td>관리 명령, <code>manage.py shell</code></td>
<td>독립 애플리케이션, Nest 컴파일러, REPL</td>
<td><a href="#/standalone-applications">독립 애플리케이션</a></td>
</tr>
<tr>
<td><code>TestCase</code>, <code>APIClient</code></td>
<td><code>@nestjs/testing</code>과 Supertest</td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
<tr>
<td>drf-spectacular</td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td>Django Channels</td>
<td>게이트웨이</td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
<tr>
<td>관리자</td>
<td>해당 사항이 없습니다.</td>
<td><a href="#/migrating/django#the-admin">관리자</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">프로젝트 시작</h2>
<p><code>django-admin startproject</code>은 프로젝트를 만들고 <code>manage.py startapp</code>는 앱을 추가합니다. Nest CLI는 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api
$ cd orders-api
$ nest generate resource orders</code></pre>
<p><code>npm run start:dev</code>은 <code>runserver</code>와 같은 파일 변경이 언제 애플리케이션을 시작하고 다시 시작합니다. <code>nest generate resource orders</code>는 컨트롤러, 서비스, DTO 및 테스트 파일, <code>startapp</code> 플러스 DRF 뷰렛에 가장 가까운 일을 만듭니다. CLI 사용 보기 <a href="#/cli/usages">↗ CLI usages</a></p>
<p>Nest 애플리케이션의 항목은 <code>main.ts</code>이며, <code>manage.py runserver</code> 및 <code>wsgi.py</code>의 역할을합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h2 id="apps-become-modules">앱이 모듈이 되었습니다.</h2>
<p>Django 프로젝트는 <code>INSTALLED_APPS</code>의 앱을 나열하고 Django는 컨벤션에 의해 모델, URL 및 템플릿을 찾습니다. Nest 애플리케이션은 <strong>모듈</strong>의 나무이며, 각 목록은 다음과 같습니다.</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>루트 모듈은 <code>INSTALLED_APPS</code> 목록으로 기능 모듈을 가져옵니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [OrdersModule, ProductsModule],
})
export class AppModule {}</code></pre>
<p>아무것도 발견되지 않습니다. 모듈 <code>controllers</code>에 나열되지 않은 컨트롤러는 경로가없고 목록이 거절되지 않는 프로바이더는 없습니다.</p>
<p><a href="#/modules">모듈</a>은 Django 앱이 없는 경계입니다. Django에서 다른 앱의 모델을 가져올 수 있습니다. Nest에서 프로바이더는 <code>exports</code>에서 모듈이 목록이 아닌 자체 모듈 내부에만 볼 수 있으며 다른 모듈은 <code>imports</code> 모듈을 추가합니다. 모듈을 참조하십시오.</p>
<h3 id="services-and-dependency-injection">서비스 및 의존성 주입</h3>
<p>Django는 신뢰할 수 없는 주입을 가지고 있습니다: 보기는 모델과 기능을 가져다 줍니다. Nest 코드는 <strong>프로바이더</strong>에 살고, <code>@Injectable()</code>로 장식 된 클래스, Nest는 그들을 만들고 그들을 요청하는 생성자에 전달 :</p>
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
<p><code>private readonly</code>는 생성자 선언에 있으며 한 단계에 필드를 할당합니다. Django 프로젝트가 지방 모델이나 <code>services.py</code>가 이처럼 제공된 사업 논리는 이 것 같은 <a href="#/providers">프로바이더</a>로 들어가고, 가져오기을 깁지 않고 의존성의 어떤 테스트도 대체합니다. 의 프로바이더</p>
<h2 id="models-and-migrations">모델과 마이그레이션</h2>
<p>Nest는 ORM이 아니고. 첫 번째 파티 통합은 <a href="#/data/drizzle">Drizzle</a>이며, schema는 TypeScript와 쿼리가 SQL과 <a href="#/data/typeorm">TypeORM</a>과 같은 것을 읽는 반면, 모델이 장식된 클래스가 Django에 더 가까이 있습니다. <a href="#/data/prisma">Prisma</a>, <a href="#/data/mikroorm">MikroORM</a> 및 <a href="#/data/mongodb">Mongoose</a> 작업도.</p>
<p>Django 모델:</p>
<pre data-lang="python"><code># orders/models.py
class Order(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending"
        PAID = "paid"
        SHIPPED = "shipped"

    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    status = models.CharField(
        max_length=16, choices=Status.choices, default=Status.PENDING
    )
    total_cents = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)</code></pre>
<p>Drizzle과 같은 테이블:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import { integer, pgEnum, pgTable, timestamp, uuid } from 'drizzle-orm/pg-core';

export const orderStatus = pgEnum('order_status', [
  'pending',
  'paid',
  'shipped',
]);

// \`customers\` is declared in this file too.
export const orders = pgTable('orders', {
  id: uuid().primaryKey().defaultRandom(),
  customerId: uuid('customer_id')
    .notNull()
    .references(() =&gt; customers.id, { onDelete: 'cascade' }),
  status: orderStatus().notNull().default('pending'),
  totalCents: integer('total_cents').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;</code></pre>
<p><code>makemigrations</code>은 <code>npx drizzle-kit generate</code>가 됩니다. 이는 스키마의 변화에서 SQL 마이그레이션 파일을 작성하고 <code>migrate</code>는 <code>npx drizzle-kit migrate</code>이 됩니다. TypeORM, <code>migration:generate</code> 및 <code>migration:run</code>과는 동일하게 됩니다. <a href="#/data/drizzle#migrations">Migrations</a>를 참조하십시오.</p>
<p>데이터베이스를 한 번 등록하고 루트 모듈에서:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './database/schema.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({
        drizzle,
        connection: process.env.DATABASE_URL!,
        schema,
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>쿼리는 주입 된 데이터베이스를 통해 이동합니다. <code>Order.objects.filter(customer_id=..., status="pending")</code>이됩니다 :</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders } from '../database/schema.js';

@Injectable()
export class OrdersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findPending(customerId: string) {
    return this.db
      .select()
      .from(orders)
      .where(
        and(eq(orders.customerId, customerId), eq(orders.status, 'pending')),
      )
      .orderBy(desc(orders.createdAt));
  }
}</code></pre>
<p>이때 쿼리가 실행됩니다. 템플릿이 나중에 평가하는 게으른 <code>QuerySet</code>이 없습니다. 사고로 데이터베이스를 쿼리하지 않고 N+1 문제는 자신의 코드를 보여줍니다. 여기서 볼 수 있습니다. 참여 또는 Drizzle의 관계 쿼리와 함께로드 관련 행을 <code>select_related()</code> 및 <code>prefetch_related()</code> 할 수 있습니다. 관련 정보 <a href="#/data/drizzle#relations">↗ Relations</a></p>
<p><code>transaction.atomic()</code>은 콜백이 됩니다. 그 쿼리는 해결하고 롤백을 때 던져질 때 커밋합니다.</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>async place(customerId: string, items: NewOrderItem[]) {
  return this.db.transaction(async (tx) =&gt; {
    const [order] = await tx
      .insert(orders)
      .values({ customerId, totalCents: sumOf(items) })
      .returning();
    await tx
      .insert(orderItems)
      .values(items.map((item) =&gt; ({ ...item, orderId: order.id })));
    return order;
  });
}</code></pre>
<p>트랜잭션이 <code>tx</code>을 통해 실행되는 쿼리는 주입된 데이터베이스를 통해 아닙니다. Drizzle 트랜잭션을 참조하십시오. <a href="#/data/drizzle#drizzle-transactions">↗ Drizzle transactions</a></p>
<h2 id="views-and-urls-become-controllers">보기와 URL이 컨트롤러가 되다.</h2>
<p>Django REST Framework의 레이아웃과 라우터:</p>
<pre data-lang="python"><code># orders/views.py
class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(customer=self.request.user.customer)

# urls.py
router = DefaultRouter()
router.register("orders", OrderViewSet, basename="order")
urlpatterns = [path("api/", include(router.urls))]</code></pre>
<p>Nest에서 컨트롤러는 데코레이터와 경로 선언, 그래서 <code>urls.py</code>이 없다 :</p>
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
import type { User } from '../users/user.js';
import { CreateOrderDto } from './create-order.dto.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.ordersService.findForCustomer(user.id);
  }

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreateOrderDto) {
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
<li><code>@Controller('orders')</code>은 URL 접두사이며, 각 방법 데코레이터는 경로를 추가합니다. Django가 각 브래킷의 경로 변환기를 사용하도록 <code>:id</code>를 작성했습니다. <code>api</code>와 같은 글로벌 접두사는 <code>app.setGlobalPrefix('api')</code>로 한 번 설정됩니다.</li>
<li>Route 및 쿼리 매개 변수는 문자열로 도착합니다. <code>ParseUUIDPipe</code> 또는 <code>ParseIntPipe</code>와 같은 파이프는 경로 변환기와 같은 하나를 변환하고 검사합니다.</li>
<li>기본 응답은 <code>POST</code> 핸들러가 <code>201 Created</code>, 나머지가 <code>200 OK</code>입니다. <code>@HttpCode()</code>로 변경할 수 있습니다.</li>
<li>핸들러는 몸과 Nest를 JSON으로 직렬화합니다. 핸들러는 <code>async</code>이 될 수 있습니다. <code>Response</code> 객체가 빌드되지 않습니다. <code>@Header()</code>를 가진 헤더를 설정하고 오류 상태에 대한 예외를 던집니다.</li>
<li><code>get_object_or_404()</code>은 <code>throw new NotFoundException()</code>가 서비스에서 됩니다. <code>HttpException</code>과 <code>ConflictException</code> 및 <code>ForbiddenException</code>와 같은 하위 클래스는 JSON 오류 응답이 됩니다. 다른 예외는 <code>500</code>이 됩니다. <a href="#/exception-filters">예외 필터</a>를 참조하십시오.</li>
<li><code>@nestjs/authentication</code>로, 모든 경로는 <code>@Public()</code> 표시된 경우 서명된 사용자를 필요로 합니다. <code>IsAuthenticated</code>는 기본적으로 설정보다는 기본값입니다. <a href="#/migrating/django#users-sign-in-and-permissions">사용자, 로그인 및 권한</a> 참조.</li>
</ul>
<p>일반적인 보정은 없습니다 : 위의 다섯 가지 방법은 <code>ModelViewSet</code> 전체이며, 작성되었습니다. <code>nest generate resource</code>는 당신을 위한 보일러판이라고 씁니다. 질과 거르는 모수는 당신이 조회에 읽고 통행입니다.</p>
<h2 id="serializers-become-dtos-and-pipes">Serializers가 DTO와 파이프가되었습니다.</h2>
<p>DRF serializer는 입력 및 모양 출력을 검증합니다. Nest에서, 이들은 두 개의 별도의 작업입니다.</p>
<p>입력은 관에 의해 검증됩니다. Zod와 같은 표준 Schema 도서관을 가진 몸을 설명하고, 모수의 유형은 schema에서 inferred 입니다: <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang="python"><code># orders/serializers.py
class OrderItemSerializer(serializers.Serializer):
    product_id = serializers.UUIDField()
    quantity = serializers.IntegerField(min_value=1, max_value=20)

class CreateOrderSerializer(serializers.Serializer):
    items = OrderItemSerializer(many=True, allow_empty=False)
    note = serializers.CharField(max_length=500, required=False)</code></pre>
<p>Zod schema와 같은 규칙은 DTO의 유형에 부여됩니다.</p>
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

export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<p>Bind <code>StandardSchemaValidationPipe</code>는 전체 애플리케이션에 한 번, <code>@Body()</code>의 스키마 옵션과 스키마를 통과합니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Post()
create(
  @CurrentUser() user: User,
  @Body({ schema: createOrderSchema }) dto: CreateOrderDto,
) {
  return this.ordersService.place(user, dto);
}</code></pre>
<p>잘못된 신체는 <code>400 Bad Request</code>이 모든 실패 규칙을 나열하는 <code>serializer.is_valid(raise_exception=True)</code>가됩니다. 또는 클래스 <a href="#/application/validation">유효성 검사</a>기와 <code>ValidationPipe</code>를 결합한 클래스로 DTO를 작성합니다. 그것은 분명 serializer 클래스에 더 가까이. 파이프 모두에 대한 검증을 참조하십시오. <a href="https://github.com/typestack/class-validator">↗ class-validator</a></p>
<blockquote>
<p>경고 TypeScript 유형은 실행 시간에 존재하지 않습니다. 그래서 유형은 절대로 유효하지 않습니다. 유효성 검사관이 없는 <code>@Body() dto: CreateOrderDto</code>은 JSON이 전송된 클라이언트가 수신합니다. 전세계 파이프 중 하나.</p>
</blockquote>
<p>산출은 serializer를 필요로 합니다. 핸들러는 일반 객체를 반환하고 JSON은 응답입니다. 비밀번호 해시와 같은 필드를 떠나려면, 그것을 선택하지 않거나, 그없이 객체를 반환하지 마십시오. 핸들러가 클래스 인스턴스를 반환하면 <code>ClassSerializerInterceptor</code>은 클래스 트랜스포머에서 <code>@Exclude()</code> 및 <code>@Expose()</code>을 적용합니다. serializer의 <code>fields</code>에 가장 가까운 것. <a href="#/application/serialization">Serialization</a>를 보십시오.</p>
<h2 id="middleware-guards-and-interceptors">Middleware, 가드 및 인터셉터</h2>
<p>Django Middleware는 전체 요청을 포장합니다. Nest는 이 순서에서 실행되는 구성 요소로 역할을 합니다.</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>실행 시점</th>
<th>Django 카운터에</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">미들웨어</a></td>
<td>라우팅 전에, 원료 및 응답</td>
<td>Middleware의 <code>process_request</code></td>
</tr>
<tr>
<td><a href="#/guards">가드</a></td>
<td>여정 후, 핸들러가 실행 여부를 결정하기 위해</td>
<td><code>login_required</code>, DRF 권한 클래스</td>
</tr>
<tr>
<td><a href="#/interceptors">인터셉터</a></td>
<td>핸들러의 주위에, 그 결과에 대한 접근</td>
<td><code>get_response</code>, 시계에 장식품을 감싸는 Middleware</td>
</tr>
<tr>
<td><a href="#/pipes">파이프</a></td>
<td>핸들러 앞에 각 인수</td>
<td>Form 및 serializer 검증</td>
</tr>
<tr>
<td><a href="#/exception-filters">예외 필터</a></td>
<td>위의 모든 것을 던질 때</td>
<td>Middleware의 <code>process_exception</code>, DRF의 예외 핸들러</td>
</tr>
</tbody></table>
<p>가드와 인터셉터는 Django 미들웨어가 작동하지 않는 컨트롤러와 방법을 실행하는 것을 알고 있으므로 <code>@Public()</code>과 같은 핸들러에 데코레이터를 읽을 수 있습니다.</p>
<h2 id="users-sign-in-and-permissions">사용자, 로그인 및 권한</h2>
<p><code>django.contrib.auth</code>은 <code>User</code> 모델, 암호 해싱, 세션 및 권한 테이블을 제공합니다. <code>@nestjs/authentication</code>는 서명에서 부품을 제공하고 사용자에게 남깁니다.</p>
<ul>
<li><strong>사용자는 테이블입니다.</strong> 패키지는 결코 그것을 읽지 않습니다. id로 사용자의 코드를 요청하고, 사용자는 어떤 유형의 애플리케이션을 정의합니다. <code>AbstractUser</code>이 확장되지 않고 <code>AUTH_USER_MODEL</code>를 묶지 않습니다.</li>
<li>암호는 <code>PasswordHasher</code>과 함께 해시되며 OWASP의 매개 변수에서 암호화 된 <code>make_password()</code> 및 <code>check_password()</code>의 역할. <code>verify()</code>는 잘못된 암호로 알 수없는 이메일을 오랫동안 취하며 <code>needsRehash()</code>는 Django가 서명 인대로 오래된 해시를 업그레이드 할 때 알려줍니다.</li>
<li>세션은 서버 측이며 보안, <code>HttpOnly</code> 쿠키, <code>django.contrib.sessions</code>와 같은 데이터베이스 백엔드가 있습니다. <code>SignInService.signIn()</code>는 <code>login()</code>의 반대입니다. Django가 테이블을 만들었던 Django가 인터페이스를 통해 데이터베이스에서 세션을 유지한다.</li>
<li>모든 경로는 현재에서 닫히는 단위는 등록됩니다. <code>@Public()</code>는 <code>login_required</code>를 덮는 것을, 엽니다. <code>@CurrentUser()</code>는 사용자를 <code>request.user</code> 같이 주입합니다.</li>
<li>Django는 django-allauth로 떠납니다. 패키지: 이메일 검증, 비밀번호 재설정 링크, TOTP 2단계 인증, 마법 링크, Google 및 기타 OpenID Connect 제공업체, 액세스 및 재생 토큰 및 API 키.</li>
</ul>
<p><a href="#/security/authentication">인증</a>의 튜토리얼은 등록 및 등록 단계가 단계별로 구축합니다.</p>
<p>권한은 코드가 아니고, 행이 없습니다. Django는 모델당 <code>add_order</code>, <code>change_order</code>, 친구를 저장하고 그룹에 할당하고 <code>has_perm()</code>로 확인합니다. <code>@nestjs/authorization</code>는 그, DRF의 권한 클래스를 대체하고, 정책 : 사용자가 뭔가를 할 수 있는지 결정하는 클래스.</p>
<pre data-lang="python"><code># orders/permissions.py
class IsOrderOwnerOrStaff(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        user = request.user
        return user.is_staff or obj.customer_id == user.customer.id</code></pre>
<p>정책과 같은 체크는 직원 전용 환불과 다음을 포함합니다:</p>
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
<p>사용자가 <code>@Can(OrderPolicy, 'refund')</code> 경로에 이동해야 할 검사. 레코드가로드 된 후 <code>has_object_permission()</code>의 카운터 부분이 서비스에서 이동 한 검사 :</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async findOne(user: User, id: string) {
  const order = await this.ordersRepository.findById(id);
  if (!order) {
    throw new NotFoundException();
  }
  await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
  return order;
}</code></pre>
<p><code>authorize()</code>는 <code>403</code> 또는 <code>401</code>를 게스트에게 알리는 정책 데니가 될 때 던졌습니다. 인증 가드와 마찬가지로, 권한 가드 덴리가 기본적으로, 그래서 체크가 닫지 않은 경로. 역할과 그룹은 사용자의 필드이며, 애플리케이션 결정으로 저장됩니다. 권한 및 조직, 구성원 및 역할에 대한 다중 계층 SaaS 튜토리얼을 참조하십시오. <a href="#/security/authorization">↗ 인가</a> <a href="#/tutorials/multi-tenant-saas">↗ multi-tenant SaaS tutorial</a></p>
<h2 id="settings-become-configuration">설정이 구성되었다.</h2>
<p><code>settings.py</code>은 파이썬이 시작되고, 종종 <code>os.environ</code>를 읽습니다. <code>@nestjs/config</code>는 <code>.env</code> 파일과 환경 변수를 읽고, 파일에 승리 환경과, 애플리케이션 시작 전에 그들을 검증:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({
        DATABASE_URL: z.url(),
        SMTP_URL: z.url(),
        DEBUG: z.stringbool().default(false),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p><a href="#/application/configuration">설정</a>은 <code>ConfigService.get()</code>, <code>getOrThrow()</code>로 읽을 수 있습니다. 필요한 경우, Django 코드가 <code>settings</code>를 가져올 수 있습니다. <code>settings</code> 객체가 없습니다. 구성이 <code>ConfigService</code> 또는 <code>registerAs()</code>로 만들어진 형식의 네임스페이스를 주입해야 하는 각 모듈이 있습니다. 구성 보기.</p>
<h2 id="email">이메일</h2>
<p><code>send_mail()</code> 및 <code>EmailMessage</code>가 <code>@nestjs/mail</code>에서 메일러가 됩니다. mail은 주어진 주제와 템플릿을 렌더링하는 클래스이며, create_mail()의 counterpart는 <code>send_mail()</code>에 의해 다음과 같습니다.</p>
<pre data-lang="python"><code># orders/emails.py
def send_order_confirmation(order):
    html = render_to_string("emails/order_confirmation.html", {"order": order})
    send_mail(
        f"Your order #{order.number}",
        strip_tags(html),
        None,
        [order.customer.email],
        html_message=html,
    )</code></pre>
<p>Nest에서 메일 클래스는 제목을 반환, 템플릿의 이름과 값은 템플릿을 읽습니다.</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';
import type { Order } from '../orders/order.js';

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;{ order: Order }&gt; {
  render({ order }: { order: Order }) {
    return {
      subject: \`Your order #\${order.number}\`,
      template: 'order-confirmation',
      context: { order },
    };
  }
}</code></pre>
<p>서비스 <code>mailer.send()</code>로 전송, <code>data</code>의 유형은 메일 클래스에서 온다:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>await this.mailer.send(OrderConfirmationMail, {
  to: { name: customer.name, address: customer.email },
  data: { order },
});</code></pre>
<p>템플릿은 각 값들을 다장고의 행으로 탈출합니다. <code>FileMailTransport</code>는 파일 이<a href="#/application/mail">메일</a> 백엔드 및 SMTP 및 Resend 수송과 같은 개발 파일에 각 우편을 보냅니다 프로덕션에서 그것을 보내십시오. 테스트에서 <code>InMemoryMailTransport</code>는 <code>django.core.mail.outbox</code>와 같은 모든 메일을 유지합니다. 메일을 보시려면</p>
<h2 id="files">파일 설명.</h2>
<p><code>default_storage</code>과 django-storages는 <code>@nestjs/storage</code>에서 디스크가 됩니다. 로컬 폴더, S3 또는 R2와 같은 S3- 호환 스토어는 하나의 API 뒤에 있습니다. <code>default_storage.save()</code>는 <code>put()</code>가 되고 <code>.url()</code>는 <code>url()</code>을 유지하며 서명된 S3 링크는 <code>signedUrl()</code>입니다.</p>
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
<p><code>uploadToDisk()</code>과 함께 디스크에 스트림을 업로드, 대신 메모리를 통과 <code>FileField</code> 업로드합니다. 파일 저장을 참조하십시오. <a href="#/application/file-storage">↗ 파일 저장소</a></p>
<h2 id="translations">언어: 한국어</h2>
<p><code>gettext</code> 및 <code>.po</code> 파일은 로컬 및 네임스페이스 당 JSON 카탈로그와 <code>@nestjs/i18n</code>가 됩니다. <code>_("Order not found")</code>는 유형 키가 되고, 미들펠드 키가 컴파일되지 않습니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>throw new NotFoundException(this.i18n.t('orders.notFound', { args: { id } }));</code></pre>
<p>Plurals는 <code>ngettext()</code>와 같은 각 언어의 규칙을 따릅니다. locale는 <code>Accept-Language</code> 헤더, 쿼리 매개 변수, 쿠키 또는 사용자의 저장된 언어, <code>LocaleMiddleware</code>의 작업 및 검증 메시지 및 예외가 너무 번역됩니다. <a href="#/application/i18n">국제화</a>보기</p>
<h2 id="background-jobs-schedules-and-signals">배경 작업, 일정 및 신호</h2>
<p>Celery 작업은 Redis에서 실행되는 BullMQ 큐에 작업이됩니다.</p>
<pre data-lang="python"><code># orders/tasks.py
@shared_task
def generate_invoice(order_id):
    ...

generate_invoice.delay(order.id)</code></pre>
<p>Nest에서 프로세서 클래스는 큐의 작업을 수행:</p>
<pre data-lang='typescript title="invoices/invoice.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';

@Processor('invoices')
export class InvoiceProcessor extends WorkerHost {
  async process(job: Job&lt;{ orderId: string }&gt;) {
    // ...
  }
}</code></pre>
<p>서비스로 <code>delay()</code>이 Celery에서 수행 한 것과 같이 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(@InjectQueue('invoices') private readonly invoices: Queue) {}
await this.invoices.add('generate', { orderId: order.id });</code></pre>
<p>프로세서는 프로바이더이므로 다른 클래스와 같은 서비스를 주입합니다. Workers는 애플리케이션의 프로세스에서 실행하거나 동일한 모듈을 시작하는 분리된 하나에서 실행합니다. 쿼츠를 참조하십시오. <a href="#/application/queues">↗ 큐</a></p>
<p>Celery beat는 <code>@Cron()</code>에서 <code>@nestjs/schedule</code>로, 어떤 프로바이더의 방법에. 예정된 방법은 애플리케이션의 모든 인스턴스에서 실행되므로 <code>@nestjs/locks</code>에서 <code>@OnOneInstance()</code>을 추가하면 실행해야 합니다. <a href="#/application/task-scheduling">작업 스케줄링</a> 및 <a href="#/reliability/locks">분산 잠금</a>을 참조하십시오.</p>
<p>신호는 <a href="#/application/events">이벤트</a>가 됩니다: <code>EventEmitter2.emit()</code> 및 <code>@OnEvent()</code> <code>@nestjs/event-emitter</code>. <code>post_save</code>와 같은 모델 신호가 없습니다. 모델 층이 없기 때문에 보내야합니다. 행을 저장하는 서비스에서 이벤트를 옮깁니다. 관련 기사</p>
<p><code>transaction.on_commit()</code>은 이메일 또는 주문이 저장되면 작업을 수행 할 수 있는 일반적인 방법입니다. <code>@nestjs/outbox</code>는 단계가 더 갑니다: 그것은 순서로 동일한 거래에 있는 메시지를 쓰고, 그것 후에 그것을 전달합니다, 간에서 처리가 정지하더라도 보내질 때까지 재시동합니다. 아웃 박스를 참조하십시오. <a href="#/reliability/outbox">↗ Outbox</a></p>
<h2 id="caching-rate-limiting-and-csrf">Caching, rate limiting 및 CSRF</h2>
<ul>
<li><a href="#/data/caching">캐싱</a>: <code>@nestjs/cache-manager</code>는 <code>get()</code>, <code>set()</code> 및 <code>del()</code>와 주입 가능한 캐시를 <code>django.core.cache</code>와 <code>CacheInterceptor</code> 캐시 응답과 같은 <code>cache_page</code> 캐시를 제공합니다. <strong>캐싱</strong>을 참조하십시오.</li>
<li>제한 속도: <code>@nestjs/throttler</code>은 클라이언트와 시간 창 당 요청을 제한합니다, DRF의 스로틀 클래스와 같은, <code>@Throttle()</code> 및 <code>@SkipThrottle()</code> 노선 당. 제한 비율을 참조하십시오. <a href="#/security/rate-limiting">↗ 요청 빈도 제한</a></li>
<li><strong>CSRF</strong>: <code>app.enableCsrfProtection()</code>은 <code>Sec-Fetch-Site</code> 및 <code>Origin</code> 헤더에 의해 판단된 다른 기원으로부터 국가 변경 요청을 거부하므로 양식 및 API 클라이언트가 토큰이 필요하지 않습니다. <a href="#/security/csrf">CSRF 보호</a>를 참조하십시오.</li>
</ul>
<h2 id="templates">템플릿</h2>
<p>대부분의 Nest 애플리케이션은 API, 페이지가 frontend에 의해 렌더링. Django views do로 서버에서 HTML을 렌더링하려면 핸들바와 같은 보기 엔진을 설정하고 <code>@Render()</code>로 장식 된 핸들러에서 템플릿의 컨텍스트를 반환합니다.</p>
<pre data-lang='typescript title="products/products.controller"'><code>@Get(':slug')
@Render('products/detail')
findOne(@Param('slug') slug: string) {
  return this.productsService.findBySlug(slug);
}</code></pre>
<p><a href="#/http/mvc">Model-View-Controller</a>를 참조하십시오.</p>
<h2 id="management-commands-and-the-shell">관리 명령과 쉘</h2>
<p>관리 명령은 HTTP 서버 없이 애플리케이션의 모듈을 시작시키는 스크립트가 되고, 독립 애플리케이션:</p>
<pre data-lang='typescript title="scripts/close-stale-carts.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module.js';
import { CartsService } from '../carts/carts.service.js';

const app = await NestFactory.createApplicationContext(AppModule);
await app.get(CartsService).closeStale();
await app.close();</code></pre>
<p>인수, 옵션 및 도움말 텍스트를 사용하여 명령을 위해 <code>BaseCommand</code>은 배열-commander를 사용합니다. <code>manage.py shell</code>는 <a href="#/recipes/repl">REPL</a>이 되고, 모든 애플리케이션의 프로바이더가 손에 있습니다. <code>await get(OrdersService).findOne(...)</code>. Standalone 애플리케이션을 참조하십시오. <a href="#/recipes/nest-commander">↗ nest-commander</a> <a href="#/standalone-applications">↗ Standalone applications</a></p>
<h2 id="the-admin">관리자</h2>
<p>Nest는 관리자가 없습니다. Django 관리자에서 백오피스를 실행하는 팀의 가장 큰 차이인 Django 배터리를 하나씩 운영하고 있습니다. 일반적인 옵션은 다음과 같습니다.</p>
<ul>
<li>제3자 관리자 패널. <a href="https://adminjs.co/">AdminJS</a>에는 Nest 통합이 있습니다.</li>
<li>검색하고 수정할 수 있는 사람들을위한 데이터베이스 GUI.</li>
<li>프론트엔드의 내부 페이지는 동일한 API 및 정책에 따라 하나의 권한 모델을 유지합니다.</li>
</ul>
<h2 id="testing">테스트</h2>
<p>Django의 <code>TestCase</code> 및 <code>APIClient</code>는 테스트 모듈과 <a href="https://github.com/ladjs/supertest">Supertest</a>가 되었습니다. 이 테스트는 컨트롤러만 생성하고 가짜 서비스로 만듭니다.</p>
<pre data-lang='typescript title="orders/orders.controller.spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () =&gt; {
  let app: INestApplication;
  const ordersService = { findForCustomer: vi.fn() };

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
    ordersService.findForCustomer.mockResolvedValue([]);
    await request(app.getHttpServer()).get('/orders').expect(200, []);
  });
});</code></pre>
<p>전체 애플리케이션의 <a href="#/fundamentals/testing">테스트</a>, <code>AppModule</code> 가져 오기 및 <code>overrideProvider()</code>와 함께 프로바이더를 대체합니다. Nest는 테스트 데이터베이스를 만들지 않습니다. Django의 테스트 런너는 다음과 같습니다. 테스트 데이터베이스에서 <code>DATABASE_URL</code>를 점하고 테스트 실행 전에 마이그레이션을 적용하고 테스트 사이에 테이블을 비웁니다. 새로운 프로젝트는 테스트 러너로 <a href="https://vitest.dev/">Vitest</a>를 사용합니다. 테스트 보기</p>
<h2 id="openapi-and-health-checks">OpenAPI 및 상태 검사</h2>
<p>drf-spectacular는 컨트롤러, DTO 및 Zod 스키마에서 문서를 빌드하는 <code>@nestjs/swagger</code>이 되고 Swagger UI를 제공하며 DRF의 browsable API의 대응을 제공합니다. <a href="#/openapi/introduction">OpenAPI</a>를 참조하십시오.</p>
<p>건강 엔드포인트는 <code>@nestjs/terminus</code>에서 데이터베이스, HTTP 의존성, 디스크 및 메모리에 대한 지표가 있습니다. <a href="#/reliability/terminus">상태 검사</a>를 참조하십시오. 실행 애플리케이션의 추적, 오류 및 미터에 대한 <a href="#/observability/overview">NestJS Observe</a>를 참조하십시오.</p>
<h2 id="whats-different">두 환경의 차이점</h2>
<p>지금까지 살펴본 대응 관계는 애플리케이션 구조에 관한 것입니다. 다음은 실제 코드 작성에 영향을 주는 차이점입니다.</p>
<p><strong>한 번에 많은 요청을 제공합니다.</strong> Django 배포는 Gunicorn 또는 uWSGI에서 여러 작업자 프로세스 또는 스레드를 실행하고, 각 한 번에 한 번에 하나의 요청을 처리합니다. Node.js는 하나의 스레드에 코드를 실행하고, 요청이 데이터베이스에 대기하고있는 동안 다른 사람이 실행합니다. 데이터베이스 드라이버 및 HTTP 클라이언트는 비동기이므로, Django의 동기화보기에 따라 I/O가 기다리고 있습니다. 잊어버린 <code>await</code>은 차단되지 않습니다. 쿼리가 완료되기 전에 코드를 계속 하자. CPU-heavy 작업은 처리기에서 이미지, 씰을 처리하는 것과 같은 프로세스에서 다른 요청을 배치하므로 큐 또는 작업자 스레드로 이동하고 여러 프로세스 또는 컨테이너를 실행하여 여러 코어를 사용합니다. <a href="#/application/queues">↗ queue</a></p>
<p><strong>스레드-현지 요청 없음.</strong> 핸들러 밖에서 코드는 글로벌을 통해 요청을 도달할 수 없습니다. 서비스로 사용자를 전달하거나 <code>AsyncLocalStorage</code>에서 요청 상태를 읽거나 기다리는 것을 통해 요청을 따르십시오. Async 로컬 저장소를 참조하십시오. <a href="#/recipes/async-local-storage">↗ 비동기 로컬 스토리지</a></p>
<p><strong>모든 것이 명시적으로 유선입니다.</strong> Django는 모델, 관리자 클래스, 관리 명령 및 템플릿을 컨벤션에 찾아서 <code>INSTALLED_APPS</code>에서 한 번 애플리케이션을 작동합니다. Nest에서는 패키지가 설치되기 때문에 구성되지 않고 파일이 존재하는데, 각 모듈이 가져오기되고, 각 컨트롤러 및 프로바이더가 나열되어 있습니다. 어떤 애플리케이션은 시작에서 읽을 수 있습니다 모듈.</p>
<p><strong>배터리는 별도의 패키지입니다.</strong> Django는 전체로 출시된 패키지입니다. Nest의 핵심과 각 공식 패키지는 npm과 별도로 설치되므로 프로젝트는 어떤 용도만 운반합니다. 함께 업그레이드, 그들은 Nest의 같은 주요 버전에 출시 된 이후.</p>
<p><strong>Types는 컴파일 시간 체크입니다.</strong> 타입의 주석은 당신이 기대하는 모양을 설명하고, 컴파일러는 그것에 대해 코드를 확인합니다. runtime : 요청 body, 데이터베이스 행을 원시 쿼리 또는 큐 메시지에서 전송하는 것은 모두입니다. 유효성 검사관 또는 스키마 검사 자료만 경계에 있습니다. <a href="#/application/validation">↗ validation pipe</a></p>
<p><strong>Decorators는 기능입니다.</strong> <code>@Controller()</code>과 <code>@Injectable()</code>는 Python 데코레이터처럼 보이고, 함수는 너무나 있지만, 클래스를 감싸지 않습니다. 애플리케이션이 시작될 때 Nest가 읽는 메타데이터를 기록합니다. Dependency Injection은 생성 된 프로젝트가 당신을 위해 가능하게하는 TypeScript 컴파일러 레코드 (<code>emitDecoratorMetadata</code>)가 생성 된 구성 요소 매개 변수 유형을 읽습니다.</p>
<p><strong>번호는 두 배입니다.</strong> JavaScript의 <code>number</code>은 64 비트 플로트이며 <code>Decimal</code>는 없습니다. integer 센트에 돈을 유지하거나, 소수 라이브러리 및 데이터베이스의 <code>numeric</code> 유형을 사용하여 대부분의 드라이버가 문자열로 돌아갑니다.</p>
<p><strong>ES 모듈과 npm.</strong> Nest 12 패키지는 ES 모듈이며, 컴파일된 파일의 이름이기 때문에 <code>.js</code> 확장을 가진 ESM 가져오기 로컬 파일로 생성된 프로젝트는 <code>.ts</code> 파일에서 컴파일된 파일 이름을 갖기 때문입니다. npm과 <code>package.json</code>는 pip 및 <code>requirements.txt</code> 또는 <code>pyproject.toml</code>, <code>tsc</code> 또는 <a href="#/recipes/swc">SWC</a>가 실행하기 전에 코드를 컴파일합니다. <a href="#/migration-guide#esm-packages">ESM 패키지</a>를 참조하십시오.</p>
`,
  en: `<p>Nest covers most of what a Django developer reaches for in a backend: apps become modules, views become controllers, serializers become validated DTOs, and sign-in, permissions, email, file storage, translations, background jobs, caching and rate limiting come from first-party packages. What changes is the language, TypeScript, the runtime, Node.js, and one habit: Nest is split into packages that you install and import, and it ships no ORM and no admin of its own.</p>
<p>This page maps Django and Django REST Framework concepts to their Nest equivalents, with short code side by side. It ends with <a href="#/migrating/django#whats-different">what's different</a>, which matters more than the syntax.</p>
<h2 id="at-a-glance">At a glance</h2>
<table>
<thead>
<tr>
<th>Django</th>
<th>Nest</th>
<th>Read more</th>
</tr>
</thead>
<tbody><tr>
<td><code>django-admin startproject</code>, <code>manage.py runserver</code></td>
<td><code>nest new</code>, <code>npm run start:dev</code></td>
<td><a href="#/first-steps">First steps</a></td>
</tr>
<tr>
<td>Apps and <code>INSTALLED_APPS</code></td>
<td>Modules and their <code>imports</code></td>
<td><a href="#/modules">Modules</a></td>
</tr>
<tr>
<td>Models and <code>makemigrations</code> / <code>migrate</code></td>
<td>Drizzle or TypeORM schemas and their migration tools</td>
<td><a href="#/data/drizzle">Drizzle</a>, <a href="#/data/typeorm">TypeORM</a></td>
</tr>
<tr>
<td>Views, viewsets and <code>urls.py</code></td>
<td>Controllers with route decorators</td>
<td><a href="#/controllers">Controllers</a></td>
</tr>
<tr>
<td>Forms and DRF serializers</td>
<td>Pipes, with class-validator DTOs or a Standard Schema such as Zod</td>
<td><a href="#/application/validation">Validation</a></td>
</tr>
<tr>
<td>Shaping a response with a serializer</td>
<td>Return a plain object, or <code>ClassSerializerInterceptor</code></td>
<td><a href="#/application/serialization">Serialization</a></td>
</tr>
<tr>
<td>Middleware</td>
<td>Middleware, guards and interceptors</td>
<td><a href="#/middleware">Middleware</a></td>
</tr>
<tr>
<td><code>django.contrib.auth</code>, sessions, <code>login_required</code></td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">Authentication</a></td>
</tr>
<tr>
<td>Permissions, DRF permission classes</td>
<td><code>@nestjs/authorization</code> policies</td>
<td><a href="#/security/authorization">Authorization</a></td>
</tr>
<tr>
<td><code>settings.py</code> and environment variables</td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">Configuration</a></td>
</tr>
<tr>
<td><code>send_mail()</code>, <code>EmailMessage</code></td>
<td><code>@nestjs/mail</code></td>
<td><a href="#/application/mail">Mail</a></td>
</tr>
<tr>
<td><code>default_storage</code>, django-storages</td>
<td><code>@nestjs/storage</code></td>
<td><a href="#/application/file-storage">File storage</a></td>
</tr>
<tr>
<td><code>gettext</code>, <code>.po</code> files, <code>LocaleMiddleware</code></td>
<td><code>@nestjs/i18n</code></td>
<td><a href="#/application/i18n">Internationalization</a></td>
</tr>
<tr>
<td>Celery tasks</td>
<td><code>@nestjs/bullmq</code></td>
<td><a href="#/application/queues">Queues</a></td>
</tr>
<tr>
<td>Celery beat</td>
<td><code>@nestjs/schedule</code>, with <code>@nestjs/locks</code></td>
<td><a href="#/application/task-scheduling">Task scheduling</a></td>
</tr>
<tr>
<td>Signals</td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">Events</a></td>
</tr>
<tr>
<td><code>transaction.on_commit()</code></td>
<td><code>@nestjs/outbox</code></td>
<td><a href="#/reliability/outbox">Outbox</a></td>
</tr>
<tr>
<td>The cache framework, <code>cache_page</code></td>
<td><code>@nestjs/cache-manager</code></td>
<td><a href="#/data/caching">Caching</a></td>
</tr>
<tr>
<td>DRF throttling</td>
<td><code>@nestjs/throttler</code></td>
<td><a href="#/security/rate-limiting">Rate limiting</a></td>
</tr>
<tr>
<td><code>CsrfViewMiddleware</code></td>
<td><code>app.enableCsrfProtection()</code></td>
<td><a href="#/security/csrf">CSRF protection</a></td>
</tr>
<tr>
<td>Templates and <code>render()</code></td>
<td>A view engine and <code>@Render()</code></td>
<td><a href="#/http/mvc">Model-View-Controller</a></td>
</tr>
<tr>
<td>Management commands, <code>manage.py shell</code></td>
<td>Standalone applications, nest-commander, the REPL</td>
<td><a href="#/standalone-applications">Standalone applications</a></td>
</tr>
<tr>
<td><code>TestCase</code>, <code>APIClient</code></td>
<td><code>@nestjs/testing</code> and Supertest</td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
<tr>
<td>drf-spectacular</td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td>Django Channels</td>
<td>Gateways</td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
<tr>
<td>The admin</td>
<td>No equivalent</td>
<td><a href="#/migrating/django#the-admin">The admin</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">Start a project</h2>
<p><code>django-admin startproject</code> creates a project and <code>manage.py startapp</code> adds an app. The Nest CLI does both:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api
$ cd orders-api
$ nest generate resource orders</code></pre>
<p><code>npm run start:dev</code> starts the application and restarts it when a file changes, like <code>runserver</code>. <code>nest generate resource orders</code> creates a module with a controller, a service, DTOs and test files, the closest thing to <code>startapp</code> plus a DRF viewset. See <a href="#/cli/usages">CLI usages</a>.</p>
<p>The entry point of a Nest application is <code>main.ts</code>, which plays the role of <code>manage.py runserver</code> and <code>wsgi.py</code> together:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h2 id="apps-become-modules">Apps become modules</h2>
<p>A Django project lists its apps in <code>INSTALLED_APPS</code>, and Django finds their models, URLs and templates by convention. A Nest application is a tree of <strong>modules</strong>, and each one lists what it contains:</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>The root module imports the feature modules, as <code>INSTALLED_APPS</code> lists the apps:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [OrdersModule, ProductsModule],
})
export class AppModule {}</code></pre>
<p>Nothing is discovered. A controller that isn't listed in a module's <code>controllers</code> serves no routes, and a provider that isn't listed can't be injected.</p>
<p>Modules are also a boundary that Django apps don't have. In Django, any app can import any other app's models. In Nest, a provider is visible only inside its own module, unless the module lists it in <code>exports</code> and another module adds the module to its <code>imports</code>. See <a href="#/modules">Modules</a>.</p>
<h3 id="services-and-dependency-injection">Services and dependency injection</h3>
<p>Django has no dependency injection: a view imports the models and functions it needs. Nest code lives in <strong>providers</strong>, classes decorated with <code>@Injectable()</code>, and Nest creates them and passes them to the constructors that ask for them:</p>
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
<p><code>private readonly</code> in the constructor declares and assigns the field in one step. The business logic that a Django project keeps in fat models or a <code>services.py</code> goes in providers like this one, and tests replace any of its dependencies without patching imports. See <a href="#/providers">Providers</a>.</p>
<h2 id="models-and-migrations">Models and migrations</h2>
<p>Nest has no ORM of its own. Its first-party integrations are <a href="#/data/drizzle">Drizzle</a>, where the schema is TypeScript and queries read like SQL, and <a href="#/data/typeorm">TypeORM</a>, where models are decorated classes, closer to Django's. <a href="#/data/prisma">Prisma</a>, <a href="#/data/mikroorm">MikroORM</a> and <a href="#/data/mongodb">Mongoose</a> work too.</p>
<p>A Django model:</p>
<pre data-lang="python"><code># orders/models.py
class Order(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending"
        PAID = "paid"
        SHIPPED = "shipped"

    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    status = models.CharField(
        max_length=16, choices=Status.choices, default=Status.PENDING
    )
    total_cents = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)</code></pre>
<p>The same table with Drizzle:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import { integer, pgEnum, pgTable, timestamp, uuid } from 'drizzle-orm/pg-core';

export const orderStatus = pgEnum('order_status', [
  'pending',
  'paid',
  'shipped',
]);

// \`customers\` is declared in this file too.
export const orders = pgTable('orders', {
  id: uuid().primaryKey().defaultRandom(),
  customerId: uuid('customer_id')
    .notNull()
    .references(() =&gt; customers.id, { onDelete: 'cascade' }),
  status: orderStatus().notNull().default('pending'),
  totalCents: integer('total_cents').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;</code></pre>
<p><code>makemigrations</code> becomes <code>npx drizzle-kit generate</code>, which writes SQL migration files from the changes to the schema, and <code>migrate</code> becomes <code>npx drizzle-kit migrate</code>. With TypeORM, <code>migration:generate</code> and <code>migration:run</code> do the same. See <a href="#/data/drizzle#migrations">Migrations</a>.</p>
<p>Register the database once, in the root module:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './database/schema.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({
        drizzle,
        connection: process.env.DATABASE_URL!,
        schema,
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Queries go through the injected database. <code>Order.objects.filter(customer_id=..., status="pending")</code> becomes:</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders } from '../database/schema.js';

@Injectable()
export class OrdersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findPending(customerId: string) {
    return this.db
      .select()
      .from(orders)
      .where(
        and(eq(orders.customerId, customerId), eq(orders.status, 'pending')),
      )
      .orderBy(desc(orders.createdAt));
  }
}</code></pre>
<p>A query runs when it's awaited. There's no lazy <code>QuerySet</code> that a template evaluates later, so nothing queries the database by accident, and the N+1 problem shows up in your own code, where you can see it: load related rows with a join or with Drizzle's relational queries, as <code>select_related()</code> and <code>prefetch_related()</code> do. See <a href="#/data/drizzle#relations">Relations</a>.</p>
<p><code>transaction.atomic()</code> becomes a callback. Its queries commit when it resolves and roll back when it throws:</p>
<pre data-lang='typescript title="orders/orders.repository"'><code>async place(customerId: string, items: NewOrderItem[]) {
  return this.db.transaction(async (tx) =&gt; {
    const [order] = await tx
      .insert(orders)
      .values({ customerId, totalCents: sumOf(items) })
      .returning();
    await tx
      .insert(orderItems)
      .values(items.map((item) =&gt; ({ ...item, orderId: order.id })));
    return order;
  });
}</code></pre>
<p>Queries that belong to the transaction run through <code>tx</code>, not through the injected database. See <a href="#/data/drizzle#drizzle-transactions">Drizzle transactions</a>.</p>
<h2 id="views-and-urls-become-controllers">Views and URLs become controllers</h2>
<p>A Django REST Framework viewset and its router:</p>
<pre data-lang="python"><code># orders/views.py
class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(customer=self.request.user.customer)

# urls.py
router = DefaultRouter()
router.register("orders", OrderViewSet, basename="order")
urlpatterns = [path("api/", include(router.urls))]</code></pre>
<p>In Nest, a <strong>controller</strong> declares its routes with decorators, so there's no <code>urls.py</code>:</p>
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
import type { User } from '../users/user.js';
import { CreateOrderDto } from './create-order.dto.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.ordersService.findForCustomer(user.id);
  }

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(user, id);
  }

  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreateOrderDto) {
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
<li><code>@Controller('orders')</code> is the URL prefix, and each method decorator adds a path. Route parameters are written <code>:id</code>, where Django uses a path converter in angle brackets. A global prefix such as <code>api</code> is set once with <code>app.setGlobalPrefix('api')</code>.</li>
<li>Route and query parameters arrive as strings. A pipe such as <code>ParseUUIDPipe</code> or <code>ParseIntPipe</code> converts and checks one, like a path converter.</li>
<li>A <code>POST</code> handler answers <code>201 Created</code> by default, and every other method <code>200 OK</code>. <code>@HttpCode()</code> changes it.</li>
<li>A handler returns the body, and Nest serializes it as JSON. Handlers can be <code>async</code>. There's no <code>Response</code> object to build: set headers with <code>@Header()</code>, and throw an exception for an error status.</li>
<li><code>get_object_or_404()</code> becomes <code>throw new NotFoundException()</code> in the service. <code>HttpException</code> and its subclasses, such as <code>ConflictException</code> and <code>ForbiddenException</code>, become JSON error responses with their status. Any other exception becomes a <code>500</code>. See <a href="#/exception-filters">Exception filters</a>.</li>
<li>With <code>@nestjs/authentication</code>, every route requires a signed-in user unless it's marked <code>@Public()</code>, so <code>IsAuthenticated</code> is the default rather than a setting. See <a href="#/migrating/django#users-sign-in-and-permissions">Users, sign-in and permissions</a>.</li>
</ul>
<p>There are no generic viewsets: the five methods above are the whole of a <code>ModelViewSet</code>, written out. <code>nest generate resource</code> writes that boilerplate for you. Pagination and filtering are parameters you read and pass to the query.</p>
<h2 id="serializers-become-dtos-and-pipes">Serializers become DTOs and pipes</h2>
<p>A DRF serializer validates input and shapes output. In Nest, those are two separate jobs.</p>
<p>Input is validated by <strong>pipes</strong>. Describe the body with a <a href="https://standardschema.dev/">Standard Schema</a> library such as Zod, and the parameter's type is inferred from the schema:</p>
<pre data-lang="python"><code># orders/serializers.py
class OrderItemSerializer(serializers.Serializer):
    product_id = serializers.UUIDField()
    quantity = serializers.IntegerField(min_value=1, max_value=20)

class CreateOrderSerializer(serializers.Serializer):
    items = OrderItemSerializer(many=True, allow_empty=False)
    note = serializers.CharField(max_length=500, required=False)</code></pre>
<p>The same rules as a Zod schema, which also gives the DTO's type:</p>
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

export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<p>Bind <code>StandardSchemaValidationPipe</code> once for the whole application, and pass the schema with the <code>schema</code> option of <code>@Body()</code>:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Post()
create(
  @CurrentUser() user: User,
  @Body({ schema: createOrderSchema }) dto: CreateOrderDto,
) {
  return this.ordersService.place(user, dto);
}</code></pre>
<p>An invalid body gets a <code>400 Bad Request</code> that lists every failed rule, as <code>serializer.is_valid(raise_exception=True)</code> does. Alternatively, write the DTO as a class with <a href="https://github.com/typestack/class-validator">class-validator</a> decorators and bind <code>ValidationPipe</code>. That's closer to a declarative serializer class. See <a href="#/application/validation">Validation</a> for both pipes.</p>
<blockquote>
<p><strong>Warning</strong> TypeScript types don't exist at runtime, so a type annotation alone validates nothing. Without a validation pipe, <code>@Body() dto: CreateOrderDto</code> receives whatever JSON the client sent. Bind one of the pipes globally.</p>
</blockquote>
<p>Output needs no serializer. A handler returns a plain object, and its JSON is the response. To leave out a field, such as a password hash, don't select it, or return an object without it. If your handlers return class instances, <code>ClassSerializerInterceptor</code> applies <code>@Exclude()</code> and <code>@Expose()</code> from class-transformer, the closest thing to a serializer's <code>fields</code>. See <a href="#/application/serialization">Serialization</a>.</p>
<h2 id="middleware-guards-and-interceptors">Middleware, guards and interceptors</h2>
<p>Django middleware wraps the whole request. Nest splits that role into components that run in this order:</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>Runs</th>
<th>Django counterpart</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">Middleware</a></td>
<td>Before routing, with the raw request and response</td>
<td>Middleware's <code>process_request</code></td>
</tr>
<tr>
<td><a href="#/guards">Guards</a></td>
<td>After routing, to decide whether the handler runs</td>
<td><code>login_required</code>, DRF permission classes</td>
</tr>
<tr>
<td><a href="#/interceptors">Interceptors</a></td>
<td>Around the handler, with access to its result</td>
<td>Middleware that wraps <code>get_response</code>, decorators on views</td>
</tr>
<tr>
<td><a href="#/pipes">Pipes</a></td>
<td>On each argument, before the handler</td>
<td>Form and serializer validation</td>
</tr>
<tr>
<td><a href="#/exception-filters">Exception filters</a></td>
<td>When anything above throws</td>
<td>Middleware's <code>process_exception</code>, DRF's exception handler</td>
</tr>
</tbody></table>
<p>Guards and interceptors know which controller and method will run, which Django middleware doesn't, so they can read decorators on the handler, such as <code>@Public()</code>.</p>
<h2 id="users-sign-in-and-permissions">Users, sign-in and permissions</h2>
<p><code>django.contrib.auth</code> gives a project a <code>User</code> model, password hashing, sessions and permission tables. <code>@nestjs/authentication</code> gives the sign-in parts, and leaves the users to you.</p>
<ul>
<li><strong>Users are your table.</strong> The package never reads it. It asks your code for a user by id, and your user is whatever type your application defines. There's no <code>AbstractUser</code> to extend and no swapping <code>AUTH_USER_MODEL</code>.</li>
<li><strong>Passwords</strong> are hashed with <code>PasswordHasher</code>, with scrypt at OWASP's parameters, the role of <code>make_password()</code> and <code>check_password()</code>. <code>verify()</code> takes as long for an unknown email as for a wrong password, and <code>needsRehash()</code> tells you when to upgrade an old hash, as Django does on sign-in.</li>
<li><strong>Sessions</strong> are server-side, in a secure, <code>HttpOnly</code> cookie, like <code>django.contrib.sessions</code> with the database backend. <code>SignInService.signIn()</code> is the counterpart of <code>login()</code>. The package keeps sessions in your database through a store you implement against its interfaces, where Django creates the table for you.</li>
<li><strong>Every route is closed</strong> from the moment the module is registered. <code>@Public()</code> opens one, which inverts <code>login_required</code>. <code>@CurrentUser()</code> injects the user, like <code>request.user</code>.</li>
<li><strong>Flows Django leaves to django-allauth</strong> come with the package: email verification, password reset links, TOTP two-factor authentication, magic links, sign-in with Google and other OpenID Connect providers, access and refresh tokens, and API keys.</li>
</ul>
<p>The tutorial in <a href="#/security/authentication">Authentication</a> builds sign-up and sign-in step by step.</p>
<p>Permissions are code, not rows. Django stores <code>add_order</code>, <code>change_order</code> and friends per model, assigns them to groups, and checks them with <code>has_perm()</code>. <code>@nestjs/authorization</code> replaces those, and DRF's permission classes, with <strong>policies</strong>: classes whose methods decide whether a user may do something.</p>
<pre data-lang="python"><code># orders/permissions.py
class IsOrderOwnerOrStaff(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        user = request.user
        return user.is_staff or obj.customer_id == user.customer.id</code></pre>
<p>The same check as a policy, with a staff-only refund next to it:</p>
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
<p>A check that needs only the user goes on the route with <code>@Can(OrderPolicy, 'refund')</code>. A check that needs the record, the counterpart of <code>has_object_permission()</code>, goes in the service, after the record is loaded:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async findOne(user: User, id: string) {
  const order = await this.ordersRepository.findById(id);
  if (!order) {
    throw new NotFoundException();
  }
  await this.authorizationService.authorize(OrderPolicy, 'view', user, order);
  return order;
}</code></pre>
<p><code>authorize()</code> throws when the policy denies, which answers <code>403</code>, or <code>401</code> to a guest. Like the authentication guard, the authorization guard denies by default, so a route that declares no check is closed. Roles and groups are fields of your user, stored as your application decides. See <a href="#/security/authorization">Authorization</a>, and the <a href="#/tutorials/multi-tenant-saas">multi-tenant SaaS tutorial</a> for organizations, members and roles.</p>
<h2 id="settings-become-configuration">Settings become configuration</h2>
<p><code>settings.py</code> is Python that runs at startup, often reading <code>os.environ</code>. <code>@nestjs/config</code> reads <code>.env</code> files and environment variables, with the environment winning over the files, and validates them before the application starts:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({
        DATABASE_URL: z.url(),
        SMTP_URL: z.url(),
        DEBUG: z.stringbool().default(false),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<p>A setting is read with <code>ConfigService.get()</code>, or <code>getOrThrow()</code> for a required one, where Django code imports <code>settings</code>. There's no global settings object: each module that needs configuration injects <code>ConfigService</code> or a typed namespace made with <code>registerAs()</code>. See <a href="#/application/configuration">Configuration</a>.</p>
<h2 id="email">Email</h2>
<p><code>send_mail()</code> and <code>EmailMessage</code> become <code>Mailer</code> from <code>@nestjs/mail</code>. A mail is a class that renders a subject and a template, the counterpart of <code>render_to_string()</code> followed by <code>send_mail()</code>:</p>
<pre data-lang="python"><code># orders/emails.py
def send_order_confirmation(order):
    html = render_to_string("emails/order_confirmation.html", {"order": order})
    send_mail(
        f"Your order #{order.number}",
        strip_tags(html),
        None,
        [order.customer.email],
        html_message=html,
    )</code></pre>
<p>In Nest, the mail class returns the subject, the template's name and the values the template reads:</p>
<pre data-lang='typescript title="notifications/order-confirmation.mail"'><code>import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';
import type { Order } from '../orders/order.js';

@Injectable()
export class OrderConfirmationMail implements Mailable&lt;{ order: Order }&gt; {
  render({ order }: { order: Order }) {
    return {
      subject: \`Your order #\${order.number}\`,
      template: 'order-confirmation',
      context: { order },
    };
  }
}</code></pre>
<p>A service sends it with <code>mailer.send()</code>, and the type of <code>data</code> comes from the mail class:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>await this.mailer.send(OrderConfirmationMail, {
  to: { name: customer.name, address: customer.email },
  data: { order },
});</code></pre>
<p>Templates escape every value, as Django's do. <code>FileMailTransport</code> writes each mail to a file in development, like the file email backend, and SMTP and Resend transports send it in production. In tests, <code>InMemoryMailTransport</code> keeps every mail, like <code>django.core.mail.outbox</code>. See <a href="#/application/mail">Mail</a>.</p>
<h2 id="files">Files</h2>
<p><code>default_storage</code> and django-storages become <strong>disks</strong> from <code>@nestjs/storage</code>: a local folder, S3, or an S3-compatible store such as R2, behind one API. <code>default_storage.save()</code> becomes <code>put()</code>, <code>.url()</code> stays <code>url()</code>, and a signed S3 link is <code>signedUrl()</code>:</p>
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
<p>Uploads stream straight onto a disk with <code>uploadToDisk()</code>, instead of passing through memory as a <code>FileField</code> upload does. See <a href="#/application/file-storage">File storage</a>.</p>
<h2 id="translations">Translations</h2>
<p><code>gettext</code> and <code>.po</code> files become <code>@nestjs/i18n</code>, with a JSON catalog per locale and namespace. <code>_("Order not found")</code> becomes a typed key, so a misspelled key fails to compile:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>throw new NotFoundException(this.i18n.t('orders.notFound', { args: { id } }));</code></pre>
<p>Plurals follow each language's rules, like <code>ngettext()</code>. The locale comes from the <code>Accept-Language</code> header, a query parameter, a cookie or the user's saved language, the job of <code>LocaleMiddleware</code>, and validation messages and exceptions are translated too. See <a href="#/application/i18n">Internationalization</a>.</p>
<h2 id="background-jobs-schedules-and-signals">Background jobs, schedules and signals</h2>
<p>A Celery task becomes a job on a BullMQ queue, which runs on Redis:</p>
<pre data-lang="python"><code># orders/tasks.py
@shared_task
def generate_invoice(order_id):
    ...

generate_invoice.delay(order.id)</code></pre>
<p>In Nest, a processor class takes the queue's jobs:</p>
<pre data-lang='typescript title="invoices/invoice.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';

@Processor('invoices')
export class InvoiceProcessor extends WorkerHost {
  async process(job: Job&lt;{ orderId: string }&gt;) {
    // ...
  }
}</code></pre>
<p>A service adds a job to the queue it injects, as <code>delay()</code> does in Celery:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(@InjectQueue('invoices') private readonly invoices: Queue) {}
await this.invoices.add('generate', { orderId: order.id });</code></pre>
<p>The processor is a provider, so it injects services like any other class. Workers run in the application's process, or in a separate one that starts the same modules. See <a href="#/application/queues">Queues</a>.</p>
<p>Celery beat becomes <code>@Cron()</code> from <code>@nestjs/schedule</code>, on a method of any provider. A scheduled method runs on every instance of the application, so add <code>@OnOneInstance()</code> from <code>@nestjs/locks</code> where only one should run it. See <a href="#/application/task-scheduling">Task scheduling</a> and <a href="#/reliability/locks">Distributed locks</a>.</p>
<p>Signals become events: <code>EventEmitter2.emit()</code> and <code>@OnEvent()</code> from <code>@nestjs/event-emitter</code>. There are no model signals such as <code>post_save</code>, because there's no model layer to send them. Emit an event from the service that saved the row. See <a href="#/application/events">Events</a>.</p>
<p><code>transaction.on_commit()</code> is the usual way to send an email or enqueue a job only once the order is saved. <code>@nestjs/outbox</code> goes a step further: it writes the message in the same transaction as the order, and delivers it after the commit, retrying until it's sent, even if the process stops in between. See <a href="#/reliability/outbox">Outbox</a>.</p>
<h2 id="caching-rate-limiting-and-csrf">Caching, rate limiting and CSRF</h2>
<ul>
<li><strong>Caching</strong>: <code>@nestjs/cache-manager</code> gives an injectable cache with <code>get()</code>, <code>set()</code> and <code>del()</code>, like <code>django.core.cache</code>, and <code>CacheInterceptor</code> caches responses, like <code>cache_page</code>. See <a href="#/data/caching">Caching</a>.</li>
<li><strong>Rate limiting</strong>: <code>@nestjs/throttler</code> limits requests per client and time window, like DRF's throttle classes, with <code>@Throttle()</code> and <code>@SkipThrottle()</code> per route. See <a href="#/security/rate-limiting">Rate limiting</a>.</li>
<li><strong>CSRF</strong>: <code>app.enableCsrfProtection()</code> refuses state-changing requests from other origins, judged by the <code>Sec-Fetch-Site</code> and <code>Origin</code> headers, so forms and API clients need no token. See <a href="#/security/csrf">CSRF protection</a>.</li>
</ul>
<h2 id="templates">Templates</h2>
<p>Most Nest applications are APIs, with the pages rendered by a frontend. To render HTML on the server as Django views do, set a view engine, such as Handlebars, and return the template's context from a handler decorated with <code>@Render()</code>:</p>
<pre data-lang='typescript title="products/products.controller"'><code>@Get(':slug')
@Render('products/detail')
findOne(@Param('slug') slug: string) {
  return this.productsService.findBySlug(slug);
}</code></pre>
<p>See <a href="#/http/mvc">Model-View-Controller</a>.</p>
<h2 id="management-commands-and-the-shell">Management commands and the shell</h2>
<p>A management command becomes a script that starts the application's modules without the HTTP server, a <strong>standalone application</strong>:</p>
<pre data-lang='typescript title="scripts/close-stale-carts.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module.js';
import { CartsService } from '../carts/carts.service.js';

const app = await NestFactory.createApplicationContext(AppModule);
await app.get(CartsService).closeStale();
await app.close();</code></pre>
<p>For commands with arguments, options and help text, as <code>BaseCommand</code> gives, use <a href="#/recipes/nest-commander">nest-commander</a>. <code>manage.py shell</code> becomes the <a href="#/recipes/repl">REPL</a>, where every provider of the application is at hand: <code>await get(OrdersService).findOne(...)</code>. See <a href="#/standalone-applications">Standalone applications</a>.</p>
<h2 id="the-admin">The admin</h2>
<p>Nest has no admin. It's the one Django battery without a counterpart, and the biggest difference for a team that runs its back office in the Django admin. The usual options are:</p>
<ul>
<li>A third-party admin panel. <a href="https://adminjs.co/">AdminJS</a> has a Nest integration.</li>
<li>A database GUI for the people who only browse and fix rows.</li>
<li>Internal pages in your frontend, on the same API and policies as the rest of the application, which keeps one permission model.</li>
</ul>
<h2 id="testing">Testing</h2>
<p>Django's <code>TestCase</code> and <code>APIClient</code> become a testing module and <a href="https://github.com/ladjs/supertest">Supertest</a>. This test creates only the controller, with a fake service:</p>
<pre data-lang='typescript title="orders/orders.controller.spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () =&gt; {
  let app: INestApplication;
  const ordersService = { findForCustomer: vi.fn() };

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
    ordersService.findForCustomer.mockResolvedValue([]);
    await request(app.getHttpServer()).get('/orders').expect(200, []);
  });
});</code></pre>
<p>For a test of the whole application, import <code>AppModule</code> and replace providers with <code>overrideProvider()</code>. Nest doesn't create a test database for you, as Django's test runner does: point <code>DATABASE_URL</code> at a test database, apply the migrations before the tests run, and empty the tables between tests. New projects use <a href="https://vitest.dev/">Vitest</a> as the test runner. See <a href="#/fundamentals/testing">Testing</a>.</p>
<h2 id="openapi-and-health-checks">OpenAPI and health checks</h2>
<p>drf-spectacular becomes <code>@nestjs/swagger</code>, which builds the document from controllers, DTOs and Zod schemas and serves Swagger UI, the counterpart of DRF's browsable API. See <a href="#/openapi/introduction">OpenAPI</a>.</p>
<p>Health endpoints come from <code>@nestjs/terminus</code>, with indicators for databases, HTTP dependencies, disk and memory. See <a href="#/reliability/terminus">Health checks</a>. For traces, errors and metrics of the running application, see <a href="#/observability/overview">NestJS Observe</a>.</p>
<h2 id="whats-different">What's different</h2>
<p>The mappings above hold for structure. These are the differences that change how you write code.</p>
<p><strong>One process serves many requests at once.</strong> A Django deployment runs several worker processes or threads under Gunicorn or uWSGI, and each one handles one request at a time. Node.js runs your code on one thread, and while a request waits for the database, others run. Database drivers and HTTP clients are asynchronous, so I/O is <code>await</code>ed, as in Django's async views but everywhere. A forgotten <code>await</code> doesn't block: it lets the code continue before the query has finished. CPU-heavy work in a handler, such as resizing an image, stalls every other request in the process, so move it to a <a href="#/application/queues">queue</a> or a worker thread, and run several processes or containers to use several cores.</p>
<p><strong>No thread-local request.</strong> Code outside the handler can't reach the request through a global. Pass the user to the service, or read per-request state from <code>AsyncLocalStorage</code>, which follows the request through <code>await</code>s. See <a href="#/recipes/async-local-storage">Async local storage</a>.</p>
<p><strong>Everything is wired explicitly.</strong> Django finds models, admin classes, management commands and templates by convention, and an app works once it's in <code>INSTALLED_APPS</code>. In Nest, nothing is configured because a package is installed, and nothing runs because a file exists: each module is imported, and each controller and provider listed. What an application does at startup can be read from its modules.</p>
<p><strong>Batteries are separate packages.</strong> Django is one package, released as a whole. Nest's core and each first-party package are installed separately with npm, so a project carries only what it uses. Upgrade them together, since they're released for the same major version of Nest.</p>
<p><strong>Types are a compile-time check.</strong> A type annotation describes the shape you expect, and the compiler checks your code against it. It checks nothing at runtime: a request body, a database row from a raw query or a queue message is whatever was sent. Only a <a href="#/application/validation">validation pipe</a> or a schema checks data at the boundary.</p>
<p><strong>Decorators are functions.</strong> <code>@Controller()</code> and <code>@Injectable()</code> look like Python decorators, and they're functions too, but they don't wrap the class: they record metadata that Nest reads when the application starts. Dependency injection reads the constructor parameter types that the TypeScript compiler records (<code>emitDecoratorMetadata</code>), which generated projects enable for you.</p>
<p><strong>Numbers are doubles.</strong> JavaScript's <code>number</code> is a 64-bit float, and there's no <code>Decimal</code>. Keep money in integer cents, or use a decimal library and your database's <code>numeric</code> type, which most drivers return as a string.</p>
<p><strong>ES modules and npm.</strong> Nest 12 packages are ES modules, and a project generated as ESM imports local files with a <code>.js</code> extension, even from <code>.ts</code> files, because that's the name of the compiled file. npm and <code>package.json</code> take the place of pip and <code>requirements.txt</code> or <code>pyproject.toml</code>, and <code>tsc</code> or <a href="#/recipes/swc">SWC</a> compiles the code before it runs. See <a href="#/migration-guide#esm-packages">ESM packages</a>.</p>
`
})
