registerDocument("/docs/app/api-reference/components/link", {
  ko: `<p><code>&lt;Link&gt;</code>은 HTML <code>&lt;a&gt;</code> 요소를 확장하여 경로 사이의 사전 태핑 및 클라이언트 측 탐색을 제공합니다. 그것은 Next.js의 경로 사이에 탐색하는 기본 방법입니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a></p>
<p>기본 사용법</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p>뒤에 오는 버팀대는 <code>&lt;Link&gt;</code> 성분에 통과될 수 있습니다:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>예제</th>
<th>타입</th>
<th>필수</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/link#href-required"><code>href</code></a></td>
<td><code>href="/dashboard"</code></td>
<td>문자열이나 개체</td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#replace"><code>replace</code></a></td>
<td><code>replace={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#scroll"><code>scroll</code></a></td>
<td><code>scroll={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#prefetch"><code>prefetch</code></a></td>
<td><code>prefetch={false}</code></td>
<td>Boolean, <code>"auto"</code>, <code>"shell"</code>, <code>"prefetch"</code>, <code>"navigation"</code>, 또는 null</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#onnavigate"><code>onNavigate</code></a></td>
<td><code>onNavigate={(e) =&gt; {}}</code></td>
<td>함수</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#transitiontypes"><code>transitionTypes</code></a></td>
<td><code>transitionTypes={['slide-in']}</code></td>
<td><code>string[]</code></td>
<td>-</td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;a&gt;</code> 태그 속성 <code>className</code> 또는 <code>target="_blank"</code>는 <code>&lt;Link&gt;</code>에 추가 될 수 있으며 <code>&lt;a&gt;</code> 요소의 밑면으로 전달됩니다.</p>
</blockquote>
<h3 id="href-required"><code>href</code> (필수)</h3>
<p>경로 또는 URL로 이동.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Page() {
  return (
    &lt;Link
      href={{
        pathname: '/about',
        query: { name: 'test' },
      }}
    &gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Page() {
  return (
    &lt;Link
      href={{
        pathname: '/about',
        query: { name: 'test' },
      }}
    &gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="replace"><code>replace</code></h3>
<p><code>false</code>에 기본값. <code>true</code>가 되면 <code>next/link</code>는 브라우저의 역사 스택에 새로운 URL을 추가하는 대신 현재 역사 상태를 대체합니다. <a href="https://developer.mozilla.org/docs/Web/API/History_API">↗ browser's history</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" replace&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" replace&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="scroll"><code>scroll</code></h3>
<p><code>true</code>에 기본값. 다음에서 <code>&lt;Link&gt;</code>의 기본 스크롤 동작은 브라우저가 다시 처리하고 탐색을 전달하는 방법과 유사한 스크롤 위치를 유지하는 것입니다. 새 페이지로 이동하면 스크롤 위치는 뷰포트에서 페이지가 볼 수 있는 것과 동일하게 유지됩니다. 그러나, 페이지가 뷰포트에서 볼 수 없다면, Next.js는 첫 페이지 요소의 상단으로 스크롤합니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a></p>
<p><code>scroll = {false}</code>이 되면, Next.js는 첫 페이지 요소로 스크롤하려고 시도하지 않을 것입니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 스크롤 동작을 관리하기 전에 <code>scroll: false</code>이 확인됩니다. 스크롤이 활성화되면, 그것은 관련된 DOM 노드를 식별하고 각 최상위 요소 검사합니다. HTML이 우회되지 않고 모든 비 유연 요소와 그 모두는 끈적한 또는 고정 된 위치 요소가 포함되어 있으며 <code>getBoundingClientRect</code>로 계산 된 것과 같은 비 유연 요소가 포함되어 있습니다. Next.js는 계속 뷰포트에서 볼 수 있는 스크롤 요소를 식별할 때까지 활성화합니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="prefetch"><code>prefetch</code></h3>
<p><code>&lt;Link /&gt;</code> 컴포넌트가 사용자의 뷰포트(initially or through scroll)에 입력될 때 미리 표를 붙입니다. Next.js prefetches와 연결 경로 (<code>href</code>) 및 클라이언트 측 탐색의 성능을 향상시키기 위해 배경의 데이터에 의해로드. 사전 데이터가 <code>&lt;Link /&gt;</code>을 통해 사용자를 몹시 만료된 경우 Next.js는 다시 시도할 것입니다. Prefetching은 생산에서만 가능합니다.</p>
<p>다음 값은 <code>prefetch</code> prop에 전달될 수 있습니다:</p>
<ul>
<li><code>"auto"</code>, <code>"shell"</code> 또는 <code>null</code> (기본값): Prefetch 동작은 경로가 정적 또는 동적인지 여부에 따라 달라집니다. 정적 경로의 경우, 전체 경로는 사전표시됩니다 (모든 데이터를 포함). 동적 경로의 경우, <a href="#/docs/app/api-reference/file-conventions/loading#instant-loading-states">loading.js</a> 경계를 가진 가장 가까운 세그먼트로 부분 경로가 미리 계산됩니다.</li>
<li><code>true</code> 또는 <code>"prefetch"</code>: 전체 경로는 정적 및 동적 경로 모두에 대해 미리 표시됩니다. 부분적인 Prefetching 활성화로, prefetch는 링크의 URL 데이터에 따라 접근하는 <a href="#/docs/app/glossary#app-shell">App Shell</a> 및 캐시 된 콘텐츠를 포함합니다. 최적화된 prefetching을 참조하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ Partial Prefetching</a> <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li><code>"navigation"</code>: Partial Prefetching 활성화로, prefetch는 또한 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a>로 묶는 내용을 렌더링하므로, 콘텐츠가 사용자 탐색으로 곧 나타납니다. 이 콘텐츠는 쿠키와 같은 요청 데이터를 읽을 때, 이 prefetches의 각 서버는 사용자와 하나의 링크에 대한 렌더링입니다. Partial Prefetching 없이 <code>true</code>처럼 동작합니다. 가능한 탐색을 위한 Prefetching deferred 콘텐츠를 보십시오. <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">↗ 가능한 탐색을 위한 Prefetching deferred 내용</a></li>
<li><code>false</code>: Prefetching는 뷰 포트에 들어가서 모두 일어나지 않을 것입니다.</li>
</ul>
<p><code>"shell"</code>과 <code>"prefetch"</code> 값은 기본적으로 <code>true</code>의 별칭입니다. 각 이름은 <a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a> 및 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a> 기능과 같은 탐색 단계가 사전표시로드와 일치합니다. <code>"navigation"</code>만이 새로운 행동을 추가합니다. <a href="#/docs/app/glossary#navigation-stages">↗ navigation stage</a></p>
<blockquote>
<p>Partial Prefetching 활성화 (<a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching: true</a>): 기본 변경 사항. <code>auto</code>는 전체 페이지 대신 per-route <a href="#/docs/app/glossary#app-shell">App Shell</a> (도구의 정적 및 캐시 된 콘텐츠)를 미리 태우고 있습니다. 전체 동작 변경에 대한 Partial Prefetching을 채택하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="onnavigate"><code>onNavigate</code></h3>
<p>클라이언트 측 내비게이션 중 호출되는 이벤트 핸들러. 핸들러는 <code>preventDefault()</code> 방법을 포함하는 이벤트 객체를 수신하여 필요한 경우 탐색을 취소할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link
      href="/dashboard"
      onNavigate={(e) =&gt; {
        // Only executes during SPA navigation
        console.log('Navigating...')

        // Optionally prevent navigation
        // e.preventDefault()
      }}
    &gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link
      href="/dashboard"
      onNavigate={(e) =&gt; {
        // Only executes during SPA navigation
        console.log('Navigating...')

        // Optionally prevent navigation
        // e.preventDefault()
      }}
    &gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>onClick</code>과 <code>onNavigate</code>가 유사하다고 보일 수 있지만, 다른 목적을 제공합니다. <code>onClick</code>은 모든 클릭 이벤트를 실행하며 <code>onNavigate</code>는 클라이언트 측 탐색 중에만 실행합니다. 일부 주요 차이점:</p>
<ul>
<li>modifier 키 (<code>Ctrl</code>/<code>Cmd</code> + Click)를 사용할 때 <code>onClick</code>는 다음부터 실행하지만 <code>onNavigate</code>는 새로운 탭의 기본 탐색을 방지합니다.</li>
<li>외부 URL은 클라이언트 측과 동일한 라이진 항법을 위해만 있기 때문에 <code>onNavigate</code>를 방아쇠를 떨어뜨리지 않습니다.</li>
<li><code>download</code> 속성과 링크는 <code>onClick</code>로 작동하지만 브라우저가 <code>download</code>로 링크 된 URL을 치료하기 때문에 <code>onNavigate</code>하지 않습니다.</li>
</ul>
</blockquote>
<h3 id="transitiontypes"><code>transitionTypes</code></h3>
<p>이동 유형의 목록은 네비게이션에 적용. 이 유형은 항법 전환 안쪽 <a href="https://react.dev/reference/react/addTransitionType">React.addTransitionType</a>에 통과되고, <a href="https://react.dev/reference/react/ViewTransition">&lt;ViewTransition&gt;</a> 성분을 사용하여 항법의 유형에 근거를 둔 다른 생기를 적용할 수 있습니다.</p>
<p>브라우저를 통해 다시 돌아와서 다시 돌아와서 전환 애니메이션을 볼 수 없습니다. 브라우저의 역사 탐색 중에 전환을 참조하십시오. <a href="#/docs/app/guides/view-transitions#browser-history-navigation">↗ view transitions during browser history navigation</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" transitionTypes={['slide-in']}&gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" transitionTypes={['slide-in']}&gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<h2 id="examples">예제</h2>
<p>다음 예제는 다른 시나리오에서 <code>&lt;Link&gt;</code> 컴포넌트를 사용하는 방법을 보여줍니다.</p>
<h3 id="linking-to-dynamic-route-segments">동적 경로 세그먼트에 연결</h3>
<p>동적 세그먼트에 연결하면, 템플릿 리터럴과 인터폴레이션을 사용하여 링크 목록을 생성 할 수 있습니다. 예를 들어, 블로그 게시물의 목록을 생성하려면: <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic segments</a> <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals">↗ template literals and interpolation</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/post-list.tsx"'><code>import Link from 'next/link'

interface Post {
  id: number
  title: string
  slug: string
}

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/post-list.js"'><code>import Link from 'next/link'

export default function PostList({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h3 id="checking-active-links">활성 링크 확인</h3>
<p><a href="#/docs/app/api-reference/functions/use-pathname">usePathname()</a>을 사용하여 링크가 활성화되는지 결정할 수 있습니다. 예를 들어, 활성 링크에 클래스를 추가하려면, 현재 <code>pathname</code>가 링크의 <code>href</code>에 일치하면 확인할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-links.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function Links() {
  const pathname = usePathname()

  return (
    &lt;nav&gt;
      &lt;Link className={\`link \${pathname === '/' ? 'active' : ''}\`} href="/"&gt;
        Home
      &lt;/Link&gt;

      &lt;Link
        className={\`link \${pathname === '/about' ? 'active' : ''}\`}
        href="/about"
      &gt;
        About
      &lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-links.js"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function Links() {
  const pathname = usePathname()

  return (
    &lt;nav&gt;
      &lt;Link className={\`link \${pathname === '/' ? 'active' : ''}\`} href="/"&gt;
        Home
      &lt;/Link&gt;

      &lt;Link
        className={\`link \${pathname === '/about' ? 'active' : ''}\`}
        href="/about"
      &gt;
        About
      &lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<h3 id="scrolling-to-an-id"><code>id</code>로 스크롤</h3>
<p>탐색에 특정 <code>id</code>로 스크롤하고 싶다면 <code>#</code> 해시 링크로 URL을 추가하거나 <code>href</code> prop에 해시 링크를 전달할 수 있습니다. <code>&lt;Link&gt;</code>가 <code>&lt;a&gt;</code> 요소로 렌더링되기 때문에 가능합니다.</p>
<pre data-lang="jsx"><code>&lt;Link href="/dashboard#settings"&gt;Settings&lt;/Link&gt;

// Output
&lt;a href="/dashboard#settings"&gt;Settings&lt;/a&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Next.js는 페이지에 스크롤하여 탐색시 뷰포트에 표시되지 않습니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a></li>
</ul>
</blockquote>
<h3 id="replace-the-url-instead-of-push">푸시 대신 URL을 대체</h3>
<p><code>Link</code> 컴포넌트의 기본 동작은 <code>push</code>에 새로운 URL <code>history</code> 스택. 다음 예에서 새로운 항목을 추가하는 것을 방지하기 위해 <code>replace</code> prop을 사용할 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="disable-scrolling-to-the-top-of-the-page">페이지의 상단으로 스크롤</h3>
<p>다음의 <code>&lt;Link&gt;</code>의 기본 스크롤 동작은 브라우저가 다시 처리하고 탐색을 전달하는 방법과 유사한 스크롤 위치를 유지하는 것입니다. 새 페이지로 이동하면 스크롤 위치는 뷰포트에서 페이지가 볼 수 있는 것과 동일하게 유지됩니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a></p>
<p>그러나, 페이지가 뷰포트에서 볼 수 없다면, Next.js는 첫 페이지 요소의 상단으로 스크롤합니다. 이 동작을 비활성화하려면 <code>scroll={false}</code>을 <code>&lt;Link&gt;</code> 컴포넌트 또는 <code>scroll: false</code>를 <code>router.push()</code> 또는 <code>router.replace()</code>로 전달할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
<p><code>router.push()</code> 또는 <code>router.replace()</code>를 사용하여:</p>
<pre data-lang="jsx"><code>// useRouter
import { useRouter } from 'next/navigation'

const router = useRouter()

router.push('/dashboard', { scroll: false })</code></pre>
<h3 id="scroll-offset-with-sticky-headers">Sticky 헤더를 사용하여 스크롤 오프셋</h3>
<p>Next.js가 검색하고 고정된 위치 요소를 건너 뛰기 때문에 스크롤 대상을 찾는 경우 콘텐츠가 탐색 후 끈적한 헤더 뒤에 종료될 수 있습니다. 예를 들어 레이아웃이 끈적한 헤더를 가지고 있는 경우:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;header className="sticky top-0 h-16 bg-white"&gt;
          {/* Navigation */}
        &lt;/header&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import './globals.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;header className="sticky top-0 h-16 bg-white"&gt;
          {/* Navigation */}
        &lt;/header&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>스크롤 컨테이너에서 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top">scroll-padding-top</a>을 사용하여 높이에 대해 계정 할 수 있습니다.</p>
<pre data-lang='css title="app/globals.css"'><code>html {
  scroll-padding-top: 64px; /* Match the height of your sticky header */
}</code></pre>
<p>이 브라우저 CSS 속성은 스크롤 기반 위치 오프셋을 상쇄합니다. 다음을 사용할 때마다 적용됩니다.js는 해시 조각 (<code>#id</code>) 탐색을 포함하여 네이티브 <a href="https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView">scrollIntoView()</a> API를 사용합니다. 또는, 당신은 세계 상쇄를 설정 대신 개별 대상 요소에 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top">scroll-margin-top</a>을 사용할 수 있습니다.</p>
<h3 id="prefetching-links-in-proxy">프록시에 대한 Prefetching 링크</h3>
<p>Proxy for authentication 또는 다른 목적을 위해 Proxy를 사용하는 것이 일반적이다. <code>&lt;Link /&gt;</code> 컴포넌트에 대한 명령은 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>를 통해 재 작성하여 제대로 미리 덮어 링크를 입력하면 다음을 알려야합니다.js는 URL을 표시하고 URL을 미리 덮어 입력합니다. 이 프록시에 대한 무결성 fetches를 방지하기 위해 올바른 경로를 미리 알아두어야합니다.</p>
<p>예를 들어, <code>/dashboard</code> 경로가 정통하고 방문자의 레이아웃을 제공하려는 경우, 사용자를 올바른 페이지로 리디렉션하기 위해 프록시에서 다음을 추가 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const nextUrl = request.nextUrl
  if (nextUrl.pathname === '/dashboard') {
    if (request.cookies.has('authToken')) {
      return NextResponse.rewrite(new URL('/auth/dashboard', request.url))
    } else {
      return NextResponse.rewrite(new URL('/public/dashboard', request.url))
    }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  const nextUrl = request.nextUrl
  if (nextUrl.pathname === '/dashboard') {
    if (request.cookies.has('authToken')) {
      return NextResponse.rewrite(new URL('/auth/dashboard', request.url))
    } else {
      return NextResponse.rewrite(new URL('/public/dashboard', request.url))
    }
  }
}</code></pre>
<p>이 경우 <code>&lt;Link /&gt;</code> 컴포넌트의 다음 코드를 사용하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Page() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Page() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="blocking-navigation">Blocking 탐색</h3>
<p>특정 조건이 충족될 때 <code>onNavigate</code> prop을 차단할 수 있습니다. 앱에서 여러 컴포넌트에 걸쳐 탐색을 차단할 필요가 있을 때( 양식이 편집되는 동안 링크에서 탐색을 방지하기), React Context는 이 차단 상태를 공유하는 깨끗한 방법을 제공합니다. 먼저, 탐색 차단 상태를 추적하는 컨텍스트를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/contexts/navigation-blocker.tsx"'><code>'use client'

import { createContext, useState, useContext } from 'react'

interface NavigationBlockerContextType {
  isBlocked: boolean
  setIsBlocked: (isBlocked: boolean) =&gt; void
}

export const NavigationBlockerContext =
  createContext&lt;NavigationBlockerContextType&gt;({
    isBlocked: false,
    setIsBlocked: () =&gt; {},
  })

export function NavigationBlockerProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [isBlocked, setIsBlocked] = useState(false)

  return (
    &lt;NavigationBlockerContext.Provider value={{ isBlocked, setIsBlocked }}&gt;
      {children}
    &lt;/NavigationBlockerContext.Provider&gt;
  )
}

export function useNavigationBlocker() {
  return useContext(NavigationBlockerContext)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/contexts/navigation-blocker.js"'><code>'use client'

import { createContext, useState, useContext } from 'react'

export const NavigationBlockerContext = createContext({
  isBlocked: false,
  setIsBlocked: () =&gt; {},
})

export function NavigationBlockerProvider({ children }) {
  const [isBlocked, setIsBlocked] = useState(false)

  return (
    &lt;NavigationBlockerContext.Provider value={{ isBlocked, setIsBlocked }}&gt;
      {children}
    &lt;/NavigationBlockerContext.Provider&gt;
  )
}

export function useNavigationBlocker() {
  return useContext(NavigationBlockerContext)
}</code></pre>
<p>context를 사용하는 양식 컴포넌트를 만듭니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/form.tsx"'><code>'use client'

import { useNavigationBlocker } from '../contexts/navigation-blocker'

export default function Form() {
  const { setIsBlocked } = useNavigationBlocker()

  return (
    &lt;form
      onSubmit={(e) =&gt; {
        e.preventDefault()
        setIsBlocked(false)
      }}
      onChange={() =&gt; setIsBlocked(true)}
    &gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Save&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/form.js"'><code>'use client'

import { useNavigationBlocker } from '../contexts/navigation-blocker'

export default function Form() {
  const { setIsBlocked } = useNavigationBlocker()

  return (
    &lt;form
      onSubmit={(e) =&gt; {
        e.preventDefault()
        setIsBlocked(false)
      }}
      onChange={() =&gt; setIsBlocked(true)}
    &gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Save&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>네비게이션을 차단하는 사용자 정의 링크 컴포넌트을 만듭니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/custom-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useNavigationBlocker } from '../contexts/navigation-blocker'

interface CustomLinkProps extends React.ComponentProps&lt;typeof Link&gt; {
  children: React.ReactNode
}

export function CustomLink({ children, ...props }: CustomLinkProps) {
  const { isBlocked } = useNavigationBlocker()

  return (
    &lt;Link
      onNavigate={(e) =&gt; {
        if (
          isBlocked &amp;&amp;
          !window.confirm('You have unsaved changes. Leave anyway?')
        ) {
          e.preventDefault()
        }
      }}
      {...props}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/custom-link.js"'><code>'use client'

import Link from 'next/link'
import { useNavigationBlocker } from '../contexts/navigation-blocker'

export function CustomLink({ children, ...props }) {
  const { isBlocked } = useNavigationBlocker()

  return (
    &lt;Link
      onNavigate={(e) =&gt; {
        if (
          isBlocked &amp;&amp;
          !window.confirm('You have unsaved changes. Leave anyway?')
        ) {
          e.preventDefault()
        }
      }}
      {...props}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p>탐색 컴포넌트 만들기:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/nav.tsx"'><code>'use client'

import { CustomLink as Link } from './custom-link'

export default function Nav() {
  return (
    &lt;nav&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/nav.js"'><code>'use client'

import { CustomLink as Link } from './custom-link'

export default function Nav() {
  return (
    &lt;nav&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p>마지막으로, 루트 레이아웃에서 <code>NavigationBlockerProvider</code>로 앱을 포장하고 페이지의 컴포넌트를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { NavigationBlockerProvider } from './contexts/navigation-blocker'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavigationBlockerProvider&gt;{children}&lt;/NavigationBlockerProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { NavigationBlockerProvider } from './contexts/navigation-blocker'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavigationBlockerProvider&gt;{children}&lt;/NavigationBlockerProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>그런 다음 <code>Nav</code> 및 <code>Form</code> 컴포넌트를 페이지에 사용하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Nav from './components/nav'
import Form from './components/form'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Nav /&gt;
      &lt;main&gt;
        &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
        &lt;Form /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Nav from './components/nav'
import Form from './components/form'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Nav /&gt;
      &lt;main&gt;
        &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
        &lt;Form /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>사용자가 <code>CustomLink</code>을 사용하여 탐색하는 것을 시도 할 때 양식이 변경되지 않은 경우, 그들은 떠나기 전에 확인하기 위해 프롬프트됩니다.</p>
<h3 id="linking-to-route-handlers-and-downloads">Route Handlers 및 다운로드 링크</h3>
<p><code>&lt;Link&gt;</code>은 <code>href</code> 포인트를 페이지에 가정합니다. 대신 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에 포인트를 지정할 때, Next.js는 미리 표시하고 클릭하기 전에 URL을 요청할 수 있으며, 핸들러를 실행합니다. 파일 다운로드를 위해, 이것은 핸들러를 한 번 이상 실행할 수 있습니다. 핸들러를 위해 측 효력은, 로깅과 같은, 측 효력은 사용자의 클릭의 앞에 일어날 수 있습니다. <a href="#/docs/app/api-reference/components/link#prefetch">↗ prefetching</a></p>
<p>Route Handlers, 파일 다운로드 및 페이지가 아닌 다른 URL에 대한 일반 <code>&lt;a&gt;</code> 요소를 사용하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return (
    &lt;a href="/reports/export" download&gt;
      Download CSV
    &lt;/a&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return (
    &lt;a href="/reports/export" download&gt;
      Download CSV
    &lt;/a&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>&lt;Link&gt;</code>이 <code>download</code> 속성을 가지고 있다면 클라이언트 측 탐색을 건너 뛰고 브라우저 <code>download</code> 파일을 하자.</li>
<li><code>GET</code> 요청의 Route Handlers는 언제든지 실행할 수 있어야 합니다. <code>POST</code> 요청을 사용하여, logging과 같은 작업을 위해 양식에서 호출된 <a href="#/docs/app/getting-started/mutating-data">Server Action</a>과 같은 작업을 수행하십시오.</li>
</ul>
</blockquote>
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
<td><code>"shell"</code>, <code>"prefetch"</code>, <code>"navigation"</code> 값을 App Router에서 <code>prefetch</code>로 추가합니다.</td>
</tr>
<tr>
<td><code>v16.2.0</code></td>
<td><code>transitionTypes</code> prop을 추가합니다.</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td><code>auto</code>을 기본 <code>prefetch</code> 동작으로 추가합니다.</td>
</tr>
<tr>
<td><code>v15.3.0</code></td>
<td><code>onNavigate</code> API 추가</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>더 이상 children <code>&lt;a&gt;</code> 태그가 필요합니다. 코드베이스를 자동으로 업데이트하는 코드가 제공됩니다. <a href="#/docs/app/guides/upgrading/codemods#remove-a-tags-from-link-components">↗ codemod</a></td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>href</code>는 동적 경로로 점유를 자동적으로 해결하고 더 이상 <code>as</code> prop을 필요로하지 않습니다.</td>
</tr>
<tr>
<td><code>v8.0.0</code></td>
<td>향상된 prefetching 성능.</td>
</tr>
<tr>
<td><code>v1.0.0</code></td>
<td><code>next/link</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>&lt;Link&gt;</code> is a React component that extends the HTML <code>&lt;a&gt;</code> element to provide <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetching</a> and client-side navigation between routes. It is the primary way to navigate between routes in Next.js.</p>
<p>Basic usage:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
}</code></pre>
<h2 id="reference">Reference</h2>
<p>The following props can be passed to the <code>&lt;Link&gt;</code> component:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>Example</th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/link#href-required"><code>href</code></a></td>
<td><code>href="/dashboard"</code></td>
<td>String or Object</td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#replace"><code>replace</code></a></td>
<td><code>replace={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#scroll"><code>scroll</code></a></td>
<td><code>scroll={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#prefetch"><code>prefetch</code></a></td>
<td><code>prefetch={false}</code></td>
<td>Boolean, <code>"auto"</code>, <code>"shell"</code>, <code>"prefetch"</code>, <code>"navigation"</code>, or null</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#onnavigate"><code>onNavigate</code></a></td>
<td><code>onNavigate={(e) =&gt; {}}</code></td>
<td>Function</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/link#transitiontypes"><code>transitionTypes</code></a></td>
<td><code>transitionTypes={['slide-in']}</code></td>
<td><code>string[]</code></td>
<td>-</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>&lt;a&gt;</code> tag attributes such as <code>className</code> or <code>target="_blank"</code> can be added to <code>&lt;Link&gt;</code> as props and will be passed to the underlying <code>&lt;a&gt;</code> element.</p>
</blockquote>
<h3 id="href-required"><code>href</code> (required)</h3>
<p>The path or URL to navigate to.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Page() {
  return (
    &lt;Link
      href={{
        pathname: '/about',
        query: { name: 'test' },
      }}
    &gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Page() {
  return (
    &lt;Link
      href={{
        pathname: '/about',
        query: { name: 'test' },
      }}
    &gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="replace"><code>replace</code></h3>
<p><strong>Defaults to <code>false</code>.</strong> When <code>true</code>, <code>next/link</code> will replace the current history state instead of adding a new URL into the <a href="https://developer.mozilla.org/docs/Web/API/History_API">browser's history</a> stack.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" replace&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" replace&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="scroll"><code>scroll</code></h3>
<p><strong>Defaults to <code>true</code>.</strong> The default scrolling behavior of <code>&lt;Link&gt;</code> in Next.js <strong>is to maintain scroll position</strong>, similar to how browsers handle back and forwards navigation. When you navigate to a new <a href="#/docs/app/api-reference/file-conventions/page">Page</a>, scroll position will stay the same as long as the Page is visible in the viewport. However, if the Page is not visible in the viewport, Next.js will scroll to the top of the first Page element.</p>
<p>When <code>scroll = {false}</code>, Next.js will not attempt to scroll to the first Page element.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js checks if <code>scroll: false</code> before managing scroll behavior. If scrolling is enabled, it identifies the relevant DOM node for navigation and inspects each top-level element. All non-scrollable elements and those without rendered HTML are bypassed, this includes sticky or fixed positioned elements, and non-visible elements such as those calculated with <code>getBoundingClientRect</code>. Next.js then continues through siblings until it identifies a scrollable element that is visible in the viewport.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="prefetch"><code>prefetch</code></h3>
<p>Prefetching happens when a <code>&lt;Link /&gt;</code> component enters the user's viewport (initially or through scroll). Next.js prefetches and loads the linked route (denoted by the <code>href</code>) and its data in the background to improve the performance of client-side navigations. If the prefetched data has expired by the time the user hovers over a <code>&lt;Link /&gt;</code>, Next.js will attempt to prefetch it again. <strong>Prefetching is only enabled in production</strong>.</p>
<p>The following values can be passed to the <code>prefetch</code> prop:</p>
<ul>
<li><strong><code>"auto"</code>, <code>"shell"</code>, or <code>null</code> (default)</strong>: Prefetch behavior depends on whether the route is static or dynamic. For static routes, the full route will be prefetched (including all its data). For dynamic routes, the partial route down to the nearest segment with a <a href="#/docs/app/api-reference/file-conventions/loading#instant-loading-states"><code>loading.js</code></a> boundary will be prefetched.</li>
<li><strong><code>true</code> or <code>"prefetch"</code></strong>: The full route is prefetched for both static and dynamic routes. With <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a> enabled, the prefetch includes the <a href="#/docs/app/glossary#app-shell">App Shell</a> and cached content that depends on the link's URL data. See <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>.</li>
<li><strong><code>"navigation"</code></strong>: With Partial Prefetching enabled, the prefetch also renders content deferred with <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a>, so that content appears as soon as the user navigates. When that content reads request data, such as cookies, each of these prefetches is a server render for one user and one link. Without Partial Prefetching, it behaves like <code>true</code>. See <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">Prefetching deferred content for a likely navigation</a>.</li>
<li><code>false</code>: Prefetching will never happen both on entering the viewport and on hover.</li>
</ul>
<p>The <code>"shell"</code> and <code>"prefetch"</code> values are aliases for the default and <code>true</code>. Each name matches the <a href="#/docs/app/glossary#navigation-stages">navigation stage</a> the prefetch loads, like the <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a> and <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> functions. Only <code>"navigation"</code> adds new behavior.</p>
<blockquote>
<p><strong>With Partial Prefetching enabled</strong> (<a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching: true</code></a>): the default changes. <code>auto</code> prefetches the per-route <a href="#/docs/app/glossary#app-shell">App Shell</a> (the route's static and cached content) instead of the full page. See <a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> for the full behavior change.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="onnavigate"><code>onNavigate</code></h3>
<p>An event handler called during client-side navigation. The handler receives an event object that includes a <code>preventDefault()</code> method, allowing you to cancel the navigation if needed.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link
      href="/dashboard"
      onNavigate={(e) =&gt; {
        // Only executes during SPA navigation
        console.log('Navigating...')

        // Optionally prevent navigation
        // e.preventDefault()
      }}
    &gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link
      href="/dashboard"
      onNavigate={(e) =&gt; {
        // Only executes during SPA navigation
        console.log('Navigating...')

        // Optionally prevent navigation
        // e.preventDefault()
      }}
    &gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>While <code>onClick</code> and <code>onNavigate</code> may seem similar, they serve different purposes. <code>onClick</code> executes for all click events, while <code>onNavigate</code> only runs during client-side navigation. Some key differences:</p>
<ul>
<li>When using modifier keys (<code>Ctrl</code>/<code>Cmd</code> + Click), <code>onClick</code> executes but <code>onNavigate</code> doesn't since Next.js prevents default navigation for new tabs.</li>
<li>External URLs won't trigger <code>onNavigate</code> since it's only for client-side and same-origin navigations.</li>
<li>Links with the <code>download</code> attribute will work with <code>onClick</code> but not <code>onNavigate</code> since the browser will treat the linked URL as a download.</li>
</ul>
</blockquote>
<h3 id="transitiontypes"><code>transitionTypes</code></h3>
<p>A list of transition types to apply to the navigation. These types are passed to <a href="https://react.dev/reference/react/addTransitionType"><code>React.addTransitionType</code></a> inside the navigation transition, enabling <a href="https://react.dev/reference/react/ViewTransition"><code>&lt;ViewTransition&gt;</code></a> components to apply different animations based on the type of navigation.</p>
<p>These types apply when following the link. Returning through browser Back or Forward does not trigger view transition animations. See <a href="#/docs/app/guides/view-transitions#browser-history-navigation">view transitions during browser history navigation</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" transitionTypes={['slide-in']}&gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" transitionTypes={['slide-in']}&gt;
      About
    &lt;/Link&gt;
  )
}</code></pre>
<h2 id="examples">Examples</h2>
<p>The following examples demonstrate how to use the <code>&lt;Link&gt;</code> component in different scenarios.</p>
<h3 id="linking-to-dynamic-route-segments">Linking to dynamic route segments</h3>
<p>When linking to <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic segments</a>, you can use <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals">template literals and interpolation</a> to generate a list of links. For example, to generate a list of blog posts:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/post-list.tsx"'><code>import Link from 'next/link'

interface Post {
  id: number
  title: string
  slug: string
}

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/post-list.js"'><code>import Link from 'next/link'

export default function PostList({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h3 id="checking-active-links">Checking active links</h3>
<p>You can use <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname()</code></a> to determine if a link is active. For example, to add a class to the active link, you can check if the current <code>pathname</code> matches the <code>href</code> of the link:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-links.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function Links() {
  const pathname = usePathname()

  return (
    &lt;nav&gt;
      &lt;Link className={\`link \${pathname === '/' ? 'active' : ''}\`} href="/"&gt;
        Home
      &lt;/Link&gt;

      &lt;Link
        className={\`link \${pathname === '/about' ? 'active' : ''}\`}
        href="/about"
      &gt;
        About
      &lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-links.js"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function Links() {
  const pathname = usePathname()

  return (
    &lt;nav&gt;
      &lt;Link className={\`link \${pathname === '/' ? 'active' : ''}\`} href="/"&gt;
        Home
      &lt;/Link&gt;

      &lt;Link
        className={\`link \${pathname === '/about' ? 'active' : ''}\`}
        href="/about"
      &gt;
        About
      &lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<h3 id="scrolling-to-an-id">Scrolling to an <code>id</code></h3>
<p>If you'd like to scroll to a specific <code>id</code> on navigation, you can append your URL with a <code>#</code> hash link or just pass a hash link to the <code>href</code> prop. This is possible since <code>&lt;Link&gt;</code> renders to an <code>&lt;a&gt;</code> element.</p>
<pre data-lang="jsx"><code>&lt;Link href="/dashboard#settings"&gt;Settings&lt;/Link&gt;

// Output
&lt;a href="/dashboard#settings"&gt;Settings&lt;/a&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Next.js will scroll to the <a href="#/docs/app/api-reference/file-conventions/page">Page</a> if it is not visible in the viewport upon navigation.</li>
</ul>
</blockquote>
<h3 id="replace-the-url-instead-of-push">Replace the URL instead of push</h3>
<p>The default behavior of the <code>Link</code> component is to <code>push</code> a new URL into the <code>history</code> stack. You can use the <code>replace</code> prop to prevent adding a new entry, as in the following example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="disable-scrolling-to-the-top-of-the-page">Disable scrolling to the top of the page</h3>
<p>The default scrolling behavior of <code>&lt;Link&gt;</code> in Next.js <strong>is to maintain scroll position</strong>, similar to how browsers handle back and forwards navigation. When you navigate to a new <a href="#/docs/app/api-reference/file-conventions/page">Page</a>, scroll position will stay the same as long as the Page is visible in the viewport.</p>
<p>However, if the Page is not visible in the viewport, Next.js will scroll to the top of the first Page element. If you'd like to disable this behavior, you can pass <code>scroll={false}</code> to the <code>&lt;Link&gt;</code> component, or <code>scroll: false</code> to <code>router.push()</code> or <code>router.replace()</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Page() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
<p>Using <code>router.push()</code> or <code>router.replace()</code>:</p>
<pre data-lang="jsx"><code>// useRouter
import { useRouter } from 'next/navigation'

const router = useRouter()

router.push('/dashboard', { scroll: false })</code></pre>
<h3 id="scroll-offset-with-sticky-headers">Scroll offset with sticky headers</h3>
<p>Because Next.js skips sticky and fixed positioned elements when finding the scroll target, content may end up behind a sticky header after navigation. For example, if your layout has a sticky header:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;header className="sticky top-0 h-16 bg-white"&gt;
          {/* Navigation */}
        &lt;/header&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import './globals.css'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;header className="sticky top-0 h-16 bg-white"&gt;
          {/* Navigation */}
        &lt;/header&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>You can account for its height using <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top"><code>scroll-padding-top</code></a> on the scroll container:</p>
<pre data-lang='css title="app/globals.css"'><code>html {
  scroll-padding-top: 64px; /* Match the height of your sticky header */
}</code></pre>
<p>This is a browser CSS property that offsets scroll-based positioning. It applies whenever Next.js uses the native <a href="https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView"><code>scrollIntoView()</code></a> API, including hash fragment (<code>#id</code>) navigation. Alternatively, you can use <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top"><code>scroll-margin-top</code></a> on individual target elements instead of setting a global offset.</p>
<h3 id="prefetching-links-in-proxy">Prefetching links in Proxy</h3>
<p>It's common to use <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> for authentication or other purposes that involve rewriting the user to a different page. In order for the <code>&lt;Link /&gt;</code> component to properly prefetch links with rewrites via Proxy, you need to tell Next.js both the URL to display and the URL to prefetch. This is required to avoid un-necessary fetches to proxy to know the correct route to prefetch.</p>
<p>For example, if you want to serve a <code>/dashboard</code> route that has authenticated and visitor views, you can add the following in your Proxy to redirect the user to the correct page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const nextUrl = request.nextUrl
  if (nextUrl.pathname === '/dashboard') {
    if (request.cookies.has('authToken')) {
      return NextResponse.rewrite(new URL('/auth/dashboard', request.url))
    } else {
      return NextResponse.rewrite(new URL('/public/dashboard', request.url))
    }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  const nextUrl = request.nextUrl
  if (nextUrl.pathname === '/dashboard') {
    if (request.cookies.has('authToken')) {
      return NextResponse.rewrite(new URL('/auth/dashboard', request.url))
    } else {
      return NextResponse.rewrite(new URL('/public/dashboard', request.url))
    }
  }
}</code></pre>
<p>In this case, you would want to use the following code in your <code>&lt;Link /&gt;</code> component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Page() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Page() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="blocking-navigation">Blocking navigation</h3>
<p>You can use the <code>onNavigate</code> prop to block navigation when certain conditions are met, such as when a form has unsaved changes. When you need to block navigation across multiple components in your app (like preventing navigation from any link while a form is being edited), React Context provides a clean way to share this blocking state. First, create a context to track the navigation blocking state:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/contexts/navigation-blocker.tsx"'><code>'use client'

import { createContext, useState, useContext } from 'react'

interface NavigationBlockerContextType {
  isBlocked: boolean
  setIsBlocked: (isBlocked: boolean) =&gt; void
}

export const NavigationBlockerContext =
  createContext&lt;NavigationBlockerContextType&gt;({
    isBlocked: false,
    setIsBlocked: () =&gt; {},
  })

export function NavigationBlockerProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [isBlocked, setIsBlocked] = useState(false)

  return (
    &lt;NavigationBlockerContext.Provider value={{ isBlocked, setIsBlocked }}&gt;
      {children}
    &lt;/NavigationBlockerContext.Provider&gt;
  )
}

export function useNavigationBlocker() {
  return useContext(NavigationBlockerContext)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/contexts/navigation-blocker.js"'><code>'use client'

import { createContext, useState, useContext } from 'react'

export const NavigationBlockerContext = createContext({
  isBlocked: false,
  setIsBlocked: () =&gt; {},
})

export function NavigationBlockerProvider({ children }) {
  const [isBlocked, setIsBlocked] = useState(false)

  return (
    &lt;NavigationBlockerContext.Provider value={{ isBlocked, setIsBlocked }}&gt;
      {children}
    &lt;/NavigationBlockerContext.Provider&gt;
  )
}

export function useNavigationBlocker() {
  return useContext(NavigationBlockerContext)
}</code></pre>
<p>Create a form component that uses the context:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/form.tsx"'><code>'use client'

import { useNavigationBlocker } from '../contexts/navigation-blocker'

export default function Form() {
  const { setIsBlocked } = useNavigationBlocker()

  return (
    &lt;form
      onSubmit={(e) =&gt; {
        e.preventDefault()
        setIsBlocked(false)
      }}
      onChange={() =&gt; setIsBlocked(true)}
    &gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Save&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/form.js"'><code>'use client'

import { useNavigationBlocker } from '../contexts/navigation-blocker'

export default function Form() {
  const { setIsBlocked } = useNavigationBlocker()

  return (
    &lt;form
      onSubmit={(e) =&gt; {
        e.preventDefault()
        setIsBlocked(false)
      }}
      onChange={() =&gt; setIsBlocked(true)}
    &gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Save&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>Create a custom Link component that blocks navigation:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/custom-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useNavigationBlocker } from '../contexts/navigation-blocker'

interface CustomLinkProps extends React.ComponentProps&lt;typeof Link&gt; {
  children: React.ReactNode
}

export function CustomLink({ children, ...props }: CustomLinkProps) {
  const { isBlocked } = useNavigationBlocker()

  return (
    &lt;Link
      onNavigate={(e) =&gt; {
        if (
          isBlocked &amp;&amp;
          !window.confirm('You have unsaved changes. Leave anyway?')
        ) {
          e.preventDefault()
        }
      }}
      {...props}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/custom-link.js"'><code>'use client'

import Link from 'next/link'
import { useNavigationBlocker } from '../contexts/navigation-blocker'

export function CustomLink({ children, ...props }) {
  const { isBlocked } = useNavigationBlocker()

  return (
    &lt;Link
      onNavigate={(e) =&gt; {
        if (
          isBlocked &amp;&amp;
          !window.confirm('You have unsaved changes. Leave anyway?')
        ) {
          e.preventDefault()
        }
      }}
      {...props}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p>Create a navigation component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/nav.tsx"'><code>'use client'

import { CustomLink as Link } from './custom-link'

export default function Nav() {
  return (
    &lt;nav&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/nav.js"'><code>'use client'

import { CustomLink as Link } from './custom-link'

export default function Nav() {
  return (
    &lt;nav&gt;
      &lt;Link href="/"&gt;Home&lt;/Link&gt;
      &lt;Link href="/about"&gt;About&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p>Finally, wrap your app with the <code>NavigationBlockerProvider</code> in the root layout and use the components in your page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { NavigationBlockerProvider } from './contexts/navigation-blocker'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavigationBlockerProvider&gt;{children}&lt;/NavigationBlockerProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { NavigationBlockerProvider } from './contexts/navigation-blocker'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavigationBlockerProvider&gt;{children}&lt;/NavigationBlockerProvider&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Then, use the <code>Nav</code> and <code>Form</code> components in your page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Nav from './components/nav'
import Form from './components/form'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Nav /&gt;
      &lt;main&gt;
        &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
        &lt;Form /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Nav from './components/nav'
import Form from './components/form'

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Nav /&gt;
      &lt;main&gt;
        &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
        &lt;Form /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>When a user tries to navigate away using <code>CustomLink</code> while the form has unsaved changes, they'll be prompted to confirm before leaving.</p>
<h3 id="linking-to-route-handlers-and-downloads">Linking to Route Handlers and downloads</h3>
<p><code>&lt;Link&gt;</code> assumes <code>href</code> points to a page. When it points to a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> instead, Next.js may request the URL during <a href="#/docs/app/api-reference/components/link#prefetch">prefetching</a> and before navigating on click, which runs the handler. For file downloads, this can run the handler more than once. For handlers with side-effects, such as logging out, the side-effect can happen before the user clicks.</p>
<p>Use a plain <code>&lt;a&gt;</code> element for Route Handlers, file downloads, and other URLs that aren't pages:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return (
    &lt;a href="/reports/export" download&gt;
      Download CSV
    &lt;/a&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return (
    &lt;a href="/reports/export" download&gt;
      Download CSV
    &lt;/a&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If a <code>&lt;Link&gt;</code> has the <code>download</code> attribute, clicking it skips client-side navigation and lets the browser download the file.</li>
<li>Route Handlers for <code>GET</code> requests should be safe to run at any time. Use a <code>POST</code> request, such as a <a href="#/docs/app/getting-started/mutating-data">Server Action</a> called from a form, for actions like logging out.</li>
</ul>
</blockquote>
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
<td>Add <code>"shell"</code>, <code>"prefetch"</code>, and <code>"navigation"</code> values to <code>prefetch</code> in the App Router.</td>
</tr>
<tr>
<td><code>v16.2.0</code></td>
<td>Add <code>transitionTypes</code> prop.</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td>Add <code>auto</code> as an alias to the default <code>prefetch</code> behavior.</td>
</tr>
<tr>
<td><code>v15.3.0</code></td>
<td>Add <code>onNavigate</code> API</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>No longer requires a child <code>&lt;a&gt;</code> tag. A <a href="#/docs/app/guides/upgrading/codemods#remove-a-tags-from-link-components">codemod</a> is provided to automatically update your codebase.</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>href</code> props pointing to a dynamic route are automatically resolved and no longer require an <code>as</code> prop.</td>
</tr>
<tr>
<td><code>v8.0.0</code></td>
<td>Improved prefetching performance.</td>
</tr>
<tr>
<td><code>v1.0.0</code></td>
<td><code>next/link</code> introduced.</td>
</tr>
</tbody></table>
`
})
