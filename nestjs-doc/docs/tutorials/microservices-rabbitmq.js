registerDocument("/tutorials/microservices-rabbitmq", {
  ko: `<p>NestJS 및 RabbitMQ와 함께 Node.js 및 TypeScript에서 microservice를 빌드하십시오. 이벤트, 요청 응답, 레포시, 죽은 문자 및 손실 된 메시지.</p>
<p>이 애플리케이션은 두 가지 서비스에서 작은 온라인 상점 분할. 주문 서비스는 주문이 걸리는 HTTP API이며 PostgreSQL에서 유지하십시오. 이행 서비스는 자체 데이터베이스를 가진 노동자입니다: 그것은 모든 주문에 대한 선적을 준비합니다. <a href="https://www.rabbitmq.com/">RabbitMQ</a>를 통해 서비스 대화, <code>@nestjs/microservices</code>의 RabbitMQ 수송. 메시지 보내기는 한 통화입니다. 작업은 그 주위에 무슨 일이 일어나는지: 메시지를 통해 반도 충돌 서비스, 때마다 실패 메시지, 두 번 도착하는 메시지, 주문 커밋 때 아래로 브로커, 그리고 대답하지 않는 서비스.</p>
<p>결국 두 서비스가 될 것입니다.</p>
<ul>
<li>One <a href="#/cli/monorepo#monorepo-mode">Nest CLI monorepo</a>에서 라이브, 그리고 라이브러리에서 Zod schemas로 메시지 계약을 공유, 보낸 사람에 의해 검증 및 수신기에 의해. <a href="#/cli/libraries">↗ library</a></li>
<li>거래 아웃 박스를 통해 출판된 <code>order.placed</code> 이벤트와 모든 주문 발표: 이 명령은 절대로 발표되지 않고, 심지어 RabbitMQ가 다운되었을 때 발표되지 않고, 절대로 약속하지 않습니다. <a href="#/reliability/outbox">↗ transactional outbox</a></li>
<li>Acknowledge는 한 번만 처리됩니다. 그래서 충돌하거나 잃어버린 작업자는 아무것도 잃지 않습니다.</li>
<li>실패한 사건을 경계를 끄는 시간의 수를 재기하고, 그 후에 죽은 letter 큐로 이동하고, 그 계약이 한 번에 끊는 메시지를 이동합니다.</li>
<li>RabbitMQ가 적어도 한 번만 전달하더라도 각 이벤트를 처리하십시오.</li>
<li>주문의 배송이 시간 내에 요청되고, 답변이 없을 때 503을 가진 HTTP 클라이언트에 응답하는 데 도움이되는 서비스를 요청하십시오.</li>
<li>여러 worker 인스턴스 사이의 이벤트를 공유하고, 인스턴스가 종료될 때 비행에서 이벤트를 완료합니다.</li>
<li>실제 RabbitMQ 및 PostgreSQL에 대한 테스트에서 모두 입증되었습니다.</li>
</ul>
<p>주문 서비스는 로그인이 없습니다., 각 다른 서비스에 대해 이야기하는 서비스에 대한이 튜토리얼을 계속하십시오. 추가하려면, JWT 인증과 REST API를 구축하십시오., 그 협약 (Zod validation, 시작시 설정, 보안 헤더, CORS, OpenAPI, JSON 로그, 상태 검사) 두 서비스 모두 따르십시오. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ Build a REST API with JWT authentication</a></p>
<p>이 주문 서비스의 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /orders</code>, <code>GET /orders/:id</code>, <code>GET /health/live</code>, <code>GET /health/ready</code>, <code>GET /docs</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#build-the-orders-api">주문 API를 구축합니다.</a></td>
</tr>
<tr>
<td><code>GET /orders/:id/shipment</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#ask-another-service-with-request-response">요청 응답으로 다른 서비스</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-microservices-rabbitmq로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-microservices-rabbitmq">↗ nestjs/example-microservices-rabbitmq</a></p>
</blockquote>
<p>그리고 이들은 서비스 사이 메시지입니다:</p>
<table>
<thead>
<tr>
<th>메시지</th>
<th>스타일</th>
<th>Queue</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>order.placed</code></td>
<td>이벤트를 설명합니다. 주문에서 성취.</td>
<td><code>fulfillment.events</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#publish-events-with-the-transactional-outbox">거래 아웃 박스와 함께 이벤트를 게시</a></td>
</tr>
<tr>
<td><code>shipment.find</code></td>
<td>요청 응답, 완료하기 위해 주문</td>
<td><code>fulfillment.requests</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#ask-another-service-with-request-response">요청 응답으로 다른 서비스</a></td>
</tr>
</tbody></table>
<p>Node.js 22 이상 필요하며, RabbitMQ와 PostgreSQL을 실행하기 위해 Docker가 필요합니다.</p>
<h2 id="create-the-workspace">workspace를 만듭니다.</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하여 프로젝트를 작성한 후 두 번째 애플리케이션과 라이브러리를 추가합니다. 프로젝트가 워크스페이스를 모노레포 모드로 변환합니다. 각 애플리케이션은 <code>apps/</code>로 이동하고 라이브러리는 <code>libs/</code>로 이동하며 <code>@app/contracts</code>로 모두 가져갈 수 있습니다. <a href="#/cli/monorepo#monorepo-mode">↗ monorepo mode</a></p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders --directory shop
$ cd shop
$ nest generate app fulfillment
$ nest generate library contracts --prefix @app</code></pre>
<p><code>nest new</code>은 <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, 작업 공간의 <code>package.json</code>를 설치하고, 주문 애플리케이션에 연결하여 생성합니다. <code>nest generate app</code>는 의존성을 유지하지만 SDK를 애플리케이션에 연결하지 않습니다. 서비스 자체는 와이어 아래에 파일이 두 개로, 각각 <code>serviceId</code>의 자체로, 그래서 각 서비스 보고서는 자신의 이름 아래.</p>
<p>모두는 모두 작업 공간의 뿌리에서 실행, 그것의 1 <code>package.json</code>의 의존과. JWT 튜토리얼의 <a href="#/http/performance#node-adapter">Node 어댑터</a> 및 패키지를 설치 한 다음 <code>@nestjs/microservices</code>는 RabbitMQ 운송 요구 사항 및 <code>@nestjs/outbox</code>을 두 패키지로 설치합니다. CLI가 설치되지 않은 Express 어댑터와 supertest:</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express supertest @types/supertest
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/swagger @nestjs/terminus
$ npm i --save @nestjs/microservices amqplib amqp-connection-manager @nestjs/outbox
$ npm i --save-dev drizzle-kit@rc @types/pg</code></pre>
<p>CLI는 각 프로젝트의 샘플 컨트롤러, 서비스 및 테스트를 생성했습니다. 제거; 이 튜토리얼의 모든 파일은 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ rm -r apps/orders/src apps/orders/test apps/fulfillment/src apps/fulfillment/test libs/contracts/src</code></pre>
<p>관리 UI 및 PostgreSQL을 사용하여 RabbitMQ를 실행하십시오. 각 서비스는 데이터를 소유하므로 각각 자체 데이터베이스를 가져와 다른 테이블을 읽지 마십시오.</p>
<pre data-lang="bash"><code>$ docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:4-management
$ docker run -d --name shop-db -e POSTGRES_PASSWORD=shop -p 5432:5432 postgres:17
$ docker exec shop-db psql -U postgres -c "CREATE DATABASE orders" -c "CREATE DATABASE fulfillment"</code></pre>
<p>관리 UI는 <code>http://localhost:15672</code>에, 사용자 <code>guest</code> 및 암호 <code>guest</code>. 그것은 큐, 그에 메시지와 각의 소비자, 즉 다음 섹션이 무엇인지 볼 수있는 가장 빠른 방법이다.</p>
<p>각 서비스는 <code>.env</code> 파일에서 자신의 구성을 읽습니다. 주문 서비스는 <code>apps/orders/.env</code>입니다.</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:shop@localhost:5432/orders
RABBITMQ_URL=amqp://guest:guest@localhost:5672</code></pre>
<p>이행 서비스는 <code>apps/fulfillment/.env</code>이며, 자체 데이터베이스가 있습니다.</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:shop@localhost:5432/fulfillment
RABBITMQ_URL=amqp://guest:guest@localhost:5672</code></pre>
<h2 id="share-the-message-contracts">메시지 계약을 공유합니다.</h2>
<p>메시지는 별도로 배치되는 두 서비스 사이에 API이므로, 그 모양은 HTTP 엔드포인트와 동일한 관리가 필요합니다. 계약은 Zod 스키마와 같이 라이브러리에 살고 있습니다. 주문 서비스는 그것을 보내기 전에 모든 이벤트를 확인하고, 이행 서비스는 모든 메시지를 수신합니다.</p>
<p><code>order.placed</code> 이벤트, 그리고 outbox가 그것에 포장을 봉투:</p>
<pre data-lang='typescript title="libs/contracts/src/orders.events"'><code>import { z } from 'zod';

export const ORDER_PLACED = 'order.placed';

const item = z.object({
  sku: z.string().trim().min(1).max(64),
  quantity: z.number().int().min(1).max(100),
});

export const orderPlacedSchema = z.object({
  orderId: z.uuid(),
  customerEmail: z.email(),
  shippingAddress: z.string().trim().min(1).max(500),
  items: z.array(item).min(1).max(50),
  placedAt: z.iso.datetime(),
});
export type OrderPlaced = z.infer&lt;typeof orderPlacedSchema&gt;;

/**
 * What the outbox relay publishes: the message's id, which stays the same
 * when the message is published again, and the event itself as the payload.
 */
export const outboxEnvelope = &lt;T extends z.ZodType&gt;(payload: T) =&gt;
  z.object({
    id: z.string().min(1),
    topic: z.string(),
    key: z.string().nullable(),
    headers: z.record(z.string(), z.string()),
    createdAt: z.number(),
    payload,
  });

export const orderPlacedEnvelopeSchema = outboxEnvelope(orderPlacedSchema);
export type OrderPlacedEnvelope = z.infer&lt;typeof orderPlacedEnvelopeSchema&gt;;</code></pre>
<p>선적 및 그 대답에 대한 요청 :</p>
<pre data-lang='typescript title="libs/contracts/src/fulfillment.requests"'><code>import { z } from 'zod';

export const FIND_SHIPMENT = 'shipment.find';

export const findShipmentSchema = z.object({ orderId: z.uuid() });
export type FindShipment = z.infer&lt;typeof findShipmentSchema&gt;;

export const shipmentSchema = z.object({
  orderId: z.uuid(),
  status: z.enum(['preparing', 'shipped']),
  items: z.array(z.object({ sku: z.string(), quantity: z.number() })),
  createdAt: z.iso.datetime(),
});
export type Shipment = z.infer&lt;typeof shipmentSchema&gt;;</code></pre>
<p>큐는 계약의 일부입니다. RabbitMQ 수송은 양쪽에 큐를 선언합니다. 소비자는 청취를 시작했을 때 소비자와 연결될 때 모든 생산자가, 그래서 소비자가 여전히 땅에 queue를 가지고 있기 전에 보내진 메시지가 있습니다. RabbitMQ는 기존 큐 (<code>PRECONDITION_FAILED</code> 및 채널 닫기)와 다른 옵션이 선언을 거부하므로 양쪽 모두 여기에서 가져가야합니다.</p>
<pre data-lang='typescript title="libs/contracts/src/queues.ts"'><code>import type { RmqOptions } from '@nestjs/microservices';

type QueueOptions = NonNullable&lt;RmqOptions['options']&gt;['queueOptions'];

/** How long the orders service waits for an answer from the fulfillment service. */
export const REQUEST_TIMEOUT_MS = 3_000;

export const FULFILLMENT_EVENTS_QUEUE = 'fulfillment.events';
export const FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE = 'fulfillment.events.dead';

/**
 * The consumer and every producer declare the queue, with the same options:
 * RabbitMQ refuses a declaration that differs from the queue's.
 */
export const fulfillmentEventsQueueOptions: QueueOptions = {
  durable: true,
  arguments: {
    // Replicated across the cluster's nodes, and counts deliveries.
    'x-queue-type': 'quorum',
    // An event whose consumer dies before acknowledging it, 5 times over,
    // is dead-lettered: it's probably what kills the consumer.
    'x-delivery-limit': 5,
  },
  deadLetterExchange: '',
  deadLetterRoutingKey: FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE,
};

export const FULFILLMENT_REQUESTS_QUEUE = 'fulfillment.requests';

export const fulfillmentRequestsQueueOptions: QueueOptions = {
  durable: true,
  // A request nobody took within the caller's timeout is dropped: the caller gave up.
  messageTtl: REQUEST_TIMEOUT_MS,
};</code></pre>
<ul>
<li><strong>두 개의 큐.</strong> 이벤트 및 요청은 자신의 큐에 이동. 이벤트 큐에 요청은 모든 이벤트를 앞서 기다리고 있습니다, 그리고 주문의 파열 후 그것은 시간을 아웃 할 것입니다.</li>
<li><strong>이벤트에 대한 quorum 큐.</strong> Quorum queues는 RabbitMQ 클러스터의 노드를 가로지르며, <code>x-delivery-limit</code> redeliveries 후, 브로커가 다시 전달하는 메시지가 나옵니다. RabbitMQ 4는 소비자의 연결이 메시지를 인정하기 전에 공급을 계산하므로 소비자가 메시지를 수신 할 때 메시지 자체를 재조정하지 않도록 제한은 소비자를 매번 죽일 수있는 이벤트를 잡습니다. 단순히 실패 이벤트의 반향은 노동자에 의해 계산됩니다, 재리에서, 그 후 죽은 자로. <a href="#/tutorials/microservices-rabbitmq#retry-then-dead-letter">↗ Retry, then dead-letter</a></li>
<li>죽은 편지 큐. <code>deadLetterExchange: ''</code>은 큐 이름에 의해 경로, 그래서 브로커의 죽은 문자 <code>fulfillment.events.dead</code>로 이동, 노동자가 자신의 이동.</li>
<li>요청을 위해 살고있는 시간. 콜러의 타임 아웃보다 더 긴 큐에 기다릴 요청은 아무도에 응답되므로 브로커가 방울합니다.</li>
</ul>
<p>라이브러리의 항목 파일 내보내기 모든 3:</p>
<pre data-lang='typescript title="libs/contracts/src/index.ts"'><code>export * from './fulfillment.requests.js';
export * from './orders.events.js';
export * from './queues.js';</code></pre>
<h2 id="build-the-orders-api">주문 API를 구축합니다.</h2>
<p>주문 서비스는 JWT 튜토리얼과 같은 HTTP API입니다. Node 어댑터에서 시작시 검증된 구성으로. 브로커의 URL은 데이터베이스에 가입합니다.</p>
<pre data-lang='typescript title="apps/orders/src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  RABBITMQ_URL: z.url({ protocol: /^amqps?$/ }),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>순서는 JSON으로 항목을 유지, 이벤트가 수행 방법:</p>
<pre data-lang='typescript title="apps/orders/src/database/schema.ts"'><code>import { jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export interface OrderItem {
  sku: string;
  quantity: number;
}

export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  customerEmail: text('customer_email').notNull(),
  shippingAddress: text('shipping_address').notNull(),
  items: jsonb('items').$type&lt;OrderItem[]&gt;().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;</code></pre>
<p>각 서비스는 자체 <code>drizzle.config.ts</code> 및 마이그레이션 폴더가 있습니다. drizzle-kit는 작업 공간의 루트에서 실행되므로 config는 서비스의 <code>.env</code> 자체를로드합니다.</p>
<pre data-lang='typescript title="apps/orders/drizzle.config"'><code>import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

// Locally, the service's .env file; in CI and production, the environment.
if (existsSync('apps/orders/.env')) {
  process.loadEnvFile('apps/orders/.env');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './apps/orders/src/database/schema.ts',
  out: './apps/orders/drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>첫 번째 마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --config apps/orders/drizzle.config.ts --name=orders
$ npx drizzle-kit migrate --config apps/orders/drizzle.config.ts</code></pre>
<p>요청 몸은 서비스 세트가 없는 이벤트의 스키마이므로 API는 이벤트가 거부될 순서도 허용되지 않습니다.</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.schemas"'><code>import { orderPlacedSchema } from '@app/contracts';
import type { z } from 'zod';

// The request body is the event without the fields the service sets.
export const placeOrderSchema = orderPlacedSchema.pick({ customerEmail: true, shippingAddress: true, items: true });
export type PlaceOrderDto = z.infer&lt;typeof placeOrderSchema&gt;;</code></pre>
<p>관제사 장소 및 읽는 순서:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { placeOrderSchema, type PlaceOrderDto } from './orders.schemas.js';
import { OrdersService } from './orders.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  place(@Body({ schema: placeOrderSchema }) dto: PlaceOrderDto) {
    return this.ordersService.place(dto);
  }

  @Get(':id')
  findOne(@Param('id', orderId) id: string) {
    return this.ordersService.findOne(id);
  }
}</code></pre>
<p>주문 모듈은 다음 섹션이 작성한 서비스로 등록합니다.</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>상태 검사는 인증 데코레이터가없는 JWT 튜토리얼입니다. Readiness는 데이터베이스를 확인합니다. 그것은 RabbitMQ를 확인하지 않습니다, 목적에: 브로커가 다운 동안, 서비스는 주문 복용 유지, 다음 섹션으로, 그래서 부하 잔액에서 그것을 복용하는 것은 실패한 순서로 지연 된 선적을 회전 할 것 이다:</p>
<pre data-lang='typescript title="apps/orders/src/health/database.health"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { HealthIndicatorService } from '@nestjs/terminus';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class DatabaseHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(async () =&gt; {
        await this.db.execute(sql\`select 1\`);
      })
      .withTimeout('1s');
  }
}</code></pre>
<p>관제사는 liveness와 읽음을 드러냅니다:</p>
<pre data-lang='typescript title="apps/orders/src/health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health.js';

@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly database: DatabaseHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  // Not RabbitMQ: the transport reconnects by itself, and while the broker is
  // down, orders still commit, with their events kept in the outbox.
  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.database.isHealthy('database')]);
  }
}</code></pre>
<p>건강 모듈은 Terminus를 가져오기합니다.</p>
<pre data-lang='typescript title="apps/orders/src/health/health.module"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health.js';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [DatabaseHealthIndicator],
})
export class HealthModule {}</code></pre>
<p><code>main.ts</code>은 보안 헤더, <code>CORS_ORIGINS</code>의 CORS, JSON 로그, JWT 튜토리얼 (SET Security Headers 및 CORS 참조)에서 생산 및 OpenAPI 문서에 설정합니다. 그것은 <code>ObserveInstrument</code>를 전달, 다음 섹션 내보내기의 루트 모듈, 응용 옵션에서, 어댑터와 세 번째 인수: <a href="#/tutorials/rest-api-jwt-authentication#set-security-headers-and-cors">↗ Set security headers and CORS</a> <a href="#/tutorials/microservices-rabbitmq#publish-events-with-the-transactional-outbox">↗ the next section</a></p>
<pre data-lang='typescript title="apps/orders/src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // One JSON object per line in production; readable text in development.
  logger: new ConsoleLogger({ json: process.env.NODE_ENV === 'production' }),
});
app.useSecurityHeaders();
// On SIGTERM, the outbox relay finishes its publishes before the RabbitMQ client closes.
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

const document = new DocumentBuilder().setTitle('Orders API').setVersion('1.0').build();
SwaggerModule.setup('docs', app, () =&gt; SwaggerModule.createDocument(app, document));

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p>루트 모듈, 다음 섹션이 설명하는 outbox와 함께, 주문 서비스의 마지막 파일입니다.</p>
<h2 id="publish-events-with-the-transactional-outbox">거래 아웃 박스와 함께 이벤트를 게시</h2>
<p>주문이 진행되면, 이행 서비스는 그것에 대해 듣아야 합니다. 명백한 코드는 순서를 저장하고, 그 후에 <code>client.emit('order.placed', ...)</code>를 부르습니다. 두 가지는 두 가지 시스템에 쓰이며, 거래는 그에 맞지 않습니다. 프로세스가 죽거나 RabbitMQ가 두 개 사이에서 내려지면 주문이 존재하며 선적이 준비되지 않습니다. 첫 번째가 더 낫지 않다 : 삽입이 실패하면, 선적은 존재하지 않는 주문에 대비합니다.</p>
<p><a href="#/reliability/outbox">@nestjs/outbox</a>은 행으로 이벤트를 켭니다. <code>outbox.add()</code>는 순서대로 동일한 거래에서 그것을 삽입합니다, 그래서 둘 다 투입하거나 하지 않습니다. 릴레이는 그 후, retries는 브로커가 그들을 가지고 때까지. <code>ClientProxyTransport</code>는 <code>emit()</code>와 <code>ClientProxy</code>를 통해 게시되며, 같은 통화는 아웃 박스없이 만들 수 있으며, RabbitMQ 클라이언트의 <code>emit()</code>는 브로커가 메시지를 확인 한 후 완료됩니다 (추출자는 확인), 그래서 "추출"은 RabbitMQ가 그것을 의미한다.</p>
<p>이 서비스는 순서를 삽입하고 동일한 <code>tx</code>를 통해 사건을 추가합니다:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import { ORDER_PLACED, orderPlacedSchema } from '@app/contracts';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders, type Order } from '../database/schema.js';
import type { PlaceOrderDto } from './orders.schemas.js';

type Transaction = Parameters&lt;Parameters&lt;NodePgDatabase['transaction']&gt;[0]&gt;[0];

@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly outbox: Outbox&lt;Transaction&gt;,
  ) {}

  async place(dto: PlaceOrderDto): Promise&lt;Order&gt; {
    const order = await this.db.transaction(async (tx) =&gt; {
      const [order] = await tx.insert(orders).values(dto).returning();
      // Checked against the contract the consumer validates with: a payload it
      // would reject fails this request, and rolls the order back.
      const event = orderPlacedSchema.parse({
        orderId: order.id,
        customerEmail: order.customerEmail,
        shippingAddress: order.shippingAddress,
        items: order.items,
        placedAt: order.createdAt.toISOString(),
      });
      // Through tx: the message commits with the order, or not at all.
      await this.outbox.add(tx, { topic: ORDER_PLACED, key: order.id, payload: event });
      return order;
    });
    this.outbox.notify(); // publish now, instead of at the relay's next poll
    return order;
  }

  async findOne(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }
}</code></pre>
<ul>
<li><strong>이 이벤트는 거래에서 유효합니다.</strong> <code>orderPlacedSchema.parse()</code>은 이행 서비스를 거부하고 주문 롤을 다시합니다. 생산자의 버그는 처리 할 수없는 메시지를 보내 대신 500과 하나의 요청을 실패.</li>
<li><strong>키는 순서의 ID입니다.</strong> 같은 키와 메시지는 거래가 진행된 시간에 한 번에 게시되므로, 같은 순서 (예: 취소)에 대한 나중에 이벤트는 브로커에게이 것을 초과하지 않습니다.</li>
<li><code>notify()</code> 커밋이 릴레이를 깨어나면 이벤트가 다음 설문 조사에서 한 번에 진행됩니다.</li>
</ul>
<p>루트 모듈은 저장소와 outbox를 등록하고, RabbitMQ 클라이언트는 다음과 같이 출판합니다.</p>
<pre data-lang='typescript title="apps/orders/src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { createObserveModule } from '@nestjs/observe';
import { ClientProxyTransport, OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { FULFILLMENT_EVENTS_QUEUE, fulfillmentEventsQueueOptions } from '@app/contracts';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { OrdersModule } from './orders/orders.module.js';

export const FULFILLMENT_EVENTS = 'FULFILLMENT_EVENTS';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'orders',
    }),
    ConfigModule.forRoot({ isGlobal: true, envFilePath: 'apps/orders/.env', validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    OutboxModule.forRootAsync({
      imports: [
        ClientsModule.registerAsync([
          {
            name: FULFILLMENT_EVENTS,
            inject: [ConfigService],
            useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
              transport: Transport.RMQ,
              options: {
                urls: [config.get('RABBITMQ_URL', { infer: true })],
                queue: FULFILLMENT_EVENTS_QUEUE,
                queueOptions: fulfillmentEventsQueueOptions,
                // Written to disk by the broker, so a broker restart keeps them.
                persistent: true,
              },
            }),
          },
        ]),
      ],
      // Publishes with the client's emit(), which resolves once the broker confirmed the message.
      transports: { fulfillment: ClientProxyTransport(FULFILLMENT_EVENTS) },
      useFactory: () =&gt; ({
        relay: { pollInterval: '1s', publishTimeout: '10s' },
        // Retries for 30 to 60 minutes, through a broker outage, before dead-lettering.
        retry: { attempts: 70, backoff: { delay: '1s', maxDelay: '1m' } },
      }),
    }),
    OrdersModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    {
      // The outbox's messages, in this service's database (schema nest_outbox).
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong>PostgresOutboxStore</strong>은 주문 데이터베이스의 아웃 박스의 메시지를 유지, 자신의 스키마에서, <code>nest_outbox</code>, 그것은 개발 시작에 생성하고 마이그레이션 (당신의 데이터베이스에 메시지를 유지). 당신의 마이그레이션은 만들지 않습니다. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></li>
<li>클라이언트는 공유 큐와 그 옵션을 가지고, 그래서 노동자가 정확히 <code>fulfillment.events</code> 선언. <code>persistent: true</code>는 디스크에 각 메시지를 유지하기 위해 브로커를 요청: 클라이언트의 기본 <code>false</code>입니다.</li>
<li><code>ClientsModule</code>는 <code>ClientProxyTransport(FULFILLMENT_EVENTS)</code>가 아웃박스모듈 내부의 인스턴스를 나타낸 클래스이므로, 클라이언트를 이름을 기준으로 주입합니다.</li>
<li><strong>retry</strong>는 30 ~ 60 분의 시도에 대한 메시지를 유지, 브로커 재시작 또는 짧은 아웃리지에 충분. 그 후, 메시지는 아웃 박스의 자신의 죽은 문자로 이동, <code>OutboxDeadLetters</code>는 그것을 requeue 할 수 (<a href="#/reliability/outbox#retries-and-the-dead-letter-queue">Retries와 dead-letter 큐</a> 참조).</li>
<li><code>ObserveModule</code>은 <code>imports</code>에서 먼저, SDK의 빠른 시작으로: 모듈은 역순으로 종료, 그래서 그것은 지속 중지, 다른 사람이 기록 된 것을 보낼 (잠금 해제 참조). <code>createObserveModule()</code>는 <code>ObserveInstrument</code>로 돌려 줄이며 <code>main.ts</code>는 Nest로 전달합니다. <a href="#/observability/sdk#quick-start">↗ SDK's quick start</a> <a href="#/observability/sdk#shutdown">↗ Shutdown</a></li>
<li><strong>키 쌍은 프로젝트를 연결 할 때까지 빈.</strong> 하나없이 SDK는 아무것도 보내고, 시작에서 이렇게 말한다. <code>npx @nestjs/observe link</code>, workspace의 루트에서 실행, <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 루트 <code>.env</code>에 쓰기, <code>--env-file .env</code>를 <code>nest start</code> 스크립트에 추가, 그래서 그들은 <code>AppModule</code> 이전에 환경에서 가져온, SDK가 그들을 읽을 때: <code>ConfigModule</code>로드 <code>apps/orders/.env</code> 너무 늦게 (단말에서 링크 참조). 키는 프로젝트에 따라 다르므로, 이행 서비스는 동일한 스크립트로 시작하며, 동일한 쌍을 사용합니다. (<a href="#/observability/overview#first-project">첫 번째 프로젝트</a> 참조). <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></li>
</ul>
<p>주문 서비스를 시작합니다. 그것은 workspace의 기본 프로젝트이므로 <code>nest start</code> 이름을 시작하지 않고:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>창업자인 아웃박스는 스키마를 만들었던 상점을 기록합니다.</p>
<pre data-lang="bash"><code>LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>주문합니다. 그것은 커밋하고, 그 이벤트는 다음 섹션이 추가하는 작업자에 대한 <code>fulfillment.events</code>에서 기다립니다 (관리 UI는 그 큐에 준비가 된 하나의 메시지를 보여줍니다) :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orders --json '{"customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":2}]}'
{"id":"0e32101b-33a4-483b-84fc-e2f438df69f9","customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":2}],"createdAt":"2026-11-23T19:41:15.833Z"}</code></pre>
<h2 id="consume-events-in-the-fulfillment-worker">이행 작업자에서 Consume 이벤트</h2>
<p>이행 서비스는 자체 구성을 가지고 있으며, 더 많은 설정: 많은 이벤트는 같은 시간에 인스턴스 핸들을 처리하는 방법.</p>
<pre data-lang='typescript title="apps/fulfillment/src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3001),
  DATABASE_URL: z.url(),
  RABBITMQ_URL: z.url({ protocol: /^amqps?$/ }),
  // How many events one instance handles at the same time.
  PREFETCH_COUNT: z.coerce.number().int().min(1).max(100).default(10),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>그 테이블은 순서 당 1개의 선적을 붙듭니다. 순서의 ID는 동일한 사건 무해의 두번째 납품을 한 번 씩 보여주는 것과 같이, 어떤 것인 1 차적인 열쇠입니다: <a href="#/tutorials/microservices-rabbitmq#handle-each-event-once">↗ Handle each event once</a></p>
<pre data-lang='typescript title="apps/fulfillment/src/database/schema.ts"'><code>import { jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const shipments = pgTable('shipments', {
  // One shipment per order: the key that makes a second delivery a no-op.
  orderId: uuid('order_id').primaryKey(),
  status: text('status', { enum: ['preparing', 'shipped'] }).notNull().default('preparing'),
  customerEmail: text('customer_email').notNull(),
  shippingAddress: text('shipping_address').notNull(),
  items: jsonb('items').$type&lt;{ sku: string; quantity: number }[]&gt;().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
});</code></pre>
<p>drizzle-kit config는 주문 서비스로서, 자체 경로와 함께:</p>
<pre data-lang='typescript title="apps/fulfillment/drizzle.config"'><code>import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

// Locally, the service's .env file; in CI and production, the environment.
if (existsSync('apps/fulfillment/.env')) {
  process.loadEnvFile('apps/fulfillment/.env');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './apps/fulfillment/src/database/schema.ts',
  out: './apps/fulfillment/drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>마이그레이션을 생성하고, 자신의 데이터베이스에 적용:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --config apps/fulfillment/drizzle.config.ts --name=shipments
$ npx drizzle-kit migrate --config apps/fulfillment/drizzle.config.ts</code></pre>
<h3 id="acknowledge-after-the-work-is-done">작업이 수행 한 후 Acknowledge</h3>
<p>기본적으로 RabbitMQ 수송은 모든 (<code>noAck</code>는 <code>true</code>)에서 메시지를 인식하지 않습니다. 브로커는 작업자에게 그것을 손을 넣는 순간을 삭제합니다. 이벤트의 중간에 충돌하는 작업자는 그것을 잃습니다. <code>noAck: false</code>로 브로커는 노동자가 <code>channel.ack()</code>로 인정 할 때까지 각 메시지를 유지하고,이 인스턴스 또는 다른 하나에, 노동자의 연결이 첫 번째 하락하면 (메시지 승인 참조). <a href="#/microservices/rabbitmq#message-acknowledgement">↗ Message acknowledgement</a></p>
<p>수동 인식은 함정이 있습니다 : 핸들러가 던지면 Nest는 오류를 로그하고 다른 것을하지 않습니다. 메시지는 unacknowledged, retried 또는 dead-lettered, 채널이 닫을 때까지 인스턴스의 prefetch 슬롯 중 하나를 붙드는, 그리고 그 후에 다시 온다. 관에서 유효성을 실패한 메시지는 전혀 핸들러의 몸에 도달하지 않습니다. <code>try</code>/<code>catch</code>는 그것을 중개 할 수 없습니다. 인터셉터는 파이프와 핸들러가 <code>next.handle()</code> 내부에서 실행되기 때문에 모두 볼 수 있습니다. <a href="#/interceptors">↗ interceptor</a></p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/rmq-ack.interceptor"'><code>import { Injectable, Logger, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
import type { RmqContext } from '@nestjs/microservices';
import { FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, FULFILLMENT_EVENTS_QUEUE } from '@app/contracts';
import type { ConfirmChannel, Message } from 'amqplib';
import { setTimeout } from 'node:timers/promises';
import { from, lastValueFrom, type Observable } from 'rxjs';
import { InvalidMessageException } from './invalid-message.exception.js';

/** How many times an event is tried before it's dead-lettered. */
const MAX_ATTEMPTS = 5;

/** The wait before each retry: 1, 2, 4, then 8 seconds. */
const backoff = (attempt: number) =&gt; Math.min(1_000 * 2 ** (attempt - 1), 16_000);

/**
 * Acknowledges an event once its handler succeeded, and only then. A failed
 * event is retried, after a backoff, up to MAX_ATTEMPTS times, then moved to
 * the dead-letter queue with its error. An invalid message is moved there at once.
 */
@Injectable()
export class RmqAckInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RmqAckInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;void&gt; {
    const rmq = context.switchToRpc().getContext&lt;RmqContext&gt;();
    // The transport's channels confirm publishes (amqp-connection-manager's default).
    const channel = rmq.getChannelRef() as ConfirmChannel;
    const message = rmq.getMessage() as Message;
    const pattern = rmq.getPattern();
    // Counted here, in a header: RabbitMQ 4 doesn't count a nack() with requeue as an attempt.
    const attempt = Number(message.properties.headers?.['x-attempt'] ?? 1);

    /** Publishes a copy to \`queue\`, waits for the broker to confirm it, then acknowledges the original. */
    const moveTo = async (queue: string, headers: Record&lt;string, unknown&gt;) =&gt; {
      channel.sendToQueue(queue, message.content, {
        ...message.properties,
        headers: { ...message.properties.headers, ...headers },
      });
      await channel.waitForConfirms();
      channel.ack(message);
    };

    const settle = async () =&gt; {
      try {
        // Runs the pipes and the handler: a failed validation lands below too.
        await lastValueFrom(next.handle(), { defaultValue: undefined });
      } catch (error) {
        if (!(error instanceof InvalidMessageException) &amp;&amp; attempt &lt; MAX_ATTEMPTS) {
          const delay = backoff(attempt);
          this.logger.warn(\`Attempt \${attempt} of \${pattern} failed, retrying in \${delay} ms: \${error}\`);
          await setTimeout(delay);
          return moveTo(FULFILLMENT_EVENTS_QUEUE, { 'x-attempt': attempt + 1 });
        }
        const reason = error instanceof InvalidMessageException ? JSON.stringify(error.getError()) : String(error);
        this.logger.error(\`Dead-lettered \${pattern} after \${attempt} attempt(s): \${reason}\`);
        return moveTo(FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, { 'x-attempts': attempt, 'x-error': reason.slice(0, 1_000) });
      }
      channel.ack(message);
    };

    return from(
      settle().catch((error) =&gt; {
        // The channel closed meanwhile: the broker gives the event to another consumer.
        this.logger.warn(\`Could not settle \${pattern}: \${error}\`);
      }),
    );
  }
}</code></pre>
<ul>
<li>핸들러가 해결한 후 <code>ack()</code> 만. 핸들러는 데이터베이스에 작성하고 커밋 후 해결합니다. 따라서 인정 된 이벤트는 항상 헌신적 인 선적입니다. <code>ack()</code> 이전에 충돌은 큐에 이벤트를 남겨.</li>
<li><strong>재스트는 복사입니다.</strong> 실패 후, 인터셉터는 다시 메시지를 게시, 큐의 뒷면에, <code>x-attempt</code> 헤더의 시도 번호와, 브로커를 위해 기다려서 사본을 확인, 그리고 그 다음 원본을 인정. <code>nack(message, false, true)</code>로 메시지를 반환하는 것은 더 짧을 것, 하지만 RabbitMQ 4는 이러한 재큐를 계산하지 않는 배달 제한, 그리고 메시지는 시도 번호를 운반: 한 번 실패하는 모든 시간 영원히 반복. 복사와 <code>ack()</code> 사이에 충돌은 두 개의 사본을 남겨 두 번씩 손상을 입습니다. <a href="#/tutorials/microservices-rabbitmq#handle-each-event-once">↗ Handle each event once</a></li>
<li>마지막 시도는 <code>x-error</code> 헤더의 오류와 같은 방식으로 죽은 편지를 읽는 것을 읽습니다. 왜 실패했습니다.</li>
<li><strong>백오프는 메시지를 붙입니다.</strong> 재스트 전에 대기는 인스턴스의 prefetch 슬롯을 바쁜 유지합니다. 데이터베이스가 다운되면 원하는 것은 다음과 같습니다. 작업자는 밀리 초에 시도를 통해 불을 떨어 뜨리게됩니다. 지연 큐 (TTL 메시지와 큐)는 <code>fulfillment.events</code>로 다시 죽은 자로 이동, 대신 더 많은 큐의 비용에, 대신 슬롯을 해방합니다.</li>
<li>닫힌 채널이 잡혀있다. 연결이 핸들러 랜 동안 떨어졌다면 <code>ack()</code> 던지기, 브로커는 이미 다른 소비자에 대한 메시지를 넣어.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> 만약 죽은-lettering a failed message straight away is enough, without retries, the transport can do it for you: <code>nackOnInternalError</code> option of <code>@nestjs/microservices</code> 12.6.1 and later rejects the message, without requeue, 그것의 핸들러 내부 오류 (오류를 참조) 실패. 이 서비스는 이벤트를 먼저 retries, 그래서 그것은 메시지 자체를 정착. <a href="#/microservices/rabbitmq#message-acknowledgement">↗ Message acknowledgement</a></p>
</blockquote>
<p>유효성 검사 실패는 실패의 다른 종류입니다: 그것의 계약이 그것을 해결할 수 없는 메시지를 재시동하는. 유효성관은 이 예외를 던지고, 인터셉터가 한 번에 죽을 수 있는 경우:</p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/invalid-message.exception"'><code>import { RpcException } from '@nestjs/microservices';

interface Issue {
  message: string;
  path?: readonly (PropertyKey | { key: PropertyKey })[];
}

/** A message that breaks its contract: no retry will make it valid. */
export class InvalidMessageException extends RpcException {
  constructor(issues: readonly Issue[]) {
    const path = (issue: Issue) =&gt;
      issue.path?.map((segment) =&gt; String(typeof segment === 'object' ? segment.key : segment)).join('.');
    super({ message: 'Invalid message', issues: issues.map((issue) =&gt; \`\${path(issue)}: \${issue.message}\`) });
  }
}</code></pre>
<h3 id="retry-then-dead-letter">Retry, 그 후 죽은 자로</h3>
<p>매번 실패한 메시지, 독 메시지, 영원히 반복하지 않아야 합니다. 인터셉터는 이벤트 5 번 (<code>MAX_ATTEMPTS</code>)를 모두에서 15 초, <code>fulfillment.events.dead</code>로 이동합니다. 인터셉터 이전에 노동자를 죽이는 메시지는 예를 들어, out-of-memory 오류와 함께 아무것도 잡을 수 있습니다. 브로커가 노동자의 연결 드롭을 볼 때마다 다시 제공됩니다. quorum queue의 배달 제한 죽은 letters 그 하나, 후 5 redeliveries.</p>
<p>수송은 소비를 queue 만 선언하고 RabbitMQ는 침묵적으로 존재하지 않는 큐에 메시지를 떨어뜨립니다. 죽은 문자 포함. 그래서 노동자는 죽은 letter queue 자체를 선언, 시작, 전에 그것은 아무것도 소비:</p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/dead-letter-queue.ts"'><code>import { Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE } from '@app/contracts';
import { connect } from 'amqplib';
import type { Env } from '../config.js';

/**
 * The transport declares only the queue it consumes. RabbitMQ drops a dead
 * letter whose queue doesn't exist, so declare it before the first event.
 */
@Injectable()
export class DeadLetterQueue implements OnApplicationBootstrap {
  constructor(private readonly config: ConfigService&lt;Env, true&gt;) {}

  async onApplicationBootstrap() {
    const connection = await connect(this.config.get('RABBITMQ_URL', { infer: true }));
    try {
      const channel = await connection.createChannel();
      await channel.assertQueue(FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, {
        durable: true,
        arguments: { 'x-queue-type': 'quorum' },
      });
    } finally {
      await connection.close();
    }
  }
}</code></pre>
<p>RabbitMQ가 시작될 때 도달 할 수 없다면, 이 선언은 실패하고, 시작을 합니다: 플랫폼은 브로커의 답변까지 노동자를 다시 시작합니다. 노동자가 실행되면, 연결이 떨어지는 때마다 자체로의 운송 재연결.</p>
<p>죽은 편지는 몸을 유지. 노동자는 <code>x-attempts</code>와 <code>x-error</code> 헤더가 있다. 1개의 브로커는 납품 제한이 <code>x-death</code> 헤더를 대신하여, reason Delivery_limit와 함께 이동했다. 관리 UI의 메시지 패널을 GET.events.dead, 원인을 수정하고, 삽으로 다시 메시지를 이동, 관리 UI의 이동 메시지, 한 번 플러그인이 활성화됩니다. <a href="https://www.rabbitmq.com/docs/shovel">↗ shovel</a></p>
<h3 id="handle-each-event-once">한 번마다 핸들</h3>
<p>RabbitMQ는 적어도 한 번 제공합니다. <code>ack()</code> 이전에 선적을 투입하고 다이를 다시 한 번 얻은 작업자, 그래서 확인이 잃은 출판의 아웃 박스 릴레이의 재스트를 수행. 소비자는 두 번째 배달을 no-op로 만들 수 있습니다.</p>
<p>여기에서 선적의 주요 열쇠는 순서의 ID이고, 삽입은 충돌에 아무것도 없는 1개의 문입니다:</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { OrderPlaced, Shipment } from '@app/contracts';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { shipments } from '../database/schema.js';

@Injectable()
export class ShipmentsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Creates the order's shipment. \`false\` when it exists: this delivery is a duplicate. */
  async createFor(event: OrderPlaced): Promise&lt;boolean&gt; {
    // One statement: two deliveries of the same event, on two instances at the
    // same moment, can't both insert. A SELECT before the INSERT could let both through.
    const created = await this.db
      .insert(shipments)
      .values({
        orderId: event.orderId,
        customerEmail: event.customerEmail,
        shippingAddress: event.shippingAddress,
        items: event.items,
      })
      .onConflictDoNothing({ target: shipments.orderId })
      .returning({ orderId: shipments.orderId });
    return created.length === 1;
  }

  async find(orderId: string): Promise&lt;Shipment | null&gt; {
    const [shipment] = await this.db.select().from(shipments).where(eq(shipments.orderId, orderId));
    if (!shipment) {
      return null;
    }
    const { status, items, createdAt } = shipment;
    return { orderId, status, items, createdAt: createdAt.toISOString() };
  }
}</code></pre>
<p><code>createFor()</code>이 배송이 <code>INSERT</code>가 반환된지 여부를 확인합니다. 첫 번째는 선적을 선택, 그 때 그것을 삽입하지 않을 때, 두 사이의 간격이: 두 개의 경우에서 실행되는 이벤트의 두 사본, 두 개의 인스턴스 또는 하나에 하나에 대한 prefetch count 위 하나, 두 번째 삽입은 독특한 위반으로 실패, 그 반대는 반대 다음 retries. 테스트는 정확히 그 잡습니다. <a href="#/tutorials/microservices-rabbitmq#test-it">↗ tests</a></p>
<blockquote>
<p>이벤트의 효과가 자연키로 행하지 않을 때, 예를 들어, 이메일에 기록, 처리 된 메시지 테이블의 봉투에서 메시지의 <code>id</code>, 즉, 같은 거래에서 같은 거래에. <code>OutboxInbox</code>는 <code>@nestjs/outbox</code>의 테이블이며, 아웃 박스 챕터의 분석 서비스 쇼와 같습니다. <a href="#/reliability/outbox#publish-to-the-analytics-microservice">↗ analytics service</a></p>
</blockquote>
<p>컨트롤러는 이벤트를 처리합니다. 파이프는 계약에 대한 봉투를 검증하고, 인터셉터는 그것을 인정합니다.</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.controller"'><code>import { Controller, Logger, StandardSchemaValidationPipe, UseInterceptors, UsePipes } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ORDER_PLACED, orderPlacedEnvelopeSchema, type OrderPlacedEnvelope } from '@app/contracts';
import { InvalidMessageException } from '../messaging/invalid-message.exception.js';
import { RmqAckInterceptor } from '../messaging/rmq-ack.interceptor.js';
import { ShipmentsService } from './shipments.service.js';

@Controller()
@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new InvalidMessageException(issues) }))
export class ShipmentsController {
  private readonly logger = new Logger(ShipmentsController.name);

  constructor(private readonly shipmentsService: ShipmentsService) {}

  @EventPattern(ORDER_PLACED)
  @UseInterceptors(RmqAckInterceptor)
  async onOrderPlaced(@Payload({ schema: orderPlacedEnvelopeSchema }) envelope: OrderPlacedEnvelope) {
    const created = await this.shipmentsService.createFor(envelope.payload);
    if (created) {
      this.logger.log(\`Shipment created for order \${envelope.payload.orderId}\`);
    } else {
      this.logger.log(\`Skipped duplicate \${envelope.topic} \${envelope.id}\`);
    }
  }
}</code></pre>
<p>선적 단위는 관제사와 서비스를 등록합니다:</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.module"'><code>import { Module } from '@nestjs/common';
import { ShipmentsController } from './shipments.controller.js';
import { ShipmentsService } from './shipments.service.js';

@Module({
  controllers: [ShipmentsController],
  providers: [ShipmentsService],
})
export class ShipmentsModule {}</code></pre>
<h3 id="start-the-worker">노동자를 시작합니다.</h3>
<p>노동자는 두 개의 큐에 들립니다 : 다음 섹션이 사용하도록 수동 인식 및 요청과 함께 이벤트. 두 서버의 옵션은 하나의 파일에서 라이브, 이는 테스트는 너무: <a href="#/tutorials/microservices-rabbitmq#ask-another-service-with-request-response">↗ the next section</a></p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/transport.ts"'><code>import { Transport, type RmqOptions } from '@nestjs/microservices';
import {
  FULFILLMENT_EVENTS_QUEUE,
  FULFILLMENT_REQUESTS_QUEUE,
  fulfillmentEventsQueueOptions,
  fulfillmentRequestsQueueOptions,
} from '@app/contracts';
import type { Env } from '../config.js';

type Config = Pick&lt;Env, 'RABBITMQ_URL' | 'PREFETCH_COUNT'&gt;;

/** Events: acknowledged once handled, so a crash or an error loses none of them. */
export const eventsServer = (config: Config): RmqOptions =&gt; ({
  transport: Transport.RMQ,
  options: {
    urls: [config.RABBITMQ_URL],
    queue: FULFILLMENT_EVENTS_QUEUE,
    queueOptions: fulfillmentEventsQueueOptions,
    noAck: false,
    // At most this many unacknowledged events on this instance at a time.
    prefetchCount: config.PREFETCH_COUNT,
    // On shutdown: stop taking events, then wait for the ones in flight.
    gracefulShutdown: true,
    gracePeriod: 20_000,
  },
});

/** Requests: their own queue, so they never wait behind a backlog of events. */
export const requestsServer = (config: Config): RmqOptions =&gt; ({
  transport: Transport.RMQ,
  options: {
    urls: [config.RABBITMQ_URL],
    queue: FULFILLMENT_REQUESTS_QUEUE,
    queueOptions: fulfillmentRequestsQueueOptions,
    gracefulShutdown: true,
    gracePeriod: 5_000,
  },
});</code></pre>
<ul>
<li><strong>prefetchCount</strong>은 브로커가 한 번에 한 인스턴스를 보내고 얼마나 많은 unacknowledged 이벤트가 얼마나 많은 이벤트가 있는지, 그래서 한 번에 처리하는지. 수송의 기본은 <code>0</code>, 제한이 없습니다: 연결하는 첫번째 인스턴스는 큐에 있는 각 메시지를 가지고 가고, 다른 사람은 idle를 앉을 것입니다.</li>
<li><strong>gracefulShutdown</strong>은 서버가 먼저 소비자를 취소하고, 그 후 채널을 닫기 전에 처리되는 이벤트에 대한 <code>gracePeriod</code>를 기다립니다. 여러 근로자를 실행하십시오. <a href="#/tutorials/microservices-rabbitmq#run-several-workers">↗ Run several workers</a></li>
<li>요청은 자동으로 인정됩니다 (<code>noAck</code>은 기본 유지). 충돌 비용에 잃어버린 요청은 아무것도: 그것의 촉구 시간 밖으로 그리고 다시 요청할 수 있습니다. 충돌에 분실 된 이벤트는 결코 일어나지 않는 선적입니다.</li>
</ul>
<p>worker의 루트 모듈은 <code>ObserveModule</code>을 자체적으로 등록하고 데이터베이스와 죽은 letter 큐. <code>health/</code> 폴더는 주문 서비스의 사본입니다. 둘 다 자신의 데이터베이스를 확인하기 때문에:</p>
<pre data-lang="bash"><code>$ cp -r apps/orders/src/health apps/fulfillment/src/health</code></pre>
<p>그것의 뿌리 단위:</p>
<pre data-lang='typescript title="apps/fulfillment/src/app.module"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { DeadLetterQueue } from './messaging/dead-letter-queue.js';
import { ShipmentsModule } from './shipments/shipments.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'fulfillment',
    }),
    ConfigModule.forRoot({ isGlobal: true, envFilePath: 'apps/fulfillment/.env', validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    ShipmentsModule,
    HealthModule,
  ],
  providers: [DeadLetterQueue],
})
export class AppModule {}</code></pre>
<p>worker는 <a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>입니다: 플랫폼의 상태 검사를위한 HTTP 서버, 그리고 두 개의 RabbitMQ 서버. <code>listen()</code>은 <code>startAllMicroservices()</code> 이전에 제공되므로 각 모듈은 초기화 완료되었으며, 첫 번째 메시지가 도착하기 전에 죽은 편지 큐가 존재합니다. <code>instrument</code>는 <code>NestFactory.create()</code>의 옵션에서 진행되며 <code>connectMicroservice()</code>를 생성한 통화는 RabbitMQ 서버를 추가합니다.</p>
<pre data-lang='typescript title="apps/fulfillment/src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';
import { eventsServer, requestsServer } from './messaging/transport.js';

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  logger: new ConsoleLogger({ json: process.env.NODE_ENV === 'production' }),
});
// On SIGTERM: stop consuming, finish the messages in flight, then close the pool.
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
const rabbitmq = {
  RABBITMQ_URL: config.get('RABBITMQ_URL', { infer: true }),
  PREFETCH_COUNT: config.get('PREFETCH_COUNT', { infer: true }),
};
app.connectMicroservice(eventsServer(rabbitmq));
app.connectMicroservice(requestsServer(rabbitmq));

// The HTTP server (health checks) first: every module is initialized before a message arrives.
await app.listen(config.get('PORT', { infer: true }));
await app.startAllMicroservices();</code></pre>
<p>다른 맨끝에서 노동자를, 항구 3001에 시작하십시오:</p>
<pre data-lang="bash"><code>$ npm run start -- fulfillment</code></pre>
<p>큐에 기다리고있는 순서가 걸립니다 :</p>
<pre data-lang="bash"><code>LOG [NestApplication] Nest application successfully started
LOG [NestMicroservice] Nest microservice successfully started
LOG [NestMicroservice] Nest microservice successfully started
LOG [ShipmentsController] Shipment created for order 0e32101b-33a4-483b-84fc-e2f438df69f9</code></pre>
<h2 id="ask-another-service-with-request-response">요청 응답으로 다른 서비스</h2>
<p>이벤트는 서비스의 기본 사항입니다. 주문 서비스는 이행 서비스를 기다릴 수 없으며, 그것을 할 필요가 없으며 다른 사람들이 듣는 것을 알 수 없습니다. 일부 질문은 이제 대답이 필요하지만, HTTP 클라이언트가 기다리고 있기 때문에. <code>GET /orders/:id/shipment</code>은 주문의 선적이 <code>send()</code> 및 <code>@MessagePattern()</code>, RabbitMQ에 대한 요청 응답을 가진 성취 서비스를 요청합니다.</p>
<p>데이터베이스의 작업자 답변. 컨트롤러에 핸들러를 추가하십시오.</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.controller"'><code>import { Controller, Logger, StandardSchemaValidationPipe, UseInterceptors, UsePipes } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import {
  FIND_SHIPMENT,
  ORDER_PLACED,
  findShipmentSchema,
  orderPlacedEnvelopeSchema,
  type FindShipment,
  type OrderPlacedEnvelope,
} from '@app/contracts';
import { InvalidMessageException } from '../messaging/invalid-message.exception.js';
import { RmqAckInterceptor } from '../messaging/rmq-ack.interceptor.js';
import { ShipmentsService } from './shipments.service.js';

@Controller()
@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new InvalidMessageException(issues) }))
export class ShipmentsController {
  private readonly logger = new Logger(ShipmentsController.name);

  constructor(private readonly shipmentsService: ShipmentsService) {}

  @EventPattern(ORDER_PLACED)
  @UseInterceptors(RmqAckInterceptor)
  async onOrderPlaced(@Payload({ schema: orderPlacedEnvelopeSchema }) envelope: OrderPlacedEnvelope) {
    const created = await this.shipmentsService.createFor(envelope.payload);
    if (created) {
      this.logger.log(\`Shipment created for order \${envelope.payload.orderId}\`);
    } else {
      this.logger.log(\`Skipped duplicate \${envelope.topic} \${envelope.id}\`);
    }
  }

  @MessagePattern(FIND_SHIPMENT)
  find(@Payload({ schema: findShipmentSchema }) { orderId }: FindShipment) {
    return this.shipmentsService.find(orderId);
  }
}</code></pre>
<p>요청은 동일한 파이프에 의해 검증됩니다. 잘못된 것은 요청이 인정되지 않았기 때문에 죽은 편지 대신 오류 회신을 가져옵니다.</p>
<p>주문 측에, 작은 클라이언트는 요구를 보내고, 대부분의 <code>REQUEST_TIMEOUT_MS</code>에 대한 대답을 기다립니다:</p>
<pre data-lang='typescript title="apps/orders/src/orders/fulfillment.client"'><code>import { Inject, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { FIND_SHIPMENT, REQUEST_TIMEOUT_MS, shipmentSchema, type Shipment } from '@app/contracts';
import { firstValueFrom, timeout } from 'rxjs';

export const FULFILLMENT_REQUESTS = 'FULFILLMENT_REQUESTS';

/** Asks the fulfillment service, and waits for its answer. */
@Injectable()
export class FulfillmentClient {
  private readonly logger = new Logger(FulfillmentClient.name);

  constructor(@Inject(FULFILLMENT_REQUESTS) private readonly client: ClientProxy) {}

  async findShipment(orderId: string): Promise&lt;Shipment | null&gt; {
    let reply: unknown;
    try {
      reply = await firstValueFrom(
        // A request waits in the queue until a worker takes it: no answer is
        // an answer too, after the timeout.
        this.client.send(FIND_SHIPMENT, { orderId }).pipe(timeout(REQUEST_TIMEOUT_MS)),
      );
    } catch (error) {
      this.logger.warn('The fulfillment service did not answer', { orderId, error: String(error) });
      throw new ServiceUnavailableException('The fulfillment service is unavailable, try again later');
    }
    return shipmentSchema.nullable().parse(reply);
  }
}</code></pre>
<ul>
<li><strong>타임아웃이 필요합니다.</strong> RabbitMQ 이상, <code>send()</code>은 이행 서비스가 중단 될 때 실패하지 않습니다. 요청은 <code>fulfillment.requests</code> 소비자에게 기다리며 <code>send()</code>은 자체의 타임 아웃이 없으며 HTTP 요청이 걸려 있지 않습니다. RxJS <code>timeout()</code> 연산자는 대기 종료 (시간 처리 참조). <a href="#/microservices/basics#handling-timeouts">↗ Handling timeouts</a></li>
<li><strong>답변은 503입니다.</strong> Unmapped, <code>TimeoutError</code>는 주문 서비스가 깨어있는 500으로 클라이언트에 도달 할 것입니다. <code>503 Service Unavailable</code>는 의존성이 말한다, 그리고 같은 요청은 나중에 작동 할 수 있다.</li>
<li><strong>요청은 콜러를 능가하지 않습니다.</strong> 큐의 메시지 TTL은 같은 타임 아웃이므로 요청 아무도 시간이 떨어졌다, 오히려 작업자가 다시 올 때 주어진 클라이언트에 응답하는 것보다.</li>
<li>답변은 계약 <code>shipmentSchema</code>과 함께도 유효하며, 그 답을 변경하는 성취 서비스는 여기에 크게 실패합니다.</li>
<li>데이터베이스 거래 내부 <code>send()</code>을 호출하지 마십시오. 그것은 거래, 그리고 그것의 연결, 다른 서비스로 긴 동안 열려 응답을 수행.</li>
</ul>
<p>컨트롤러는 선적을 반환, 또는 404 노동자가 아직 준비하지 않는 동안:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.controller"'><code>import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { FulfillmentClient } from './fulfillment.client.js';
import { placeOrderSchema, type PlaceOrderDto } from './orders.schemas.js';
import { OrdersService } from './orders.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly fulfillmentClient: FulfillmentClient,
  ) {}

  @Post()
  place(@Body({ schema: placeOrderSchema }) dto: PlaceOrderDto) {
    return this.ordersService.place(dto);
  }

  @Get(':id')
  findOne(@Param('id', orderId) id: string) {
    return this.ordersService.findOne(id);
  }

  @Get(':id/shipment')
  async findShipment(@Param('id', orderId) id: string) {
    const order = await this.ordersService.findOne(id);
    const shipment = await this.fulfillmentClient.findShipment(order.id);
    if (!shipment) {
      throw new NotFoundException('No shipment yet');
    }
    return shipment;
  }
}</code></pre>
<p>주문 모듈은 요청 클라이언트를 등록, 요청 큐에 공유 옵션:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { FULFILLMENT_REQUESTS_QUEUE, fulfillmentRequestsQueueOptions } from '@app/contracts';
import type { Env } from '../config.js';
import { FULFILLMENT_REQUESTS, FulfillmentClient } from './fulfillment.client.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: FULFILLMENT_REQUESTS,
        inject: [ConfigService],
        useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
          transport: Transport.RMQ,
          options: {
            urls: [config.get('RABBITMQ_URL', { infer: true })],
            queue: FULFILLMENT_REQUESTS_QUEUE,
            queueOptions: fulfillmentRequestsQueueOptions,
          },
        }),
      },
    ]),
  ],
  controllers: [OrdersController],
  providers: [OrdersService, FulfillmentClient],
})
export class OrdersModule {}</code></pre>
<p>클라이언트는 RabbitMQ의 직접적인 대답을 통해 응답합니다 (<code>amq.rabbitmq.reply-to</code>), 그것의 기본 <code>replyQueue</code>: 선언하거나 청소하는 대답 큐.</p>
<h2 id="run-several-workers">여러 근로자를 실행합니다.</h2>
<p>worker의 두 번째 인스턴스를 시작, 다른 포트. RabbitMQ는 각 이벤트를 큐의 소비자 중 하나에 공유하므로, 예를 들어, 소비자를 동반하지 않고, 소비자를 동반하는 작업을 공유합니다.</p>
<pre data-lang="bash"><code>$ PORT=3002 npm run start -- fulfillment</code></pre>
<p>각 인스턴스는 대부분의 <code>PREFETCH_COUNT</code> unacknowledged 이벤트에 보유하므로, 느린 인스턴스는 idle이 처리 할 수 있는 메시지를 걸 수 없습니다. handler가 데이터베이스에 크게 기다린 동안 처리량을 올리고, 각 이벤트가 비행에 연결되어 있기 때문에 풀 사이즈 또는 아래에서 유지하십시오.</p>
<p>다른 주문에 대한 이벤트는 이제 같은 시간에 처리 할 수 있습니다, 다른 인스턴스에, 그리고 어떤 순서. <code>order.placed</code>의 경우, 주문의 유일한 이벤트입니다. 주문이 더 많은 이벤트를 갖게되면 취소가 취소되기 전에 취소 할 수 있습니다. 도착 주문에 따라하지 않는 각 핸들러를 작성하십시오 (그런 수하물은 취소 된 수하물을 찾을 수 없습니다. 배치의 <code>INSERT ... ON CONFLICT DO NOTHING</code>는 이렇게 잎) 또는 주문의 이벤트를 한 소비자에게 제공합니다.</p>
<h3 id="shut-down-without-losing-an-event">이벤트를 잃지 않고 종료합니다.</h3>
<p>배포는 <code>SIGTERM</code>을 보냅니다. <code>enableShutdownHooks()</code>로, 작업자는 서버가 닫힙니다. <code>gracefulShutdown</code>로, 각 서버는 먼저 소비자를 취소, 그래서 브로커는이 인스턴스를 더 전송, 다음 비행에 핸들러를 기다립니다, <code>gracePeriod</code>까지, 그리고 그 채널을 닫습니다. 비행 완료의 이벤트, 인정 받고 있습니다. 핸들러가 장래된 이벤트는 여전히 채널이 닫을 때 unacknowledged, 그래서 브로커는 다른 인스턴스에 제공: 그것은 두 번 처리, 삽입은 무해하게. 플랫폼의 폐쇄 시간 아웃 (Kubernetes' <code>terminationGracePeriodSeconds</code>) <code>gracePeriod</code>보다 더 많은 것을 제공하므로 프로세스가 기다리고있는 동안 죽지 않습니다.</p>
<p>주문 서비스도 배수합니다. <code>SIGTERM</code>에서 아웃 박스 릴레이는 메시지 주장을 중지하고, 비행에 게시를 완료하고, RabbitMQ 클라이언트가 닫기 전에 다른 인스턴스에 대한 나머지를 해제합니다. 출판된 메시지는 여전히 아웃박스에 있고, 다음 인스턴스에서 나옵니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>두 서비스 및 두 개의 worker 인스턴스 실행, 주문 배치 및 선적에 대 한 요청:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orders --json '{"customerEmail":"grace@example.com","shippingAddress":"7 Compiler Street, Arlington","items":[{"sku":"KB-01","quantity":1},{"sku":"MS-02","quantity":1}]}'
{"id":"c384ae0e-0577-42b1-9e88-32f106eb55dc","customerEmail":"grace@example.com","shippingAddress":"7 Compiler Street, Arlington","items":[{"sku":"KB-01","quantity":1},{"sku":"MS-02","quantity":1}],"createdAt":"2026-11-23T19:42:23.739Z"}
$ curl localhost:3000/orders/c384ae0e-0577-42b1-9e88-32f106eb55dc/shipment
{"orderId":"c384ae0e-0577-42b1-9e88-32f106eb55dc","status":"preparing","items":[{"sku":"KB-01","quantity":1},{"sku":"MS-02","quantity":1}],"createdAt":"2026-11-23T19:42:23.768Z"}</code></pre>
<p>두 명의 근로자 중 하나가 그것을 기록합니다. 몇 가지 더 많은 것을 배치하고, 노동자의 로그는 그들 중 일부를 보여줍니다.</p>
<pre data-lang="bash"><code>LOG [ShipmentsController] Shipment created for order c384ae0e-0577-42b1-9e88-32f106eb55dc</code></pre>
<p>RabbitMQ를 중지하고 주문합니다. 주문 서비스는 여전히 몇 밀리 초에서 그것을 받아 들일 수 있습니다. 주문 및 이벤트가 함께 커밋하고 릴레이는 시도합니다.</p>
<pre data-lang="bash"><code>$ docker stop rabbitmq
$ curl -i localhost:3000/orders --json '{"customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":1}]}'
HTTP/1.1 201 Created
...
{"id":"4b41b558-e7d9-42dc-bfa8-6b2932396d13","customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":1}],"createdAt":"2026-11-23T19:42:39.505Z"}</code></pre>
<p>주문 서비스는 각 시도를 기록, 성장 대기와:</p>
<pre data-lang="bash"><code>ERROR [ClientProxy] Disconnected from RMQ. Trying to reconnect.
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 885ms (attempt 1 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 1572ms (attempt 2 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 3403ms (attempt 3 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 5309ms (attempt 4 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 15601ms (attempt 5 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 19064ms (attempt 6 of 70 failed): Error: Connection lost. Trying to reconnect...</code></pre>
<p>RabbitMQ를 다시 시작합니다. 클라이언트의 재연결, 릴레이의 다음 시도는 이벤트를 게시하고, 노동자는 선적을 준비합니다.</p>
<pre data-lang="bash"><code>$ docker start rabbitmq
LOG [ClientProxy] Successfully connected to RMQ broker
LOG [ShipmentsController] Shipment created for order 4b41b558-e7d9-42dc-bfa8-6b2932396d13</code></pre>
<p>이제 근로자를 멈추고 선적을 요청하십시오. 요청은 타임 아웃까지 대기하고 3 초 후에 클라이언트가 503을 얻습니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/4b41b558-e7d9-42dc-bfa8-6b2932396d13/shipment
HTTP/1.1 503 Service Unavailable
...
{"message":"The fulfillment service is unavailable, try again later","error":"Service Unavailable","statusCode":503}</code></pre>
<p>마지막으로, 노동자를 다시 시작하고, 계약을 깨는 메시지, 버그 제작자가 될 것입니다. 관리 API는 기본 거래소에 배포합니다. 이는 <code>fulfillment.events</code>로 경로를 나타냅니다.</p>
<pre data-lang="bash"><code>$ curl -u guest:guest localhost:15672/api/exchanges/%2F/amq.default/publish --json '{"routing_key":"fulfillment.events","properties":{},"payload":"{\\"pattern\\":\\"order.placed\\",\\"data\\":{\\"id\\":\\"x\\",\\"payload\\":{\\"orderId\\":\\"not-a-uuid\\"}}}","payload_encoding":"string"}'
{"routed":true}</code></pre>
<p>노동자는 재부없이 한 번에 죽은 letter 큐로 이동합니다.</p>
<pre data-lang="bash"><code>ERROR [RmqAckInterceptor] Dead-lettered order.placed after 1 attempt(s): {"message":"Invalid message","issues":["topic: Invalid input: expected string, received undefined",...,"payload.orderId: Invalid UUID",...]}</code></pre>
<p><code>fulfillment.events.dead</code>은 이제 <code>x-attempts: 1</code> 및 <code>x-error</code>의 유효성 문제와 함께 유지했습니다.</p>
<h2 id="test-it">테스트</h2>
<p>이 페이지의 보증은 충돌, 적색, 타임 아웃 및 아웃시에 대한 것입니다. 이 중개인은 퇴적 할 수 없습니다. 테스트는 실제 RabbitMQ와 PostgreSQL에 대해 실행되며 가상 호스트와 두 개의 데이터베이스가 있습니다. 그들은 큐를 퍼지고 테이블을 truncate합니다. 테스트 프로세스에서 서비스를 시작하고 Node adapter가 제공하는 <code>app.inject()</code>과 HTTP 요청을 보냅니다.</p>
<p><code>vitest.config.e2e.ts</code>에 대한 테스트 설정을 추가하는 CLI 생성. 테스트는 브로커를 가지고 <code>TEST_*</code> 변수의 데이터베이스:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // The test files share one broker and its queues.
    fileParallelism: false,
    testTimeout: 60_000,
    hookTimeout: 30_000,
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      RABBITMQ_URL: process.env.TEST_RABBITMQ_URL ?? 'amqp://unused-in-tests',
    },
  },
});</code></pre>
<p>헬퍼는 작업자 인스턴스를 시작하며, 죽은 letter 큐를 읽고, 브로커의 앞에 TCP 프록시를 실행합니다. 프록시를 닫는 것은 모든 연결을 통해 잘라, 충돌 또는 네트워크 아웃리지는 다른 연결의 브로커를 중지하지 않고:</p>
<pre data-lang='typescript title="apps/fulfillment/test/support.ts"'><code>import { createServer, connect as connectTcp, type Server, type Socket } from 'node:net';
import { fileURLToPath } from 'node:url';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import {
  FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE,
  FULFILLMENT_EVENTS_QUEUE,
  FULFILLMENT_REQUESTS_QUEUE,
  fulfillmentEventsQueueOptions,
  fulfillmentRequestsQueueOptions,
} from '@app/contracts';
import { connect } from 'amqplib';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { eventsServer, requestsServer } from '../src/messaging/transport.js';

export const rabbitmqUrl = process.env.TEST_RABBITMQ_URL!;
export const fulfillmentDatabaseUrl = process.env.TEST_FULFILLMENT_DATABASE_URL!;

/** The fulfillment database, migrated. */
export async function fulfillmentDatabase() {
  const db = drizzle({ client: new Pool({ connectionString: fulfillmentDatabaseUrl }) });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  return db;
}

/** Empties the fulfillment queues, so a test sees only its own messages. */
export async function purgeQueues() {
  const connection = await connect(rabbitmqUrl);
  const channel = await connection.createChannel();
  const queues = [
    [FULFILLMENT_EVENTS_QUEUE, fulfillmentEventsQueueOptions],
    [FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, { durable: true, arguments: { 'x-queue-type': 'quorum' } }],
    [FULFILLMENT_REQUESTS_QUEUE, fulfillmentRequestsQueueOptions],
  ] as const;
  for (const [queue, options] of queues) {
    await channel.assertQueue(queue, options);
    await channel.purgeQueue(queue);
  }
  await connection.close();
}

/** The messages in the dead-letter queue, taken out of it. */
export async function takeDeadLetters() {
  const connection = await connect(rabbitmqUrl);
  const channel = await connection.createChannel();
  const letters = [];
  for (let message; (message = await channel.get(FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, { noAck: true })); ) {
    letters.push({ body: JSON.parse(message.content.toString()), headers: message.properties.headers ?? {} });
  }
  await connection.close();
  return letters;
}

/** Starts an instance of the fulfillment worker, with a pool of its own. */
export async function startWorker(options: { rabbitmqUrl?: string; prefetchCount?: number; gracePeriod?: number } = {}) {
  const db = drizzle({ client: new Pool({ connectionString: fulfillmentDatabaseUrl }) });
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getDrizzleToken())
    .useValue(db)
    .compile();
  const app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter(), { logger: process.env.TEST_LOGS ? undefined : false });
  const config = { RABBITMQ_URL: options.rabbitmqUrl ?? rabbitmqUrl, PREFETCH_COUNT: options.prefetchCount ?? 10 };
  const events = eventsServer(config);
  if (options.gracePeriod !== undefined) {
    events.options!.gracePeriod = options.gracePeriod;
  }
  app.connectMicroservice(events);
  app.connectMicroservice(requestsServer(config));
  await app.init();
  await app.startAllMicroservices();
  return app;
}

/** A TCP proxy to the broker: closing it cuts every connection through it, as a crash or an outage would. */
export async function brokerProxy() {
  const target = new URL(rabbitmqUrl);
  const sockets = new Set&lt;Socket&gt;();
  let server: Server | undefined;
  let port = 0;
  const open = async () =&gt; {
    server = createServer((client) =&gt; {
      const upstream = connectTcp(Number(target.port || 5672), target.hostname);
      for (const socket of [client, upstream]) {
        sockets.add(socket);
        socket.on('close', () =&gt; sockets.delete(socket));
        socket.on('error', () =&gt; {
          client.destroy();
          upstream.destroy();
        });
      }
      client.pipe(upstream).pipe(client);
    });
    await new Promise&lt;void&gt;((resolve) =&gt; server!.listen(port, '127.0.0.1', resolve));
    port = (server.address() as { port: number }).port;
  };
  await open();
  const url = new URL(rabbitmqUrl);
  url.hostname = '127.0.0.1';
  url.port = String(port);
  return {
    url: url.toString(),
    open,
    close: async () =&gt; {
      for (const socket of sockets) {
        socket.destroy();
      }
      await new Promise((resolve) =&gt; server?.close(resolve));
    },
  };
}

/** Polls \`check\` until it returns a truthy value. */
export async function eventually&lt;T&gt;(check: () =&gt; Promise&lt;T&gt;, timeout = 20_000): Promise&lt;NonNullable&lt;T&gt;&gt; {
  const deadline = Date.now() + timeout;
  for (;;) {
    const value = await check();
    if (value) {
      return value;
    }
    if (Date.now() &gt; deadline) {
      throw new Error('Timed out waiting for the condition');
    }
    await new Promise((resolve) =&gt; setTimeout(resolve, 100));
  }
}</code></pre>
<p>노동자의 테스트 게시 이벤트는 주문 서비스 수행 방법, 소비자의 보증을 커버. <code>vi.mock()</code>는 인터셉터의 백오프를 단축하므로 5 개의 시도는 밀리 초를 가지고 있습니다.</p>
<pre data-lang='typescript title="apps/fulfillment/test/shipments.e2e-spec"'><code>import { randomUUID } from 'node:crypto';
import type { NestNodeApplication } from '@nestjs/platform-node';
import { ClientProxyFactory, Transport, type ClientProxy } from '@nestjs/microservices';
import {
  FULFILLMENT_EVENTS_QUEUE,
  ORDER_PLACED,
  fulfillmentEventsQueueOptions,
  type OrderPlacedEnvelope,
} from '@app/contracts';
import { eq, sql } from 'drizzle-orm';
import { lastValueFrom } from 'rxjs';
import { shipments } from '../src/database/schema.js';
import { ShipmentsService } from '../src/shipments/shipments.service.js';
import {
  brokerProxy,
  eventually,
  fulfillmentDatabase,
  fulfillmentDatabaseUrl,
  purgeQueues,
  rabbitmqUrl,
  startWorker,
  takeDeadLetters,
} from './support.js';

// The retry backoff, shortened: the broker's delivery limit is what's under test.
vi.mock('node:timers/promises', async (importOriginal) =&gt; {
  const timers = await importOriginal&lt;typeof import('node:timers/promises')&gt;();
  return { ...timers, setTimeout: (ms: number) =&gt; timers.setTimeout(Math.min(ms, 20)) };
});

describe.skipIf(!rabbitmqUrl || !fulfillmentDatabaseUrl)('Fulfillment worker (e2e)', () =&gt; {
  let db: Awaited&lt;ReturnType&lt;typeof fulfillmentDatabase&gt;&gt;;
  let producer: ClientProxy;
  const workers: NestNodeApplication[] = [];

  beforeAll(async () =&gt; {
    db = await fulfillmentDatabase();
    // Publishes the way the orders service does: to the events queue, persistent, confirmed.
    producer = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rabbitmqUrl],
        queue: FULFILLMENT_EVENTS_QUEUE,
        queueOptions: fulfillmentEventsQueueOptions,
        persistent: true,
      },
    });
  });

  beforeEach(async () =&gt; {
    await db.execute(sql\`TRUNCATE shipments\`);
    await purgeQueues();
  });

  afterEach(async () =&gt; {
    await Promise.all(workers.splice(0).map((worker) =&gt; worker.close()));
    vi.restoreAllMocks();
  });

  afterAll(async () =&gt; {
    await producer.close();
    await db.$client.end();
  });

  async function worker(options?: Parameters&lt;typeof startWorker&gt;[0]) {
    const app = await startWorker(options);
    workers.push(app);
    return { app, createFor: vi.spyOn(app.get(ShipmentsService), 'createFor') };
  }

  function orderPlaced(): OrderPlacedEnvelope {
    const orderId = randomUUID();
    return {
      id: randomUUID(),
      topic: ORDER_PLACED,
      key: orderId,
      headers: {},
      createdAt: Date.now(),
      payload: {
        orderId,
        customerEmail: 'ada@example.com',
        shippingAddress: '1 Analytical Way, London',
        items: [{ sku: 'KB-01', quantity: 1 }],
        placedAt: new Date().toISOString(),
      },
    };
  }

  const publish = (data: unknown) =&gt; lastValueFrom(producer.emit(ORDER_PLACED, data), { defaultValue: undefined });
  const shipmentCount = async () =&gt; (await db.select({ orderId: shipments.orderId }).from(shipments)).length;

  it('creates one shipment per order, and acknowledges a redelivered copy as a duplicate', async () =&gt; {
    const { app, createFor } = await worker();
    const service = app.get(ShipmentsService);
    // Both copies reach the database at the same time, as they can on two instances.
    let release!: () =&gt; void;
    const bothArrived = new Promise&lt;void&gt;((resolve) =&gt; (release = resolve));
    createFor.mockImplementation(async (event) =&gt; {
      if (createFor.mock.calls.length === 2) {
        release();
      }
      await bothArrived;
      return ShipmentsService.prototype.createFor.call(service, event);
    });
    const event = orderPlaced();

    await publish(event);
    await publish(event); // the outbox republishes a message whose confirmation it missed

    await eventually(async () =&gt; createFor.mock.calls.length === 2);
    const created = await Promise.all(createFor.mock.results.map((result) =&gt; result.value));
    expect(created.sort()).toEqual([false, true]); // one of them created the shipment
    expect(await shipmentCount()).toBe(1);
    expect(await takeDeadLetters()).toEqual([]);
  });

  it('dead-letters a message that breaks the contract, without retrying it', async () =&gt; {
    const { createFor } = await worker();

    await publish({ id: randomUUID(), payload: { orderId: 'not-a-uuid' } });

    const letter = await eventually(async () =&gt; (await takeDeadLetters()).at(0));
    expect(letter.body.data.payload).toEqual({ orderId: 'not-a-uuid' });
    expect(letter.headers).toMatchObject({ 'x-attempts': 1, 'x-error': expect.stringContaining('Invalid UUID') });
    expect(createFor).not.toHaveBeenCalled();
  });

  it('retries a failed event, and creates the shipment once it succeeds', async () =&gt; {
    const { createFor } = await worker();
    createFor.mockRejectedValueOnce(new Error('Connection terminated unexpectedly'));
    const event = orderPlaced();

    await publish(event);

    await eventually(async () =&gt; (await shipmentCount()) === 1);
    expect(createFor).toHaveBeenCalledTimes(2);
  });

  it('dead-letters an event that keeps failing, with its error, after its last attempt', async () =&gt; {
    const { createFor } = await worker();
    createFor.mockRejectedValue(new Error('Bug: column "items" does not exist'));
    const event = orderPlaced();

    await publish(event);

    const letter = await eventually(async () =&gt; (await takeDeadLetters()).at(0));
    expect(letter.body.data.id).toBe(event.id);
    expect(letter.headers).toMatchObject({ 'x-attempts': 5, 'x-error': 'Error: Bug: column "items" does not exist' });
    expect(createFor).toHaveBeenCalledTimes(5); // MAX_ATTEMPTS
  });

  it('delivers an event again when the worker handling it crashes before acknowledging it', async () =&gt; {
    const proxy = await brokerProxy();
    const crashing = await worker({ rabbitmqUrl: proxy.url, gracePeriod: 200 });
    crashing.createFor.mockReturnValue(new Promise(() =&gt; {})); // never finishes
    const event = orderPlaced();

    await publish(event);
    await eventually(async () =&gt; crashing.createFor.mock.calls.length === 1);
    const survivor = await worker();
    await proxy.close(); // the crashing worker's connection drops, with the event unacknowledged

    await eventually(async () =&gt; (await shipmentCount()) === 1);
    expect(survivor.createFor).toHaveBeenCalledTimes(1);
  });

  it('shares events between workers, each handled once', async () =&gt; {
    const first = await worker({ prefetchCount: 1 });
    const second = await worker({ prefetchCount: 1 });
    const events = Array.from({ length: 20 }, orderPlaced);

    await Promise.all(events.map(publish));

    await eventually(async () =&gt; (await shipmentCount()) === 20);
    expect(first.createFor.mock.calls.length).toBeGreaterThan(0);
    expect(second.createFor.mock.calls.length).toBeGreaterThan(0);
    expect(first.createFor.mock.calls.length + second.createFor.mock.calls.length).toBe(20);
  });

  it('finishes the event in flight when it shuts down', async () =&gt; {
    const stopping = await worker();
    const service = stopping.app.get(ShipmentsService);
    stopping.createFor.mockImplementation(async (event) =&gt; {
      await new Promise((resolve) =&gt; setTimeout(resolve, 1_000)); // a slow handler
      return ShipmentsService.prototype.createFor.call(service, event);
    });
    const event = orderPlaced();

    await publish(event);
    await eventually(async () =&gt; stopping.createFor.mock.calls.length === 1);
    await stopping.app.close(); // waits for the handler, which commits and acknowledges
    workers.splice(workers.indexOf(stopping.app), 1);

    const [shipment] = await db.select().from(shipments).where(eq(shipments.orderId, event.payload.orderId));
    expect(shipment).toBeDefined();
    const next = await worker();
    await new Promise((resolve) =&gt; setTimeout(resolve, 500));
    expect(next.createFor).not.toHaveBeenCalled(); // nothing was requeued
  });

  it('requeues the event in flight when the grace period runs out', async () =&gt; {
    const stopping = await worker({ gracePeriod: 200 });
    stopping.createFor.mockReturnValue(new Promise(() =&gt; {})); // outlives the grace period
    const event = orderPlaced();

    await publish(event);
    await eventually(async () =&gt; stopping.createFor.mock.calls.length === 1);
    await stopping.app.close();
    workers.splice(workers.indexOf(stopping.app), 1);
    const next = await worker();

    await eventually(async () =&gt; (await shipmentCount()) === 1);
    expect(next.createFor).toHaveBeenCalledTimes(1);
  });
});</code></pre>
<ul>
<li>충돌 테스트 블록은 첫 번째 노동자의 핸들러, 그래서 이벤트는 비행 및 unacknowledged, 그 연결을 잘라. 브로커는 두 번째 노동자에 이벤트를 제공합니다, 이는 선적을 만듭니다.</li>
<li>폐쇄 테스트는 비행의 이벤트와 함께 노동자를 닫습니다 : 우아한 기간 내에서, 핸들러 마무리와 아무것도 적색; 과거에, 이벤트는 다음 노동자로 이동합니다.</li>
</ul>
<p>최종 테스트는 두 서비스를 실행합니다. 주문 서비스는 프록시를 통해 브로커에 도달하므로 테스트는 RabbitMQ를 혼자서 가져갈 수 있습니다.</p>
<pre data-lang='typescript title="apps/orders/test/orders.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { getDrizzleToken } from '@nestjs/drizzle';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { Outbox, OutboxRelay } from '@nestjs/outbox';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { FULFILLMENT_EVENTS_QUEUE, fulfillmentEventsQueueOptions } from '@app/contracts';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { shipments } from '../../fulfillment/src/database/schema.js';
import {
  brokerProxy,
  eventually,
  fulfillmentDatabase,
  purgeQueues,
  rabbitmqUrl,
  startWorker,
} from '../../fulfillment/test/support.js';
import { AppModule, FULFILLMENT_EVENTS } from '../src/app.module.js';
import { orders } from '../src/database/schema.js';

const ordersDatabaseUrl = process.env.TEST_ORDERS_DATABASE_URL;

describe.skipIf(!rabbitmqUrl || !ordersDatabaseUrl)('Orders to fulfillment (e2e)', () =&gt; {
  const ordersDb = drizzle({ client: new Pool({ connectionString: ordersDatabaseUrl }) });
  let fulfillmentDb: Awaited&lt;ReturnType&lt;typeof fulfillmentDatabase&gt;&gt;;
  let proxy: Awaited&lt;ReturnType&lt;typeof brokerProxy&gt;&gt;;
  let app: NestNodeApplication;
  let worker: NestNodeApplication | undefined;

  beforeAll(async () =&gt; {
    await migrate(ordersDb, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    fulfillmentDb = await fulfillmentDatabase();
    await purgeQueues();
    await ordersDb.execute(sql\`TRUNCATE orders\`);
    await fulfillmentDb.execute(sql\`TRUNCATE shipments\`);
    // The orders service reaches the broker through a proxy the tests can cut.
    proxy = await brokerProxy();
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(ordersDb) // the outbox's store runs on it too
      .overrideProvider(FULFILLMENT_EVENTS)
      .useValue(
        ClientProxyFactory.create({
          transport: Transport.RMQ,
          options: {
            urls: [proxy.url],
            queue: FULFILLMENT_EVENTS_QUEUE,
            queueOptions: fulfillmentEventsQueueOptions,
            persistent: true,
          },
        }),
      )
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter(), { logger: process.env.TEST_LOGS ? undefined : false });
    await app.init();
    worker = await startWorker();
  });

  afterAll(async () =&gt; {
    await worker?.close();
    await app.close(); // closes the orders pool too
    await proxy.close();
    await fulfillmentDb.$client.end();
  });

  const placeOrder = () =&gt;
    app.inject({
      method: 'POST',
      url: '/orders',
      payload: {
        customerEmail: 'ada@example.com',
        shippingAddress: '1 Analytical Way, London',
        items: [{ sku: 'KB-01', quantity: 2 }],
      },
    });
  const shipmentCount = async () =&gt; (await fulfillmentDb.select({ orderId: shipments.orderId }).from(shipments)).length;

  it('places an order, and the fulfillment service ships it', async () =&gt; {
    const placed = await placeOrder();
    expect(placed.statusCode).toBe(201);
    const { id } = placed.json&lt;{ id: string }&gt;();

    const shipment = await eventually(async () =&gt; {
      const res = await app.inject({ method: 'GET', url: \`/orders/\${id}/shipment\` });
      return res.statusCode === 200 &amp;&amp; res.json();
    });
    expect(shipment).toMatchObject({ orderId: id, status: 'preparing', items: [{ sku: 'KB-01', quantity: 2 }] });
  });

  it('publishes nothing when the order rolls back', async () =&gt; {
    const before = await shipmentCount();
    const outbox = app.get(Outbox);
    const add = outbox.add.bind(outbox);
    vi.spyOn(outbox, 'add').mockImplementationOnce(async (tx, messages) =&gt; {
      await add(tx, messages); // the message is written...
      throw new Error('Connection terminated unexpectedly'); // ...then the transaction fails
    });

    expect((await placeOrder()).statusCode).toBe(500);
    expect(await app.get(OutboxRelay).stats()).toMatchObject({ pending: 0 });

    // The next order goes out alone: the rolled-back one never existed.
    expect((await placeOrder()).statusCode).toBe(201);
    await eventually(async () =&gt; (await shipmentCount()) === before + 1);
    await new Promise((resolve) =&gt; setTimeout(resolve, 1_000));
    expect(await shipmentCount()).toBe(before + 1);
    expect(await ordersDb.$count(orders)).toBe(before + 1);
  });

  it('accepts orders while the broker is down, and publishes them once it is back', async () =&gt; {
    const before = await shipmentCount();
    await proxy.close();

    const placed = await placeOrder();
    expect(placed.statusCode).toBe(201);
    await new Promise((resolve) =&gt; setTimeout(resolve, 2_000));
    expect(await shipmentCount()).toBe(before);
    expect(await app.get(OutboxRelay).stats()).toMatchObject({ pending: 1 });

    await proxy.open();
    await eventually(async () =&gt; (await shipmentCount()) === before + 1, 40_000);
    expect(await app.get(OutboxRelay).stats()).toMatchObject({ pending: 0, deadLetters: 0 });
  });

  it('answers 503 when the fulfillment service does not answer in time', async () =&gt; {
    const { id } = (await placeOrder()).json&lt;{ id: string }&gt;();
    await worker!.close();
    worker = undefined;

    const started = Date.now();
    const res = await app.inject({ method: 'GET', url: \`/orders/\${id}/shipment\` });

    expect(res.statusCode).toBe(503);
    expect(Date.now() - started).toBeGreaterThanOrEqual(2_900); // the request's timeout
  });
});</code></pre>
<p>롤백 테스트는 <code>outbox.add()</code>이 이벤트를 작성하고, 그 다음 손실 된 데이터베이스 연결으로 트랜잭션을 실패 : 주문 및 그 이벤트가 함께 사라지고, 다음 순서는 하나의 선박입니다. 아웃시 테스트는 브로커가 신뢰할 수없는 주문, 이벤트가 아웃시 대기하고있는 동안 배송되지 않은 것을 확인하고 브로커가 돌아 낸 다음 배를 발송합니다.</p>
<p>테스트 데이터베이스 및 가상 호스트를 한 번 만들고, 두 파일을 실행:</p>
<pre data-lang="bash"><code>$ docker exec shop-db psql -U postgres -c "CREATE DATABASE orders_test" -c "CREATE DATABASE fulfillment_test"
$ docker exec rabbitmq rabbitmqctl add_vhost test
$ docker exec rabbitmq rabbitmqctl set_permissions -p test guest ".*" ".*" ".*"
$ export TEST_RABBITMQ_URL=amqp://guest:guest@localhost:5672/test
$ export TEST_ORDERS_DATABASE_URL=postgres://postgres:shop@localhost:5432/orders_test
$ export TEST_FULFILLMENT_DATABASE_URL=postgres://postgres:shop@localhost:5432/fulfillment_test
$ npm run test:e2e

 Test Files  2 passed (2)
      Tests  12 passed (12)</code></pre>
<p><code>createFor()</code>에 삽입을 <code>SELECT</code>로 <code>INSERT</code>로 바꾸고 첫 번째 테스트가 실패합니다. 두 개의 인스턴스가 실행될 때까지 이벤트의 사본을 모두 보유하며, 두 번째 삽입은 기본 키가 표시됩니다. <code>@UseInterceptors(RmqAckInterceptor)</code>를 제거하고 잘못된 메시지는 절대로 치명적 인 메시지가 없습니다. 노동자가 정지 될 때까지 노동자에 대한 의도가 없습니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트는 주문 서비스에 적용됩니다. 서비스 및 브로커의 경우: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li>릴리스 단계로 마이그레이션을 실행, 자신의 데이터베이스에 대한 각 서비스에 대한, 그리고 주문 서비스에서 <code>npx @nestjs/outbox migrate</code> 아웃 박스의: <code>NODE_ENV=production</code>와 함께, 아웃 박스 저장소는 시작에 마이그레이션하지 않습니다.</li>
<li><strong>RabbitMQ를 세 노드 클러스터로 실행합니다.</strong> quorum queue는 노드의 대부분에 메시지를 복제하고, 한 번이 내려지는 동안 작업을 계속합니다. <code>urls</code>의 모든 노드의 URL을 제공하므로, 한 번이 나올 때 다른 노드에 연결하십시오.</li>
<li><strong>각 서비스 브로커 사용자의 자신의.</strong> 이미지의 <code>guest</code> 사용자는 암호를 모두 알고 있습니다. 서비스당 사용자를 만들고, 큐에 권한이 있는 경우만 사용되며, 네트워크의 <code>amqps://</code>와 연결됩니다.</li>
<li><strong>죽은 letter 큐에 경고.</strong> <code>fulfillment.events.dead</code>의 메시지는 배송없이 주문입니다. 길이에 경고, <code>x-error</code> 및 <code>x-death</code> 헤더를 읽고, 한 번의 원인을 고정 한 번 메시지를 이동.</li>
<li><strong>큐의 깊이와 아웃 박스의 래그를보십시오.</strong> <code>fulfillment.events</code> 성장은 근로자가 계속할 수 없다는 것을 의미합니다. 예를 들어 추가합니다. <code>lagMs</code> 성장 <code>OutboxRelay.stats()</code>에서 주문 서비스는 게시 할 수 없습니다 (다시 여러 인스턴스를 실행하십시오). <a href="#/reliability/outbox#run-several-instances">↗ Run several instances</a></li>
<li><strong>계약서 버전.</strong> 롤링 배포 중에, 오래된 새로운 버전의 서비스 교환 메시지. 선택으로 필드를 추가, 단지 한 번만 생산자가 그들을 보내, 그리고 <code>order.placed.v2</code>와 같은 새로운 주제를 변경.</li>
<li>플랫폼의 폐쇄 시간 아웃의 밑에 크기 <code>gracePeriod</code>, 그리고 그것을 밑에 손잡이를 잘 지킵니다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 각 서비스 환경에서 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. NestJS는 두 서비스 모두에서 관찰, RabbitMQ 수송은 각 메시지의 헤더에 추적 ID를, 그래서 <code>GET /orders/:id/shipment</code> 및 성취 서비스 대답은 한 추적으로 보여줍니다 (<a href="#/observability/distributed-tracing#tcp-redis-nats-and-other-microservice-transports">분산 추적</a> 참조). <a href="#/observability/overview">↗ NestJS Observe</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>로그인을 추가하고, 고객을 자신의 주문만 보여준다: JWT 인증으로 REST API를 구축한다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ Build a REST API with JWT authentication</a></li>
<li>주문 서비스에서 주식 및 지불을 가져 가라 : 전자 상거래 백엔드를 구축하고 webhooks로 결제를 수락하십시오. <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend</a> <a href="#/tutorials/payments-webhooks">↗ Accept payments with webhooks</a></li>
<li>교환 및 <code>wildcards</code>을 사용하여 여러 서비스에 대한 노선 이벤트, 또는 <code>RmqRecordBuilder</code>로 메시지 옵션을 설정: <a href="#/microservices/rabbitmq">RabbitMQ</a>.</li>
<li>핸들 이벤트를 처리하고, retries와 자신의 데이터베이스에서 죽은 문자 : 아웃 박스. <a href="#/reliability/outbox#handle-orderplaced-in-process">↗ Outbox</a></li>
<li>microservice: <a href="#/microservices/pipes">Pipes</a>, Guards 및 <a href="#/microservices/exception-filters">예외 필터</a>에 있는 Validate 페이로드, <a href="#/microservices/guards">가드</a> 핸들러 및 맵 오류.</li>
</ul>
`,
  en: `<p>Build microservices in Node.js and TypeScript with NestJS and RabbitMQ: events, request-response, retries, dead letters, and no lost messages.</p>
<p>The application is a small online shop split in two services. The <strong>orders</strong> service is an HTTP API that takes orders and keeps them in PostgreSQL. The <strong>fulfillment</strong> service is a worker with a database of its own: it prepares a shipment for every order. The services talk over <a href="https://www.rabbitmq.com/">RabbitMQ</a>, through the RabbitMQ transport of <code>@nestjs/microservices</code>. Sending a message is one call. The work is in what happens around it: the service that crashes halfway through a message, the message that fails every time, the message that arrives twice, the broker that is down when an order commits, and the service that doesn't answer.</p>
<p>By the end, the two services will:</p>
<ul>
<li>Live in one <a href="#/cli/monorepo#monorepo-mode">Nest CLI monorepo</a>, and share their message contracts as Zod schemas from a <a href="#/cli/libraries">library</a>, validated by the sender and by the receiver.</li>
<li>Announce every order with an <code>order.placed</code> <strong>event</strong>, published through the <a href="#/reliability/outbox">transactional outbox</a>: an order is never announced unless it committed, and never committed without being announced, even when RabbitMQ is down.</li>
<li>Acknowledge each event only once it's handled, so a worker that crashes or throws loses nothing.</li>
<li>Retry a failing event a bounded number of times, then move it to a dead-letter queue, and move a message that breaks its contract there at once.</li>
<li>Handle each event once, although RabbitMQ delivers at least once.</li>
<li>Ask the fulfillment service where an order's shipment is with a <strong>request</strong> that times out, and answer the HTTP client with a 503 when no answer comes.</li>
<li>Share the events between several worker instances, and finish the events in flight when an instance shuts down.</li>
<li>Prove all of it in tests against a real RabbitMQ and PostgreSQL.</li>
</ul>
<p>The orders service has no sign-in, to keep this tutorial about services talking to each other. To add it, follow <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">Build a REST API with JWT authentication</a>, whose conventions (Zod validation, configuration checked at startup, security headers, CORS, OpenAPI, JSON logs, health checks) both services follow.</p>
<p>These are the endpoints of the orders service, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /orders</code>, <code>GET /orders/:id</code>, <code>GET /health/live</code>, <code>GET /health/ready</code>, <code>GET /docs</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#build-the-orders-api">Build the orders API</a></td>
</tr>
<tr>
<td><code>GET /orders/:id/shipment</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#ask-another-service-with-request-response">Ask another service with request-response</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-microservices-rabbitmq">nestjs/example-microservices-rabbitmq</a>, with its tests and a CI workflow.</p>
</blockquote>
<p>And these are the messages between the services:</p>
<table>
<thead>
<tr>
<th>Message</th>
<th>Style</th>
<th>Queue</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>order.placed</code></td>
<td>Event, from orders to fulfillment</td>
<td><code>fulfillment.events</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#publish-events-with-the-transactional-outbox">Publish events with the transactional outbox</a></td>
</tr>
<tr>
<td><code>shipment.find</code></td>
<td>Request-response, from orders to fulfillment</td>
<td><code>fulfillment.requests</code></td>
<td><a href="#/tutorials/microservices-rabbitmq#ask-another-service-with-request-response">Ask another service with request-response</a></td>
</tr>
</tbody></table>
<p>You need Node.js 22 or later, and Docker to run RabbitMQ and PostgreSQL.</p>
<h2 id="create-the-workspace">Create the workspace</h2>
<p>Create a project with the <a href="#/cli/overview">Nest CLI</a>, then add a second application and a library to it. Adding a project converts the workspace to <a href="#/cli/monorepo#monorepo-mode">monorepo mode</a>: each application moves to <code>apps/</code>, and the library goes to <code>libs/</code>, importable from both as <code>@app/contracts</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new orders --directory shop
$ cd shop
$ nest generate app fulfillment
$ nest generate library contracts --prefix @app</code></pre>
<p><code>nest new</code> installs the <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, in the workspace's <code>package.json</code>, and wires it into the orders application it generates. <code>nest generate app</code> keeps the dependency, but doesn't wire the SDK into the application it adds. The services' own files below wire it into both, each with a <code>serviceId</code> of its own, so each service reports under its own name.</p>
<p>Both services build and run from the workspace's root, with the dependencies of its one <code>package.json</code>. Install the <a href="#/http/performance#node-adapter">Node adapter</a> and the packages of the JWT tutorial, then <code>@nestjs/microservices</code> with the two packages its RabbitMQ transport needs, and <code>@nestjs/outbox</code>. The Express adapter and supertest that the CLI installed aren't needed:</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express supertest @types/supertest
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/swagger @nestjs/terminus
$ npm i --save @nestjs/microservices amqplib amqp-connection-manager @nestjs/outbox
$ npm i --save-dev drizzle-kit@rc @types/pg</code></pre>
<p>The CLI generated a sample controller, service and tests in each project. Remove them; every file this tutorial needs is listed below:</p>
<pre data-lang="bash"><code>$ rm -r apps/orders/src apps/orders/test apps/fulfillment/src apps/fulfillment/test libs/contracts/src</code></pre>
<p>Run RabbitMQ with its management UI, and PostgreSQL. Each service owns its data, so each gets a database of its own, and neither reads the other's tables:</p>
<pre data-lang="bash"><code>$ docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:4-management
$ docker run -d --name shop-db -e POSTGRES_PASSWORD=shop -p 5432:5432 postgres:17
$ docker exec shop-db psql -U postgres -c "CREATE DATABASE orders" -c "CREATE DATABASE fulfillment"</code></pre>
<p>The management UI is at <code>http://localhost:15672</code>, with the user <code>guest</code> and the password <code>guest</code>. It shows the queues, the messages in them and the consumers of each, which is the quickest way to see what the next sections do.</p>
<p>Each service reads its configuration from a <code>.env</code> file of its own. The orders service's is <code>apps/orders/.env</code>:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:shop@localhost:5432/orders
RABBITMQ_URL=amqp://guest:guest@localhost:5672</code></pre>
<p>The fulfillment service's is <code>apps/fulfillment/.env</code>, with its own database:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:shop@localhost:5432/fulfillment
RABBITMQ_URL=amqp://guest:guest@localhost:5672</code></pre>
<h2 id="share-the-message-contracts">Share the message contracts</h2>
<p>A message is an API between two services that are deployed separately, so its shape needs the same care as an HTTP endpoint's. The contracts live in the library, as Zod schemas: the orders service checks every event against them before it sends it, and the fulfillment service checks every message it receives.</p>
<p>The <code>order.placed</code> event, and the envelope the outbox wraps it in:</p>
<pre data-lang='typescript title="libs/contracts/src/orders.events"'><code>import { z } from 'zod';

export const ORDER_PLACED = 'order.placed';

const item = z.object({
  sku: z.string().trim().min(1).max(64),
  quantity: z.number().int().min(1).max(100),
});

export const orderPlacedSchema = z.object({
  orderId: z.uuid(),
  customerEmail: z.email(),
  shippingAddress: z.string().trim().min(1).max(500),
  items: z.array(item).min(1).max(50),
  placedAt: z.iso.datetime(),
});
export type OrderPlaced = z.infer&lt;typeof orderPlacedSchema&gt;;

/**
 * What the outbox relay publishes: the message's id, which stays the same
 * when the message is published again, and the event itself as the payload.
 */
export const outboxEnvelope = &lt;T extends z.ZodType&gt;(payload: T) =&gt;
  z.object({
    id: z.string().min(1),
    topic: z.string(),
    key: z.string().nullable(),
    headers: z.record(z.string(), z.string()),
    createdAt: z.number(),
    payload,
  });

export const orderPlacedEnvelopeSchema = outboxEnvelope(orderPlacedSchema);
export type OrderPlacedEnvelope = z.infer&lt;typeof orderPlacedEnvelopeSchema&gt;;</code></pre>
<p>The request for a shipment, and its answer:</p>
<pre data-lang='typescript title="libs/contracts/src/fulfillment.requests"'><code>import { z } from 'zod';

export const FIND_SHIPMENT = 'shipment.find';

export const findShipmentSchema = z.object({ orderId: z.uuid() });
export type FindShipment = z.infer&lt;typeof findShipmentSchema&gt;;

export const shipmentSchema = z.object({
  orderId: z.uuid(),
  status: z.enum(['preparing', 'shipped']),
  items: z.array(z.object({ sku: z.string(), quantity: z.number() })),
  createdAt: z.iso.datetime(),
});
export type Shipment = z.infer&lt;typeof shipmentSchema&gt;;</code></pre>
<p>The queues are part of the contract too. The RabbitMQ transport declares its queue on both sides: the consumer when it starts listening, and every producer when it connects, so a message sent before the consumer ever ran still has a queue to land in. RabbitMQ refuses a declaration whose options differ from the existing queue's (<code>PRECONDITION_FAILED</code>, and the channel closes), so both sides take them from here:</p>
<pre data-lang='typescript title="libs/contracts/src/queues.ts"'><code>import type { RmqOptions } from '@nestjs/microservices';

type QueueOptions = NonNullable&lt;RmqOptions['options']&gt;['queueOptions'];

/** How long the orders service waits for an answer from the fulfillment service. */
export const REQUEST_TIMEOUT_MS = 3_000;

export const FULFILLMENT_EVENTS_QUEUE = 'fulfillment.events';
export const FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE = 'fulfillment.events.dead';

/**
 * The consumer and every producer declare the queue, with the same options:
 * RabbitMQ refuses a declaration that differs from the queue's.
 */
export const fulfillmentEventsQueueOptions: QueueOptions = {
  durable: true,
  arguments: {
    // Replicated across the cluster's nodes, and counts deliveries.
    'x-queue-type': 'quorum',
    // An event whose consumer dies before acknowledging it, 5 times over,
    // is dead-lettered: it's probably what kills the consumer.
    'x-delivery-limit': 5,
  },
  deadLetterExchange: '',
  deadLetterRoutingKey: FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE,
};

export const FULFILLMENT_REQUESTS_QUEUE = 'fulfillment.requests';

export const fulfillmentRequestsQueueOptions: QueueOptions = {
  durable: true,
  // A request nobody took within the caller's timeout is dropped: the caller gave up.
  messageTtl: REQUEST_TIMEOUT_MS,
};</code></pre>
<ul>
<li><strong>Two queues.</strong> Events and requests go to queues of their own. A request in the events queue would wait behind every event ahead of it, and after a burst of orders it would time out.</li>
<li><strong>A quorum queue for events.</strong> Quorum queues are replicated across the nodes of a RabbitMQ cluster, and they count deliveries: after <code>x-delivery-limit</code> redeliveries, the broker dead-letters a message instead of delivering it again. RabbitMQ 4 counts a delivery when the consumer's connection drops before it acknowledged the message, not when the consumer requeues the message itself, so the limit catches an event that kills its consumer every time. The retries of an event that merely fails are counted by the worker, in <a href="#/tutorials/microservices-rabbitmq#retry-then-dead-letter">Retry, then dead-letter</a>.</li>
<li><strong>A dead-letter queue.</strong> <code>deadLetterExchange: ''</code> is the default exchange, which routes by queue name, so the broker's dead letters go to <code>fulfillment.events.dead</code>, where the worker moves its own too.</li>
<li><strong>A time to live for requests.</strong> A request that waits in its queue longer than the caller's timeout is answered to nobody, so the broker drops it.</li>
</ul>
<p>The library's entry file exports all three:</p>
<pre data-lang='typescript title="libs/contracts/src/index.ts"'><code>export * from './fulfillment.requests.js';
export * from './orders.events.js';
export * from './queues.js';</code></pre>
<h2 id="build-the-orders-api">Build the orders API</h2>
<p>The orders service is an HTTP API like the JWT tutorial's, on the Node adapter, with its configuration validated at startup. The broker's URL joins the database's:</p>
<pre data-lang='typescript title="apps/orders/src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  RABBITMQ_URL: z.url({ protocol: /^amqps?$/ }),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>An order keeps its items as JSON, the way the event carries them:</p>
<pre data-lang='typescript title="apps/orders/src/database/schema.ts"'><code>import { jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export interface OrderItem {
  sku: string;
  quantity: number;
}

export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  customerEmail: text('customer_email').notNull(),
  shippingAddress: text('shipping_address').notNull(),
  items: jsonb('items').$type&lt;OrderItem[]&gt;().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;</code></pre>
<p>Each service has its own <code>drizzle.config.ts</code> and migrations folder. drizzle-kit runs from the workspace's root, so the config loads the service's <code>.env</code> itself:</p>
<pre data-lang='typescript title="apps/orders/drizzle.config"'><code>import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

// Locally, the service's .env file; in CI and production, the environment.
if (existsSync('apps/orders/.env')) {
  process.loadEnvFile('apps/orders/.env');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './apps/orders/src/database/schema.ts',
  out: './apps/orders/drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>Generate the first migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --config apps/orders/drizzle.config.ts --name=orders
$ npx drizzle-kit migrate --config apps/orders/drizzle.config.ts</code></pre>
<p>The request body is the event's schema without the fields the service sets, so the API can't accept an order that the event would reject:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.schemas"'><code>import { orderPlacedSchema } from '@app/contracts';
import type { z } from 'zod';

// The request body is the event without the fields the service sets.
export const placeOrderSchema = orderPlacedSchema.pick({ customerEmail: true, shippingAddress: true, items: true });
export type PlaceOrderDto = z.infer&lt;typeof placeOrderSchema&gt;;</code></pre>
<p>The controller places and reads orders:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { placeOrderSchema, type PlaceOrderDto } from './orders.schemas.js';
import { OrdersService } from './orders.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  place(@Body({ schema: placeOrderSchema }) dto: PlaceOrderDto) {
    return this.ordersService.place(dto);
  }

  @Get(':id')
  findOne(@Param('id', orderId) id: string) {
    return this.ordersService.findOne(id);
  }
}</code></pre>
<p>The orders module registers it with the service, which the next section writes:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}</code></pre>
<p>The health checks are the JWT tutorial's, without the authentication decorators. Readiness checks the database. It doesn't check RabbitMQ, on purpose: while the broker is down, the service keeps taking orders, as the next section shows, so taking it out of the load balancer would only turn a delayed shipment into a failed order:</p>
<pre data-lang='typescript title="apps/orders/src/health/database.health"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { HealthIndicatorService } from '@nestjs/terminus';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class DatabaseHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(async () =&gt; {
        await this.db.execute(sql\`select 1\`);
      })
      .withTimeout('1s');
  }
}</code></pre>
<p>The controller exposes liveness and readiness:</p>
<pre data-lang='typescript title="apps/orders/src/health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health.js';

@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly database: DatabaseHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  // Not RabbitMQ: the transport reconnects by itself, and while the broker is
  // down, orders still commit, with their events kept in the outbox.
  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.database.isHealthy('database')]);
  }
}</code></pre>
<p>The health module imports Terminus:</p>
<pre data-lang='typescript title="apps/orders/src/health/health.module"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health.js';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [DatabaseHealthIndicator],
})
export class HealthModule {}</code></pre>
<p><code>main.ts</code> sets the security headers, CORS from <code>CORS_ORIGINS</code>, JSON logs in production and the OpenAPI document, as in the JWT tutorial (see <a href="#/tutorials/rest-api-jwt-authentication#set-security-headers-and-cors">Set security headers and CORS</a>). It passes <code>ObserveInstrument</code>, which the root module of <a href="#/tutorials/microservices-rabbitmq#publish-events-with-the-transactional-outbox">the next section</a> exports, in the application options, the third argument with an adapter:</p>
<pre data-lang='typescript title="apps/orders/src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // One JSON object per line in production; readable text in development.
  logger: new ConsoleLogger({ json: process.env.NODE_ENV === 'production' }),
});
app.useSecurityHeaders();
// On SIGTERM, the outbox relay finishes its publishes before the RabbitMQ client closes.
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

const document = new DocumentBuilder().setTitle('Orders API').setVersion('1.0').build();
SwaggerModule.setup('docs', app, () =&gt; SwaggerModule.createDocument(app, document));

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p>The root module, with the outbox that the next section explains, is the last file of the orders service.</p>
<h2 id="publish-events-with-the-transactional-outbox">Publish events with the transactional outbox</h2>
<p>When an order commits, the fulfillment service must hear about it. The obvious code saves the order, then calls <code>client.emit('order.placed', ...)</code>. Those are two writes to two systems, and no transaction spans them: if the process dies or RabbitMQ is down between the two, the order exists and no shipment is ever prepared. Emitting first is no better: if the insert then fails, a shipment is prepared for an order that doesn't exist.</p>
<p><a href="#/reliability/outbox"><code>@nestjs/outbox</code></a> turns the event into a row. <code>outbox.add()</code> inserts it in the <strong>same transaction</strong> as the order, so both commit or neither does. A relay then publishes committed messages, and retries until the broker takes them. Its <code>ClientProxyTransport</code> publishes through a <code>ClientProxy</code> with <code>emit()</code>, the same call you would make without an outbox, and the RabbitMQ client's <code>emit()</code> completes only once the broker has confirmed the message (publisher confirms), so "published" means RabbitMQ has it.</p>
<p>The service inserts the order and adds the event through the same <code>tx</code>:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import { ORDER_PLACED, orderPlacedSchema } from '@app/contracts';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { orders, type Order } from '../database/schema.js';
import type { PlaceOrderDto } from './orders.schemas.js';

type Transaction = Parameters&lt;Parameters&lt;NodePgDatabase['transaction']&gt;[0]&gt;[0];

@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly outbox: Outbox&lt;Transaction&gt;,
  ) {}

  async place(dto: PlaceOrderDto): Promise&lt;Order&gt; {
    const order = await this.db.transaction(async (tx) =&gt; {
      const [order] = await tx.insert(orders).values(dto).returning();
      // Checked against the contract the consumer validates with: a payload it
      // would reject fails this request, and rolls the order back.
      const event = orderPlacedSchema.parse({
        orderId: order.id,
        customerEmail: order.customerEmail,
        shippingAddress: order.shippingAddress,
        items: order.items,
        placedAt: order.createdAt.toISOString(),
      });
      // Through tx: the message commits with the order, or not at all.
      await this.outbox.add(tx, { topic: ORDER_PLACED, key: order.id, payload: event });
      return order;
    });
    this.outbox.notify(); // publish now, instead of at the relay's next poll
    return order;
  }

  async findOne(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }
}</code></pre>
<ul>
<li><strong>The event is validated in the transaction.</strong> <code>orderPlacedSchema.parse()</code> throws on an event the fulfillment service would reject, and the order rolls back with it. A bug in the producer fails one request with a 500, instead of sending a message that can never be processed.</li>
<li><strong>The key is the order's id.</strong> Messages with the same key are published one at a time, in the order their transactions committed, so a later event about the same order (a cancellation) never overtakes this one on its way to the broker.</li>
<li><strong><code>notify()</code> after the commit</strong> wakes the relay, so the event goes out at once instead of at the next poll.</li>
</ul>
<p>The root module registers the outbox with its store, and the RabbitMQ client it publishes through:</p>
<pre data-lang='typescript title="apps/orders/src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { createObserveModule } from '@nestjs/observe';
import { ClientProxyTransport, OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { FULFILLMENT_EVENTS_QUEUE, fulfillmentEventsQueueOptions } from '@app/contracts';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { OrdersModule } from './orders/orders.module.js';

export const FULFILLMENT_EVENTS = 'FULFILLMENT_EVENTS';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'orders',
    }),
    ConfigModule.forRoot({ isGlobal: true, envFilePath: 'apps/orders/.env', validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    OutboxModule.forRootAsync({
      imports: [
        ClientsModule.registerAsync([
          {
            name: FULFILLMENT_EVENTS,
            inject: [ConfigService],
            useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
              transport: Transport.RMQ,
              options: {
                urls: [config.get('RABBITMQ_URL', { infer: true })],
                queue: FULFILLMENT_EVENTS_QUEUE,
                queueOptions: fulfillmentEventsQueueOptions,
                // Written to disk by the broker, so a broker restart keeps them.
                persistent: true,
              },
            }),
          },
        ]),
      ],
      // Publishes with the client's emit(), which resolves once the broker confirmed the message.
      transports: { fulfillment: ClientProxyTransport(FULFILLMENT_EVENTS) },
      useFactory: () =&gt; ({
        relay: { pollInterval: '1s', publishTimeout: '10s' },
        // Retries for 30 to 60 minutes, through a broker outage, before dead-lettering.
        retry: { attempts: 70, backoff: { delay: '1s', maxDelay: '1m' } },
      }),
    }),
    OrdersModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    {
      // The outbox's messages, in this service's database (schema nest_outbox).
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>PostgresOutboxStore</code></strong> keeps the outbox's messages in the orders database, in a schema of its own, <code>nest_outbox</code>, which it creates and migrates at startup in development (see <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a>). Your migrations don't create it.</li>
<li><strong>The client takes the shared queue and its options</strong>, so it declares <code>fulfillment.events</code> exactly as the worker does. <code>persistent: true</code> asks the broker to keep each message on disk: the client's default is <code>false</code>.</li>
<li><strong><code>ClientsModule</code> is in the outbox's <code>imports</code></strong>, because <code>ClientProxyTransport(FULFILLMENT_EVENTS)</code> is a class that Nest instantiates inside <code>OutboxModule</code>, where it injects the client by its name.</li>
<li><strong><code>retry</code></strong> keeps a message for 30 to 60 minutes of attempts, enough for a broker restart or a short outage. After that, the message moves to the outbox's own dead letters, where <code>OutboxDeadLetters</code> can requeue it (see <a href="#/reliability/outbox#retries-and-the-dead-letter-queue">Retries and the dead-letter queue</a>).</li>
<li><strong><code>ObserveModule</code> comes first</strong> in <code>imports</code>, as the <a href="#/observability/sdk#quick-start">SDK's quick start</a> does: modules shut down in reverse order, so it stops last, and sends what the others recorded (see <a href="#/observability/sdk#shutdown">Shutdown</a>). <code>createObserveModule()</code> returns it with <code>ObserveInstrument</code>, which <code>main.ts</code> passes to Nest.</li>
<li><strong>The key pair is empty until you link the project.</strong> Without one, the SDK sends nothing, and says so at startup. <code>npx @nestjs/observe link</code>, run in the workspace's root, writes <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> into the root <code>.env</code>, and adds <code>--env-file .env</code> to the <code>nest start</code> scripts, so they're in the environment before <code>AppModule</code> is imported, when the SDK reads them: <code>ConfigModule</code> loads <code>apps/orders/.env</code> too late for that (see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>). Keys are scoped to a project, so the fulfillment service, started by the same script, uses the same pair (see <a href="#/observability/overview#first-project">First project</a>).</li>
</ul>
<p>Start the orders service. It's the workspace's default project, so <code>nest start</code> without a name starts it:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>At startup, the outbox logs its store, which created its schema:</p>
<pre data-lang="bash"><code>LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>Place an order. It commits, and its event waits in <code>fulfillment.events</code> for a worker, which the next section adds (the management UI shows one message ready in that queue):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orders --json '{"customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":2}]}'
{"id":"0e32101b-33a4-483b-84fc-e2f438df69f9","customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":2}],"createdAt":"2026-11-23T19:41:15.833Z"}</code></pre>
<h2 id="consume-events-in-the-fulfillment-worker">Consume events in the fulfillment worker</h2>
<p>The fulfillment service has its own configuration, with one more setting: how many events an instance handles at the same time.</p>
<pre data-lang='typescript title="apps/fulfillment/src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3001),
  DATABASE_URL: z.url(),
  RABBITMQ_URL: z.url({ protocol: /^amqps?$/ }),
  // How many events one instance handles at the same time.
  PREFETCH_COUNT: z.coerce.number().int().min(1).max(100).default(10),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>Its table holds one shipment per order. The order's id is the primary key, which is what makes a second delivery of the same event harmless, as <a href="#/tutorials/microservices-rabbitmq#handle-each-event-once">Handle each event once</a> shows:</p>
<pre data-lang='typescript title="apps/fulfillment/src/database/schema.ts"'><code>import { jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const shipments = pgTable('shipments', {
  // One shipment per order: the key that makes a second delivery a no-op.
  orderId: uuid('order_id').primaryKey(),
  status: text('status', { enum: ['preparing', 'shipped'] }).notNull().default('preparing'),
  customerEmail: text('customer_email').notNull(),
  shippingAddress: text('shipping_address').notNull(),
  items: jsonb('items').$type&lt;{ sku: string; quantity: number }[]&gt;().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
});</code></pre>
<p>Its drizzle-kit config is the orders service's, with its own paths:</p>
<pre data-lang='typescript title="apps/fulfillment/drizzle.config"'><code>import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

// Locally, the service's .env file; in CI and production, the environment.
if (existsSync('apps/fulfillment/.env')) {
  process.loadEnvFile('apps/fulfillment/.env');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './apps/fulfillment/src/database/schema.ts',
  out: './apps/fulfillment/drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>Generate its migration, and apply it to its own database:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --config apps/fulfillment/drizzle.config.ts --name=shipments
$ npx drizzle-kit migrate --config apps/fulfillment/drizzle.config.ts</code></pre>
<h3 id="acknowledge-after-the-work-is-done">Acknowledge after the work is done</h3>
<p>By default, the RabbitMQ transport doesn't acknowledge messages at all (<code>noAck</code> is <code>true</code>): the broker deletes a message the moment it hands it to the worker. A worker that crashes in the middle of an event loses it. With <code>noAck: false</code>, the broker keeps each message until the worker acknowledges it with <code>channel.ack()</code>, and redelivers it, to this instance or another one, if the worker's connection drops first (see <a href="#/microservices/rabbitmq#message-acknowledgement">Message acknowledgement</a>).</p>
<p>Manual acknowledgement has a trap: when a handler throws, Nest logs the error and does nothing else. The message stays unacknowledged, neither retried nor dead-lettered, holding one of the instance's prefetch slots until the channel closes, and then it comes back. A message that fails validation in a pipe never reaches the handler's body at all, so a <code>try</code>/<code>catch</code> there can't settle it either. An <a href="#/interceptors">interceptor</a> sees both, because the pipes and the handler run inside its <code>next.handle()</code>:</p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/rmq-ack.interceptor"'><code>import { Injectable, Logger, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
import type { RmqContext } from '@nestjs/microservices';
import { FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, FULFILLMENT_EVENTS_QUEUE } from '@app/contracts';
import type { ConfirmChannel, Message } from 'amqplib';
import { setTimeout } from 'node:timers/promises';
import { from, lastValueFrom, type Observable } from 'rxjs';
import { InvalidMessageException } from './invalid-message.exception.js';

/** How many times an event is tried before it's dead-lettered. */
const MAX_ATTEMPTS = 5;

/** The wait before each retry: 1, 2, 4, then 8 seconds. */
const backoff = (attempt: number) =&gt; Math.min(1_000 * 2 ** (attempt - 1), 16_000);

/**
 * Acknowledges an event once its handler succeeded, and only then. A failed
 * event is retried, after a backoff, up to MAX_ATTEMPTS times, then moved to
 * the dead-letter queue with its error. An invalid message is moved there at once.
 */
@Injectable()
export class RmqAckInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RmqAckInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable&lt;void&gt; {
    const rmq = context.switchToRpc().getContext&lt;RmqContext&gt;();
    // The transport's channels confirm publishes (amqp-connection-manager's default).
    const channel = rmq.getChannelRef() as ConfirmChannel;
    const message = rmq.getMessage() as Message;
    const pattern = rmq.getPattern();
    // Counted here, in a header: RabbitMQ 4 doesn't count a nack() with requeue as an attempt.
    const attempt = Number(message.properties.headers?.['x-attempt'] ?? 1);

    /** Publishes a copy to \`queue\`, waits for the broker to confirm it, then acknowledges the original. */
    const moveTo = async (queue: string, headers: Record&lt;string, unknown&gt;) =&gt; {
      channel.sendToQueue(queue, message.content, {
        ...message.properties,
        headers: { ...message.properties.headers, ...headers },
      });
      await channel.waitForConfirms();
      channel.ack(message);
    };

    const settle = async () =&gt; {
      try {
        // Runs the pipes and the handler: a failed validation lands below too.
        await lastValueFrom(next.handle(), { defaultValue: undefined });
      } catch (error) {
        if (!(error instanceof InvalidMessageException) &amp;&amp; attempt &lt; MAX_ATTEMPTS) {
          const delay = backoff(attempt);
          this.logger.warn(\`Attempt \${attempt} of \${pattern} failed, retrying in \${delay} ms: \${error}\`);
          await setTimeout(delay);
          return moveTo(FULFILLMENT_EVENTS_QUEUE, { 'x-attempt': attempt + 1 });
        }
        const reason = error instanceof InvalidMessageException ? JSON.stringify(error.getError()) : String(error);
        this.logger.error(\`Dead-lettered \${pattern} after \${attempt} attempt(s): \${reason}\`);
        return moveTo(FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, { 'x-attempts': attempt, 'x-error': reason.slice(0, 1_000) });
      }
      channel.ack(message);
    };

    return from(
      settle().catch((error) =&gt; {
        // The channel closed meanwhile: the broker gives the event to another consumer.
        this.logger.warn(\`Could not settle \${pattern}: \${error}\`);
      }),
    );
  }
}</code></pre>
<ul>
<li><strong><code>ack()</code> only after the handler resolved.</strong> The handler writes to the database and resolves after the commit, so an acknowledged event is always a committed shipment. A crash before <code>ack()</code> leaves the event in the queue.</li>
<li><strong>A retry is a copy.</strong> After a failure, the interceptor publishes the message again, to the back of the queue, with its attempt number in an <code>x-attempt</code> header, waits for the broker to confirm the copy, and only then acknowledges the original. Returning the message with <code>nack(message, false, true)</code> would be shorter, but RabbitMQ 4 doesn't count such a requeue against the delivery limit, and the message carries no attempt number: one that fails every time would loop forever. A crash between the copy and the <code>ack()</code> leaves two copies, which <a href="#/tutorials/microservices-rabbitmq#handle-each-event-once">Handle each event once</a> makes harmless.</li>
<li><strong>The last attempt goes to the dead-letter queue</strong>, the same way, with the error in an <code>x-error</code> header, so whoever reads the dead letter sees why it failed.</li>
<li><strong>The backoff holds the message.</strong> Waiting before the retry keeps one of the instance's prefetch slots busy. When the database is down, that's what you want: the worker slows down instead of burning through its attempts in milliseconds. A delay queue (a queue with a message TTL that dead-letters back into <code>fulfillment.events</code>) frees the slot instead, at the cost of more queues to declare.</li>
<li><strong>A closed channel is caught.</strong> If the connection dropped while the handler ran, <code>ack()</code> throws, and the broker has already put the message back for another consumer.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> If dead-lettering a failed message straight away is enough, without retries, the transport can do it for you: the <code>nackOnInternalError</code> option of <code>@nestjs/microservices</code> 12.6.1 and later rejects a message, without requeue, when its handler fails with an internal error (see <a href="#/microservices/rabbitmq#message-acknowledgement">Message acknowledgement</a>). This service retries an event first, so it settles messages itself.</p>
</blockquote>
<p>A validation failure is a different kind of failure: retrying a message that breaks its contract can't fix it. The validation pipe throws this exception, which the interceptor moves to the dead-letter queue at once:</p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/invalid-message.exception"'><code>import { RpcException } from '@nestjs/microservices';

interface Issue {
  message: string;
  path?: readonly (PropertyKey | { key: PropertyKey })[];
}

/** A message that breaks its contract: no retry will make it valid. */
export class InvalidMessageException extends RpcException {
  constructor(issues: readonly Issue[]) {
    const path = (issue: Issue) =&gt;
      issue.path?.map((segment) =&gt; String(typeof segment === 'object' ? segment.key : segment)).join('.');
    super({ message: 'Invalid message', issues: issues.map((issue) =&gt; \`\${path(issue)}: \${issue.message}\`) });
  }
}</code></pre>
<h3 id="retry-then-dead-letter">Retry, then dead-letter</h3>
<p>A message that fails every time, a poison message, must not loop forever. The interceptor tries an event 5 times (<code>MAX_ATTEMPTS</code>), with 15 seconds of backoff in all, then moves it to <code>fulfillment.events.dead</code>. A message that kills the worker before the interceptor can catch anything, with an out-of-memory error for example, comes back each time the broker sees the worker's connection drop. The quorum queue's delivery limit dead-letters that one, after 5 redeliveries.</p>
<p>The transport declares only the queue it consumes, and RabbitMQ silently drops a message routed to a queue that doesn't exist, dead letters included. So the worker declares the dead-letter queue itself, at startup, before it consumes anything:</p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/dead-letter-queue.ts"'><code>import { Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE } from '@app/contracts';
import { connect } from 'amqplib';
import type { Env } from '../config.js';

/**
 * The transport declares only the queue it consumes. RabbitMQ drops a dead
 * letter whose queue doesn't exist, so declare it before the first event.
 */
@Injectable()
export class DeadLetterQueue implements OnApplicationBootstrap {
  constructor(private readonly config: ConfigService&lt;Env, true&gt;) {}

  async onApplicationBootstrap() {
    const connection = await connect(this.config.get('RABBITMQ_URL', { infer: true }));
    try {
      const channel = await connection.createChannel();
      await channel.assertQueue(FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, {
        durable: true,
        arguments: { 'x-queue-type': 'quorum' },
      });
    } finally {
      await connection.close();
    }
  }
}</code></pre>
<p>If RabbitMQ can't be reached when the worker starts, this declaration fails, and so does the startup: the platform restarts the worker until the broker answers. Once the worker runs, the transport reconnects by itself whenever its connection drops.</p>
<p>A dead letter keeps its body. One the worker moved there has the <code>x-attempts</code> and <code>x-error</code> headers; one the broker moved after the delivery limit has <code>x-death</code> headers instead, with the reason <code>delivery_limit</code>. Read them in the management UI's <strong>Get messages</strong> panel of <code>fulfillment.events.dead</code>, fix the cause, and move the messages back with a <a href="https://www.rabbitmq.com/docs/shovel">shovel</a>, the management UI's <strong>Move messages</strong>, once the plugin is enabled.</p>
<h3 id="handle-each-event-once">Handle each event once</h3>
<p>RabbitMQ delivers at least once. A worker that commits a shipment and dies before <code>ack()</code> gets the event again, and so does the outbox relay's retry of a publish whose confirmation was lost. The consumer has to make the second delivery a no-op.</p>
<p>Here, the shipment's primary key is the order's id, and the insert is one statement that does nothing on conflict:</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { OrderPlaced, Shipment } from '@app/contracts';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { shipments } from '../database/schema.js';

@Injectable()
export class ShipmentsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Creates the order's shipment. \`false\` when it exists: this delivery is a duplicate. */
  async createFor(event: OrderPlaced): Promise&lt;boolean&gt; {
    // One statement: two deliveries of the same event, on two instances at the
    // same moment, can't both insert. A SELECT before the INSERT could let both through.
    const created = await this.db
      .insert(shipments)
      .values({
        orderId: event.orderId,
        customerEmail: event.customerEmail,
        shippingAddress: event.shippingAddress,
        items: event.items,
      })
      .onConflictDoNothing({ target: shipments.orderId })
      .returning({ orderId: shipments.orderId });
    return created.length === 1;
  }

  async find(orderId: string): Promise&lt;Shipment | null&gt; {
    const [shipment] = await this.db.select().from(shipments).where(eq(shipments.orderId, orderId));
    if (!shipment) {
      return null;
    }
    const { status, items, createdAt } = shipment;
    return { orderId, status, items, createdAt: createdAt.toISOString() };
  }
}</code></pre>
<p><code>createFor()</code> answers whether this delivery created the shipment, from what the <code>INSERT</code> returned. A service that first selects the shipment, then inserts it when it isn't there, has a gap between the two: two copies of the event that run at the same time, on two instances or on one with a prefetch count above one, both find nothing, and the second insert fails with a unique violation, which the interceptor then retries. The <a href="#/tutorials/microservices-rabbitmq#test-it">tests</a> catch exactly that.</p>
<blockquote>
<p><strong>Hint</strong> When an event's effect isn't a row with a natural key, for example an email, record the message's <code>id</code> from the envelope in a table of processed messages, with a primary key on it, in the same transaction as the effect. <code>OutboxInbox</code> from <code>@nestjs/outbox</code> is such a table, as the outbox chapter's <a href="#/reliability/outbox#publish-to-the-analytics-microservice">analytics service</a> shows.</p>
</blockquote>
<p>The controller handles the event. The pipe validates the envelope against the contract, and the interceptor acknowledges it:</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.controller"'><code>import { Controller, Logger, StandardSchemaValidationPipe, UseInterceptors, UsePipes } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ORDER_PLACED, orderPlacedEnvelopeSchema, type OrderPlacedEnvelope } from '@app/contracts';
import { InvalidMessageException } from '../messaging/invalid-message.exception.js';
import { RmqAckInterceptor } from '../messaging/rmq-ack.interceptor.js';
import { ShipmentsService } from './shipments.service.js';

@Controller()
@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new InvalidMessageException(issues) }))
export class ShipmentsController {
  private readonly logger = new Logger(ShipmentsController.name);

  constructor(private readonly shipmentsService: ShipmentsService) {}

  @EventPattern(ORDER_PLACED)
  @UseInterceptors(RmqAckInterceptor)
  async onOrderPlaced(@Payload({ schema: orderPlacedEnvelopeSchema }) envelope: OrderPlacedEnvelope) {
    const created = await this.shipmentsService.createFor(envelope.payload);
    if (created) {
      this.logger.log(\`Shipment created for order \${envelope.payload.orderId}\`);
    } else {
      this.logger.log(\`Skipped duplicate \${envelope.topic} \${envelope.id}\`);
    }
  }
}</code></pre>
<p>The shipments module registers the controller and the service:</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.module"'><code>import { Module } from '@nestjs/common';
import { ShipmentsController } from './shipments.controller.js';
import { ShipmentsService } from './shipments.service.js';

@Module({
  controllers: [ShipmentsController],
  providers: [ShipmentsService],
})
export class ShipmentsModule {}</code></pre>
<h3 id="start-the-worker">Start the worker</h3>
<p>The worker listens on two queues: events, with manual acknowledgement, and requests, which <a href="#/tutorials/microservices-rabbitmq#ask-another-service-with-request-response">the next section</a> uses. The options of both servers live in one file, which the tests use too:</p>
<pre data-lang='typescript title="apps/fulfillment/src/messaging/transport.ts"'><code>import { Transport, type RmqOptions } from '@nestjs/microservices';
import {
  FULFILLMENT_EVENTS_QUEUE,
  FULFILLMENT_REQUESTS_QUEUE,
  fulfillmentEventsQueueOptions,
  fulfillmentRequestsQueueOptions,
} from '@app/contracts';
import type { Env } from '../config.js';

type Config = Pick&lt;Env, 'RABBITMQ_URL' | 'PREFETCH_COUNT'&gt;;

/** Events: acknowledged once handled, so a crash or an error loses none of them. */
export const eventsServer = (config: Config): RmqOptions =&gt; ({
  transport: Transport.RMQ,
  options: {
    urls: [config.RABBITMQ_URL],
    queue: FULFILLMENT_EVENTS_QUEUE,
    queueOptions: fulfillmentEventsQueueOptions,
    noAck: false,
    // At most this many unacknowledged events on this instance at a time.
    prefetchCount: config.PREFETCH_COUNT,
    // On shutdown: stop taking events, then wait for the ones in flight.
    gracefulShutdown: true,
    gracePeriod: 20_000,
  },
});

/** Requests: their own queue, so they never wait behind a backlog of events. */
export const requestsServer = (config: Config): RmqOptions =&gt; ({
  transport: Transport.RMQ,
  options: {
    urls: [config.RABBITMQ_URL],
    queue: FULFILLMENT_REQUESTS_QUEUE,
    queueOptions: fulfillmentRequestsQueueOptions,
    gracefulShutdown: true,
    gracePeriod: 5_000,
  },
});</code></pre>
<ul>
<li><strong><code>prefetchCount</code></strong> is how many unacknowledged events the broker sends one instance at a time, and so how many it handles at once. The transport's default is <code>0</code>, no limit: the first instance to connect would take every message in the queue, and the others would sit idle.</li>
<li><strong><code>gracefulShutdown</code></strong> makes closing the server cancel its consumer first, then wait up to <code>gracePeriod</code> for the events being handled, before it closes the channel. See <a href="#/tutorials/microservices-rabbitmq#run-several-workers">Run several workers</a>.</li>
<li><strong>Requests are acknowledged automatically</strong> (<code>noAck</code> keeps its default). A request lost in a crash costs nothing: its caller times out and can ask again. An event lost in a crash is a shipment that never happens.</li>
</ul>
<p>The worker's root module registers an <code>ObserveModule</code> of its own, its database and the dead-letter queue. Its <code>health/</code> folder is a copy of the orders service's, since both check their own database:</p>
<pre data-lang="bash"><code>$ cp -r apps/orders/src/health apps/fulfillment/src/health</code></pre>
<p>Its root module:</p>
<pre data-lang='typescript title="apps/fulfillment/src/app.module"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { DeadLetterQueue } from './messaging/dead-letter-queue.js';
import { ShipmentsModule } from './shipments/shipments.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'fulfillment',
    }),
    ConfigModule.forRoot({ isGlobal: true, envFilePath: 'apps/fulfillment/.env', validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    ShipmentsModule,
    HealthModule,
  ],
  providers: [DeadLetterQueue],
})
export class AppModule {}</code></pre>
<p>The worker is a <a href="#/faq/hybrid-application">hybrid application</a>: an HTTP server for the platform's health checks, and the two RabbitMQ servers. <code>listen()</code> comes before <code>startAllMicroservices()</code>, so every module has finished initializing, and the dead-letter queue exists, before the first message arrives. <code>instrument</code> goes in the options of <code>NestFactory.create()</code>, the call that creates the application, which <code>connectMicroservice()</code> then adds the RabbitMQ servers to:</p>
<pre data-lang='typescript title="apps/fulfillment/src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';
import { eventsServer, requestsServer } from './messaging/transport.js';

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  logger: new ConsoleLogger({ json: process.env.NODE_ENV === 'production' }),
});
// On SIGTERM: stop consuming, finish the messages in flight, then close the pool.
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
const rabbitmq = {
  RABBITMQ_URL: config.get('RABBITMQ_URL', { infer: true }),
  PREFETCH_COUNT: config.get('PREFETCH_COUNT', { infer: true }),
};
app.connectMicroservice(eventsServer(rabbitmq));
app.connectMicroservice(requestsServer(rabbitmq));

// The HTTP server (health checks) first: every module is initialized before a message arrives.
await app.listen(config.get('PORT', { infer: true }));
await app.startAllMicroservices();</code></pre>
<p>Start the worker from another terminal, on port 3001:</p>
<pre data-lang="bash"><code>$ npm run start -- fulfillment</code></pre>
<p>It takes the order that was waiting in the queue:</p>
<pre data-lang="bash"><code>LOG [NestApplication] Nest application successfully started
LOG [NestMicroservice] Nest microservice successfully started
LOG [NestMicroservice] Nest microservice successfully started
LOG [ShipmentsController] Shipment created for order 0e32101b-33a4-483b-84fc-e2f438df69f9</code></pre>
<h2 id="ask-another-service-with-request-response">Ask another service with request-response</h2>
<p>Events are the default between services: the orders service doesn't wait for the fulfillment service, doesn't need it to be up, and doesn't know who else listens. Some questions need an answer now, though, because an HTTP client is waiting for it. <code>GET /orders/:id/shipment</code> asks the fulfillment service where the order's shipment is, with <code>send()</code> and <code>@MessagePattern()</code>, request-response over RabbitMQ.</p>
<p>The worker answers from its database. Add the handler to its controller:</p>
<pre data-lang='typescript title="apps/fulfillment/src/shipments/shipments.controller"'><code>import { Controller, Logger, StandardSchemaValidationPipe, UseInterceptors, UsePipes } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import {
  FIND_SHIPMENT,
  ORDER_PLACED,
  findShipmentSchema,
  orderPlacedEnvelopeSchema,
  type FindShipment,
  type OrderPlacedEnvelope,
} from '@app/contracts';
import { InvalidMessageException } from '../messaging/invalid-message.exception.js';
import { RmqAckInterceptor } from '../messaging/rmq-ack.interceptor.js';
import { ShipmentsService } from './shipments.service.js';

@Controller()
@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new InvalidMessageException(issues) }))
export class ShipmentsController {
  private readonly logger = new Logger(ShipmentsController.name);

  constructor(private readonly shipmentsService: ShipmentsService) {}

  @EventPattern(ORDER_PLACED)
  @UseInterceptors(RmqAckInterceptor)
  async onOrderPlaced(@Payload({ schema: orderPlacedEnvelopeSchema }) envelope: OrderPlacedEnvelope) {
    const created = await this.shipmentsService.createFor(envelope.payload);
    if (created) {
      this.logger.log(\`Shipment created for order \${envelope.payload.orderId}\`);
    } else {
      this.logger.log(\`Skipped duplicate \${envelope.topic} \${envelope.id}\`);
    }
  }

  @MessagePattern(FIND_SHIPMENT)
  find(@Payload({ schema: findShipmentSchema }) { orderId }: FindShipment) {
    return this.shipmentsService.find(orderId);
  }
}</code></pre>
<p>The request is validated by the same pipe. An invalid one gets an error reply instead of a dead letter, since requests aren't acknowledged.</p>
<p>On the orders side, a small client sends the request, and waits for the answer for at most <code>REQUEST_TIMEOUT_MS</code>:</p>
<pre data-lang='typescript title="apps/orders/src/orders/fulfillment.client"'><code>import { Inject, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { FIND_SHIPMENT, REQUEST_TIMEOUT_MS, shipmentSchema, type Shipment } from '@app/contracts';
import { firstValueFrom, timeout } from 'rxjs';

export const FULFILLMENT_REQUESTS = 'FULFILLMENT_REQUESTS';

/** Asks the fulfillment service, and waits for its answer. */
@Injectable()
export class FulfillmentClient {
  private readonly logger = new Logger(FulfillmentClient.name);

  constructor(@Inject(FULFILLMENT_REQUESTS) private readonly client: ClientProxy) {}

  async findShipment(orderId: string): Promise&lt;Shipment | null&gt; {
    let reply: unknown;
    try {
      reply = await firstValueFrom(
        // A request waits in the queue until a worker takes it: no answer is
        // an answer too, after the timeout.
        this.client.send(FIND_SHIPMENT, { orderId }).pipe(timeout(REQUEST_TIMEOUT_MS)),
      );
    } catch (error) {
      this.logger.warn('The fulfillment service did not answer', { orderId, error: String(error) });
      throw new ServiceUnavailableException('The fulfillment service is unavailable, try again later');
    }
    return shipmentSchema.nullable().parse(reply);
  }
}</code></pre>
<ul>
<li><strong>A timeout is required.</strong> Over RabbitMQ, <code>send()</code> doesn't fail when the fulfillment service is down: the request waits in <code>fulfillment.requests</code> for a consumer, and <code>send()</code> has no timeout of its own, so the HTTP request would hang. The RxJS <code>timeout()</code> operator ends the wait (see <a href="#/microservices/basics#handling-timeouts">Handling timeouts</a>).</li>
<li><strong>No answer is a 503.</strong> Unmapped, the <code>TimeoutError</code> would reach the client as a 500, which says the orders service is broken. <code>503 Service Unavailable</code> says a dependency is, and that the same request may work later.</li>
<li><strong>The request doesn't outlive its caller.</strong> The queue's message TTL is the same timeout, so a request nobody took in time is dropped, rather than answered to a client that has given up when the worker comes back.</li>
<li><strong>The answer is validated too</strong>, with the contract's <code>shipmentSchema</code>, so a fulfillment service that changed its answer fails here, loudly.</li>
<li><strong>Never call <code>send()</code> inside a database transaction.</strong> It holds the transaction, and its connection, open for as long as the other service takes to answer.</li>
</ul>
<p>The controller returns the shipment, or a 404 while the worker hasn't prepared it yet:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.controller"'><code>import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { FulfillmentClient } from './fulfillment.client.js';
import { placeOrderSchema, type PlaceOrderDto } from './orders.schemas.js';
import { OrdersService } from './orders.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly fulfillmentClient: FulfillmentClient,
  ) {}

  @Post()
  place(@Body({ schema: placeOrderSchema }) dto: PlaceOrderDto) {
    return this.ordersService.place(dto);
  }

  @Get(':id')
  findOne(@Param('id', orderId) id: string) {
    return this.ordersService.findOne(id);
  }

  @Get(':id/shipment')
  async findShipment(@Param('id', orderId) id: string) {
    const order = await this.ordersService.findOne(id);
    const shipment = await this.fulfillmentClient.findShipment(order.id);
    if (!shipment) {
      throw new NotFoundException('No shipment yet');
    }
    return shipment;
  }
}</code></pre>
<p>The orders module registers the request client, on the requests queue with its shared options:</p>
<pre data-lang='typescript title="apps/orders/src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { FULFILLMENT_REQUESTS_QUEUE, fulfillmentRequestsQueueOptions } from '@app/contracts';
import type { Env } from '../config.js';
import { FULFILLMENT_REQUESTS, FulfillmentClient } from './fulfillment.client.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: FULFILLMENT_REQUESTS,
        inject: [ConfigService],
        useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
          transport: Transport.RMQ,
          options: {
            urls: [config.get('RABBITMQ_URL', { infer: true })],
            queue: FULFILLMENT_REQUESTS_QUEUE,
            queueOptions: fulfillmentRequestsQueueOptions,
          },
        }),
      },
    ]),
  ],
  controllers: [OrdersController],
  providers: [OrdersService, FulfillmentClient],
})
export class OrdersModule {}</code></pre>
<p>The client replies through RabbitMQ's direct reply-to (<code>amq.rabbitmq.reply-to</code>), its default <code>replyQueue</code>: no reply queue to declare or clean up.</p>
<h2 id="run-several-workers">Run several workers</h2>
<p>Start a second instance of the worker, on another port. RabbitMQ hands each event to one of the queue's consumers, so the instances share the work, <strong>competing consumers</strong>, with no coordination between them:</p>
<pre data-lang="bash"><code>$ PORT=3002 npm run start -- fulfillment</code></pre>
<p>Each instance holds at most <code>PREFETCH_COUNT</code> unacknowledged events, so a slow instance doesn't hoard messages that an idle one could handle. Raise it for throughput while the handler mostly waits on the database, and keep it at the pool size or below, since each event in flight holds a connection while it writes.</p>
<p>Events for different orders can now be handled at the same time, on different instances, and in any order. That's fine for <code>order.placed</code>, which is the only event of its order. Once an order has more events, a cancellation can be handled before the placement it cancels: write each handler so that it doesn't depend on the order of arrival (a cancellation that finds no shipment records one as cancelled, and the placement's <code>INSERT ... ON CONFLICT DO NOTHING</code> then leaves it so), or give the order's events to one consumer.</p>
<h3 id="shut-down-without-losing-an-event">Shut down without losing an event</h3>
<p>A deploy sends <code>SIGTERM</code>. With <code>enableShutdownHooks()</code>, the worker closes its servers. With <code>gracefulShutdown</code>, each server first cancels its consumer, so the broker sends this instance nothing more, then waits for the handlers in flight, up to <code>gracePeriod</code>, and closes its channel only then. The events in flight finish, and are acknowledged. An event whose handler outlasts the grace period is still unacknowledged when the channel closes, so the broker gives it to another instance: it's handled twice, which the insert makes harmless. Give the platform's shutdown timeout (Kubernetes' <code>terminationGracePeriodSeconds</code>) more than <code>gracePeriod</code>, so the process isn't killed while it waits.</p>
<p>The orders service drains too. On <code>SIGTERM</code>, the outbox relay stops claiming messages, finishes the publishes in flight, and releases the rest for another instance, before the RabbitMQ client closes. A message whose publish was cut short is still in the outbox, and goes out from the next instance.</p>
<h2 id="try-it">Try it</h2>
<p>With both services and two worker instances running, place an order and ask for its shipment:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orders --json '{"customerEmail":"grace@example.com","shippingAddress":"7 Compiler Street, Arlington","items":[{"sku":"KB-01","quantity":1},{"sku":"MS-02","quantity":1}]}'
{"id":"c384ae0e-0577-42b1-9e88-32f106eb55dc","customerEmail":"grace@example.com","shippingAddress":"7 Compiler Street, Arlington","items":[{"sku":"KB-01","quantity":1},{"sku":"MS-02","quantity":1}],"createdAt":"2026-11-23T19:42:23.739Z"}
$ curl localhost:3000/orders/c384ae0e-0577-42b1-9e88-32f106eb55dc/shipment
{"orderId":"c384ae0e-0577-42b1-9e88-32f106eb55dc","status":"preparing","items":[{"sku":"KB-01","quantity":1},{"sku":"MS-02","quantity":1}],"createdAt":"2026-11-23T19:42:23.768Z"}</code></pre>
<p>One of the two workers logs it. Place a few more, and both workers' logs show some of them:</p>
<pre data-lang="bash"><code>LOG [ShipmentsController] Shipment created for order c384ae0e-0577-42b1-9e88-32f106eb55dc</code></pre>
<p>Stop RabbitMQ, and place an order. The orders service still accepts it, in a few milliseconds: the order and its event commit together, and the relay keeps trying:</p>
<pre data-lang="bash"><code>$ docker stop rabbitmq
$ curl -i localhost:3000/orders --json '{"customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":1}]}'
HTTP/1.1 201 Created
...
{"id":"4b41b558-e7d9-42dc-bfa8-6b2932396d13","customerEmail":"ada@example.com","shippingAddress":"1 Analytical Way, London","items":[{"sku":"KB-01","quantity":1}],"createdAt":"2026-11-23T19:42:39.505Z"}</code></pre>
<p>The orders service logs each attempt, with a growing wait:</p>
<pre data-lang="bash"><code>ERROR [ClientProxy] Disconnected from RMQ. Trying to reconnect.
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 885ms (attempt 1 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 1572ms (attempt 2 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 3403ms (attempt 3 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 5309ms (attempt 4 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 15601ms (attempt 5 of 70 failed): Error: Connection lost. Trying to reconnect...
WARN [OutboxRelay] Retrying order.placed 01a209ee-9195-7167-9b4f-2048f3cc3e6e in 19064ms (attempt 6 of 70 failed): Error: Connection lost. Trying to reconnect...</code></pre>
<p>Start RabbitMQ again. The client reconnects, the relay's next attempt publishes the event, and a worker prepares the shipment:</p>
<pre data-lang="bash"><code>$ docker start rabbitmq
LOG [ClientProxy] Successfully connected to RMQ broker
LOG [ShipmentsController] Shipment created for order 4b41b558-e7d9-42dc-bfa8-6b2932396d13</code></pre>
<p>Now stop both workers, and ask for a shipment. The request waits in its queue until the timeout, and three seconds later the client gets a 503:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/4b41b558-e7d9-42dc-bfa8-6b2932396d13/shipment
HTTP/1.1 503 Service Unavailable
...
{"message":"The fulfillment service is unavailable, try again later","error":"Service Unavailable","statusCode":503}</code></pre>
<p>Finally, start a worker again, and publish a message that breaks the contract, the way a buggy producer would. The management API publishes it to the default exchange, which routes it to <code>fulfillment.events</code>:</p>
<pre data-lang="bash"><code>$ curl -u guest:guest localhost:15672/api/exchanges/%2F/amq.default/publish --json '{"routing_key":"fulfillment.events","properties":{},"payload":"{\\"pattern\\":\\"order.placed\\",\\"data\\":{\\"id\\":\\"x\\",\\"payload\\":{\\"orderId\\":\\"not-a-uuid\\"}}}","payload_encoding":"string"}'
{"routed":true}</code></pre>
<p>The worker moves it to the dead-letter queue at once, without a retry:</p>
<pre data-lang="bash"><code>ERROR [RmqAckInterceptor] Dead-lettered order.placed after 1 attempt(s): {"message":"Invalid message","issues":["topic: Invalid input: expected string, received undefined",...,"payload.orderId: Invalid UUID",...]}</code></pre>
<p><code>fulfillment.events.dead</code> now holds it, with <code>x-attempts: 1</code> and the validation issues in <code>x-error</code>.</p>
<h2 id="test-it">Test it</h2>
<p>The guarantees on this page are about crashes, redeliveries, timeouts and outages, which a mock broker can't reproduce. The tests run against a real RabbitMQ and PostgreSQL, with a virtual host and two databases of their own, since they purge the queues and truncate the tables. They start the services in the test process, and send HTTP requests with <code>app.inject()</code>, which the Node adapter provides.</p>
<p>Add the test settings to the <code>vitest.config.e2e.ts</code> the CLI generated. The tests take the broker and the databases from <code>TEST_*</code> variables:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // The test files share one broker and its queues.
    fileParallelism: false,
    testTimeout: 60_000,
    hookTimeout: 30_000,
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      RABBITMQ_URL: process.env.TEST_RABBITMQ_URL ?? 'amqp://unused-in-tests',
    },
  },
});</code></pre>
<p>The helpers start worker instances, read the dead-letter queue, and run a TCP proxy in front of the broker. Closing the proxy cuts every connection through it, the way a crash or a network outage does, without stopping the broker for the other connections:</p>
<pre data-lang='typescript title="apps/fulfillment/test/support.ts"'><code>import { createServer, connect as connectTcp, type Server, type Socket } from 'node:net';
import { fileURLToPath } from 'node:url';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import {
  FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE,
  FULFILLMENT_EVENTS_QUEUE,
  FULFILLMENT_REQUESTS_QUEUE,
  fulfillmentEventsQueueOptions,
  fulfillmentRequestsQueueOptions,
} from '@app/contracts';
import { connect } from 'amqplib';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { eventsServer, requestsServer } from '../src/messaging/transport.js';

export const rabbitmqUrl = process.env.TEST_RABBITMQ_URL!;
export const fulfillmentDatabaseUrl = process.env.TEST_FULFILLMENT_DATABASE_URL!;

/** The fulfillment database, migrated. */
export async function fulfillmentDatabase() {
  const db = drizzle({ client: new Pool({ connectionString: fulfillmentDatabaseUrl }) });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  return db;
}

/** Empties the fulfillment queues, so a test sees only its own messages. */
export async function purgeQueues() {
  const connection = await connect(rabbitmqUrl);
  const channel = await connection.createChannel();
  const queues = [
    [FULFILLMENT_EVENTS_QUEUE, fulfillmentEventsQueueOptions],
    [FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, { durable: true, arguments: { 'x-queue-type': 'quorum' } }],
    [FULFILLMENT_REQUESTS_QUEUE, fulfillmentRequestsQueueOptions],
  ] as const;
  for (const [queue, options] of queues) {
    await channel.assertQueue(queue, options);
    await channel.purgeQueue(queue);
  }
  await connection.close();
}

/** The messages in the dead-letter queue, taken out of it. */
export async function takeDeadLetters() {
  const connection = await connect(rabbitmqUrl);
  const channel = await connection.createChannel();
  const letters = [];
  for (let message; (message = await channel.get(FULFILLMENT_EVENTS_DEAD_LETTER_QUEUE, { noAck: true })); ) {
    letters.push({ body: JSON.parse(message.content.toString()), headers: message.properties.headers ?? {} });
  }
  await connection.close();
  return letters;
}

/** Starts an instance of the fulfillment worker, with a pool of its own. */
export async function startWorker(options: { rabbitmqUrl?: string; prefetchCount?: number; gracePeriod?: number } = {}) {
  const db = drizzle({ client: new Pool({ connectionString: fulfillmentDatabaseUrl }) });
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getDrizzleToken())
    .useValue(db)
    .compile();
  const app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter(), { logger: process.env.TEST_LOGS ? undefined : false });
  const config = { RABBITMQ_URL: options.rabbitmqUrl ?? rabbitmqUrl, PREFETCH_COUNT: options.prefetchCount ?? 10 };
  const events = eventsServer(config);
  if (options.gracePeriod !== undefined) {
    events.options!.gracePeriod = options.gracePeriod;
  }
  app.connectMicroservice(events);
  app.connectMicroservice(requestsServer(config));
  await app.init();
  await app.startAllMicroservices();
  return app;
}

/** A TCP proxy to the broker: closing it cuts every connection through it, as a crash or an outage would. */
export async function brokerProxy() {
  const target = new URL(rabbitmqUrl);
  const sockets = new Set&lt;Socket&gt;();
  let server: Server | undefined;
  let port = 0;
  const open = async () =&gt; {
    server = createServer((client) =&gt; {
      const upstream = connectTcp(Number(target.port || 5672), target.hostname);
      for (const socket of [client, upstream]) {
        sockets.add(socket);
        socket.on('close', () =&gt; sockets.delete(socket));
        socket.on('error', () =&gt; {
          client.destroy();
          upstream.destroy();
        });
      }
      client.pipe(upstream).pipe(client);
    });
    await new Promise&lt;void&gt;((resolve) =&gt; server!.listen(port, '127.0.0.1', resolve));
    port = (server.address() as { port: number }).port;
  };
  await open();
  const url = new URL(rabbitmqUrl);
  url.hostname = '127.0.0.1';
  url.port = String(port);
  return {
    url: url.toString(),
    open,
    close: async () =&gt; {
      for (const socket of sockets) {
        socket.destroy();
      }
      await new Promise((resolve) =&gt; server?.close(resolve));
    },
  };
}

/** Polls \`check\` until it returns a truthy value. */
export async function eventually&lt;T&gt;(check: () =&gt; Promise&lt;T&gt;, timeout = 20_000): Promise&lt;NonNullable&lt;T&gt;&gt; {
  const deadline = Date.now() + timeout;
  for (;;) {
    const value = await check();
    if (value) {
      return value;
    }
    if (Date.now() &gt; deadline) {
      throw new Error('Timed out waiting for the condition');
    }
    await new Promise((resolve) =&gt; setTimeout(resolve, 100));
  }
}</code></pre>
<p>The worker's tests publish events the way the orders service does, and cover the consumer's guarantees. <code>vi.mock()</code> shortens the interceptor's backoff, so the five attempts take milliseconds:</p>
<pre data-lang='typescript title="apps/fulfillment/test/shipments.e2e-spec"'><code>import { randomUUID } from 'node:crypto';
import type { NestNodeApplication } from '@nestjs/platform-node';
import { ClientProxyFactory, Transport, type ClientProxy } from '@nestjs/microservices';
import {
  FULFILLMENT_EVENTS_QUEUE,
  ORDER_PLACED,
  fulfillmentEventsQueueOptions,
  type OrderPlacedEnvelope,
} from '@app/contracts';
import { eq, sql } from 'drizzle-orm';
import { lastValueFrom } from 'rxjs';
import { shipments } from '../src/database/schema.js';
import { ShipmentsService } from '../src/shipments/shipments.service.js';
import {
  brokerProxy,
  eventually,
  fulfillmentDatabase,
  fulfillmentDatabaseUrl,
  purgeQueues,
  rabbitmqUrl,
  startWorker,
  takeDeadLetters,
} from './support.js';

// The retry backoff, shortened: the broker's delivery limit is what's under test.
vi.mock('node:timers/promises', async (importOriginal) =&gt; {
  const timers = await importOriginal&lt;typeof import('node:timers/promises')&gt;();
  return { ...timers, setTimeout: (ms: number) =&gt; timers.setTimeout(Math.min(ms, 20)) };
});

describe.skipIf(!rabbitmqUrl || !fulfillmentDatabaseUrl)('Fulfillment worker (e2e)', () =&gt; {
  let db: Awaited&lt;ReturnType&lt;typeof fulfillmentDatabase&gt;&gt;;
  let producer: ClientProxy;
  const workers: NestNodeApplication[] = [];

  beforeAll(async () =&gt; {
    db = await fulfillmentDatabase();
    // Publishes the way the orders service does: to the events queue, persistent, confirmed.
    producer = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rabbitmqUrl],
        queue: FULFILLMENT_EVENTS_QUEUE,
        queueOptions: fulfillmentEventsQueueOptions,
        persistent: true,
      },
    });
  });

  beforeEach(async () =&gt; {
    await db.execute(sql\`TRUNCATE shipments\`);
    await purgeQueues();
  });

  afterEach(async () =&gt; {
    await Promise.all(workers.splice(0).map((worker) =&gt; worker.close()));
    vi.restoreAllMocks();
  });

  afterAll(async () =&gt; {
    await producer.close();
    await db.$client.end();
  });

  async function worker(options?: Parameters&lt;typeof startWorker&gt;[0]) {
    const app = await startWorker(options);
    workers.push(app);
    return { app, createFor: vi.spyOn(app.get(ShipmentsService), 'createFor') };
  }

  function orderPlaced(): OrderPlacedEnvelope {
    const orderId = randomUUID();
    return {
      id: randomUUID(),
      topic: ORDER_PLACED,
      key: orderId,
      headers: {},
      createdAt: Date.now(),
      payload: {
        orderId,
        customerEmail: 'ada@example.com',
        shippingAddress: '1 Analytical Way, London',
        items: [{ sku: 'KB-01', quantity: 1 }],
        placedAt: new Date().toISOString(),
      },
    };
  }

  const publish = (data: unknown) =&gt; lastValueFrom(producer.emit(ORDER_PLACED, data), { defaultValue: undefined });
  const shipmentCount = async () =&gt; (await db.select({ orderId: shipments.orderId }).from(shipments)).length;

  it('creates one shipment per order, and acknowledges a redelivered copy as a duplicate', async () =&gt; {
    const { app, createFor } = await worker();
    const service = app.get(ShipmentsService);
    // Both copies reach the database at the same time, as they can on two instances.
    let release!: () =&gt; void;
    const bothArrived = new Promise&lt;void&gt;((resolve) =&gt; (release = resolve));
    createFor.mockImplementation(async (event) =&gt; {
      if (createFor.mock.calls.length === 2) {
        release();
      }
      await bothArrived;
      return ShipmentsService.prototype.createFor.call(service, event);
    });
    const event = orderPlaced();

    await publish(event);
    await publish(event); // the outbox republishes a message whose confirmation it missed

    await eventually(async () =&gt; createFor.mock.calls.length === 2);
    const created = await Promise.all(createFor.mock.results.map((result) =&gt; result.value));
    expect(created.sort()).toEqual([false, true]); // one of them created the shipment
    expect(await shipmentCount()).toBe(1);
    expect(await takeDeadLetters()).toEqual([]);
  });

  it('dead-letters a message that breaks the contract, without retrying it', async () =&gt; {
    const { createFor } = await worker();

    await publish({ id: randomUUID(), payload: { orderId: 'not-a-uuid' } });

    const letter = await eventually(async () =&gt; (await takeDeadLetters()).at(0));
    expect(letter.body.data.payload).toEqual({ orderId: 'not-a-uuid' });
    expect(letter.headers).toMatchObject({ 'x-attempts': 1, 'x-error': expect.stringContaining('Invalid UUID') });
    expect(createFor).not.toHaveBeenCalled();
  });

  it('retries a failed event, and creates the shipment once it succeeds', async () =&gt; {
    const { createFor } = await worker();
    createFor.mockRejectedValueOnce(new Error('Connection terminated unexpectedly'));
    const event = orderPlaced();

    await publish(event);

    await eventually(async () =&gt; (await shipmentCount()) === 1);
    expect(createFor).toHaveBeenCalledTimes(2);
  });

  it('dead-letters an event that keeps failing, with its error, after its last attempt', async () =&gt; {
    const { createFor } = await worker();
    createFor.mockRejectedValue(new Error('Bug: column "items" does not exist'));
    const event = orderPlaced();

    await publish(event);

    const letter = await eventually(async () =&gt; (await takeDeadLetters()).at(0));
    expect(letter.body.data.id).toBe(event.id);
    expect(letter.headers).toMatchObject({ 'x-attempts': 5, 'x-error': 'Error: Bug: column "items" does not exist' });
    expect(createFor).toHaveBeenCalledTimes(5); // MAX_ATTEMPTS
  });

  it('delivers an event again when the worker handling it crashes before acknowledging it', async () =&gt; {
    const proxy = await brokerProxy();
    const crashing = await worker({ rabbitmqUrl: proxy.url, gracePeriod: 200 });
    crashing.createFor.mockReturnValue(new Promise(() =&gt; {})); // never finishes
    const event = orderPlaced();

    await publish(event);
    await eventually(async () =&gt; crashing.createFor.mock.calls.length === 1);
    const survivor = await worker();
    await proxy.close(); // the crashing worker's connection drops, with the event unacknowledged

    await eventually(async () =&gt; (await shipmentCount()) === 1);
    expect(survivor.createFor).toHaveBeenCalledTimes(1);
  });

  it('shares events between workers, each handled once', async () =&gt; {
    const first = await worker({ prefetchCount: 1 });
    const second = await worker({ prefetchCount: 1 });
    const events = Array.from({ length: 20 }, orderPlaced);

    await Promise.all(events.map(publish));

    await eventually(async () =&gt; (await shipmentCount()) === 20);
    expect(first.createFor.mock.calls.length).toBeGreaterThan(0);
    expect(second.createFor.mock.calls.length).toBeGreaterThan(0);
    expect(first.createFor.mock.calls.length + second.createFor.mock.calls.length).toBe(20);
  });

  it('finishes the event in flight when it shuts down', async () =&gt; {
    const stopping = await worker();
    const service = stopping.app.get(ShipmentsService);
    stopping.createFor.mockImplementation(async (event) =&gt; {
      await new Promise((resolve) =&gt; setTimeout(resolve, 1_000)); // a slow handler
      return ShipmentsService.prototype.createFor.call(service, event);
    });
    const event = orderPlaced();

    await publish(event);
    await eventually(async () =&gt; stopping.createFor.mock.calls.length === 1);
    await stopping.app.close(); // waits for the handler, which commits and acknowledges
    workers.splice(workers.indexOf(stopping.app), 1);

    const [shipment] = await db.select().from(shipments).where(eq(shipments.orderId, event.payload.orderId));
    expect(shipment).toBeDefined();
    const next = await worker();
    await new Promise((resolve) =&gt; setTimeout(resolve, 500));
    expect(next.createFor).not.toHaveBeenCalled(); // nothing was requeued
  });

  it('requeues the event in flight when the grace period runs out', async () =&gt; {
    const stopping = await worker({ gracePeriod: 200 });
    stopping.createFor.mockReturnValue(new Promise(() =&gt; {})); // outlives the grace period
    const event = orderPlaced();

    await publish(event);
    await eventually(async () =&gt; stopping.createFor.mock.calls.length === 1);
    await stopping.app.close();
    workers.splice(workers.indexOf(stopping.app), 1);
    const next = await worker();

    await eventually(async () =&gt; (await shipmentCount()) === 1);
    expect(next.createFor).toHaveBeenCalledTimes(1);
  });
});</code></pre>
<ul>
<li><strong>The crash test</strong> blocks the first worker's handler, so the event is in flight and unacknowledged, then cuts its connection. The broker gives the event to the second worker, which creates the shipment.</li>
<li><strong>The shutdown tests</strong> close a worker with an event in flight: within the grace period, the handler finishes and nothing is redelivered; past it, the event goes to the next worker.</li>
</ul>
<p>The end-to-end tests run both services. The orders service reaches the broker through the proxy, so a test can take RabbitMQ away from it alone:</p>
<pre data-lang='typescript title="apps/orders/test/orders.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { getDrizzleToken } from '@nestjs/drizzle';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { Outbox, OutboxRelay } from '@nestjs/outbox';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { FULFILLMENT_EVENTS_QUEUE, fulfillmentEventsQueueOptions } from '@app/contracts';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { shipments } from '../../fulfillment/src/database/schema.js';
import {
  brokerProxy,
  eventually,
  fulfillmentDatabase,
  purgeQueues,
  rabbitmqUrl,
  startWorker,
} from '../../fulfillment/test/support.js';
import { AppModule, FULFILLMENT_EVENTS } from '../src/app.module.js';
import { orders } from '../src/database/schema.js';

const ordersDatabaseUrl = process.env.TEST_ORDERS_DATABASE_URL;

describe.skipIf(!rabbitmqUrl || !ordersDatabaseUrl)('Orders to fulfillment (e2e)', () =&gt; {
  const ordersDb = drizzle({ client: new Pool({ connectionString: ordersDatabaseUrl }) });
  let fulfillmentDb: Awaited&lt;ReturnType&lt;typeof fulfillmentDatabase&gt;&gt;;
  let proxy: Awaited&lt;ReturnType&lt;typeof brokerProxy&gt;&gt;;
  let app: NestNodeApplication;
  let worker: NestNodeApplication | undefined;

  beforeAll(async () =&gt; {
    await migrate(ordersDb, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    fulfillmentDb = await fulfillmentDatabase();
    await purgeQueues();
    await ordersDb.execute(sql\`TRUNCATE orders\`);
    await fulfillmentDb.execute(sql\`TRUNCATE shipments\`);
    // The orders service reaches the broker through a proxy the tests can cut.
    proxy = await brokerProxy();
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(ordersDb) // the outbox's store runs on it too
      .overrideProvider(FULFILLMENT_EVENTS)
      .useValue(
        ClientProxyFactory.create({
          transport: Transport.RMQ,
          options: {
            urls: [proxy.url],
            queue: FULFILLMENT_EVENTS_QUEUE,
            queueOptions: fulfillmentEventsQueueOptions,
            persistent: true,
          },
        }),
      )
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter(), { logger: process.env.TEST_LOGS ? undefined : false });
    await app.init();
    worker = await startWorker();
  });

  afterAll(async () =&gt; {
    await worker?.close();
    await app.close(); // closes the orders pool too
    await proxy.close();
    await fulfillmentDb.$client.end();
  });

  const placeOrder = () =&gt;
    app.inject({
      method: 'POST',
      url: '/orders',
      payload: {
        customerEmail: 'ada@example.com',
        shippingAddress: '1 Analytical Way, London',
        items: [{ sku: 'KB-01', quantity: 2 }],
      },
    });
  const shipmentCount = async () =&gt; (await fulfillmentDb.select({ orderId: shipments.orderId }).from(shipments)).length;

  it('places an order, and the fulfillment service ships it', async () =&gt; {
    const placed = await placeOrder();
    expect(placed.statusCode).toBe(201);
    const { id } = placed.json&lt;{ id: string }&gt;();

    const shipment = await eventually(async () =&gt; {
      const res = await app.inject({ method: 'GET', url: \`/orders/\${id}/shipment\` });
      return res.statusCode === 200 &amp;&amp; res.json();
    });
    expect(shipment).toMatchObject({ orderId: id, status: 'preparing', items: [{ sku: 'KB-01', quantity: 2 }] });
  });

  it('publishes nothing when the order rolls back', async () =&gt; {
    const before = await shipmentCount();
    const outbox = app.get(Outbox);
    const add = outbox.add.bind(outbox);
    vi.spyOn(outbox, 'add').mockImplementationOnce(async (tx, messages) =&gt; {
      await add(tx, messages); // the message is written...
      throw new Error('Connection terminated unexpectedly'); // ...then the transaction fails
    });

    expect((await placeOrder()).statusCode).toBe(500);
    expect(await app.get(OutboxRelay).stats()).toMatchObject({ pending: 0 });

    // The next order goes out alone: the rolled-back one never existed.
    expect((await placeOrder()).statusCode).toBe(201);
    await eventually(async () =&gt; (await shipmentCount()) === before + 1);
    await new Promise((resolve) =&gt; setTimeout(resolve, 1_000));
    expect(await shipmentCount()).toBe(before + 1);
    expect(await ordersDb.$count(orders)).toBe(before + 1);
  });

  it('accepts orders while the broker is down, and publishes them once it is back', async () =&gt; {
    const before = await shipmentCount();
    await proxy.close();

    const placed = await placeOrder();
    expect(placed.statusCode).toBe(201);
    await new Promise((resolve) =&gt; setTimeout(resolve, 2_000));
    expect(await shipmentCount()).toBe(before);
    expect(await app.get(OutboxRelay).stats()).toMatchObject({ pending: 1 });

    await proxy.open();
    await eventually(async () =&gt; (await shipmentCount()) === before + 1, 40_000);
    expect(await app.get(OutboxRelay).stats()).toMatchObject({ pending: 0, deadLetters: 0 });
  });

  it('answers 503 when the fulfillment service does not answer in time', async () =&gt; {
    const { id } = (await placeOrder()).json&lt;{ id: string }&gt;();
    await worker!.close();
    worker = undefined;

    const started = Date.now();
    const res = await app.inject({ method: 'GET', url: \`/orders/\${id}/shipment\` });

    expect(res.statusCode).toBe(503);
    expect(Date.now() - started).toBeGreaterThanOrEqual(2_900); // the request's timeout
  });
});</code></pre>
<p>The rollback test lets <code>outbox.add()</code> write the event, then fails the transaction, as a lost database connection would: the order and its event disappear together, and the next order is the only one that ships. The outage test places an order with the broker unreachable, checks that nothing was shipped while the event waits in the outbox, and that it ships once the broker is back.</p>
<p>Create the test databases and the virtual host once, then run both files:</p>
<pre data-lang="bash"><code>$ docker exec shop-db psql -U postgres -c "CREATE DATABASE orders_test" -c "CREATE DATABASE fulfillment_test"
$ docker exec rabbitmq rabbitmqctl add_vhost test
$ docker exec rabbitmq rabbitmqctl set_permissions -p test guest ".*" ".*" ".*"
$ export TEST_RABBITMQ_URL=amqp://guest:guest@localhost:5672/test
$ export TEST_ORDERS_DATABASE_URL=postgres://postgres:shop@localhost:5432/orders_test
$ export TEST_FULFILLMENT_DATABASE_URL=postgres://postgres:shop@localhost:5432/fulfillment_test
$ npm run test:e2e

 Test Files  2 passed (2)
      Tests  12 passed (12)</code></pre>
<p>Replace the insert in <code>createFor()</code> with a <code>SELECT</code> followed by an <code>INSERT</code>, and the first test fails: it holds both copies of the event until both have arrived, as two instances would run them, and the second insert hits the primary key. Remove <code>@UseInterceptors(RmqAckInterceptor)</code>, and the invalid message is never dead-lettered: it stays unacknowledged in the worker until the worker stops.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>The JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies to the orders service. For the services and the broker:</p>
<ul>
<li><strong>Run the migrations as a release step</strong>, for each service against its own database, and the outbox's with <code>npx @nestjs/outbox migrate</code> in the orders service's: with <code>NODE_ENV=production</code>, the outbox store doesn't migrate at startup.</li>
<li><strong>Run RabbitMQ as a cluster of three nodes.</strong> A quorum queue replicates its messages to a majority of the nodes, and keeps working while one is down. Give the services every node's URL in <code>urls</code>, so they connect to another node when one goes away.</li>
<li><strong>Give each service a broker user of its own.</strong> The image's <code>guest</code> user has a password everyone knows. Create a user per service, with permissions on the queues it uses only, and connect with <code>amqps://</code> across networks.</li>
<li><strong>Alert on the dead-letter queue.</strong> A message in <code>fulfillment.events.dead</code> is an order without a shipment. Alert on its length, read the <code>x-error</code> and <code>x-death</code> headers, and move the messages back once the cause is fixed.</li>
<li><strong>Watch the queue's depth and the outbox's lag.</strong> A growing <code>fulfillment.events</code> means the workers can't keep up: add instances. A growing <code>lagMs</code> from <code>OutboxRelay.stats()</code> means the orders service can't publish (see <a href="#/reliability/outbox#run-several-instances">Run several instances</a>).</li>
<li><strong>Version the contracts.</strong> During a rolling deploy, old and new versions of both services exchange messages. Add fields as optional, remove them only once no producer sends them, and give a breaking change a new topic, such as <code>order.placed.v2</code>.</li>
<li><strong>Size <code>gracePeriod</code> below the platform's shutdown timeout</strong>, and keep handlers well under it.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in each service's environment on the platform: <code>start:prod</code> doesn't load <code>.env</code>. With <a href="#/observability/overview">NestJS Observe</a> in both services, the RabbitMQ transport carries the trace id in each message's headers, so <code>GET /orders/:id/shipment</code> and the fulfillment service's answer show up as one trace (see <a href="#/observability/distributed-tracing#tcp-redis-nats-and-other-microservice-transports">Distributed tracing</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Add sign-in, and show customers only their own orders: <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">Build a REST API with JWT authentication</a>.</li>
<li>Take stock and payments in the orders service: <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend</a> and <a href="#/tutorials/payments-webhooks">Accept payments with webhooks</a>.</li>
<li>Route events to several services with an exchange and <code>wildcards</code>, or set message options with <code>RmqRecordBuilder</code>: <a href="#/microservices/rabbitmq">RabbitMQ</a>.</li>
<li>Handle events in-process too, with retries and dead letters in your own database: <a href="#/reliability/outbox#handle-orderplaced-in-process">Outbox</a>.</li>
<li>Validate payloads, guard handlers and map errors in a microservice: <a href="#/microservices/pipes">Pipes</a>, <a href="#/microservices/guards">Guards</a> and <a href="#/microservices/exception-filters">Exception filters</a>.</li>
</ul>
`
})
