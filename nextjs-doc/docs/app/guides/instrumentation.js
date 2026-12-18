registerDocument("/docs/app/guides/instrumentation", {
  ko: `<p>계측은 코드를 사용하여 모니터링 및 로깅 도구를 애플리케이션에 통합합니다. 이 기능을 사용하면 애플리케이션의 성능과 행동을 추적하고 생산에 문제가 벌레 수 있습니다.</p>
<h2 id="convention">협약</h2>
<p>계측을 설정하려면 프로젝트의 루트 디렉터리에 <code>instrumentation.ts|js</code> 파일을 만듭니다 (또는 <a href="#/docs/app/api-reference/file-conventions/src-folder">src</a> 폴더 내부에 하나 사용).</p>
<p>그런 다음 파일에 <code>register</code> 기능을 내보내십시오. 이 기능은 새 Next.js 서버 인스턴스가 시작되면 호출되며 서버가 요청을 처리 할 준비가되기 전에 완료해야 합니다.</p>
<p>예를 들어, <a href="https://opentelemetry.io/">OpenTelemetry</a> 및 <a href="https://vercel.com/docs/tracing/instrumentation">@vercel/otel</a>과 함께 Next.js를 사용하려면:</p>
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
<p>OpenTelemetry 예제를 사용하여 Next.js를 참조하십시오. <a href="https://github.com/vercel/next.js/tree/canary/examples/with-opentelemetry">↗ Next.js with OpenTelemetry example</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>계측 파일은 프로젝트의 뿌리에 있어야하며 앱이나 페이지 디렉터리에 있지 않습니다. <code>src</code> 폴더를 사용한다면 <code>src</code> 내부 페이지와 앱 내부의 파일을 배치하십시오.</li>
<li><code>pageExtensions</code> 구성 옵션을 사용하여 스프릭스를 추가하려면 <code>instrumentation</code> 파일 이름을 수정해야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/pageExtensions">↗ pageExtensions config option</a></li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="importing-files-with-side-effects">부작용을 가진 파일 가져 오기</h3>
<p>때로는 부작용 때문에 코드를 가져 오기에 유용 할 수 있습니다. 예를 들어, 글로벌 변수의 집합을 정의하는 파일을 가져올 수 있지만, 명시적으로 코드를 사용하여 가져온 파일을 사용할 수 없습니다. 이제는 여전히 글로벌 변수에 액세스 할 수 있습니다 패키지 선언.</p>
<p><code>register</code> 함수 내에서 JavaScript <code>import</code> 구문을 사용하여 파일을 가져 오는 것이 좋습니다. 다음 예제는 <code>import</code>의 기본 사용량을 <code>register</code> 함수에 보여줍니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>export async function register() {
  await import('package-with-side-effect')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function register() {
  await import('package-with-side-effect')
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>register</code> 함수 안에 파일을 가져올 것을 권장합니다. 이 작업을 수행하면 코드의 한 곳에서 모든 부작용을 파악하고, 파일의 상단에 글로벌로 가져 오기에서 모든 무인한 결과를 피할 수 있습니다.</p>
</blockquote>
<h3 id="importing-runtime-specific-code">importing runtime-specific code</h3>
<p>Next.js는 모든 환경에서 <code>register</code>을 호출하므로 특정 실행 시간을 지원하지 않는 코드 (예 : Edge 또는 Node.js)를 반드시 반드시 가져야 합니다. 현재 환경을 얻기 위해 <code>NEXT_RUNTIME</code> 환경 변수를 사용할 수 있습니다. <a href="#/docs/app/api-reference/edge">↗ Edge or Node.js</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation-node')
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    await import('./instrumentation-edge')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation-node')
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    await import('./instrumentation-edge')
  }
}</code></pre>
<h2 id="learn-more-about-instrumentation">Instrumentation에 대해 자세히</h2>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation.js</a>: instrumentation.js 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<p>Instrumentation is the process of using code to integrate monitoring and logging tools into your application. This allows you to track the performance and behavior of your application, and to debug issues in production.</p>
<h2 id="convention">Convention</h2>
<p>To set up instrumentation, create <code>instrumentation.ts|js</code> file in the <strong>root directory</strong> of your project (or inside the <a href="#/docs/app/api-reference/file-conventions/src-folder"><code>src</code></a> folder if using one).</p>
<p>Then, export a <code>register</code> function in the file. This function will be called <strong>once</strong> when a new Next.js server instance is initiated, and must complete before the server is ready to handle requests.</p>
<p>For example, to use Next.js with <a href="https://opentelemetry.io/">OpenTelemetry</a> and <a href="https://vercel.com/docs/tracing/instrumentation">@vercel/otel</a>:</p>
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
<p>See the <a href="https://github.com/vercel/next.js/tree/canary/examples/with-opentelemetry">Next.js with OpenTelemetry example</a> for a complete implementation.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <code>instrumentation</code> file should be in the root of your project and not inside the <code>app</code> or <code>pages</code> directory. If you're using the <code>src</code> folder, then place the file inside <code>src</code> alongside <code>pages</code> and <code>app</code>.</li>
<li>If you use the <a href="#/docs/app/api-reference/config/next-config-js/pageExtensions"><code>pageExtensions</code> config option</a> to add a suffix, you will also need to update the <code>instrumentation</code> filename to match.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="importing-files-with-side-effects">Importing files with side effects</h3>
<p>Sometimes, it may be useful to import a file in your code because of the side effects it will cause. For example, you might import a file that defines a set of global variables, but never explicitly use the imported file in your code. You would still have access to the global variables the package has declared.</p>
<p>We recommend importing files using JavaScript <code>import</code> syntax within your <code>register</code> function. The following example demonstrates a basic usage of <code>import</code> in a <code>register</code> function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>export async function register() {
  await import('package-with-side-effect')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function register() {
  await import('package-with-side-effect')
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>We recommend importing the file from within the <code>register</code> function, rather than at the top of the file. By doing this, you can colocate all of your side effects in one place in your code, and avoid any unintended consequences from importing globally at the top of the file.</p>
</blockquote>
<h3 id="importing-runtime-specific-code">Importing runtime-specific code</h3>
<p>Next.js calls <code>register</code> in all environments, so it's important to conditionally import any code that doesn't support specific runtimes (e.g. <a href="#/docs/app/api-reference/edge">Edge or Node.js</a>). You can use the <code>NEXT_RUNTIME</code> environment variable to get the current environment:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation.ts"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation-node')
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    await import('./instrumentation-edge')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation.js"'><code>export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation-node')
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    await import('./instrumentation-edge')
  }
}</code></pre>
<h2 id="learn-more-about-instrumentation">Learn more about Instrumentation</h2>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation.js</a>: API reference for the instrumentation.js file.</li>
</ul>
`
})
