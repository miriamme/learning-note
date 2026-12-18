registerDocument("/docs/pages/building-your-application/routing/pages-and-layouts", {
  ko: `<p>Pages Router는 페이지의 개념에 내장된 파일 시스템 기반 라우터를 갖추고 있습니다.</p>
<p><code>pages</code> 디렉터리에 파일을 추가하면, 경로로 자동으로 사용할 수 있습니다.</p>
<p>Next<code>.js</code>에서 페이지는 <code>.js</code>, <code>.jsx</code>, <code>.ts</code> 또는 <code>.tsx</code> 파일에서 <code>pages</code> 디렉터리에 포함된 React 컴포넌트입니다. 각 페이지는 파일 이름에 근거한 경로와 관련이 있습니다. <a href="https://react.dev/learn/your-first-component">↗ React Component</a></p>
<p>예제: <code>pages/about.js</code>을 생성하면 아래 같은 React 컴포넌트를 내보내면 <code>/about</code>에서 접근할 수 있습니다.</p>
<pre data-lang="jsx"><code>export default function About() {
  return &lt;div&gt;About&lt;/div&gt;
}</code></pre>
<h2 id="index-routes">인덱스 경로</h2>
<p>라우터는 <code>index</code> 을 디렉터리의 루트로 자동적으로 파일로 변환합니다.</p>
<ul>
<li><code>pages/index.js</code> → <code>/</code>를</li>
<li><code>pages/blog/index.js</code> → <code>/blog</code>를</li>
</ul>
<h2 id="nested-routes">둥지 경로</h2>
<p>라우터는 배열 된 파일을 지원합니다. 배열 된 폴더 구조를 만들면, 파일은 여전히 같은 방법으로 자동으로 경로를 경로를 갖게됩니다.</p>
<ul>
<li><code>pages/blog/first-post.js</code> → <code>/blog/first-post</code>를</li>
<li><code>pages/dashboard/settings/username.js</code> → <code>/dashboard/settings/username</code>를</li>
</ul>
<h2 id="pages-with-dynamic-routes">Dynamic Routes와 Pages</h2>
<p>Next.js는 동적 경로로 페이지를 지원합니다. 예를 들어, 페이지 / 포스트 / [id].js라는 파일을 만들면, post/1, post/2 등에서 액세스 할 수 있습니다.</p>
<blockquote>
<p>동적 라우팅에 대해 더 알아 보려면 Dynamic Routing 문서를 확인하십시오. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ Dynamic Routing documentation</a></p>
</blockquote>
<h2 id="layout-pattern">레이아웃 패턴</h2>
<p>React 모델은 일련의 컴포넌트로 페이지를 deconstruct 할 수 있습니다. 이러한 컴포넌트의 대부분은 페이지 사이에 종종 재사용됩니다. 예를 들어, 모든 페이지에 동일한 탐색 막대와 발기가있을 수 있습니다. <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">↗ page</a></p>
<pre data-lang='jsx title="components/layout.js"'><code>import Navbar from './navbar'
import Footer from './footer'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Navbar /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
      &lt;Footer /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="single-shared-layout-with-custom-app">Custom App과 Single Shared Layout</h3>
<p>전체 애플리케이션에 대한 하나의 레이아웃만 있으면 사용자 지정 앱을 만들고 레이아웃을 끄는 데 사용할 수 있습니다. <code>&lt;Layout /&gt;</code> 컴포넌트가 페이지 변경 시 재사용되므로 컴포넌트 상태는 보존됩니다 (예: 입력 값). <a href="#/docs/pages/building-your-application/routing/custom-app">↗ 커스텀 App</a></p>
<pre data-lang='jsx title="pages/_app.js"'><code>import Layout from '../components/layout'

export default function MyApp({ Component, pageProps }) {
  return (
    &lt;Layout&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
<h3 id="per-page-layouts">Per-Page 레이아웃</h3>
<p>여러 레이아웃이 필요한 경우, <code>getLayout</code> 속성을 페이지에 추가할 수 있으며, 레이아웃에 대한 React 컴포넌트를 반환할 수 있습니다. 이 작업을 통해 페이지의 레이아웃을 정의할 수 있습니다. 함수를 돌려주고 있기 때문에, 원하는 경우 복잡한 배열 레이아웃을 가질 수 있습니다.</p>
<pre data-lang='jsx title="pages/index.js"'><code>
import Layout from '../components/layout'
import NestedLayout from '../components/nested-layout'

export default function Page() {
  return (
    /** Your content */
  )
}

Page.getLayout = function getLayout(page) {
  return (
    &lt;Layout&gt;
      &lt;NestedLayout&gt;{page}&lt;/NestedLayout&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
<pre data-lang='jsx title="pages/_app.js"'><code>export default function MyApp({ Component, pageProps }) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout ?? ((page) =&gt; page)

  return getLayout(&lt;Component {...pageProps} /&gt;)
}</code></pre>
<p>페이지의 탐색을 할 때, 단일 페이지 애플리케이션 (SPA) 경험을 위해 persist 페이지 상태 (입력 값, 스크롤 위치 등)를 원합니다.</p>
<p>React 컴포넌트 트리는 페이지 전환 사이에 유지되기 때문에 state persistence를 활성화합니다. 컴포넌트 트리를 사용하면 React는 state를 보존하기 위해 어떤 요소를 변경할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>React가 어떻게 변경되는지 이해하는 방법인 <a href="https://react.dev/learn/preserving-and-resetting-state">reconciliation</a>이라고 합니다.</p>
</blockquote>
<h3 id="with-typescript">TypeScript와</h3>
<p>TypeScript를 사용하면 <code>getLayout</code> 함수를 포함하는 페이지에 새로운 유형이 생성되어야 합니다. 그런 다음 <code>AppProps</code> 속성을 이전 생성한 유형에 사용하도록 <code>Component</code> 속성을 무시하는 새로운 유형이 생성되어야 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { ReactElement } from 'react'
import Layout from '../components/layout'
import NestedLayout from '../components/nested-layout'
import type { NextPageWithLayout } from './_app'

const Page: NextPageWithLayout = () =&gt; {
  return &lt;p&gt;hello world&lt;/p&gt;
}

Page.getLayout = function getLayout(page: ReactElement) {
  return (
    &lt;Layout&gt;
      &lt;NestedLayout&gt;{page}&lt;/NestedLayout&gt;
    &lt;/Layout&gt;
  )
}

export default Page</code></pre>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import type { ReactElement, ReactNode } from 'react'
import type { NextPage } from 'next'
import type { AppProps } from 'next/app'

export type NextPageWithLayout&lt;P = {}, IP = P&gt; = NextPage&lt;P, IP&gt; &amp; {
  getLayout?: (page: ReactElement) =&gt; ReactNode
}

type AppPropsWithLayout = AppProps &amp; {
  Component: NextPageWithLayout
}

export default function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout ?? ((page) =&gt; page)

  return getLayout(&lt;Component {...pageProps} /&gt;)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Layout from '../components/layout'
import NestedLayout from '../components/nested-layout'

const Page = () =&gt; {
  return &lt;p&gt;hello world&lt;/p&gt;
}

Page.getLayout = function getLayout(page) {
  return (
    &lt;Layout&gt;
      &lt;NestedLayout&gt;{page}&lt;/NestedLayout&gt;
    &lt;/Layout&gt;
  )
}

export default Page</code></pre>
<pre data-lang='jsx title="pages/_app.js"'><code>export default function MyApp({ Component, pageProps }) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout ?? ((page) =&gt; page)

  return getLayout(&lt;Component {...pageProps} /&gt;)
}</code></pre>
<h3 id="data-fetching">데이터 가져오기</h3>
<p>레이아웃 안에, 당신은 <code>useEffect</code> 또는 <a href="https://swr.vercel.app/">SWR</a> 같은 라이브러리를 사용하여 클라이언트 측에 데이터를 가져올 수 있습니다. 이 파일은 페이지가 아니기 때문에, 당신은 <code>getStaticProps</code> 또는 <code>getServerSideProps</code>를 현재 사용할 수 없습니다. <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">↗ Page</a></p>
<pre data-lang='jsx title="components/layout.js"'><code>import useSWR from 'swr'
import Navbar from './navbar'
import Footer from './footer'

export default function Layout({ children }) {
  const { data, error } = useSWR('/api/navigation', fetcher)

  if (error) return &lt;div&gt;Failed to load&lt;/div&gt;
  if (!data) return &lt;div&gt;Loading...&lt;/div&gt;

  return (
    &lt;&gt;
      &lt;Navbar links={data.links} /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
      &lt;Footer /&gt;
    &lt;/&gt;
  )
}</code></pre>
`,
  en: `<p>The Pages Router has a file-system based router built on the concept of pages.</p>
<p>When a file is added to the <code>pages</code> directory, it's automatically available as a route.</p>
<p>In Next.js, a <strong>page</strong> is a <a href="https://react.dev/learn/your-first-component">React Component</a> exported from a <code>.js</code>, <code>.jsx</code>, <code>.ts</code>, or <code>.tsx</code> file in the <code>pages</code> directory. Each page is associated with a route based on its file name.</p>
<p><strong>Example</strong>: If you create <code>pages/about.js</code> that exports a React component like below, it will be accessible at <code>/about</code>.</p>
<pre data-lang="jsx"><code>export default function About() {
  return &lt;div&gt;About&lt;/div&gt;
}</code></pre>
<h2 id="index-routes">Index routes</h2>
<p>The router will automatically route files named <code>index</code> to the root of the directory.</p>
<ul>
<li><code>pages/index.js</code> → <code>/</code></li>
<li><code>pages/blog/index.js</code> → <code>/blog</code></li>
</ul>
<h2 id="nested-routes">Nested routes</h2>
<p>The router supports nested files. If you create a nested folder structure, files will automatically be routed in the same way still.</p>
<ul>
<li><code>pages/blog/first-post.js</code> → <code>/blog/first-post</code></li>
<li><code>pages/dashboard/settings/username.js</code> → <code>/dashboard/settings/username</code></li>
</ul>
<h2 id="pages-with-dynamic-routes">Pages with Dynamic Routes</h2>
<p>Next.js supports pages with dynamic routes. For example, if you create a file called <code>pages/posts/[id].js</code>, then it will be accessible at <code>posts/1</code>, <code>posts/2</code>, etc.</p>
<blockquote>
<p>To learn more about dynamic routing, check the <a href="#/docs/pages/building-your-application/routing/dynamic-routes">Dynamic Routing documentation</a>.</p>
</blockquote>
<h2 id="layout-pattern">Layout Pattern</h2>
<p>The React model allows us to deconstruct a <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">page</a> into a series of components. Many of these components are often reused between pages. For example, you might have the same navigation bar and footer on every page.</p>
<pre data-lang='jsx title="components/layout.js"'><code>import Navbar from './navbar'
import Footer from './footer'

export default function Layout({ children }) {
  return (
    &lt;&gt;
      &lt;Navbar /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
      &lt;Footer /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="single-shared-layout-with-custom-app">Single Shared Layout with Custom App</h3>
<p>If you only have one layout for your entire application, you can create a <a href="#/docs/pages/building-your-application/routing/custom-app">Custom App</a> and wrap your application with the layout. Since the <code>&lt;Layout /&gt;</code> component is re-used when changing pages, its component state will be preserved (e.g. input values).</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import Layout from '../components/layout'

export default function MyApp({ Component, pageProps }) {
  return (
    &lt;Layout&gt;
      &lt;Component {...pageProps} /&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
<h3 id="per-page-layouts">Per-Page Layouts</h3>
<p>If you need multiple layouts, you can add a property <code>getLayout</code> to your page, allowing you to return a React component for the layout. This allows you to define the layout on a <em>per-page basis</em>. Since we're returning a function, we can have complex nested layouts if desired.</p>
<pre data-lang='jsx title="pages/index.js"'><code>
import Layout from '../components/layout'
import NestedLayout from '../components/nested-layout'

export default function Page() {
  return (
    /** Your content */
  )
}

Page.getLayout = function getLayout(page) {
  return (
    &lt;Layout&gt;
      &lt;NestedLayout&gt;{page}&lt;/NestedLayout&gt;
    &lt;/Layout&gt;
  )
}</code></pre>
<pre data-lang='jsx title="pages/_app.js"'><code>export default function MyApp({ Component, pageProps }) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout ?? ((page) =&gt; page)

  return getLayout(&lt;Component {...pageProps} /&gt;)
}</code></pre>
<p>When navigating between pages, we want to <em>persist</em> page state (input values, scroll position, etc.) for a Single-Page Application (SPA) experience.</p>
<p>This layout pattern enables state persistence because the React component tree is maintained between page transitions. With the component tree, React can understand which elements have changed to preserve state.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This process is called <a href="https://react.dev/learn/preserving-and-resetting-state">reconciliation</a>, which is how React understands which elements have changed.</p>
</blockquote>
<h3 id="with-typescript">With TypeScript</h3>
<p>When using TypeScript, you must first create a new type for your pages which includes a <code>getLayout</code> function. Then, you must create a new type for your <code>AppProps</code> which overrides the <code>Component</code> property to use the previously created type.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { ReactElement } from 'react'
import Layout from '../components/layout'
import NestedLayout from '../components/nested-layout'
import type { NextPageWithLayout } from './_app'

const Page: NextPageWithLayout = () =&gt; {
  return &lt;p&gt;hello world&lt;/p&gt;
}

Page.getLayout = function getLayout(page: ReactElement) {
  return (
    &lt;Layout&gt;
      &lt;NestedLayout&gt;{page}&lt;/NestedLayout&gt;
    &lt;/Layout&gt;
  )
}

export default Page</code></pre>
<pre data-lang='tsx title="pages/_app.tsx"'><code>import type { ReactElement, ReactNode } from 'react'
import type { NextPage } from 'next'
import type { AppProps } from 'next/app'

export type NextPageWithLayout&lt;P = {}, IP = P&gt; = NextPage&lt;P, IP&gt; &amp; {
  getLayout?: (page: ReactElement) =&gt; ReactNode
}

type AppPropsWithLayout = AppProps &amp; {
  Component: NextPageWithLayout
}

export default function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout ?? ((page) =&gt; page)

  return getLayout(&lt;Component {...pageProps} /&gt;)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>import Layout from '../components/layout'
import NestedLayout from '../components/nested-layout'

const Page = () =&gt; {
  return &lt;p&gt;hello world&lt;/p&gt;
}

Page.getLayout = function getLayout(page) {
  return (
    &lt;Layout&gt;
      &lt;NestedLayout&gt;{page}&lt;/NestedLayout&gt;
    &lt;/Layout&gt;
  )
}

export default Page</code></pre>
<pre data-lang='jsx title="pages/_app.js"'><code>export default function MyApp({ Component, pageProps }) {
  // Use the layout defined at the page level, if available
  const getLayout = Component.getLayout ?? ((page) =&gt; page)

  return getLayout(&lt;Component {...pageProps} /&gt;)
}</code></pre>
<h3 id="data-fetching">Data Fetching</h3>
<p>Inside your layout, you can fetch data on the client-side using <code>useEffect</code> or a library like <a href="https://swr.vercel.app/">SWR</a>. Because this file is not a <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">Page</a>, you cannot use <code>getStaticProps</code> or <code>getServerSideProps</code> currently.</p>
<pre data-lang='jsx title="components/layout.js"'><code>import useSWR from 'swr'
import Navbar from './navbar'
import Footer from './footer'

export default function Layout({ children }) {
  const { data, error } = useSWR('/api/navigation', fetcher)

  if (error) return &lt;div&gt;Failed to load&lt;/div&gt;
  if (!data) return &lt;div&gt;Loading...&lt;/div&gt;

  return (
    &lt;&gt;
      &lt;Navbar links={data.links} /&gt;
      &lt;main&gt;{children}&lt;/main&gt;
      &lt;Footer /&gt;
    &lt;/&gt;
  )
}</code></pre>
`
})
