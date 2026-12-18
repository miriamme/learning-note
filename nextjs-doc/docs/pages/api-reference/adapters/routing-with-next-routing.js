registerDocument("/docs/pages/api-reference/adapters/routing-with-next-routing", {
  ko: `<p><a href="https://www.npmjs.com/package/@next/routing">@next/routing</a>을 사용하여 <code>onBuildComplete</code> 데이터와 일치하는 행동을 재현합니다.</p>
<pre data-lang="typescript"><code>import { resolveRoutes } from '@next/routing'

const pathnames = [
  ...outputs.pages,
  ...outputs.pagesApi,
  ...outputs.appPages,
  ...outputs.appRoutes,
  ...outputs.staticFiles,
].map((output) =&gt; output.pathname)

const result = await resolveRoutes({
  url: new URL(requestUrl),
  buildId,
  basePath: config.basePath || '',
  i18n: config.i18n,
  headers: new Headers(requestHeaders),
  requestBody, // ReadableStream
  pathnames,
  routes: routing,
  invokeMiddleware: async (ctx) =&gt; {
    // platform-specific middleware invocation
    return {}
  },
})

if (result.resolvedPathname) {
  console.log('Resolved pathname:', result.resolvedPathname)
  console.log('Resolved query:', result.resolvedQuery)
  console.log('Invocation target:', result.invocationTarget)
}</code></pre>
<p><code>resolveRoutes()</code> 반환:</p>
<ul>
<li><code>middlewareResponded</code>: <code>true</code>는 이미 응답을 보냈습니다 때 ( 어댑터는 엔트리포인트를 호출하지 않아야 함).</li>
<li><code>externalRewrite</code>: <code>URL</code>는 외부의 리깅 대상에 해결 될 때.</li>
<li><code>redirect</code>: <code>url</code> (<code>URL</code>)와 <code>status</code>를 가진 목표는 요청이 리디렉션될 때.</li>
<li><code>resolvedPathname</code>: Next.js routing에 의해 선택된 경로 경로. 동적 경로의 경우, 이것은 <code>/blog/[slug]</code>와 같은 일치한 경로 템플릿입니다.</li>
<li><code>resolvedQuery</code>: 리깅 또는 미들웨어가 추가되거나 검색 퍼레이드를 대체한 후 최종 쿼리.</li>
<li><code>invocationTarget</code>: 구체적인 경로명과 일치한 경로을 호출하는 쿼리.</li>
<li><code>resolvedHeaders</code>: 어떤 헤더가 추가되거나 수정된 것을 포함하는 <code>Headers</code> 객체.</li>
<li><code>status</code>: HTTP <code>status</code> 코드 설정 (리디렉션 또는 리깅 규칙에서 예를 들어).</li>
<li><code>routeMatches</code>: 동적 경로 세그먼트에서 추출된 일치의 기록.</li>
</ul>
<p>예를 들어, <code>/blog/post-1?draft=1</code>이 <code>/blog/[slug]?slug=post-1</code> 일치하면 <code>resolvedPathname</code>는 <code>/blog/[slug]</code>이고 <code>invocationTarget.pathname</code>는 <code>/blog/post-1</code>입니다.</p>
`,
  en: `<p>You can use <a href="https://www.npmjs.com/package/@next/routing"><code>@next/routing</code></a> to reproduce Next.js route matching behavior with data from <code>onBuildComplete</code>.</p>
<pre data-lang="typescript"><code>import { resolveRoutes } from '@next/routing'

const pathnames = [
  ...outputs.pages,
  ...outputs.pagesApi,
  ...outputs.appPages,
  ...outputs.appRoutes,
  ...outputs.staticFiles,
].map((output) =&gt; output.pathname)

const result = await resolveRoutes({
  url: new URL(requestUrl),
  buildId,
  basePath: config.basePath || '',
  i18n: config.i18n,
  headers: new Headers(requestHeaders),
  requestBody, // ReadableStream
  pathnames,
  routes: routing,
  invokeMiddleware: async (ctx) =&gt; {
    // platform-specific middleware invocation
    return {}
  },
})

if (result.resolvedPathname) {
  console.log('Resolved pathname:', result.resolvedPathname)
  console.log('Resolved query:', result.resolvedQuery)
  console.log('Invocation target:', result.invocationTarget)
}</code></pre>
<p><code>resolveRoutes()</code> returns:</p>
<ul>
<li><code>middlewareResponded</code>: <code>true</code> when middleware already sent a response (the adapter should not invoke an entrypoint).</li>
<li><code>externalRewrite</code>: A <code>URL</code> when routing resolved to an external rewrite destination.</li>
<li><code>redirect</code>: An object with <code>url</code> (<code>URL</code>) and <code>status</code> when the request should be redirected.</li>
<li><code>resolvedPathname</code>: The route pathname selected by Next.js routing. For dynamic routes, this is the matched route template such as <code>/blog/[slug]</code>.</li>
<li><code>resolvedQuery</code>: The final query after rewrites or middleware have added or replaced search params.</li>
<li><code>invocationTarget</code>: The concrete pathname and query to invoke for the matched route.</li>
<li><code>resolvedHeaders</code>: A <code>Headers</code> object containing any headers added or modified during routing.</li>
<li><code>status</code>: An HTTP status code set by routing (for example from a redirect or rewrite rule).</li>
<li><code>routeMatches</code>: A record of named matches extracted from dynamic route segments.</li>
</ul>
<p>For example, if <code>/blog/post-1?draft=1</code> matches <code>/blog/[slug]?slug=post-1</code>, <code>resolvedPathname</code> is <code>/blog/[slug]</code> while <code>invocationTarget.pathname</code> is <code>/blog/post-1</code>.</p>
`
})
