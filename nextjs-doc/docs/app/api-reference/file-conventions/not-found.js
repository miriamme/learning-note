registerDocument("/docs/app/api-reference/file-conventions/not-found", {
  ko: `<p>Next.js는 두 가지 규칙을 제공합니다.</p>
<ul>
<li><code>not-found.js</code>: 경로 세그먼트에 <a href="#/docs/app/api-reference/functions/not-found">notFound</a> 함수를 호출할 때 사용.</li>
<li><code>global-not-found.js</code>: 글로벌 404 페이지를 전체 앱에서 일치하지 않는 경로에 정의하는 데 사용. 이것은 라우팅 수준에서 처리되며 레이아웃 또는 페이지를 렌더링하는 것에 따라 달라집니다.</li>
</ul>
<h2 id="not-foundjs"><code>not-found.js</code></h2>
<p><a href="#/docs/app/api-reference/functions/not-found">notFound</a> 함수가 경로 세그먼트 내에서 던져진 경우, not-found file 렌더링 UI.</p>
<p>스트리밍 시작 전에, Next.js는 <code>404</code> 상태 코드를 반환합니다. 스트리밍 시작 후, 상태 코드는 <code>200</code> 남아 있으며, 이는 확실한 UI는 응답에 렌더링합니다. Next.js는 두 경우 <code>&lt;meta name="robots" content="noindex" /&gt;</code> 태그를 주사합니다. 세부 사항에 대한 상태 코드를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/not-found.tsx"'><code>import Link from 'next/link'

export default function NotFound() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/not-found.js"'><code>import Link from 'next/link'

export default function NotFound() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>컴포넌트 hierarchy에서 <code>not-found.js</code>는 load.js와 <code>page.js</code> 사이에 렌더링합니다. load.js에서 <code>&lt;Suspense&gt;</code> 경계로 감싸이고, <code>error.js</code>에서 같은 세그먼트에 오류 경계가 있습니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></p>
<blockquote>
<p>알아 두기</p>
<p>기본적으로 UI는 <code>prefers-color-scheme</code>을 통해 운영 체제의 색상 구성을 따르고 <code>&lt;html&gt;</code>의 클래스 또는 <code>data-theme</code> 속성과 같은 앱 레벨 테마를 읽지 않습니다. 루트 레이아웃 내부 렌더링하기 때문에, 명시적 테마와 일치하는 가장 빠른 방법은 글로벌 스타일 시트의 더 높은 표준 쌍을 추가하는 것입니다, 테마 선택에 따라 - 예를 들어 <code>html[data-theme='light'] body</code> 및 <code>html[data-theme='dark'] body</code>. 마크 업에 대한 전체 제어를 위해, 자신의 <code>not-found.js</code>을 제공합니다.</p>
</blockquote>
<h2 id="global-not-foundjs-experimental"><code>global-not-found.js</code> (실험)</h2>
<p><code>global-not-found.js</code> 파일은 전체 애플리케이션에 대한 404 페이지를 정의 할 수 있습니다. <code>not-found.js</code>와는 달리, 이 경로는 요청한 URL이 모든 경로와 일치하지 않을 때 사용됩니다. Next.js는 렌더링을 건너 직접이 글로벌 페이지를 반환합니다.</p>
<p><code>global-not-found.js</code> 파일은 앱의 정상적인 렌더링을 우회합니다. 즉, 404 페이지가 필요합니다. 이 테마는 다음과 같습니다. <code>global-not-found.js</code>가 레이아웃을 우회하기 때문에 OS 색상 계획은 기본 UI가 표시되므로이 파일 내부의 테마 (class or 속성)를 적용하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p>글로벌 스타일의 작은 버전, 그리고 더 간단한 글꼴 가족이 페이지의 성능을 향상시킬 수 있습니다.</p>
</blockquote>
<p><code>global-not-found.js</code>은 <code>layout.js</code> 및 <code>not-found.js</code>의 조합을 사용하여 404 페이지를 구축 할 수 없을 때 유용합니다. 이 두 가지 경우에 발생할 수 있습니다.</p>
<ul>
<li>앱에는 여러 루트 레이아웃이 있습니다 (예: <code>app/(admin)/layout.tsx</code> 및 <code>app/(shop)/layout.tsx</code>), 그래서 세계 404을 구성하는 단일 레이아웃이 없습니다.</li>
<li>루트 레이아웃은 일관적인 404 페이지의 하드를 구성하는 최상위 동적 세그먼트 (예 : <code>app/[country]/layout.tsx</code>)를 사용하여 정의됩니다.</li>
</ul>
<p><code>next.config.ts</code>의 <code>globalNotFound</code> 플래그를 추가하려면:</p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
}

export default nextConfig</code></pre>
<p>그런 다음 <code>app</code> 디렉터리의 루트에 파일을 만듭니다. <code>app/global-not-found.js</code> :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/global-not-found.tsx"'><code>// Import global styles and fonts
import './globals.css'
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;h1&gt;404 - Page Not Found&lt;/h1&gt;
        &lt;p&gt;This page does not exist.&lt;/p&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/global-not-found.js"'><code>// Import global styles and fonts
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;h1&gt;404 - Page Not Found&lt;/h1&gt;
        &lt;p&gt;This page does not exist.&lt;/p&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><code>not-found.js</code>과는 달리, 이 파일은 <code>&lt;html&gt;</code> 및 <code>&lt;body&gt;</code> 태그를 포함한 전체 HTML 문서를 반환해야 합니다.</p>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<p><code>not-found.js</code> 또는 <code>global-not-found.js</code> 컴포넌트는 어떤 props를 허용하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>예상 <code>notFound()</code> 오류를 잡기 이외에, 루트 <code>app/not-found.js</code> 및 <code>app/global-not-found.js</code> 파일은 전체 애플리케이션에 대한 일치하지 않는 URL을 처리합니다. 이것은 사용자가 앱에 의해 처리되지 않은 URL을 방문하는 것을 의미하는 사용자는 내보내기 UI를 표시 할 것입니다.</li>
<li>Next.js는 각 <code>not-found.js</code> 파일을 세그먼트의 밑에 모든 경로로 보냅니다. 발견되지 않은 페이지와는 달리 클라이언트 컴포넌트를로드하여 그 페이지에 가져올 수 있습니다. 루트 <code>app/not-found.js</code>의 경우, 앱의 모든 페이지이므로, Server Components와 <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>를 대화 형 UI에 넘겨줍니다.</li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="data-fetching">데이터 가져오기</h3>
<p>기본적으로 <code>not-found</code>은 Server Component입니다. <code>async</code>로 표시하고 표시된 데이터로 표시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/not-found.tsx"'><code>import Link from 'next/link'
import { headers } from 'next/headers'

export default async function NotFound() {
  const headersList = await headers()
  const domain = headersList.get('host')
  const data = await getSiteData(domain)
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found: {data.name}&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;p&gt;
        View &lt;Link href="/blog"&gt;all posts&lt;/Link&gt;
      &lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/not-found.jsx"'><code>import Link from 'next/link'
import { headers } from 'next/headers'

export default async function NotFound() {
  const headersList = await headers()
  const domain = headersList.get('host')
  const data = await getSiteData(domain)
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found: {data.name}&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;p&gt;
        View &lt;Link href="/blog"&gt;all posts&lt;/Link&gt;
      &lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>usePathname</code>과 같은 클라이언트 컴포넌트 걸이를 사용해야하는 경우, 대신 클라이언트 측에 데이터를 가져야합니다.</p>
<h3 id="metadata">Metadata</h3>
<p><code>app/not-found.js</code>과 <code>app/global-not-found.js</code> 지원 모두 <code>metadata</code> 객체 또는 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a> 기능을 내보내기하여 <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code> 및 기타 헤드 태그를 404 페이지에 사용자 정의 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 <code>global-not-found.js</code> 페이지를 포함하여 404 상태 코드를 반환하는 페이지에 대한 <code>&lt;meta name="robots" content="noindex" /&gt;</code>을 자동으로 주사합니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/global-not-found.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div&gt;
          &lt;h1&gt;Not Found&lt;/h1&gt;
          &lt;p&gt;The page you are looking for does not exist.&lt;/p&gt;
        &lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/global-not-found.js"'><code>export const metadata = {
  title: 'Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div&gt;
          &lt;h1&gt;Not Found&lt;/h1&gt;
          &lt;p&gt;The page you are looking for does not exist.&lt;/p&gt;
        &lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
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
<td><code>v15.4.0</code></td>
<td><code>global-not-found.js</code> 도입 (예).</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td>Root <code>app/not-found</code>은 글로벌 비유적 URL을 취급합니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>not-found</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js provides two conventions to handle not found cases:</p>
<ul>
<li><strong><code>not-found.js</code></strong>: Used when you call the <a href="#/docs/app/api-reference/functions/not-found"><code>notFound</code></a> function in a route segment.</li>
<li><strong><code>global-not-found.js</code></strong>: Used to define a global 404 page for unmatched routes across your entire app. This is handled at the routing level and doesn't depend on rendering a layout or page.</li>
</ul>
<h2 id="not-foundjs"><code>not-found.js</code></h2>
<p>The <strong>not-found</strong> file renders UI when the <a href="#/docs/app/api-reference/functions/not-found"><code>notFound</code></a> function is thrown within a route segment.</p>
<p>Before streaming starts, Next.js returns a <code>404</code> status code. After streaming starts, the status code remains <code>200</code> and the not-found UI renders in the response. Next.js injects a <code>&lt;meta name="robots" content="noindex" /&gt;</code> tag in both cases. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a> for details.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/not-found.tsx"'><code>import Link from 'next/link'

export default function NotFound() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/not-found.js"'><code>import Link from 'next/link'

export default function NotFound() {
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;Link href="/"&gt;Return Home&lt;/Link&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>In the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, <code>not-found.js</code> renders between <code>loading.js</code> and <code>page.js</code>. It is wrapped by the <code>&lt;Suspense&gt;</code> boundary from <code>loading.js</code> and the error boundary from <code>error.js</code> in the same segment.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The default not found UI follows the operating system's color scheme via <code>prefers-color-scheme</code> and does not read an app-level theme (such as a class or <code>data-theme</code> attribute on <code>&lt;html&gt;</code>). Because it renders inside your root layout, the quickest way to match an explicit theme is to add a higher-specificity rule pair in your global stylesheet, scoped to your theme selector — for example <code>html[data-theme='light'] body</code> and <code>html[data-theme='dark'] body</code>. For full control over the markup, provide your own <code>not-found.js</code>.</p>
</blockquote>
<h2 id="global-not-foundjs-experimental"><code>global-not-found.js</code> (experimental)</h2>
<p>The <code>global-not-found.js</code> file lets you define a 404 page for your entire application. Unlike <code>not-found.js</code>, which works at the route level, this is used when a requested URL doesn't match any route at all. Next.js <strong>skips rendering</strong> and directly returns this global page.</p>
<p>The <code>global-not-found.js</code> file bypasses your app's normal rendering, which means you'll need to import any global styles, fonts, or other dependencies that your 404 page requires. This includes your theme: because <code>global-not-found.js</code> bypasses your layout, the OS color scheme is the only signal the default UI sees, so apply your theme (class or attribute) inside this file.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A smaller version of your global styles, and a simpler font family could improve performance of this page.</p>
</blockquote>
<p><code>global-not-found.js</code> is useful when you can't build a 404 page using a combination of <code>layout.js</code> and <code>not-found.js</code>. This can happen in two cases:</p>
<ul>
<li>Your app has multiple root layouts (e.g. <code>app/(admin)/layout.tsx</code> and <code>app/(shop)/layout.tsx</code>), so there's no single layout to compose a global 404 from.</li>
<li>Your root layout is defined using top-level dynamic segments (e.g. <code>app/[country]/layout.tsx</code>), which makes composing a consistent 404 page harder.</li>
</ul>
<p>To enable it, add the <code>globalNotFound</code> flag in <code>next.config.ts</code>:</p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
}

export default nextConfig</code></pre>
<p>Then, create a file in the root of the <code>app</code> directory: <code>app/global-not-found.js</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/global-not-found.tsx"'><code>// Import global styles and fonts
import './globals.css'
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;h1&gt;404 - Page Not Found&lt;/h1&gt;
        &lt;p&gt;This page does not exist.&lt;/p&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/global-not-found.js"'><code>// Import global styles and fonts
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en" className={inter.className}&gt;
      &lt;body&gt;
        &lt;h1&gt;404 - Page Not Found&lt;/h1&gt;
        &lt;p&gt;This page does not exist.&lt;/p&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Unlike <code>not-found.js</code>, this file must return a full HTML document, including <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags.</p>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<p><code>not-found.js</code> or <code>global-not-found.js</code> components do not accept any props.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>In addition to catching expected <code>notFound()</code> errors, the root <code>app/not-found.js</code> and <code>app/global-not-found.js</code> files handle any unmatched URLs for your whole application. This means users that visit a URL that is not handled by your app will be shown the exported UI.</li>
<li>Next.js sends each <code>not-found.js</code> file with every route under its segment, not only with pages that are not found, and loads the Client Components it imports on those pages. For the root <code>app/not-found.js</code>, that is every page of your app, so prefer Server Components and <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> there over interactive UI.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="data-fetching">Data Fetching</h3>
<p>By default, <code>not-found</code> is a Server Component. You can mark it as <code>async</code> to fetch and display data:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/not-found.tsx"'><code>import Link from 'next/link'
import { headers } from 'next/headers'

export default async function NotFound() {
  const headersList = await headers()
  const domain = headersList.get('host')
  const data = await getSiteData(domain)
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found: {data.name}&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;p&gt;
        View &lt;Link href="/blog"&gt;all posts&lt;/Link&gt;
      &lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/not-found.jsx"'><code>import Link from 'next/link'
import { headers } from 'next/headers'

export default async function NotFound() {
  const headersList = await headers()
  const domain = headersList.get('host')
  const data = await getSiteData(domain)
  return (
    &lt;div&gt;
      &lt;h2&gt;Not Found: {data.name}&lt;/h2&gt;
      &lt;p&gt;Could not find requested resource&lt;/p&gt;
      &lt;p&gt;
        View &lt;Link href="/blog"&gt;all posts&lt;/Link&gt;
      &lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>If you need to use Client Component hooks like <code>usePathname</code> to display content based on the path, you must fetch data on the client-side instead.</p>
<h3 id="metadata">Metadata</h3>
<p>Both the root <code>app/not-found.js</code> and <code>app/global-not-found.js</code> support exporting a <code>metadata</code> object or a <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> function to customize the <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, and other head tags for your 404 page:</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js automatically injects <code>&lt;meta name="robots" content="noindex" /&gt;</code> for pages that return a 404 status code, including <code>global-not-found.js</code> pages.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/global-not-found.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div&gt;
          &lt;h1&gt;Not Found&lt;/h1&gt;
          &lt;p&gt;The page you are looking for does not exist.&lt;/p&gt;
        &lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/global-not-found.js"'><code>export const metadata = {
  title: 'Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        &lt;div&gt;
          &lt;h1&gt;Not Found&lt;/h1&gt;
          &lt;p&gt;The page you are looking for does not exist.&lt;/p&gt;
        &lt;/div&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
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
<td><code>v15.4.0</code></td>
<td><code>global-not-found.js</code> introduced (experimental).</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td>Root <code>app/not-found</code> handles global unmatched URLs.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>not-found</code> introduced.</td>
</tr>
</tbody></table>
`
})
