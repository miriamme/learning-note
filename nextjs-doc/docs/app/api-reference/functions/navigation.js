registerDocument("/docs/app/api-reference/functions/navigation", {
  ko: `<p><code>await navigation()</code> 호출은 앱 쉘과 링크 프리팹에서 실행 시간을 유지. 사용자가 탐색 할 때 작업 실행, 가장 가까운 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계의 가을은 출력에 렌더링. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<p><code>navigation()</code>을 사용하여 생성하고 탐색 할 때까지 기다리는 값 비싼 콘텐츠. 정적 사전 렌더링은 여전히 출력에 내용을 포함하므로 정적 prefetch에 표시 할 수 있습니다.</p>
<h2 id="usage">사용법</h2>
<p>함수는 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>가 필요하며, 그없이 던집니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 사용하여 루트에 대해 의미하며, 이는 Partial Prefetching을 채택하여 항상 글로벌 또는 한 가지 경로로 활성화 할 수 있습니다. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ adopting Partial Prefetching</a></p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>Partial Prefetching을 사용하여 Next.js는 클라이언트 탐색 중에 단계에서 서버 렌더링 출력을로드합니다. 이들은 경로의 탐색 단계입니다. <a href="#/docs/app/glossary#navigation-stages">↗ navigation stages</a></p>
<ol>
<li>기본적으로 <code>&lt;Link&gt;</code>은 URL에 따라 달라지는 루트의 일부를 보유하는 <a href="#/docs/app/glossary#app-shell">App Shell</a>을로드합니다.</li>
<li>옵션 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>은 링크의 URL에 따라 내용이로드 할 수 있습니다.</li>
<li>사용자의 링크가 끝나면 탐색은 경로의 나머지를 렌더링합니다.</li>
</ol>
<p>런타임 렌더링 중, <code>navigation()</code>을 기다리는 동안 앱 쉘과 링크 프리팹의 콘텐츠를 유지하므로 탐색 중에 렌더링합니다. 정체되는 prerenders는 아직도 내용을 포함할 수 있습니다. 특정 링크의 클릭 전에로드하려면 Prefetching deferred 콘텐츠를 볼 수 있습니다. <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">↗ 가능한 탐색을 위한 Prefetching deferred 내용</a></p>
<p>부분적인 Prefetching 없이, <code>navigation()</code>는 아직도 기본 <code>&lt;Link&gt;</code>를 위한 내용을, 그러나 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>는 전체적인 경로을, 포함되는 deferred 내용, 항법과 동일하게 묶습니다.</p>
<p>앱 쉘에서 콘텐츠를 유지하려면 여전히 per-link prefetch에서 포함, <a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a>을 사용합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>navigation()</code> 디스패시터는 1개의 서브트리를 갖는다. 프론트 앱 쉘과 정적 링크가 필요하기 때문에 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#prefetch">ensureStatic = 'prefetch'</a> 를 사용하세요. 작업한 예에 맞는 페이지를 유지해 보세요. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
</blockquote>
<p><code>navigation()</code> 위의 모든 것은 앱 쉘 또는 퍼 링크 프리 치를 렌더링 할 수 있으며 탐색을 위해 대기 중 모든 것을 볼 수 있습니다. Deferral은 다음과 같은 트리와 함께 기다리고있는 컴포넌트에 도달합니다. sibling 분지는 기존 행동을 유지합니다. 이 코드를 끊어지기 위, <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>의 컴포넌트를 감싸:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={20} title="app/post/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, navigation } from 'next/cache'

export default function Page({ params }: PageProps&lt;'/post/[slug]'&gt;) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
        &lt;PostBody params={params} /&gt; {/* in a per-link prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        {/* the fallback is in the prefetch, the comments are not */}
        &lt;Comments params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Comments({ params }: { params: Promise&lt;{ slug: string }&gt; }) {
  await navigation() // runtime work below renders on navigation
  const { slug } = await params
  const sort = (await cookies()).get('comment-sort')?.value ?? 'newest'
  const items = await getComments(slug, sort)
  return &lt;CommentList items={items} /&gt;
}

async function getComments(slug: string, sort: string) {
  'use cache'
  cacheLife('hours')
  return db.comments.list({ slug, sort })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={20} title="app/post/[slug]/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, navigation } from 'next/cache'

export default function Page({ params }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
        &lt;PostBody params={params} /&gt; {/* in a per-link prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        {/* the fallback is in the prefetch, the comments are not */}
        &lt;Comments params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Comments({ params }) {
  await navigation() // runtime work below renders on navigation
  const { slug } = await params
  const sort = (await cookies()).get('comment-sort')?.value ?? 'newest'
  const items = await getComments(slug, sort)
  return &lt;CommentList items={items} /&gt;
}

async function getComments(slug, sort) {
  'use cache'
  cacheLife('hours')
  return db.comments.list({ slug, sort })
}</code></pre>
<p>댓글은 슬러그에 의해 태워, 그래서 그들을 미리 덮어 당 링크 prefetch를 취할 것입니다. 그 데이터 액세스가 그들에게 prefetch에서 유지하기 전에 <code>navigation()</code>을 잉여, 그래서 그들은 사용자 탐색 때 렌더링.</p>
<p>슬러그와 쿠키는 <code>navigation()</code> 아래에 모두 읽혀 있으며, 인수로 전달되므로, <code>getComments</code> 캐시는 게시물 당 및 정렬 순서에 따라서 방문자당. URL은 deferred content 렌더링 시간에 의해 해결됩니다, 그래서 <code>params</code>는 <code>navigation()</code> 아래에 사용할 수 있습니다.</p>
<p><code>getComments</code>가 여기에 있기 때문에 아래 함수에 대한 지시를 넣어. 캐시된 범위 내에서 Awaiting 항법 (), <a href="#/docs/app/api-reference/directives/use-cache">사용 캐시</a> 또는 캐시를 사용: 개인, 허용되지 않습니다. <a href="#/docs/app/api-reference/directives/use-cache-private">↗ 사용 캐시: 개인</a></p>
<h2 id="how-navigation-differs-from-connection"><code>navigation()</code>이 <code>connection()</code>와 다릅니다.</h2>
<p><a href="#/docs/app/api-reference/functions/connection">connection()</a> 함수는 실제 요청을 기다립니다. 다음과 같은 코드는 사전 렌더링과 모든 prefetch에서 제외되므로 정적 출력에서 나타나지 않습니다.</p>
<p>Awaiting <code>navigation()</code>은 로드를 따르는 코드만 변경합니다. 정적 사전 렌더링은 여전히 포함되며 <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">prefetch="navigation"</a> 링크는 클릭 전에로드 할 수 있습니다.</p>
<p><code>connection()</code>을 사용하면 실제 요청을 실행해야 합니다. 작업이 재사용 할 때 <code>navigation()</code>를 사용하지만 사용자가 탐색 할 때까지 기다리십시오.</p>
<h2 id="when-to-use-it">사용할 때</h2>
<p>아래의 내용이 비싸면 <code>navigation()</code>을 사용하여 App Shell과 per-link prefetches를 생성하지 않아야 합니다.</p>
<p>실행 시간 앱 쉘 또는 실행 시간 당 링크 프리 치를 실행하는 코드, 그래서 사용자의 탐색까지 업스트림 요청이 발급되지 않습니다.</p>
<p>콘텐츠가 깨지지 않는 것은 또한 prefetches에서 그것을 유지하지만 캐시 수명을 포기합니다.</p>
<p><code>navigation()</code>로 콘텐츠는 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>로 캐시되어 평생을 부여하고 탐색에 흩어지게 될 수 있습니다. <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 시간의 5 분 이상 및 클라이언트 측 라우터가 처음에 사용자가 경로로 탐색 한 후 재사용됩니다. 아래, 짧은 수명은 앱 쉘에서 유지하므로 각 탐색은 다시 태깅합니다. <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ short lifetime keeps it out of the App Shell</a></p>
<h3 id="keeping-a-routes-prefetch-static">경로의 prefetch static을 유지</h3>
<p><a href="#/docs/app/api-reference/functions/cookies">cookies()</a>, <a href="#/docs/app/api-reference/functions/headers">headers()</a>, <code>params</code>, <code>searchParams</code>의 모든 읽기가 <code>navigation()</code> 아래 앉아서 미리 읽을 때, 미리 읽는 것은 정적 출력보다 더 생성 할 수 없습니다, 그래서 프리 펫은 대신 그 출력에서 제공됩니다. 이 방법을 형성하는 것은 선택적 최적화: 정적 응답은 CDN에서 캐시 될 수 있으므로, 경로에 연결은 서버 CPU가 전혀 없습니다.</p>
<pre data-lang='tsx highlight={17} title="app/feed/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { navigation } from 'next/cache'

export default function Page() {
  return (
    &lt;&gt;
      &lt;FeedHeader /&gt; {/* static, and so is the whole prefetch */}
      &lt;Suspense fallback={&lt;p&gt;Loading stories...&lt;/p&gt;}&gt;
        &lt;Stories /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Stories() {
  await navigation()
  const topic = (await cookies()).get('topic')?.value ?? 'all'
  return &lt;StoryList items={await getStories(topic)} /&gt;
}</code></pre>
<h3 id="prefetching-deferred-content-for-a-likely-navigation">가능한 탐색을 위한 Prefetching deferred 내용</h3>
<p>앱 쉘과 링크의 프리팹은 대부분의 링크의 올바른 출발점입니다. <code>prefetch="navigation"</code>을 <code>&lt;Link&gt;</code>로 설정하면 <code>navigation()</code>로 이미 흩어져있는 경로에 대한 링크 refinement입니다. 링크를 위해 사용하려면 다음 포스트와 같은 다음 클릭하기 전에 deferred 콘텐츠를로드 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/post/[slug]/next-post.tsx"'><code>import Link from 'next/link'

export function NextPost({ slug }: { slug: string }) {
  return (
    &lt;Link href={\`/post/\${slug}\`} prefetch="navigation"&gt;
      Next post
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/post/[slug]/next-post.js"'><code>import Link from 'next/link'

export function NextPost({ slug }) {
  return (
    &lt;Link href={\`/post/\${slug}\`} prefetch="navigation"&gt;
      Next post
    &lt;/Link&gt;
  )
}</code></pre>
<p>포스트 페이지에서, prefetch는 과거 <code>navigation()</code>에 도달하지만, uncached 데이터가 없습니다 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7,10} title="app/post/[slug]/page.tsx"'><code>import { Suspense } from 'react'

export default function Page({ params }: PageProps&lt;'/post/[slug]'&gt;) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        &lt;Comments params={params} /&gt; {/* in the prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading views...&lt;/p&gt;}&gt;
        &lt;ViewCount params={params} /&gt; {/* renders on navigation */}
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function ViewCount({ params }: { params: Promise&lt;{ slug: string }&gt; }) {
  const { slug } = await params
  const views = await getViewCount(slug)
  return &lt;p&gt;{views} views&lt;/p&gt;
}

async function getViewCount(slug: string) {
  return db.views.count({ slug }) // uncached, read on every request
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7,10} title="app/post/[slug]/page.js"'><code>import { Suspense } from 'react'

export default function Page({ params }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        &lt;Comments params={params} /&gt; {/* in the prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading views...&lt;/p&gt;}&gt;
        &lt;ViewCount params={params} /&gt; {/* renders on navigation */}
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function ViewCount({ params }) {
  const { slug } = await params
  const views = await getViewCount(slug)
  return &lt;p&gt;{views} views&lt;/p&gt;
}

async function getViewCount(slug) {
  return db.views.count({ slug }) // uncached, read on every request
}</code></pre>
<p>의견은 위의 예에서 <code>Comments</code> 컴포넌트에서 나온다. 이는 <code>navigation()</code>를 기다리기 전에 데이터가 읽기 전에, 그래서 그들은 곧 사용자 탐색으로 나타납니다. 보기 수는 깨지지 않습니다. 그래서 여전히 탐색에 렌더링합니다. <a href="#/docs/app/api-reference/functions/navigation#usage">↗ example above</a></p>
<p>deferred content reads request data, such as cookies or a param that was not prerendered, 이들 prefetches의 각각은 서버 렌더링 하나 사용자 및 하나의 링크, 그래서 무게를 다하는 방법에 대해 자주 사용자의 링크를 따라.</p>
<p>요청 데이터를 읽지 않은 콘텐츠를 디퍼링하는 것은 이미 빌드의 정적 출력에서, 그래서 어떤 링크가 선택하지 않고로드합니다. 전체 경로에 대해 그 것을 요구하려면 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation">ensureStatic = 'navigation'</a>을 설정하십시오.</p>
<p>Partial Prefetching 없이 <code>prefetch="navigation"</code>은 <code>prefetch={true}</code>와 같이 동작합니다. 코드에서 동일한 prefetch를 시작하려면, <a href="#/docs/app/api-reference/functions/use-router#routerprefetch">router.prefetch(href, { kind: 'navigation' })</a>를 호출합니다.</p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li>함수는 페이지의 초기 부하에 영향을 미치지 않습니다.</li>
<li>Navigation: 엠에디터 도움말: 엠에디터 도움말: 엠에디터 도움말: FAQ 그들은 선지자에 해결되지 않기 때문에 그 접근은 무시됩니다.</li>
<li><code>&lt;Suspense&gt;</code> 경계선 바깥쪽으로 전화하면 개발의 즉각적인 통찰력을 제공합니다. 완전히 사전 렌더링 된 경로는 비범죄이지만, insight는 경로가 나중에 실행 시간을 렌더링하는 경우 해당 콜이 떨어지지 않고 콘텐츠를 방어 할 수 있다는 것을 식별합니다. <a href="https://nextjs.org/docs/messages/instant-navigation-stage">↗ Instant Insight</a></li>
<li><code>use cache</code>, <code>use cache: private</code>, <a href="#/docs/app/api-reference/functions/unstable_cache">unstable_cache()</a>, <a href="#/docs/app/api-reference/functions/after">after()</a>, <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>, 또는 클라이언트 컴포넌트가 발생하면 호출됩니다.</li>
</ul>
<h2 id="reference">레퍼런스</h2>
<h3 id="type">타입</h3>
<pre data-lang="ts"><code>function navigation(): Promise&lt;void&gt;</code></pre>
<h3 id="parameters">매개변수</h3>
<ul>
<li>함수는 어떤 매개변수를 받아들이지 않습니다.</li>
</ul>
<h3 id="returns">반환값</h3>
<p><code>Promise&lt;void&gt;</code>. 그것은 소모되지 않습니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>navigation</code>은 이전의 카나리아 릴리스에서 사용되는 <code>unstable_navigation</code> 이름을 대체합니다.</td>
</tr>
</tbody></table>
<ul>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li>페이지를 유지 static: 선택된 경로 출력을 설정으로 앱 변경. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: prefetch 함수를 가진 per-link prefetch 또는 항법까지 defer 주근처 작업.</li>
<li>연결: 연결 기능을 위한 API 참고. <a href="#/docs/app/api-reference/functions/connection">↗ connection</a></li>
<li>부분표시: 각 경로의 정적 부분만 묶기 위해서 기본 링크 prefetch 동작을 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></li>
</ul>
`,
  en: `<p>Calling <code>await navigation()</code> keeps runtime work below it out of the <a href="#/docs/app/glossary#app-shell">App Shell</a> and per-link prefetches. The work runs when the user navigates, while the fallback of the nearest <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary renders in the prefetched output.</p>
<p>Use <code>navigation()</code> for reusable content that is expensive to generate and should wait until navigation. Static prerenders still include the content in their output, so it can appear in a static prefetch.</p>
<h2 id="usage">Usage</h2>
<p>The function requires <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, and throws without it. It is meant for routes using <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, which you can enable globally or one route at a time by <a href="#/docs/app/guides/adopting-partial-prefetching">adopting Partial Prefetching</a>.</p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>With Partial Prefetching enabled, Next.js loads server-rendered output in stages, before and during a client navigation. These are the route's <a href="#/docs/app/glossary#navigation-stages">navigation stages</a>:</p>
<ol>
<li>A default <code>&lt;Link&gt;</code> loads the <a href="#/docs/app/glossary#app-shell">App Shell</a>, which holds the part of the route that does not depend on the URL.</li>
<li>An optional <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> can also load content that depends on the link's URL.</li>
<li>When the user follows the link, the navigation renders the rest of the route.</li>
</ol>
<p>During runtime rendering, awaiting <code>navigation()</code> keeps content out of the App Shell and per-link prefetches, so it renders during navigation. Static prerenders can still include the content. To load it before the click for a specific link, see <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">Prefetching deferred content for a likely navigation</a>.</p>
<p>Without Partial Prefetching, <code>navigation()</code> still defers the content for a default <code>&lt;Link&gt;</code>, but <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> fetches the whole route, deferred content included, the same as a navigation.</p>
<p>To keep content out of the App Shell while still including it in a per-link prefetch, use <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>navigation()</code> defers one subtree. To require a static App Shell and static per-link prefetches across the route, use <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#prefetch"><code>ensureStatic = 'prefetch'</code></a>. See <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a> for a worked example.</p>
</blockquote>
<p>Everything above <code>navigation()</code> can render in the App Shell or a per-link prefetch, while everything below waits for navigation. Deferral is scoped to the component that awaits it and the tree below: sibling branches keep their existing behavior. Place it above the code to defer, and wrap the component in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={20} title="app/post/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, navigation } from 'next/cache'

export default function Page({ params }: PageProps&lt;'/post/[slug]'&gt;) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
        &lt;PostBody params={params} /&gt; {/* in a per-link prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        {/* the fallback is in the prefetch, the comments are not */}
        &lt;Comments params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Comments({ params }: { params: Promise&lt;{ slug: string }&gt; }) {
  await navigation() // runtime work below renders on navigation
  const { slug } = await params
  const sort = (await cookies()).get('comment-sort')?.value ?? 'newest'
  const items = await getComments(slug, sort)
  return &lt;CommentList items={items} /&gt;
}

async function getComments(slug: string, sort: string) {
  'use cache'
  cacheLife('hours')
  return db.comments.list({ slug, sort })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={20} title="app/post/[slug]/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, navigation } from 'next/cache'

export default function Page({ params }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
        &lt;PostBody params={params} /&gt; {/* in a per-link prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        {/* the fallback is in the prefetch, the comments are not */}
        &lt;Comments params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Comments({ params }) {
  await navigation() // runtime work below renders on navigation
  const { slug } = await params
  const sort = (await cookies()).get('comment-sort')?.value ?? 'newest'
  const items = await getComments(slug, sort)
  return &lt;CommentList items={items} /&gt;
}

async function getComments(slug, sort) {
  'use cache'
  cacheLife('hours')
  return db.comments.list({ slug, sort })
}</code></pre>
<p>Comments are fetched by slug, so prefetching them would take a per-link prefetch. Awaiting <code>navigation()</code> before that data access keeps them out of the prefetch, so they render when the user navigates.</p>
<p>The slug and the cookie are both read below <code>navigation()</code> and passed as arguments, so <code>getComments</code> caches per post and sort order rather than per visitor. The URL is resolved by the time the deferred content renders, so <code>params</code> is available below <code>navigation()</code>.</p>
<p>Put the directive on a function called below it, as <code>getComments</code> does here. Awaiting <code>navigation()</code> inside a cached scope, such as <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a>, is not allowed.</p>
<h2 id="how-navigation-differs-from-connection">How <code>navigation()</code> differs from <code>connection()</code></h2>
<p>The <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> function waits for a real request. The code that follows is excluded from prerendering and from every prefetch, so it never appears in static output.</p>
<p>Awaiting <code>navigation()</code> changes only when the code that follows loads. Static prerenders still include it, and a <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation"><code>prefetch="navigation"</code></a> link can load it before the click.</p>
<p>Use <code>connection()</code> when the work must run for a real request. Use <code>navigation()</code> when the work is reusable but should wait until the user navigates.</p>
<h2 id="when-to-use-it">When to use it</h2>
<p>Use <code>navigation()</code> when the content below it is expensive to produce and neither the App Shell nor per-link prefetches should generate it.</p>
<p>Neither the runtime App Shell nor a runtime per-link prefetch runs that code, so its upstream requests are not issued until the user navigates.</p>
<p>Leaving content uncached also keeps it out of prefetches, but gives up its cache lifetime.</p>
<p>With <code>navigation()</code> the content can be cached with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>, given a lifetime, and deferred to the navigation. Give it a <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time of five minutes or more and the client-side router reuses it after the first time a user navigates into the route. Below that, a <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">short lifetime keeps it out of the App Shell</a>, so each navigation fetches it again.</p>
<h3 id="keeping-a-routes-prefetch-static">Keeping a route's prefetch static</h3>
<p>When every read of <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>, <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a>, <code>params</code>, and <code>searchParams</code> sits below <code>navigation()</code>, the prerender a prefetch would trigger cannot produce more than the static output the build already generated, so the prefetch is served from that output instead. Shaping a route this way is an optional optimization: a static response can be cached in a CDN, so a link into the route costs no server CPU at all.</p>
<pre data-lang='tsx highlight={17} title="app/feed/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { navigation } from 'next/cache'

export default function Page() {
  return (
    &lt;&gt;
      &lt;FeedHeader /&gt; {/* static, and so is the whole prefetch */}
      &lt;Suspense fallback={&lt;p&gt;Loading stories...&lt;/p&gt;}&gt;
        &lt;Stories /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Stories() {
  await navigation()
  const topic = (await cookies()).get('topic')?.value ?? 'all'
  return &lt;StoryList items={await getStories(topic)} /&gt;
}</code></pre>
<h3 id="prefetching-deferred-content-for-a-likely-navigation">Prefetching deferred content for a likely navigation</h3>
<p>The App Shell and per-link prefetches are the right starting point for most links. Setting <code>prefetch="navigation"</code> on a <code>&lt;Link&gt;</code> is a per-link refinement for a route that already defers work with <code>navigation()</code>. Use it for a link the user is likely to follow, such as the next post in a series, to load the deferred content before the click:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/post/[slug]/next-post.tsx"'><code>import Link from 'next/link'

export function NextPost({ slug }: { slug: string }) {
  return (
    &lt;Link href={\`/post/\${slug}\`} prefetch="navigation"&gt;
      Next post
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/post/[slug]/next-post.js"'><code>import Link from 'next/link'

export function NextPost({ slug }) {
  return (
    &lt;Link href={\`/post/\${slug}\`} prefetch="navigation"&gt;
      Next post
    &lt;/Link&gt;
  )
}</code></pre>
<p>On the post page, the prefetch reaches past <code>navigation()</code>, but not past uncached data:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7,10} title="app/post/[slug]/page.tsx"'><code>import { Suspense } from 'react'

export default function Page({ params }: PageProps&lt;'/post/[slug]'&gt;) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        &lt;Comments params={params} /&gt; {/* in the prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading views...&lt;/p&gt;}&gt;
        &lt;ViewCount params={params} /&gt; {/* renders on navigation */}
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function ViewCount({ params }: { params: Promise&lt;{ slug: string }&gt; }) {
  const { slug } = await params
  const views = await getViewCount(slug)
  return &lt;p&gt;{views} views&lt;/p&gt;
}

async function getViewCount(slug: string) {
  return db.views.count({ slug }) // uncached, read on every request
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7,10} title="app/post/[slug]/page.js"'><code>import { Suspense } from 'react'

export default function Page({ params }) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading comments...&lt;/p&gt;}&gt;
        &lt;Comments params={params} /&gt; {/* in the prefetch */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading views...&lt;/p&gt;}&gt;
        &lt;ViewCount params={params} /&gt; {/* renders on navigation */}
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function ViewCount({ params }) {
  const { slug } = await params
  const views = await getViewCount(slug)
  return &lt;p&gt;{views} views&lt;/p&gt;
}

async function getViewCount(slug) {
  return db.views.count({ slug }) // uncached, read on every request
}</code></pre>
<p>The comments come from the <code>Comments</code> component in the <a href="#/docs/app/api-reference/functions/navigation#usage">example above</a>, which awaits <code>navigation()</code> before reading its data, so they appear as soon as the user navigates. The view count is uncached, so it still renders on the navigation.</p>
<p>When the deferred content reads request data, such as cookies or a param that was not prerendered, each of these prefetches is a server render for one user and one link, so weigh it against how often users follow the link.</p>
<p>Deferred content that reads no request data is already in the build's static output, so any link loads it without the opt-in. To require that for the whole route, set <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation"><code>ensureStatic = 'navigation'</code></a>.</p>
<p>Without Partial Prefetching, <code>prefetch="navigation"</code> behaves like <code>prefetch={true}</code>. To start the same prefetch from code, call <a href="#/docs/app/api-reference/functions/use-router#routerprefetch"><code>router.prefetch(href, { kind: 'navigation' })</code></a>.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>The function has no effect on the initial load of a page.</li>
<li>Reading <code>cookies()</code> or <code>headers()</code> below <code>navigation()</code> does not make the App Shell or per-link prefetches render per request, so they can still be served from static output. Those accesses are ignored, because they would not have resolved in a prefetch either.</li>
<li>A call outside a <code>&lt;Suspense&gt;</code> boundary surfaces an <a href="https://nextjs.org/docs/messages/instant-navigation-stage">Instant Insight</a> in development. A fully prerendered route is unaffected, but the insight identifies that the call would defer content without a fallback if the route later requires runtime rendering.</li>
<li>Calling it inside <code>use cache</code>, <code>use cache: private</code>, <a href="#/docs/app/api-reference/functions/unstable_cache"><code>unstable_cache()</code></a>, <a href="#/docs/app/api-reference/functions/after"><code>after()</code></a>, <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>, or a Client Component throws.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="type">Type</h3>
<pre data-lang="ts"><code>function navigation(): Promise&lt;void&gt;</code></pre>
<h3 id="parameters">Parameters</h3>
<ul>
<li>The function does not accept any parameters.</li>
</ul>
<h3 id="returns">Returns</h3>
<p>A <code>Promise&lt;void&gt;</code>. It is not meant to be consumed.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>navigation</code> introduced, replacing the <code>unstable_navigation</code> name used in earlier canary releases.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>: Keep selected route output static as your app changes.</li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: Defer runtime work until a per-link prefetch or navigation with the prefetch function.</li>
<li><a href="#/docs/app/api-reference/functions/connection">connection</a>: API Reference for the connection function.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a>: Configure the default link prefetch behavior to fetch only the static parts of each route.</li>
</ul>
`
})
