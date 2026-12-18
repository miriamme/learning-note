registerDocument("/observability/choosing-an-apm", {
  ko: `<p>모든 NestJS 애플리케이션에 대한 단일 최고의 APM이 없습니다. 올바른 것은 시스템의 얼마나 많은에 달려 있습니다 Nest, 이미 실행되고, 애플리케이션에 따라 볼 필요가있는 것은 자체. 이 장은 도구 사람들이 측면에 도달합니다 - <a href="#/observability/overview">NestJS Observe</a>, OpenTelemetry, Sentry, Datadog, New Relic 및 Elastic APM - Nest 애플리케이션에서 각 한 가지 요구 사항, 거기에 한 Nest를 볼 수있는 것은, 각 사람이 오른쪽 전화 때.</p>
<h2 id="the-short-answer">짧은 대답</h2>
<ul>
<li>NestJS는 시스템의 NestJS 서비스를 위한 Observe를 통해, 그 중 모든 백엔드 또는 일부인지 여부, 그리고 그 호출 웹 frontends: 자신의 어휘 (<code>OrdersService.create</code>, not <code>express.middleware</code>)에 추적하여 페이지에서 Nest 요청으로, 모든 배치에 대한 베라텍스, 그리고 마이크로 초에서 측정된 오버헤드, 다른 언어로 작성된 서비스의 추적에 참여했습니다.</li>
<li>openTelemetry for the services that aren't Nest, 또는 당신이 원한 모든 서비스, Nest 하나 포함.</li>
<li>모바일 앱의 오류가 발생하거나 여러 언어로 백엔드를 전송하면 주요 관심사이며 세션 재생을 원합니다.</li>
<li>Datadog 또는 새로운 Relic 당신은 여러 언어와 실제 인프라에 대한 하나의 플랫폼을 원하고, 그것을 실행하는 사람들이있다.</li>
<li><strong>Elastic APM</strong>을 이미 실행한 경우 Elastic Stack 또는 데이터를 관리할 수 있는 인프라에 머물러 있습니다.</li>
</ul>
<p>그들은 독점적이지 않습니다 : NestJS Observe는 자체 또는 OpenTelemetry 또는 platform APM 외에 이미 (하나를 사용하여 참조). <a href="#/observability/choosing-an-apm#using-more-than-one">↗ Using more than one</a></p>
<blockquote>
<p><strong>Hint</strong> Trying NestJS 자신의 애플리케이션에 대한 관찰은 약 분 소요됩니다 : 프로젝트에서 <code>npx @nestjs/observe link</code>을 실행하고 코드를 인쇄합니다. 무료 플랜은 결제 세부 사항이 필요 없으며 실시간 데모는 모든 로그인 없이 바쁜 서비스 데이터에 대시보드를 보여줍니다. <a href="https://www.observe-demo.nestjs.com/dashboard?ref=docs-choosing-an-apm">↗ live demo</a></p>
</blockquote>
<h2 id="what-every-apm-needs-from-a-nest-application">APM은 어떤 종류의 Nest 애플리케이션을 사용해야 합니다.</h2>
<p>대부분의 APM 에이전트는 libraries를 로드하여 작동합니다. HTTP 서버, 라우터, 데이터베이스 드라이버. 따라서 에이전트는 애플리케이션 가져 오기 전에 시작해야, Nest 애플리케이션에서 <code>@nestjs/core</code> 및 <code>AppModule</code> 전에 의미.</p>
<p>거기에 얻을 수있는 두 가지 방법이 있습니다 : <code>node</code> 명령 (<code>--require</code> for CommonJS, <code>--import</code> plus a loader hook for ES 모듈) 또는 <code>main.ts</code>의 첫 번째 줄에 가져온 계측 파일. Nest 단위 안쪽에서 대리인을 시작하십시오 fragile: 그 때 Nest 및 도서관의 몇몇은 대리인 헝겊 조각이 이미 적재될지도 모르고, 첫번째로 강제로 옮기는 무엇이든. 아래 모든 프로바이더는 문서의 동일한 것을 말한다 : 먼저 시작.</p>
<p>모듈 형식은 사용 된 것보다 더 많은 것을 나타냅니다. 최대 11, <code>nest new</code>은 CommonJS 프로젝트를 생성했습니다. Nest 12의 <code>nest new</code>은 ES 모듈을 생성하고 대부분의 에이전트 ES 모듈은 여분의 로더 플래그를 의미하며 때로는 몇 가지 라이브러리가 사용됩니다. 두 명령줄은 공급업체가 그(것)들을 문서로 여기는 아래에서 주어집니다.</p>
<h2 id="nestjs-observe">NestJS Observe</h2>
<p>NestJS Observe는 NestJS 팀에 의해 특별히 Nest를 위해 건설된 관측성 플랫폼입니다. 프로젝트에서 실행되는 한 명령은, 그것을 위로 놓습니다:</p>
<pre data-lang="bash"><code>$ npx @nestjs/observe link</code></pre>
<p>대시보드에 approve가 있는 코드를 인쇄합니다 (당신은 필요로 하는 경우에 첫째로 위탁), 그 후에 <code>@nestjs/observe</code>를 설치하고, 당신의 루트 단위에 있는 <code>ObserveModule</code>를 등록하고, <code>NestFactory.create()</code>에 <code>instrument</code> 선택권을 통과하고, <code>.env</code>로 API 열쇠를 쓰십시오. 손으로 그것을 두는 것은 동일한 3개의 편집입니다 - 맨끝에서 연결하고 <a href="#/observability/sdk#quick-start">빠른 시작</a>을 보십시오. 이전 버전 플래그가 없습니다. Nest는 <code>instrument</code> Hook을 통해 생성되는 모든 프로바이더를 손에 넣지 않고 자체 클래스는 로드 주문에 따라 달라지므로, 설정은 CommonJS 및 ES 모듈과 동일합니다. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></p>
<p>Nest의 볼 수 있습니다 : 모든 프로바이더. 각 방법은 관제사, 서비스, 저장소, 감시, 상호ceptor 또는 관에 요구 도중, 일 또는 메시지가 그것이라고 지명한 방법이라고 지명된 경간이 됩니다, 그래서 <code>PricingService.quote</code>는 어떤 몸도 추가하지 않고 추적에서 입니다. 소비자, <code>@Cron()</code> 핸들러, GraphQL 결의자 및 WebSocket 게이트웨이는 그들이 무엇인지 기록하고, BullMQ 또는 Bull 작업은 그것을 만족시키는 요청으로 추적을 공유합니다. <code>pg</code>, <code>mysql2</code>, <code>mssql</code> 및 <code>mongodb</code> (SO TypeORM, Drizzle, MikroORM, Mongoose 및 Prisma의 <code>pg</code> 및 SQL Server 어댑터) 및 아웃바운드 HTTP 통화를 통해 쿼리를 수행 할 수 있습니다.</p>
<p>그와는 무엇이: per-method telemetry는 대쉬보드의 나머지가 읽는 것, 그래서 SDK를 넘어 다음의 필요 설정의 아무도:</p>
<ul>
<li>모든 배포에 대한 verdict, 각 계획: 서버 오류 장미 여부, 과 오류 그룹은 첫 번째 릴리스에서 본, 조용한 갔다 경로, 쿼리, 아웃 바운드 통화 및 새로운 방법, 사라, 또는 더 자주 호출. 새로운 N+1는 요청 당 44× 더 자주, 일반적으로 그것을 이동하기 전에 p95로 더 많은 문으로 읽습니다. 릴리스와 그들의 verdicts를 참조하십시오. <a href="#/observability/dashboard#releases-and-their-verdicts">↗ Releases and their verdicts</a></li>
<li>"이 릴리스가 수정되었습니까?" 문제가 발생 한 오류에 대한 오류가 발생했습니다. 그 릴리스의 자체 요청을 경로에 오류가 실패했습니다. 고정 또는 고정 된 응답이 한 번에 충분한 트래픽이 알려줍니다. 문제 보기 <a href="#/observability/dashboard#issues">↗ Issues</a></li>
<li>코딩 에이전트에 실패: 한 번 클릭 실패 요청 또는 자기 유지 프롬프트로 느린 작업을 전환, 그리고 지불 계획에 <a href="#/observability/mcp-server">MCP 서버</a> 에이전트 쿼리를 할 수 있도록 에이전트가 자신의 배포판을 판단.</li>
<li>설정할 수 없는 경고: 오류 관찰이 나타나지 않은 경우 이메일, 그리고, 그 오류율이 비정상적 또는 무료을 포함한 모든 계획에 조용히 전환할 때, 그 코드가 실행되는 애플리케이션에 대한.</li>
<li><strong>Little overhead</strong>: 전형적인 endpoint의 미디어 대기 시간에서 밀리 초의 약 10. 제 3자 벤치 마크가 다른 에이전트를 측정하는 방법을 수행했습니다. 1 회 통화 엔드 포인트 및 20 μs에 요청에 따라 7 μs를 Sentry, 130 μs for Datadog, OpenTelemetry (소스 및 동굴 용 <a href="#/observability/overview#performance-overhead">성능 오버 헤드</a> 참조)에 대한 200 μs 및 31-77 μs에 대한 요청에 따라 XNUMX μs의 XNUMX μs입니다.</li>
</ul>
<figure><img alt="A trace in NestJS Observe, with every provider method as a span" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/traces.webp"/></figure>
<p>웹 프론트엔드: 브라우저 SDK, <code>@nestjs/observe-browser</code>, 웹 비틀즈와 페이지 조회, 소스 맵을 통해 해결된 JavaScript 오류 및 API로 페이지의 호출. 그 호출은 페이지보기의 추적 ID를 수행, 그래서 페이지와 Nest 요청 그것은 하나의 추적, 각 프로바이더 방법 아래로. Angular, React, Next.js 및 Vue에 대한 어댑터가 있습니다. Frontend 모니터링을 참조하십시오. <a href="https://www.observe.nestjs.com/documentation/frontend?ref=docs-choosing-an-apm">↗ Frontend monitoring</a></p>
<p>나머지보다 좁아지는 곳: 백엔드에 Node.js에서만 NestJS를 사용합니다. 다른 언어의 서비스는 OpenTelemetry (하나를 사용하여 참조)을 통해 추적을 공유하지만, Observe가 OTLP를 사용하지 않기 때문에, 그들의 span은 OpenTelemetry 백엔드에 머물. 프론트엔드에서는 웹페이지를 다룹니다. 모바일 SDK와 세션 재생이 없습니다. 호스팅만 되며 각 Node.js 프로세스의 자체 실행 시간보다 인프라를 모니터링하지 않습니다. 드라이버 레벨 쿼리 세부 사항 <code>pg</code>, <code>mysql2</code>, <code>mssql</code> 및 <code>mongodb</code> 커버; Redis 및 Kafka 클라이언트는 Nest 프로바이더 (일반 설정)로 등록 될 때 경간으로 표시, 클라우드 SDK 호출은 HTTP 요청으로 보여줍니다. <code>@nestjs/core</code> 11.1.4 이상과 Node.js 20.19 이상, Express, Fastify 또는 Node 어댑터에 필요합니다. <a href="#/observability/choosing-an-apm#using-more-than-one">↗ Using more than one</a></p>
<p>NestJS 서비스에 대해 궁금하시거나, 모든 백엔드 또는 그 중 일부를 선택하면, 본인의 클래스가 느리거나 마지막 배포가 변경되는 질문이 있을 때에 질문을 보관할 수 있습니다. 결제 세부 사항이 없는 무료 플랜을 시작하거나, 실시간 데모를 열어서 가입 없이 바쁜 서비스 데이터에 대시보드를 볼 수 있습니다. <a href="https://www.observe.nestjs.com/?ref=docs-choosing-an-apm">↗ Start on the Free plan</a> <a href="https://www.observe-demo.nestjs.com/dashboard?ref=docs-choosing-an-apm">↗ live demo</a></p>
<h2 id="opentelemetry">OpenTelemetry</h2>
<p><a href="https://opentelemetry.io/">OpenTelemetry</a>는 프로바이더 중립 표준입니다 : 일단 기기를 보내고 추적, 메트릭을 보내고 OTLP를 수락하는 모든 백엔드에 로그인 - Jaeger, Grafana Tempo, 또는 그 중 많은 프로바이더 중 하나, Datadog, 새로운 리크 및 탄력. Nest 애플리케이션에서 설정은 OpenTelemetry → Zero-code 설정에서 덮여있다. <a href="#/observability/opentelemetry#zero-code-setup">↗ OpenTelemetry → Zero-code setup</a></p>
<p>Nest: HTTP 서버, 라우터, 아웃바운드 통화 및 다양한 드라이버를 통해 Node.js 자동 인스trumentations를 통해 볼 수 있습니다. 그것의 Nest 계측, <code>@opentelemetry/instrumentation-nestjs-core</code>, NestJS 11 및 이전에 걸쳐 세 가지 종류의 추가 - 애플리케이션 생성, <code>Controller.method</code>라는 요청 컨텍스트, 그리고 라우트 핸들러 - 그리고 프로바이더의 언젠가에 대한 아무것도. 현재 릴리스 (0.71.0)는 11 미만 <code>@nestjs/core</code>를 지원하므로 NestJS 12에서 Nest 스팬을 전혀 추가합니다.</p>
<p>은 Nest가 아닌 서비스에 대해 선택하면 (그리고 변경) 을 선택하거나 데이터를 실행하는 인프라에 머물 필요가있을 때. 둘 다를 가진 체계에서는, NestJS Observe는 그것의 추적에 가입하고 동일한 후원에 Nest 서비스의 경간을 내보내기할 수 있습니다.</p>
<h2 id="sentry">Sentry</h2>
<p>Sentry는 성능이 내장된 오류 추적기입니다. 그것은 공식 Nest SDK가 있습니다.</p>
<pre data-lang='typescript title="instrument.ts"'><code>import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});</code></pre>
<pre data-lang='typescript title="main.ts"'><code>// This import comes before everything else
import './instrument.js';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';</code></pre>
<p>그런 다음 <code>@sentry/nestjs/setup</code>에서 루트 모듈의 가져 오기로 <code>SentryModule.forRoot()</code>을 추가하고 이미 캐치 전체 예외 필터를 가지고 있지 않은 경우 <code>SentryGlobalFilter</code>을 <code>APP_FILTER</code>로 등록하십시오.</p>
<p>Nest의 볼 수 있습니다 : 일반적인 대리인의 이상. Sentry의 SDK는 Nest의 요청 파이프라인에 대한 스팬을 만듭니다. 중간웨어, 가드, 파이프, 인터셉터, 필터 및 라우트 핸들러, <code>@Injectable()</code>이 HTTP 및 일반 데이터베이스 드라이버의 상단에 있습니다. 귀하의 서비스 층은 여전히 악기에 있습니다.</p>
<p>오류가 모바일 앱이나 여러 언어로 백엔드의 주요 우려가 있을 때, 세션 재생을 원할 때도 선택해 주세요. 센트리는 자체 호스팅이 가능합니다.</p>
<h2 id="datadog">Datadog</h2>
<p>Datadog의 추적기, <code>dd-trace</code>, 추적을 데이터도그 에이전트에 보내면 애플리케이션에 다음을 실행합니다.</p>
<pre data-lang="bash"><code>$ npm i dd-trace
$ DD_SERVICE=orders-api DD_ENV=production node --require dd-trace/init dist/main.js</code></pre>
<p>Node.js 20.6 이상 ES 모듈을 위해, 한 번의 짧게 떼어 져 있습니다.</p>
<pre data-lang="bash"><code>$ node --import dd-trace/initialize.mjs dist/main.js</code></pre>
<p>Nest: NestJS는 Datadog의 Node.js 추적기 목록 중 하나가 아닙니다. 문서는 주문 항목 포인트와 프레임워크로 언급하며, 이는 로드 주문이 아니라, 계측이 아닙니다. Express 또는 Fastify, 아웃바운드 통화, 다양한 드라이버, BullMQ (5.66 및 최대)를 지원 라이브러리로 제공합니다. 커뮤니티 패키지, <code>nestjs-ddtrace</code>, Datadog 스팬의 컨트롤러 및 프로바이더를 포장 할 수 있습니다.</p>
<p>애플리케이션에 대한 자세한 내용은, 1개 이상의 언어 및 실제 인프라를 살펴보십시오.</p>
<h2 id="new-relic">새로운 리플</h2>
<p>새로운 Relic의 Node.js 에이전트는 새로운 Relic에 곧 보고, APM에 실행할 수 없는 수집가:</p>
<pre data-lang="bash"><code>$ npm i newrelic
$ NEW_RELIC_APP_NAME=orders-api NEW_RELIC_LICENSE_KEY=... node -r newrelic dist/main.js</code></pre>
<p>ES 모듈의 경우, 새로운 Relic 문서는 사전 로드와 함께 로드를 문서화하고 <code>newrelic.js</code> 구성 파일은 <code>newrelic.cjs</code>가 될 수 있습니다.</p>
<pre data-lang="bash"><code>$ node --import newrelic/esm-loader.mjs -r newrelic dist/main.js</code></pre>
<p>Nest: <code>@nestjs/core</code>은 새로운 Relic의 악기 모듈 목록 (버전 10 이상)에 있으며, Nest 노선이 끝난 후 거래 이름을 지정합니다. Express 또는 Fastify, 아웃바운드 HTTP 및 <code>pg</code>, <code>mysql2</code>, <code>mongodb</code>, <code>ioredis</code> 및 Prisma (<code>@prisma/client</code> 5 및 업)를 포함한 드라이버를 얻는 것. BullMQ와 Bull는 목록에서 아니며, 자신의 프로바이더는 추가하지 않는 한 경간이 아닙니다. 현재 에이전트는 Node.js 22.16 이상이어야 합니다.</p>
<p>전체 플랫폼을 원할 때 선택 - APM, 인프라, 로그, 브라우저 - Node.js와 여러 언어 중 하나로.</p>
<h2 id="elastic-apm">Elastic APM</h2>
<p>Elastic APM Node.js 에이전트는 APM Server에 추적을 보내고 Elasticsearch에 Kibana가 보여줍니다.</p>
<pre data-lang="bash"><code>$ npm i elastic-apm-node
$ ELASTIC_APM_SERVICE_NAME=orders-api \\
  ELASTIC_APM_SERVER_URL=https://apm.example.com:8200 \\
  ELASTIC_APM_SECRET_TOKEN=... \\
  node -r elastic-apm-node/start.js dist/main.js</code></pre>
<p>ES 모듈의 경우 에이전트의 지원은 완전하고 실험적인 것과 같이 자체 문서에 설명됩니다. 부하를 추가하면, 여전히 에이전트를 별도로 시작하며, 모듈 (<code>http</code>, Express, Fastify, <code>pg</code>, <code>ioredis</code> 및 몇 가지 다른 사람)의 하위 세트는 계측됩니다.</p>
<pre data-lang="bash"><code>$ node -r elastic-apm-node/start.js --experimental-loader=elastic-apm-node/loader.mjs dist/main.js</code></pre>
<p>NestJS의 어떤 모습은 지원되는 프레임워크의 에이전트 목록에서는 안되지 않습니다. 서버의 밑면을 계기로, 그래서 트랜잭션은 경로가 이름을 따서 명명되고 <code>pg</code>, <code>mysql2</code>, <code>mongodb</code> 및 <code>ioredis</code>를 통해 쿼리를 기록합니다. 컨트롤러, 서비스 및 저장소는 에이전트의 API와 함께 추가하지 않는 한, 그리고 BullMQ 및 Bull aren't 목록. Elastic의 자체 문서는 이제 EDOT, Node.js의 <a href="#/observability/choosing-an-apm#opentelemetry">OpenTelemetry</a> 배포를 제안하며, OpenTelemetry가 무엇인지 알 수 있습니다.</p>
<p>Elastic Stack을 이미 실행할 때, 또는 데이터를 관리할 때 인프라에 머물러야 합니다.</p>
<h2 id="side-by-side">측에 의하여</h2>
<table>
<thead>
<tr>
<th></th>
<th>NestJS Observe</th>
<th>Sentry</th>
<th>Datadog</th>
<th>새로운 리플</th>
<th>Elastic APM</th>
</tr>
</thead>
<tbody><tr>
<td>설정</td>
<td><code>npx @nestjs/observe link</code> 또는 하나의 모듈과 하나의 옵션</td>
<td>계기 파일은 첫째로, 단위, 여과기 가져오기했습니다</td>
<td><code>--require dd-trace/init</code>, Datadog Agent와</td>
<td><code>-r newrelic</code> 및 라이센스 키</td>
<td><code>-r elastic-apm-node/start.js</code>, APM Server 및 Elasticsearch</td>
</tr>
<tr>
<td>ES 모듈 (기본값 12의)</td>
<td>동일한 설정</td>
<td>Sentry의 문서들</td>
<td><code>--import dd-trace/initialize.mjs</code></td>
<td><code>--import newrelic/esm-loader.mjs -r newrelic</code></td>
<td>실험적인 로더, 모듈의 하위 세트</td>
</tr>
<tr>
<td>Nest 자체를 인식합니다.</td>
<td>그것을 위해 내장</td>
<td>파이프 스팬 (가드, 파이프, 인터셉터, 필터, 핸들러)</td>
<td>나열되지 않습니다.</td>
<td><code>@nestjs/core</code> 10 + 나열된</td>
<td>나열되지 않습니다.</td>
</tr>
<tr>
<td>당신의 자신의 프로바이더는 경간으로, 자동적으로</td>
<td>예</td>
<td>아니요</td>
<td>커뮤니티 패키지 (<code>nestjs-ddtrace</code>)</td>
<td>아니요</td>
<td>아니요</td>
</tr>
<tr>
<td>BullMQ 일자리</td>
<td>예를 설명합니다. enqueuing 요청에 연결됩니다.</td>
<td>설정에 대한 확인</td>
<td>지원 (5.66+)</td>
<td>나열되지 않습니다.</td>
<td>나열되지 않습니다.</td>
</tr>
<tr>
<td>앱 옆에 실행하는 것이 뭔가</td>
<td>아무것도</td>
<td>아무것도 설명합니다 (또는 자체 호스트).</td>
<td>Datadog Agent</td>
<td>아무것도</td>
<td>APM Server, Elasticsearch, Kibana (또는 Elastic Cloud)</td>
</tr>
<tr>
<td>Self-hostable</td>
<td>아니요</td>
<td>예</td>
<td>아니요</td>
<td>아니요</td>
<td>예</td>
</tr>
<tr>
<td>한국어 (Korean)</td>
<td>NestJS; 다른 언어는 OpenTelemetry를 통해 추적을 공유</td>
<td>많은</td>
<td>많은</td>
<td>많은</td>
<td>많은</td>
</tr>
<tr>
<td>웹 프론트엔드</td>
<td>브라우저 SDK, 페이지의 한 흔적을 Nest로</td>
<td>세션 재생과 함께 예</td>
<td>예</td>
<td>예</td>
<td>예 (RUM 에이전트)</td>
</tr>
<tr>
<td>인프라 모니터링</td>
<td>아니요</td>
<td>아니요</td>
<td>예</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td>요청당 오버 헤드를 설명합니다 (third-party method).</td>
<td>7-20 μs</td>
<td>45 μs</td>
<td>130 μs</td>
<td>200 μs</td>
<td>측정하지 않습니다.</td>
</tr>
</tbody></table>
<p>가격의 인용 : per-host, per-seat, per-gigabyte 및 per-event 모델은 청결하게 변환하지 않으며 변경 사항이 변경됩니다. 결정하기 전에 각에 자신의 트래픽을 가격. NestJS Observe의 계획은 <a href="#/observability/overview#subscribing">Subscribing</a>에 따라 나열됩니다. 오버 헤드 행은 다른 기계에, 가까운 빈번한 엔드포인트에 제 3 자 벤치 마크에서 작동하므로 순위보다는 방향으로 읽습니다 (공연 오버 헤드 참조). <a href="#/observability/overview#performance-overhead">↗ Performance overhead</a></p>
<h2 id="how-to-choose">선택하는 방법</h2>
<ul>
<li><strong>Already 달리는 탄력 있는, Datadog 또는 다른 서비스를 위한 새로운 Relic?</strong> Nest 애플리케이션을 추가하고, 당신이 라우터와 드라이버를 볼 수 있다는 것을 알고, 당신의 프로바이더가 아닙니다. 그 충분하지 않다면 NestJS Observe는 응용층에 다음을 배치 할 수 있습니다.</li>
<li>모바일 앱이나 여러 언어의 오류에 대해 주로 걱정하거나 세션 재생을 원하십니까? Sentry.</li>
<li>NestAPI를 호출하는 웹 프론트엔드이며, 페이지에서 프로바이더 메소드로 한 흔적을 원하십니까? NestJS Observe는 브라우저 SDK를 프런트엔드에 호출합니다.</li>
<li><strong>하나의 추적을 공유해야 하는 요청 경로의 여러 언어?</strong> NestJS는 <code>openTelemetry</code>과 <code>otlp</code>로, NestJS는 동일한 추적에 참여하고 각 프로바이더 방법, 전체 추적을 보여주는 OpenTelemetry 백엔드에 따라 동일한 추적을 내보내기하는 서비스에 대한 OpenTelemetry를 설정합니다. APM 플랫폼은 모든 서비스를 하나의 제품에 포함하지만, Nest 서비스의 라우터와 드라이버를 참조, 그들의 프로바이더가 아닙니다.</li>
<li>데이터는 자신의 인프라에 머물 필요가 있습니까? 탄력적이고 자율 호스팅 된 센트리 또는 OpenTelemetry를 사용하여 실행합니다.</li>
<li><strong>NestJS는 오늘 추적하지 않고 아무도 그것을 설정하기 위해 주가 없었다?</strong> 그 경우 NestJS Observe는 다음과 같이 제작되었습니다. 위의 설정은 전체 설정이며, 첫 번째 배포의 베라딕트를 볼 수 있습니다. 현재 위치 <a href="https://www.observe.nestjs.com/?ref=docs-choosing-an-apm">↗ Start here</a></li>
</ul>
<h2 id="using-more-than-one">하나 이상의 사용 설명.</h2>
<ul>
<li>NestJS Observe 외에 OpenTelemetry: SDK의 <code>openTelemetry</code> 옵션, Nest 서비스 읽기 및 W3C <code>traceparent</code>를 보내고 다른 서비스 공유를 추적하고 <code>otlp</code>로 내보내기도 여러분의 오픈텔레메틱 백엔드에 각각 제공된 방법 - 아래에서 각 프로바이더 방법 -. OpenTelemetry 외에 실행을 참조하십시오. <a href="#/observability/opentelemetry#running-beside-opentelemetry">↗ Running beside OpenTelemetry</a></li>
<li>NestJS는 Datadog 또는 New Relic 옆에 관찰합니다. 인프라 및 기타 서비스에 대한 플랫폼을 유지하고 <code>openTelemetry</code>을 켜고 플랫폼의 OTLP 엔드 포인트에서 <code>otlp</code>를 포인트로 설정하므로 Nest 서비스 프로바이더는 추적에 착륙합니다.</li>
<li>NestJS Observe는 Sentry 옆에 있습니다. NestJS Observe가 커버하지 않는 것을 위해 Sentry를 유지하십시오. 모바일 앱, 세션 재생, 다른 언어로 백엔드 - NestJS Observe를 Nest 백엔드에 추가하십시오.</li>
</ul>
`,
  en: `<p>There's no single best APM for every NestJS application: the right one depends on how much of your system is Nest, what you already run, and what you need to see besides the application itself. This chapter puts the tools people reach for side by side - <a href="#/observability/overview">NestJS Observe</a>, OpenTelemetry, Sentry, Datadog, New Relic and Elastic APM - with the setup each one needs in a Nest application, what it can see of Nest once it's there, and when each one is the right call.</p>
<h2 id="the-short-answer">The short answer</h2>
<ul>
<li><strong>NestJS Observe</strong> for the NestJS services in your system, whether that's all of your backend or part of it, and the web frontends that call them: traces in your own vocabulary (<code>OrdersService.create</code>, not <code>express.middleware</code>) without running anything, from a page into the Nest requests it caused, a verdict on every deploy, and overhead measured in microseconds, joined through OpenTelemetry to the traces of services written in other languages.</li>
<li><strong>OpenTelemetry</strong> for the services that aren't Nest, or if you want one vendor-neutral standard across every service, Nest ones included.</li>
<li><strong>Sentry</strong> if errors across mobile apps, or backends in several languages, are the main concern, or you want session replay.</li>
<li><strong>Datadog or New Relic</strong> if you want one platform for several languages and real infrastructure, and have the people to run it.</li>
<li><strong>Elastic APM</strong> if you already run the Elastic Stack, or the data has to stay on infrastructure you control.</li>
</ul>
<p>They aren't exclusive: NestJS Observe works on its own, or beside the OpenTelemetry or platform APM you already have (see <a href="#/observability/choosing-an-apm#using-more-than-one">Using more than one</a>).</p>
<blockquote>
<p><strong>Hint</strong> Trying NestJS Observe on your own application takes about a minute: run <code>npx @nestjs/observe link</code> in the project and approve the code it prints. The Free plan needs no payment details, and the <a href="https://www.observe-demo.nestjs.com/dashboard?ref=docs-choosing-an-apm" title="NestJS Observe live demo">live demo</a> shows the dashboard over a busy service's data with no signup at all.</p>
</blockquote>
<h2 id="what-every-apm-needs-from-a-nest-application">What every APM needs from a Nest application</h2>
<p>Most APM agents work by patching libraries as they load: the HTTP server, the router, the database driver. So the agent has to start before your application imports any of them, which in a Nest application means before <code>@nestjs/core</code> and before your <code>AppModule</code>.</p>
<p>There are two ways to get there: a preload flag on the <code>node</code> command (<code>--require</code> for CommonJS, <code>--import</code> plus a loader hook for ES modules), or an instrumentation file imported on the first line of <code>main.ts</code>. Starting an agent from inside a Nest module is fragile: by then Nest and some of the libraries the agent patches may already be loaded, and whatever loaded first goes unrecorded. Every vendor below says the same thing in its documentation: start it first.</p>
<p>The module format matters more than it used to. Up to Nest 11, <code>nest new</code> generated a CommonJS project. Nest 12's <code>nest new</code> generates ES modules, and for most agents ES modules mean an extra loader flag, sometimes with fewer libraries instrumented. Both command lines are given below where the vendor documents them.</p>
<h2 id="nestjs-observe">NestJS Observe</h2>
<p>NestJS Observe is the observability platform built for Nest specifically, by the NestJS team. One command, run in your project, sets it up:</p>
<pre data-lang="bash"><code>$ npx @nestjs/observe link</code></pre>
<p>It prints a code that you approve in the dashboard (signing up first if you need to), then installs <code>@nestjs/observe</code>, registers <code>ObserveModule</code> in your root module, passes the <code>instrument</code> option to <code>NestFactory.create()</code>, and writes the API key into <code>.env</code>. Doing it by hand is the same three edits - see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a> and the <a href="#/observability/sdk#quick-start">Quick start</a>. There's no preload flag: Nest hands the SDK every provider it creates through the <code>instrument</code> hook, so your own classes don't depend on load order, and the setup is the same for CommonJS and ES modules.</p>
<p><strong>What it sees of Nest:</strong> every provider. Each method call on a controller, service, repository, guard, interceptor or pipe during a request, job or message becomes a span named the way you named it, so <code>PricingService.quote</code> is in the trace without anybody adding it. Queue consumers, <code>@Cron()</code> handlers, GraphQL resolvers and WebSocket gateways are recorded as what they are, and a BullMQ or Bull job shares a trace with the request that enqueued it. Queries through <code>pg</code>, <code>mysql2</code>, <code>mssql</code> and <code>mongodb</code> (so TypeORM, Drizzle, MikroORM, Mongoose and Prisma's <code>pg</code> and SQL Server adapters) and outbound HTTP calls show up under the method that made them.</p>
<p><strong>What it does with that:</strong> the per-method telemetry is what the rest of the dashboard reads, so none of the following needs setup beyond the SDK:</p>
<ul>
<li><strong>A verdict on every deploy</strong>, on every plan: whether server errors rose, plus the error groups first seen in the release, the routes that went quiet, and the queries, outbound calls and methods that are new, gone, or called more often. A new N+1 reads as a statement made 44× more often per request, usually long before it moves a p95. See <a href="#/observability/dashboard#releases-and-their-verdicts">Releases and their verdicts</a>.</li>
<li><strong>"Did a release fix this?"</strong> for an error that became an issue, judged on that release's own requests on the routes the error failed on, with a <strong>Fixed</strong> or <strong>Not fixed</strong> answer once there's enough traffic to tell. See <a href="#/observability/dashboard#issues">Issues</a>.</li>
<li><strong>Failures handed to a coding agent</strong>: one click turns a failed request or a slow job into a self-contained prompt, and on paid plans an <a href="#/observability/mcp-server">MCP server</a> lets the agent query your telemetry and judge its own deploys.</li>
<li><strong>Alerts with nothing to configure</strong>: an email when an error Observe has never seen appears, and, for an application that runs around the clock, when its error rate turns unusual or it goes quiet, on every plan including Free.</li>
<li><strong>Little overhead</strong>: about a tenth of a millisecond on a typical endpoint's median latency. Worked out the way third-party benchmarks measure the other agents, that's 7 µs per request on a one-call endpoint and 20 µs on a nine-call one, against 45 µs for Sentry, 130 µs for Datadog, 200 µs for New Relic and 31-77 µs for OpenTelemetry (see <a href="#/observability/overview#performance-overhead">Performance overhead</a> for the sources and the caveats).</li>
</ul>
<figure><img alt="A trace in NestJS Observe, with every provider method as a span" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/traces.webp"/></figure>
<p><strong>On the web frontend:</strong> a browser SDK, <code>@nestjs/observe-browser</code>, records page views with their Web Vitals, JavaScript errors resolved through your source maps, and the page's calls to your API. Those calls carry the page view's trace id, so the page and the Nest requests it caused are one trace, down to each provider method. It has adapters for Angular, React, Next.js and Vue - see <a href="https://www.observe.nestjs.com/documentation/frontend?ref=docs-choosing-an-apm" title="NestJS Observe frontend monitoring">Frontend monitoring</a>.</p>
<p><strong>Where it's narrower than the rest:</strong> on the backend, it instruments NestJS on Node.js only. Services in other languages share its traces through OpenTelemetry (see <a href="#/observability/choosing-an-apm#using-more-than-one">Using more than one</a>), but their spans stay in your OpenTelemetry backend, since Observe doesn't ingest OTLP. On the frontend, it covers web pages: there's no mobile SDK and no session replay. It's hosted only, and it doesn't monitor infrastructure beyond each Node.js process's own runtime. Driver-level query detail covers <code>pg</code>, <code>mysql2</code>, <code>mssql</code> and <code>mongodb</code>; Redis and Kafka clients show up as spans when they're registered as Nest providers (the usual setup), and cloud SDK calls show up as the HTTP requests they make. It needs <code>@nestjs/core</code> 11.1.4 or later and Node.js 20.19 or later, on Express, Fastify, or (on Nest 12) the Node adapter.</p>
<p>Pick it for your NestJS services, all of your backend or some of it, when the question you keep asking is which of your own classes is slow, or what the last deploy changed. <a href="https://www.observe.nestjs.com/?ref=docs-choosing-an-apm" title="NestJS Observe">Start on the Free plan</a> with no payment details, or open the <a href="https://www.observe-demo.nestjs.com/dashboard?ref=docs-choosing-an-apm" title="NestJS Observe live demo">live demo</a> to see the dashboard over a busy service's data with no signup.</p>
<h2 id="opentelemetry">OpenTelemetry</h2>
<p><a href="https://opentelemetry.io/" title="OpenTelemetry">OpenTelemetry</a> is the vendor-neutral standard: you instrument once and send traces, metrics and logs to any backend that accepts OTLP - Jaeger, Grafana Tempo, or one of the many vendors that ingest it, Datadog, New Relic and Elastic among them. Setting it up in a Nest application is covered in <a href="#/observability/opentelemetry#zero-code-setup">OpenTelemetry → Zero-code setup</a>.</p>
<p><strong>What it sees of Nest:</strong> the HTTP server, the router, outbound calls and a wide range of drivers, through the Node.js auto-instrumentations. Its Nest instrumentation, <code>@opentelemetry/instrumentation-nestjs-core</code>, adds three kinds of span on NestJS 11 and earlier - application creation, the request context named <code>Controller.method</code>, and the route handler - and nothing for the providers underneath. Its current release (0.71.0) supports <code>@nestjs/core</code> below 12, so on NestJS 12 it adds no Nest spans at all.</p>
<p>Pick it for the services that aren't Nest, when you want to choose (and change) the backend yourself, or when the data has to stay on infrastructure you run. In a system with both, NestJS Observe joins its traces and can export the Nest services' spans to the same backend.</p>
<h2 id="sentry">Sentry</h2>
<p>Sentry is an error tracker first, with performance tracing built in. It has an official Nest SDK:</p>
<pre data-lang='typescript title="instrument.ts"'><code>import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});</code></pre>
<pre data-lang='typescript title="main.ts"'><code>// This import comes before everything else
import './instrument.js';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';</code></pre>
<p>Then add <code>SentryModule.forRoot()</code> from <code>@sentry/nestjs/setup</code> to your root module's imports and, if you don't already have a catch-all exception filter, register <code>SentryGlobalFilter</code> as an <code>APP_FILTER</code> ahead of any other filters.</p>
<p><strong>What it sees of Nest:</strong> more than any of the generic agents. Sentry's SDK creates spans for Nest's request pipeline - middleware, guards, pipes, interceptors, filters and route handlers, as long as they're <code>@Injectable()</code> - on top of HTTP and the common database drivers. Your service layer is still yours to instrument.</p>
<p>Pick it when errors are the main concern across mobile apps or backends in several languages, or when you want session replay. Sentry can also be self-hosted.</p>
<h2 id="datadog">Datadog</h2>
<p>Datadog's tracer, <code>dd-trace</code>, sends traces to a Datadog Agent you run next to your application, which forwards them on:</p>
<pre data-lang="bash"><code>$ npm i dd-trace
$ DD_SERVICE=orders-api DD_ENV=production node --require dd-trace/init dist/main.js</code></pre>
<p>For ES modules on Node.js 20.6 and later, there's a one-flag shorthand:</p>
<pre data-lang="bash"><code>$ node --import dd-trace/initialize.mjs dist/main.js</code></pre>
<p><strong>What it sees of Nest:</strong> NestJS isn't among the web frameworks Datadog's Node.js tracer lists; its documentation mentions it as a framework with a custom entry point, which is about load order, not instrumentation. You get Express or Fastify, outbound calls, a wide range of drivers, and BullMQ (5.66 and up) as a supported library. A community package, <code>nestjs-ddtrace</code>, can wrap your controllers and providers in Datadog spans.</p>
<p>Pick it when you have more than one language and real infrastructure to watch next to the application.</p>
<h2 id="new-relic">New Relic</h2>
<p>New Relic's Node.js agent reports straight to New Relic, with no collector to run for APM:</p>
<pre data-lang="bash"><code>$ npm i newrelic
$ NEW_RELIC_APP_NAME=orders-api NEW_RELIC_LICENSE_KEY=... node -r newrelic dist/main.js</code></pre>
<p>For ES modules, New Relic documents a loader alongside the preload, and a <code>newrelic.js</code> config file has to become <code>newrelic.cjs</code>:</p>
<pre data-lang="bash"><code>$ node --import newrelic/esm-loader.mjs -r newrelic dist/main.js</code></pre>
<p><strong>What it sees of Nest:</strong> <code>@nestjs/core</code> is on New Relic's list of instrumented modules (version 10 and up), which names transactions after your Nest routes. Below that you get Express or Fastify, outbound HTTP, and drivers including <code>pg</code>, <code>mysql2</code>, <code>mongodb</code>, <code>ioredis</code> and Prisma (<code>@prisma/client</code> 5 and up). BullMQ and Bull aren't on the list, and your own providers aren't spans unless you add them. The current agent needs Node.js 22.16 or later.</p>
<p>Pick it when you want a full platform - APM, infrastructure, logs, browser - with Node.js as one of several languages.</p>
<h2 id="elastic-apm">Elastic APM</h2>
<p>The Elastic APM Node.js agent sends traces to an APM Server and on into Elasticsearch, where Kibana shows them:</p>
<pre data-lang="bash"><code>$ npm i elastic-apm-node
$ ELASTIC_APM_SERVICE_NAME=orders-api \\
  ELASTIC_APM_SERVER_URL=https://apm.example.com:8200 \\
  ELASTIC_APM_SECRET_TOKEN=... \\
  node -r elastic-apm-node/start.js dist/main.js</code></pre>
<p>For ES modules, the agent's support is described in its own documentation as incomplete and experimental: you add a loader, still start the agent separately, and only a subset of modules (<code>http</code>, Express, Fastify, <code>pg</code>, <code>ioredis</code> and a few others) is instrumented:</p>
<pre data-lang="bash"><code>$ node -r elastic-apm-node/start.js --experimental-loader=elastic-apm-node/loader.mjs dist/main.js</code></pre>
<p><strong>What it sees of Nest:</strong> NestJS isn't in the agent's list of supported frameworks. It instruments the server underneath, so transactions are named after the route, and it records queries through <code>pg</code>, <code>mysql2</code>, <code>mongodb</code> and <code>ioredis</code>. Your controllers, services and repositories aren't spans unless you add them with the agent's API, and BullMQ and Bull aren't on its list. Elastic's own documentation now also suggests EDOT, its OpenTelemetry distribution for Node.js, which sees roughly what <a href="#/observability/choosing-an-apm#opentelemetry">OpenTelemetry</a> does.</p>
<p>Pick it when you already run the Elastic Stack, or when the data has to stay on infrastructure you control.</p>
<h2 id="side-by-side">Side by side</h2>
<table>
<thead>
<tr>
<th></th>
<th>NestJS Observe</th>
<th>Sentry</th>
<th>Datadog</th>
<th>New Relic</th>
<th>Elastic APM</th>
</tr>
</thead>
<tbody><tr>
<td>Setup</td>
<td><code>npx @nestjs/observe link</code>, or one module and one option</td>
<td>Instrument file imported first, module, filter</td>
<td><code>--require dd-trace/init</code>, plus a Datadog Agent</td>
<td><code>-r newrelic</code> and a license key</td>
<td><code>-r elastic-apm-node/start.js</code>, plus APM Server and Elasticsearch</td>
</tr>
<tr>
<td>ES modules (Nest 12's default)</td>
<td>Same setup</td>
<td>See Sentry's documentation</td>
<td><code>--import dd-trace/initialize.mjs</code></td>
<td><code>--import newrelic/esm-loader.mjs -r newrelic</code></td>
<td>Experimental loader, subset of modules</td>
</tr>
<tr>
<td>Recognises Nest itself</td>
<td>Built for it</td>
<td>Pipeline spans (guards, pipes, interceptors, filters, handlers)</td>
<td>Not listed</td>
<td><code>@nestjs/core</code> 10+ listed</td>
<td>Not listed</td>
</tr>
<tr>
<td>Your own providers as spans, automatically</td>
<td>Yes</td>
<td>No</td>
<td>Community package (<code>nestjs-ddtrace</code>)</td>
<td>No</td>
<td>No</td>
</tr>
<tr>
<td>BullMQ jobs</td>
<td>Yes, linked to the enqueuing request</td>
<td>Check for your setup</td>
<td>Supported (5.66+)</td>
<td>Not listed</td>
<td>Not listed</td>
</tr>
<tr>
<td>Something to run besides the app</td>
<td>Nothing</td>
<td>Nothing (or self-host)</td>
<td>Datadog Agent</td>
<td>Nothing</td>
<td>APM Server, Elasticsearch, Kibana (or Elastic Cloud)</td>
</tr>
<tr>
<td>Self-hostable</td>
<td>No</td>
<td>Yes</td>
<td>No</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Languages</td>
<td>NestJS; other languages share its traces via OpenTelemetry</td>
<td>Many</td>
<td>Many</td>
<td>Many</td>
<td>Many</td>
</tr>
<tr>
<td>Web frontends</td>
<td>Browser SDK, one trace from the page into Nest</td>
<td>Yes, with session replay</td>
<td>Yes</td>
<td>Yes</td>
<td>Yes (RUM agent)</td>
</tr>
<tr>
<td>Infrastructure monitoring</td>
<td>No</td>
<td>No</td>
<td>Yes</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>Overhead per request (third-party method)</td>
<td>7-20 µs</td>
<td>45 µs</td>
<td>130 µs</td>
<td>200 µs</td>
<td>Not measured there</td>
</tr>
</tbody></table>
<p>This chapter quotes no prices: per-host, per-seat, per-gigabyte and per-event models don't convert cleanly, and they change. Price your own traffic on each before you decide. NestJS Observe's plans are listed under <a href="#/observability/overview#subscribing">Subscribing</a>. The overhead row is worked out from third-party benchmarks on near-empty endpoints, on different machines, so read it as a direction rather than a ranking (see <a href="#/observability/overview#performance-overhead">Performance overhead</a>).</p>
<h2 id="how-to-choose">How to choose</h2>
<ul>
<li><strong>Already running Elastic, Datadog or New Relic for other services?</strong> Add the Nest application to it, and know that you'll see the router and the drivers, not your providers. If that's not enough, NestJS Observe can sit next to it for the application layer.</li>
<li><strong>Mainly worried about errors across mobile apps or several languages, or want session replay?</strong> Sentry.</li>
<li><strong>A web frontend calling a Nest API, and you want one trace from the page to the provider method?</strong> NestJS Observe, with its browser SDK on the frontend.</li>
<li><strong>Several languages in the request path that have to share one trace?</strong> OpenTelemetry on the services that aren't Nest, and NestJS Observe on the ones that are: with <code>openTelemetry</code> and <code>otlp</code>, the Nest services join the same traces and export their spans, down to each provider method, to your OpenTelemetry backend, which shows the whole trace. A platform APM covers every service in one product, but sees the Nest services' router and drivers, not their providers.</li>
<li><strong>Data has to stay on your own infrastructure?</strong> Elastic, self-hosted Sentry, or OpenTelemetry with a backend you run.</li>
<li><strong>A NestJS backend, no tracing today, and nobody has had the week to set it up?</strong> That's the case NestJS Observe was built for: the setup above is the whole setup, and the Free plan is enough to see your first deploy's verdict. <a href="https://www.observe.nestjs.com/?ref=docs-choosing-an-apm" title="NestJS Observe">Start here</a>.</li>
</ul>
<h2 id="using-more-than-one">Using more than one</h2>
<ul>
<li><strong>NestJS Observe beside OpenTelemetry:</strong> with the SDK's <code>openTelemetry</code> option, a Nest service reads and sends W3C <code>traceparent</code> and joins the traces your other services share, and with <code>otlp</code> it also exports its spans - down to each provider method - to your OpenTelemetry backend. See <a href="#/observability/opentelemetry#running-beside-opentelemetry">Running beside OpenTelemetry</a>.</li>
<li><strong>NestJS Observe beside Datadog or New Relic:</strong> keep the platform for infrastructure and your other services, turn on <code>openTelemetry</code>, and point <code>otlp</code> at the platform's OTLP endpoint, so the Nest service's provider spans land in its traces too.</li>
<li><strong>NestJS Observe beside Sentry:</strong> keep Sentry for what NestJS Observe doesn't cover - mobile apps, session replay, backends in other languages - and add NestJS Observe to the Nest backend.</li>
</ul>
`
})
