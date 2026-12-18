registerDocument("/docs/app/api-reference/config/next-config-js/instrumentationInject", {
  ko: `<p><code>instrumentationInject</code> 옵션은 <a href="#/docs/app/api-reference/file-conventions/instrumentation#register-optional">register</a> 및 <a href="#/docs/app/api-reference/file-conventions/instrumentation#onrequesterror-optional">onRequestError</a> 내보내기이 프로젝트의 <a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation.{js,ts}</a> 파일과 함께 서버에서 실행되는 모듈의 목록입니다.</p>
<p>이 옵션은 주로 배포 어댑터 및 <code>next.config.js</code> 플러그인 (예를 들어, 어댑터의 수정Config 또는 프로젝트의 구성을 확장하는 래퍼)에 사용됩니다. 이 문서는 OpenTelemetry tracing과 같은 기본 계측을 제공하거나, 모든 프로젝트에 대한 권한이 없거나, 계측 파일을 수정할 수 있습니다. Application code는 일반적으로 Instrumentation.{js,ts} 파일 규칙을 직접 사용해야 합니다. <a href="#/docs/app/api-reference/adapters/api-reference#async-modifyconfigconfig-context">↗ modifyConfig</a> <a href="#/docs/app/api-reference/file-conventions/instrumentation">↗ instrumentation.{js,ts}</a></p>
<p>플러그인은 일반적으로 프로젝트가 이미 구성 된 모든 모듈을 추가합니다.</p>
<pre data-lang='js title="withMyInstrumentation.js"'><code>module.exports = function withMyInstrumentation(nextConfig = {}) {
  return {
    ...nextConfig,
    instrumentationInject: [
      ...(nextConfig.instrumentationInject ?? []),
      'my-instrumentation-package/server',
    ],
  }
}</code></pre>
<p>그것은 또한 직접 놓일 수 있습니다:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  instrumentationInject: ['my-tracing-package', './lib/tracing.js'],
}</code></pre>
<p>각 항목</p>
<ul>
<li>프로젝트 루트에서 해결 된 bare npm 패키지 이름.</li>
<li>프로젝트 루트와 관련된 경로.</li>
<li>절대 경로.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>프로젝트의 <code>instrumentation</code> 파일처럼, 주사된 모듈은 Node.js와 Edge runtimes 모두에서 실행할 수 있습니다. <code>process.env.NEXT_RUNTIME</code>를 사용하여 특정 실행 시간을 타겟으로 합니다. <a href="#/docs/app/api-reference/file-conventions/instrumentation#specifying-the-runtime">↗ target a specific runtime</a></p>
</blockquote>
<h2 id="execution-order">실행 명령</h2>
<p><code>register</code> 내보내기은 이 순서에 서버에서 실행:</p>
<ol>
<li><code>instrumentationInject</code>의 각 항목, 배열 순서에서.</li>
<li>프로젝트의 <code>instrumentation.{js,ts}</code> 파일, 만약 현재.</li>
</ol>
<p>주사된 모듈의 <code>onRequestError</code> 내보내기과 프로젝트의 파일이 동시 실행되므로 느린 핸들러는 다른 사람을 지연시키지 않습니다. 한 모듈의 내보내기에 의해 오류가 발생하지 않습니다 다른 사람을 실행에서 중지, 그리고 Next.js는 그들 모두 실행 후 그것을 재화. 1개 이상의 내보내기이 던지면, Next.js는 모든 오류를 보유하는 <code>AggregateError</code>를 던졌습니다.</p>
<p><code>register</code> 내부 설정 코드를 유지하십시오. 모듈의 최상위에서 오류가 발생하면 프로젝트의 <code>instrumentation</code> 파일을 포함하여 실행중인 모듈의 모든 모듈을 중지 할 수 있습니다.</p>
<h2 id="version-history">버전의 역사</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.5.0</code></td>
<td><code>instrumentationInject</code> 소개</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>instrumentationInject</code> option is a list of modules whose <a href="#/docs/app/api-reference/file-conventions/instrumentation#register-optional"><code>register</code></a> and <a href="#/docs/app/api-reference/file-conventions/instrumentation#onrequesterror-optional"><code>onRequestError</code></a> exports run on the server together with the project's <a href="#/docs/app/api-reference/file-conventions/instrumentation"><code>instrumentation.{js,ts}</code></a> file.</p>
<p>This option is primarily intended for <strong>deployment adapters and <code>next.config.js</code> plugins</strong> (for example, an adapter's <a href="#/docs/app/api-reference/adapters/api-reference#async-modifyconfigconfig-context"><code>modifyConfig</code></a>, or a wrapper that extends a project's config). It lets them supply default instrumentation, such as OpenTelemetry tracing, without requiring every project to author or modify an <code>instrumentation</code> file. Application code should generally continue to use the <a href="#/docs/app/api-reference/file-conventions/instrumentation"><code>instrumentation.{js,ts}</code></a> file convention directly.</p>
<p>A plugin typically appends its own module to whatever the project already has configured:</p>
<pre data-lang='js title="withMyInstrumentation.js"'><code>module.exports = function withMyInstrumentation(nextConfig = {}) {
  return {
    ...nextConfig,
    instrumentationInject: [
      ...(nextConfig.instrumentationInject ?? []),
      'my-instrumentation-package/server',
    ],
  }
}</code></pre>
<p>It can also be set directly:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  instrumentationInject: ['my-tracing-package', './lib/tracing.js'],
}</code></pre>
<p>Each entry is one of:</p>
<ul>
<li>A bare npm package name, resolved from the project root.</li>
<li>A path relative to the project root.</li>
<li>An absolute path.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Like the project's <code>instrumentation</code> file, injected modules can run in both the Node.js and Edge runtimes. Use <code>process.env.NEXT_RUNTIME</code> to <a href="#/docs/app/api-reference/file-conventions/instrumentation#specifying-the-runtime">target a specific runtime</a>.</p>
</blockquote>
<h2 id="execution-order">Execution order</h2>
<p>The <code>register</code> exports run on the server in this order:</p>
<ol>
<li>Each entry in <code>instrumentationInject</code>, in array order.</li>
<li>The project's <code>instrumentation.{js,ts}</code> file, if present.</li>
</ol>
<p>The <code>onRequestError</code> exports of the injected modules and the project's file run concurrently, so a slow handler does not delay the others. An error thrown by one module's export does not stop the others from running, and Next.js rethrows it after all of them have run. If more than one export throws, Next.js throws an <code>AggregateError</code> that holds every error.</p>
<p>Keep setup code inside <code>register</code>. An error thrown at the top level of a module can stop all of the modules from running, including the project's <code>instrumentation</code> file.</p>
<h2 id="version-history">Version history</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.5.0</code></td>
<td><code>instrumentationInject</code> introduced</td>
</tr>
</tbody></table>
`
})
