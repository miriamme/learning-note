registerDocument("/docs/pages/guides/open-telemetry", {
  ko: `<p>Observability는 Next.js 앱의 동작과 성능을 이해하고 최적화하는 데 중요합니다.</p>
<p>애플리케이션은 더 복잡해져, 점점 더 복잡해지며, 발생될 수 있는 문제를 식별하고 진단하기 어렵습니다. 로깅 및 메트릭과 같은 관찰 가능한 도구를 활용하면 개발자는 애플리케이션의 행동에 대한 통찰력을 얻을 수 있으며 최적화 영역을 식별 할 수 있습니다. 관찰성으로, 개발자는 중요한 문제이기 전에 문제를 유능하게 해결하고 더 나은 사용자 경험을 제공 할 수 있습니다. 따라서, 성능 향상을 위해 Next.js 애플리케이션의 Observability를 사용하기에 매우 권장되며, 리소스를 최적화하고 사용자 경험을 향상시킵니다.</p>
<p>OpenTelemetry를 사용하여 앱을 계측하는 것이 좋습니다. 그것은 도구 애플리케이션에 플랫폼의 방법이며, 코드를 변경하지 않고도 관찰 가능한 공급자를 변경할 수 있습니다. OpenTelemetry에 대한 자세한 내용은 공식 OpenTelemetry docs를 읽고 어떻게 작동합니까? <a href="https://opentelemetry.io/docs/">↗ Official OpenTelemetry docs</a></p>
<p>이 문서는 이 문서에서 Span, Trace 또는 Exporter와 같은 용어를 사용합니다. OpenTelemetry Observability Primer에서 찾을 수있는 모든 것. <a href="https://opentelemetry.io/docs/concepts/observability-primer/">↗ the OpenTelemetry Observability Primer</a></p>
<p>Next.js는 OpenTelemetry 계측기를 상자에서 지원하며 이미 Next.js 자체를 사용한다는 것을 의미합니다.</p>
<p>OpenTelemetry를 활성화하면 도움이되는 속성을 가진 <code>getStaticProps</code>과 같은 코드를 자동으로 감싸게 됩니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>OpenTelemetry는 확장 가능하지만 제대로 설정 할 수 있습니다 매우 동급. 그것은 우리가 빨리 시작 하는 데 도움이 패키지 <code>@vercel/otel</code>을 준비 하는 이유입니다.</p>
<h3 id="using-vercelotel"><code>@vercel/otel</code> 사용</h3>
<p>시작하려면 다음 패키지를 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p>다음, 프로젝트의 루트 디렉터리에 사용자 <a href="#/docs/pages/guides/instrumentation">instrumentation.ts</a> (또는 <code>.js</code>) 파일을 만들 (또는 <code>src</code> 폴더 내부 하나 사용):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="your-project/instrumentation.ts"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel({ serviceName: 'next-app' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="your-project/instrumentation.js"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel({ serviceName: 'next-app' })
}</code></pre>
<p>추가 구성 옵션에 대한 <code>@vercel/otel</code> 문서를 참조하십시오. <a href="https://www.npmjs.com/package/@vercel/otel">↗ @vercel/otel documentation</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>계측 파일은 프로젝트의 뿌리에 있어야하며 앱이나 페이지 디렉터리에 있지 않습니다. <code>src</code> 폴더를 사용한다면 <code>src</code> 내부 페이지와 앱 내부의 파일을 배치하십시오.</li>
<li><code>pageExtensions</code> 구성 옵션을 사용하여 스프릭스를 추가하려면 <code>instrumentation</code> 파일 이름을 수정해야 합니다. <a href="#/docs/pages/api-reference/config/next-config-js/pageExtensions">↗ pageExtensions config option</a></li>
<li>우리는 당신이 사용할 수 있는 기본 <a href="https://github.com/vercel/next.js/tree/canary/examples/with-opentelemetry">with-opentelemetry</a> 예제를 만들었습니다.</li>
</ul>
</blockquote>
<h3 id="manual-opentelemetry-configuration">Manual OpenTelemetry 구성</h3>
<p><code>@vercel/otel</code> 패키지는 많은 구성 옵션을 제공하며 일반적인 사용 사례의 대부분을 제공해야 합니다. 그러나 귀하의 요구에 맞게하지 않으면 OpenTelemetry를 수동으로 구성 할 수 있습니다.</p>
<p>먼저 OpenTelemetry 패키지를 설치해야 합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p>이제 <code>NodeSDK</code>을 <code>instrumentation.ts</code>로 초기화할 수 있습니다. <code>@vercel/otel</code>와 달리 <code>NodeSDK</code>은 가장자리 런타임과 호환되지 않습니다. <code>process.env.NEXT_RUNTIME === 'nodejs'</code>가 될 때만 가져야한다는 것을 확인해야 합니다. 노드를 사용할 때만 상태적으로 가져다 주는 새로운 파일 <code>instrumentation.node.ts</code>를 생성하는 것이 좋습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node.ts')
  }
}</code></pre>
<pre data-lang='ts title="instrumentation.node.ts"'><code>import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { NodeSDK } from '@opentelemetry/sdk-node'
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-node'
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions'

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: 'next-app',
  }),
  spanProcessor: new SimpleSpanProcessor(new OTLPTraceExporter()),
})
sdk.start()</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node.js')
  }
}</code></pre>
<pre data-lang='js title="instrumentation.node.js"'><code>import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { NodeSDK } from '@opentelemetry/sdk-node'
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-node'
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions'

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: 'next-app',
  }),
  spanProcessor: new SimpleSpanProcessor(new OTLPTraceExporter()),
})
sdk.start()</code></pre>
<p>이 <code>@vercel/otel</code>을 사용 하 여 동등 하 고 있지만 <code>@vercel/otel</code>에 의해 노출 되지 않은 일부 기능을 수정 하 고 확장할 수 있습니다. 가장자리 실행 시간 지원이 필요한 경우, <code>@vercel/otel</code>을 사용 해야 합니다.</p>
<h2 id="testing-your-instrumentation">당신의 계측을 테스트</h2>
<p>OpenTelemetry Collector Collector가 로컬에서 OpenTelemetry 추적을 테스트하는 호환 백엔드를 사용해야 합니다. OpenTelemetry dev 환경을 사용하는 것이 좋습니다. <a href="https://github.com/vercel/opentelemetry-collector-dev-setup">↗ OpenTelemetry dev environment</a></p>
<p>모든 작업이 잘 작동하면 <code>GET /requested/pathname</code>로 표시된 루트 서버 스팬을 볼 수 있어야 합니다. 특정 추적의 다른 모든 스팬은 아래 배열됩니다.</p>
<p>Next.js는 기본적으로 방출되는 것보다 더 많은 스팬을 추적합니다. 더 많은 스팬을 보려면 <code>NEXT_OTEL_VERBOSE=1</code>을 설정해야 합니다.</p>
<h2 id="deployment">Deployment</h2>
<h3 id="using-opentelemetry-collector">OpenTelemetry Collector를 사용하여</h3>
<p>OpenTelemetry Collector로 배포할 때 <code>@vercel/otel</code>을 사용할 수 있습니다. Vercel에서 모두 작동하며, Self-hosted를 사용할 때입니다.</p>
<h4 id="deploying-on-vercel">Vercel에 배포</h4>
<p>OpenTelemetry가 Vercel의 상자에서 작동합니다.</p>
<p>Vercel 문서를 따르고, 관찰 가능한 공급자에 프로젝트를 연결하십시오. <a href="https://vercel.com/docs/tracing/instrumentation">↗ Vercel documentation</a></p>
<h4 id="self-hosting">Self-hosting</h4>
<p>다른 플랫폼에 배포도 바로 간단합니다. 다음에서 telemetry 데이터를 수신하고 처리하기 위해 OpenTelemetry Collector Collector를 회전해야 합니다.</p>
<p>이를 위해서는 OpenTelemetry Collector Getting Started 가이드를 따르십시오. 수집가 설정과 Next.js 앱에서 데이터를 수신하기 위해 구성을 통해 수행됩니다. <a href="https://opentelemetry.io/docs/collector/getting-started/">↗ OpenTelemetry Collector Getting Started guide</a></p>
<p>수집가가가가 및 실행되면 해당 배포 가이드를 따라 선택한 플랫폼에 Next.js 앱을 배포할 수 있습니다.</p>
<h3 id="custom-exporters">Custom Exporters</h3>
<p>OpenTelemetry Collector 가 필요하지 않습니다. <a href="#/docs/pages/guides/open-telemetry#using-vercelotel">@vercel/otel</a> 또는 수동 OpenTelemetry 구성을 가진 사용자 정의 OpenTelemetry exporter를 사용할 수 있습니다. <a href="#/docs/pages/guides/open-telemetry#manual-opentelemetry-configuration">↗ manual OpenTelemetry configuration</a></p>
<h2 id="custom-spans">사용자 정의 스팬</h2>
<p><a href="https://opentelemetry.io/docs/instrumentation/js/instrumentation">OpenTelemetry APIs</a>로 사용자 정의 스팬을 추가할 수 있습니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @opentelemetry/api</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @opentelemetry/api</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @opentelemetry/api</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @opentelemetry/api</code></pre>
<p>다음 예제는 GitHub 별을 fetches하고 fetch 요청의 결과를 추적하기 위해 사용자 정의 <code>fetchGithubStars</code> 스팬을 추가하는 기능을 보여줍니다.</p>
<pre data-lang="ts"><code>import { trace } from '@opentelemetry/api'

export async function fetchGithubStars() {
  return await trace
    .getTracer('nextjs-example')
    .startActiveSpan('fetchGithubStars', async (span) =&gt; {
      try {
        return await getValue()
      } finally {
        span.end()
      }
    })
}</code></pre>
<p><code>register</code> 함수는 코드를 실행하기 전에 새로운 환경에서 실행됩니다. 그 후, 요청을 처리하는 동안 생성하는 경간은 그 요청의 추적에 추가됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>instrumentation</code> 파일이 로드되거나 <code>register</code> 내부에 있는 동안 생성된 스팬들은 요청 추적에 자동으로 참여하지 않습니다. 스팬은 추적기 공급자가 설치되기 전에 시작되었습니다 (예를 들어, <code>registerOTel</code> 실행 전에 파일의 최상위에) 기록되지 않으며 <code>registerOTel</code> (또는 OpenTelemetry SDK)가 시작된 후 <code>register</code> 내부를 시작하면 일반적으로 별도의 루트 추적이됩니다. 요청의 일부로 추적하려면, 요청을 처리하는 동안 실행되는 코드의 스팬을 만들거나 페이지를 렌더링 할 때 또는 루트 핸들러 또는 API 루트.</p>
</blockquote>
<h2 id="default-spans-in-nextjs">Next.js의 기본 스팬</h2>
<p>Next.js는 애플리케이션의 성능에 유용한 통찰력을 제공하기 위해 여러 개의 스팬을 자동으로 측정합니다.</p>
<p>스팬에 기여는 OpenTelemetry semantic Conventions를 따르고 있습니다. <code>next</code> 네임스페이스의 사용자 정의 속성을 추가합니다. <a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/">↗ OpenTelemetry semantic conventions</a></p>
<ul>
<li><code>next.span_name</code> - 중복 스팬 이름</li>
<li><code>next.span_type</code> - 각 스팬 유형에는 고유 식별자가 있습니다.</li>
<li><code>next.route</code> - 요청의 경로 패턴 (예 : <code>/[param]/user</code>).</li>
<li><code>next.rsc</code> (true/false) - 요청이 prefetch와 같은 RSC 요청인지 여부.</li>
<li><code>next.page</code><ul>
<li>앱 라우터에 의해 사용되는 내부 값입니다.</li>
<li><code>page.ts</code>, <code>layout.ts</code>, <code>loading.ts</code> 등 특수 파일로 경로에 대해 생각할 수 있습니다.</li>
<li><code>/layout</code>이 <code>/(groupA)/layout.ts</code> 및 <code>/(groupB)/layout.ts</code>를 모두 식별하는 데 사용할 수 있기 때문에 <code>/layout</code>과 함께 쌍을 할 때 고유 식별자 만 사용할 수 있습니다.</li>
</ul>
</li>
</ul>
<h3 id="httpmethod-nextroute"><code>[http.method] [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>BaseServer.handleRequest</code>의 경우</li>
</ul>
<p>이 스팬은 Next.js 애플리케이션에 각 수신 요청을 위해 루트 스팬을 나타냅니다. 요청의 HTTP 방법, 경로, 대상 및 상태 코드를 추적합니다.</p>
<p>Attributes:</p>
<ul>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#common-attributes">Common HTTP 속성</a><ul>
<li><code>http.method</code></li>
<li><code>http.status_code</code></li>
</ul>
</li>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#http-server-semantic-conventions">Server HTTP 속성</a><ul>
<li><code>http.route</code></li>
<li><code>http.target</code></li>
</ul>
</li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="render-route-app-nextroute"><code>render route (app) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>AppRender.getBodyResult</code>.</li>
</ul>
<p>이 스팬은 앱 라우터에서 경로 렌더링 프로세스를 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="validate-route-app-nextroute"><code>validate route (app) [next.route]</code></h3>
<ul>
<li>다음.span_type: <code>AppRender.devValidation</code></li>
</ul>
<p>이 스팬은 Cache 컴포넌트로 경로 렌더링 후 <code>next dev</code>의 유효성을 나타냅니다. 응답이 완료된 후 실행되므로 <code>render route (app) [next.route]</code> 스팬에 링크하여 자체의 추적의 루트입니다. 유효 렌더링의 경간은 children입니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="fetch-httpmethod-httpurl"><code>fetch [http.method] [http.url]</code></h3>
<ul>
<li>다음.span_type: <code>AppRender.fetch</code></li>
</ul>
<p>이 스팬은 코드를 실행하는 fetch 요청을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#common-attributes">Common HTTP 속성</a><ul>
<li><code>http.method</code></li>
</ul>
</li>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#http-client">클라이언트 HTTP 속성</a><ul>
<li><code>http.url</code></li>
<li><code>net.peer.name</code></li>
<li><code>net.peer.port</code> (만 지정하면)</li>
</ul>
</li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
</ul>
<p>이 스팬은 <code>NEXT_OTEL_FETCH_DISABLED=1</code>을 설정하여 설정할 수 있습니다. 사용자 정의 fetch Instrumentation 라이브러리를 사용할 때 유용합니다.</p>
<h3 id="executing-api-route-app-nextroute"><code>executing api route (app) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>AppRouteRouteHandlers.runHandler</code>.</li>
</ul>
<p>이 스팬은 앱 라우터에서 API Route Handler의 실행을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="getserversideprops-nextroute"><code>getServerSideProps [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Render.getServerSideProps</code>.</li>
</ul>
<p>이 스팬은 특정 경로에 대한 <code>getServerSideProps</code>의 실행을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="getstaticprops-nextroute"><code>getStaticProps [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Render.getStaticProps</code>.</li>
</ul>
<p>이 스팬은 특정 경로에 대한 <code>getStaticProps</code>의 실행을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="render-route-pages-nextroute"><code>render route (pages) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Render.renderDocument</code>.</li>
</ul>
<p>이 스팬은 특정 경로에 대한 문서를 렌더링하는 과정을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="generatemetadata-nextpage"><code>generateMetadata [next.page]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>ResolveMetadata.generateMetadata</code>.</li>
</ul>
<p>이 스팬은 특정 페이지에 메타데이터 생성 프로세스를 나타냅니다 (단일 경로는 여러 개의 스팬이있을 수 있습니다).</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.page</code></li>
</ul>
<h3 id="resolve-page-components"><code>resolve page components</code></h3>
<ul>
<li><code>next.span_type</code>: <code>NextNodeServer.findPageComponents</code>.</li>
</ul>
<p>이 스팬은 특정 페이지에 대한 페이지 컴포넌트를 해결하는 과정을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="resolve-segment-modules"><code>resolve segment modules</code></h3>
<ul>
<li><code>next.span_type</code>: <code>NextNodeServer.getLayoutOrPageModule</code>.</li>
</ul>
<p>이 스팬은 레이아웃 또는 페이지에 대한 코드 모듈의 로딩을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.segment</code></li>
</ul>
<h3 id="middleware-httpmethod"><code>middleware [http.method]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Middleware.execute</code>.</li>
</ul>
<p>이 스팬은 요청을 위해 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>의 실행을 나타냅니다.</p>
<p>Attributes:</p>
<ul>
<li><code>http.method</code></li>
<li><code>http.target</code></li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
</ul>
<h3 id="httpmethod"><code>[http.method]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Next.request</code>.</li>
</ul>
<p>이 스팬은 Proxy가 렌더링에서 별도로 실행될 때 요청을 위한 루트 스팬이며, 요청은 추적 상황에 영향을 미치지 않습니다. Next.js는 렌더링에 대한 컨텍스트를 전달하므로 프록시 스팬과 렌더링 스팬은 하나의 추적에 나타납니다.</p>
<p>Attributes:</p>
<ul>
<li><code>http.method</code></li>
<li><code>http.target</code></li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
</ul>
<h3 id="start-response"><code>start response</code></h3>
<ul>
<li><code>next.span_type</code>: <code>NextNodeServer.startResponse</code>.</li>
</ul>
<p>이 영장은 응답에서 첫번째 바이트가 보내진 때 시간을 나타냅니다.</p>
`,
  en: `<p>Observability is crucial for understanding and optimizing the behavior and performance of your Next.js app.</p>
<p>As applications become more complex, it becomes increasingly difficult to identify and diagnose issues that may arise. By leveraging observability tools, such as logging and metrics, developers can gain insights into their application's behavior and identify areas for optimization. With observability, developers can proactively address issues before they become major problems and provide a better user experience. Therefore, it is highly recommended to use observability in your Next.js applications to improve performance, optimize resources, and enhance user experience.</p>
<p>We recommend using OpenTelemetry for instrumenting your apps.
It's a platform-agnostic way to instrument apps that allows you to change your observability provider without changing your code.
Read <a href="https://opentelemetry.io/docs/">Official OpenTelemetry docs</a> for more information about OpenTelemetry and how it works.</p>
<p>This documentation uses terms like <em>Span</em>, <em>Trace</em> or <em>Exporter</em> throughout this doc, all of which can be found in <a href="https://opentelemetry.io/docs/concepts/observability-primer/">the OpenTelemetry Observability Primer</a>.</p>
<p>Next.js supports OpenTelemetry instrumentation out of the box, which means that we already instrumented Next.js itself.</p>
<p>When you enable OpenTelemetry we will automatically wrap all your code like
<code>getStaticProps</code> in <em>spans</em> with helpful attributes.</p>
<h2 id="getting-started">Getting Started</h2>
<p>OpenTelemetry is extensible but setting it up properly can be quite verbose.
That's why we prepared a package <code>@vercel/otel</code> that helps you get started quickly.</p>
<h3 id="using-vercelotel">Using <code>@vercel/otel</code></h3>
<p>To get started, install the following packages:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @vercel/otel @opentelemetry/sdk-logs @opentelemetry/api-logs @opentelemetry/instrumentation</code></pre>
<p>Next, create a custom <a href="#/docs/pages/guides/instrumentation"><code>instrumentation.ts</code></a> (or <code>.js</code>) file in the <strong>root directory</strong> of the project (or inside <code>src</code> folder if using one):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="your-project/instrumentation.ts"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel({ serviceName: 'next-app' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="your-project/instrumentation.js"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel({ serviceName: 'next-app' })
}</code></pre>
<p>See the <a href="https://www.npmjs.com/package/@vercel/otel"><code>@vercel/otel</code> documentation</a> for additional configuration options.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>instrumentation</code> file should be in the root of your project and not inside the <code>app</code> or <code>pages</code> directory. If you're using the <code>src</code> folder, then place the file inside <code>src</code> alongside <code>pages</code> and <code>app</code>.</li>
<li>If you use the <a href="#/docs/pages/api-reference/config/next-config-js/pageExtensions"><code>pageExtensions</code> config option</a> to add a suffix, you will also need to update the <code>instrumentation</code> filename to match.</li>
<li>We have created a basic <a href="https://github.com/vercel/next.js/tree/canary/examples/with-opentelemetry">with-opentelemetry</a> example that you can use.</li>
</ul>
</blockquote>
<h3 id="manual-opentelemetry-configuration">Manual OpenTelemetry configuration</h3>
<p>The <code>@vercel/otel</code> package provides many configuration options and should serve most of common use cases. But if it doesn't suit your needs, you can configure OpenTelemetry manually.</p>
<p>Firstly you need to install OpenTelemetry packages:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @opentelemetry/sdk-node @opentelemetry/resources @opentelemetry/semantic-conventions @opentelemetry/sdk-trace-node @opentelemetry/exporter-trace-otlp-http</code></pre>
<p>Now you can initialize <code>NodeSDK</code> in your <code>instrumentation.ts</code>.
Unlike <code>@vercel/otel</code>, <code>NodeSDK</code> is not compatible with edge runtime, so you need to make sure that you are importing them only when <code>process.env.NEXT_RUNTIME === 'nodejs'</code>. We recommend creating a new file <code>instrumentation.node.ts</code> which you conditionally import only when using node:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node.ts')
  }
}</code></pre>
<pre data-lang='ts title="instrumentation.node.ts"'><code>import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { NodeSDK } from '@opentelemetry/sdk-node'
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-node'
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions'

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: 'next-app',
  }),
  spanProcessor: new SimpleSpanProcessor(new OTLPTraceExporter()),
})
sdk.start()</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node.js')
  }
}</code></pre>
<pre data-lang='js title="instrumentation.node.js"'><code>import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { NodeSDK } from '@opentelemetry/sdk-node'
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-node'
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions'

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: 'next-app',
  }),
  spanProcessor: new SimpleSpanProcessor(new OTLPTraceExporter()),
})
sdk.start()</code></pre>
<p>Doing this is equivalent to using <code>@vercel/otel</code>, but it's possible to modify and extend some features that are not exposed by the <code>@vercel/otel</code>. If edge runtime support is necessary, you will have to use <code>@vercel/otel</code>.</p>
<h2 id="testing-your-instrumentation">Testing your instrumentation</h2>
<p>You need an OpenTelemetry collector with a compatible backend to test OpenTelemetry traces locally.
We recommend using our <a href="https://github.com/vercel/opentelemetry-collector-dev-setup">OpenTelemetry dev environment</a>.</p>
<p>If everything works well you should be able to see the root server span labeled as <code>GET /requested/pathname</code>.
All other spans from that particular trace will be nested under it.</p>
<p>Next.js traces more spans than are emitted by default.
To see more spans, you must set <code>NEXT_OTEL_VERBOSE=1</code>.</p>
<h2 id="deployment">Deployment</h2>
<h3 id="using-opentelemetry-collector">Using OpenTelemetry Collector</h3>
<p>When you are deploying with OpenTelemetry Collector, you can use <code>@vercel/otel</code>.
It will work both on Vercel and when self-hosted.</p>
<h4 id="deploying-on-vercel">Deploying on Vercel</h4>
<p>We made sure that OpenTelemetry works out of the box on Vercel.</p>
<p>Follow <a href="https://vercel.com/docs/tracing/instrumentation">Vercel documentation</a> to connect your project to an observability provider.</p>
<h4 id="self-hosting">Self-hosting</h4>
<p>Deploying to other platforms is also straightforward. You will need to spin up your own OpenTelemetry Collector to receive and process the telemetry data from your Next.js app.</p>
<p>To do this, follow the <a href="https://opentelemetry.io/docs/collector/getting-started/">OpenTelemetry Collector Getting Started guide</a>, which will walk you through setting up the collector and configuring it to receive data from your Next.js app.</p>
<p>Once you have your collector up and running, you can deploy your Next.js app to your chosen platform following their respective deployment guides.</p>
<h3 id="custom-exporters">Custom Exporters</h3>
<p>OpenTelemetry Collector is not necessary. You can use a custom OpenTelemetry exporter with <a href="#/docs/pages/guides/open-telemetry#using-vercelotel"><code>@vercel/otel</code></a> or <a href="#/docs/pages/guides/open-telemetry#manual-opentelemetry-configuration">manual OpenTelemetry configuration</a>.</p>
<h2 id="custom-spans">Custom Spans</h2>
<p>You can add a custom span with <a href="https://opentelemetry.io/docs/instrumentation/js/instrumentation">OpenTelemetry APIs</a>.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @opentelemetry/api</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @opentelemetry/api</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @opentelemetry/api</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @opentelemetry/api</code></pre>
<p>The following example demonstrates a function that fetches GitHub stars and adds a custom <code>fetchGithubStars</code> span to track the fetch request's result:</p>
<pre data-lang="ts"><code>import { trace } from '@opentelemetry/api'

export async function fetchGithubStars() {
  return await trace
    .getTracer('nextjs-example')
    .startActiveSpan('fetchGithubStars', async (span) =&gt; {
      try {
        return await getValue()
      } finally {
        span.end()
      }
    })
}</code></pre>
<p>The <code>register</code> function will execute before your code runs in a new environment.
After that, spans you create while handling a request are added to that request's trace.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Spans created while the <code>instrumentation</code> file is loaded, or inside <code>register</code>, don't automatically join a request trace. Spans started before the tracer provider is installed (for example, at the top level of the file before <code>registerOTel</code> runs) are not recorded, and spans started inside <code>register</code> after <code>registerOTel</code> (or your OpenTelemetry SDK) has started typically become separate root traces. To trace work as part of a request, create the span in code that runs while handling the request, such as when rendering a page or in a Route Handler or API Route.</p>
</blockquote>
<h2 id="default-spans-in-nextjs">Default Spans in Next.js</h2>
<p>Next.js automatically instruments several spans for you to provide useful insights into your application's performance.</p>
<p>Attributes on spans follow <a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/">OpenTelemetry semantic conventions</a>. We also add some custom attributes under the <code>next</code> namespace:</p>
<ul>
<li><code>next.span_name</code> - duplicates span name</li>
<li><code>next.span_type</code> - each span type has a unique identifier</li>
<li><code>next.route</code> - The route pattern of the request (e.g., <code>/[param]/user</code>).</li>
<li><code>next.rsc</code> (true/false) - Whether the request is an RSC request, such as prefetch.</li>
<li><code>next.page</code><ul>
<li>This is an internal value used by an app router.</li>
<li>You can think about it as a route to a special file (like <code>page.ts</code>, <code>layout.ts</code>, <code>loading.ts</code> and others)</li>
<li>It can be used as a unique identifier only when paired with <code>next.route</code> because <code>/layout</code> can be used to identify both <code>/(groupA)/layout.ts</code> and <code>/(groupB)/layout.ts</code></li>
</ul>
</li>
</ul>
<h3 id="httpmethod-nextroute"><code>[http.method] [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>BaseServer.handleRequest</code></li>
</ul>
<p>This span represents the root span for each incoming request to your Next.js application. It tracks the HTTP method, route, target, and status code of the request.</p>
<p>Attributes:</p>
<ul>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#common-attributes">Common HTTP attributes</a><ul>
<li><code>http.method</code></li>
<li><code>http.status_code</code></li>
</ul>
</li>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#http-server-semantic-conventions">Server HTTP attributes</a><ul>
<li><code>http.route</code></li>
<li><code>http.target</code></li>
</ul>
</li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="render-route-app-nextroute"><code>render route (app) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>AppRender.getBodyResult</code>.</li>
</ul>
<p>This span represents the process of rendering a route in the app router.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="validate-route-app-nextroute"><code>validate route (app) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>AppRender.devValidation</code></li>
</ul>
<p>This span represents the validation <code>next dev</code> runs in the background after rendering a route with <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>. It runs after the response has finished, so it is the root of a trace of its own, with a link to the <code>render route (app) [next.route]</code> span of the render it validates. The spans of the validation render are its children.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="fetch-httpmethod-httpurl"><code>fetch [http.method] [http.url]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>AppRender.fetch</code></li>
</ul>
<p>This span represents the fetch request executed in your code.</p>
<p>Attributes:</p>
<ul>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#common-attributes">Common HTTP attributes</a><ul>
<li><code>http.method</code></li>
</ul>
</li>
<li><a href="https://opentelemetry.io/docs/reference/specification/trace/semantic_conventions/http/#http-client">Client HTTP attributes</a><ul>
<li><code>http.url</code></li>
<li><code>net.peer.name</code></li>
<li><code>net.peer.port</code> (only if specified)</li>
</ul>
</li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
</ul>
<p>This span can be turned off by setting <code>NEXT_OTEL_FETCH_DISABLED=1</code> in your environment. This is useful when you want to use a custom fetch instrumentation library.</p>
<h3 id="executing-api-route-app-nextroute"><code>executing api route (app) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>AppRouteRouteHandlers.runHandler</code>.</li>
</ul>
<p>This span represents the execution of an API Route Handler in the app router.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="getserversideprops-nextroute"><code>getServerSideProps [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Render.getServerSideProps</code>.</li>
</ul>
<p>This span represents the execution of <code>getServerSideProps</code> for a specific route.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="getstaticprops-nextroute"><code>getStaticProps [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Render.getStaticProps</code>.</li>
</ul>
<p>This span represents the execution of <code>getStaticProps</code> for a specific route.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="render-route-pages-nextroute"><code>render route (pages) [next.route]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Render.renderDocument</code>.</li>
</ul>
<p>This span represents the process of rendering the document for a specific route.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="generatemetadata-nextpage"><code>generateMetadata [next.page]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>ResolveMetadata.generateMetadata</code>.</li>
</ul>
<p>This span represents the process of generating metadata for a specific page (a single route can have multiple of these spans).</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.page</code></li>
</ul>
<h3 id="resolve-page-components"><code>resolve page components</code></h3>
<ul>
<li><code>next.span_type</code>: <code>NextNodeServer.findPageComponents</code>.</li>
</ul>
<p>This span represents the process of resolving page components for a specific page.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.route</code></li>
</ul>
<h3 id="resolve-segment-modules"><code>resolve segment modules</code></h3>
<ul>
<li><code>next.span_type</code>: <code>NextNodeServer.getLayoutOrPageModule</code>.</li>
</ul>
<p>This span represents loading of code modules for a layout or a page.</p>
<p>Attributes:</p>
<ul>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
<li><code>next.segment</code></li>
</ul>
<h3 id="middleware-httpmethod"><code>middleware [http.method]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Middleware.execute</code>.</li>
</ul>
<p>This span represents the execution of <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> for a request.</p>
<p>Attributes:</p>
<ul>
<li><code>http.method</code></li>
<li><code>http.target</code></li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
</ul>
<h3 id="httpmethod"><code>[http.method]</code></h3>
<ul>
<li><code>next.span_type</code>: <code>Next.request</code>.</li>
</ul>
<p>This span is the root span for a request when Proxy runs separately from rendering and the request has no incoming trace context. Next.js forwards its context to the render, so the Proxy span and the render spans appear in one trace.</p>
<p>Attributes:</p>
<ul>
<li><code>http.method</code></li>
<li><code>http.target</code></li>
<li><code>next.span_name</code></li>
<li><code>next.span_type</code></li>
</ul>
<h3 id="start-response"><code>start response</code></h3>
<ul>
<li><code>next.span_type</code>: <code>NextNodeServer.startResponse</code>.</li>
</ul>
<p>This zero-length span represents the time when the first byte has been sent in the response.</p>
`
})
