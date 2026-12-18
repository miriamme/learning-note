registerDocument("/observability/opentelemetry", {
  ko: `<p><a href="https://opentelemetry.io/">OpenTelemetry</a>는 추적, 메트릭 및 로그에 대한 프로바이더 중립 표준입니다. 한 번 애플리케이션을 악기, 호환 백엔드에 데이터를 보내 - Jaeger, Grafana Tempo, 또는 OpenTelemetry 프로토콜 (OTLP)을 수용하는 많은 프로바이더 중 하나 - 및 애플리케이션 코드를 터치하지 않고 나중에 다시 종료.</p>
<p>시스템의 Nest 서비스를 위해, 당신의 백엔드 또는 그 일부인지 여부, 당신은 그것을 선택할 필요가 없습니다 <a href="#/observability/overview">NestJS Observe</a> : 자신의 작품, 또는 OpenTelemetry에 이미 가지고, 다른 언어로 작성된 서비스 OpenTelemetry을 통해 추적을 공유. 이 페이지는 Nest 애플리케이션에 대한 각 레코드를 보여줍니다, 함께 두 실행하는 방법, 그리고 OpenTelemetry를 설정하는 방법. <a href="#/observability/opentelemetry#running-beside-opentelemetry">↗ run the two together</a> <a href="#/observability/opentelemetry#zero-code-setup">↗ set OpenTelemetry up</a></p>
<h2 id="what-nestjs-observe-adds">NestJS Observe가 추가하는 것</h2>
<p>OpenTelemetry 악기 외부에서 Node.js 애플리케이션: HTTP 서버, 라우터 및 데이터베이스 드라이버를 패치합니다. 구조 Nest가 사이에 빌드를 볼 수있는 방법이 없습니다. 그래서 흔적은 라이브러리의 구문에 읽습니다. OpenTelemetry 백엔드의 느린 <code>POST /orders</code>은 NestJS 11 ( NestJS 12에서 두 개의 Nest가 너무 누락되었습니다)에서 다음과 같이 보입니다.</p>
<pre data-lang="bash"><code>POST /orders                          1,812 ms
  OrdersController.create             1,806 ms
    create                            1,806 ms
      pg.query SELECT customers          11 ms
      POST api.stripe.com             1,747 ms</code></pre>
<p>NestJS Observe는 내부에서 프레임워크를 관찰합니다. 네트 손은 모든 프로바이더가 <code>NestFactory.create()</code>의 <code>instrument</code> 옵션을 통해 생성되므로 컨트롤러, 서비스, 저장소, 가드, 인터셉터 또는 파이프에 모든 메소드 호출이 그 이름을 붙인 길로 표시됩니다. 관찰의 같은 요청:</p>
<pre data-lang="bash"><code>POST /orders                          1,812 ms
  AuthGuard.canActivate                   3 ms
  OrdersController.create             1,806 ms   self 1 ms
    OrdersService.create              1,805 ms   self 6 ms
      CustomersService.findById          12 ms
        SELECT customers                 11 ms
      PricingService.quote               38 ms
      PaymentsService.charge          1,749 ms
        POST api.stripe.com           1,747 ms</code></pre>
<p>아무도 <code>PricingService.quote</code>의 스팬을 썼고 아무도가 중요 할 수 있다는 것을 미리 추측해야했습니다. 나무가 완료되기 때문에 관찰은 자신의 (각각각) 대신에 지출 한 시간을 계산 할 수 있습니다. OpenTelemetry로, 같은 트리를 얻는 것은 당신이에 대해 걱정하는 모든 방법에 의해 뼘을 추가하는 것을 의미한다 - 날짜까지 유지, 그리고 단지 누군가가 이미 의심되는 것을 다루다 (<a href="#/observability/opentelemetry#adding-your-own-spans">자신의 스팬을 추가</a> 참조).</p>
<p>차이점은 다음과 같이 계속됩니다.</p>
<ul>
<li><strong>실행할 수 없습니다.</strong> OpenTelemetry 파이프라인은 SDK, 내보내기, 일반적으로 수집가 및 데이터를 저장, 쿼리 및 경고에 백엔드입니다. Observe는 SDK를 설치한 <code>npx @nestjs/observe link</code>, 하나의 명령으로, 어플리케이션에 와이어를 설치하고, <code>.env</code>로 API 키를 작성합니다. 수집가가가가가없고 운영하지 않습니다.</li>
<li><strong>Nest의 건물 블록, 그들이 무엇인지 기록.</strong> 소비자, <code>@Cron()</code> 핸들러, GraphQL 결의자, 마이크로서비스 핸들러 및 WebSocket 게이트웨이는 각각 자신의 작업으로 기록되며 BullMQ 또는 Bull 작업은 요청으로 추적을 공유합니다.</li>
<li><strong>프레임워크와 함께 단계에 Kept.</strong> Observe는 Nest 팀에 의해 구축되고 유지되며 Nest 자체와 함께 유지됩니다. OpenTelemetry의 Nest 계측, 대비하여 NestJS 12를 지원하지는 않지만 ( Nest에 기록되는 것을 참조하십시오). <a href="#/observability/opentelemetry#what-gets-recorded-for-nest">↗ What gets recorded for Nest</a></li>
<li><strong>더 많은 추적.</strong> 소스 컨텍스트와 오류 모니터링, 대기 시간 및 retries, 시간의 일류 고장, 실행 시간 프로파일링, 및 릴리스는 같은 SDK와 함께 제공, 각 계획에, 무료 계층 포함.</li>
</ul>
<p>OpenTelemetry는 Observe deliberately가 하지 않는 지상을 커버합니다:</p>
<ul>
<li>Node.js에서만 NestJS를 사용합니다. 다른 언어로 작성된 서비스는 OpenTelemetry를 통해 추적을 공유합니다. <code>openTelemetry</code> 옵션으로 Nest 서비스는 <code>traceparent</code> 헤더에 propagate를 가지고 있으며, OTLP는 백엔드의 스팬을 내보내기합니다. 옵션이 없다면, 서비스는 <code>x-request-id</code> 헤더를 통해 상관 관계가 있습니다 (<a href="#/observability/distributed-tracing">분산 추적</a> 참조). <a href="#/observability/opentelemetry#running-beside-opentelemetry">↗ openTelemetry option</a> <a href="#/observability/opentelemetry#exporting-spans-over-otlp">↗ OTLP export</a></li>
<li>호스팅 서비스이며, OTLP는 없습니다. OpenTelemetry SDK의 스팬은 Observe에 나타나지 않습니다. OTLP를 통해 OpenTelemetry 백엔드에 자체적으로 내보내기할 수 있으며, 그 외에 Observe (OTLP에 내보내기 스팬 참조)에 전송합니다. <a href="#/observability/opentelemetry#exporting-spans-over-otlp">↗ Exporting spans over OTLP</a></li>
<li>그것의 도서관 계측은 클라이언트를 기록합니다. , 및 다른 클라이언트가 프로바이더로 계산하는 계기 데이타베이스 운전사 및 HTTP 클라이언트: Redis 또는 Kafka 클라이언트는 1로, 그것으로 거의 항상 Nest 신청에서, 각 전화를 위한 경간을 얻고, 그러나 클라이언트는 의존성 주입을 기록하지 않습니다.</li>
</ul>
<p>그래서 두 개의 맞는. OpenTelemetry는 프로바이더 중립성, 자신의 인프라에 원격 측정을 유지하거나, 하나의 백엔드의 모든 서비스 스팬은 요구 사항입니다. NestJS Observe는 Nest 서비스를 제공합니다. 프레임워크 레벨 보기: 자체 또는 OpenTelemetry 외에 시스템의 나머지와 동일한 추적에서. <a href="#/observability/opentelemetry#running-beside-opentelemetry">↗ beside OpenTelemetry</a></p>
<p>전체적인 이유를 들어, NestJS와 OpenTelemetry를 참조하십시오. 왜 우리는 프레임워크 자체를 계측합니다. <a href="https://dev.to/nestjs/nestjs-and-opentelemetry-why-we-instrument-the-framework-instead-50i6">↗ NestJS and OpenTelemetry: why we instrument the framework itself</a></p>
<h2 id="running-beside-opentelemetry">OpenTelemetry 옆에 실행</h2>
<p>NestJS Observe는 OpenTelemetry를 실행하는 시스템의 Nest 서비스를 커버하고 OpenTelemetry SDK 옆에 Nest 애플리케이션에서 실행할 수 있습니다. 어느 쪽이든, <code>openTelemetry</code> 옵션으로 전환하십시오.</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  openTelemetry: true,
});</code></pre>
<p>그것으로:</p>
<ul>
<li><strong>W3C 추적에 대한 요청은 추적의 ID를 유지합니다.</strong> 요청이 <code>traceparent</code> 헤더로 도착하면 OpenTelemetry, 어떤 언어에서, 또는 추적하는 메쉬 또는 로드밸런서와 함께 계측 된 서비스에서 - 관찰은 추적 ID 아래를보고, 그래서 추적의 나머지는 당신의 OpenTelemetry 백엔드에있다. <code>x-request-id</code> 헤더는 동일한 추적을 이름을 지정할 때만 유지되며, 다른 서비스 실행 Observe가 전송됩니다. 관련되지 않은 것은 id Envoy와 Istio 스탬프와 같은 모든 요청을 제공합니다.</li>
<li><strong>서비스에서 전화는 추적을 수행.</strong> 각 아웃 바운드 호출은 <code>x-request-id</code> 옆에 <code>traceparent</code>을 보내며, 통화의 자신의 스팬과 통화 <code>tracestate</code> 및 샘플링 결정에 전달되므로 다음의 서비스 스팬은 통화 아래에서 나뉩니다. Node.js 버전마다 <code>fetch</code> 및 <code>undici</code>를 포함하고 있으며 Node.js 22.12 이상에서 <code>node:http</code>에 내장된 클라이언트가 있습니다.</li>
<li><strong>같은 프로세스의 OpenTelemetry SDK는 추적을 설정합니다.</strong> Observe는 SDK가 오픈한 스팬의 추적 ID 아래 각 요청을 보고, 추적을 시작하고, SDK에 <code>traceparent</code>를 아웃바운드 호출합니다. 요청은 두 도구에서 하나의 추적 ID를 가지고, 모든 호출은 정확히 하나의 <code>traceparent</code>을 운반. SDK는 그 스팬을 녹음하고, Observe는 프로바이더 수준의 것을 추가합니다. SDK가 W3C Trace Context 대신 B3를 전파하면, Observe는 모든 것을 추적하고 B3 헤더 옆에 <code>traceparent</code>을 추가합니다.</li>
<li><strong>Queue 작업 및 microservice 메시지는 두 도구에서 요청의 추적에 머물.</strong> <code>@nestjs/observe</code> 0.3.23에서 BullMQ 또는 Bull 작업이 처리되고 요청이 처리되고 <code>ClientsModule</code>로 등록 된 클라이언트를 통해 전송되는 메시지는 추적 ID (TCP 및 Redis on <code>@nestjs/microservices</code> 12.0.4 이상; NATS, Kafka, RabbitMQ, MQTT 5 및 gRPC on 12.3.3 이상)에 따라 요청의 W3C 추적 컨텍스트를 수행하십시오. OpenTelemetry와 함께 소비자는 어떤 언어로 추적을 계속합니다. OpenTelemetry SDK를 실행하는 Nest 서비스에서, BullMQ 또는 Nest의 TCP 및 Redis 운송에 대한 계측이 없는 SDK에 대한 컨텍스트를 관찰합니다. 이 작업이나 핸들러의 SDK의 스팬과 <code>traceparent</code>는 작업과 핸들러가 관찰되는 것과 같이, 요청의 추적에 속합니다. 기기가 추적을 수행 할 경우 - BullMQ의 자신의 <a href="https://www.npmjs.com/package/bullmq-otel">bullmq-otel</a> 추가 기능, 또는 SDK의 gRPC 계측 - 작업의 또는 핸들러의 스 스 스 스 스 배열에 대 한 열렬한 (<code>bullmq-otel</code>, <code>@nestjs/observe</code> 0.3.24).</li>
</ul>
<p>추적 ID는 공유됩니다. OTLP 내보내기을 통해 Nest 서비스의 스팬도 역시 다음과 같습니다. OpenTelemetry 백엔드는 전체 추적을 보여 주며, Observe는 Nest 서비스의 일부를 보여줍니다. 그 외에, 백엔드는 다른 서비스의 일부를 추적하고 Nest 서비스를 관찰합니다. Observe는 UUID로 W3C 추적 ID를 작성하고, Observe에서 형식의 작품 중 하나인 Jaeger 또는 Tempo의 <code>4bf92f3577b34da6a3ce929d0e0e4736</code>은 <code>4bf92f35-77b3-4da6-a3ce-929d0e0e4736</code>와 동일한 추적을 찾습니다. <a href="#/observability/opentelemetry#exporting-spans-over-otlp">↗ OTLP export</a></p>
<p>옵션이 없다면, Observe는 <code>x-request-id</code>을 혼자서 읽고, 혼자서 OpenTelemetry SDK를 나타낸다. 관찰자에 대한 추적에 여전히 작업과 메시지 : 요청이 처리되는 동안 추가되는 BullMQ 또는 Bull 작업은 동일한 프로세스 또는 다른 서비스에서 실행되는지 여부를 추적하는 데있어서 실행됩니다. 따라서 추적 ID를 자체 (배치 된 추적 표시는 어떤 버전에서 수행). <a href="#/observability/distributed-tracing">↗ 분산 추적</a></p>
<blockquote>
<p>NestJS Observe에 신고하는 옵션은 다음과 같습니다. <code>@nestjs/observe</code> 0.3.24에서 애플리케이션이 시작된 순간부터, 그래서 새로운 인스턴스의 첫 번째 요청은 주위 추적에 머물; 전에 0.3.24, 그것은 수집가 허용 첫 번째 배치로 전환. 수집가의 아웃소싱과 속도 제한을 통해 유지되므로, Observe의 아웃소싱은 다른 서비스를 통해 추적을 분할하지 않습니다. 로그에 있는 줄과 함께, 수집가가가의 자격 증명이나 SDK의 작업자가 다운되지 않는 동안만, 파스커를 거부합니다. 옵션으로 핸들링된 요청은 옵션으로 추적됩니다. <code>enabled: false</code>, 또는 자격없이, 그것은 결코 켜지지 않습니다.</p>
</blockquote>
<blockquote>
<p>alert NestJS Observe와 OpenTelemetry SDK 두 후크 데이터베이스 드라이버. 조합은 <code>pg</code>로 시험됩니다; 당신이 생산의 앞에 staging 환경에 있는 사용 운전사로 시도하십시오.</p>
</blockquote>
<h2 id="exporting-spans-over-otlp">OTLP에 걸쳐 스팬을 내보내기하는 설명.</h2>
<p><code>@nestjs/observe</code> 0.3.23에서 <code>openTelemetry</code> 옵션으로, Observe는 OTLP/HTTP를 통해 OpenTelemetry 백엔드에 기록할 수 있습니다. OpenTelemetry Collector, Jaeger, Grafana Tempo 또는 OTLP를 수용하는 어떤 공급업체도 내보내기 할 수 있습니다. Nest 서비스의 일부, 아래 프로바이더 방법, 다음 같은 폭포에 앉아서 서비스 주위에. backend의 OTLP/HTTP 엔드포인트에서 <code>otlp</code> 옵션을 점:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  openTelemetry: true,
  otlp: {
    endpoint: 'http://localhost:4318',
  },
});</code></pre>
<p><code>otlp: true</code>은 표준 <code>OTEL_EXPORTER_OTLP_*</code>, <code>OTEL_SERVICE_NAME</code> 및 <code>OTEL_RESOURCE_ATTRIBUTES</code> 변수에서 엔드포인트, 헤더, 프로토콜 및 서비스 이름을 읽습니다. 그 변수는 스스로 내보내기을 결코 켤 수 없습니다. 기본 인코딩은 <code>http/protobuf</code>이고 <code>protocol: 'http/json'</code> 스위치는 JSON으로 변환됩니다. gRPC는 지원되지 않습니다. 따라서 backend의 HTTP 포트에서 엔드포인트를 점하고, 4318은 컨벤션에 따라 다릅니다.</p>
<p>각 요청은 추적에 도착했을 때 콜러의 스팬 아래 서버 스팬이되고, 각 큐 작업은 소비자의 스팬입니다. 컨트롤러, 프로바이더 및 수동 스팬은 내부 스팬이되고 데이터베이스 쿼리 및 아웃 바운드 통화 클라이언트 스팬이됩니다. 아웃 바운드 콜의 스팬은 다음 서비스 내보내기의 부모입니다. 오류는 스팬의 상태와 <code>exception</code> 이벤트로 기록되며, 관찰자가 될 때 적색합니다. 콜러가 추적을 받지 않는 요청은 내보내기되지 않습니다.</p>
<p>NestJS Observe에 신고하는 것과 같이 내보내기은 결코 그 대신에, 그리고 각 계획은 다음을 포함합니다:</p>
<ul>
<li>유료 플랜 내보내기은 모든 추적 SDK 레코드를, 그 후 자신의 사본을 유지.</li>
<li><strong>무료</strong> 내보내기은 어떤 관찰을 유지. 애플리케이션은 1 UTC 일에서 30,000 이벤트를 보내거나 월의 허용은 사용되며 대부분의 폭포는 일시적으로 사용되며 요청 및 작업은 그 아래에서 스팬없이 내보내기됩니다. 서버 오류, 실패 작업, 그리고 이상 1 s 자신의 전체 추적을 유지. 수집가가가가 도달 할 수 없지만, 관찰자가 알려지지 않은 것을 유지 할 수 없으므로 무료의 내보내기은 아웃 시간과 다음 배치로 몇 분을 일시 중지하고 수집가가가를 수락합니다.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> 내보내기은 수집가가가가 수락하는 첫 번째 배치로 시작되며, 그 대답은 애플리케이션의 계획이 포함 된 것을 말한다. 로그는 켜질 때 말한다. <code>openTelemetry</code> 옵션을 사용할 때마다 일시 중지합니다. <code>openTelemetry</code> 옵션이 없거나, 자격없이, 아무것도 내보내기되지 않으며, SDK는 왜 시작으로 말한다.</p>
</blockquote>
<h2 id="zero-code-setup">Zero-code 설정</h2>
<blockquote>
<p>OpenTelemetry의 Node.js 문서의 <strong>Hint</strong> Much는 컴파일된 애플리케이션이 CommonJS로 실행됩니다. Nest 12의 <code>nest new</code>에 의해 생성 된 애플리케이션은 ES 모듈이며, 추가 로드너 플래그가 필요합니다. 두 변형은 아래에서 표시됩니다. Nest 12에서 CommonJS 빌드는 <code>@nestjs/*</code> 패키지가 ES 모듈이며 Express를 직접 가져야 합니다. Express가 기기가 아니라 HTTP 스팬은 그 루트 없이 명명됩니다.</p>
</blockquote>
<p>Nest 애플리케이션에서 추적을 얻는 가장 빠른 방법은 OpenTelemetry의 0 코드 계측입니다. API 및 자동 인슐린 번들을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @opentelemetry/api @opentelemetry/auto-instrumentations-node</code></pre>
<p>계측은 Nest 전에로드되고 라이브러리가 패치되므로 <code>main.ts</code>보다 <code>node</code> 명령줄에 갑니다. CommonJS 빌드의 경우:</p>
<pre data-lang="bash"><code>$ OTEL_SERVICE_NAME=orders-api \\
  OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318 \\
  node --require @opentelemetry/auto-instrumentations-node/register dist/main.js</code></pre>
<p>ES 모듈 빌드의 경우, OpenTelemetry의 loader Hook은 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ OTEL_SERVICE_NAME=orders-api \\
  OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318 \\
  node --experimental-loader=@opentelemetry/instrumentation/hook.mjs \\
  --import @opentelemetry/auto-instrumentations-node/register dist/main.js</code></pre>
<p>플랫폼이 프로세스를 시작하면 명령을 변경할 수 없습니다. <code>NODE_OPTIONS</code> 환경 변수에 동일한 플래그를 넣어.</p>
<p>스팬은 OTLP를 통해 구성을 종료합니다. 로컬에서 보면 Jaeger는 단일 컨테이너에서 실행되며 포트 4318에서 OTLP를 허용합니다.</p>
<pre data-lang="bash"><code>$ docker run --rm -p 16686:16686 -p 4318:4318 jaegertracing/jaeger</code></pre>
<p><code>http://localhost:16686</code>을 열고, 애플리케이션에 요청을 보내고, 추적은 설정된 서비스 이름 아래 나타납니다.</p>
<h2 id="configuring-the-sdk-in-code">SDK를 코드로 구성하는 설명입니다.</h2>
<p>내보내기업자, 샘플러 또는 장비를 선택하려면 <code>register</code> 항목 포인트 대신 자신의 파일에서 SDK를 시작합니다.</p>
<pre data-lang="bash"><code>$ npm i --save @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<pre data-lang='typescript title="instrumentation.ts"'><code>import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

export const otelSdk = new NodeSDK({
  serviceName: 'orders-api',
  traceExporter: new OTLPTraceExporter(),
  instrumentations: [getNodeAutoInstrumentations()],
});

otelSdk.start();</code></pre>
<p><code>OTLPTraceExporter</code>은 <code>OTEL_EXPORTER_OTLP_ENDPOINT</code>과 <code>http://localhost:4318</code>에 기본으로 종료점을 읽습니다. 다른 모든 것을 로드하기 전에, 0 코드 항목 포인트와 같은 방법:</p>
<pre data-lang="bash"><code># CommonJS
$ node --require ./dist/instrumentation.js dist/main.js

# ES modules
$ node --experimental-loader=@opentelemetry/instrumentation/hook.mjs \\
  --import ./dist/instrumentation.js dist/main.js</code></pre>
<p>CommonJS 빌드에서 <code>@nestjs/core</code> 및 <code>AppModule</code> 이전에 <code>main.ts</code>의 첫 번째 줄에 파일을 가져올 수 있습니다. ES 모듈 빌드에서, 그리고 Nest 12에 Express를 위해, 그것은 충분하지 않다, 로더 후크 명령줄에 등록해야.</p>
<p>SDK 내보내기은 일괄 처리에 있습니다. 애플리케이션이 중지 할 때 마지막 배치를 보내려면 <code>otelSdk.shutdown()</code>을 한 번 Nest가 종료 된 상태로 <code>onApplicationShutdown()</code> 후크에서 실행됩니다. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ shutdown hooks</a></p>
<h2 id="what-gets-recorded-for-nest">Nest에 대한 기록 된 것</h2>
<p>자동 인적 묶음 번들은 수신 및 HTTP 요청 (<code>fetch</code>), Express 및 <code>pg</code>, <code>mysql2</code>, <code>mongodb</code> 및 Mongoose와 같은 일반적인 데이터베이스 드라이버를 포함합니다. ORMs는 TypeORM, MikroORM, Drizzle과 같은 드라이버에 내장되어 있으며, 그 호스트를 통해 공연합니다.</p>
<p>Nest 자체는 뭉치의 부분 인 <code>@opentelemetry/instrumentation-nestjs-core</code>에 의해 덮습니다. 그것은 3개의 종류의 경간을 방출합니다:</p>
<table>
<thead>
<tr>
<th>Span 이름</th>
<th>타입</th>
<th>그것은 무엇을 덮는</th>
</tr>
</thead>
<tbody><tr>
<td><code>Create Nest App</code></td>
<td><code>app_creation</code></td>
<td><code>NestFactory.create()</code> 호출을 시작합니다.</td>
</tr>
<tr>
<td><code>&lt;ControllerName&gt;.&lt;memberName&gt;</code></td>
<td><code>request_context</code></td>
<td>Nest의 관점에서 전체 요청</td>
</tr>
<tr>
<td><code>&lt;memberName&gt;</code></td>
<td><code>handler</code></td>
<td>요청을 처리하는 컨트롤러 방법</td>
</tr>
</tbody></table>
<blockquote>
<p>쓰기의 시간에 경고, <code>@opentelemetry/instrumentation-nestjs-core</code>는 12의 밑에 <code>@nestjs/core</code> 버전을 지원합니다. NestJS 12 위에 세 개의 스팬이 기록되지 않으며 추적은 HTTP 및 데이터베이스 스팬이 포함되어 있습니다. 설치되는 릴리스의 지원된 버전을 확인 합니다.</p>
</blockquote>
<p>관제사에 경간 정지. 이 프로바이더는 - 서비스, 저장소 및 가드, 그리고 그것을 주위 관 - 자동적으로 추적되지 않습니다, 그래서 당신의 자신의 부호에서 보냈다 시간 1개의 undivided 경간으로 보여줍니다. Fastify 어댑터에서, 경로 레벨 스팬은 <code>@fastify/otel</code>에서 와서, Fastify 팀에 의해 유지, 이는 자동 인슐린 번들의 일부가 아닙니다.</p>
<h2 id="adding-your-own-spans">자신의 스팬을 추가</h2>
<p>프로바이더 내부를 보시려면 OpenTelemetry API와 함께 스팬을 만듭니다. <code>startActiveSpan()</code>은 데이터베이스 및 HTTP 스팬을 포함한 콜백 내부에서 실행되는 모든 부모를 만듭니다.</p>
<pre data-lang='typescript title="pricing.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { SpanStatusCode, trace } from '@opentelemetry/api';

const tracer = trace.getTracer('orders-api');

@Injectable()
export class PricingService {
  async quote(cart: Cart) {
    return tracer.startActiveSpan('PricingService.quote', async (span) =&gt; {
      try {
        span.setAttribute('cart.items', cart.items.length);
        return await this.calculate(cart);
      } catch (error) {
        span.recordException(error as Error);
        span.setStatus({ code: SpanStatusCode.ERROR });
        throw error;
      } finally {
        span.end();
      }
    });
  }
}</code></pre>
<p><code>finally</code> 블록이 무엇인지, 작업이 실패할 때, 모든 스팬이 종료되어야합니다. API 패키지는 SDK가 실행되지 않을 때도 가져올 수 있습니다. 하나가 없다면 호출은 아무것도하지 않습니다.</p>
<p>이것은 작업 NestJS Observe는 다음과 같습니다. SDK가 설치되어있는 모든 프로바이더 방법은 이미 스팬이며, 수동 API는 프로바이더 방법이 아닌 코드에만 필요합니다.</p>
`,
  en: `<p><a href="https://opentelemetry.io/" title="OpenTelemetry">OpenTelemetry</a> is the vendor-neutral standard for traces, metrics, and logs. You instrument an application once, send the data to any compatible backend - Jaeger, Grafana Tempo, or one of the many vendors that accept the OpenTelemetry protocol (OTLP) - and change backends later without touching application code.</p>
<p>For the Nest services in your system, whether that's all of your backend or part of it, you don't have to choose between it and <a href="#/observability/overview">NestJS Observe</a>: Observe works on its own, or beside the OpenTelemetry you already have, and services written in other languages share its traces through OpenTelemetry. This page shows what each records for a Nest application, how to <a href="#/observability/opentelemetry#running-beside-opentelemetry">run the two together</a>, and how to <a href="#/observability/opentelemetry#zero-code-setup">set OpenTelemetry up</a> in one.</p>
<h2 id="what-nestjs-observe-adds">What NestJS Observe adds</h2>
<p>OpenTelemetry instruments a Node.js application from the outside: it patches the HTTP server, the router, and the database driver as they load. It has no way to see the structure Nest builds in between, so a trace reads in the vocabulary of libraries. A slow <code>POST /orders</code> in an OpenTelemetry backend looks roughly like this on NestJS 11 (on NestJS 12, the two Nest spans are missing too):</p>
<pre data-lang="bash"><code>POST /orders                          1,812 ms
  OrdersController.create             1,806 ms
    create                            1,806 ms
      pg.query SELECT customers          11 ms
      POST api.stripe.com             1,747 ms</code></pre>
<p>NestJS Observe instruments the framework from the inside. Nest hands it every provider it creates, through the <code>instrument</code> option of <code>NestFactory.create()</code>, so every method call on a controller, service, repository, guard, interceptor, or pipe becomes a span named the way you named it. The same request in Observe:</p>
<pre data-lang="bash"><code>POST /orders                          1,812 ms
  AuthGuard.canActivate                   3 ms
  OrdersController.create             1,806 ms   self 1 ms
    OrdersService.create              1,805 ms   self 6 ms
      CustomersService.findById          12 ms
        SELECT customers                 11 ms
      PricingService.quote               38 ms
      PaymentsService.charge          1,749 ms
        POST api.stripe.com           1,747 ms</code></pre>
<p>Nobody wrote a span for <code>PricingService.quote</code>, and nobody had to guess in advance that it might matter. Because the tree is complete, Observe can compute the time each method spent on its own (self time) instead of leaving it to guesswork. With OpenTelemetry, getting the same tree means adding a span by hand to every method you care about - code that has to be written, kept up to date, and only ever covers what someone already suspected (see <a href="#/observability/opentelemetry#adding-your-own-spans">Adding your own spans</a>).</p>
<p>The difference continues past the request:</p>
<ul>
<li><strong>Nothing to run.</strong> An OpenTelemetry pipeline is an SDK, an exporter, usually a collector, and a backend to store, query, and alert on the data. Observe is one command, <code>npx @nestjs/observe link</code>, which installs the SDK, wires it into your application, and writes the API key into <code>.env</code>. There is no collector and no backend to operate.</li>
<li><strong>Nest's building blocks, recorded as what they are.</strong> Queue consumers, <code>@Cron()</code> handlers, GraphQL resolvers, microservice handlers, and WebSocket gateways are each recorded as their own kind of operation, and a BullMQ or Bull job shares a trace with the request that enqueued it.</li>
<li><strong>Kept in step with the framework.</strong> Observe is built and maintained by the Nest team, alongside Nest itself. OpenTelemetry's Nest instrumentation, by contrast, doesn't support NestJS 12 yet (see <a href="#/observability/opentelemetry#what-gets-recorded-for-nest">What gets recorded for Nest</a>).</li>
<li><strong>More than traces.</strong> Error monitoring with source context, queue wait times and retries, a per-class breakdown of where time goes, runtime profiling, and releases come with the same SDK, on every plan, free tier included.</li>
</ul>
<p>OpenTelemetry covers ground that Observe deliberately doesn't:</p>
<ul>
<li>It instruments NestJS on Node.js only. Services written in other languages share its traces through OpenTelemetry: with the <a href="#/observability/opentelemetry#running-beside-opentelemetry"><code>openTelemetry</code> option</a>, a Nest service joins the W3C traces they propagate in the <code>traceparent</code> header, and with <a href="#/observability/opentelemetry#exporting-spans-over-otlp">OTLP export</a> its spans land in the backend that holds theirs. Without the option, services are correlated through the <code>x-request-id</code> header (see <a href="#/observability/distributed-tracing">Distributed tracing</a>).</li>
<li>It's a hosted service, and it doesn't ingest OTLP: spans from an OpenTelemetry SDK don't appear in Observe. It can export its own spans to your OpenTelemetry backend over OTLP, beside what it sends to Observe (see <a href="#/observability/opentelemetry#exporting-spans-over-otlp">Exporting spans over OTLP</a>).</li>
<li>Its library instrumentation records a client wherever it's called. Observe instruments database drivers and HTTP clients that way, and other clients as providers: a Redis or Kafka client registered as one, as it almost always is in a Nest application, gets a span for each call, but a client created outside dependency injection isn't recorded.</li>
</ul>
<p>So the two fit together. OpenTelemetry is the foundation when vendor neutrality, keeping telemetry on your own infrastructure, or every service's spans in one backend is a requirement. NestJS Observe gives your Nest services the framework-level view: on its own, or <a href="#/observability/opentelemetry#running-beside-opentelemetry">beside OpenTelemetry</a>, in the same traces as the rest of your system.</p>
<p>For the full reasoning, see <a href="https://dev.to/nestjs/nestjs-and-opentelemetry-why-we-instrument-the-framework-instead-50i6">NestJS and OpenTelemetry: why we instrument the framework itself</a>.</p>
<h2 id="running-beside-opentelemetry">Running beside OpenTelemetry</h2>
<p>NestJS Observe can cover the Nest services in a system that otherwise runs OpenTelemetry, and it can run in a Nest application next to the OpenTelemetry SDK. For either, turn on the <code>openTelemetry</code> option:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  openTelemetry: true,
});</code></pre>
<p>With it on:</p>
<ul>
<li><strong>A request in a W3C trace keeps that trace's id.</strong> When a request arrives with a <code>traceparent</code> header - from a service instrumented with OpenTelemetry, in any language, or from a mesh or load balancer that traces - Observe reports it under that trace id, so it has the id the rest of the trace has in your OpenTelemetry backend. An <code>x-request-id</code> header is kept only when it names the same trace, which is what another service running Observe sends. An unrelated one, such as the id Envoy and Istio stamp on every request, gives way.</li>
<li><strong>Calls out of the service carry the trace on.</strong> Each outbound call sends a <code>traceparent</code> beside <code>x-request-id</code>, with the call's own span as the parent, and passes on the caller's <code>tracestate</code> and sampling decision, so the next service's spans nest under the call. This covers <code>fetch</code> and <code>undici</code> on every supported Node.js version, and clients built on <code>node:http</code> on Node.js 22.12 and later.</li>
<li><strong>An OpenTelemetry SDK in the same process sets the trace.</strong> Observe reports each request under the trace id of the span the SDK opened for it, including a request that starts a trace, and leaves <code>traceparent</code> on outbound calls to the SDK. A request then has one trace id in both tools, and every call carries exactly one <code>traceparent</code>. The SDK keeps recording its spans, and Observe adds the provider-level ones. If the SDK propagates B3 instead of W3C Trace Context, Observe follows its trace all the same, and adds a <code>traceparent</code> in that trace beside the B3 headers.</li>
<li><strong>Queue jobs and microservice messages stay in the request's trace in both tools.</strong> From <code>@nestjs/observe</code> 0.3.23, a BullMQ or Bull job added while a request is handled, and a message sent through a client registered with <code>ClientsModule</code> over a transport that carries the trace id (TCP and Redis on <code>@nestjs/microservices</code> 12.0.4 or later; NATS, Kafka, RabbitMQ, MQTT 5, and gRPC on 12.3.3 or later), carry the request's W3C trace context beside its trace id. A consumer instrumented with OpenTelemetry, in any language, continues the trace from it. In a Nest service that runs the OpenTelemetry SDK, Observe hands the context to the SDK, which has no instrumentation for BullMQ or for Nest's TCP and Redis transports: the SDK's spans in the job or the handler, and the <code>traceparent</code> on the calls they make, belong to the request's trace, as the job and the handler do in Observe. Where an instrumentation does carry the trace - BullMQ's own <a href="https://www.npmjs.com/package/bullmq-otel"><code>bullmq-otel</code></a> add-on, or the SDK's gRPC instrumentation - the job's or the handler's spans nest under the span it opens for them (with <code>bullmq-otel</code>, from <code>@nestjs/observe</code> 0.3.24).</li>
</ul>
<p>The trace id is shared. With <a href="#/observability/opentelemetry#exporting-spans-over-otlp">OTLP export</a> on, the Nest service's spans are too: your OpenTelemetry backend shows the whole trace, and Observe shows the Nest service's part. Without it, the backend shows the other services' part of a trace, and Observe the Nest service's. Observe writes a W3C trace id as a UUID, and either form works in Observe: <code>4bf92f3577b34da6a3ce929d0e0e4736</code> from Jaeger or Tempo finds the same trace as <code>4bf92f35-77b3-4da6-a3ce-929d0e0e4736</code>.</p>
<p>Without the option, Observe reads and sends <code>x-request-id</code> alone, and leaves any OpenTelemetry SDK in the process alone. Jobs and messages still stay in the trace in Observe: a BullMQ or Bull job added while a request is handled runs under that request's trace id, whether its worker runs in the same process or in another service, and so does a message sent over a microservice transport that carries the trace id on its own (<a href="#/observability/distributed-tracing">Distributed tracing</a> shows which transports do, from which version).</p>
<blockquote>
<p><strong>Hint</strong> The option works beside reporting to NestJS Observe. From <code>@nestjs/observe</code> 0.3.24, it's on from the moment the application starts, so a new instance's first requests stay in the traces around it; before 0.3.24, it turned on with the first batch the collector accepted. It stays on through outages and rate limits at the collector, so an outage at Observe doesn't split the traces running through your other services. It pauses, with a line in the log, only while the collector refuses the application's credentials or the SDK's worker is down. Requests handled in between are traced as with the option off. With <code>enabled: false</code>, or without credentials, it never turns on.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> NestJS Observe and the OpenTelemetry SDK both hook the database drivers. The combination is tested with <code>pg</code>; try it with the drivers you use in a staging environment before production.</p>
</blockquote>
<h2 id="exporting-spans-over-otlp">Exporting spans over OTLP</h2>
<p>From <code>@nestjs/observe</code> 0.3.23, with the <code>openTelemetry</code> option on, Observe can also export the spans it records to your OpenTelemetry backend over OTLP/HTTP - an OpenTelemetry Collector, Jaeger, Grafana Tempo, or any vendor that accepts OTLP. The Nest service's part of a trace, down to the provider methods, then sits in the same waterfall as the services around it. Point the <code>otlp</code> option at the backend's OTLP/HTTP endpoint:</p>
<pre data-lang="typescript"><code>ObserveModule.forRoot({
  // ...
  openTelemetry: true,
  otlp: {
    endpoint: 'http://localhost:4318',
  },
});</code></pre>
<p><code>otlp: true</code> reads the endpoint, headers, protocol, and service name from the standard <code>OTEL_EXPORTER_OTLP_*</code>, <code>OTEL_SERVICE_NAME</code>, and <code>OTEL_RESOURCE_ATTRIBUTES</code> variables instead; those variables never turn export on by themselves. The default encoding is <code>http/protobuf</code>, and <code>protocol: 'http/json'</code> switches to JSON. gRPC isn't supported, so point the endpoint at the backend's HTTP port, 4318 by convention.</p>
<p>Each request becomes a server span, under the caller's span when it arrived in a trace, and each queue job a consumer span. The controller, provider, and manual spans under it become internal spans, and database queries and outbound calls client spans; an outbound call's span is the parent of what the next service exports. Errors are recorded as the span's status and an <code>exception</code> event, redacted as they are for Observe. A request whose caller sampled its trace out isn't exported.</p>
<p>Export runs beside reporting to NestJS Observe, never instead of it, and every plan includes it:</p>
<ul>
<li><strong>Paid plans</strong> export every trace the SDK records, whatever Observe then keeps of its own copy.</li>
<li><strong>Free</strong> exports what Observe keeps. Once your applications send 30,000 events in one UTC day, or the month's allowance is used, most waterfalls are paused, and the requests and jobs behind them are exported without the spans under them. Server errors, failed jobs, and anything over 1 s keep their full traces. While the collector can't be reached, what Observe keeps can't be known, so Free's export pauses a few minutes into the outage and resumes with the next batch the collector accepts.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Export starts with the first batch the collector accepts, whose reply says what the application's plan includes, and the log says when it turns on. It pauses whenever the <code>openTelemetry</code> option does. Without the <code>openTelemetry</code> option, or without credentials, nothing is exported, and the SDK says why at startup.</p>
</blockquote>
<h2 id="zero-code-setup">Zero-code setup</h2>
<blockquote>
<p><strong>Hint</strong> Much of OpenTelemetry's Node.js documentation assumes the compiled application runs as CommonJS. Applications generated by <code>nest new</code> on Nest 12 are ES modules, which need an extra loader flag. Both variants are shown below. On Nest 12 a CommonJS build needs that flag too, because the <code>@nestjs/*</code> packages are ES modules and import Express themselves. Without it Express isn't instrumented and the HTTP span is named without its route.</p>
</blockquote>
<p>The quickest way to get traces out of a Nest application is OpenTelemetry's zero-code instrumentation. Install the API and the auto-instrumentations bundle:</p>
<pre data-lang="bash"><code>$ npm i --save @opentelemetry/api @opentelemetry/auto-instrumentations-node</code></pre>
<p>The instrumentation has to be loaded before Nest and the libraries it patches, so it goes on the <code>node</code> command line rather than into <code>main.ts</code>. For a CommonJS build:</p>
<pre data-lang="bash"><code>$ OTEL_SERVICE_NAME=orders-api \\
  OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318 \\
  node --require @opentelemetry/auto-instrumentations-node/register dist/main.js</code></pre>
<p>For an ES module build, OpenTelemetry's loader hook is required as well:</p>
<pre data-lang="bash"><code>$ OTEL_SERVICE_NAME=orders-api \\
  OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318 \\
  node --experimental-loader=@opentelemetry/instrumentation/hook.mjs \\
  --import @opentelemetry/auto-instrumentations-node/register dist/main.js</code></pre>
<p>If your platform starts the process for you and you can't change the command, put the same flags in the <code>NODE_OPTIONS</code> environment variable.</p>
<p>Spans are sent over OTLP to the endpoint you configure. To look at them locally, Jaeger runs in a single container and accepts OTLP on port 4318:</p>
<pre data-lang="bash"><code>$ docker run --rm -p 16686:16686 -p 4318:4318 jaegertracing/jaeger</code></pre>
<p>Open <code>http://localhost:16686</code>, send a request to your application, and the trace appears under the service name you set.</p>
<h2 id="configuring-the-sdk-in-code">Configuring the SDK in code</h2>
<p>To choose the exporter, sampler, or instrumentations yourself, start the SDK from a file of your own instead of the <code>register</code> entry point:</p>
<pre data-lang="bash"><code>$ npm i --save @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<pre data-lang='typescript title="instrumentation.ts"'><code>import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

export const otelSdk = new NodeSDK({
  serviceName: 'orders-api',
  traceExporter: new OTLPTraceExporter(),
  instrumentations: [getNodeAutoInstrumentations()],
});

otelSdk.start();</code></pre>
<p><code>OTLPTraceExporter</code> reads its endpoint from <code>OTEL_EXPORTER_OTLP_ENDPOINT</code> and defaults to <code>http://localhost:4318</code>. Load the file before anything else, the same way as the zero-code entry point:</p>
<pre data-lang="bash"><code># CommonJS
$ node --require ./dist/instrumentation.js dist/main.js

# ES modules
$ node --experimental-loader=@opentelemetry/instrumentation/hook.mjs \\
  --import ./dist/instrumentation.js dist/main.js</code></pre>
<p>In a CommonJS build you can instead import the file on the very first line of <code>main.ts</code>, before <code>@nestjs/core</code> and your <code>AppModule</code>. In an ES module build, and for Express on Nest 12, that isn't enough, because the loader hook has to be registered on the command line.</p>
<p>The SDK exports spans in batches. To send the last batch when the application stops, call <code>otelSdk.shutdown()</code> once Nest has finished shutting down, for example from an <code>onApplicationShutdown()</code> hook with <a href="#/fundamentals/lifecycle-events#application-shutdown">shutdown hooks</a> enabled.</p>
<h2 id="what-gets-recorded-for-nest">What gets recorded for Nest</h2>
<p>The auto-instrumentations bundle records incoming and outgoing HTTP requests (including <code>fetch</code>), Express, and the common database drivers such as <code>pg</code>, <code>mysql2</code>, <code>mongodb</code>, and Mongoose. ORMs built on those drivers, such as TypeORM, MikroORM, and Drizzle, show up through the queries they run.</p>
<p>Nest itself is covered by <code>@opentelemetry/instrumentation-nestjs-core</code>, which is part of the bundle. It emits three kinds of span:</p>
<table>
<thead>
<tr>
<th>Span name</th>
<th>Type</th>
<th>What it covers</th>
</tr>
</thead>
<tbody><tr>
<td><code>Create Nest App</code></td>
<td><code>app_creation</code></td>
<td>The <code>NestFactory.create()</code> call at startup</td>
</tr>
<tr>
<td><code>&lt;ControllerName&gt;.&lt;memberName&gt;</code></td>
<td><code>request_context</code></td>
<td>The whole request, from Nest's point of view</td>
</tr>
<tr>
<td><code>&lt;memberName&gt;</code></td>
<td><code>handler</code></td>
<td>The controller method that handled the request</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Warning</strong> At the time of writing, <code>@opentelemetry/instrumentation-nestjs-core</code> supports <code>@nestjs/core</code> versions below 12. On NestJS 12 the three spans above aren't recorded, and a trace contains the HTTP and database spans only. Check the package's supported versions for the release you install.</p>
</blockquote>
<p>The spans stop at the controller. The providers it calls - services, repositories, and the guards, interceptors, and pipes around it - are not traced automatically, so the time spent in your own code shows up as one undivided span. On the Fastify adapter, route-level spans come from <code>@fastify/otel</code>, maintained by the Fastify team, which isn't part of the auto-instrumentations bundle.</p>
<h2 id="adding-your-own-spans">Adding your own spans</h2>
<p>To see inside your providers, create spans with the OpenTelemetry API. <code>startActiveSpan()</code> makes the new span the parent of everything that runs inside the callback, including database and HTTP spans:</p>
<pre data-lang='typescript title="pricing.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { SpanStatusCode, trace } from '@opentelemetry/api';

const tracer = trace.getTracer('orders-api');

@Injectable()
export class PricingService {
  async quote(cart: Cart) {
    return tracer.startActiveSpan('PricingService.quote', async (span) =&gt; {
      try {
        span.setAttribute('cart.items', cart.items.length);
        return await this.calculate(cart);
      } catch (error) {
        span.recordException(error as Error);
        span.setStatus({ code: SpanStatusCode.ERROR });
        throw error;
      } finally {
        span.end();
      }
    });
  }
}</code></pre>
<p>Every span you start must be ended, including when the work fails, which is what the <code>finally</code> block is for. The API package is safe to import even when no SDK is running: without one, the calls do nothing.</p>
<p>This is the work NestJS Observe does for you: with its SDK installed, every provider method is already a span, and the manual API is only needed for code that isn't a provider method.</p>
`
})
