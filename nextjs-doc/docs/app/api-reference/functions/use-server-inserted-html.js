registerDocument("/docs/app/api-reference/functions/use-server-inserted-html", {
  ko: `<p><code>useServerInsertedHTML</code> 후크는 클라이언트 컴포넌트가 HTML 문서로 마크 업을 하도록 Next.js는 나무에서 어디에서나 생성합니다. 그것은 앱 라우터에서만 작동하며 페이지 라우터에 호출하면 아무것도하지 않습니다.</p>
<p>반환 노드는 페이지에서 별도로 렌더링되며, Next.js로 HTML에 삽입됩니다. Hook은 CSS-in-JS 스타일 레지스트리를 위해 존재하며 렌더링 중에 생성 된 규칙을 수집하고 사용 중인 마크 업의 앞에 문서로 플러시합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/registry.tsx"'><code>'use client'

import { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  const [registry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = registry.styles()
    registry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={registry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/registry.js"'><code>'use client'

import { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({ children }) {
  const [registry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = registry.styles()
    registry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={registry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p><code>styled-components</code>을 포함한 전체 설정에 <a href="#/docs/app/guides/css-in-js">CSS-in-JS 라이브러리</a>를 사용하는 방법을 참조하십시오.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>useServerInsertedHTML(callback: () =&gt; React.ReactNode)</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>callback</code></td>
<td><code>() =&gt; React.ReactNode</code></td>
<td>생성된 HTML 문서에 삽입하는 노드를 반환합니다.</td>
</tr>
</tbody></table>
<h2 id="returns">반환값</h2>
<p>Hook은 값을 반환하지 않습니다.</p>
<h2 id="behavior">동작 방식</h2>
<h3 id="the-callback-runs-once-per-flush">콜백이 플러시 당 한 번 실행</h3>
<p>Next.js는 나무의 덩크에 문서가 플러시하고 해결하고, 모든 등록 된 콜백은 렌더링 당 한 번이 아닌 모든 플러시에서 실행됩니다. 단일 컴포넌트는 다음과 같은 콜백이 몇 번 잘못되어있어 부작용이 없습니다.</p>
<p>다음을 실행할 때마다 콜백은 HTML 문서를 생성, 직접 탐색 및 어떤 사전 렌더링.</p>
<p><code>&lt;head&gt;</code> 이전에 삽입된 내용은 <code>&lt;head&gt;</code>로 전송됩니다. 나중에 삽입된 모든 것은 <code>&lt;body&gt;</code>로 이동합니다. 이 예에서 <code>Header</code> 및 <code>Feed</code>는 CSS-in-JS 라이브러리로 스타일링되므로 레지스트리가 CSS 규칙을 렌더링합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { Header } from './header'
import { Feed } from './feed'

export default function Page() {
  return (
    &lt;&gt;
      {/* Renders before the head closes, so its CSS rules go into &lt;head&gt;. */}
      &lt;Header /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading feed&lt;/p&gt;}&gt;
        {/* Resolves after the head is closed, so its CSS rules go into &lt;body&gt;. */}
        &lt;Feed /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><code>Header</code>의 스윕에 아무것도 가정합니다. 뭔가가되면 <code>Header</code>은 머리가 닫히고 CSS 규칙은 <code>&lt;body&gt;</code>로 이동합니다.</p>
<p>위의 스타일 레지스트리 패턴에서 <code>styled-jsx</code>은 트리 렌더링으로 CSS 규칙을 수집합니다. 각 플러시 콜백은 규칙을 수집하여 지금까지 수집하고 레지스트리를 명확하게합니다. 다음 사람이 시작된 것을 어떻게 알 수 있는지를 나타냅니다. 같은 노드를 매번 돌려서 문서가 플러시 당 한 복사본을 붙여 넣습니다.</p>
<p>Style registries는 <code>&lt;style&gt;</code> 태그가 전체 문서에 적용되기 때문에 작동합니다.</p>
<p>클라이언트 탐색에 이 후크는 아무것도 없습니다. CSS-in-JS 라이브러리는 브라우저 자체의 규칙을 주사하므로 스타일은 여전히 전환 후 렌더링 된 컴포넌트에 적용됩니다.</p>
<h3 id="prefer-other-options-for-inline-scripts">인라인 스크립트에 대한 다른 옵션 Prefer</h3>
<p>React Server Components의 인라인 스크립트를 선언하고, 하이드레이션 전에 플래시를 방지하기 위해 표시된 것처럼. Hook은 <code>&lt;style&gt;</code> 태그와 같은 트리를 지원하는 노드에 대해 CSS-in-JS 레지스트리가 렌더링되는 것과 같이 수집합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration">↗ Preventing a flash before hydration</a></p>
<p>스크립트는 <code>&lt;head&gt;</code>에 포함되지만 아무것도 중단되지 않고 나무에 변경하면 <code>&lt;body&gt;</code>로 오류가 없습니다.</p>
<p>훅을 사용한다면, <code>useRef</code> 플래그를 사용하여 콜백을 가리키므로 스크립트가 한 번 삽입되어 모든 플러시가 아닙니다. 스크랩이 훅에서 반환되거나 JSX에서 쓴 인라인 스크립트는 클라이언트 탐색에서 실행되므로 스타일이 없는 콘텐츠 또는 기타 일회성 부작용의 플래시를 막는 것은 모두 적합합니다. React는 JSX에서 작성된 스크립트에 대한 경고를 기록하고, Hook은 침묵적으로 건너뛰는 동안.</p>
<p>Next.js는 반환 스크립트에 비례를 추가하지 않습니다. <code>script-src</code> 정책에서 하나는, 브라우저 블록을 필요로합니다. <a href="#/docs/app/guides/content-security-policy">↗ nonce</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>API Reference를 읽으시면 이 페이지에서 언급된 기능에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a>: 다음과 CSS-in-JS 라이브러리를 사용하세요.js</li>
<li><a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트와 클라이언트 컴포넌트</a> — 앱의 각 부분을 서버 또는 클라이언트에서 렌더링합니다.</li>
<li><a href="#/docs/app/guides/server-and-client-boundary">Server and Client Boundary</a>: Server 및 Client Components가 App Router에서 실행되는지 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>useServerInsertedHTML</code> hook lets a <strong>Client Component</strong> inject markup into the HTML document Next.js generates, from anywhere in the tree. It works in the App Router only and does nothing if called in the Pages Router.</p>
<p>The nodes you return are rendered separately from your page, and inserted into the HTML as Next.js generates it. The hook exists for CSS-in-JS style registries, which collect the rules produced during a render and flush them into the document ahead of the markup that uses them.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/registry.tsx"'><code>'use client'

import { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  const [registry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = registry.styles()
    registry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={registry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/registry.js"'><code>'use client'

import { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

export default function StyledJsxRegistry({ children }) {
  const [registry] = useState(() =&gt; createStyleRegistry())

  useServerInsertedHTML(() =&gt; {
    const styles = registry.styles()
    registry.flush()
    return &lt;&gt;{styles}&lt;/&gt;
  })

  return &lt;StyleRegistry registry={registry}&gt;{children}&lt;/StyleRegistry&gt;
}</code></pre>
<p>See <a href="#/docs/app/guides/css-in-js">How to use CSS-in-JS libraries</a> for the full setup, including <code>styled-components</code>.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>useServerInsertedHTML(callback: () =&gt; React.ReactNode)</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>callback</code></td>
<td><code>() =&gt; React.ReactNode</code></td>
<td>Returns the nodes to insert into the generated HTML document.</td>
</tr>
</tbody></table>
<h2 id="returns">Returns</h2>
<p>The hook does not return a value.</p>
<h2 id="behavior">Behavior</h2>
<h3 id="the-callback-runs-once-per-flush">The callback runs once per flush</h3>
<p>Next.js flushes the document in chunks as your tree suspends and resolves, and every registered callback runs on every flush, not once per render. A single component can therefore have its callback invoked several times, so keep it free of side effects.</p>
<p>The callback runs whenever Next.js produces an HTML document, on a direct navigation and during any prerender.</p>
<p>Content inserted before the <code>&lt;head&gt;</code> is sent goes into <code>&lt;head&gt;</code>. Anything inserted later goes into <code>&lt;body&gt;</code>. In this example, <code>Header</code> and <code>Feed</code> are styled with a CSS-in-JS library, so the registry collects their CSS rules as they render.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { Header } from './header'
import { Feed } from './feed'

export default function Page() {
  return (
    &lt;&gt;
      {/* Renders before the head closes, so its CSS rules go into &lt;head&gt;. */}
      &lt;Header /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading feed&lt;/p&gt;}&gt;
        {/* Resolves after the head is closed, so its CSS rules go into &lt;body&gt;. */}
        &lt;Feed /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>This assumes nothing above <code>Header</code> suspends. If something does, <code>Header</code> renders after the head has closed and its CSS rules go into <code>&lt;body&gt;</code> as well.</p>
<p>In the style registry pattern above, <code>styled-jsx</code> collects the CSS rules it finds as your tree renders. On each flush the callback returns the rules gathered so far and clears the registry, so the next one carries only what was found since. Return the same nodes every time instead and the document ends up with one copy of them per flush.</p>
<p>Style registries work because a <code>&lt;style&gt;</code> tag applies to the whole document wherever it ends up.</p>
<p>On a client navigation this hook does nothing. Your CSS-in-JS library injects rules in the browser itself, so styles still apply to components rendered after a transition.</p>
<h3 id="prefer-other-options-for-inline-scripts">Prefer other options for inline scripts</h3>
<p>Prefer declaring inline scripts in React Server Components, as shown in <a href="#/docs/app/guides/preventing-flash-before-hydration">Preventing a flash before hydration</a>. The hook is for nodes that support the tree being rendered, such as the <code>&lt;style&gt;</code> tags a CSS-in-JS registry collects as it renders.</p>
<p>A script is included in <code>&lt;head&gt;</code> only while nothing above it has suspended, so a change to the tree can move it into <code>&lt;body&gt;</code> with no error.</p>
<p>If you use the hook, guard the callback with a <code>useRef</code> flag so the script is inserted once, not on every flush. Neither a script returned from the hook nor an inline script written in JSX runs on a client navigation, so both only suit preventing a flash of unstyled content or other one-time side effects. React logs a warning in development for a script written in JSX, while the hook skips it silently.</p>
<p>Next.js does not add a <a href="#/docs/app/guides/content-security-policy">nonce</a> to a script you return. Under a <code>script-src</code> policy that requires one, the browser blocks it.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the features mentioned in this page by reading the API Reference.</p>
<ul>
<li><a href="#/docs/app/guides/css-in-js">CSS-in-JS</a>: Use CSS-in-JS libraries with Next.js</li>
<li><a href="#/docs/app/getting-started/server-and-client-components">Server and Client Components</a>: Learn how you can use React Server and Client Components to render parts of your application on the server or the client.</li>
<li><a href="#/docs/app/guides/server-and-client-boundary">Server and Client Boundary</a>: Learn where Server and Client Components run in the App Router and how the boundary between them works.</li>
</ul>
`
})
