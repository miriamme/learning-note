registerDocument("/docs/app/api-reference/file-conventions/layout", {
  ko: `<p><code>layout</code> 파일은 Next.js 애플리케이션에서 <code>layout</code>을 정의하는 데 사용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>export default function DashboardLayout({ children }) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p>컴포넌트 계층에서 <code>layout.js</code>은 경로 세그먼트의 가장 외부 컴포넌트입니다. <code>template.js</code>, <code>error.js</code>, <code>loading.js</code>, <code>not-found.js</code> 및 <code>page.js</code>를 포장합니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></p>
<p>루트 레이아웃은 루트 <code>app</code> 디렉터리의 가장 큰 레이아웃입니다. 그것은 <code>&lt;html&gt;</code> 및 <code>&lt;body&gt;</code> 태그 및 기타 글로벌 공유 UI를 정의하는 데 사용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<h4 id="children-required"><code>children</code> (필수)</h4>
<p>레이아웃 컴포넌트는 <code>children</code> prop을 받아 사용해야 합니다. 렌더링 중 <code>children</code>은 경로 세그먼트로 채워져 배치가 감싸는 것입니다. 이 제품은 주로 아이 레이아웃의 컴포넌트 (이 존재한다면) 또는 페이지, 또한 다른 특별한 파일이 로드 또는 오류와 같은 경우 적용 가능한. <a href="#/docs/app/api-reference/file-conventions/layout">↗ Layout</a> <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a> <a href="#/docs/app/api-reference/file-conventions/loading">↗ Loading</a> <a href="#/docs/app/getting-started/error-handling">↗ Error</a></p>
<h4 id="params-optional">(선택) <code>params</code></h4>
<p>루트 세그먼트에서 동적 경로 매개 변수 객체를 포함하는 객체에 해결하는 약속은 그 레이아웃에. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/[team]/layout.tsx"'><code>export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise&lt;{ team: string }&gt;
}) {
  const { team } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/[team]/layout.js"'><code>export default async function Layout({ children, params }) {
  const { team } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>예제 루트</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/dashboard/[team]/layout.js</code></td>
<td><code>/dashboard/1</code></td>
<td><code>Promise&lt;{ team: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/layout.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/layout.js</code></td>
<td><code>/blog/1/2</code></td>
<td><code>Promise&lt;{ slug: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li><code>params</code> prop은 약속입니다. <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수가 값을 접근하기 때문입니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>params</code>은 동기 부여되었습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 액세스 할 수 있지만,이 행동은 미래에 감탄 될 것입니다.</li>
</ul>
</li>
</ul>
<h3 id="layout-props-helper">레이아웃 버팀대 돕기</h3>
<p><code>LayoutProps</code>과 레이아웃을 입력하여 <code>params</code>를 입력하고 디렉터리 구조에서 슬롯을 호출합니다. <code>LayoutProps</code>은 글로벌 사용 가능한 헬퍼입니다.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export default function Layout(props: LayoutProps&lt;'/dashboard'&gt;) {
  return (
    &lt;section&gt;
      {props.children}
      {/* If you have app/dashboard/@analytics, it appears as a typed slot: */}
      {/* {props.analytics} */}
    &lt;/section&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>next dev</code>, <code>next build</code> 또는 <code>next typegen</code> 중 유형이 생성됩니다.</li>
<li>유형 발생 후, <code>LayoutProps</code>  헬퍼는 세계적으로 사용할 수 있습니다. 가져오기 할 필요가 없습니다.</li>
<li>경로 리터럴은 경로 그룹 폴더를 제외합니다. <code>app/(marketing)/layout.tsx</code>에서 <code>LayoutProps&lt;'/'&gt;</code>로 레이아웃을 입력하고 <code>app/dashboard/(details)/layout.tsx</code>에서 <code>LayoutProps&lt;'/dashboard'&gt;</code>로 레이아웃을 설정합니다. <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ route group</a></li>
</ul>
</blockquote>
<h3 id="root-layout">루트 레이아웃</h3>
<p><code>app</code> 디렉터리는 루트 레이아웃을 포함해야 하며, 루트 <code>app</code> 디렉터리의 상단 레이아웃입니다. 일반적으로 루트 레이아웃은 <code>app/layout.js</code>입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ul>
<li>루트 레이아웃은 <code>&lt;html&gt;</code> 및 <code>&lt;body&gt;</code> 태그를 정의해야 합니다.<ul>
<li><code>&lt;title&gt;</code> 및 <code>&lt;meta&gt;</code>과 같은 <code>&lt;head&gt;</code> 태그를 수동으로 추가해서 루트 레이아웃에 추가할 수 없습니다. 대신, 스트리밍 및 디파이팅 <code>&lt;head&gt;</code> 엘리먼트와 같은 고급 요구 사항을 자동으로 처리하는 <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>를 사용해야 합니다.</li>
</ul>
</li>
<li>여러 루트 레이아웃을 만들 수 있습니다. <code>layout.js</code> 이상의 레이아웃은 루트 레이아웃입니다. 두 가지 일반적인 접근법:<ul>
<li><code>app/(shop)/layout.js</code> 및 <code>app/(marketing)/layout.js</code> 같은 경로 그룹 사용 <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ route groups</a></li>
<li><code>app/layout.js</code>을 <code>app/dashboard/layout.js</code>와 <code>app/blog/layout.js</code>과 같은 하위디렉터리의 레이아웃은 각각의 디렉터리에 대한 루트 레이아웃이됩니다.</li>
<li>여러 루트 레이아웃을 탐색하면 전체 페이지로드가 발생합니다 (고객의 내비게이션과 반대).</li>
</ul>
</li>
<li>루트 레이아웃은 <code>app/[lang]/layout.js</code>과 국제화를 구현할 때 동적 세그먼트를 수행 할 수 있습니다. 루트 레이아웃의 앞에 동적 세그먼트는 루트 매개 변수이며 <a href="#/docs/app/api-reference/functions/next-root-params">next/root-params</a>와 함께 모든 서버 컴포넌트에서 읽을 수 있습니다. <a href="#/docs/app/guides/internationalization">↗ internationalization</a></li>
</ul>
<h2 id="caveats">동굴</h2>
<h3 id="request-object">Request Object</h3>
<p>레이아웃은 불필요한 서버 요청을 피하기 위해 탐색 중에 클라이언트에서 캐시됩니다.</p>
<p><a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a>은 렌더링하지 않습니다. 그들은 페이지 사이에 탐색 할 때 불필요한 계산을 피하기 위해 캐시되고 재사용 될 수 있습니다. Next.js는 해당 어플리케이션에 접근하여 레이아웃을 제한함으로써, 성능에 부정적인 영향을 줄 수 있는 레이아웃 내에서 잠재적으로 느리거나 비싼 사용자 코드를 방지할 수 있습니다.</p>
<p>요청 객체에 액세스하려면 <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a> 및 기능에 <a href="#/docs/app/api-reference/functions/headers">headers</a> 및 <a href="#/docs/app/api-reference/functions/cookies">cookies</a> API를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/layout.tsx"'><code>import { cookies } from 'next/headers'

export default async function Layout({ children }) {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/layout.js"'><code>import { cookies } from 'next/headers'

export default async function Layout({ children }) {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<h3 id="query-params">Query params</h3>
<p>레이아웃은 탐색에 렌더링되지 않습니다, 그래서 그들은 다른 stale이 될 수 검색 params에 액세스 할 수 없습니다.</p>
<p>업데이트 된 쿼리 매개 변수에 액세스하려면, 당신은 페이지 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> prop을 사용할 수 있습니다, 또는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a> Hook을 사용하여 클라이언트 컴포넌트 내부를 읽을 수 있습니다. 클라이언트 컴포넌트가 탐색에 렌더링 된 이후, 그들은 최신 쿼리 매개 변수에 액세스해야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/search.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function Search() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  return '...'
}</code></pre>
<pre data-lang='tsx title="app/shop/layout.tsx"'><code>import Search from '@/app/ui/search'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Search /&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/search.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function Search() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  return '...'
}</code></pre>
<pre data-lang='jsx title="app/shop/layout.js"'><code>import Search from '@/app/ui/search'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Search /&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<h3 id="pathname">Pathname</h3>
<p>레이아웃은 탐색에 렌더링되지 않습니다, 그래서 그들은 다른 스테이트가 될 경로 이름을 접근하지 않습니다.</p>
<p>현재 패스명에 액세스하려면 <a href="#/docs/app/api-reference/functions/use-pathname">usePathname</a> 후크를 사용하여 클라이언트 컴포넌트 내부에 읽을 수 있습니다. 클라이언트 컴포넌트가 탐색 중 렌더링되므로 최신 패스명에 액세스해야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/breadcrumbs.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'

// Simplified breadcrumbs logic
export default function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/')

  return (
    &lt;nav&gt;
      {segments.map((segment, index) =&gt; (
        &lt;span key={index}&gt;
          {' &gt; '}
          {segment}
        &lt;/span&gt;
      ))}
    &lt;/nav&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/docs/layout.tsx"'><code>import { Breadcrumbs } from '@/app/ui/Breadcrumbs'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Breadcrumbs /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/breadcrumbs.js"'><code>'use client'

import { usePathname } from 'next/navigation'

// Simplified breadcrumbs logic
export default function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/')

  return (
    &lt;nav&gt;
      {segments.map((segment, index) =&gt; (
        &lt;span key={index}&gt;
          {' &gt; '}
          {segment}
        &lt;/span&gt;
      ))}
    &lt;/nav&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/docs/layout.js"'><code>import { Breadcrumbs } from '@/app/ui/Breadcrumbs'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Breadcrumbs /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="interaction-with-loadingjs"><code>loading.js</code>과의 상호 작용</h3>
<p><code>loading.js</code>은 컴포넌트 계층에서 <code>layout.js</code> 아래 앉아 있기 때문에 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>, <a href="#/docs/app/api-reference/functions/headers">headers()</a> 또는 uncached fetches를 호출하는 것과 같은 레이아웃 자체에 uncached 또는 실행 데이터 액세스를 위해 미끄러움을 표시 할 수 없습니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></p>
<p>동작은 Cache 컴포넌트가 활성화된지 여부에 따라 달라집니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<ul>
<li>캐시 컴포넌트없이 : 탐색은 레이아웃 마무리 렌더링까지 차단되며 <code>loading.js</code>의 fallback은 표시되지 않습니다.</li>
<li>캐시 컴포넌트: <code>loading.js</code>은 특별한 프리피치 마커보다 일반 <code>&lt;Suspense&gt;</code> 경계로 처리됩니다. 레이아웃에 있는 Uncached 또는 실행 시간 데이터 액세스는 자체 <code>&lt;Suspense&gt;</code> 경계에서 명시적으로 감싸야 합니다. 그렇지 않으면 Next.js는 빌드 시간 오류를 안내합니다. 정적 쉘은 즉시 흐르며, 해결되지 않은 콘텐츠 스왑을 합니다.</li>
</ul>
<p>두 경우, 즉시 항법을 보장하기 위해,:</p>
<ul>
<li>자신의 <code>&lt;Suspense&gt;</code> 경계에 배치에 런타임 데이터 액세스를 랩 런타임.</li>
<li><code>layout.js</code>에서 uncached data fetching을 페이지에 가져옵니다.js를 로딩하면 됩니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8-10} title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'
import { NavSkeleton } from './nav-skeleton'
import { DashboardNav } from './dashboard-nav'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;NavSkeleton /&gt;}&gt;
        &lt;DashboardNav /&gt;
      &lt;/Suspense&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8-10} title="app/dashboard/layout.js"'><code>import { Suspense } from 'react'
import { NavSkeleton } from './nav-skeleton'
import { DashboardNav } from './dashboard-nav'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;NavSkeleton /&gt;}&gt;
        &lt;DashboardNav /&gt;
      &lt;/Suspense&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="fetching-data">데이터 가져오기</h3>
<p>레이아웃은 <code>children</code>에 데이터를 전달할 수 없습니다. 그러나 한 번 이상의 경로에서 동일한 데이터를 읽을 수 있으며, 성능에 영향을 미치지 않고 React <a href="https://react.dev/reference/react/cache">cache</a>를 dedupe로 사용합니다.</p>
<p>대안으로, <a href="#/docs/app/api-reference/functions/fetch">fetch</a>in Next.js를 사용 할 때, 요청은 자동으로 삭제됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>export async function getUser(id: string) {
  const res = await fetch(\`https://.../users/\${id}\`)
  return res.json()
}</code></pre>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Layout({ children }) {
  const user = await getUser('1')

  return (
    &lt;&gt;
      &lt;nav&gt;
        {/* ... */}
        &lt;UserName user={user.name} /&gt;
      &lt;/nav&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Page() {
  const user = await getUser('1')

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome {user.name}&lt;/h1&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Layout({ children }) {
  const user = await getUser('1')

  return (
    &lt;&gt;
      &lt;nav&gt;
        {/* ... */}
        &lt;UserName user={user.name} /&gt;
      &lt;/nav&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Page() {
  const user = await getUser('1')

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome {user.name}&lt;/h1&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="accessing-child-segments">아이 세그먼트 접근</h3>
<p>레이아웃은 아래 경로 세그먼트에 액세스 할 수 없습니다. 모든 경로 세그먼트에 액세스하려면 클라이언트 컴포넌트에서 <a href="#/docs/app/api-reference/functions/use-selected-layout-segment">useSelectedLayoutSegment</a> 또는 <a href="#/docs/app/api-reference/functions/use-selected-layout-segments">useSelectedLayoutSegments</a>를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

export default function NavLink({
  slug,
  children,
}: {
  slug: string
  children: React.ReactNode
}) {
  const segment = useSelectedLayoutSegment()
  const isActive = slug === segment

  return (
    &lt;Link
      href={\`/blog/\${slug}\`}
      // Change style depending on whether the link is active
      style={{ fontWeight: isActive ? 'bold' : 'normal' }}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>import NavLink from '@/app/ui/nav-link'
import getPosts from './get-posts'

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const featuredPosts = await getPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;NavLink slug={post.slug}&gt;{post.title}&lt;/NavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-link.js"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

export default function NavLink({ slug, children }) {
  const segment = useSelectedLayoutSegment()
  const isActive = slug === segment

  return (
    &lt;Link
      href={\`/blog/\${slug}\`}
      style={{ fontWeight: isActive ? 'bold' : 'normal' }}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/blog/layout.js"'><code>import NavLink from '@/app/ui/nav-link'
import getPosts from './get-posts'

export default async function Layout({ children }) {
  const featuredPosts = await getPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;NavLink slug={post.slug}&gt;{post.title}&lt;/NavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="metadata">Metadata</h3>
<p><code>title</code> 및 <code>meta</code>와 같은 <code>&lt;head&gt;</code> HTML 요소를 <a href="#/docs/app/api-reference/functions/generate-metadata#the-metadata-object">metadata 객체</a> 또는 <a href="#/docs/app/api-reference/functions/generate-metadata#generatemetadata-function">generateMetadata 함수</a>를 사용하여 수정할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Next.js',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Next.js',
}

export default function Layout({ children }) {
  return '...'
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;title&gt;</code> 및 <code>&lt;meta&gt;</code>과 같은 <code>&lt;head&gt;</code> 태그를 수동으로 추가해서 루트 레이아웃에 추가할 수 없습니다. 대신, 스트리밍 및 디파이팅 <code>&lt;head&gt;</code> 엘리먼트와 같은 고급 요구 사항을 자동으로 처리하는 Metadata API를 사용합니다. <a href="#/docs/app/api-reference/functions/generate-metadata">↗ Metadata APIs</a></p>
</blockquote>
<h3 id="active-nav-links">Active Nav Links</h3>
<p><a href="#/docs/app/api-reference/functions/use-pathname">usePathname</a> Hook을 사용하여 nav 링크가 활성화되면 결정할 수 있습니다.</p>
<p><code>usePathname</code>은 클라이언트 후크이므로, 레이아웃에 가져올 수 있는 클라이언트 컴포넌트로 nav 링크를 추출해야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-links.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function NavLinks() {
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
<pre data-lang='tsx title="app/layout.tsx"'><code>import { NavLinks } from '@/app/ui/nav-links'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavLinks /&gt;
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-links.js"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function NavLinks() {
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
<pre data-lang='jsx title="app/layout.js"'><code>import { NavLinks } from '@/app/ui/nav-links'

export default function Layout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavLinks /&gt;
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h3 id="displaying-content-based-on-params"><code>params</code>에 기반을 둔 콘텐츠 표시</h3>
<p>동적 경로 세그먼트를 사용하여 <code>params</code> prop을 기반으로 특정 콘텐츠를 표시하거나 fetch 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route segments</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise&lt;{ team: string }&gt;
}) {
  const { team } = await params

  return (
    &lt;section&gt;
      &lt;header&gt;
        &lt;h1&gt;Welcome to {team}'s Dashboard&lt;/h1&gt;
      &lt;/header&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>export default async function DashboardLayout({ children, params }) {
  const { team } = await params

  return (
    &lt;section&gt;
      &lt;header&gt;
        &lt;h1&gt;Welcome to {team}'s Dashboard&lt;/h1&gt;
      &lt;/header&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/section&gt;
  )
}</code></pre>
<h3 id="reading-params-in-client-components">클라이언트 컴포넌트에서 <code>params</code>을 읽으십시오</h3>
<p>클라이언트 컴포넌트 (<code>async</code>)에서 <a href="https://react.dev/reference/react/use">use</a> <code>params</code>에, 당신은 <code>use</code> React의 <code>use</code> 기능을 약속을 읽을 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { use } from 'react'

export default function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = use(params)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>'use client'

import { use } from 'react'

export default function Page({ params }) {
  const { slug } = use(params)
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
<td><code>v15.0.0-RC</code></td>
<td><code>params</code>은 이제 약속입니다. 코드모드를 사용할 수 있습니다. <a href="#/docs/app/guides/upgrading/codemods#150">↗ codemod</a></td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>layout</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>layout</code> file is used to define a layout in your Next.js application.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>export default function DashboardLayout({ children }) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p>In the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, <code>layout.js</code> is the outermost component in a route segment. It wraps <code>template.js</code>, <code>error.js</code>, <code>loading.js</code>, <code>not-found.js</code>, and <code>page.js</code>.</p>
<p>A <strong>root layout</strong> is the top-most layout in the root <code>app</code> directory. It is used to define the <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags and other globally shared UI.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<h4 id="children-required"><code>children</code> (required)</h4>
<p>Layout components should accept and use a <code>children</code> prop. During rendering, <code>children</code> will be populated with the route segments the layout is wrapping. These will primarily be the component of a child <a href="#/docs/app/api-reference/file-conventions/layout">Layout</a> (if it exists) or <a href="#/docs/app/api-reference/file-conventions/page">Page</a>, but could also be other special files like <a href="#/docs/app/api-reference/file-conventions/loading">Loading</a> or <a href="#/docs/app/getting-started/error-handling">Error</a> when applicable.</p>
<h4 id="params-optional"><code>params</code> (optional)</h4>
<p>A promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> object from the root segment down to that layout.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/[team]/layout.tsx"'><code>export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise&lt;{ team: string }&gt;
}) {
  const { team } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/[team]/layout.js"'><code>export default async function Layout({ children, params }) {
  const { team } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>Example Route</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/dashboard/[team]/layout.js</code></td>
<td><code>/dashboard/1</code></td>
<td><code>Promise&lt;{ team: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/layout.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>app/blog/[...slug]/layout.js</code></td>
<td><code>/blog/1/2</code></td>
<td><code>Promise&lt;{ slug: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li>Since the <code>params</code> prop is a promise. You must use <code>async/await</code> or React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to access the values.<ul>
<li>In version 14 and earlier, <code>params</code> was a synchronous prop. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
</ul>
<h3 id="layout-props-helper">Layout Props Helper</h3>
<p>You can type layouts with <code>LayoutProps</code> to get a strongly typed <code>params</code> and named slots inferred from your directory structure. <code>LayoutProps</code> is a globally available helper.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export default function Layout(props: LayoutProps&lt;'/dashboard'&gt;) {
  return (
    &lt;section&gt;
      {props.children}
      {/* If you have app/dashboard/@analytics, it appears as a typed slot: */}
      {/* {props.analytics} */}
    &lt;/section&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Types are generated during <code>next dev</code>, <code>next build</code> or <code>next typegen</code>.</li>
<li>After type generation, the <code>LayoutProps</code> helper is globally available. It doesn't need to be imported.</li>
<li>The route literal excludes <a href="#/docs/app/api-reference/file-conventions/route-groups">route group</a> folders. Type a layout at <code>app/(marketing)/layout.tsx</code> as <code>LayoutProps&lt;'/'&gt;</code>, and a layout at <code>app/dashboard/(details)/layout.tsx</code> as <code>LayoutProps&lt;'/dashboard'&gt;</code>.</li>
</ul>
</blockquote>
<h3 id="root-layout">Root Layout</h3>
<p>The <code>app</code> directory <strong>must</strong> include a <strong>root layout</strong>, which is the top-most layout in the root <code>app</code> directory. Typically, the root layout is <code>app/layout.js</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<ul>
<li>The root layout <strong>must</strong> define <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags.<ul>
<li>You should <strong>not</strong> manually add <code>&lt;head&gt;</code> tags such as <code>&lt;title&gt;</code> and <code>&lt;meta&gt;</code> to root layouts. Instead, you should use the <a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a> which automatically handles advanced requirements such as streaming and de-duplicating <code>&lt;head&gt;</code> elements.</li>
</ul>
</li>
<li>You can create <strong>multiple root layouts</strong>. Any layout without a <code>layout.js</code> above it is a root layout. Two common approaches:<ul>
<li>Using <a href="#/docs/app/api-reference/file-conventions/route-groups">route groups</a> like <code>app/(shop)/layout.js</code> and <code>app/(marketing)/layout.js</code></li>
<li>Omitting <code>app/layout.js</code> so layouts in subdirectories like <code>app/dashboard/layout.js</code> and <code>app/blog/layout.js</code> each become root layouts for their respective directories.</li>
<li>Navigating <strong>across multiple root layouts</strong> will cause a <strong>full page load</strong> (as opposed to a client-side navigation).</li>
</ul>
</li>
<li>The root layout can be under a <strong>dynamic segment</strong>, for example when implementing <a href="#/docs/app/guides/internationalization">internationalization</a> with <code>app/[lang]/layout.js</code>. Dynamic segments before the root layout are <strong>root parameters</strong> and can be read from any Server Component with <a href="#/docs/app/api-reference/functions/next-root-params"><code>next/root-params</code></a>.</li>
</ul>
<h2 id="caveats">Caveats</h2>
<h3 id="request-object">Request Object</h3>
<p>Layouts are cached in the client during navigation to avoid unnecessary server requests.</p>
<p><a href="#/docs/app/api-reference/file-conventions/layout">Layouts</a> do not rerender. They can be cached and reused to avoid unnecessary computation when navigating between pages. By restricting layouts from accessing the raw request, Next.js can prevent the execution of potentially slow or expensive user code within the layout, which could negatively impact performance.</p>
<p>To access the request object, you can use <a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a> and <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> APIs in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> and Functions.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/layout.tsx"'><code>import { cookies } from 'next/headers'

export default async function Layout({ children }) {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/layout.js"'><code>import { cookies } from 'next/headers'

export default async function Layout({ children }) {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<h3 id="query-params">Query params</h3>
<p>Layouts do not rerender on navigation, so they cannot access search params which would otherwise become stale.</p>
<p>To access updated query parameters, you can use the Page <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> prop, or read them inside a Client Component using the <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a> hook. Since Client Components re-render on navigation, they have access to the latest query parameters.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/search.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function Search() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  return '...'
}</code></pre>
<pre data-lang='tsx title="app/shop/layout.tsx"'><code>import Search from '@/app/ui/search'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Search /&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/search.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function Search() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  return '...'
}</code></pre>
<pre data-lang='jsx title="app/shop/layout.js"'><code>import Search from '@/app/ui/search'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Search /&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<h3 id="pathname">Pathname</h3>
<p>Layouts do not re-render on navigation, so they do not access pathname which would otherwise become stale.</p>
<p>To access the current pathname, you can read it inside a Client Component using the <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a> hook. Since Client Components re-render during navigation, they have access to the latest pathname.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/breadcrumbs.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'

// Simplified breadcrumbs logic
export default function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/')

  return (
    &lt;nav&gt;
      {segments.map((segment, index) =&gt; (
        &lt;span key={index}&gt;
          {' &gt; '}
          {segment}
        &lt;/span&gt;
      ))}
    &lt;/nav&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/docs/layout.tsx"'><code>import { Breadcrumbs } from '@/app/ui/Breadcrumbs'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Breadcrumbs /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/breadcrumbs.js"'><code>'use client'

import { usePathname } from 'next/navigation'

// Simplified breadcrumbs logic
export default function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/')

  return (
    &lt;nav&gt;
      {segments.map((segment, index) =&gt; (
        &lt;span key={index}&gt;
          {' &gt; '}
          {segment}
        &lt;/span&gt;
      ))}
    &lt;/nav&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/docs/layout.js"'><code>import { Breadcrumbs } from '@/app/ui/Breadcrumbs'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Breadcrumbs /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="interaction-with-loadingjs">Interaction with <code>loading.js</code></h3>
<p>Because <code>loading.js</code> sits below <code>layout.js</code> in the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, it cannot show a fallback for uncached or runtime data access in the layout itself, such as calling <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>, <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a>, or making uncached fetches.</p>
<p>The behavior depends on whether <a href="#/docs/app/getting-started/caching">Cache Components</a> is enabled:</p>
<ul>
<li><strong>Without Cache Components:</strong> The navigation will block until the layout finishes rendering, and the <code>loading.js</code> fallback will not be shown.</li>
<li><strong>With Cache Components:</strong> <code>loading.js</code> is treated as a regular <code>&lt;Suspense&gt;</code> boundary rather than a special prefetch marker. Uncached or runtime data access in the layout must be explicitly wrapped in its own <code>&lt;Suspense&gt;</code> boundary, otherwise Next.js guides you with a build-time error. The static shell streams immediately, and the uncached content swaps in as it resolves.</li>
</ul>
<p>In both cases, to ensure instant navigation, either:</p>
<ul>
<li>Wrap runtime data access in your layout in its own <code>&lt;Suspense&gt;</code> boundary with a fallback.</li>
<li>Move uncached data fetching from <code>layout.js</code> into <code>page.js</code> where <code>loading.js</code> can show a fallback.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8-10} title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'
import { NavSkeleton } from './nav-skeleton'
import { DashboardNav } from './dashboard-nav'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;NavSkeleton /&gt;}&gt;
        &lt;DashboardNav /&gt;
      &lt;/Suspense&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8-10} title="app/dashboard/layout.js"'><code>import { Suspense } from 'react'
import { NavSkeleton } from './nav-skeleton'
import { DashboardNav } from './dashboard-nav'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;NavSkeleton /&gt;}&gt;
        &lt;DashboardNav /&gt;
      &lt;/Suspense&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="fetching-data">Fetching Data</h3>
<p>Layouts cannot pass data to their <code>children</code>. However, you can fetch the same data in a route more than once, and use React <a href="https://react.dev/reference/react/cache"><code>cache</code></a> to dedupe the requests without affecting performance.</p>
<p>Alternatively, when using <a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code></a>in Next.js, requests are automatically deduped.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>export async function getUser(id: string) {
  const res = await fetch(\`https://.../users/\${id}\`)
  return res.json()
}</code></pre>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Layout({ children }) {
  const user = await getUser('1')

  return (
    &lt;&gt;
      &lt;nav&gt;
        {/* ... */}
        &lt;UserName user={user.name} /&gt;
      &lt;/nav&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Page() {
  const user = await getUser('1')

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome {user.name}&lt;/h1&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Layout({ children }) {
  const user = await getUser('1')

  return (
    &lt;&gt;
      &lt;nav&gt;
        {/* ... */}
        &lt;UserName user={user.name} /&gt;
      &lt;/nav&gt;
      {children}
    &lt;/&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { getUser } from '@/app/lib/data'
import { UserName } from '@/app/ui/user-name'

export default async function Page() {
  const user = await getUser('1')

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome {user.name}&lt;/h1&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="accessing-child-segments">Accessing child segments</h3>
<p>Layouts do not have access to the route segments below itself. To access all route segments, you can use <a href="#/docs/app/api-reference/functions/use-selected-layout-segment"><code>useSelectedLayoutSegment</code></a> or <a href="#/docs/app/api-reference/functions/use-selected-layout-segments"><code>useSelectedLayoutSegments</code></a> in a Client Component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

export default function NavLink({
  slug,
  children,
}: {
  slug: string
  children: React.ReactNode
}) {
  const segment = useSelectedLayoutSegment()
  const isActive = slug === segment

  return (
    &lt;Link
      href={\`/blog/\${slug}\`}
      // Change style depending on whether the link is active
      style={{ fontWeight: isActive ? 'bold' : 'normal' }}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>import NavLink from '@/app/ui/nav-link'
import getPosts from './get-posts'

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const featuredPosts = await getPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;NavLink slug={post.slug}&gt;{post.title}&lt;/NavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-link.js"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

export default function NavLink({ slug, children }) {
  const segment = useSelectedLayoutSegment()
  const isActive = slug === segment

  return (
    &lt;Link
      href={\`/blog/\${slug}\`}
      style={{ fontWeight: isActive ? 'bold' : 'normal' }}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/blog/layout.js"'><code>import NavLink from '@/app/ui/nav-link'
import getPosts from './get-posts'

export default async function Layout({ children }) {
  const featuredPosts = await getPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;NavLink slug={post.slug}&gt;{post.title}&lt;/NavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="metadata">Metadata</h3>
<p>You can modify the <code>&lt;head&gt;</code> HTML elements such as <code>title</code> and <code>meta</code> using the <a href="#/docs/app/api-reference/functions/generate-metadata#the-metadata-object"><code>metadata</code> object</a> or <a href="#/docs/app/api-reference/functions/generate-metadata#generatemetadata-function"><code>generateMetadata</code> function</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Next.js',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Next.js',
}

export default function Layout({ children }) {
  return '...'
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You should <strong>not</strong> manually add <code>&lt;head&gt;</code> tags such as <code>&lt;title&gt;</code> and <code>&lt;meta&gt;</code> to root layouts. Instead, use the <a href="#/docs/app/api-reference/functions/generate-metadata">Metadata APIs</a> which automatically handles advanced requirements such as streaming and de-duplicating <code>&lt;head&gt;</code> elements.</p>
</blockquote>
<h3 id="active-nav-links">Active Nav Links</h3>
<p>You can use the <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a> hook to determine if a nav link is active.</p>
<p>Since <code>usePathname</code> is a client hook, you need to extract the nav links into a Client Component, which can be imported into your layout:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-links.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function NavLinks() {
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
<pre data-lang='tsx title="app/layout.tsx"'><code>import { NavLinks } from '@/app/ui/nav-links'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavLinks /&gt;
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-links.js"'><code>'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function NavLinks() {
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
<pre data-lang='jsx title="app/layout.js"'><code>import { NavLinks } from '@/app/ui/nav-links'

export default function Layout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;NavLinks /&gt;
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h3 id="displaying-content-based-on-params">Displaying content based on <code>params</code></h3>
<p>Using <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route segments</a>, you can display or fetch specific content based on the <code>params</code> prop.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise&lt;{ team: string }&gt;
}) {
  const { team } = await params

  return (
    &lt;section&gt;
      &lt;header&gt;
        &lt;h1&gt;Welcome to {team}'s Dashboard&lt;/h1&gt;
      &lt;/header&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>export default async function DashboardLayout({ children, params }) {
  const { team } = await params

  return (
    &lt;section&gt;
      &lt;header&gt;
        &lt;h1&gt;Welcome to {team}'s Dashboard&lt;/h1&gt;
      &lt;/header&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/section&gt;
  )
}</code></pre>
<h3 id="reading-params-in-client-components">Reading <code>params</code> in Client Components</h3>
<p>To use <code>params</code> in a Client Component (which cannot be <code>async</code>), you can use React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to read the promise:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { use } from 'react'

export default function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = use(params)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>'use client'

import { use } from 'react'

export default function Page({ params }) {
  const { slug } = use(params)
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
<td><code>v15.0.0-RC</code></td>
<td><code>params</code> is now a promise. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>layout</code> introduced.</td>
</tr>
</tbody></table>
`
})
