registerDocument("/docs/app/api-reference/file-conventions/instrumentation", {
  ko: `<p><code>instrumentation.js|ts</code> 파일은 귀하의 애플리케이션에 Observability 도구를 통합하는 데 사용되며 성능과 행동을 추적하고 생산에 문제가 벌레로 변환 할 수 있습니다.</p>
<p>그것을 사용하려면 애플리케이션의 루트 또는 <a href="#/docs/app/api-reference/file-conventions/src-folder">src 폴더</a> 내부에 파일을 배치하십시오.</p>
<h2 id="exports">내보내기</h2>
<h3 id="register-optional">(선택) <code>register</code></h3>
<p>파일 내보내기 새로운 Next.js 서버 인스턴스가 시작될 때 한 번 호출되는 <code>register</code> 함수를 내보내고, 서버가 요청을 처리하기 위해 완료되어야 합니다. <code>register</code>은 async 함수가 될 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel('next-app')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel('next-app')
}</code></pre>
<h3 id="onrequesterror-optional">(선택) <code>onRequestError</code></h3>
<p>선택적으로 <code>onRequestError</code> 함수를 내보내서 서버 오류를 어떤 사용자 지정 관측성 공급자로 추적할 수 있습니다.</p>
<ul>
<li><code>onRequestError</code>에서 동기화 작업을 실행하면 기다리는지 확인하십시오. <code>onRequestError</code>은 Next.js 서버가 오류를 캡처 할 때 트리거됩니다.</li>
<li>오류 인스턴스는 Server 컴포넌트 렌더링 중에 발생하는 경우 React로 처리될 수 있으므로, 원래 오류 인스턴스가 발생하지 않을 수 있습니다. 이 발생하면 오류에 <code>digest</code> 속성을 사용하여 실제 오류 유형을 식별 할 수 있습니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>import { type Instrumentation } from 'next'

export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request,
  context
) =&gt; {
  const message = err instanceof Error ? err.message : String(err)
  const digest =
    typeof err === 'object' &amp;&amp; err !== null &amp;&amp; 'digest' in err
      ? String(err.digest)
      : undefined

  await fetch('https://.../report-error', {
    method: 'POST',
    body: JSON.stringify({
      message,
      digest,
      request,
      context,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function onRequestError(err, request, context) {
  const message = err instanceof Error ? err.message : String(err)
  const digest =
    typeof err === 'object' &amp;&amp; err !== null &amp;&amp; 'digest' in err
      ? String(err.digest)
      : undefined

  await fetch('https://.../report-error', {
    method: 'POST',
    body: JSON.stringify({
      message,
      digest,
      request,
      context,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
}</code></pre>
<h4 id="parameters">매개변수</h4>
<p>기능은 3개의 모수를 받아들입니다: <code>error</code>, <code>request</code> 및 <code>context</code>.</p>
<pre data-lang='ts title="Types"'><code>export function onRequestError(
  error: unknown,
  request: {
    path: string // resource path, e.g. /blog?name=foo
    method: string // request method. e.g. GET, POST, etc
    headers: { [key: string]: string | string[] }
  },
  context: {
    routerKind: 'Pages Router' | 'App Router' // the router type
    routePath: string // the route file path, e.g. /app/blog/[dynamic]
    routeType: 'render' | 'route' | 'action' | 'proxy' // the context in which the error occurred
    renderSource:
      | 'react-server-components'
      | 'react-server-components-payload'
      | 'server-rendering'
    revalidateReason: 'on-demand' | 'stale' | undefined // undefined is a normal request without revalidation
  }
): void | Promise&lt;void&gt;</code></pre>
<ul>
<li><code>error</code>: 붙잡은 가치는 <code>unknown</code>로 타자를 칩니다. <code>message</code> 또는 <code>digest</code> 같이 재산을 읽기 전에 그것을 좁은.</li>
<li><code>request</code>: 오류와 관련된 읽기 전용 <code>request</code> 정보.</li>
<li><code>context</code>: <code>context</code>은 오류가 발생했습니다. 이는 라우터 (App 또는 Pages Router), 및/또는 (Server Components (<code>'render'</code>), Route Handlers (<code>'route'</code>), Server Actions (<code>'action'</code>) 또는 프록시 (<code>'proxy'</code>)의 유형이 될 수 있습니다.</li>
</ul>
<h3 id="specifying-the-runtime">실행 시간 지정</h3>
<p><code>instrumentation.js</code> 파일은 Node.js와 Edge runtime 모두에서 동작하지만, 특정 실행 시간을 대상으로 <code>process.env.NEXT_RUNTIME</code>를 사용할 수 있습니다.</p>
<pre data-lang='js title="instrumentation.js"'><code>export function register() {
  if (process.env.NEXT_RUNTIME === 'edge') {
    return require('./register.edge')
  } else {
    return require('./register.node')
  }
}

export function onRequestError() {
  if (process.env.NEXT_RUNTIME === 'edge') {
    return require('./on-request-error.edge')
  } else {
    return require('./on-request-error.node')
  }
}</code></pre>
<h2 id="see-also">자주 묻는 질문</h2>
<p>배포 어댑터 및 <code>next.config.js</code> 플러그인은 <a href="#/docs/app/api-reference/config/next-config-js/instrumentationInject">instrumentationInject</a> 옵션으로 자신의 서버 계측 모듈을 추가 할 수 있습니다. <code>register</code>는 임의의 순서에서 이 파일의 앞에 주사된 단위의 내보내기, 실행합니다. Application code는 이 파일 컨벤션을 직접 사용해야 합니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>onRequestError</code> 도입, <code>instrumentation</code> 안정</td>
</tr>
<tr>
<td><code>v14.0.4</code></td>
<td><code>instrumentation</code> 용 터보팩 지원</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td><code>instrumentation</code> 실험 기능 도입</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-instrumentation">Instrumentation에 대해 자세히</h2>
<ul>
<li><a href="#/docs/app/guides/instrumentation">Instrumentation</a>: 다음에 서버 시작에서 코드를 실행하는 방법을 알아.js 앱</li>
</ul>
`,
  en: `<p>The <code>instrumentation.js|ts</code> file is used to integrate observability tools into your application, allowing you to track the performance and behavior, and to debug issues in production.</p>
<p>To use it, place the file in the <strong>root</strong> of your application or inside a <a href="#/docs/app/api-reference/file-conventions/src-folder"><code>src</code> folder</a> if using one.</p>
<h2 id="exports">Exports</h2>
<h3 id="register-optional"><code>register</code> (optional)</h3>
<p>The file exports a <code>register</code> function that is called <strong>once</strong> when a new Next.js server instance is initiated, and must complete before the server is ready to handle requests. <code>register</code> can be an async function.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel('next-app')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>import { registerOTel } from '@vercel/otel'

export function register() {
  registerOTel('next-app')
}</code></pre>
<h3 id="onrequesterror-optional"><code>onRequestError</code> (optional)</h3>
<p>You can optionally export an <code>onRequestError</code> function to track <strong>server</strong> errors to any custom observability provider.</p>
<ul>
<li>If you're running any async tasks in <code>onRequestError</code>, make sure they're awaited. <code>onRequestError</code> will be triggered when the Next.js server captures the error.</li>
<li>The <code>error</code> instance might not be the original error instance thrown, as it may be processed by React if encountered during Server Components rendering. If this happens, you can use <code>digest</code> property on an error to identify the actual error type.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>import { type Instrumentation } from 'next'

export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request,
  context
) =&gt; {
  const message = err instanceof Error ? err.message : String(err)
  const digest =
    typeof err === 'object' &amp;&amp; err !== null &amp;&amp; 'digest' in err
      ? String(err.digest)
      : undefined

  await fetch('https://.../report-error', {
    method: 'POST',
    body: JSON.stringify({
      message,
      digest,
      request,
      context,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function onRequestError(err, request, context) {
  const message = err instanceof Error ? err.message : String(err)
  const digest =
    typeof err === 'object' &amp;&amp; err !== null &amp;&amp; 'digest' in err
      ? String(err.digest)
      : undefined

  await fetch('https://.../report-error', {
    method: 'POST',
    body: JSON.stringify({
      message,
      digest,
      request,
      context,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
}</code></pre>
<h4 id="parameters">Parameters</h4>
<p>The function accepts three parameters: <code>error</code>, <code>request</code>, and <code>context</code>.</p>
<pre data-lang='ts title="Types"'><code>export function onRequestError(
  error: unknown,
  request: {
    path: string // resource path, e.g. /blog?name=foo
    method: string // request method. e.g. GET, POST, etc
    headers: { [key: string]: string | string[] }
  },
  context: {
    routerKind: 'Pages Router' | 'App Router' // the router type
    routePath: string // the route file path, e.g. /app/blog/[dynamic]
    routeType: 'render' | 'route' | 'action' | 'proxy' // the context in which the error occurred
    renderSource:
      | 'react-server-components'
      | 'react-server-components-payload'
      | 'server-rendering'
    revalidateReason: 'on-demand' | 'stale' | undefined // undefined is a normal request without revalidation
  }
): void | Promise&lt;void&gt;</code></pre>
<ul>
<li><code>error</code>: The caught value is typed as <code>unknown</code>. Narrow it before reading properties like <code>message</code> or <code>digest</code>.</li>
<li><code>request</code>: Read-only request information associated with the error.</li>
<li><code>context</code>: The context in which the error occurred. This can be the type of router (App or Pages Router), and/or (Server Components (<code>'render'</code>), Route Handlers (<code>'route'</code>), Server Actions (<code>'action'</code>), or Proxy (<code>'proxy'</code>)).</li>
</ul>
<h3 id="specifying-the-runtime">Specifying the runtime</h3>
<p>The <code>instrumentation.js</code> file works in both the Node.js and Edge runtime, however, you can use <code>process.env.NEXT_RUNTIME</code> to target a specific runtime.</p>
<pre data-lang='js title="instrumentation.js"'><code>export function register() {
  if (process.env.NEXT_RUNTIME === 'edge') {
    return require('./register.edge')
  } else {
    return require('./register.node')
  }
}

export function onRequestError() {
  if (process.env.NEXT_RUNTIME === 'edge') {
    return require('./on-request-error.edge')
  } else {
    return require('./on-request-error.node')
  }
}</code></pre>
<h2 id="see-also">See also</h2>
<p>Deployment adapters and <code>next.config.js</code> plugins can add their own server instrumentation modules with the <a href="#/docs/app/api-reference/config/next-config-js/instrumentationInject"><code>instrumentationInject</code></a> option. The <code>register</code> exports of injected modules run before this file's, in array order. Application code should continue to use this file convention directly.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>onRequestError</code> introduced, <code>instrumentation</code> stable</td>
</tr>
<tr>
<td><code>v14.0.4</code></td>
<td>Turbopack support for <code>instrumentation</code></td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td><code>instrumentation</code> introduced as an experimental feature</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-instrumentation">Learn more about Instrumentation</h2>
<ul>
<li><a href="#/docs/app/guides/instrumentation">Instrumentation</a>: Learn how to use instrumentation to run code at server startup in your Next.js app</li>
</ul>
`
})
