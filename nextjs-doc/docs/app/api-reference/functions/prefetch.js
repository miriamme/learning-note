registerDocument("/docs/app/api-reference/functions/prefetch", {
  ko: `<p><code>await prefetch()</code>을 호출하면 경로를 <a href="#/docs/app/glossary#app-shell">App Shell</a>에서 실행 시간 작업을 유지하십시오. 작업은 쉘에서 가장 가까운 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계 렌더링의 내리는 동안 per-link prefetch 또는 탐색 중에 실행할 수 있습니다.</p>
<p>App Shell이 그렇지 않으면 렌더링되지만 생성 비용이 많이 들게되는 콘텐츠에 대한 <code>prefetch()</code>을 사용합니다. 정체되는 prerenders는 여전히 출력에 대한 내용을 포함합니다.</p>
<h2 id="usage">사용법</h2>
<p>함수는 Cache 컴포넌트가 필요하며 오류를 발생시킵니다. 부분적인 Prefetching 없이 경로에는 App 포탄이 없습니다, 그래서 기능은 아무 효력도 없습니다. 전 세계적으로 Enable <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, 또는 Partial Prefetching을 채택하여 한 번에 한 번의 경로. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/guides/adopting-partial-prefetching">↗ adopting Partial Prefetching</a></p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>Partial Prefetching을 사용하여 Next.js는 클라이언트 탐색 중에 단계에서 서버 렌더링 출력을로드합니다. 이들은 경로의 탐색 단계입니다. <a href="#/docs/app/glossary#navigation-stages">↗ navigation stages</a></p>
<ol>
<li>기본적으로 <code>&lt;Link&gt;</code>은 URL에 따라 달라지는 루트의 일부를 보유하는 App Shell을로드합니다.</li>
<li>옵션 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a> 또는 <a href="#/docs/app/api-reference/functions/use-router">router.prefetch(href, { kind: 'full' })</a>는 링크의 URL에 따라 내용이로드 할 수 있습니다.</li>
<li>사용자의 링크가 끝나면 탐색은 경로의 나머지를 렌더링합니다.</li>
</ol>
<p>런타임 렌더링 중, <code>prefetch()</code>을 기다리는 것은 앱 쉘에서 콘텐츠를 유지하므로, 링크 프리피치 또는 탐색 중에 렌더링합니다. 정적 사전 렌더링은 여전히 콘텐츠를 포함 할 수 있습니다.</p>
<p><code>router.prefetch(href)</code>을 <code>kind</code>, <code>'auto'</code> 또는 <code>'shell'</code>로 호출하거나 Partial Prefetching에서 앱 쉘 만 요청하십시오. <code>await prefetch()</code> 아래에 콘텐츠를 렌더링하지 않습니다.</p>
<p>링크의 prefetches뿐만 아니라 콘텐츠를 유지하려면 탐색을 기다리기 때문에 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a>을 사용하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p><code>prefetch()</code> 는 1 개의 하위 트리를 뺍니다. 경로를 따라 정적 앱 쉘을 필요로하려면 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#shell">ensureStatic = 'shell'</a> 를 사용하십시오. 작업 된 예에 대한 페이지를 고정하십시오. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></p>
</blockquote>
<p><code>prefetch()</code> 위의 모든 것은 앱 쉘에서 렌더링하고, 아래 모든 것은 링크 prefetch 또는 탐색에 렌더링합니다. Deferral은 다음과 같이 그것을 기다리고있는 컴포넌트에 따라 달라집니다. 쉘에서 sibling 분지 렌더링. defer를 수행하고 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>의 컴포넌트를 포장하는 작업 위에 배치하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={25} title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, prefetch } from 'next/cache'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading greeting...&lt;/p&gt;}&gt;
        &lt;Greeting /&gt; {/* in the App Shell */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        {/* the fallback is in the App Shell, the recommendations are not */}
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Greeting() {
  const session = (await cookies()).get('session')?.value
  return &lt;p&gt;{session ? 'Welcome back' : 'Welcome'}&lt;/p&gt;
}

async function Recommendations() {
  await prefetch() // runtime work below renders on a per-link prefetch or navigation
  const items = await getRecommendations()
  return &lt;List items={items} /&gt;
}

async function getRecommendations() {
  'use cache: private'
  cacheLife('hours')
  const session = (await cookies()).get('session')?.value
  return db.recommendations.rank({ session })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={25} title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, prefetch } from 'next/cache'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading greeting...&lt;/p&gt;}&gt;
        &lt;Greeting /&gt; {/* in the App Shell */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        {/* the fallback is in the App Shell, the recommendations are not */}
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Greeting() {
  const session = (await cookies()).get('session')?.value
  return &lt;p&gt;{session ? 'Welcome back' : 'Welcome'}&lt;/p&gt;
}

async function Recommendations() {
  await prefetch() // runtime work below renders on a per-link prefetch or navigation
  const items = await getRecommendations()
  return &lt;List items={items} /&gt;
}

async function getRecommendations() {
  'use cache: private'
  cacheLife('hours')
  const session = (await cookies()).get('session')?.value
  return db.recommendations.rank({ session })
}</code></pre>
<p>인사는 세션을 읽고 App Shell에 머물. 추천은 <code>getRecommendations</code> 내부에서 그것을 읽었습니다. 그래서 읽는 것은 순위와 함께 방어됩니다. <code>prefetch()</code>를 제거하고 각 링크를 루트로드에 연결하는 App Shell의 일부가됩니다.</p>
<p><code>getRecommendations</code>가 여기에 있기 때문에 아래 함수에 대한 지시를 넣어. <a href="#/docs/app/api-reference/directives/use-cache">사용 캐시</a> 또는 사용 캐시와 같은 캐시 된 범위 안쪽에 Awaiting <code>prefetch()</code> : 개인, 허용되지 않습니다. <a href="#/docs/app/api-reference/directives/use-cache-private">↗ 사용 캐시: 개인</a></p>
<h2 id="how-prefetch-differs-from-connection"><code>prefetch()</code>이 <code>connection()</code>와 다릅니다.</h2>
<p><a href="#/docs/app/api-reference/functions/connection">connection()</a> 함수는 실제 요청을 기다립니다. 그것은 prerendering 및 prefetching에서 다음과 같은 코드를 제외, 그 작업 요청 의존.</p>
<p>Awaiting <code>prefetch()</code> 는 App Shell에서 다음과 같은 코드를 제외합니다. 그 작업 요청 의존도 없이 per-link prefetch 중 해결할 수 있습니다. <code>await prefetch()</code>가 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a>을 사용 하 여 캐시 수명을 유지 하 여 모든 링크를 경로에 대 한 결과 생성 하지 않고.</p>
<p><code>connection()</code>을 사용하면 실제 요청을 실행해야 합니다. 작업이 재사용될 때 <code>prefetch()</code>를 사용하지만 선택된 링크 prefetch 또는 탐색을 위해 실행해야 합니다.</p>
<h2 id="when-to-use-it">사용할 때</h2>
<p><code>prefetch()</code>을 사용하면 생성 비용이 비싸고 <code>&lt;Link&gt;</code>를 루트로드로 설정할 수 없습니다.</p>
<p>앱 쉘을 생성하는 것은 코드를 실행하지 않습니다. 그래서 업스트림 요청은 링크 프리팹 또는 탐색까지 발급되지 않습니다.</p>
<p>쉘에서 유지하지 않는 콘텐츠를 제거하지만 캐시 수명을 포기하고 per-link prefetch 동안 사용할 수 없습니다. <code>prefetch()</code>로, 콘텐츠는 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 또는 <a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>로 캐시 할 수 있으며 평생을 부여하고, 링크 프리팹 또는 탐색에 얽혀 있습니다.</p>
<p>읽지 않은, 짧은 <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 시간 값, 그리고 <code>params</code> 또는 <code>searchParams</code> 뒤에 아무것도 이미 자신의 쉘에서 왼쪽.</p>
<h3 id="keeping-the-app-shell-static">App Shell static을 유지</h3>
<p><a href="#/docs/app/api-reference/functions/cookies">cookies()</a>과 <a href="#/docs/app/api-reference/functions/headers">headers()</a>의 모든 읽기가 <code>prefetch()</code> 아래에 앉아있을 때, 쉘 프리피치가 이미 생성 된 고정 출력보다 더 생산할 수 없으므로 쉘은 그 출력에서 대신 제공됩니다. 이 방법을 형성하는 것은 선택적 최적화: 정적 응답은 CDN에서 캐시 될 수 있으므로, 기본 <code>&lt;Link&gt;</code>는 경로 비용으로 서버 CPU가 전혀 없습니다. <code>params</code> 또는 <code>searchParams</code>을 해결하는 경로는 대신 미리 렌더링됩니다. 따라서 위의 예는 다음과 같습니다. 인사는 쉘에서 세션을 읽습니다. 그래서 쉘은 방문자 당 한 번 렌더링하고 권장 사항 만 무시됩니다.</p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li>함수는 페이지의 초기 부하에 영향을 미치지 않습니다.</li>
<li><a href="#/docs/app/api-reference/functions/connection">connection()</a>과는 달리, 요청 의존으로 하위 트리를 표시하지 않습니다. <code>await prefetch()</code> 아래의 내용은 완전히 캐시 할 수 있으며 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>에 감싸일 수 있습니다.</li>
<li><code>&lt;Suspense&gt;</code> 경계선 바깥쪽으로 전화하면 개발의 즉각적인 통찰력을 제공합니다. 완전히 사전 렌더링 된 경로는 비범죄이지만, insight는 경로가 나중에 실행 시간을 렌더링하는 경우 해당 콜이 떨어지지 않고 콘텐츠를 방어 할 수 있다는 것을 식별합니다. <a href="https://nextjs.org/docs/messages/instant-navigation-stage">↗ Instant Insight</a></li>
<li><code>use cache</code>, <code>use cache: private</code>, <a href="#/docs/app/api-reference/functions/unstable_cache">unstable_cache()</a>, <a href="#/docs/app/api-reference/functions/after">after()</a>, <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>, 또는 클라이언트 컴포넌트가 발생하면 호출됩니다.</li>
<li><code>page</code> 또는 <code>layout</code>에서 <code>prefetch</code> 경로 세그먼트 구성을 설정하고, <code>import { prefetch as prefetchStage } from 'next/cache'</code>라는 이름으로 다른 이름 아래 기능을 가져 오기, <code>prefetch</code>라는 이름으로. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">↗ prefetch route segment config</a></li>
</ul>
<h2 id="reference">레퍼런스</h2>
<h3 id="type">타입</h3>
<pre data-lang="ts"><code>function prefetch(): Promise&lt;void&gt;</code></pre>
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
<td><code>prefetch</code>은 이전의 카나리아 릴리스에서 사용되는 <code>unstable_prefetch</code> 이름을 대체합니다.</td>
</tr>
</tbody></table>
<ul>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li>페이지를 유지 static: 선택된 경로 출력을 설정으로 앱 변경. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></li>
<li>탐색: 사용자가 탐색 기능으로 이동할 때까지 Defer 런타임 작업. <a href="#/docs/app/api-reference/functions/navigation">↗ navigation</a></li>
<li>연결: 연결 기능을 위한 API 참고. <a href="#/docs/app/api-reference/functions/connection">↗ connection</a></li>
<li>부분표시: 각 경로의 정적 부분만 묶기 위해서 기본 링크 prefetch 동작을 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></li>
</ul>
`,
  en: `<p>Calling <code>await prefetch()</code> keeps runtime work below it out of the route's <a href="#/docs/app/glossary#app-shell">App Shell</a>. The work can run during a per-link prefetch or navigation, while the fallback of the nearest <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary renders in the shell.</p>
<p>Use <code>prefetch()</code> for content that the App Shell would otherwise render but that is expensive to generate. Static prerenders still include the content in their output.</p>
<h2 id="usage">Usage</h2>
<p>The function requires <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> and throws an error if not enabled. Without <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> a route has no App Shell, so the function has no effect. Enable Partial Prefetching globally, or one route at a time, by <a href="#/docs/app/guides/adopting-partial-prefetching">adopting Partial Prefetching</a>.</p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>With Partial Prefetching enabled, Next.js loads server-rendered output in stages, before and during a client navigation. These are the route's <a href="#/docs/app/glossary#navigation-stages">navigation stages</a>:</p>
<ol>
<li>A default <code>&lt;Link&gt;</code> loads the App Shell, which holds the part of the route that does not depend on the URL.</li>
<li>An optional <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a>, or <a href="#/docs/app/api-reference/functions/use-router"><code>router.prefetch(href, { kind: 'full' })</code></a>, can also load content that depends on the link's URL.</li>
<li>When the user follows the link, the navigation renders the rest of the route.</li>
</ol>
<p>During runtime rendering, awaiting <code>prefetch()</code> keeps content out of the App Shell, so it renders during a per-link prefetch or navigation. Static prerenders can still include the content.</p>
<p>Calling <code>router.prefetch(href)</code> with no <code>kind</code>, or with <code>'auto'</code> or <code>'shell'</code>, requests only the App Shell under Partial Prefetching. It does not render content below <code>await prefetch()</code>.</p>
<p>To keep content out of per-link prefetches as well, so it waits for the navigation, use <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>prefetch()</code> defers one subtree. To require a static App Shell across the route, use <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#shell"><code>ensureStatic = 'shell'</code></a>. See <a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a> for a worked example.</p>
</blockquote>
<p>Everything above <code>prefetch()</code> renders in the App Shell, and everything below renders on a per-link prefetch or on the navigation. Deferral is scoped to the component that awaits it and the tree below: sibling branches render in the shell as usual. Place it above the work to defer, and wrap the component in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={25} title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, prefetch } from 'next/cache'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading greeting...&lt;/p&gt;}&gt;
        &lt;Greeting /&gt; {/* in the App Shell */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        {/* the fallback is in the App Shell, the recommendations are not */}
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Greeting() {
  const session = (await cookies()).get('session')?.value
  return &lt;p&gt;{session ? 'Welcome back' : 'Welcome'}&lt;/p&gt;
}

async function Recommendations() {
  await prefetch() // runtime work below renders on a per-link prefetch or navigation
  const items = await getRecommendations()
  return &lt;List items={items} /&gt;
}

async function getRecommendations() {
  'use cache: private'
  cacheLife('hours')
  const session = (await cookies()).get('session')?.value
  return db.recommendations.rank({ session })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={25} title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, prefetch } from 'next/cache'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading greeting...&lt;/p&gt;}&gt;
        &lt;Greeting /&gt; {/* in the App Shell */}
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        {/* the fallback is in the App Shell, the recommendations are not */}
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function Greeting() {
  const session = (await cookies()).get('session')?.value
  return &lt;p&gt;{session ? 'Welcome back' : 'Welcome'}&lt;/p&gt;
}

async function Recommendations() {
  await prefetch() // runtime work below renders on a per-link prefetch or navigation
  const items = await getRecommendations()
  return &lt;List items={items} /&gt;
}

async function getRecommendations() {
  'use cache: private'
  cacheLife('hours')
  const session = (await cookies()).get('session')?.value
  return db.recommendations.rank({ session })
}</code></pre>
<p>The greeting reads the session and stays in the App Shell. The recommendations read it too, inside <code>getRecommendations</code>, so that read is deferred along with the ranking. Remove <code>prefetch()</code> and they become part of the App Shell that every link into the route loads.</p>
<p>Put the directive on a function called below it, as <code>getRecommendations</code> does here. Awaiting <code>prefetch()</code> inside a cached scope, such as <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a>, is not allowed.</p>
<h2 id="how-prefetch-differs-from-connection">How <code>prefetch()</code> differs from <code>connection()</code></h2>
<p>The <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> function waits for a real request. It excludes the code that follows from prerendering and prefetching, making that work request-dependent.</p>
<p>Awaiting <code>prefetch()</code> excludes the code that follows from the App Shell. It can resolve during a per-link prefetch without making that work request-dependent. A function called after <code>await prefetch()</code> can therefore use <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a> and keep its cache lifetime without generating its result for every link into the route.</p>
<p>Use <code>connection()</code> when the work must run for a real request. Use <code>prefetch()</code> when the work is reusable but should only run for a selected per-link prefetch or a navigation.</p>
<h2 id="when-to-use-it">When to use it</h2>
<p>Use <code>prefetch()</code> when the content below it is expensive to produce and should not be generated in the App Shell that every <code>&lt;Link&gt;</code> into the route loads.</p>
<p>Producing the App Shell does not run that code, so its upstream requests are not issued until a per-link prefetch or the navigation.</p>
<p>Leaving content uncached also keeps it out of the shell, but gives up its cache lifetime and cannot make it available during a per-link prefetch. With <code>prefetch()</code>, the content can be cached with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a>, given a lifetime, and deferred to a per-link prefetch or navigation.</p>
<p>Uncached reads, values with a short <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time, and anything behind <code>params</code> or <code>searchParams</code> are already left out of the shell on their own.</p>
<h3 id="keeping-the-app-shell-static">Keeping the App Shell static</h3>
<p>When every read of <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> and <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a> sits below <code>prefetch()</code>, the prerender a shell prefetch would trigger cannot produce more than the static output the build already generated, so the shell is served from that output instead. Shaping a route this way is an optional optimization: a static response can be cached in a CDN, so a default <code>&lt;Link&gt;</code> into the route costs no server CPU at all. A route that resolves <code>params</code> or <code>searchParams</code> gets that prerender instead, and so does the example above: its greeting reads the session in the shell, so the shell renders once per visitor and only the recommendations are deferred.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>The function has no effect on the initial load of a page.</li>
<li>Unlike <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a>, it does not mark the subtree as request-dependent. Content below <code>await prefetch()</code> stays fully cacheable and can be wrapped in <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>.</li>
<li>A call outside a <code>&lt;Suspense&gt;</code> boundary surfaces an <a href="https://nextjs.org/docs/messages/instant-navigation-stage">Instant Insight</a> in development. A fully prerendered route is unaffected, but the insight identifies that the call would defer content without a fallback if the route later requires runtime rendering.</li>
<li>Calling it inside <code>use cache</code>, <code>use cache: private</code>, <a href="#/docs/app/api-reference/functions/unstable_cache"><code>unstable_cache()</code></a>, <a href="#/docs/app/api-reference/functions/after"><code>after()</code></a>, <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>, or a Client Component throws.</li>
<li>In a <code>page</code> or <code>layout</code> that sets the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch"><code>prefetch</code> route segment config</a>, import the function under another name, for example <code>import { prefetch as prefetchStage } from 'next/cache'</code>, since both are named <code>prefetch</code>.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="type">Type</h3>
<pre data-lang="ts"><code>function prefetch(): Promise&lt;void&gt;</code></pre>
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
<td><code>prefetch</code> introduced, replacing the <code>unstable_prefetch</code> name used in earlier canary releases.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>: Keep selected route output static as your app changes.</li>
<li><a href="#/docs/app/api-reference/functions/navigation">navigation</a>: Defer runtime work until the user navigates with the navigation function.</li>
<li><a href="#/docs/app/api-reference/functions/connection">connection</a>: API Reference for the connection function.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a>: Configure the default link prefetch behavior to fetch only the static parts of each route.</li>
</ul>
`
})
