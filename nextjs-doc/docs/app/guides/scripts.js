registerDocument("/docs/app/guides/scripts", {
  ko: `<h3 id="layout-scripts">레이아웃 스크립트</h3>
<p>여러 경로를 위한 제3자 스크립트를 로드하려면 <code>next/script</code>을 가져와 레이아웃 컴포넌트에서 직접 스크립트를 포함:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import Script from 'next/script'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;&gt;
      &lt;section&gt;{children}&lt;/section&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import Script from 'next/script'

export default function DashboardLayout({ children }) {
  return (
    &lt;&gt;
      &lt;section&gt;{children}&lt;/section&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>제3자 스크립트는 폴더 경로(예: 폴더 경로)가 표를 붙일 때문됩니다. <code>dashboard/page.js</code>) 또는 어떤 배열 경로 (예를들면. <code>dashboard/settings/page.js</code>)는 사용자에 의해 접근된다. Next.js는 스크립트가 한 번만 로드되므로, 사용자가 동일한 레이아웃에서 여러 루트를 탐색하더라도 합니다.</p>
<h3 id="application-scripts">Application Scripts</h3>
<p>모든 경로에 대한 타사 스크립트를로드하려면 <code>next/script</code>을 가져와 루트 레이아웃에서 직접 스크립트를 포함한다 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>이 스크립트는 애플리케이션에 접근할 때 로드 및 실행할 것입니다. Next.js는 사용자가 여러 페이지를 탐색하더라도 사용자가 한 번만 로드할 수 있도록 합니다.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>특정 페이지 또는 레이아웃에 있는 제3자 스크립트를 포함해서만 권장하며, 불필요한 영향을 최소화할 수 있습니다.</p>
</blockquote>
<h3 id="strategy">전략</h3>
<p><code>next/script</code>의 기본 동작은 어떤 페이지나 레이아웃에서 제3자 스크립트를 로드할 수 있지만 <code>strategy</code> 속성을 사용하여 로드 동작을 미세 조정할 수 있습니다.</p>
<ul>
<li><code>beforeInteractive</code>: Next.js 코드의 앞에 스크립트를 로드하고, 모든 페이지의 하이드레이션가 발생하기 전에.</li>
<li><code>afterInteractive</code>: (과태) 스크립트를 초기에로드하지만 페이지의 하이드레이션 후 발생합니다.</li>
<li><code>lazyOnload</code>: 브라우저 idle 시간 동안 나중에 스크립트를로드합니다.</li>
<li><code>worker</code>: (experimental) 웹 <code>worker</code>에서 스크립트를로드합니다.</li>
</ul>
<p><a href="#/docs/app/api-reference/components/script#strategy">next/script</a> API 참조 문서에 대한 자세한 내용은 각 전략과 사용 사례를 참조하십시오.</p>
<h3 id="offloading-scripts-to-a-web-worker-experimental">웹 작업자에 스크립트를 해제 (experimental)</h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>worker</code> 전략은 아직 안정되지 않고 App Router에서 작동하지 않습니다. 주의와 함께 사용하십시오.</p>
</blockquote>
<p><code>worker</code> 전략을 사용하는 스크립트는 <a href="https://partytown.qwik.dev/">Partytown</a>과 웹 <code>worker</code>에서 해제되고 실행됩니다. 이것은 애플리케이션 코드의 나머지 부분에 메인 스레드를 변형하여 사이트의 성능을 향상시킬 수 있습니다.</p>
<p>이 전략은 여전히 실험적이며 <code>nextScriptWorkers</code> 플래그가 <code>next.config.js</code>에서 활성화 된 경우만 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    nextScriptWorkers: true,
  },
}</code></pre>
<p>그런 다음 개발 서버를 실행하고 Next.js는 필요한 패키지의 설치를 통해 설정을 완료합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev</code></pre>
<p>이러한 지침을 볼 수 있습니다: <code>npm install @qwik.dev/partytown</code>을 실행하여 Partytown을 설치하십시오.</p>
<p>설정이 완료되면 <code>strategy="worker"</code>을 정의하면 자동으로 애플리케이션에서 Partytown을 즉시 삭제하고 웹 작업자에게 스크립트를 해제합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/home.tsx"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/home.js"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>웹 작업자에 타사 스크립트를로드 할 때 고려해야 할 거래 오프의 수는 있습니다. 자세한 내용은 Partytown의 <a href="https://partytown.qwik.dev/trade-offs">tradeoffs</a> 문서를 참조하십시오.</p>
<h3 id="inline-scripts">인라인 스크립트</h3>
<p>인라인 스크립트, 또는 스크립트는 외부 파일에서로드되지 않으며 스크립트 컴포넌트에 의해 지원됩니다. 그들은 curly braces 내에서 JavaScript를 배치하여 작성 될 수 있습니다.</p>
<pre data-lang="jsx"><code>&lt;Script id="show-banner"&gt;
  {\`document.getElementById('banner').classList.remove('hidden')\`}
&lt;/Script&gt;</code></pre>
<p>또는 <code>dangerouslySetInnerHTML</code> 속성을 사용하여:</p>
<pre data-lang="jsx"><code>&lt;Script
  id="show-banner"
  dangerouslySetInnerHTML={{
    __html: \`document.getElementById('banner').classList.remove('hidden')\`,
  }}
/&gt;</code></pre>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>id</code> 속성은 Next.js를 위해 인라인 스크립트에 할당되어야하며 스크립트를 최적화해야 합니다.</p>
</blockquote>
<h3 id="executing-additional-code">추가 코드를 실행</h3>
<p>Event Handlers는 특정 이벤트가 발생한 후 추가 코드를 실행하기 위해 Script 컴포넌트와 함께 사용될 수 있습니다.</p>
<ul>
<li><code>onLoad</code>: 스크립트가 로딩된 후 코드 실행.</li>
<li><code>onReady</code>: 스크립트가 로딩을 완료한 후 코드 실행 및 매번 컴포넌트가 장착됩니다.</li>
<li><code>onError</code>: 스크립트가 로드될 때 코드 실행.</li>
</ul>
<p>이 핸들러는 <code>next/script</code>이 가져오기되고 클라이언트 컴포넌트의 내부에 사용됩니다 때만 작동합니다. 클라이언트 항목 포인트를 만들려면, 파일 상단의 <code>"use client"</code>를 추가, 가져 오기 전에: <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onLoad={() =&gt; {
          console.log('Script has loaded')
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onLoad={() =&gt; {
          console.log('Script has loaded')
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><a href="#/docs/app/api-reference/components/script#onload">next/script</a> API 참조를 참조하여 각 이벤트 핸들러에 대해 자세히 알아보세요.</p>
<h3 id="additional-attributes">추가 속성</h3>
<p><a href="https://developer.mozilla.org/docs/Web/HTML/Global_attributes/nonce">nonce</a> 또는 사용자 정의 데이터 속성과 같은 스크립트 컴포넌트에 의해 사용되지 않는 <code>&lt;script&gt;</code> 요소에 할당 될 수있는 많은 DOM 속성이 있습니다. 추가 속성을 포함하면 자동으로 HTML에 포함 된 최종 최적화 된 <code>&lt;script&gt;</code> 요소에 전달됩니다. <a href="https://developer.mozilla.org/docs/Web/HTML/Global_attributes/data-*">↗ custom data attributes</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        id="example-script"
        nonce="XUENAJFW"
        data-test="script"
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        id="example-script"
        nonce="XUENAJFW"
        data-test="script"
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="api-reference">API 레퍼런스</h2>
<p>next/script API에 대해 자세히 알아보세요.</p>
<ul>
<li>스크립트 컴포넌트: 내장된 \`next/script\` 컴포넌트를 사용하여 Next.js 애플리케이션에서 제3자 스크립트를 최적화합니다. <a href="#/docs/app/api-reference/components/script">↗ Script 컴포넌트</a></li>
</ul>
`,
  en: `<h3 id="layout-scripts">Layout Scripts</h3>
<p>To load a third-party script for multiple routes, import <code>next/script</code> and include the script directly in your layout component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import Script from 'next/script'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;&gt;
      &lt;section&gt;{children}&lt;/section&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import Script from 'next/script'

export default function DashboardLayout({ children }) {
  return (
    &lt;&gt;
      &lt;section&gt;{children}&lt;/section&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>The third-party script is fetched when the folder route (e.g. <code>dashboard/page.js</code>) or any nested route (e.g. <code>dashboard/settings/page.js</code>) is accessed by the user. Next.js will ensure the script will <strong>only load once</strong>, even if a user navigates between multiple routes in the same layout.</p>
<h3 id="application-scripts">Application Scripts</h3>
<p>To load a third-party script for all routes, import <code>next/script</code> and include the script directly in your root layout:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>This script will load and execute when <em>any</em> route in your application is accessed. Next.js will ensure the script will <strong>only load once</strong>, even if a user navigates between multiple pages.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>We recommend only including third-party scripts in specific pages or layouts in order to minimize any unnecessary impact to performance.</p>
</blockquote>
<h3 id="strategy">Strategy</h3>
<p>Although the default behavior of <code>next/script</code> allows you to load third-party scripts in any page or layout, you can fine-tune its loading behavior by using the <code>strategy</code> property:</p>
<ul>
<li><code>beforeInteractive</code>: Load the script before any Next.js code and before any page hydration occurs.</li>
<li><code>afterInteractive</code>: (<strong>default</strong>) Load the script early but after some hydration on the page occurs.</li>
<li><code>lazyOnload</code>: Load the script later during browser idle time.</li>
<li><code>worker</code>: (experimental) Load the script in a web worker.</li>
</ul>
<p>Refer to the <a href="#/docs/app/api-reference/components/script#strategy"><code>next/script</code></a> API reference documentation to learn more about each strategy and their use cases.</p>
<h3 id="offloading-scripts-to-a-web-worker-experimental">Offloading Scripts To A Web Worker (experimental)</h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p>The <code>worker</code> strategy is not yet stable and does not yet work with the App Router. Use with caution.</p>
</blockquote>
<p>Scripts that use the <code>worker</code> strategy are offloaded and executed in a web worker with <a href="https://partytown.qwik.dev/">Partytown</a>. This can improve the performance of your site by dedicating the main thread to the rest of your application code.</p>
<p>This strategy is still experimental and can only be used if the <code>nextScriptWorkers</code> flag is enabled in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    nextScriptWorkers: true,
  },
}</code></pre>
<p>Then, run the development server and Next.js will guide you through the installation of the required packages to finish the setup:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev</code></pre>
<p>You'll see instructions like these: Please install Partytown by running <code>npm install @qwik.dev/partytown</code></p>
<p>Once setup is complete, defining <code>strategy="worker"</code> will automatically instantiate Partytown in your application and offload the script to a web worker.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/home.tsx"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/home.js"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>There are a number of trade-offs that need to be considered when loading a third-party script in a web worker. Please see Partytown's <a href="https://partytown.qwik.dev/trade-offs">tradeoffs</a> documentation for more information.</p>
<h3 id="inline-scripts">Inline Scripts</h3>
<p>Inline scripts, or scripts not loaded from an external file, are also supported by the Script component. They can be written by placing the JavaScript within curly braces:</p>
<pre data-lang="jsx"><code>&lt;Script id="show-banner"&gt;
  {\`document.getElementById('banner').classList.remove('hidden')\`}
&lt;/Script&gt;</code></pre>
<p>Or by using the <code>dangerouslySetInnerHTML</code> property:</p>
<pre data-lang="jsx"><code>&lt;Script
  id="show-banner"
  dangerouslySetInnerHTML={{
    __html: \`document.getElementById('banner').classList.remove('hidden')\`,
  }}
/&gt;</code></pre>
<blockquote>
<p><strong>Warning:</strong></p>
<p>An <code>id</code> property must be assigned for inline scripts in order for Next.js to track and optimize the script.</p>
</blockquote>
<h3 id="executing-additional-code">Executing Additional Code</h3>
<p>Event handlers can be used with the Script component to execute additional code after a certain event occurs:</p>
<ul>
<li><code>onLoad</code>: Execute code after the script has finished loading.</li>
<li><code>onReady</code>: Execute code after the script has finished loading and every time the component is mounted.</li>
<li><code>onError</code>: Execute code if the script fails to load.</li>
</ul>
<p>These handlers will only work when <code>next/script</code> is imported and used inside of a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a>. To create a client entry point, add <code>"use client"</code> at the top of the file, before any imports:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onLoad={() =&gt; {
          console.log('Script has loaded')
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onLoad={() =&gt; {
          console.log('Script has loaded')
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Refer to the <a href="#/docs/app/api-reference/components/script#onload"><code>next/script</code></a> API reference to learn more about each event handler and view examples.</p>
<h3 id="additional-attributes">Additional Attributes</h3>
<p>There are many DOM attributes that can be assigned to a <code>&lt;script&gt;</code> element that are not used by the Script component, like <a href="https://developer.mozilla.org/docs/Web/HTML/Global_attributes/nonce"><code>nonce</code></a> or <a href="https://developer.mozilla.org/docs/Web/HTML/Global_attributes/data-*">custom data attributes</a>. Including any additional attributes will automatically forward it to the final, optimized <code>&lt;script&gt;</code> element that is included in the HTML.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        id="example-script"
        nonce="XUENAJFW"
        data-test="script"
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        id="example-script"
        nonce="XUENAJFW"
        data-test="script"
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about the next/script API.</p>
<ul>
<li><a href="#/docs/app/api-reference/components/script">Script Component</a>: Optimize third-party scripts in your Next.js application using the built-in \`next/script\` Component.</li>
</ul>
`
})
