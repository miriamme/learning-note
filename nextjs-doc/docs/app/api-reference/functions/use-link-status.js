registerDocument("/docs/app/api-reference/functions/use-link-status", {
  ko: `<p><code>useLinkStatus</code> 후크는 <code>&lt;Link&gt;</code>의 축축 상태를 추적 할 수 있습니다. 하위, 인라인 피드백을 위해 사용, 예를 들어 클릭된 링크에 shimmer 효과, 탐색 완료. <code>loading.js</code>로 Prefer 경로 수준 fallbacks, 그리고 즉시 전환을 위해 prefetching.</p>
<p><code>useLinkStatus</code>는 유용할 때:</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetching</a>은 비활성화 또는 진행 중 탐색은 차단됩니다.</li>
<li>대상 루트는 동적이며 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a> 파일을 포함하지 않습니다. 즉, 탐색을 허용할 수 있습니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/hint.tsx"'><code>'use client'

import Link from 'next/link'
import { useLinkStatus } from 'next/link'

function Hint() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}

export default function Header() {
  return (
    &lt;header&gt;
      &lt;Link href="/dashboard" prefetch={false}&gt;
        &lt;span className="label"&gt;Dashboard&lt;/span&gt; &lt;Hint /&gt;
      &lt;/Link&gt;
    &lt;/header&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/hint.js"'><code>'use client'

import Link from 'next/link'
import { useLinkStatus } from 'next/link'

function Hint() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}

export default function Header() {
  return (
    &lt;header&gt;
      &lt;Link href="/dashboard" prefetch={false}&gt;
        &lt;span className="label"&gt;Dashboard&lt;/span&gt; &lt;Hint /&gt;
      &lt;/Link&gt;
    &lt;/header&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>useLinkStatus</code>는 <code>Link</code> 컴포넌트의 후손 컴포넌트 내에서 사용되어야 합니다.</li>
<li>걸이는 <code>prefetch={false}</code>가 <code>Link</code> 성분에 놓일 때 가장 유용합니다</li>
<li>연결된 경로가 prefetched 경우, 주가 건너 뛰는</li>
<li>빠른 성공에 여러 링크를 클릭 할 때, 마지막 링크의 폐기 상태 만 표시됩니다.</li>
<li>이 후크는 페이지 라우터에서 지원되지 않으며 항상 <code>{ pending: false }</code>을 반환합니다.</li>
<li>인라인 표시기는 쉽게 레이아웃 이동을 소개합니다. 고정 크기, 항상 렌더링 된 힌트 요소 및 불투명성을 표시하거나 애니메이션을 사용합니다.</li>
</ul>
</blockquote>
<h2 id="you-might-not-need-uselinkstatus"><code>useLinkStatus</code>을 필요로 할 수 없습니다.</h2>
<p>인라인 피드백을 추가하기 전에, 고려:</p>
<ul>
<li>이 목적지는 정적이며 생산에 미리 표를 갖습니다. 따라서 주관 단계는 건너 뛸 수 있습니다.</li>
<li>경로는 <code>loading.js</code> 파일이있어 경로 수준이 떨어지는 즉시 전환을 가능하게합니다.</li>
</ul>
<p>Navigation is typically fast. <code>useLinkStatus</code>을 사용하여 빠른 패치로 느린 전환을 식별 할 때, 그 다음 미리 핑 또는 <code>loading.js</code> 가을과 루트 원인을 수정하는 것이 좋습니다.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const { pending } = useLinkStatus()</code></pre>
<p><code>useLinkStatus</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useLinkStatus</code>은 단일 속성을 가진 객체를 반환합니다.</p>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td>종료</td>
<td>boolean</td>
<td><code>true</code> 역사 업데이트 전, <code>false</code> 후</td>
</tr>
</tbody></table>
<h2 id="example">예제</h2>
<h3 id="inline-link-hint">인라인 링크 힌트</h3>
<p>미리 흠을 넣을 때 클릭을 확인하기 위해 레이아웃에 영향을 미치지 않는 고정 크기의 힌트를 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/loading-indicator.tsx"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/shop/layout.tsx"'><code>import Link from 'next/link'
import LoadingIndicator from './components/loading-indicator'

const links = [
  { href: '/shop/electronics', label: 'Electronics' },
  { href: '/shop/clothing', label: 'Clothing' },
  { href: '/shop/books', label: 'Books' },
]

function Menubar() {
  return (
    &lt;div&gt;
      {links.map((link) =&gt; (
        &lt;Link key={link.label} href={link.href}&gt;
          &lt;span className="label"&gt;{link.label}&lt;/span&gt; &lt;LoadingIndicator /&gt;
        &lt;/Link&gt;
      ))}
    &lt;/div&gt;
  )
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;div&gt;
      &lt;Menubar /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/loading-indicator.js"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/shop/layout.js"'><code>import Link from 'next/link'
import LoadingIndicator from './components/loading-indicator'

const links = [
  { href: '/shop/electronics', label: 'Electronics' },
  { href: '/shop/clothing', label: 'Clothing' },
  { href: '/shop/books', label: 'Books' },
]

function Menubar() {
  return (
    &lt;div&gt;
      {links.map((link) =&gt; (
        &lt;Link key={link.label} href={link.href}&gt;
          &lt;span className="label"&gt;{link.label}&lt;/span&gt; &lt;LoadingIndicator /&gt;
        &lt;/Link&gt;
      ))}
    &lt;/div&gt;
  )
}

export default function Layout({ children }) {
  return (
    &lt;div&gt;
      &lt;Menubar /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="gracefully-handling-fast-navigation">고급스러운 빠른 탐색</h2>
<p>새로운 경로에 대한 탐색이 빠르면, 사용자는 힌트의 불필요한 플래시를 볼 수 있습니다. 사용자 경험을 향상시키고 탐색이 완료 될 때 힌트를 표시하는 방법은 초기 애니메이션 지연 (예 : 100ms)을 추가하고 보이지 않는 애니메이션을 시작합니다 (예 : .g. <code>opacity: 0</code>).</p>
<pre data-lang='css title="app/styles/global.css"'><code>.link-hint {
  display: inline-block;
  width: 0.6em;
  height: 0.6em;
  margin-left: 0.25rem;
  border-radius: 9999px;
  background: currentColor;
  opacity: 0;
  visibility: hidden; /* reserve space without showing the hint */
}

.link-hint.is-pending {
  /* Animation 1: fade in after 100ms and keep final opacity */
  /* Animation 2: subtle pulsing while pending */
  visibility: visible;
  animation-name: fadeIn, pulse;
  animation-duration: 200ms, 1s;
  /* Appear only if navigation actually takes time */
  animation-delay: 100ms, 100ms;
  animation-timing-function: ease, ease-in-out;
  animation-iteration-count: 1, infinite;
  animation-fill-mode: forwards, none;
}

@keyframes fadeIn {
  to {
    opacity: 0.35;
  }
}
@keyframes pulse {
  50% {
    opacity: 0.15;
  }
}</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.3.0</code></td>
<td><code>useLinkStatus</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>API Reference를 읽으시면 이 페이지에서 언급된 기능에 대해 자세히 알아보세요.</p>
<ul>
<li>링크 컴포넌트: 내장된 \`next/link\` 컴포넌트와 빠른 클라이언트 측 내비게이션을 활성화합니다. <a href="#/docs/app/api-reference/components/link">↗ Link 컴포넌트</a></li>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
</ul>
`,
  en: `<p>The <code>useLinkStatus</code> hook lets you track the <strong>pending</strong> state of a <code>&lt;Link&gt;</code>. Use it for subtle, inline feedback, for example a shimmer effect over the clicked link, while navigation completes. Prefer route-level fallbacks with <code>loading.js</code>, and prefetching for instant transitions.</p>
<p><code>useLinkStatus</code> is useful when:</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetching</a> is disabled or in progress meaning navigation is blocked.</li>
<li>The destination route is dynamic <strong>and</strong> doesn't include a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> file that would allow an instant navigation.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/hint.tsx"'><code>'use client'

import Link from 'next/link'
import { useLinkStatus } from 'next/link'

function Hint() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}

export default function Header() {
  return (
    &lt;header&gt;
      &lt;Link href="/dashboard" prefetch={false}&gt;
        &lt;span className="label"&gt;Dashboard&lt;/span&gt; &lt;Hint /&gt;
      &lt;/Link&gt;
    &lt;/header&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/hint.js"'><code>'use client'

import Link from 'next/link'
import { useLinkStatus } from 'next/link'

function Hint() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}

export default function Header() {
  return (
    &lt;header&gt;
      &lt;Link href="/dashboard" prefetch={false}&gt;
        &lt;span className="label"&gt;Dashboard&lt;/span&gt; &lt;Hint /&gt;
      &lt;/Link&gt;
    &lt;/header&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>useLinkStatus</code> must be used within a descendant component of a <code>Link</code> component</li>
<li>The hook is most useful when <code>prefetch={false}</code> is set on the <code>Link</code> component</li>
<li>If the linked route has been prefetched, the pending state will be skipped</li>
<li>When clicking multiple links in quick succession, only the last link's pending state is shown</li>
<li>This hook is not supported in the Pages Router and always returns <code>{ pending: false }</code></li>
<li>Inline indicators can easily introduce layout shifts. Prefer a fixed-size, always-rendered hint element and toggle its opacity, or use an animation.</li>
</ul>
</blockquote>
<h2 id="you-might-not-need-uselinkstatus">You might not need <code>useLinkStatus</code></h2>
<p>Before adding inline feedback, consider if:</p>
<ul>
<li>The destination is static and prefetched in production, so the pending phase may be skipped.</li>
<li>The route has a <code>loading.js</code> file, enabling instant transitions with a route-level fallback.</li>
</ul>
<p>Navigation is typically fast. Use <code>useLinkStatus</code> as a quick patch when you identify a slow transition, then iterate to fix the root cause with prefetching or a <code>loading.js</code> fallback.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const { pending } = useLinkStatus()</code></pre>
<p><code>useLinkStatus</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>useLinkStatus</code> returns an object with a single property:</p>
<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td>pending</td>
<td>boolean</td>
<td><code>true</code> before history updates, <code>false</code> after</td>
</tr>
</tbody></table>
<h2 id="example">Example</h2>
<h3 id="inline-link-hint">Inline link hint</h3>
<p>Add a subtle, fixed-size hint that doesn’t affect layout to confirm a click when prefetching hasn’t completed.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/loading-indicator.tsx"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/shop/layout.tsx"'><code>import Link from 'next/link'
import LoadingIndicator from './components/loading-indicator'

const links = [
  { href: '/shop/electronics', label: 'Electronics' },
  { href: '/shop/clothing', label: 'Clothing' },
  { href: '/shop/books', label: 'Books' },
]

function Menubar() {
  return (
    &lt;div&gt;
      {links.map((link) =&gt; (
        &lt;Link key={link.label} href={link.href}&gt;
          &lt;span className="label"&gt;{link.label}&lt;/span&gt; &lt;LoadingIndicator /&gt;
        &lt;/Link&gt;
      ))}
    &lt;/div&gt;
  )
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;div&gt;
      &lt;Menubar /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/loading-indicator.js"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/shop/layout.js"'><code>import Link from 'next/link'
import LoadingIndicator from './components/loading-indicator'

const links = [
  { href: '/shop/electronics', label: 'Electronics' },
  { href: '/shop/clothing', label: 'Clothing' },
  { href: '/shop/books', label: 'Books' },
]

function Menubar() {
  return (
    &lt;div&gt;
      {links.map((link) =&gt; (
        &lt;Link key={link.label} href={link.href}&gt;
          &lt;span className="label"&gt;{link.label}&lt;/span&gt; &lt;LoadingIndicator /&gt;
        &lt;/Link&gt;
      ))}
    &lt;/div&gt;
  )
}

export default function Layout({ children }) {
  return (
    &lt;div&gt;
      &lt;Menubar /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="gracefully-handling-fast-navigation">Gracefully handling fast navigation</h2>
<p>If the navigation to a new route is fast, users may see an unnecessary flash of the hint. One way to improve the user experience and only show the hint when the navigation takes time to complete is to add an initial animation delay (e.g. 100ms) and start the animation as invisible (e.g. <code>opacity: 0</code>).</p>
<pre data-lang='css title="app/styles/global.css"'><code>.link-hint {
  display: inline-block;
  width: 0.6em;
  height: 0.6em;
  margin-left: 0.25rem;
  border-radius: 9999px;
  background: currentColor;
  opacity: 0;
  visibility: hidden; /* reserve space without showing the hint */
}

.link-hint.is-pending {
  /* Animation 1: fade in after 100ms and keep final opacity */
  /* Animation 2: subtle pulsing while pending */
  visibility: visible;
  animation-name: fadeIn, pulse;
  animation-duration: 200ms, 1s;
  /* Appear only if navigation actually takes time */
  animation-delay: 100ms, 100ms;
  animation-timing-function: ease, ease-in-out;
  animation-iteration-count: 1, infinite;
  animation-fill-mode: forwards, none;
}

@keyframes fadeIn {
  to {
    opacity: 0.35;
  }
}
@keyframes pulse {
  50% {
    opacity: 0.15;
  }
}</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.3.0</code></td>
<td><code>useLinkStatus</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the features mentioned in this page by reading the API Reference.</p>
<ul>
<li><a href="#/docs/app/api-reference/components/link">Link Component</a>: Enable fast client-side navigation with the built-in \`next/link\` component.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
</ul>
`
})
