registerDocument("/docs/app/getting-started/fetching-data", {
  ko: `<p>이 페이지는 서버 및 클라이언트 컴포넌트의 데이터를 fetch 할 수 있는 방법을 통해 걸어갈 것이며, uncached 데이터에 따라 컴포넌트를 스트림하는 방법. <a href="#/docs/app/getting-started/fetching-data#server-components">↗ Server</a> <a href="#/docs/app/getting-started/fetching-data#client-components">↗ Client</a> <a href="#/docs/app/getting-started/fetching-data#streaming">↗ stream</a></p>
<h2 id="fetching-data">Fetching 데이터</h2>
<h3 id="server-components">서버 컴포넌트</h3>
<p>서버 컴포넌트에 데이터를 가져올 수 있습니다.</p>
<ol>
<li><a href="#/docs/app/getting-started/fetching-data#with-the-fetch-api">fetch API</a>를</li>
<li>ORM 또는 데이터베이스 <a href="#/docs/app/getting-started/fetching-data#with-an-orm-or-database">↗ ORM or database</a></li>
</ol>
<h4 id="with-the-fetch-api"><code>fetch</code> API로</h4>
<p><code>fetch</code> API를 가진 <code>fetch</code> 자료에, 당신의 성분을 비동기 기능으로 돌리고, <code>fetch</code> 전화를 기다리십시오. 예를 들면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>React 컴포넌트 트리의 Identical <code>fetch</code> 요청은 기본적으로 저격화되므로 드릴링 프로퍼 대신 필요한 컴포넌트에 <code>fetch</code> 데이터를 할 수 있습니다. <a href="#/docs/app/glossary#memoization">↗ memoized</a></li>
<li><code>fetch</code> 요청은 기본적으로 캐시되지 않으며 요청이 완료 될 때까지 렌더링에서 페이지를 차단합니다. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 지시어를 사용하여 결과를 캐시하거나 요청시 신선한 데이터를 스트림하기 위해 <a href="#/docs/app/getting-started/caching#streaming-uncached-data">&lt;Suspense&gt;</a>의 <code>fetch</code>ing 컴포넌트를 감싸고 있습니다. 자세한 내용은 캐싱을 참조하십시오. <a href="#/docs/app/getting-started/caching">↗ caching</a></li>
<li>개발 중에 더 나은 가시성과 디버깅을 위해 <code>fetch</code> 통화를 로그 할 수 있습니다. <code>logging</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/logging">↗ logging API reference</a></li>
</ul>
</blockquote>
<h4 id="with-an-orm-or-database">ORM 또는 데이터베이스와</h4>
<p>서버 컴포넌트가 서버에서 렌더링 된 이후, 자격 및 쿼리 논리는 클라이언트 번들에 포함되지 않습니다 그래서 당신은 안전하게 ORM 또는 데이터베이스 클라이언트를 사용하여 데이터베이스 쿼리를 만들 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { db, posts } from '@/lib/db'

export default async function Page() {
  const allPosts = await db.select().from(posts)
  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import { db, posts } from '@/lib/db'

export default async function Page() {
  const allPosts = await db.select().from(posts)
  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>서버 측 데이터 액세스의 확보에 관한 모범 사례를 통해 데이터 보안 가이드를 참조하십시오. <a href="#/docs/app/guides/data-security">↗ data security guide</a></p>
<h3 id="streaming">스트리밍</h3>
<p>서버 컴포넌트에 데이터를 가져갈 때 데이터는 각 요청에 대한 서버에 끌어 놓고 렌더링됩니다. 느린 데이터 요청이 있으면 전체 경로는 모든 데이터가 fetched 때까지 렌더링에서 차단됩니다.</p>
<p>초기 로드 시간 및 사용자 경험을 향상시키기 위해 페이지를 더 작은 펑크로 깰 수 있으며, 서버에서 클라이언트에게 펑크를 보내게 됩니다. 이것은 스트리밍 호출. 스트리밍 가이드를 참조하는 더 깊은 보기에 대한 스트리밍 작업, 포함 HTTP 계약, 인프라 고려 사항, 및 성능 거래 오프. <a href="#/docs/app/guides/streaming">↗ Streaming guide</a></p>
<p><img alt="How Server Rendering with Streaming Works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<p>애플리케이션에 스트리밍을 사용할 수 있는 두 가지 방법이 있습니다.</p>
<ol>
<li><code>loading.js</code> 파일로 페이지를 감싸기 <a href="#/docs/app/getting-started/fetching-data#with-loadingjs">↗ loading.js file</a></li>
<li><a href="#/docs/app/getting-started/fetching-data#with-suspense">&lt;Suspense&gt;</a>의 컴포넌트을 감싸기</li>
</ol>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/guides/streaming#bots-and-crawlers">Bots와 크롤러</a>는 브라우저에서 다르게 제공됩니다. Next.js는 데이터 fetching을 위해 대기하고 프로그레시브로 스트리밍 대신 완전히 렌더링 된 페이지를 보냅니다. Bots와 크롤러를 참조하십시오.</p>
</blockquote>
<h4 id="with-loadingjs"><code>loading.js</code>로</h4>
<p><code>loading.js</code> 파일을 동일한 폴더에 설정할 수 있습니다. 전체 페이지에 데이터를 불러올 때. 예를 들어 <code>app/blog/page.js</code>를 스트리밍하려면 <code>app/blog</code> 폴더에 파일을 추가하십시오.</p>
<p><img alt="Blog folder structure with loading.js file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/loading.tsx"'><code>export default function Loading() {
  // Define the Loading UI here
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/loading.js"'><code>export default function Loading() {
  // Define the Loading UI here
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p>탐색에, 사용자는 즉시 레이아웃과로드 상태를 볼 수 있습니다 페이지가 렌더링되는 동안. 새로운 내용이 한 번에 자동으로 교체됩니다 렌더링 완료. <a href="#/docs/app/getting-started/fetching-data#creating-meaningful-loading-states">↗ loading state</a></p>
<p><img alt="Loading UI" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-ui.png"/></p>
<p>장면 뒤에, <code>loading.js</code>는 <code>layout.js</code> 안쪽에 배열되고, <code>page.js</code> 파일과 <code>&lt;Suspense&gt;</code> 경계에서 어떤 children을 자동적으로 감싸일 것입니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ nested inside layout.js</a></p>
<p><img alt="loading.js overview" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-overview.png"/></p>
<p>이 때문에, uncached 또는 runtime data에 액세스하는 레이아웃 (예를 들어. <code>cookies()</code>, <code>headers()</code> 또는 uncached fetches)는 동일한 경로 세그먼트 <code>loading.js</code>로 돌아 가지 않습니다. 대신, 레이아웃이 렌더링 될 때까지 탐색을 차단합니다. Cache 컴포넌트는 빌드 시간 오류로 당신을 인도함으로써 이것을 방지합니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>이 문제를 해결하려면, 자신의 <a href="#/docs/app/getting-started/fetching-data#with-suspense">&lt;Suspense&gt;</a> 경계에 대한 uncached 액세스를 포장, 또는 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>이 그것을 커버 할 수 있는 <code>page.js</code>로 데이터 fetching 이동. 자세한 내용은 <code>loading.js</code> 참조.</p>
<p><code>loading.js</code>은 스트리밍 경로 세그먼트에 잘 작동하면서, <code>&lt;Suspense&gt;</code>를 런타임으로 더 가까이 사용하거나 데이터 액세스가 권장됩니다.</p>
<h4 id="with-suspense"><code>&lt;Suspense&gt;</code>로</h4>
<p><code>&lt;Suspense&gt;</code>은 스트림에 페이지의 일부에 대해 더 구체화 할 수 있습니다. 예를 들어, <code>&lt;Suspense&gt;</code> 경계 밖에 떨어지는 페이지 내용과 경계 내부의 블로그 게시물 목록에서 스트림을 즉시 표시 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { Suspense } from 'react'
import BlogList from '@/components/BlogList'
import BlogListSkeleton from '@/components/BlogListSkeleton'

export default function BlogPage() {
  return (
    &lt;div&gt;
      {/* This content will be sent to the client immediately */}
      &lt;header&gt;
        &lt;h1&gt;Welcome to the Blog&lt;/h1&gt;
        &lt;p&gt;Read the latest posts below.&lt;/p&gt;
      &lt;/header&gt;
      &lt;main&gt;
        {/* If there's any dynamic content inside this boundary, it will be streamed in */}
        &lt;Suspense fallback={&lt;BlogListSkeleton /&gt;}&gt;
          &lt;BlogList /&gt;
        &lt;/Suspense&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import { Suspense } from 'react'
import BlogList from '@/components/BlogList'
import BlogListSkeleton from '@/components/BlogListSkeleton'

export default function BlogPage() {
  return (
    &lt;div&gt;
      {/* This content will be sent to the client immediately */}
      &lt;header&gt;
        &lt;h1&gt;Welcome to the Blog&lt;/h1&gt;
        &lt;p&gt;Read the latest posts below.&lt;/p&gt;
      &lt;/header&gt;
      &lt;main&gt;
        {/* If there's any dynamic content inside this boundary, it will be streamed in */}
        &lt;Suspense fallback={&lt;BlogListSkeleton /&gt;}&gt;
          &lt;BlogList /&gt;
        &lt;/Suspense&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="creating-meaningful-loading-states">의미있는 로딩 상태</h4>
<p>즉시 로드 상태는 탐색 후 사용자에게 즉시 표시된 fallback UI입니다. 최고의 사용자 경험을 위해, 우리는 의미있는로드 상태를 설계하고 사용자가 앱을 이해하는 데 도움이 추천. 예를 들어, skeletons 및 spinners 또는 작은 화면의 의미있는 부분을 커버 사진, 제목 등 사용할 수 있습니다.</p>
<p>개발에서 <a href="https://react.dev/learn/react-developer-tools">React Devtools</a>를 사용하여 컴포넌트의 로드 상태를 미리 검사하고 검사할 수 있습니다.</p>
<h3 id="client-components">클라이언트 컴포넌트</h3>
<p>클라이언트 컴포넌트에 데이터를 fetch하는 두 가지 방법이 있습니다.</p>
<ol>
<li>React의 <a href="https://react.dev/reference/react/use">use API</a></li>
<li><a href="https://swr.vercel.app/">SWR</a> 또는 <a href="https://tanstack.com/query/latest">React Query</a>와 같은 커뮤니티 라이브러리</li>
</ol>
<h4 id="streaming-data-with-the-use-api"><code>use</code> API를 통한 스트리밍 데이터</h4>
<p>서버에서 클라이언트로 데이터를 스트림 할 <code>use</code> React의 <a href="https://react.dev/reference/react/use">use API</a>를 할 수 있습니다. 서버 컴포넌트에 데이터를 가져 와서 클라이언트 컴포넌트에 대한 약속을 전달하십시오. <a href="#/docs/app/getting-started/fetching-data#streaming">↗ stream</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import Posts from '@/app/ui/posts'
import { Suspense } from 'react'

export default function Page() {
  // Don't await the data fetching function
  const posts = getPosts()

  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Posts posts={posts} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import Posts from '@/app/ui/posts'
import { Suspense } from 'react'

export default function Page() {
  // Don't await the data fetching function
  const posts = getPosts()

  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Posts posts={posts} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>그런 다음 클라이언트 컴포넌트에서 <code>use</code>는 <code>use</code> API가 약속을 읽습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/posts.tsx"'><code>'use client'
import { use } from 'react'

export default function Posts({
  posts,
}: {
  posts: Promise&lt;{ id: string; title: string }[]&gt;
}) {
  const allPosts = use(posts)

  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/posts.js"'><code>'use client'
import { use } from 'react'

export default function Posts({ posts }) {
  const allPosts = use(posts)

  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>위의 예에서 <code>&lt;Posts&gt;</code> 컴포넌트는 <code>&lt;Suspense&gt;</code> 경계에 감싸입니다. 이는 약속이 해결되는 동안 가을백이 표시됩니다. 스트리밍에 대해 자세히 알아보세요. <a href="https://react.dev/reference/react/Suspense">↗ &lt;Suspense&gt; boundary</a> <a href="#/docs/app/getting-started/fetching-data#streaming">↗ streaming</a></p>
<p><code>await</code> 또는 <code>use()</code> 클라이언트 컴포넌트로 서버에서 약속을 해결할 수 있습니다. React는 Server 또는 Client Component에서 Promise를 해결할 때 다룹니다. prop로 전달하는 대신 많은 Client Components를 통해 약속을 공유하려면 context를 통해 제공하십시오. Context Provider 내에서 React의 <code>use</code>를 사용하세요. <a href="https://react.dev/reference/react/use#resolve-promise-in-server-or-client-component">↗ when to resolve a Promise in a Server or Client Component</a> <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">↗ Context Provider 내에서 React의 사용 사용</a></p>
<h4 id="community-libraries">커뮤니티 라이브러리</h4>
<p><a href="https://swr.vercel.app/">SWR</a> 또는 <a href="https://tanstack.com/query/latest">React Query</a>와 같은 커뮤니티 라이브러리를 사용하여 클라이언트 컴포넌트에 데이터를 가져갈 수 있습니다. 이 라이브러리에는 캐싱, 스트리밍 및 기타 기능에 대한 자체적인 세마틱이 있습니다. 예를 들어 SWR:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>'use client'
import useSWR from 'swr'

const fetcher = (url) =&gt; fetch(url).then((r) =&gt; r.json())

export default function BlogPage() {
  const { data, error, isLoading } = useSWR(
    'https://api.vercel.app/blog',
    fetcher
  )

  if (isLoading) return &lt;div&gt;Loading...&lt;/div&gt;
  if (error) return &lt;div&gt;Error: {error.message}&lt;/div&gt;

  return (
    &lt;ul&gt;
      {data.map((post: { id: string; title: string }) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>'use client'

import useSWR from 'swr'

const fetcher = (url) =&gt; fetch(url).then((r) =&gt; r.json())

export default function BlogPage() {
  const { data, error, isLoading } = useSWR(
    'https://api.vercel.app/blog',
    fetcher
  )

  if (isLoading) return &lt;div&gt;Loading...&lt;/div&gt;
  if (error) return &lt;div&gt;Error: {error.message}&lt;/div&gt;

  return (
    &lt;ul&gt;
      {data.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>직접 브라우저 fetching에 대한 클라이언트 측 데이터를 보고, Server Component에서 초기 데이터를 제공, Next.js 서버와 클라이언트 캐시와 라이브러리 캐시를 조정. <a href="#/docs/app/guides/client-side-data-fetching">↗ 클라이언트에서 데이터 가져오기</a></p>
<h2 id="examples">예제</h2>
<h3 id="sequential-data-fetching">순차적 데이터 fetching</h3>
<p>하나의 요청이 다른 데이터에 따라 달라지는 경우 순차적 데이터 fetching이 발생합니다.</p>
<p>예를 들어, <code>&lt;Playlists&gt;</code>는 <code>getArtist()</code>가 ArtistID를 필요로 하기 때문에 해결한 후 데이터를 가져올 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/artist/[username]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ username: string }&gt;
}) {
  const { username } = await params
  // Get artist information
  const artist = await getArtist(username)

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      {/* Show fallback UI while the Playlists component is loading */}
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        {/* Pass the artist ID to the Playlists component */}
        &lt;Playlists artistID={artist.id} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Playlists({ artistID }: { artistID: string }) {
  // Use the artist ID to fetch playlists
  const playlists = await getArtistPlaylists(artistID)

  return (
    &lt;ul&gt;
      {playlists.map((playlist) =&gt; (
        &lt;li key={playlist.id}&gt;{playlist.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/artist/[username]/page.js"'><code>export default async function Page({ params }) {
  const { username } = await params
  // Get artist information
  const artist = await getArtist(username)

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      {/* Show fallback UI while the Playlists component is loading */}
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        {/* Pass the artist ID to the Playlists component */}
        &lt;Playlists artistID={artist.id} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Playlists({ artistID }) {
  // Use the artist ID to fetch playlists
  const playlists = await getArtistPlaylists(artistID)

  return (
    &lt;ul&gt;
      {playlists.map((playlist) =&gt; (
        &lt;li key={playlist.id}&gt;{playlist.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>이 예에서 <code>&lt;Suspense&gt;</code>는 아티스트 데이터로드 후 스트림 할 수 있습니다. 그러나, 페이지는 여전히 어떤 것을 표시하기 전에 예술가 데이터를 기다립니다. 이를 방지하려면, <code>&lt;Suspense&gt;</code> 경계의 전체 페이지 컴포넌트를 감싸는 (예를 들어, load.js 파일을 사용하여) 로드 상태를 즉시 표시할 수 있습니다. <a href="#/docs/app/getting-started/fetching-data#with-loadingjs">↗ loading.js file</a></p>
<p>데이터 소스를 보장하면, 먼저 요청을 신속하게 해결할 수 있습니다. 다른 모든 것을 차단할 수 있습니다. 요청을 더 최적화하지 못하면 데이터가 그대로 변경되는 경우 결과를 캐싱하십시오. <a href="#/docs/app/getting-started/caching">↗ caching</a></p>
<h3 id="parallel-data-fetching">병렬 데이터 fetching</h3>
<p>병렬 데이터 fetching은 경로의 데이터 요청이 확립되고 동시에 시작될 때 발생합니다.</p>
<p>기본적으로 레이아웃과 페이지는 병렬로 렌더링됩니다. 따라서 각 세그먼트는 가능한 한 빨리 데이터를 읽는 시작합니다. <a href="#/docs/app/getting-started/layouts-and-pages">↗ layouts and pages</a></p>
<p>그러나, 어떤 성분든지 안에, 다수 <code>async</code>/<code>await</code> 요구는 아직도 다른 후에 두는 경우에 순차적 일 수 있습니다. 예를 들면, <code>getAlbums</code>는 <code>getArtist</code>가 해결될 때까지 막을 것입니다:</p>
<pre data-lang='tsx title="app/artist/[username]/page.tsx"'><code>import { getArtist, getAlbums } from '@/app/lib/data'

export default async function Page({ params }) {
  // These requests will be sequential
  const { username } = await params
  const artist = await getArtist(username)
  const albums = await getAlbums(username)
  return &lt;div&gt;{artist.name}&lt;/div&gt;
}</code></pre>
<p><code>fetch</code>을 호출하여 여러 요청을 시작 다음 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all">Promise.all</a>로 기다리고 있습니다. 요청은 <code>fetch</code>이 호출되는 즉시 시작됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={3,8,24} title="app/artist/[username]/page.tsx"'><code>import Albums from './albums'

async function getArtist(username: string) {
  const res = await fetch(\`https://api.example.com/artist/\${username}\`)
  return res.json()
}

async function getAlbums(username: string) {
  const res = await fetch(\`https://api.example.com/artist/\${username}/albums\`)
  return res.json()
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ username: string }&gt;
}) {
  const { username } = await params

  // Initiate requests
  const artistData = getArtist(username)
  const albumsData = getAlbums(username)

  const [artist, albums] = await Promise.all([artistData, albumsData])

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      &lt;Albums list={albums} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={3,8,20} title="app/artist/[username]/page.js"'><code>import Albums from './albums'

async function getArtist(username) {
  const res = await fetch(\`https://api.example.com/artist/\${username}\`)
  return res.json()
}

async function getAlbums(username) {
  const res = await fetch(\`https://api.example.com/artist/\${username}/albums\`)
  return res.json()
}

export default async function Page({ params }) {
  const { username } = await params

  // Initiate requests
  const artistData = getArtist(username)
  const albumsData = getAlbums(username)

  const [artist, albums] = await Promise.all([artistData, albumsData])

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      &lt;Albums list={albums} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>Promise.all</code>을 사용할 때 1 요청이 실패하면 전체 작동이 실패합니다. 이를 처리하려면 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled">Promise.allSettled</a> 방법을 대신 사용할 수 있습니다.</p>
</blockquote>
<h3 id="reusing-data-with-reactcache"><code>React.cache</code>로 데이터를 재사용</h3>
<p>ORM 또는 데이터베이스 쿼리와 같은 <code>fetch</code>을 사용하지 않는 데이터 액세스는 <a href="https://react.dev/reference/react/cache">React.cache</a>에서 기능을 감싸는 것입니다. 여러 컴포넌트는 같은 요청 내에서 기능을 호출 할 수 있으며, 하나의 결과를 공유합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/user.ts"'><code>import { cache } from 'react'
import { db, eq, users } from '@/lib/db'

export const getUser = cache(async (id: string) =&gt; {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/user.js"'><code>import { cache } from 'react'
import { db, eq, users } from '@/lib/db'

export const getUser = cache(async (id) =&gt; {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
})</code></pre>
<p>서버 성분은 <code>getUser()</code> 직접 전화할 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { getUser } from '../lib/user'

export default async function DashboardPage() {
  const user = await getUser('1')

  if (!user) {
    return null
  }

  return &lt;h1&gt;Dashboard for {user.name}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { getUser } from '../lib/user'

export default async function DashboardPage() {
  const user = await getUser('1')

  if (!user) {
    return null
  }

  return &lt;h1&gt;Dashboard for {user.name}&lt;/h1&gt;
}</code></pre>
<p><code>getUser</code>이 <code>React.cache</code>로 감싸기 때문에, 같은 <code>id</code>를 하나의 요청 내에서 호출하여 동일한 메모 결과를 반환합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="https://react.dev/reference/react/cache#caveats">React.cache</a>은 현재 요청에만 적용됩니다. 각 요청은 요청간에 공유하지 않고 자체적인 메모화 범위를 얻습니다.</p>
</blockquote>
<h3 id="preloading-data">Preloading data</h3>
<p>다른 차단 작업 후에 컴포넌트가 렌더링되면 데이터 요청이 이미 사용 가능한 경우도 늦게 시작합니다. 사전 로드는 이전 요청을 시작하므로 작업과 요청 폭포를 피할 수 있습니다.</p>
<p>데이터를 미리 로드하려면, 작업 차단 전에 <code>await</code>없이 데이터 표를 호출하고 결과를 소비하는 컴포넌트에서 동일한 기능을 호출합니다.</p>
<p>데이터-그림 함수는 일치 호출을 deduplicate해야 합니다 그래서 컴포넌트는 사전 로드 중 시작된 요청을 재사용할 수 있습니다. 다음 접근 방식 중 하나를 사용하십시오.</p>
<ul>
<li><code>fetch</code>의 경우, 동일한 요청은 자동으로 memoized됩니다. <a href="#/docs/app/api-reference/functions/fetch#memoization">↗ identical requests are memoized automatically</a></li>
<li>ORM 또는 데이터베이스의 경우 <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">React.cache</a>의 데이터-그림 기능을 감싸십시오.</li>
<li>캐시 컴포넌트로 <a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a>을 데이터 굽기 기능에 추가합니다. 함수가 <code>cookies()</code> 또는 <code>headers()</code>와 같은 요청 API를 읽으면 <a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a>를 사용하십시오.</li>
</ul>
<p>Cache Function에 대응하는 생산에서는 한 번의 요청에서 동일한 결과를 재사용할 수 있습니다. 이 작업을 통해 서버 캐시의 결과를 저장하지 않고 사전 로드 중에 발생하는 컴포넌트 재사용을 할 수 있습니다.</p>
<p>데이터를 소비하는 컴포넌트 옆에 사전 로드 기능을 유지하십시오. 이것은 당신이 움직이거나 컴포넌트를 제거하면 더 쉽게 신뢰할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/item/[id]/item.tsx"'><code>async function getItem(id: string) {
  const res = await fetch(\`https://api.example.com/items/\${id}\`)
  return res.json()
}

export const preload = (id: string) =&gt; {
  void getItem(id)
}

export default async function Item({ id }: { id: string }) {
  const item = await getItem(id)
  return &lt;div&gt;{item.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/item/[id]/item.js"'><code>async function getItem(id) {
  const res = await fetch(\`https://api.example.com/items/\${id}\`)
  return res.json()
}

export const preload = (id) =&gt; {
  void getItem(id)
}

export default async function Item({ id }) {
  const item = await getItem(id)
  return &lt;div&gt;{item.name}&lt;/div&gt;
}</code></pre>
<p>다른 차단 요청의 앞에 <code>preload()</code>를 호출하여 아이템을 이전 로딩하기 시작합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/item/[id]/page.tsx"'><code>import Item, { preload } from './item'
import { checkIsAvailable } from '@/app/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params

  preload(id)
  const isAvailable = await checkIsAvailable(id)

  return isAvailable ? &lt;Item id={id} /&gt; : null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/item/[id]/page.js"'><code>import Item, { preload } from './item'
import { checkIsAvailable } from '@/app/lib/data'

export default async function Page({ params }) {
  const { id } = await params

  preload(id)
  const isAvailable = await checkIsAvailable(id)

  return isAvailable ? &lt;Item id={id} /&gt; : null
}</code></pre>
<p><code>checkIsAvailable()</code>이 실행되는 동안 항목 요청이 계속됩니다. 페이지가 <code>&lt;Item&gt;</code>를 렌더링하면 동일한 <code>fetch</code> 통화가 <code>preload()</code>가 시작된 요청을 재사용합니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>고급 데이터-그림 패턴과 이 페이지에서 언급 한 기능에 대해 자세히 알아보십시오.</p>
<ul>
<li><a href="#/docs/app/guides/single-page-applications">SPAs</a>: Next.js는 Single-Page Application (SPA)를 완전히 지원합니다.</li>
<li><a href="#/docs/app/guides/data-security">Data Security</a>: Next.js에서 내장된 데이터 보안 기능을 배우고 애플리케이션의 데이터를 보호하기위한 모범 사례를 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/fetch">fetch</a>: 확장된 fetch 기능을 위한 API 참고.</li>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
<li>로깅: fetch <a href="#/docs/app/api-reference/config/next-config-js/logging">logging</a>, 들어오는 요청 및 전달 브라우저 콘솔 로그를 포함하여 개발 모드에서 Next.js를 실행할 때 터미널에서 로깅 동작을 구성합니다.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/taint">taint</a>: tainting 개체와 값이 활성화됩니다.</li>
</ul>
`,
  en: `<p>This page will walk you through how you can fetch data in <a href="#/docs/app/getting-started/fetching-data#server-components">Server</a> and <a href="#/docs/app/getting-started/fetching-data#client-components">Client</a> Components, and how to <a href="#/docs/app/getting-started/fetching-data#streaming">stream</a> components that depend on uncached data.</p>
<h2 id="fetching-data">Fetching data</h2>
<h3 id="server-components">Server Components</h3>
<p>You can fetch data in Server Components using any asynchronous I/O, such as:</p>
<ol>
<li>The <a href="#/docs/app/getting-started/fetching-data#with-the-fetch-api"><code>fetch</code> API</a></li>
<li>An <a href="#/docs/app/getting-started/fetching-data#with-an-orm-or-database">ORM or database</a></li>
</ol>
<h4 id="with-the-fetch-api">With the <code>fetch</code> API</h4>
<p>To fetch data with the <code>fetch</code> API, turn your component into an asynchronous function, and await the <code>fetch</code> call. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Identical <code>fetch</code> requests in a React component tree are <a href="#/docs/app/glossary#memoization">memoized</a> by default, so you can fetch data in the component that needs it instead of drilling props.</li>
<li><code>fetch</code> requests are not cached by default and will block the page from rendering until the request is complete. Use the <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> directive to cache results, or wrap the fetching component in <a href="#/docs/app/getting-started/caching#streaming-uncached-data"><code>&lt;Suspense&gt;</code></a> to stream fresh data at request time. See <a href="#/docs/app/getting-started/caching">caching</a> for details.</li>
<li>During development, you can log <code>fetch</code> calls for better visibility and debugging. See the <a href="#/docs/app/api-reference/config/next-config-js/logging"><code>logging</code> API reference</a>.</li>
</ul>
</blockquote>
<h4 id="with-an-orm-or-database">With an ORM or database</h4>
<p>Since Server Components are rendered on the server, credentials and query logic will not be included in the client bundle so you can safely make database queries using an ORM or database client.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { db, posts } from '@/lib/db'

export default async function Page() {
  const allPosts = await db.select().from(posts)
  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import { db, posts } from '@/lib/db'

export default async function Page() {
  const allPosts = await db.select().from(posts)
  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>You should still ensure requests are properly authenticated and authorized. For best practices on securing server-side data access, see the <a href="#/docs/app/guides/data-security">data security guide</a>.</p>
<h3 id="streaming">Streaming</h3>
<p>When you fetch data in Server Components, the data is fetched and rendered on the server for each request. If you have any slow data requests, the whole route will be blocked from rendering until all the data is fetched.</p>
<p>To improve the initial load time and user experience, you can break the page into smaller <em>chunks</em> and progressively send those chunks from the server to the client. This is called streaming. See the <a href="#/docs/app/guides/streaming">Streaming guide</a> for a deeper look at how streaming works, including the HTTP contract, infrastructure considerations, and performance trade-offs.</p>
<p><img alt="How Server Rendering with Streaming Works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<p>There are two ways you can use streaming in your application:</p>
<ol>
<li>Wrapping a page with a <a href="#/docs/app/getting-started/fetching-data#with-loadingjs"><code>loading.js</code> file</a></li>
<li>Wrapping a component with <a href="#/docs/app/getting-started/fetching-data#with-suspense"><code>&lt;Suspense&gt;</code></a></li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Bots and crawlers are served differently from browsers. Next.js waits for data fetching to finish and sends the fully rendered page instead of streaming it progressively. See <a href="#/docs/app/guides/streaming#bots-and-crawlers">Bots and crawlers</a>.</p>
</blockquote>
<h4 id="with-loadingjs">With <code>loading.js</code></h4>
<p>You can create a <code>loading.js</code> file in the same folder as your page to stream the <strong>entire page</strong> while the data is being fetched. For example, to stream <code>app/blog/page.js</code>, add the file inside the <code>app/blog</code> folder.</p>
<p><img alt="Blog folder structure with loading.js file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/loading.tsx"'><code>export default function Loading() {
  // Define the Loading UI here
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/loading.js"'><code>export default function Loading() {
  // Define the Loading UI here
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p>On navigation, the user will immediately see the layout and a <a href="#/docs/app/getting-started/fetching-data#creating-meaningful-loading-states">loading state</a> while the page is being rendered. The new content will then be automatically swapped in once rendering is complete.</p>
<p><img alt="Loading UI" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-ui.png"/></p>
<p>Behind the scenes, <code>loading.js</code> will be <a href="#/docs/app/getting-started/project-structure#component-hierarchy">nested inside <code>layout.js</code></a>, and will automatically wrap the <code>page.js</code> file and any children below in a <code>&lt;Suspense&gt;</code> boundary.</p>
<p><img alt="loading.js overview" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-overview.png"/></p>
<p>Because of this, a layout that accesses uncached or runtime data (e.g. <code>cookies()</code>, <code>headers()</code>, or uncached fetches) does not fall back to a same route segment <code>loading.js</code>. Instead, it blocks navigation until the layout finishes rendering. <a href="#/docs/app/getting-started/caching">Cache Components</a> prevents this by guiding you with a build-time error.</p>
<p>To fix this, wrap the uncached access in its own <a href="#/docs/app/getting-started/fetching-data#with-suspense"><code>&lt;Suspense&gt;</code></a> boundary with a fallback, or move the data fetching into <code>page.js</code> where <code>loading.js</code> can cover it. See <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> for more details.</p>
<p>This is why, while <code>loading.js</code> works well for streaming route segments, using <code>&lt;Suspense&gt;</code> closer to the runtime or uncached data access is recommended.</p>
<h4 id="with-suspense">With <code>&lt;Suspense&gt;</code></h4>
<p><code>&lt;Suspense&gt;</code> allows you to be more granular about what parts of the page to stream. For example, you can immediately show any page content that falls outside of the <code>&lt;Suspense&gt;</code> boundary, and stream in the list of blog posts inside the boundary.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { Suspense } from 'react'
import BlogList from '@/components/BlogList'
import BlogListSkeleton from '@/components/BlogListSkeleton'

export default function BlogPage() {
  return (
    &lt;div&gt;
      {/* This content will be sent to the client immediately */}
      &lt;header&gt;
        &lt;h1&gt;Welcome to the Blog&lt;/h1&gt;
        &lt;p&gt;Read the latest posts below.&lt;/p&gt;
      &lt;/header&gt;
      &lt;main&gt;
        {/* If there's any dynamic content inside this boundary, it will be streamed in */}
        &lt;Suspense fallback={&lt;BlogListSkeleton /&gt;}&gt;
          &lt;BlogList /&gt;
        &lt;/Suspense&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import { Suspense } from 'react'
import BlogList from '@/components/BlogList'
import BlogListSkeleton from '@/components/BlogListSkeleton'

export default function BlogPage() {
  return (
    &lt;div&gt;
      {/* This content will be sent to the client immediately */}
      &lt;header&gt;
        &lt;h1&gt;Welcome to the Blog&lt;/h1&gt;
        &lt;p&gt;Read the latest posts below.&lt;/p&gt;
      &lt;/header&gt;
      &lt;main&gt;
        {/* If there's any dynamic content inside this boundary, it will be streamed in */}
        &lt;Suspense fallback={&lt;BlogListSkeleton /&gt;}&gt;
          &lt;BlogList /&gt;
        &lt;/Suspense&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="creating-meaningful-loading-states">Creating meaningful loading states</h4>
<p>An instant loading state is fallback UI that is shown immediately to the user after navigation. For the best user experience, we recommend designing loading states that are meaningful and help users understand the app is responding. For example, you can use skeletons and spinners, or a small but meaningful part of future screens such as a cover photo, title, etc.</p>
<p>In development, you can preview and inspect the loading state of your components using the <a href="https://react.dev/learn/react-developer-tools">React Devtools</a>.</p>
<h3 id="client-components">Client Components</h3>
<p>There are two ways to fetch data in Client Components, using:</p>
<ol>
<li>React's <a href="https://react.dev/reference/react/use"><code>use</code> API</a></li>
<li>A community library like <a href="https://swr.vercel.app/">SWR</a> or <a href="https://tanstack.com/query/latest">React Query</a></li>
</ol>
<h4 id="streaming-data-with-the-use-api">Streaming data with the <code>use</code> API</h4>
<p>You can use React's <a href="https://react.dev/reference/react/use"><code>use</code> API</a> to <a href="#/docs/app/getting-started/fetching-data#streaming">stream</a> data from the server to client. Start by fetching data in your Server component, and pass the promise to your Client Component as prop:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import Posts from '@/app/ui/posts'
import { Suspense } from 'react'

export default function Page() {
  // Don't await the data fetching function
  const posts = getPosts()

  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Posts posts={posts} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import Posts from '@/app/ui/posts'
import { Suspense } from 'react'

export default function Page() {
  // Don't await the data fetching function
  const posts = getPosts()

  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;Posts posts={posts} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>Then, in your Client Component, use the <code>use</code> API to read the promise:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/posts.tsx"'><code>'use client'
import { use } from 'react'

export default function Posts({
  posts,
}: {
  posts: Promise&lt;{ id: string; title: string }[]&gt;
}) {
  const allPosts = use(posts)

  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/posts.js"'><code>'use client'
import { use } from 'react'

export default function Posts({ posts }) {
  const allPosts = use(posts)

  return (
    &lt;ul&gt;
      {allPosts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>In the example above, the <code>&lt;Posts&gt;</code> component is wrapped in a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code> boundary</a>. This means the fallback will be shown while the promise is being resolved. Learn more about <a href="#/docs/app/getting-started/fetching-data#streaming">streaming</a>.</p>
<p>You can resolve a promise on the server with <code>await</code> or in a Client Component with <code>use()</code>. React covers <a href="https://react.dev/reference/react/use#resolve-promise-in-server-or-client-component">when to resolve a Promise in a Server or Client Component</a>. To share one promise with many Client Components instead of passing it as a prop, provide it through context. See <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">Using React's <code>use</code> within a Context Provider</a>.</p>
<h4 id="community-libraries">Community libraries</h4>
<p>You can use a community library like <a href="https://swr.vercel.app/">SWR</a> or <a href="https://tanstack.com/query/latest">React Query</a> to fetch data in Client Components. These libraries have their own semantics for caching, streaming, and other features. For example, with SWR:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>'use client'
import useSWR from 'swr'

const fetcher = (url) =&gt; fetch(url).then((r) =&gt; r.json())

export default function BlogPage() {
  const { data, error, isLoading } = useSWR(
    'https://api.vercel.app/blog',
    fetcher
  )

  if (isLoading) return &lt;div&gt;Loading...&lt;/div&gt;
  if (error) return &lt;div&gt;Error: {error.message}&lt;/div&gt;

  return (
    &lt;ul&gt;
      {data.map((post: { id: string; title: string }) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>'use client'

import useSWR from 'swr'

const fetcher = (url) =&gt; fetch(url).then((r) =&gt; r.json())

export default function BlogPage() {
  const { data, error, isLoading } = useSWR(
    'https://api.vercel.app/blog',
    fetcher
  )

  if (isLoading) return &lt;div&gt;Loading...&lt;/div&gt;
  if (error) return &lt;div&gt;Error: {error.message}&lt;/div&gt;

  return (
    &lt;ul&gt;
      {data.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>See <a href="#/docs/app/guides/client-side-data-fetching">Client-side data fetching</a> for direct browser fetching, providing initial data from a Server Component, and coordinating a library cache with the Next.js server and client caches.</p>
<h2 id="examples">Examples</h2>
<h3 id="sequential-data-fetching">Sequential data fetching</h3>
<p>Sequential data fetching happens when one request depends on data from another.</p>
<p>For example, <code>&lt;Playlists&gt;</code> can only fetch data after <code>getArtist()</code> resolves because it needs the <code>artistID</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/artist/[username]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ username: string }&gt;
}) {
  const { username } = await params
  // Get artist information
  const artist = await getArtist(username)

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      {/* Show fallback UI while the Playlists component is loading */}
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        {/* Pass the artist ID to the Playlists component */}
        &lt;Playlists artistID={artist.id} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Playlists({ artistID }: { artistID: string }) {
  // Use the artist ID to fetch playlists
  const playlists = await getArtistPlaylists(artistID)

  return (
    &lt;ul&gt;
      {playlists.map((playlist) =&gt; (
        &lt;li key={playlist.id}&gt;{playlist.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/artist/[username]/page.js"'><code>export default async function Page({ params }) {
  const { username } = await params
  // Get artist information
  const artist = await getArtist(username)

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      {/* Show fallback UI while the Playlists component is loading */}
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        {/* Pass the artist ID to the Playlists component */}
        &lt;Playlists artistID={artist.id} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Playlists({ artistID }) {
  // Use the artist ID to fetch playlists
  const playlists = await getArtistPlaylists(artistID)

  return (
    &lt;ul&gt;
      {playlists.map((playlist) =&gt; (
        &lt;li key={playlist.id}&gt;{playlist.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>In this example, <code>&lt;Suspense&gt;</code> allows the playlists to stream in after the artist data loads. However, the page still waits for the artist data before displaying anything. To prevent this, you can wrap the entire page component in a <code>&lt;Suspense&gt;</code> boundary (for example, using a <a href="#/docs/app/getting-started/fetching-data#with-loadingjs"><code>loading.js</code> file</a>) to show a loading state immediately.</p>
<p>Ensure your data source can resolve the first request quickly, as it blocks everything else. If you can't optimize the request further, consider <a href="#/docs/app/getting-started/caching">caching</a> the result if the data changes infrequently.</p>
<h3 id="parallel-data-fetching">Parallel data fetching</h3>
<p>Parallel data fetching happens when data requests in a route are eagerly initiated and start at the same time.</p>
<p>By default, <a href="#/docs/app/getting-started/layouts-and-pages">layouts and pages</a> are rendered in parallel. So each segment starts fetching data as soon as possible.</p>
<p>However, within <em>any</em> component, multiple <code>async</code>/<code>await</code> requests can still be sequential if placed after the other. For example, <code>getAlbums</code> will be blocked until <code>getArtist</code> is resolved:</p>
<pre data-lang='tsx title="app/artist/[username]/page.tsx"'><code>import { getArtist, getAlbums } from '@/app/lib/data'

export default async function Page({ params }) {
  // These requests will be sequential
  const { username } = await params
  const artist = await getArtist(username)
  const albums = await getAlbums(username)
  return &lt;div&gt;{artist.name}&lt;/div&gt;
}</code></pre>
<p>Start multiple requests by calling <code>fetch</code>, then await them with <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"><code>Promise.all</code></a>. Requests begin as soon as <code>fetch</code> is called.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={3,8,24} title="app/artist/[username]/page.tsx"'><code>import Albums from './albums'

async function getArtist(username: string) {
  const res = await fetch(\`https://api.example.com/artist/\${username}\`)
  return res.json()
}

async function getAlbums(username: string) {
  const res = await fetch(\`https://api.example.com/artist/\${username}/albums\`)
  return res.json()
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ username: string }&gt;
}) {
  const { username } = await params

  // Initiate requests
  const artistData = getArtist(username)
  const albumsData = getAlbums(username)

  const [artist, albums] = await Promise.all([artistData, albumsData])

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      &lt;Albums list={albums} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={3,8,20} title="app/artist/[username]/page.js"'><code>import Albums from './albums'

async function getArtist(username) {
  const res = await fetch(\`https://api.example.com/artist/\${username}\`)
  return res.json()
}

async function getAlbums(username) {
  const res = await fetch(\`https://api.example.com/artist/\${username}/albums\`)
  return res.json()
}

export default async function Page({ params }) {
  const { username } = await params

  // Initiate requests
  const artistData = getArtist(username)
  const albumsData = getAlbums(username)

  const [artist, albums] = await Promise.all([artistData, albumsData])

  return (
    &lt;&gt;
      &lt;h1&gt;{artist.name}&lt;/h1&gt;
      &lt;Albums list={albums} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If one request fails when using <code>Promise.all</code>, the entire operation will fail. To handle this, you can use the <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled"><code>Promise.allSettled</code></a> method instead.</p>
</blockquote>
<h3 id="reusing-data-with-reactcache">Reusing data with <code>React.cache</code></h3>
<p>For data access that does not use <code>fetch</code>, such as an ORM or database query, wrap the function in <a href="https://react.dev/reference/react/cache"><code>React.cache</code></a>. Multiple components can then call the function within the same request while sharing one result:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/user.ts"'><code>import { cache } from 'react'
import { db, eq, users } from '@/lib/db'

export const getUser = cache(async (id: string) =&gt; {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/user.js"'><code>import { cache } from 'react'
import { db, eq, users } from '@/lib/db'

export const getUser = cache(async (id) =&gt; {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
})</code></pre>
<p>Server Components can call <code>getUser()</code> directly:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { getUser } from '../lib/user'

export default async function DashboardPage() {
  const user = await getUser('1')

  if (!user) {
    return null
  }

  return &lt;h1&gt;Dashboard for {user.name}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { getUser } from '../lib/user'

export default async function DashboardPage() {
  const user = await getUser('1')

  if (!user) {
    return null
  }

  return &lt;h1&gt;Dashboard for {user.name}&lt;/h1&gt;
}</code></pre>
<p>Since <code>getUser</code> is wrapped with <code>React.cache</code>, calls with the same <code>id</code> within one request return the same memoized result.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="https://react.dev/reference/react/cache#caveats"><code>React.cache</code></a> is scoped to the current request only. Each request gets its own memoization scope with no sharing between requests.</p>
</blockquote>
<h3 id="preloading-data">Preloading data</h3>
<p>When a component renders after other blocking work, its data request starts late even if the request inputs are already available. Preloading starts the request earlier so it can run in parallel with that work and avoid a request waterfall.</p>
<p>To preload data, call the data-fetching function without <code>await</code> before blocking work, then call the same function in the component that consumes the result.</p>
<p>The data-fetching function must deduplicate matching calls so the component can reuse the request started during preloading. Use one of the following approaches:</p>
<ul>
<li>For <code>fetch</code>, <a href="#/docs/app/api-reference/functions/fetch#memoization">identical requests are memoized automatically</a>.</li>
<li>For an ORM or database, wrap the data-fetching function in <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache"><code>React.cache</code></a>.</li>
<li>With Cache Components, add <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a> to the data-fetching function. If the function reads request APIs such as <code>cookies()</code> or <code>headers()</code>, use <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a>.</li>
</ul>
<p>In production, matching calls to a private Cache Function can reuse the same result within one request. This lets a component reuse a request started during preloading without storing the result in a server cache across requests.</p>
<p>Keep the preload function next to the component that consumes the data. This makes the dependency easier to find if you move or remove the component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/item/[id]/item.tsx"'><code>async function getItem(id: string) {
  const res = await fetch(\`https://api.example.com/items/\${id}\`)
  return res.json()
}

export const preload = (id: string) =&gt; {
  void getItem(id)
}

export default async function Item({ id }: { id: string }) {
  const item = await getItem(id)
  return &lt;div&gt;{item.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/item/[id]/item.js"'><code>async function getItem(id) {
  const res = await fetch(\`https://api.example.com/items/\${id}\`)
  return res.json()
}

export const preload = (id) =&gt; {
  void getItem(id)
}

export default async function Item({ id }) {
  const item = await getItem(id)
  return &lt;div&gt;{item.name}&lt;/div&gt;
}</code></pre>
<p>Call <code>preload()</code> before another blocking request to start loading the item earlier:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/item/[id]/page.tsx"'><code>import Item, { preload } from './item'
import { checkIsAvailable } from '@/app/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params

  preload(id)
  const isAvailable = await checkIsAvailable(id)

  return isAvailable ? &lt;Item id={id} /&gt; : null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/item/[id]/page.js"'><code>import Item, { preload } from './item'
import { checkIsAvailable } from '@/app/lib/data'

export default async function Page({ params }) {
  const { id } = await params

  preload(id)
  const isAvailable = await checkIsAvailable(id)

  return isAvailable ? &lt;Item id={id} /&gt; : null
}</code></pre>
<p>The item request continues while <code>checkIsAvailable()</code> runs. If the page renders <code>&lt;Item&gt;</code>, the identical <code>fetch</code> call reuses the request that <code>preload()</code> started.</p>
<h2 id="next-steps">Next steps</h2>
<p>Learn more about advanced data-fetching patterns and the features mentioned in this page.</p>
<ul>
<li><a href="#/docs/app/guides/single-page-applications">SPAs</a>: Next.js fully supports building Single-Page Applications (SPAs).</li>
<li><a href="#/docs/app/guides/data-security">Data Security</a>: Learn the built-in data security features in Next.js and learn best practices for protecting your application's data.</li>
<li><a href="#/docs/app/api-reference/functions/fetch">fetch</a>: API reference for the extended fetch function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/logging">logging</a>: Configure logging behavior in the terminal when running Next.js in development mode, including fetch logging, incoming requests, and forwarding browser console logs to the terminal.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/taint">taint</a>: Enable tainting Objects and Values.</li>
</ul>
`
})
