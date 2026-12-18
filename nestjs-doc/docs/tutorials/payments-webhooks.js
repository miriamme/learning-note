registerDocument("/tutorials/payments-webhooks", {
  ko: `<p>NestJS로 Node.js에서 결제를 수락: Stripe의 서명 확인, idempotency 키와 같은 결제 프로바이더 webhooks, 한 번 정확히 적용된 이벤트.</p>
<p>이 웹 사이트는 귀하가 웹 사이트를 탐색하는 동안 귀하의 경험을 향상시키기 위해 쿠키를 사용합니다. 이 쿠키들 중에서 필요에 따라 분류 된 쿠키는 웹 사이트의 기본적인 기능을 수행하는 데 필수적이므로 브라우저에 저장됩니다. 또한이 웹 사이트의 사용 방식을 분석하고 이해하는 데 도움이되는 제 3 자 쿠키를 사용합니다. 이러한 쿠키 중 일부를 선택 해제하면 검색 환경에 영향을 미칠 수 있습니다. 그것은 계속 전자 상거래 백엔드를 구축. 돈이 프로바이더의 일입니다. API의 작업은 한 번에 묻고 프로바이더가 서명 한 것을 믿고 프로바이더의 각 이벤트를 정확히 한 번 적용하기 위해, 어떤 순서도에 도착하고 그러나 종종. <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend</a></p>
<p>결국, API는:</p>
<ul>
<li>프로바이더에서 주문 당 1개의 지불을 창조하십시오, <a href="#/application/http-client">@nestjs/http-client</a>에 유형 클라이언트를 통해서, 프로바이더의 idempotency 열쇠로 순서의 ID와 더불어, 이렇게 재기 또는 두번째 누르기 결코 두번째 지불을 창조하지 마십시오.</li>
<li><a href="#/http/webhooks">@nestjs/webhooks</a> 프로바이더의 webhooks를 수신: 원료체에 확인, 이벤트 ID에 의해 deduplicated, 그리고 같은 거래에 기록으로 변경 그들은.</li>
<li><code>placed</code>에서 <code>paid</code>로 주문하면 한 조건 업데이트가 완료되므로, 재플레이, 늦은 또는 아웃 주문 이벤트가 변경되지 않으며, 결제는 취소 된 주문 뒷면을 제공하지 않습니다.</li>
<li>주문 취소 및 결제가 실패할 때 재고를 다시 넣어, 전자 상거래 튜토리얼의 취소 논리.</li>
<li><code>order.paid</code>을 한 번만 결제의 거래가 진행되고, 거래 아웃 박스를 통해 발표합니다. <a href="#/reliability/outbox">↗ transactional outbox</a></li>
<li>웹훅을 서명하는 테스트에서 프로바이더가 PostgreSQL에 대해,.</li>
</ul>
<p><strong>가장 중요한 것은?</strong> 이 페이지에 실제 지불 프로바이더가 없습니다, 그리고 아무것도 카드가 청구됩니다. 프로바이더는 fictional입니다: 그것의 API는 스트리의 (곰버 열쇠와 <code>Idempotency-Key</code> 우두머리를 가진 <code>POST</code>) 같이 형성되고, 그것의 webhooks는 표준 Webhooks를, 계획 많은 프로바이더 사용 따릅니다 따릅니다. API를 시도하면, 작은 스크립트는 프로바이더에 대해 서 있으며, 테스트는 프로바이더의 요청을 직접 서명합니다. 실제 프로바이더로 전환하면 어떤 변화가 있는지 보여줍니다. <a href="https://www.standardwebhooks.com">↗ Standard Webhooks</a> <a href="#/tutorials/payments-webhooks#switch-to-a-real-provider">↗ Switch to a real provider</a></p>
<p>이들은 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td>전자 상거래 자습서 : <code>/auth/*</code>, <code>/me</code>, <code>/health/*</code>, <code>/products</code>, <code>/cart</code> 및 <code>/orders</code></td>
<td><a href="#/tutorials/payments-webhooks#start-from-the-e-commerce-backend">전자 상거래 백엔드에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>POST /orders/:id/payment</code></td>
<td><a href="#/tutorials/payments-webhooks#create-the-payment">지불을 만듭니다.</a></td>
</tr>
<tr>
<td><code>POST /webhooks/payments</code></td>
<td><a href="#/tutorials/payments-webhooks#receive-the-providers-webhooks">프로바이더의 webhooks를 수신합니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-payments-webhooks로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-payments-webhooks">↗ nestjs/example-payments-webhooks</a></p>
</blockquote>
<h2 id="start-from-the-e-commerce-backend">전자 상거래 백엔드에서 시작합니다.</h2>
<p>전자 상거래 백엔드를 구축의 완료 애플리케이션에서 시작, 모두: <code>src/</code>, <code>test/</code>, <code>drizzle/</code> 폴더와 마이그레이션, 그리고 데이터베이스. 이 튜토리얼은 몇 가지 파일을 변경하고 두 번째 마이그레이션을 추가합니다. 3개의 패키지를 설치하면 추가됩니다: <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend</a></p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/webhooks @nestjs/outbox @nestjs/http-client</code></pre>
<ul>
<li><code>@nestjs/webhooks</code>은 프로바이더의 webhooks를 검증하고 이미 처리한 것을 건너뛰고 있습니다.</li>
<li><code>@nestjs/outbox</code>은 처리 된 webhooks (그 <strong>inbox</strong>)의 목록을 유지, 데이터베이스에서, 그리고 <code>order.paid</code>를 후 커밋. <code>@nestjs/webhooks</code>는 웹훅을 보내는 애플리케이션에 inbox를 위해 그것을 필요로한다.</li>
<li><code>@nestjs/http-client</code>는 프로바이더의 API를 호출합니다.</li>
</ul>
<p>프로바이더는 당신에게 세 가지를 제공합니다 : API의 URL, API 키 및 Webhook 서명 비밀, 이는 표준 Webhooks가 base64에 의해 <code>whsec_</code>로 작성합니다. 시도의 가짜 프로바이더는 어떤 열쇠를 가지고, 당신이 생성한 비밀. <code>.env</code>에 추가하십시오: <a href="#/tutorials/payments-webhooks#try-it">↗ Try it</a></p>
<pre data-lang="bash"><code>PAYMENTS_API_URL=http://localhost:4000
PAYMENTS_API_KEY=sk_test_anything
# From the provider's dashboard. For the fake provider: echo "whsec_$(openssl rand -base64 32)"
PAYMENTS_WEBHOOK_SECRET=</code></pre>
<p>구성 스키마는 시작시 확인하므로, 누락된 비밀은 모든 webhook을 실패하지 않고 애플리케이션을 중지합니다.</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // Signs the access tokens: at least 32 bytes.
  JWT_SECRET: z.string().min(32),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
  // The payment provider's API, and the key it gave you.
  PAYMENTS_API_URL: z.url(),
  PAYMENTS_API_KEY: z.string().min(1),
  // Verifies the provider's webhooks: whsec_ and base64, from the provider's dashboard.
  PAYMENTS_WEBHOOK_SECRET: z.string().startsWith('whsec_'),
  // "off" in tests, which run the outbox relay themselves.
  OUTBOX_RELAY: z.enum(['on', 'off']).default('on'),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p><code>OUTBOX_RELAY</code>은 <a href="#/tutorials/payments-webhooks#test-it">테스트</a>가 수행되는 것처럼 outbox의 릴레이를 자체 실행합니다.</p>
<h2 id="record-payments-on-orders">주문에 기록 지불</h2>
<p>순서는 <code>placed</code>와 <code>shipped</code> 사이 상태, <code>paid</code>를, 증가시키고, <code>paid</code>가 지불을 위한 프로바이더의 ID를 얻습니다. <code>src/database/schema.ts</code>에서는, <code>orders</code> 테이블이 됩니다:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// ...
export const orders = pgTable(
  'orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id),
    // placed, then paid and shipped, or cancelled.
    status: text('status', { enum: ['placed', 'paid', 'shipped', 'cancelled'] }).notNull(),
    total: integer('total').notNull(),
    // The provider's id for the payment, set when it succeeds.
    paymentId: text('payment_id'),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('orders_user_id_created_at_idx').on(table.userId, table.createdAt)],
);
// ...</code></pre>
<p>상태는 <code>text</code> 열은 드리즐 유형이 아닌 새로운 상태는 데이터베이스에서 변경할 필요가 없습니다. <code>payment_id</code> 열을 추가하는 마이그레이션을 생성하고 다음을 적용합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=payments
$ npx drizzle-kit migrate</code></pre>
<p>아래 서비스에서 손 Drizzle의 거래에 서로, 그래서 그것의 유형을 이름을 주:</p>
<pre data-lang='typescript title="src/database/drizzle.ts"'><code>import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

/** What \`db.transaction()\` hands its callback. */
export type Transaction = Parameters&lt;Parameters&lt;NodePgDatabase['transaction']&gt;[0]&gt;[0];</code></pre>
<h2 id="create-the-payment">지불을 만듭니다.</h2>
<p>프로바이더의 API는이 상점이 요구 한 호출을 가지고 있습니다 : 지불의 ID와 프로바이더의 지불 페이지를 반환하는 금액에 대한 지불을 생성, 고객은 카드를 입력. 가게는 카드를 볼 수 없습니다. 프로바이더가 API 응답과 웹훅에서 보내는 것을 유형 :</p>
<pre data-lang='typescript title="src/payments/payment.ts"'><code>/** A payment, as the provider's API returns it. */
export interface Payment {
  id: string;
  /** In cents. */
  amount: number;
  currency: string;
  /** What the payment is for: the order's id. */
  reference: string;
  status: 'requires_payment' | 'succeeded' | 'failed';
  /** The provider's payment page, where the customer pays. */
  checkoutUrl: string;
}

/** The provider's webhook body: Standard Webhooks' \`type\`, \`timestamp\` and \`data\`. */
export interface PaymentEvent {
  type: 'payment.succeeded' | 'payment.failed';
  timestamp: string;
  data: Payment;
}</code></pre>
<p>클라이언트는 <code>payments</code>라는 이름의 <a href="#/application/http-client">HttpClient</a> 주위에 작은 클래스입니다.</p>
<pre data-lang='typescript title="src/payments/payments.client"'><code>import { Injectable } from '@nestjs/common';
import { HttpClient, InjectHttpClient, toHttpException } from '@nestjs/http-client';
import type { Order } from '../database/schema.js';
import type { Payment } from './payment.js';

/** The payment provider's API: the one call this shop makes. */
@Injectable()
export class PaymentsClient {
  constructor(@InjectHttpClient('payments') private readonly http: HttpClient) {}

  /** The order's payment. Called again for the same order, it returns the same payment. */
  async createPayment(order: Pick&lt;Order, 'id' | 'total'&gt;): Promise&lt;Payment&gt; {
    try {
      const { data } = await this.http.post&lt;Payment&gt;('/v1/payments', {
        json: { amount: order.total, currency: 'usd', reference: order.id },
        // One key per order: a retry, or a second click, can't create a second payment.
        headers: { 'idempotency-key': order.id },
        // POST isn't retried by default; with the key, retrying is safe.
        retry: { methods: ['POST'] },
      });
      return data;
    } catch (error) {
      // 502 when the provider fails, 504 when it doesn't answer in time.
      throw toHttpException(error);
    }
  }
}</code></pre>
<ul>
<li><strong>idempotency 열쇠는 순서의 ID입니다.</strong> 프로바이더가 지불을 실패 같이 보이기 후에 타임아웃, 그래서 클라이언트는, 그리고 고객은 “Pay” 두번 누르기 위하여 두번을 클릭할지도 모릅니다. 동일한 키로, 프로바이더는 이미 다른 생성 대신 지불을 반환. 1개의 순서, 1개의 지불.</li>
<li><code>POST</code>은 재조합됩니다. HTTP 클라이언트는 기본적으로 <code>POST</code>을 재조합하지 않습니다. 반복하기 때문에, 한 번에 두 번 충전 할 수 있습니다 (<a href="#/application/http-client#retries">Retries</a> 참조). 키는 안전하므로이 요청은 선택됩니다.</li>
<li>오류는 502 또는 504이 됩니다. <code>toHttpException()</code>는 <code>502 Bad Gateway</code>로 실패한 프로바이더를 돌려 <code>504 Gateway Timeout</code>로 느리고 <code>500</code> 대신 로그를 합니다. <a href="#/application/http-client#handling-errors">↗ 오류 처리</a></li>
<li><code>data</code>은 유효하지 않습니다. 타입의 인수는 응답을 설명합니다. 실행시에 체크하지 마십시오. 그것은 프로바이더의 문서화 된 API에 허용, 당신은 당신의 자신의 열쇠로 전화.</li>
</ul>
<p>주문이 고객의 여전히 <code>placed</code> 인 서비스 체크는 프로바이더에게 문의하십시오.</p>
<pre data-lang='typescript title="src/payments/payments.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service.js';
import { PaymentsClient } from './payments.client.js';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly paymentsClient: PaymentsClient,
  ) {}

  /** Starts paying for the user's order: where to send the customer to pay. */
  async start(userId: string, orderId: string) {
    const order = await this.ordersService.findOne(userId, orderId);
    if (order.status !== 'placed') {
      throw new ConflictException(\`Order is \${order.status}\`);
    }
    // Outside any transaction: no database connection waits on the provider.
    const payment = await this.paymentsClient.createPayment(order);
    return { paymentId: payment.id, checkoutUrl: payment.checkoutUrl };
  }
}</code></pre>
<p>프로바이더에게 전화는 데이터베이스 거래 밖에 발생한다. 다른 회사의 API에 기다린 거래는 풀의 연결을 잡고, 그 행 자물쇠, 프로바이더가 가지고 갑니다. 읽음과 통화는 원자가 아닙니다. 고객은 그 사이에 주문을 취소 할 수 있습니다. 결제가 웹훅을 통해 주문 변경할 수 있기 때문에, 다시 상태를 확인하는 것은 변경된 문에서.</p>
<pre data-lang='typescript title="src/payments/payments.controller"'><code>import { Controller, HttpCode, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { PaymentsService } from './payments.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // The same order always gets the same payment, so this answers 200, new or not.
  @Can.Anyone()
  @Post(':id/payment')
  @HttpCode(200)
  start(@CurrentUser('id') userId: string, @Param('id', orderId) id: string) {
    return this.paymentsService.start(userId, id);
  }
}</code></pre>
<p>결제 모듈은 API의 URL과 클라이언트를 등록하고, 베어 토큰으로 키, 시도 당 타임아웃을 기록합니다. <code>OrdersModule</code>을 가져 오기 때문에 <code>exports: [OrdersService]</code>를 모듈에 추가하십시오 (그 최종 버전은 커밋 후 유료 주문 발표) : <a href="#/tutorials/payments-webhooks#announce-paid-orders-after-the-commit">↗ Announce paid orders after the commit</a></p>
<pre data-lang='typescript title="src/payments/payments.module"'><code>import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';
import type { Env } from '../config.js';
import { OrdersModule } from '../orders/orders.module.js';
import { PaymentWebhooksController } from './payment-webhooks.controller.js';
import { PaymentsClient } from './payments.client.js';
import { PaymentsController } from './payments.controller.js';
import { PaymentsService } from './payments.service.js';

@Module({
  imports: [
    OrdersModule,
    HttpClientModule.registerAsync({
      name: 'payments',
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        baseUrl: config.get('PAYMENTS_API_URL', { infer: true }),
        headers: { authorization: \`Bearer \${config.get('PAYMENTS_API_KEY', { infer: true })}\` },
        timeout: '10s',
      }),
    }),
  ],
  controllers: [PaymentsController, PaymentWebhooksController],
  providers: [PaymentsClient, PaymentsService],
})
export class PaymentsModule {}</code></pre>
<p>프로바이더의 열쇠는 그것의 retries 안전을 만듭니다. <code>POST /orders/:id/payment</code>은 두 번째 호출이 동일한 지불을 반환하기 때문에 너무 재발하는 것이 안전합니다. 두 번째 호출이 다시 뭔가를 할 수 있는 경로는 저장된 카드가 직접 청구하는 것과 같은, 클라이언트가 보낸 그것의 자신의 idempotency 열쇠를 필요로 : <a href="#/reliability/idempotency">@nestjs/idempotency</a>는 <code>Idempotency-Key</code> 당 핸들을 실행하고 저장 된 응답으로 리리스를 응답합니다. 그것은 상점에 대한 계약을 발송, 상점이 아닌, 그래서 프로덕션에서 당신은 데이터베이스에 하나를 작성, PostgreSQL 쇼에 상점 키로. <a href="#/reliability/idempotency#store-keys-in-postgresql">↗ Store keys in PostgreSQL</a></p>
<h2 id="receive-the-providers-webhooks">프로바이더의 webhooks를 수신합니다.</h2>
<p>고객이 지불한 경우, 또는 카드가 쇠퇴되었을 때, 프로바이더는 웹훅을 보냅니다: 서명한 <code>POST</code> URL에 당신은 대쉬보드에 등록한 URL, 여기에서 <code>https://&lt;your API&gt;/webhooks/payments</code>. 시그니처는 이벤트의 ID, 타임스탬프 및 신체의 HMAC이며, 공유 비밀. 몸이 정확히 서명 된대로 체를 확인하면 신체 파서가 만들어지므로 <code>rawBody: true</code> (원체 참조)와 애플리케이션을 만듭니다. <a href="#/faq/raw-body">↗ 원본 요청 본문</a></p>
<pre data-lang='typescript title="src/main.ts"'><code>// ...
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // Webhooks are verified on the bytes the provider signed, not on a re-serialized body.
  rawBody: true,
  logger: new ConsoleLogger({
    // ...
  }),
});
// ...</code></pre>
<p>루트 모듈은 아웃 박스, 그 저장소 및 수신기로 프로바이더와 webhooks 모듈을 등록합니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { WebhooksModule } from '@nestjs/webhooks';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { CartModule } from './cart/cart.module.js';
import { HealthModule } from './health/health.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { ProductsModule } from './products/products.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'shop-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'shop-api',
          audience: 'shop-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) =&gt; \`\${accountEmail(req)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    // Runs order.paid after the commit, and keeps the inbox that deduplicates webhooks.
    OutboxModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        relay: { enabled: config.get('OUTBOX_RELAY', { infer: true }) === 'on', pollInterval: '1s' },
      }),
    }),
    // Receives webhooks only: this shop sends none, so it needs no webhook store.
    WebhooksModule.forRootAsync({
      outgoing: false,
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        receivers: {
          // The provider follows Standard Webhooks: webhook-id, webhook-timestamp, webhook-signature.
          payments: { scheme: 'standard', secret: config.get('PAYMENTS_WEBHOOK_SECRET', { infer: true }) },
        },
      }),
    }),
    UsersModule,
    AuthModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    PaymentsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    {
      // Outbox messages and the inbox, in the shop's database, in a schema of their own (nest_outbox).
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>outgoing: false</code>. <code>@nestjs/webhooks</code>는 또한 웹훅을 보냅니다. 엔드 포인트, 배달 및 상점이 있습니다. 이 상점은 그 중 하나가 아니라 그들을받습니다.</li>
<li>수신기의 이름, <code>payments</code>, 경로의 데코레이터 이름은 무엇인가. <code>scheme: 'standard'</code>는 세 <code>webhook-</code> 헤더를 점검하고, 정해진 시간에 서명한 타임스탬프가 5 분 이내에 다시 재생됩니다.</li>
<li><strong>PostgresOutboxStore</strong>은 inbox를 유지하고, 아웃 박스의 메시지, 가게의 데이터베이스에서, 자신의 스키마에서, <code>nest_outbox</code>, 그것은 생성하고 애플리케이션이 개발 및 테스트에서 시작 때 자체를 마이그레이션. 당신의 마이그레이션은 테이블을 만들지 않습니다 (당신의 데이터베이스에서 메시지를 유지하십시오). <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></li>
</ul>
<p>컨트롤러:</p>
<pre data-lang='typescript title="src/payments/payment-webhooks.controller"'><code>import { Controller, HttpCode, Logger, Post } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { ApiSecurity } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { z } from 'zod';
import { OrdersService } from '../orders/orders.service.js';
import type { PaymentEvent } from './payment.js';

const orderId = z.uuid();

// The signature authenticates the provider, not a token. And a provider
// delivers in bursts, from a few addresses: the per-IP limit would refuse them.
@Public()
@ApiSecurity({})
@SkipThrottle()
@Controller('webhooks/payments')
export class PaymentWebhooksController {
  private readonly logger = new Logger(PaymentWebhooksController.name);

  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly ordersService: OrdersService,
  ) {}

  @Post()
  @HttpCode(200)
  @VerifyWebhook('payments')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;PaymentEvent&gt;) {
    const { type, data: payment } = webhook.payload;
    if (!orderId.safeParse(payment.reference).success) {
      // Not a payment this shop created: answered 200, so the provider doesn't retry it.
      this.logger.warn(\`Ignoring \${type} for \${payment.id}: its reference isn't an order id\`);
      return;
    }
    // The event's id is recorded in the inbox in the same transaction as the order's
    // new status: a redelivery, even one racing this request, changes nothing.
    await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, () =&gt; {
        switch (type) {
          case 'payment.succeeded':
            return this.ordersService.markPaid(tx, payment);
          case 'payment.failed':
            return this.ordersService.cancelUnpaid(tx, payment.reference);
          default:
            // Other types are recorded, and change nothing.
            return undefined;
        }
      }),
    );
  }
}</code></pre>
<ul>
<li><strong>@VerifyWebhook('payments')</strong>은 핸들러 앞에 실행됩니다. 비밀이 <code>401</code>를 얻고 핸들러가 결코 실행되지 않는 한 서명이 일치하지 않는 요청. 대답은 잘못되었는지 말하지 않습니다. forger는 그것으로부터 아무것도 배울 수 없습니다.</li>
<li><code>@Public()</code> 및 <code>@SkipThrottle()</code>. JWT 튜토리얼의 글로벌 가드는 토큰을 위해 프로바이더에게 요청하고, 그 per-IP limit는 배송의 파열을 거부합니다. 서명은 인증입니다.</li>
<li><strong>processInTransaction()</strong>은 이벤트 ID에 의해 deduplication입니다. <code>tx</code>를 통해 inbox에서 webhook의 ID를 기록한 다음, id가 새로운 경우에만 callback을 실행합니다. 기록과 주문의 변경은 함께 커밋하거나, 다시 롤합니다. redelivery, 심지어 다른 인스턴스에 도착하는 것은 여전히 실행되고, ID를 찾아 아무것도 변경; 컨트롤러는 여전히 <code>200</code>을 답변, 그래서 프로바이더는 재시동을 중지.</li>
<li><code>@HttpCode(200)</code>. 프로바이더는 아무것도 반송하지만 <code>2xx</code>, 일. 거래 뒤를 돌리는 핸들러, 그것으로 기록, 그리고 프로바이더의 재량은 또 다른 기회를 얻을.</li>
<li><strong>주문에 대해하지 않는 이벤트도 대답했습니다.</strong> <code>reference</code>이 같은 프로바이더 계정의 다른 애플리케이션이 아닌 주문 ID (다른 애플리케이션은 말한다)는 <code>200</code>에 로그인하고 대답; 전달, <code>500</code>와 <code>uuid</code> 비교를 실패, 일 동안 검색. 이벤트 유형 스위치가 기록되지 않으며 아무것도 변경하지 않습니다.</li>
</ul>
<h2 id="mark-orders-paid-exactly-once">Mark 주문이 한 번 정확히 지불합니다.</h2>
<p>inbox는 동일한 이벤트의 redelivery를 잡아. 그것은 하나의 순서에 대한 두 가지 다른 이벤트를 잡을 수 없습니다 : 고객이 취소 한 후 도착 <code>payment.succeeded</code>, 성공 후 도착하는 이전 시도에서 <code>payment.failed</code>, 동일한 지불에 대한 두 번째 이벤트를 보내는 프로바이더. 그래서 주문의 변경은 조건부 업데이트이므로, 전자 상거래 튜토리얼의 모든 상태 변경이 있습니다. <code>OrdersService</code>, <code>cancel()</code> 및 <code>ship()</code> 변경에서 <code>markPaid()</code>, <code>cancelUnpaid()</code>, <code>cancelPlaced()</code> 및 <code>explainUnpaid()</code>는 새로운, <code>refuse()</code>의 409는 이제 <code>Order is placed</code>에서 어떤 상태든지, <code>checkout()</code>, <code>findMine()</code>, <code>findOne()</code> 및 <code>items()</code>는 다음과 같이 체재합니다:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import { and, asc, desc, eq, gte, sql, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { Transaction } from '../database/drizzle.js';
import { cartItems, orderItems, orders, products, type Order, type OrderItem } from '../database/schema.js';
import type { Payment } from '../payments/payment.js';

export type OrderWithItems = Order &amp; { items: Omit&lt;OrderItem, 'orderId'&gt;[] };

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly outbox: Outbox&lt;Transaction&gt;,
  ) {}

  // ...

  /** The owner cancels an order that isn't paid yet, and its stock goes back. */
  cancel(userId: string, id: string): Promise&lt;Order&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const order = await this.cancelPlaced(tx, and(eq(orders.id, id), eq(orders.userId, userId)));
      return order ?? this.refuse(tx, id, userId);
    });
  }

  /** The provider confirmed the payment. Runs in the webhook's transaction. */
  async markPaid(tx: Transaction, payment: Payment): Promise&lt;Order | undefined&gt; {
    // Conditional: only a placed order, for the amount it totals, becomes paid.
    // A replayed event, or one for a cancelled order, changes nothing.
    const [order] = await tx
      .update(orders)
      .set({ status: 'paid', paymentId: payment.id })
      .where(and(eq(orders.id, payment.reference), eq(orders.status, 'placed'), eq(orders.total, payment.amount)))
      .returning();
    if (!order) {
      await this.explainUnpaid(tx, payment);
      return undefined;
    }
    // Commits with the new status, or not at all: nothing hears of a payment that rolled back.
    await this.outbox.add(tx, {
      topic: 'order.paid',
      key: order.id,
      payload: { orderId: order.id, userId: order.userId, total: order.total, paymentId: payment.id },
    });
    return order;
  }

  /** The provider says the payment failed: the order is cancelled and its stock goes back. */
  cancelUnpaid(tx: Transaction, orderId: string): Promise&lt;Order | undefined&gt; {
    return this.cancelPlaced(tx, eq(orders.id, orderId));
  }

  /** Staff ship a paid order. */
  async ship(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db
      .update(orders)
      .set({ status: 'shipped' })
      .where(and(eq(orders.id, id), eq(orders.status, 'paid')))
      .returning();
    return order ?? this.refuse(this.db, id);
  }

  /** Cancels the order if it's still placed, and puts its stock back, in the caller's transaction. */
  private async cancelPlaced(tx: Transaction, where: SQL | undefined): Promise&lt;Order | undefined&gt; {
    // Conditional: of a cancel and a payment racing for the same order, one wins.
    const [order] = await tx
      .update(orders)
      .set({ status: 'cancelled' })
      .where(and(where, eq(orders.status, 'placed')))
      .returning();
    if (!order) {
      return undefined;
    }
    for (const { productId, quantity } of await this.items(tx, order.id)) {
      await tx
        .update(products)
        .set({ stock: sql\`\${products.stock} + \${quantity}\` })
        .where(eq(products.id, productId));
    }
    return order;
  }

  /** Logs why a payment changed nothing, unless it's a second event for the same payment. */
  private async explainUnpaid(tx: Transaction, payment: Payment): Promise&lt;void&gt; {
    const [order] = await tx
      .select({ status: orders.status, total: orders.total, paymentId: orders.paymentId })
      .from(orders)
      .where(eq(orders.id, payment.reference));
    if (order?.paymentId === payment.id) {
      return;
    }
    // A payment for a cancelled order, or for the wrong amount: the money has to go back.
    this.logger.warn(
      \`Payment \${payment.id} of \${payment.amount} for order \${payment.reference} changed nothing \` +
        \`(order \${order ? \`\${order.status}, total \${order.total}\` : 'not found'}): refund it\`,
    );
  }

  // ...

  /** Why a conditional update changed nothing: 404 if the order isn't there (or isn't theirs), 409 otherwise. */
  private async refuse(db: Pick&lt;NodePgDatabase, 'select'&gt;, id: string, userId?: string): Promise&lt;never&gt; {
    const [order] = await db
      .select({ status: orders.status })
      .from(orders)
      .where(and(eq(orders.id, id), userId ? eq(orders.userId, userId) : undefined));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    throw new ConflictException(\`Order is \${order.status}\`);
  }
}</code></pre>
<ul>
<li><code>markPaid()</code>은 <code>WHERE</code> 절이 <code>placed</code>이고 그 합계에 대한 지불이 필요합니다 <code>UPDATE</code>입니다. 취소된 주문은 취소된 금액, 유료 숙박료 및 잘못된 금액의 지불은 아무것도 지불하지 않습니다. 이 전에 읽지 않은 것은 없습니다. 취소 할 창문이 체크와 쓰기 사이에 끼울 수 없습니다.</li>
<li>고객의 취소 및 프로바이더의 지불 경주는 동일한 행에, <code>placed</code>에 두 조건 모두. PostgreSQL은 첫 번째 <code>UPDATE</code>의 행을 잠금; 두 번째 대기, 다음 더 이상 <code>placed</code>을 찾기, 아무것도 변경. 정확히 하나의 승리, 그리고 주식은 취소했다면 다시 간다.</li>
<li><strong>오류가 발생하지 않는 결제.</strong> 핸들러는 일반적으로 반환, 이벤트가 기록되고, 프로바이더는 <code>200</code>을 가져옵니다. <code>409</code>는 결코 적용 할 수없는 이벤트를 위해 프로바이더 재시동을 만들 것입니다. 돈이 이동했지만, <code>explainUnpaid()</code>는 이 같은 지불으로 이미 지불 한 경우, 그것을 환불하는 경고를 기록합니다.</li>
<li><code>payment.failed</code>은 전자 상거래 튜토리얼의 취소 논리로 주문 취소, 이제 <code>cancelPlaced()</code>에서, 이는 고객의 취소 및 웹훅 자신의 거래에서 실행: 주문은 <code>placed</code>이고, 주식은 동일한 거래에서 돌아갑니다. 고객의 카트는 체크 아웃 이후 사라지고, 그래서 그들은 다시 재발견을 확인.</li>
<li>고객은 <code>paid</code>이 아닌 주문만 취소합니다. <code>paid</code> 주문 취소는 프로바이더를 통해 환불을 의미합니다. 이 튜토리얼은 나타날 수 있습니다. 그리고 직원은 이제 <code>paid</code> 주문 만 발송 : <code>placed</code>를 배송하는 것은 409, <code>Order is placed</code>입니다.</li>
</ul>
<h2 id="announce-paid-orders-after-the-commit">커밋 후 지급 된 주문</h2>
<p>상점의 다른 부분은 지불에 반응합니다: 확인 이메일, 창고, 회계. webhook의 핸들러에서 그를 보내면 아웃 박스 챕터가 설명합니다. 커밋 전에 보내진 경우, 거래가 여전히 롤백을 얻게 됩니다. 그 후, 프로세스가 간에 죽을 때 잃어버린 것입니다. <code>markPaid()</code>은 <code>tx</code>을 통해 아웃 박스에 <code>order.paid</code> 메시지를 추가하므로, 메시지는 주문의 새로운 상태를 유지하고 릴레이는 커밋 후 전달합니다. 이 핸들러는 확인 이메일의 스탠드 인: <a href="#/reliability/outbox">↗ outbox chapter</a></p>
<pre data-lang='typescript title="src/orders/order-paid.handler"'><code>import { Injectable, Logger } from '@nestjs/common';
import { OnOutboxMessage } from '@nestjs/outbox';

export interface OrderPaid {
  orderId: string;
  userId: string;
  total: number;
  paymentId: string;
}

/** Runs after the payment's transaction commits: a stand-in for the confirmation email. */
@Injectable()
export class OrderPaidHandler {
  private readonly logger = new Logger(OrderPaidHandler.name);

  // The consumer's inbox skips a message it has already handled.
  @OnOutboxMessage('order.paid', { consumer: 'order-paid-confirmation' })
  confirm({ orderId, total }: OrderPaid) {
    this.logger.log(\`Order \${orderId} paid (\${total} cents): sending the confirmation\`);
  }
}</code></pre>
<p><code>consumer</code>은 자체의 내부 박스를 가지고 있으므로 릴레이가 두 번 전달됩니다 ( <a href="#/reliability/outbox#handle-orderplaced-in-process">핸들 order.placed in-process</a> 참조). 핸들러는 프로바이더에 발견됩니다, 그래서 <code>OrdersModule</code>는 그것을 등록하고, 지불 단위를 위한 <code>OrdersService</code>를 내보내기합니다:</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrderPaidHandler } from './order-paid.handler.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderPolicy, OrderPaidHandler],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>가짜 프로바이더는 스크립트, <code>scripts/fake-payments-provider.ts</code>입니다. 그것은 지불을 생성, idempotency 열쇠 당 한 번, 기억에 유지하고, 프로바이더의 지불 페이지를 합니다: 지불의 <code>checkoutUrl</code>에 <code>POST</code>는 고객 급여이고, <code>?outcome=failed</code>는 쇠약한 카드입니다. 그런 다음 이벤트를 표시하는 방법 표준 Webhooks는 동일한 비밀과, 그리고 상점에 게시물. 또한 같은 ID와 함께 이벤트를 다시 전달할 수 있습니다. 프로바이더는 <code>2xx</code>를 시간이 지남에 따라 얻을 수 없습니다.</p>
<pre data-lang='typescript title="scripts/fake-payments-provider.ts"'><code>/**
 * A stand-in for the payment provider, for trying the shop on your machine. It is not a
 * provider: it charges nothing, and it keeps its payments in memory.
 *
 *   POST /v1/payments                          creates a payment, once per Idempotency-Key
 *   POST /checkout/:paymentId?outcome=failed   the customer pays (or the card is declined)
 *   POST /events/:eventId/resend               delivers an event again, with the same id
 *
 * Its webhooks are signed the way Standard Webhooks specifies, with PAYMENTS_WEBHOOK_SECRET,
 * and posted to WEBHOOK_URL (default http://localhost:3000/webhooks/payments).
 */
import { createHmac, randomUUID } from 'node:crypto';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

const port = Number(process.env.PROVIDER_PORT ?? 4000);
const webhookUrl = process.env.WEBHOOK_URL ?? 'http://localhost:3000/webhooks/payments';
const secret = process.env.PAYMENTS_WEBHOOK_SECRET ?? '';
if (!secret.startsWith('whsec_')) {
  throw new Error('Set PAYMENTS_WEBHOOK_SECRET to the secret the shop was started with');
}
// The key is the base64 after the whsec_ prefix.
const key = Buffer.from(secret.slice('whsec_'.length), 'base64');

const payments = new Map&lt;string, Record&lt;string, unknown&gt;&gt;(); // by idempotency key
const events = new Map&lt;string, string&gt;(); // event id to body

/** Signs and posts an event, as the provider would: HMAC-SHA256 of \`id.timestamp.body\`. */
async function deliver(id: string, body: string): Promise&lt;number&gt; {
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', key).update(\`\${id}.\${timestamp}.\${body}\`).digest('base64');
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'webhook-id': id,
      'webhook-timestamp': String(timestamp),
      'webhook-signature': \`v1,\${signature}\`,
    },
    body,
  });
  return response.status;
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise&lt;[number, unknown]&gt; {
  const url = new URL(req.url ?? '/', \`http://localhost:\${port}\`);
  const [, first, id, action] = url.pathname.split('/');

  if (req.method === 'POST' &amp;&amp; url.pathname === '/v1/payments') {
    const idempotencyKey = req.headers['idempotency-key'];
    if (typeof idempotencyKey !== 'string' || !req.headers.authorization?.startsWith('Bearer ')) {
      return [400, { error: 'An API key and an Idempotency-Key are required' }];
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    // The same key returns the payment it created the first time.
    if (!payments.has(idempotencyKey)) {
      const paymentId = \`pay_\${randomUUID().slice(0, 8)}\`;
      const checkoutUrl = \`http://localhost:\${port}/checkout/\${paymentId}\`;
      payments.set(idempotencyKey, { id: paymentId, ...JSON.parse(body), status: 'requires_payment', checkoutUrl });
    }
    return [200, payments.get(idempotencyKey)];
  }

  if (req.method === 'POST' &amp;&amp; first === 'checkout') {
    const payment = [...payments.values()].find((p) =&gt; p.id === id);
    if (!payment) {
      return [404, { error: 'No such payment' }];
    }
    payment.status = url.searchParams.get('outcome') === 'failed' ? 'failed' : 'succeeded';
    const eventId = \`evt_\${randomUUID().replaceAll('-', '').slice(0, 16)}\`;
    const body = JSON.stringify({ type: \`payment.\${payment.status}\`, timestamp: new Date().toISOString(), data: payment });
    events.set(eventId, body);
    return [200, { event: eventId, type: \`payment.\${payment.status}\`, delivered: await deliver(eventId, body) }];
  }

  if (req.method === 'POST' &amp;&amp; first === 'events' &amp;&amp; action === 'resend') {
    const body = events.get(id);
    return body ? [200, { event: id, delivered: await deliver(id, body) }] : [404, { error: 'No such event' }];
  }
  return [404, { error: 'Not found' }];
}

createServer((req, res) =&gt; {
  handle(req, res).then(
    ([status, body]) =&gt; res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body)),
    (error) =&gt; res.writeHead(500).end(String(error)),
  );
}).listen(port, () =&gt; console.log(\`Fake payment provider on http://localhost:\${port}\`));</code></pre>
<p>Node.js는 TypeScript 파일을 직접 실행합니다 (22.18 이상). <code>--env-file</code>은 상점의 비밀을 제공합니다. 스크립트는 <code>src/</code> 밖에 살고 있으므로 <code>nest build</code>는 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ node --env-file=.env scripts/fake-payments-provider.ts
Fake payment provider on http://localhost:4000</code></pre>
<p><code>npm run start</code>과 함께 다른 터미널에서 가게를 시작합니다. 시작시 아웃 박스의 상점은 스키마를 만듭니다.</p>
<pre data-lang="bash"><code>LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>전자 상거래 튜토리얼에서 Ada 및 Sam (Sam은 직원)로 로그인하여 카탈로그에 키보드를 추가하고 두 개의 (토큰과 몸이 여기와 아래 단축됩니다)를 확인하십시오.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ SAM="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/products -H "$SAM" --json '{"name":"Mechanical keyboard","description":"Hot-swappable switches","price":12900,"stock":5}'
{"id":"dd947855-c8cd-4321-bec7-eb66d8f5f9c2","name":"Mechanical keyboard",...,"stock":5,...}
$ curl -X PUT localhost:3000/cart/items/dd947855-c8cd-4321-bec7-eb66d8f5f9c2 -H "$ADA" --json '{"quantity":2}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34","userId":"884ebd52-aec8-4eec-b7db-6a3bb7623f36","status":"placed","total":25800,"paymentId":null,"createdAt":"2026-11-19T22:38:15.908Z","items":[...]}</code></pre>
<p>결제에 대해 두 번째 호출은 타임 아웃 후 재스트와 같은 동일한 지불을 얻고, 프로바이더가 동일한 idempotency 키를 가지고 있기 때문에. 직원은 아직 주문을 발송할 수 없습니다, 그것이 지불되지 않기 때문에:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/payment -H "$ADA"
{"paymentId":"pay_27a152e7","checkoutUrl":"http://localhost:4000/checkout/pay_27a152e7"}
$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/payment -H "$ADA"
{"paymentId":"pay_27a152e7","checkoutUrl":"http://localhost:4000/checkout/pay_27a152e7"}
$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/ship -H "$SAM"
{"message":"Order is placed","error":"Conflict","statusCode":409}</code></pre>
<p>고객의 결제는 프로바이더의 페이지입니다. 가짜 프로바이더는 이벤트와 함께 답변을 보내며, 상점이 함께 대답했습니다. 주문은 지불되므로 직원이 발송할 수 있으며, 주문 후 확인이 갔습니다.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:4000/checkout/pay_27a152e7
{"event":"evt_a194bac0079a448a","type":"payment.succeeded","delivered":200}
$ curl localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34 -H "$ADA"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34",...,"status":"paid","total":25800,"paymentId":"pay_27a152e7",...}
$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/ship -H "$SAM"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34",...,"status":"shipped","total":25800,"paymentId":"pay_27a152e7",...}</code></pre>
<p>애플리케이션의 로그는 확인을 보여줍니다 :</p>
<pre data-lang="bash"><code>LOG [OrderPaidHandler] Order 2145ea60-1156-47f1-b304-ffaa33582c34 paid (25800 cents): sending the confirmation</code></pre>
<p>프로바이더는 이벤트를 다시 제공합니다 : 상점 답변 <code>200</code>, 아무것도 변경하지 않습니다. 아무것도 서명 한 요청하지만 비밀은 <code>401</code>입니다.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:4000/events/evt_a194bac0079a448a/resend
{"event":"evt_a194bac0079a448a","delivered":200}
$ curl localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34 -H "$ADA"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34",...,"status":"shipped",...}
$ curl -i localhost:3000/webhooks/payments -H 'webhook-id: evt_forged' -H "webhook-timestamp: $(date +%s)" -H 'webhook-signature: v1,Zm9yZ2Vk' \\
    --json '{"type":"payment.succeeded","timestamp":"2026-11-19T22:30:00.000Z","data":{"id":"pay_forged","amount":25800,...}}'
HTTP/1.1 401 Unauthorized
{"message":"Webhook signature verification failed","error":"Unauthorized","statusCode":401}</code></pre>
<p>쇠퇴 카드는 순서를 취소하고 재고를 다시 넣었습니다: 3개의 키보드는 첫번째 순서 후에 남아 있었습니다, 두번째 순서는 하나 가지고 가고, 쇠퇴는 그것을 돌려주었습니다. 고객이 프로바이더의 페이지와 지불 성공에 다시 승리하면 늦은 <code>payment.succeeded</code>은 주문 후를 가져와 상점은 환불을 기록합니다.</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/dd947855-c8cd-4321-bec7-eb66d8f5f9c2 -H "$ADA" --json '{"quantity":1}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"20b90e94-af9e-4d41-8bca-e3449dc13deb",...,"status":"placed","total":12900,...}
$ curl -X POST localhost:3000/orders/20b90e94-af9e-4d41-8bca-e3449dc13deb/payment -H "$ADA"
{"paymentId":"pay_07c5a5e9","checkoutUrl":"http://localhost:4000/checkout/pay_07c5a5e9"}
$ curl -X POST "localhost:4000/checkout/pay_07c5a5e9?outcome=failed"
{"event":"evt_464c1af968bd4fc8","type":"payment.failed","delivered":200}
$ curl localhost:3000/orders/20b90e94-af9e-4d41-8bca-e3449dc13deb -H "$ADA"
{"id":"20b90e94-af9e-4d41-8bca-e3449dc13deb",...,"status":"cancelled","total":12900,"paymentId":null,...}
$ curl localhost:3000/products/dd947855-c8cd-4321-bec7-eb66d8f5f9c2
{"id":"dd947855-c8cd-4321-bec7-eb66d8f5f9c2","name":"Mechanical keyboard",...,"stock":3,...}
$ curl -X POST localhost:4000/checkout/pay_07c5a5e9
{"event":"evt_95f96f70f1e1419c","type":"payment.succeeded","delivered":200}
$ curl localhost:3000/orders/20b90e94-af9e-4d41-8bca-e3449dc13deb -H "$ADA"
{"id":"20b90e94-af9e-4d41-8bca-e3449dc13deb",...,"status":"cancelled","total":12900,"paymentId":null,...}</code></pre>
<p>로그인은 환불을 위해 늦은 성공을 거두며, 주문은 취소됩니다.</p>
<pre data-lang="bash"><code>WARN [OrdersService] Payment pay_07c5a5e9 of 12900 for order 20b90e94-af9e-4d41-8bca-e3449dc13deb changed nothing (order cancelled, total 12900): refund it</code></pre>
<p>가짜 프로바이더를 중지하고 지불을 요청하면 클라이언트의 세 시도가 실패 한 번 <code>502</code>을 얻고, 로그의 이유와 함께 응답하지 :</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/dd947855-c8cd-4321-bec7-eb66d8f5f9c2 -H "$ADA" --json '{"quantity":1}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"f43ba16e-fd3e-4f4e-ba12-bcff19c3c3bb",...,"status":"placed","total":12900,...}
$ curl -X POST localhost:3000/orders/f43ba16e-fd3e-4f4e-ba12-bcff19c3c3bb/payment -H "$ADA"
{"message":"Bad Gateway","statusCode":502}</code></pre>
<p>로그는 클라이언트가 포기 한 이유가 있습니다.</p>
<pre data-lang="bash"><code>ERROR [HttpClient] POST http://localhost:4000/v1/payments failed: ECONNREFUSED; answering 502 Bad Gateway</code></pre>
<h2 id="test-it">테스트</h2>
<p>테스트는 프로바이더를 재생합니다: 그들은 <code>@nestjs/webhooks/testing</code>에서 <code>signWebhook()</code>를 가진 각 webhook를 서명하고, 몸과 우두머리를 생성하는 표준 Webhooks sender는, 은 비밀과 더불어 신청이 있습니다. 프로바이더의 API는 stubbed <code>fetch</code>이므로, 테스트 체크는 상점이 그것을 보내고, 상점은 네트워크에 도달하지 않습니다. 전자 상거래 튜토리얼에서, 그들은 풀을 통해 실제 PostgreSQL 서버에 대해 실행, 이벤트의 두 사본과 고객 취소 단지 정말 경주의 두 사본 때문에. 환경에 지불 설정을 추가하면 테스트가 실행됩니다.</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      // Never called: the tests stub fetch.
      PAYMENTS_API_URL: 'https://payments.invalid',
      PAYMENTS_API_KEY: 'test-only-key',
      PAYMENTS_WEBHOOK_SECRET: 'whsec_dGVzdC1vbmx5LXdlYmhvb2stc2VjcmV0LTMyLWJ5dGVz',
      // The tests run the outbox relay themselves.
      OUTBOX_RELAY: 'off',
    },
  },
});</code></pre>
<p>테스트는 idempotency 열쇠를 커버, 프로바이더가 아래로되고 서명되고 위조한 webhooks, 2개의 인스턴스, 잘못된 양 및 취소를 경주하는 지불에 중복합니다:</p>
<pre data-lang='typescript title="test/payments.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { OutboxRelay } from '@nestjs/outbox';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { signWebhook } from '@nestjs/webhooks/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { orders, products, users } from '../src/database/schema.js';
import { OrderPaidHandler } from '../src/orders/order-paid.handler.js';
import { OrdersService } from '../src/orders/orders.service.js';
import type { PaymentEvent } from '../src/payments/payment.js';

// A real PostgreSQL with a pool, so a redelivery and a cancel really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Payments (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  // The provider's API: every call the shop makes to it lands here.
  const fetch = vi.fn&lt;typeof globalThis.fetch&gt;();
  let app: NestNodeApplication;
  let other: NestNodeApplication; // a second instance of the API, on a pool of its own
  let relay: OutboxRelay;

  async function createApp(database: NodePgDatabase) {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(database) // the outbox's store runs on it too
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    return moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter(), { rawBody: true }).init();
  }

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, products, refresh_tokens CASCADE\`);
    vi.stubGlobal('fetch', fetch);
    app = await createApp(db);
    other = await createApp(drizzle({ client: new Pool({ connectionString: url, max: 10 }) }));
    relay = app.get(OutboxRelay);
  });

  afterAll(async () =&gt; {
    vi.unstubAllGlobals();
    await other.close();
    await app.close(); // closes the pools too
  });

  let clients = 0;

  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      remoteAddress: \`10.0.1.\${++clients}\`,
    });
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  /** A placed order for 2 of a product with 5 in stock. */
  async function placeOrder() {
    const [product] = await db.insert(products).values({ name: 'Keycaps', description: '', price: 9900, stock: 5 }).returning();
    const headers = await signUp(\`buyer-\${crypto.randomUUID()}@example.com\`);
    await app.inject({ method: 'PUT', url: \`/cart/items/\${product.id}\`, headers, payload: { quantity: 2 } });
    const order = (await app.inject({ method: 'POST', url: '/orders', headers })).json&lt;{ id: string; total: number }&gt;();
    return { ...order, productId: product.id, headers };
  }

  /** The request the provider sends: Standard Webhooks, signed with the shared secret. */
  function event(type: PaymentEvent['type'], order: { id: string; total: number }, secret = process.env.PAYMENTS_WEBHOOK_SECRET!) {
    const data = {
      id: \`pay_\${order.id.slice(0, 8)}\`,
      amount: order.total,
      currency: 'usd',
      reference: order.id,
      status: type === 'payment.succeeded' ? 'succeeded' : 'failed',
      checkoutUrl: 'https://payments.invalid/checkout',
    };
    return signWebhook({ scheme: 'standard', secret, payload: { type, timestamp: new Date().toISOString(), data } });
  }

  const deliver = ({ headers, body }: { headers: Record&lt;string, string&gt;; body: string }, to = app) =&gt;
    to.inject({ method: 'POST', url: '/webhooks/payments', headers, payload: body });

  const statusOf = async (id: string) =&gt;
    (await db.select({ status: orders.status }).from(orders).where(eq(orders.id, id)))[0].status;
  const stockOf = async (id: string) =&gt;
    (await db.select({ stock: products.stock }).from(products).where(eq(products.id, id)))[0].stock;

  it('creates the payment with the order id as the idempotency key, retries included', async () =&gt; {
    const order = await placeOrder();
    const payment = { id: 'pay_1', checkoutUrl: 'https://payments.invalid/checkout/pay_1' };
    fetch
      .mockReset()
      .mockResolvedValueOnce(new Response(null, { status: 503 })) // the provider hiccups: retried
      .mockResolvedValueOnce(Response.json(payment))
      .mockResolvedValueOnce(Response.json(payment));

    const first = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/payment\`, headers: order.headers });
    const second = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/payment\`, headers: order.headers });

    expect(first.json()).toEqual({ paymentId: 'pay_1', checkoutUrl: payment.checkoutUrl });
    expect(second.json()).toEqual(first.json());
    expect(fetch).toHaveBeenCalledTimes(3);
    for (const [input, init] of fetch.mock.calls) {
      expect(String(input)).toBe('https://payments.invalid/v1/payments');
      expect(new Headers(init?.headers).get('idempotency-key')).toBe(order.id);
      expect(JSON.parse(String(init?.body))).toEqual({ amount: order.total, currency: 'usd', reference: order.id });
    }
  });

  it('answers 502 when the provider is down', async () =&gt; {
    const order = await placeOrder();
    fetch.mockReset().mockRejectedValue(new TypeError('fetch failed'));

    const res = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/payment\`, headers: order.headers });

    expect(res.statusCode).toBe(502);
  });

  it('marks the order paid when a signed payment.succeeded arrives', async () =&gt; {
    const order = await placeOrder();
    const confirm = vi.spyOn(app.get(OrderPaidHandler), 'confirm');

    const res = await deliver(event('payment.succeeded', order));

    expect(res.statusCode).toBe(200);
    expect(await statusOf(order.id)).toBe('paid');
    await relay.runOnce(); // order.paid goes out after the commit
    expect(confirm).toHaveBeenCalledWith(expect.objectContaining({ orderId: order.id }), expect.anything());
  });

  it('rejects a webhook that the provider did not sign', async () =&gt; {
    const order = await placeOrder();

    const res = await deliver(event('payment.succeeded', order, 'whsec_c29tZW9uZS1lbHNlcy1zZWNyZXQtb2YtMzItYnl0ZXM='));

    expect(res.statusCode).toBe(401);
    expect(await statusOf(order.id)).toBe('placed');
  });

  it('processes an event once, even when two instances receive it at the same time', async () =&gt; {
    const order = await placeOrder();
    const confirm = vi.spyOn(app.get(OrderPaidHandler), 'confirm').mockClear();
    const markPaid = [app, other].map((instance) =&gt; vi.spyOn(instance.get(OrdersService), 'markPaid'));
    const paid = event('payment.succeeded', order);

    const results = await Promise.all([deliver(paid, app), deliver(paid, other)]);

    expect(results.map((res) =&gt; res.statusCode)).toEqual([200, 200]);
    expect(await statusOf(order.id)).toBe('paid');
    // The inbox record, in the order's transaction, stopped the other copy.
    expect(markPaid[0].mock.calls.length + markPaid[1].mock.calls.length).toBe(1);
    await relay.runOnce();
    expect(confirm).toHaveBeenCalledTimes(1);
  });

  it('pays nothing for the wrong amount, or for a payment that is not for an order', async () =&gt; {
    const order = await placeOrder();

    const wrongAmount = await deliver(event('payment.succeeded', { ...order, total: order.total - 1 }));
    const notAnOrder = await deliver(event('payment.succeeded', { ...order, id: 'invoice-2041' }));

    expect([wrongAmount.statusCode, notAnOrder.statusCode]).toEqual([200, 200]);
    expect(await statusOf(order.id)).toBe('placed');
  });

  it('never brings a cancelled order back', async () =&gt; {
    const order = await placeOrder();
    await app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers: order.headers });

    const res = await deliver(event('payment.succeeded', order));

    expect(res.statusCode).toBe(200); // a retry couldn't change anything: no point in one
    expect(await statusOf(order.id)).toBe('cancelled');
    expect(await stockOf(order.productId)).toBe(5);
  });

  it('cancels the order and puts its stock back when the payment fails', async () =&gt; {
    const order = await placeOrder();
    expect(await stockOf(order.productId)).toBe(3);

    await deliver(event('payment.failed', order));

    expect(await statusOf(order.id)).toBe('cancelled');
    expect(await stockOf(order.productId)).toBe(5);
  });

  it('lets a payment or a cancel win, never both', async () =&gt; {
    const order = await placeOrder();

    await Promise.all([
      deliver(event('payment.succeeded', order)),
      app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers: order.headers }),
    ]);

    const status = await statusOf(order.id);
    expect(['paid', 'cancelled']).toContain(status);
    expect(await stockOf(order.productId)).toBe(status === 'paid' ? 3 : 5);
  });
});</code></pre>
<ul>
<li><strong>모든 이벤트는 새로운 ID를 가져옵니다.</strong> <code>signWebhook()</code>은 통화당 1개를 생성합니다. inbox는 <code>nest_outbox</code>에 살고, 가게의 테이블의 <code>TRUNCATE</code>가 빈하지 않습니다, 그래서 고정 ID는 첫 번째 실행에 통과하고, 이후 모든 실행에 복제로 건너 뛰게됩니다.</li>
<li>401은 서명 검사에서 제공됩니다. 올바른 비밀과 동일한 요청은 테스트에서 <code>200</code>을 얻으므로, 루트는 토큰을 원하지 않는 것이 아닙니다.</li>
<li>릴레이는 테스트가 이렇게 말하면 실행됩니다. <code>OUTBOX_RELAY=off</code>, <code>relay.runOnce()</code>는 <code>order.paid</code> 메시지를 전달하며 스파이는 핸들러의 통화를 계산합니다.</li>
<li>API의 두 가지 인스턴스는 같은 순간에 동일한 서명 요청을받습니다. 각각 자체 풀에, 로드 밸런서 뒤에 두 개의 팟과 같이. 한 레코드 ID 및 주문을 지불; 다른 inbox 삽입은 그 거래에 대한 대기, 다음 id를 발견, <code>markPaid()</code>은 한 번 실행.</li>
<li><strong>프로바이더의 API 대답 503 한 번.</strong> 클라이언트는 동일한 idempotency 열쇠와 더불어 <code>POST</code>를, retries하고, 고객은 지불을 얻습니다: 2개의 요구에 대한 프로바이더에 3개의 통화는, 순서의 ID로 각각 그것의 열쇠로 id입니다.</li>
</ul>
<p>전자 상거래 튜토리얼의 하나의 파일로 실행, 다른 후 하나의 파일, 그들은 같은 테이블을 truncate 이후:</p>
<pre data-lang="bash"><code>$ TEST_DATABASE_URL=postgres://postgres:shop@localhost:5432/shop_test npm run test:e2e -- --no-file-parallelism

 Test Files  3 passed (3)
      Tests  18 passed (18)</code></pre>
<p><code>markPaid()</code>에서 <code>eq(orders.status, 'placed')</code>을 제거하고 "단지 취소 주문 뒷면을 가져"및 "결제 또는 취소 승리를 해제"는 실패 : 늦은 지불은 취소 주문을 다시 부활, 주식으로 여전히 반환. <code>markPaid()</code>를 <code>processInTransaction()</code>를 통해 직접 호출하고, 두 인스턴스 테스트가 실패합니다. 두 인스턴스 모두 실행됩니다.</p>
<h2 id="switch-to-a-real-provider">실제 프로바이더로 전환합니다.</h2>
<p>이 튜토리얼은 가장 가장 빠르고, 실제 프로바이더가 변경되는 것 :</p>
<ul>
<li><strong>API.</strong> <code>PaymentsClient.createPayment()</code>을 프로바이더의 생성 결제 통화(또는 SDK)로 바꾸고, idempotency 키로 주문의 ID를 유지하십시오. 프로바이더는 제한된 시간 동안 열쇠를 유지하고, 몇몇은 다른 모수로 재사용된 열쇠를 거부합니다: 당신의 것을 확인하십시오. 프로바이더의 테스트 모드에 대해 실행, 그것의 테스트 키와, 라이브 키 전에.</li>
<li><strong>webhooks는</strong> Standard Webhooks를 따르는 프로바이더를 위해, 수신기는 다음과 같이 체재합니다: 비밀, 및 payload 유형 및 그것의 사건 이름, 변화. <code>scheme: 'stripe'</code>과 <code>header</code>와 동일한 모듈을 정의하는 자체 방식의 줄무늬 표지판; 이벤트의 <code>id</code>는 그 후 페이로드 <code>id</code> ( 캐리어의 줄무늬 같은 webhooks를 수신 참조). 프로바이더의 이벤트를 <code>markPaid()</code> 및 <code>cancelUnpaid()</code> 컨트롤러에서 맵하십시오. <a href="#/http/webhooks#receive-the-carriers-stripe-like-webhooks">↗ Receive the carrier's Stripe-like webhooks</a></li>
<li><strong>URL.</strong> 프로바이더의 대쉬보드에 <code>https://&lt;your API&gt;/webhooks/payments</code> 등록. 기계에서 프로바이더의 명령행 도구 또는 터널은 웹훅을 <code>localhost</code>로 전달합니다.</li>
</ul>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>전자 상거래 튜토리얼의 체크리스트에 모두 적용. 특정 지불을 위해: <a href="#/tutorials/ecommerce-backend#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>웹훅만 신뢰합니다.</strong> 프로바이더의 페이지에서 반환 브라우저는 아무것도 증명합니다: 누구든지 URL을 열 수 있습니다. 주문은 서명 <code>payment.succeeded</code>가 도착하면 지불되며 성공 페이지는 주문 상태를 읽습니다.</li>
<li><code>rawBody: true</code>을 유지하고 플랫폼 <code>secret</code> 상점에서 <code>secret</code>를 유지하십시오. 프로바이더가 <code>secret</code>를 회전하면서 <code>secret</code> 옵션을 배열 한 것과 같이 수신기를 두십시오. 각 것을 시도합니다.</li>
<li><strong>아무것도 변경하지 않는 환불.</strong> 취소 주문의 지불은 <code>refund it</code>로 로그인됩니다. 그 경고에 경고, 또는 프로바이더의 API를 통해 핸들러에서 환불, 지불의 ID에 의해 키.</li>
<li><strong>Expire는 주문 취소.</strong> 주문은 결제 또는 취소 될 때까지 재고를 보유합니다. 한 번에 지불하지 않는 한, 말, 시간, 각에 대한 <code>cancelUnpaid()</code> 실행 cron 작업에서, 잠금 아래 그래서 하나의 인스턴스 실행. <a href="#/application/task-scheduling#declarative-cron-jobs">↗ cron job</a> <a href="#/reliability/locks">↗ lock</a></li>
<li><code>npx @nestjs/outbox migrate</code>, <code>npx drizzle-kit migrate</code> 옆에 배치하기 전에 아웃 박스의 마이그레이션을 적용하십시오. <code>NODE_ENV=production</code>로 상점은 시작시 마이그레이션하지 않습니다.</li>
<li>Cron 작업에서 <code>OutboxInbox.prune()</code>을 가진 inbox를 Prune, 프로바이더의 재량 일정보다 더 긴 창에 (삼일 동안 스트리릿). id가 런닝된 후 도착하는 redelivery는 핸들러를 다시 실행하고, 상태 업데이트만 중지합니다.</li>
<li>핸들러를 짧은 상태로 유지하십시오. 프로바이더는 답변을 기다립니다. 그리고 시간이 지남에 따라. 어떤 느린 커미션 핸들러에 속합니다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. 그런 다음 추적 프로바이더를 참조하십시오 : <a href="#/observability/overview">NestJS Observe</a>는 각 요청을 추적 할 수 있습니다. 프로바이더의 API는 그것을 만든 방법 아래 아웃 바운드 요청으로 표시되므로 느린 프로바이더는 <code>POST /orders/:id/payment</code> (Cook, outbound 통화 및 캡처 된 요청 참조)의 추적에서 보여줍니다. <a href="#/observability/dashboard#queries-outbound-calls-and-captured-requests">↗ Queries, outbound calls, and captured requests</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>환불은 주문 및 환불을 취소합니다. <code>PaymentsClient</code>의 다른 통화, 결제의 ID와 함께, idempotency 키, 및 컨트롤러의 <code>payment.refunded</code> 이벤트.</li>
<li><code>order.paid</code> 핸들러: Mail에서 실제 확인 이<a href="#/application/mail">메일</a>을 보내주세요.</li>
<li>주문이 지불될 때 파트너에게, 당신의 자신의 서명한 webhooks와: <a href="#/http/webhooks#send-ordershipped-and-ordercancelled-after-the-commit">Webhooks</a>.</li>
<li>다른 엔드포인트를 idempotency 키로 재스트할 수 있습니다. Idempotency 키. <a href="#/reliability/idempotency">↗ 멱등성 키</a></li>
<li>생산에 지불 흐름을보고, 요청을 요청: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`,
  en: `<p>Accept payments in Node.js with NestJS: payment provider webhooks such as Stripe's, signature checks, idempotency keys, events applied exactly once.</p>
<p>It adds payments to an e-commerce backend: the API creates a payment for each order at a payment provider, and an order becomes paid when the provider's signed webhook says so, never because the browser came back from the payment page. It continues <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend</a>. Taking the money is the provider's job. The API's job is to ask for it once, to believe only what the provider signed, and to apply each of the provider's events exactly once, whatever order they arrive in and however often.</p>
<p>By the end, the API will:</p>
<ul>
<li>Create one payment per order at the provider, through a typed client on <a href="#/application/http-client"><code>@nestjs/http-client</code></a>, with the order's id as the provider's idempotency key, so a retry or a second click never creates a second payment.</li>
<li>Receive the provider's webhooks with <a href="#/http/webhooks"><code>@nestjs/webhooks</code></a>: verified on the raw body, deduplicated by event id, and recorded in the same transaction as the change they make.</li>
<li>Move an order from <code>placed</code> to <code>paid</code> with one conditional update, so a replayed, late or out-of-order event changes nothing, and a payment never brings a cancelled order back.</li>
<li>Cancel the order and put its stock back when a payment fails, with the e-commerce tutorial's cancel logic.</li>
<li>Announce <code>order.paid</code> only once the payment's transaction has committed, through the <a href="#/reliability/outbox">transactional outbox</a>.</li>
<li>Prove it in tests that sign webhooks the way the provider does, against PostgreSQL.</li>
</ul>
<p><strong>What is simulated.</strong> There is no real payment provider here, and nothing on this page charges a card. The provider is fictional: its API is shaped like Stripe's (a <code>POST</code> with a bearer key and an <code>Idempotency-Key</code> header), and its webhooks follow <a href="https://www.standardwebhooks.com">Standard Webhooks</a>, the scheme many providers use. When you try the API, a small script stands in for the provider, and the tests sign the provider's requests themselves. <a href="#/tutorials/payments-webhooks#switch-to-a-real-provider">Switch to a real provider</a> lists what changes for one.</p>
<p>These are the endpoints, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td>The e-commerce tutorial's: <code>/auth/*</code>, <code>/me</code>, <code>/health/*</code>, <code>/products</code>, <code>/cart</code> and <code>/orders</code></td>
<td><a href="#/tutorials/payments-webhooks#start-from-the-e-commerce-backend">Start from the e-commerce backend</a></td>
</tr>
<tr>
<td><code>POST /orders/:id/payment</code></td>
<td><a href="#/tutorials/payments-webhooks#create-the-payment">Create the payment</a></td>
</tr>
<tr>
<td><code>POST /webhooks/payments</code></td>
<td><a href="#/tutorials/payments-webhooks#receive-the-providers-webhooks">Receive the provider's webhooks</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-payments-webhooks">nestjs/example-payments-webhooks</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-e-commerce-backend">Start from the e-commerce backend</h2>
<p>Start from the finished application of <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend</a>, all of it: <code>src/</code>, <code>test/</code>, the <code>drizzle/</code> folder with its migration, and its database. This tutorial changes a few of its files and adds a second migration. Install the three packages it adds:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/webhooks @nestjs/outbox @nestjs/http-client</code></pre>
<ul>
<li><code>@nestjs/webhooks</code> verifies the provider's webhooks and skips the ones it has already processed.</li>
<li><code>@nestjs/outbox</code> keeps the list of processed webhooks (its <strong>inbox</strong>), in your database, and sends <code>order.paid</code> after the commit. <code>@nestjs/webhooks</code> needs it for the inbox even in an application that sends no webhooks.</li>
<li><code>@nestjs/http-client</code> calls the provider's API.</li>
</ul>
<p>The provider gives you three things: the URL of its API, an API key, and a webhook signing secret, which Standard Webhooks writes as <code>whsec_</code> followed by base64. The fake provider of <a href="#/tutorials/payments-webhooks#try-it">Try it</a> takes any key, and a secret you generate. Add them to <code>.env</code>:</p>
<pre data-lang="bash"><code>PAYMENTS_API_URL=http://localhost:4000
PAYMENTS_API_KEY=sk_test_anything
# From the provider's dashboard. For the fake provider: echo "whsec_$(openssl rand -base64 32)"
PAYMENTS_WEBHOOK_SECRET=</code></pre>
<p>The configuration schema checks them at startup, so a missing secret stops the application rather than failing every webhook:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // Signs the access tokens: at least 32 bytes.
  JWT_SECRET: z.string().min(32),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
  // The payment provider's API, and the key it gave you.
  PAYMENTS_API_URL: z.url(),
  PAYMENTS_API_KEY: z.string().min(1),
  // Verifies the provider's webhooks: whsec_ and base64, from the provider's dashboard.
  PAYMENTS_WEBHOOK_SECRET: z.string().startsWith('whsec_'),
  // "off" in tests, which run the outbox relay themselves.
  OUTBOX_RELAY: z.enum(['on', 'off']).default('on'),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p><code>OUTBOX_RELAY</code> lets the tests run the outbox's relay themselves, as <a href="#/tutorials/payments-webhooks#test-it">Test it</a> does.</p>
<h2 id="record-payments-on-orders">Record payments on orders</h2>
<p>An order gains a status, <code>paid</code>, between <code>placed</code> and <code>shipped</code>, and the provider's id for the payment that paid it. In <code>src/database/schema.ts</code>, the <code>orders</code> table becomes:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// ...
export const orders = pgTable(
  'orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id),
    // placed, then paid and shipped, or cancelled.
    status: text('status', { enum: ['placed', 'paid', 'shipped', 'cancelled'] }).notNull(),
    total: integer('total').notNull(),
    // The provider's id for the payment, set when it succeeds.
    paymentId: text('payment_id'),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('orders_user_id_created_at_idx').on(table.userId, table.createdAt)],
);
// ...</code></pre>
<p>The status is a <code>text</code> column whose values Drizzle types, so the new status needs no change in the database. Generate the migration, which adds the <code>payment_id</code> column, and apply it:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=payments
$ npx drizzle-kit migrate</code></pre>
<p>The services below hand Drizzle's transaction to each other, so give its type a name:</p>
<pre data-lang='typescript title="src/database/drizzle.ts"'><code>import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

/** What \`db.transaction()\` hands its callback. */
export type Transaction = Parameters&lt;Parameters&lt;NodePgDatabase['transaction']&gt;[0]&gt;[0];</code></pre>
<h2 id="create-the-payment">Create the payment</h2>
<p>The provider's API has one call this shop needs: create a payment for an amount, which returns the payment's id and the provider's payment page, where the customer enters their card. The shop never sees the card. The types of what the provider sends, in its API responses and in its webhooks:</p>
<pre data-lang='typescript title="src/payments/payment.ts"'><code>/** A payment, as the provider's API returns it. */
export interface Payment {
  id: string;
  /** In cents. */
  amount: number;
  currency: string;
  /** What the payment is for: the order's id. */
  reference: string;
  status: 'requires_payment' | 'succeeded' | 'failed';
  /** The provider's payment page, where the customer pays. */
  checkoutUrl: string;
}

/** The provider's webhook body: Standard Webhooks' \`type\`, \`timestamp\` and \`data\`. */
export interface PaymentEvent {
  type: 'payment.succeeded' | 'payment.failed';
  timestamp: string;
  data: Payment;
}</code></pre>
<p>The client is a small class around an <a href="#/application/http-client"><code>HttpClient</code></a> of its own, named <code>payments</code>:</p>
<pre data-lang='typescript title="src/payments/payments.client"'><code>import { Injectable } from '@nestjs/common';
import { HttpClient, InjectHttpClient, toHttpException } from '@nestjs/http-client';
import type { Order } from '../database/schema.js';
import type { Payment } from './payment.js';

/** The payment provider's API: the one call this shop makes. */
@Injectable()
export class PaymentsClient {
  constructor(@InjectHttpClient('payments') private readonly http: HttpClient) {}

  /** The order's payment. Called again for the same order, it returns the same payment. */
  async createPayment(order: Pick&lt;Order, 'id' | 'total'&gt;): Promise&lt;Payment&gt; {
    try {
      const { data } = await this.http.post&lt;Payment&gt;('/v1/payments', {
        json: { amount: order.total, currency: 'usd', reference: order.id },
        // One key per order: a retry, or a second click, can't create a second payment.
        headers: { 'idempotency-key': order.id },
        // POST isn't retried by default; with the key, retrying is safe.
        retry: { methods: ['POST'] },
      });
      return data;
    } catch (error) {
      // 502 when the provider fails, 504 when it doesn't answer in time.
      throw toHttpException(error);
    }
  }
}</code></pre>
<ul>
<li><strong>The idempotency key is the order's id.</strong> A timeout after the provider created the payment looks like a failure, so the client retries, and the customer may click "Pay" twice. With the same key, the provider returns the payment it already created instead of creating another. One order, one payment.</li>
<li><strong>The <code>POST</code> is retried.</strong> The HTTP client doesn't retry <code>POST</code> by default, since repeating one could charge twice (see <a href="#/application/http-client#retries">Retries</a>). The key makes it safe, so this request opts in.</li>
<li><strong>Errors become 502 or 504.</strong> <code>toHttpException()</code> turns a failing provider into a <code>502 Bad Gateway</code> and a slow one into a <code>504 Gateway Timeout</code>, and logs it, instead of a <code>500</code> (see <a href="#/application/http-client#handling-errors">Handling errors</a>).</li>
<li><strong><code>data</code> isn't validated.</strong> The type argument describes the response; nothing checks it at runtime. That's acceptable for a provider's documented API, which you call with your own key.</li>
</ul>
<p>The service checks that the order is the customer's and still <code>placed</code>, then asks the provider:</p>
<pre data-lang='typescript title="src/payments/payments.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service.js';
import { PaymentsClient } from './payments.client.js';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly paymentsClient: PaymentsClient,
  ) {}

  /** Starts paying for the user's order: where to send the customer to pay. */
  async start(userId: string, orderId: string) {
    const order = await this.ordersService.findOne(userId, orderId);
    if (order.status !== 'placed') {
      throw new ConflictException(\`Order is \${order.status}\`);
    }
    // Outside any transaction: no database connection waits on the provider.
    const payment = await this.paymentsClient.createPayment(order);
    return { paymentId: payment.id, checkoutUrl: payment.checkoutUrl };
  }
}</code></pre>
<p>The call to the provider happens outside any database transaction. A transaction that waited on another company's API would hold a connection of the pool, and its row locks, for as long as the provider takes. The read and the call aren't atomic: a customer can cancel the order between them. That's harmless here, because the payment can only change the order through the webhook, which checks the status again, in the statement that changes it.</p>
<pre data-lang='typescript title="src/payments/payments.controller"'><code>import { Controller, HttpCode, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { PaymentsService } from './payments.service.js';

const orderId = { schema: z.uuid() };

@Controller('orders')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // The same order always gets the same payment, so this answers 200, new or not.
  @Can.Anyone()
  @Post(':id/payment')
  @HttpCode(200)
  start(@CurrentUser('id') userId: string, @Param('id', orderId) id: string) {
    return this.paymentsService.start(userId, id);
  }
}</code></pre>
<p>The payments module registers the client, with the API's URL, the key as a bearer token, and a timeout per attempt. It imports <code>OrdersModule</code>, so add <code>exports: [OrdersService]</code> to that module (its final version is in <a href="#/tutorials/payments-webhooks#announce-paid-orders-after-the-commit">Announce paid orders after the commit</a>):</p>
<pre data-lang='typescript title="src/payments/payments.module"'><code>import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';
import type { Env } from '../config.js';
import { OrdersModule } from '../orders/orders.module.js';
import { PaymentWebhooksController } from './payment-webhooks.controller.js';
import { PaymentsClient } from './payments.client.js';
import { PaymentsController } from './payments.controller.js';
import { PaymentsService } from './payments.service.js';

@Module({
  imports: [
    OrdersModule,
    HttpClientModule.registerAsync({
      name: 'payments',
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        baseUrl: config.get('PAYMENTS_API_URL', { infer: true }),
        headers: { authorization: \`Bearer \${config.get('PAYMENTS_API_KEY', { infer: true })}\` },
        timeout: '10s',
      }),
    }),
  ],
  controllers: [PaymentsController, PaymentWebhooksController],
  providers: [PaymentsClient, PaymentsService],
})
export class PaymentsModule {}</code></pre>
<p>The provider's key makes its retries safe. Your own <code>POST /orders/:id/payment</code> is safe to retry too, since a second call returns the same payment. A route whose second call would do something again, such as one that charges a saved card directly, needs idempotency keys of its own, sent by the client: <a href="#/reliability/idempotency"><code>@nestjs/idempotency</code></a> runs the handler once per <code>Idempotency-Key</code> and answers retries with the stored response. It ships the contract for its store, not a store, so in production you write one on your database, as <a href="#/reliability/idempotency#store-keys-in-postgresql">Store keys in PostgreSQL</a> shows.</p>
<h2 id="receive-the-providers-webhooks">Receive the provider's webhooks</h2>
<p>When the customer has paid, or the card was declined, the provider sends a webhook: a signed <code>POST</code> to a URL you register in its dashboard, here <code>https://&lt;your API&gt;/webhooks/payments</code>. The signature is an HMAC of the event's id, a timestamp and the body, with the shared secret. Checking it needs the body exactly as it was signed, not the object the body parser made of it, so create the application with <code>rawBody: true</code> (see <a href="#/faq/raw-body">Raw body</a>):</p>
<pre data-lang='typescript title="src/main.ts"'><code>// ...
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // Webhooks are verified on the bytes the provider signed, not on a re-serialized body.
  rawBody: true,
  logger: new ConsoleLogger({
    // ...
  }),
});
// ...</code></pre>
<p>The root module registers the outbox, its store, and the webhooks module with the provider as a <strong>receiver</strong>:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { WebhooksModule } from '@nestjs/webhooks';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { CartModule } from './cart/cart.module.js';
import { HealthModule } from './health/health.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { ProductsModule } from './products/products.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'shop-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'shop-api',
          audience: 'shop-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) =&gt; \`\${accountEmail(req)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    // Runs order.paid after the commit, and keeps the inbox that deduplicates webhooks.
    OutboxModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        relay: { enabled: config.get('OUTBOX_RELAY', { infer: true }) === 'on', pollInterval: '1s' },
      }),
    }),
    // Receives webhooks only: this shop sends none, so it needs no webhook store.
    WebhooksModule.forRootAsync({
      outgoing: false,
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        receivers: {
          // The provider follows Standard Webhooks: webhook-id, webhook-timestamp, webhook-signature.
          payments: { scheme: 'standard', secret: config.get('PAYMENTS_WEBHOOK_SECRET', { infer: true }) },
        },
      }),
    }),
    UsersModule,
    AuthModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    PaymentsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    {
      // Outbox messages and the inbox, in the shop's database, in a schema of their own (nest_outbox).
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>outgoing: false</code>.</strong> <code>@nestjs/webhooks</code> also sends webhooks, with endpoints, deliveries and a store for them. This shop only receives them, so it needs none of that.</li>
<li><strong>The receiver's name</strong>, <code>payments</code>, is what the route's decorator names. <code>scheme: 'standard'</code> checks the three <code>webhook-</code> headers, the signature in constant time, and that the signed timestamp is within five minutes of now, which stops a captured request from being replayed later.</li>
<li><strong><code>PostgresOutboxStore</code></strong> keeps the inbox, and the outbox's messages, in the shop's database, in a schema of its own, <code>nest_outbox</code>, which it creates and migrates itself when the application starts in development and in tests. Your migrations don't create its tables (see <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a>).</li>
</ul>
<p>The controller:</p>
<pre data-lang='typescript title="src/payments/payment-webhooks.controller"'><code>import { Controller, HttpCode, Logger, Post } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { ApiSecurity } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { z } from 'zod';
import { OrdersService } from '../orders/orders.service.js';
import type { PaymentEvent } from './payment.js';

const orderId = z.uuid();

// The signature authenticates the provider, not a token. And a provider
// delivers in bursts, from a few addresses: the per-IP limit would refuse them.
@Public()
@ApiSecurity({})
@SkipThrottle()
@Controller('webhooks/payments')
export class PaymentWebhooksController {
  private readonly logger = new Logger(PaymentWebhooksController.name);

  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly ordersService: OrdersService,
  ) {}

  @Post()
  @HttpCode(200)
  @VerifyWebhook('payments')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;PaymentEvent&gt;) {
    const { type, data: payment } = webhook.payload;
    if (!orderId.safeParse(payment.reference).success) {
      // Not a payment this shop created: answered 200, so the provider doesn't retry it.
      this.logger.warn(\`Ignoring \${type} for \${payment.id}: its reference isn't an order id\`);
      return;
    }
    // The event's id is recorded in the inbox in the same transaction as the order's
    // new status: a redelivery, even one racing this request, changes nothing.
    await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, () =&gt; {
        switch (type) {
          case 'payment.succeeded':
            return this.ordersService.markPaid(tx, payment);
          case 'payment.failed':
            return this.ordersService.cancelUnpaid(tx, payment.reference);
          default:
            // Other types are recorded, and change nothing.
            return undefined;
        }
      }),
    );
  }
}</code></pre>
<ul>
<li><strong><code>@VerifyWebhook('payments')</code></strong> runs before the handler. A request whose signature doesn't match one made with the secret gets a <code>401</code>, and the handler never runs. The answer doesn't say what was wrong: a forger learns nothing from it.</li>
<li><strong><code>@Public()</code> and <code>@SkipThrottle()</code>.</strong> The JWT tutorial's global guard would ask the provider for a token, and its per-IP limit would refuse a burst of deliveries. The signature is the authentication.</li>
<li><strong><code>processInTransaction()</code></strong> is the deduplication by event id. It records the webhook's id in the inbox through <code>tx</code>, then runs the callback only if the id is new. The record and the order's change commit together, or roll back together. A redelivery, even one that arrives on another instance while the first is still running, finds the id and changes nothing; the controller still answers <code>200</code>, so the provider stops retrying.</li>
<li><strong><code>@HttpCode(200)</code>.</strong> The provider retries anything but a <code>2xx</code>, for days. A handler that throws rolls the transaction back, the record with it, and the provider's retry gets another chance.</li>
<li><strong>Events that aren't about an order are answered too.</strong> A payment whose <code>reference</code> isn't an order id (another application on the same provider account, say) is logged and answered <code>200</code>; passed on, it would fail the <code>uuid</code> comparison with a <code>500</code>, retried for days. An event type the switch doesn't know is recorded, and changes nothing.</li>
</ul>
<h2 id="mark-orders-paid-exactly-once">Mark orders paid exactly once</h2>
<p>The inbox catches a redelivery of the same event. It can't catch two different events about one order: a <code>payment.succeeded</code> that arrives after the customer cancelled, a <code>payment.failed</code> from an earlier attempt that arrives after the success, a provider that sends a second event for the same payment. So the order's change is a conditional update too, as every status change in the e-commerce tutorial is. In <code>OrdersService</code>, <code>cancel()</code> and <code>ship()</code> change, <code>markPaid()</code>, <code>cancelUnpaid()</code>, <code>cancelPlaced()</code> and <code>explainUnpaid()</code> are new, and the 409 of <code>refuse()</code> now names any status, as in <code>Order is placed</code>; <code>checkout()</code>, <code>findMine()</code>, <code>findOne()</code> and <code>items()</code> stay as they are:</p>
<pre data-lang='typescript title="src/orders/orders.service"'><code>import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import { and, asc, desc, eq, gte, sql, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { Transaction } from '../database/drizzle.js';
import { cartItems, orderItems, orders, products, type Order, type OrderItem } from '../database/schema.js';
import type { Payment } from '../payments/payment.js';

export type OrderWithItems = Order &amp; { items: Omit&lt;OrderItem, 'orderId'&gt;[] };

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly outbox: Outbox&lt;Transaction&gt;,
  ) {}

  // ...

  /** The owner cancels an order that isn't paid yet, and its stock goes back. */
  cancel(userId: string, id: string): Promise&lt;Order&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const order = await this.cancelPlaced(tx, and(eq(orders.id, id), eq(orders.userId, userId)));
      return order ?? this.refuse(tx, id, userId);
    });
  }

  /** The provider confirmed the payment. Runs in the webhook's transaction. */
  async markPaid(tx: Transaction, payment: Payment): Promise&lt;Order | undefined&gt; {
    // Conditional: only a placed order, for the amount it totals, becomes paid.
    // A replayed event, or one for a cancelled order, changes nothing.
    const [order] = await tx
      .update(orders)
      .set({ status: 'paid', paymentId: payment.id })
      .where(and(eq(orders.id, payment.reference), eq(orders.status, 'placed'), eq(orders.total, payment.amount)))
      .returning();
    if (!order) {
      await this.explainUnpaid(tx, payment);
      return undefined;
    }
    // Commits with the new status, or not at all: nothing hears of a payment that rolled back.
    await this.outbox.add(tx, {
      topic: 'order.paid',
      key: order.id,
      payload: { orderId: order.id, userId: order.userId, total: order.total, paymentId: payment.id },
    });
    return order;
  }

  /** The provider says the payment failed: the order is cancelled and its stock goes back. */
  cancelUnpaid(tx: Transaction, orderId: string): Promise&lt;Order | undefined&gt; {
    return this.cancelPlaced(tx, eq(orders.id, orderId));
  }

  /** Staff ship a paid order. */
  async ship(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db
      .update(orders)
      .set({ status: 'shipped' })
      .where(and(eq(orders.id, id), eq(orders.status, 'paid')))
      .returning();
    return order ?? this.refuse(this.db, id);
  }

  /** Cancels the order if it's still placed, and puts its stock back, in the caller's transaction. */
  private async cancelPlaced(tx: Transaction, where: SQL | undefined): Promise&lt;Order | undefined&gt; {
    // Conditional: of a cancel and a payment racing for the same order, one wins.
    const [order] = await tx
      .update(orders)
      .set({ status: 'cancelled' })
      .where(and(where, eq(orders.status, 'placed')))
      .returning();
    if (!order) {
      return undefined;
    }
    for (const { productId, quantity } of await this.items(tx, order.id)) {
      await tx
        .update(products)
        .set({ stock: sql\`\${products.stock} + \${quantity}\` })
        .where(eq(products.id, productId));
    }
    return order;
  }

  /** Logs why a payment changed nothing, unless it's a second event for the same payment. */
  private async explainUnpaid(tx: Transaction, payment: Payment): Promise&lt;void&gt; {
    const [order] = await tx
      .select({ status: orders.status, total: orders.total, paymentId: orders.paymentId })
      .from(orders)
      .where(eq(orders.id, payment.reference));
    if (order?.paymentId === payment.id) {
      return;
    }
    // A payment for a cancelled order, or for the wrong amount: the money has to go back.
    this.logger.warn(
      \`Payment \${payment.id} of \${payment.amount} for order \${payment.reference} changed nothing \` +
        \`(order \${order ? \`\${order.status}, total \${order.total}\` : 'not found'}): refund it\`,
    );
  }

  // ...

  /** Why a conditional update changed nothing: 404 if the order isn't there (or isn't theirs), 409 otherwise. */
  private async refuse(db: Pick&lt;NodePgDatabase, 'select'&gt;, id: string, userId?: string): Promise&lt;never&gt; {
    const [order] = await db
      .select({ status: orders.status })
      .from(orders)
      .where(and(eq(orders.id, id), userId ? eq(orders.userId, userId) : undefined));
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    throw new ConflictException(\`Order is \${order.status}\`);
  }
}</code></pre>
<ul>
<li><strong><code>markPaid()</code> is one <code>UPDATE</code></strong>, whose <code>WHERE</code> clause requires the order to be <code>placed</code> and the payment to be for its total. A cancelled order stays cancelled, a paid one stays paid, and a payment for the wrong amount pays nothing. There's no read before it, so there's no window in which a cancel could slip in between a check and the write.</li>
<li><strong>A customer's cancel and the provider's payment race on the same row</strong>, both conditional on <code>placed</code>. PostgreSQL locks the row for the first <code>UPDATE</code>; the second waits, then finds the order no longer <code>placed</code>, and changes nothing. Exactly one wins, and the stock goes back only if the cancel did.</li>
<li><strong>A payment that changed nothing isn't an error.</strong> The handler returns normally, the event is recorded, and the provider gets its <code>200</code>. A <code>409</code> would make the provider retry for days an event that can never apply. The money did move, though: <code>explainUnpaid()</code> logs a warning to refund it, unless the order is already paid by this same payment.</li>
<li><strong><code>payment.failed</code> cancels the order</strong> with the e-commerce tutorial's cancel logic, now in <code>cancelPlaced()</code>, which both the customer's cancel and the webhook run in their own transaction: the order is cancelled only while it's <code>placed</code>, and its stock goes back in the same transaction. The customer's cart is gone since checkout, so they check out again to retry.</li>
<li><strong>Customers cancel only orders that aren't paid.</strong> Cancelling a paid order means a refund through the provider, which this tutorial leaves out. And staff now ship only <code>paid</code> orders: shipping a <code>placed</code> one is a 409, <code>Order is placed</code>.</li>
</ul>
<h2 id="announce-paid-orders-after-the-commit">Announce paid orders after the commit</h2>
<p>Other parts of the shop react to a payment: a confirmation email, the warehouse, the accounting. Sending those from the webhook's handler has the problem the <a href="#/reliability/outbox">outbox chapter</a> describes: sent before the commit, they announce a payment whose transaction might still roll back; sent after it, they're lost when the process dies in between. <code>markPaid()</code> adds an <code>order.paid</code> message to the outbox through <code>tx</code>, so the message commits with the order's new status, and the relay delivers it after the commit, with retries. The handler for it, a stand-in for the confirmation email:</p>
<pre data-lang='typescript title="src/orders/order-paid.handler"'><code>import { Injectable, Logger } from '@nestjs/common';
import { OnOutboxMessage } from '@nestjs/outbox';

export interface OrderPaid {
  orderId: string;
  userId: string;
  total: number;
  paymentId: string;
}

/** Runs after the payment's transaction commits: a stand-in for the confirmation email. */
@Injectable()
export class OrderPaidHandler {
  private readonly logger = new Logger(OrderPaidHandler.name);

  // The consumer's inbox skips a message it has already handled.
  @OnOutboxMessage('order.paid', { consumer: 'order-paid-confirmation' })
  confirm({ orderId, total }: OrderPaid) {
    this.logger.log(\`Order \${orderId} paid (\${total} cents): sending the confirmation\`);
  }
}</code></pre>
<p>Its <code>consumer</code> has an inbox of its own, so a message the relay delivers twice is handled once (see <a href="#/reliability/outbox#handle-orderplaced-in-process">Handle order.placed in-process</a>). The handler is discovered on providers, so <code>OrdersModule</code> registers it, and exports <code>OrdersService</code> for the payments module:</p>
<pre data-lang='typescript title="src/orders/orders.module"'><code>import { Module } from '@nestjs/common';
import { OrderPaidHandler } from './order-paid.handler.js';
import { OrderPolicy } from './order.policy.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderPolicy, OrderPaidHandler],
  exports: [OrdersService],
})
export class OrdersModule {}</code></pre>
<h2 id="try-it">Try it</h2>
<p>The fake provider is a script, <code>scripts/fake-payments-provider.ts</code>. It creates payments, once per idempotency key, keeps them in memory, and plays the provider's payment page: a <code>POST</code> to a payment's <code>checkoutUrl</code> is the customer paying, and <code>?outcome=failed</code> is a declined card. Then it signs the event the way Standard Webhooks specifies, with the same secret, and posts it to the shop. It can also deliver an event again, with the same id, as a provider does when it didn't get a <code>2xx</code> in time:</p>
<pre data-lang='typescript title="scripts/fake-payments-provider.ts"'><code>/**
 * A stand-in for the payment provider, for trying the shop on your machine. It is not a
 * provider: it charges nothing, and it keeps its payments in memory.
 *
 *   POST /v1/payments                          creates a payment, once per Idempotency-Key
 *   POST /checkout/:paymentId?outcome=failed   the customer pays (or the card is declined)
 *   POST /events/:eventId/resend               delivers an event again, with the same id
 *
 * Its webhooks are signed the way Standard Webhooks specifies, with PAYMENTS_WEBHOOK_SECRET,
 * and posted to WEBHOOK_URL (default http://localhost:3000/webhooks/payments).
 */
import { createHmac, randomUUID } from 'node:crypto';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

const port = Number(process.env.PROVIDER_PORT ?? 4000);
const webhookUrl = process.env.WEBHOOK_URL ?? 'http://localhost:3000/webhooks/payments';
const secret = process.env.PAYMENTS_WEBHOOK_SECRET ?? '';
if (!secret.startsWith('whsec_')) {
  throw new Error('Set PAYMENTS_WEBHOOK_SECRET to the secret the shop was started with');
}
// The key is the base64 after the whsec_ prefix.
const key = Buffer.from(secret.slice('whsec_'.length), 'base64');

const payments = new Map&lt;string, Record&lt;string, unknown&gt;&gt;(); // by idempotency key
const events = new Map&lt;string, string&gt;(); // event id to body

/** Signs and posts an event, as the provider would: HMAC-SHA256 of \`id.timestamp.body\`. */
async function deliver(id: string, body: string): Promise&lt;number&gt; {
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', key).update(\`\${id}.\${timestamp}.\${body}\`).digest('base64');
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'webhook-id': id,
      'webhook-timestamp': String(timestamp),
      'webhook-signature': \`v1,\${signature}\`,
    },
    body,
  });
  return response.status;
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise&lt;[number, unknown]&gt; {
  const url = new URL(req.url ?? '/', \`http://localhost:\${port}\`);
  const [, first, id, action] = url.pathname.split('/');

  if (req.method === 'POST' &amp;&amp; url.pathname === '/v1/payments') {
    const idempotencyKey = req.headers['idempotency-key'];
    if (typeof idempotencyKey !== 'string' || !req.headers.authorization?.startsWith('Bearer ')) {
      return [400, { error: 'An API key and an Idempotency-Key are required' }];
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    // The same key returns the payment it created the first time.
    if (!payments.has(idempotencyKey)) {
      const paymentId = \`pay_\${randomUUID().slice(0, 8)}\`;
      const checkoutUrl = \`http://localhost:\${port}/checkout/\${paymentId}\`;
      payments.set(idempotencyKey, { id: paymentId, ...JSON.parse(body), status: 'requires_payment', checkoutUrl });
    }
    return [200, payments.get(idempotencyKey)];
  }

  if (req.method === 'POST' &amp;&amp; first === 'checkout') {
    const payment = [...payments.values()].find((p) =&gt; p.id === id);
    if (!payment) {
      return [404, { error: 'No such payment' }];
    }
    payment.status = url.searchParams.get('outcome') === 'failed' ? 'failed' : 'succeeded';
    const eventId = \`evt_\${randomUUID().replaceAll('-', '').slice(0, 16)}\`;
    const body = JSON.stringify({ type: \`payment.\${payment.status}\`, timestamp: new Date().toISOString(), data: payment });
    events.set(eventId, body);
    return [200, { event: eventId, type: \`payment.\${payment.status}\`, delivered: await deliver(eventId, body) }];
  }

  if (req.method === 'POST' &amp;&amp; first === 'events' &amp;&amp; action === 'resend') {
    const body = events.get(id);
    return body ? [200, { event: id, delivered: await deliver(id, body) }] : [404, { error: 'No such event' }];
  }
  return [404, { error: 'Not found' }];
}

createServer((req, res) =&gt; {
  handle(req, res).then(
    ([status, body]) =&gt; res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body)),
    (error) =&gt; res.writeHead(500).end(String(error)),
  );
}).listen(port, () =&gt; console.log(\`Fake payment provider on http://localhost:\${port}\`));</code></pre>
<p>Node.js runs the TypeScript file directly (22.18 or later). <code>--env-file</code> gives it the shop's secret. The script lives outside <code>src/</code>, so <code>nest build</code> leaves it out:</p>
<pre data-lang="bash"><code>$ node --env-file=.env scripts/fake-payments-provider.ts
Fake payment provider on http://localhost:4000</code></pre>
<p>Start the shop in another terminal, with <code>npm run start</code>. At startup, the outbox's store creates its schema:</p>
<pre data-lang="bash"><code>LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>As in the e-commerce tutorial, sign in as Ada and Sam (Sam is staff), add a keyboard to the catalog, and check out two of them (tokens and bodies are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ SAM="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/products -H "$SAM" --json '{"name":"Mechanical keyboard","description":"Hot-swappable switches","price":12900,"stock":5}'
{"id":"dd947855-c8cd-4321-bec7-eb66d8f5f9c2","name":"Mechanical keyboard",...,"stock":5,...}
$ curl -X PUT localhost:3000/cart/items/dd947855-c8cd-4321-bec7-eb66d8f5f9c2 -H "$ADA" --json '{"quantity":2}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34","userId":"884ebd52-aec8-4eec-b7db-6a3bb7623f36","status":"placed","total":25800,"paymentId":null,"createdAt":"2026-11-19T22:38:15.908Z","items":[...]}</code></pre>
<p>Ask for the payment. A second call, such as a retry after a timeout, gets the same payment, because the provider got the same idempotency key. Staff can't ship the order yet, since it isn't paid:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/payment -H "$ADA"
{"paymentId":"pay_27a152e7","checkoutUrl":"http://localhost:4000/checkout/pay_27a152e7"}
$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/payment -H "$ADA"
{"paymentId":"pay_27a152e7","checkoutUrl":"http://localhost:4000/checkout/pay_27a152e7"}
$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/ship -H "$SAM"
{"message":"Order is placed","error":"Conflict","statusCode":409}</code></pre>
<p>The customer pays on the provider's page. The fake provider answers with the event it sent, and the status the shop answered it with. The order is paid, so staff can ship it, and the confirmation went out after the commit:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:4000/checkout/pay_27a152e7
{"event":"evt_a194bac0079a448a","type":"payment.succeeded","delivered":200}
$ curl localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34 -H "$ADA"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34",...,"status":"paid","total":25800,"paymentId":"pay_27a152e7",...}
$ curl -X POST localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34/ship -H "$SAM"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34",...,"status":"shipped","total":25800,"paymentId":"pay_27a152e7",...}</code></pre>
<p>The application's log shows the confirmation going out:</p>
<pre data-lang="bash"><code>LOG [OrderPaidHandler] Order 2145ea60-1156-47f1-b304-ffaa33582c34 paid (25800 cents): sending the confirmation</code></pre>
<p>The provider delivers the event again: the shop answers <code>200</code>, and nothing changes. A request signed with anything but the secret is a <code>401</code>:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:4000/events/evt_a194bac0079a448a/resend
{"event":"evt_a194bac0079a448a","delivered":200}
$ curl localhost:3000/orders/2145ea60-1156-47f1-b304-ffaa33582c34 -H "$ADA"
{"id":"2145ea60-1156-47f1-b304-ffaa33582c34",...,"status":"shipped",...}
$ curl -i localhost:3000/webhooks/payments -H 'webhook-id: evt_forged' -H "webhook-timestamp: $(date +%s)" -H 'webhook-signature: v1,Zm9yZ2Vk' \\
    --json '{"type":"payment.succeeded","timestamp":"2026-11-19T22:30:00.000Z","data":{"id":"pay_forged","amount":25800,...}}'
HTTP/1.1 401 Unauthorized
{"message":"Webhook signature verification failed","error":"Unauthorized","statusCode":401}</code></pre>
<p>A declined card cancels the order and puts its stock back: three keyboards were left after the first order, the second order took one, and the decline returned it. If the customer then tries again on the provider's page and the payment succeeds, the late <code>payment.succeeded</code> doesn't bring the order back, and the shop logs the refund it owes:</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/dd947855-c8cd-4321-bec7-eb66d8f5f9c2 -H "$ADA" --json '{"quantity":1}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"20b90e94-af9e-4d41-8bca-e3449dc13deb",...,"status":"placed","total":12900,...}
$ curl -X POST localhost:3000/orders/20b90e94-af9e-4d41-8bca-e3449dc13deb/payment -H "$ADA"
{"paymentId":"pay_07c5a5e9","checkoutUrl":"http://localhost:4000/checkout/pay_07c5a5e9"}
$ curl -X POST "localhost:4000/checkout/pay_07c5a5e9?outcome=failed"
{"event":"evt_464c1af968bd4fc8","type":"payment.failed","delivered":200}
$ curl localhost:3000/orders/20b90e94-af9e-4d41-8bca-e3449dc13deb -H "$ADA"
{"id":"20b90e94-af9e-4d41-8bca-e3449dc13deb",...,"status":"cancelled","total":12900,"paymentId":null,...}
$ curl localhost:3000/products/dd947855-c8cd-4321-bec7-eb66d8f5f9c2
{"id":"dd947855-c8cd-4321-bec7-eb66d8f5f9c2","name":"Mechanical keyboard",...,"stock":3,...}
$ curl -X POST localhost:4000/checkout/pay_07c5a5e9
{"event":"evt_95f96f70f1e1419c","type":"payment.succeeded","delivered":200}
$ curl localhost:3000/orders/20b90e94-af9e-4d41-8bca-e3449dc13deb -H "$ADA"
{"id":"20b90e94-af9e-4d41-8bca-e3449dc13deb",...,"status":"cancelled","total":12900,"paymentId":null,...}</code></pre>
<p>The log flags the late success for a refund, and the order stays cancelled:</p>
<pre data-lang="bash"><code>WARN [OrdersService] Payment pay_07c5a5e9 of 12900 for order 20b90e94-af9e-4d41-8bca-e3449dc13deb changed nothing (order cancelled, total 12900): refund it</code></pre>
<p>Stop the fake provider, and asking for a payment gets a <code>502</code> once the client's three attempts failed, with the reason in the log, not in the response:</p>
<pre data-lang="bash"><code>$ curl -X PUT localhost:3000/cart/items/dd947855-c8cd-4321-bec7-eb66d8f5f9c2 -H "$ADA" --json '{"quantity":1}'
$ curl -X POST localhost:3000/orders -H "$ADA"
{"id":"f43ba16e-fd3e-4f4e-ba12-bcff19c3c3bb",...,"status":"placed","total":12900,...}
$ curl -X POST localhost:3000/orders/f43ba16e-fd3e-4f4e-ba12-bcff19c3c3bb/payment -H "$ADA"
{"message":"Bad Gateway","statusCode":502}</code></pre>
<p>The log has the reason the client gave up:</p>
<pre data-lang="bash"><code>ERROR [HttpClient] POST http://localhost:4000/v1/payments failed: ECONNREFUSED; answering 502 Bad Gateway</code></pre>
<h2 id="test-it">Test it</h2>
<p>The tests play the provider: they sign each webhook with <code>signWebhook()</code> from <code>@nestjs/webhooks/testing</code>, which produces the body and headers a Standard Webhooks sender would, with the secret the application has. The provider's API is a stubbed <code>fetch</code>, so the tests check what the shop sends it, and the shop never reaches a network. As in the e-commerce tutorial, they run against a real PostgreSQL server through a pool, because two copies of an event and a customer's cancel only really race there. Add the payments settings to the environment the tests run with:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      // Never called: the tests stub fetch.
      PAYMENTS_API_URL: 'https://payments.invalid',
      PAYMENTS_API_KEY: 'test-only-key',
      PAYMENTS_WEBHOOK_SECRET: 'whsec_dGVzdC1vbmx5LXdlYmhvb2stc2VjcmV0LTMyLWJ5dGVz',
      // The tests run the outbox relay themselves.
      OUTBOX_RELAY: 'off',
    },
  },
});</code></pre>
<p>The tests cover the idempotency key, the provider being down, signed and forged webhooks, duplicates on two instances, wrong amounts, and a payment racing a cancel:</p>
<pre data-lang='typescript title="test/payments.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { OutboxRelay } from '@nestjs/outbox';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { signWebhook } from '@nestjs/webhooks/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { orders, products, users } from '../src/database/schema.js';
import { OrderPaidHandler } from '../src/orders/order-paid.handler.js';
import { OrdersService } from '../src/orders/orders.service.js';
import type { PaymentEvent } from '../src/payments/payment.js';

// A real PostgreSQL with a pool, so a redelivery and a cancel really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Payments (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  // The provider's API: every call the shop makes to it lands here.
  const fetch = vi.fn&lt;typeof globalThis.fetch&gt;();
  let app: NestNodeApplication;
  let other: NestNodeApplication; // a second instance of the API, on a pool of its own
  let relay: OutboxRelay;

  async function createApp(database: NodePgDatabase) {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(database) // the outbox's store runs on it too
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    return moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter(), { rawBody: true }).init();
  }

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, products, refresh_tokens CASCADE\`);
    vi.stubGlobal('fetch', fetch);
    app = await createApp(db);
    other = await createApp(drizzle({ client: new Pool({ connectionString: url, max: 10 }) }));
    relay = app.get(OutboxRelay);
  });

  afterAll(async () =&gt; {
    vi.unstubAllGlobals();
    await other.close();
    await app.close(); // closes the pools too
  });

  let clients = 0;

  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      remoteAddress: \`10.0.1.\${++clients}\`,
    });
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  /** A placed order for 2 of a product with 5 in stock. */
  async function placeOrder() {
    const [product] = await db.insert(products).values({ name: 'Keycaps', description: '', price: 9900, stock: 5 }).returning();
    const headers = await signUp(\`buyer-\${crypto.randomUUID()}@example.com\`);
    await app.inject({ method: 'PUT', url: \`/cart/items/\${product.id}\`, headers, payload: { quantity: 2 } });
    const order = (await app.inject({ method: 'POST', url: '/orders', headers })).json&lt;{ id: string; total: number }&gt;();
    return { ...order, productId: product.id, headers };
  }

  /** The request the provider sends: Standard Webhooks, signed with the shared secret. */
  function event(type: PaymentEvent['type'], order: { id: string; total: number }, secret = process.env.PAYMENTS_WEBHOOK_SECRET!) {
    const data = {
      id: \`pay_\${order.id.slice(0, 8)}\`,
      amount: order.total,
      currency: 'usd',
      reference: order.id,
      status: type === 'payment.succeeded' ? 'succeeded' : 'failed',
      checkoutUrl: 'https://payments.invalid/checkout',
    };
    return signWebhook({ scheme: 'standard', secret, payload: { type, timestamp: new Date().toISOString(), data } });
  }

  const deliver = ({ headers, body }: { headers: Record&lt;string, string&gt;; body: string }, to = app) =&gt;
    to.inject({ method: 'POST', url: '/webhooks/payments', headers, payload: body });

  const statusOf = async (id: string) =&gt;
    (await db.select({ status: orders.status }).from(orders).where(eq(orders.id, id)))[0].status;
  const stockOf = async (id: string) =&gt;
    (await db.select({ stock: products.stock }).from(products).where(eq(products.id, id)))[0].stock;

  it('creates the payment with the order id as the idempotency key, retries included', async () =&gt; {
    const order = await placeOrder();
    const payment = { id: 'pay_1', checkoutUrl: 'https://payments.invalid/checkout/pay_1' };
    fetch
      .mockReset()
      .mockResolvedValueOnce(new Response(null, { status: 503 })) // the provider hiccups: retried
      .mockResolvedValueOnce(Response.json(payment))
      .mockResolvedValueOnce(Response.json(payment));

    const first = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/payment\`, headers: order.headers });
    const second = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/payment\`, headers: order.headers });

    expect(first.json()).toEqual({ paymentId: 'pay_1', checkoutUrl: payment.checkoutUrl });
    expect(second.json()).toEqual(first.json());
    expect(fetch).toHaveBeenCalledTimes(3);
    for (const [input, init] of fetch.mock.calls) {
      expect(String(input)).toBe('https://payments.invalid/v1/payments');
      expect(new Headers(init?.headers).get('idempotency-key')).toBe(order.id);
      expect(JSON.parse(String(init?.body))).toEqual({ amount: order.total, currency: 'usd', reference: order.id });
    }
  });

  it('answers 502 when the provider is down', async () =&gt; {
    const order = await placeOrder();
    fetch.mockReset().mockRejectedValue(new TypeError('fetch failed'));

    const res = await app.inject({ method: 'POST', url: \`/orders/\${order.id}/payment\`, headers: order.headers });

    expect(res.statusCode).toBe(502);
  });

  it('marks the order paid when a signed payment.succeeded arrives', async () =&gt; {
    const order = await placeOrder();
    const confirm = vi.spyOn(app.get(OrderPaidHandler), 'confirm');

    const res = await deliver(event('payment.succeeded', order));

    expect(res.statusCode).toBe(200);
    expect(await statusOf(order.id)).toBe('paid');
    await relay.runOnce(); // order.paid goes out after the commit
    expect(confirm).toHaveBeenCalledWith(expect.objectContaining({ orderId: order.id }), expect.anything());
  });

  it('rejects a webhook that the provider did not sign', async () =&gt; {
    const order = await placeOrder();

    const res = await deliver(event('payment.succeeded', order, 'whsec_c29tZW9uZS1lbHNlcy1zZWNyZXQtb2YtMzItYnl0ZXM='));

    expect(res.statusCode).toBe(401);
    expect(await statusOf(order.id)).toBe('placed');
  });

  it('processes an event once, even when two instances receive it at the same time', async () =&gt; {
    const order = await placeOrder();
    const confirm = vi.spyOn(app.get(OrderPaidHandler), 'confirm').mockClear();
    const markPaid = [app, other].map((instance) =&gt; vi.spyOn(instance.get(OrdersService), 'markPaid'));
    const paid = event('payment.succeeded', order);

    const results = await Promise.all([deliver(paid, app), deliver(paid, other)]);

    expect(results.map((res) =&gt; res.statusCode)).toEqual([200, 200]);
    expect(await statusOf(order.id)).toBe('paid');
    // The inbox record, in the order's transaction, stopped the other copy.
    expect(markPaid[0].mock.calls.length + markPaid[1].mock.calls.length).toBe(1);
    await relay.runOnce();
    expect(confirm).toHaveBeenCalledTimes(1);
  });

  it('pays nothing for the wrong amount, or for a payment that is not for an order', async () =&gt; {
    const order = await placeOrder();

    const wrongAmount = await deliver(event('payment.succeeded', { ...order, total: order.total - 1 }));
    const notAnOrder = await deliver(event('payment.succeeded', { ...order, id: 'invoice-2041' }));

    expect([wrongAmount.statusCode, notAnOrder.statusCode]).toEqual([200, 200]);
    expect(await statusOf(order.id)).toBe('placed');
  });

  it('never brings a cancelled order back', async () =&gt; {
    const order = await placeOrder();
    await app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers: order.headers });

    const res = await deliver(event('payment.succeeded', order));

    expect(res.statusCode).toBe(200); // a retry couldn't change anything: no point in one
    expect(await statusOf(order.id)).toBe('cancelled');
    expect(await stockOf(order.productId)).toBe(5);
  });

  it('cancels the order and puts its stock back when the payment fails', async () =&gt; {
    const order = await placeOrder();
    expect(await stockOf(order.productId)).toBe(3);

    await deliver(event('payment.failed', order));

    expect(await statusOf(order.id)).toBe('cancelled');
    expect(await stockOf(order.productId)).toBe(5);
  });

  it('lets a payment or a cancel win, never both', async () =&gt; {
    const order = await placeOrder();

    await Promise.all([
      deliver(event('payment.succeeded', order)),
      app.inject({ method: 'POST', url: \`/orders/\${order.id}/cancel\`, headers: order.headers }),
    ]);

    const status = await statusOf(order.id);
    expect(['paid', 'cancelled']).toContain(status);
    expect(await stockOf(order.productId)).toBe(status === 'paid' ? 3 : 5);
  });
});</code></pre>
<ul>
<li><strong>Every event gets a new id.</strong> <code>signWebhook()</code> generates one per call. The inbox lives in <code>nest_outbox</code>, which <code>TRUNCATE</code> of the shop's tables doesn't empty, so a fixed id would pass on the first run, and be skipped as a duplicate on every run after.</li>
<li><strong>The 401 comes from the signature check.</strong> The same request with the right secret gets a <code>200</code> in the test before it, so the route isn't refusing for want of a token.</li>
<li><strong>The relay runs when the test says so.</strong> With <code>OUTBOX_RELAY=off</code>, <code>relay.runOnce()</code> delivers the committed <code>order.paid</code> messages, and the spy counts the handler's calls.</li>
<li><strong>Two instances of the API</strong> receive the same signed request at the same moment, each on its own pool, as two pods behind a load balancer would. One records the id and pays the order; the other's inbox insert waits for that transaction, then finds the id, and <code>markPaid()</code> runs once in all.</li>
<li><strong>The provider's API answers 503 once.</strong> The client retries the <code>POST</code>, with the same idempotency key, and the customer gets the payment: three calls to the provider for two requests, every one with the order's id as its key.</li>
</ul>
<p>Run them with the e-commerce tutorial's, one file after the other, since they truncate the same tables:</p>
<pre data-lang="bash"><code>$ TEST_DATABASE_URL=postgres://postgres:shop@localhost:5432/shop_test npm run test:e2e -- --no-file-parallelism

 Test Files  3 passed (3)
      Tests  18 passed (18)</code></pre>
<p>Remove <code>eq(orders.status, 'placed')</code> from <code>markPaid()</code>, and "never brings a cancelled order back" and "lets a payment or a cancel win, never both" fail: the late payment resurrects the cancelled order, with its stock still returned. Call <code>markPaid()</code> directly instead of through <code>processInTransaction()</code>, and the two-instance test fails: both instances run it.</p>
<h2 id="switch-to-a-real-provider">Switch to a real provider</h2>
<p>What this tutorial simulates, and what a real provider changes:</p>
<ul>
<li><strong>The API.</strong> Replace <code>PaymentsClient.createPayment()</code> with your provider's create-payment call (or its SDK), and keep the order's id as its idempotency key. Providers keep keys for a limited time, and some refuse a key reused with different parameters: check what yours does. Run it against the provider's test mode, with its test keys, before live keys.</li>
<li><strong>The webhooks.</strong> For a provider that follows Standard Webhooks, the receiver stays as it is: only the secret, and the payload type and its event names, change. Stripe signs with its own scheme, which the same module verifies with <code>scheme: 'stripe'</code> and no <code>header</code>; the event's id is then the payload's <code>id</code> (see <a href="#/http/webhooks#receive-the-carriers-stripe-like-webhooks">Receive the carrier's Stripe-like webhooks</a>). Map the provider's events to <code>markPaid()</code> and <code>cancelUnpaid()</code> in the controller.</li>
<li><strong>The URL.</strong> Register <code>https://&lt;your API&gt;/webhooks/payments</code> in the provider's dashboard. On your machine, the provider's command-line tool or a tunnel forwards its webhooks to <code>localhost</code>.</li>
</ul>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the e-commerce tutorial's <a href="#/tutorials/ecommerce-backend#production-checklist">checklist</a> applies. For payments in particular:</p>
<ul>
<li><strong>Trust only the webhook.</strong> The browser returning from the provider's page proves nothing: anyone can open that URL. The order is paid when the signed <code>payment.succeeded</code> arrives, and the success page reads the order's status.</li>
<li><strong>Keep <code>rawBody: true</code>, and keep the secret in your platform's secret store.</strong> While the provider rotates the secret, give the receiver both, as an array in its <code>secret</code> option: every one is tried.</li>
<li><strong>Refund what changed nothing.</strong> A payment for a cancelled order is logged with <code>refund it</code>. Alert on that warning, or refund from the handler through the provider's API, keyed by the payment's id.</li>
<li><strong>Expire unpaid orders.</strong> A placed order holds its stock until it's paid or cancelled. Cancel the ones left unpaid for, say, an hour, from a <a href="#/application/task-scheduling#declarative-cron-jobs">cron job</a> that runs <code>cancelUnpaid()</code> for each, under a <a href="#/reliability/locks">lock</a> so one instance runs it.</li>
<li><strong>Apply the outbox's migrations before a deploy</strong>, with <code>npx @nestjs/outbox migrate</code>, next to <code>npx drizzle-kit migrate</code>. With <code>NODE_ENV=production</code>, the store doesn't migrate at startup.</li>
<li><strong>Prune the inbox</strong> with <code>OutboxInbox.prune()</code> from a cron job, on a window longer than the provider's retry schedule (Stripe retries for three days). A redelivery that arrives after its id was pruned runs the handler again, and only the conditional update stops it.</li>
<li><strong>Keep the handler short.</strong> The provider waits for the answer, and times out. Anything slow belongs in an outbox handler, after the commit.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. Then see the provider in your traces: <a href="#/observability/overview">NestJS Observe</a> records each request with a trace of its spans, and the call to the provider's API shows up in it as an outbound request under the method that made it, so a slow provider shows up in the trace of <code>POST /orders/:id/payment</code> (see <a href="#/observability/dashboard#queries-outbound-calls-and-captured-requests">Queries, outbound calls, and captured requests</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Refund paid orders, and cancel them with a refund: another call in <code>PaymentsClient</code>, with the payment's id in its idempotency key, and a <code>payment.refunded</code> event in the controller.</li>
<li>Send the confirmation email for real, from the <code>order.paid</code> handler: <a href="#/application/mail">Mail</a>.</li>
<li>Tell partners when an order is paid, with signed webhooks of your own: <a href="#/http/webhooks#send-ordershipped-and-ordercancelled-after-the-commit">Webhooks</a>.</li>
<li>Make other endpoints safe to retry with idempotency keys: <a href="#/reliability/idempotency">Idempotency keys</a>.</li>
<li>Watch the payment flow in production, request by request: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`
})
