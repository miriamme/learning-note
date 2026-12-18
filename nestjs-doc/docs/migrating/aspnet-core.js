registerDocument("/migrating/aspnet-core", {
  ko: `<p>Nest는 ASP.NET Core 개발자가 이미 함께 일하는 아이디어에 내장되어 있습니다. 수명, 생성기 주입, 속성 기반 컨트롤러, 중간 및 필터의 요청 파이프라인 및 유형 옵션이 있는 신뢰할 수 있는 주입 용기. 검증, 인증, 인증, 구성, 배경 작업, 상태 검사 및 OpenAPI는 첫 번째 파티 패키지에서 제공됩니다. 언어, TypeScript, runtime, Node.js가 변경되는 것은 무엇입니까?</p>
<p>이 페이지는 ASP.NET 핵심 개념을 네크로 묶음으로, 짧은 코드 측과 동일합니다. 그것은 문법보다 더 많은 것을 중요하게하는 다른 것과 함께 끝납니다. <a href="#/migrating/aspnet-core#whats-different">↗ 두 환경의 차이점</a></p>
<h2 id="at-a-glance">한눈에 비교하기</h2>
<table>
<thead>
<tr>
<th>ASP.NET Core</th>
<th>Nest</th>
<th>관련 문서</th>
</tr>
</thead>
<tbody><tr>
<td><code>Program.cs</code>, <code>WebApplication.CreateBuilder()</code></td>
<td><code>main.ts</code>, <code>NestFactory.create()</code></td>
<td><a href="#/first-steps">첫 프로젝트 만들기</a></td>
</tr>
<tr>
<td><code>builder.Services.AddScoped&lt;T&gt;()</code> 및 기타 등록</td>
<td>모듈의 <code>providers</code>에 등록한 <code>@Injectable()</code> 클래스</td>
<td><a href="#/providers">프로바이더</a></td>
</tr>
<tr>
<td>서비스 일생: 단 하나 톤, 범위가 있는, transient</td>
<td>주입 범위를 설명합니다: <code>DEFAULT</code>, <code>REQUEST</code>, <code>TRANSIENT</code>.</td>
<td><a href="#/fundamentals/injection-scopes">주입 범위</a></td>
</tr>
<tr>
<td>라이브러리에서 <code>AddXyz()</code> 확장 방법</td>
<td><code>ConfigModule.forRoot()</code> 같은 동적 모듈</td>
<td><a href="#/fundamentals/dynamic-modules">동적 모듈</a></td>
</tr>
<tr>
<td><code>[ApiController]</code>, <code>[Route]</code>, <code>[HttpGet]</code>, <code>[FromBody]</code></td>
<td><code>@Controller()</code>, <code>@Get()</code>, <code>@Body()</code></td>
<td><a href="#/controllers">컨트롤러</a></td>
</tr>
<tr>
<td>Minimal APIs</td>
<td><code>nest new --minimal</code>과 하나의 파일 프로젝트</td>
<td><a href="#/cli/usages#one-file-projects">One-file 프로젝트</a></td>
</tr>
<tr>
<td>모델 바인딩 및 검증, 데이터 주석, FluentValidation</td>
<td>class-validator 기반 DTO 또는 Zod 같은 표준 스키마를 사용하는 파이프</td>
<td><a href="#/application/validation">유효성 검사</a></td>
</tr>
<tr>
<td>Middleware (<code>app.Use()</code>)</td>
<td>미들웨어</td>
<td><a href="#/middleware">미들웨어</a></td>
</tr>
<tr>
<td>Authorization 필터, <code>[Authorize]</code></td>
<td>가드</td>
<td><a href="#/guards">가드</a></td>
</tr>
<tr>
<td>Action Filter, 결과 필터, 엔드포인트 필터</td>
<td>인터셉터</td>
<td><a href="#/interceptors">인터셉터</a></td>
</tr>
<tr>
<td>예외 필터, <code>UseExceptionHandler()</code>, <code>IExceptionHandler</code></td>
<td>예외 필터</td>
<td><a href="#/exception-filters">예외 필터</a></td>
</tr>
<tr>
<td>인증 핸들러, ASP.NET 핵심 식별</td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">인증</a></td>
</tr>
<tr>
<td>권한 부여 정책, <code>IAuthorizationService</code></td>
<td><code>@nestjs/authorization</code></td>
<td><a href="#/security/authorization">인가</a></td>
</tr>
<tr>
<td><code>appsettings.json</code>, <code>IConfiguration</code>, <code>IOptions&lt;T&gt;</code></td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">설정</a></td>
</tr>
<tr>
<td>Entity Framework Core</td>
<td><code>@nestjs/typeorm</code>, <code>@nestjs/drizzle</code> 및 기타 ORM</td>
<td><a href="#/data/overview">데이터</a></td>
</tr>
<tr>
<td><code>IHostedService</code>, <code>BackgroundService</code></td>
<td>Lifecycle Hooks, <code>@nestjs/schedule</code> 및 <code>@nestjs/bullmq</code></td>
<td><a href="#/application/task-scheduling">작업 스케줄링</a>, <a href="#/application/queues">Queues</a></td>
</tr>
<tr>
<td><code>IHttpClientFactory</code>, 유형 클라이언트</td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP 클라이언트</a></td>
</tr>
<tr>
<td>Polly</td>
<td><code>@nestjs/resilience</code></td>
<td><a href="#/reliability/resilience">복원력</a></td>
</tr>
<tr>
<td>상태 검사 (<code>AddHealthChecks()</code>, <code>MapHealthChecks()</code>)</td>
<td><code>@nestjs/terminus</code></td>
<td><a href="#/reliability/terminus">상태 검사</a></td>
</tr>
<tr>
<td>Swashbuckle, NSwag, <code>Microsoft.AspNetCore.OpenApi</code></td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td><code>ILogger&lt;T&gt;</code></td>
<td><code>@nestjs/common</code>의 <code>Logger</code></td>
<td><a href="#/application/logger">Logger</a></td>
</tr>
<tr>
<td><code>WebApplicationFactory&lt;T&gt;</code>, xUnit</td>
<td><code>@nestjs/testing</code>, Supertest 및 Vitest</td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
<tr>
<td>SignalR</td>
<td>Gateways, Socket.IO 또는 <code>ws</code>과</td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
<tr>
<td>gRPC 서비스, MassTransit</td>
<td><code>@nestjs/microservices</code></td>
<td><a href="#/microservices/basics">마이크로서비스</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">프로젝트 시작</h2>
<p><code>dotnet new webapi</code>은 <code>Program.cs</code> 프로젝트를 생성합니다. Nest CLI는 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api</code></pre>
<p>ASP.NET Core에서 <code>Program.cs</code>은 서비스 등록 및 파이프라인 구축:</p>
<pre data-lang="csharp"><code>// Program.cs
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddScoped&lt;IOrdersService, OrdersService&gt;();

var app = builder.Build();
app.MapControllers();
app.Run();</code></pre>
<p>Nest에서 서비스는 <strong>모듈</strong>에 등록되어 있으며 <code>main.ts</code>은 루트 모듈에서 애플리케이션을 만듭니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>npm run start:dev</code>은 <code>dotnet watch</code>와 같은 파일 변경이 언제 애플리케이션을 시작하고 다시 시작합니다. <code>nest generate</code> (또는 <code>nest g</code>)는 모듈, 컨트롤러 또는 서비스를 테스트 파일로 추가하고 <code>nest g resource orders</code>는 전체 CRUD 슬라이스를 생성합니다. CLI 사용 보기 <a href="#/cli/usages">↗ CLI usages</a></p>
<h2 id="registering-services">등록 서비스</h2>
<p>ASP.NET Core는 <code>builder.Services</code>에서 서비스를 등록합니다. Nest는 모듈의 <strong>프로바이더</strong>를 등록합니다. 프로바이더는 <code>@Injectable()</code>로 장식 된 클래스이며, ASP.NET 코어에서 생성기로 의존성을받습니다.</p>
<pre data-lang="csharp"><code>// OrdersService.cs
public class OrdersService : IOrdersService
{
    private readonly OrdersRepository _ordersRepository;

    public OrdersService(OrdersRepository ordersRepository)
    {
        _ordersRepository = ordersRepository;
    }
}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}
}</code></pre>
<p><code>private readonly</code>는 C# 1차 생성기와 같은 한 단계에 필드를 지정합니다.</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersRepository } from './orders.repository.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>ASP.NET Core는 전체 애플리케이션에 대한 하나의 서비스 컬렉션을 가지고 있습니다. Nest <a href="#/modules">모듈</a>은 경계선입니다. 프로바이더는 <code>exports</code>에서 모듈 목록이 아닌 자체 모듈 내부에만 볼 수 있으며, 다른 모듈은 <code>imports</code> 모듈을 추가합니다. 기능의 모듈은 ASP.NET Core 프로젝트가 <code>AddOrders()</code> 확장 방법을 넣어, 그것이 개인을 내보내기하지 않는 것을 제외하고는 곳입니다. 모듈을 참조하십시오.</p>
<p>의존도가 해결되지 않을 때, 애플리케이션은 클래스를 이름을 붙이고, 누락된 의존도와 모듈을 사용하는 오류로 시작될 수 있습니다.</p>
<h3 id="interfaces-and-keyed-services">인터페이스와 키가 큰 서비스</h3>
<p><code>AddScoped&lt;IOrdersService, OrdersService&gt;()</code>는 인터페이스를 위한 클래스를 등록합니다. TypeScript 인터페이스는 컴파일 중에 지워져 있으므로 Nest는 실행시에 볼 수 없습니다. 대신 계약으로 요약 클래스를 사용합니다. 그것은 실행 시간에 존재, 그래서 그것은 주입 토큰으로 작동:</p>
<pre data-lang='typescript title="payments/payment-gateway.ts"'><code>export abstract class PaymentGateway {
  abstract charge(orderId: string, amountInCents: number): Promise&lt;void&gt;;
}</code></pre>
<pre data-lang='typescript title="payments/payments.module"'><code>import { Module } from '@nestjs/common';
import { PaymentGateway } from './payment-gateway.js';
import { StripePaymentGateway } from './stripe-payment-gateway.js';

@Module({
  providers: [{ provide: PaymentGateway, useClass: StripePaymentGateway }],
  exports: [PaymentGateway],
})
export class PaymentsModule {}</code></pre>
<p>구성자 <code>private readonly paymentGateway: PaymentGateway</code>을 선언해야 하는 클래스. <code>AddKeyedSingleton()</code>에 등록 된 중요한 서비스이며 <code>[FromKeyedServices]</code>로 주입 된 문자열 또는 <code>Symbol</code> 토큰이 <code>@Inject()</code>로 주입되었습니다. 인터페이스 및 요약 클래스를 참조하십시오. <a href="#/fundamentals/custom-providers#interfaces-and-abstract-classes">↗ Interfaces and abstract classes</a></p>
<h3 id="factories">Factories</h3>
<p><code>AddSingleton(sp =&gt; new S3Client(...))</code>과 같은 인스턴스 자체를 구축하는 등록은 공장 프로바이더가됩니다. <code>inject</code>는 주문시 공장에서 전달되는 프로바이더를 나열합니다.</p>
<pre data-lang='typescript title="storage/storage.module"'><code>import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client } from '@aws-sdk/client-s3';

@Module({
  providers: [
    {
      provide: S3Client,
      useFactory: (config: ConfigService) =&gt;
        new S3Client({ region: config.getOrThrow&lt;string&gt;('AWS_REGION') }),
      inject: [ConfigService],
    },
  ],
  exports: [S3Client],
})
export class StorageModule {}</code></pre>
<p>공장은 <code>async</code>이 될 수 있으며 Nest는 그것에 따라 프로바이더를 만듭니다. 팩토리 프로바이더를 참조하십시오. <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ Factory providers</a></p>
<p>ASP.NET Core가 Nest에서 <strong>동적 모듈</strong>로 <code>AddXyz()</code> 확장 방법 선박을 사용하여 모듈로 전송되는 라이브러리 : <code>ConfigModule.forRoot()</code>, <code>TypeOrmModule.forRootAsync()</code>, <code>ScheduleModule.forRoot()</code>.</p>
<h2 id="lifetimes">제품정보</h2>
<table>
<thead>
<tr>
<th>ASP.NET Core</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddSingleton()</code></td>
<td><code>Scope.DEFAULT</code>을 설명합니다. 기본값은 입니다.</td>
</tr>
<tr>
<td><code>AddScoped()</code></td>
<td><code>Scope.REQUEST</code></td>
</tr>
<tr>
<td><code>AddTransient()</code></td>
<td><code>Scope.TRANSIENT</code>는 주입받는 클래스마다 인스턴스를 새로 만듭니다.</td>
</tr>
</tbody></table>
<p>ASP.NET Core에서 각 서비스에 대한 수명을 선택하고 <code>DbContext</code>이 범위를 갖기 때문에 범위가 일반적입니다. Nest에서는 프로바이더는 그렇지 않으면 선언하지 않고 단일 톤이며 거의 모든 것을 위해 올바른 선택입니다. ORM 클라이언트는 연결 풀을 보유하는 싱글턴입니다. 그래서 범위에 per-request context가 없습니다.</p>
<p>요청 된 프로바이더는 다르게 행동합니다. ASP.NET Core의 범위 검증, 개발 환경에서 기본적으로, 단일 톤 (자주적 의존성)으로 인하여 범위를 서비스 거부. 대신에 Nest는 Singleton 요청을 구성하여 컨트롤러까지 모든 것을 사용하여 각 요청에 대해 전체 체인을 다시 만듭니다. 프로바이더가 현재 요청에서 무언가를 필요로 할 때, 사용자 또는 임계인과 같은, 요청을 만들기 보다는 오히려 <code>AsyncLocalStorage</code> 상점에서 그것을 읽으십시오. <code>AsyncLocalStorage</code>는 <code>AsyncLocal&lt;T&gt;</code>가 .NET에서 작동하며 <code>IHttpContextAccessor</code>의 역할을합니다. Async 로컬 저장소를 참조하십시오. <a href="#/recipes/async-local-storage">↗ 비동기 로컬 스토리지</a></p>
<h2 id="controllers">컨트롤러</h2>
<p>ASP.NET 핵심 관제사:</p>
<pre data-lang="csharp"><code>// OrdersController.cs
[ApiController]
[Route("orders")]
public class OrdersController : ControllerBase
{
    private readonly IOrdersService _ordersService;

    public OrdersController(IOrdersService ordersService)
    {
        _ordersService = ordersService;
    }

    [HttpGet]
    public Task&lt;List&lt;Order&gt;&gt; FindAll([FromQuery] int page = 0) =&gt; _ordersService.FindAllAsync(page);

    [HttpGet("{id}")]
    public async Task&lt;ActionResult&lt;Order&gt;&gt; FindOne(string id)
    {
        var order = await _ordersService.FindOneAsync(id);
        return order is null ? NotFound() : order;
    }

    [HttpPost]
    public async Task&lt;ActionResult&lt;Order&gt;&gt; Create(CreateOrderRequest request)
    {
        var order = await _ordersService.CreateAsync(request);
        return CreatedAtAction(nameof(FindOne), new { id = order.Id }, order);
    }

    [HttpDelete("{id}")]
    public async Task&lt;IActionResult&gt; Remove(string id)
    {
        await _ordersService.RemoveAsync(id);
        return NoContent();
    }
}</code></pre>
<p>같은 기능을 구현한 Nest 컨트롤러입니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { CreateOrderDto } from './create-order.dto.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Query('page', new ParseIntPipe({ optional: true })) page = 0) {
    return this.ordersService.findAll(page);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const order = await this.ordersService.findOne(id);
    if (!order) {
      throw new NotFoundException();
    }
    return order;
  }

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    return this.ordersService.remove(id);
  }
}</code></pre>
<p>주요 차이는 다음과 같습니다.</p>
<ul>
<li>Route 매개 변수는 <code>:id</code>을 작성하고, ASP.NET 코어는 버팀대의 이름을 감싸고 있습니다.</li>
<li>각 모수는 <code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code> 또는 <code>@Headers()</code>와 더불어, <code>[FromBody]</code>와 <code>[FromQuery]</code>와 더불어, 옵니다 어디에서 오는지 말합니다. 의무적인 근원 규칙이 없습니다.</li>
<li><code>POST</code> 핸들러는 기본적으로 <code>201 Created</code>를 대답하고, 다른 모든 방법 <code>200 OK</code>. <code>@HttpCode()</code>가 변경됩니다. <code>CreatedAtAction()</code>가 없습니다. <code>Location</code> 헤더를 <code>@Header()</code>로 설정하면 하나가 필요합니다.</li>
<li><code>ActionResult&lt;T&gt;</code>이 없습니다. 몸을 돌려 <code>throw new NotFoundException()</code>와 같은 오류 상태를 제외하고 예외를 던집니다. 내장 된 HTTP 예외를 참조하십시오. <a href="#/exception-filters#built-in-http-exceptions">↗ Built-in HTTP exceptions</a></li>
<li>Handlers는 <code>Promise</code>, <code>Task</code>의 카운터 부분과, 그리고 Nest는 get the name in your TypeScript code.</li>
</ul>
<p>컨트롤러는 <code>AddControllers()</code> 및 <code>MapControllers()</code>의 위치를 차지하는 모듈 <code>controllers</code>에 나열되어 있습니다.</p>
<h3 id="minimal-apis">Minimal APIs</h3>
<p>Nest는 <code>app.MapGet()</code>과 같은 lambda 기반 노선 등록이 없습니다. 가장 작은 Nest 애플리케이션은 여전히 컨트롤러 및 모듈이며 <code>nest new orders-api --minimal</code>는 단일 파일, <code>src/main.ts</code>에서 하나를 생성합니다. 모듈을 추가하면 표준 레이아웃으로 성장합니다. <a href="#/cli/usages#one-file-projects">One-file 프로젝트</a>를 참조하십시오.</p>
<h2 id="validation">유효성 검사</h2>
<p><code>[ApiController]</code>과, 동작 실행 전에 잘못된 모델 답변 <code>400</code>. 규칙은 요청 유형의 데이터 주석입니다.</p>
<pre data-lang="csharp"><code>// CreateOrderRequest.cs
public record CreateOrderRequest(
    [Required] string CustomerId,
    [Required, MinLength(1)] List&lt;OrderItem&gt; Items,
    [MaxLength(500)] string? Note);</code></pre>
<p><strong>파이프</strong>와 함께 Nest 검증. 가장 가까운 경기는 속성이 클래스 유효성 검사기를 수행 DTO 클래스와 <code>ValidationPipe</code>입니다. <a href="https://github.com/typestack/class-validator">↗ class-validator</a></p>
<pre data-lang='typescript title="orders/create-order.dto"'><code>import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsNotEmpty, IsOptional, IsString, MaxLength, ValidateNested } from 'class-validator';
import { OrderItemDto } from './order-item.dto.js';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() =&gt; OrderItemDto)
  items: OrderItemDto[];

  @IsOptional()
  @MaxLength(500)
  note?: string;
}</code></pre>
<p>전체 애플리케이션에 한 번 파이프를 비어, 이는 <code>[ApiController]</code>이 모든 작업을 수행하는 것을주는:</p>
<pre data-lang='typescript title="main.ts"'><code>app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));</code></pre>
<p><code>whitelist</code> 방울 속성 DTO는 선언하지 않으며 <code>transform</code>는 DTO 클래스의 인스턴스로 몸을 켭니다.</p>
<p>FluentValidation을 유효하게하면 속성에 비해 코드에서 살고있는 규칙은 Zod와 같은 표준 Schema 라이브러리입니다. 매개 변수의 유형이 스키마에서 인화됩니다. Bind <code>StandardSchemaValidationPipe</code>는 전 세계적으로 스카마 옵션을 <code>@Body()</code>로 전달합니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang='typescript title="orders/create-order.schema"'><code>import { z } from 'zod';

export const createOrderSchema = z.object({
  customerId: z.string().min(1),
  items: z.array(z.object({ productId: z.string(), quantity: z.int().positive() })).min(1),
  note: z.string().max(500).optional(),
});

export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Post()
create(@Body({ schema: createOrderSchema }) dto: CreateOrderDto) {
  return this.ordersService.create(dto);
}</code></pre>
<blockquote>
<p>경고 TypeScript 유형은 실행 시간에 존재하지 않습니다. 그래서 유형은 절대로 유효하지 않습니다. 유효성 검사관이 없는 <code>@Body() dto: CreateOrderDto</code>은 JSON이 전송된 클라이언트가 수신합니다. 파이프의 하나가 전 세계적으로, 위와 같이.</p>
</blockquote>
<p>두 파이프는 <code>400 Bad Request</code>의 잘못된 몸을 <code>message</code>로 실패한 규칙을 <a href="#/application/validation">Validation</a>ProblemDetails로 나열합니다. 문제 세부 사항과 답변하려면, 예외 필터를 작성하십시오. 인증 확인</p>
<h2 id="the-request-pipeline">요청 파이프라인</h2>
<p>ASP.NET 코어에는 MVC, 5 종류의 필터가 있습니다. Nestware와 4 종류의 구성 요소가 있습니다. 라우트 핸들러 주변,이 명령에서 실행하십시오.</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>실행 시점</th>
<th>ASP.NET 핵심 대응</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">미들웨어</a></td>
<td>라우팅 전에, 원료 및 응답</td>
<td><code>app.Use()</code>에 등록 된 Middleware</td>
</tr>
<tr>
<td><a href="#/guards">가드</a></td>
<td>여정 후, 핸들러가 실행 여부를 결정하기 위해</td>
<td>Authorization 필터, <code>[Authorize]</code></td>
</tr>
<tr>
<td><a href="#/interceptors">인터셉터</a></td>
<td>핸들러의 주위에, 그 결과에 대한 접근</td>
<td>Action Filter, 결과 필터, 엔드포인트 필터</td>
</tr>
<tr>
<td><a href="#/pipes">파이프</a></td>
<td>핸들러 앞에 각 인수</td>
<td>모델 바인딩 및 검증</td>
</tr>
<tr>
<td><a href="#/exception-filters">예외 필터</a></td>
<td>위의 모든 것을 던질 때</td>
<td>예외 필터, <code>IExceptionHandler</code></td>
</tr>
</tbody></table>
<p>필터, 가드, 인터셉터, 파이프 및 예외 필터는 핸들러, 컨트롤러 또는 전체 애플리케이션에 <code>@UseGuards()</code>, <code>@UseInterceptors()</code>, <code>@UsePipes()</code> 및 <code>@UseFilters()</code>, 또는 <code>APP_GUARD</code>, <code>APP_INTERCEPTOR</code>, <code>APP_PIPE</code> 및 <code>APP_FILTER</code> 프로바이더와 함께 포함됩니다. 전체 주문에 대한 요청 수명주기를 참조하십시오. <a href="#/faq/request-lifecycle">↗ 요청 생명주기</a></p>
<p>긴 각 요청이 걸린지, <code>IAsyncActionFilter</code>의 반대를 기록하는 상호 합의자:</p>
<pre data-lang='typescript title="common/timing.interceptor"'><code>import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(TimingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;unknown&gt; {
    const started = performance.now();
    const handler = \`\${context.getClass().name}.\${context.getHandler().name}\`;
    return next
      .handle()
      .pipe(tap(() =&gt; this.logger.log(\`\${handler} took \${Math.round(performance.now() - started)} ms\`)));
  }
}</code></pre>
<p><code>next.handle()</code>은 <code>await next()</code>의 역할을 합니다. 이 핸들러의 결과의 RxJS <code>Observable</code>를 반환하면, 이는 클라이언트에 도달하기 전에 <a href="#/interceptors">인터셉터</a>가 변환될 수 있습니다. Interceptors를 참조하십시오.</p>
<h3 id="exception-filters-and-problem-details">예외 필터와 문제 세부 사항</h3>
<p><code>IExceptionHandler</code>는 도메인 예외를 문제 세부 사항으로 바꾸는:</p>
<pre data-lang="csharp"><code>// OrderNotFoundHandler.cs
public class OrderNotFoundHandler : IExceptionHandler
{
    public async ValueTask&lt;bool&gt; TryHandleAsync(HttpContext context, Exception exception, CancellationToken ct)
    {
        if (exception is not OrderNotFoundException) return false;
        context.Response.StatusCode = StatusCodes.Status404NotFound;
        await context.Response.WriteAsJsonAsync(
            new ProblemDetails { Status = 404, Title = "Not Found", Detail = exception.Message }, ct);
        return true;
    }
}</code></pre>
<p>Nest에서 예외 필터입니다. <code>@Catch()</code>은 예외 클래스를 사용하여 핸들링을 갖습니다. 그래서 입력 할 수 없습니다.</p>
<pre data-lang='typescript title="common/order-not-found.filter"'><code>import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { OrderNotFoundError } from '../orders/order-not-found.error.js';

@Catch(OrderNotFoundError)
export class OrderNotFoundFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: OrderNotFoundError, host: ArgumentsHost) {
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
<p>root 모듈의 <code>APP_FILTER</code> 프로바이더로 전체 애플리케이션을 등록하여 다른 프로바이더를 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>providers: [{ provide: APP_FILTER, useClass: OrderNotFoundFilter }],</code></pre>
<p><code>HttpException</code>과 <code>NotFoundException</code> 및 <code>ConflictException</code>와 같은 하위 클래스는 예외 Nest가 자신의 상태와 응답으로 전환됩니다. 다른 예외는 <code>500</code>이됩니다. <a href="#/exception-filters">예외 필터</a>를 참조하십시오.</p>
<h2 id="authentication-and-authorization">인증 및 인가</h2>
<p><code>@nestjs/authentication</code>을 사용하면 각 경로는 서명된 사용자를 순간부터 모듈이 등록되어, 인증된 사용자를 필요로 하는 가을 정책과 같이 등록해야 합니다. 인증 핸들러의 대응 프로바이더인 자격 증명 프로바이더는 세션 쿠키, 곰버 토큰 또는 API 키 및 로드 사용자를 읽습니다. <code>@Public()</code>는 <code>[AllowAnonymous]</code>와 <code>@CurrentUser()</code> 같은 경로가 사용자를 주입하고 컨트롤러가 <code>User</code>를 읽을 수있는 경로를 엽니다.</p>
<pre data-lang="csharp"><code>// MeController.cs
[ApiController]
[Authorize]
[Route("me")]
public class MeController : ControllerBase
{
    [HttpGet]
    public IActionResult Me() =&gt; Ok(new { Id = User.FindFirstValue(ClaimTypes.NameIdentifier) });
}</code></pre>
<pre data-lang='typescript title="users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from './user.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>사용자는 <code>ClaimsPrincipal</code>보다는 코드를 로드한 자체 객체입니다. 패키지는 ASP.NET Core Identity와 그 엔드포인트가 얼마나 많은 것을 포함합니다: 해시된 암호, 서버 측 세션, 이메일 검증 및 암호 재설정 링크, TOTP 2단계 <a href="#/security/authentication">인증</a>, OpenID Connect Sign-in, Access 및 새로 고침 토큰 및 API 키와 함께 서명 및 서명합니다. 문서화 인터페이스에 대해 작성한 저장소를 통해 데이터베이스에 state를 유지하므로 Entity Framework schema를 통해 보다. 인증 참조.</p>
<p><code>@nestjs/authorization</code>은 정책의 권한 정책 및 요구 사항 취급자를 대체합니다. 사용자가 무언가를 할 수 있는지 결정하는 클래스는 해당 루트에 대해 확인했습니다. 기본적으로 가드 덴니, 그래서 체크가 닫지 않은 경로:</p>
<pre data-lang="csharp"><code>// ProductsController.cs
[HttpPost]
[Authorize(Policy = "Staff")]
public Task&lt;Product&gt; Create(CreateProductRequest request) =&gt; _productsService.CreateAsync(request);</code></pre>
<pre data-lang='typescript title="products/product.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class ProductPolicy {
  create(user: User | null) {
    return !!user?.roles.includes('staff');
  }
}</code></pre>
<pre data-lang='typescript title="products/products.controller"'><code>@Post()
@Can(ProductPolicy, 'create')
create(@Body() dto: CreateProductDto) {
  return this.productsService.create(dto);
}</code></pre>
<p>자원 기반 권한 부여, 이는 ASP.NET 코어 I<a href="#/security/authorization">Authorization</a>Service.AuthorizeAsync(User, resource, policy), 같은 방법을 작동: <code>AuthorizationService</code>를 주입하고 <code>authorize()</code>를 정책, 능력, 사용자 및 기록과 함께 호출. 인증 받기</p>
<h2 id="configuration-and-options">구성과 옵션</h2>
<p>ASP.NET Core는 <code>appsettings.Production.json</code>, 환경변수와 같은 환경 당 파일 <code>appsettings.json</code>을 읽습니다. <code>@nestjs/config</code>는 <code>.env</code> 파일과 환경 변수를 읽고, 파일에 승리 환경과, 그리고 <code>ValidateOnStart()</code>와 같은 시작에서 그들을 검증:</p>
<pre data-lang="json"><code>{
  "Orders": {
    "PageSize": 20,
    "PaymentsUrl": "https://payments.example.com"
  }
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';
import ordersConfig from './orders/orders.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [\`.env.\${process.env.NODE_ENV ?? 'development'}\`, '.env'],
      validationSchema: z.object({
        ORDERS_PAGE_SIZE: z.coerce.number().int().positive().default(20),
        PAYMENTS_URL: z.url(),
      }),
      load: [ordersConfig],
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>envFilePath</code>의 여러 파일과, 변수의 승리를 정의하는 첫 번째 하나, 그래서 <code>.env.production</code>는 <code>.env</code>를 <code>appsettings.Production.json</code>의 overrides <code>appsettings.json</code>. <code>NODE_ENV</code>는 <code>ASPNETCORE_ENVIRONMENT</code>의 역할을합니다. 사용자 비밀로, 최상의 파일들을 유지하세요.</p>
<p><code>IConfiguration["Orders:PageSize"]</code>은 <code>ConfigService.get()</code> 또는 <code>getOrThrow()</code>가 필요한 값입니다. 설정의 유형 그룹을 위해 <code>IOptions&lt;OrdersOptions&gt;</code>, <code>registerAs()</code>의 반대는 네임스페이스를 선언하고 <code>ConfigType</code> 유형이 주입되는 곳을 선언합니다.</p>
<pre data-lang='typescript title="orders/orders.config"'><code>import { registerAs } from '@nestjs/config';

export default registerAs('orders', () =&gt; ({
  pageSize: Number(process.env.ORDERS_PAGE_SIZE ?? 20),
  paymentsUrl: process.env.PAYMENTS_URL!,
}));</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import ordersConfig from './orders.config.js';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ordersConfig.KEY)
    private readonly config: ConfigType&lt;typeof ordersConfig&gt;,
  ) {}
}</code></pre>
<p>구성 보기. <a href="#/application/configuration">↗ 설정</a></p>
<h2 id="data-access">데이터 접근</h2>
<p>Entity Framework Core의 엔티티티 맵은 <code>@nestjs/typeorm</code>을 통해 TypeORM에 직접 매핑합니다. 엔티티티티는 장식된 클래스이며 모듈은 저장소를 등록합니다.</p>
<pre data-lang="csharp"><code>// Order.cs
public class Order
{
    public Guid Id { get; set; }
    public required string CustomerId { get; set; }
    public OrderStatus Status { get; set; }
}</code></pre>
<pre data-lang='typescript title="orders/order.entity"'><code>import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  customerId: string;

  @Column({ type: 'varchar', default: 'pending' })
  status: 'pending' | 'paid' | 'shipped';
}</code></pre>
<pre data-lang='typescript title="orders/orders.module"'><code>@Module({
  imports: [TypeOrmModule.forFeature([Order])],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity.js';

@Injectable()
export class OrdersService {
  constructor(@InjectRepository(Order) private readonly orders: Repository&lt;Order&gt;) {}

  findPending(customerId: string) {
    return this.orders.findBy({ customerId, status: 'pending' });
  }
}</code></pre>
<p><code>DbContext</code>과 LINQ가 없습니다. 엔티티티의 저장소는 <code>DbSet&lt;T&gt;</code>의 자리가 걸립니다. 쿼리 빌더를 통해 또는 쿼리 빌더를 수행하거나, 트랙 변경을 플러시 <code>SaveChanges()</code>가 없습니다. <code>save()</code>, <code>insert()</code> 및 <code>update()</code>는 호출 할 때 작성합니다. <code>@InjectRepository(Order)</code>은 일반 유형의 인수가 실행 시간에 존재하지 않기 때문에 엔티티티티를 이름을 붙입니다. 그래서 Nest는 <code>Repository&lt;Order&gt;</code>에서 <code>Repository&lt;Customer&gt;</code>에서 혼자 타입으로 말할 수 없습니다.</p>
<p>거래는 콜백 내부의 쿼리를 실행하고 콜백이 해결하고 롤을 다시 때, var transaction = ... 블록을 사용하여 <code>CommitAsync()</code>을 사용하여 던져 :</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(private readonly dataSource: DataSource) {}, from 'typeorm'
async place(dto: CreateOrderDto) {
  return this.dataSource.transaction(async (manager) =&gt; {
    const order = await manager.save(Order, { customerId: dto.customerId });
    await manager.insert(OrderItem, dto.items.map((item) =&gt; ({ ...item, orderId: order.id })));
    return order;
  });
}</code></pre>
<p>기본적으로 SQL을 입력한 경우, 드리즐은 다른 첫 번째 파티 옵션입니다. <a href="#/data/prisma">Prisma</a>, <a href="#/data/mikroorm">MikroORM</a>, 작업 및 정체성 맵의 단위는 EF Core의 변경 추적 및 <a href="#/data/mongodb">Mongoose</a> 작업에 가장 가깝습니다. <code>dotnet ef migrations</code>은 ORM의 자체 마이그레이션 도구가됩니다. <a href="#/data/overview">데이터</a> 보기 <a href="#/data/drizzle">↗ Drizzle</a></p>
<h2 id="background-work">배경 작업</h2>
<p>A <code>BackgroundService</code>은 웹 서버와 함께 실행됩니다. Nest는 세 가지 도구와 함께 사용됩니다.</p>
<ul>
<li><strong>시작 및 종료 작업.</strong> 프로바이더는 <code>onApplicationBootstrap()</code>와 <code>onApplicationShutdown()</code>, <code>StartAsync()</code> 및 <code>StopAsync()</code>의 대응을 구현합니다. Nest는 <code>SIGTERM</code>에서 차단된 후 앱.enableShutdownHooks()를 호출한 후, .NET 호스트가 기본으로 호스팅된 서비스를 중지합니다. Lifecycle 이벤트를 참조하십시오. <a href="#/fundamentals/lifecycle-events">↗ 생명주기 이벤트</a></li>
<li>타이머에 일. <code>@Cron()</code>, <code>@Interval()</code> 및 <code>@Timeout()</code> <code>@nestjs/schedule</code>에서 <code>PeriodicTimer</code>와 루프를 교체하고 Hangfire 또는 석영.NET의 재발 작업.</li>
<li>요청으로 작업. <code>@nestjs/bullmq</code>은 작업이 소비하는 큐에 작업을 넣어, retries와 지연, Hangfire의 배경 작업으로.</li>
</ul>
<pre data-lang="csharp"><code>// InvoiceExportService.cs
public class InvoiceExportService : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(1));
        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            // ...
        }
    }
}</code></pre>
<pre data-lang='typescript title="invoices/invoice.jobs"'><code>import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class InvoiceJobs {
  @Cron(CronExpression.EVERY_HOUR)
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>모든 인스턴스에서 일정한 작업이 실행됩니다. 한 인스턴스에서만 실행하려면 <code>@OnOneInstance()</code>을 <code>@nestjs/locks</code>로 추가하십시오. <a href="#/application/task-scheduling">작업 스케줄링</a>, <a href="#/application/queues">큐</a> 및 <a href="#/reliability/locks">분산 잠금</a>을 참조하십시오.</p>
<p>처리 이벤트에서, 역할 MediatR 알림 종종 플레이, <code>@nestjs/event-emitter</code>에서 와서, <code>EventEmitter2.emit()</code> 및 <code>@OnEvent()</code>. MediatR의 스타일에 명령과 쿼리를 들어, <a href="#/recipes/cqrs">CQRS</a>를 참조하십시오.</p>
<h2 id="calling-other-services">다른 서비스 호출하기</h2>
<p><code>IHttpClientFactory</code> 및 Typed 클라이언트는 <code>@nestjs/http-client</code>에서 <code>HttpClient</code>가 되고, Node의 <code>fetch</code>에 내장되어, 기본 URL, 타임아웃, retries 및 모듈당 등록된 클라이언트로 이름을 붙였습니다. 폴리의 운동, retries, 회로 차단기 및 벌크헤드는 <code>@nestjs/resilience</code>에서 데코레이터됩니다. <a href="#/application/http-client">HTTP 클라이언트</a>와 탄력을 참조하십시오. <a href="#/reliability/resilience">↗ 복원력</a></p>
<h2 id="health-checks-and-observability">상태 검사와 관측 가능성</h2>
<p><code>AddHealthChecks()</code> 및 <code>MapHealthChecks()</code>는 <code>@nestjs/terminus</code>를 사용하는 컨트롤러로 데이터베이스, HTTP 의존성, 디스크 및 메모리에 대한 지표가 있습니다.</p>
<pre data-lang='typescript title="health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { HealthCheck, HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';

@Public()
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.db.pingCheck('database')]);
  }
}</code></pre>
<p><code>@Public()</code>은 <code>@nestjs/authentication</code>에서만 필요하며, 모든 루트를 기본적으로 닫습니다. Health Check를 참조하십시오. <a href="#/reliability/terminus">↗ 상태 검사</a></p>
<p>I<a href="#/application/logger">Logger</a>&lt;OrdersService&gt;은 <code>new Logger(OrdersService.name)</code>, <code>ConsoleLogger</code>가 <code>json</code> 옵션으로 구성된 JSON 로그를 작성합니다. Logger를 참조하십시오. 실행 애플리케이션의 추적, 오류 및 미터에 대한 역할 응용 통찰력은 많은 ASP.NET 코어 애플리케이션에 대한 재생, <a href="#/observability/overview">NestJS Observe</a>를 참조하십시오.</p>
<h2 id="openapi">OpenAPI</h2>
<p>Swashbuckle, NSwag 및 <code>Microsoft.AspNetCore.OpenApi</code>는 컨트롤러와 DTO에서 문서를 빌드하고 Swagger UI를 제공합니다 <code>@nestjs/swagger</code>가되었습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder().setTitle('Orders API').setVersion('1.0').build();
SwaggerModule.setup('api', app, () =&gt; SwaggerModule.createDocument(app, config));</code></pre>
<p>Swagger UI는 <code>/api</code>에서 그 때입니다. CLI 플러그인은 C# 컴파일러가 Swashbuckle을 반사하여 유형의 Swashbuckle이 제공하는 것처럼 빌드 시간에 TypeScript 소스에서 속성 유형과 옵션성을 읽습니다. 그래서 DTOs는 모든 필드에 <code>@ApiProperty()</code>가 필요하지 않습니다. Zod 및 기타 표준 Schema 스키마는 문서도 설명합니다. <a href="#/openapi/introduction">OpenAPI</a>를 참조하십시오. <a href="#/openapi/cli-plugin">↗ CLI plugin</a></p>
<h2 id="testing">테스트</h2>
<p><code>WebApplicationFactory&lt;Program&gt;</code>은 테스트 모듈이 되고 <code>HttpClient</code>는 <a href="https://github.com/ladjs/supertest">Supertest</a>가 됩니다. <code>AppModule</code>를 가져 오는 테스트 모듈은 전체 애플리케이션을 시작하고 <code>overrideProvider()</code>는 <code>ConfigureTestServices()</code>가 다음과 같이 제공함을 대체합니다.</p>
<pre data-lang="csharp"><code>// OrdersTests.cs
public class OrdersTests(WebApplicationFactory&lt;Program&gt; factory) : IClassFixture&lt;WebApplicationFactory&lt;Program&gt;&gt;
{
    [Fact]
    public async Task ReturnsAnOrder()
    {
        var client = factory.WithWebHostBuilder(builder =&gt; builder.ConfigureTestServices(services =&gt;
            services.AddSingleton&lt;IOrdersService&gt;(new FakeOrdersService()))).CreateClient();

        var order = await client.GetFromJsonAsync&lt;Order&gt;("/orders/42");
        Assert.Equal("42", order!.Id);
    }
}</code></pre>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(OrdersService)
  .useValue(new FakeOrdersService())
  .compile();</code></pre>
<p>테스트 모듈은 테스트 요구 사항을 완료 할 수 있습니다. 아래 테스트는 실제의 장소에 가짜 서비스와 함께 컨트롤러 만 생성하므로 데이터베이스가 필요하지 않습니다.</p>
<pre data-lang='typescript title="src/orders/orders.controller.spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () =&gt; {
  let app: INestApplication;
  const ordersService = { findOne: vi.fn() };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [{ provide: OrdersService, useValue: ordersService }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('returns an order', async () =&gt; {
    ordersService.findOne.mockResolvedValue({ id: '42', customerId: 'c-1', status: 'pending' });
    const response = await request(app.getHttpServer()).get('/orders/42').expect(200);
    expect(response.body.id).toBe('42');
  });
});</code></pre>
<p>새로운 프로젝트는 <a href="#/fundamentals/testing">테스트</a> 러너로 <a href="https://vitest.dev/">Vitest</a>를 사용, xUnit와 Moq의 장소에. Unit Test는 <code>new</code>을 사용하여 테스트 하에서 클래스를 생성 하 고 마케팅을 전달할 수 있습니다. 테스트 보기</p>
<h2 id="whats-different">두 환경의 차이점</h2>
<p>지금까지 살펴본 대응 관계는 애플리케이션 구조에 관한 것입니다. 다음은 실제 코드 작성에 영향을 주는 차이점입니다.</p>
<p><strong>1개의 실, 사건 반복, 실 수영장 없음.</strong> <code>async</code>과 <code>await</code>는 TypeScript와 C#과 동일하며, I/O는 동일한 방식으로 작동합니다. 요청이 데이터베이스를 기다리고 있지만 다른 사람이 실행됩니다. 차이점은 코드가 실행되는 것입니다. ASP.NET 핵심은 나사 수영장에 continuations를 계획합니다, 그래서 1개의 요구에 있는 CPU-바운드 일은 1개의 실을 가지고 갑니다. Node.js는 하나의 스레드에서 모든 JavaScript를 실행하므로 커handler에서 CPU-heavy 작업이 큰 파일 또는 긴 동기 루프를 해시하고 프로세스의 다른 요청에 배치합니다. <code>Task.Run()</code>는 다른 곳에서 밀어 넣지 않습니다. 큐 또는 작업자 스레드로 이동하고 여러 코어를 사용하도록 여러 프로세스 또는 컨테이너를 실행합니다. <code>SynchronizationContext</code> 및 <code>ConfigureAwait(false)</code>가 없습니다. <a href="#/application/queues">↗ queue</a></p>
<p>기본적으로 <code>CancellationToken</code>이 없습니다. ASP.NET 코어는 <code>HttpContext.RequestAborted</code>를 <code>CancellationToken</code> 매개 변수에 바인딩합니다. Nest 핸들러는 아무도 묻지 않는 취소 신호를 가져옵니다. JavaScript 카운터는 <code>AbortSignal</code>: <code>@Signal()</code>는 <a href="#/reliability/resilience">@nestjs/resilience</a>에서 경로의 시간 예산이 실행될 때 낙관한 것을 주입합니다, <code>@SseSignal()</code>는 서버 상태 사건 시내를 위해 하나, 및 <a href="#/application/http-client">HTTP 클라이언트</a> 및 <code>fetch()</code>는 그것을 받아들입니다. <a href="#/http/server-sent-events">↗ 서버 전송 이벤트(SSE)</a></p>
<p><strong>의존성 주입은 decorator metadata에 달합니다.</strong> TypeScript 컴파일러는 구조체 매개변수 유형의 장식 클래스(<code>emitDecoratorMetadata</code>)을 기록하고, Nest는 애플리케이션이 시작될 때 읽어줍니다. 인터페이스와 일반적인 유형 인수는 컴파일을 살아 있지 않습니다. 왜 주입은 클래스, 요약 클래스 또는 토큰을 사용하고, 왜 저장소는 <code>@InjectRepository(Order)</code>로 주입되어 일반 유형보다는.</p>
<p><strong>Types는 컴파일 시간 체크입니다.</strong> System.Text.Json은 타입의 동작 선언을 생성하고 모델의 바인딩을 검증합니다. Nest에서 요청 몸은 일반 JSON이며 유효성 검사만 가능하며 변환합니다. 동일한 프로세스 경계를 교차하는 모든 것에 적용 : 데이터베이스 행, 큐 메시지, 다른 서비스의 응답. <a href="#/application/validation">↗ validation pipe</a></p>
<p><strong>Decorators는 기능입니다.</strong> C# 속성은 반사에 의해 프레임워크가 읽는 수동 메타 데이터입니다. TypeScript decorator는 클래스가 정의될 때 실행되는 함수이며, Nest의 데코레이터는 나중에 메타데이터를 기록하는 데 사용됩니다. Nest는 TypeScript의 <code>experimentalDecorators</code>을 사용하여 생성된 프로젝트가 당신을 위해 활성화합니다.</p>
<p><strong>번호는 두 배입니다.</strong> JavaScript의 <code>number</code>은 64 비트 플로트이며 <code>decimal</code>는 없습니다. integer 센트에 돈을 유지하거나 <code>decimal</code> 라이브러리 및 데이터베이스의 <code>numeric</code> 유형을 사용하여 대부분의 드라이버가 문자열로 돌아갑니다.</p>
<p><strong>ES 모듈과 npm.</strong> Nest 12 패키지는 ES 모듈이며, 컴파일된 파일의 이름이기 때문에 <code>.js</code> 확장을 가진 ESM 가져오기 로컬 파일로 생성된 프로젝트는 <code>.ts</code> 파일에서 컴파일된 파일의 이름을 갖기 때문입니다. npm과 <code>package.json</code>는 NuGet와 <code>.csproj</code>, <code>tsc</code> 또는 <a href="#/recipes/swc">SWC</a>의 위치를 C# 컴파일러의 배치로 가져와 빌드 출력은 Node<code>.js</code>에서 실행되는 일반 JavaScript입니다. <a href="#/migration-guide#esm-packages">ESM 패키지</a>를 참조하십시오.</p>
`,
  en: `<p>Nest is built on the ideas an ASP.NET Core developer already works with: a dependency injection container with lifetimes, constructor injection, attribute-routed controllers, a request pipeline of middleware and filters, and typed options. Validation, authentication, authorization, configuration, background jobs, health checks and OpenAPI come from first-party packages. What changes is the language, TypeScript, and the runtime, Node.js.</p>
<p>This page maps ASP.NET Core concepts to their Nest equivalents, with short code side by side. It ends with <a href="#/migrating/aspnet-core#whats-different">what's different</a>, which matters more than the syntax.</p>
<h2 id="at-a-glance">At a glance</h2>
<table>
<thead>
<tr>
<th>ASP.NET Core</th>
<th>Nest</th>
<th>Read more</th>
</tr>
</thead>
<tbody><tr>
<td><code>Program.cs</code>, <code>WebApplication.CreateBuilder()</code></td>
<td><code>main.ts</code>, <code>NestFactory.create()</code></td>
<td><a href="#/first-steps">First steps</a></td>
</tr>
<tr>
<td><code>builder.Services.AddScoped&lt;T&gt;()</code> and the other registrations</td>
<td><code>@Injectable()</code> classes, listed in a module's <code>providers</code></td>
<td><a href="#/providers">Providers</a></td>
</tr>
<tr>
<td>Service lifetimes: singleton, scoped, transient</td>
<td>Injection scopes: <code>DEFAULT</code>, <code>REQUEST</code>, <code>TRANSIENT</code></td>
<td><a href="#/fundamentals/injection-scopes">Injection scopes</a></td>
</tr>
<tr>
<td><code>AddXyz()</code> extension methods from a library</td>
<td>Dynamic modules, such as <code>ConfigModule.forRoot()</code></td>
<td><a href="#/fundamentals/dynamic-modules">Dynamic modules</a></td>
</tr>
<tr>
<td><code>[ApiController]</code>, <code>[Route]</code>, <code>[HttpGet]</code>, <code>[FromBody]</code></td>
<td><code>@Controller()</code>, <code>@Get()</code>, <code>@Body()</code></td>
<td><a href="#/controllers">Controllers</a></td>
</tr>
<tr>
<td>Minimal APIs</td>
<td>A one-file project with <code>nest new --minimal</code></td>
<td><a href="#/cli/usages#one-file-projects">One-file projects</a></td>
</tr>
<tr>
<td>Model binding and validation, Data Annotations, FluentValidation</td>
<td>Pipes, with class-validator DTOs or a Standard Schema such as Zod</td>
<td><a href="#/application/validation">Validation</a></td>
</tr>
<tr>
<td>Middleware (<code>app.Use()</code>)</td>
<td>Middleware</td>
<td><a href="#/middleware">Middleware</a></td>
</tr>
<tr>
<td>Authorization filters, <code>[Authorize]</code></td>
<td>Guards</td>
<td><a href="#/guards">Guards</a></td>
</tr>
<tr>
<td>Action filters, result filters, endpoint filters</td>
<td>Interceptors</td>
<td><a href="#/interceptors">Interceptors</a></td>
</tr>
<tr>
<td>Exception filters, <code>UseExceptionHandler()</code>, <code>IExceptionHandler</code></td>
<td>Exception filters</td>
<td><a href="#/exception-filters">Exception filters</a></td>
</tr>
<tr>
<td>Authentication handlers, ASP.NET Core Identity</td>
<td><code>@nestjs/authentication</code></td>
<td><a href="#/security/authentication">Authentication</a></td>
</tr>
<tr>
<td>Authorization policies, <code>IAuthorizationService</code></td>
<td><code>@nestjs/authorization</code></td>
<td><a href="#/security/authorization">Authorization</a></td>
</tr>
<tr>
<td><code>appsettings.json</code>, <code>IConfiguration</code>, <code>IOptions&lt;T&gt;</code></td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">Configuration</a></td>
</tr>
<tr>
<td>Entity Framework Core</td>
<td><code>@nestjs/typeorm</code>, <code>@nestjs/drizzle</code> and other ORMs</td>
<td><a href="#/data/overview">Data</a></td>
</tr>
<tr>
<td><code>IHostedService</code>, <code>BackgroundService</code></td>
<td>Lifecycle hooks, <code>@nestjs/schedule</code> and <code>@nestjs/bullmq</code></td>
<td><a href="#/application/task-scheduling">Task scheduling</a>, <a href="#/application/queues">Queues</a></td>
</tr>
<tr>
<td><code>IHttpClientFactory</code>, typed clients</td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP client</a></td>
</tr>
<tr>
<td>Polly</td>
<td><code>@nestjs/resilience</code></td>
<td><a href="#/reliability/resilience">Resilience</a></td>
</tr>
<tr>
<td>Health checks (<code>AddHealthChecks()</code>, <code>MapHealthChecks()</code>)</td>
<td><code>@nestjs/terminus</code></td>
<td><a href="#/reliability/terminus">Health checks</a></td>
</tr>
<tr>
<td>Swashbuckle, NSwag, <code>Microsoft.AspNetCore.OpenApi</code></td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td><code>ILogger&lt;T&gt;</code></td>
<td><code>Logger</code> from <code>@nestjs/common</code></td>
<td><a href="#/application/logger">Logger</a></td>
</tr>
<tr>
<td><code>WebApplicationFactory&lt;T&gt;</code>, xUnit</td>
<td><code>@nestjs/testing</code>, Supertest and Vitest</td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
<tr>
<td>SignalR</td>
<td>Gateways, with Socket.IO or <code>ws</code></td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
<tr>
<td>gRPC services, MassTransit</td>
<td><code>@nestjs/microservices</code></td>
<td><a href="#/microservices/basics">Microservices</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">Start a project</h2>
<p><code>dotnet new webapi</code> generates a project with a <code>Program.cs</code>. The Nest CLI does the same:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api</code></pre>
<p>In ASP.NET Core, <code>Program.cs</code> registers services and builds the pipeline:</p>
<pre data-lang="csharp"><code>// Program.cs
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddScoped&lt;IOrdersService, OrdersService&gt;();

var app = builder.Build();
app.MapControllers();
app.Run();</code></pre>
<p>In Nest, services are registered in <strong>modules</strong>, and <code>main.ts</code> creates the application from the root module:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>npm run start:dev</code> starts the application and restarts it when a file changes, like <code>dotnet watch</code>. <code>nest generate</code> (or <code>nest g</code>) adds a module, controller or service with its test file, and <code>nest g resource orders</code> generates the whole CRUD slice. See <a href="#/cli/usages">CLI usages</a>.</p>
<h2 id="registering-services">Registering services</h2>
<p>ASP.NET Core registers services on <code>builder.Services</code>. Nest registers <strong>providers</strong> in a module. A provider is a class decorated with <code>@Injectable()</code>, and it receives its dependencies through the constructor, as in ASP.NET Core:</p>
<pre data-lang="csharp"><code>// OrdersService.cs
public class OrdersService : IOrdersService
{
    private readonly OrdersRepository _ordersRepository;

    public OrdersService(OrdersRepository ordersRepository)
    {
        _ordersRepository = ordersRepository;
    }
}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}
}</code></pre>
<p><code>private readonly</code> in the constructor declares and assigns the field in one step, like a C# primary constructor.</p>
<pre data-lang='typescript title="orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersRepository } from './orders.repository.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>ASP.NET Core has one service collection for the whole application. Nest modules are also a boundary: a provider is visible only inside its own module, unless the module lists it in <code>exports</code> and another module adds the module to its <code>imports</code>. A feature's module is the place where an ASP.NET Core project would put an <code>AddOrders()</code> extension method, except that what it doesn't export stays private. See <a href="#/modules">Modules</a>.</p>
<p>When a dependency can't be resolved, the application fails at startup with an error that names the class, the missing dependency and the module.</p>
<h3 id="interfaces-and-keyed-services">Interfaces and keyed services</h3>
<p><code>AddScoped&lt;IOrdersService, OrdersService&gt;()</code> registers a class for an interface. TypeScript interfaces are erased during compilation, so Nest can't see them at runtime. Use an <strong>abstract class</strong> as the contract instead. It exists at runtime, so it works as the injection token:</p>
<pre data-lang='typescript title="payments/payment-gateway.ts"'><code>export abstract class PaymentGateway {
  abstract charge(orderId: string, amountInCents: number): Promise&lt;void&gt;;
}</code></pre>
<pre data-lang='typescript title="payments/payments.module"'><code>import { Module } from '@nestjs/common';
import { PaymentGateway } from './payment-gateway.js';
import { StripePaymentGateway } from './stripe-payment-gateway.js';

@Module({
  providers: [{ provide: PaymentGateway, useClass: StripePaymentGateway }],
  exports: [PaymentGateway],
})
export class PaymentsModule {}</code></pre>
<p>A class that needs it declares <code>private readonly paymentGateway: PaymentGateway</code> in its constructor. Keyed services, registered with <code>AddKeyedSingleton()</code> and injected with <code>[FromKeyedServices]</code>, become string or <code>Symbol</code> tokens injected with <code>@Inject()</code>. See <a href="#/fundamentals/custom-providers#interfaces-and-abstract-classes">Interfaces and abstract classes</a>.</p>
<h3 id="factories">Factories</h3>
<p>A registration that builds the instance itself, such as <code>AddSingleton(sp =&gt; new S3Client(...))</code>, becomes a <strong>factory provider</strong>. <code>inject</code> lists the providers that are passed to the factory, in order:</p>
<pre data-lang='typescript title="storage/storage.module"'><code>import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client } from '@aws-sdk/client-s3';

@Module({
  providers: [
    {
      provide: S3Client,
      useFactory: (config: ConfigService) =&gt;
        new S3Client({ region: config.getOrThrow&lt;string&gt;('AWS_REGION') }),
      inject: [ConfigService],
    },
  ],
  exports: [S3Client],
})
export class StorageModule {}</code></pre>
<p>The factory can be <code>async</code>, and Nest waits for it before it creates the providers that depend on it. See <a href="#/fundamentals/custom-providers#factory-providers-usefactory">Factory providers</a>.</p>
<p>Libraries that ASP.NET Core registers with <code>AddXyz()</code> extension methods ship as <strong>dynamic modules</strong> in Nest, imported and configured in a module: <code>ConfigModule.forRoot()</code>, <code>TypeOrmModule.forRootAsync()</code>, <code>ScheduleModule.forRoot()</code>.</p>
<h2 id="lifetimes">Lifetimes</h2>
<table>
<thead>
<tr>
<th>ASP.NET Core</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td><code>AddSingleton()</code></td>
<td><code>Scope.DEFAULT</code>, which is the default</td>
</tr>
<tr>
<td><code>AddScoped()</code></td>
<td><code>Scope.REQUEST</code></td>
</tr>
<tr>
<td><code>AddTransient()</code></td>
<td><code>Scope.TRANSIENT</code>: a new instance for each class that injects it</td>
</tr>
</tbody></table>
<p>In ASP.NET Core you choose a lifetime for each service, and scoped is common, because a <code>DbContext</code> is scoped. In Nest, providers are <strong>singletons</strong> unless declared otherwise, and that's the right choice for almost all of them. ORM clients are singletons that hold a connection pool, so there's no per-request context to scope.</p>
<p>A request-scoped provider also behaves differently. ASP.NET Core's scope validation, on by default in the Development environment, rejects a scoped service injected into a singleton (a captive dependency). Nest instead makes the singleton request-scoped too, along with everything up to the controller, and creates the whole chain again for each request. When a provider needs something from the current request, such as the user or the tenant, read it from an <code>AsyncLocalStorage</code> store rather than making it request-scoped. <code>AsyncLocalStorage</code> flows through <code>await</code>s, as <code>AsyncLocal&lt;T&gt;</code> does in .NET, and plays the role of <code>IHttpContextAccessor</code>. See <a href="#/recipes/async-local-storage">Async local storage</a>.</p>
<h2 id="controllers">Controllers</h2>
<p>An ASP.NET Core controller:</p>
<pre data-lang="csharp"><code>// OrdersController.cs
[ApiController]
[Route("orders")]
public class OrdersController : ControllerBase
{
    private readonly IOrdersService _ordersService;

    public OrdersController(IOrdersService ordersService)
    {
        _ordersService = ordersService;
    }

    [HttpGet]
    public Task&lt;List&lt;Order&gt;&gt; FindAll([FromQuery] int page = 0) =&gt; _ordersService.FindAllAsync(page);

    [HttpGet("{id}")]
    public async Task&lt;ActionResult&lt;Order&gt;&gt; FindOne(string id)
    {
        var order = await _ordersService.FindOneAsync(id);
        return order is null ? NotFound() : order;
    }

    [HttpPost]
    public async Task&lt;ActionResult&lt;Order&gt;&gt; Create(CreateOrderRequest request)
    {
        var order = await _ordersService.CreateAsync(request);
        return CreatedAtAction(nameof(FindOne), new { id = order.Id }, order);
    }

    [HttpDelete("{id}")]
    public async Task&lt;IActionResult&gt; Remove(string id)
    {
        await _ordersService.RemoveAsync(id);
        return NoContent();
    }
}</code></pre>
<p>The same controller in Nest:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { CreateOrderDto } from './create-order.dto.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Query('page', new ParseIntPipe({ optional: true })) page = 0) {
    return this.ordersService.findAll(page);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const order = await this.ordersService.findOne(id);
    if (!order) {
      throw new NotFoundException();
    }
    return order;
  }

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    return this.ordersService.remove(id);
  }
}</code></pre>
<p>The differences:</p>
<ul>
<li>Route parameters are written <code>:id</code>, where ASP.NET Core wraps the name in braces.</li>
<li>Each parameter says where it comes from, with <code>@Body()</code>, <code>@Query()</code>, <code>@Param()</code> or <code>@Headers()</code>, as <code>[FromBody]</code> and <code>[FromQuery]</code> do. There are no binding source conventions.</li>
<li>A <code>POST</code> handler answers <code>201 Created</code> by default, and every other method <code>200 OK</code>. <code>@HttpCode()</code> changes it. There's no <code>CreatedAtAction()</code>: set a <code>Location</code> header with <code>@Header()</code> when you need one.</li>
<li>There's no <code>ActionResult&lt;T&gt;</code>. Return the body, and throw an exception for an error status, such as <code>throw new NotFoundException()</code>. See <a href="#/exception-filters#built-in-http-exceptions">Built-in HTTP exceptions</a>.</li>
<li>Handlers return a <code>Promise</code>, the counterpart of a <code>Task</code>, and Nest serializes the result as JSON with camelCase property names, because those are the names in your TypeScript code.</li>
</ul>
<p>The controller is listed in its module's <code>controllers</code>, which takes the place of <code>AddControllers()</code> and <code>MapControllers()</code>.</p>
<h3 id="minimal-apis">Minimal APIs</h3>
<p>Nest has no lambda-based route registration like <code>app.MapGet()</code>. The smallest Nest application is still a controller and a module, and <code>nest new orders-api --minimal</code> generates one in a single file, <code>src/main.ts</code>. It grows into the standard layout as you add modules. See <a href="#/cli/usages#one-file-projects">One-file projects</a>.</p>
<h2 id="validation">Validation</h2>
<p>With <code>[ApiController]</code>, an invalid model answers <code>400</code> before the action runs. Rules are Data Annotations on the request type:</p>
<pre data-lang="csharp"><code>// CreateOrderRequest.cs
public record CreateOrderRequest(
    [Required] string CustomerId,
    [Required, MinLength(1)] List&lt;OrderItem&gt; Items,
    [MaxLength(500)] string? Note);</code></pre>
<p>Nest validates with <strong>pipes</strong>. The closest match is <code>ValidationPipe</code> with a DTO class whose properties carry <a href="https://github.com/typestack/class-validator">class-validator</a> decorators:</p>
<pre data-lang='typescript title="orders/create-order.dto"'><code>import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsNotEmpty, IsOptional, IsString, MaxLength, ValidateNested } from 'class-validator';
import { OrderItemDto } from './order-item.dto.js';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() =&gt; OrderItemDto)
  items: OrderItemDto[];

  @IsOptional()
  @MaxLength(500)
  note?: string;
}</code></pre>
<p>Bind the pipe once for the whole application, which gives you what <code>[ApiController]</code> does for every action:</p>
<pre data-lang='typescript title="main.ts"'><code>app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));</code></pre>
<p><code>whitelist</code> drops properties the DTO doesn't declare, and <code>transform</code> turns the body into an instance of the DTO class.</p>
<p>If you validate with FluentValidation, rules that live in code rather than on properties, the closer match is a <a href="https://standardschema.dev/">Standard Schema</a> library such as Zod, where the parameter's type is inferred from the schema. Bind <code>StandardSchemaValidationPipe</code> globally, and pass the schema with the <code>schema</code> option of <code>@Body()</code>:</p>
<pre data-lang='typescript title="orders/create-order.schema"'><code>import { z } from 'zod';

export const createOrderSchema = z.object({
  customerId: z.string().min(1),
  items: z.array(z.object({ productId: z.string(), quantity: z.int().positive() })).min(1),
  note: z.string().max(500).optional(),
});

export type CreateOrderDto = z.infer&lt;typeof createOrderSchema&gt;;</code></pre>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Post()
create(@Body({ schema: createOrderSchema }) dto: CreateOrderDto) {
  return this.ordersService.create(dto);
}</code></pre>
<blockquote>
<p><strong>Warning</strong> TypeScript types don't exist at runtime, so a type annotation alone validates nothing. Without a validation pipe, <code>@Body() dto: CreateOrderDto</code> receives whatever JSON the client sent. Bind one of the pipes globally, as above.</p>
</blockquote>
<p>Both pipes answer an invalid body with a <code>400 Bad Request</code> whose body lists the failed rules as <code>message</code>, not with <code>ValidationProblemDetails</code>. To answer with problem details, write an exception filter, as below. See <a href="#/application/validation">Validation</a>.</p>
<h2 id="the-request-pipeline">The request pipeline</h2>
<p>ASP.NET Core has middleware and, for MVC, five kinds of filters. Nest has middleware and four kinds of components around a route handler, and runs them in this order:</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>Runs</th>
<th>ASP.NET Core counterpart</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">Middleware</a></td>
<td>Before routing, with the raw request and response</td>
<td>Middleware registered with <code>app.Use()</code></td>
</tr>
<tr>
<td><a href="#/guards">Guards</a></td>
<td>After routing, to decide whether the handler runs</td>
<td>Authorization filters, <code>[Authorize]</code></td>
</tr>
<tr>
<td><a href="#/interceptors">Interceptors</a></td>
<td>Around the handler, with access to its result</td>
<td>Action filters, result filters, endpoint filters</td>
</tr>
<tr>
<td><a href="#/pipes">Pipes</a></td>
<td>On each argument, before the handler</td>
<td>Model binding and validation</td>
</tr>
<tr>
<td><a href="#/exception-filters">Exception filters</a></td>
<td>When anything above throws</td>
<td>Exception filters, <code>IExceptionHandler</code></td>
</tr>
</tbody></table>
<p>Like filters, guards, interceptors, pipes and exception filters are bound to a handler, a controller or the whole application, with <code>@UseGuards()</code>, <code>@UseInterceptors()</code>, <code>@UsePipes()</code> and <code>@UseFilters()</code>, or as <code>APP_GUARD</code>, <code>APP_INTERCEPTOR</code>, <code>APP_PIPE</code> and <code>APP_FILTER</code> providers. See <a href="#/faq/request-lifecycle">Request lifecycle</a> for the full order.</p>
<p>An interceptor that logs how long each request took, the counterpart of an <code>IAsyncActionFilter</code>:</p>
<pre data-lang='typescript title="common/timing.interceptor"'><code>import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(TimingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;unknown&gt; {
    const started = performance.now();
    const handler = \`\${context.getClass().name}.\${context.getHandler().name}\`;
    return next
      .handle()
      .pipe(tap(() =&gt; this.logger.log(\`\${handler} took \${Math.round(performance.now() - started)} ms\`)));
  }
}</code></pre>
<p><code>next.handle()</code> plays the role of <code>await next()</code>. It returns an RxJS <code>Observable</code> of the handler's result, which the interceptor can transform before it reaches the client. See <a href="#/interceptors">Interceptors</a>.</p>
<h3 id="exception-filters-and-problem-details">Exception filters and problem details</h3>
<p>An <code>IExceptionHandler</code> that turns a domain exception into problem details:</p>
<pre data-lang="csharp"><code>// OrderNotFoundHandler.cs
public class OrderNotFoundHandler : IExceptionHandler
{
    public async ValueTask&lt;bool&gt; TryHandleAsync(HttpContext context, Exception exception, CancellationToken ct)
    {
        if (exception is not OrderNotFoundException) return false;
        context.Response.StatusCode = StatusCodes.Status404NotFound;
        await context.Response.WriteAsJsonAsync(
            new ProblemDetails { Status = 404, Title = "Not Found", Detail = exception.Message }, ct);
        return true;
    }
}</code></pre>
<p>In Nest, it's an <strong>exception filter</strong>. <code>@Catch()</code> names the exception classes it handles, so there's no type check to write:</p>
<pre data-lang='typescript title="common/order-not-found.filter"'><code>import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { OrderNotFoundError } from '../orders/order-not-found.error.js';

@Catch(OrderNotFoundError)
export class OrderNotFoundFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: OrderNotFoundError, host: ArgumentsHost) {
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
<p>Register it for the whole application as an <code>APP_FILTER</code> provider in the root module, which lets it inject other providers:</p>
<pre data-lang='typescript title="app.module.ts"'><code>providers: [{ provide: APP_FILTER, useClass: OrderNotFoundFilter }],</code></pre>
<p><code>HttpException</code> and its subclasses, such as <code>NotFoundException</code> and <code>ConflictException</code>, are the exceptions Nest turns into responses by itself, with their status. Any other exception becomes a <code>500</code>. See <a href="#/exception-filters">Exception filters</a>.</p>
<h2 id="authentication-and-authorization">Authentication and authorization</h2>
<p>With <code>@nestjs/authentication</code>, every route requires a signed-in user from the moment the module is registered, as with a fallback policy that requires an authenticated user. A credential provider, the counterpart of an authentication handler, reads a session cookie, a bearer token or an API key and loads the user. <code>@Public()</code> opens a route, like <code>[AllowAnonymous]</code>, and <code>@CurrentUser()</code> injects the user, where a controller would read <code>User</code>:</p>
<pre data-lang="csharp"><code>// MeController.cs
[ApiController]
[Authorize]
[Route("me")]
public class MeController : ControllerBase
{
    [HttpGet]
    public IActionResult Me() =&gt; Ok(new { Id = User.FindFirstValue(ClaimTypes.NameIdentifier) });
}</code></pre>
<pre data-lang='typescript title="users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from './user.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>The user is your own object, loaded by your code, rather than a <code>ClaimsPrincipal</code>. The package also covers much of what ASP.NET Core Identity and its endpoints do: sign-up and sign-in with hashed passwords, server-side sessions, email verification and password reset links, TOTP two-factor authentication, OpenID Connect sign-in, access and refresh tokens, and API keys. It keeps that state in your database through a store you write against documented interfaces, rather than through an Entity Framework schema. See <a href="#/security/authentication">Authentication</a>.</p>
<p><code>@nestjs/authorization</code> replaces authorization policies and requirement handlers with <strong>policies</strong>: classes whose methods decide whether a user may do something, type-checked against the routes that use them. Its guard denies by default, so a route that declares no check is closed:</p>
<pre data-lang="csharp"><code>// ProductsController.cs
[HttpPost]
[Authorize(Policy = "Staff")]
public Task&lt;Product&gt; Create(CreateProductRequest request) =&gt; _productsService.CreateAsync(request);</code></pre>
<pre data-lang='typescript title="products/product.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class ProductPolicy {
  create(user: User | null) {
    return !!user?.roles.includes('staff');
  }
}</code></pre>
<pre data-lang='typescript title="products/products.controller"'><code>@Post()
@Can(ProductPolicy, 'create')
create(@Body() dto: CreateProductDto) {
  return this.productsService.create(dto);
}</code></pre>
<p>Resource-based authorization, which ASP.NET Core does with <code>IAuthorizationService.AuthorizeAsync(User, resource, policy)</code>, works the same way: inject <code>AuthorizationService</code> and call <code>authorize()</code> with the policy, the ability, the user and the record. See <a href="#/security/authorization">Authorization</a>.</p>
<h2 id="configuration-and-options">Configuration and options</h2>
<p>ASP.NET Core reads <code>appsettings.json</code>, a file per environment such as <code>appsettings.Production.json</code>, and environment variables. <code>@nestjs/config</code> reads <code>.env</code> files and environment variables, with the environment winning over the files, and validates them at startup, like <code>ValidateOnStart()</code>:</p>
<pre data-lang="json"><code>{
  "Orders": {
    "PageSize": 20,
    "PaymentsUrl": "https://payments.example.com"
  }
}</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';
import ordersConfig from './orders/orders.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [\`.env.\${process.env.NODE_ENV ?? 'development'}\`, '.env'],
      validationSchema: z.object({
        ORDERS_PAGE_SIZE: z.coerce.number().int().positive().default(20),
        PAYMENTS_URL: z.url(),
      }),
      load: [ordersConfig],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>With several files in <code>envFilePath</code>, the first one that defines a variable wins, so <code>.env.production</code> overrides <code>.env</code>, as <code>appsettings.Production.json</code> overrides <code>appsettings.json</code>. <code>NODE_ENV</code> plays the role of <code>ASPNETCORE_ENVIRONMENT</code>. Keep secrets out of committed files, as you would with user secrets.</p>
<p><code>IConfiguration["Orders:PageSize"]</code> becomes <code>ConfigService.get()</code>, or <code>getOrThrow()</code> for a required value. For a typed group of settings, the counterpart of <code>IOptions&lt;OrdersOptions&gt;</code>, <code>registerAs()</code> declares a namespace, and <code>ConfigType</code> types it where it's injected:</p>
<pre data-lang='typescript title="orders/orders.config"'><code>import { registerAs } from '@nestjs/config';

export default registerAs('orders', () =&gt; ({
  pageSize: Number(process.env.ORDERS_PAGE_SIZE ?? 20),
  paymentsUrl: process.env.PAYMENTS_URL!,
}));</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import ordersConfig from './orders.config.js';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ordersConfig.KEY)
    private readonly config: ConfigType&lt;typeof ordersConfig&gt;,
  ) {}
}</code></pre>
<p>See <a href="#/application/configuration">Configuration</a>.</p>
<h2 id="data-access">Data access</h2>
<p>Entity Framework Core's entities map most directly to TypeORM, through <code>@nestjs/typeorm</code>. An entity is a decorated class, and the module registers a repository for it:</p>
<pre data-lang="csharp"><code>// Order.cs
public class Order
{
    public Guid Id { get; set; }
    public required string CustomerId { get; set; }
    public OrderStatus Status { get; set; }
}</code></pre>
<pre data-lang='typescript title="orders/order.entity"'><code>import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  customerId: string;

  @Column({ type: 'varchar', default: 'pending' })
  status: 'pending' | 'paid' | 'shipped';
}</code></pre>
<pre data-lang='typescript title="orders/orders.module"'><code>@Module({
  imports: [TypeOrmModule.forFeature([Order])],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity.js';

@Injectable()
export class OrdersService {
  constructor(@InjectRepository(Order) private readonly orders: Repository&lt;Order&gt;) {}

  findPending(customerId: string) {
    return this.orders.findBy({ customerId, status: 'pending' });
  }
}</code></pre>
<p>There's no <code>DbContext</code> and no LINQ. A repository per entity takes the place of a <code>DbSet&lt;T&gt;</code>, queries take an object of conditions or go through a query builder, and there's no <code>SaveChanges()</code> that flushes tracked changes: <code>save()</code>, <code>insert()</code> and <code>update()</code> write when you call them. <code>@InjectRepository(Order)</code> names the entity because generic type arguments don't exist at runtime, so Nest can't tell <code>Repository&lt;Order&gt;</code> from <code>Repository&lt;Customer&gt;</code> by the type alone.</p>
<p>A transaction runs its queries inside a callback, and commits when the callback resolves and rolls back when it throws, as a <code>using var transaction = ...</code> block with <code>CommitAsync()</code> would:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(private readonly dataSource: DataSource) {}, from 'typeorm'
async place(dto: CreateOrderDto) {
  return this.dataSource.transaction(async (manager) =&gt; {
    const order = await manager.save(Order, { customerId: dto.customerId });
    await manager.insert(OrderItem, dto.items.map((item) =&gt; ({ ...item, orderId: order.id })));
    return order;
  });
}</code></pre>
<p>If you'd rather write typed SQL with inferred result types, <a href="#/data/drizzle">Drizzle</a> is the other first-party option. <a href="#/data/prisma">Prisma</a>, <a href="#/data/mikroorm">MikroORM</a>, whose unit of work and identity map are the closest to EF Core's change tracking, and <a href="#/data/mongodb">Mongoose</a> work too. <code>dotnet ef migrations</code> becomes the ORM's own migration tool. See <a href="#/data/overview">Data</a>.</p>
<h2 id="background-work">Background work</h2>
<p>A <code>BackgroundService</code> runs alongside the web server. Nest covers its uses with three tools:</p>
<ul>
<li><strong>Work at startup and shutdown.</strong> A provider implements <code>onApplicationBootstrap()</code> and <code>onApplicationShutdown()</code>, the counterparts of <code>StartAsync()</code> and <code>StopAsync()</code>. Nest runs the shutdown hooks on <code>SIGTERM</code> only after you call <code>app.enableShutdownHooks()</code> in <code>main.ts</code>, where the .NET host stops hosted services by default. See <a href="#/fundamentals/lifecycle-events">Lifecycle events</a>.</li>
<li><strong>Work on a timer.</strong> <code>@Cron()</code>, <code>@Interval()</code> and <code>@Timeout()</code> from <code>@nestjs/schedule</code> replace a loop with a <code>PeriodicTimer</code>, and the recurring jobs of Hangfire or Quartz.NET.</li>
<li><strong>Work handed off by a request.</strong> <code>@nestjs/bullmq</code> puts jobs on a queue that workers consume, with retries and delays, as Hangfire's background jobs do.</li>
</ul>
<pre data-lang="csharp"><code>// InvoiceExportService.cs
public class InvoiceExportService : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(1));
        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            // ...
        }
    }
}</code></pre>
<pre data-lang='typescript title="invoices/invoice.jobs"'><code>import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class InvoiceJobs {
  @Cron(CronExpression.EVERY_HOUR)
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>A scheduled job runs on every instance of the application. To run it on one instance only, add <code>@OnOneInstance()</code> from <code>@nestjs/locks</code>. See <a href="#/application/task-scheduling">Task scheduling</a>, <a href="#/application/queues">Queues</a> and <a href="#/reliability/locks">Distributed locks</a>.</p>
<p>In-process events, the role MediatR notifications often play, come from <code>@nestjs/event-emitter</code>, with <code>EventEmitter2.emit()</code> and <code>@OnEvent()</code>. For commands and queries in MediatR's style, see <a href="#/recipes/cqrs">CQRS</a>.</p>
<h2 id="calling-other-services">Calling other services</h2>
<p><code>IHttpClientFactory</code> and typed clients become <code>HttpClient</code> from <code>@nestjs/http-client</code>, built on Node's <code>fetch</code>, with base URLs, timeouts, retries and named clients registered per module. Polly's timeouts, retries, circuit breakers and bulkheads become decorators from <code>@nestjs/resilience</code>. See <a href="#/application/http-client">HTTP client</a> and <a href="#/reliability/resilience">Resilience</a>.</p>
<h2 id="health-checks-and-observability">Health checks and observability</h2>
<p><code>AddHealthChecks()</code> and <code>MapHealthChecks()</code> become a controller that uses <code>@nestjs/terminus</code>, with indicators for databases, HTTP dependencies, disk and memory:</p>
<pre data-lang='typescript title="health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { HealthCheck, HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';

@Public()
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.db.pingCheck('database')]);
  }
}</code></pre>
<p><code>@Public()</code> is only needed with <code>@nestjs/authentication</code>, which closes every route by default. See <a href="#/reliability/terminus">Health checks</a>.</p>
<p><code>ILogger&lt;OrdersService&gt;</code> becomes <code>new Logger(OrdersService.name)</code>, and <code>ConsoleLogger</code> with the <code>json</code> option writes structured JSON logs. See <a href="#/application/logger">Logger</a>. For traces, errors and metrics of the running application, the role Application Insights plays for many ASP.NET Core applications, see <a href="#/observability/overview">NestJS Observe</a>.</p>
<h2 id="openapi">OpenAPI</h2>
<p>Swashbuckle, NSwag and <code>Microsoft.AspNetCore.OpenApi</code> become <code>@nestjs/swagger</code>, which builds the document from controllers and DTOs and serves Swagger UI:</p>
<pre data-lang='typescript title="main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder().setTitle('Orders API').setVersion('1.0').build();
SwaggerModule.setup('api', app, () =&gt; SwaggerModule.createDocument(app, config));</code></pre>
<p>Swagger UI is then at <code>/api</code>. The <a href="#/openapi/cli-plugin">CLI plugin</a> reads property types and optionality from the TypeScript source at build time, as the C# compiler gives Swashbuckle the types by reflection, so DTOs don't need an <code>@ApiProperty()</code> on every field. Zod and other Standard Schema schemas describe the document too. See <a href="#/openapi/introduction">OpenAPI</a>.</p>
<h2 id="testing">Testing</h2>
<p><code>WebApplicationFactory&lt;Program&gt;</code> becomes a testing module, and the <code>HttpClient</code> it creates becomes <a href="https://github.com/ladjs/supertest">Supertest</a>. A testing module that imports <code>AppModule</code> starts the whole application, and <code>overrideProvider()</code> replaces a provider in it, as <code>ConfigureTestServices()</code> does:</p>
<pre data-lang="csharp"><code>// OrdersTests.cs
public class OrdersTests(WebApplicationFactory&lt;Program&gt; factory) : IClassFixture&lt;WebApplicationFactory&lt;Program&gt;&gt;
{
    [Fact]
    public async Task ReturnsAnOrder()
    {
        var client = factory.WithWebHostBuilder(builder =&gt; builder.ConfigureTestServices(services =&gt;
            services.AddSingleton&lt;IOrdersService&gt;(new FakeOrdersService()))).CreateClient();

        var order = await client.GetFromJsonAsync&lt;Order&gt;("/orders/42");
        Assert.Equal("42", order!.Id);
    }
}</code></pre>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(OrdersService)
  .useValue(new FakeOrdersService())
  .compile();</code></pre>
<p>A testing module can also hold just the parts a test needs. The test below creates only the controller, with a fake service in place of the real one, so it needs no database:</p>
<pre data-lang='typescript title="src/orders/orders.controller.spec"'><code>import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { vi } from 'vitest';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () =&gt; {
  let app: INestApplication;
  const ordersService = { findOne: vi.fn() };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [{ provide: OrdersService, useValue: ordersService }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('returns an order', async () =&gt; {
    ordersService.findOne.mockResolvedValue({ id: '42', customerId: 'c-1', status: 'pending' });
    const response = await request(app.getHttpServer()).get('/orders/42').expect(200);
    expect(response.body.id).toBe('42');
  });
});</code></pre>
<p>New projects use <a href="https://vitest.dev/">Vitest</a> as the test runner, in place of xUnit and Moq. Unit tests can also create the class under test with <code>new</code> and pass fakes to its constructor, since a provider is a plain class. See <a href="#/fundamentals/testing">Testing</a>.</p>
<h2 id="whats-different">What's different</h2>
<p>The mappings above hold for structure. These are the differences that change how you write code.</p>
<p><strong>One thread, an event loop, no thread pool.</strong> <code>async</code> and <code>await</code> look the same in TypeScript and C#, and I/O works the same way: while a request awaits the database, others run. The difference is what runs your code. ASP.NET Core schedules continuations on a thread pool, so CPU-bound work in one request takes one thread. Node.js runs all of your JavaScript on one thread, so CPU-heavy work in a handler, such as hashing a large file or a long synchronous loop, stalls every other request in the process. There's no <code>Task.Run()</code> to push it elsewhere: move it to a <a href="#/application/queues">queue</a> or a worker thread, and run several processes or containers to use several cores. There's also no <code>SynchronizationContext</code> and no <code>ConfigureAwait(false)</code> to think about.</p>
<p><strong>No <code>CancellationToken</code> by default.</strong> ASP.NET Core binds <code>HttpContext.RequestAborted</code> to a <code>CancellationToken</code> parameter. A Nest handler gets no cancellation signal unless it asks for one. The JavaScript counterpart is an <code>AbortSignal</code>: <code>@Signal()</code> from <a href="#/reliability/resilience"><code>@nestjs/resilience</code></a> injects one that aborts when the route's time budget runs out, <code>@SseSignal()</code> injects one for a <a href="#/http/server-sent-events">Server-Sent Events</a> stream, and the <a href="#/application/http-client">HTTP client</a> and <code>fetch()</code> accept it.</p>
<p><strong>Dependency injection runs on decorator metadata.</strong> The TypeScript compiler records the constructor parameter types of decorated classes (<code>emitDecoratorMetadata</code>), and Nest reads them when the application starts. Interfaces and generic type arguments don't survive compilation, which is why injection uses classes, abstract classes or tokens, and why a repository is injected with <code>@InjectRepository(Order)</code> rather than by its generic type.</p>
<p><strong>Types are a compile-time check.</strong> System.Text.Json creates the type an action declares, and model binding validates it. In Nest, a request body is plain JSON, and only a <a href="#/application/validation">validation pipe</a> checks and converts it. The same applies to anything that crosses a process boundary: a database row, a queue message, the response of another service.</p>
<p><strong>Decorators are functions.</strong> A C# attribute is passive metadata that the framework reads by reflection. A TypeScript decorator is a function that runs when the class is defined, and Nest's decorators use it to record the metadata it reads later. Nest uses TypeScript's <code>experimentalDecorators</code>, which generated projects enable for you.</p>
<p><strong>Numbers are doubles.</strong> JavaScript's <code>number</code> is a 64-bit float, and there's no <code>decimal</code>. Keep money in integer cents, or use a decimal library and your database's <code>numeric</code> type, which most drivers return as a string.</p>
<p><strong>ES modules and npm.</strong> Nest 12 packages are ES modules, and a project generated as ESM imports local files with a <code>.js</code> extension, even from <code>.ts</code> files, because that's the name of the compiled file. npm and <code>package.json</code> take the place of NuGet and the <code>.csproj</code>, <code>tsc</code> or <a href="#/recipes/swc">SWC</a> the place of the C# compiler, and the build output is plain JavaScript that runs on Node.js. See <a href="#/migration-guide#esm-packages">ESM packages</a>.</p>
`
})
