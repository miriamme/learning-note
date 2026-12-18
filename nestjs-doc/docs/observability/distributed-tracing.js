registerDocument("/observability/distributed-tracing", {
  ko: `<p>추적은 하나의 추적 ID에 기록 된 모든 애플리케이션입니다 : 시작된 요청 또는 작업, 그리고 모든 스팬 언더네아. 단 하나 서비스 안에 이것은 자동 입니다. SDK는 <a href="#/observability/manual-instrumentation">TracerService</a>을 사용하여 수동으로 추가하는 것을 포함하여, 일 시작될 때 추적 ID를 생성합니다.</p>
<p>크로스 서비스, 그것은 채널에 따라 달라집니다. HTTP 통화와 큐 작업은 추적 ID를 자신의 자신의 휴대, 그래서 최근 충분한 <code>@nestjs/microservices</code> (12.0.4 TCP 및 Redis, 12.3.3 NATS, Kafka, RabbitMQ, MQTT 5 및 gRPC에 내장 마이크로서비스 전송을 수행. 이전 버전에서 추적 ID가 전달되어야합니다. 하나의 서비스(GRPC 서비스에서 팬이 되는 API 호출, 또는 마이크로서비스 운송에 다른 애플리케이션에 전송되는 메시지)가 동일한 추적 ID를 사용하는 경우에만 대시보드에 한 추적으로 표시하는 단일 사용자 행동. 그렇지 않으면 각 서비스는 <code>traceIdGenerator</code>를 통해 자체를 축소하고, 작업은 여러 개의 분리 된 추적으로 표시됩니다. 서비스당 하나.</p>
<figure><img alt="Trace correlation across services" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/service-flow.webp"/></figure>
<p>전달이 필요한 경우, 응용 코드, 대쉬보드 설정이 아니라 패턴은 항상 동일합니다. 콜러는 프로토콜을 가지고 있는 모든 채널에 현재 추적 ID를 넣어, 콜러의 <code>traceIdGenerator</code>는 다시 읽어. 이 페이지는 각 운송 방법을 보여줍니다.</p>
<h2 id="reading-the-current-trace-id">현재 추적 ID를 읽습니다.</h2>
<p>추적 id 다운스트림을 전달하려면 서비스 먼저 아래에서 실행되는 것을 읽습니다. <code>TracerService.currentTraceId()</code>은 다음과 같이 반환합니다.</p>
<pre data-lang='typescript title="orders.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { TracerService } from '@nestjs/observe';

@Injectable()
export class OrdersService {
  constructor(private readonly tracerService: TracerService) {}

  async report(orderId: string) {
    const traceId = this.tracerService.currentTraceId();
    // ...forward traceId to the next service
  }
}</code></pre>
<p><code>getAttribute()</code>/<code>setAttribute()</code>로 동일한 컨텍스트 저장소에서 읽으며 <code>null</code>를 추적한 컨텍스트 밖에 반환합니다. 코드가 시작 후크와 같은 추적을 실행할 수 있다면, 헤더를 설정하기 전에 <code>null</code>를 확인하십시오.</p>
<h2 id="http-to-http">HTTP에서 HTTP</h2>
<p>HTTP 전파는 두 방향으로 자동적입니다. <code>traceIdGenerator</code>은 기본적으로 <code>x-request-id</code> 헤드러를 잘 형성하고, 그렇지 않으면 시간 명령 UUID (v7)를 축소합니다. 밖으로 방법, SDK는 <code>x-request-id</code>로 현재 추적 ID를 추가하여 이미 하나가 아닌 아웃바운드 요청을 추가하므로 하나의 기기 서비스에서 다른 토지에 해당되는 전화는 애플리케이션 코드가 없습니다.</p>
<p>아웃바운드 propagation은 Node 22.12 이상에서 <code>node:http</code> (axios, got, <code>@nestjs/axios</code>)에 내장된 <a href="#/application/http-client">HTTP 클라이언트</a>를 포함하여 <code>fetch</code> 및 <code>undici</code>를 커버하며 요청 객체가 생성된 후 헤더가 추가될 첫 번째 릴리스입니다. 호스트가 헤더를 수신하거나, <a href="#/observability/sdk#database-queries-and-outbound-http">outgoing.http.propagateTraceId</a>를 켜거나 전환 할 수 있는 제한.</p>
<p>axios 기반 클라이언트와 함께 이전 노드 버전에서, id를 직접 전달하려면 요청 인터셉터를 등록하십시오.</p>
<pre data-lang='typescript title="orders.module.ts"'><code>@Module({
  imports: [HttpModule],
})
export class OrdersModule implements OnModuleInit {
  constructor(
    private readonly httpService: HttpService,
    private readonly tracerService: TracerService,
  ) {}

  onModuleInit() {
    this.httpService.axiosRef.interceptors.request.use((config) =&gt; {
      config.headers['x-request-id'] = this.tracerService.currentTraceId();
      return config;
    });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 많은 역 프록시 및 로드밸런서 (nginx, Envoy, AWS ALB)는 모든 inbound 요청에 <code>x-request-id</code>을 설정할 수 있습니다. 그들이 할 때, 대시보드의 추적 ID는 프록시의 액세스 로그에 요청 ID를 일치시킵니다. <a href="#/observability/opentelemetry#running-beside-opentelemetry">openTelemetry</a> 옵션으로 W3C <code>traceparent</code>는 <code>x-request-id</code>을 통해 다른 추적을 이름을 붙입니다.</p>
</blockquote>
<h2 id="opentelemetry-and-w3c-trace-context">OpenTelemetry 및 W3C Trace Context에</h2>
<p>OpenTelemetry와 함께 장비 된 서비스는 <code>x-request-id</code>보다 W3C <code>traceparent</code> 헤더에 추적을 전달합니다. <code>openTelemetry</code> 옵션으로, SDK는 <code>traceparent</code>을 읽을 수 있으며, 추적은 해당 이름을 요청의 추적 ID가 됩니다. 밖으로 방법, 그것은 <code>x-request-id</code> 옆에 <code>traceparent</code>을 보냅니다. Nest 서비스로, 그들이 쓴 모든 언어가 공유하는 데 필요한 추적에 참여합니다. OpenTelemetry 외에 실행을 참조하십시오. <a href="#/observability/opentelemetry#running-beside-opentelemetry">↗ Running beside OpenTelemetry</a></p>
<h2 id="grpc">gRPC</h2>
<p>gRPC는 헤더가 없으며 메타데이터만 없습니다. <code>@nestjs/microservices</code> 12.3.3 이상에서는, 그 자체에 있는 추적 ID 여행: SDK는 프로바이더 (예: <code>ClientsModule</code>)로 등록된 <code>ClientGrpc</code>를 통해서 <code>x-request-id</code> 메타데이터로 현재 추적 ID를 추가하고, gRPC 서비스의 기본 <code>traceIdGenerator</code>는 그것을, 그래서 신청 부호가 필요합니다. Metadata는 자신이 승리를 얻은 통화로 전달합니다. <code>x-request-id</code>는 서비스가 채택됩니다. <a href="#/observability/opentelemetry#running-beside-opentelemetry">openTelemetry</a> 옵션으로, 메타데이터는 W3C 추적을 너무 운반하므로, 어떤 언어에서 OpenTelemetry와 함께 GRPC 서버가 추적을 계속합니다.</p>
<p>이전 버전에서는 콜러는 metadata로 추적 ID를 부착하고, gRPC 서비스 overrides <code>traceIdGenerator</code>는 기본 발전기가 gRPC 메타데이터를 읽지 않기 때문에 백업을 읽습니다.</p>
<pre data-lang='typescript title="caller.ts"'><code>import { Metadata } from '@grpc/grpc-js';

const metadata = new Metadata();
const traceId = this.tracerService.currentTraceId();
if (traceId) {
  metadata.set('x-request-id', traceId);
}
this.heroesService.findOne({ id: 1 }, metadata);</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { randomUUID } from 'node:crypto';

// gRPC service - passed to createObserveModule(), not forRoot()
export const { ObserveModule, ObserveInstrument } = createObserveModule({
  traceIdGenerator: (call: any) =&gt; {
    const inbound = call.metadata?.get?.('x-request-id')?.[0];
    return typeof inbound === 'string' &amp;&amp; inbound.length &gt; 0
      ? inbound
      : randomUUID(); // no id was propagated - this call started its own trace
  },
});</code></pre>
<p>metadata가 호출의 양쪽에 읽고 쓰여지는 방법을 위한 <a href="#/microservices/grpc">gRPC</a> 챕터를 참조하십시오.</p>
<h2 id="tcp-redis-nats-and-other-microservice-transports">TCP, Redis, NATS 및 기타 마이크로서비스 운송</h2>
<p>모든 내장 마이크로서비스 수송은 추적 ID를 자체에 운반하고, 두 서비스는 <code>@nestjs/observe</code> 0.3.0 이상으로 최근 충분한 <code>@nestjs/microservices</code>을 실행합니다:</p>
<table>
<thead>
<tr>
<th>(주)태국</th>
<th><code>@nestjs/microservices</code>에서</th>
<th>추적 ID 여행</th>
</tr>
</thead>
<tbody><tr>
<td>TCP, Redis</td>
<td>12.0.4</td>
<td>패킷 내부에</td>
</tr>
<tr>
<td>NATS</td>
<td>12.3.3</td>
<td>메시지 헤더로</td>
</tr>
<tr>
<td>Kafka</td>
<td>12.3.3</td>
<td>기록 헤더로</td>
</tr>
<tr>
<td>RabbitMQ</td>
<td>12.3.3</td>
<td>메시지의 <code>headers</code> 속성에</td>
</tr>
<tr>
<td>MQTT</td>
<td>MQTT 5 (<code>protocolVersion: 5</code>) 이상 12.3.3</td>
<td>사용자 속성으로</td>
</tr>
<tr>
<td>gRPC</td>
<td>12.3.3</td>
<td>metadata (<a href="#/observability/distributed-tracing#grpc">gRPC</a> 참조)로</td>
</tr>
</tbody></table>
<p>SDK는 <code>x-request-id</code>로 현재 추적 ID를 붙이고, 각 패킷은 클라이언트 프록시가 프로바이더(예: <code>ClientsModule</code>)로 등록한 후, 클라이언트 SDK 모듈( <code>ClientsModule</code>, <code>ClientsModule</code> 포함)로 전송된 클라이언트 프록시를 통해 전송된 상태이며, 수신 측의 기본값 <code>traceIdGenerator</code>는 적용되지 않습니다. 헤더로 운반하는 수송에서는, 코드를 자체적으로 설정하는 동일한 이름의 헤더, 기록 빌더 또는 클라이언트의 헤더 또는 <code>userProperties</code> 옵션에서, SDK의 승리. id가 일반 <code>x-request-id</code> 헤더이기 때문에 Nest와 같이 쓰지 않는 서비스는 읽고, 또는 Nest 서비스에 하나를 보낼 수 있습니다. OpenTelemetry 옵션으로, W3C <code>traceparent</code>는 동일한 방식으로 여행하므로, 어떤 언어에서 OpenTelemetry와 함께 악기를 갖는 서비스로 추적을 계속합니다. <a href="#/observability/opentelemetry#running-beside-opentelemetry">↗ openTelemetry</a></p>
<p>이전 <code>@nestjs/microservices</code>에서 MQTT 3.1.1 이상은 사용자 특성이 없으므로 추적 ID는 자체로 여행하지 않으며 각 서비스는 자체 추적을 시작합니다. 업그레이드 할 수없는 경우, 운송이 수행됩니다 헤더에 ID를 전달 (<code>NatsRecordBuilder#setHeaders()</code>, <code>RmqRecordBuilder#setOptions({ headers })</code>, Kafka 메시지 <code>headers</code>), 과 <code>traceIdGenerator</code>를 읽는 것은 상황에 따라 운송 손을 다시 읽습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { randomUUID } from 'node:crypto';

// receiving service, over NATS
export const { ObserveModule, ObserveInstrument } = createObserveModule({
  traceIdGenerator: (ctx: any) =&gt;
    ctx.getHeaders?.()?.get('x-request-id') || randomUUID(),
});</code></pre>
<p>발전기는 수송의 컨텍스트 객체를 수신하므로, 요청 응답 (<code>send()</code>) 및 이벤트 기반 (<code>emit()</code>) 메시지에 동일한 코드가 작동합니다. 사용자 정의 전송은 클라이언트가 패킷의 <code>metadata</code>을 전송할 때 내장 된 것과 같은 ID를 운반하고 <code>getMetadata()</code> 방법에서 context가 반환합니다. 기본 발전기는 <code>x-request-id</code>를 거기에서 채택한다.</p>
<blockquote>
<p>경고 같은 <code>traceIdGenerator</code>은 HTTP 요청과 RPC 컨텍스트와 호출됩니다. HTTP와 마이크로서비스 수송을 모두 제공하는 하이브리드 응용 분야에서 발전기를 꼼꼼하게 작성하십시오. <code>headers</code>를 먼저 확인하고, 운송의 상황에 따라 다시 떨어졌습니다. <a href="#/faq/hybrid-application">↗ hybrid application</a></p>
</blockquote>
<h2 id="graphql">GraphQL</h2>
<p>GraphQL 서버가 같은 서비스의 HTTP 레이어 뒤에 앉아 있을 때 추가 구성이 필요 없습니다. 그것은 이미 그 요청에 대해 열거 된 HTTP 에이전트를 추적하는 데 참여, 자체가 <code>x-request-id</code>을 통해 설명 된대로 전파되었다. HTTP 추적을 받지 않고 웹소켓에 가입하는 것과 같은 작업을 분리하고 현재 그 경우 내장 propagation Hook이 없습니다.</p>
<h2 id="queue-jobs-bullmq-and-bull">Queue 작업 (BullMQ 및 Bull)</h2>
<p>Queue 전파는 자동입니다. 작업이 추적 작업 (요구 핸들러, RPC 핸들러, 또 다른 작업) 내부에서 추가되면 SDK 스탬프는 현재 추적 ID를 작업의 옵션에 추가하고, 작업이 자신의 id 대신 실행되도록 선택한 프로세서. 요청 및 모든 작업은 하나의 추적으로 렌더링을 enqueued, 와 함께 응용 코드는 포함:</p>
<pre data-lang='typescript title="orders.controller.ts"'><code>@Post()
async create(@Body() dto: CreateOrderDto) {
  const order = await this.ordersService.create(dto);
  // The job inherits this request's trace id
  await this.ordersQueue.add('send-confirmation', { orderId: order.id });
  return order;
}</code></pre>
<p><code>@nestjs/bullmq</code>과 <code>@nestjs/bull</code>의 동일한 방식으로 <code>add()</code> 및 <code>addBulk()</code>의 경우, 노동자가 생산자와 별도의 서비스로 동일한 프로세스에서 실행되는지 여부를 나타냅니다. 작업과 Redis를 통해 ID 여행. 재향 군인은 id를 유지하고, 같은 추적에서 모든 시도 땅을 수 있었다.</p>
<p>두 개의 경우가 결정적으로 자신의 흔적을 시작합니다 :</p>
<ul>
<li><strong>반복 가능한 일 및 @nestjs/schedule 핸들러.</strong> 일정은 등록 된 작업이 시작되므로 각 발사는 일정을 설정할 때마다 초기 성장 추적의 일부보다는 자체 추적입니다.</li>
<li>작업은 어떤 추적 작업, 예를 들어, 부츠 스트랩 후크 또는 일반 스크립트에서 추가. 상속에 추적이 없습니다.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> 추적 ID는 <code>observeTraceId</code> 작업 옵션에 따라 저장됩니다. SDK를 추적하기 위해 작업이 보이지 않았다 (예 : 비 가장 생산자에 의해 수행 된), 작업 추가 할 때 자신을 설정.</p>
</blockquote>
<p><a href="#/observability/opentelemetry#running-beside-opentelemetry">openTelemetry</a> 옵션으로 <code>@nestjs/observe</code> 0.3.23에서 작업은 <code>observeTraceparent</code> 작업 옵션 아래에서 W3C 추적 컨텍스트를 수행하고 프로세서가 실행됩니다. OpenTelemetry SDK는 작업이 계속되는 프로세스에서 다음과 같은 추적을 계속합니다. OpenTelemetry 백엔드의 작업의 스팬과 같은 추적을 요청으로하고, 작업은 관찰에 있습니다. BullMQ의 자체 OpenTelemetry add-on, <a href="https://www.npmjs.com/package/bullmq-otel">bullmq-otel</a>, 큐 및 노동자에, 프로세서는 추가에 오픈, 동일한 추적의 스팬, <code>@nestjs/observe</code> 0.3.24에서 소비자의 스팬을 실행합니다.</p>
<blockquote>
<p>작업에 대한 경고 추적 상속은 <code>@nestjs/observe</code> 0.3.0 또는 그 이상의 작업을 추가하는 서비스 및 프로세스를 처리하는 서비스. 이전 생산자와 함께 작업은 id를 수행하고 각 실행은 이전으로 자신의 흔적을 엽니 다.</p>
</blockquote>
<h2 id="what-a-trace-looks-like-in-the-dashboard">대시보드에서 어떤 흔적이 생겼는지</h2>
<p>한 번 서비스는 추적 ID에 동의, 추적 세부 페이지는 서비스, 요청, 작업 전반에 걸쳐, 그 밑에 실행을 렌더링, 한 폭포로 배열 깊이 들여다, 바 길이로 지속, 그리고 수평 위치 때 때. 그것을 읽을 때, 다음을 염두에 두십시오:</p>
<ul>
<li>자기 시간은 그 사정의 가져오기니다. 스팬의 지속 시간은 아이들의 계정이 자신의 코드에 소요되는 시간입니다. 총 기간에 의해 순위 항상 상단에 컨트롤러를 넣어 (그것은 모든 것을 포함); 자기 시간 표면으로 순위는 실제로 시간을 점화 한 저장소 통화. 모든 실행 페이지는이 방법을 정렬 스팬 테이블을 운반합니다.</li>
<li>아이들을 덮는 것은 떨어질 것입니다. 경간의 아이들이 닿을 때, 그들은 동시 (<code>Promise.all</code>, 평행한 팬 아웃)과 행이 이렇게 말합니다.</li>
<li>묶음 스팬은 표시되고, 실행 페이지는 threw - class, message, 트리밍 스택 트래킹 프레임을 표시하고, <a href="#/observability/sdk#error-source-context">sourceContext</a>이 켜지면 소스 라인에 대한 오류 카드로 이동합니다.</li>
<li><strong>로그는 추적의 시계에 앉아.</strong> <code>forwardLogs</code> 활성화로 각 선은 추적의 시작에서 오프셋에 배치하고 비행 때 기록 된 스팬과 라벨; 폭포에서 즉시 선 마크를 흠뻑 취.</li>
</ul>
<figure><img alt="Trace waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/traces.webp"/></figure>
<p>모든 실패 또는 비정상적으로 느린 실행에서, 복사 에이전트 프롬프트 버튼 패키지 전체 페이지 (콘텍스트, 오류, 스택 추적 소스, 자기 시간, 로그에 의해 상단 스) 코딩 에이전트에 대한 자체 유지 마크 다운 프롬프트. <a href="#/observability/dashboard#handing-a-failure-to-a-coding-agent">Dashboard</a>를 참조하십시오.</p>
`,
  en: `<p>A <strong>trace</strong> is everything your applications recorded under a single trace id: the request or job that started it, and every span underneath. Within a single service this is automatic. The SDK generates a trace id when work starts, and every span underneath, including ones you add manually with <a href="#/observability/manual-instrumentation"><code>TracerService</code></a>, inherits it.</p>
<p>Across services, it depends on the channel. HTTP calls and queue jobs carry the trace id on their own, and so do the built-in microservice transports on a recent enough <code>@nestjs/microservices</code> (12.0.4 for TCP and Redis, 12.3.3 for NATS, Kafka, RabbitMQ, MQTT 5, and gRPC). On earlier versions, the trace id needs forwarding. A single user action that touches more than one service (an API call that fans out to a gRPC service, or a message sent to another application over a microservice transport) shows up as <strong>one trace</strong> in your dashboard only if every service involved uses the same trace id. Otherwise, each service mints its own via <code>traceIdGenerator</code>, and the action shows up as several disconnected traces, one per service.</p>
<figure><img alt="Trace correlation across services" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/service-flow.webp"/></figure>
<p>Where forwarding is needed, it is application code, not a dashboard setting, and the pattern is always the same: the caller puts its current trace id on whatever channel the protocol has, and the callee's <code>traceIdGenerator</code> reads it back out. This page shows how for each transport.</p>
<h2 id="reading-the-current-trace-id">Reading the current trace id</h2>
<p>To forward a trace id downstream, a service first reads the one it's currently running under. <code>TracerService.currentTraceId()</code> returns it:</p>
<pre data-lang='typescript title="orders.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { TracerService } from '@nestjs/observe';

@Injectable()
export class OrdersService {
  constructor(private readonly tracerService: TracerService) {}

  async report(orderId: string) {
    const traceId = this.tracerService.currentTraceId();
    // ...forward traceId to the next service
  }
}</code></pre>
<p>It reads from the same context store as <code>getAttribute()</code>/<code>setAttribute()</code>, and returns <code>null</code> outside a traced context. If your code can run outside a trace, such as a startup hook, check for <code>null</code> before setting a header.</p>
<h2 id="http-to-http">HTTP to HTTP</h2>
<p>HTTP propagation is automatic in both directions. On the way in, the default <code>traceIdGenerator</code> adopts a well-formed <code>x-request-id</code> header and otherwise mints a time-ordered UUID (v7). On the way out, the SDK adds the current trace id as <code>x-request-id</code> to outbound requests that don't already carry one, so a call from one instrumented service to another lands in the same trace with no application code.</p>
<p>Outbound propagation covers <code>fetch</code> and <code>undici</code>, including the <a href="#/application/http-client">HTTP client</a>, on every supported Node version, and clients built on <code>node:http</code> (axios, got, <code>@nestjs/axios</code>) on Node 22.12 and later, the first release that lets a header be added after the request object is created. To limit which hosts receive the header, or switch it off, see <a href="#/observability/sdk#database-queries-and-outbound-http"><code>outgoing.http.propagateTraceId</code></a>.</p>
<p>On an older Node version with an axios-based client, register a request interceptor once to forward the id yourself:</p>
<pre data-lang='typescript title="orders.module.ts"'><code>@Module({
  imports: [HttpModule],
})
export class OrdersModule implements OnModuleInit {
  constructor(
    private readonly httpService: HttpService,
    private readonly tracerService: TracerService,
  ) {}

  onModuleInit() {
    this.httpService.axiosRef.interceptors.request.use((config) =&gt; {
      config.headers['x-request-id'] = this.tracerService.currentTraceId();
      return config;
    });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Many reverse proxies and load balancers (nginx, Envoy, AWS ALB) can set <code>x-request-id</code> on every inbound request. When they do, the trace id in your dashboard matches the request id in your proxy's access logs. With the <a href="#/observability/opentelemetry#running-beside-opentelemetry"><code>openTelemetry</code></a> option on, a W3C <code>traceparent</code> takes precedence over an <code>x-request-id</code> that names a different trace.</p>
</blockquote>
<h2 id="opentelemetry-and-w3c-trace-context">OpenTelemetry and W3C Trace Context</h2>
<p>Services instrumented with OpenTelemetry pass the trace on in the W3C <code>traceparent</code> header rather than in <code>x-request-id</code>. With the <code>openTelemetry</code> option on, the SDK reads <code>traceparent</code> on the way in, and the trace id it names becomes the request's trace id. On the way out, it sends <code>traceparent</code> beside <code>x-request-id</code>. A Nest service then joins the traces the services around it share, whatever language they're written in. See <a href="#/observability/opentelemetry#running-beside-opentelemetry">Running beside OpenTelemetry</a>.</p>
<h2 id="grpc">gRPC</h2>
<p>gRPC has no headers, only metadata. On <code>@nestjs/microservices</code> 12.3.3 or later, the trace id travels in it on its own: the SDK adds the current trace id as <code>x-request-id</code> metadata to every call made through a <code>ClientGrpc</code> registered as a provider (e.g., with <code>ClientsModule</code>), and the default <code>traceIdGenerator</code> of the gRPC service adopts it, so no application code is needed. Metadata you pass to a call yourself wins: an <code>x-request-id</code> in it is the one the service adopts. With the <a href="#/observability/opentelemetry#running-beside-opentelemetry"><code>openTelemetry</code></a> option on, the metadata carries a W3C <code>traceparent</code> too, so a gRPC server instrumented with OpenTelemetry, in any language, continues the trace.</p>
<p>On earlier versions, the caller attaches the trace id as metadata, and the gRPC service overrides <code>traceIdGenerator</code> to read it back out, since the default generator doesn't read gRPC metadata there:</p>
<pre data-lang='typescript title="caller.ts"'><code>import { Metadata } from '@grpc/grpc-js';

const metadata = new Metadata();
const traceId = this.tracerService.currentTraceId();
if (traceId) {
  metadata.set('x-request-id', traceId);
}
this.heroesService.findOne({ id: 1 }, metadata);</code></pre>
<pre data-lang='typescript title="app.module.ts"'><code>import { randomUUID } from 'node:crypto';

// gRPC service - passed to createObserveModule(), not forRoot()
export const { ObserveModule, ObserveInstrument } = createObserveModule({
  traceIdGenerator: (call: any) =&gt; {
    const inbound = call.metadata?.get?.('x-request-id')?.[0];
    return typeof inbound === 'string' &amp;&amp; inbound.length &gt; 0
      ? inbound
      : randomUUID(); // no id was propagated - this call started its own trace
  },
});</code></pre>
<p>See the <a href="#/microservices/grpc">gRPC</a> chapter for how metadata is read and written on both sides of a call.</p>
<h2 id="tcp-redis-nats-and-other-microservice-transports">TCP, Redis, NATS, and other microservice transports</h2>
<p>Every built-in microservice transport carries the trace id on its own, once both services run a recent enough <code>@nestjs/microservices</code>, with <code>@nestjs/observe</code> 0.3.0 or later:</p>
<table>
<thead>
<tr>
<th>Transport</th>
<th>From <code>@nestjs/microservices</code></th>
<th>The trace id travels</th>
</tr>
</thead>
<tbody><tr>
<td>TCP, Redis</td>
<td>12.0.4</td>
<td>inside the packet</td>
</tr>
<tr>
<td>NATS</td>
<td>12.3.3</td>
<td>as a message header</td>
</tr>
<tr>
<td>Kafka</td>
<td>12.3.3</td>
<td>as a record header</td>
</tr>
<tr>
<td>RabbitMQ</td>
<td>12.3.3</td>
<td>in the message's <code>headers</code> property</td>
</tr>
<tr>
<td>MQTT</td>
<td>12.3.3, over MQTT 5 (<code>protocolVersion: 5</code>)</td>
<td>as a user property</td>
</tr>
<tr>
<td>gRPC</td>
<td>12.3.3</td>
<td>as call metadata (see <a href="#/observability/distributed-tracing#grpc">gRPC</a>)</td>
</tr>
</tbody></table>
<p>The SDK attaches the current trace id, as <code>x-request-id</code>, to every packet sent through a <code>ClientProxy</code> registered as a provider (e.g., with <code>ClientsModule</code>), and the default <code>traceIdGenerator</code> on the receiving side adopts it, so no application code is needed. On the transports that carry it as a header, a header of the same name that your code sets itself, on a record builder or in the client's <code>headers</code> or <code>userProperties</code> option, wins over the SDK's. Because the id is a plain <code>x-request-id</code> header there, a service that isn't written with Nest can read it, or send one to a Nest service. With the <a href="#/observability/opentelemetry#running-beside-opentelemetry"><code>openTelemetry</code></a> option on, a W3C <code>traceparent</code> travels beside it the same way, so such a service instrumented with OpenTelemetry, in any language, continues the trace.</p>
<p>On an earlier <code>@nestjs/microservices</code>, and over MQTT 3.1.1, which has no user properties, the trace id doesn't travel on its own, and each service starts its own trace. If you can't upgrade, forward the id in a header the transport does carry (<code>NatsRecordBuilder#setHeaders()</code>, <code>RmqRecordBuilder#setOptions({ headers })</code>, a Kafka message's <code>headers</code>), and override <code>traceIdGenerator</code> to read it back from the context the transport hands it:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { randomUUID } from 'node:crypto';

// receiving service, over NATS
export const { ObserveModule, ObserveInstrument } = createObserveModule({
  traceIdGenerator: (ctx: any) =&gt;
    ctx.getHeaders?.()?.get('x-request-id') || randomUUID(),
});</code></pre>
<p>The generator receives the transport's context object, so the same code works for request-response (<code>send()</code>) and event-based (<code>emit()</code>) messages. A custom transport carries the id like the built-in ones when its client sends a packet's <code>metadata</code> along with it, and its context returns that from a <code>getMetadata()</code> method: the default generator adopts an <code>x-request-id</code> from there.</p>
<blockquote>
<p><strong>Warning</strong> The same <code>traceIdGenerator</code> is called with HTTP requests and RPC contexts alike. In a <a href="#/faq/hybrid-application">hybrid application</a> that serves both HTTP and a microservice transport, write the generator defensively: check for <code>headers</code> first, then fall back to the transport's context.</p>
</blockquote>
<h2 id="graphql">GraphQL</h2>
<p>No extra configuration is needed when the GraphQL server sits behind the same service's HTTP layer. It joins whatever trace the HTTP agent already opened for that request, which may itself have been propagated via <code>x-request-id</code> as described above. Only operations with no enclosing HTTP trace, such as a subscription over a raw WebSocket, need separate handling, and there's currently no built-in propagation hook for that case.</p>
<h2 id="queue-jobs-bullmq-and-bull">Queue jobs (BullMQ and Bull)</h2>
<p>Queue propagation is automatic. When a job is added from inside a traced operation (a request handler, an RPC handler, another job), the SDK stamps the current trace id onto the job's options, and the processor that picks the job up runs under that id instead of minting its own. The request and every job it enqueued render as one trace, with no application code involved:</p>
<pre data-lang='typescript title="orders.controller.ts"'><code>@Post()
async create(@Body() dto: CreateOrderDto) {
  const order = await this.ordersService.create(dto);
  // The job inherits this request's trace id
  await this.ordersQueue.add('send-confirmation', { orderId: order.id });
  return order;
}</code></pre>
<p>This works the same way for <code>@nestjs/bullmq</code> and <code>@nestjs/bull</code>, for <code>add()</code> and <code>addBulk()</code>, and whether the worker runs in the same process as the producer or in a separate service: the id travels through Redis with the job. A retried job keeps the id it was enqueued with, so every attempt lands in the same trace.</p>
<p>Two cases deliberately start a trace of their own:</p>
<ul>
<li><strong>Repeatable jobs and <code>@nestjs/schedule</code> handlers.</strong> A schedule outlives the operation that registered it, so each firing is its own trace rather than part of an ever-growing trace attached to whichever request set the schedule up.</li>
<li><strong>Jobs added outside any traced operation</strong>, e.g., from a bootstrap hook or a plain script. There is no trace to inherit.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> The trace id is stored under the <code>observeTraceId</code> job option. To attach a job to a trace the SDK did not see (e.g., one enqueued by a non-Nest producer), set that option yourself when adding the job.</p>
</blockquote>
<p>With the <a href="#/observability/opentelemetry#running-beside-opentelemetry"><code>openTelemetry</code></a> option on, from <code>@nestjs/observe</code> 0.3.23, a job also carries the W3C trace context it was added in, under the <code>observeTraceparent</code> job option, and the processor runs in it. An OpenTelemetry SDK in the process that runs the job then continues the request's trace: the job's spans in your OpenTelemetry backend, and the services the job calls, are in the same trace as the request, as the job is in Observe. With BullMQ's own OpenTelemetry add-on, <a href="https://www.npmjs.com/package/bullmq-otel"><code>bullmq-otel</code></a>, on the queue and the worker, the processor runs in the consumer span the add-on opens, a span of the same trace, and from <code>@nestjs/observe</code> 0.3.24 the job's spans nest under it.</p>
<blockquote>
<p><strong>Warning</strong> Trace inheritance for jobs requires <code>@nestjs/observe</code> 0.3.0 or later on <strong>both</strong> the service that adds the job and the service that processes it. With an older producer, jobs carry no id and each run opens its own trace, as before.</p>
</blockquote>
<h2 id="what-a-trace-looks-like-in-the-dashboard">What a trace looks like in the dashboard</h2>
<p>Once services agree on a trace id, the trace detail page renders every execution that ran under it, across services, requests, and jobs, as one waterfall: nesting depth as indentation, duration as bar length, and horizontal position as when the span ran. When reading it, keep the following in mind:</p>
<ul>
<li><strong>Self time</strong> is the number that matters. A span's duration minus the time its children account for is the time the span spent in its own code. Ranking by total duration always puts the controller at the top (it contains everything); ranking by self time surfaces the repository call that actually burned the time. Every execution page carries a spans table sorted this way.</li>
<li><strong>Overlapping children are flagged.</strong> When a span's children sum to more than the span's own duration, they ran concurrently (<code>Promise.all</code>, a parallel fan-out) and the row says so.</li>
<li><strong>Failing spans are marked</strong>, and the execution page leads with an error card for the first span that threw - class, message, the trimmed stack trace with the throwing frame marked, and the source lines around it when <a href="#/observability/sdk#error-source-context"><code>sourceContext</code></a> is on.</li>
<li><strong>Logs sit on the trace's clock.</strong> With <code>forwardLogs</code> enabled, each line is placed at its offset from the start of the trace and labeled with the span that was in flight when it was written; hovering a line marks that instant on the waterfall.</li>
</ul>
<figure><img alt="Trace waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/traces.webp"/></figure>
<p>From any failed or unusually slow execution, the <strong>Copy agent prompt</strong> button packages the whole page (context, error, stack trace with source, top spans by self time, and logs) as a self-contained markdown prompt for a coding agent. See <a href="#/observability/dashboard#handing-a-failure-to-a-coding-agent">Dashboard</a>.</p>
`
})
