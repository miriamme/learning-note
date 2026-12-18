registerDocument("/reliability/resilience", {
  ko: `<p><code>@nestjs/resilience</code>는 관제사, 결실, 메시지 Handlers 및 출입구에 retries, timeouts, 차단기, bulkheads 및 fallbacks를, 추가합니다.</p>
<p>곧 또는 나중에, 다른 시스템을 호출하는 모든 애플리케이션은 느리거나 아래로 하나에 맞습니다. 계획 없이, 느린 의존성 당신의 요구 핸즈업을 위로 ties, 당신의 클라이언트는 그들의 자신의 timeouts 불까지 기다리고, 각 층 더미에서 retries는 이미 struggling 서비스에 더 많은 짐 조차.</p>
<p><code>@nestjs/resilience</code>는 데코레이터로서 평소의 도구를 제공합니다 : 재try, <strong>timeout</strong>, Circuit Breaker, <strong>bulkhead</strong> 및 <strong>fallback</strong>. 이 애플리케이션의 엔트리 포인트에 적용, 컨트롤러, GraphQL 해결사, 마이크로서비스 메시지 핸들러 및 WebSocket 게이트웨이. 서비스 내부의 코드에 대해서는 정책 객체로 동일한 설정이 가능합니다. 단일 글로벌 인터셉터는 데코레이터를 적용하므로 모든 운송과 동일하게 행동하며, 각 실패는 운송의 기본 오류가 발생합니다. HTTP 이상, 예를 들어, 타임 아웃 답변 <code>504 Gateway Timeout</code> 및 <code>Retry-After</code> 헤더와 열린 차단기 답변 <code>503 Service Unavailable</code>.</p>
<p>이 튜토리얼에서는 고양이 음식 및 공급을위한 온라인 상점의 주문 API를 강화 할 것입니다. 체크 아웃은 견적을 위해 운송 캐리어를 요청하고 캐리어의 견적 API는 가장 좋은 시간에 느리고 때때로 아래로. 최종적으로, 느린 캐리어는 최대 3 초 정도의 체크 아웃을 요합니다. 운송업자가 내려질 때, 체크 아웃은 altogether를 기다리는 것을 의미합니다. 고객은 오류 대신 플랫레이트 배송을보고, 그 재출발까지 운송업자를 호출하는 배경 작업이 중지됩니다.</p>
<h2 id="prerequisites">사전 준비</h2>
<p>이 튜토리얼은 <code>OrdersService</code>을 내보내기하는 <code>OrdersModule</code>을 가정합니다. 이 서비스는 이러한 방법을 필요로합니다. <code>findOne(id)</code> (<code>NotFoundException</code>를 알 수없는 ID로 던지는), <code>findAll()</code>, <code>update(id, changes)</code> 및 <code>exportCsv()</code>. 주문은 다음과 같습니다.</p>
<pre data-lang='typescript title="orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped';
}

export function subtotal(order: Order): number {
  return order.items.reduce((sum, item) =&gt; sum + item.price * item.quantity, 0);
}</code></pre>
<p>패키지 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/resilience</code></pre>
<p>POST를 안전하게 사용하는 <code>@nestjs/idempotency</code> (Idempotency 키를 참조)를 구합니다. <a href="#/reliability/resilience#retry-a-post-safely">↗ Retry a POST safely</a> <a href="#/reliability/idempotency">↗ 멱등성 키</a></p>
<h2 id="register-the-module">모듈을 등록합니다.</h2>
<p><code>ResilienceModule</code>을 루트 모듈로 가져 오기. 필드 디폴트와 1 개의 이름을 미리 설정, <code>carrier</code>, 애플리케이션이 <code>carrier</code>를 치료하는 방법을 설명합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ResilienceModule } from '@nestjs/resilience';
import { OrdersModule } from './orders/orders.module.js';
import { ShippingModule } from './shipping/shipping.module.js';

@Module({
  imports: [
    ResilienceModule.forRoot({
      defaults: {
        timeout: '5s',
        retry: { attempts: 3, backoff: { delay: '200ms', maxDelay: '2s' } },
      },
      presets: {
        carrier: {
          timeout: '2s',
          retry: { attempts: 2 },
          circuitBreaker: { failureRateThreshold: 50, minimumCalls: 10, openDuration: '30s' },
        },
      },
    }),
    OrdersModule,
    ShippingModule,
  ],
})
export class AppModule {}</code></pre>
<p>두 가지 옵션은 다른 작업을 수행:</p>
<ul>
<li><code>defaults</code>는 데코레이터 또는 미리 설정이 켜지는 어떤 단계의 분야에서 채웁니다. 기본값은 스스로를 켜지 않는 것입니다. 여기, 첫 번째는 0과 200 ms 사이의 임의 시간을 기다립니다 (<code>delay</code>), 그 후 400 ms, 2 s (<code>maxDelay</code>)까지 각 시간을 두 배로. 베어 <code>@Timeout()</code>는 5 초를 의미합니다.</li>
<li><code>presets</code>는 단계의 세트를, 보통 의존 당 1이라고 붙듭니다. <code>carrier</code> 프리셋은 각 시도 2 초를 제공하며 대부분의 2 시도에서 만들고 회로 차단기를 추가합니다. 즉, breaker는 모든 경로, 핸들러 및 서비스를 통해 이름 <code>carrier</code> 아래에 공유됩니다. <code>carrier</code>는 하나의 의존성이므로 한 방아쇠를 얻습니다.</li>
</ul>
<p>매번 값이 있는 옵션은 밀리초 또는 <code>'200ms'</code>, <code>'2s'</code> 또는 <code>'30s'</code>와 같은 문자열을 포함합니다.</p>
<p>모듈은 글로벌이므로 루트 모듈에서 한번 가져다줍니다. 그것은 오류 매핑에서 제거없이 핸들러에 아무것도하지 않는 하나의 애플리케이션을 넓은 상호 콘센트를 등록합니다. 그것은 부트 스트랩에 구성을 확인합니다 : 알 수없는 사전 설정 이름, 잘못된 기간 또는 번호 (예 : unset 환경 변수의 <code>NaN</code>와 같은), 누락 된 fallback 방법 또는 두 가지 다른 방법으로 구성된 하나의 차단기 이름은 첫 번째 요청 대신 부팅 실패. <code>ResilienceModule.forRootAsync()</code>를 사용하여 구성에서 옵션을 구축하십시오.</p>
<h2 id="put-a-time-budget-on-the-quotes-route">견적의 시간에 예산을 넣어</h2>
<p>캐리어에 대한 클라이언트로 시작. 모든 방법은 <code>AbortSignal</code>을 가지고 있으며 <code>fetch()</code>에 손을 :</p>
<pre data-lang='typescript title="shipping/carrier.client"'><code>import { Injectable } from '@nestjs/common';
import type { Order } from '../orders/order.js';

export interface ShippingQuote {
  service: string;
  price: number;
  estimatedDays: number;
}

export interface Shipment {
  id: string;
  reference: string;
  trackingNumber: string;
}

export class CarrierError extends Error {
  constructor(readonly status: number) {
    super(\`The carrier answered with status \${status}\`);
  }
}

@Injectable()
export class CarrierClient {
  private readonly baseUrl = process.env.CARRIER_URL ?? 'https://api.carrier.example.com';

  getQuotes(order: Order, signal: AbortSignal): Promise&lt;ShippingQuote[]&gt; {
    return this.post('/v2/quotes', { reference: order.id, items: order.items }, signal);
  }

  /** The carrier returns the existing shipment when it has seen the reference before. */
  createShipment(order: Order, signal: AbortSignal): Promise&lt;Shipment&gt; {
    return this.post('/v2/shipments', { reference: order.id, items: order.items }, signal);
  }

  private async post&lt;T&gt;(path: string, body: unknown, signal: AbortSignal): Promise&lt;T&gt; {
    const response = await fetch(\`\${this.baseUrl}\${path}\`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
    if (!response.ok) {
      throw new CarrierError(response.status);
    }
    return (await response.json()) as T;
  }
}</code></pre>
<p>이 서비스는 신호를 통해 전달합니다. 그것은 또한 평면 가격표와 회로 차단기 및 아래를 검색하는 예약 방법이 있습니다.</p>
<pre data-lang='typescript title="shipping/shipping.service"'><code>import { Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service.js';
import { CarrierClient, type Shipment, type ShippingQuote } from './carrier.client.js';

@Injectable()
export class ShippingService {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly carrierClient: CarrierClient,
  ) {}

  async getQuotes(orderId: string, signal: AbortSignal): Promise&lt;ShippingQuote[]&gt; {
    const order = await this.ordersService.findOne(orderId);
    return this.carrierClient.getQuotes(order, signal);
  }

  flatRateQuotes(): ShippingQuote[] {
    return [{ service: 'flat-rate', price: 4.99, estimatedDays: 5 }];
  }

  async createShipment(orderId: string, signal: AbortSignal): Promise&lt;Shipment&gt; {
    const order = await this.ordersService.findOne(orderId);
    return this.carrierClient.createShipment(order, signal);
  }
}</code></pre>
<p>이제 경로. <code>@Resilience('carrier')</code>은 미리 설치를 적용하고, <code>@Signal()</code>는 현재 시도의 <code>AbortSignal</code>를 주입합니다.</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>import { Controller, Get, Query } from '@nestjs/common';
import { Resilience, Signal, Timeout } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('quotes')
  @Resilience('carrier')
  @Timeout('1.5s')
  getQuotes(@Query('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(orderId, signal);
  }
}</code></pre>
<p><code>CarrierClient</code> 및 <code>ShippingService</code>를 프로바이더로 등록하고 <code>ShippingController</code>를 <code>OrdersModule</code>를 가져올 <code>ShippingModule</code>의 컨트롤러로 등록하십시오.</p>
<p>체크 아웃은 오래 기다리지 않을 수 있으므로 <code>@Timeout('1.5s')</code>은 미리 설정보다 더 단단한 예산을 제공합니다. 설정은 단계로 단계 해결 : 핸들러의 데코레이터는 자신의 무대에 대한 미리 설정 승리, 그리고 미리 설정은 여전히 재try와 차단기를 공급. 베어 <code>@Timeout()</code>는 미리 설치의 2 초를 가지고 가고 <code>defaults.timeout</code>로 돌아갑니다. 미리 설치 또는 클래스 레벨 <code>@Timeout()</code>가 지속되는 곳에 놓지 않는 곳에.</p>
<p>시도가 시간에서 실행될 때, 세 가지가 발생합니다.</p>
<ol>
<li>시도는 <code>ResilienceTimeoutError</code>로 거부됩니다.</li>
<li>신호는 동일한 오류로 낙관됩니다. <code>fetch()</code>는 연결을 거부하고 닫습니다. 그래서 아무도 대답을 기다리지 않습니다. 취소는 협력: 신호를 무시하는 코드는 배경에서 실행 유지, 그리고 그 결과가 떨어졌다.</li>
<li><code>GET</code>은 안전한 방법이므로 미리 설정의 재부는 두 번째 시도를합니다. 파이프, 내부 인터셉터 및 핸들러만 다시 실행합니다. 가드와 미들웨어는 요청당 한 번 실행됩니다.</li>
</ol>
<p>두 번째 시도가 끝나는 경우 클라이언트는 <code>504</code>을 얻습니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 504,
  "error": "Gateway Timeout",
  "message": "The operation timed out",
  "code": "TIMEOUT"
}</code></pre>
<p>워치 아웃은 시도 당 적용, 그래서 캐리어는 비용이 약 3.2 초 : 두 시도 1.5 s의 최대 200 ms의 백 오프. 상태는 목적에 408 보다는 오히려 504입니다. 408은 클라이언트가 요청을 보내 너무 느리게하고 일부 클라이언트와 프록시는 <code>POST</code> 요청을 자동으로 반복 408s를 반복합니다.</p>
<p>클라이언트 오류는 실패하지 않습니다. 알 수없는 주문에 대한 요청은 캐리어가 호출되기 전에 <code>NotFoundException</code>을 던졌습니다. 그것은 404을 답변하고 차단기에 의해 재발하거나 계산되지 않습니다.</p>
<blockquote>
<p>매개 변수로 <code>signal</code>를 가져갈 수 없는 <strong>Hint</strong> Code는 <code>ResilienceContext</code>을 주입하고 <code>signal</code> 및 <code>attempt</code>를 읽을 수 있습니다. <code>AsyncLocalStorage</code>에서 현재 <code>attempt</code>를 읽습니다. 모든 운송에 핸들러 통화를 서비스하는 데 사용됩니다. <code>attempt</code> 내부에 사용되는 정책 객체는 <code>signal</code>를 너무 상속하므로, 루트의 타임 아웃도 그 정책의 저장소를 중지합니다.</p>
</blockquote>
<h2 id="fail-fast-with-a-circuit-breaker">회로 차단기로 실패를 빠르게</h2>
<p>미리 설정의 차단기는 모든 시도의 결과를 기록합니다. <code>carrier</code> 차단기는 적어도 <code>minimumCalls</code> (10) 통화를 보았고 적어도 <code>failureRateThreshold</code> (50 %)가 실패했습니다. 기본적으로 마지막 20 통화에서 보입니다. 모든 오류는 실패로 계산되며, 클라이언트 오류 및 기타 정책의 거부를 제외하고는 시간 초과가 포함되어 있습니다. 클라이언트 오류는 4xx <code>HttpException</code>, 또는 4xx <code>status</code> 또는 <code>statusCode</code> 속성과 다른 오류입니다. <code>CarrierError</code>을 다룹니다. <code>carrier</code>이 <code>422</code>을 잘못 요청할 때, 그것은 아래로하지 않습니다. 그래서 차단기는 오류를 무시하고 재부는 반복하지 않습니다. <code>carrier</code>의 <code>408</code> 또는 <code>429</code>은 예외이므로 <code>carrier</code>이 다시 밀어 넣기 때문에 <code>5xx</code>과 같은 계산을 계산합니다. <code>HttpException</code>는 그 상태 중 하나가 여전히 클라이언트 오류입니다 : 핸들러는 자체 통화에 응답하기 위해 그것을 threw, 그리고 <code>carrier</code>에 대해 아무것도 말한다. 어떤 계산을 변경하려면, 차단기 옵션에서 <code>recordIf</code> 기능을 통과하십시오.</p>
<p>차단기가 열리면서 즉시 전화하고 캐리어는 전혀 호출되지 않습니다. 클라이언트는 <code>503</code>을 <code>Retry-After</code> 헤더로 가져옵니다: 차단기가 프로브 호출을 통해 수초의 수를 하자. 재기 포장은 차단기를 감싸고, 거부는 결코 재기하지 않습니다.</p>
<p><code>openDuration</code> (30 s) 이후, 차단기는 반 오픈. 그것은 (<code>halfOpenMaxCalls</code>)를 통해 1개의 조사 전화를 시켰습니다. 프로브가 성공하면 차단기가 닫혀 빈 창을 시작합니다. 실패하면 차단기는 30 초 동안 열립니다. 차단기는 타이머를 사용하지 않습니다. 다음 통화의 상태를 확인합니다.</p>
<p>503은 정확하지만 체크 아웃은 더 잘 할 수 있습니다. 캐리어가 다운되기 위해 알려져있는 동안 평평한 견적을 제공 하는 fallback을 추가 (<code>@nestjs/resilience</code>에서 @nestjs/reilience에서):</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>@Get('quotes')
@Resilience('carrier')
@Timeout('1.5s')
@Fallback('flatRateQuotes', {
  handleIf: (error) =&gt; error instanceof CircuitOpenError,
})
getQuotes(@Query('orderId') orderId: string, @Signal() signal: AbortSignal) {
  return this.shippingService.getQuotes(orderId, signal);
}

flatRateQuotes() {
  return this.shippingService.flatRateQuotes();
}</code></pre>
<p><code>@Fallback()</code>은 동일한 클래스의 방법의 이름을 가지고, 또는 함수. TypeScript는 클래스가 그 이름과 메서드를 가지고 있는지 확인합니다. fallback은 오류와 <code>ExecutionContext</code>로 호출되며, 어떤 반환은 응답이됩니다. 그것은 가치, <code>Promise</code> 또는 <code>Observable</code>일 수 있습니다. Fallback은 가장 바깥 단계이므로 차단기의 거부를 볼 수 있습니다.</p>
<p>기본적으로, fallback은 클라이언트 오류를 제외한 모든 오류를 대체합니다. <code>handleIf</code> 옵션은 아래쪽으로 좁습니다. 플랫 레이트는 무거운 소포에 저장 돈이 비용이 들지 않도록, 따라서 여기에 그들은 마지막 리조트입니다: 그들은 단지 휴식자가 아래로 말하면, 단일 느리한 대답은 여전히 504을 얻을 때만 제공.</p>
<blockquote>
<p>자신의 코드에서 차단기를보고, <code>ResilienceService</code>을 주입하고 <code>circuitBreaker('carrier')</code>를 호출. 차단기는 <code>state</code> 및 <code>stats</code>를 노출, 당신은 <code>trip()</code>와 <code>reset()</code>로 열거나 닫을 강제 할 수 있습니다.</p>
</blockquote>
<h2 id="cap-concurrent-csv-exports-with-a-bulkhead">Cap concurrent CSV는 bulkhead로 내보내기</h2>
<p>백 오피스는 CSV 파일로 모든 주문 다운로드합니다. 파일을 구축하면 모든 주문이 읽을 수 있으며 데이터베이스와 CPU 모두에 무거운 것입니다. 한 번에 두 개의 내보내기이 훌륭하지만, 20은 모두에 대한 체크 아웃을 느리게합니다. 대량 모자는 얼마나 많은 동시에 실행:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Controller, Get, Header } from '@nestjs/common';
import { Bulkhead } from '@nestjs/resilience';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('export')
  @Header('Content-Type', 'text/csv')
  @Bulkhead({ maxConcurrent: 2, maxQueue: 3, queueTimeout: '10s' })
  export() {
    return this.ordersService.exportCsv();
  }
}</code></pre>
<p>두 내보내기은 한 번에 실행. 슬롯을 최대 3개까지, 10초마다 최대 10초 동안 기다립니다. 여섯 번째 요청은 <code>503</code>을 즉시 얻을, 그래서 대기 요청을 한 번 10 초가 될 것입니다:</p>
<pre data-lang="json"><code>{
  "statusCode": 503,
  "error": "Service Unavailable",
  "message": "Server is at capacity",
  "code": "BULKHEAD_FULL"
}</code></pre>
<p>이 503에는 <code>Retry-After</code> 헤더가 없습니다. 아무도 슬롯이 무료 때 알 수 있기 때문입니다. 상태는 503 오히려 429보다는 클라이언트 요청 비율을 비난, 전체 벌크 헤드는 서버가 모든 사람에게 용량에 있다는 것을 의미합니다.</p>
<p>핸들러가 완료 될 때까지 슬롯의 체류, 또는 경로의 타임 아웃까지 시도. 그 신호를 무시한 핸들러는 배경에서 실행을 유지, 외부 bulkhead의 카운트, 이는 하나 더 많은 이유를 통과하는 모든 호출에 신호를 전달하는. <code>name</code>가 핸들러에 속하지 않고 벌크헤드가 handler의 <code>name</code>에 등록되어 있습니다. 로드를 읽으려면 <code>ResilienceService</code>을 주입하고 <code>bulkhead('OrdersController.export')</code>를 살펴보십시오. <code>active</code> 및 <code>queued</code> 카운트가 있습니다. Bulkhead에게 <code>name</code>를 제공하여 여러 핸들러간에 슬롯 한 풀을 공유합니다.</p>
<h2 id="retry-a-post-safely">POST를 안전하게 구합니다.</h2>
<p>지금까지, retries는 <code>GET</code>에 만 일어난다. 그것은 deliberate입니다. HTTP에서는 재try는 <code>GET</code>, <code>HEAD</code> 및 <code>OPTIONS</code> 및 GraphQL에만 해당합니다. <code>POST</code> 두 번 실행하면 두 개의 선적을 만들 수 있으며 패키지는 무해한지 알 수 없습니다. 그래서 미리 설정의 재량은 단순히 <code>POST</code>에 건너 뛰는. <code>@Retry()</code> 데코레이터는 <code>POST</code> 핸들러에 직접 배치하고, 부츠 스트랩에 대해 경고 :</p>
<pre data-lang="bash"><code>WARN [ResilienceModule] @Retry() on ShippingController.createShipment() is inactive: it only re-runs safe operations (GET, HEAD, OPTIONS, GraphQL queries). If the handler is safe to repeat, use @Retry({ idempotent: true }).</code></pre>
<p>선적을 예약하는 것은 <code>reference</code>에 의해 운송을 거부하기 때문에 반복하기가 안전합니다. 주문 ID입니다. 즉, 다른 이유에 대한 문제도 : 시간이 지남에 따라 여전히 이동 할 수 있습니다 예약은 캐리어의 측에 따라 사라지므로 재부는 어쨌든 안전해야 합니다. <code>idempotent: true</code>를 <code>@Retry()</code>에 설정하면 핸들러를 한 번 실행하는 것이 좋습니다.</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { Idempotent } from '@nestjs/idempotency';
import { CircuitOpenError, Fallback, Resilience, Retry, Signal, Timeout } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('quotes')
  @Resilience('carrier')
  @Timeout('1.5s')
  @Fallback('flatRateQuotes', {
    handleIf: (error) =&gt; error instanceof CircuitOpenError,
  })
  getQuotes(@Query('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(orderId, signal);
  }

  flatRateQuotes() {
    return this.shippingService.flatRateQuotes();
  }

  @Post('shipments')
  @Idempotent()
  @Resilience('carrier')
  @Retry({ idempotent: true })
  createShipment(@Body('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.createShipment(orderId, signal);
  }
}</code></pre>
<p>핸들러 레벨 <code>@Retry()</code>은 필드에 의해 미리 설정의 재부팅으로 병합합니다. 이 필드는 승리를 설정하고 나머지는 미리 설정에서 온다, 다음 <code>defaults.retry</code>에서. 그래서이 루트는 미리 설정의 2 시도를 유지하고 <code>idempotent: true</code> 만 추가합니다. 미리 설정의 2 초 타임 아웃과 그 차단기는 여전히 적용됩니다. 꾸러미만 <code>idempotent: true</code>라고 말할 수 있습니다. 미리 설정은 반복하기 위해 안전한 모든 핸들러를 선언 할 수 없습니다.</p>
<p><code>idempotent: true</code>와 <code>@Idempotent()</code>는 2개의 다른 문제를 해결합니다:</p>
<ul>
<li><code>idempotent: true</code>은 서버가 한 요청 내에서 핸들러를 다시 실행할 수 있게 합니다.</li>
<li><code>@Idempotent()</code>은 고객의 전체 요청을 수신합니다. 클라이언트가 동일한 <code>Idempotency-Key</code> 헤더와 요청을 반복하면 저장 된 응답을 다시 얻을 수 있으며 핸들러가 다시 실행되지 않습니다.</li>
</ul>
<p><code>ResilienceModule</code> 이전 <code>IdempotencyModule</code> 등록:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import { ResilienceModule } from '@nestjs/resilience';
import { OrdersModule } from './orders/orders.module.js';
import { ShippingModule } from './shipping/shipping.module.js';

@Module({
  imports: [
    // Import order matters: the first global interceptor runs outermost.
    IdempotencyModule.forRoot({}),
    ResilienceModule.forRoot({
      defaults: {
        timeout: '5s',
        retry: { attempts: 3, backoff: { delay: '200ms', maxDelay: '2s' } },
      },
      presets: {
        carrier: {
          timeout: '2s',
          retry: { attempts: 2 },
          circuitBreaker: { failureRateThreshold: 50, minimumCalls: 10, openDuration: '30s' },
        },
      },
    }),
    OrdersModule,
    ShippingModule,
  ],
})
export class AppModule {}</code></pre>
<p>두 모듈은 글로벌 인터셉터를 등록하고, 1개의 가져오기된 첫 번째는 가장 넓습니다. 이 순서로:</p>
<ul>
<li>비행 중에도 여전히 중요한 열쇠를 위해 재플레이 또는 <code>409</code>는 재try, Breaker 또는 timeout 실행 전에 응답됩니다. 이미 재플레이를 성공한 예약은 휴식자가 열려있을 때도.</li>
<li>하나의 요청의 모든 반송은 단일 청구된 키에서 발생합니다.</li>
<li>저장 응답은 retries와 어떤 fallback 후에 최종 결과를, 입니다.</li>
<li><code>503</code> 또는 <code>504</code>는 5xx 응답이므로 키가 출시되고 클라이언트는 동일한 키로 다시 시도 할 수 있습니다.</li>
</ul>
<p><code>504</code>의 키가 캐치가 있습니다. 키는 타임 아웃 답변으로 곧 출시되지만, 타임 아웃 실행은 여전히 진행 중일 수 있거나 이미 캐리어에 도달 할 수 있으므로 동일한 키와 재스트를 오버랩 할 수 있습니다. 즉, 측면 효과는 캐리어가 <code>reference</code>로 만들어지면서 다운스트림을 반복하기 위해 안전해야 합니다. <code>createShipment()</code>가 수행되면서 신호 전달, 로컬 작업이 곧 종료됩니다.</p>
<h2 id="use-the-same-policies-inside-services">내부 서비스를 동일한 정책으로 사용합니다.</h2>
<p>주문은 <code>total</code>의 배송 견적을 포함합니다. 15 분마다, 배경 작업이 재 인용합니다. 작업은 엔트리 포인트가 아니라 <code>ResilienceService</code>에서 얻을 수있는 정책 객체를 사용합니다.</p>
<pre data-lang='typescript title="shipping/repricing.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { CircuitOpenError, ResilienceService, type ResiliencePolicy } from '@nestjs/resilience';
import { subtotal } from '../orders/order.js';
import { OrdersService } from '../orders/orders.service.js';
import { CarrierClient } from './carrier.client.js';

@Injectable()
export class RepricingService {
  private readonly logger = new Logger(RepricingService.name);
  private readonly resiliencePolicy: ResiliencePolicy;

  constructor(
    resilience: ResilienceService,
    private readonly ordersService: OrdersService,
    private readonly carrierClient: CarrierClient,
  ) {
    this.resiliencePolicy = resilience.preset('carrier');
  }

  /** Refreshes the shipping part of every pending order's total. */
  async repricePendingOrders(): Promise&lt;number&gt; {
    const pending = (await this.ordersService.findAll()).filter((order) =&gt; order.status === 'pending');
    let repriced = 0;
    for (const order of pending) {
      try {
        const quotes = await this.resiliencePolicy.execute(
          ({ signal }) =&gt; this.carrierClient.getQuotes(order, signal),
          { source: 'RepricingService.repricePendingOrders' },
        );
        const shipping = Math.min(...quotes.map((quote) =&gt; quote.price));
        await this.ordersService.update(order.id, { total: subtotal(order) + shipping });
        repriced++;
      } catch (error) {
        if (error instanceof CircuitOpenError) {
          this.logger.warn(\`The carrier is unavailable, stopping after \${repriced} of \${pending.length} orders\`);
          break;
        }
        this.logger.error(\`Could not reprice order \${order.id}\`, (error as Error).stack);
      }
    }
    return repriced;
  }
}</code></pre>
<p><code>RepricingService</code>을 <code>ShippingModule</code> 프로바이더에 추가하고, <code>repricePendingOrders()</code>를 예약한 작업(<a href="#/application/task-scheduling#declarative-cron-jobs">작업 스케줄링</a> 참조)에서 호출합니다.</p>
<p><code>resilience.preset('carrier')</code>은 사전 설정을 하나의 정책으로 반환합니다. 이 차단기는 경로가 사용되었는지 동일한 인스턴스이므로 작업과 체크 아웃은 두 방향으로 캐리어에 대해 배우는 것을 의미합니다.</p>
<ul>
<li>차단기가 열리면서, 작업은 <code>CircuitOpenError</code>을 즉시 제거하고, 모든 주문에 타임 아웃을 소비하는 대신 중지합니다.</li>
<li>작업이 실패하는 캐리어를 찾는 첫 번째 경우, 실패는 휴식기를 열고, 체크 아웃은 첫 번째로 기다리지 않고 평평한 요금을 제공합니다.</li>
</ul>
<p>몇 가지 세부 사항이 항목 점과 다릅니다.</p>
<ul>
<li><code>execute()</code>는 <code>attempt</code>의 <code>signal</code> 및 <code>attempt</code> 번호를 입력합니다. <code>source</code> 옵션은이 통화가 방출되는 이벤트를 라벨합니다.</li>
<li>일반적으로 나쁜 결과와 같은 <code>fetch()</code>와 같은 호출은 503 <code>Response</code>로 해결, 오류가 없습니다, 그래서 <code>retryIf</code>는 그것을 볼 수 없습니다. <code>retryOnResult(result, attempt)</code>를 <code>create()</code>의 <code>retry</code> 옵션 또는 <code>retry</code>에 미리 설정하십시오. Entrypoints는 그것을 무시하고 <code>@Retry()</code>는 그런 옵션이 없습니다.</li>
<li>정책 객체는 <code>GET</code> 또는 <code>POST</code>가 보이지 않습니다. 미리 설정의 재량은 항상 적용됩니다. 반복하기 위해 안전하다는 것을 포장 통화 만 (예 : 인용).</li>
<li>경로의 <code>@Timeout('1.5s')</code>은 경로에 속합니다. 작업은 미리 설치의 2 초를 가져옵니다.</li>
<li>한 번 정책 만들기, 예를 들어 생성자, 모든 통화에. 미리 설정되지 않는 옵션, <code>resilience.create(options, name)</code>을 사용.</li>
</ul>
<p><code>@Retry()</code>을 <code>repricePendingOrders()</code>에 넣지 않는 이유는 무엇입니까? Resilience decorators는 글로벌 인터셉터가 읽고, 인터셉터가 엔트리포인트를 통해만 실행되는 메타데이터입니다. 프로바이더 방법에, 데코레이터는 아무것도 할 것, 그래서 대신 부트 스트랩 경고:</p>
<pre data-lang="bash"><code>WARN [ResilienceModule] Resilience decorators on RepricingService.repricePendingOrders() have no effect: RepricingService is not a controller, resolver or gateway. They apply to entrypoints only. Inside services, use a policy object (ResilienceService.preset() or create(), or new RetryPolicy() etc.).</code></pre>
<p>이것은 세 가지 이유를 위해 deliberate 선택입니다.</p>
<ul>
<li>arbitrary 프로바이더 방법은 부트 스트랩 후에 생성되는 요청경과 일시적인 인스턴스를 놓을 것입니다.</li>
<li>서비스 안에 숨겨지은 깊은 곳에서 곱합니다. 3개의 시도를 하게 하는 경로는 3개의 시도를 하는 서비스를 호출하고, 3개의 시도를 만드는 SDK를 호출하고, 이미 struggling인 의존성에 27개의 요청을 보냅니다.</li>
<li>정책 객체는 호출 사이트에서 볼 수 있습니다, 당신이 그것을 볼 수있는 곳.</li>
</ul>
<blockquote>
<p>아직 데코레이터가없는 엔트리 포인트는 탄력 오류를 다시합니다. 서비스가 일반 노선 내부 <code>CircuitOpenError</code>을 던지면 클라이언트는 <code>503</code>를 <code>Retry-After</code>로 가져옵니다. 모듈 옵션에서 <code>mapErrors: false</code>를 설정하여 이 꺼짐.</p>
</blockquote>
<h2 id="other-transports">다른 운송</h2>
<p>microservice 핸들러에 동일한 데코레이터 작업. 창고 서비스는 주문이 다시 포장 할 때 TCP에 견적을 요청합니다.</p>
<pre data-lang='typescript title="shipping/shipping.handlers"'><code>import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { Resilience, Retry, Signal } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@Controller()
export class ShippingHandlers {
  constructor(private readonly shippingService: ShippingService) {}

  @MessagePattern('shipping.quotes')
  @Resilience('carrier')
  @Retry({ attempts: 3 })
  getQuotes(@Payload() data: { orderId: string }, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(data.orderId, signal);
  }
}</code></pre>
<p><code>ShippingHandlers</code>을 <code>controllers</code>로 <code>ShippingModule</code>에 추가합니다.</p>
<p>메시지에는 <code>GET</code> 또는 <code>POST</code>가 없습니다. 반복하기가 안전하므로 메시지, 이벤트 및 WebSocket 핸들러에서만 <code>@Retry()</code>가 핸들러 자체가 retries로 전환합니다. <code>idempotent: true</code>없이 미리 설정의 재스트, 또는 클래스 레벨 <code>@Retry()</code>, 자체에 적용하지 않습니다, 그래서 <code>carrier</code> 미리 설정을 재사용 할 수 없습니다 침묵적으로 측면 효과와 핸들러를 다시 실행할 수 없습니다. 핸들러의 <code>@Retry()</code>가 켜져 <code>attempts: 3</code>가 미리 설정한 2 시도를 3로 나눕니다. 두 번 실행할 수 있는 핸들러에서만 사용하세요. 오류는 구조화된 페이로드를 가진 <code>RpcException</code>로 콜러에 도달합니다:</p>
<pre data-lang="json"><code>{ "status": "error", "code": "CIRCUIT_OPEN", "statusCode": 503, "message": "Service temporarily unavailable", "retryAfter": 30 }</code></pre>
<p>타임아웃에는 <code>"code": "TIMEOUT"</code> 및 <code>"statusCode": 504</code>, <code>retryAfter</code>이 없습니다. <a href="#/faq/hybrid-application#sharing-configuration">하이브리드 애플리케이션</a>에서 <code>inheritAppConfig: true</code>과 마이크로서비스를 연결하거나 글로벌 인터셉터가 핸들러에 도달하지 못합니다. ( Hybrid Application 참조)</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice&lt;MicroserviceOptions&gt;(
    { transport: Transport.TCP, options: { port: 3001 } },
    { inheritAppConfig: true },
  );
  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>GraphQL 결산자는 동일한 방법을 일합니다. 애플리케이션이 GraphQL을 봉사하는 경우, <code>ShippingModule</code>의 프로바이더에 결의자를 추가하십시오:</p>
<pre data-lang='typescript title="shipping/shipping.resolver"'><code>import { Args, Field, Float, Int, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Resilience, Signal, Timeout } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@ObjectType('ShippingQuote')
export class ShippingQuoteModel {
  @Field() service: string;
  @Field(() =&gt; Float) price: number;
  @Field(() =&gt; Int) estimatedDays: number;
}

@Resolver(() =&gt; ShippingQuoteModel)
export class ShippingResolver {
  constructor(private readonly shippingService: ShippingService) {}

  @Query(() =&gt; [ShippingQuoteModel], { nullable: true })
  @Resilience('carrier')
  @Timeout('1.5s')
  shippingQuotes(@Args('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(orderId, signal);
  }
}</code></pre>
<p>쿼리는 리트, mutations 필요 <code>idempotent: true</code>, 그냥 <code>POST</code> 요청. 실패는 자신의 분야 만 실패. 응답은 여전히 200을 갖고 오류는 <code>extensions</code>의 코드를 수행합니다.</p>
<pre data-lang="graphql"><code>{ shippingQuotes(orderId: "1001") { service price } }</code></pre>
<pre data-lang="json"><code>{
  "errors": [
    {
      "message": "The operation timed out",
      "locations": [{ "line": 1, "column": 3 }],
      "path": ["shippingQuotes"],
      "extensions": { "code": "TIMEOUT", "httpStatus": 504 }
    }
  ],
  "data": { "shippingQuotes": null }
}</code></pre>
<p>오픈 브레이커는 <code>"code": "CIRCUIT_OPEN"</code>, <code>"httpStatus": 503</code> 및 <code>"retryAfter"</code>을 초에 보고합니다. 패키지는 Apollo <code>extensions.http</code>보다 <code>httpStatus</code>를 설정하므로 Apollo는 <code>extensions.http</code>를 전체 응답으로 적용 할 수 있지만 하나의 필드가 실패했습니다.</p>
<h2 id="observe-breaker-transitions">Observe breaker 전환</h2>
<p>모든 <code>policy</code>는 유형 이벤트를 방출합니다: <code>retry</code>, <code>timeout</code>, <code>circuit-open</code>, <code>circuit-half-open</code>, <code>circuit-closed</code>, <code>circuit-rejected</code>, <code>bulkhead-rejected</code>, <code>rate-limited</code> 및 <code>fallback</code>. 각 이벤트는 <code>policy</code> 이름을 운반하고 <code>source</code>이 있을 때에는 엔트리포인트(<code>ShippingController.getQuotes</code>)나 <code>execute()</code>로 전달되는 라벨이 있습니다. <code>ResilienceEvents</code>을 주입하여 다음을 얻으려면 <code>events$</code>는 이 애플리케이션의 정책에서 모든 이벤트의 RxJS 스트림입니다. 누군가가 볼 수 있도록 로그인:</p>
<pre data-lang='typescript title="resilience.logger.ts"'><code>import { Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import { ResilienceEvents } from '@nestjs/resilience';

@Injectable()
export class ResilienceLogger implements OnModuleInit {
  private readonly logger = new Logger('Resilience');

  constructor(private readonly resilienceEvents: ResilienceEvents) {}

  onModuleInit() {
    this.resilienceEvents.events$.subscribe((event) =&gt; {
      switch (event.type) {
        case 'circuit-open':
        case 'circuit-half-open':
        case 'circuit-closed':
          this.logger.warn(\`Circuit "\${event.policy}" went from \${event.from} to \${event.to}\`);
          break;
        case 'bulkhead-rejected':
          this.logger.warn(\`\${event.source} is at capacity (\${event.active} running, \${event.queued} queued)\`);
          break;
        case 'fallback':
          this.logger.log(\`\${event.source} answered with its fallback\`);
          break;
      }
    });
  }
}</code></pre>
<p><code>AppModule</code>의 <code>providers</code> 배열에 <code>ResilienceLogger</code>을 추가합니다.</p>
<p>모든 정책은 또한 모듈없이 생성 된 정책과 같은 <code>nestjs:resilience:timeout</code> 또는 <code>nestjs:resilience:circuit-open</code>와 같은 진단 채널에 각 이벤트를 게시합니다. 미터 및 추적 도구는이 패키지에 의존하지 않고 구독 할 수 있습니다. <code>ResilienceTimeoutEvent</code>는 하나의 채널의 메시지의 유형이며 <code>ResilienceEvent</code>는 모두의 조합입니다. <a href="https://nodejs.org/api/diagnostics_channel.html">↗ diagnostics channel</a></p>
<pre data-lang="typescript"><code>import { subscribe } from 'node:diagnostics_channel';
import type { ResilienceTimeoutEvent } from '@nestjs/resilience';

const timeouts = new Map&lt;string, number&gt;();

subscribe('nestjs:resilience:timeout', (message) =&gt; {
  const { policy } = message as ResilienceTimeoutEvent;
  timeouts.set(policy, (timeouts.get(policy) ?? 0) + 1);
});</code></pre>
<p><a href="#/observability/overview#what-it-offers">NestJS Observe</a>는 이미 Node의 진단 채널에서 아웃바운드 HTTP를 읽습니다 (데이터베이스 쿼리 및 아웃바운드 http 참조). <code>nestjs:resilience</code> 채널에 아직 가입하지 않습니다. 일단, 그것은 요청의 경간에 retries 및 timeouts를 붙일 수 있고, 이름 당 도표 차단기 국가, 그리고 bulkhead 거부에 경고, 다른 것에 달려 있는 어떤 포장에 있는 부호도. <a href="#/observability/sdk#database-queries-and-outbound-http">↗ Database queries and outbound HTTP</a></p>
<h2 id="try-it">그것을 시도한다.</h2>
<p><code>CARRIER_URL</code>을 사용하여 애플리케이션을 시작 캐리어 스텁에 제어, 같은 모의 서버 또는 <code>node:http</code>의 몇 줄. 캐리어 답변 동안, 체크 아웃은 라이브 견적을 얻을:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/shipping/quotes?orderId=1001"
[{"service":"ground","price":6.9,"estimatedDays":4},{"service":"express","price":14.5,"estimatedDays":1}]</code></pre>
<p>이제 붓을 떼어냅니다. 동일한 요청은 약 3 초 후 <code>504</code> 답변을 받으며, 붓은 모두 취소된 요청을 모두 볼 수 있습니다.</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/shipping/quotes?orderId=1001"
{"statusCode":504,"error":"Gateway Timeout","message":"The operation timed out","code":"TIMEOUT"}</code></pre>
<p>을 얻다. 각 요청은 두 실패 시도를 기록합니다. 다섯 번째 느린 요청에, 차단기는 창에서 10 통화와 실패의 9가. 차단기가 열리며, 요청의 두 번째 시도가 거부되고, 낙하된 답변입니다. 애플리케이션 로그:</p>
<pre data-lang="bash"><code>WARN [Resilience] Circuit "carrier" went from closed to open
LOG [Resilience] ShippingController.getQuotes answered with its fallback</code></pre>
<p>이제부터, 선적 예약은 항공사를 호출하지 않고 빠른 실패 :</p>
<pre data-lang="bash"><code>$ curl -i -X POST localhost:3000/shipping/shipments \\
    -H "Content-Type: application/json" \\
    -H "Idempotency-Key: 5f1c2a9e-shipment-1001" \\
    -d '{"orderId":"1001"}'
HTTP/1.1 503 Service Unavailable
Retry-After: 30

{"statusCode":503,"error":"Service Unavailable","message":"Service temporarily unavailable","code":"CIRCUIT_OPEN"}</code></pre>
<p>인용, meanwhile, 즉시 평평한 비율로 대답:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/shipping/quotes?orderId=1002"
[{"service":"flat-rate","price":4.99,"estimatedDays":5}]</code></pre>
<p>다시 stub 대답하고 30 초를 기다립니다. 다음 견적 요청은 프로브입니다. 그것은 성공, 그래서 차단기가 닫고 체크 아웃은 다시 라이브 견적을 보여줍니다 :</p>
<pre data-lang="bash"><code>WARN [Resilience] Circuit "carrier" went from open to half-open
WARN [Resilience] Circuit "carrier" went from half-open to closed</code></pre>
<p>동일한 <code>Idempotency-Key</code>로 예약을 반복하면 선적을 생성하고 <code>201</code>를 반환합니다. 이전 503은 키를 해제했습니다.</p>
<h2 id="testing">테스트</h2>
<p>탄력성 행동은 테스트 가치가 있지만, 차단기를 위해 30 초를 기다리지 못합니다. 가짜 <code>CarrierClient</code>을 교체하고 Vitest의 가짜 타이머를 사용하여 시계를 사용합니다. Fake only <code>setTimeout</code>, <code>clearTimeout</code> 및 <code>Date</code>, 그래서 HTTP 서버와 슈퍼 테스트는 실제 I / O로 작동 유지:</p>
<pre data-lang='typescript title="test/shipping.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { ResilienceService } from '@nestjs/resilience';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { CarrierClient } from '../src/shipping/carrier.client.js';

const liveQuotes = [{ service: 'ground', price: 6.9, estimatedDays: 4 }];

/** A carrier call that only ends when its signal aborts. */
const hang = (_order: unknown, signal: AbortSignal) =&gt;
  new Promise((_, reject) =&gt; signal.addEventListener('abort', () =&gt; reject(signal.reason)));

describe('Shipping quotes', () =&gt; {
  let app: INestApplication;
  const carrier = { getQuotes: vi.fn(), createShipment: vi.fn() };

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(CarrierClient)
      .useValue(carrier)
      .compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0, '127.0.0.1');
    // Fake only timers and Date: the HTTP server and supertest keep real I/O.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
  });

  afterEach(async () =&gt; {
    vi.useRealTimers();
    vi.resetAllMocks();
    await app.close();
  });

  it('answers 504 and cancels the carrier call when the carrier hangs', async () =&gt; {
    carrier.getQuotes.mockImplementation(hang);

    // .then() sends the request now; the clock only moves when we advance it.
    const response = request(app.getHttpServer())
      .get('/shipping/quotes?orderId=1001')
      .then((res) =&gt; res);
    await vi.waitFor(() =&gt; expect(carrier.getQuotes).toHaveBeenCalled());
    await vi.advanceTimersByTimeAsync(5_000); // two attempts of 1.5 s, plus backoff

    expect((await response).status).toBe(504);
    expect(carrier.getQuotes).toHaveBeenCalledTimes(2);
    const [, signal] = carrier.getQuotes.mock.calls[0];
    expect(signal.aborted).toBe(true);
  });

  it('serves flat rates while the breaker is open, then recovers', async () =&gt; {
    carrier.getQuotes.mockResolvedValue(liveQuotes);
    const breaker = app.get(ResilienceService).circuitBreaker('carrier');
    breaker.trip();

    const fallback = await request(app.getHttpServer()).get('/shipping/quotes?orderId=1001');
    expect(fallback.body).toEqual([
      { service: 'flat-rate', price: 4.99, estimatedDays: 5 },
    ]);
    expect(carrier.getQuotes).not.toHaveBeenCalled();

    vi.advanceTimersByTime(30_000); // openDuration: the next call is a probe
    const live = await request(app.getHttpServer()).get('/shipping/quotes?orderId=1001');
    expect(live.body).toEqual(liveQuotes);
    expect(breaker.state).toBe('closed');
  });
});</code></pre>
<p>몇 가지 일이이 작업을합니다.</p>
<ul>
<li><code>vi.waitFor()</code>은 요청이 실제로 캐리어에 도달 할 때까지 기다립니다. 그 후 타이머가 미리 있습니다. 가짜 타이머를 사용함으로써 <code>vi.waitFor()</code>은 1.5초 예산 내에서 잘 유지되는 오염 간격 (50ms)에 의해 시계를 이동합니다.</li>
<li><code>vi.advanceTimersByTimeAsync()</code>는 시동과 주문에 백오프를 불이 켜져 정체 사이에 약속을 하게합니다.</li>
<li><code>trip()</code>은 차단기를 직접 열고, 그래서 열 상태 테스트에 10 실패를 생성 할 필요가 없습니다. breaker가 <code>openDuration</code>를 <code>Date</code>에 대한 다음 호출에 체크하므로 가짜 시계를 앞으로 이동하면 프로브를 호출 할 수 있습니다.</li>
<li>차단기, 벌크헤드 및 아웃바운드 속도 제한은 생성 된 애플리케이션에 속하므로 모든 테스트 애플리케이션은 신선한 상태로 시작합니다.</li>
<li>짧은 <code>openDuration</code>와 같은 다른 설정으로 테스트하려면 <code>overrideProvider(RESILIENCE_MODULE_OPTIONS)</code> 모듈의 옵션을 override합니다.</li>
</ul>
<p>테스트 기본에 대한 <a href="#/fundamentals/testing#end-to-end-testing">End-to-end 테스트</a>를 참조하십시오.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><strong>예산 시간 끝.</strong> 시도 시간 당 시간 시도, 플러스 백 오프, 당신의 클라이언트의 타임 아웃과 부하 잔액에 적합해야. 견적의 경우 약 3.2 초입니다.</li>
<li>안전은 무엇일 뿐입니다. 동일한 요청 안에 두 번째 실행이 무해할 때만 <code>idempotent: true</code>을 설정합니다. 클라이언트를 처리하는 <code>@Idempotent()</code>로 쌍하십시오.</li>
<li>I/O 통화에 신호를 전달합니다. 그것 없이, 시간 초과 일은 배경에서, 그것을 인정한 bulkhead에 의해 불소한 유지합니다.</li>
<li>1개의 층에서 재량. 엔트리포인트 또는 서비스 정책에서 모두, 그리고 SDK와 HTTP 클라이언트 하부에 있는 retries를 끄십시오.</li>
<li><strong>각 차단기를 의존성에 묶습니다.</strong> <code>minimumCalls</code>을 높이면 밤에 두 개의 오류가 열리지 않으며, <code>openDuration</code>를 얼마나 오래 지속되는지, <code>recordIf</code>를 사용하여 오류를 남기지 않도록하십시오.</li>
<li><strong>모든 차단기를 적시십시오.</strong> Breaker는 그 끝을 호출에서만 학습합니다. 걸려있는 전화는 결코 계산되지 않으며, 거는 조사는 다른 모든 것을 거부하는 반 열려있는 차단기를 지킵니다.</li>
<li><strong>상태는 프로세스에 따라 기억하십시오.</strong> 여러 인스턴스를 사용하여 각 사람이 자신의 차단기, 벌크헤드 및 아웃바운드 속도 제한을 가지고 있으며, 재시작은 신선한 시작한다. 각 차단기는 자체에 열리고, 부피가 큰 한계는 인스턴스당 적용되며, 아웃바운드 속도 <code>limit</code>은 인스턴스당 <code>limit</code> 통화를 허용합니다.</li>
<li>위험이 적고 독립적 인 낙하를 유지하십시오. 낙하는 신뢰할 수 없다는 것을 결코 호출해야 합니다.</li>
<li>전환에 경고. 중단기 오프닝 및 bulkheads 거부 요청은 페이지에 신호입니다.</li>
<li><strong>idempotency 저장소를 등록하십시오.</strong> <code>@Idempotent()</code>은 각 프로세스의 메모리에 기록을 유지하지 않고, 모든 재시작 또는 배포에 손실, 생산은 시작을 거부합니다. 저장소 튜토리얼에서 <a href="#/reliability/idempotency#store-keys-in-postgresql">PostgreSQL의 Store 키</a> 참조.</li>
<li>모듈을 올바르게 연결하십시오. 루트 모듈에서 <code>ResilienceModule</code>을 한 번 가져와 <code>IdempotencyModule</code>를 가져 오기. 하이브리드 애플리케이션에 대한 <code>inheritAppConfig: true</code>를 사용합니다.</li>
<li>명예 Retry-당신의 클라이언트에서. 그것은 다시 시도 할 때 그들에게 성공할 수 있습니다.</li>
</ul>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>ResilienceModule.forRoot()</code>은 이러한 옵션을 가지고 있습니다. <code>forRootAsync()</code>는 <code>ResilienceOptionsFactory</code>, 기존 프로바이더를 구현하는 클래스, 공장에서 동일한 객체를 구축합니다.</p>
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
<td><code>defaults</code></td>
<td><code>ResilienceDefaults</code></td>
<td>아무도</td>
<td><code>retry</code>, <code>timeout</code>, <code>circuitBreaker</code> 및 <code>bulkhead</code>의 필드 디폴트. 그들은 데코레이터 또는 미리 설정이 켜지고, 무대를 켜지 않는 무대에 채우기. 모듈을 등록하십시오. <a href="#/reliability/resilience#register-the-module">↗ Register the module</a></td>
</tr>
<tr>
<td><code>presets</code></td>
<td><code>Record&lt;string, ResiliencePreset&gt;</code></td>
<td>아무도</td>
<td>단계의 명명 세트 : <code>retry</code>, <code>timeout</code>, <code>circuitBreaker</code>, <code>bulkhead</code>, <code>outboundRateLimit</code> 및 <code>fallback</code>. 미리 설정의 차단기, <code>bulkhead</code> 및 아웃 바운드 속도 제한은 미리 설정의 이름 아래 공유됩니다.</td>
</tr>
<tr>
<td><code>mapErrors</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>턴은 handler에 의해 던져진 재합성 오류, 와 또는 데코레이터없이, 아래의 오류에 따라 나열된대로 수송의 오류로.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>모듈을 전 세계적으로 등록합니다. 한번 등록하면 루트 모듈에서 등록하십시오.</td>
</tr>
</tbody></table>
<p>매번 값이 있는 옵션은 밀리초 또는 <code>'200ms'</code>, <code>'2s'</code> 또는 <code>'15m'</code>과 같은 문자열을 포함합니다. 옵션의 주입 토큰은 <code>RESILIENCE_MODULE_OPTIONS</code>입니다.</p>
<h3 id="decorators">데코레이터</h3>
<p>각 데코레이터는 핸들러 또는 클래스에서 작동, <code>@Signal()</code>을 제외하고, 매개 변수 데코레이터입니다.</p>
<table>
<thead>
<tr>
<th>Decorator</th>
<th>옵션 (기본값)</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Retry(options)</code></td>
<td><code>attempts</code> (3, 처음 포함; <code>Infinity</code>는 신호 낙관까지), <code>backoff</code>, <code>retryIf(error, attempt)</code> (클라이언트 오류를 제외하고), <code>idempotent</code> (POS를 안전하게 참조). <code>@Retry(5)</code> 세트 <code>attempts</code>, <code>@Retry(false)</code> 상속 재스트를 끄. <a href="#/reliability/resilience#retry-a-post-safely">↗ Retry a POST safely</a></td>
</tr>
<tr>
<td><code>backoff</code> (의 <code>@Retry()</code>)</td>
<td><code>delay</code> (<code>'200ms'</code>), <code>factor</code> (2), <code>maxDelay</code> (<code>'30s'</code>), <code>jitter</code> : <code>'full'</code>, <code>'equal'</code> 또는 <code>'none'</code> (<code>'full'</code> 또는 <code>'none'</code> 때 <code>factor</code>는 1)입니다. 또는 실패한 시도의 기능 및 기간을 반환하는 오류.</td>
</tr>
<tr>
<td><code>@Timeout(duration)</code></td>
<td>시도 당 예산. 인수없이, 미리 설정의 또는 클래스의 타임 아웃, 그 다음 <code>defaults.timeout</code>.</td>
</tr>
<tr>
<td><code>@CircuitBreaker(options)</code></td>
<td><code>name</code>, <code>failureRateThreshold</code> (50, 퍼센트), <code>minimumCalls</code> (10), <code>slidingWindow</code> (마지막 20 통화 : <code>type</code>는 <code>'count'</code> 또는 <code>'time'</code>, <code>size</code>), <code>openDuration</code> (<code>'30s'</code>), <code>halfOpenMaxCalls</code> (1), <code>recordIf(error)</code> (클라이언트 오류 제외). 문자열은 breaker <code>name</code>입니다. <a href="#/reliability/resilience#fail-fast-with-a-circuit-breaker">회로 차단기로 실패를 빠르게</a> 참조하십시오.</td>
</tr>
<tr>
<td><code>@Bulkhead(options)</code></td>
<td><code>name</code>, <code>maxConcurrent</code> (10), <code>maxQueue</code> (0), <code>queueTimeout</code> (한도 없음). 문자열은 벌크 헤드 <code>name</code>입니다. 벌크 헤드와 캡 동시 CSV 내보내기을 참조하십시오. <a href="#/reliability/resilience#cap-concurrent-csv-exports-with-a-bulkhead">↗ Cap concurrent CSV exports with a bulkhead</a></td>
</tr>
<tr>
<td><code>@Fallback(method, options)</code></td>
<td>동일한 클래스의 메소드 이름, 또는 오류와 <code>ExecutionContext</code>라고하는 함수. <code>handleIf(error)</code> (클라이언트 오류를 제외한 모든 오류).</td>
</tr>
<tr>
<td><code>@Resilience(preset)</code></td>
<td><code>presets</code>, 단계부터 미리 설정할 수 있습니다.</td>
</tr>
<tr>
<td><code>@Signal()</code></td>
<td>현재 시도의 <code>AbortSignal</code>.</td>
</tr>
</tbody></table>
<p>미리 설정 <code>outboundRateLimit</code>은 <code>limit</code> (<code>interval</code>), <code>interval</code> 및 <code>maxWait</code> (0 : 즉시 거부)를 걸립니다.</p>
<p><code>ResilienceService</code>은 <code>preset(name)</code>, <code>create(options, name)</code>, <code>circuitBreaker(name)</code>, <code>bulkhead(name)</code>, <code>circuitBreakers()</code> 및 <code>bulkheads()</code>을 제공합니다. 서비스를 내부에 동일한 정책을 사용하십시오. <a href="#/reliability/resilience#use-the-same-policies-inside-services">↗ Use the same policies inside services</a></p>
<h3 id="events">이벤트</h3>
<p>모든 이벤트는 <code>ResilienceEvents.events$</code> 및 진단 채널 <code>nestjs:resilience:&lt;type&gt;</code>에 게시됩니다. 각 페이로드에는 <code>type</code>, <code>policy</code> 및 <code>source</code>가있을 때 ( Observe Breaker transitions 참조)가 있습니다. <a href="#/reliability/resilience#observe-breaker-transitions">↗ Observe breaker transitions</a></p>
<table>
<thead>
<tr>
<th>타입</th>
<th>Payload 유형</th>
<th>다른 필드</th>
</tr>
</thead>
<tbody><tr>
<td><code>retry</code></td>
<td><code>ResilienceRetryEvent</code></td>
<td><code>attempt</code> (그런 실패, 1 기반), <code>delayMs</code> (다음 것 전에 대기), <code>error</code></td>
</tr>
<tr>
<td><code>timeout</code></td>
<td><code>ResilienceTimeoutEvent</code></td>
<td><code>timeoutMs</code></td>
</tr>
<tr>
<td><code>circuit-open</code></td>
<td><code>ResilienceCircuitOpenEvent</code></td>
<td><code>from</code>, <code>to</code></td>
</tr>
<tr>
<td><code>circuit-half-open</code></td>
<td><code>ResilienceCircuitHalfOpenEvent</code></td>
<td><code>from</code>, <code>to</code></td>
</tr>
<tr>
<td><code>circuit-closed</code></td>
<td><code>ResilienceCircuitClosedEvent</code></td>
<td><code>from</code>, <code>to</code></td>
</tr>
<tr>
<td><code>circuit-rejected</code></td>
<td><code>ResilienceCircuitRejectedEvent</code></td>
<td><code>retryAfterMs</code></td>
</tr>
<tr>
<td><code>bulkhead-rejected</code></td>
<td><code>ResilienceBulkheadRejectedEvent</code></td>
<td><code>reason</code> (<code>'full'</code> 또는 <code>'queue-timeout'</code>), <code>active</code>, <code>queued</code></td>
</tr>
<tr>
<td><code>rate-limited</code></td>
<td><code>ResilienceRateLimitedEvent</code></td>
<td><code>retryAfterMs</code></td>
</tr>
<tr>
<td><code>fallback</code></td>
<td><code>ResilienceFallbackEvent</code></td>
<td><code>error</code></td>
</tr>
</tbody></table>
<p>차단기의 상태 (<code>from</code> 및 <code>to</code>)는 <code>'closed'</code>, <code>'open'</code> 또는 <code>'half-open'</code>입니다. <code>ResilienceEvent</code>는 모든 페이로드 유형의 조합입니다.</p>
<h3 id="errors">오류</h3>
<p>모든 오류는 <code>code</code> 및 <code>policy</code> 이름을 가진 <code>ResilienceError</code>을 확장합니다.</p>
<table>
<thead>
<tr>
<th>오류</th>
<th>Code</th>
<th>HTTP</th>
<th>클라이언트에게 보내는 메시지가</th>
<th>필드</th>
</tr>
</thead>
<tbody><tr>
<td><code>ResilienceTimeoutError</code></td>
<td><code>TIMEOUT</code></td>
<td>504</td>
<td>가동이 중단되었습니다.</td>
<td><code>timeoutMs</code></td>
</tr>
<tr>
<td><code>CircuitOpenError</code></td>
<td><code>CIRCUIT_OPEN</code></td>
<td><code>Retry-After</code>과 503</td>
<td>일시적으로 사용할 수없는 서비스</td>
<td><code>retryAfterMs</code></td>
</tr>
<tr>
<td><code>BulkheadFullError</code></td>
<td><code>BULKHEAD_FULL</code></td>
<td>503</td>
<td>Server가 용량에</td>
<td><code>reason</code></td>
</tr>
<tr>
<td><code>OutboundRateLimitError</code></td>
<td><code>RATE_LIMITED</code></td>
<td><code>Retry-After</code>과 503</td>
<td>종속의 비율 한계 초과</td>
<td><code>retryAfterMs</code></td>
</tr>
</tbody></table>
<p>마이크로서비스 및 WebSocket 핸들러에서 오류는 <code>RpcException</code> 또는 <code>WsException</code>이며, <code>status</code>, <code>code</code>, <code>statusCode</code>, <code>message</code> 및, 주입위는 몇 초 동안 <code>retryAfter</code>을 알고 있습니다. GraphQL에서 필드의 오류는 <code>code</code>, <code>httpStatus</code> 및 <code>retryAfter</code> <code>extensions</code> (<a href="#/reliability/resilience#other-transports">다른 운송</a> 참조).</p>
`,
  en: `<p><code>@nestjs/resilience</code> adds retries, timeouts, circuit breakers, bulkheads and fallbacks to controllers, resolvers, message handlers and gateways, as decorators.</p>
<p>Sooner or later, every application that calls another system meets one that is slow or down. Without a plan, a slow dependency ties up your request handlers, your clients wait until their own timeouts fire, and retries from every layer pile even more load onto the service that is already struggling.</p>
<p><code>@nestjs/resilience</code> gives you the usual tools as decorators: <strong>retry</strong>, <strong>timeout</strong>, <strong>circuit breaker</strong>, <strong>bulkhead</strong> and <strong>fallback</strong>. They apply to your application's <strong>entrypoints</strong>, which are controllers, GraphQL resolvers, microservice message handlers and WebSocket gateways. For code inside services, the same settings are available as policy objects. A single global interceptor applies the decorators, so they behave the same on every transport, and each failure becomes that transport's native error. Over HTTP, for example, a timeout answers <code>504 Gateway Timeout</code> and an open breaker answers <code>503 Service Unavailable</code> with a <code>Retry-After</code> header.</p>
<p>In this tutorial you'll harden the order API of an online store for cat food and supplies. Checkout asks the shipping carrier for quotes, and the carrier's quotes API is slow at the best of times and occasionally down. By the end, a slow carrier costs checkout about three seconds at most. Once the carrier is known to be down, checkout stops waiting for it altogether: customers see flat-rate shipping instead of an error, and a background job stops calling the carrier until it recovers.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>This tutorial assumes an <code>OrdersModule</code> that exports an <code>OrdersService</code>. The service needs these methods: <code>findOne(id)</code> (which throws <code>NotFoundException</code> for an unknown id), <code>findAll()</code>, <code>update(id, changes)</code> and <code>exportCsv()</code>. Orders look like this:</p>
<pre data-lang='typescript title="orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped';
}

export function subtotal(order: Order): number {
  return order.items.reduce((sum, item) =&gt; sum + item.price * item.quantity, 0);
}</code></pre>
<p>Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/resilience</code></pre>
<p><a href="#/reliability/resilience#retry-a-post-safely">Retry a POST safely</a> also uses <code>@nestjs/idempotency</code> (see <a href="#/reliability/idempotency">Idempotency keys</a>).</p>
<h2 id="register-the-module">Register the module</h2>
<p>Import <code>ResilienceModule</code> into the root module. Configure field defaults and one named preset, <code>carrier</code>, that describes how the application should treat the carrier:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ResilienceModule } from '@nestjs/resilience';
import { OrdersModule } from './orders/orders.module.js';
import { ShippingModule } from './shipping/shipping.module.js';

@Module({
  imports: [
    ResilienceModule.forRoot({
      defaults: {
        timeout: '5s',
        retry: { attempts: 3, backoff: { delay: '200ms', maxDelay: '2s' } },
      },
      presets: {
        carrier: {
          timeout: '2s',
          retry: { attempts: 2 },
          circuitBreaker: { failureRateThreshold: 50, minimumCalls: 10, openDuration: '30s' },
        },
      },
    }),
    OrdersModule,
    ShippingModule,
  ],
})
export class AppModule {}</code></pre>
<p>The two options do different jobs:</p>
<ul>
<li><code>defaults</code> fills in the fields of any stage that a decorator or preset turns on. Defaults never turn a stage on themselves. Here, a retry first waits a random time between 0 and 200 ms (the <code>delay</code>), then up to 400 ms, doubling each time up to 2 s (the <code>maxDelay</code>). A bare <code>@Timeout()</code> means 5 seconds.</li>
<li><code>presets</code> holds named sets of stages, usually one per dependency. The <code>carrier</code> preset gives each attempt 2 seconds, makes at most 2 attempts, and adds a circuit breaker. That breaker is <strong>shared under the name <code>carrier</code></strong> by every route, handler and service that uses the preset. The carrier is one dependency, so it gets one breaker.</li>
</ul>
<p>Every time-valued option takes milliseconds or a string such as <code>'200ms'</code>, <code>'2s'</code> or <code>'30s'</code>.</p>
<p>The module is global, so import it once, in the root module. It registers one app-wide interceptor, which does nothing for handlers without resilience decorators apart from error mapping. It checks its configuration at bootstrap: an unknown preset name, an invalid duration or number (such as the <code>NaN</code> of an unset environment variable), a missing fallback method or one breaker name configured in two different ways fails the boot instead of the first request. Use <code>ResilienceModule.forRootAsync()</code> to build the options from configuration.</p>
<h2 id="put-a-time-budget-on-the-quotes-route">Put a time budget on the quotes route</h2>
<p>Start with a client for the carrier. Every method takes an <code>AbortSignal</code> and hands it to <code>fetch()</code>:</p>
<pre data-lang='typescript title="shipping/carrier.client"'><code>import { Injectable } from '@nestjs/common';
import type { Order } from '../orders/order.js';

export interface ShippingQuote {
  service: string;
  price: number;
  estimatedDays: number;
}

export interface Shipment {
  id: string;
  reference: string;
  trackingNumber: string;
}

export class CarrierError extends Error {
  constructor(readonly status: number) {
    super(\`The carrier answered with status \${status}\`);
  }
}

@Injectable()
export class CarrierClient {
  private readonly baseUrl = process.env.CARRIER_URL ?? 'https://api.carrier.example.com';

  getQuotes(order: Order, signal: AbortSignal): Promise&lt;ShippingQuote[]&gt; {
    return this.post('/v2/quotes', { reference: order.id, items: order.items }, signal);
  }

  /** The carrier returns the existing shipment when it has seen the reference before. */
  createShipment(order: Order, signal: AbortSignal): Promise&lt;Shipment&gt; {
    return this.post('/v2/shipments', { reference: order.id, items: order.items }, signal);
  }

  private async post&lt;T&gt;(path: string, body: unknown, signal: AbortSignal): Promise&lt;T&gt; {
    const response = await fetch(\`\${this.baseUrl}\${path}\`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
    if (!response.ok) {
      throw new CarrierError(response.status);
    }
    return (await response.json()) as T;
  }
}</code></pre>
<p>The service passes the signal through. It also has a flat-rate price list and a booking method, which the circuit breaker and the retried POST use below:</p>
<pre data-lang='typescript title="shipping/shipping.service"'><code>import { Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service.js';
import { CarrierClient, type Shipment, type ShippingQuote } from './carrier.client.js';

@Injectable()
export class ShippingService {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly carrierClient: CarrierClient,
  ) {}

  async getQuotes(orderId: string, signal: AbortSignal): Promise&lt;ShippingQuote[]&gt; {
    const order = await this.ordersService.findOne(orderId);
    return this.carrierClient.getQuotes(order, signal);
  }

  flatRateQuotes(): ShippingQuote[] {
    return [{ service: 'flat-rate', price: 4.99, estimatedDays: 5 }];
  }

  async createShipment(orderId: string, signal: AbortSignal): Promise&lt;Shipment&gt; {
    const order = await this.ordersService.findOne(orderId);
    return this.carrierClient.createShipment(order, signal);
  }
}</code></pre>
<p>Now the route. <code>@Resilience('carrier')</code> applies the preset, and <code>@Signal()</code> injects the current attempt's <code>AbortSignal</code>:</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>import { Controller, Get, Query } from '@nestjs/common';
import { Resilience, Signal, Timeout } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('quotes')
  @Resilience('carrier')
  @Timeout('1.5s')
  getQuotes(@Query('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(orderId, signal);
  }
}</code></pre>
<p>Register <code>CarrierClient</code> and <code>ShippingService</code> as providers, and <code>ShippingController</code> as a controller, of a <code>ShippingModule</code> that imports <code>OrdersModule</code>.</p>
<p>Checkout can't wait long, so <code>@Timeout('1.5s')</code> gives this route a tighter budget than the preset's. Settings resolve <strong>stage by stage</strong>: a decorator on the handler wins over the preset for its own stage, and the preset still supplies the retry and the breaker. A bare <code>@Timeout()</code> would take the preset's 2 seconds, and fall back to <code>defaults.timeout</code> only where no preset or class-level <code>@Timeout()</code> sets a duration.</p>
<p>When an attempt runs out of time, three things happen:</p>
<ol>
<li>The attempt is rejected with a <code>ResilienceTimeoutError</code>.</li>
<li>The signal is aborted with that same error. <code>fetch()</code> rejects and closes the connection, so nothing keeps waiting for an answer nobody will read. Cancellation is cooperative: code that ignores the signal keeps running in the background, and its result is dropped.</li>
<li>Because <code>GET</code> is a safe method, the preset's retry makes a second attempt. Only the pipes, inner interceptors and handler run again. Guards and middleware run once per request.</li>
</ol>
<p>If the second attempt times out as well, the client gets a <code>504</code>:</p>
<pre data-lang="json"><code>{
  "statusCode": 504,
  "error": "Gateway Timeout",
  "message": "The operation timed out",
  "code": "TIMEOUT"
}</code></pre>
<p>The timeout applies <strong>per attempt</strong>, so a carrier that hangs costs this route about 3.2 seconds: two attempts of 1.5 s plus up to 200 ms of backoff. The status is 504 rather than 408 on purpose. A 408 claims that the <em>client</em> was too slow to send its request, and some clients and proxies repeat 408s automatically, even for <code>POST</code> requests.</p>
<p>Client errors are not failures. A request for an unknown order throws <code>NotFoundException</code> before the carrier is called. It answers 404, and it is neither retried nor counted by the breaker.</p>
<blockquote>
<p><strong>Hint</strong> Code that can't take the signal as a parameter can inject <code>ResilienceContext</code> and read its <code>signal</code> and <code>attempt</code>. It reads the current attempt from <code>AsyncLocalStorage</code>, so it works in any service the handler calls, on every transport. A policy object used inside the attempt inherits its signal too, so the route's timeout also stops that policy's retries.</p>
</blockquote>
<h2 id="fail-fast-with-a-circuit-breaker">Fail fast with a circuit breaker</h2>
<p>The preset's breaker records the outcome of every attempt. The <code>carrier</code> breaker opens once it has seen at least <code>minimumCalls</code> (10) calls, and at least <code>failureRateThreshold</code> (50%) of them failed. By default it looks at the last 20 calls. Every error counts as a failure, timeouts included, except client errors and rejections from other policies. A client error is a 4xx <code>HttpException</code>, or any other error with a 4xx <code>status</code> or <code>statusCode</code> property. That covers <code>CarrierError</code>: when the carrier answers <code>422</code> to a malformed request, it isn't down, so the breaker ignores the error and the retry doesn't repeat it. A <code>408</code> or <code>429</code> from the carrier is the exception, because it means the carrier is pushing back, so it counts like a <code>5xx</code>. An <code>HttpException</code> with one of those statuses is still a client error: the handler threw it to answer its own caller, and that says nothing about the carrier. To change what counts, pass a <code>recordIf</code> function in the breaker options.</p>
<p>While the breaker is <strong>open</strong>, calls fail immediately and the carrier is not called at all. The client gets a <code>503</code> with a <code>Retry-After</code> header: the number of seconds until the breaker lets a probe call through. The retry wraps the breaker, so a rejection is never retried.</p>
<p>After <code>openDuration</code> (30 s), the breaker is <strong>half-open</strong>. It lets one probe call through (see <code>halfOpenMaxCalls</code>). If the probe succeeds, the breaker closes and starts over with an empty window. If it fails, the breaker opens for another 30 seconds. The breaker doesn't use a timer for this. It checks the state on the next call.</p>
<p>A 503 is correct, but checkout can do better. Add a fallback that serves flat-rate quotes while the carrier is known to be down (import <code>Fallback</code> and <code>CircuitOpenError</code> from <code>@nestjs/resilience</code>):</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>@Get('quotes')
@Resilience('carrier')
@Timeout('1.5s')
@Fallback('flatRateQuotes', {
  handleIf: (error) =&gt; error instanceof CircuitOpenError,
})
getQuotes(@Query('orderId') orderId: string, @Signal() signal: AbortSignal) {
  return this.shippingService.getQuotes(orderId, signal);
}

flatRateQuotes() {
  return this.shippingService.flatRateQuotes();
}</code></pre>
<p><code>@Fallback()</code> takes the name of a method on the same class, or a function. TypeScript checks that the class has a method with that name. The fallback is called with the error and the <code>ExecutionContext</code>, and whatever it returns becomes the response. It can be a value, a <code>Promise</code> or an <code>Observable</code>. Fallback is the outermost stage, so it also sees the breaker's rejections.</p>
<p>By default, a fallback replaces every error except client errors. The <code>handleIf</code> option narrows that down. Flat rates cost the store money on heavy parcels, such as bags of litter, so here they're a last resort: they're served only when the breaker says the carrier is down, and a single slow answer still gets a 504.</p>
<blockquote>
<p><strong>Hint</strong> To look at a breaker from your own code, inject <code>ResilienceService</code> and call <code>circuitBreaker('carrier')</code>. The breaker exposes <code>state</code> and <code>stats</code>, and you can force it open or closed with <code>trip()</code> and <code>reset()</code>.</p>
</blockquote>
<h2 id="cap-concurrent-csv-exports-with-a-bulkhead">Cap concurrent CSV exports with a bulkhead</h2>
<p>The back office downloads all orders as a CSV file. Building the file reads every order and is heavy on both the database and the CPU. Two exports at a time are fine, but twenty would slow checkout down for everyone. A bulkhead caps how many run at the same time:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Controller, Get, Header } from '@nestjs/common';
import { Bulkhead } from '@nestjs/resilience';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('export')
  @Header('Content-Type', 'text/csv')
  @Bulkhead({ maxConcurrent: 2, maxQueue: 3, queueTimeout: '10s' })
  export() {
    return this.ordersService.exportCsv();
  }
}</code></pre>
<p>Two exports run at a time. Up to three more wait for a slot, for at most 10 seconds each. A sixth request gets a <code>503</code> right away, and so does a waiting request once its 10 seconds are up:</p>
<pre data-lang="json"><code>{
  "statusCode": 503,
  "error": "Service Unavailable",
  "message": "Server is at capacity",
  "code": "BULKHEAD_FULL"
}</code></pre>
<p>This 503 has no <code>Retry-After</code> header, because nobody knows when a slot will free up. The status is 503 rather than 429 because a 429 blames the client's request rate, while a full bulkhead means the server is at capacity for everyone.</p>
<p>A slot stays taken until the handler finishes, or until a timeout on the route gives up on the attempt. A handler that ignores its signal then keeps running in the background, outside the bulkhead's count, which is one more reason to pass the signal to every call that takes one. A bulkhead without a name belongs to its handler, and is registered under the handler's name. To read its load, inject <code>ResilienceService</code> and look at <code>bulkhead('OrdersController.export')</code>, which has <code>active</code> and <code>queued</code> counts. Give the bulkhead a <code>name</code> to share one pool of slots between several handlers.</p>
<h2 id="retry-a-post-safely">Retry a POST safely</h2>
<p>So far, retries have only happened on <code>GET</code>. That's deliberate. On HTTP, a retry applies only to the safe methods <code>GET</code>, <code>HEAD</code> and <code>OPTIONS</code>, and on GraphQL only to queries. Running a <code>POST</code> twice might create two shipments, and the package can't know whether that's harmless. So a preset's retry is simply skipped on a <code>POST</code>. A <code>@Retry()</code> decorator placed directly on a <code>POST</code> handler is skipped too, and bootstrap warns about it:</p>
<pre data-lang="bash"><code>WARN [ResilienceModule] @Retry() on ShippingController.createShipment() is inactive: it only re-runs safe operations (GET, HEAD, OPTIONS, GraphQL queries). If the handler is safe to repeat, use @Retry({ idempotent: true }).</code></pre>
<p>Booking a shipment <em>is</em> safe to repeat, because the carrier deduplicates shipments by <code>reference</code>, which is the order id. That matters for another reason too: a booking that timed out may still have gone through on the carrier's side, so the retry has to be safe anyway. Setting <code>idempotent: true</code> on <code>@Retry()</code> is how you state that running the handler twice within one request is fine:</p>
<pre data-lang='typescript title="shipping/shipping.controller"'><code>import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { Idempotent } from '@nestjs/idempotency';
import { CircuitOpenError, Fallback, Resilience, Retry, Signal, Timeout } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('quotes')
  @Resilience('carrier')
  @Timeout('1.5s')
  @Fallback('flatRateQuotes', {
    handleIf: (error) =&gt; error instanceof CircuitOpenError,
  })
  getQuotes(@Query('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(orderId, signal);
  }

  flatRateQuotes() {
    return this.shippingService.flatRateQuotes();
  }

  @Post('shipments')
  @Idempotent()
  @Resilience('carrier')
  @Retry({ idempotent: true })
  createShipment(@Body('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.createShipment(orderId, signal);
  }
}</code></pre>
<p>A handler-level <code>@Retry()</code> merges into the preset's retry, field by field. The fields you set win, and the rest come from the preset, then from <code>defaults.retry</code>. So this route keeps the preset's 2 attempts and adds only <code>idempotent: true</code>. The preset's 2-second timeout and its breaker still apply. Only a decorator can say <code>idempotent: true</code>: a preset can't declare every handler that uses it safe to repeat.</p>
<p><code>idempotent: true</code> and <code>@Idempotent()</code> solve two different problems:</p>
<ul>
<li><code>idempotent: true</code> lets the <strong>server</strong> re-run the handler within one request.</li>
<li><code>@Idempotent()</code> deduplicates the <strong>client's</strong> retries of the whole request. When a client repeats a request with the same <code>Idempotency-Key</code> header, it gets the stored response back and the handler doesn't run again.</li>
</ul>
<p>Register <code>IdempotencyModule</code> <strong>before</strong> <code>ResilienceModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { IdempotencyModule } from '@nestjs/idempotency';
import { ResilienceModule } from '@nestjs/resilience';
import { OrdersModule } from './orders/orders.module.js';
import { ShippingModule } from './shipping/shipping.module.js';

@Module({
  imports: [
    // Import order matters: the first global interceptor runs outermost.
    IdempotencyModule.forRoot({}),
    ResilienceModule.forRoot({
      defaults: {
        timeout: '5s',
        retry: { attempts: 3, backoff: { delay: '200ms', maxDelay: '2s' } },
      },
      presets: {
        carrier: {
          timeout: '2s',
          retry: { attempts: 2 },
          circuitBreaker: { failureRateThreshold: 50, minimumCalls: 10, openDuration: '30s' },
        },
      },
    }),
    OrdersModule,
    ShippingModule,
  ],
})
export class AppModule {}</code></pre>
<p>Both modules register a global interceptor, and the one imported first runs outermost. With this order:</p>
<ul>
<li>A replay, or a <code>409</code> for a key that is still in flight, is answered before any retry, breaker or timeout runs. A booking that already succeeded replays even while the breaker is open.</li>
<li>All the retries of one request happen under a single claimed key.</li>
<li>The stored response is the final outcome, after retries and any fallback.</li>
<li>A <code>503</code> or <code>504</code> is a 5xx response, so the key is released and the client can try again later with the same key.</li>
</ul>
<p>Releasing the key on a <code>504</code> has a catch. The key is released as soon as the timeout answers, but the timed-out run may still be in progress, or may already have reached the carrier, so a retry with the same key can overlap it. That's why the side effect has to be safe to repeat downstream, as the carrier makes it with <code>reference</code>. Passing the signal on, as <code>createShipment()</code> does, stops the local work sooner.</p>
<h2 id="use-the-same-policies-inside-services">Use the same policies inside services</h2>
<p>Pending orders include a shipping estimate in their <code>total</code>. Every 15 minutes, a background job re-quotes them. The job isn't an entrypoint, so it uses a <strong>policy object</strong>, which you get from <code>ResilienceService</code>:</p>
<pre data-lang='typescript title="shipping/repricing.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { CircuitOpenError, ResilienceService, type ResiliencePolicy } from '@nestjs/resilience';
import { subtotal } from '../orders/order.js';
import { OrdersService } from '../orders/orders.service.js';
import { CarrierClient } from './carrier.client.js';

@Injectable()
export class RepricingService {
  private readonly logger = new Logger(RepricingService.name);
  private readonly resiliencePolicy: ResiliencePolicy;

  constructor(
    resilience: ResilienceService,
    private readonly ordersService: OrdersService,
    private readonly carrierClient: CarrierClient,
  ) {
    this.resiliencePolicy = resilience.preset('carrier');
  }

  /** Refreshes the shipping part of every pending order's total. */
  async repricePendingOrders(): Promise&lt;number&gt; {
    const pending = (await this.ordersService.findAll()).filter((order) =&gt; order.status === 'pending');
    let repriced = 0;
    for (const order of pending) {
      try {
        const quotes = await this.resiliencePolicy.execute(
          ({ signal }) =&gt; this.carrierClient.getQuotes(order, signal),
          { source: 'RepricingService.repricePendingOrders' },
        );
        const shipping = Math.min(...quotes.map((quote) =&gt; quote.price));
        await this.ordersService.update(order.id, { total: subtotal(order) + shipping });
        repriced++;
      } catch (error) {
        if (error instanceof CircuitOpenError) {
          this.logger.warn(\`The carrier is unavailable, stopping after \${repriced} of \${pending.length} orders\`);
          break;
        }
        this.logger.error(\`Could not reprice order \${order.id}\`, (error as Error).stack);
      }
    }
    return repriced;
  }
}</code></pre>
<p>Add <code>RepricingService</code> to the providers of <code>ShippingModule</code>, and call <code>repricePendingOrders()</code> from a scheduled job (see <a href="#/application/task-scheduling#declarative-cron-jobs">Task scheduling</a>).</p>
<p><code>resilience.preset('carrier')</code> returns the preset as one policy. Its breaker is the <strong>same instance</strong> that the routes use, so the job and checkout share what they learn about the carrier in both directions:</p>
<ul>
<li>While the breaker is open, the job gets a <code>CircuitOpenError</code> immediately and stops, instead of spending a timeout on every order.</li>
<li>If the job is the first to find the carrier failing, its failures open the breaker, and checkout serves flat rates without waiting on timeouts first.</li>
</ul>
<p>A few details differ from entrypoints:</p>
<ul>
<li><code>execute()</code> passes your function the attempt's <code>signal</code> and <code>attempt</code> number. The <code>source</code> option labels the events this call emits.</li>
<li>A call that returns normally with a bad result, such as a <code>fetch()</code> that resolves with a 503 <code>Response</code>, isn't an error, so <code>retryIf</code> never sees it. Set <code>retryOnResult(result, attempt)</code> in the <code>retry</code> options of <code>create()</code> or of a preset to retry it. Entrypoints ignore it, and <code>@Retry()</code> has no such option.</li>
<li>A policy object has no <code>GET</code> or <code>POST</code> to look at, so the preset's retry <strong>always</strong> applies. Only wrap calls that are safe to repeat (a quote is).</li>
<li>The route's <code>@Timeout('1.5s')</code> belongs to the route. The job gets the preset's 2 seconds.</li>
<li>Create the policy once, for example in the constructor, not on every call. For options that aren't a preset, use <code>resilience.create(options, name)</code>.</li>
</ul>
<p>Why not put <code>@Retry()</code> on <code>repricePendingOrders()</code>? Resilience decorators are metadata that the global interceptor reads, and interceptors only run around entrypoints. On a provider method, a decorator would do nothing, so bootstrap warns instead:</p>
<pre data-lang="bash"><code>WARN [ResilienceModule] Resilience decorators on RepricingService.repricePendingOrders() have no effect: RepricingService is not a controller, resolver or gateway. They apply to entrypoints only. Inside services, use a policy object (ResilienceService.preset() or create(), or new RetryPolicy() etc.).</code></pre>
<p>This is a deliberate choice, for three reasons:</p>
<ul>
<li>Wrapping arbitrary provider methods would miss request-scoped and transient instances, which Nest creates after bootstrap.</li>
<li>Retries hidden deep inside services multiply. A route that makes 3 attempts, calling a service that makes 3 attempts, calling an SDK that makes 3 attempts, sends up to 27 requests to a dependency that is already struggling.</li>
<li>A policy object is visible at the call site, where you can see what it does.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> An entrypoint without decorators still maps resilience errors. If a service throws a <code>CircuitOpenError</code> inside a plain route, the client gets a <code>503</code> with <code>Retry-After</code>. Set <code>mapErrors: false</code> in the module options to turn this off.</p>
</blockquote>
<h2 id="other-transports">Other transports</h2>
<p>The same decorators work on microservice handlers. The warehouse service asks for quotes over TCP when it re-packs an order:</p>
<pre data-lang='typescript title="shipping/shipping.handlers"'><code>import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { Resilience, Retry, Signal } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@Controller()
export class ShippingHandlers {
  constructor(private readonly shippingService: ShippingService) {}

  @MessagePattern('shipping.quotes')
  @Resilience('carrier')
  @Retry({ attempts: 3 })
  getQuotes(@Payload() data: { orderId: string }, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(data.orderId, signal);
  }
}</code></pre>
<p>Add <code>ShippingHandlers</code> to the <code>controllers</code> of <code>ShippingModule</code>.</p>
<p>A message has no <code>GET</code> or <code>POST</code> to tell whether it's safe to repeat, so on message, event and WebSocket handlers, only a <code>@Retry()</code> on the handler itself turns retries on. A preset's retry, or a class-level <code>@Retry()</code> without <code>idempotent: true</code>, doesn't apply there on its own, so reusing the <code>carrier</code> preset can't silently re-run a handler with side effects. Here the handler's <code>@Retry()</code> opts in, and its <code>attempts: 3</code> raises the preset's 2 attempts to 3. Only use it on handlers that are safe to run twice. Errors reach the caller as an <code>RpcException</code> with a structured payload:</p>
<pre data-lang="json"><code>{ "status": "error", "code": "CIRCUIT_OPEN", "statusCode": 503, "message": "Service temporarily unavailable", "retryAfter": 30 }</code></pre>
<p>A timeout has <code>"code": "TIMEOUT"</code> and <code>"statusCode": 504</code>, and no <code>retryAfter</code>. In a hybrid application, connect the microservice with <code>inheritAppConfig: true</code>, or the global interceptor won't reach its handlers (see <a href="#/faq/hybrid-application#sharing-configuration">Hybrid application</a>):</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice&lt;MicroserviceOptions&gt;(
    { transport: Transport.TCP, options: { port: 3001 } },
    { inheritAppConfig: true },
  );
  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>GraphQL resolvers work the same way. If your application serves GraphQL, add a resolver to <code>ShippingModule</code>'s providers:</p>
<pre data-lang='typescript title="shipping/shipping.resolver"'><code>import { Args, Field, Float, Int, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Resilience, Signal, Timeout } from '@nestjs/resilience';
import { ShippingService } from './shipping.service.js';

@ObjectType('ShippingQuote')
export class ShippingQuoteModel {
  @Field() service: string;
  @Field(() =&gt; Float) price: number;
  @Field(() =&gt; Int) estimatedDays: number;
}

@Resolver(() =&gt; ShippingQuoteModel)
export class ShippingResolver {
  constructor(private readonly shippingService: ShippingService) {}

  @Query(() =&gt; [ShippingQuoteModel], { nullable: true })
  @Resilience('carrier')
  @Timeout('1.5s')
  shippingQuotes(@Args('orderId') orderId: string, @Signal() signal: AbortSignal) {
    return this.shippingService.getQuotes(orderId, signal);
  }
}</code></pre>
<p>Queries are retried, while mutations need <code>idempotent: true</code>, just like <code>POST</code> requests. A failure fails only its own field. The response still has status 200, and the error carries the code in <code>extensions</code>:</p>
<pre data-lang="graphql"><code>{ shippingQuotes(orderId: "1001") { service price } }</code></pre>
<pre data-lang="json"><code>{
  "errors": [
    {
      "message": "The operation timed out",
      "locations": [{ "line": 1, "column": 3 }],
      "path": ["shippingQuotes"],
      "extensions": { "code": "TIMEOUT", "httpStatus": 504 }
    }
  ],
  "data": { "shippingQuotes": null }
}</code></pre>
<p>An open breaker reports <code>"code": "CIRCUIT_OPEN"</code>, <code>"httpStatus": 503</code> and <code>"retryAfter"</code> in seconds. The package sets <code>httpStatus</code> rather than Apollo's <code>extensions.http</code>, because Apollo would apply <code>extensions.http</code> to the whole response, although only one field failed.</p>
<h2 id="observe-breaker-transitions">Observe breaker transitions</h2>
<p>Every policy emits typed events: <code>retry</code>, <code>timeout</code>, <code>circuit-open</code>, <code>circuit-half-open</code>, <code>circuit-closed</code>, <code>circuit-rejected</code>, <code>bulkhead-rejected</code>, <code>rate-limited</code> and <code>fallback</code>. Each event carries the <code>policy</code> name, and its <code>source</code> when there is one: the entrypoint (such as <code>ShippingController.getQuotes</code>) or the label passed to <code>execute()</code>. Inject <code>ResilienceEvents</code> to get them: its <code>events$</code> is an RxJS stream of every event from this application's policies. Log the ones someone should see:</p>
<pre data-lang='typescript title="resilience.logger.ts"'><code>import { Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import { ResilienceEvents } from '@nestjs/resilience';

@Injectable()
export class ResilienceLogger implements OnModuleInit {
  private readonly logger = new Logger('Resilience');

  constructor(private readonly resilienceEvents: ResilienceEvents) {}

  onModuleInit() {
    this.resilienceEvents.events$.subscribe((event) =&gt; {
      switch (event.type) {
        case 'circuit-open':
        case 'circuit-half-open':
        case 'circuit-closed':
          this.logger.warn(\`Circuit "\${event.policy}" went from \${event.from} to \${event.to}\`);
          break;
        case 'bulkhead-rejected':
          this.logger.warn(\`\${event.source} is at capacity (\${event.active} running, \${event.queued} queued)\`);
          break;
        case 'fallback':
          this.logger.log(\`\${event.source} answered with its fallback\`);
          break;
      }
    });
  }
}</code></pre>
<p>Add <code>ResilienceLogger</code> to the <code>providers</code> array of <code>AppModule</code>.</p>
<p>Every policy also publishes each event on a <a href="https://nodejs.org/api/diagnostics_channel.html">diagnostics channel</a> of its own, such as <code>nestjs:resilience:timeout</code> or <code>nestjs:resilience:circuit-open</code>, including policies created without the module. Metrics and tracing tools can subscribe without any dependency on this package. <code>ResilienceTimeoutEvent</code> is the type of one channel's messages, and <code>ResilienceEvent</code> the union of them all:</p>
<pre data-lang="typescript"><code>import { subscribe } from 'node:diagnostics_channel';
import type { ResilienceTimeoutEvent } from '@nestjs/resilience';

const timeouts = new Map&lt;string, number&gt;();

subscribe('nestjs:resilience:timeout', (message) =&gt; {
  const { policy } = message as ResilienceTimeoutEvent;
  timeouts.set(policy, (timeouts.get(policy) ?? 0) + 1);
});</code></pre>
<p><a href="#/observability/overview#what-it-offers">NestJS Observe</a> already reads outbound HTTP from Node's diagnostics channels (see <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>). It doesn't subscribe to the <code>nestjs:resilience</code> channels yet. Once it does, it can attach retries and timeouts to the request's span, chart breaker state per name, and alert on bulkhead rejections, with no code in either package that depends on the other.</p>
<h2 id="try-it">Try it</h2>
<p>Start the application with <code>CARRIER_URL</code> pointing at a carrier stub you control, such as a mock server or a few lines of <code>node:http</code>. While the carrier answers, checkout gets live quotes:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/shipping/quotes?orderId=1001"
[{"service":"ground","price":6.9,"estimatedDays":4},{"service":"express","price":14.5,"estimatedDays":1}]</code></pre>
<p>Now make the stub hang. The same request answers <code>504</code> after about 3 seconds, and the stub sees both of its requests cancelled:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/shipping/quotes?orderId=1001"
{"statusCode":504,"error":"Gateway Timeout","message":"The operation timed out","code":"TIMEOUT"}</code></pre>
<p>Keep sending it. Each request records two failed attempts. On the fifth slow request, the breaker has 10 calls in its window and 9 of them failed. The breaker opens, the request's second attempt is rejected, and the fallback answers. The application logs:</p>
<pre data-lang="bash"><code>WARN [Resilience] Circuit "carrier" went from closed to open
LOG [Resilience] ShippingController.getQuotes answered with its fallback</code></pre>
<p>From now on, booking a shipment fails fast without calling the carrier:</p>
<pre data-lang="bash"><code>$ curl -i -X POST localhost:3000/shipping/shipments \\
    -H "Content-Type: application/json" \\
    -H "Idempotency-Key: 5f1c2a9e-shipment-1001" \\
    -d '{"orderId":"1001"}'
HTTP/1.1 503 Service Unavailable
Retry-After: 30

{"statusCode":503,"error":"Service Unavailable","message":"Service temporarily unavailable","code":"CIRCUIT_OPEN"}</code></pre>
<p>Quotes, meanwhile, answer immediately with the flat rate:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/shipping/quotes?orderId=1002"
[{"service":"flat-rate","price":4.99,"estimatedDays":5}]</code></pre>
<p>Let the stub answer again and wait 30 seconds. The next quote request is the probe. It succeeds, so the breaker closes and checkout shows live quotes again:</p>
<pre data-lang="bash"><code>WARN [Resilience] Circuit "carrier" went from open to half-open
WARN [Resilience] Circuit "carrier" went from half-open to closed</code></pre>
<p>Repeating the booking with the same <code>Idempotency-Key</code> now creates the shipment and returns <code>201</code>. The earlier 503 released the key.</p>
<h2 id="testing">Testing</h2>
<p>Resilience behavior is worth testing, but not by waiting 30 seconds for a breaker. Replace <code>CarrierClient</code> with a fake, and use Vitest's fake timers for the clock. Fake only <code>setTimeout</code>, <code>clearTimeout</code> and <code>Date</code>, so that the HTTP server and supertest keep working with real I/O:</p>
<pre data-lang='typescript title="test/shipping.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { ResilienceService } from '@nestjs/resilience';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { CarrierClient } from '../src/shipping/carrier.client.js';

const liveQuotes = [{ service: 'ground', price: 6.9, estimatedDays: 4 }];

/** A carrier call that only ends when its signal aborts. */
const hang = (_order: unknown, signal: AbortSignal) =&gt;
  new Promise((_, reject) =&gt; signal.addEventListener('abort', () =&gt; reject(signal.reason)));

describe('Shipping quotes', () =&gt; {
  let app: INestApplication;
  const carrier = { getQuotes: vi.fn(), createShipment: vi.fn() };

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(CarrierClient)
      .useValue(carrier)
      .compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0, '127.0.0.1');
    // Fake only timers and Date: the HTTP server and supertest keep real I/O.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
  });

  afterEach(async () =&gt; {
    vi.useRealTimers();
    vi.resetAllMocks();
    await app.close();
  });

  it('answers 504 and cancels the carrier call when the carrier hangs', async () =&gt; {
    carrier.getQuotes.mockImplementation(hang);

    // .then() sends the request now; the clock only moves when we advance it.
    const response = request(app.getHttpServer())
      .get('/shipping/quotes?orderId=1001')
      .then((res) =&gt; res);
    await vi.waitFor(() =&gt; expect(carrier.getQuotes).toHaveBeenCalled());
    await vi.advanceTimersByTimeAsync(5_000); // two attempts of 1.5 s, plus backoff

    expect((await response).status).toBe(504);
    expect(carrier.getQuotes).toHaveBeenCalledTimes(2);
    const [, signal] = carrier.getQuotes.mock.calls[0];
    expect(signal.aborted).toBe(true);
  });

  it('serves flat rates while the breaker is open, then recovers', async () =&gt; {
    carrier.getQuotes.mockResolvedValue(liveQuotes);
    const breaker = app.get(ResilienceService).circuitBreaker('carrier');
    breaker.trip();

    const fallback = await request(app.getHttpServer()).get('/shipping/quotes?orderId=1001');
    expect(fallback.body).toEqual([
      { service: 'flat-rate', price: 4.99, estimatedDays: 5 },
    ]);
    expect(carrier.getQuotes).not.toHaveBeenCalled();

    vi.advanceTimersByTime(30_000); // openDuration: the next call is a probe
    const live = await request(app.getHttpServer()).get('/shipping/quotes?orderId=1001');
    expect(live.body).toEqual(liveQuotes);
    expect(breaker.state).toBe('closed');
  });
});</code></pre>
<p>A few things make this work:</p>
<ul>
<li><code>vi.waitFor()</code> waits until the request has actually reached the carrier. Only then are there timers to advance. With fake timers enabled, <code>vi.waitFor()</code> also moves the clock by its polling interval (50 ms), which stays well within the 1.5-second budget.</li>
<li><code>vi.advanceTimersByTimeAsync()</code> fires the timeouts and the backoff in order, and lets the promises in between settle.</li>
<li><code>trip()</code> opens the breaker directly, so you don't have to produce ten failures to test the open state. Because the breaker checks <code>openDuration</code> against <code>Date</code> on the next call, moving the fake clock forward is enough to make that call a probe.</li>
<li>Breakers, bulkheads and outbound rate limits belong to the application that created them, so every test application starts with fresh state.</li>
<li>To test with different settings, such as a shorter <code>openDuration</code>, override the module's options with <code>overrideProvider(RESILIENCE_MODULE_OPTIONS)</code>.</li>
</ul>
<p>See <a href="#/fundamentals/testing#end-to-end-testing">End-to-end testing</a> for the testing basics.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Budget time end to end.</strong> Time per attempt times the number of attempts, plus backoff, must fit inside your client's timeout and your load balancer's. For the quotes route, that's about 3.2 seconds.</li>
<li><strong>Retry only what is safe.</strong> Set <code>idempotent: true</code> only when a second run within the same request is harmless. Pair it with <code>@Idempotent()</code> to handle client retries.</li>
<li><strong>Pass the signal to every I/O call.</strong> Without it, timed-out work keeps running in the background, unseen by the bulkhead that admitted it.</li>
<li><strong>Retry at one layer.</strong> Retry at the entrypoint or in the service policy, not both, and turn off retries in SDKs and HTTP clients underneath.</li>
<li><strong>Tune each breaker to its dependency.</strong> Make <code>minimumCalls</code> high enough that two errors at night don't open it, set <code>openDuration</code> close to how long the dependency usually takes to recover, and use <code>recordIf</code> to leave out errors that aren't outages.</li>
<li><strong>Give every breaker a timeout.</strong> A breaker learns only from calls that finish. A call that hangs is never counted, and a hanging probe keeps a half-open breaker rejecting everything else.</li>
<li><strong>Remember that state is per process.</strong> With several instances, each one has its own breakers, bulkheads and outbound rate limits, and a restart starts them fresh. Each breaker opens on its own, bulkhead limits apply per instance, and an outbound rate limit allows <code>limit</code> calls per instance.</li>
<li><strong>Keep fallbacks cheap and independent.</strong> A fallback must never call the dependency it stands in for.</li>
<li><strong>Alert on transitions.</strong> A breaker opening and bulkheads rejecting requests are the signals to page on.</li>
<li><strong>Register an idempotency store.</strong> Without one, <code>@Idempotent()</code> keeps its records in each process's memory, lost on every restart or deploy, and production refuses to start. See <a href="#/reliability/idempotency#store-keys-in-postgresql">Store keys in PostgreSQL</a> in the idempotency tutorial.</li>
<li><strong>Wire the modules correctly.</strong> Import <code>ResilienceModule</code> once, in the root module, and <code>IdempotencyModule</code> before it. Use <code>inheritAppConfig: true</code> for hybrid applications.</li>
<li><strong>Honor Retry-After in your clients.</strong> It tells them when trying again can succeed.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>ResilienceModule.forRoot()</code> takes these options. <code>forRootAsync()</code> builds the same object from a factory, a class implementing <code>ResilienceOptionsFactory</code>, or an existing provider.</p>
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
<td><code>defaults</code></td>
<td><code>ResilienceDefaults</code></td>
<td>none</td>
<td>Field defaults for <code>retry</code>, <code>timeout</code>, <code>circuitBreaker</code> and <code>bulkhead</code>. They fill in stages that a decorator or preset turns on, and never turn a stage on. See <a href="#/reliability/resilience#register-the-module">Register the module</a>.</td>
</tr>
<tr>
<td><code>presets</code></td>
<td><code>Record&lt;string, ResiliencePreset&gt;</code></td>
<td>none</td>
<td>Named sets of stages: <code>retry</code>, <code>timeout</code>, <code>circuitBreaker</code>, <code>bulkhead</code>, <code>outboundRateLimit</code> and <code>fallback</code>. A preset's breaker, bulkhead and outbound rate limit are shared under the preset's name.</td>
</tr>
<tr>
<td><code>mapErrors</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Turns resilience errors thrown by any handler, with or without decorators, into the transport's error, as listed under Errors below.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Registers the module globally. Register it once, in the root module.</td>
</tr>
</tbody></table>
<p>Every time-valued option takes milliseconds or a string such as <code>'200ms'</code>, <code>'2s'</code> or <code>'15m'</code>. The options' injection token is <code>RESILIENCE_MODULE_OPTIONS</code>.</p>
<h3 id="decorators">Decorators</h3>
<p>Each decorator works on a handler or on a class, except <code>@Signal()</code>, which is a parameter decorator.</p>
<table>
<thead>
<tr>
<th>Decorator</th>
<th>Options (default)</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Retry(options)</code></td>
<td><code>attempts</code> (3, including the first; <code>Infinity</code> retries until the signal aborts), <code>backoff</code>, <code>retryIf(error, attempt)</code> (every error except client errors), <code>idempotent</code> (see <a href="#/reliability/resilience#retry-a-post-safely">Retry a POST safely</a>). <code>@Retry(5)</code> sets <code>attempts</code>, and <code>@Retry(false)</code> turns off an inherited retry.</td>
</tr>
<tr>
<td><code>backoff</code> (of <code>@Retry()</code>)</td>
<td><code>delay</code> (<code>'200ms'</code>), <code>factor</code> (2), <code>maxDelay</code> (<code>'30s'</code>), <code>jitter</code>: <code>'full'</code>, <code>'equal'</code> or <code>'none'</code> (<code>'full'</code>, or <code>'none'</code> when <code>factor</code> is 1). Or a function of the failed attempt and its error that returns a duration.</td>
</tr>
<tr>
<td><code>@Timeout(duration)</code></td>
<td>Budget per attempt. Without an argument, the preset's or class's timeout, then <code>defaults.timeout</code>.</td>
</tr>
<tr>
<td><code>@CircuitBreaker(options)</code></td>
<td><code>name</code>, <code>failureRateThreshold</code> (50, a percentage), <code>minimumCalls</code> (10), <code>slidingWindow</code> (the last 20 calls: <code>type</code> is <code>'count'</code> or <code>'time'</code>, with a <code>size</code>), <code>openDuration</code> (<code>'30s'</code>), <code>halfOpenMaxCalls</code> (1), <code>recordIf(error)</code> (every error except client errors). A string is a breaker name. See <a href="#/reliability/resilience#fail-fast-with-a-circuit-breaker">Fail fast with a circuit breaker</a>.</td>
</tr>
<tr>
<td><code>@Bulkhead(options)</code></td>
<td><code>name</code>, <code>maxConcurrent</code> (10), <code>maxQueue</code> (0), <code>queueTimeout</code> (no limit). A string is a bulkhead name. See <a href="#/reliability/resilience#cap-concurrent-csv-exports-with-a-bulkhead">Cap concurrent CSV exports with a bulkhead</a>.</td>
</tr>
<tr>
<td><code>@Fallback(method, options)</code></td>
<td>A method name on the same class, or a function, called with the error and the <code>ExecutionContext</code>. <code>handleIf(error)</code> (every error except client errors).</td>
</tr>
<tr>
<td><code>@Resilience(preset)</code></td>
<td>Applies a preset from <code>presets</code>, stage by stage.</td>
</tr>
<tr>
<td><code>@Signal()</code></td>
<td>The current attempt's <code>AbortSignal</code>.</td>
</tr>
</tbody></table>
<p>A preset's <code>outboundRateLimit</code> takes <code>limit</code> (calls per <code>interval</code>), <code>interval</code> and <code>maxWait</code> (0: reject right away).</p>
<p><code>ResilienceService</code> provides <code>preset(name)</code>, <code>create(options, name)</code>, <code>circuitBreaker(name)</code>, <code>bulkhead(name)</code>, <code>circuitBreakers()</code> and <code>bulkheads()</code>. See <a href="#/reliability/resilience#use-the-same-policies-inside-services">Use the same policies inside services</a>.</p>
<h3 id="events">Events</h3>
<p>Every event is published on <code>ResilienceEvents.events$</code> and on the diagnostics channel <code>nestjs:resilience:&lt;type&gt;</code>. Each payload has <code>type</code>, <code>policy</code> and, when there is one, <code>source</code> (see <a href="#/reliability/resilience#observe-breaker-transitions">Observe breaker transitions</a>).</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Payload type</th>
<th>Other fields</th>
</tr>
</thead>
<tbody><tr>
<td><code>retry</code></td>
<td><code>ResilienceRetryEvent</code></td>
<td><code>attempt</code> (the one that failed, 1-based), <code>delayMs</code> (the wait before the next one), <code>error</code></td>
</tr>
<tr>
<td><code>timeout</code></td>
<td><code>ResilienceTimeoutEvent</code></td>
<td><code>timeoutMs</code></td>
</tr>
<tr>
<td><code>circuit-open</code></td>
<td><code>ResilienceCircuitOpenEvent</code></td>
<td><code>from</code>, <code>to</code></td>
</tr>
<tr>
<td><code>circuit-half-open</code></td>
<td><code>ResilienceCircuitHalfOpenEvent</code></td>
<td><code>from</code>, <code>to</code></td>
</tr>
<tr>
<td><code>circuit-closed</code></td>
<td><code>ResilienceCircuitClosedEvent</code></td>
<td><code>from</code>, <code>to</code></td>
</tr>
<tr>
<td><code>circuit-rejected</code></td>
<td><code>ResilienceCircuitRejectedEvent</code></td>
<td><code>retryAfterMs</code></td>
</tr>
<tr>
<td><code>bulkhead-rejected</code></td>
<td><code>ResilienceBulkheadRejectedEvent</code></td>
<td><code>reason</code> (<code>'full'</code> or <code>'queue-timeout'</code>), <code>active</code>, <code>queued</code></td>
</tr>
<tr>
<td><code>rate-limited</code></td>
<td><code>ResilienceRateLimitedEvent</code></td>
<td><code>retryAfterMs</code></td>
</tr>
<tr>
<td><code>fallback</code></td>
<td><code>ResilienceFallbackEvent</code></td>
<td><code>error</code></td>
</tr>
</tbody></table>
<p>A breaker's state (<code>from</code> and <code>to</code>) is <code>'closed'</code>, <code>'open'</code> or <code>'half-open'</code>. <code>ResilienceEvent</code> is the union of all payload types.</p>
<h3 id="errors">Errors</h3>
<p>All errors extend <code>ResilienceError</code>, which has a <code>code</code> and the <code>policy</code> name.</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>Code</th>
<th>HTTP</th>
<th>Message sent to clients</th>
<th>Fields</th>
</tr>
</thead>
<tbody><tr>
<td><code>ResilienceTimeoutError</code></td>
<td><code>TIMEOUT</code></td>
<td>504</td>
<td>The operation timed out</td>
<td><code>timeoutMs</code></td>
</tr>
<tr>
<td><code>CircuitOpenError</code></td>
<td><code>CIRCUIT_OPEN</code></td>
<td>503, with <code>Retry-After</code></td>
<td>Service temporarily unavailable</td>
<td><code>retryAfterMs</code></td>
</tr>
<tr>
<td><code>BulkheadFullError</code></td>
<td><code>BULKHEAD_FULL</code></td>
<td>503</td>
<td>Server is at capacity</td>
<td><code>reason</code></td>
</tr>
<tr>
<td><code>OutboundRateLimitError</code></td>
<td><code>RATE_LIMITED</code></td>
<td>503, with <code>Retry-After</code></td>
<td>Rate limit of a dependency exceeded</td>
<td><code>retryAfterMs</code></td>
</tr>
</tbody></table>
<p>On microservice and WebSocket handlers, the error is an <code>RpcException</code> or <code>WsException</code> whose payload has <code>status</code>, <code>code</code>, <code>statusCode</code>, <code>message</code> and, for rejections that know it, <code>retryAfter</code> in seconds. On GraphQL, the field's error has <code>code</code>, <code>httpStatus</code> and <code>retryAfter</code> in <code>extensions</code> (see <a href="#/reliability/resilience#other-transports">Other transports</a>).</p>
`
})
