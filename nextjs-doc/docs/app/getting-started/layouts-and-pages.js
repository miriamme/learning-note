registerDocument("/docs/app/getting-started/layouts-and-pages", {
  ko: `<p>Next.js는 파일 시스템 기반 라우팅을 사용합니다. 폴더와 파일로 경로를 정의할 수 있다는 뜻입니다. 이 문서에서는 레이아웃과 페이지를 만들고 서로 연결하는 방법을 알아봅니다.</p>
<h2 id="creating-a-page">페이지 만들기</h2>
<p>페이지는 특정 경로에서 렌더링되는 UI입니다. <code>app</code> 디렉터리에 <a href="#/docs/app/api-reference/file-conventions/page">page 파일</a>을 추가하고 React 컴포넌트를 기본 내보내기(default export)로 지정하세요. 예를 들어 첫 페이지(<code>/</code>)는 다음과 같이 만듭니다.</p>
<p><img alt="page.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/page-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello Next.js!&lt;/h1&gt;
}</code></pre>
<h2 id="creating-a-layout">레이아웃 만들기</h2>
<p>레이아웃은 여러 페이지가 공유하는 UI입니다. 페이지를 이동해도 레이아웃은 상태를 유지하고 계속 상호작용할 수 있으며 다시 렌더링되지 않습니다.</p>
<p><a href="#/docs/app/api-reference/file-conventions/layout">layout 파일</a>에서 React 컴포넌트를 기본 내보내기로 지정하면 <a href="#/docs/app/getting-started/layouts-and-pages#nesting-layouts">레이아웃</a>이 됩니다. 이 컴포넌트는 페이지나 다른 레이아웃을 전달받을 <code>children</code> 속성을 정의해야 합니다.</p>
<p>예를 들어 첫 페이지를 자식으로 받으려면 <code>app</code> 디렉터리 안에 <code>layout</code> 파일을 추가하세요.</p>
<p><img alt="layout.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/layout-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {/* Layout UI */}
        {/* Place children where you want to render a page or nested layout */}
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function DashboardLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {/* Layout UI */}
        {/* Place children where you want to render a page or nested layout */}
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>이 레이아웃은 <code>app</code> 디렉터리의 최상위에 정의하므로 루트 레이아웃이라고 부릅니다. 루트 레이아웃은 필수이며 <code>html</code>과 <code>body</code> 태그를 포함해야 합니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<h2 id="creating-a-nested-route">중첩 경로 만들기</h2>
<p>중첩 경로는 여러 URL 세그먼트로 이루어진 경로입니다. 예를 들어 <code>/blog/[slug]</code>는 세 부분으로 구성됩니다.</p>
<ul>
<li><code>/</code> (루트 세그먼트)</li>
<li><code>blog</code> (중간 세그먼트)</li>
<li><code>[slug]</code> (마지막 세그먼트)</li>
</ul>
<p>Next.js에서는 다음 규칙을 따릅니다.</p>
<ul>
<li>폴더는 URL의 각 부분에 대응하는 경로 세그먼트를 정의합니다.</li>
<li><code>page</code>와 <code>layout</code> 같은 파일은 해당 세그먼트에 표시할 UI를 만듭니다.</li>
</ul>
<p>배열된 경로 만들기 위해, 당신은 서로 안쪽에 폴더를 배열할 수 있습니다. 예를 들어, <code>/blog</code>의 루트를 추가하기 위해, 응용 디렉터리에 블로그를 호출 폴더를 만듭니다. 그런 다음, <code>/blog</code>을 publicly 접근 할 수 있도록, <code>page.tsx</code> 파일을 추가하십시오.</p>
<p><img alt="File hierarchy showing blog folder and a page.js file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/blog-nested-route.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>// Dummy imports
import { getPosts } from '@/lib/posts'
import { Post } from '@/ui/post'

export default async function Page() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;Post key={post.id} post={post} /&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>// Dummy imports
import { getPosts } from '@/lib/posts'
import { Post } from '@/ui/post'

export default async function Page() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;Post key={post.id} post={post} /&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>배열된 경로 만들기 위해 배열 폴더를 계속할 수 있습니다. 예를 들어 특정 <code>blog</code> 포스트의 경로 만들기 위해 <code>blog</code> 내부의 새로운 <code>[slug]</code> 폴더를 만들고 <code>page</code> 파일을 추가하십시오.</p>
<p><img alt="File hierarchy showing blog folder with a nested slug folder and a page.js file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/blog-post-nested-route.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export function generateStaticParams() {}

export default function Page() {
  return &lt;h1&gt;Hello, Blog Post Page!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export function generateStaticParams() {}

export default function Page() {
  return &lt;h1&gt;Hello, Blog Post Page!&lt;/h1&gt;
}</code></pre>
<p>사각형 브래킷 (예 : <code>[slug]</code>)의 폴더 이름을 감싸는 동적 경로 세그먼트를 생성하는 데 사용되는 데이터의 여러 페이지를 생성하는 데 사용됩니다. 예를 들어 블로그 게시물, 제품 페이지 등 <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route segment</a></p>
<h2 id="nesting-layouts">레이아웃 중첩하기</h2>
<p>기본적으로, 폴더 계층 구조의 레이아웃도 배열되어, 이는 <code>children</code> prop을 통해 <code>children</code> 레이아웃을 감싸는 것을 의미한다. 특정 경로 세그먼트 (폴더) 내부 <code>layout</code>를 추가하여 레이아웃을 배열할 수 있다.</p>
<p>예를 들어 <code>/blog</code> 경로에 <code>layout</code>를 생성하려면 <code>blog</code> 폴더 내부의 새로운 <code>layout</code> 파일을 추가하십시오.</p>
<p><img alt="File hierarchy showing root layout wrapping the blog layout" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/nested-layouts.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/layout.js"'><code>export default function BlogLayout({ children }) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p>위의 두 레이아웃을 결합한 경우 루트 레이아웃 (<code>app/layout.js</code>)는 블로그 레이아웃 (<code>app/blog/layout.js</code>)를 감싸고 블로그 (<code>app/blog/page.js</code>) 및 블로그 포스트 페이지 (<code>app/blog/[slug]/page.js</code>)를 감싸는 것입니다.</p>
<h2 id="creating-a-dynamic-segment">동적 세그먼트 만들기</h2>
<p>Dynamic 세그먼트는 데이터에서 생성되는 경로를 만들 수 있습니다. 예를 들어, 수동으로 각 개별 블로그 게시물에 대한 경로를 생성하는 대신 동적 세그먼트를 만들 수 있습니다 블로그 게시물 데이터를 기반으로 경로 생성. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ Dynamic segments</a></p>
<p>동적 세그먼트를 만들려면, 스퀘어 브래킷의 세그먼트 (폴더) 이름을 포장 : <code>[segmentName]</code>. 예를 들어, <code>app/blog/[slug]/page.tsx</code> 경로에서 <code>[slug]</code>는 동적 세그먼트입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function BlogPostPage({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;div&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;div&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>와 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params</a> props에 대해 자세히 알아보세요.</p>
<p>동적 세그먼트 내에서 배열된 레이아웃은 <code>params</code> props에 접근할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/layout#params-optional">↗ layouts within Dynamic Segments</a></p>
<h2 id="rendering-with-search-params">검색 퍼퓸으로 렌더링</h2>
<p>Server Component 페이지에서 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> prop을 사용하여 검색 매개 변수에 액세스할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const filters = (await searchParams).filters
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default async function Page({ searchParams }) {
  const filters = (await searchParams).filters
}</code></pre>
<p><code>searchParams</code> 을 사용하여 페이지가 동적 렌더링으로 선택되므로 검색 매개 변수를 읽는 수신 요청이 필요합니다. <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></p>
<p>클라이언트 컴포넌트는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a> 후크를 사용하여 검색 매개 변수를 읽을 수 있습니다.</p>
<p><code>useSearchParams</code>에 대해 자세히 알아보기 사전 렌더링 및 동적 렌더링 경로. <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">↗ prerendered</a> <a href="#/docs/app/api-reference/functions/use-search-params#dynamic-rendering">↗ dynamically rendered</a></p>
<h3 id="what-to-use-and-when">사용 및 언제 사용할지</h3>
<ul>
<li><code>searchParams</code> prop을 사용하면 페이지에 데이터를로드 할 수 있는 검색 매개 변수가 필요할 때 (예 : pagination, 데이터베이스에서 필터링).</li>
<li>검색 매개 변수가 클라이언트에서만 사용되면 <code>useSearchParams</code>을 사용하십시오 (예 : 예시를 필터링하면 이미 예시를 통해로드됩니다).</li>
<li>작은 최적화로, 당신은 호출 또는 이벤트 핸들러에서 새로운 URLSearchParams (window.location.search)를 사용하여 검색 패러글을 트리거없이 읽을 수 있습니다.</li>
</ul>
<h2 id="linking-between-pages">페이지 간 연결</h2>
<p><code>&lt;Link&gt;</code> 컴포넌트을 사용하여 경로로 탐색할 수 있습니다. <code>&lt;Link&gt;</code>은 HTML <code>&lt;a&gt;</code> 태그를 확장하여 사전 태핑 및 클라이언트 측 탐색을 제공합니다. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a> <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a> <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side navigation</a></p>
<p>예를 들어, 블로그 게시물의 목록을 생성하기 위해 <code>next/link</code>에서 <code>&lt;Link&gt;</code> 가져 오기 및 <code>href</code> prop을 컴포넌트로 전달하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,2,11} title="app/ui/post.tsx"'><code>import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export default async function Posts() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.slug}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,2,11} title="app/ui/post.js"'><code>import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export default async function Posts() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.slug}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;Link&gt;</code>은 Next.js의 경로 사이에 탐색하는 기본 방법입니다. 더 고급 탐색을위한 <code>useRouter</code> 후크도 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/use-router">↗ useRouter hook</a></p>
</blockquote>
<h2 id="route-props-helpers">Route Props Helpers</h2>
<p>Next.js는 <code>params</code>을 삽입하고 루트 구조에서 슬롯을 명명 한 유틸리티 유형에 노출합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">PageProps</a>: <code>params</code> 및 <code>searchParams</code>를 포함한 <code>page</code> 컴포넌트을 위한 프로브.</li>
<li><code>layout</code>Props: <code>children</code> 및 이름 슬롯 (예: <code>@analytics</code>와 같은 폴더)을 포함한 레이아웃 컴포넌트을 위한 프로브. <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">↗ LayoutProps</a></li>
</ul>
<p><code>next dev</code>, <code>next build</code> 또는 <a href="#/docs/app/api-reference/cli/next#next-typegen-options">next typegen</a>를 실행할 때 생성된 글로벌 사용 가능한 돕기입니다.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page(props: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await props.params
  return &lt;h1&gt;Blog post: {slug}&lt;/h1&gt;
}</code></pre>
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
<li>정적 경로는 <code>params</code>에서 <code>{}</code>로 해결합니다.</li>
<li><code>PageProps</code>, <code>LayoutProps</code>는 글로벌 돕기입니다. - 가져오기이 필요하지 않습니다.</li>
<li><code>next dev</code>, <code>next build</code> 또는 <code>next typegen</code> 중 유형이 생성됩니다.</li>
</ul>
</blockquote>
<h2 id="api-reference">API 레퍼런스</h2>
<p>API Reference를 읽으시면 이 페이지에서 언급된 기능에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating">링크와 페이지 이동</a> — 프리페치, 사전 렌더링, 클라이언트 탐색이 어떻게 작동하는지 살펴보고 동적 경로와 느린 네트워크에서 페이지 이동을 최적화합니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>: layout.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/page">page.js</a>: 페이지의 API 참조.js 파일.</li>
<li>링크 컴포넌트: 내장된 \`next/link\` 컴포넌트와 빠른 클라이언트 측 내비게이션을 활성화합니다. <a href="#/docs/app/api-reference/components/link">↗ Link 컴포넌트</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>: 동적 세그먼트를 사용하여 URL 경로 퍼러를 읽고 동적 데이터에서 경로를 생성합니다.</li>
</ul>
`,
  en: `<p>Next.js uses <strong>file-system based routing</strong>, meaning you can use folders and files to define routes. This page will guide you through how to create layouts and pages, and link between them.</p>
<h2 id="creating-a-page">Creating a page</h2>
<p>A <strong>page</strong> is UI that is rendered on a specific route. To create a page, add a <a href="#/docs/app/api-reference/file-conventions/page"><code>page</code> file</a> inside the <code>app</code> directory and default export a React component. For example, to create an index page (<code>/</code>):</p>
<p><img alt="page.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/page-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello Next.js!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello Next.js!&lt;/h1&gt;
}</code></pre>
<h2 id="creating-a-layout">Creating a layout</h2>
<p>A layout is UI that is <strong>shared</strong> between multiple pages. On navigation, layouts preserve state, remain interactive, and do not rerender.</p>
<p>You can define a layout by default exporting a React component from a <a href="#/docs/app/api-reference/file-conventions/layout"><code>layout</code> file</a>. The component should accept a <code>children</code> prop which can be a page or another <a href="#/docs/app/getting-started/layouts-and-pages#nesting-layouts">layout</a>.</p>
<p>For example, to create a layout that accepts your index page as child, add a <code>layout</code> file inside the <code>app</code> directory:</p>
<p><img alt="layout.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/layout-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {/* Layout UI */}
        {/* Place children where you want to render a page or nested layout */}
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function DashboardLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {/* Layout UI */}
        {/* Place children where you want to render a page or nested layout */}
        &lt;main&gt;{children}&lt;/main&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>The layout above is called a <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a> because it's defined at the root of the <code>app</code> directory. The root layout is <strong>required</strong> and must contain <code>html</code> and <code>body</code> tags.</p>
<h2 id="creating-a-nested-route">Creating a nested route</h2>
<p>A nested route is a route composed of multiple URL segments. For example, the <code>/blog/[slug]</code> route is composed of three segments:</p>
<ul>
<li><code>/</code> (Root Segment)</li>
<li><code>blog</code> (Segment)</li>
<li><code>[slug]</code> (Leaf Segment)</li>
</ul>
<p>In Next.js:</p>
<ul>
<li><strong>Folders</strong> are used to define the route segments that map to URL segments.</li>
<li><strong>Files</strong> (like <code>page</code> and <code>layout</code>) are used to create UI that is shown for a segment.</li>
</ul>
<p>To create nested routes, you can nest folders inside each other. For example, to add a route for <code>/blog</code>, create a folder called <code>blog</code> in the <code>app</code> directory. Then, to make <code>/blog</code> publicly accessible, add a <code>page.tsx</code> file:</p>
<p><img alt="File hierarchy showing blog folder and a page.js file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/blog-nested-route.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>// Dummy imports
import { getPosts } from '@/lib/posts'
import { Post } from '@/ui/post'

export default async function Page() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;Post key={post.id} post={post} /&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>// Dummy imports
import { getPosts } from '@/lib/posts'
import { Post } from '@/ui/post'

export default async function Page() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;Post key={post.id} post={post} /&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>You can continue nesting folders to create nested routes. For example, to create a route for a specific blog post, create a new <code>[slug]</code> folder inside <code>blog</code> and add a <code>page</code> file:</p>
<p><img alt="File hierarchy showing blog folder with a nested slug folder and a page.js file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/blog-post-nested-route.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export function generateStaticParams() {}

export default function Page() {
  return &lt;h1&gt;Hello, Blog Post Page!&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export function generateStaticParams() {}

export default function Page() {
  return &lt;h1&gt;Hello, Blog Post Page!&lt;/h1&gt;
}</code></pre>
<p>Wrapping a folder name in square brackets (e.g. <code>[slug]</code>) creates a <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route segment</a> which is used to generate multiple pages from data. e.g. blog posts, product pages, etc.</p>
<h2 id="nesting-layouts">Nesting layouts</h2>
<p>By default, layouts in the folder hierarchy are also nested, which means they wrap child layouts via their <code>children</code> prop. You can nest layouts by adding <code>layout</code> inside specific route segments (folders).</p>
<p>For example, to create a layout for the <code>/blog</code> route, add a new <code>layout</code> file inside the <code>blog</code> folder.</p>
<p><img alt="File hierarchy showing root layout wrapping the blog layout" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/nested-layouts.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/layout.js"'><code>export default function BlogLayout({ children }) {
  return &lt;section&gt;{children}&lt;/section&gt;
}</code></pre>
<p>If you were to combine the two layouts above, the root layout (<code>app/layout.js</code>) would wrap the blog layout (<code>app/blog/layout.js</code>), which would wrap the blog (<code>app/blog/page.js</code>) and blog post page (<code>app/blog/[slug]/page.js</code>).</p>
<h2 id="creating-a-dynamic-segment">Creating a dynamic segment</h2>
<p><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic segments</a> allow you to create routes that are generated from data. For example, instead of manually creating a route for each individual blog post, you can create a dynamic segment to generate the routes based on blog post data.</p>
<p>To create a dynamic segment, wrap the segment (folder) name in square brackets: <code>[segmentName]</code>. For example, in the <code>app/blog/[slug]/page.tsx</code> route, the <code>[slug]</code> is the dynamic segment.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function BlogPostPage({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;div&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;div&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Learn more about <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a> and the <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a> props.</p>
<p>Nested <a href="#/docs/app/api-reference/file-conventions/layout#params-optional">layouts within Dynamic Segments</a> can also access the <code>params</code> props.</p>
<h2 id="rendering-with-search-params">Rendering with search params</h2>
<p>In a Server Component <strong>page</strong>, you can access search parameters using the <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> prop:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const filters = (await searchParams).filters
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default async function Page({ searchParams }) {
  const filters = (await searchParams).filters
}</code></pre>
<p>Using <code>searchParams</code> opts your page into <a href="#/docs/app/glossary#dynamic-rendering"><strong>dynamic rendering</strong></a> because it requires an incoming request to read the search parameters from.</p>
<p>Client Components can read search params using the <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a> hook.</p>
<p>Learn more about <code>useSearchParams</code> in <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">prerendered</a> and <a href="#/docs/app/api-reference/functions/use-search-params#dynamic-rendering">dynamically rendered</a> routes.</p>
<h3 id="what-to-use-and-when">What to use and when</h3>
<ul>
<li>Use the <code>searchParams</code> prop when you need search parameters to <strong>load data for the page</strong> (e.g. pagination, filtering from a database).</li>
<li>Use <code>useSearchParams</code> when search parameters are used <strong>only on the client</strong> (e.g. filtering a list already loaded via props).</li>
<li>As a small optimization, you can use <code>new URLSearchParams(window.location.search)</code> in <strong>callbacks or event handlers</strong> to read search params without triggering re-renders.</li>
</ul>
<h2 id="linking-between-pages">Linking between pages</h2>
<p>You can use the <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a> to navigate between routes. <code>&lt;Link&gt;</code> is a built-in Next.js component that extends the HTML <code>&lt;a&gt;</code> tag to provide <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetching</a> and <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side navigation</a>.</p>
<p>For example, to generate a list of blog posts, import <code>&lt;Link&gt;</code> from <code>next/link</code> and pass a <code>href</code> prop to the component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,2,11} title="app/ui/post.tsx"'><code>import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export default async function Posts() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.slug}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,2,11} title="app/ui/post.js"'><code>import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export default async function Posts() {
  const posts = await getPosts()

  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.slug}&gt;
          &lt;Link href={\`/blog/\${post.slug}\`}&gt;{post.title}&lt;/Link&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>&lt;Link&gt;</code> is the primary way to navigate between routes in Next.js. You can also use the <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code> hook</a> for more advanced navigation.</p>
</blockquote>
<h2 id="route-props-helpers">Route Props Helpers</h2>
<p>Next.js exposes utility types that infer <code>params</code> and named slots from your route structure:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><strong>PageProps</strong></a>: Props for <code>page</code> components, including <code>params</code> and <code>searchParams</code>.</li>
<li><a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><strong>LayoutProps</strong></a>: Props for <code>layout</code> components, including <code>children</code> and any named slots (e.g. folders like <code>@analytics</code>).</li>
</ul>
<p>These are globally available helpers, generated when running either <code>next dev</code>, <code>next build</code> or <a href="#/docs/app/api-reference/cli/next#next-typegen-options"><code>next typegen</code></a>.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page(props: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await props.params
  return &lt;h1&gt;Blog post: {slug}&lt;/h1&gt;
}</code></pre>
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
<li>Static routes resolve <code>params</code> to <code>{}</code>.</li>
<li><code>PageProps</code>, <code>LayoutProps</code> are global helpers — no imports required.</li>
<li>Types are generated during <code>next dev</code>, <code>next build</code> or <code>next typegen</code>.</li>
</ul>
</blockquote>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about the features mentioned in this page by reading the API Reference.</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating">Linking and Navigating</a>: Learn how the built-in navigation optimizations work, including prefetching, prerendering, and client-side navigation, and how to optimize navigation for dynamic routes and slow networks.</li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">layout.js</a>: API reference for the layout.js file.</li>
<li><a href="#/docs/app/api-reference/file-conventions/page">page.js</a>: API reference for the page.js file.</li>
<li><a href="#/docs/app/api-reference/components/link">Link Component</a>: Enable fast client-side navigation with the built-in \`next/link\` component.</li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes">Dynamic Segments</a>: Use Dynamic Segments to read URL path params and generate routes from dynamic data.</li>
</ul>
`
})
