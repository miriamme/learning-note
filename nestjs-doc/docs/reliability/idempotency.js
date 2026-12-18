registerDocument("/reliability/idempotency", {
  ko: `<p><code>@nestjs/idempotency</code>은 경로, GraphQL mutations 및 메시지 핸들러를 재발행에 안전하게 만듭니다. 각 <code>Idempotency-Key</code>는 핸들러를 한 번 실행하고, retries는 그 결과를 얻습니다.</p>
<p>고양이 음식과 공급을위한 온라인 상점의 고객은 차갑고 고양이가 찢어지며, 기차에 전화하는 상점의 모바일 앱에서 지불합니다. 앱은 <code>POST /orders/ord_1001/pay</code>을 보냅니다. 서버는 지불 프로바이더를 통해 카드를 청구하지만 응답은 전화에 도달하지 않습니다. 앱은 분실된 응답에서 분실한 요청을 알려지지 않습니다. 보호 없이, 재기는 2가지의 방법으로 틀린 간다:</p>
<ul>
<li>그것은 첫번째 요청이 완료된 후에 도착합니다. 순서는 이미 <code>paid</code>입니다, 그래서 고객은 그것을 통해서 갔다 지불을 위한 과실을 얻습니다.</li>
<li>첫 번째 요청이 여전히 지불 프로바이더를 기다리고있는 동안 도착합니다. 두 요청은 "순수는 여전히 종료됩니다?"확인을 통과하고 카드는 두 번 청구됩니다.</li>
</ul>
<p>idempotency 열쇠는 둘 다 고쳤습니다. 클라이언트는 각 지불 시도에 대한 독특한 키를 생성하고 모든 재try와 <code>Idempotency-Key</code> 헤더에 보냅니다. 서버는 키 당 한 번 핸들러를 실행하고 결과 저장하고 그 결과와 모든 재시동을 응답합니다. <code>@nestjs/idempotency</code>는 HTTP 경로, GraphQL mutations 및 microservice 핸들러를 하나의 데코레이터, <code>@Idempotent()</code>로 구현합니다. HTTP 동작은 IETF <code>Idempotency-Key</code> 헤더 초안을 따릅니다. <a href="https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/">↗ Idempotency-Key header draft</a></p>
<p>이 튜토리얼에서는, 당신은 지불 엔드 포인트 idempotent를 만들 수 있으며, 안전하게 재량에 모바일 애플리케이션을 가르치고, 저장 영수증을 암호화하고, GraphQL 의문을 보호하고, 배송 서비스 소비 <code>order.paid</code> 이벤트를 deduplicate합니다.</p>
<h2 id="prerequisites">사전 준비</h2>
<p>이 튜토리얼은 이미 가지고있는 상점의 주문 API에서 시작 :</p>
<ul>
<li><code>OrdersService</code> 및 <code>OrdersController</code>와 <code>OrdersModule</code>. <code>Order</code>에는 <code>id</code>, <code>userId</code>, <code>items</code>, <code>total</code> 인센트, <code>'pending'</code>, <code>'paid'</code>, <code>'shipped'</code> 또는 <code>'refunded'</code>의 <code>status</code>가 있습니다.</li>
<li>결제 프로바이더의 SDK를 감싸는 <code>PaymentProviderClient</code>. 카드가 쇠퇴될 때 402 <code>HttpException</code>을 던지고, 프로바이더가 내려질 때 <code>ServiceUnavailableException</code> (503)를 던졌습니다.</li>
<li>곰기 토큰을 검증하고 <code>req.user</code> (<a href="#/security/authentication#issue-tokens-to-the-mobile-app">Authentication</a> 참조)를 설정하는 <code>AuthGuard</code>, <code>@CurrentUser()</code> 매개 변수 데코레이터를 읽습니다.</li>
<li>글로벌 <code>ValidationPipe</code>, 그리고 <code>SHIPPING_SERVICE</code>로 등록된 배송 서비스용 TCP 클라이언트.</li>
<li>PostgreSQL의 데이터, <a href="#/data/drizzle">Drizzle</a>을 통해, <code>@nestjs/drizzle</code>에 등록 된 데이터베이스와 (드라이 즐보기). TypeORM을 사용하여? TypeORM 저장소의 키는 TypeORM 저장소와 함께 종료합니다. <a href="#/reliability/idempotency#store-keys-in-postgresql">↗ Store keys in PostgreSQL</a></li>
</ul>
<p>이것은 우리가 보호하기 위해 필요한 방법입니다:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async pay(orderId: string, user: User, dto: PayOrderDto): Promise&lt;PaymentReceipt&gt; {
  const order = this.ordersRepository.findOwned(orderId, user.id);
  if (order.status !== 'pending') {
    throw new ConflictException(\`Order \${order.id} is already \${order.status}\`);
  }
  const charge = await this.paymentProviderClient.charge({
    amount: order.total,
    paymentMethod: dto.paymentMethod,
    reference: order.id,
  });
  this.ordersRepository.markPaid(order.id);
  this.shipping.emit('order.paid', {
    eventId: \`order-paid:\${order.id}\`,
    orderId: order.id,
  });

  return {
    orderId: order.id,
    receiptId: charge.id,
    amount: charge.amount,
    cardLast4: charge.cardLast4,
    paidAt: charge.createdAt,
  };
}</code></pre>
<p>상태 체크는 자체에 두 배 책임을 멈추지 않을 수 없습니다: 둘 다 함께 도착하는 2개의 요구는 <code>markPaid()</code>를 1개의 도달하기 전에 <code>pending</code>를 볼 수 있습니다.</p>
<p>패키지 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/idempotency</code></pre>
<h2 id="make-the-payment-endpoint-idempotent">지불 엔드 포인트 idempotent</h2>
<p><code>IdempotencyModule</code>을 한번 등록하면 루트 모듈에서:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import type { User } from './orders/order.js';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    IdempotencyModule.forRoot({
      // Runs after guards, so req.user is set. Keys never collide across users.
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
})
export class AppModule {}</code></pre>
<p>모듈은 글로벌입니다. <code>@Idempotent()</code>로 표시되지 않는 핸들러에 대해 아무것도하지 않는 한 하나의 앱 전체 인터셉터를 등록하므로 다른 경로가 동작하지 않습니다.</p>
<p><code>scope</code>은 모든 사용자의 키가 자신의 네임스페이스를 제공합니다. 이외, 모든 클라이언트는 하나의 네임스페이스를 공유하고, 하나의 사용자의 선택이 다른 사용자의 영수증을 재생할 수 있는 열쇠입니다. 그것으로, 앨리스와 밥은 다른 사람의 결과를 본지 없이 <code>Idempotency-Key: 1</code>를 둘 수 있습니다. 가드가 가로되서 <code>req.user</code>는 이미 <code>scope</code>가 실행될 때 설정되고, 비공식적인 요청은 키를 사용할 수 있기 전에 거부됩니다. 서명된 사용자가 <code>@Idempotent()</code> 핸들러를 <code>scope</code>이 없는 경우, 모듈은 경고를 기록합니다. 공유된 네임스페이스가 프로바이더의 이벤트 ids가 키워진 webhook과 같은 deliberate가 <code>scope: false</code>를 설정한다.</p>
<p>이제 핸들러를 표시하십시오:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { Idempotent } from '@nestjs/idempotency';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { PayOrderDto } from './dto/pay-order.dto.js';
import type { User } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
@UseGuards(AuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':id/pay')
  @Idempotent({ required: true })
  pay(
    @Param('id') id: string,
    @Body() dto: PayOrderDto,
    @CurrentUser() user: User,
  ) {
    return this.ordersService.pay(id, user, dto);
  }
}</code></pre>
<p><code>required: true</code>는 핸들러가 실행하기 전에 400 <code>IDEMPOTENCY_KEY_REQUIRED</code> 오류가 있는 키 없이 요청을 거부합니다. 키가없는 지불은 안전하게 회복되지 않을 수 있으므로 카드가 비보호를 청구하는 것보다 더 나은 것입니다.</p>
<p>중요한 것을 수행하는 요청에 대해 다음과 같습니다.</p>
<ol>
<li>인터셉터는 요청의 지문을 준수합니다. SHA-256 hash 범위, 방법, URL (주문 ID 포함) 및 객체 키 정렬과 함께 신체.</li>
<li>그것은 원자로가 기록 키 <code>&lt;scope&gt;:&lt;key&gt;</code>에 잠금을 가지고, 예를 들어 <code>usr_alice:5e0f6d0e-…</code>. 이미 존재하는 경우 핸들러가 실행되지 않습니다 (아래 표 참조). 핸들러가 실행되는 동안, 인터셉터는 잠금을 갱신 유지, 그래서 느린 핸들러는 재스트에 그것을 잃지 않습니다.</li>
<li>핸들러가 실행됩니다. 완료되면 잠금은 응답을 보유 완료 된 레코드가됩니다 : 상태 코드, 몸, 짧은 허용 목록 (<code>Location</code>, <code>Content-Type</code>, <code>Content-Language</code>, <code>Content-Location</code>, <code>ETag</code> 및 <code>Last-Modified</code>)의 헤더 또는 미들웨어가 설정하면됩니다. 그들은 저장된 몸을 설명, 그래서 다른 <code>Accept-Language</code>로 보내지는 재스트는 여전히 저장된 몸의 <code>Content-Language</code>를 가져옵니다. 쿠키, CORS 및 속도 제한 헤더는 원래 요청에 속하며 재생되지 않습니다.</li>
</ol>
<p>같은 키와 함께 나중에 요청은 이러한 답변 중 하나를 가져옵니다.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Response</th>
</tr>
</thead>
<tbody><tr>
<td>첫 번째 요청이 여전히 실행됩니다.</td>
<td><code>Retry-After</code> 헤더와 409 <code>IDEMPOTENCY_KEY_IN_USE</code></td>
</tr>
<tr>
<td>첫 번째 요청을 완료했습니다.</td>
<td>저장 상태와 몸, 플러스 <code>Idempotent-Replayed: true</code>. 핸들러가 실행되지 않습니다.</td>
</tr>
<tr>
<td>동일한 키, 하지만 다른 신체 또는 URL</td>
<td>422 <code>IDEMPOTENCY_KEY_REUSED</code></td>
</tr>
</tbody></table>
<p>오류도 저장 될 수 있습니다. Tune TTLs 및 실패 처리 커버 어느 것. <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">↗ Tune TTLs and failure handling</a></p>
<p>인터셉터가 글로벌이기 때문에, 컨트롤러와 핸들러의 상호적인 역할을 합니다. 저장된 몸은 serializers와 다른 interceptors ran 후에 클라이언트가, 받은 무슨을 정확하게 하고, 재생은 그들 전부를 건너 뛰습니다. 파이프는 내부에서 실행되므로 <code>ValidationPipe</code> 400은 다른 클라이언트 오류와 같이 저장됩니다. 다른 글로벌 인터셉터는 생산 체크리스트가 설명하는 것과 같은 다른 문제입니다.</p>
<p>PostgreSQL에서 키를 저장하기까지, 메모리에서 라이브 기록, 기본 <code>InMemoryIdempotencyStore</code>. 개발에서 단일 인스턴스에 대해 괜찮지만 API의 모든 인스턴스는 자체 레코드를 가지고 있으며 다시 시작에 손실됩니다. <code>NODE_ENV</code>가 <code>production</code>일 때 앱이 이 방법을 시작하게 되며, 저장을 등록하는 방법을 알려줍니다. <a href="#/reliability/idempotency#store-keys-in-postgresql">↗ store keys in PostgreSQL</a></p>
<h2 id="send-keys-from-the-mobile-app">모바일 앱에서 키를 전송합니다.</h2>
<p>서버는 클라이언트가 일관적으로 보내는 것을 deduplicate 할 수 있습니다. 앱은 다음과 같이 두 가지 규칙:</p>
<ul>
<li>고객의 탭이 지불되면 요청당 한 번에 키를 생성합니다. 그 지불의 모든 재량은 앱이 죽고 재시작 한 후 동일한 키를 보내므로 키는 폐기 지불으로 저장됩니다.</li>
<li>그것은 쇠퇴 후에 다른 카드를 선택과 같은 고객에 의해 새로운 결정만을 위한 새로운 열쇠를 창조합니다. 다른 몸을 가진 오래된 열쇠를 보내는 것은 422입니다.</li>
</ul>
<pre data-lang='typescript title="mobile/pay-order.ts"'><code>export interface Receipt {
  orderId: string;
  receiptId: string;
  amount: number;
  cardLast4: string;
  paidAt: string;
}

export interface PendingPayment {
  orderId: string;
  paymentMethod: string;
  idempotencyKey: string;
}

export class PaymentError extends Error {
  constructor(
    readonly status: number,
    readonly body: { code?: string; message?: string },
  ) {
    super(body.message ?? \`Payment failed with status \${status}\`);
  }
}

// Call when the customer taps "Pay", and save the result with the order
// (for example in AsyncStorage). Retries, even after an app restart, reuse it.
export function startPayment(orderId: string, paymentMethod: string): PendingPayment {
  return { orderId, paymentMethod, idempotencyKey: crypto.randomUUID() };
}

export async function payOrder(
  apiUrl: string,
  token: string,
  payment: PendingPayment,
  maxAttempts = 5,
): Promise&lt;Receipt&gt; {
  for (let attempt = 1; ; attempt++) {
    const backoff = 250 * 2 ** (attempt - 1);
    let res: Response;
    try {
      res = await fetch(\`\${apiUrl}/orders/\${payment.orderId}/pay\`, {
        method: 'POST',
        headers: {
          Authorization: \`Bearer \${token}\`,
          'Content-Type': 'application/json',
          'Idempotency-Key': payment.idempotencyKey,
        },
        body: JSON.stringify({ paymentMethod: payment.paymentMethod }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch (err) {
      // No response: the card may or may not have been charged. Same key, try again.
      if (attempt &gt;= maxAttempts) {
        throw err;
      }
      await sleep(backoff);
      continue;
    }
    if (res.ok) {
      return res.json(); // the first result, even if Idempotent-Replayed: true
    }
    const body = await res.json().catch(() =&gt; ({})); // a proxy's 502 page isn't JSON
    const retryable =
      res.status &gt;= 500 || // the server released the key
      res.status === 429 ||
      body.code === 'IDEMPOTENCY_KEY_IN_USE'; // the first attempt is still running
    if (!retryable || attempt &gt;= maxAttempts) {
      throw new PaymentError(res.status, body);
    }
    const retryAfter = Number(res.headers.get('Retry-After'));
    await sleep(retryAfter &gt; 0 ? retryAfter * 1000 : backoff);
  }
}

const sleep = (ms: number) =&gt; new Promise((resolve) =&gt; setTimeout(resolve, ms));</code></pre>
<p><code>crypto.randomUUID()</code>은 브라우저와 Node.js에서 사용할 수 있습니다. React Native에서는 <code>expo-crypto</code>에서 <code>randomUUID()</code>와 같은 UUID 라이브러리를 사용합니다.</p>
<p>이 앱은 응답을 얻을 수 있으며, 그들이 재부담을 의미하는 것 :</p>
<table>
<thead>
<tr>
<th>Response</th>
<th>이름 *</th>
<th>동일한 키와 재량?</th>
</tr>
</thead>
<tbody><tr>
<td>응답 (network 오류, timeout)</td>
<td>카드가 나올 수 없습니다</td>
<td>예</td>
</tr>
<tr>
<td>2xx</td>
<td>Done. <code>Idempotent-Replayed: true</code>로, 첫 번째 시도의 결과입니다.</td>
<td>아니오, 영수증을 보여줍니다.</td>
</tr>
<tr>
<td>코드 <code>IDEMPOTENCY_KEY_IN_USE</code>과 409</td>
<td>첫 번째 시도는 여전히 실행됩니다.</td>
<td><code>Retry-After</code> 초 후 예</td>
</tr>
<tr>
<td>5xx</td>
<td>시도가 실패하고 서버는 열쇠를 풀어 놓았습니다</td>
<td>예, 백오프와</td>
</tr>
<tr>
<td>429</td>
<td>핸들러 랜 앞에 제한되는 비율</td>
<td><code>Retry-After</code> 초 후 예</td>
</tr>
<tr>
<td>422 <code>IDEMPOTENCY_KEY_REUSED</code></td>
<td>버그: 키는 다른 요청에 재사용되었다</td>
<td>아니요</td>
</tr>
<tr>
<td>다른 4xx: 400, 402 (직렬로 세워진), 404, 409 (직접된)</td>
<td>최종. 이 키와 모든 재시동은 동일한 대답을 가져옵니다.</td>
<td>아니. 오류를 표시; 새로운 시도는 새로운 열쇠를 가져옵니다</td>
</tr>
</tbody></table>
<p><code>code</code>을 확인, 그냥 상태. A 409는 또한 순서가 이미 지불된다는 것을 의미 할 수 있으며, 그 하나는 최종입니다.</p>
<h2 id="store-keys-in-postgresql">PostgreSQL의 Store 키</h2>
<p>in-memory 저장소는 생산에 충분하지 않습니다. 프로세스가 중지될 때마다, 모든 배포 또는 대체 컨테이너에 대한, 그 기록은 나중에 다시 지불을 실행하는 재시동합니다. API가 하나 이상의 인스턴스에서 실행되면 다른 인스턴스에 착륙하는 재시동은 기록을 찾을 수 없으며 두 개의 인스턴스는 잠금을 두 번 취할 수 있습니다. 레코드는 "가 존재하지 않는 경우"를 생성 할 수 있는 공유 저장소가 필요합니다.</p>
<p><code>@nestjs/idempotency</code>은 배송하지 않습니다. 그것은 계약, <code>IdempotencyStore</code> 인터페이스를 정의하고, 당신은 데이터베이스 또는 Redis 클라이언트와 함께 귀하의 애플리케이션의 프로바이더에서 구현. 인터페이스에는 4 가지 방법이 있습니다. 각 하나는 기록 키와 소유자를 먼저 가지고, 그리고 기간은 전체 밀리 초에 도착:</p>
<ul>
<li><code>acquire(key, owner, fingerprint, lockTtl)</code>은 잠금을 생성하거나 기존의 기록을 반환합니다. 비행에서 또는 응답 완료. 그것은 원자이어야한다 : 무료 키에 대한 동시 통화의 수의, 정확히 하나의 승리 할 수 있다.</li>
<li><code>complete(key, owner, response, ttl)</code>는 <code>owner</code>가 여전히 그것을 보유하면 완료된 기록으로 잠금을 켭니다.</li>
<li><code>release(key, owner)</code>는 잠금을 삭제, <code>owner</code>가 여전히 그것을 보유하면, 그래서 재부는 핸들러를 다시 실행할 수 있습니다.</li>
<li>늘이십시오 (키, 소유자, <code>lockTtl</code>)는 자물쇠의 expiry를 지금 자물쇠로 재시동합니다, 소유자가 아직도 그것을 붙들면. 인터셉터는 핸들러가 실행되고 그 결과가 저장되는 동안마다 <code>lockTtl / 3</code>을 호출합니다.</li>
</ul>
<p><code>owner</code>은 각 시도에 대한 무작위 ID이며, 검술 토큰으로 알려져 있습니다. 시도가 잠금을 갱신 중지 (그는 예를 충돌, 말) 및 재 시도가 <code>lockTtl</code> 이후 수행, 이전 시도 <code>extend()</code>, <code>complete()</code> 또는 <code>release()</code>는 재부트의 기록을 과잉하지 않는 아무것도하지 않습니다. 그래서 "<code>owner</code>이 여전히 그것을 보유"는 쓰기와 같은 원자 작업에서 검사해야 합니다 : 별도의 읽기에서 체크 아웃, 테이크 오버는 사이에 슬립 할 수 있습니다.</p>
<p>두 번 저장하는 것을 보여줍니다 : 튜토리얼의 경로 인 Drizzle과 함께, 그리고 그 다음 섹션의 끝에 "TypeORM"과 같은 상점은 ORM이 TypeORM 인 애플리케이션에 대한 동일한 상점. 두 가지 중 하나를 가져 가라.</p>
<p>저장소는 PostgreSQL에서 데이터를 유지, Drizzle과, 그래서 레코드는 그것의 Drizzle 스키마에 테이블을 얻을:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import type { IdempotencyStoredPayload } from '@nestjs/idempotency';
import { bigint, index, json, pgTable, text } from 'drizzle-orm/pg-core';

/** One row per idempotency record: an in-flight lock, or a completed response. */
export const idempotencyKeys = pgTable(
  'idempotency_keys',
  {
    // SHA-256 of the record key: keys can be longer than an index entry allows.
    keyHash: text('key_hash').primaryKey(),
    key: text('key').notNull(),
    fingerprint: text('fingerprint').notNull(),
    // The attempt holding the lock; null once the record is completed.
    owner: text('owner'),
    // null while in flight. json, not jsonb: jsonb rejects "\\u0000" in strings.
    response: json('response').$type&lt;IdempotencyStoredPayload&gt;(),
    // Epoch milliseconds.
    expiresAt: bigint('expires_at', { mode: 'number' }).notNull(),
  },
  (table) =&gt; [index('idempotency_keys_expires_at_idx').on(table.expiresAt)],
);</code></pre>
<p>1 차적인 열쇠는 기록 열쇠의 SHA-256 해시입니다, 기록 열쇠 (범위, 클라이언트의 열쇠 및, GraphQL를 위해, 분야의 경로)는 PostgreSQL가 색인 입장에서 허용한 것보다 더 길 수 있습니다. 응답은 <code>jsonb</code>보다 <code>jsonb</code>보다는 <code>jsonb</code>이므로 문자열 내부의 <code>\\u0000</code>을 거부하고 응답 몸은 하나 포함 할 수 있습니다. drizzle-kit으로 마이그레이션을 생성하고 npx drizzle-킷으로 평소처럼 마이그레이션합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=idempotency</code></pre>
<pre data-lang='sql title="drizzle/0000_idempotency.sql"'><code>CREATE TABLE "idempotency_keys" (
	"key_hash" text PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"fingerprint" text NOT NULL,
	"owner" text,
	"response" json,
	"expires_at" bigint NOT NULL
);
--&gt; statement-breakpoint
CREATE INDEX "idempotency_keys_expires_at_idx" ON "idempotency_keys" USING btree ("expires_at");</code></pre>
<p>저장소는 Drizzle의 쿼리 빌더와 각 메소드를 구현합니다. <code>@nestjs/drizzle</code>에서 <code>@InjectDrizzle()</code> 데이터베이스를 주입하고, 생성자는 <code>IdempotencyStorage</code>, <code>IdempotencyModule</code> 내보내기의 레지스트리를 사용하여 저장을 등록합니다.</p>
<pre data-lang='typescript title="idempotency/drizzle-idempotency.store"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import {
  IdempotencyStorage,
  type IdempotencyAcquireResult,
  type IdempotencyStore,
  type IdempotencyStoredPayload,
} from '@nestjs/idempotency';
import { and, eq, gt, inArray, lte } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { createHash } from 'node:crypto';
import { idempotencyKeys } from '../database/schema.js';

export type Database = NodePgDatabase;

const { keyHash, owner: ownerColumn, expiresAt } = idempotencyKeys;

@Injectable()
export class DrizzleIdempotencyStore implements IdempotencyStore {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    storage: IdempotencyStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(
    key: string,
    owner: string,
    fingerprint: string,
    lockTtl: number,
  ): Promise&lt;IdempotencyAcquireResult&gt; {
    const hash = hashOf(key);
    // A second round only happens when the row was released or expired
    // between the two statements below.
    for (let attempt = 0; attempt &lt; 5; attempt++) {
      const now = Date.now();
      const lock = { fingerprint, owner, response: null, expiresAt: now + lockTtl };
      // Insert the lock, or take over an expired row. Of many concurrent
      // callers, PostgreSQL lets one write, and re-checks \`setWhere\` for the
      // others against the winner's row: they get no row back.
      const taken = await this.db
        .insert(idempotencyKeys)
        .values({ keyHash: hash, key, ...lock })
        .onConflictDoUpdate({
          target: keyHash,
          set: lock,
          setWhere: lte(expiresAt, now),
        })
        .returning({ keyHash });
      if (taken.length) {
        return { state: 'acquired' };
      }

      // Someone else holds the key: report their lock or record.
      const [row] = await this.db
        .select()
        .from(idempotencyKeys)
        .where(eq(keyHash, hash));
      if (row &amp;&amp; row.expiresAt &gt; now) {
        return row.response === null
          ? { state: 'in-flight', fingerprint: row.fingerprint }
          : { state: 'completed', fingerprint: row.fingerprint, response: row.response };
      }
    }
    throw new Error(\`The idempotency record for "\${key}" kept changing; try again\`);
  }

  async complete(
    key: string,
    owner: string,
    response: IdempotencyStoredPayload,
    ttl: number,
  ): Promise&lt;boolean&gt; {
    const now = Date.now();
    const done = await this.db
      .update(idempotencyKeys)
      .set({ owner: null, response, expiresAt: now + ttl })
      .where(this.ownedBy(key, owner, now))
      .returning({ keyHash });
    return done.length === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    const released = await this.db
      .delete(idempotencyKeys)
      .where(this.ownedBy(key, owner, Date.now()))
      .returning({ keyHash });
    return released.length === 1;
  }

  async extend(key: string, owner: string, lockTtl: number): Promise&lt;boolean&gt; {
    const now = Date.now();
    const extended = await this.db
      .update(idempotencyKeys)
      .set({ expiresAt: now + lockTtl })
      .where(this.ownedBy(key, owner, now))
      .returning({ keyHash });
    return extended.length === 1;
  }

  /**
   * Deletes up to \`limit\` expired rows, for a scheduled job. Expired rows are
   * already ignored, and reused by the next request with the same key.
   */
  async prune(limit = 1000): Promise&lt;number&gt; {
    const now = Date.now();
    const expired = this.db
      .select({ keyHash })
      .from(idempotencyKeys)
      .where(lte(expiresAt, now))
      .limit(limit);
    const deleted = await this.db
      .delete(idempotencyKeys)
      // Checks the expiry again: a row taken over since the subquery read it stays.
      .where(and(inArray(keyHash, expired), lte(expiresAt, now)))
      .returning({ keyHash });
    return deleted.length;
  }

  /** The caller's lock, if it still holds it and it hasn't expired. */
  private ownedBy(key: string, owner: string, now: number) {
    return and(eq(keyHash, hashOf(key)), eq(ownerColumn, owner), gt(expiresAt, now));
  }
}

function hashOf(key: string) {
  return createHash('sha256').update(key).digest('hex');
}</code></pre>
<p>데이터베이스는 <code>NodePgDatabase</code>로 입력되며, 아래 테스트는 PGlite 데이터베이스를 저장하기 때문에 쿼리 빌더를 모두 드라이버 공유를 사용합니다. 각 메소드는 PostgreSQL이 트랜잭션 없이 원자로 실행되는 단일 문입니다.</p>
<ul>
<li><code>acquire()</code>는 자물쇠를 삽입하거나, 1개의 <code>INSERT ... ON CONFLICT DO UPDATE ... WHERE expires_at &lt;= now</code>와 더불어 만료된 줄을, 가지고 갑니다. 몇 명의 통화가 키에 대한 인종이있을 때 PostgreSQL은 그 중 하나를 작성하고 우승자의 행에 대한 다른 사람들을 위해 <code>WHERE</code>를 다시 체크 할 수 있도록, 그래서 그들은 다시 행을 얻을 수 없습니다 대신 우승자의 잠금을 읽습니다. 그 행이 (출시, 만료) 사이에 사라지면 <code>acquire()</code>가 다시 돌립니다.</li>
<li><code>complete()</code>, <code>extend()</code> 및 <code>release()</code>는 소유자를 확인하고 자물쇠가 만료되지 않은 것을, <code>WHERE</code>의 진술을 작성합니다. <code>returning()</code>가 다시 줄을 계산하여 모든 드리 노즐 드라이버와 동일하게 작동합니다.</li>
<li>만료된 행은 한 번에 무시되며, 같은 키가 행을 재사용합니다. 나머지를 삭제하려면, <code>prune()</code>을 예정된 작업에서 호출합니다. 예를 들어 <code>@Interval()</code>를 <code>@nestjs/schedule</code>에서 호출합니다. <code>DELETE</code> 자체에서 다시 만료를 확인하므로, 재발이 그동안 남아있는 행을 확인합니다.</li>
</ul>
<p>각 인스턴스의 시계 (<code>Date.now()</code>)에서 만료되는 시간은 NTP가 동작하는 sync의 시계를 유지한다. 모든 idempotent 요청은 연결 풀에 하나 또는 두 개의 문 추가, 그리고 <code>UPDATE</code> 모든 <code>lockTtl / 3</code> 핸들러가 실행하는 동안.</p>
<p>저장소는 일반 프로바이더입니다. <a href="#/data/drizzle">Drizzle</a>Module (Drinzzle 참조) 데이터베이스를 등록하고 <code>AppModule</code>의 프로바이더에 저장을 추가합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { IdempotencyModule } from '@nestjs/idempotency';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DrizzleIdempotencyStore } from './idempotency/drizzle-idempotency.store.js';
import type { User } from './orders/order.js';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
    }),
    IdempotencyModule.forRoot({
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
  // Registers itself with IdempotencyStorage when Nest creates it.
  providers: [DrizzleIdempotencyStore],
})
export class AppModule {}</code></pre>
<blockquote>
<p>앱을 읽는 것은 <code>DATABASE_URL</code>, 한 번의 영수증은 <code>IDEMPOTENCY_KEYS</code>, <code>process.env</code>에서 암호화됩니다. <code>@nestjs/config</code>를 통해 환경 부하, 변수가 누락 될 때 시작을 중지하는 검증 스키마와, <code>ConfigService</code> 대신이 공장에 주입.</p>
</blockquote>
<p>시작시, 모듈은 저장을 사용하여 <code>IdempotencyStorage: DrizzleIdempotencyStore</code>, 그리고 그 다음 등록을 중지합니다.</p>
<ul>
<li>앱에는 한 개의 상점이 있습니다. 두 번째 <code>registerSource()</code> 통화 던지기, 두 개의 클래스를 naming.</li>
<li>단일톤 프로바이더의 생성자에서 등록하십시오. <code>IdempotencyModule</code> 초기화시 레지스트리 잠금, 그래서 나중에 등록 저장 (라이프 사이클 후크, 요청 당, 또는 게으른로드 모듈) 침묵으로 무시되는 대신 던져.</li>
<li>등록된 상점 없이, 단위는 기억에 있는 기록을 지킵니다. 생산 (<code>NODE_ENV=production</code>)에서, 그것은 당신이 <code>allowInMemoryStorage: true</code>를 설정하지 않는 한, 그 방법을 시작 하려고 거부, 모든 재시작 또는 배포 기록을 잊을 수.</li>
</ul>
<p>모든 상점은 동일한 계약 스위트로 테스트되며, <code>@nestjs/idempotency/testing</code>은 어떤 테스트 런너를 위한 일반 테스트 케이스로 내보내기됩니다. 그것은 각각의 방법을 다룹니다, 소유자는 체크, expiry, 과, 와 <code>concurrent</code>, 읽는 상점이 있고 그 다음 씁니다 잘못. 예를 들어 프로젝트는 PGlite에이 저장소에 대해 실행되며, PostgreSQL에서 <code>pg</code> 풀을 통해 32 통화를 각각 16 개의 연결에 대한 레이스를 실행합니다.</p>
<pre data-lang='typescript title="test/step-3.drizzle-store.spec"'><code>import { PGlite } from '@electric-sql/pglite';
import { IdempotencyStorage } from '@nestjs/idempotency';
import { idempotencyStoreContract } from '@nestjs/idempotency/testing';
import { drizzle as drizzlePglite } from 'drizzle-orm/pglite';
import { migrate as migratePglite } from 'drizzle-orm/pglite/migrator';
import { DrizzleIdempotencyStore, type Database } from '../src/idempotency/drizzle-idempotency.store.js';

const migrationsFolder = new URL('../drizzle', import.meta.url).pathname;
// ...
describe('DrizzleIdempotencyStore on PGlite', () =&gt; {
  let pglite: PGlite;
  let store: DrizzleIdempotencyStore;

  beforeAll(async () =&gt; {
    pglite = new PGlite();
    const db = drizzlePglite({ client: pglite });
    await migratePglite(db, { migrationsFolder }); // npx drizzle-kit migrate
    store = new DrizzleIdempotencyStore(db as unknown as Database, new IdempotencyStorage());
  });
  afterAll(() =&gt; pglite.close());

  describe('the IdempotencyStore contract', () =&gt; {
    // The store reads Date.now(): fake Date alone, so the driver keeps its timers.
    beforeEach(() =&gt; vi.useFakeTimers({ toFake: ['Date'] }));
    afterEach(() =&gt; vi.useRealTimers());

    // One store and one table for every case: each case uses keys of its own.
    const cases = idempotencyStoreContract(() =&gt; store, {
      advanceTime: (ms) =&gt; vi.setSystemTime(Date.now() + ms),
      concurrent: true,
    });
    for (const c of cases) {
      it(c.name, c.run);
    }
  });
  // ...
});</code></pre>
<p><strong>TypeORM으로</strong> ORM은 TypeORM과 같은 테이블에 같은 상점. Drizzle은 튜토리얼의 경로에 머물 : 위의 하나 대신이 상점을 가져 가라, 그 옆에. 테이블은 엔티티티티티이며, 각 열은 TypeORM CLI를 주므로, 이는 데코레이터 메타데이터없이로드하여 애플리케이션으로 동일한 스키마를 참조하십시오.</p>
<pre data-lang='typescript title="typeorm/idempotency-key.entity"'><code>import { Column, Entity, Index, PrimaryColumn } from 'typeorm';

// The idempotency_keys table of the Drizzle schema in src/database/schema.ts, as an entity.
// Every column states its type, so the entity loads the same with or without emitted
// decorator metadata (the TypeORM CLI runs it through tsx, which emits none).

/** Reads a \`bigint\` column as a number: TypeORM returns it as a string. */
const epochMs = {
  to: (value: number) =&gt; value,
  from: (value: string) =&gt; Number(value),
};

/** One row per idempotency record: an in-flight lock, or a completed response. */
@Entity('idempotency_keys')
@Index('idempotency_keys_expires_at_idx', ['expiresAt'])
export class IdempotencyKeyEntity {
  // SHA-256 of the record key: keys can be longer than an index entry allows.
  @PrimaryColumn({ type: 'text', name: 'key_hash' })
  keyHash: string;

  @Column({ type: 'text' })
  key: string;

  @Column({ type: 'text' })
  fingerprint: string;

  // The attempt holding the lock; null once the record is completed.
  @Column({ type: 'text', nullable: true })
  owner: string | null;

  // null while in flight. json, not jsonb: jsonb rejects "\\u0000" in strings. An
  // IdempotencyStoredPayload, typed \`object\`: its \`unknown\` body doesn't fit TypeORM's insert types.
  @Column({ type: 'json', nullable: true })
  response: object | null;

  // Epoch milliseconds.
  @Column({ type: 'bigint', name: 'expires_at', transformer: epochMs })
  expiresAt: number;
}</code></pre>
<p>TypeORM은 <code>bigint</code> 열을 문자열로 반환하므로 변압기는 <code>expiresAt</code>를 숫자로 다시 읽습니다. 응답 열은 <code>IdempotencyStoredPayload</code>보다 <code>object</code>을 입력하므로 payload의 <code>unknown</code> 몸이 TypeORM의 삽입 유형에 적합하지 않기 때문에 저장은 기록을 읽을 때 캐스팅합니다. TypeORM CLI 및 <code>TypeOrmModule</code>는 데이터 소스 파일에서 옵션의 한 세트를 공유합니다.</p>
<pre data-lang='typescript title="typeorm/data-source.ts"'><code>import { DataSource, type DataSourceOptions } from 'typeorm';
import { IdempotencyKeyEntity } from './idempotency-key.entity.js';
import { Idempotency1790321611502 } from './migrations/1790321611502-Idempotency.js';

/** What the application's TypeOrmModule and the TypeORM CLI share. */
export const dataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [IdempotencyKeyEntity],
  migrations: [Idempotency1790321611502],
} satisfies DataSourceOptions;

// The TypeORM CLI's data source: \`migration:generate\` compares the entities with this database.
export default new DataSource(dataSourceOptions);</code></pre>
<p>조직에서 마이그레이션을 생성하고, 그것을 적용하고, 그 조직과 데이터베이스가 동의한다는 것을 확인합니다. CLI는 데이터 소스 파일에 대한 TypeScript 로더를 필요로 합니다. 이 사용 <code>tsx</code>:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Idempotency -d src/typeorm/data-source.ts --pretty
Migration /store/src/typeorm/migrations/1790321611502-Idempotency.ts has been generated successfully.
$ npx tsx ./node_modules/typeorm/cli.js migration:run -d src/typeorm/data-source.ts
$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Check -d src/typeorm/data-source.ts --check
No changes in database schema were found</code></pre>
<p>마이그레이션, <code>1790321611502-Idempotency.ts</code>, 은 <code>CREATE TABLE</code> 및 <code>CREATE INDEX</code>는 드리 즐 마이그레이션의 문, 그리고 <code>migrations</code> 데이터 소스 목록에. 이제 저장소, 같은 규칙 아래 드리 즐 하나:</p>
<pre data-lang='typescript title="typeorm/typeorm-idempotency.store"'><code>import { Injectable } from '@nestjs/common';
import {
  IdempotencyStorage,
  type IdempotencyAcquireResult,
  type IdempotencyStore,
  type IdempotencyStoredPayload,
} from '@nestjs/idempotency';
import { createHash } from 'node:crypto';
import { DataSource, MoreThan } from 'typeorm';
import { IdempotencyKeyEntity } from './idempotency-key.entity.js';

/**
 * Keeps idempotency records in PostgreSQL, through TypeORM: the Drizzle
 * store, on the same table. Each method is a single statement, so the
 * guarantees hold with any number of API instances.
 */
@Injectable()
export class TypeOrmIdempotencyStore implements IdempotencyStore {
  constructor(
    private readonly dataSource: DataSource,
    storage: IdempotencyStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(
    key: string,
    owner: string,
    fingerprint: string,
    lockTtl: number,
  ): Promise&lt;IdempotencyAcquireResult&gt; {
    const hash = hashOf(key);
    // A second round only happens when the row was released or expired
    // between the two statements below.
    for (let attempt = 0; attempt &lt; 5; attempt++) {
      const now = Date.now();
      // Insert the lock, or take over an expired row. Of many concurrent
      // callers, PostgreSQL lets one write, and re-checks the overwrite
      // condition for the others against the winner's row: they get no row back.
      const { raw } = await this.dataSource
        .createQueryBuilder()
        .insert()
        .into(IdempotencyKeyEntity)
        .values({ keyHash: hash, key, fingerprint, owner, response: null, expiresAt: now + lockTtl })
        .orUpdate(['fingerprint', 'owner', 'response', 'expires_at'], ['key_hash'], {
          overwriteCondition: { where: 'idempotency_keys.expires_at &lt;= :now', parameters: { now } },
        })
        .returning(['keyHash'])
        .updateEntity(false)
        .execute();
      if ((raw as unknown[]).length === 1) {
        return { state: 'acquired' };
      }

      // Someone else holds the key: report their lock or record.
      const row = await this.dataSource.manager.findOneBy(IdempotencyKeyEntity, { keyHash: hash });
      if (row &amp;&amp; row.expiresAt &gt; now) {
        return row.response === null
          ? { state: 'in-flight', fingerprint: row.fingerprint }
          : { state: 'completed', fingerprint: row.fingerprint, response: row.response as IdempotencyStoredPayload };
      }
    }
    throw new Error(\`The idempotency record for "\${key}" kept changing; try again\`);
  }

  async complete(
    key: string,
    owner: string,
    response: IdempotencyStoredPayload,
    ttl: number,
  ): Promise&lt;boolean&gt; {
    const now = Date.now();
    const { affected } = await this.dataSource.manager.update(IdempotencyKeyEntity, ownedBy(key, owner, now), {
      owner: null,
      response,
      expiresAt: now + ttl,
    });
    return affected === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    const { affected } = await this.dataSource.manager.delete(IdempotencyKeyEntity, ownedBy(key, owner, Date.now()));
    return affected === 1;
  }

  async extend(key: string, owner: string, lockTtl: number): Promise&lt;boolean&gt; {
    const now = Date.now();
    const { affected } = await this.dataSource.manager.update(IdempotencyKeyEntity, ownedBy(key, owner, now), {
      expiresAt: now + lockTtl,
    });
    return affected === 1;
  }

  /**
   * Deletes up to \`limit\` expired rows, for a scheduled job. Expired rows are
   * already ignored, and reused by the next request with the same key.
   */
  async prune(limit = 1000): Promise&lt;number&gt; {
    const expired = this.dataSource.manager
      .createQueryBuilder(IdempotencyKeyEntity, 'expired')
      .select('expired.keyHash')
      .where('expired.expiresAt &lt;= :now')
      .limit(limit);
    const { affected } = await this.dataSource
      .createQueryBuilder()
      .delete()
      .from(IdempotencyKeyEntity)
      .where(\`key_hash IN (\${expired.getQuery()})\`)
      // Checks the expiry again: a row taken over since the subquery read it stays.
      .andWhere('expires_at &lt;= :now', { now: Date.now() })
      .execute();
    return affected ?? 0;
  }
}

/** The caller's lock, if it still holds it and it hasn't expired. */
function ownedBy(key: string, owner: string, now: number) {
  return { keyHash: hashOf(key), owner, expiresAt: MoreThan(now) };
}

function hashOf(key: string) {
  return createHash('sha256').update(key).digest('hex');
}</code></pre>
<ul>
<li><strong>acquire()</strong>은 삽입 쿼리 빌더를 통해 동일한 <code>INSERT ... ON CONFLICT DO UPDATE ... WHERE expires_at &lt;= now</code>입니다. <code>orUpdate()</code>는 테이크 오버 쓰기를 열을 나열하며 <code>overwriteCondition</code> 옵션은 <code>WHERE</code>이며 <code>returning()</code>는 썼습니다.</li>
<li><code>complete()</code>, <code>extend()</code> 및 <code>release()</code>는 <code>update()</code> 및 <code>delete()</code>입니다. 이는 소유자와 <code>MoreThan(now)</code>의 기준이며 <code>affected</code>을 읽습니다. <code>save()</code>가 아니라, 첫 번째 행을 읽습니다. 그래서 이 복부는 사이를 끄 수 있습니다.</li>
<li><strong>prune()</strong>은 선택 쿼리 빌더로 만료 된 행을 선택하고 <code>DELETE</code>의 <code>WHERE</code>에서 SQL을 배치하는 복부를 구축합니다. 만료 된 체크 옆에.</li>
</ul>
<p><code>TypeOrmModule</code>가 제공하는 <code>DataSource</code>을 저장합니다. <code>DrizzleModule</code>의 위치에 있는 데이터 소스의 옵션과 <code>DrizzleIdempotencyStore</code>의 저장소를 사용하여 모듈을 등록하십시오.</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { User } from '../orders/order.js';
import { OrdersModule } from '../orders/orders.module.js';
import { dataSourceOptions } from './data-source.js';
import { TypeOrmIdempotencyStore } from './typeorm-idempotency.store.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      // The entity and migration the CLI uses; migrations run on deploy (\`migration:run\`).
      useFactory: () =&gt; ({ ...dataSourceOptions, url: process.env.DATABASE_URL }),
    }),
    IdempotencyModule.forRoot({
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
  // Registers itself with IdempotencyStorage when Nest creates it.
  providers: [TypeOrmIdempotencyStore],
})
export class AppModule {}</code></pre>
<p>계약 스위트는 변경되지 않습니다. TypeORM은 <code>pg</code>을 통해 연결되므로 스위트는 PostgreSQL 서버를 필요로 하며, 1개가 없는 건너뛰기 때문에 됩니다. 한 가지 더 많은 경우는 엔티티티티와 마이그레이션이 동의한다는 것을 확인합니다. <code>migration:generate --check</code>는 다음과 같습니다.</p>
<pre data-lang='typescript title="test/typeorm-idempotency.store.spec"'><code>import { IdempotencyStorage } from '@nestjs/idempotency';
import { idempotencyStoreContract } from '@nestjs/idempotency/testing';
import { DataSource } from 'typeorm';
import { startPostgres } from '../../../test-support/postgres.js';
import { dataSourceOptions } from '../src/typeorm/data-source.js';
import { TypeOrmIdempotencyStore } from '../src/typeorm/typeorm-idempotency.store.js';
// ...
const { postgres, reason } = await startPostgres();
afterAll(() =&gt; postgres?.stop());

describe.skipIf(!postgres)(\`TypeOrmIdempotencyStore on PostgreSQL\${postgres ? '' : \` (skipped: \${reason})\`}\`, () =&gt; {
  let dataSource: DataSource;
  let url: string;
  let store: TypeOrmIdempotencyStore;

  beforeAll(async () =&gt; {
    url = await postgres!.createDatabase('idempotency_typeorm_store');
    dataSource = await new DataSource({ ...dataSourceOptions, url, poolSize: 16 }).initialize();
    await dataSource.runMigrations(); // npx typeorm migration:run
    store = new TypeOrmIdempotencyStore(dataSource, new IdempotencyStorage());
  });
  afterAll(() =&gt; dataSource?.destroy());

  describe('the IdempotencyStore contract', () =&gt; {
    // The store reads Date.now(): fake Date alone, so the driver keeps its timers.
    beforeEach(() =&gt; vi.useFakeTimers({ toFake: ['Date'] }));
    afterEach(() =&gt; vi.useRealTimers());

    // One store and one table for every case: each case uses keys of its own.
    // 32 callers per race, on up to 16 connections.
    const cases = idempotencyStoreContract(() =&gt; store, {
      advanceTime: (ms) =&gt; vi.setSystemTime(Date.now() + ms),
      concurrent: { callers: 32 },
    });
    for (const c of cases) {
      it(c.name, c.run);
    }
  });

  it('has a migration that matches the entity (what \`migration:generate --check\` checks)', async () =&gt; {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries.map((query) =&gt; query.query)).toEqual([]);
  });
  // ...
});</code></pre>
<p><code>startPostgres()</code>은 PostgreSQL 서버에서 throwaway 데이터베이스를 생성하는 테스트 돕기이며, 한 번없이 스위트를 건너 뛰기 때문입니다. 예를 들어, TypeORM <code>AppModule</code>의 두 가지 인스턴스를 하나의 데이터베이스에서 실행하고, 다른 답변 409을 하면서 하나의 충전.</p>
<blockquote>
<p>Prisma를 사용? 튜토리얼 후 저장소 계약, Prisma가이 진술을 표현하는 방법을 보여줍니다. 동일한 스위트와 상점을 확인하십시오. <a href="#/reliability/idempotency#the-store-contract">↗ The store contract</a></p>
</blockquote>
<h2 id="store-keys-in-redis-instead">Redis 대신 스토어 키에</h2>
<p>API가 이미 Redis를 실행하면 PostgreSQL 대신 레코드를 유지할 수 있습니다. Redis는이 저장소에 잘 맞습니다. 기록은 Redis가 자체에 만료되는 작은 해시입니다. 그래서 Pruning 작업이 없으며 클라이언트가 1 지불을 재발하는 것과 같은 뜨거운 열쇠는 각 두 번째로 기본 데이터베이스에서 행 잠금 대신 둥근 여행 비용을 지불합니다. 가격은 실행, 보호 및 백업을 위해 두 번째 저장소이며 Redis는 레코드를 퇴치하지 않고 구성 할 수 없습니다 (생산 체크리스트 참조).</p>
<p>각 메소드는 Redis가 atomically를 실행하는 Lua 스크립트입니다.</p>
<pre data-lang='typescript title="idempotency/redis-idempotency.store"'><code>import { Inject, Injectable } from '@nestjs/common';
import {
  IdempotencyStorage,
  type IdempotencyAcquireResult,
  type IdempotencyStore,
  type IdempotencyStoredPayload,
} from '@nestjs/idempotency';
import { REDIS } from '../redis/redis.module.js';

/** The one ioredis method this store needs. */
export interface RedisClient {
  eval(script: string, numKeys: number, ...args: (string | number)[]): Promise&lt;unknown&gt;;
}

// Creates the lock if no record exists. Otherwise returns the record, in the
// same round trip.
const ACQUIRE = \`
if redis.call('EXISTS', KEYS[1]) == 0 then
  redis.call('HSET', KEYS[1], 'state', 'in-flight', 'fp', ARGV[1], 'owner', ARGV[2])
  redis.call('PEXPIRE', KEYS[1], ARGV[3])
  return {1}
end
local r = redis.call('HMGET', KEYS[1], 'state', 'fp', 'resp')
return {0, r[1], r[2], r[3]}
\`;

// Turns our lock into a completed record, unless another attempt took it over.
const COMPLETE = \`
if redis.call('HGET', KEYS[1], 'owner') ~= ARGV[1] then return 0 end
redis.call('HSET', KEYS[1], 'state', 'completed', 'resp', ARGV[2])
redis.call('HDEL', KEYS[1], 'owner')
redis.call('PEXPIRE', KEYS[1], ARGV[3])
return 1
\`;

// Deletes the lock, but only if it is still ours.
const RELEASE = \`
if redis.call('HGET', KEYS[1], 'owner') == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
\`;

// Renews our lock while the handler runs, but only if it is still ours.
const EXTEND = \`
if redis.call('HGET', KEYS[1], 'owner') ~= ARGV[1] then return 0 end
redis.call('PEXPIRE', KEYS[1], ARGV[2])
return 1
\`;

type AcquireReply =
  | [1]
  | [0, 'in-flight' | 'completed', string, string | null];

@Injectable()
export class RedisIdempotencyStore implements IdempotencyStore {
  constructor(
    @Inject(REDIS) private readonly redis: RedisClient,
    storage: IdempotencyStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(
    key: string,
    owner: string,
    fingerprint: string,
    lockTtl: number,
  ): Promise&lt;IdempotencyAcquireResult&gt; {
    const reply = (await this.redis.eval(
      ACQUIRE, 1, this.key(key), fingerprint, owner, lockTtl,
    )) as AcquireReply;
    if (reply[0] === 1) {
      return { state: 'acquired' };
    }
    const [, state, storedFingerprint, response] = reply;
    return state === 'completed'
      ? { state, fingerprint: storedFingerprint, response: JSON.parse(response!) }
      : { state, fingerprint: storedFingerprint };
  }

  async complete(
    key: string,
    owner: string,
    response: IdempotencyStoredPayload,
    ttl: number,
  ): Promise&lt;boolean&gt; {
    const done = await this.redis.eval(
      COMPLETE, 1, this.key(key), owner, JSON.stringify(response), ttl,
    );
    return done === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    const released = await this.redis.eval(RELEASE, 1, this.key(key), owner);
    return released === 1;
  }

  async extend(key: string, owner: string, lockTtl: number): Promise&lt;boolean&gt; {
    const extended = await this.redis.eval(EXTEND, 1, this.key(key), owner, lockTtl);
    return extended === 1;
  }

  private key(key: string) {
    return \`idem:\${key}\`;
  }
}</code></pre>
<p>각 기록은 <code>idem:&lt;scope&gt;:&lt;key&gt;</code>, <code>state</code>, <code>fp</code> ( 지문), <code>owner</code> 및 <code>resp</code> ( JSON으로 저장 된 응답)와 함께 해시입니다. 해시는 자체에 만료됩니다 : <code>lockTtl</code>는 마지막 갱신 후 비행 중이며 <code>ttl</code>이 완료되면 정리 작업이 필요하지 않습니다. 각 스크립트는 하나의 키로, 그래서 상점은 Redis Cluster와 함께 작동. Redis는 스크립트를 atomically 실행하지만 나중에 명령이 실패했을 때 스크립트의 쓰기를 사용하지 않습니다. <code>PEXPIRE</code>, 하나, 밀리 초의 분수를 거부, <code>HSET</code> 후 실패, 그것은 결코 만료되지 않는 잠금을 떠날 것입니다. 왜 interceptor 손이 전체 밀리 초를 저장하는지.</p>
<p>Nest는 Redis 클라이언트를 주입하고, 생성자는 PostgreSQL 저장소에 저장을 등록합니다. 앱에는 하나의 저장소가 있으므로 <code>RedisIdempotencyStore</code>는 <code>AppModule</code>의 다른 장소가 걸립니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import { RedisIdempotencyStore } from './idempotency/redis-idempotency.store.js';
import type { User } from './orders/order.js';
import { OrdersModule } from './orders/orders.module.js';
import { RedisModule } from './redis/redis.module.js';

@Module({
  imports: [
    RedisModule,
    IdempotencyModule.forRoot({
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
  providers: [RedisIdempotencyStore],
})
export class AppModule {}</code></pre>
<p><code>RedisModule</code>은 앱의 <code>Redis</code> 모듈을 의미합니다. <code>REDIS</code> 토큰의 ioredis 클라이언트를 제공하는 글로벌 모듈은 <code>useFactory: () =&gt; new Redis(process.env.REDIS_URL!)</code>을 사용하여 <code>quit()</code>로 확장하며 패키지가 비행에 요청을 완료 한 후 <code>onApplicationShutdown()</code>로 닫습니다. <code>RedisClient</code>는 아무것도 묻습니다. 그러나 <code>eval()</code>, ioredis <code>Redis</code> 인스턴스는 다음과 같습니다. 시작시 로그 라인은 <code>IdempotencyStorage: RedisIdempotencyStore</code>을 읽고 PostgreSQL 저장소의 레지스트리의 규칙은 생성자에 등록 한 저장소입니다.</p>
<p>예 프로젝트는이 상점에 대한 계약 스위트를 실행합니다.</p>
<pre data-lang='typescript title="test/step-4.redis-store.spec"'><code>import { idempotencyStoreContract } from '@nestjs/idempotency/testing';
// ...
describe('RedisIdempotencyStore, the IdempotencyStore contract (on FakeRedis)', () =&gt; {
  let redis: FakeRedis;
  const cases = idempotencyStoreContract(
    () =&gt; {
      redis = new FakeRedis();
      return new RedisIdempotencyStore(redis, new IdempotencyStorage());
    },
    // Redis expires keys on its own clock: the fake's.
    { advanceTime: (ms) =&gt; redis.advance(ms), concurrent: true },
  );
  for (const c of cases) {
    it(c.name, c.run);
  }
});</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 튜토리얼의 예 프로젝트는 Redis 서버가 없으며, 테스트는 JavaScript의 동일한 4 개의 스크립트를 구현하는 in-process fake에 대한 저장소를 실행합니다. 그 점은 저장소의 논리와 방법을 읽는 것은 응답하지만 Lua 자체가 아닙니다. 저장소에 의존하기 전에, 컨테이너의 예를 들어, 실제 Redis에 대한 계약 스위트를 실행하십시오. <code>advanceTime</code>이 없다면, 스위트는 실제 만료를 기다리며 10 초 정도 걸립니다.</p>
</blockquote>
<p>나머지 단계는 모듈 목록에 <code>DrizzleIdempotencyStore</code>을 보여줍니다. Redis와 함께, <code>RedisIdempotencyStore</code>를 등록하십시오. 암호화, 배송 서비스 및 튜닝 옵션은 동일하며 암호화와 <code>resp</code> 필드는 <code>response</code> 열 대신 밀봉 봉투를 보유하고 있습니다.</p>
<h2 id="encrypt-stored-receipts">저장된 영수증을 암호화합니다.</h2>
<p>저장 응답은 전체 영수증입니다: 지불 프로바이더의 영수증 ID, 총계 및 카드의 마지막 4 손가락. 그들은 일반 텍스트에서 <code>idempotency_keys</code>에 앉아, 모든 백업 및 데이터베이스의 모든 덤프, 그래서 나머지 레코드를 암호화.</p>
<p>암호화 키는 <code>app.module.ts</code>이 가져올 때 앱이 시작할 때 읽을 수 있다는 비밀이므로 <code>forRootAsync()</code>로 전환합니다. 저장은 그대로 유지, <code>AppModule</code>의 프로바이더는 자체 등록, 공장은 옵션을 반환:</p>
<pre data-lang='typescript title="app.module.ts"'><code>IdempotencyModule.forRootAsync({
  useFactory: () =&gt; ({
    scope: (req: { user?: User }) =&gt; req.user?.id,
    encryption: {
      // Newest first: seal with the first key, open with any of them.
      keys: process.env.IDEMPOTENCY_KEYS!.split(','),
    },
  }),
}),</code></pre>
<p><code>openssl rand -base64 32</code> 키 생성, <code>IDEMPOTENCY_KEYS</code>로 비밀 관리자에 저장. 암호화로, <code>response</code> 열은 밀봉 봉투, <code>v1.&lt;keyId&gt;.&lt;iv&gt;.&lt;ciphertext&gt;.&lt;tag&gt;</code>를 보유하고, 대신 영수증 :</p>
<ul>
<li>기록은 AES-256-GCM으로 암호화되며, 각 레코드의 임의 IV가 있습니다.</li>
<li>지문은 일반 텍스트에 머물. 상점은 그것을 비교하고, 그것은 해시 어쨌든입니다.</li>
<li>기록 키는 데이터와 함께 인증되므로 다른 사용자의 키가 다시 재생 대신 열릴 수 없습니다.</li>
<li>암호화가 켜져 있지만, 일반 텍스트 레코드가 거부되므로 테이블에 대한 액세스가 응답을 심화 할 수 없습니다.</li>
<li>문자열 키는 적어도 32 자이어야하며, HKDF-SHA256으로 확장됩니다. 그 위에는 랜덤 비밀을 위해 괜찮지만, 암호 해시가 아니라 사람이 선택한 암호를 사용하지 않습니다. 짧은 키 또는 공간 주위에 하나 (<code>IDEMPOTENCY_KEYS=new, old</code>은 공간으로 시작하는 두 번째 키로 나뉩니다), 시작에 앱을 중지, 그 이름을 가진 오류.</li>
</ul>
<p>endpoint가 첫 번째 기록을 저장하기 전에 암호화를 켜십시오. 그것은 기록 형식을 두 가지 방법 변경: 암호화가 꺼져있는 후 봉인 된 기록과 같은 스위치 전에 저장 된 일반 텍스트 기록, 그것을 만료 될 때까지 열릴 실패, 그리고 그 재생은 아래 설명 500 얻을.</p>
<p>재생을 끊지 않고 키를 회전하려면:</p>
<ol>
<li>새로운 키 생성 및 <code>IDEMPOTENCY_KEYS=old-key,new-key</code>을 배치합니다. 인스턴스는 여전히 오래된 키와 씰 레코드를 밀봉하지만 새로운 것을 밀봉 한 레코드를 열 수 있습니다.</li>
<li>모든 인스턴스가 구성이 실행되면 <code>IDEMPOTENCY_KEYS=new-key,old-key</code>을 배치합니다. 새로운 기록은 새로운 열쇠로 밀봉되고, 오래된 기록은 아직도 열립니다. 롤링 배포 중에, 아직 다시 시작하지 않은 인스턴스는 이미 새로운 레코드를 열 수 있습니다., 첫 번째 단계 덕분에.</li>
<li><code>ttl</code>이 통과되면 (48 시간, <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">Tune TTL 및 실패 처리</a> 참조), 이전 키가 만료 된 모든 레코드. Deploy <code>IDEMPOTENCY_KEYS=new-key</code>.</li>
</ol>
<p>너무 일찍 키를 제거하면, 기록의 재생이 닫히지 못했습니다. 클라이언트는 500 <code>IDEMPOTENCY_RECORD_UNREADABLE</code> 오류를 가져옵니다, 실패는 기록되고, 핸들러는 다시 실행하지 않습니다: 기록은 카드가 이미 위탁되었는지 증명합니다, 그래서 핸들러를 두 번 위탁할 수 있었습니다. 오류가 발생하면 기록이 만료됩니다.</p>
<h2 id="pay-through-graphql">GraphQL을 통해 지불</h2>
<p>상점의 웹 사이트는 GraphQL 뮤테이션을 통해 지불합니다. <code>AppModule</code>의 <code>GraphQLModule</code> 등록 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
}),</code></pre>
<p>그런 다음 순서 결실에 의문을 추가, 그 쿼리 옆에. GraphQL에서 키는 REST와 같은 <code>Idempotency-Key</code> 헤더에서 나올 수 있습니다. 인수는 스키마의 키를 넣어, 코드 생성기 및 검토자는 그것을 볼 수 있습니다. 또한 작업에 비해 연결 당 한 번 헤더를 설정하는 GraphQL 클라이언트에 적합합니다. <code>@Idempotent()</code>는 mutation의 <code>idempotencyKey</code> 인수를 읽어들입니다. 즉, header는 그렇지 않으면, 해결자는 인수를 선언해야 합니다.</p>
<pre data-lang='typescript title="orders/orders.resolver"'><code>@Mutation(() =&gt; PaymentReceipt)
@Idempotent({ required: true })
payOrder(
  @Args('orderId', { type: () =&gt; ID }) orderId: string,
  @Args('input') input: PayOrderDto,
  @Args('idempotencyKey') _idempotencyKey: string,
  @CurrentUser() user: User,
) {
  return this.ordersService.pay(orderId, user, input);
}</code></pre>
<p><code>PayOrderDto</code>은 REST 엔드포인트가 <code>@InputType()</code> 및 <code>@Field()</code>가 추가된 클래스이며 <code>PaymentReceipt</code>는 영수증 필드를 가진 <code>@ObjectType()</code>입니다. 해결자는 GraphQL 컨텍스트에서 요청을 읽는 동일한 <code>AuthGuard</code>를 사용합니다. 모듈의 <code>scope</code>은 동일한 요청을받습니다. 따라서 키는 사용자 당도 있습니다. 인수는 비-null <code>String</code>이므로 GraphQL 유효성 검사는 이미 작업을 거부합니다.</p>
<pre data-lang="graphql"><code>mutation PayOrder($orderId: ID!, $paymentMethod: String!, $key: String!) {
  payOrder(orderId: $orderId, input: { paymentMethod: $paymentMethod }, idempotencyKey: $key) {
    receiptId
    amount
    cardLast4
    paidAt
  }
}</code></pre>
<p>동일한 변수와 재try는 저장 <code>payOrder</code> 결과, 같은 유형의 해결사 반환, 그래서 <code>Date</code> 필드 재생 <code>Date</code>. 기록 열쇠는 <code>usr_alice:&lt;key&gt;:payOrder</code>에서, 1개의 가동이 몇몇 mutations를 포함할 수 있기 때문에, 분야의 경로 appended를 가져옵니다. 각 필드는 저장하고 자신의 재생, 별명은 경로의 일부, 그래서 재참은 같은 문서를 보내야한다.</p>
<p>거부는 그 필드에 오류가 있으며 HTTP 상태는 아닙니다. 응답은 여전히 200, 같은 작업의 다른 필드가 성공할 수 있기 때문에, 상태와 재기 지연은 <code>extensions</code> (<code>locations</code> omitted)에 있습니다.</p>
<pre data-lang="json"><code>{
  "errors": [
    {
      "message": "A request with this idempotency key is still being processed.",
      "path": ["payOrder"],
      "extensions": {
        "code": "IDEMPOTENCY_KEY_IN_USE",
        "httpStatus": 409,
        "retryAfter": 2
      }
    }
  ],
  "data": null
}</code></pre>
<p>같은 이유로 GraphQL 재생은 <code>Idempotent-Replayed</code> 헤더를 설정하지 않습니다.</p>
<h2 id="deduplicate-orderpaid-events">Deduplicate order.paid 이벤트</h2>
<p>결제 후 <code>OrdersService</code>은 <code>order.paid</code> 이벤트를 방출하고 배송 서비스는 택배를 준비합니다. 연습에서 이벤트는 적어도 한 번 전달됩니다. 타임아웃 후, 또는 브로커 (RabbitMQ, Kafka, NATS JetStream)가 적정 메시지가 적어지며 동일한 이벤트를 두 번 전달할 수 있으며 고객은 두 개의 소포를 얻습니다.</p>
<p>Deduplicating 이벤트는 이벤트의 모든 배달과 동일하다는 것을 필요로하므로 각 전송에 생성 된 데이터에서 파생됩니다. 순서는 한 번 지불됩니다, 그래서 <code>OrdersService</code>는 순서 ID에 의해 <code>order-paid:</code>를 그 후에 사용합니다. <code>@Idempotent()</code>로 이벤트 핸들러를 표시하고, <code>keyFrom</code>를 그 ID로 포인트를 표시하십시오. <a href="#/microservices/basics#event-based">↗ event handler</a></p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { Idempotent } from '@nestjs/idempotency';
import { ShipmentsService } from './shipments.service.js';

export interface OrderPaidEvent {
  eventId: string;
  orderId: string;
}

@Controller()
export class ShippingController {
  constructor(private readonly shipmentsService: ShipmentsService) {}

  @EventPattern('order.paid')
  @Idempotent({ required: true, keyFrom: { payload: 'eventId' } })
  async onOrderPaid(@Payload() event: OrderPaidEvent) {
    await this.shipmentsService.createFor(event.orderId);
  }
}</code></pre>
<p>기본적으로 microservice 핸들러는 페이로드의 <code>idempotencyKey</code> 속성에서 키를 읽습니다. 그 후 헤더 옵션에 의해 지정된 운송 헤더에서. 다음은 <code>keyFrom</code> reads <code>eventId</code> 대신, 필요한: true는 이벤트를 거부하지 않습니다.</p>
<p>배송 서비스는 별도의 애플리케이션입니다, 자신의 데이터베이스와 자신의 <code>IdempotencyModule</code>, 그리고 그것은 같은 상점 클래스를 등록:</p>
<pre data-lang='typescript title="shipping/shipping.module"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { IdempotencyModule } from '@nestjs/idempotency';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DrizzleIdempotencyStore } from '../idempotency/drizzle-idempotency.store.js';
import { ShipmentsService } from './shipments.service.js';
import { ShippingController } from './shipping.controller.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
    }),
    IdempotencyModule.forRoot({
      ttl: '7d', // brokers can redeliver long after the first delivery
    }),
  ],
  controllers: [ShippingController],
  providers: [ShipmentsService, DrizzleIdempotencyStore],
})
export class ShippingModule {}</code></pre>
<pre data-lang='typescript title="shipping/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { ShippingModule } from './shipping.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(ShippingModule, {
    transport: Transport.TCP,
    options: { host: '0.0.0.0', port: 4001 },
  });
  await app.listen();
}
bootstrap();</code></pre>
<p>몇 가지 세부 사항은 API와 다릅니다.</p>
<ul>
<li>이벤트 에이즈가 전체적인 시스템에 걸쳐 독특하기 때문에 <code>scope</code>이 없습니다.</li>
<li><code>ttl</code>은 7 일, 메시지가 먼저 처리 한 후 긴 죽은 letter 큐에서 다시 올 수 있기 때문에.</li>
<li>레코드는 핸들러에 속합니다. 핸들러의 클래스와 메소드를 가진 레코드 키가 <code>order-paid%3Aord_1001:ShippingController.onOrderPaid</code>에서 끝납니다. Nest는 이벤트에 등록 된 모든 핸들러를 실행하므로 <code>order.paid</code>의 두 번째 핸들러, 추적 번호에 대한 이메일, 말, 자신의 기록을 유지하고 여전히 모든 이벤트를 한 번 처리합니다.</li>
</ul>
<p>중복 이벤트는 두 가지 방법으로 처리됩니다.</p>
<ul>
<li>첫 번째 배달이 완료되면 중복은 건너 뛰어납니다. 저장 된 결과는 "replayed", 이벤트가 답장을받지 않고 아무것도 일어나지 않습니다.</li>
<li>첫 번째 배송이 여전히 실행되면 중복은 <code>IDEMPOTENCY_KEY_IN_USE</code>로 거부되며 Nest는 오류를 기록합니다. RabbitMQ 또는 Kafka와 같은 메시지를 인정하는 운송으로 처리 된 배송을 인정하지 않습니다. 수송이 나중에 재배 될 때, 그것은 건너 뛸 수 있습니다.</li>
</ul>
<p>어느 방법, 택배는 한 번 예약됩니다. 재플레이 요청이 <code>OrdersService</code>에 도달하지 않기 때문에 HTTP 지불의 재량은 첫 번째 장소에서 중복 이벤트를 생산하지 않습니다.</p>
<h2 id="tune-ttls-and-failure-handling">Tune TTL 및 실패 처리</h2>
<p>기본값은 시작점입니다. 이것은 API의 최종 구성입니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>IdempotencyModule.forRootAsync({
  useFactory: () =&gt; ({
    scope: (req: { user?: User }) =&gt; req.user?.id,
    encryption: {
      // Newest first: seal with the first key, open with any of them.
      keys: process.env.IDEMPOTENCY_KEYS!.split(','),
    },
    // Longer than the app keeps retrying a queued payment (24 hours).
    ttl: '48h',
    // A crashed instance blocks a key for at most 45 seconds. While a
    // charge runs, its lock is renewed every 15 seconds.
    lockTtl: '45s',
    // How long a client waits after a 409 before it asks again.
    retryAfter: '2s',
  }),
}),</code></pre>
<p>모든 지속 시간은 밀리 초, 또는 <code>'45s'</code>, <code>'48h'</code> 또는 <code>'7d'</code>과 같은 문자열을 걸립니다. 파싱이 시작시 앱을 중지하지 않는 값은 옵션 이름을 입력하는 오류가 있습니다.</p>
<ul>
<li><strong>ttl</strong> (기본값: <code>'24h'</code>)는 얼마나 완성된 결과가 재생될 수 있는지 입니다. 클라이언트가 재발을 유지하면서 가장 긴 시간보다 더 길해야 합니다. 앱 큐 결제는 하루까지 오프라인으로 제작되었으므로 48 시간입니다. <code>ttl</code> 이후, 키는 잊어 버린, 재부는 다시 핸들러를 실행합니다. 이 애플리케이션에서, 즉 409 "알레디 유료" 오류가 두 번째 충전보다,하지만 고객은 영수증을 얻을 수 없습니다.</li>
<li><strong>lockTtl</strong> (기본값: <code>'60s'</code>)는 핸들러 충돌을 실행한 후 얼마나 오래 내지 잠금이 살아남는지. 핸들러가 실행되는 동안, 인터셉터는 잠금을 새로 고침합니다. <code>lockTtl / 3</code>, 여기에 15 초마다 45 초가 넘는 시간이 여전히 유지되고 재스트는 409을 얻습니다. 재개 중지되면 자물쇠가 만료되고 재개가 열쇠를 넘습니다. 더 짧은 <code>lockTtl</code> 무료 키는 곧 충돌 후,하지만 더 자주 갱신. 상점이 잠금을 갱신 할 수 없다면, 인터셉터는 자물쇠가 분실 된 경고를 기록합니다.</li>
<li><strong>maxLockHold</strong> (기본값: <code>'1h'</code>)는 긴 실행 핸들이 잠금을 갱신하는 방법을이다. 과거에 걸린 핸들러는 갱신되고, 그 자물쇠는 <code>lockTtl</code> 후에 만료되고 재시동은 핸들러를 두번 실행할 수 있습니다. 핸들러가 완료되면, 그 결과는 재부가 키가 넘지 않은 경우에만 저장됩니다.</li>
<li><strong>retryAfter</strong> (기본값: <code>'1s'</code>)는 <code>Retry-After</code> 헤더의 값으로 전체 초에서 409입니다. 카드 요금은 보통 두 번째 또는 두 가지를 가지고 있으므로 API는 클라이언트가 한 후 체크백보다 2 초를 기다리는 것을 요청합니다.</li>
</ul>
<p><code>@Idempotent()</code>는 <code>required</code>, <code>ttl</code>, <code>lockTtl</code>, <code>maxLockHold</code>, <code>retryAfter</code>, <code>keyFrom</code>, <code>scope</code>, <code>fingerprint</code> 및 <code>storeIf</code>을 허용하여 모듈의 옵션을 무시합니다. <code>fingerprint</code>는 재량이 반복되어야하는 것을 선택하며 예를 들어 클라이언트 타임 탬프없이 신체를 나타냅니다. 방법 및 URL은 항상 계산합니다. 데코레이터는 컨트롤러 또는 해결자 클래스에서 작동하며, 상태를 변경하는 핸들러를 다룹니다. 경로와 그래프QL 쿼리를 가져가면 <code>@Idempotent()</code>을 소유하지 않는 한 건너 뛸 수 있습니다. 핸들러의 <code>@Idempotent()</code>은 클래스의 옵션과 병합되어 있으며, 클래스 레벨 <code>required: true</code>은 여전히 <code>lockTtl</code>를 설정하는 핸들러에 적용됩니다.</p>
<p><code>scope</code> 함수는 핸들러의 모든 종류에 대해 실행되며 핸들러에 따라 달라집니다. HTTP 및 GraphQL의 요청은 물론 마이크로서비스 핸들러의 메시지 페이로드입니다. <code>IdempotencyModule</code>에서 두 가지를 모두 제공하는 앱에서 <code>scope</code> 대신 객체를 <code>http</code>, <code>graphql</code> 및 <code>rpc</code> 키 아래 상황에 따라 하나의 함수를 전달합니다. 각 함수는 그 컨텍스트가 어떤 것이든, 그리고 한 가지가 없는 컨텍스트가 갖춰지지 않습니다.</p>
<p>모든 결과가 저장되지 않습니다. 기본적으로 500 이하는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Outcome</th>
<th>기본값</th>
<th>왜</th>
</tr>
</thead>
<tbody><tr>
<td>2xx</td>
<td>Stored와 replayed</td>
<td>지불이 성공한 것</td>
</tr>
<tr>
<td>4xx <code>HttpException</code> (유효 400, 쇠퇴 402, 404, 409 이미 지불)</td>
<td>Stored를 설명하고, 다시 모든 재생에 던져.</td>
<td>그것은 신중한: 동일한 요구는 동일한 대답을 얻습니다</td>
</tr>
<tr>
<td>4xx <code>status</code> (<code>AuthorizationError</code>, 403)와 다른 오류</td>
<td>그 상태에 대한 Nest의 예외로 저장하고, 재생</td>
<td>패키지가 그 상태에 턴합니다.</td>
</tr>
<tr>
<td>5xx 또는 알 수없는 오류 (지불 프로바이더 503, 데이터베이스 다운)</td>
<td>저장되지 않습니다. 열쇠는 풀어 놓아, 그래서 재기는 다시 달립니다</td>
<td>대부분의 실패는 부작용의 앞에 일어날</td>
</tr>
<tr>
<td><code>StreamableFile</code>, 스트림, <code>@Res()</code> <code>passthrough</code>없이</td>
<td>저장되지 않습니다. 키가 출시되고 경고는 기록됩니다.</td>
<td>그들은 재생할 수 없습니다.</td>
</tr>
</tbody></table>
<p>재생된 오류는 저장 상태와 몸으로 일반 <code>HttpException</code>로 다시 제작되며 예외 필터를 다시 통과합니다. 사용자 정의 예외 클래스에 대한 <code>instanceof</code>를 체크하는 필터는 재생의 기본 클래스를 참조하십시오.</p>
<p><code>storeIf</code> 옵션은 규칙을 변경합니다. 그것은 상태를 수신하고, 핸들러를 threw 때, 오류. 예를 들어, <code>storeIf: () =&gt; true</code>는 5xx 오류를 저장합니다. 즉, 한 개의 간격에 대한 기본 잎 : 5xx는 부작용 후 발생합니다. 결제 프로바이더가 카드와 <code>markPaid()</code>가 실패하면 키가 출시되고 재량은 다시 청구됩니다. 틈을 닫는 3 가지 방법이 있습니다.</p>
<ul>
<li>결제 프로바이더를 사용자 ID와 idempotency 키에서 파생된 키로 전달하십시오. 대부분의 지불 프로바이더는 자신의 idempotency 열쇠를 받아들입니다, 그래서 프로바이더는 책임을 역시 deduplicates. idempotency 열쇠는 혼자 충분히, 2명의 사용자는 동일한 것을 보낼 수 있기 때문에.</li>
<li><code>storeIf</code>로 이 핸들러에 대한 5xx 오류를 저장하고, 앱이 5xx 후 새로운 시도를 시작합니다. 책임에 따라 실패를 저장하려면, 전용 예외를 던져서 확인: <code>storeIf: (status, error) =&gt; status &lt; 500 || error instanceof ChargeCapturedError</code>.</li>
<li>거래 아웃 박스와 함께 한 거래에서 결제 및 이벤트를 작성합니다. <a href="#/reliability/outbox#prerequisites">↗ transactional outbox</a></li>
</ul>
<h2 id="try-it">그것을 시도한다.</h2>
<p>배송 서비스 시작, <code>DATABASE_URL</code> (이동 적용), <code>IDEMPOTENCY_KEYS</code> 및 결제 프로바이더의 샌드박스를 가진 API. 샌드박스는 2초 반 정도 걸립니다. 아래 출력은 관련 헤더에 트리밍됩니다.</p>
<p>키가 거부되지 않는 지불 :</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    --json '{"paymentMethod":"pm_card_visa"}'
HTTP/1.1 400 Bad Request

{"statusCode":400,"error":"Bad Request","code":"IDEMPOTENCY_KEY_REQUIRED","message":"An idempotency key is required for this operation."}</code></pre>
<p>키가 카드의 첫 번째 호출 :</p>
<pre data-lang="bash"><code>$ KEY=$(uuidgen)
$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_visa"}'
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{"orderId":"ord_1001","receiptId":"ch_0001","amount":4098,"cardLast4":"4242","paidAt":"2026-09-22T11:09:25.813Z"}</code></pre>
<p>동일한 키와 재량은 동일한 영수증을 가져옵니다, <code>paidAt</code> 아래로, 그리고 지불 프로바이더는 불립니다:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_visa"}'
HTTP/1.1 201 Created
Idempotent-Replayed: true
Content-Type: application/json; charset=utf-8

{"orderId":"ord_1001","receiptId":"ch_0001","amount":4098,"cardLast4":"4242","paidAt":"2026-09-22T11:09:25.813Z"}</code></pre>
<p>다른 카드와 동일한 키는 클라이언트 버그입니다:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_mastercard"}'
HTTP/1.1 422 Unprocessable Entity

{"statusCode":422,"error":"Unprocessable Entity","code":"IDEMPOTENCY_KEY_REUSED","message":"This idempotency key was already used for a different request."}</code></pre>
<p>마지막으로, 같은 시간에 새로운 열쇠와 함께 두 요청을 보내, 다른 순서. 하나는 충전되고, 다른 <code>Retry-After: 2</code>과 함께 409을 얻을 수 있습니다 지불 프로바이더는 여전히 작동:</p>
<pre data-lang="bash"><code>$ KEY=$(uuidgen)
$ for i in 1 2; do
  curl -s -o /dev/null -w '%{http_code} %header{retry-after}\\n' \\
    localhost:3000/orders/ord_1002/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_visa"}' &amp;
done; wait
409 2
201</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>--json</code>은 컬 7.82 또는 나중에, <code>%header</code>는 <code>-w</code>에 컬 7.84 또는 나중에 필요합니다.</p>
</blockquote>
<h2 id="testing">테스트</h2>
<p>최종 테스트에서 앱의 실제 구성을 유지하지만 <code>DrizzleIdempotencyStore</code> 프로바이더를 일반 <code>InMemoryIdempotencyStore</code>로 과도하게합니다. 일반 인스턴스는 자체를 등록하지 않습니다. 그래서 모듈은 메모리 저장소에 다시 떨어지고 Nest가 <code>DrizzleIdempotencyStore</code>을 생성하지 않고 데이터베이스를 쿼리하지 않습니다 ( 노드 포스트 풀은 첫 쿼리에 연결되므로 <code>DrizzleModule</code>는 연결이 없습니다). 암호화 키는 여전히 <code>IDEMPOTENCY_KEYS</code>에서 제공되므로 테스트 환경에서 설정하여 <code>vitest.config.mts</code>의 <code>test.env</code>와 함께 예를 들어.</p>
<p>작은 지연으로 지불 프로바이더를 Mock, 그래서 두 요청은 overlap를 함께 보냈습니다 :</p>
<pre data-lang='typescript title="test/pay-order.e2e-spec"'><code>import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { InMemoryIdempotencyStore } from '@nestjs/idempotency';
import { Test } from '@nestjs/testing';
import { setTimeout } from 'node:timers/promises';
import { EMPTY } from 'rxjs';
import request from 'supertest';
import type { MockInstance } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { DrizzleIdempotencyStore } from '../src/idempotency/drizzle-idempotency.store.js';
import { SHIPPING_SERVICE } from '../src/orders/orders.service.js';
import { PaymentProviderClient } from '../src/payments/payment-provider.client.js';

describe('POST /orders/:id/pay', () =&gt; {
  let app: INestApplication;
  let charge: MockInstance&lt;PaymentProviderClient['charge']&gt;;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(DrizzleIdempotencyStore)
      .useValue(new InMemoryIdempotencyStore())
      .overrideProvider(SHIPPING_SERVICE)
      .useValue({ emit: () =&gt; EMPTY })
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.listen(0, '127.0.0.1');

    charge = vi.spyOn(app.get(PaymentProviderClient), 'charge').mockImplementation(async (input) =&gt; {
      await setTimeout(100); // slow enough for duplicates to overlap
      return {
        id: 'ch_test',
        amount: input.amount,
        cardLast4: '4242',
        reference: input.reference,
        createdAt: new Date().toISOString(),
      };
    });
  });

  afterEach(() =&gt; app.close());

  const pay = (key: string) =&gt;
    request(app.getHttpServer())
      .post('/orders/ord_1001/pay')
      .set('Authorization', 'Bearer alice-token')
      .set('Idempotency-Key', key)
      .send({ paymentMethod: 'pm_card_visa' });

  it('charges once when the app retries', async () =&gt; {
    const first = await pay('key-1').expect(201);
    const retry = await pay('key-1').expect(201).expect('Idempotent-Replayed', 'true');

    expect(retry.body).toEqual(first.body);
    expect(charge).toHaveBeenCalledTimes(1);
  });

  it('rejects a duplicate that arrives while the first is in flight', async () =&gt; {
    const [a, b] = await Promise.all([pay('key-2'), pay('key-2')]);

    expect([a.status, b.status].sort()).toEqual([201, 409]);
    expect(charge).toHaveBeenCalledTimes(1);
  });
});</code></pre>
<p>앱이 초기화되면 <code>app.get(IdempotencyStorage).source</code>는 저장소를 사용하게 되면, 여기서 in-memory가 있습니다. 그것의 웨어 (키) 방법은 <code>usr_alice:key-1</code> (<code>state</code>, 지문 및 응답)와 같은 기록 열쇠의 밑에, “절단된 지불이 저장되었습니다 것과 같은 assertions를 위한 기록 열쇠의 밑에 익지않는 기록을 돌려보냅니다. 자신의 상점을 별도로 테스트, 저장소 키에서 계약 스위트와 함께 PostgreSQL, 실제 서버에 대한. 대신 엔드 투 엔드 테스트에서 Drizzle 저장소를 유지하려면, overrideProvider (<code>getDrizzleToken</code>()).useValue(<code>db</code>)와 함께 <code>DrizzleModule</code> 등록 된 데이터베이스를 대체하십시오 (getDri 분사구Token은 <code>@nestjs/drizzle</code>)에서 <code>db</code>가 마이그레이션으로 PGlite에 Drizzle 데이터베이스입니다. 예를 들어 프로젝트 테스트 암호화, GraphQL, 이벤트 및 그 방법을 조정합니다. <a href="#/reliability/idempotency#store-keys-in-postgresql">↗ Store keys in PostgreSQL</a></p>
<p>테스트 설정에 대한 더 많은 <a href="#/fundamentals/testing#end-to-end-testing">End-to-end 테스트</a>를 참조하십시오.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>공유 저장소 (당신의 데이터베이스, 또는 Redis)를 등록하면 단일 인스턴스에 대해도 마찬가지입니다. in-memory 레코드는 모든 재시작 또는 배포에 손실되며, 다시 한 번 핸들러를 실행합니다. <code>concurrent</code>에 대한 계약 스위트를 실행합니다. 프로덕션에서 앱은 <code>allowInMemoryStorage</code>가 설정되지 않는 한 하나없이 시작을 거부합니다. Redis로 <code>maxmemory-policy noeviction</code>를 구성합니다. 초기 기록은 두 배의 책임이 일어나기 때문에, 모든 idempotency 기록에는 TTL가 있습니다, <code>volatile-*</code> 정책은 그들을 너무 퇴행할 것입니다.</li>
<li><code>required: true</code>을 모든 엔드포인트에 설정하여 돈을 이동하거나 고객이 두 번 통지 할 것을 만듭니다.</li>
<li>모든 클라이언트를 위한 <code>scope</code>를 놓으십시오 endpoint. 그 외에, 하나의 사용자의 키는 다른 사용자의 응답을 재생할 수 있습니다. 모듈은 서명된 사용자가 아무도가 없는 핸들러를 호출할 때 경고를 기록합니다.</li>
<li>다른 글로벌 인터셉터 밖에 idempotency interceptor 유지. Global Interceptors는 등록 된 순서로 실행되며 <code>APP_INTERCEPTOR</code>의 <code>AppModule</code> 등록 업체는 모듈의 가져오기 전에, 그래서 그들은 밖에 실행하고 모든 재생을 볼 수 있습니다. 모듈은 시작에 대해 경고합니다. <code>ClassSerializerInterceptor</code> 중 하나가 될 때 시작을 거부합니다. 재생이 일반 객체를 수 있기 때문에 <code>@Exclude()</code>가 숨기는 필드를 보냅니다. <code>main.ts</code>의 <code>app.useGlobalInterceptors()</code>를 가진 그런 interceptors를 등록하거나 <code>IdempotencyModule</code> 후에 가져오기된 단위에서.</li>
<li>데이터베이스 저장소를 사용하여 마이그레이션을 통해 테이블을 만들고, 문에 대한 연결 풀을 크기로 설정하고, 동기화의 인스턴스의 시계를 유지하고, 일정에 <code>prune()</code>을 호출합니다.</li>
<li>클라이언트의 재스트레일 창의 위 <code>ttl</code>을 유지하십시오. <code>lockTtl</code>는 핸들이 덮는 동안 잠금이 갱신되기 때문에 충돌을 덮는 필요만.</li>
<li>행사를 시청하십시오. <code>IdempotencyEvents</code>은 주입 가능하고 <code>events$</code> 스트림은 모든 재생, <code>code</code>와 모든 거부, 모든 손실 잠금을보고합니다. 동일한 이벤트는 <code>nestjs:idempotency:replayed</code>, <code>nestjs:idempotency:rejected</code> 및 <code>nestjs:idempotency:lock-lost</code> 진단 채널에 게시됩니다. <code>lock-lost</code>에 경고: 그것은 시도의 결과가 기록되었을 때 실패한 저장에서, 그렇지 않다는 것을 의미합니다 (점수는 비할 수 없거나, 사건 반복은 <code>lockTtl</code> 보다는 더 길게 막혔습니다) 또는 상점이 기록될 때 실패한 때문에, 재기는 핸들러를 다시 달릴지도 모릅니다.</li>
<li>응답이 개인 또는 지불 데이터를 포함 할 때 <code>encryption</code>에 턴, endpoint가 첫 번째 기록을 저장하기 전에. 비밀 관리자에서 키를 유지, 위의 세 단계에서 회전, 그리고 <code>ttl</code> 이전에 키를 제거하지 않습니다.</li>
<li>결제 프로바이더를 사용자 ID와 idempotency 키에서 파생된 키로 충전 후 실패를 커버합니다.</li>
<li>여러 서비스가 하나의 Redis를 공유할 때, 각 하나의 키 접두사 (점포에서 <code>idem:</code>) 또는 자체 데이터베이스를 제공합니다. 기록 열쇠는 1개의 서비스 안에 유일한: 2개의 서비스는 각각 동일한 이름과 핸들 종류가 있고, 클라이언트는 둘 다에 1개의 열쇠를 보낼 수 있었습니다.</li>
<li>상태 확인을 계속, 이상적으로 조건부 데이터베이스 업데이트. idempotency 키는 하나의 시도의 retries를 deduplicates, 하지만 두 개의 키를 만드는 두 탭은 두 시도.</li>
<li>브라우저가 헤더를 보내도록 합시다. 크로스 리긴 클라이언트의 경우, <code>Idempotency-Key</code>을 CORS <code>allowedHeaders</code>, <code>Idempotent-Replayed</code> 및 <code>Retry-After</code>를 <code>exposedHeaders</code>에 추가합니다.</li>
<li>작은 idempotent 응답을 유지하십시오. 전체 응답 몸은 저장되고, 포장은 크기 한계가 아직 없습니다.</li>
</ul>
<h2 id="the-store-contract">상점 계약</h2>
<p>튜토리얼은 TypeORM과, Redis를 위해 Drizzle과 저장소를 썼습니다. 이 섹션은 <code>IdempotencyStore</code>이 다른 ORM과 하나씩 작성해야 할 것을 요약합니다. 패키지 README의 "점포를 증정"에는 모든 방법이 세부 사항이 있습니다.</p>
<p><strong>Registration.</strong> 저장소는 <code>registerSource(this)</code>을 주입 가능한 <code>IdempotencyStorage</code>를 구성기에 호출하는 정규적인 단일턴 프로바이더입니다. 레지스트리는 한 번에 모양을 체크하고 <code>replace: true</code>를 통과하지 않고 두 번째 등록을 거부하고 <code>IdempotencyModule</code> 초기화 될 때 잠금을 해제하고 사용중인 저장소를 기록합니다. 등록된 것은 없는 모듈이 <code>InMemoryIdempotencyStore</code>를 사용하며, 한 인스턴스가 다른 것과 공유할 수 없으며, 다시 시작에 기록이 잃습니다. <code>NODE_ENV=production</code>로, 시작은 대신 실패, 당신이 <code>allowInMemoryStorage: true</code>을 설정하지 않는 한, 모든 재시작 또는 배포에 기록을 잃을 수.</p>
<p><strong>이 방법.</strong> 모든 네는 원자입니다. 각 하나는 키를 보유하고, 별도의 쓰기에 따라 읽는 것을 두 번의 요청을 실행하는 핸들러를 갖게합니다. 두 배의 충전은 방지해야 합니다. 아무도 거래가 걸립니다 : idempotency 레코드는 자체에 작성되며, 비즈니스 거래의 일부가 아닙니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>무엇을 의미한다.</th>
<th>원자를 유지하는 방법</th>
</tr>
</thead>
<tbody><tr>
<td><code>acquire(key, owner, fingerprint, lockTtl)</code></td>
<td>잠금을 무료로 또는 만료된 키에 가져 오거나, 또는 그것을 발견한 기록을 반환</td>
<td>동일한 문에서 만료된 행을 초과하는 한 삽입, 그래서 많은 동시 호출자 정확히 하나의 승리; 다른 사람은 승자의 기록을 읽는다</td>
</tr>
<tr>
<td><code>complete(key, owner, response, ttl)</code></td>
<td>소유자의 라이브 잠금을 완료된 기록으로 전환</td>
<td>비교 및 세트 : 소유자 및 만료 검사는 <code>WHERE</code>의 진술에 있습니다.</td>
</tr>
<tr>
<td><code>release(key, owner)</code></td>
<td>소유자의 라이브 잠금을 삭제, 그래서 재try는 핸들러를 실행할 수 있습니다</td>
<td><code>complete()</code>과 비교 및 세트</td>
</tr>
<tr>
<td><code>extend(key, owner, lockTtl)</code></td>
<td>Renews 소유자의 라이브 잠금</td>
<td><code>complete()</code>과 비교 및 세트</td>
</tr>
</tbody></table>
<p>Prisma. Drizzle 및 TypeORM 상점은 같은 테이블과 함께 모델입니다.</p>
<ul>
<li><strong>acquire()</strong>은 <code>INSERT ... ON CONFLICT (key_hash) DO UPDATE ... WHERE expires_at &lt;= now RETURNING</code>입니다. Prisma의 <code>upsert()</code>는 업데이트에 조건이 없습니다. 그래서 <code>$queryRaw</code>를 사용하십시오. 행이 다시 올 때, 기록을 읽어 다른 상점이 될 때.</li>
<li><code>complete()</code>, <code>release()</code> 및 <code>extend()</code>는 <code>owner</code> 및 <code>WHERE</code>의 만료를 넣어 행을 계산합니다. <code>updateMany()</code> 또는 <code>deleteMany()</code> <code>keyHash</code>, <code>owner</code> 및 <code>gt: now</code> 필터 <code>expiresAt</code> <code>where</code> 및 <code>count === 1</code>. <code>update()</code> 후 <code>findUnique()</code> : 먼저 읽습니다.</li>
<li>응답 열은 <code>jsonb</code>보다 <code>json</code>이므로 ORM : <code>jsonb</code>는 문자열 내부 <code>\\u0000</code>를 거부하며 응답 몸은 하나 포함 할 수 있습니다.</li>
</ul>
<p><code>@nestjs/idempotency/testing</code>의 스위트와 함께 <strong>테스트</strong>, Drizzle, TypeORM 및 Redis 매장으로. <code>idempotencyStoreContract()</code>는 어떤 테스트 러너에 대 한 케이스를 반환 합니다. <code>concurrent: true</code> 경주 각 키에 대 한 16 통화; 연결 풀과 PostgreSQL에 대 한 실행, 정말 오버랩 전화. <code>advanceTime</code>는 만료된 케이스를 위한 상점의 시계를 이동하고, 실제 시간에 기다리지 않고.</p>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>IdempotencyModule.forRoot()</code>은 이러한 옵션을 가지고 있습니다. <code>forRootAsync()</code>는 <code>isGlobal</code> 및 <code>imports</code>를 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> 옆에 상단 레벨에서 가져와 공장이 나머지를 반환합니다. <code>header</code>, <code>replayHeaders</code>, <code>storeTimeout</code>, <code>encryption</code>, <code>allowInMemoryStorage</code> 및 <code>isGlobal</code>를 제외한 모든 옵션은 <code>@Idempotent()</code>의 클래스 또는 핸들러에 따라 설정할 수 있으며, 모듈의 필드에 의해 병합된 필드가 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>required</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>IDEMPOTENCY_KEY_REQUIRED</code> 키를 사용하지 않고 통화를 거부합니다. 결제 엔드포인트 idempotent를 확인하십시오. <a href="#/reliability/idempotency#make-the-payment-endpoint-idempotent">↗ Make the payment endpoint idempotent</a></td>
</tr>
<tr>
<td><code>scope</code></td>
<td>함수, 객체 또는 <code>false</code></td>
<td>아무도</td>
<td>사용자 ID와 같은 주요 네임스페이스. 객체는 <code>http</code>, <code>graphql</code> 및 <code>rpc</code> 아래 컨텍스트당 하나의 함수를 가지고 있습니다. <code>false</code>는 목적에 하나의 네임스페이스를 공유합니다.</td>
</tr>
<tr>
<td><code>ttl</code></td>
<td><code>Duration</code></td>
<td><code>'24h'</code></td>
<td>완료된 결과가 재생되는 방법. Tune TTLs 및 실패 처리. <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">↗ Tune TTLs and failure handling</a></td>
</tr>
<tr>
<td><code>lockTtl</code></td>
<td><code>Duration</code></td>
<td><code>'60s'</code></td>
<td>몇 가지 간단한 잠금이 갱신 중지 후 살아남는 방법. 잠금은 모든 <code>lockTtl / 3</code>을 갱신됩니다.</td>
</tr>
<tr>
<td><code>maxLockHold</code></td>
<td><code>Duration</code></td>
<td><code>'1h'</code></td>
<td>긴 실행 핸들이 갱신되는 것을 유지하는 방법. Tune TTLs 및 실패 취급을 보십시오. <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">↗ Tune TTLs and failure handling</a></td>
</tr>
<tr>
<td><code>retryAfter</code></td>
<td><code>Duration</code></td>
<td><code>'1s'</code></td>
<td><code>IDEMPOTENCY_KEY_IN_USE</code>, 전체 초에서 전송 대기, 위로 돌.</td>
</tr>
<tr>
<td><code>keyFrom</code></td>
<td>소스, 또는 컨텍스트당 원 소스</td>
<td>아래를 참조하십시오.</td>
<td>키가 제공되는 곳: <code>header</code>, <code>arg</code> (GraphQL), <code>payload</code> (microservices) 또는 <code>ExecutionContext</code>의 기능.</td>
</tr>
<tr>
<td><code>fingerprint</code></td>
<td><code>(payload, context) =&gt; unknown</code></td>
<td>전체 페이로드</td>
<td>재가 반복해야 하는 것은. 방법 및 URL, GraphQL 필드 또는 메시지 패턴, 그리고 범위는 항상 계산.</td>
</tr>
<tr>
<td><code>storeIf</code></td>
<td><code>(status, error) =&gt; boolean</code></td>
<td><code>status &lt; 500</code></td>
<td>어떤 결과를 저장하고 재생합니다. 다른 사람은 열쇠를 풀어 놓습니다.</td>
</tr>
<tr>
<td><code>header</code></td>
<td><code>string</code></td>
<td><code>'Idempotency-Key'</code></td>
<td>HTTP 헤더, GraphQL에 의해 읽은, 그리고 마이크로서비스를 위한 수송 헤더 이름.</td>
</tr>
<tr>
<td><code>replayHeaders</code></td>
<td><code>string[]</code></td>
<td>아무도</td>
<td>응답 헤더는 <code>Location</code>, <code>Content-Type</code>, <code>Content-Language</code>, <code>Content-Location</code>, <code>ETag</code> 및 <code>Last-Modified</code>에 추가되었습니다. <code>Set-Cookie</code> 및 헤더는 모든 응답에 대한 플랫폼 쓰기가 시작될 때 거부됩니다.</td>
</tr>
<tr>
<td><code>storeTimeout</code></td>
<td><code>Duration</code></td>
<td><code>'10s'</code></td>
<td>각 상점 통화 (<code>acquire()</code>, <code>complete()</code>, <code>release()</code> 및 <code>extend()</code>)가 걸릴 수 있습니다. <a href="#/reliability/idempotency#errors">오류</a>를 참조하십시오.</td>
</tr>
<tr>
<td><code>encryption</code></td>
<td><code>keys</code>과 객체</td>
<td>꺼져</td>
<td>저장된 기록의 AES-256-GCM 암호화. <code>keys</code>는 32 바이트 버퍼 또는 문자열을 적어도 32 문자, 최신 최초의 나열합니다. 저장 된 영수증을 참조하십시오. <a href="#/reliability/idempotency#encrypt-stored-receipts">↗ Encrypt stored receipts</a></td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>등록된 상점 없이 생산 앱 시작을 해보자.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>모듈을 전 세계 등록합니다.</td>
</tr>
</tbody></table>
<p>모든 내구는 밀리 초 또는 <code>'45s'</code>, <code>'48h'</code> 또는 <code>'7d'</code>와 같은 문자열을 포함합니다.</p>
<p>키는 기본적으로이 소스에서 온다:</p>
<table>
<thead>
<tr>
<th>Context에</th>
<th>기본 소스</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP</td>
<td><code>Idempotency-Key</code> <code>header</code> (<code>header</code> 옵션)</td>
</tr>
<tr>
<td>GraphQL</td>
<td>mutation의 <code>idempotencyKey</code> 인수, 그 후 헤더</td>
</tr>
<tr>
<td>마이크로서비스</td>
<td>payload의 <code>idempotencyKey</code> 속성, 그 다음 <code>header</code>에 의해 지명 <code>header</code></td>
</tr>
</tbody></table>
<p>키는 1 ~ 255 인쇄 가능한 ASCII 문자입니다. 숫자로 페이로드 수를 계산합니다.</p>
<h3 id="events">이벤트</h3>
<p><code>IdempotencyEvents.events$</code>는 모든 사건을 방출하고, 각각은 진단 수로에 간행됩니다. 각 탑재량에는 <code>type</code>, <code>context</code> (<code>'http'</code>, <code>'graphql'</code> 또는 <code>'rpc'</code>), <code>handler</code> (<code>OrdersController.pay</code>와 같은), <code>key</code> 및, 있을 때, <code>scope</code>가 있습니다.</p>
<table>
<thead>
<tr>
<th>타입</th>
<th>(주)</th>
<th>Payload 유형</th>
<th>다른 필드</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>replayed</code></td>
<td><code>nestjs:idempotency:replayed</code></td>
<td><code>IdempotencyReplayedEvent</code></td>
<td><code>status</code></td>
<td>재량은 저장된 결과, 또는 중복된 사건이 건너 뛰었습니다</td>
</tr>
<tr>
<td><code>rejected</code></td>
<td><code>nestjs:idempotency:rejected</code></td>
<td><code>IdempotencyRejectedEvent</code></td>
<td><code>code</code>, <code>status</code></td>
<td>호출은 핸들러 랜 전에 거부되었다. <code>IDEMPOTENCY_KEY_REQUIRED</code> 및 <code>IDEMPOTENCY_KEY_INVALID</code>에 대한 <code>key</code>이 없습니다.</td>
</tr>
<tr>
<td><code>lock-lost</code></td>
<td><code>nestjs:idempotency:lock-lost</code></td>
<td><code>IdempotencyLockLostEvent</code></td>
<td><code>phase</code> (<code>'extend'</code>, <code>'complete'</code> 또는 <code>'release'</code>)</td>
<td>시도의 결과가 저장소에 있지 않다, 그래서 재부는 다시 핸들러를 실행할 수 있습니다</td>
</tr>
</tbody></table>
<p><code>IdempotencyEvent</code>은 3개의 탑재량 유형의 조합입니다.</p>
<h3 id="errors">오류</h3>
<p>거부는 <code>IdempotencyErrorCode</code>로 입력된 이 코드 중 하나를 수행한다. HTTP에, <code>code</code>는 응답 몸에 있습니다. GraphQL에서 <code>httpStatus</code> 및 409, <code>retryAfter</code>의 필드 오류의 <code>extensions</code>입니다. 마이크로서비스에서 <code>RpcException</code> 페이로드는 <code>status</code>, <code>code</code>, <code>statusCode</code>, <code>message</code> 및 409, <code>retryAfter</code>를 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>Code</th>
<th>상태</th>
<th>메시지</th>
<th>원인</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDEMPOTENCY_KEY_REQUIRED</code></td>
<td>400</td>
<td>idempotency 열쇠는 이 가동을 위해 요구됩니다.</td>
<td><code>required: true</code>과 함께 키가 없습니다.</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_KEY_INVALID</code></td>
<td>400</td>
<td>idempotency 열쇠는 1개에서 255 인쇄할 수 있는 ASCII 특성이어야 합니다.</td>
<td>너무 길다. 다른 문자가 있거나 문자열이나 숫자가 없습니다.</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_KEY_IN_USE</code></td>
<td><code>Retry-After</code>과 409</td>
<td>이 idempotency 열쇠를 가진 요구는 아직도 가공되고 있습니다.</td>
<td>열쇠를 가진 첫번째 호출은 아직도 달리고 있습니다</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_KEY_REUSED</code></td>
<td>422</td>
<td>이 idempotency 열쇠는 이미 다른 요구에 사용되었습니다.</td>
<td>다른 지문을 가진 동일한 열쇠</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_RECORD_UNREADABLE</code></td>
<td>500</td>
<td>이 idempotency 열쇠를 위한 저장한 결과는 읽을 수 없었습니다.</td>
<td>저장된 기록은, 예를 들면 그것의 열쇠가 제거되기 때문에 해독하는 실패합니다</td>
</tr>
</tbody></table>
<p><code>storeTimeout</code>보다 더 오래 걸리는 상점 통화는 실패합니다. timed-out <code>acquire()</code>는 <code>@nestjs/idempotency</code>에서 내보내기되는 <code>IdempotencyStoreTimeoutError</code>를 가진 요구에, 실패합니다. timed-out <code>complete()</code> 또는 <code>release()</code>는 분실된 자물쇠로 보고되고, 결과는 여전히 칭호에 갑니다.</p>
`,
  en: `<p><code>@nestjs/idempotency</code> makes routes, GraphQL mutations and message handlers safe to retry: each <code>Idempotency-Key</code> runs the handler once, and retries get its result.</p>
<p>A customer of an online store for cat food and supplies pays for salmon kibble and cat litter in the store's mobile app, on a phone on a train. The app sends <code>POST /orders/ord_1001/pay</code>. The server charges the card through the payment provider, but the response never reaches the phone. The app can't tell a lost request from a lost response, so it retries. Without protection, the retry goes wrong in one of two ways:</p>
<ul>
<li>It arrives after the first request finished. The order is already <code>paid</code>, so the customer gets an error for a payment that went through.</li>
<li>It arrives while the first request is still waiting for the payment provider. Both requests pass the "is the order still pending?" check, and the card is charged twice.</li>
</ul>
<p>An <strong>idempotency key</strong> fixes both. The client generates a unique key for each payment attempt and sends it in the <code>Idempotency-Key</code> header with every retry. The server runs the handler once per key, stores the result, and answers every retry with that result. <code>@nestjs/idempotency</code> implements this for HTTP routes, GraphQL mutations and microservice handlers with one decorator, <code>@Idempotent()</code>. Its HTTP behavior follows the IETF <a href="https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/">Idempotency-Key header draft</a>.</p>
<p>In this tutorial, you'll make the payment endpoint idempotent, teach the mobile app to retry safely, move the keys to PostgreSQL (or to Redis), encrypt the stored receipts, protect the GraphQL mutation, and deduplicate the <code>order.paid</code> events that the shipping service consumes.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>This tutorial starts from the store's order API, which already has:</p>
<ul>
<li>An <code>OrdersModule</code> with an <code>OrdersService</code> and an <code>OrdersController</code>. An <code>Order</code> has an <code>id</code>, a <code>userId</code>, <code>items</code>, a <code>total</code> in cents, and a <code>status</code> of <code>'pending'</code>, <code>'paid'</code>, <code>'shipped'</code> or <code>'refunded'</code>.</li>
<li>A <code>PaymentProviderClient</code> that wraps the payment provider's SDK. It throws a 402 <code>HttpException</code> when a card is declined, and a <code>ServiceUnavailableException</code> (503) when the provider is down.</li>
<li>An <code>AuthGuard</code> that validates the bearer token and sets <code>req.user</code> (see <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Authentication</a>), plus a <code>@CurrentUser()</code> parameter decorator that reads it.</li>
<li>A global <code>ValidationPipe</code>, and a TCP client for the shipping service, registered as <code>SHIPPING_SERVICE</code>.</li>
<li>Its data in PostgreSQL, through Drizzle, with the database registered by <code>@nestjs/drizzle</code> (see <a href="#/data/drizzle">Drizzle</a>). Using TypeORM? <a href="#/reliability/idempotency#store-keys-in-postgresql">Store keys in PostgreSQL</a> ends with the store for TypeORM.</li>
</ul>
<p>This is the method we need to protect:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async pay(orderId: string, user: User, dto: PayOrderDto): Promise&lt;PaymentReceipt&gt; {
  const order = this.ordersRepository.findOwned(orderId, user.id);
  if (order.status !== 'pending') {
    throw new ConflictException(\`Order \${order.id} is already \${order.status}\`);
  }
  const charge = await this.paymentProviderClient.charge({
    amount: order.total,
    paymentMethod: dto.paymentMethod,
    reference: order.id,
  });
  this.ordersRepository.markPaid(order.id);
  this.shipping.emit('order.paid', {
    eventId: \`order-paid:\${order.id}\`,
    orderId: order.id,
  });

  return {
    orderId: order.id,
    receiptId: charge.id,
    amount: charge.amount,
    cardLast4: charge.cardLast4,
    paidAt: charge.createdAt,
  };
}</code></pre>
<p>The status check can't stop a double charge on its own: two requests that arrive together both see <code>pending</code> before either one reaches <code>markPaid()</code>.</p>
<p>Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/idempotency</code></pre>
<h2 id="make-the-payment-endpoint-idempotent">Make the payment endpoint idempotent</h2>
<p>Register <code>IdempotencyModule</code> once, in the root module:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import type { User } from './orders/order.js';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    IdempotencyModule.forRoot({
      // Runs after guards, so req.user is set. Keys never collide across users.
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
})
export class AppModule {}</code></pre>
<p>The module is global. It registers one app-wide interceptor, which does nothing for handlers that aren't marked with <code>@Idempotent()</code>, so no other route changes behavior.</p>
<p><code>scope</code> gives every user's keys their own namespace. Without it, all clients share one namespace, and a key that one user picks could replay another user's receipt. With it, Alice and Bob can both send <code>Idempotency-Key: 1</code> without ever seeing each other's results. Because guards run before interceptors, <code>req.user</code> is already set when <code>scope</code> runs, and an unauthenticated request is rejected before it can use up a key. If a signed-in user calls an <code>@Idempotent()</code> handler that has no <code>scope</code>, the module logs a warning, once for each handler. Where one shared namespace is deliberate, such as a webhook keyed by the provider's event ids, set <code>scope: false</code>.</p>
<p>Now mark the handler:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { Idempotent } from '@nestjs/idempotency';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { PayOrderDto } from './dto/pay-order.dto.js';
import type { User } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
@UseGuards(AuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':id/pay')
  @Idempotent({ required: true })
  pay(
    @Param('id') id: string,
    @Body() dto: PayOrderDto,
    @CurrentUser() user: User,
  ) {
    return this.ordersService.pay(id, user, dto);
  }
}</code></pre>
<p><code>required: true</code> rejects a request without a key with a 400 <code>IDEMPOTENCY_KEY_REQUIRED</code> error, before the handler runs. A payment without a key can't be retried safely, so it's better to refuse it than to charge the card unprotected.</p>
<p>Here's what happens to a request that carries a key:</p>
<ol>
<li>The interceptor computes a <strong>fingerprint</strong> of the request: a SHA-256 hash of the scope, the method, the URL (which includes the order id) and the body, with object keys sorted.</li>
<li>It atomically takes a lock on the <strong>record key</strong> <code>&lt;scope&gt;:&lt;key&gt;</code>, for example <code>usr_alice:5e0f6d0e-…</code>. If a record already exists, the handler doesn't run (see the table below). While the handler runs, the interceptor keeps renewing the lock, so a slow handler never loses it to a retry.</li>
<li>The handler runs. When it finishes, the lock becomes a completed record that holds the response: the status code, the body, and the headers from a short allowlist (<code>Location</code>, <code>Content-Type</code>, <code>Content-Language</code>, <code>Content-Location</code>, <code>ETag</code> and <code>Last-Modified</code>) if the handler or a middleware set them. They describe the stored body, so a retry sent with another <code>Accept-Language</code> still gets the stored body's <code>Content-Language</code>. Cookies, CORS and rate-limit headers belong to the original request and are never replayed.</li>
</ol>
<p>Every later request with the same key gets one of these answers:</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Response</th>
</tr>
</thead>
<tbody><tr>
<td>The first request is still running</td>
<td>409 <code>IDEMPOTENCY_KEY_IN_USE</code>, with a <code>Retry-After</code> header</td>
</tr>
<tr>
<td>The first request completed</td>
<td>The stored status and body, plus <code>Idempotent-Replayed: true</code>. The handler doesn't run.</td>
</tr>
<tr>
<td>Same key, but a different body or URL</td>
<td>422 <code>IDEMPOTENCY_KEY_REUSED</code></td>
</tr>
</tbody></table>
<p>Errors can be stored too. <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">Tune TTLs and failure handling</a> covers which ones.</p>
<p>Because the interceptor is global, it runs outside the interceptors of your controllers and handlers. The stored body is exactly what the client received, after serializers and other interceptors ran, and a replay skips all of them. Pipes run inside it, so a <code>ValidationPipe</code> 400 is stored like any other client error. Other global interceptors are a different matter, as the production checklist explains.</p>
<p>Until you <a href="#/reliability/idempotency#store-keys-in-postgresql">store keys in PostgreSQL</a>, records live in memory, in the default <code>InMemoryIdempotencyStore</code>. That's fine for a single instance in development, but every instance of the API has its own records, and they're lost on restart. When <code>NODE_ENV</code> is <code>production</code>, the app refuses to start this way, with an error that says how to register a store.</p>
<h2 id="send-keys-from-the-mobile-app">Send keys from the mobile app</h2>
<p>The server can only deduplicate what the client sends consistently. The app follows two rules:</p>
<ul>
<li>It creates the key when the customer taps <strong>Pay</strong>, not once per request. Every retry of that payment sends the same key, even after the app is killed and restarted, so the key is saved with the pending payment.</li>
<li>It creates a new key only for a new decision by the customer, such as choosing another card after a decline. Sending an old key with a different body is a 422.</li>
</ul>
<pre data-lang='typescript title="mobile/pay-order.ts"'><code>export interface Receipt {
  orderId: string;
  receiptId: string;
  amount: number;
  cardLast4: string;
  paidAt: string;
}

export interface PendingPayment {
  orderId: string;
  paymentMethod: string;
  idempotencyKey: string;
}

export class PaymentError extends Error {
  constructor(
    readonly status: number,
    readonly body: { code?: string; message?: string },
  ) {
    super(body.message ?? \`Payment failed with status \${status}\`);
  }
}

// Call when the customer taps "Pay", and save the result with the order
// (for example in AsyncStorage). Retries, even after an app restart, reuse it.
export function startPayment(orderId: string, paymentMethod: string): PendingPayment {
  return { orderId, paymentMethod, idempotencyKey: crypto.randomUUID() };
}

export async function payOrder(
  apiUrl: string,
  token: string,
  payment: PendingPayment,
  maxAttempts = 5,
): Promise&lt;Receipt&gt; {
  for (let attempt = 1; ; attempt++) {
    const backoff = 250 * 2 ** (attempt - 1);
    let res: Response;
    try {
      res = await fetch(\`\${apiUrl}/orders/\${payment.orderId}/pay\`, {
        method: 'POST',
        headers: {
          Authorization: \`Bearer \${token}\`,
          'Content-Type': 'application/json',
          'Idempotency-Key': payment.idempotencyKey,
        },
        body: JSON.stringify({ paymentMethod: payment.paymentMethod }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch (err) {
      // No response: the card may or may not have been charged. Same key, try again.
      if (attempt &gt;= maxAttempts) {
        throw err;
      }
      await sleep(backoff);
      continue;
    }
    if (res.ok) {
      return res.json(); // the first result, even if Idempotent-Replayed: true
    }
    const body = await res.json().catch(() =&gt; ({})); // a proxy's 502 page isn't JSON
    const retryable =
      res.status &gt;= 500 || // the server released the key
      res.status === 429 ||
      body.code === 'IDEMPOTENCY_KEY_IN_USE'; // the first attempt is still running
    if (!retryable || attempt &gt;= maxAttempts) {
      throw new PaymentError(res.status, body);
    }
    const retryAfter = Number(res.headers.get('Retry-After'));
    await sleep(retryAfter &gt; 0 ? retryAfter * 1000 : backoff);
  }
}

const sleep = (ms: number) =&gt; new Promise((resolve) =&gt; setTimeout(resolve, ms));</code></pre>
<p><code>crypto.randomUUID()</code> is available in browsers and Node.js. In React Native, use a UUID library, such as <code>randomUUID()</code> from <code>expo-crypto</code>.</p>
<p>These are the responses the app can get, and what they mean for a retry:</p>
<table>
<thead>
<tr>
<th>Response</th>
<th>Meaning</th>
<th>Retry with the same key?</th>
</tr>
</thead>
<tbody><tr>
<td>No response (network error, timeout)</td>
<td>The card may or may not have been charged</td>
<td>Yes</td>
</tr>
<tr>
<td>2xx</td>
<td>Done. With <code>Idempotent-Replayed: true</code>, it's the first attempt's result</td>
<td>No, show the receipt</td>
</tr>
<tr>
<td>409 with the code <code>IDEMPOTENCY_KEY_IN_USE</code></td>
<td>The first attempt is still running</td>
<td>Yes, after <code>Retry-After</code> seconds</td>
</tr>
<tr>
<td>5xx</td>
<td>The attempt failed, and the server released the key</td>
<td>Yes, with backoff</td>
</tr>
<tr>
<td>429</td>
<td>Rate limited before the handler ran</td>
<td>Yes, after <code>Retry-After</code> seconds</td>
</tr>
<tr>
<td>422 <code>IDEMPOTENCY_KEY_REUSED</code></td>
<td>A bug: the key was reused for a different request</td>
<td>No</td>
</tr>
<tr>
<td>Any other 4xx: 400, 402 (declined), 404, 409 (already paid)</td>
<td>Final. Every retry with this key gets the same answer</td>
<td>No. Show the error; a new attempt gets a new key</td>
</tr>
</tbody></table>
<p>Check <code>code</code>, not just the status. A 409 can also mean that the order is already paid, and that one is final.</p>
<h2 id="store-keys-in-postgresql">Store keys in PostgreSQL</h2>
<p>The in-memory store isn't enough in production. Its records vanish whenever the process stops, on every deploy or replaced container, so a retry that arrives afterwards runs the payment again. And once the API runs on more than one instance, a retry that lands on another instance wouldn't find the record, and two instances could both take the lock. The records need a shared store that can "create unless it exists" atomically.</p>
<p><code>@nestjs/idempotency</code> doesn't ship one. It defines the contract, the <code>IdempotencyStore</code> interface, and you implement it in a provider of your app, with the database or the Redis client it already has. The interface has four methods. Each one takes the record key and an owner first, and durations arrive in whole milliseconds:</p>
<ul>
<li><code>acquire(key, owner, fingerprint, lockTtl)</code> creates the lock, or returns the existing record: in flight, or completed with its response. It must be atomic: of any number of concurrent calls for a free key, exactly one may win.</li>
<li><code>complete(key, owner, response, ttl)</code> turns the lock into a completed record, if <code>owner</code> still holds it.</li>
<li><code>release(key, owner)</code> deletes the lock, if <code>owner</code> still holds it, so a retry can run the handler again.</li>
<li><code>extend(key, owner, lockTtl)</code> resets the lock's expiry to <code>lockTtl</code> from now, if <code>owner</code> still holds it. The interceptor calls it every <code>lockTtl / 3</code> while the handler runs and its result is being stored.</li>
</ul>
<p><code>owner</code> is a random id for each attempt, known as a fencing token. If an attempt stops renewing its lock (its instance crashed, say) and a retry takes over after <code>lockTtl</code>, the old attempt's <code>extend()</code>, <code>complete()</code> or <code>release()</code> does nothing, instead of overwriting the retry's record. So "if <code>owner</code> still holds it" has to be checked in the same atomic operation that writes: checked in a separate read first, a takeover could slip in between.</p>
<p>This section shows that store twice: first with Drizzle, which is the tutorial's path, and then, under "With TypeORM" at the end of the section, the same store for an application whose ORM is TypeORM. Take one of the two.</p>
<p>The store keeps its data in PostgreSQL, with Drizzle, so the records get a table in its Drizzle schema:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import type { IdempotencyStoredPayload } from '@nestjs/idempotency';
import { bigint, index, json, pgTable, text } from 'drizzle-orm/pg-core';

/** One row per idempotency record: an in-flight lock, or a completed response. */
export const idempotencyKeys = pgTable(
  'idempotency_keys',
  {
    // SHA-256 of the record key: keys can be longer than an index entry allows.
    keyHash: text('key_hash').primaryKey(),
    key: text('key').notNull(),
    fingerprint: text('fingerprint').notNull(),
    // The attempt holding the lock; null once the record is completed.
    owner: text('owner'),
    // null while in flight. json, not jsonb: jsonb rejects "\\u0000" in strings.
    response: json('response').$type&lt;IdempotencyStoredPayload&gt;(),
    // Epoch milliseconds.
    expiresAt: bigint('expires_at', { mode: 'number' }).notNull(),
  },
  (table) =&gt; [index('idempotency_keys_expires_at_idx').on(table.expiresAt)],
);</code></pre>
<p>The primary key is a SHA-256 hash of the record key, because record keys (a scope, the client's key and, for GraphQL, the field's path) can be longer than PostgreSQL allows in an index entry. The response is <code>json</code> rather than <code>jsonb</code>, because <code>jsonb</code> rejects a <code>\\u0000</code> inside a string, and a response body can contain one. Generate the migration with drizzle-kit, and apply it with <code>npx drizzle-kit migrate</code> as usual:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=idempotency</code></pre>
<pre data-lang='sql title="drizzle/0000_idempotency.sql"'><code>CREATE TABLE "idempotency_keys" (
	"key_hash" text PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"fingerprint" text NOT NULL,
	"owner" text,
	"response" json,
	"expires_at" bigint NOT NULL
);
--&gt; statement-breakpoint
CREATE INDEX "idempotency_keys_expires_at_idx" ON "idempotency_keys" USING btree ("expires_at");</code></pre>
<p>The store implements each method with Drizzle's query builder. It injects the database with <code>@InjectDrizzle()</code> from <code>@nestjs/drizzle</code>, and the constructor registers the store with <code>IdempotencyStorage</code>, a registry that <code>IdempotencyModule</code> exports:</p>
<pre data-lang='typescript title="idempotency/drizzle-idempotency.store"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import {
  IdempotencyStorage,
  type IdempotencyAcquireResult,
  type IdempotencyStore,
  type IdempotencyStoredPayload,
} from '@nestjs/idempotency';
import { and, eq, gt, inArray, lte } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { createHash } from 'node:crypto';
import { idempotencyKeys } from '../database/schema.js';

export type Database = NodePgDatabase;

const { keyHash, owner: ownerColumn, expiresAt } = idempotencyKeys;

@Injectable()
export class DrizzleIdempotencyStore implements IdempotencyStore {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    storage: IdempotencyStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(
    key: string,
    owner: string,
    fingerprint: string,
    lockTtl: number,
  ): Promise&lt;IdempotencyAcquireResult&gt; {
    const hash = hashOf(key);
    // A second round only happens when the row was released or expired
    // between the two statements below.
    for (let attempt = 0; attempt &lt; 5; attempt++) {
      const now = Date.now();
      const lock = { fingerprint, owner, response: null, expiresAt: now + lockTtl };
      // Insert the lock, or take over an expired row. Of many concurrent
      // callers, PostgreSQL lets one write, and re-checks \`setWhere\` for the
      // others against the winner's row: they get no row back.
      const taken = await this.db
        .insert(idempotencyKeys)
        .values({ keyHash: hash, key, ...lock })
        .onConflictDoUpdate({
          target: keyHash,
          set: lock,
          setWhere: lte(expiresAt, now),
        })
        .returning({ keyHash });
      if (taken.length) {
        return { state: 'acquired' };
      }

      // Someone else holds the key: report their lock or record.
      const [row] = await this.db
        .select()
        .from(idempotencyKeys)
        .where(eq(keyHash, hash));
      if (row &amp;&amp; row.expiresAt &gt; now) {
        return row.response === null
          ? { state: 'in-flight', fingerprint: row.fingerprint }
          : { state: 'completed', fingerprint: row.fingerprint, response: row.response };
      }
    }
    throw new Error(\`The idempotency record for "\${key}" kept changing; try again\`);
  }

  async complete(
    key: string,
    owner: string,
    response: IdempotencyStoredPayload,
    ttl: number,
  ): Promise&lt;boolean&gt; {
    const now = Date.now();
    const done = await this.db
      .update(idempotencyKeys)
      .set({ owner: null, response, expiresAt: now + ttl })
      .where(this.ownedBy(key, owner, now))
      .returning({ keyHash });
    return done.length === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    const released = await this.db
      .delete(idempotencyKeys)
      .where(this.ownedBy(key, owner, Date.now()))
      .returning({ keyHash });
    return released.length === 1;
  }

  async extend(key: string, owner: string, lockTtl: number): Promise&lt;boolean&gt; {
    const now = Date.now();
    const extended = await this.db
      .update(idempotencyKeys)
      .set({ expiresAt: now + lockTtl })
      .where(this.ownedBy(key, owner, now))
      .returning({ keyHash });
    return extended.length === 1;
  }

  /**
   * Deletes up to \`limit\` expired rows, for a scheduled job. Expired rows are
   * already ignored, and reused by the next request with the same key.
   */
  async prune(limit = 1000): Promise&lt;number&gt; {
    const now = Date.now();
    const expired = this.db
      .select({ keyHash })
      .from(idempotencyKeys)
      .where(lte(expiresAt, now))
      .limit(limit);
    const deleted = await this.db
      .delete(idempotencyKeys)
      // Checks the expiry again: a row taken over since the subquery read it stays.
      .where(and(inArray(keyHash, expired), lte(expiresAt, now)))
      .returning({ keyHash });
    return deleted.length;
  }

  /** The caller's lock, if it still holds it and it hasn't expired. */
  private ownedBy(key: string, owner: string, now: number) {
    return and(eq(keyHash, hashOf(key)), eq(ownerColumn, owner), gt(expiresAt, now));
  }
}

function hashOf(key: string) {
  return createHash('sha256').update(key).digest('hex');
}</code></pre>
<p>The database is typed as <code>NodePgDatabase</code>, and the tests below cast their PGlite database to it, since the store only uses the query builder both drivers share. Each method is a single statement that PostgreSQL runs atomically, without a transaction:</p>
<ul>
<li><code>acquire()</code> inserts the lock, or takes over an expired row, with one <code>INSERT ... ON CONFLICT DO UPDATE ... WHERE expires_at &lt;= now</code>. When several callers race for a key, PostgreSQL lets one of them write and checks the <code>WHERE</code> again for the others against the winner's row, so they get no row back and read the winner's lock instead. If that row disappears in between (released, or expired), <code>acquire()</code> goes round again.</li>
<li><code>complete()</code>, <code>extend()</code> and <code>release()</code> check the owner, and that the lock hasn't expired, in the <code>WHERE</code> of the statement that writes. They count the rows that <code>returning()</code> gives back, which works the same on every Drizzle driver.</li>
<li>Expired rows are ignored at once, and the next request with the same key reuses its row. To delete the rest, call <code>prune()</code> from a scheduled job, for example with <code>@Interval()</code> from <code>@nestjs/schedule</code>. It checks the expiry again in the <code>DELETE</code> itself, so a row that a retry took over in the meantime stays.</li>
</ul>
<p>Expiry times come from each instance's clock (<code>Date.now()</code>), so keep the clocks in sync, as NTP does. Every idempotent request adds one or two statements to the connection pool, plus an <code>UPDATE</code> every <code>lockTtl / 3</code> while its handler runs.</p>
<p>The store is an ordinary provider. Register the database with <code>DrizzleModule</code> (see <a href="#/data/drizzle">Drizzle</a>), and add the store to the providers of <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { IdempotencyModule } from '@nestjs/idempotency';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DrizzleIdempotencyStore } from './idempotency/drizzle-idempotency.store.js';
import type { User } from './orders/order.js';
import { OrdersModule } from './orders/orders.module.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
    }),
    IdempotencyModule.forRoot({
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
  // Registers itself with IdempotencyStorage when Nest creates it.
  providers: [DrizzleIdempotencyStore],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The app reads <code>DATABASE_URL</code>, and, once receipts are encrypted, <code>IDEMPOTENCY_KEYS</code>, from <code>process.env</code>. An application loads its environment through <code>@nestjs/config</code>, with a validation schema that stops startup when a variable is missing, and injects <code>ConfigService</code> into these factories instead.</p>
</blockquote>
<p>At startup, the module logs the store it uses, <code>IdempotencyStorage: DrizzleIdempotencyStore</code>, and then it stops taking registrations:</p>
<ul>
<li>An app has one store. A second <code>registerSource()</code> call throws, naming both classes.</li>
<li>Register from the constructor of a singleton provider. The registry locks when <code>IdempotencyModule</code> initializes, so a store that registers later (from a lifecycle hook, per request, or in a lazy-loaded module) throws instead of being silently ignored.</li>
<li>Without a registered store, the module keeps records in memory. In production (<code>NODE_ENV=production</code>), it refuses to start that way, unless you set <code>allowInMemoryStorage: true</code>, which accepts that every restart or deploy forgets the records.</li>
</ul>
<p>Every store is tested with the same contract suite, which <code>@nestjs/idempotency/testing</code> exports as plain test cases for any test runner. It covers each method, the owner checks, expiry, and, with <code>concurrent</code>, the races that a store that reads and then writes gets wrong. The example project runs it against this store on PGlite, and on PostgreSQL through a <code>pg</code> pool, where 32 callers race for each key on up to 16 connections:</p>
<pre data-lang='typescript title="test/step-3.drizzle-store.spec"'><code>import { PGlite } from '@electric-sql/pglite';
import { IdempotencyStorage } from '@nestjs/idempotency';
import { idempotencyStoreContract } from '@nestjs/idempotency/testing';
import { drizzle as drizzlePglite } from 'drizzle-orm/pglite';
import { migrate as migratePglite } from 'drizzle-orm/pglite/migrator';
import { DrizzleIdempotencyStore, type Database } from '../src/idempotency/drizzle-idempotency.store.js';

const migrationsFolder = new URL('../drizzle', import.meta.url).pathname;
// ...
describe('DrizzleIdempotencyStore on PGlite', () =&gt; {
  let pglite: PGlite;
  let store: DrizzleIdempotencyStore;

  beforeAll(async () =&gt; {
    pglite = new PGlite();
    const db = drizzlePglite({ client: pglite });
    await migratePglite(db, { migrationsFolder }); // npx drizzle-kit migrate
    store = new DrizzleIdempotencyStore(db as unknown as Database, new IdempotencyStorage());
  });
  afterAll(() =&gt; pglite.close());

  describe('the IdempotencyStore contract', () =&gt; {
    // The store reads Date.now(): fake Date alone, so the driver keeps its timers.
    beforeEach(() =&gt; vi.useFakeTimers({ toFake: ['Date'] }));
    afterEach(() =&gt; vi.useRealTimers());

    // One store and one table for every case: each case uses keys of its own.
    const cases = idempotencyStoreContract(() =&gt; store, {
      advanceTime: (ms) =&gt; vi.setSystemTime(Date.now() + ms),
      concurrent: true,
    });
    for (const c of cases) {
      it(c.name, c.run);
    }
  });
  // ...
});</code></pre>
<p><strong>With TypeORM.</strong> The same store for an application whose ORM is TypeORM, on the same table. Drizzle stays the tutorial's path: take this store instead of the one above, not next to it. The table is an entity, and every column states its type, so that the TypeORM CLI, which loads it without decorator metadata, sees the same schema as the application:</p>
<pre data-lang='typescript title="typeorm/idempotency-key.entity"'><code>import { Column, Entity, Index, PrimaryColumn } from 'typeorm';

// The idempotency_keys table of the Drizzle schema in src/database/schema.ts, as an entity.
// Every column states its type, so the entity loads the same with or without emitted
// decorator metadata (the TypeORM CLI runs it through tsx, which emits none).

/** Reads a \`bigint\` column as a number: TypeORM returns it as a string. */
const epochMs = {
  to: (value: number) =&gt; value,
  from: (value: string) =&gt; Number(value),
};

/** One row per idempotency record: an in-flight lock, or a completed response. */
@Entity('idempotency_keys')
@Index('idempotency_keys_expires_at_idx', ['expiresAt'])
export class IdempotencyKeyEntity {
  // SHA-256 of the record key: keys can be longer than an index entry allows.
  @PrimaryColumn({ type: 'text', name: 'key_hash' })
  keyHash: string;

  @Column({ type: 'text' })
  key: string;

  @Column({ type: 'text' })
  fingerprint: string;

  // The attempt holding the lock; null once the record is completed.
  @Column({ type: 'text', nullable: true })
  owner: string | null;

  // null while in flight. json, not jsonb: jsonb rejects "\\u0000" in strings. An
  // IdempotencyStoredPayload, typed \`object\`: its \`unknown\` body doesn't fit TypeORM's insert types.
  @Column({ type: 'json', nullable: true })
  response: object | null;

  // Epoch milliseconds.
  @Column({ type: 'bigint', name: 'expires_at', transformer: epochMs })
  expiresAt: number;
}</code></pre>
<p>TypeORM returns a <code>bigint</code> column as a string, so a transformer reads <code>expiresAt</code> back as a number. The response column is typed <code>object</code> rather than <code>IdempotencyStoredPayload</code>, because the payload's <code>unknown</code> body doesn't fit TypeORM's insert types; the store casts it when it reads a record. The TypeORM CLI and <code>TypeOrmModule</code> share one set of options, in a data source file:</p>
<pre data-lang='typescript title="typeorm/data-source.ts"'><code>import { DataSource, type DataSourceOptions } from 'typeorm';
import { IdempotencyKeyEntity } from './idempotency-key.entity.js';
import { Idempotency1790321611502 } from './migrations/1790321611502-Idempotency.js';

/** What the application's TypeOrmModule and the TypeORM CLI share. */
export const dataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [IdempotencyKeyEntity],
  migrations: [Idempotency1790321611502],
} satisfies DataSourceOptions;

// The TypeORM CLI's data source: \`migration:generate\` compares the entities with this database.
export default new DataSource(dataSourceOptions);</code></pre>
<p>Generate the migration from the entity, apply it, and check that the entity and the database agree. The CLI needs a TypeScript loader for the data source file; this uses <code>tsx</code>:</p>
<pre data-lang="bash"><code>$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Idempotency -d src/typeorm/data-source.ts --pretty
Migration /store/src/typeorm/migrations/1790321611502-Idempotency.ts has been generated successfully.
$ npx tsx ./node_modules/typeorm/cli.js migration:run -d src/typeorm/data-source.ts
$ npx tsx ./node_modules/typeorm/cli.js migration:generate src/typeorm/migrations/Check -d src/typeorm/data-source.ts --check
No changes in database schema were found</code></pre>
<p>The migration it wrote, <code>1790321611502-Idempotency.ts</code>, is the <code>CREATE TABLE</code> and <code>CREATE INDEX</code> statements of the Drizzle migration, and <code>migrations</code> in the data source lists it. Now the store, under the same rules as the Drizzle one:</p>
<pre data-lang='typescript title="typeorm/typeorm-idempotency.store"'><code>import { Injectable } from '@nestjs/common';
import {
  IdempotencyStorage,
  type IdempotencyAcquireResult,
  type IdempotencyStore,
  type IdempotencyStoredPayload,
} from '@nestjs/idempotency';
import { createHash } from 'node:crypto';
import { DataSource, MoreThan } from 'typeorm';
import { IdempotencyKeyEntity } from './idempotency-key.entity.js';

/**
 * Keeps idempotency records in PostgreSQL, through TypeORM: the Drizzle
 * store, on the same table. Each method is a single statement, so the
 * guarantees hold with any number of API instances.
 */
@Injectable()
export class TypeOrmIdempotencyStore implements IdempotencyStore {
  constructor(
    private readonly dataSource: DataSource,
    storage: IdempotencyStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(
    key: string,
    owner: string,
    fingerprint: string,
    lockTtl: number,
  ): Promise&lt;IdempotencyAcquireResult&gt; {
    const hash = hashOf(key);
    // A second round only happens when the row was released or expired
    // between the two statements below.
    for (let attempt = 0; attempt &lt; 5; attempt++) {
      const now = Date.now();
      // Insert the lock, or take over an expired row. Of many concurrent
      // callers, PostgreSQL lets one write, and re-checks the overwrite
      // condition for the others against the winner's row: they get no row back.
      const { raw } = await this.dataSource
        .createQueryBuilder()
        .insert()
        .into(IdempotencyKeyEntity)
        .values({ keyHash: hash, key, fingerprint, owner, response: null, expiresAt: now + lockTtl })
        .orUpdate(['fingerprint', 'owner', 'response', 'expires_at'], ['key_hash'], {
          overwriteCondition: { where: 'idempotency_keys.expires_at &lt;= :now', parameters: { now } },
        })
        .returning(['keyHash'])
        .updateEntity(false)
        .execute();
      if ((raw as unknown[]).length === 1) {
        return { state: 'acquired' };
      }

      // Someone else holds the key: report their lock or record.
      const row = await this.dataSource.manager.findOneBy(IdempotencyKeyEntity, { keyHash: hash });
      if (row &amp;&amp; row.expiresAt &gt; now) {
        return row.response === null
          ? { state: 'in-flight', fingerprint: row.fingerprint }
          : { state: 'completed', fingerprint: row.fingerprint, response: row.response as IdempotencyStoredPayload };
      }
    }
    throw new Error(\`The idempotency record for "\${key}" kept changing; try again\`);
  }

  async complete(
    key: string,
    owner: string,
    response: IdempotencyStoredPayload,
    ttl: number,
  ): Promise&lt;boolean&gt; {
    const now = Date.now();
    const { affected } = await this.dataSource.manager.update(IdempotencyKeyEntity, ownedBy(key, owner, now), {
      owner: null,
      response,
      expiresAt: now + ttl,
    });
    return affected === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    const { affected } = await this.dataSource.manager.delete(IdempotencyKeyEntity, ownedBy(key, owner, Date.now()));
    return affected === 1;
  }

  async extend(key: string, owner: string, lockTtl: number): Promise&lt;boolean&gt; {
    const now = Date.now();
    const { affected } = await this.dataSource.manager.update(IdempotencyKeyEntity, ownedBy(key, owner, now), {
      expiresAt: now + lockTtl,
    });
    return affected === 1;
  }

  /**
   * Deletes up to \`limit\` expired rows, for a scheduled job. Expired rows are
   * already ignored, and reused by the next request with the same key.
   */
  async prune(limit = 1000): Promise&lt;number&gt; {
    const expired = this.dataSource.manager
      .createQueryBuilder(IdempotencyKeyEntity, 'expired')
      .select('expired.keyHash')
      .where('expired.expiresAt &lt;= :now')
      .limit(limit);
    const { affected } = await this.dataSource
      .createQueryBuilder()
      .delete()
      .from(IdempotencyKeyEntity)
      .where(\`key_hash IN (\${expired.getQuery()})\`)
      // Checks the expiry again: a row taken over since the subquery read it stays.
      .andWhere('expires_at &lt;= :now', { now: Date.now() })
      .execute();
    return affected ?? 0;
  }
}

/** The caller's lock, if it still holds it and it hasn't expired. */
function ownedBy(key: string, owner: string, now: number) {
  return { keyHash: hashOf(key), owner, expiresAt: MoreThan(now) };
}

function hashOf(key: string) {
  return createHash('sha256').update(key).digest('hex');
}</code></pre>
<ul>
<li><strong><code>acquire()</code></strong> is the same <code>INSERT ... ON CONFLICT DO UPDATE ... WHERE expires_at &lt;= now</code>, through the insert query builder: <code>orUpdate()</code> lists the columns a takeover overwrites, its <code>overwriteCondition</code> option is the <code>WHERE</code>, and <code>returning()</code> gives back a row only to the caller that wrote.</li>
<li><strong><code>complete()</code>, <code>extend()</code> and <code>release()</code></strong> are <code>update()</code> and <code>delete()</code> on the entity manager, with the owner and <code>MoreThan(now)</code> in their criteria, and they read <code>affected</code>. Never <code>save()</code>: it reads the row first, so a takeover could slip in between.</li>
<li><strong><code>prune()</code></strong> builds the subquery that picks the expired rows with a select query builder, and puts its SQL in the <code>WHERE</code> of the <code>DELETE</code>, next to the expiry check.</li>
</ul>
<p>The store injects the <code>DataSource</code> that <code>TypeOrmModule</code> provides. Register the module with the data source's options in place of <code>DrizzleModule</code>, and the store in place of <code>DrizzleIdempotencyStore</code>:</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { User } from '../orders/order.js';
import { OrdersModule } from '../orders/orders.module.js';
import { dataSourceOptions } from './data-source.js';
import { TypeOrmIdempotencyStore } from './typeorm-idempotency.store.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      // The entity and migration the CLI uses; migrations run on deploy (\`migration:run\`).
      useFactory: () =&gt; ({ ...dataSourceOptions, url: process.env.DATABASE_URL }),
    }),
    IdempotencyModule.forRoot({
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
  // Registers itself with IdempotencyStorage when Nest creates it.
  providers: [TypeOrmIdempotencyStore],
})
export class AppModule {}</code></pre>
<p>The contract suite runs on it unchanged. TypeORM connects through <code>pg</code>, so the suite needs a PostgreSQL server and is skipped without one. One more case checks that the entity and the migration agree, which is what <code>migration:generate --check</code> checks:</p>
<pre data-lang='typescript title="test/typeorm-idempotency.store.spec"'><code>import { IdempotencyStorage } from '@nestjs/idempotency';
import { idempotencyStoreContract } from '@nestjs/idempotency/testing';
import { DataSource } from 'typeorm';
import { startPostgres } from '../../../test-support/postgres.js';
import { dataSourceOptions } from '../src/typeorm/data-source.js';
import { TypeOrmIdempotencyStore } from '../src/typeorm/typeorm-idempotency.store.js';
// ...
const { postgres, reason } = await startPostgres();
afterAll(() =&gt; postgres?.stop());

describe.skipIf(!postgres)(\`TypeOrmIdempotencyStore on PostgreSQL\${postgres ? '' : \` (skipped: \${reason})\`}\`, () =&gt; {
  let dataSource: DataSource;
  let url: string;
  let store: TypeOrmIdempotencyStore;

  beforeAll(async () =&gt; {
    url = await postgres!.createDatabase('idempotency_typeorm_store');
    dataSource = await new DataSource({ ...dataSourceOptions, url, poolSize: 16 }).initialize();
    await dataSource.runMigrations(); // npx typeorm migration:run
    store = new TypeOrmIdempotencyStore(dataSource, new IdempotencyStorage());
  });
  afterAll(() =&gt; dataSource?.destroy());

  describe('the IdempotencyStore contract', () =&gt; {
    // The store reads Date.now(): fake Date alone, so the driver keeps its timers.
    beforeEach(() =&gt; vi.useFakeTimers({ toFake: ['Date'] }));
    afterEach(() =&gt; vi.useRealTimers());

    // One store and one table for every case: each case uses keys of its own.
    // 32 callers per race, on up to 16 connections.
    const cases = idempotencyStoreContract(() =&gt; store, {
      advanceTime: (ms) =&gt; vi.setSystemTime(Date.now() + ms),
      concurrent: { callers: 32 },
    });
    for (const c of cases) {
      it(c.name, c.run);
    }
  });

  it('has a migration that matches the entity (what \`migration:generate --check\` checks)', async () =&gt; {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries.map((query) =&gt; query.query)).toEqual([]);
  });
  // ...
});</code></pre>
<p><code>startPostgres()</code> is a test helper that creates a throwaway database on a PostgreSQL server, or skips the suite without one. The example also runs two instances of the TypeORM <code>AppModule</code> on one database, one charging while the other answers 409.</p>
<blockquote>
<p><strong>Hint</strong> Using Prisma? <a href="#/reliability/idempotency#the-store-contract">The store contract</a>, after the tutorial, shows how Prisma expresses these statements. Check your store with the same suite.</p>
</blockquote>
<h2 id="store-keys-in-redis-instead">Store keys in Redis instead</h2>
<p>If your API already runs Redis, it can keep the records there instead of in PostgreSQL. Redis suits this store well: a record is a small hash that Redis expires on its own, so there's no pruning job, and a hot key, such as a client retrying one payment every second, costs a round trip to memory instead of a row lock in the primary database. The price is a second store to run, protect and back up, and Redis has to be configured never to evict the records (see the production checklist).</p>
<p>Each method is one Lua script, which Redis runs atomically:</p>
<pre data-lang='typescript title="idempotency/redis-idempotency.store"'><code>import { Inject, Injectable } from '@nestjs/common';
import {
  IdempotencyStorage,
  type IdempotencyAcquireResult,
  type IdempotencyStore,
  type IdempotencyStoredPayload,
} from '@nestjs/idempotency';
import { REDIS } from '../redis/redis.module.js';

/** The one ioredis method this store needs. */
export interface RedisClient {
  eval(script: string, numKeys: number, ...args: (string | number)[]): Promise&lt;unknown&gt;;
}

// Creates the lock if no record exists. Otherwise returns the record, in the
// same round trip.
const ACQUIRE = \`
if redis.call('EXISTS', KEYS[1]) == 0 then
  redis.call('HSET', KEYS[1], 'state', 'in-flight', 'fp', ARGV[1], 'owner', ARGV[2])
  redis.call('PEXPIRE', KEYS[1], ARGV[3])
  return {1}
end
local r = redis.call('HMGET', KEYS[1], 'state', 'fp', 'resp')
return {0, r[1], r[2], r[3]}
\`;

// Turns our lock into a completed record, unless another attempt took it over.
const COMPLETE = \`
if redis.call('HGET', KEYS[1], 'owner') ~= ARGV[1] then return 0 end
redis.call('HSET', KEYS[1], 'state', 'completed', 'resp', ARGV[2])
redis.call('HDEL', KEYS[1], 'owner')
redis.call('PEXPIRE', KEYS[1], ARGV[3])
return 1
\`;

// Deletes the lock, but only if it is still ours.
const RELEASE = \`
if redis.call('HGET', KEYS[1], 'owner') == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
\`;

// Renews our lock while the handler runs, but only if it is still ours.
const EXTEND = \`
if redis.call('HGET', KEYS[1], 'owner') ~= ARGV[1] then return 0 end
redis.call('PEXPIRE', KEYS[1], ARGV[2])
return 1
\`;

type AcquireReply =
  | [1]
  | [0, 'in-flight' | 'completed', string, string | null];

@Injectable()
export class RedisIdempotencyStore implements IdempotencyStore {
  constructor(
    @Inject(REDIS) private readonly redis: RedisClient,
    storage: IdempotencyStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(
    key: string,
    owner: string,
    fingerprint: string,
    lockTtl: number,
  ): Promise&lt;IdempotencyAcquireResult&gt; {
    const reply = (await this.redis.eval(
      ACQUIRE, 1, this.key(key), fingerprint, owner, lockTtl,
    )) as AcquireReply;
    if (reply[0] === 1) {
      return { state: 'acquired' };
    }
    const [, state, storedFingerprint, response] = reply;
    return state === 'completed'
      ? { state, fingerprint: storedFingerprint, response: JSON.parse(response!) }
      : { state, fingerprint: storedFingerprint };
  }

  async complete(
    key: string,
    owner: string,
    response: IdempotencyStoredPayload,
    ttl: number,
  ): Promise&lt;boolean&gt; {
    const done = await this.redis.eval(
      COMPLETE, 1, this.key(key), owner, JSON.stringify(response), ttl,
    );
    return done === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    const released = await this.redis.eval(RELEASE, 1, this.key(key), owner);
    return released === 1;
  }

  async extend(key: string, owner: string, lockTtl: number): Promise&lt;boolean&gt; {
    const extended = await this.redis.eval(EXTEND, 1, this.key(key), owner, lockTtl);
    return extended === 1;
  }

  private key(key: string) {
    return \`idem:\${key}\`;
  }
}</code></pre>
<p>Each record is a hash at <code>idem:&lt;scope&gt;:&lt;key&gt;</code>, with the fields <code>state</code>, <code>fp</code> (the fingerprint), <code>owner</code> and <code>resp</code> (the stored response as JSON). The hash expires on its own: <code>lockTtl</code> after the last renewal while it's in flight, and after <code>ttl</code> once it's completed, so no cleanup job is needed. Each script touches a single key, so the store also works with Redis Cluster. Redis runs a script atomically, but it doesn't undo the script's writes when a later command fails. <code>PEXPIRE</code>, for one, rejects a fraction of a millisecond, and failing after the <code>HSET</code>, it would leave a lock that never expires. That's why the interceptor hands the store whole milliseconds.</p>
<p>Nest injects the Redis client, and the constructor registers the store, as in the PostgreSQL store. An app has one store, so <code>RedisIdempotencyStore</code> takes the place of the other one in <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import { RedisIdempotencyStore } from './idempotency/redis-idempotency.store.js';
import type { User } from './orders/order.js';
import { OrdersModule } from './orders/orders.module.js';
import { RedisModule } from './redis/redis.module.js';

@Module({
  imports: [
    RedisModule,
    IdempotencyModule.forRoot({
      scope: (req: { user?: User }) =&gt; req.user?.id,
    }),
    OrdersModule,
  ],
  providers: [RedisIdempotencyStore],
})
export class AppModule {}</code></pre>
<p><code>RedisModule</code> stands for your app's Redis module: a global module that provides an ioredis client under the <code>REDIS</code> token, for example with <code>useFactory: () =&gt; new Redis(process.env.REDIS_URL!)</code>, and closes it with <code>quit()</code> in its <code>onApplicationShutdown()</code>, after the package has finished the requests in flight. <code>RedisClient</code> asks for nothing but <code>eval()</code>, which an ioredis <code>Redis</code> instance provides as is. At startup, the log line reads <code>IdempotencyStorage: RedisIdempotencyStore</code>, and the registry's rules from the PostgreSQL store apply: one store, registered from a constructor.</p>
<p>The example project runs the contract suite against this store too:</p>
<pre data-lang='typescript title="test/step-4.redis-store.spec"'><code>import { idempotencyStoreContract } from '@nestjs/idempotency/testing';
// ...
describe('RedisIdempotencyStore, the IdempotencyStore contract (on FakeRedis)', () =&gt; {
  let redis: FakeRedis;
  const cases = idempotencyStoreContract(
    () =&gt; {
      redis = new FakeRedis();
      return new RedisIdempotencyStore(redis, new IdempotencyStorage());
    },
    // Redis expires keys on its own clock: the fake's.
    { advanceTime: (ms) =&gt; redis.advance(ms), concurrent: true },
  );
  for (const c of cases) {
    it(c.name, c.run);
  }
});</code></pre>
<blockquote>
<p><strong>Hint</strong> This tutorial's example project has no Redis server, so its tests run the store against an in-process fake that implements the same four scripts in JavaScript. That covers the store's logic and the way it reads replies, but not the Lua itself. Run the contract suite against a real Redis, for example in a container, before you rely on the store. Without <code>advanceTime</code>, the suite waits for real expiry, which takes about ten seconds.</p>
</blockquote>
<p>The remaining steps show <code>DrizzleIdempotencyStore</code> in their module listings. With Redis, register <code>RedisIdempotencyStore</code> in its place: encryption, the shipping service and the tuning options work the same, and with encryption on, the <code>resp</code> field holds the sealed envelope instead of the <code>response</code> column.</p>
<h2 id="encrypt-stored-receipts">Encrypt stored receipts</h2>
<p>The stored response is the whole receipt: the payment provider's receipt id, the amount, and the card's last four digits. They sit in <code>idempotency_keys</code> in plain text, in every backup and every dump of the database, so encrypt the records at rest.</p>
<p>The encryption keys are secrets that the app should read when it starts, not when <code>app.module.ts</code> is imported, so switch to <code>forRootAsync()</code>. The store stays as it is, a provider of <code>AppModule</code> that registers itself, and the factory returns the options:</p>
<pre data-lang='typescript title="app.module.ts"'><code>IdempotencyModule.forRootAsync({
  useFactory: () =&gt; ({
    scope: (req: { user?: User }) =&gt; req.user?.id,
    encryption: {
      // Newest first: seal with the first key, open with any of them.
      keys: process.env.IDEMPOTENCY_KEYS!.split(','),
    },
  }),
}),</code></pre>
<p>Generate a key with <code>openssl rand -base64 32</code>, and store it in your secret manager as <code>IDEMPOTENCY_KEYS</code>. With encryption on, the <code>response</code> column holds a sealed envelope, <code>v1.&lt;keyId&gt;.&lt;iv&gt;.&lt;ciphertext&gt;.&lt;tag&gt;</code>, instead of the receipt:</p>
<ul>
<li>Records are encrypted with AES-256-GCM, with a random IV for each record.</li>
<li>The fingerprint stays in plain text. The store has to compare it, and it's a hash anyway.</li>
<li>The record key is authenticated along with the data, so a record copied under another user's key fails to open instead of replaying there.</li>
<li>While encryption is on, plain-text records are rejected, so nobody with write access to the table can plant a response.</li>
<li>A string key must be at least 32 characters, and it's expanded with HKDF-SHA256. That's fine for a random secret like the one above, but it isn't a password hash, so don't use a password that a person chose. A shorter key, or one with spaces around it (<code>IDEMPOTENCY_KEYS=new, old</code> splits into a second key that starts with a space), stops the app at startup, with an error that names it.</li>
</ul>
<p>Turn encryption on before the endpoint stores its first record. It changes the record format both ways: a plain-text record stored before the switch, like a sealed record after encryption is turned off, fails to open until it expires, and its replays get the 500 described below.</p>
<p>To rotate the key without breaking replays:</p>
<ol>
<li>Generate a new key and deploy <code>IDEMPOTENCY_KEYS=old-key,new-key</code>. Instances still seal records with the old key, but they can open records sealed with the new one.</li>
<li>Once every instance runs that configuration, deploy <code>IDEMPOTENCY_KEYS=new-key,old-key</code>. New records are sealed with the new key, and old records still open. During the rolling deploy, instances that haven't restarted yet can already open the new records, thanks to the first step.</li>
<li>When <code>ttl</code> has passed (48 hours, see <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">Tune TTLs and failure handling</a>), every record sealed with the old key has expired. Deploy <code>IDEMPOTENCY_KEYS=new-key</code>.</li>
</ol>
<p>If you remove a key too early, replays of records sealed with it <strong>fail closed</strong>. The client gets a 500 <code>IDEMPOTENCY_RECORD_UNREADABLE</code> error, the failure is logged, and the handler doesn't run again: the record proves that the card was already charged, so running the handler could charge it twice. The error stops when the record expires.</p>
<h2 id="pay-through-graphql">Pay through GraphQL</h2>
<p>The store's website pays through a GraphQL mutation. Register <code>GraphQLModule</code> in <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
}),</code></pre>
<p>Then add the mutation to the orders resolver, next to its queries. In GraphQL, the key can come from the <code>Idempotency-Key</code> header, as with REST, or from an argument. An argument puts the key in the schema, where code generators and reviewers can see it. It also suits GraphQL clients, which usually set headers once per connection rather than per operation. <code>@Idempotent()</code> reads a mutation's <code>idempotencyKey</code> argument when it has one, and the header otherwise, so the resolver only has to declare the argument:</p>
<pre data-lang='typescript title="orders/orders.resolver"'><code>@Mutation(() =&gt; PaymentReceipt)
@Idempotent({ required: true })
payOrder(
  @Args('orderId', { type: () =&gt; ID }) orderId: string,
  @Args('input') input: PayOrderDto,
  @Args('idempotencyKey') _idempotencyKey: string,
  @CurrentUser() user: User,
) {
  return this.ordersService.pay(orderId, user, input);
}</code></pre>
<p><code>PayOrderDto</code> is the class the REST endpoint uses, with <code>@InputType()</code> and <code>@Field()</code> added, and <code>PaymentReceipt</code> is an <code>@ObjectType()</code> with the receipt's fields. The resolver uses the same <code>AuthGuard</code>, which reads the request from the GraphQL context. The module's <code>scope</code> receives that same request, so keys are per user here too. The argument is a non-null <code>String</code>, so GraphQL validation already rejects an operation without it:</p>
<pre data-lang="graphql"><code>mutation PayOrder($orderId: ID!, $paymentMethod: String!, $key: String!) {
  payOrder(orderId: $orderId, input: { paymentMethod: $paymentMethod }, idempotencyKey: $key) {
    receiptId
    amount
    cardLast4
    paidAt
  }
}</code></pre>
<p>A retry with the same variables returns the stored <code>payOrder</code> result, with the same types the resolver returned, so a <code>Date</code> field replays as a <code>Date</code>. The record key gets the field's path appended, as in <code>usr_alice:&lt;key&gt;:payOrder</code>, because one operation can contain several mutations. Each field is stored and replayed on its own, and aliases are part of the path, so a retry must send the same document.</p>
<p>A rejection is an error on that field, not an HTTP status. The response is still a 200, because other fields in the same operation may have succeeded, and the status and the retry delay are in <code>extensions</code> (<code>locations</code> omitted):</p>
<pre data-lang="json"><code>{
  "errors": [
    {
      "message": "A request with this idempotency key is still being processed.",
      "path": ["payOrder"],
      "extensions": {
        "code": "IDEMPOTENCY_KEY_IN_USE",
        "httpStatus": 409,
        "retryAfter": 2
      }
    }
  ],
  "data": null
}</code></pre>
<p>For the same reason, GraphQL replays don't set the <code>Idempotent-Replayed</code> header.</p>
<h2 id="deduplicate-orderpaid-events">Deduplicate order.paid events</h2>
<p>After a payment, <code>OrdersService</code> emits an <code>order.paid</code> event, and the shipping service arranges a courier. In practice, events are delivered at least once. A publisher that retries after a timeout, or a broker (RabbitMQ, Kafka, NATS JetStream) that redelivers an unacknowledged message, can deliver the same event twice, and the customer gets two parcels.</p>
<p>Deduplicating events needs an id that's the same for every delivery of an event, so it's derived from the data rather than generated on each send. An order is paid once, so <code>OrdersService</code> uses <code>order-paid:</code> followed by the order id. Mark the <a href="#/microservices/basics#event-based">event handler</a> with <code>@Idempotent()</code>, and point <code>keyFrom</code> at that id:</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { Idempotent } from '@nestjs/idempotency';
import { ShipmentsService } from './shipments.service.js';

export interface OrderPaidEvent {
  eventId: string;
  orderId: string;
}

@Controller()
export class ShippingController {
  constructor(private readonly shipmentsService: ShipmentsService) {}

  @EventPattern('order.paid')
  @Idempotent({ required: true, keyFrom: { payload: 'eventId' } })
  async onOrderPaid(@Payload() event: OrderPaidEvent) {
    await this.shipmentsService.createFor(event.orderId);
  }
}</code></pre>
<p>By default, microservice handlers read the key from the payload's <code>idempotencyKey</code> property, then from a transport header named by the <code>header</code> option. Here, <code>keyFrom</code> reads <code>eventId</code> instead, and <code>required: true</code> rejects events that don't have one.</p>
<p>The shipping service is a separate application, with its own database and its own <code>IdempotencyModule</code>, and it registers the same store class:</p>
<pre data-lang='typescript title="shipping/shipping.module"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { IdempotencyModule } from '@nestjs/idempotency';
import { drizzle } from 'drizzle-orm/node-postgres';
import { DrizzleIdempotencyStore } from '../idempotency/drizzle-idempotency.store.js';
import { ShipmentsService } from './shipments.service.js';
import { ShippingController } from './shipping.controller.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
    }),
    IdempotencyModule.forRoot({
      ttl: '7d', // brokers can redeliver long after the first delivery
    }),
  ],
  controllers: [ShippingController],
  providers: [ShipmentsService, DrizzleIdempotencyStore],
})
export class ShippingModule {}</code></pre>
<pre data-lang='typescript title="shipping/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { ShippingModule } from './shipping.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(ShippingModule, {
    transport: Transport.TCP,
    options: { host: '0.0.0.0', port: 4001 },
  });
  await app.listen();
}
bootstrap();</code></pre>
<p>A few details differ from the API:</p>
<ul>
<li>There's no <code>scope</code>, because event ids are unique across the whole system.</li>
<li><code>ttl</code> is 7 days, because a message can come back from a dead-letter queue long after it was first handled.</li>
<li>Records belong to a handler: the record key ends with the handler's class and method, as in <code>order-paid%3Aord_1001:ShippingController.onOrderPaid</code>. Nest runs every handler registered for an event, so a second handler for <code>order.paid</code>, one that emails the tracking number, say, keeps its own records and still handles every event once.</li>
</ul>
<p>A duplicate event is handled in one of two ways:</p>
<ul>
<li>If the first delivery has completed, the duplicate is skipped. The stored result is "replayed", and since events have no reply, nothing happens.</li>
<li>If the first delivery is still running, the duplicate is rejected with <code>IDEMPOTENCY_KEY_IN_USE</code>, and Nest logs the error. With a transport that acknowledges messages, such as RabbitMQ or Kafka, don't acknowledge that delivery as processed. Let the transport redeliver it later, when it'll be skipped.</li>
</ul>
<p>Either way, the courier is booked once. Retries of the HTTP payment don't produce duplicate events in the first place, because a replayed request never reaches <code>OrdersService</code>.</p>
<h2 id="tune-ttls-and-failure-handling">Tune TTLs and failure handling</h2>
<p>The defaults are a starting point. This is the API's final configuration:</p>
<pre data-lang='typescript title="app.module.ts"'><code>IdempotencyModule.forRootAsync({
  useFactory: () =&gt; ({
    scope: (req: { user?: User }) =&gt; req.user?.id,
    encryption: {
      // Newest first: seal with the first key, open with any of them.
      keys: process.env.IDEMPOTENCY_KEYS!.split(','),
    },
    // Longer than the app keeps retrying a queued payment (24 hours).
    ttl: '48h',
    // A crashed instance blocks a key for at most 45 seconds. While a
    // charge runs, its lock is renewed every 15 seconds.
    lockTtl: '45s',
    // How long a client waits after a 409 before it asks again.
    retryAfter: '2s',
  }),
}),</code></pre>
<p>Every duration takes milliseconds, or a string such as <code>'45s'</code>, <code>'48h'</code> or <code>'7d'</code>. A value that doesn't parse stops the app at startup, with an error that names the option.</p>
<ul>
<li><strong><code>ttl</code></strong> (default: <code>'24h'</code>) is how long a completed result can be replayed. It must be longer than the longest time a client keeps retrying. The app queues payments made offline for up to a day, so it's 48 hours here. After <code>ttl</code>, the key is forgotten, and a retry runs the handler again. In this app, that ends in a 409 "already paid" error rather than a second charge, but the customer doesn't get the receipt.</li>
<li><strong><code>lockTtl</code></strong> (default: <code>'60s'</code>) is how long an in-flight lock survives after the instance running the handler crashes. While the handler runs, the interceptor renews the lock every <code>lockTtl / 3</code>, here every 15 seconds, so a charge that takes longer than 45 seconds still keeps it, and a retry gets a 409. Once renewals stop, the lock expires and a retry takes over the key. A shorter <code>lockTtl</code> frees keys sooner after a crash, but renews more often. If the store can't be reached to renew a lock, the interceptor logs a warning that the lock was lost.</li>
<li><strong><code>maxLockHold</code></strong> (default: <code>'1h'</code>) is how long a running handler keeps its lock renewed. A handler that hangs past it stops being renewed, so its lock expires after <code>lockTtl</code> and a retry may run the handler a second time. If the handler does finish, its result is stored only if no retry took the key over.</li>
<li><strong><code>retryAfter</code></strong> (default: <code>'1s'</code>) is the value of the <code>Retry-After</code> header on a 409, in whole seconds. Card charges usually take a second or two, so the API asks clients to wait 2 seconds rather than check back after one.</li>
</ul>
<p><code>@Idempotent()</code> accepts <code>required</code>, <code>ttl</code>, <code>lockTtl</code>, <code>maxLockHold</code>, <code>retryAfter</code>, <code>keyFrom</code>, <code>scope</code>, <code>fingerprint</code> and <code>storeIf</code>, which override the module's options for that handler. <code>fingerprint</code> selects what a retry must repeat, for example the body without a client timestamp; the method and the URL always count. The decorator also works on a controller or resolver class, where it covers the handlers that change state: GET routes and GraphQL queries are skipped unless they have their own <code>@Idempotent()</code>. A handler's own <code>@Idempotent()</code> is merged with the class's options, so a class-level <code>required: true</code> still applies to a handler that only sets <code>lockTtl</code>.</p>
<p>A <code>scope</code> function runs for every kind of handler, and what it receives depends on the handler: the request for HTTP and GraphQL, but the message payload for a microservice handler. In an app that serves both from one <code>IdempotencyModule</code>, pass <code>scope</code> an object instead, with one function per context under the <code>http</code>, <code>graphql</code> and <code>rpc</code> keys. Each function is typed for what its context passes in, and a context without one isn't scoped.</p>
<p>Not every outcome is stored. By default, anything below 500 is:</p>
<table>
<thead>
<tr>
<th>Outcome</th>
<th>Default</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>2xx</td>
<td>Stored and replayed</td>
<td>The payment succeeded</td>
</tr>
<tr>
<td>4xx <code>HttpException</code> (validation 400, declined 402, 404, 409 already paid)</td>
<td>Stored, and thrown again on every replay</td>
<td>It's deterministic: the same request gets the same answer</td>
</tr>
<tr>
<td>Another error with a 4xx <code>status</code> (<code>AuthorizationError</code>, 403)</td>
<td>Stored as Nest's exception for that status, and replayed</td>
<td>Its package turns it into that status</td>
</tr>
<tr>
<td>5xx or an unknown error (payment provider 503, database down)</td>
<td>Not stored. The key is released, so a retry runs again</td>
<td>Most failures happen before the side effect</td>
</tr>
<tr>
<td><code>StreamableFile</code>, streams, <code>@Res()</code> without <code>passthrough</code></td>
<td>Not stored. The key is released, and a warning is logged</td>
<td>They can't be replayed</td>
</tr>
</tbody></table>
<p>A replayed error is rebuilt as a plain <code>HttpException</code> with the stored status and body, and it passes through your exception filters again. A filter that checks <code>instanceof</code> against a custom exception class sees the base class on a replay.</p>
<p>The <code>storeIf</code> option changes the rule. It receives the status and, when the handler threw, the error. For example, <code>storeIf: () =&gt; true</code> stores 5xx errors too, as Stripe does. That matters for the one gap the default leaves: a 5xx that happens <strong>after</strong> the side effect. If the payment provider charges the card and then <code>markPaid()</code> fails, the key is released, and the retry charges again. There are three ways to close the gap:</p>
<ul>
<li>Pass the payment provider a key derived from the user's id and the idempotency key. Most payment providers accept an idempotency key of their own, so the provider deduplicates the charge too. The idempotency key alone isn't enough, because two users can send the same one.</li>
<li>Store 5xx errors for this handler with <code>storeIf</code>, and have the app start a new attempt after a 5xx. To store only the failure that follows a charge, throw a dedicated exception there and check for it: <code>storeIf: (status, error) =&gt; status &lt; 500 || error instanceof ChargeCapturedError</code>.</li>
<li>Write the payment and the event in one transaction, with a <a href="#/reliability/outbox#prerequisites">transactional outbox</a>.</li>
</ul>
<h2 id="try-it">Try it</h2>
<p>Start the shipping service, and the API with <code>DATABASE_URL</code> (migrations applied), <code>IDEMPOTENCY_KEYS</code> and the payment provider's sandbox configured. The sandbox takes about half a second to answer. The outputs below are trimmed to the relevant headers.</p>
<p>A payment without a key is refused:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    --json '{"paymentMethod":"pm_card_visa"}'
HTTP/1.1 400 Bad Request

{"statusCode":400,"error":"Bad Request","code":"IDEMPOTENCY_KEY_REQUIRED","message":"An idempotency key is required for this operation."}</code></pre>
<p>The first call with a key charges the card:</p>
<pre data-lang="bash"><code>$ KEY=$(uuidgen)
$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_visa"}'
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{"orderId":"ord_1001","receiptId":"ch_0001","amount":4098,"cardLast4":"4242","paidAt":"2026-09-22T11:09:25.813Z"}</code></pre>
<p>A retry with the same key gets the same receipt, down to <code>paidAt</code>, and the payment provider isn't called:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_visa"}'
HTTP/1.1 201 Created
Idempotent-Replayed: true
Content-Type: application/json; charset=utf-8

{"orderId":"ord_1001","receiptId":"ch_0001","amount":4098,"cardLast4":"4242","paidAt":"2026-09-22T11:09:25.813Z"}</code></pre>
<p>The same key with a different card is a client bug:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/orders/ord_1001/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_mastercard"}'
HTTP/1.1 422 Unprocessable Entity

{"statusCode":422,"error":"Unprocessable Entity","code":"IDEMPOTENCY_KEY_REUSED","message":"This idempotency key was already used for a different request."}</code></pre>
<p>Finally, send two requests with a new key at the same time, for the other order. One is charged, and the other gets a 409 with <code>Retry-After: 2</code> while the payment provider is still working:</p>
<pre data-lang="bash"><code>$ KEY=$(uuidgen)
$ for i in 1 2; do
  curl -s -o /dev/null -w '%{http_code} %header{retry-after}\\n' \\
    localhost:3000/orders/ord_1002/pay \\
    -H 'Authorization: Bearer alice-token' \\
    -H "Idempotency-Key: $KEY" \\
    --json '{"paymentMethod":"pm_card_visa"}' &amp;
done; wait
409 2
201</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>--json</code> needs curl 7.82 or later, and <code>%header</code> in <code>-w</code> needs curl 7.84 or later.</p>
</blockquote>
<h2 id="testing">Testing</h2>
<p>In end-to-end tests, keep the app's real configuration, but override the <code>DrizzleIdempotencyStore</code> provider with a plain <code>InMemoryIdempotencyStore</code>. A plain instance doesn't register itself, so the module falls back to its in-memory store, and since Nest never creates <code>DrizzleIdempotencyStore</code>, nothing queries the database (a node-postgres pool connects on the first query, so <code>DrizzleModule</code> opens no connection either). The encryption key still comes from <code>IDEMPOTENCY_KEYS</code>, so set it in the test environment, for example with <code>test.env</code> in <code>vitest.config.mts</code>.</p>
<p>Mock the payment provider with a small delay, so that two requests sent together overlap:</p>
<pre data-lang='typescript title="test/pay-order.e2e-spec"'><code>import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { InMemoryIdempotencyStore } from '@nestjs/idempotency';
import { Test } from '@nestjs/testing';
import { setTimeout } from 'node:timers/promises';
import { EMPTY } from 'rxjs';
import request from 'supertest';
import type { MockInstance } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { DrizzleIdempotencyStore } from '../src/idempotency/drizzle-idempotency.store.js';
import { SHIPPING_SERVICE } from '../src/orders/orders.service.js';
import { PaymentProviderClient } from '../src/payments/payment-provider.client.js';

describe('POST /orders/:id/pay', () =&gt; {
  let app: INestApplication;
  let charge: MockInstance&lt;PaymentProviderClient['charge']&gt;;

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(DrizzleIdempotencyStore)
      .useValue(new InMemoryIdempotencyStore())
      .overrideProvider(SHIPPING_SERVICE)
      .useValue({ emit: () =&gt; EMPTY })
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.listen(0, '127.0.0.1');

    charge = vi.spyOn(app.get(PaymentProviderClient), 'charge').mockImplementation(async (input) =&gt; {
      await setTimeout(100); // slow enough for duplicates to overlap
      return {
        id: 'ch_test',
        amount: input.amount,
        cardLast4: '4242',
        reference: input.reference,
        createdAt: new Date().toISOString(),
      };
    });
  });

  afterEach(() =&gt; app.close());

  const pay = (key: string) =&gt;
    request(app.getHttpServer())
      .post('/orders/ord_1001/pay')
      .set('Authorization', 'Bearer alice-token')
      .set('Idempotency-Key', key)
      .send({ paymentMethod: 'pm_card_visa' });

  it('charges once when the app retries', async () =&gt; {
    const first = await pay('key-1').expect(201);
    const retry = await pay('key-1').expect(201).expect('Idempotent-Replayed', 'true');

    expect(retry.body).toEqual(first.body);
    expect(charge).toHaveBeenCalledTimes(1);
  });

  it('rejects a duplicate that arrives while the first is in flight', async () =&gt; {
    const [a, b] = await Promise.all([pay('key-2'), pay('key-2')]);

    expect([a.status, b.status].sort()).toEqual([201, 409]);
    expect(charge).toHaveBeenCalledTimes(1);
  });
});</code></pre>
<p>Once the app is initialized, <code>app.get(IdempotencyStorage).source</code> returns the store in use, here the in-memory one. Its <code>peek(key)</code> method returns the raw record under a record key such as <code>usr_alice:key-1</code> (<code>state</code>, <code>fingerprint</code> and <code>response</code>), for assertions such as "the declined payment was stored". Test your own store separately, with the contract suite from <a href="#/reliability/idempotency#store-keys-in-postgresql">Store keys in PostgreSQL</a>, against a real server. To keep the Drizzle store in end-to-end tests instead, replace the database that <code>DrizzleModule</code> registered, with <code>overrideProvider(getDrizzleToken()).useValue(db)</code> (<code>getDrizzleToken</code> comes from <code>@nestjs/drizzle</code>), where <code>db</code> is a Drizzle database on PGlite migrated with your migrations. The example project tests encryption, GraphQL, events and tuning that way.</p>
<p>See <a href="#/fundamentals/testing#end-to-end-testing">End-to-end testing</a> for more about the testing setup.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li>Register a shared store (your database, or Redis), even for a single instance: in-memory records are lost on every restart or deploy, and a retry after one runs the handler again. Run the contract suite against it with <code>concurrent</code> on. In production, the app refuses to start without one, unless <code>allowInMemoryStorage</code> is set. With Redis, configure <code>maxmemory-policy noeviction</code>. A record evicted early is a double charge waiting to happen, and since every idempotency record has a TTL, the <code>volatile-*</code> policies would evict them too.</li>
<li>Set <code>required: true</code> on every endpoint that moves money or creates something a customer would notice twice.</li>
<li>Set <code>scope</code> for every client-facing endpoint. Without it, one user's key can replay another user's response. The module logs a warning when a signed-in user calls a handler that has none.</li>
<li>Keep the idempotency interceptor outside your other global interceptors. Global interceptors run in the order they were registered, and the <code>APP_INTERCEPTOR</code> providers of <code>AppModule</code> register before those of the modules it imports, so they run outside it and see every replay. The module warns about them at startup. It refuses to start when one of them is <code>ClassSerializerInterceptor</code>, because a replay would hand it a plain object and send the fields that <code>@Exclude()</code> hides. Register such interceptors with <code>app.useGlobalInterceptors()</code> in <code>main.ts</code>, or in a module imported after <code>IdempotencyModule</code>.</li>
<li>With a database store, create its table through your migrations, size the connection pool for its statements, keep the instances' clocks in sync, and call <code>prune()</code> on a schedule.</li>
<li>Keep <code>ttl</code> above the client's retry window. <code>lockTtl</code> only needs to cover a crash, since the lock is renewed while the handler runs.</li>
<li>Watch the events. <code>IdempotencyEvents</code> is injectable, and its <code>events$</code> stream reports every replay, every rejection with its <code>code</code>, and every lost lock. The same events are published on the <code>nestjs:idempotency:replayed</code>, <code>nestjs:idempotency:rejected</code> and <code>nestjs:idempotency:lock-lost</code> diagnostics channels for tracing tools. Alert on <code>lock-lost</code>: it means the attempt's outcome isn't in the store, because renewals failed (the store was unreachable, or the event loop was blocked for longer than <code>lockTtl</code>) or because the store failed when the result was written, and a retry may run the handler again.</li>
<li>Turn on <code>encryption</code> when responses contain personal or payment data, before the endpoint stores its first record. Keep the keys in a secret manager, rotate them in the three steps above, and never remove a key before <code>ttl</code> has passed.</li>
<li>Pass the payment provider a key derived from the user's id and the idempotency key, to cover a failure after the charge.</li>
<li>When several services share one Redis, give each one its own key prefix (the <code>idem:</code> in the store) or its own database. Record keys are only unique within one service: two services can each have a handler class with the same name, and a client could send one key to both.</li>
<li>Keep the state check in the service, ideally as a conditional database update. An idempotency key deduplicates retries of one attempt, but two taps that create two keys are two attempts.</li>
<li>Let browsers send the header. For cross-origin clients, add <code>Idempotency-Key</code> to the CORS <code>allowedHeaders</code>, and <code>Idempotent-Replayed</code> and <code>Retry-After</code> to <code>exposedHeaders</code>.</li>
<li>Keep idempotent responses small. The whole response body is stored, and the package has no size limit yet.</li>
</ul>
<h2 id="the-store-contract">The store contract</h2>
<p>The tutorial wrote the store with Drizzle, with TypeORM, and for Redis. This section sums up what any <code>IdempotencyStore</code> must do, for writing one with another ORM. The package README's "Implementing a store" has every method in detail.</p>
<p><strong>Registration.</strong> The store is an ordinary singleton provider that calls <code>registerSource(this)</code> on the injectable <code>IdempotencyStorage</code> in its constructor. The registry checks the shape at once, refuses a second registration unless it passes <code>replace: true</code>, and locks when <code>IdempotencyModule</code> initializes, logging the store in use. With nothing registered, the module uses <code>InMemoryIdempotencyStore</code>, which one instance can't share with another, and which loses its records on restart. With <code>NODE_ENV=production</code>, startup fails instead, unless you set <code>allowInMemoryStorage: true</code>, which accepts losing the records on every restart or deploy.</p>
<p><strong>The methods.</strong> All four are atomic: each one decides who holds a key, and a read followed by a separate write lets two requests both run the handler, which is the double charge the package exists to prevent. None takes your transaction: an idempotency record is written on its own, never as part of your business transaction.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>What it does</th>
<th>How it stays atomic</th>
</tr>
</thead>
<tbody><tr>
<td><code>acquire(key, owner, fingerprint, lockTtl)</code></td>
<td>Takes the lock on a free or expired key, or returns the record it found</td>
<td>One insert that takes over an expired row in the same statement, so of many concurrent callers exactly one wins; the others read the winner's record</td>
</tr>
<tr>
<td><code>complete(key, owner, response, ttl)</code></td>
<td>Turns the owner's live lock into a completed record</td>
<td>A compare-and-set: the owner and expiry checks are in the <code>WHERE</code> of the statement that writes</td>
</tr>
<tr>
<td><code>release(key, owner)</code></td>
<td>Deletes the owner's live lock, so a retry can run the handler</td>
<td>A compare-and-set, as <code>complete()</code></td>
</tr>
<tr>
<td><code>extend(key, owner, lockTtl)</code></td>
<td>Renews the owner's live lock</td>
<td>A compare-and-set, as <code>complete()</code></td>
</tr>
</tbody></table>
<p><strong>With Prisma.</strong> The Drizzle and TypeORM stores are the model, with the same table:</p>
<ul>
<li><strong><code>acquire()</code></strong> is one <code>INSERT ... ON CONFLICT (key_hash) DO UPDATE ... WHERE expires_at &lt;= now RETURNING</code>. Prisma's <code>upsert()</code> has no condition on the update, so use <code>$queryRaw</code>. When no row comes back, read the record, as the other stores do.</li>
<li><strong><code>complete()</code>, <code>release()</code> and <code>extend()</code></strong> put the owner and the expiry in the <code>WHERE</code> and count the rows: <code>updateMany()</code> or <code>deleteMany()</code> with <code>keyHash</code>, <code>owner</code> and a <code>gt: now</code> filter on <code>expiresAt</code> in <code>where</code>, and <code>count === 1</code>. Not <code>update()</code> after a <code>findUnique()</code>: it reads first.</li>
<li><strong>The response column</strong> is <code>json</code> rather than <code>jsonb</code>, in any ORM: <code>jsonb</code> rejects a <code>\\u0000</code> inside a string, and a response body can contain one.</li>
</ul>
<p><strong>Test it</strong> with the suite from <code>@nestjs/idempotency/testing</code>, as the Drizzle, TypeORM and Redis stores do. <code>idempotencyStoreContract()</code> returns cases for any test runner. <code>concurrent: true</code> races 16 callers for each key; run it against PostgreSQL with a connection pool, where the calls really overlap. <code>advanceTime</code> moves the store's clock for the expiry cases, and without it they wait in real time.</p>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>IdempotencyModule.forRoot()</code> takes these options. <code>forRootAsync()</code> takes <code>isGlobal</code> and <code>imports</code> at the top level, next to <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code>, and the factory returns the rest. Every option except <code>header</code>, <code>replayHeaders</code>, <code>storeTimeout</code>, <code>encryption</code>, <code>allowInMemoryStorage</code> and <code>isGlobal</code> can also be set per class or handler in <code>@Idempotent()</code>, where it is merged field by field over the module's.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>required</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Rejects calls without a key with <code>IDEMPOTENCY_KEY_REQUIRED</code>. See <a href="#/reliability/idempotency#make-the-payment-endpoint-idempotent">Make the payment endpoint idempotent</a>.</td>
</tr>
<tr>
<td><code>scope</code></td>
<td>function, object or <code>false</code></td>
<td>none</td>
<td>The key namespace, such as the user id. An object has one function per context, under <code>http</code>, <code>graphql</code> and <code>rpc</code>. <code>false</code> shares one namespace on purpose.</td>
</tr>
<tr>
<td><code>ttl</code></td>
<td><code>Duration</code></td>
<td><code>'24h'</code></td>
<td>How long a completed result is replayed. See <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">Tune TTLs and failure handling</a>.</td>
</tr>
<tr>
<td><code>lockTtl</code></td>
<td><code>Duration</code></td>
<td><code>'60s'</code></td>
<td>How long an in-flight lock survives after renewals stop. The lock is renewed every <code>lockTtl / 3</code>.</td>
</tr>
<tr>
<td><code>maxLockHold</code></td>
<td><code>Duration</code></td>
<td><code>'1h'</code></td>
<td>How long a running handler keeps its lock renewed. See <a href="#/reliability/idempotency#tune-ttls-and-failure-handling">Tune TTLs and failure handling</a>.</td>
</tr>
<tr>
<td><code>retryAfter</code></td>
<td><code>Duration</code></td>
<td><code>'1s'</code></td>
<td>The wait sent with <code>IDEMPOTENCY_KEY_IN_USE</code>, in whole seconds, rounded up.</td>
</tr>
<tr>
<td><code>keyFrom</code></td>
<td>source, or one source per context</td>
<td>see below</td>
<td>Where the key comes from: <code>header</code>, <code>arg</code> (GraphQL), <code>payload</code> (microservices) or a function of the <code>ExecutionContext</code>.</td>
</tr>
<tr>
<td><code>fingerprint</code></td>
<td><code>(payload, context) =&gt; unknown</code></td>
<td>the whole payload</td>
<td>What a retry must repeat. The method and URL, GraphQL field or message pattern, and the scope always count.</td>
</tr>
<tr>
<td><code>storeIf</code></td>
<td><code>(status, error) =&gt; boolean</code></td>
<td><code>status &lt; 500</code></td>
<td>Which outcomes are stored and replayed. Others release the key.</td>
</tr>
<tr>
<td><code>header</code></td>
<td><code>string</code></td>
<td><code>'Idempotency-Key'</code></td>
<td>The HTTP header, also read by GraphQL, and the transport header name for microservices.</td>
</tr>
<tr>
<td><code>replayHeaders</code></td>
<td><code>string[]</code></td>
<td>none</td>
<td>Response headers replayed in addition to <code>Location</code>, <code>Content-Type</code>, <code>Content-Language</code>, <code>Content-Location</code>, <code>ETag</code> and <code>Last-Modified</code>. <code>Set-Cookie</code> and headers the platform writes for every response are refused at startup.</td>
</tr>
<tr>
<td><code>storeTimeout</code></td>
<td><code>Duration</code></td>
<td><code>'10s'</code></td>
<td>How long each store call (<code>acquire()</code>, <code>complete()</code>, <code>release()</code> and <code>extend()</code>) may take. See <a href="#/reliability/idempotency#errors">Errors</a>.</td>
</tr>
<tr>
<td><code>encryption</code></td>
<td>an object with <code>keys</code></td>
<td>off</td>
<td>AES-256-GCM encryption of stored records. <code>keys</code> lists 32-byte <code>Buffer</code>s or strings of at least 32 characters, newest first. See <a href="#/reliability/idempotency#encrypt-stored-receipts">Encrypt stored receipts</a>.</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Lets a production app start without a registered store.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Registers the module globally.</td>
</tr>
</tbody></table>
<p>Every duration takes milliseconds or a string such as <code>'45s'</code>, <code>'48h'</code> or <code>'7d'</code>.</p>
<p>The key comes from these sources by default:</p>
<table>
<thead>
<tr>
<th>Context</th>
<th>Default source</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP</td>
<td>The <code>Idempotency-Key</code> header (the <code>header</code> option)</td>
</tr>
<tr>
<td>GraphQL</td>
<td>The mutation's <code>idempotencyKey</code> argument, then the header</td>
</tr>
<tr>
<td>Microservices</td>
<td>The payload's <code>idempotencyKey</code> property, then the transport header named by <code>header</code></td>
</tr>
</tbody></table>
<p>A key is 1 to 255 printable ASCII characters. A number in a payload counts as its digits.</p>
<h3 id="events">Events</h3>
<p><code>IdempotencyEvents.events$</code> emits every event, and each is also published on a diagnostics channel. Every payload has <code>type</code>, <code>context</code> (<code>'http'</code>, <code>'graphql'</code> or <code>'rpc'</code>), <code>handler</code> (such as <code>OrdersController.pay</code>), <code>key</code> and, when there is one, <code>scope</code>.</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Channel</th>
<th>Payload type</th>
<th>Other fields</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>replayed</code></td>
<td><code>nestjs:idempotency:replayed</code></td>
<td><code>IdempotencyReplayedEvent</code></td>
<td><code>status</code></td>
<td>A retry got the stored result, or a duplicate event was skipped</td>
</tr>
<tr>
<td><code>rejected</code></td>
<td><code>nestjs:idempotency:rejected</code></td>
<td><code>IdempotencyRejectedEvent</code></td>
<td><code>code</code>, <code>status</code></td>
<td>A call was refused before its handler ran. There is no <code>key</code> for <code>IDEMPOTENCY_KEY_REQUIRED</code> and <code>IDEMPOTENCY_KEY_INVALID</code>.</td>
</tr>
<tr>
<td><code>lock-lost</code></td>
<td><code>nestjs:idempotency:lock-lost</code></td>
<td><code>IdempotencyLockLostEvent</code></td>
<td><code>phase</code> (<code>'extend'</code>, <code>'complete'</code> or <code>'release'</code>)</td>
<td>The attempt's outcome isn't in the store, so a retry may run the handler again</td>
</tr>
</tbody></table>
<p><code>IdempotencyEvent</code> is the union of the three payload types.</p>
<h3 id="errors">Errors</h3>
<p>Rejections carry one of these codes, typed as <code>IdempotencyErrorCode</code>. Over HTTP, the code is in the response body. In GraphQL, it's in the field error's <code>extensions</code>, with <code>httpStatus</code> and, for a 409, <code>retryAfter</code>. On microservices, the <code>RpcException</code> payload has <code>status</code>, <code>code</code>, <code>statusCode</code>, <code>message</code> and, for a 409, <code>retryAfter</code>.</p>
<table>
<thead>
<tr>
<th>Code</th>
<th>Status</th>
<th>Message</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>IDEMPOTENCY_KEY_REQUIRED</code></td>
<td>400</td>
<td>An idempotency key is required for this operation.</td>
<td>No key, with <code>required: true</code></td>
</tr>
<tr>
<td><code>IDEMPOTENCY_KEY_INVALID</code></td>
<td>400</td>
<td>The idempotency key must be 1 to 255 printable ASCII characters.</td>
<td>A key that is too long, has other characters, or isn't a string or number</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_KEY_IN_USE</code></td>
<td>409, with <code>Retry-After</code></td>
<td>A request with this idempotency key is still being processed.</td>
<td>The first call with the key is still running</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_KEY_REUSED</code></td>
<td>422</td>
<td>This idempotency key was already used for a different request.</td>
<td>The same key with a different fingerprint</td>
</tr>
<tr>
<td><code>IDEMPOTENCY_RECORD_UNREADABLE</code></td>
<td>500</td>
<td>The stored result for this idempotency key could not be read.</td>
<td>The stored record fails to decrypt, for example because its key was removed</td>
</tr>
</tbody></table>
<p>A store call that takes longer than <code>storeTimeout</code> fails. A timed-out <code>acquire()</code> fails the request with <code>IdempotencyStoreTimeoutError</code>, exported from <code>@nestjs/idempotency</code>. A timed-out <code>complete()</code> or <code>release()</code> is reported as a lost lock, and the result still goes to the caller.</p>
`
})
