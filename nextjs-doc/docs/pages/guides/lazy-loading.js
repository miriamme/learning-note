registerDocument("/docs/pages/guides/lazy-loading", {
  ko: `<p>Next.js의 Lazy 로딩은 JavaScript의 양을 줄이기 위해 필요한 애플리케이션의 초기 로딩 성능을 개선하는 데 도움이됩니다. <a href="https://developer.mozilla.org/docs/Web/Performance/Lazy_loading">↗ Lazy loading</a></p>
<h2 id="nextdynamic"><code>next/dynamic</code></h2>
<p><code>next/dynamic</code>은 <a href="https://react.dev/reference/react/lazy">React.lazy()</a> 및 <a href="https://react.dev/reference/react/Suspense">Suspense</a>의 복합체입니다. 그것은 <code>app</code> 및 <code>pages</code> 디렉터리에서 동일한 방식으로 작동하여 증가 마이그레이션을 허용합니다.</p>
<p>아래 예에서 다음 / 역학을 사용하여 헤더 컴포넌트는 페이지의 초기 JavaScript 번들에 포함되지 않습니다. 페이지는 <code>Suspense</code> <code>fallback</code>을 먼저 렌더링합니다. <code>Suspense</code> boundary가 해결되면 <code>Header</code> Components에 의해 끝납니다.</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const DynamicHeader = dynamic(() =&gt; import('../components/header'), {
  loading: () =&gt; &lt;p&gt;Loading...&lt;/p&gt;,
})

export default function Home() {
  return &lt;DynamicHeader /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>import('path/to/component')</code>에서 경로는 명시적으로 작성되어야 합니다. 템플릿 문자열과 변수가 될 수 없습니다. 또한 <code>import()</code>는 다음의 <code>dynamic()</code> 통화 내부에 있어야 합니다.js는 webpack 번들 / 모듈 에 대한 특정 <code>dynamic()</code> 통화를 일치하고 렌더링하기 전에 미리로드 할 수 있습니다. <code>dynamic()</code>는 <code>React.lazy</code>와 유사하게 일하기를 위한 단위의 최고 수준에서, 표를 하는 것과 같이 React 렌더링의 안쪽에 사용될 수 없습니다.</p>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="with-named-exports">지정된 내보내기과</h3>
<p>역동적으로 이름을 내보내기 위해, 당신은 <a href="https://github.com/tc39/proposal-dynamic-import#example">import()</a>에 의해 반환된 약속에서 그것을 반환할 수 있습니다: <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise">↗ Promise</a></p>
<pre data-lang='jsx title="components/hello.js"'><code>export function Hello() {
  return &lt;p&gt;Hello!&lt;/p&gt;
}

// pages/index.js
import dynamic from 'next/dynamic'

const DynamicComponent = dynamic(() =&gt;
  import('../components/hello').then((mod) =&gt; mod.Hello)
)</code></pre>
<h3 id="with-no-ssr">SSR 없음</h3>
<p>클라이언트 측에 동적인 짐을, 당신은 서버 렌더링을 해제하는 <code>ssr</code> 선택권을 사용할 수 있습니다. 이것은 외부 의존도 또는 성분이 <code>window</code> 같이 브라우저 APIs에 의존하는 경우에 유용합니다.</p>
<pre data-lang="jsx"><code>'use client'

import dynamic from 'next/dynamic'

const DynamicHeader = dynamic(() =&gt; import('../components/header'), {
  ssr: false,
})</code></pre>
<h3 id="with-external-libraries">외부 라이브러리와</h3>
<p>이 예제는 외부 라이브러리 <code>fuse.js</code>을 사용하여 fuzzy 검색을 사용합니다. 모듈은 검색 입력의 사용자 유형 후 브라우저에서만로드됩니다.</p>
<pre data-lang="jsx"><code>import { useState } from 'react'

const names = ['Tim', 'Joe', 'Bel', 'Lee']

export default function Page() {
  const [results, setResults] = useState()

  return (
    &lt;div&gt;
      &lt;input
        type="text"
        placeholder="Search"
        onChange={async (e) =&gt; {
          const { value } = e.currentTarget
          // Dynamically load fuse.js
          const Fuse = (await import('fuse.js')).default
          const fuse = new Fuse(names)

          setResults(fuse.search(value))
        }}
      /&gt;
      &lt;pre&gt;Results: {JSON.stringify(results, null, 2)}&lt;/pre&gt;
    &lt;/div&gt;
  )
}</code></pre>
`,
  en: `<p><a href="https://developer.mozilla.org/docs/Web/Performance/Lazy_loading">Lazy loading</a> in Next.js helps improve the initial loading performance of an application by decreasing the amount of JavaScript needed to render a route.</p>
<h2 id="nextdynamic"><code>next/dynamic</code></h2>
<p><code>next/dynamic</code> is a composite of <a href="https://react.dev/reference/react/lazy"><code>React.lazy()</code></a> and <a href="https://react.dev/reference/react/Suspense">Suspense</a>. It behaves the same way in the <code>app</code> and <code>pages</code> directories to allow for incremental migration.</p>
<p>In the example below, by using <code>next/dynamic</code>, the header component will not be included in the page's initial JavaScript bundle. The page will render the Suspense <code>fallback</code> first, followed by the <code>Header</code> component when the <code>Suspense</code> boundary is resolved.</p>
<pre data-lang="jsx"><code>import dynamic from 'next/dynamic'

const DynamicHeader = dynamic(() =&gt; import('../components/header'), {
  loading: () =&gt; &lt;p&gt;Loading...&lt;/p&gt;,
})

export default function Home() {
  return &lt;DynamicHeader /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In <code>import('path/to/component')</code>, the path must be explicitly written. It can't be a template string nor a variable. Furthermore the <code>import()</code> has to be inside the <code>dynamic()</code> call for Next.js to be able to match webpack bundles / module ids to the specific <code>dynamic()</code> call and preload them before rendering. <code>dynamic()</code> can't be used inside of React rendering as it needs to be marked in the top level of the module for preloading to work, similar to <code>React.lazy</code>.</p>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="with-named-exports">With named exports</h3>
<p>To dynamically import a named export, you can return it from the <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise">Promise</a> returned by <a href="https://github.com/tc39/proposal-dynamic-import#example"><code>import()</code></a>:</p>
<pre data-lang='jsx title="components/hello.js"'><code>export function Hello() {
  return &lt;p&gt;Hello!&lt;/p&gt;
}

// pages/index.js
import dynamic from 'next/dynamic'

const DynamicComponent = dynamic(() =&gt;
  import('../components/hello').then((mod) =&gt; mod.Hello)
)</code></pre>
<h3 id="with-no-ssr">With no SSR</h3>
<p>To dynamically load a component on the client side, you can use the <code>ssr</code> option to disable server-rendering. This is useful if an external dependency or component relies on browser APIs like <code>window</code>.</p>
<pre data-lang="jsx"><code>'use client'

import dynamic from 'next/dynamic'

const DynamicHeader = dynamic(() =&gt; import('../components/header'), {
  ssr: false,
})</code></pre>
<h3 id="with-external-libraries">With external libraries</h3>
<p>This example uses the external library <code>fuse.js</code> for fuzzy search. The module is only loaded in the browser after the user types in the search input.</p>
<pre data-lang="jsx"><code>import { useState } from 'react'

const names = ['Tim', 'Joe', 'Bel', 'Lee']

export default function Page() {
  const [results, setResults] = useState()

  return (
    &lt;div&gt;
      &lt;input
        type="text"
        placeholder="Search"
        onChange={async (e) =&gt; {
          const { value } = e.currentTarget
          // Dynamically load fuse.js
          const Fuse = (await import('fuse.js')).default
          const fuse = new Fuse(names)

          setResults(fuse.search(value))
        }}
      /&gt;
      &lt;pre&gt;Results: {JSON.stringify(results, null, 2)}&lt;/pre&gt;
    &lt;/div&gt;
  )
}</code></pre>
`
})
