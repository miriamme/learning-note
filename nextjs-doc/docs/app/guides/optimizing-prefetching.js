registerDocument("/docs/app/guides/optimizing-prefetching", {
  ko: `<p>Prefetching은 경로의 JavaScript, CSS 및 RSC 페이로드를 다운로드하여 사용자가 탐색하기 전에 라우터는 라운드 여행을 기다리지 않고 다음 경로를 렌더링 할 수 있습니다. Prefetching 가이드는 App Router prefetches가 기본적으로 다르는 것을 다룹니다. <a href="#/docs/app/guides/prefetching">↗ Prefetching guide</a></p>
<p>Cache 컴포넌트 및 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 통해 Next.js는 클라이언트 탐색 중에 단계에 서버 렌더링 출력을로드합니다. 이들은 루트의 탐색 단계입니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a> <a href="#/docs/app/glossary#navigation-stages">↗ navigation stages</a></p>
<ol>
<li><a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>은 루트의 앱 쉘을로드합니다. <a href="#/docs/app/api-reference/functions/cookies">cookies()</a> 또는 <a href="#/docs/app/api-reference/functions/headers">headers()</a>를 읽는 경로에 대한 경로를 위해 경로를 따라 경로를 붙입니다. 동일한 경로에 링크가 공유됩니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></li>
<li><a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>, 또는 <a href="#/docs/app/api-reference/functions/use-router">router.prefetch(href, { kind: 'full' })</a>, 또한 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> 및 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params</a>와 같은 링크의 <a href="#/docs/app/glossary#url-data">URL 데이터</a>에 따라 정적 또는 캐시 된 콘텐츠를로드합니다. 공유 쉘이 포함 될 수 있습니다.</li>
<li>사용자의 링크가 끝나면 탐색은 경로의 나머지를 렌더링합니다.</li>
</ol>
<p><a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a> 및 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a>를 사용하여 나중에 비싸게 작업합니다. 단계가 닿을 수 있도록 고정 페이지를 고정하십시오. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
<h2 id="use-the-optimizer-skill-recommended">최적화 기술을 사용 (추천)</h2>
<p><a href="#/docs/app/guides/ai-agents#next-partial-prefetching-optimizer">next-partial-prefetching-optimizer</a> 기술은 코딩 에이전트와이 가이드를 적용합니다. <code>instant()</code> 테스트에서 선택한 링크에 대한 준비해야 할 UI를 정의하고 현재 행동을 증명하고 녹색에 대한 테스트를 작동합니다. <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">↗ instant() test</a></p>
<p>기술을 설치</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-optimizer</code></pre>
<p>그런 다음 에이전트에게 즉시 사용할 수 있어야 소스, 목적지 및 UI를 제공합니다.</p>
<p>/ to /search?q=react로 나선이 닿을 때 검색 결과를 즉시 만드십시오. 다음 부분-prefetching-optimizer Skill을 사용하십시오.</p>
<p>Cache 컴포넌트 및 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a>이 최적화를 적용하기 전에: <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>이 루트가 아직 즉시 탐색을 위해 구조되지 않은 경우, 즉시 탐색 가이드를 시작으로 캐싱 구조를 검증합니다. <a href="#/docs/app/guides/instant-navigation">↗ Instant navigation guide</a></p>
<h2 id="resolve-url-data-at-prefetch-time">prefetch time에 URL 데이터를 해결</h2>
<p><code>&lt;Link prefetch={true}&gt;</code> 를 설정하여 네비게이션의 링크에 URL 데이터를 해결합니다. 이 목적지는 부분적인 Prefetching을 사용해야 하며, 부분적으로 활성화된 Prefetching 또는 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch#partial">prefetch = 'partial'</a> 를 사용하여 세그먼트당을 활성화해야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ Partial Prefetching</a></p>
<p>사용자 정의 링크, 라우터 호출.prefetch(href, { <code>kind</code>: 'full' }) 같은 링크 단계에 요청. 친절 한 옵션 요청 없이 라우터.prefetch(href) 호출.</p>
<p><code>/</code>의 사용자는 <code>/search?q=react</code> 및 <code>/search?q=next</code>에 대한 링크를 참조, <code>prefetch={true}</code>과의 각 선택 :</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;nav&gt;
      &lt;Link href="/search?q=react" prefetch={true}&gt;
        React
      &lt;/Link&gt;
      &lt;Link href="/search?q=next" prefetch={true}&gt;
        Next.js
      &lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><code>'auto'</code>은 <code>prefetch</code>를 omitting 또는 <code>undefined</code>을 전달하는 것과 동일합니다. 조건 표현에서 <code>'auto'</code>을 반환하여 기본 앱 쉘 <code>prefetch</code>를 유지해야 합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;Link href={href} prefetch={isFeatured ? true : 'auto'} /&gt;</code></pre>
<p><code>prefetch={false}</code>을 사용하시면 링크에 미리 표시할 수 있습니다.</p>
<p><code>/search</code> 페이지는 쿼리에 기반한 정적 헤드링과 <code>&lt;Results&gt;</code> 목록을 렌더링합니다. <code>search()</code> 함수 캐시는 쿼리에 의해 결과를 나중에 요청할 수 있습니다.</p>
<pre data-lang='tsx title="app/search/page.tsx"'><code>import { Suspense } from 'react'

export default function SearchPage({ searchParams }: PageProps&lt;'/search'&gt;) {
  return (
    &lt;&gt;
      &lt;h1&gt;Search&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ResultsSkeleton /&gt;}&gt;
        &lt;Results searchParams={searchParams} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Results({
  searchParams,
}: {
  searchParams: PageProps&lt;'/search'&gt;['searchParams']
}) {
  const { q } = await searchParams
  return &lt;ResultList items={await search(q)} /&gt;
}

async function search(q: string) {
  'use cache'
  return db.search(q)
}</code></pre>
<p><code>prefetch={true}</code>이 없다면 앱 쉘은 <code>&lt;h1&gt;</code>를 렌더링하고 <code>&lt;Results&gt;</code>의 fallback을 보여줍니다. 쿼리는 클릭 후 결과를 스트림합니다.</p>
<p><code>prefetch={true}</code>을 링크에서, 라우터는 클릭하기 전에 <code>&lt;Results&gt;</code>를 해결하는 링크 프리팹을 요청합니다. <code>q</code> 값은 링크의 URL에서 제공되며, 미리표시 시간에 알려지고, 캐시 <code>search(q)</code> 통화는 결과를 제공합니다. 사용자 클릭 시, 결과는 해당 결과를 표시하지 않고 즉시 렌더링됩니다.</p>
<p>Next.js는 uncached 읽을 때까지 prefetch에 정적 및 캐시 된 콘텐츠를 포함합니다. 그 후 주변 <code>&lt;Suspense&gt;</code> 경계에서 내리는 떨어짐을 포함합니다. 즉, 경계는 이미 즉시 탐색을위한 루트를 구축하는 곳. <a href="#/docs/app/guides/instant-navigation">↗ structuring the route for instant navigation</a></p>
<p>per-link prefetch를 생성하면 prefetchable 링크 당 서버 invocation이 링크를 통해 선택됩니다. 모든 콘텐츠가 statically 렌더링 할 수 있는 페이지에 Next.js는 대신 정적 캐시에서 prefetch를 제공합니다. 비정상 데이터에 액세스하는 페이지는 사전표시 당 생성됩니다. 접근이 탐색에 얽혀 있지 않는 한. <a href="#/docs/app/guides/optimizing-prefetching#keep-the-prefetch-static">↗ deferred to the navigation</a></p>
<blockquote>
<p>알아 두기</p>
<p>추운 캐시 (첫 번째 방문, 또는 만료 후)는 서버가 여전히 캐시 된 결과를 계산해야한다는 것을 의미합니다. 사용자는 첫 번째 탐색에로드 스피너를 볼 수 있습니다. 간행 탐색은 캐시가 따뜻해지기 때문에 즉시입니다.</p>
</blockquote>
<p><code>searchParams</code>처럼 <code>params</code>는 <code>&lt;Suspense&gt;</code> 경계를 필요로하며, 값이 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>에 의해 미리 정의됩니다. 일반적으로 알려진 파라m은 여전히 하나의 URL에 속합니다. <code>prefetch={true}</code>의 퍼 링크 프리팹은 값 <code>generateStaticParams</code>이 커버되지 않습니다.</p>
<h2 id="include-session-data-in-the-shell">Shell의 세션 데이터를 포함</h2>
<p><code>prefetch={true}</code>은 URL 데이터를 해결합니다. 세션 데이터는 별도로 처리됩니다. <code>"use cache: private"</code>를 통해 <code>cookies()</code> 또는 <code>headers()</code>를 읽는 경로는 세션 데이터를 포함, 클라이언트에 세션 당 캐시 및 퍼 링크 프리팹없이 탐색 할 수 있는 앱 쉘을 가져옵니다.</p>
<p>세션 데이터에 기반한 검색은 캐시 수명을 필요로하며, <code>search(q)</code>은 URL을 위해 수행했습니다. 쿠키를 읽는 대시보드를 가져 와서 내용을 기반으로합니다.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'

export default function DashboardLayout({
  children,
}: LayoutProps&lt;'/dashboard'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;nav&gt;Loading...&lt;/nav&gt;}&gt;
        &lt;UserNav /&gt;
      &lt;/Suspense&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>앱 쉘 렌더링은 세션 데이터를 읽을 수 있습니다. 그러나 <code>"use cache"</code>은 캐시 된 기능 내부 <code>cookies()</code>를 호출 할 수 있으므로 이러한 패턴 중 하나를 사용합니다.</p>
<ul>
<li>검색 결과가 많은 세션에서 공유될 때 추출 및 패스.</li>
<li><code>"use cache: private"</code> 때 그것은 하나에 묶어.</li>
</ul>
<h3 id="extract-and-pass">추출 및 패스</h3>
<p>캐시된 함수 밖에서 쿠키를 읽고 인수로 값을 전달합니다. <code>cookies()</code> 호출은 캐시 범위 밖에 머물며, 인수는 경계를 횡단하며, 캐시 함수는 세례적인 서명을 가지고 있습니다. 캐시 항목은 그 인수에 키 입력되며, 해당 값은 항목을 공유하는 세션입니다.</p>
<pre data-lang='tsx title="app/dashboard/user-nav.tsx"'><code>import { cookies } from 'next/headers'

async function UserNav() {
  const team = (await cookies()).get('team')?.value
  const topics = await getTopics(team)
  return (
    &lt;nav&gt;
      {topics.map((topic) =&gt; (
        &lt;a key={topic.id} href={topic.href}&gt;
          {topic.label}
        &lt;/a&gt;
      ))}
    &lt;/nav&gt;
  )
}

async function getTopics(team: string | undefined) {
  'use cache'
  return db.topics.forTeam(team)
}</code></pre>
<p>직접 방문시 <code>&lt;UserNav&gt;</code>은 룩업이 해결될 때까지 그 떨어짐을 보여줍니다. 탐색에, App Shell은 이미 해결했습니다. 팀 쿠키는 세션 데이터가 쉘을 읽을 수 있기 때문에. 동일한 팀의 세션이 캐시 입력을 공유하기 때문에 팀 카운트를 사용하여 데이터 스케일에 대한 트래픽은 세션 수 없습니다.</p>
<p>네비게이션 이후에는 캐싱 지시어가 여전히 스트림을 갖지 않는다. 쉘은 전체 페이지가 아닌 네비게이트를 미리 준비할 수 있는 것만을 보유한다. 캐싱 구조로만 발전한다.</p>
<h3 id="use-cache-private"><code>"use cache: private"</code></h3>
<p>한 세션에 묶을 때, <a href="#/docs/app/api-reference/directives/use-cache-private">"use cache: private"</a>을 사용합니다. 쿠키, 헤더 또는 다른 실행 데이터를 직접 읽는 기능에 캐시 수명을 할당합니다. 결과는 브라우저에서만 캐시되어 그 세션에 따라 다릅니다.</p>
<pre data-lang='tsx title="app/dashboard/user-nav.tsx"'><code>import { cookies } from 'next/headers'

async function UserNav() {
  const user = await getUser()
  return &lt;nav&gt;{user.name}&lt;/nav&gt;
}

async function getUser() {
  'use cache: private'
  const session = (await cookies()).get('session')?.value
  return db.users.findBySession(session)
}</code></pre>
<p><code>cookies()</code>은 <code>"use cache: private"</code>에서 작동하는 캐시된 함수 안에 살고 있습니다. runtime data가 호출 사이트에서 추출할 수 없는 경우 같은 패턴을 사용하십시오. 예를 들어, 인증  헬퍼는 <code>Date.now()</code>를 토큰의 만료로 비교할 수 있습니다. 또는 세션  헬퍼는 자체 코드 내에서 쿠키를 읽을 수 있습니다.</p>
<p>범위 내에서 모든 것은 동일한 일생을 공유합니다. 가능한 한 실행 데이터 액세스에 가까운 <code>"use cache: private"</code>을 찾습니다.</p>
<h2 id="defer-work-to-a-later-stage">나중에의 단계로 Defer 작업</h2>
<p>App Shell은 링크를 경로으로 공유합니다. 1 링크 프리팹은 <code>&lt;Link prefetch={true}&gt;</code> 또는 수동 <code>router.prefetch(href, { kind: 'full' })</code> 통화를 위해 실행되며, 사용자의 클릭이 실행될 때 탐색이 실행됩니다. 비싼 작업은 사용자가 결코 따르지 않는 링크에 대한 생성 가치가 없습니다.</p>
<p>Uncached 작업은 이미 prefetches에서 왼쪽. 캐시 할 수없는 작업을 위해, <code>next/cache</code>는 각 통화의 밑에 코드를 끊는 기능을 내보내기합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a>는 코드가 퍼 링크 프리피치 또는 탐색까지 흩어집니다.</li>
<li><a href="#/docs/app/api-reference/functions/navigation">navigation()</a>는 탐색 할 때까지 코드를 묶습니다.</li>
</ul>
<p>다음 다이어그램에서, 회색 dashed outline은 Suspense fallback을 표시하고, 파란색은 일단 렌더링 한 번 deferred 작업을 표시합니다.</p>
<p><img alt="The Shell, Prefetch, and Navigation stages, with bars showing that work below prefetch() renders from the per-link prefetch onward and work below navigation() renders only during navigation, while earlier stages show the Suspense fallback" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/navigation-stage-visual.png"/></p>
<p>두 함수는 runtime 렌더링 중에만 적용되므로 완전히 정적 경로를 변경하지 않습니다. 각 호출은 그것을 기다리고있는 컴포넌트와 그 컴포넌트의 후손을 갖는다. 이어버드 스테이지는 가장 가까운 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 떨어짐을 렌더링합니다. <a href="#/docs/app/api-reference/functions/connection">connection()</a>와는 달리, 정적 렌더링에서 하위 트리를 제외하지 않습니다. <code>navigation()</code>가 <code>connection()</code>와 어떻게 다릅니다. <a href="#/docs/app/api-reference/functions/navigation#how-navigation-differs-from-connection">↗ 내비게이션()은 연결과 다릅니다()</a></p>
<h3 id="keep-expensive-session-data-out-of-the-app-shell">App Shell에서 비싼 세션 데이터를 유지</h3>
<p>대시보드를 다시 가져 가라. 세션에 키가 큰 순위는 비싸며, 대시보드에 모든 기본 <code>&lt;Link&gt;</code>은 쉘을 생성합니다. 순위 위의 Await <code>prefetch()</code>는 <code>&lt;Link prefetch={true}&gt;</code>가 클릭하기 전에 해결합니다.</p>
<pre data-lang='tsx highlight={6} title="app/dashboard/recommendations.tsx"'><code>import { cookies } from 'next/headers'
import { prefetch } from 'next/cache'

async function Recommendations() {
  const session = (await cookies()).get('session')?.value
  await prefetch()
  const items = await rank(session)
  return &lt;List items={items} /&gt;
}

async function rank(session?: string) {
  'use cache: private'
  return db.recommendations.rank({ session })
}</code></pre>
<p>세션은 <code>prefetch()</code> 위 읽습니다. 그래서 여전히 쉘에 해결합니다. App Shell은 순위를 생성하지 않습니다. <code>&lt;Link&gt;</code>는 <code>&lt;Suspense&gt;</code>의 떨림을 포함하고, 이는 순위가 네비게이션 중 교체합니다. <code>&lt;Link prefetch={true}&gt;</code>는 클릭하기 전에 순위를 결정합니다. <code>rank</code>는 두 경우에 모두에 있는 그것의 캐시 일생을 지킵니다.</p>
<p>Neither 함수는 캐시된 범위 안에 기다릴 수 있으므로, <code>rank</code>이 여기에 있는 함수에 지시합니다.</p>
<h3 id="wait-for-the-navigation">여행 일정</h3>
<p>각 가시 스레드가 <code>&lt;Link prefetch={true}&gt;</code>을 사용하는 경우 inbox를 고려하십시오. prefetch는 스레드 주제를 포함해야하지만 사용자가 폐 작업을하기 전에 모든 메시지 몸을 흠뻑 취해야 합니다.</p>
<p>자신의 <code>&lt;Suspense&gt;</code> 경계에 최신 메시지를 렌더링하고 <code>navigation()</code>를로드하기 전에 :</p>
<pre data-lang='tsx highlight={19} title="app/inbox/[threadId]/thread.tsx"'><code>import { Suspense } from 'react'
import { navigation } from 'next/cache'
import { getLatestMessage, getThreadSummary } from '@/lib/mail'

export async function Thread({ threadId }: { threadId: string }) {
  const thread = await getThreadSummary(threadId)

  return (
    &lt;article&gt;
      &lt;h1&gt;{thread.subject}&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading message...&lt;/p&gt;}&gt;
        &lt;LatestMessage threadId={threadId} /&gt;
      &lt;/Suspense&gt;
    &lt;/article&gt;
  )
}

async function LatestMessage({ threadId }: { threadId: string }) {
  await navigation()
  const message = await getLatestMessage(threadId)
  return &lt;p&gt;{message.body}&lt;/p&gt;
}</code></pre>
<p>두 개의 쿼리가 캐시를 유지하도록</p>
<pre data-lang='ts title="lib/mail.ts"'><code>import { db } from '@/lib/db'

export async function getThreadSummary(threadId: string) {
  'use cache'
  return db.thread.findUniqueOrThrow({
    select: { subject: true },
    where: { id: threadId },
  })
}

export async function getLatestMessage(threadId: string) {
  'use cache'
  return db.message.findFirstOrThrow({
    orderBy: { sentAt: 'desc' },
    select: { body: true },
    where: { threadId },
  })
}</code></pre>
<p>per-link prefetch에는 캐시된 주제와 메시지가 포함됩니다. 사용자가 스레드를 열 때 캐시 된 메시지 몸 부하가 있으며 나중에 방문을 위해 사용할 수 있습니다.</p>
<p>또한 스레드에 대 한 메시지 바디를로드 하는 것은 사용자에 대 한 열려, <code>prefetch={active ? 'navigation' : true}</code>와 hover에 그것의 링크를 업그레이드, <a href="#/docs/app/guides/prefetching#hover-triggered-prefetch">hover-triggered prefetch</a> 패턴을 따라. 스레드가 요청 데이터에 따라, 예선되지 않은 스레드 ID와 같은, 각 업그레이드된 프리팹은 하나의 사용자와 하나의 링크에 대한 서버 렌더링입니다. 가능한 탐색을 위한 Prefetching deferred 콘텐츠를 보십시오. <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">↗ 가능한 탐색을 위한 Prefetching deferred 내용</a></p>
<p>subtree uncached를 떠나도 prefetches에서 유지하지만, 그것은 내비게이션에 캐시 수명을 잃을 것입니다. <code>use cache</code> 콘텐츠의 경우, 5 분의 <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 시간 이상은 첫 번째 탐색 후 클라이언트 측 라우터가 재사용 할 수 있습니다. 그 밑에, 각 항법은 그것을 다시 태워.</p>
<h3 id="keep-the-prefetch-static">prefetch 정적 유지</h3>
<p><code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>의 모든 읽기가 <code>navigation()</code> 아래 앉아서 실행 시간 prefetch는 빌드와 동일한 출력을 생성 할 것입니다. Next.js는 정적 출력에서 prefetch를 제공 할 수 있습니다. CDN은 출력을 캐시 할 수 있으므로 경로에 링크가 서버가 컴파일되지 않습니다.</p>
<p>대쉬보드는 이 모양을 가지고 갈 수 없기 때문에 <code>&lt;UserNav&gt;</code>는 쉘에서 팀 쿠키를 읽습니다. 정적 헤더를 가진 피드는 다음과 같습니다.</p>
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
<p><code>navigation()</code> 아래의 쿠키를 읽지 마십시오. 요청 당 링크 prefetch 렌더링을하지 않습니다. 읽지 않은 것은 어쨌든 prefetch에서 해결되지 않습니다. <code>prefetch()</code> 및 App Shell에 대한 동일한 보유. <code>cookies()</code>와 <code>headers()</code>가 <code>prefetch()</code> 아래 앉아서 쉘은 정적 출력에서 제공됩니다. <code>params</code> 또는 <code>searchParams</code>을 읽는 것은 런타임 쉘이 필요하지 않습니다. URL 데이터는 공유 쉘에서 제외되지만 <code>navigation()</code> 아래 앉아있는 경우 실행 시간에 per-link prefetch 렌더링을 할 수 있습니다.</p>
<p>각 호출 defers 하나 subtree. 전체 경로에 대한 정적 출력을 요구하려면, 나중에 변경은 요청 시간 렌더링을 reintroduce 할 수 없습니다, <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>을 설정합니다. 유지 페이지 정적 가이드는 각 레벨을 통해 걸어. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
<h2 id="test-prefetched-and-deferred-content">시험 prefetched 및 deferred 내용</h2>
<p><a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a>을 사용하여 대상의 사전 판결 UI를 검사합니다. Playwright 가이드는 설치, 테스트 구성 및 탐색 동굴을 다룹니다.</p>
<p>Partial Prefetching을 채택하면 기능 활성화 및 재시작하기 전에이 테스트를 실행합니다. 이 구현은 App Shell 또는 per-link prefetch로 이동하면서 레거시 전체 prefetch에서 선택된 UI를 보존합니다. <a href="#/docs/app/guides/adopting-partial-prefetching#verify-prefetched-ui-with-tests">↗ adopting Partial Prefetching</a></p>
<p>콜백 안에, 링크 클릭, 대상 URL을 기다리며, 콘텐츠가 사용할 수 있는 assert. 콜백이 네비게이션을 해제한 후, 결국 콘텐츠를 무시한 assert는 다음과 같이:</p>
<pre data-lang='ts highlight={8-15,18} title="e2e/product-navigation.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('prefetches the product summary but not reviews', async ({ page }) =&gt; {
  await page.goto('/products')

  await instant(page, async () =&gt; {
    await page.click('a[href="/products/baseball-cap"]')
    await page.waitForURL((url) =&gt; url.pathname === '/products/baseball-cap')

    await expect(
      page.getByRole('heading', { name: 'Baseball Cap' })
    ).toBeVisible()
    await expect(page.getByTestId('product-summary')).toBeVisible()
    await expect(page.getByTestId('reviews')).toHaveCount(0)
  })

  await expect(page.getByTestId('reviews')).toBeVisible()
})</code></pre>
<p><code>instant()</code> 콜백이 실행되는 동안 동적 콘텐츠는 일시적으로 일시적으로 일시적으로 사용되지 않습니다. 이 예에서 제품 요약은 사전표시 UI의 일부이며, 리뷰는 탐색을 기다립니다. 최종 assertion는 일시 중지가 릴리스 된 후 리뷰 렌더링을 확인합니다.</p>
<p>개발, <code>prefetch()</code> 또는 탐색() 외 <code>&lt;Suspense&gt;</code> 표면에서 즉시 통찰력을 호출합니다. 완전히 사전 렌더링 된 경로는 비범죄이지만, insight는 경로가 나중에 실행 시간을 렌더링하는 경우 해당 콜이 떨어지지 않고 콘텐츠를 방어 할 수 있다는 것을 식별합니다. <a href="https://nextjs.org/docs/messages/instant-navigation-stage-metadata">generateMetadata()</a> 및 <a href="https://nextjs.org/docs/messages/instant-navigation-stage-viewport">generateViewport()</a>의 호출은 별도의 통찰력을 가지고 있습니다. <a href="https://nextjs.org/docs/messages/instant-navigation-stage">↗ Instant Insight</a></p>
<h2 id="trade-offs">Trade-offs</h2>
<p><code>prefetch={true}</code>을 루트에 사용합니다:</p>
<ul>
<li>컴포넌트 트리의 일부는 URL 데이터에 따라 달라집니다. 전체 URL, <code>searchParams</code>, <code>params</code>는 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>에 의해 해결되지 않습니다.</li>
<li>나무의 일부는 알려진 캐시 수명을 가지고 (<code>"use cache"</code> 또는 <code>"use cache: private"</code>)로 표현 될 수 있습니다.</li>
<li>트래픽은 per-link 서버 invocation를 만드</li>
</ul>
<p>캐시 된 데이터를 Prefetching은 신선도 행동을 변경하지 않습니다. 뮤테이션이 데이터를 업데이트 할 수 있다면, 태그 및 캐시 된 결과를 무효화합니다. <a href="#/docs/app/getting-started/revalidating">↗ tag and invalidate the cached result</a></p>
<p>프리팹이 앱 쉘보다 더 나은 UI를 생성할 수 없을 때  Skip it. 각 볼 수 있는 <code>&lt;Link prefetch={true}&gt;</code>은 서버가 깨어나서 페이지가 클릭하기 전에 더 많은 경우에만 지불할 수 있습니다.</p>
<ul>
<li>경로는 조금이나 URL-data 의존도가 없습니다. 앱 쉘은 이미 탐색을 즉시 만듭니다.</li>
<li>의존하는 내용은 모든 요청에 신선해야 합니다. 동일한 <code>&lt;Suspense&gt;</code>의 낙하에서 미리 렌더링 된 중지는, 그래서 사용자는 같은 UI를 하나의 방법을 참조하십시오.</li>
<li>이 루트는 거의 탐색됩니다. 클릭을 통해 볼 수 있는 링크 당 지불합니다.</li>
</ul>
<p>1 링크 프리 tch는 최고의 노력입니다. 클릭하기 전에 완료된 탐색만 돕습니다. 느린 연결에, 많은 링크의 피드에, 또는 직접 방문에, 그것은 준비가 될 수 없습니다 때 사용자 탐색, 그리고 탐색은 앱 쉘에 다시 떨어지.</p>
<p>경로에 많은 링크가 한 번에 볼 때, 카드의 그리드와 같은, 각 <code>&lt;Link prefetch={true}&gt;</code> prefetches는 링크의 내용을 입력하여 시청 포트, 그래서 그리드는 카드 당 하나의 그런 서버 요청을한다. 대신에 intent에 Prefetch. <a href="#/docs/app/guides/prefetching#hover-triggered-prefetch">hover-triggered prefetch</a> fetches는 사용자가 클릭 할 가능성이 있습니다. 기본값 <code>&lt;Link&gt;</code> (<code>prefetch={true}</code> 없이)는 App Shell만 로드하므로 이 비용을 부담하지 않습니다.</p>
<table>
<thead>
<tr>
<th></th>
<th>App Shell</th>
<th><code>prefetch={true}</code>과의 퍼 링크 프리 샵</th>
<th>Navigation</th>
</tr>
</thead>
<tbody><tr>
<td>Scope</td>
<td>경로당 1개</td>
<td>1개의 눈에 보이는 <code>&lt;Link prefetch={true}&gt;</code></td>
<td>클릭당 1개</td>
</tr>
<tr>
<td>이름 *</td>
<td>Route의 렌더링 출력 마이너스 per-link 데이터와 <code>prefetch()</code> 또는 <code>navigation()</code> 아래 작업</td>
<td>앱 쉘 플러스 링크 URL 데이터와 <code>prefetch()</code> 아래 작업, <code>navigation()</code> 아래 작업 제외</td>
<td><code>navigation()</code> 아래 작업 포함</td>
</tr>
<tr>
<td>(주)</td>
<td>경로 수에 의해 경계</td>
<td>볼 링크 카운트에 의해 경계</td>
<td>탐색에 의해 경계</td>
</tr>
<tr>
<td>롤</td>
<td>기본 prefetch</td>
<td>클릭하기 전에 더 렌더링</td>
<td>경로을 완료</td>
</tr>
</tbody></table>
<p>Deferring 일은 결코 사용할 수 없을 수 있는 prefetches에 대한 콘텐츠를 생성하는 것을 피합니다. Tradeoff는 가장 가까운 <code>&lt;Suspense&gt;</code>의 fallback을 표시할 수 있으며, deferred 콘텐츠 렌더링을 보여줍니다. <a href="#/docs/app/guides/optimizing-prefetching#defer-work-to-a-later-stage">↗ Deferring work</a></p>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li><code>&lt;Link&gt;</code>가 새로운 모델과 기존 앱을 마이그레이션하는 방법을 고려하는 방법을 고려한 Partial Prefetching을 채택했습니다. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a></li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch()</a>과 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a>는 각 내비게이션 단계 API의 전체 동작을 위해.</li>
<li>정적 앱 쉘, 프리피치, 또는 <code>ensureStatic</code>을 가진 전체 경로가 필요한 페이지를 정적 유지. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></li>
<li>경로의 캐싱 구조 검증을위한 즉각적인 탐색 가이드. <a href="#/docs/app/guides/instant-navigation">↗ Instant navigation guide</a></li>
</ul>
<h2 id="learn-more">더 알아보기</h2>
<p>이 가이드에서 사용되는 API 및 개념에 대해 자세히 알아보세요.</p>
<ul>
<li>페이지를 유지 static: 선택된 경로 출력을 설정으로 앱 변경. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></li>
<li>부분표시: 각 경로의 정적 부분만 묶기 위해서 기본 링크 prefetch 동작을 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: prefetch 함수를 가진 per-link prefetch 또는 항법까지 defer 주근처 작업.</li>
<li>탐색: 사용자가 탐색 기능으로 이동할 때까지 Defer 런타임 작업. <a href="#/docs/app/api-reference/functions/navigation">↗ navigation</a></li>
</ul>
`,
  en: `<p>Prefetching downloads a route's JavaScript, CSS, and RSC payload before the user navigates to it, so the router can render the next route without waiting for a round trip. The <a href="#/docs/app/guides/prefetching">Prefetching guide</a> covers what the App Router prefetches by default.</p>
<p>With <a href="#/docs/app/getting-started/caching">Cache Components</a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, Next.js loads server-rendered output in stages, before and during a client navigation. These are the route's <a href="#/docs/app/glossary#navigation-stages">navigation stages</a>:</p>
<ol>
<li>A default <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> loads the route's <a href="#/docs/app/glossary#app-shell"><strong>App Shell</strong></a>. It holds the route's static output and, for routes that read <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> or <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a>, its session-specific UI. Links to the same route share it.</li>
<li>A <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a>, or <a href="#/docs/app/api-reference/functions/use-router"><code>router.prefetch(href, { kind: 'full' })</code></a>, also loads static or cached content that depends on the link's <a href="#/docs/app/glossary#url-data">URL data</a>, such as <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> and <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a>, which the shared shell cannot include.</li>
<li>When the user follows the link, the navigation renders the rest of the route.</li>
</ol>
<p>Use <a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a> and <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> to move expensive work to a later stage. To require that a stage stays static across a route, see <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>.</p>
<h2 id="use-the-optimizer-skill-recommended">Use the optimizer skill (recommended)</h2>
<p>The <a href="#/docs/app/guides/ai-agents#next-partial-prefetching-optimizer"><code>next-partial-prefetching-optimizer</code></a> skill applies this guide with a coding agent. It defines the UI that should be ready for a selected link in an <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code> test</a>, proves the current behavior, and works the test to green.</p>
<p>Install the skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-optimizer</code></pre>
<p>Then give the agent the source, destination, and UI that should be available immediately:</p>
<p>Make the search results instant when navigating from / to /search?q=react. Use the next-partial-prefetching-optimizer Skill.</p>
<p>Enable <a href="#/docs/app/getting-started/caching">Cache Components</a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> before applying these optimizations:</p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>If the route is not yet structured for instant navigation, start with the <a href="#/docs/app/guides/instant-navigation">Instant navigation guide</a> to validate its caching structure.</p>
<h2 id="resolve-url-data-at-prefetch-time">Resolve URL data at prefetch time</h2>
<p>Set <code>&lt;Link prefetch={true}&gt;</code> to resolve URL data for that link before navigation. The destination must use <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, enabled globally with <code>partialPrefetching</code> or per segment with <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch#partial"><code>prefetch = 'partial'</code></a>.</p>
<p>For a custom link, call <code>router.prefetch(href, { kind: 'full' })</code> to request the same per-link stage. Calling <code>router.prefetch(href)</code> without the <code>kind</code> option requests only the App Shell.</p>
<p>A user on <code>/</code> sees links to <code>/search?q=react</code> and <code>/search?q=next</code>, each opting in with <code>prefetch={true}</code>:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;nav&gt;
      &lt;Link href="/search?q=react" prefetch={true}&gt;
        React
      &lt;/Link&gt;
      &lt;Link href="/search?q=next" prefetch={true}&gt;
        Next.js
      &lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><code>'auto'</code> is equivalent to omitting <code>prefetch</code> or passing <code>undefined</code>. In a conditional expression, return <code>'auto'</code> for links that should keep the default App Shell prefetch:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;Link href={href} prefetch={isFeatured ? true : 'auto'} /&gt;</code></pre>
<p>Use <code>prefetch={false}</code> only when you want to disable prefetching for a link.</p>
<p>The <code>/search</code> page renders a static heading and a <code>&lt;Results&gt;</code> list based on the query. The <code>search()</code> function caches results by query so later requests can reuse them.</p>
<pre data-lang='tsx title="app/search/page.tsx"'><code>import { Suspense } from 'react'

export default function SearchPage({ searchParams }: PageProps&lt;'/search'&gt;) {
  return (
    &lt;&gt;
      &lt;h1&gt;Search&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ResultsSkeleton /&gt;}&gt;
        &lt;Results searchParams={searchParams} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Results({
  searchParams,
}: {
  searchParams: PageProps&lt;'/search'&gt;['searchParams']
}) {
  const { q } = await searchParams
  return &lt;ResultList items={await search(q)} /&gt;
}

async function search(q: string) {
  'use cache'
  return db.search(q)
}</code></pre>
<p>Without <code>prefetch={true}</code>, the App Shell renders <code>&lt;h1&gt;</code> and shows the <code>&lt;Results&gt;</code> fallback. The query resolves after the click and streams the results in.</p>
<p>With <code>prefetch={true}</code> on the link, the router requests a per-link prefetch that resolves <code>&lt;Results&gt;</code> before the click. The <code>q</code> value comes from the link's URL, which is known at prefetch time, and the cached <code>search(q)</code> call provides the result. When the user clicks, the results render immediately without showing the fallback.</p>
<p>Next.js includes static and cached content in the prefetch until it reaches an uncached read. It then includes the fallback from the surrounding <code>&lt;Suspense&gt;</code> boundary. That boundary is already in place from <a href="#/docs/app/guides/instant-navigation">structuring the route for instant navigation</a>.</p>
<p>Generating the per-link prefetch costs <strong>a server invocation per prefetchable link</strong>, so it is opt-in per link. On pages where all the content is statically renderable, Next.js serves the prefetch from the static cache instead. A page that accesses non-static data is generated per prefetch, unless that access is <a href="#/docs/app/guides/optimizing-prefetching#keep-the-prefetch-static">deferred to the navigation</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A cold cache (first visit, or after expiration) means the server still has to compute the cached result. Users may see a loading spinner on that first navigation. Subsequent navigations are instant as long as the cache is warm.</p>
</blockquote>
<p>Like <code>searchParams</code>, <code>params</code> needs a <code>&lt;Suspense&gt;</code> boundary, even when the values are predefined by <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>. A statically known param still belongs to one URL. A per-link prefetch with <code>prefetch={true}</code> resolves the values <code>generateStaticParams</code> does not cover.</p>
<h2 id="include-session-data-in-the-shell">Include session data in the shell</h2>
<p><code>prefetch={true}</code> resolves URL data. Session data is handled separately. A route that reads <code>cookies()</code> or <code>headers()</code>, including through <code>"use cache: private"</code>, gets an App Shell that includes its session data, cached per session on the client and ready on navigation without a per-link prefetch.</p>
<p>A lookup based on session data needs a cache lifetime, the same way <code>search(q)</code> did for the URL. Take a dashboard nav that reads a cookie, then looks up content based on it:</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'

export default function DashboardLayout({
  children,
}: LayoutProps&lt;'/dashboard'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;nav&gt;Loading...&lt;/nav&gt;}&gt;
        &lt;UserNav /&gt;
      &lt;/Suspense&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>The App Shell render can read session data. However, <code>"use cache"</code> cannot call <code>cookies()</code> inside the cached function, so use one of these patterns:</p>
<ul>
<li><strong>Extract and pass</strong> when the lookup result is shared across many sessions.</li>
<li><strong><code>"use cache: private"</code></strong> when it is tied to one.</li>
</ul>
<h3 id="extract-and-pass">Extract and pass</h3>
<p>Read the cookie outside the cached function and pass the value in as an argument. The <code>cookies()</code> call stays outside the cache scope, the argument crosses the boundary, and the cached function has a deterministic signature. The cache entry is keyed on that argument, and sessions that share the value share the entry.</p>
<pre data-lang='tsx title="app/dashboard/user-nav.tsx"'><code>import { cookies } from 'next/headers'

async function UserNav() {
  const team = (await cookies()).get('team')?.value
  const topics = await getTopics(team)
  return (
    &lt;nav&gt;
      {topics.map((topic) =&gt; (
        &lt;a key={topic.id} href={topic.href}&gt;
          {topic.label}
        &lt;/a&gt;
      ))}
    &lt;/nav&gt;
  )
}

async function getTopics(team: string | undefined) {
  'use cache'
  return db.topics.forTeam(team)
}</code></pre>
<p>On a direct visit, <code>&lt;UserNav&gt;</code> shows its fallback until the lookup resolves. On navigation, the App Shell has already resolved it, because the team cookie is session data the shell can read. Because sessions on the same team share the cache entry, traffic to the underlying data scales with team count, not session count.</p>
<p>Anything without a caching directive still streams in after navigation. A shell holds only what can be prepared ahead of the navigation, not the whole page. It advances only as far as the caching structure allows.</p>
<h3 id="use-cache-private"><code>"use cache: private"</code></h3>
<p>When the lookup is tied to a single session, use <a href="#/docs/app/api-reference/directives/use-cache-private"><code>"use cache: private"</code></a>. It assigns a cache lifetime to a function that reads cookies, headers, or other runtime data directly. Results are cached in the browser only, scoped to that session.</p>
<pre data-lang='tsx title="app/dashboard/user-nav.tsx"'><code>import { cookies } from 'next/headers'

async function UserNav() {
  const user = await getUser()
  return &lt;nav&gt;{user.name}&lt;/nav&gt;
}

async function getUser() {
  'use cache: private'
  const session = (await cookies()).get('session')?.value
  return db.users.findBySession(session)
}</code></pre>
<p>Here <code>cookies()</code> lives inside the cached function, which only works under <code>"use cache: private"</code>. Use the same pattern when runtime data cannot be extracted at the call site. For example, an authentication helper may compare <code>Date.now()</code> with a token's expiration, or a session helper may read cookies within its own code.</p>
<p>Everything inside the scope shares the same lifetime. Colocate <code>"use cache: private"</code> as close to the runtime data access as possible.</p>
<h2 id="defer-work-to-a-later-stage">Defer work to a later stage</h2>
<p>The App Shell is shared by the links into a route. A per-link prefetch runs for a visible <code>&lt;Link prefetch={true}&gt;</code> or a manual <code>router.prefetch(href, { kind: 'full' })</code> call, and the navigation runs when the user clicks. Expensive work may not be worth generating for links the user never follows.</p>
<p>Uncached work is already left out of prefetches. For cacheable work, <code>next/cache</code> exports functions that defer the code below each call:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a> defers the code until a per-link prefetch or navigation.</li>
<li><a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> defers the code until navigation.</li>
</ul>
<p>In the following diagram, a gray dashed outline marks the Suspense fallback, while blue marks the deferred work once it renders:</p>
<p><img alt="The Shell, Prefetch, and Navigation stages, with bars showing that work below prefetch() renders from the per-link prefetch onward and work below navigation() renders only during navigation, while earlier stages show the Suspense fallback" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/navigation-stage-visual.png"/></p>
<p>Both functions apply only during runtime rendering, so they do not change a fully static route. Each call defers the component that awaits it and that component's descendants. Earlier stages render the nearest <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> fallback, which the deferred subtree replaces when its stage runs. Unlike <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a>, neither function excludes the subtree from static prerenders. See <a href="#/docs/app/api-reference/functions/navigation#how-navigation-differs-from-connection">How <code>navigation()</code> differs from <code>connection()</code></a>.</p>
<h3 id="keep-expensive-session-data-out-of-the-app-shell">Keep expensive session data out of the App Shell</h3>
<p>Take the dashboard again. A ranking keyed on the session is expensive, and every default <code>&lt;Link&gt;</code> into the dashboard would generate it for the shell. Await <code>prefetch()</code> above the ranking so that only a <code>&lt;Link prefetch={true}&gt;</code> resolves it before the click:</p>
<pre data-lang='tsx highlight={6} title="app/dashboard/recommendations.tsx"'><code>import { cookies } from 'next/headers'
import { prefetch } from 'next/cache'

async function Recommendations() {
  const session = (await cookies()).get('session')?.value
  await prefetch()
  const items = await rank(session)
  return &lt;List items={items} /&gt;
}

async function rank(session?: string) {
  'use cache: private'
  return db.recommendations.rank({ session })
}</code></pre>
<p>The session is read above <code>prefetch()</code>, so it still resolves in the shell. The App Shell does not generate the ranking. A default <code>&lt;Link&gt;</code> includes the <code>&lt;Suspense&gt;</code> fallback, which the ranking replaces during navigation. A <code>&lt;Link prefetch={true}&gt;</code> resolves the ranking before the click. <code>rank</code> keeps its cache lifetime in both cases.</p>
<p>Neither function can be awaited inside a cached scope, so the directive goes on a function called below it, as <code>rank</code> does here.</p>
<h3 id="wait-for-the-navigation">Wait for the navigation</h3>
<p>Consider an inbox where each visible thread uses <code>&lt;Link prefetch={true}&gt;</code>. The prefetch should include the thread subject, but fetching every message body before the user opens it would waste work.</p>
<p>Render the latest message in its own <code>&lt;Suspense&gt;</code> boundary and await <code>navigation()</code> before loading it:</p>
<pre data-lang='tsx highlight={19} title="app/inbox/[threadId]/thread.tsx"'><code>import { Suspense } from 'react'
import { navigation } from 'next/cache'
import { getLatestMessage, getThreadSummary } from '@/lib/mail'

export async function Thread({ threadId }: { threadId: string }) {
  const thread = await getThreadSummary(threadId)

  return (
    &lt;article&gt;
      &lt;h1&gt;{thread.subject}&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading message...&lt;/p&gt;}&gt;
        &lt;LatestMessage threadId={threadId} /&gt;
      &lt;/Suspense&gt;
    &lt;/article&gt;
  )
}

async function LatestMessage({ threadId }: { threadId: string }) {
  await navigation()
  const message = await getLatestMessage(threadId)
  return &lt;p&gt;{message.body}&lt;/p&gt;
}</code></pre>
<p>Both queries remain cached:</p>
<pre data-lang='ts title="lib/mail.ts"'><code>import { db } from '@/lib/db'

export async function getThreadSummary(threadId: string) {
  'use cache'
  return db.thread.findUniqueOrThrow({
    select: { subject: true },
    where: { id: threadId },
  })
}

export async function getLatestMessage(threadId: string) {
  'use cache'
  return db.message.findFirstOrThrow({
    orderBy: { sentAt: 'desc' },
    select: { body: true },
    where: { threadId },
  })
}</code></pre>
<p>The per-link prefetch includes the cached subject and the message fallback. The cached message body loads when the user opens the thread, then remains available for later visits.</p>
<p>To also load the message body for a thread the user is about to open, upgrade its link on hover with <code>prefetch={active ? 'navigation' : true}</code>, following the <a href="#/docs/app/guides/prefetching#hover-triggered-prefetch">hover-triggered prefetch</a> pattern. When the thread depends on request data, such as a thread ID that was not prerendered, each upgraded prefetch is a server render for one user and one link. See <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">Prefetching deferred content for a likely navigation</a>.</p>
<p>Leaving the subtree uncached would also keep it out of prefetches, but it would lose its cache lifetime on navigation too. For <code>use cache</code> content, a <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time of five minutes or more lets the client-side router reuse it after the first navigation. Below that, each navigation fetches it again.</p>
<h3 id="keep-the-prefetch-static">Keep the prefetch static</h3>
<p>When every read of <code>cookies()</code>, <code>headers()</code>, <code>params</code>, and <code>searchParams</code> sits below <code>navigation()</code>, a runtime prefetch would produce the same output as the build. Next.js can therefore serve the prefetch from static output. A CDN can cache that output, so a link into the route requires no server compute.</p>
<p>The dashboard cannot take this shape, because <code>&lt;UserNav&gt;</code> reads the team cookie in the shell. A feed with a static header can:</p>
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
<p>Reading the cookie below <code>navigation()</code> does not make the per-link prefetch render per request, because that read would not have resolved during the prefetch anyway. The same holds for <code>prefetch()</code> and the App Shell. When every <code>cookies()</code> and <code>headers()</code> read sits below <code>prefetch()</code>, the shell is served from static output. Reading <code>params</code> or <code>searchParams</code> does not require a runtime shell. URL data is excluded from the shared shell, but it can make a per-link prefetch render at runtime unless it sits below <code>navigation()</code>.</p>
<p>Each call defers one subtree. To require static output for the whole route, so a later change cannot reintroduce request-time rendering, set <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic"><code>ensureStatic</code></a>. The <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a> guide walks through each level.</p>
<h2 id="test-prefetched-and-deferred-content">Test prefetched and deferred content</h2>
<p>Use <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> to inspect the destination's prefetched UI. The Playwright guide covers installation, test configuration, and navigation caveats.</p>
<p>When <a href="#/docs/app/guides/adopting-partial-prefetching#verify-prefetched-ui-with-tests">adopting Partial Prefetching</a>, run this test before enabling the feature and rerun the same assertions afterward. This preserves the UI selected from the legacy full prefetch while its implementation moves to the App Shell or a per-link prefetch.</p>
<p>Inside the callback, click the link, wait for the destination URL, and assert which content is available. After the callback releases the navigation, assert that deferred content eventually renders:</p>
<pre data-lang='ts highlight={8-15,18} title="e2e/product-navigation.test.ts"'><code>import { expect, test } from '@playwright/test'
import { instant } from '@next/playwright'

test('prefetches the product summary but not reviews', async ({ page }) =&gt; {
  await page.goto('/products')

  await instant(page, async () =&gt; {
    await page.click('a[href="/products/baseball-cap"]')
    await page.waitForURL((url) =&gt; url.pathname === '/products/baseball-cap')

    await expect(
      page.getByRole('heading', { name: 'Baseball Cap' })
    ).toBeVisible()
    await expect(page.getByTestId('product-summary')).toBeVisible()
    await expect(page.getByTestId('reviews')).toHaveCount(0)
  })

  await expect(page.getByTestId('reviews')).toBeVisible()
})</code></pre>
<p>While the <code>instant()</code> callback is running, dynamic content is paused. In this example, the product summary is part of the prefetched UI, while reviews wait for navigation. The final assertion confirms that the reviews render after the pause is released.</p>
<p>In development, a <code>prefetch()</code> or <code>navigation()</code> call outside <code>&lt;Suspense&gt;</code> surfaces an <a href="https://nextjs.org/docs/messages/instant-navigation-stage">Instant Insight</a>. A fully prerendered route is unaffected, but the insight identifies that the call would defer content without a fallback if the route later requires runtime rendering. Calls in <a href="https://nextjs.org/docs/messages/instant-navigation-stage-metadata"><code>generateMetadata()</code></a> and <a href="https://nextjs.org/docs/messages/instant-navigation-stage-viewport"><code>generateViewport()</code></a> have separate insights.</p>
<h2 id="trade-offs">Trade-offs</h2>
<p>Use <code>prefetch={true}</code> on routes where:</p>
<ul>
<li>Part of the component tree depends on URL data: the full URL, <code>searchParams</code>, or <code>params</code> not resolved by <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></li>
<li>That part of the tree has a known cache lifetime (it can be expressed with <code>"use cache"</code> or <code>"use cache: private"</code>)</li>
<li>The traffic justifies the per-link server invocation</li>
</ul>
<p>Prefetching cached data does not change its freshness behavior. If a mutation can update the data, <a href="#/docs/app/getting-started/revalidating">tag and invalidate the cached result</a>.</p>
<p>Skip it when the prefetch can't produce a better UI than the App Shell. Each visible <code>&lt;Link prefetch={true}&gt;</code> can wake a server, and that cost only pays off if more of the page is ready before the click:</p>
<ul>
<li>The route has little or no URL-data dependency. The App Shell already makes the navigation instant.</li>
<li>The dependent content has to be fresh on every request. The prerender stops at the same <code>&lt;Suspense&gt;</code> fallback, so the user sees the same UI either way.</li>
<li>The route is rarely navigated to. You pay per visible link, regardless of click-through.</li>
</ul>
<p>A per-link prefetch is best-effort. It only helps the navigations where it completes before the click. On a slow connection, on a feed of many links, or on a direct visit, it may not be ready when the user navigates, and the navigation falls back to the App Shell.</p>
<p>When many links to a route are visible at once, such as a grid of cards, each <code>&lt;Link prefetch={true}&gt;</code> prefetches that link's content as it enters the viewport, so the grid makes one such server request per card. Prefetch on intent instead. A <a href="#/docs/app/guides/prefetching#hover-triggered-prefetch">hover-triggered prefetch</a> fetches only the links the user is likely to click. The default <code>&lt;Link&gt;</code> (without <code>prefetch={true}</code>) loads only the App Shell, so it doesn't carry this cost.</p>
<table>
<thead>
<tr>
<th></th>
<th>App Shell</th>
<th>Per-link prefetch with <code>prefetch={true}</code></th>
<th>Navigation</th>
</tr>
</thead>
<tbody><tr>
<td>Scope</td>
<td>One per route</td>
<td>One per visible <code>&lt;Link prefetch={true}&gt;</code></td>
<td>One per click</td>
</tr>
<tr>
<td>Content</td>
<td>Route's rendered output minus per-link data and work below <code>prefetch()</code> or <code>navigation()</code></td>
<td>App Shell plus per-link URL data and work below <code>prefetch()</code>, excluding work below <code>navigation()</code></td>
<td>Everything left, including work below <code>navigation()</code></td>
</tr>
<tr>
<td>Cost</td>
<td>Bounded by route count</td>
<td>Bounded by visible-link count</td>
<td>Bounded by navigations</td>
</tr>
<tr>
<td>Role</td>
<td>Default prefetch</td>
<td>More rendered before click</td>
<td>Completes the route</td>
</tr>
</tbody></table>
<p><a href="#/docs/app/guides/optimizing-prefetching#defer-work-to-a-later-stage">Deferring work</a> avoids generating content for prefetches that may never be used. The tradeoff is that a navigation may show the nearest <code>&lt;Suspense&gt;</code> fallback while the deferred content renders.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> for how <code>&lt;Link&gt;</code> behaves under the new model and how to migrate existing apps.</li>
<li><a href="#/docs/app/api-reference/functions/prefetch"><code>prefetch()</code></a> and <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> for the full behavior of each navigation stage API.</li>
<li><a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a> for requiring a static App Shell, prefetch, or complete route with <code>ensureStatic</code>.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation guide</a> for validating the route's caching structure.</li>
</ul>
<h2 id="learn-more">Learn more</h2>
<p>Learn more about the APIs and concepts used in this guide.</p>
<ul>
<li><a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>: Keep selected route output static as your app changes.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a>: Configure the default link prefetch behavior to fetch only the static parts of each route.</li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: Defer runtime work until a per-link prefetch or navigation with the prefetch function.</li>
<li><a href="#/docs/app/api-reference/functions/navigation">navigation</a>: Defer runtime work until the user navigates with the navigation function.</li>
</ul>
`
})
