registerDocument("/docs/app/api-reference/config/next-config-js/instrumentationClientInject", {
  ko: `<p><code>instrumentationClientInject</code>은 React 하이드레이션의 앞에 사용자 <a href="#/docs/app/api-reference/file-conventions/instrumentation-client">instrumentation-client.{js,ts}</a> 파일 실행 전에 클라이언트에 가져올 모듈의 목록입니다.</p>
<p>이 옵션은 주로 <code>next.config.js</code> 플러그인 (예를 들어, <code>withSentry</code> 또는 <code>withAnalytics</code>와 같은 래퍼 프로젝트의 구성을 확장)에 대한 것입니다. 이 플러그인은 자체 클라이언트 계측 모듈을 주입합니다. 탐색 후크를 포함 — 저자에 대한 모든 프로젝트를 요구하거나 <code>instrumentation-client</code> 파일을 수정하지 않고. 신청 부호는 일반적으로 <a href="#/docs/app/api-reference/file-conventions/instrumentation-client">instrumentation-client.{js,ts}</a> 파일 규칙을 직접 사용해야 합니다.</p>
<p>플러그인은 일반적으로 프로젝트가 이미 구성 된 모든 모듈을 추가합니다.</p>
<pre data-lang='js title="withMyInstrumentation.js"'><code>module.exports = function withMyInstrumentation(nextConfig = {}) {
  return {
    ...nextConfig,
    instrumentationClientInject: [
      ...(nextConfig.instrumentationClientInject ?? []),
      'my-instrumentation-package/client',
    ],
  }
}</code></pre>
<p>그것은 또한 직접 놓일 수 있습니다:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  instrumentationClientInject: [
    'my-analytics-package',
    './lib/sentry-client.js',
  ],
}</code></pre>
<p>각 항목</p>
<ul>
<li>프로젝트 <code>node_modules</code>에서 해결된 바 npm 패키지 이름.</li>
<li>프로젝트 루트와 관련된 경로.</li>
</ul>
<h2 id="execution-order">실행 명령</h2>
<p>모듈은 이 순서에 있는 클라이언트에 뛰기:</p>
<ol>
<li><code>instrumentationClientInject</code>의 각 항목, 배열 순서에서.</li>
<li>프로젝트의 <code>instrumentation-client.{js,ts}</code> 파일, 만약 현재.</li>
<li>React 하이드레이션.</li>
</ol>
<h2 id="router-navigation-hook">라우터 네비게이션 후크</h2>
<p>각 주사된 단위는 선택적으로 <code>instrumentation-client</code> 파일 규칙을 위해 문서화되는 것과 동일한 서명을 가진 <code>onRouterTransitionStart</code> 기능을 내보내기할지도 모릅니다. Next.js는 각 탐색에 모든 내보내기 <code>onRouterTransitionStart</code>에 팬이 닿는 단일 후크를 구성하여 배열 순서로 호출하여 사용자 파일의 후크가 지속됩니다. <a href="#/docs/app/api-reference/file-conventions/instrumentation-client#router-navigation-tracking">↗ instrumentation-client file convention</a></p>
<pre data-lang='js title="lib/sentry-client.js"'><code>// Side-effectful setup runs at load time.
setupSentry()

export function onRouterTransitionStart(url, navigationType) {
  recordNavigationBreadcrumb(url, navigationType)
}</code></pre>
<p><code>onRouterTransitionStart</code>을 내보내지 않는 모듈은 탐색 중에 건너 뛰고 있습니다.</p>
<h2 id="version-history">버전의 역사</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>instrumentationClientInject</code> 소개</td>
</tr>
</tbody></table>
`,
  en: `<p><code>instrumentationClientInject</code> is a list of modules that are imported on the client for their side effects before the user's <a href="#/docs/app/api-reference/file-conventions/instrumentation-client"><code>instrumentation-client.{js,ts}</code></a> file runs, ahead of React hydration.</p>
<p>This option is primarily intended for <strong><code>next.config.js</code> plugins</strong> (for example, wrappers like <code>withSentry</code> or <code>withAnalytics</code> that extend a project's config). It lets such a plugin inject its own client instrumentation module — including a navigation hook — without requiring every project to author or modify an <code>instrumentation-client</code> file. Application code should generally continue to use the <a href="#/docs/app/api-reference/file-conventions/instrumentation-client"><code>instrumentation-client.{js,ts}</code></a> file convention directly.</p>
<p>A plugin typically appends its own module to whatever the project already has configured:</p>
<pre data-lang='js title="withMyInstrumentation.js"'><code>module.exports = function withMyInstrumentation(nextConfig = {}) {
  return {
    ...nextConfig,
    instrumentationClientInject: [
      ...(nextConfig.instrumentationClientInject ?? []),
      'my-instrumentation-package/client',
    ],
  }
}</code></pre>
<p>It can also be set directly:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  instrumentationClientInject: [
    'my-analytics-package',
    './lib/sentry-client.js',
  ],
}</code></pre>
<p>Each entry is one of:</p>
<ul>
<li>A bare npm package name, resolved from the project's <code>node_modules</code>.</li>
<li>A path relative to the project root.</li>
</ul>
<h2 id="execution-order">Execution order</h2>
<p>Modules run on the client in this order:</p>
<ol>
<li>Each entry in <code>instrumentationClientInject</code>, in array order.</li>
<li>The project's <code>instrumentation-client.{js,ts}</code> file, if present.</li>
<li>React hydration.</li>
</ol>
<h2 id="router-navigation-hook">Router navigation hook</h2>
<p>Each injected module may optionally export an <code>onRouterTransitionStart</code> function with the same signature as the one documented for the <a href="#/docs/app/api-reference/file-conventions/instrumentation-client#router-navigation-tracking"><code>instrumentation-client</code> file convention</a>. Next.js composes a single hook that fans out to every exported <code>onRouterTransitionStart</code> on each navigation, calling them in array order, with the user file's hook running last.</p>
<pre data-lang='js title="lib/sentry-client.js"'><code>// Side-effectful setup runs at load time.
setupSentry()

export function onRouterTransitionStart(url, navigationType) {
  recordNavigationBreadcrumb(url, navigationType)
}</code></pre>
<p>Modules that do not export <code>onRouterTransitionStart</code> are skipped during navigation.</p>
<h2 id="version-history">Version history</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>instrumentationClientInject</code> introduced</td>
</tr>
</tbody></table>
`
})
