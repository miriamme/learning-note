registerDocument("/docs/pages/api-reference/components/link", {
  ko: `<p><code>&lt;Link&gt;</code>은 HTML <code>&lt;a&gt;</code> 요소를 확장하여 경로 사이의 사전 태핑 및 클라이언트 측 탐색을 제공합니다. 그것은 Next.js의 경로 사이에 탐색하는 기본 방법입니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a></p>
<p>기본 사용법</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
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
<td><a href="#/docs/pages/api-reference/components/link#href-required"><code>href</code></a></td>
<td><code>href="/dashboard"</code></td>
<td>문자열이나 개체</td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#as"><code>as</code></a></td>
<td><code>as="/post/abc"</code></td>
<td>문자열이나 개체</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#replace"><code>replace</code></a></td>
<td><code>replace={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#scroll"><code>scroll</code></a></td>
<td><code>scroll={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#prefetch"><code>prefetch</code></a></td>
<td><code>prefetch={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#shallow"><code>shallow</code></a></td>
<td><code>shallow={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#locale"><code>locale</code></a></td>
<td><code>locale="fr"</code></td>
<td>문자열 또는 Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#onnavigate"><code>onNavigate</code></a></td>
<td><code>onNavigate={(e) =&gt; {}}</code></td>
<td>함수</td>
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Home() {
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
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Home() {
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" replace&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="prefetch"><code>prefetch</code></h3>
<p><code>&lt;Link /&gt;</code> 컴포넌트가 사용자의 뷰포트(initially or through scroll)에 입력될 때 미리 표를 붙입니다. Next.js prefetches와 연결 경로 (<code>href</code>) 및 클라이언트 측 탐색의 성능을 향상시키기 위해 배경의 데이터에 의해로드. Prefetching은 생산에서만 가능합니다.</p>
<p>다음 값은 <code>prefetch</code> prop에 전달될 수 있습니다:</p>
<ul>
<li><code>true</code> (기본값): 전체 경로와 그 데이터가 미리 표시될 것입니다.</li>
<li><code>false</code>: Prefetching은 뷰 포트에 들어가면 발생하지 않지만, hover에서 발생합니다. Hover에서 완전히 제거하고 싶다면 <code>&lt;a&gt;</code> 태그 또는 incrementally 애플리케이션을 사용하여 고려하십시오. 이로 인해 미리 흠뻑 빠지게 할 수 있습니다. <a href="#/docs/app/guides/migrating/app-router-migration">↗ incrementally adopting</a></li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="shallow"><code>shallow</code></h3>
<p><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">getStaticProps</a>, <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a> 또는 <a href="#/docs/pages/api-reference/functions/get-initial-props">getInitialProps</a>을 다시 실행하지 않고 현재 페이지의 경로를 업데이트하십시오. <code>false</code>에 기본값.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" shallow={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" shallow={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="locale"><code>locale</code></h3>
<p><code>locale</code>은 자동으로 사전 처리됩니다. <code>locale</code>은 다른 <code>locale</code>을 제공 할 수 있습니다. <code>false</code> <code>href</code>가 기본 동작으로 <code>locale</code>을 포함해야 할 때.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;&gt;
      {/* Default behavior: locale is prepended */}
      &lt;Link href="/dashboard"&gt;Dashboard (with locale)&lt;/Link&gt;

      {/* Disable locale prepending */}
      &lt;Link href="/dashboard" locale={false}&gt;
        Dashboard (without locale)
      &lt;/Link&gt;

      {/* Specify a different locale */}
      &lt;Link href="/dashboard" locale="fr"&gt;
        Dashboard (French)
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;&gt;
      {/* Default behavior: locale is prepended */}
      &lt;Link href="/dashboard"&gt;Dashboard (with locale)&lt;/Link&gt;

      {/* Disable locale prepending */}
      &lt;Link href="/dashboard" locale={false}&gt;
        Dashboard (without locale)
      &lt;/Link&gt;

      {/* Specify a different locale */}
      &lt;Link href="/dashboard" locale="fr"&gt;
        Dashboard (French)
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="as"><code>as</code></h3>
<p>브라우저 URL 바에 표시 될 경로에 대한 옵션 장식기. 이전의 js 9.5.3 이전의 docs를 확인 동적 경로에 사용되었기 때문에 어떻게 작동했는지 확인하십시오. <a href="https://github.com/vercel/next.js/blob/v9.5.2/docs/api-reference/next/link.md#dynamic-routes">↗ previous docs</a></p>
<p>이 경로가 <code>href</code>에서 제공 한 것과 동일 할 때 이전 <code>href</code> / <code>as</code> 동작은 이전 문서에서 <code>as</code>를 사용. <a href="https://github.com/vercel/next.js/blob/v9.5.2/docs/api-reference/next/link.md#dynamic-routes">↗ previous docs</a></p>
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
<h2 id="examples">예제</h2>
<p>다음 예제는 다른 시나리오에서 <code>&lt;Link&gt;</code> 컴포넌트를 사용하는 방법을 보여줍니다.</p>
<h3 id="linking-to-dynamic-route-segments">동적 경로 세그먼트에 연결</h3>
<p>동적 경로 세그먼트의 경우, 링크의 경로를 만들기 위해 템플릿 리터를 사용할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes#convention">↗ dynamic route segments</a></p>
<p>예를 들어, 동적 경로 <code>pages/blog/[slug].js</code>에 대한 링크 목록을 생성 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/index.tsx"'><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/index.js"'><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<h3 id="scrolling-to-an-id"><code>id</code>로 스크롤</h3>
<p>탐색에 특정 <code>id</code>로 스크롤하고 싶다면 <code>#</code> 해시 링크로 URL을 추가하거나 <code>href</code> prop에 해시 링크를 전달할 수 있습니다. <code>&lt;Link&gt;</code>가 <code>&lt;a&gt;</code> 요소로 렌더링되기 때문에 가능합니다.</p>
<pre data-lang="jsx"><code>&lt;Link href="/dashboard#settings"&gt;Settings&lt;/Link&gt;

// Output
&lt;a href="/dashboard#settings"&gt;Settings&lt;/a&gt;</code></pre>
<h3 id="passing-a-url-object">URL 개체를 Passing</h3>
<p><code>Link</code>은 URL 객체를 수신하고 URL 문자열을 생성하기 위해 자동으로 포맷됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

function Home() {
  return (
    &lt;ul&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/about',
            query: { name: 'test' },
          }}
        &gt;
          About us
        &lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/blog/[slug]',
            query: { slug: 'my-post' },
          }}
        &gt;
          Blog Post
        &lt;/Link&gt;
      &lt;/li&gt;
    &lt;/ul&gt;
  )
}

export default Home</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

function Home() {
  return (
    &lt;ul&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/about',
            query: { name: 'test' },
          }}
        &gt;
          About us
        &lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/blog/[slug]',
            query: { slug: 'my-post' },
          }}
        &gt;
          Blog Post
        &lt;/Link&gt;
      &lt;/li&gt;
    &lt;/ul&gt;
  )
}

export default Home</code></pre>
<p>위의 예제</p>
<ul>
<li>사전 정의 경로: <code>/about?name=test</code></li>
<li>동적인 경로: <code>/blog/my-post</code> <a href="#/docs/pages/building-your-application/routing/dynamic-routes#convention">↗ dynamic route</a></li>
</ul>
<p>Node.js URL 모듈 문서에 정의된 모든 속성을 사용할 수 있습니다. <a href="https://nodejs.org/api/url.html#url_url_strings_and_url_objects">↗ Node.js URL module documentation</a></p>
<h3 id="replace-the-url-instead-of-push">푸시 대신 URL을 대체</h3>
<p><code>Link</code> 컴포넌트의 기본 동작은 <code>push</code>에 새로운 URL <code>history</code> 스택. 다음 예에서 새로운 항목을 추가하는 것을 방지하기 위해 <code>replace</code> prop을 사용할 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="disable-scrolling-to-the-top-of-the-page">페이지의 상단으로 스크롤</h3>
<p><code>Link</code>의 기본 동작은 페이지의 상단에 스크롤합니다. 해시 정의가 있을 때 일반 <code>&lt;a&gt;</code> 태그와 같은 특정 ID로 스크롤합니다. 상단 / 해시 <code>scroll={false}</code>로 스크롤을 방지하려면 <code>Link</code>에 추가될 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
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
<pre data-lang='tsx title="pages/index.tsx"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Home() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Home() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>동적 루트를 사용하는 경우 <code>as</code> 및 <code>href</code> 프로퍼에 맞게해야 합니다. 예를 들어 프록시를 통해 다른 것을 원하는 <code>/dashboard/authed/[user]</code>와 같은 동적 루트를 가지고 있다면 <code>&lt;Link href={{ pathname: '/dashboard/authed/[user]', query: { user: username } }} as="/dashboard/[user]"&gt;Profile&lt;/Link&gt;</code>을 작성합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes#convention">↗ 동적 라우트</a></p>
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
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
<td><a href="#/docs/pages/api-reference/components/link#href-required"><code>href</code></a></td>
<td><code>href="/dashboard"</code></td>
<td>String or Object</td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#as"><code>as</code></a></td>
<td><code>as="/post/abc"</code></td>
<td>String or Object</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#replace"><code>replace</code></a></td>
<td><code>replace={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#scroll"><code>scroll</code></a></td>
<td><code>scroll={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#prefetch"><code>prefetch</code></a></td>
<td><code>prefetch={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#shallow"><code>shallow</code></a></td>
<td><code>shallow={false}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#locale"><code>locale</code></a></td>
<td><code>locale="fr"</code></td>
<td>String or Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/pages/api-reference/components/link#onnavigate"><code>onNavigate</code></a></td>
<td><code>onNavigate={(e) =&gt; {}}</code></td>
<td>Function</td>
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Home() {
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
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

// Navigate to /about?name=test
export default function Home() {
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" replace&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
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
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" scroll={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="prefetch"><code>prefetch</code></h3>
<p>Prefetching happens when a <code>&lt;Link /&gt;</code> component enters the user's viewport (initially or through scroll). Next.js prefetches and loads the linked route (denoted by the <code>href</code>) and data in the background to improve the performance of client-side navigation. <strong>Prefetching is only enabled in production</strong>.</p>
<p>The following values can be passed to the <code>prefetch</code> prop:</p>
<ul>
<li><strong><code>true</code> (default)</strong>: The full route and its data will be prefetched.</li>
<li><code>false</code>: Prefetching will not happen when entering the viewport, but will happen on hover. If you want to completely remove fetching on hover as well, consider using an <code>&lt;a&gt;</code> tag or <a href="#/docs/app/guides/migrating/app-router-migration">incrementally adopting</a> the App Router, which enables disabling prefetching on hover too.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" prefetch={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="shallow"><code>shallow</code></h3>
<p>Update the path of the current page without rerunning <a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a>, <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a> or <a href="#/docs/pages/api-reference/functions/get-initial-props"><code>getInitialProps</code></a>. Defaults to <code>false</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" shallow={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/dashboard" shallow={false}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="locale"><code>locale</code></h3>
<p>The active locale is automatically prepended. <code>locale</code> allows for providing a different locale. When <code>false</code> <code>href</code> has to include the locale as the default behavior is disabled.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;&gt;
      {/* Default behavior: locale is prepended */}
      &lt;Link href="/dashboard"&gt;Dashboard (with locale)&lt;/Link&gt;

      {/* Disable locale prepending */}
      &lt;Link href="/dashboard" locale={false}&gt;
        Dashboard (without locale)
      &lt;/Link&gt;

      {/* Specify a different locale */}
      &lt;Link href="/dashboard" locale="fr"&gt;
        Dashboard (French)
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;&gt;
      {/* Default behavior: locale is prepended */}
      &lt;Link href="/dashboard"&gt;Dashboard (with locale)&lt;/Link&gt;

      {/* Disable locale prepending */}
      &lt;Link href="/dashboard" locale={false}&gt;
        Dashboard (without locale)
      &lt;/Link&gt;

      {/* Specify a different locale */}
      &lt;Link href="/dashboard" locale="fr"&gt;
        Dashboard (French)
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="as"><code>as</code></h3>
<p>Optional decorator for the path that will be shown in the browser URL bar. Before Next.js 9.5.3 this was used for dynamic routes, check our <a href="https://github.com/vercel/next.js/blob/v9.5.2/docs/api-reference/next/link.md#dynamic-routes">previous docs</a> to see how it worked.</p>
<p>When this path differs from the one provided in <code>href</code> the previous <code>href</code>/<code>as</code> behavior is used as shown in the <a href="https://github.com/vercel/next.js/blob/v9.5.2/docs/api-reference/next/link.md#dynamic-routes">previous docs</a>.</p>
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
<h2 id="examples">Examples</h2>
<p>The following examples demonstrate how to use the <code>&lt;Link&gt;</code> component in different scenarios.</p>
<h3 id="linking-to-dynamic-route-segments">Linking to dynamic route segments</h3>
<p>For <a href="#/docs/pages/building-your-application/routing/dynamic-routes#convention">dynamic route segments</a>, it can be handy to use template literals to create the link's path.</p>
<p>For example, you can generate a list of links to the dynamic route <code>pages/blog/[slug].js</code></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/index.tsx"'><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/index.js"'><code>import Link from 'next/link'

function Posts({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default Posts</code></pre>
<h3 id="scrolling-to-an-id">Scrolling to an <code>id</code></h3>
<p>If you'd like to scroll to a specific <code>id</code> on navigation, you can append your URL with a <code>#</code> hash link or just pass a hash link to the <code>href</code> prop. This is possible since <code>&lt;Link&gt;</code> renders to an <code>&lt;a&gt;</code> element.</p>
<pre data-lang="jsx"><code>&lt;Link href="/dashboard#settings"&gt;Settings&lt;/Link&gt;

// Output
&lt;a href="/dashboard#settings"&gt;Settings&lt;/a&gt;</code></pre>
<h3 id="passing-a-url-object">Passing a URL Object</h3>
<p><code>Link</code> can also receive a URL object and it will automatically format it to create the URL string:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

function Home() {
  return (
    &lt;ul&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/about',
            query: { name: 'test' },
          }}
        &gt;
          About us
        &lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/blog/[slug]',
            query: { slug: 'my-post' },
          }}
        &gt;
          Blog Post
        &lt;/Link&gt;
      &lt;/li&gt;
    &lt;/ul&gt;
  )
}

export default Home</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

function Home() {
  return (
    &lt;ul&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/about',
            query: { name: 'test' },
          }}
        &gt;
          About us
        &lt;/Link&gt;
      &lt;/li&gt;
      &lt;li&gt;
        &lt;Link
          href={{
            pathname: '/blog/[slug]',
            query: { slug: 'my-post' },
          }}
        &gt;
          Blog Post
        &lt;/Link&gt;
      &lt;/li&gt;
    &lt;/ul&gt;
  )
}

export default Home</code></pre>
<p>The above example has a link to:</p>
<ul>
<li>A predefined route: <code>/about?name=test</code></li>
<li>A <a href="#/docs/pages/building-your-application/routing/dynamic-routes#convention">dynamic route</a>: <code>/blog/my-post</code></li>
</ul>
<p>You can use every property as defined in the <a href="https://nodejs.org/api/url.html#url_url_strings_and_url_objects">Node.js URL module documentation</a>.</p>
<h3 id="replace-the-url-instead-of-push">Replace the URL instead of push</h3>
<p>The default behavior of the <code>Link</code> component is to <code>push</code> a new URL into the <code>history</code> stack. You can use the <code>replace</code> prop to prevent adding a new entry, as in the following example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/about" replace&gt;
      About us
    &lt;/Link&gt;
  )
}</code></pre>
<h3 id="disable-scrolling-to-the-top-of-the-page">Disable scrolling to the top of the page</h3>
<p>The default behavior of <code>Link</code> is to scroll to the top of the page. When there is a hash defined it will scroll to the specific id, like a normal <code>&lt;a&gt;</code> tag. To prevent scrolling to the top / hash <code>scroll={false}</code> can be added to <code>Link</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;Link href="/#hashid" scroll={false}&gt;
      Disables scrolling to the top
    &lt;/Link&gt;
  )
}</code></pre>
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
<pre data-lang='tsx title="pages/index.tsx"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Home() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>'use client'

import Link from 'next/link'
import useIsAuthed from './hooks/useIsAuthed' // Your auth hook

export default function Home() {
  const isAuthed = useIsAuthed()
  const path = isAuthed ? '/auth/dashboard' : '/public/dashboard'
  return (
    &lt;Link as="/dashboard" href={path}&gt;
      Dashboard
    &lt;/Link&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you're using <a href="#/docs/pages/building-your-application/routing/dynamic-routes#convention">Dynamic Routes</a>, you'll need to adapt your <code>as</code> and <code>href</code> props. For example, if you have a Dynamic Route like <code>/dashboard/authed/[user]</code> that you want to present differently via proxy, you would write: <code>&lt;Link href={{ pathname: '/dashboard/authed/[user]', query: { user: username } }} as="/dashboard/[user]"&gt;Profile&lt;/Link&gt;</code>.</p>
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
