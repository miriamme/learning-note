registerDocument("/docs/app/api-reference/functions/use-selected-layout-segment", {
  ko: `<p><code>useSelectedLayoutSegment</code>은 레이아웃 아래 활성 경로 세그먼트를 1 레벨을 읽을 수있는 클라이언트 컴포넌트 후크입니다.</p>
<p>이 페이지는 자동으로 번역 되었다. 원문 언어: How to Change English</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function ExampleClientComponent() {
  const segment = useSelectedLayoutSegment()

  return &lt;p&gt;Active segment: {segment}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function ExampleClientComponent() {
  const segment = useSelectedLayoutSegment()

  return &lt;p&gt;Active segment: {segment}&lt;/p&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>useSelectedLayoutSegment</code>은 클라이언트 컴포넌트 후크이며 레이아웃은 기본적으로 <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>이며 <code>useSelectedLayoutSegment</code>은 일반적으로 레이아웃에 가져오기 된 클라이언트 컴포넌트를 통해 호출됩니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></li>
<li><code>useSelectedLayoutSegment</code>은 세그먼트를 1 레벨 아래로 반환합니다. 모든 활성 세그먼트를 반환하려면 <a href="#/docs/app/api-reference/functions/use-selected-layout-segments">useSelectedLayoutSegments</a>를 참조하십시오.</li>
<li><a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all</a> 경로의 경우, 일치된 세그먼트는 단일 결합 문자열로 반환됩니다. 예를 들어, <code>app/blog/[...slug]/page.js</code>를 주어진, <code>app/blog/layout.js</code>에서 호출하여 <code>/blog/a/b/c</code>를 방문하면 <code>'a/b/c'</code>를 반환합니다.</li>
</ul>
</blockquote>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const segment = useSelectedLayoutSegment(parallelRouteKey?: string)</code></pre>
<p><code>useSelectedLayoutSegment</code>은 선택적으로 <a href="#/docs/app/api-reference/file-conventions/parallel-routes#with-useselectedlayoutsegments">parallelRouteKey</a>를 받아 그 슬롯 내에서 활성 경로 세그먼트를 읽을 수 있습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useSelectedLayoutSegment</code>는 활성 세그먼트 또는 <code>null</code>의 문자열을 반환합니다.</p>
<p>예를 들어, 아래 레이아웃과 URL을 주어진 경우, 반환된 세그먼트는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>(주)디지</th>
<th>방문 URL</th>
<th>반환된 세그먼트</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.js</code></td>
<td><code>/</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>app/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>'dashboard'</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/settings</code></td>
<td><code>'settings'</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/analytics</code></td>
<td><code>'analytics'</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/analytics/monthly</code></td>
<td><code>'analytics'</code></td>
</tr>
</tbody></table>
<p>catch-all 경로 (<code>[...slug]</code>)의 경우, 반환된 세그먼트는 단일 문자열로 결합된 모든 일치 경로 세그먼트를 포함합니다:</p>
<table>
<thead>
<tr>
<th>(주)디지</th>
<th>방문 URL</th>
<th>반환된 세그먼트</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/layout.js</code></td>
<td><code>/blog/a/b/c</code></td>
<td><code>'a/b/c'</code></td>
</tr>
</tbody></table>
<h2 id="behavior">동작 방식</h2>
<h3 id="cache-components">캐시 컴포넌트</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>이 활성화되면 <code>useSelectedLayoutSegment</code>는 <a href="https://react.dev/reference/react/Suspense">Suspense</a> 경계를 필요로 할 수 있습니다. 이것은 활성 세그먼트가 사전 렌더링 중에 해결 될 수 있는지 여부에 따라 다릅니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>과 정적 경로와 경로: 동적 임펄스를 포함한 모든 경로 세그먼트는 빌드 시간에 알려져 있습니다. 활성 세그먼트는 사전 렌더링 중에 해결 될 수 있으므로 <code>useSelectedLayoutSegment</code>는 서버에서 해결하고 <code>Suspense</code> 경계가 필요하지 않습니다.</li>
<li><code>generateStaticParams</code>에 의해 덮지 않는 동적 인 파라스가있는 루트 : 파라스는 요청 시간까지 알려지지 않은 낙하의 낙하입니다. 활성 세그먼트는 사전 렌더링 중에 해결 될 수 없습니다, 그래서 <code>useSelectedLayoutSegment</code> suspends. <code>Suspense</code> 경계에서 컴포넌트 (또는 부모)를 포장하여 그 fallback은 사전 렌더링 중 렌더링 될 수 있습니다. 그렇지 않으면 빌드가 실패합니다. <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-build-time">↗ fallback param</a></li>
</ul>
<p><code>useSelectedLayoutSegment</code> 호출 컴포넌트가 정적일 때에도 적용됩니다. 예를 들어, 탭 바는 알 수없는 동적 인 패러다임을 가지고 아래의 모든 페이지에 부모 레이아웃 suspends에서 렌더링. 레이아웃의 나머지를 유지하려면 <code>useSelectedLayoutSegment</code> (또는 부모)를 호출하는 컴포넌트를 가을 뒤로 훔쳐.</p>
<p>다음을 참조하십시오.js는 전체 고정 옵션 및 거래 오프에 대한 Suspense 외부 클라이언트 컴포넌트의 URL 데이터를 보여줍니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">↗ Next.js encountered URL data in a Client Component outside of Suspense</a></p>
<h2 id="examples">예제</h2>
<h3 id="creating-an-active-link-component">Active link 컴포넌트 만들기</h3>
<p><code>useSelectedLayoutSegment</code>을 사용하여 활성 세그먼트에 따라 스타일을 변경하는 활성 링크 컴포넌트를 만들 수 있습니다. 예를 들어, 블로그의 사이드 바에 추천된 게시물 목록 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/blog-nav-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

// This *client* component will be imported into a blog layout
export default function BlogNavLink({
  slug,
  children,
}: {
  slug: string
  children: React.ReactNode
}) {
  // Navigating to \`/blog/hello-world\` will return 'hello-world'
  // for the selected layout segment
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
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>// Import the Client Component into a parent Layout (Server Component)
import BlogNavLink from './blog-nav-link'
import getFeaturedPosts from './get-featured-posts'

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const featuredPosts = await getFeaturedPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;BlogNavLink slug={post.slug}&gt;{post.title}&lt;/BlogNavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/blog-nav-link.js"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

// This *client* component will be imported into a blog layout
export default function BlogNavLink({ slug, children }) {
  // Navigating to \`/blog/hello-world\` will return 'hello-world'
  // for the selected layout segment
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
<pre data-lang='jsx title="app/blog/layout.js"'><code>// Import the Client Component into a parent Layout (Server Component)
import BlogNavLink from './blog-nav-link'
import getFeaturedPosts from './get-featured-posts'

export default async function Layout({ children }) {
  const featuredPosts = await getFeaturedPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;BlogNavLink slug={post.slug}&gt;{post.title}&lt;/BlogNavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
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
<td><code>v13.0.0</code></td>
<td><code>useSelectedLayoutSegment</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>useSelectedLayoutSegment</code> is a <strong>Client Component</strong> hook that lets you read the active route segment <strong>one level below</strong> the Layout it is called from.</p>
<p>It is useful for navigation UI, such as tabs inside a parent layout that change style depending on the active child segment.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function ExampleClientComponent() {
  const segment = useSelectedLayoutSegment()

  return &lt;p&gt;Active segment: {segment}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function ExampleClientComponent() {
  const segment = useSelectedLayoutSegment()

  return &lt;p&gt;Active segment: {segment}&lt;/p&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Since <code>useSelectedLayoutSegment</code> is a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a> hook, and Layouts are <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> by default, <code>useSelectedLayoutSegment</code> is usually called via a Client Component that is imported into a Layout.</li>
<li><code>useSelectedLayoutSegment</code> only returns the segment one level down. To return all active segments, see <a href="#/docs/app/api-reference/functions/use-selected-layout-segments"><code>useSelectedLayoutSegments</code></a></li>
<li>For <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all</a> routes, the matched segments are returned as a single joined string. For example, given <code>app/blog/[...slug]/page.js</code>, calling from <code>app/blog/layout.js</code> when visiting <code>/blog/a/b/c</code> returns <code>'a/b/c'</code>.</li>
</ul>
</blockquote>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const segment = useSelectedLayoutSegment(parallelRouteKey?: string)</code></pre>
<p><code>useSelectedLayoutSegment</code> <em>optionally</em> accepts a <a href="#/docs/app/api-reference/file-conventions/parallel-routes#with-useselectedlayoutsegments"><code>parallelRouteKey</code></a>, which allows you to read the active route segment within that slot.</p>
<h2 id="returns">Returns</h2>
<p><code>useSelectedLayoutSegment</code> returns a string of the active segment or <code>null</code> if one doesn't exist.</p>
<p>For example, given the Layouts and URLs below, the returned segment would be:</p>
<table>
<thead>
<tr>
<th>Layout</th>
<th>Visited URL</th>
<th>Returned Segment</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.js</code></td>
<td><code>/</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>app/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>'dashboard'</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/settings</code></td>
<td><code>'settings'</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/analytics</code></td>
<td><code>'analytics'</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/analytics/monthly</code></td>
<td><code>'analytics'</code></td>
</tr>
</tbody></table>
<p>For catch-all routes (<code>[...slug]</code>), the returned segment contains all matched path segments joined as a single string:</p>
<table>
<thead>
<tr>
<th>Layout</th>
<th>Visited URL</th>
<th>Returned Segment</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/blog/layout.js</code></td>
<td><code>/blog/a/b/c</code></td>
<td><code>'a/b/c'</code></td>
</tr>
</tbody></table>
<h2 id="behavior">Behavior</h2>
<h3 id="cache-components">Cache Components</h3>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled, <code>useSelectedLayoutSegment</code> may require a <a href="https://react.dev/reference/react/Suspense"><code>Suspense</code></a> boundary. This depends on whether the active segment can be resolved during prerendering.</p>
<ul>
<li><strong>Static routes and routes with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></strong>: every route segment, including dynamic params, is known at build time. The active segment can be resolved during prerendering, so <code>useSelectedLayoutSegment</code> resolves on the server and no <code>Suspense</code> boundary is required.</li>
<li><strong>Routes with dynamic params not covered by <code>generateStaticParams</code></strong>: the param is a <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-build-time">fallback param</a> that is not known until request time. The active segment cannot be resolved during prerendering, so <code>useSelectedLayoutSegment</code> suspends. Wrap the component (or a parent) in a <code>Suspense</code> boundary so its fallback can be rendered during prerendering; otherwise, the build fails.</li>
</ul>
<p>This applies even when the component that calls <code>useSelectedLayoutSegment</code> is itself static. For example, a tab bar rendered in a parent layout suspends on any page below it that has an unknown dynamic param. To keep the rest of the layout prerendered, wrap the component that calls <code>useSelectedLayoutSegment</code> (or a parent) in a <code>Suspense</code> boundary with a fallback.</p>
<p>See <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">Next.js encountered URL data in a Client Component outside of Suspense</a> for full fix options and trade-offs.</p>
<h2 id="examples">Examples</h2>
<h3 id="creating-an-active-link-component">Creating an active link component</h3>
<p>You can use <code>useSelectedLayoutSegment</code> to create an active link component that changes style depending on the active segment. For example, a featured posts list in the sidebar of a blog:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/blog-nav-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

// This *client* component will be imported into a blog layout
export default function BlogNavLink({
  slug,
  children,
}: {
  slug: string
  children: React.ReactNode
}) {
  // Navigating to \`/blog/hello-world\` will return 'hello-world'
  // for the selected layout segment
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
<pre data-lang='tsx title="app/blog/layout.tsx"'><code>// Import the Client Component into a parent Layout (Server Component)
import BlogNavLink from './blog-nav-link'
import getFeaturedPosts from './get-featured-posts'

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const featuredPosts = await getFeaturedPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;BlogNavLink slug={post.slug}&gt;{post.title}&lt;/BlogNavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/blog-nav-link.js"'><code>'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'

// This *client* component will be imported into a blog layout
export default function BlogNavLink({ slug, children }) {
  // Navigating to \`/blog/hello-world\` will return 'hello-world'
  // for the selected layout segment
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
<pre data-lang='jsx title="app/blog/layout.js"'><code>// Import the Client Component into a parent Layout (Server Component)
import BlogNavLink from './blog-nav-link'
import getFeaturedPosts from './get-featured-posts'

export default async function Layout({ children }) {
  const featuredPosts = await getFeaturedPosts()
  return (
    &lt;div&gt;
      {featuredPosts.map((post) =&gt; (
        &lt;div key={post.id}&gt;
          &lt;BlogNavLink slug={post.slug}&gt;{post.title}&lt;/BlogNavLink&gt;
        &lt;/div&gt;
      ))}
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/div&gt;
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
<td><code>v13.0.0</code></td>
<td><code>useSelectedLayoutSegment</code> introduced.</td>
</tr>
</tbody></table>
`
})
