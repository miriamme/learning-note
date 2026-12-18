registerDocument("/migrating/spring-boot", {
  ko: `<p>Nest는 Spring Boot 개발자에게 익숙한 개념을 바탕으로 합니다. 의존성 주입 컨테이너, 생성자 주입, 컨트롤러와 서비스, 설정 클래스, 애너테이션처럼 읽히는 데코레이터가 대표적입니다. 설정, 유효성 검사, 보안, 스케줄링, 상태 검사, OpenAPI는 공식 패키지로 제공합니다. 개발 언어는 TypeScript로, 런타임은 Node.js로 바뀝니다.</p>
<p>이 장에서는 Spring Boot의 개념을 Nest의 대응 개념과 연결하고 짧은 코드를 비교합니다. 마지막에는 문법보다 더 중요한 <a href="#/migrating/spring-boot#whats-different">두 환경의 차이점</a>을 살펴봅니다.</p>
<h2 id="at-a-glance">한눈에 비교하기</h2>
<table>
<thead>
<tr>
<th>Spring Boot</th>
<th>Nest</th>
<th>관련 문서</th>
</tr>
</thead>
<tbody><tr>
<td><code>@SpringBootApplication</code>, <code>SpringApplication.run()</code></td>
<td>루트 모듈과 <code>NestFactory.create()</code></td>
<td><a href="#/first-steps">첫 프로젝트 만들기</a></td>
</tr>
<tr>
<td><code>@Component</code>, <code>@Service</code>, <code>@Repository</code></td>
<td>모듈의 <code>providers</code>에 등록한 <code>@Injectable()</code> 클래스</td>
<td><a href="#/providers">프로바이더</a></td>
</tr>
<tr>
<td><code>@Configuration</code>과 <code>@Bean</code></td>
<td>모듈과 팩토리 프로바이더(<code>useFactory</code>)</td>
<td><a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a></td>
</tr>
<tr>
<td>자동 설정과 스타터</td>
<td><code>ConfigModule.forRoot()</code> 같은 동적 모듈</td>
<td><a href="#/fundamentals/dynamic-modules">동적 모듈</a></td>
</tr>
<tr>
<td>빈 범위(싱글턴, 프로토타입, 요청)</td>
<td>주입 범위(<code>DEFAULT</code>, <code>TRANSIENT</code>, <code>REQUEST</code>)</td>
<td><a href="#/fundamentals/injection-scopes">주입 범위</a></td>
</tr>
<tr>
<td><code>@PostConstruct</code>, <code>@PreDestroy</code>, <code>ApplicationRunner</code></td>
<td><code>onModuleInit()</code>, <code>onApplicationShutdown()</code>, <code>onApplicationBootstrap()</code></td>
<td><a href="#/fundamentals/lifecycle-events">생명주기 이벤트</a></td>
</tr>
<tr>
<td><code>@RestController</code>, <code>@GetMapping</code>, <code>@PathVariable</code></td>
<td><code>@Controller()</code>, <code>@Get()</code>, <code>@Param()</code></td>
<td><a href="#/controllers">컨트롤러</a></td>
</tr>
<tr>
<td>콩 검증 (<code>@Valid</code>, <code>@NotBlank</code>)</td>
<td>class-validator 기반 DTO 또는 Zod 같은 표준 스키마를 사용하는 파이프</td>
<td><a href="#/application/validation">유효성 검사</a></td>
</tr>
<tr>
<td><code>@ControllerAdvice</code>, <code>@ExceptionHandler</code></td>
<td>예외 필터</td>
<td><a href="#/exception-filters">예외 필터</a></td>
</tr>
<tr>
<td>서블릿 필터</td>
<td>미들웨어</td>
<td><a href="#/middleware">미들웨어</a></td>
</tr>
<tr>
<td><code>HandlerInterceptor</code>와 <code>@Around</code> 어드바이스</td>
<td>인터셉터와 가드</td>
<td><a href="#/interceptors">인터셉터</a>, <a href="#/guards">가드</a></td>
</tr>
<tr>
<td>Spring Security</td>
<td><code>@nestjs/authentication</code>과 <code>@nestjs/authorization</code></td>
<td><a href="#/security/authentication">인증</a>, <a href="#/security/authorization">인가</a></td>
</tr>
<tr>
<td><code>application.yml</code>, <code>@Value</code>, <code>@ConfigurationProperties</code>, 프로필</td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">설정</a></td>
</tr>
<tr>
<td>Spring Data JPA</td>
<td><code>@nestjs/typeorm</code>, <code>@nestjs/drizzle</code> 및 기타 ORM</td>
<td><a href="#/data/overview">데이터</a></td>
</tr>
<tr>
<td><code>@Scheduled</code></td>
<td><code>@nestjs/schedule</code></td>
<td><a href="#/application/task-scheduling">작업 스케줄링</a></td>
</tr>
<tr>
<td>ShedLock</td>
<td><code>@nestjs/locks</code></td>
<td><a href="#/reliability/locks">분산 잠금</a></td>
</tr>
<tr>
<td><code>ApplicationEventPublisher</code>, <code>@EventListener</code></td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">이벤트</a></td>
</tr>
<tr>
<td><code>RestClient</code>, <code>WebClient</code></td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP 클라이언트</a></td>
</tr>
<tr>
<td>Resilience4j</td>
<td><code>@nestjs/resilience</code></td>
<td><a href="#/reliability/resilience">복원력</a></td>
</tr>
<tr>
<td>Actuator 상태 확인 엔드포인트</td>
<td><code>@nestjs/terminus</code></td>
<td><a href="#/reliability/terminus">상태 검사</a></td>
</tr>
<tr>
<td>Springdoc-openapi</td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td>SLF4J와 Logback</td>
<td><code>@nestjs/common</code>의 <code>Logger</code></td>
<td><a href="#/application/logger">Logger</a></td>
</tr>
<tr>
<td><code>@SpringBootTest</code>, <code>@WebMvcTest</code>, MockMvc, <code>@MockitoBean</code></td>
<td><code>@nestjs/testing</code>과 Supertest</td>
<td><a href="#/fundamentals/testing">테스트</a></td>
</tr>
<tr>
<td>Spring WebSocket</td>
<td>게이트웨이</td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
<tr>
<td>Apache Kafka, Spring AMQP의 봄</td>
<td><code>@nestjs/microservices</code></td>
<td><a href="#/microservices/basics">마이크로서비스</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">프로젝트 시작</h2>
<p>Spring Initializr가 메인 클래스가 들어 있는 프로젝트를 생성하듯 Nest CLI도 같은 역할을 합니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api</code></pre>
<p>Spring Boot 애플리케이션의 진입점입니다.</p>
<pre data-lang="java"><code>// OrdersApplication.java
@SpringBootApplication
public class OrdersApplication {
  public static void main(String[] args) {
    SpringApplication.run(OrdersApplication.class, args);
  }
}</code></pre>
<p>Nest 애플리케이션의 진입점입니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>npm run start:dev</code>는 Spring Boot DevTools처럼 앱을 시작하고 파일이 바뀔 때마다 다시 실행합니다. <code>nest generate</code>(줄여서 <code>nest g</code>)는 모듈, 컨트롤러, 서비스와 테스트 파일을 추가합니다. <code>nest g resource orders</code>로 전체 CRUD 구성을 생성할 수도 있습니다. CLI 사용법을 참고하세요. <a href="#/cli/usages">↗ CLI usages</a></p>
<h2 id="beans-become-providers">스프링 빈에 해당하는 프로바이더</h2>
<p>스프링 빈은 컨테이너가 생성하고 주입하는 객체입니다. Nest에서는 <code>@Injectable()</code>을 붙인 클래스가 프로바이더가 됩니다. 생성자 주입 방식은 같으며 <code>@Autowired</code>를 붙일 필요가 없습니다.</p>
<pre data-lang="java"><code>// OrdersService.java
@Service
public class OrdersService {
  private final OrdersRepository ordersRepository;

  public OrdersService(OrdersRepository ordersRepository) {
    this.ordersRepository = ordersRepository;
  }
}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}
}</code></pre>
<p>생성자에서 <code>private readonly</code>를 사용하면 필드 선언과 할당을 한 번에 처리할 수 있어 클래스 본문을 비워 둘 수 있습니다.</p>
<p>Nest에는 컴포넌트 스캔이 없습니다. Spring은 클래스패스에서 <code>@Service</code> 클래스를 찾지만 Nest는 모듈에 등록한 프로바이더만 생성합니다. 모든 프로바이더는 모듈에 속합니다.</p>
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
<p><a href="#/modules">모듈</a>은 Spring 애플리케이션 컨텍스트에는 없는 경계이기도 합니다. 프로바이더는 기본적으로 소속 모듈 안에서만 보입니다. 다른 모듈이 쓰려면 소속 모듈이 <code>exports</code>로 공개하고 사용하는 모듈이 <code>imports</code>에 해당 모듈을 추가해야 합니다. Spring의 <code>@Import</code>는 설정을 하나의 컨텍스트에 병합합니다. Nest의 <code>imports</code>는 외부 모듈이 내보낸 프로바이더에만 접근할 수 있게 합니다. 모듈을 참고하세요.</p>
<p>Spring과 마찬가지로 의존성을 해결할 수 없으면 시작에 실패합니다. 오류 메시지에서 클래스, 누락된 의존성, 모듈을 확인할 수 있습니다.</p>
<h3 id="interfaces-and-qualifiers">인터페이스와 한정자</h3>
<p>Spring에서는 생성자에 인터페이스를 지정하면 컨테이너가 구현 빈을 찾습니다. TypeScript 인터페이스는 컴파일 과정에서 사라지므로 Nest가 런타임에 볼 수 없습니다. 대신 런타임에도 남아 주입 토큰으로 쓸 수 있는 추상 클래스로 계약을 정의하세요.</p>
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
<p>다른 프로바이더와 마찬가지로 생성자에 <code>private readonly paymentGateway: PaymentGateway</code>를 선언합니다. 같은 타입의 빈을 선택할 때 Spring은 <code>@Qualifier</code>를 쓰고 Nest는 문자열 또는 <code>Symbol</code> 토큰과 <code>@Inject()</code> 데코레이터를 사용합니다. 인터페이스와 추상 클래스를 참고하세요. <a href="#/fundamentals/custom-providers#interfaces-and-abstract-classes">↗ Interfaces and abstract classes</a></p>
<h2 id="configuration-and-bean-become-factory-providers"><code>@Configuration</code>과 <code>@Bean</code>에 대응하는 팩토리 프로바이더</h2>
<p><code>@Bean</code> 메서드는 외부 클래스의 객체나 별도 설정이 필요한 객체를 생성합니다.</p>
<pre data-lang="java"><code>// StorageConfig.java
@Configuration
public class StorageConfig {
  @Bean
  public S3Client s3Client(StorageProperties properties) {
    return S3Client.builder().region(Region.of(properties.region())).build();
  }
}</code></pre>
<p>Nest에서는 팩토리 프로바이더를 사용합니다. <code>inject</code>에 적은 순서대로 프로바이더가 팩토리에 전달됩니다.</p>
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
<p>팩토리는 비동기로 실행할 수 있습니다. Nest는 팩토리 작업이 끝날 때까지 기다린 뒤 이에 의존하는 프로바이더를 생성합니다. 팩토리 프로바이더와 <a href="#/fundamentals/async-providers">비동기 프로바이더</a>를 참고하세요. <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ Factory providers</a></p>
<p>Spring Boot 스타터는 클래스패스와 설정값을 통해 자동 구성됩니다. Nest에서는 <code>ConfigModule.forRoot()</code>, <code>TypeOrmModule.forRootAsync()</code>, <code>ScheduleModule.forRoot()</code>처럼 <strong>동적 모듈</strong>을 명시적으로 가져와 설정합니다. 설치만으로는 구성되지 않습니다.</p>
<h2 id="scopes-and-lifecycle">범위와 생명주기</h2>
<table>
<thead>
<tr>
<th>Spring</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td>싱글턴(기본값)</td>
<td><code>Scope.DEFAULT</code>(기본값)</td>
</tr>
<tr>
<td><code>@Scope("prototype")</code></td>
<td><code>Scope.TRANSIENT</code>는 주입받는 클래스마다 인스턴스를 새로 만듭니다.</td>
</tr>
<tr>
<td><code>@RequestScope</code></td>
<td><code>Scope.REQUEST</code></td>
</tr>
<tr>
<td><code>@PostConstruct</code></td>
<td><code>onModuleInit()</code></td>
</tr>
<tr>
<td><code>ApplicationRunner</code>, <code>ApplicationReadyEvent</code></td>
<td><code>onApplicationBootstrap()</code></td>
</tr>
<tr>
<td><code>@PreDestroy</code></td>
<td><code>onModuleDestroy()</code>, <code>onApplicationShutdown()</code></td>
</tr>
</tbody></table>
<p>Spring은 프록시로 요청 범위 빈을 싱글턴에 주입합니다. Nest에서는 요청 범위 프로바이더를 주입받은 프로바이더도 요청 범위가 되며 이 변화가 컨트롤러까지 이어집니다. 요청마다 전체 의존성 체인을 생성하므로 가능하면 싱글턴을 유지하세요. 현재 사용자나 테넌트 정보는 <code>ThreadLocal</code> 역할을 하는 <code>AsyncLocalStorage</code>에서 읽을 수 있습니다. <a href="#/recipes/async-local-storage">비동기 로컬 스토리지</a>를 참고하세요.</p>
<p>Spring Boot는 JVM 종료 훅을 등록해 <code>SIGTERM</code> 수신 시 <code>@PreDestroy</code>를 실행합니다. Nest에서는 <code>main.ts</code>에서 <code>app.enableShutdownHooks()</code>를 호출해야 종료 신호를 받을 때 <code>onModuleDestroy()</code>와 <code>onApplicationShutdown()</code>이 실행됩니다. 애플리케이션 종료를 참고하세요. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ Application shutdown</a></p>
<h2 id="controllers">컨트롤러</h2>
<p>Spring 컨트롤러 예제입니다.</p>
<pre data-lang="java"><code>// OrdersController.java
@RestController
@RequestMapping("/orders")
public class OrdersController {
  private final OrdersService ordersService;

  public OrdersController(OrdersService ordersService) {
    this.ordersService = ordersService;
  }

  @GetMapping
  public List&lt;Order&gt; findAll(@RequestParam(defaultValue = "0") int page) {
    return ordersService.findAll(page);
  }

  @GetMapping("/{id}")
  public Order findOne(@PathVariable String id) {
    return ordersService.findOne(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Order create(@Valid @RequestBody CreateOrderRequest request) {
    return ordersService.create(request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void remove(@PathVariable String id) {
    ordersService.remove(id);
  }
}</code></pre>
<p>같은 기능을 구현한 Nest 컨트롤러입니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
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
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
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
<li>Spring은 경로 매개변수를 중괄호로 감싸지만 Nest는 <code>:id</code>로 씁니다.</li>
<li>기본 응답은 <code>POST</code> 핸들러가 <code>201 Created</code>, 나머지가 <code>200 OK</code>입니다. <code>@HttpCode()</code>로 변경할 수 있습니다.</li>
<li>비동기 핸들러가 <code>Promise</code>를 반환하면 Nest는 결과를 기다렸다가 JSON으로 직렬화합니다. Spring에서 Jackson이 하는 역할입니다.</li>
<li>쿼리와 경로 매개변수는 문자열로 들어옵니다. <code>ParseIntPipe</code>는 Spring의 타입 변환처럼 값을 변환하고 검증합니다.</li>
<li><code>ResponseEntity</code>는 없습니다. 본문을 반환하고 <code>@Header()</code>로 헤더를 지정합니다. 오류 상태를 반환하려면 <code>throw new NotFoundException()</code>처럼 예외를 던지세요. 내장 HTTP 예외를 참고하세요. <a href="#/exception-filters#built-in-http-exceptions">↗ Built-in HTTP exceptions</a></li>
</ul>
<p>컨트롤러는 자동으로 검색되지 않으므로 해당 모듈의 <code>controllers</code>에 등록합니다.</p>
<h2 id="validation">유효성 검사</h2>
<p>봄은 콩 유효성 표기법과 <code>@Valid</code> 요청 신체를 검증합니다.</p>
<pre data-lang="java"><code>// CreateOrderRequest.java
public record CreateOrderRequest(
  @NotBlank String customerId,
  @NotEmpty List&lt;@Valid OrderItem&gt; items,
  @Size(max = 500) String note
) {}</code></pre>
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
<p>전체 애플리케이션에 한 번 파이프를 비어, 각 신체에 <code>@Valid</code>의 동등한 :</p>
<pre data-lang='typescript title="main.ts"'><code>app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));</code></pre>
<p><code>whitelist</code> 방울 속성 DTO는 선언하지 않으며 <code>transform</code>는 DTO 클래스의 인스턴스로 몸을 켭니다. 잘못된 신체는 <code>400 Bad Request</code>를 모든 실패 규칙 목록에 가져옵니다.</p>
<p>대안으로, Zod와 같은 표준 Schema 도서관과 몸을 설명하고 매개 변수의 유형은 <code>schema</code>에서 불립니다. Bind <code>StandardSchemaValidationPipe</code>는 전 세계적으로 스카마 옵션을 <code>@Body()</code>로 전달합니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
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
<p>파이프 모두에 대한 검증을 참조하십시오. <a href="#/application/validation">↗ 유효성 검사</a></p>
<h2 id="exception-handling">예외 처리</h2>
<p><code>@RestControllerAdvice</code> 맵은 응답에 예외입니다.</p>
<pre data-lang="java"><code>// ApiExceptionHandler.java
@RestControllerAdvice
public class ApiExceptionHandler {
  @ExceptionHandler(OrderNotFoundException.class)
  public ProblemDetail handle(OrderNotFoundException exception) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, exception.getMessage());
  }
}</code></pre>
<p>Nest에서 예외 필터입니다. <code>@Catch()</code>는 예외 클래스를 이름을 붙입니다.</p>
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
<p><code>HttpException</code> 및 <code>NotFoundException</code> 및 <code>ConflictException</code>와 같은 하위 클래스는 <code>ResponseStatusException</code>의 역할을합니다. 어느 곳에서나 던지고 내장 필터가 JSON 응답으로 전환합니다. 다른 예외는 <code>500</code>가 됩니다. <a href="#/exception-filters">예외 필터</a>를 참조하십시오.</p>
<h2 id="filters-interceptors-and-aspects">필터, 인터셉터와 관점 지향 프로그래밍</h2>
<p>스프링에는 servlet 필터, <code>HandlerInterceptor</code>s 및 AOP 조언을 가지고 있습니다. Nest에는 라우트 핸들러 주변의 네 가지 구성 요소가 있으며이 순서에서 실행합니다.</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>실행 시점</th>
<th>Spring의 대응 기능</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">미들웨어</a></td>
<td>라우팅 전에, 원료 및 응답</td>
<td>Servlet <code>Filter</code>, <code>OncePerRequestFilter</code></td>
</tr>
<tr>
<td><a href="#/guards">가드</a></td>
<td>여정 후, 핸들러가 실행 여부를 결정하기 위해</td>
<td>보안 필터 체인의 허가 부분, <code>HandlerInterceptor.preHandle()</code> 반품 <code>false</code></td>
</tr>
<tr>
<td><a href="#/interceptors">인터셉터</a></td>
<td>핸들러의 주위에, 그 결과에 대한 접근</td>
<td><code>HandlerInterceptor</code>, <code>@Around</code>의 조언 컨트롤러</td>
</tr>
<tr>
<td><a href="#/pipes">파이프</a></td>
<td>핸들러 앞에 각 인수</td>
<td>유형 변환 및 검증</td>
</tr>
<tr>
<td><a href="#/exception-filters">예외 필터</a></td>
<td>위의 모든 것을 던질 때</td>
<td><code>@ControllerAdvice</code></td>
</tr>
</tbody></table>
<p>각 요청이 얼마나 걸려 졌는지 이해하는 상호 작용자:</p>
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
<p>인터셉터랩 라우트 핸들러 (마이크로서비스 및 게이트웨이의 메시지 및 이벤트 핸들러), 중재 방법. 다목적 AOP:<code>@Transactional</code>,<code>@Cacheable</code> 또는<code>@Retryable</code>는 어떤 콩의 방법. Nest Package는 <code>CacheInterceptor</code> in <a href="#/data/caching">Caching</a> and <code>@Retry()</code> in <a href="#/reliability/resilience">Resilience</a>와 같은 노선 핸들러에 해당 케이스를 커버하며, Resilience의 정책 객체와 아래 데이터 액세스에서 거래 콜백과 같은 명시적인 API를 갖추고 있습니다. <a href="#/migrating/spring-boot#data-access">↗ 데이터 접근</a></p>
<h2 id="security">보안</h2>
<p><code>@nestjs/authentication</code>로, 각 노선은 현재에서 서명한 사용자를 필요로 합니다 단위는 봄 안전의 <code>anyRequest().authenticated()</code>로 등록됩니다. <code>AuthenticationProvider</code>의 카운터 부분인 자격 프로바이더는 세션 쿠키, 곰기 토큰 또는 API 키 및로드 사용자를 읽습니다. <code>@Public()</code>는 <code>permitAll()</code>와 <code>@CurrentUser()</code> 같은 루트를 열고 <code>@AuthenticationPrincipal</code>과 같은 사용자를 주입합니다.</p>
<pre data-lang="java"><code>// MeController.java
@RestController
public class MeController {
  @GetMapping("/me")
  public User me(@AuthenticationPrincipal User user) {
    return user;
  }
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
<p>서버 측 세션 외에도 암호 해싱 및 OpenID Connect Sign-in, 패키지 선박은 스프링 애플리케이션이 일반적으로 sign-up, 이메일 검증 및 암호 재설정 링크, TOTP 2 요인 <a href="#/security/authentication">인증</a>, 회전 토큰 및 API 키와 같은 자체를 작성하는 것을 흘러 듭니다. 인증 참조.</p>
<p>메소드 보안을 위해 <code>@nestjs/authorization</code>은 <code>@PreAuthorize</code> 표현식을 정책을 대체합니다. 사용자가 무언가를 할 수 있는지 결정하는 클래스는 사용 경로에 대해 확인했습니다. 인증 가드와 같이, 기본적으로 가드 덴니, 그래서 체크가 닫지 않은 경로:</p>
<pre data-lang="java"><code>// ProductsController.java
@PostMapping
@PreAuthorize("hasRole('STAFF')")
public Product create(@Valid @RequestBody CreateProductRequest request) {
  return productsService.create(request);
}</code></pre>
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
<p>"고객은 자신의 주문을 볼 수 같은 기록에 따라 검사"는 <a href="#/security/authorization">Authorization</a>Service.authorize()과 함께 서비스에 가서 <code>@PostAuthorize</code>와 같은 많은 서비스를 참조하십시오. 권한 확인을 참조하십시오.</p>
<h2 id="configuration-and-profiles">설정과 프로필</h2>
<p>Spring Boot는 <code>application.yml</code>, 프로파일 별 파일 및 환경 변수를 읽습니다. <code>@nestjs/config</code>는 <code>.env</code> 파일과 환경 변수를 읽고, 파일에 승리 환경과, 그리고 시작시 검증:</p>
<pre data-lang="yaml"><code># application.yml
orders:
  page-size: 20
  payments-url: https://payments.example.com</code></pre>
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
<p><code>envFilePath</code>의 여러 파일과, 변수의 승리를 정의하는 첫 번째 하나, 그래서 <code>.env.production</code>는 <code>application-prod.yml</code>의 overrides <code>application.yml</code>로 <code>.env</code>를 overrides. Nest는 자체의 프로파일이 없다; <code>NODE_ENV</code>는 일반적인 스위치입니다.</p>
<p><code>@Value</code>은 <code>ConfigService.get()</code>, 또는 <code>getOrThrow()</code>가 필요한 값입니다. 설정의 유형 그룹을 위해 <code>@ConfigurationProperties</code> 클래스의 반대, <code>registerAs()</code>는 네임스페이스를 선언하고, <code>ConfigType</code> 유형이 주입되는 곳을 나타냅니다.</p>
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
<p><code>@ConditionalOnProperty</code>에는 <code>ConditionalModule.registerWhen()</code>의 카운터 파트가 있으며 환경 변수가 허용될 때 모듈을 가져올 수 있습니다. 구성을 참조하십시오. <a href="#/application/configuration">↗ 설정</a></p>
<h2 id="data-access">데이터 접근</h2>
<p>Spring Data JPA의 엔티티티티 및 저장소 맵은 <code>@nestjs/typeorm</code>을 통해 TypeORM에 직접 매핑됩니다. 엔티티티는 장식 된 클래스이며 모듈은 저장소를 등록합니다.</p>
<pre data-lang="java"><code>// Order.java
@Entity
@Table(name = "orders")
public class Order {
  @Id @GeneratedValue(strategy = GenerationType.UUID)
  private String id;

  @Column(nullable = false)
  private String customerId;

  @Enumerated(EnumType.STRING)
  private OrderStatus status;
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
<p>파생된 쿼리 방법이 없습니다: <code>findByCustomerIdAndStatus()</code>은 <code>findBy()</code>는 조건의 객체와, 그리고 더 복잡한 것은 TypeORM의 쿼리 빌더를 통해 간다. <code>@InjectRepository(Order)</code>는 일반 유형 인수가 실행 시간에 존재하지 않기 때문에 엔티티티티를 이름을 붙입니다. 그래서 Nest는 <code>Repository&lt;Order&gt;</code>에서 <code>Repository&lt;Customer&gt;</code>로 혼자 입력 할 수 없습니다.</p>
<p><code>@Transactional</code>은 없습니다. 콜백 내부 트랜잭션의 쿼리를 실행하고, 그 때 수정 및 롤백을 해제하면 됩니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(private readonly dataSource: DataSource) {}, from 'typeorm'
async place(dto: CreateOrderDto) {
  return this.dataSource.transaction(async (manager) =&gt; {
    const order = await manager.save(Order, { customerId: dto.customerId });
    await manager.insert(OrderItem, dto.items.map((item) =&gt; ({ ...item, orderId: order.id })));
    return order;
  });
}</code></pre>
<p>맵 엔티티티보다 형식 된 SQL을 작성하면 <a href="#/data/drizzle">Drizzle</a>은 다른 첫 번째 옵션이며 JPA보다 jOOQ에 가깝습니다. <a href="#/data/prisma">Prisma</a>, <a href="#/data/mikroorm">MikroORM</a>, 그 작업의 단위는 JPA 지속 상황에 가장 가깝습니다, <a href="#/data/mongodb">Mongoose</a>는 너무 작동합니다. Flyway 및 Liquibase 마이그레이션은 ORM의 자체 마이그레이션 도구가되었습니다. <a href="#/data/overview">데이터</a> 보기</p>
<h2 id="scheduling-events-and-background-work">스케줄링, 이벤트와 백그라운드 작업</h2>
<p><code>@Scheduled</code>는 <code>@Cron()</code>, <code>@Interval()</code> 또는 <code>@Timeout()</code> <code>@nestjs/schedule</code>에서 @Scheduld가 됩니다. 두 초를 가진 6 필드 크론 표현을 먼저 사용하지만, 초 필드를 Nest에서 선택은 있지만:</p>
<pre data-lang="java"><code>// InvoiceJobs.java
@Scheduled(cron = "0 0 2 * * *")
public void exportInvoices() { ... }</code></pre>
<pre data-lang='typescript title="invoices/invoice.jobs"'><code>import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class InvoiceJobs {
  @Cron('0 0 2 * * *')
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p><code>@Scheduled</code>이 되기 때문에 모든 인스턴스에서 일정한 작업이 실행됩니다. 스프링 애플리케이션이 ShedLock을 사용하는 경우 <code>@OnOneInstance()</code>를 <code>@nestjs/locks</code>에서 추가합니다. <a href="#/application/task-scheduling">작업 스케줄링</a> 및 <a href="#/reliability/locks">분산 잠금</a>을 참조하십시오.</p>
<p><code>ApplicationEventPublisher</code>과 <code>@EventListener</code>는 <code>@nestjs/event-emitter</code>에서 <code>EventEmitter2.emit()</code> 및 <code>@OnEvent()</code>가됩니다. <code>@Async</code>는 Node.js의 I/O가 이미 비동기적이기 때문에, <code>async</code> 메소드는 데이터베이스나 HTTP 호출이 기다리는 동안 스레드를 붙지 않습니다. 이메일을 보내거나 보고서를 생성하는 것과 같은 요청을 완전히 남겨야하는 일은 <code>@nestjs/bullmq</code>과 <a href="#/application/queues">큐</a>에 간다. <a href="#/application/events">이벤트</a>와 큐를 참조하십시오.</p>
<h2 id="calling-other-services">다른 서비스 호출하기</h2>
<p><code>RestClient</code>과 <code>WebClient</code>는 <code>@nestjs/http-client</code>에서 <code>HttpClient</code>가 되고, Node의 <code>fetch</code>에 내장되어, 기본 URL, 타임아웃, 리트리 및 클라이언트 이름을 붙였습니다. <a href="#/reliability/resilience">Resilience</a>4j의 운동, retries, 차단기 및 bulkheads는 <code>@nestjs/resilience</code>에서 데코레이터됩니다. <a href="#/application/http-client">HTTP 클라이언트</a>와 탄력을 참조하십시오.</p>
<h2 id="health-checks-and-observability">상태 검사와 관측 가능성</h2>
<p>Actuator의 건강 엔드포인트는 <code>@nestjs/terminus</code>을 사용하는 컨트롤러로 데이터베이스, HTTP 의존성, 디스크 및 메모리에 대한 지표가 있습니다.</p>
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
<p><code>@Public()</code>은 <code>@nestjs/authentication</code>에서만 필요하며, 모든 경로가 기본적으로 닫습니다. <a href="#/reliability/terminus">상태 검사</a>를 참조하십시오. 실행 애플리케이션의 추적, 오류 및 미터, 역할 마이크로 미터 및 APM 에이전트 봄에 재생, <a href="#/observability/overview">NestJS Observe</a>를 참조하십시오.</p>
<h2 id="openapi">OpenAPI</h2>
<p>Springdoc-openapi는 컨트롤러와 DTO에서 문서를 빌드하는 <code>@nestjs/swagger</code>이 되고 Swagger UI를 제공합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder().setTitle('Orders API').setVersion('1.0').build();
SwaggerModule.setup('api', app, () =&gt; SwaggerModule.createDocument(app, config));</code></pre>
<p>Swagger UI는 <code>/api</code>에서 그 때입니다. CLI 플러그인은 빌드 시간에 TypeScript 소스에서 속성 유형과 옵션들을 읽습니다. 그래서 DTOs는 모든 필드에 <code>@ApiProperty()</code>가 필요하지 않습니다. Zod 및 기타 표준 Schema 스키마는 문서도 설명합니다. <a href="#/openapi/introduction">OpenAPI</a>를 참조하십시오. <a href="#/openapi/cli-plugin">↗ CLI plugin</a></p>
<h2 id="testing">테스트</h2>
<p><a href="https://github.com/ladjs/supertest">Supertest</a>를 가진 테스트 단위는 MockMvc의 장소를 가지고 갑니다. <code>@WebMvcTest</code> 같이, 시험은 진짜 것의 장소에 있는 가짜 서비스로, 관제사만 만듭니다:</p>
<pre data-lang="java"><code>// OrdersControllerTest.java
@WebMvcTest(OrdersController.class)
class OrdersControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean OrdersService ordersService;

  @Test
  void returnsAnOrder() throws Exception {
    when(ordersService.findOne("42")).thenReturn(new Order("42", "c-1", OrderStatus.PENDING));
    mvc.perform(get("/orders/42")).andExpect(status().isOk()).andExpect(jsonPath("$.id").value("42"));
  }
}</code></pre>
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
<p><code>@SpringBootTest</code>의 반대편에 대해서는 <code>AppModule</code>를 대신 가져와 <code>overrideProvider()</code>를 <code>@MockitoBean</code>로 대체합니다. 새로운 프로젝트는 <a href="#/fundamentals/testing">테스트</a> 러너로 <a href="https://vitest.dev/">Vitest</a>를 사용, JUnit와 Mockito의 자리. 단위 테스트는 <code>new</code>로 테스트 하에서 클래스를 만들 수 있으며 프로바이더가 일반 클래스이기 때문에 구성 요소에 가짜를 전달할 수 있습니다. 테스트 보기</p>
<h2 id="whats-different">두 환경의 차이점</h2>
<p>지금까지 살펴본 대응 관계는 애플리케이션 구조에 관한 것입니다. 다음은 실제 코드 작성에 영향을 주는 차이점입니다.</p>
<p>하나의 스레드와 이벤트 루프를 사용합니다. Spring MVC는 요청마다 스레드를 배정하므로 한 스레드가 차단돼도 해당 요청만 멈춥니다. Node.js는 한 스레드에서 코드를 실행하며 한 요청이 데이터베이스를 기다리는 동안 다른 요청을 처리합니다. WebFlux나 가상 스레드처럼 수천 개의 동시 요청을 처리해도 요청용 스레드 풀을 조정할 필요가 없습니다. 하지만 큰 파일의 해시 계산이나 긴 동기 반복문처럼 CPU를 많이 쓰는 작업은 같은 프로세스의 다른 요청까지 멈춥니다. 이런 작업은 큐나 워커 스레드로 옮기고 여러 코어를 사용하려면 프로세스나 컨테이너를 여러 개 실행하세요. 데이터베이스 드라이버와 HTTP 클라이언트는 비동기로 동작하므로 <code>await</code>로 입출력을 기다립니다. <a href="#/application/queues">↗ queue</a></p>
<p><code>ThreadLocal</code>이 없습니다. 여러 요청이 스레드를 공유하므로 요청별 상태는 <code>await</code> 이후에도 요청을 추적하는 <code>AsyncLocalStorage</code>에 저장합니다. <a href="#/recipes/async-local-storage">비동기 로컬 스토리지</a>를 참고하세요.</p>
<p>의존성 주입은 데코레이터 메타데이터를 사용합니다. TypeScript 컴파일러가 데코레이터를 붙인 클래스의 생성자 매개변수 타입을 기록하고(<code>emitDecoratorMetadata</code>), Nest가 시작할 때 읽습니다. 클래스패스 스캔, 바이트코드 생성, 프록시가 없습니다. 인터페이스와 제네릭 타입 인수는 컴파일 후 사라지므로 클래스, 추상 클래스 또는 토큰으로 주입합니다. 프록시가 없으므로 같은 클래스 안에서 다른 메서드를 호출할 때도 일반 호출처럼 동작합니다.</p>
<p>타입 검사는 컴파일 시점에 이루어집니다. Spring에서는 Jackson이 핸들러에 선언된 클래스의 인스턴스를 만들고 Bean Validation이 검증합니다. Nest에는 일반 JSON이 들어오며 검증 파이프를 통해서만 검사와 변환이 이루어집니다. 데이터베이스 행, 큐 메시지, 다른 서비스의 응답처럼 프로세스 경계를 넘는 모든 데이터에 같은 원칙이 적용됩니다. <a href="#/application/validation">↗ validation pipe</a></p>
<p>데코레이터는 함수입니다. Java 애너테이션은 프레임워크가 리플렉션으로 읽는 메타데이터입니다. TypeScript 데코레이터는 클래스가 정의될 때 실행되는 함수로, Nest는 나중에 읽을 메타데이터를 이때 기록합니다. 생성된 프로젝트에는 Nest가 사용하는 <code>experimentalDecorators</code> 설정이 켜져 있습니다.</p>
<p>JavaScript의 <code>number</code>는 64비트 부동소수점 수입니다. <code>BigDecimal</code>이 없으므로 금액은 센트 같은 최소 단위의 정수로 저장하거나 소수 연산 라이브러리와 데이터베이스의 <code>numeric</code> 타입을 함께 사용하세요. 대부분의 드라이버는 이 값을 문자열로 반환합니다.</p>
<p>ES 모듈과 npm을 사용합니다. Nest 12 패키지는 ES 모듈입니다. ESM 프로젝트는 <code>.ts</code> 파일 안에서도 컴파일 결과의 이름에 맞춰 로컬 파일에 <code>.js</code> 확장자를 붙여 가져옵니다. Maven이나 Gradle의 역할은 npm과 <code>package.json</code>이, <code>javac</code>의 역할은 <code>tsc</code> 또는 <a href="#/recipes/swc">SWC</a>가 맡습니다. 빌드 결과는 Node<code>.js</code>에서 실행되는 일반 JavaScript이므로 JVM 튜닝이 필요 없습니다. <a href="#/migration-guide#esm-packages">ESM 패키지</a>를 참고하세요.</p>
<p>클래스패스가 자동으로 결정하는 사항이 적습니다. 패키지 설치만으로 자동 구성되지 않습니다. 사용할 모듈을 직접 가져오고 코드로 설정하기 때문에 모듈을 읽으면 앱이 시작할 때 무엇을 하는지 알 수 있습니다.</p>
`,
  en: `<p>Nest is built on the ideas a Spring Boot developer already works with: a dependency injection container, constructor injection, controllers and services, configuration classes, and decorators that read like annotations. Configuration, validation, security, scheduling, health checks and OpenAPI come from first-party packages. What changes is the language, TypeScript, and the runtime, Node.js.</p>
<p>This page maps Spring Boot concepts to their Nest equivalents, with short code side by side. It ends with <a href="#/migrating/spring-boot#whats-different">what's different</a>, which matters more than the syntax.</p>
<h2 id="at-a-glance">At a glance</h2>
<table>
<thead>
<tr>
<th>Spring Boot</th>
<th>Nest</th>
<th>Read more</th>
</tr>
</thead>
<tbody><tr>
<td><code>@SpringBootApplication</code>, <code>SpringApplication.run()</code></td>
<td>A root module and <code>NestFactory.create()</code></td>
<td><a href="#/first-steps">First steps</a></td>
</tr>
<tr>
<td><code>@Component</code>, <code>@Service</code>, <code>@Repository</code></td>
<td><code>@Injectable()</code> classes, listed in a module's <code>providers</code></td>
<td><a href="#/providers">Providers</a></td>
</tr>
<tr>
<td><code>@Configuration</code> and <code>@Bean</code></td>
<td>Modules and factory providers (<code>useFactory</code>)</td>
<td><a href="#/fundamentals/custom-providers">Custom providers</a></td>
</tr>
<tr>
<td>Auto-configuration and starters</td>
<td>Dynamic modules, such as <code>ConfigModule.forRoot()</code></td>
<td><a href="#/fundamentals/dynamic-modules">Dynamic modules</a></td>
</tr>
<tr>
<td>Bean scopes: singleton, prototype, request</td>
<td>Injection scopes: <code>DEFAULT</code>, <code>TRANSIENT</code>, <code>REQUEST</code></td>
<td><a href="#/fundamentals/injection-scopes">Injection scopes</a></td>
</tr>
<tr>
<td><code>@PostConstruct</code>, <code>@PreDestroy</code>, <code>ApplicationRunner</code></td>
<td><code>onModuleInit()</code>, <code>onApplicationShutdown()</code>, <code>onApplicationBootstrap()</code></td>
<td><a href="#/fundamentals/lifecycle-events">Lifecycle events</a></td>
</tr>
<tr>
<td><code>@RestController</code>, <code>@GetMapping</code>, <code>@PathVariable</code></td>
<td><code>@Controller()</code>, <code>@Get()</code>, <code>@Param()</code></td>
<td><a href="#/controllers">Controllers</a></td>
</tr>
<tr>
<td>Bean Validation (<code>@Valid</code>, <code>@NotBlank</code>)</td>
<td>Pipes, with class-validator DTOs or a Standard Schema such as Zod</td>
<td><a href="#/application/validation">Validation</a></td>
</tr>
<tr>
<td><code>@ControllerAdvice</code>, <code>@ExceptionHandler</code></td>
<td>Exception filters</td>
<td><a href="#/exception-filters">Exception filters</a></td>
</tr>
<tr>
<td>Servlet filters</td>
<td>Middleware</td>
<td><a href="#/middleware">Middleware</a></td>
</tr>
<tr>
<td><code>HandlerInterceptor</code>, <code>@Around</code> advice</td>
<td>Interceptors and guards</td>
<td><a href="#/interceptors">Interceptors</a>, <a href="#/guards">Guards</a></td>
</tr>
<tr>
<td>Spring Security</td>
<td><code>@nestjs/authentication</code> and <code>@nestjs/authorization</code></td>
<td><a href="#/security/authentication">Authentication</a>, <a href="#/security/authorization">Authorization</a></td>
</tr>
<tr>
<td><code>application.yml</code>, <code>@Value</code>, <code>@ConfigurationProperties</code>, profiles</td>
<td><code>@nestjs/config</code></td>
<td><a href="#/application/configuration">Configuration</a></td>
</tr>
<tr>
<td>Spring Data JPA</td>
<td><code>@nestjs/typeorm</code>, <code>@nestjs/drizzle</code> and other ORMs</td>
<td><a href="#/data/overview">Data</a></td>
</tr>
<tr>
<td><code>@Scheduled</code></td>
<td><code>@nestjs/schedule</code></td>
<td><a href="#/application/task-scheduling">Task scheduling</a></td>
</tr>
<tr>
<td>ShedLock</td>
<td><code>@nestjs/locks</code></td>
<td><a href="#/reliability/locks">Distributed locks</a></td>
</tr>
<tr>
<td><code>ApplicationEventPublisher</code>, <code>@EventListener</code></td>
<td><code>@nestjs/event-emitter</code></td>
<td><a href="#/application/events">Events</a></td>
</tr>
<tr>
<td><code>RestClient</code>, <code>WebClient</code></td>
<td><code>@nestjs/http-client</code></td>
<td><a href="#/application/http-client">HTTP client</a></td>
</tr>
<tr>
<td>Resilience4j</td>
<td><code>@nestjs/resilience</code></td>
<td><a href="#/reliability/resilience">Resilience</a></td>
</tr>
<tr>
<td>Actuator health endpoints</td>
<td><code>@nestjs/terminus</code></td>
<td><a href="#/reliability/terminus">Health checks</a></td>
</tr>
<tr>
<td>springdoc-openapi</td>
<td><code>@nestjs/swagger</code></td>
<td><a href="#/openapi/introduction">OpenAPI</a></td>
</tr>
<tr>
<td>SLF4J and Logback</td>
<td><code>Logger</code> from <code>@nestjs/common</code></td>
<td><a href="#/application/logger">Logger</a></td>
</tr>
<tr>
<td><code>@SpringBootTest</code>, <code>@WebMvcTest</code>, MockMvc, <code>@MockitoBean</code></td>
<td><code>@nestjs/testing</code> and Supertest</td>
<td><a href="#/fundamentals/testing">Testing</a></td>
</tr>
<tr>
<td>Spring WebSocket</td>
<td>Gateways</td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
<tr>
<td>Spring for Apache Kafka, Spring AMQP</td>
<td><code>@nestjs/microservices</code></td>
<td><a href="#/microservices/basics">Microservices</a></td>
</tr>
</tbody></table>
<h2 id="start-a-project">Start a project</h2>
<p>Spring Initializr generates a project with a main class. The Nest CLI does the same:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders-api</code></pre>
<p>The entry point of a Spring Boot application:</p>
<pre data-lang="java"><code>// OrdersApplication.java
@SpringBootApplication
public class OrdersApplication {
  public static void main(String[] args) {
    SpringApplication.run(OrdersApplication.class, args);
  }
}</code></pre>
<p>The entry point of a Nest application:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>npm run start:dev</code> starts the application and restarts it when a file changes, like Spring Boot DevTools. <code>nest generate</code> (or <code>nest g</code>) adds a module, controller or service with its test file, and <code>nest g resource orders</code> generates the whole CRUD slice. See <a href="#/cli/usages">CLI usages</a>.</p>
<h2 id="beans-become-providers">Beans become providers</h2>
<p>A Spring bean is a class the container creates and injects. In Nest, it's a <strong>provider</strong>: a class decorated with <code>@Injectable()</code>. Constructor injection works the same way, and needs no <code>@Autowired</code>:</p>
<pre data-lang="java"><code>// OrdersService.java
@Service
public class OrdersService {
  private final OrdersRepository ordersRepository;

  public OrdersService(OrdersRepository ordersRepository) {
    this.ordersRepository = ordersRepository;
  }
}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}
}</code></pre>
<p><code>private readonly</code> in the constructor declares and assigns the field in one step, so the class body stays empty.</p>
<p>There's no component scanning. Spring finds <code>@Service</code> classes on the classpath; Nest creates only the providers a module lists. Every provider belongs to a <strong>module</strong>:</p>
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
<p>Modules are also a boundary that Spring's application context doesn't have. A provider is visible only inside its own module, unless the module lists it in <code>exports</code> and another module adds the module to its <code>imports</code>. <code>@Import</code> in Spring merges configuration into one context; <code>imports</code> in Nest makes the exported providers of another module available, and nothing else. See <a href="#/modules">Modules</a>.</p>
<p>When a dependency can't be resolved, the application fails at startup with an error that names the class, the missing dependency and the module, much as Spring fails on an unsatisfied dependency.</p>
<h3 id="interfaces-and-qualifiers">Interfaces and qualifiers</h3>
<p>In Spring, a constructor can ask for an interface, and the container finds the bean that implements it. TypeScript interfaces are erased during compilation, so Nest can't see them at runtime. Use an <strong>abstract class</strong> as the contract instead. It exists at runtime, so it works as the injection token:</p>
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
<p>A class that needs it declares <code>private readonly paymentGateway: PaymentGateway</code> in its constructor, as with any other provider. Where Spring uses <code>@Qualifier</code> to pick one of several beans of the same type, Nest uses a string or <code>Symbol</code> token and the <code>@Inject()</code> decorator. See <a href="#/fundamentals/custom-providers#interfaces-and-abstract-classes">Interfaces and abstract classes</a>.</p>
<h2 id="configuration-and-bean-become-factory-providers"><code>@Configuration</code> and <code>@Bean</code> become factory providers</h2>
<p>A <code>@Bean</code> method builds an object that isn't a class you own, or that needs setup:</p>
<pre data-lang="java"><code>// StorageConfig.java
@Configuration
public class StorageConfig {
  @Bean
  public S3Client s3Client(StorageProperties properties) {
    return S3Client.builder().region(Region.of(properties.region())).build();
  }
}</code></pre>
<p>In Nest, it's a <strong>factory provider</strong>. <code>inject</code> lists the providers that are passed to the factory, in order:</p>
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
<p>The factory can be <code>async</code>, and Nest waits for it before it creates the providers that depend on it. See <a href="#/fundamentals/custom-providers#factory-providers-usefactory">Factory providers</a> and <a href="#/fundamentals/async-providers">Asynchronous providers</a>.</p>
<p>Spring Boot starters configure themselves from the classpath and properties. Nest packages ship <strong>dynamic modules</strong> that you import and configure explicitly: <code>ConfigModule.forRoot()</code>, <code>TypeOrmModule.forRootAsync()</code>, <code>ScheduleModule.forRoot()</code>. Nothing is configured by being installed.</p>
<h2 id="scopes-and-lifecycle">Scopes and lifecycle</h2>
<table>
<thead>
<tr>
<th>Spring</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td>Singleton (default)</td>
<td><code>Scope.DEFAULT</code> (default)</td>
</tr>
<tr>
<td><code>@Scope("prototype")</code></td>
<td><code>Scope.TRANSIENT</code>: a new instance for each class that injects it</td>
</tr>
<tr>
<td><code>@RequestScope</code></td>
<td><code>Scope.REQUEST</code></td>
</tr>
<tr>
<td><code>@PostConstruct</code></td>
<td><code>onModuleInit()</code></td>
</tr>
<tr>
<td><code>ApplicationRunner</code>, <code>ApplicationReadyEvent</code></td>
<td><code>onApplicationBootstrap()</code></td>
</tr>
<tr>
<td><code>@PreDestroy</code></td>
<td><code>onModuleDestroy()</code>, <code>onApplicationShutdown()</code></td>
</tr>
</tbody></table>
<p>A request-scoped bean in Spring is injected into singletons through a proxy. Nest has no proxies: a provider that injects a request-scoped provider becomes request-scoped too, up to the controller, and each request creates the whole chain again. Keep providers singletons. When a provider needs something from the current request, such as the user or the tenant, read it from an <code>AsyncLocalStorage</code> store, which plays the role of a <code>ThreadLocal</code>. See <a href="#/recipes/async-local-storage">Async local storage</a>.</p>
<p>Spring Boot registers a JVM shutdown hook, so <code>@PreDestroy</code> methods run on <code>SIGTERM</code> without any setup. Nest runs <code>onModuleDestroy()</code> and <code>onApplicationShutdown()</code> on a signal only after you call <code>app.enableShutdownHooks()</code> in <code>main.ts</code>. See <a href="#/fundamentals/lifecycle-events#application-shutdown">Application shutdown</a>.</p>
<h2 id="controllers">Controllers</h2>
<p>A Spring controller:</p>
<pre data-lang="java"><code>// OrdersController.java
@RestController
@RequestMapping("/orders")
public class OrdersController {
  private final OrdersService ordersService;

  public OrdersController(OrdersService ordersService) {
    this.ordersService = ordersService;
  }

  @GetMapping
  public List&lt;Order&gt; findAll(@RequestParam(defaultValue = "0") int page) {
    return ordersService.findAll(page);
  }

  @GetMapping("/{id}")
  public Order findOne(@PathVariable String id) {
    return ordersService.findOne(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Order create(@Valid @RequestBody CreateOrderRequest request) {
    return ordersService.create(request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void remove(@PathVariable String id) {
    ordersService.remove(id);
  }
}</code></pre>
<p>The same controller in Nest:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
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
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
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
<li>Route parameters are written <code>:id</code>, where Spring wraps the name in braces.</li>
<li>A <code>POST</code> handler answers <code>201 Created</code> by default, and every other method <code>200 OK</code>. <code>@HttpCode()</code> changes it.</li>
<li>Handlers can be <code>async</code> and return a <code>Promise</code>. Nest waits for it and serializes the result as JSON, as Spring does with Jackson.</li>
<li>Query and route parameters arrive as strings. <code>ParseIntPipe</code> converts and validates one, as Spring's type conversion does.</li>
<li>There's no <code>ResponseEntity</code>. Return the body, set headers with <code>@Header()</code>, and throw an exception for an error status, such as <code>throw new NotFoundException()</code>. See <a href="#/exception-filters#built-in-http-exceptions">Built-in HTTP exceptions</a>.</li>
</ul>
<p>The controller is listed in its module's <code>controllers</code>, not discovered.</p>
<h2 id="validation">Validation</h2>
<p>Spring validates a <code>@Valid</code> request body with Bean Validation annotations:</p>
<pre data-lang="java"><code>// CreateOrderRequest.java
public record CreateOrderRequest(
  @NotBlank String customerId,
  @NotEmpty List&lt;@Valid OrderItem&gt; items,
  @Size(max = 500) String note
) {}</code></pre>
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
<p>Bind the pipe once for the whole application, the equivalent of <code>@Valid</code> on every body:</p>
<pre data-lang='typescript title="main.ts"'><code>app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));</code></pre>
<p><code>whitelist</code> drops properties the DTO doesn't declare, and <code>transform</code> turns the body into an instance of the DTO class. An invalid body gets a <code>400 Bad Request</code> that lists every failed rule.</p>
<p>Alternatively, describe the body with a <a href="https://standardschema.dev/">Standard Schema</a> library such as Zod, and the parameter's type is inferred from the schema. Bind <code>StandardSchemaValidationPipe</code> globally, and pass the schema with the <code>schema</code> option of <code>@Body()</code>:</p>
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
<p>See <a href="#/application/validation">Validation</a> for both pipes.</p>
<h2 id="exception-handling">Exception handling</h2>
<p>A <code>@RestControllerAdvice</code> maps exceptions to responses:</p>
<pre data-lang="java"><code>// ApiExceptionHandler.java
@RestControllerAdvice
public class ApiExceptionHandler {
  @ExceptionHandler(OrderNotFoundException.class)
  public ProblemDetail handle(OrderNotFoundException exception) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, exception.getMessage());
  }
}</code></pre>
<p>In Nest, it's an <strong>exception filter</strong>. <code>@Catch()</code> names the exception classes it handles:</p>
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
<p><code>HttpException</code> and its subclasses, such as <code>NotFoundException</code> and <code>ConflictException</code>, play the role of <code>ResponseStatusException</code>: throw one anywhere, and the built-in filter turns it into a JSON response with its status. Any other exception becomes a <code>500</code>. See <a href="#/exception-filters">Exception filters</a>.</p>
<h2 id="filters-interceptors-and-aspects">Filters, interceptors and aspects</h2>
<p>Spring has servlet filters, <code>HandlerInterceptor</code>s and AOP advice. Nest has four kinds of components around a route handler, and runs them in this order:</p>
<table>
<thead>
<tr>
<th>Nest</th>
<th>Runs</th>
<th>Spring counterpart</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/middleware">Middleware</a></td>
<td>Before routing, with the raw request and response</td>
<td>Servlet <code>Filter</code>, <code>OncePerRequestFilter</code></td>
</tr>
<tr>
<td><a href="#/guards">Guards</a></td>
<td>After routing, to decide whether the handler runs</td>
<td>The authorization part of the security filter chain, <code>HandlerInterceptor.preHandle()</code> returning <code>false</code></td>
</tr>
<tr>
<td><a href="#/interceptors">Interceptors</a></td>
<td>Around the handler, with access to its result</td>
<td><code>HandlerInterceptor</code>, <code>@Around</code> advice on controllers</td>
</tr>
<tr>
<td><a href="#/pipes">Pipes</a></td>
<td>On each argument, before the handler</td>
<td>Type conversion and validation</td>
</tr>
<tr>
<td><a href="#/exception-filters">Exception filters</a></td>
<td>When anything above throws</td>
<td><code>@ControllerAdvice</code></td>
</tr>
</tbody></table>
<p>An interceptor that logs how long each request took:</p>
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
<p>Interceptors wrap route handlers (and message and event handlers in microservices and gateways), not arbitrary methods. There's no general-purpose AOP: no <code>@Transactional</code>, <code>@Cacheable</code> or <code>@Retryable</code> on a method of any bean. Nest packages cover those cases on route handlers, such as <code>CacheInterceptor</code> in <a href="#/data/caching">Caching</a> and <code>@Retry()</code> in <a href="#/reliability/resilience">Resilience</a>, and with an explicit API inside services, such as Resilience's policy objects and the transaction callback in <a href="#/migrating/spring-boot#data-access">Data access</a> below.</p>
<h2 id="security">Security</h2>
<p>With <code>@nestjs/authentication</code>, every route requires a signed-in user from the moment the module is registered, as with Spring Security's <code>anyRequest().authenticated()</code>. A credential provider, the counterpart of an <code>AuthenticationProvider</code>, reads a session cookie, a bearer token or an API key and loads the user. <code>@Public()</code> opens a route, like <code>permitAll()</code>, and <code>@CurrentUser()</code> injects the user, like <code>@AuthenticationPrincipal</code>:</p>
<pre data-lang="java"><code>// MeController.java
@RestController
public class MeController {
  @GetMapping("/me")
  public User me(@AuthenticationPrincipal User user) {
    return user;
  }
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
<p>Besides server-side sessions, password hashing and OpenID Connect sign-in, the package ships flows that Spring applications usually write themselves, such as sign-up, email verification and password reset links, TOTP two-factor authentication, rotating refresh tokens and API keys that users create and revoke. See <a href="#/security/authentication">Authentication</a>.</p>
<p>For method security, <code>@nestjs/authorization</code> replaces <code>@PreAuthorize</code> expressions with <strong>policies</strong>: classes whose methods decide whether a user may do something, type-checked against the routes that use them. Like the authentication guard, its guard denies by default, so a route that declares no check is closed:</p>
<pre data-lang="java"><code>// ProductsController.java
@PostMapping
@PreAuthorize("hasRole('STAFF')")
public Product create(@Valid @RequestBody CreateProductRequest request) {
  return productsService.create(request);
}</code></pre>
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
<p>Checks that depend on a record, such as "customers see only their own orders", go in the service with <code>AuthorizationService.authorize()</code>, much like <code>@PostAuthorize</code>. See <a href="#/security/authorization">Authorization</a>.</p>
<h2 id="configuration-and-profiles">Configuration and profiles</h2>
<p>Spring Boot reads <code>application.yml</code>, profile-specific files and environment variables. <code>@nestjs/config</code> reads <code>.env</code> files and environment variables, with the environment winning over the files, and validates them at startup:</p>
<pre data-lang="yaml"><code># application.yml
orders:
  page-size: 20
  payments-url: https://payments.example.com</code></pre>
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
<p>With several files in <code>envFilePath</code>, the first one that defines a variable wins, so <code>.env.production</code> overrides <code>.env</code>, as <code>application-prod.yml</code> overrides <code>application.yml</code>. Nest has no profiles of its own; <code>NODE_ENV</code> is the usual switch.</p>
<p><code>@Value</code> becomes <code>ConfigService.get()</code>, or <code>getOrThrow()</code> for a required value. For a typed group of settings, the counterpart of a <code>@ConfigurationProperties</code> class, <code>registerAs()</code> declares a namespace, and <code>ConfigType</code> types it where it's injected:</p>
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
<p><code>@ConditionalOnProperty</code> has a counterpart in <code>ConditionalModule.registerWhen()</code>, which imports a module only when an environment variable allows it. See <a href="#/application/configuration">Configuration</a>.</p>
<h2 id="data-access">Data access</h2>
<p>Spring Data JPA's entities and repositories map most directly to TypeORM, through <code>@nestjs/typeorm</code>. An entity is a decorated class, and the module registers a repository for it:</p>
<pre data-lang="java"><code>// Order.java
@Entity
@Table(name = "orders")
public class Order {
  @Id @GeneratedValue(strategy = GenerationType.UUID)
  private String id;

  @Column(nullable = false)
  private String customerId;

  @Enumerated(EnumType.STRING)
  private OrderStatus status;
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
<p>There are no derived query methods: <code>findByCustomerIdAndStatus()</code> becomes <code>findBy()</code> with an object of conditions, and anything more complex goes through TypeORM's query builder. <code>@InjectRepository(Order)</code> names the entity because generic type arguments don't exist at runtime, so Nest can't tell <code>Repository&lt;Order&gt;</code> from <code>Repository&lt;Customer&gt;</code> by the type alone.</p>
<p>There's no <code>@Transactional</code> either. Run the queries of a transaction inside a callback, and they commit when it resolves and roll back when it throws:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>// constructor(private readonly dataSource: DataSource) {}, from 'typeorm'
async place(dto: CreateOrderDto) {
  return this.dataSource.transaction(async (manager) =&gt; {
    const order = await manager.save(Order, { customerId: dto.customerId });
    await manager.insert(OrderItem, dto.items.map((item) =&gt; ({ ...item, orderId: order.id })));
    return order;
  });
}</code></pre>
<p>If you'd rather write typed SQL than map entities, <a href="#/data/drizzle">Drizzle</a> is the other first-party option, closer to jOOQ than to JPA. <a href="#/data/prisma">Prisma</a>, <a href="#/data/mikroorm">MikroORM</a>, whose unit of work is the closest to a JPA persistence context, and <a href="#/data/mongodb">Mongoose</a> work too. Flyway and Liquibase migrations become the ORM's own migration tool. See <a href="#/data/overview">Data</a>.</p>
<h2 id="scheduling-events-and-background-work">Scheduling, events and background work</h2>
<p><code>@Scheduled</code> becomes <code>@Cron()</code>, <code>@Interval()</code> or <code>@Timeout()</code> from <code>@nestjs/schedule</code>. Both use six-field cron expressions with seconds first, although in Nest the seconds field is optional:</p>
<pre data-lang="java"><code>// InvoiceJobs.java
@Scheduled(cron = "0 0 2 * * *")
public void exportInvoices() { ... }</code></pre>
<pre data-lang='typescript title="invoices/invoice.jobs"'><code>import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class InvoiceJobs {
  @Cron('0 0 2 * * *')
  async exportInvoices() {
    // ...
  }
}</code></pre>
<p>A scheduled job runs on every instance of the application, as <code>@Scheduled</code> does. Where Spring applications use ShedLock, add <code>@OnOneInstance()</code> from <code>@nestjs/locks</code>. See <a href="#/application/task-scheduling">Task scheduling</a> and <a href="#/reliability/locks">Distributed locks</a>.</p>
<p><code>ApplicationEventPublisher</code> and <code>@EventListener</code> become <code>EventEmitter2.emit()</code> and <code>@OnEvent()</code> from <code>@nestjs/event-emitter</code>. <code>@Async</code> has no counterpart, because I/O in Node.js is already asynchronous: an <code>async</code> method that awaits a database or an HTTP call doesn't hold a thread while it waits. Work that should leave the request entirely, such as sending emails or generating reports, goes to a queue with <code>@nestjs/bullmq</code>. See <a href="#/application/events">Events</a> and <a href="#/application/queues">Queues</a>.</p>
<h2 id="calling-other-services">Calling other services</h2>
<p><code>RestClient</code> and <code>WebClient</code> become <code>HttpClient</code> from <code>@nestjs/http-client</code>, built on Node's <code>fetch</code>, with base URLs, timeouts, retries and named clients. Resilience4j's timeouts, retries, circuit breakers and bulkheads become decorators from <code>@nestjs/resilience</code>. See <a href="#/application/http-client">HTTP client</a> and <a href="#/reliability/resilience">Resilience</a>.</p>
<h2 id="health-checks-and-observability">Health checks and observability</h2>
<p>Actuator's health endpoints become a controller that uses <code>@nestjs/terminus</code>, with indicators for databases, HTTP dependencies, disk and memory:</p>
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
<p><code>@Public()</code> is only needed with <code>@nestjs/authentication</code>, which closes every route by default. See <a href="#/reliability/terminus">Health checks</a>. For traces, errors and metrics of the running application, the role Micrometer and an APM agent play in Spring, see <a href="#/observability/overview">NestJS Observe</a>.</p>
<h2 id="openapi">OpenAPI</h2>
<p>springdoc-openapi becomes <code>@nestjs/swagger</code>, which builds the document from controllers and DTOs and serves Swagger UI:</p>
<pre data-lang='typescript title="main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder().setTitle('Orders API').setVersion('1.0').build();
SwaggerModule.setup('api', app, () =&gt; SwaggerModule.createDocument(app, config));</code></pre>
<p>Swagger UI is then at <code>/api</code>. The <a href="#/openapi/cli-plugin">CLI plugin</a> reads property types and optionality from the TypeScript source at build time, so DTOs don't need an <code>@ApiProperty()</code> on every field. Zod and other Standard Schema schemas describe the document too. See <a href="#/openapi/introduction">OpenAPI</a>.</p>
<h2 id="testing">Testing</h2>
<p>A testing module with <a href="https://github.com/ladjs/supertest">Supertest</a> takes the place of MockMvc. Like <code>@WebMvcTest</code>, the test below creates only the controller, with a fake service in place of the real one:</p>
<pre data-lang="java"><code>// OrdersControllerTest.java
@WebMvcTest(OrdersController.class)
class OrdersControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean OrdersService ordersService;

  @Test
  void returnsAnOrder() throws Exception {
    when(ordersService.findOne("42")).thenReturn(new Order("42", "c-1", OrderStatus.PENDING));
    mvc.perform(get("/orders/42")).andExpect(status().isOk()).andExpect(jsonPath("$.id").value("42"));
  }
}</code></pre>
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
<p>For the counterpart of <code>@SpringBootTest</code>, import <code>AppModule</code> instead, and replace providers with <code>overrideProvider()</code>, as <code>@MockitoBean</code> does. New projects use <a href="https://vitest.dev/">Vitest</a> as the test runner, in place of JUnit and Mockito. Unit tests can also create the class under test with <code>new</code> and pass fakes to its constructor, since a provider is a plain class. See <a href="#/fundamentals/testing">Testing</a>.</p>
<h2 id="whats-different">What's different</h2>
<p>The mappings above hold for structure. These are the differences that change how you write code.</p>
<p><strong>One thread, an event loop, no thread pool.</strong> A Spring MVC application gives each request a thread, and a blocked thread blocks only its own request. Node.js runs your code on one thread, and while a request waits for the database, others run. That makes I/O cheap: thousands of concurrent requests need no thread pool tuning, much like WebFlux or virtual threads. But CPU-heavy work in a handler, such as hashing a large file or a long synchronous loop, stalls every other request in the process. Move it to a <a href="#/application/queues">queue</a> or a worker thread, and run several processes or containers to use several cores. Database drivers and HTTP clients are asynchronous, so I/O code is <code>await</code>ed rather than blocking.</p>
<p><strong>No <code>ThreadLocal</code>.</strong> Requests share one thread, so per-request state lives in <code>AsyncLocalStorage</code>, which follows the request through <code>await</code>s. See <a href="#/recipes/async-local-storage">Async local storage</a>.</p>
<p><strong>Dependency injection runs on decorator metadata.</strong> The TypeScript compiler records the constructor parameter types of decorated classes (<code>emitDecoratorMetadata</code>), and Nest reads them when the application starts. There's no classpath scanning, no bytecode generation and no proxies. Interfaces and generic type arguments don't survive compilation, which is why injection uses classes, abstract classes or tokens. The upside of having no proxies is that there's no self-invocation trap: a method calling another method of the same class behaves like any method call.</p>
<p><strong>Types are a compile-time check.</strong> Jackson creates the class a handler declares and Bean Validation checks it. In Nest, a request body is plain JSON, and only a <a href="#/application/validation">validation pipe</a> checks and converts it. The same applies to anything that crosses a process boundary: a database row, a queue message, the response of another service.</p>
<p><strong>Decorators are functions.</strong> A Java annotation is passive metadata that a framework reads by reflection. A TypeScript decorator is a function that runs when the class is defined, and Nest's decorators use it to record the metadata it reads later. Nest uses TypeScript's <code>experimentalDecorators</code>, which generated projects enable for you.</p>
<p><strong>Numbers are doubles.</strong> JavaScript's <code>number</code> is a 64-bit float, and there's no <code>BigDecimal</code>. Keep money in integer cents, or use a decimal library and your database's <code>numeric</code> type, which most drivers return as a string.</p>
<p><strong>ES modules and npm.</strong> Nest 12 packages are ES modules, and a project generated as ESM imports local files with a <code>.js</code> extension, even from <code>.ts</code> files, because that's the name of the compiled file. npm and <code>package.json</code> take the place of Maven or Gradle, <code>tsc</code> or <a href="#/recipes/swc">SWC</a> the place of <code>javac</code>, and the build output is plain JavaScript that runs on Node.js, with no JVM to tune. See <a href="#/migration-guide#esm-packages">ESM packages</a>.</p>
<p><strong>Fewer decisions are made for you by the classpath.</strong> Nothing is configured because a package is installed. Each module you use is imported and configured in code, so what an application does at startup can be read from its modules.</p>
`
})
