registerDocument("/docs/architecture/supported-browsers", {
  ko: `<p>Next.js는 별도 설정 없이 최신 브라우저를 지원합니다.</p>
<ul>
<li>Chrome 111+</li>
<li>Edge 111+</li>
<li>Firefox 111+</li>
<li>Safari 16.4+</li>
</ul>
<h2 id="browserslist">Browserslist</h2>
<p>특정 브라우저 또는 기능을 대상으로하려는 경우 Next.js는 <code>package.json</code> 파일에 <a href="https://browsersl.ist">Browserslist</a> 구성을 지원합니다. Next.js는 기본적으로 다음과 같은 Browserslist 구성을 사용합니다.</p>
<pre data-lang='json title="package.json"'><code>{
  "browserslist": ["chrome 111", "edge 111", "firefox 111", "safari 16.4"]
}</code></pre>
<h2 id="polyfills">Polyfills</h2>
<p>우리는 널리 사용되는 polyfills를 주사합니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next-polyfill-nomodule/src/index.js">↗ widely used polyfills</a></p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/API/Fetch_API">fetch()</a> — Replacing: <code>whatwg-fetch</code> 및 <code>unfetch</code>.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/URL">URL</a> - Replacing: <code>url</code> 패키지 (Node.js API). <a href="https://nodejs.org/api/url.html">↗ url package (Node.js API)</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/assign">Object.assign()</a> - Replacing: <code>object-assign</code>, <code>object.assign</code>, <code>core-js/object/assign</code>.</li>
</ul>
<p>어떤 종속력이 다소 적다면, 그들은 복제를 피하기 위해 생산 빌드에서 자동으로 제거됩니다.</p>
<p>또한 번들 크기를 줄이기 위해 Next.js는 이러한 polyfills를 브라우저에로드 할 것입니다. 전 세계적으로 웹 트래픽의 대부분은이 polyfills를 다운로드하지 않습니다.</p>
<h3 id="custom-polyfills">사용자 정의 Polyfills</h3>
<p>자신의 코드 또는 외부 npm 의존도가 대상 브라우저 (IE 11와 같은)에 의해 지원되지 않는 기능을 필요로한다면, 당신은 스스로 polyfills를 추가해야 합니다.</p>
<h4 id="in-app-router">App Router에서</h4>
<p>polyfills를 포함하려면 <code>instrumentation-client.js</code> 파일로 가져올 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/instrumentation-client">↗ instrumentation-client.js file</a></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import './polyfills'</code></pre>
<h4 id="in-pages-router">Pages Router에서</h4>
<p>이 경우, 사용자 정의 <code>&lt;App&gt;</code> 또는 개별 컴포넌트에 필요한 특정 폴리필에 대한 최상위 가져오기을 추가해야 합니다. <a href="#/docs/pages/building-your-application/routing/custom-app">↗ Custom &lt;App&gt;</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import './polyfills'

import type { AppProps } from 'next/app'

export default function MyApp({ Component, pageProps }: AppProps) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.jsx"'><code>import './polyfills'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h4 id="conditionally-loading-polyfills">조건부 로드 폴립</h4>
<p>가장 좋은 방법은 특정 UI 섹션에 지원되지 않는 기능을 격리하고 필요한 경우 폴리필을 고정하는 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="hooks/analytics.ts"'><code>import { useCallback } from 'react'

export const useAnalytics = () =&gt; {
  const tracker = useCallback(async (data: unknown) =&gt; {
    if (!('structuredClone' in globalThis)) {
      const mod = await import('polyfills/structured-clone')
      globalThis.structuredClone = mod.default
    }

    /* Do some work that uses structured clone */
  }, [])

  return tracker
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="hooks/analytics.js"'><code>import { useCallback } from 'react'

export const useAnalytics = () =&gt; {
  const tracker = useCallback(async (data) =&gt; {
    if (!('structuredClone' in globalThis)) {
      const mod = await import('polyfills/structured-clone')
      globalThis.structuredClone = mod.default
    }

    /* Do some work that uses structured clone */
  }, [])

  return tracker
}</code></pre>
<h2 id="javascript-language-features">JavaScript Language Features</h2>
<p>Next.js는 상자에서 최신 JavaScript 기능을 사용할 수 있습니다. ES6 기능 외에도 Next.js는 다음과 같은 기능을 지원합니다. <a href="https://github.com/lukehoban/es6features">↗ ES6 features</a></p>
<ul>
<li><a href="https://github.com/tc39/ecmascript-asyncawait">Async/await</a> (ES2017)</li>
<li>오브젝트 재/스피드 속성 (ES2018) <a href="https://github.com/tc39/proposal-object-rest-spread">↗ Object Rest/Spread Properties</a></li>
<li>동적 <code>import()</code> (ES2020) <a href="https://github.com/tc39/proposal-dynamic-import">↗ Dynamic import()</a></li>
<li>선택적 체인링 (ES2020) <a href="https://github.com/tc39/proposal-optional-chaining">↗ Optional Chaining</a></li>
<li><a href="https://github.com/tc39/proposal-nullish-coalescing">Nullish Coalescing</a> (ES2020)</li>
<li>클래스 필드 및 정적 속성 (ES2022) <a href="https://github.com/tc39/proposal-class-fields">↗ Class Fields</a> <a href="https://github.com/tc39/proposal-static-class-features">↗ Static Properties</a></li>
<li>더 많은 것!</li>
</ul>
<h3 id="typescript-features">TypeScript 특징</h3>
<p>Next.js는 TypeScript 지원을 내장했습니다. 자세히 알아보기. <a href="#/docs/pages/api-reference/config/typescript">↗ Learn more here</a></p>
<h3 id="customizing-babel-config-advanced">Babel Config (Advanced)을 사용자 정의하는 것</h3>
<p>Babel 구성을 사용자 정의 할 수 있습니다. 여기를 자세히 알아보기. <a href="#/docs/pages/guides/babel">↗ Learn more here</a></p>
`,
  en: `<p>Next.js supports <strong>modern browsers</strong> with zero configuration.</p>
<ul>
<li>Chrome 111+</li>
<li>Edge 111+</li>
<li>Firefox 111+</li>
<li>Safari 16.4+</li>
</ul>
<h2 id="browserslist">Browserslist</h2>
<p>If you would like to target specific browsers or features, Next.js supports <a href="https://browsersl.ist">Browserslist</a> configuration in your <code>package.json</code> file. Next.js uses the following Browserslist configuration by default:</p>
<pre data-lang='json title="package.json"'><code>{
  "browserslist": ["chrome 111", "edge 111", "firefox 111", "safari 16.4"]
}</code></pre>
<h2 id="polyfills">Polyfills</h2>
<p>We inject <a href="https://github.com/vercel/next.js/blob/canary/packages/next-polyfill-nomodule/src/index.js">widely used polyfills</a>, including:</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/API/Fetch_API"><strong>fetch()</strong></a> — Replacing: <code>whatwg-fetch</code> and <code>unfetch</code>.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/URL"><strong>URL</strong></a> — Replacing: the <a href="https://nodejs.org/api/url.html"><code>url</code> package (Node.js API)</a>.</li>
<li><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/assign"><strong>Object.assign()</strong></a> — Replacing: <code>object-assign</code>, <code>object.assign</code>, and <code>core-js/object/assign</code>.</li>
</ul>
<p>If any of your dependencies include these polyfills, they’ll be eliminated automatically from the production build to avoid duplication.</p>
<p>In addition, to reduce bundle size, Next.js will only load these polyfills for browsers that require them. The majority of the web traffic globally will not download these polyfills.</p>
<h3 id="custom-polyfills">Custom Polyfills</h3>
<p>If your own code or any external npm dependencies require features not supported by your target browsers (such as IE 11), you need to add polyfills yourself.</p>
<h4 id="in-app-router">In App Router</h4>
<p>To include polyfills, you can import them into the <a href="#/docs/app/api-reference/file-conventions/instrumentation-client"><code>instrumentation-client.js</code> file</a>.</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import './polyfills'</code></pre>
<h4 id="in-pages-router">In Pages Router</h4>
<p>In this case, you should add a top-level import for the <strong>specific polyfill</strong> you need in your <a href="#/docs/pages/building-your-application/routing/custom-app">Custom <code>&lt;App&gt;</code></a> or the individual component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import './polyfills'

import type { AppProps } from 'next/app'

export default function MyApp({ Component, pageProps }: AppProps) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/_app.jsx"'><code>import './polyfills'

export default function MyApp({ Component, pageProps }) {
  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h4 id="conditionally-loading-polyfills">Conditionally loading polyfills</h4>
<p>The best approach is to isolate unsupported features to specific UI sections and conditionally load the polyfill if needed.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="hooks/analytics.ts"'><code>import { useCallback } from 'react'

export const useAnalytics = () =&gt; {
  const tracker = useCallback(async (data: unknown) =&gt; {
    if (!('structuredClone' in globalThis)) {
      const mod = await import('polyfills/structured-clone')
      globalThis.structuredClone = mod.default
    }

    /* Do some work that uses structured clone */
  }, [])

  return tracker
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="hooks/analytics.js"'><code>import { useCallback } from 'react'

export const useAnalytics = () =&gt; {
  const tracker = useCallback(async (data) =&gt; {
    if (!('structuredClone' in globalThis)) {
      const mod = await import('polyfills/structured-clone')
      globalThis.structuredClone = mod.default
    }

    /* Do some work that uses structured clone */
  }, [])

  return tracker
}</code></pre>
<h2 id="javascript-language-features">JavaScript Language Features</h2>
<p>Next.js allows you to use the latest JavaScript features out of the box. In addition to <a href="https://github.com/lukehoban/es6features">ES6 features</a>, Next.js also supports:</p>
<ul>
<li><a href="https://github.com/tc39/ecmascript-asyncawait">Async/await</a> (ES2017)</li>
<li><a href="https://github.com/tc39/proposal-object-rest-spread">Object Rest/Spread Properties</a> (ES2018)</li>
<li><a href="https://github.com/tc39/proposal-dynamic-import">Dynamic <code>import()</code></a> (ES2020)</li>
<li><a href="https://github.com/tc39/proposal-optional-chaining">Optional Chaining</a> (ES2020)</li>
<li><a href="https://github.com/tc39/proposal-nullish-coalescing">Nullish Coalescing</a> (ES2020)</li>
<li><a href="https://github.com/tc39/proposal-class-fields">Class Fields</a> and <a href="https://github.com/tc39/proposal-static-class-features">Static Properties</a> (ES2022)</li>
<li>and more!</li>
</ul>
<h3 id="typescript-features">TypeScript Features</h3>
<p>Next.js has built-in TypeScript support. <a href="#/docs/pages/api-reference/config/typescript">Learn more here</a>.</p>
<h3 id="customizing-babel-config-advanced">Customizing Babel Config (Advanced)</h3>
<p>You can customize babel configuration. <a href="#/docs/pages/guides/babel">Learn more here</a>.</p>
`
})
