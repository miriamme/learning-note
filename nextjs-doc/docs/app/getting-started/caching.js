registerDocument("/docs/app/getting-started/caching", {
  ko: `<blockquote>
<p>이 페이지는 <code>next.config.ts</code> 파일에서 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents: true</a>을 설정하여 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>와 캐싱을 다룹니다. 캐시 컴포넌트를 사용하지 않으면 캐싱 및 재 검증 (이전 모델) 가이드를 참조하십시오. <a href="#/docs/app/guides/caching-without-cache-components">↗ 캐싱과 재검증(이전 모델)</a></p>
</blockquote>
<p>Caching는 데이터 fetching 및 기타 계산의 결과로 저장하는 기술이므로 같은 데이터에 대한 향후 요청은 다시 작업을하지 않고 신속하게 제공 될 수 있습니다.</p>
<h2 id="enabling-cache-components">Enabling Cache 컴포넌트</h2>
<p>권장 <a href="#/docs/app/api-reference/cli/create-next-app">create-next-app</a> 기본으로 만든 새로운 앱 라우터 앱은 이미 캐시 컴포넌트와 부분적인 Prefetching 활성화가 있습니다.</p>
<p>기존 또는 수동으로 만든 애플리케이션에서 활성화하려면 다음 설정 파일에 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a> 및 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 옵션을 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

module.exports = nextConfig</code></pre>
<p><code>partialPrefetching</code>을 명시적으로 설정하십시오. Cache 컴포넌트의 첫 번째 릴리스가 Partial Prefetching을 포함하지 않기 때문에 경고를 제거. Partial Prefetching의 앞에 Cache 성분을 채택한 앱을 마이그레이션하면서 <code>false</code>로 설정하십시오. 두 기능은 다음 주요 릴리스에서 모든 곳에서 사용할 수 있으며 옵션이 제거됩니다. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ migrating an app that adopted Cache Components before Partial Prefetching</a></p>
<blockquote>
<p>알아 두기</p>
<p>Cache 컴포넌트이 활성화되면 <code>GET</code> Route Handlers는 페이지와 동일한 사전 렌더링 모델을 따릅니다. 자세한 내용은 Cache 컴포넌트을 사용하여 Route Handlers를 참조하십시오. <a href="#/docs/app/getting-started/route-handlers#with-cache-components">↗ Cache 컴포넌트와 Route Handlers</a></p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 지시어는 async 함수와 컴포넌트의 반환값을 캐시합니다. 두 가지 수준에서 적용할 수 있습니다:</p>
<ul>
<li>데이터 레벨: 데이터의 fetches 또는 computes (예: <code>getProducts()</code>, <code>getUser(id)</code>)</li>
<li>UI-level: 전체 컴포넌트이나 페이지(예: <code>async function BlogPosts()</code>)</li>
</ul>
<p>캐시 지시어는 다음에 있는 일생을 제공한다.js는 시간 기반 <a href="#/docs/app/getting-started/revalidating">재검증</a> 및 렌더링 최적화를 사용한다. 뮤테이션 후 주문한 재부정을 위해, 재부정을 참조하십시오. 캐시 된 결과가 정적 쉘의 일부가되고 프리팹에 포함 될 수 있는지에 대한 <a href="#/docs/app/getting-started/caching#prerendering">Prerendering</a>을 참조하십시오. <a href="#/docs/app/getting-started/caching#prefetching">↗ prefetch</a></p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>을 가진 모든 캐시 지시를 페어링하는 것이 좋습니다. 하나가 없다면, implicit <code>default</code> 프로파일이 적용됩니다.</p>
</blockquote>
<p>부모 범위에서 캡처 한 Arguments 및 어떤 값은 캐시 키의 일부가 자동적으로되어 다른 입력이 별도의 캐시 항목을 생성합니다. 어떤 항목 보유 및 일련화 요구 사항 및 제약에 대한 캐시 출력을 참조하십시오. <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">↗ cache key</a> <a href="#/docs/app/api-reference/directives/use-cache#cache-output">↗ cache output</a> <a href="#/docs/app/api-reference/directives/use-cache#constraints">↗ serialization requirements and constraints</a></p>
<h3 id="data-level-caching">Data-level 캐싱</h3>
<p>데이터를 태치하는 비동기 함수를 캐시하려면, 함수 몸의 상단에 <code>use cache</code> 지시어를 추가하십시오.</p>
<pre data-lang='tsx highlight={1,4,5} title="app/lib/data.ts"'><code>import { cacheLife } from 'next/cache'

export async function getUsers() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM users')
}</code></pre>
<p>Data-level 캐싱은 여러 컴포넌트에 걸쳐 사용되거나 UI에서 독립적으로 데이터를 캐시 할 때 유용합니다.</p>
<h3 id="ui-level-caching">UI 레벨 캐싱</h3>
<p>전체 컴포넌트, 페이지, 또는 레이아웃을 캐시하려면 컴포넌트 또는 페이지 본체의 상단에 <code>use cache</code> 지시어를 추가하십시오.</p>
<pre data-lang='tsx highlight={1,4,5} title="app/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function Page() {
  'use cache'
  cacheLife('hours')

  const users = await db.query('SELECT * FROM users')

  return (
    &lt;ul&gt;
      {users.map((user) =&gt; (
        &lt;li key={user.id}&gt;{user.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p>파일 상단에 "<code>use cache</code>"을 추가하면 파일에 모든 내보내기 된 기능은 캐시됩니다.</p>
</blockquote>
<h3 id="streaming-uncached-data">uncached 데이터 스트리밍</h3>
<p>API, 데이터베이스, 또는 기타 동기화 작업과 같은 비동기 소스에서 데이터를 읽는 컴포넌트는 모든 요청에 신선한 데이터를 요구하고 <code>"use cache"</code>을 사용하지 않습니다.</p>
<p>대신 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>의 컴포넌트를 감싸고 미백 UI를 제공합니다. 미끄러운 쉘을 가진 미끄러운 배는 요청 시간에 동기화 작업이 실행됩니다.</p>
<pre data-lang='tsx title="page.tsx"'><code>import { Suspense } from 'react'

async function LatestPosts() {
  const data = await fetch('https://api.example.com/posts')
  const posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;My Blog&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading posts...&lt;/p&gt;}&gt;
        &lt;LatestPosts /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>예를 들어 <code>&lt;p&gt;Loading posts...&lt;/p&gt;</code>은 정적 쉘에 포함되어 있으며, 요청에 시간에 포스트 스트림이 포함되어 있습니다.</p>
<p>uncached 읽을 주변 <code>&lt;Suspense&gt;</code> 경계가없는, dev overlay 표면이이 수정과 차단 루트 통찰력을 :</p>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p>패턴, 코드 샘플 및 거래 오프와 상세한 연습에 각 고정 카드 링크. 다이빙 카드 클릭.</p>
</blockquote>
<p><code>&lt;Suspense&gt;</code>은 async 작업이 완료되었지만, 동적 렌더링으로 컴포넌트를 선택하지 않습니다. 컴포넌트만 동시 작업을 수행하면 <code>&lt;Suspense&gt;</code>에 감싸는지 여부에 관계없이 미리 렌더링하는 동안 완료됩니다.</p>
<h2 id="working-with-runtime-apis">runtime API와 함께 작동</h2>
<p>Runtime APIs는 사용자가 요청할 때만 사용할 수 있는 정보를 요구합니다. 이 항목은 다음과 같습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies">cookies</a> - 사용자의 쿠키 데이터</li>
<li><a href="#/docs/app/api-reference/functions/headers">headers</a> - <code>headers</code> 요청</li>
<li><a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> - URL 쿼리 매개 변수</li>
<li><a href="#/docs/app/api-reference/file-conventions/page#params-optional">params</a> - 동적 경로 매개 변수. <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>를 사용하여 빌드 시간에 특정 값을 미리 정의, 또는 캐시 컴포넌트와 ISR은 앱 쉘을 제공하지만 알 수없는 <code>params</code> 배경에 해결. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a> <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></li>
</ul>
<p>runtime APIs에 액세스하는 컴포넌트는 <code>&lt;Suspense&gt;</code>에 감싸야한다:</p>
<pre data-lang='tsx title="page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

async function UserGreeting() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')?.value || 'light'
  return &lt;p&gt;Your theme: {theme}&lt;/p&gt;
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;UserGreeting /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><code>&lt;Suspense&gt;</code> 표면없이 실행 시간 API 액세스는 dev 오버레이의 동일한 차단 루트 통찰력을 동일하게 수정합니다.</p>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Runtime-dependent 데이터는 여전히 <a href="#/docs/app/api-reference/directives/use-cache-private">"use cache: private"</a>, Cache 컴포넌트로 배송되는 다른 변형으로 캐시 수명을 부여 할 수 있습니다. 쿠키, 헤더, <code>searchParams</code>를 직접 읽는 기능에 평생을 제공합니다. 미리 표를 포함 할 수 있습니다. <a href="#/docs/app/getting-started/caching#prefetching">↗ prefetch</a></p>
<p>다음 섹션은 <code>use cache: private</code>에 대한 대안을 보여줍니다 : 런타임 값을 추출하고 공유 캐시 함수로 전달합니다.</p>
<h3 id="passing-runtime-values-to-cached-functions">기능 캐시에 runtime 값을 전달</h3>
<p>runtime API에서 값을 추출하고 인자로 캐시된 함수를 전달할 수 있습니다.</p>
<pre data-lang='tsx title="app/profile/page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;ProfileContent /&gt;
    &lt;/Suspense&gt;
  )
}

// Component (not cached) reads runtime data
async function ProfileContent() {
  const session = (await cookies()).get('session')?.value
  return &lt;CachedContent sessionId={session} /&gt;
}

// Cached component receives extracted value as a prop
async function CachedContent({ sessionId }: { sessionId: string }) {
  'use cache'
  // sessionId becomes part of the cache key
  const data = await fetchUserData(sessionId)
  return &lt;div&gt;{data}&lt;/div&gt;
}</code></pre>
<p>요청시, <code>&lt;CachedContent /&gt;</code>은 캐시 항목이 발견되지 않고 동일한 <code>sessionId</code>로 미래의 요청을 위해 결과를 저장합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;CachedContent /&gt;</code>은 요청 데이터 뒤에 문질러서는 미리 렌더링 된 정적 쉘에 추가되지 않습니다. runtime에서 서버리스 요청에 따라 persist가 아닌 기본적으로 <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">in-memory</a>를 캐시하여 각 요청에 다시 투표할 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache-remote">'use cache: remote'</a>에 대한 도달 내구성, 공유 캐싱.</p>
</blockquote>
<p>이 패턴을 통해 <a href="#/docs/app/getting-started/caching#prefetching">prefetching</a>은 클라이언트 전환 중에 사용자의 실제 세션과 <code>&lt;CachedContent /&gt;</code>을 미리 정의 할 수 있으며 클릭 전에 준비된 결과를 가질 수 있습니다. 서버 측 항목이 요청 사이에 거의 살아남을 때도 작동합니다. 평생을 할당하기 때문에 클라이언트가 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> <code>stale</code> 창을 신선하게 취급하는 prefetch에 참여하는 것이 무엇인지 알 수 있습니다.</p>
<h2 id="static-cached-and-streaming">Static, cached 및 Streaming</h2>
<p>정적 콘텐츠, 캐시 동적 콘텐츠 및 단일 페이지에 함께 작동하는 동적 콘텐츠 스트리밍을 보여주는 완벽한 예입니다.</p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'
import Link from 'next/link'

export default function BlogPage() {
  return (
    &lt;&gt;
      {/* Static content - prerendered automatically */}
      &lt;header&gt;
        &lt;h1&gt;Our Blog&lt;/h1&gt;
        &lt;nav&gt;
          &lt;Link href="/"&gt;Home&lt;/Link&gt; | &lt;Link href="/about"&gt;About&lt;/Link&gt;
        &lt;/nav&gt;
      &lt;/header&gt;

      {/* Cached dynamic content - included in the static shell */}
      &lt;BlogPosts /&gt;

      {/* Runtime dynamic content - streams at request time */}
      &lt;Suspense fallback={&lt;p&gt;Loading your preferences...&lt;/p&gt;}&gt;
        &lt;UserPreferences /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

type Post = { id: string; title: string; author: string; date: string }

// Everyone sees the same blog posts (revalidated every hour)
async function BlogPosts() {
  'use cache'
  cacheLife('hours')
  cacheTag('posts')

  const res = await fetch('https://api.vercel.app/blog')
  const posts: Post[] = await res.json()

  return (
    &lt;section&gt;
      &lt;h2&gt;Latest Posts&lt;/h2&gt;
      &lt;ul&gt;
        {posts.map((post) =&gt; (
          &lt;li key={post.id}&gt;
            &lt;h3&gt;{post.title}&lt;/h3&gt;
            &lt;p&gt;
              By {post.author} on {post.date}
            &lt;/p&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/section&gt;
  )
}

// UI that depends on a value stored in cookies
async function UserPreferences() {
  const theme = (await cookies()).get('theme')?.value || 'light'
  const favoriteCategory = (await cookies()).get('category')?.value

  return (
    &lt;aside&gt;
      &lt;p&gt;Your theme: {theme}&lt;/p&gt;
      {favoriteCategory &amp;&amp; &lt;p&gt;Favorite category: {favoriteCategory}&lt;/p&gt;}
    &lt;/aside&gt;
  )
}</code></pre>
<p>사전 렌더링 중, 헤더 (정적) 및 블로그 게시물 (<code>use cache</code>)는 사용자 선호도에 대한 낙하 UI와 함께 정적 쉘의 일부가됩니다. 요청 시간에 쿠키 스트림에 저장된 UI 환경.</p>
<p><code>cookies()</code>을 읽으면 전체 경로가 동적 렌더링으로 선택되지 않습니다. 이전 렌더링 모델이되었습니다. Suspense boundary는 실행 시간 접근 스트림이 있는 fallback UI를 제공하며, 정적 및 캐시된 콘텐츠는 초기 HTML에서 여전히 배송됩니다.</p>
<p><code>&lt;Suspense&gt;</code>은 동기화 액세스가 포함되어 있으므로 오류 경계가 실패합니다. 렌더링 중에 오류가 발생할 수 있는 하위 트리 주위에 포장하십시오. 컴포넌트 수준 경계를 위해 <a href="#/docs/app/api-reference/functions/catchError">catchError</a>를 사용하거나 경로 수준의 경계를 위해 <a href="#/docs/app/api-reference/file-conventions/error">error.js</a> 파일 컨벤션을 사용하십시오.</p>
<p>빌드로 <a href="#/docs/app/api-reference/functions/generate-metadata#with-cache-components">generateMetadata</a>과 <a href="#/docs/app/api-reference/functions/generate-viewport#with-cache-components">generateViewport</a> 내부에 대해 생각하고, uncached fetches 또는 runtime data access surface the same insights and errors as in your page, 당신이 원하는 렌더링을 안내. 알려진 모든 알 수없는 패기값과 비정적 재생을 위해, 캐시 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<h2 id="random-values-and-timestamps">무작위 값과 타임스탬프</h2>
<p><code>Math.random()</code>, <code>Date.now()</code> 또는 <code>crypto.randomUUID()</code> 같은 작업은 실행되는 때마다 다른 값을 생성합니다. 캐시 컴포넌트는 명시적으로 이러한 핸들을 요구합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>performance.now()</code>은 telemetry에 대해 의미하므로 Next.js는 가드 값으로 치료하지 않습니다. 타이밍을 위해 사용하고 대신 로그거 또는 메트릭스로 결과를 전달하십시오.</p>
</blockquote>
<p>요청당 고유의 값을 생성하려면, 이 작업을하기 전에 <a href="#/docs/app/api-reference/functions/io">await io()</a> 호출하여 시간을 요청하고 <code>&lt;Suspense&gt;</code>의 컴포넌트를 포장하십시오.</p>
<pre data-lang='tsx highlight={1,4-6} title="page.tsx"'><code>import { io } from 'next/cache'
import { Suspense } from 'react'

async function UniqueContent() {
  await io()
  const uuid = crypto.randomUUID()
  return &lt;p&gt;Request ID: {uuid}&lt;/p&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;UniqueContent /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>코드가 실제 사용자 요청을 기다릴 경우 <a href="#/docs/app/api-reference/functions/connection">connection()</a> 대신 사용하십시오. <code>io()</code>가 <code>connection()</code>과 어떻게 다릅니다. <a href="#/docs/app/api-reference/functions/io#how-io-differs-from-connection">↗ how io() differs from connection()</a></p>
<p>또는, 당신은 결과를 캐시 할 수 있으므로 모든 사용자는 재검증까지 동일한 값을 볼 수 있습니다 :</p>
<pre data-lang='tsx title="page.tsx"'><code>export default async function Page() {
  'use cache'
  const buildId = crypto.randomUUID()
  return &lt;p&gt;Build ID: {buildId}&lt;/p&gt;
}</code></pre>
<p>당신은이 방법을 운영하는 메모를 할 필요가 없습니다. dev 오버레이 표면은 차단-prerender-random, blocking-prereend-current-time, 또는 blocking-Prerender-crypto insight (전화에 따라 다름) 이러한 수정 :</p>
<p>Dynamic: 모든 요청에 따라 생성 <a href="https://nextjs.org/docs/messages/blocking-prerender-random#generate-on-every-request">↗ Generate on every request</a></p>
<pre data-lang=""><code>await io()
const id = Math.random()
return &lt;Item id={id} /&gt;</code></pre>
<p>캐시: 값 캐시 <a href="https://nextjs.org/docs/messages/blocking-prerender-random#cache-the-random-value">↗ Cache the value</a></p>
<pre data-lang=""><code>function RandomId() {
  "use cache"
  return String(Math.random())</code></pre>
<h2 id="predictable-values">예측 가능한 값</h2>
<p>임의 값과 타임 스탬프와는 달리, 모듈 가져 오기, 동기 I / O, 그리고 순수 계산은 실행되는 동시에 동일한 결과를 생성합니다. 이 작업만을 사용하는 컴포넌트는 자동으로 미리 렌더링되며 출력은 정적 HTML의 일부가 빌드 시간에 있습니다.</p>
<pre data-lang='tsx title="page.tsx"'><code>import fs from 'node:fs'

export default async function Page() {
  const constants = await import('./constants.json')
  const content = fs.readFileSync('./config.json', 'utf-8')
  const items = JSON.parse(content).items ?? []

  return (
    &lt;div&gt;
      &lt;h1&gt;{constants.appName}&lt;/h1&gt;
      &lt;ul&gt;
        {items.map((item) =&gt; (
          &lt;li key={item.id}&gt;{item.value}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>better-sqlite3</code> 또는 Node.js의 내장 <a href="https://nodejs.org/api/sqlite.html">node:sqlite</a>와 같은 동기 API를 가진 임베디드 데이터베이스에 쿼리가 포함되어 있습니다. 동기 소스에서 per-request 데이터를 필요로 하는 경우, 쿼리 전에 <a href="#/docs/app/api-reference/functions/io">await io()</a>를 호출하거나 <a href="#/docs/app/api-reference/functions/connection">connection()</a> 쿼리가 실제 사용자 요청을 기다릴 경우.</p>
</blockquote>
<p>일부 비동기 API는 글꼴이나 구성 파일과 같은 수신 요청에 따라하지 않는 로컬 리소스를 읽습니다. 해당 리소스가 모든 요청에 대해 동일하게 될 것으로 예상되면 렌더링 중 모듈 범위에서 한 번 읽으십시오.</p>
<p>데이터가 렌더링 중에 컴파일되어야 하며 요청을 통해 재사용되고 재사용되고, <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>에서 읽을 수 있습니다. 데이터가 들어오는 요청에 따라 달라거나 시간이 초과될 것으로 예상되는 경우 요청 시간 렌더링 중에 읽어보십시오.</p>
<pre data-lang='tsx title="page.tsx"'><code>import { readFile } from 'node:fs/promises'

const content = await readFile('./config.json', 'utf-8')
const items = JSON.parse(content).items ?? []

export default function Page() {
  return (
    &lt;ul&gt;
      {items.map((item) =&gt; (
        &lt;li key={item.id}&gt;{item.value}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>이 예에서 구성 파일은 모든 요청에 대해 동일하게 될 것으로 예상되므로 모듈 범위에서 한 번 읽습니다. 읽는 것을 기다리는 읽는File() 컴포넌트 안에는 사용 캐시 또는 <code>&lt;Suspense&gt;</code> 경계 뒤에 접근해야 하는 uncached 자료로 대우될 것입니다. 이 파일은 요청에 따라 달라지지 않고 변경할 수 없습니다. 모듈 범위는 가장 간단한 옵션입니다.</p>
<h2 id="prerendering">Prerendering</h2>
<p>빌드 시간에서 Next.js는 루트의 컴포넌트 트리를 렌더링합니다. 각 컴포넌트가 처리되는 방법은 APIs에 따라 다릅니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching#usage">use cache</a>: 결과는 시렁이이고 그것의 일생이 너무 짧은 것 처럼 긴 정체되는 포탄에서 포함됩니다 <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ isn't too short</a></li>
<li><a href="#/docs/app/getting-started/caching#streaming-uncached-data">&lt;Suspense&gt;</a>: fallback UI는 정적 쉘에 포함되어 있으며, 내용이 요청 시간에 스트림을 갖습니다.</li>
<li><a href="#/docs/app/getting-started/caching#predictable-values">예측 가능한 값</a> : 모듈 가져 오기, <code>fs.readFileSync</code> 및 prerender 동안 순수한 계산 완료 및 정적 쉘에 자동으로 포함되어 있습니다</li>
<li>랜덤 값과 타임스탬프: <code>io()</code> + <code>&lt;Suspense&gt;</code>를 사용하여 요청당 고유의 값을 얻을 수 있습니다. 또는 <code>use cache</code> 사용자는 사용자의 전체를 공유합니다. <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">↗ 무작위 값과 타임스탬프</a></li>
</ul>
<p>이 생성은 초기 페이지로드에 HTML로 구성된 정적 쉘과 클라이언트 측 내비게이션을 위한 직렬 RSC 페이로드를 생성하고 브라우저가 URL로 직접 탐색하거나 다른 페이지에서 전환할 수 있는지 여부를 즉시 완전히 렌더링 된 콘텐츠를 수신합니다. 이 렌더링 접근은 Partial Prerendering (PPR), Cache 컴포넌트와 기본 동작을 호출합니다. <a href="#/docs/app/getting-started/server-and-client-components#on-the-server">↗ RSC Payload</a></p>
<p><img alt="Partially re-rendered Product Page showing static nav and product information, and dynamic cart and recommended products" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/learn/light/thinking-in-ppr.png"/></p>
<p>모든 생산된 정적 쉘은 업스트림 서버로 이동하지 않고 CDN에서 직접 제공 할 수 있습니다. 이것은 직접 탐색을 <a href="#/docs/app/getting-started/caching#instant-navigation">즉시</a> 만듭니다.</p>
<p>분기 정적 쉘에서 어떤 끝이 빌드 시간에 알려진 것에 달려 있습니다. 루트의 동적 인 퍼퓸이 알려져있을 때, 쉘은 콘크리트 내용과 나머지 uncached 또는 런타임 데이터가 <code>&lt;Suspense&gt;</code> fallback 뒤에 아직도 흐릅니다. 퍼퓸이 알려진 경우 재사용 할 수없는 URL-independent 버전은 <a href="#/docs/app/glossary#app-shell">App Shell</a>입니다. 퍼럼 별 부품이있는 동일한 정적 쉘은 해당 미들백 뒤에 남아 있습니다. 첫번째 방문 후에 구체적인 버전에 있는 Incremental 정체되는 재생 충분한 양. <a href="#/docs/app/api-reference/functions/generate-static-params">↗ dynamic params</a> <a href="#/docs/app/getting-started/caching#incremental-static-regeneration">↗ Incremental Static Regeneration</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;Suspense&gt;</code> 내부의 Prerendered content는 일반적으로 첫 번째 페인트의 일부입니다. HTML의 많은 페이지에, 경계의 fallback 여전히 직접 방문에 간략하게 표시 할 수 있습니다. 왜 학습하는 스트리밍 가이드를 참조하십시오. <a href="#/docs/app/guides/streaming#when-a-fallback-shows-around-static-content">↗ streaming guide</a></p>
</blockquote>
<p>Next.js는 미리 렌더링하는 동안 완료 할 수없는 컴포넌트를 명시적으로 처리해야 합니다. 그것은 dev overlay 및 dev 서버 콘솔에서 검증 통찰력을 표면으로 경로와 고정점 ( 접근을 캐시, <code>&lt;Suspense&gt;</code> 경계로 이동, 또는 경로를 선택). 이 검증은 정적 쉘을 생산하는 모든 경로를 유지하므로 직접 탐색은 즉시 유지됩니다.</p>
<p><img alt="Diagram showing partially rendered page on the client, with loading UI for chunks that are being streamed." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<blockquote>
<p>😀 시계</p>
<p>왜 부분적인 렌더링과 어떻게 작동 → YouTube (10 분). <a href="https://www.youtube.com/watch?v=MTcPrTIBkpA">↗ YouTube (10 minutes)</a></p>
</blockquote>
<h3 id="maximizing-the-static-shell">정적 쉘을 극대화</h3>
<p>더 깊은 동작은 트리에 앉아, 페이지의 더 미리 렌더링 될 수 있습니다. 이것은 구조상 패턴 캐시 컴포넌트 보상: 모든 곳에서 적용하는 일반적인 연습, 그리고 그 후 수행 즉시 탐색 및 prefetching의 기초. 데이터 fetches와 같은 모든 실행 API 및 동기화 작업에 적용됩니다. <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">↗ runtime APIs</a></p>
<p><code>params</code>을 최고 수준으로 분리하는 레이아웃을 고려하십시오.</p>
<pre data-lang='tsx title="app/shop/[slug]/layout.tsx"'><code>export default async function Layout({
  children,
  params,
}: LayoutProps&lt;'/shop/[slug]'&gt;) {
  const { slug } = await params

  return (
    &lt;div&gt;
      &lt;Sidebar /&gt;
      &lt;h1&gt;{slug}&lt;/h1&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>이 퍼퓸이 동적이라면 (<a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>)에 의해 제공되지 않는 경우, 실행 데이터와 레이아웃은 사전 렌더링 될 수 없습니다.</p>
<p>그러나, 그것은 종종 트리 아래 매개 변수 값을 읽을 수 있습니다. 레이아웃 수준에서 기다리는 대신, 파라스가 약속을 전달하고 거기를 기다리고 :</p>
<pre data-lang='tsx highlight={3-4,11-16} title="app/shop/[slug]/layout.tsx"'><code>import { Suspense } from 'react'

// Not async: this layout never awaits params
export default function Layout({
  children,
  params,
}: LayoutProps&lt;'/shop/[slug]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Sidebar /&gt;
      &lt;Suspense fallback={&lt;h1&gt;Loading...&lt;/h1&gt;}&gt;
        {/* await happens inside the boundary, so the shell still renders */}
        {params.then(({ slug }) =&gt; (
          &lt;SlugHeading slug={slug} /&gt;
        ))}
      &lt;/Suspense&gt;
      {children}
    &lt;/div&gt;
  )
}

function SlugHeading({ slug }: { slug: string }) {
  return &lt;h1&gt;{slug}&lt;/h1&gt;
}</code></pre>
<p>이제 <code>&lt;Sidebar /&gt;</code>, <code>{children}</code> 및 스스펜스 떨어짐은 정적 쉘의 모든 부분입니다. 요청 시간에 <code>SlugHeading</code> 스트림 만. 또한 <code>params</code> 전체를 전달하고 아이 컴포넌트에 기다리고 있습니다.</p>
<p>동일한 원리는 <code>cookies()</code>, <code>headers()</code>, <code>searchParams</code> 및 데이터 fetches에 적용됩니다. 관련 패턴에 대한 <code>React.cache</code>를 사용하여 데이터를 재사용하십시오. <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">↗ React.cache로 데이터를 재사용</a></p>
<p>완전한 워크플로우를 위해 정적 쉘을 최적화합니다. <a href="#/docs/app/guides/optimizing-the-static-shell">↗ 정적 셸 최적화</a></p>
<h3 id="instant-navigation">즉시 탐색</h3>
<p>Cache 컴포넌트는 16.0.0에서 직접 방문을 경로 생성 정적 쉘을 확인. 클라이언트 탐색은 다릅니다. 직접 방문을 커버하는 <code>&lt;Suspense&gt;</code> 경계는 전환 중에 렌더링의 일부가 될 수 없습니다. 프레임워크 단계가 더 쉽게 될 때 구조가 올바르게됩니다. Cache 컴포넌트는 이제이 탐색을 검증하고, 즉시 탐색을 만들기 위해 안내하는 통찰력과 오류를 제공합니다. 예를 들어 <code>&lt;Suspense&gt;</code>의 데이터를 감싸고 <code>use cache</code>로 캐시하거나 액세스가 일어나는 곳을 이동하십시오.</p>
<p>예를 들어, 검사 도구에 대한 즉각적인 탐색 가이드를 읽으십시오. <a href="#/docs/app/guides/instant-navigation">↗ Instant navigation guide</a></p>
<h3 id="prefetching">프리페치</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 사용하여 라우터 prefetches 각 루트의 <a href="#/docs/app/glossary#app-shell">App Shell</a>을 기본적으로 활성화합니다. 앱 쉘은 <code>cookies()</code> 및 <code>headers()</code>에서 파생된 정적 콘텐츠 및 세션 데이터를 포함합니다. <code>searchParams</code> 또는 동적 <code>params</code>와 같은 링크의 URL 데이터에 따라 캐시 된 콘텐츠를 미리 태핑합니다. <code>prefetch={true}</code>를 해당 링크에 설정합니다.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> route에서 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a> 포인트링을 통해 Next.js는 미리 표를 붙인 시간에서 경로를 다시 경로를 렌더링합니다. 이 때 대상 URL이 해결되었습니다. 동일한 규칙은 적용되지만 나무의 더 많은 것은 이제 <code>searchParams</code> 및 <code>params</code>가 범위에 있음을 해결합니다.</p>
<ul>
<li>runtime APIs (passed as a directions)에서 추출한 값으로 <a href="#/docs/app/getting-started/caching#usage">use cache</a> 호출은 per-link prefetch에 참여합니다.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>은 서버에서 실행되며, 런타임 데이터를 직접 읽고, 브라우저의 결과가 per-link prefetch의 일부로 캐시합니다.</li>
<li><a href="#/docs/app/getting-started/caching#streaming-uncached-data">&lt;Suspense&gt;</a> fallbacks는 prefetched UI에 머물며 요청 시간에 콘텐츠 스트림을 공개합니다.</li>
</ul>
<p>이 링크의 프리팹에는 대상 URL이 알려지지 않은 캐시된 내용이 포함되어 있습니다. 미리 볼 수 있는 링크 당 서버 invocation를 비용이 들입니다.</p>
<p>예를 들어, URL에서 <code>searchParams</code>을 읽는 검색 페이지로 이동합니다.</p>
<pre data-lang='tsx title="app/search/page.tsx"'><code>import { Suspense } from 'react'

export default function SearchPage(props: PageProps&lt;'/search'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading results...&lt;/p&gt;}&gt;
      &lt;Results searchParams={props.searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Results({
  searchParams,
}: Pick&lt;PageProps&lt;'/search'&gt;, 'searchParams'&gt;) {
  const { q } = await searchParams
  const results = await search(q)
  return (
    &lt;ul&gt;
      {results.map((result) =&gt; (
        &lt;li key={result.id}&gt;{result.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

async function search(query: string | string[] | undefined) {
  'use cache'
  return db.search(query)
}</code></pre>
<p>직접 방문시, <code>&lt;Results&gt;</code>는 가을 뒤에 흐릅니다.</p>
<p><a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>에서 <code>/search?q=shoes</code>로 이전하면 프레임워크가 링크의 URL에서 <code>searchParams</code>를 해결하므로 캐시 <code>search</code> 결과는 클릭 전에 실행 시간 단축에 포함되어 있습니다. 브라우저는 <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 시간 패스 또는 <code>searchParams</code> 변경 때까지 재사용됩니다.</p>
<p><code>&lt;Link&gt;</code>의 사전 표를 이해하는 Partial Prefetching을 채택하고 어떻게 채택했는지 확인하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a></p>
<p>전체 패턴과 모든 모드에 대한 <code>prefetch</code> 참조를위한 최적화 사전 표를 참조하십시오. <a href="#/docs/app/guides/optimizing-prefetching">↗ Optimizing prefetching guide</a> <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">↗ prefetch reference</a></p>
<h2 id="where-cached-content-is-stored">캐시 된 내용이 저장되는 곳</h2>
<p>캐시된 기능의 산출은 RSC 탑재량으로 일관되게, 건축 시간에 또는 가동 시간에 일관되게 합니다. 이 페이로드는 다른 모든 것이에서 작동합니다. Next.js는 HTML로 렌더링, 서버 또는 원격 저장소에 유지하거나 브라우저에 전송, <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>은 얼마나 긴 각 복사가 신선한 체재하는지 설정:</p>
<ul>
<li>출력을 미리 설치했습니다. 페이로드는 HTML로 렌더링되며 HTML과 RSC 페이로드는 자체 호스팅 또는 CDN 뒤에 플랫폼의 내구성 스토리지에 디스크에 저장됩니다. 직접 방문은 HTML을 얻고 클라이언트 탐색은 RSC 페이로드를 가져옵니다. 함께 그들은 건설 시간에 정적 쉘이며 <a href="#/docs/app/getting-started/caching#incremental-static-regeneration">ISR</a> 업그레이드 후 콘크리트 페이지, <a href="#/docs/app/api-reference/functions/cacheLife#revalidate">revalidate</a> 및 <a href="#/docs/app/api-reference/functions/cacheLife#expire">expire</a> 제어가 재건 될 때. <a href="#/docs/app/getting-started/caching#prerendering">↗ static shell</a></li>
<li>공유 상점. 기본적으로 결과가 per-instance에 머물면 서버가 아닌 에페모닉 저장소가 있습니다. <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>은 인스턴스를 통해 공유된 튼튼한 캐시 핸들러로 이동하며, 높은 히트율에서만 지불하는 네트워크 라운드 트립. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handler</a></li>
<li>브라우저. 페이로드는 클라이언트 탐색 또는 프리팹을 위해 전송된 RSC에 포함되어 있으며 브라우저가 <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 창을 위해 신선하게 유지됩니다. <a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a> 결과는 여기에만 살아 있습니다. <a href="#/docs/app/getting-started/caching#prefetching">↗ prefetch</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>cookies()</code> 또는 <code>headers()</code>를 읽는 앱 쉘은 공유 서버 캐시에 비해 클라이언트의 세션 당 세션 별 캐시입니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
</blockquote>
<p>출력을 미리 정의하고 in-memory 저장소는 단일 배포에 적용된다. 새로운 배포는 새로운 우선 순위를 구축하고 빈 메모리 저장소로 시작합니다. <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a> 뒤에 한 것과 같은 튼튼한 캐시 핸들러에, 캐시 함수의 부호가 그 부호에서 파생되기 때문에, 위에 나르는 수 있습니다. 서버 캐시를 구성하기 위해 실행 시간 캐싱 고려사항을 참조하세요. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handler</a> <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">↗ cache key</a> <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">↗ Runtime 캐싱 고려 사항</a> <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ Self-hosting</a></p>
<blockquote>
<p>알아 두기</p>
<p>Entries는 Turbopack을 사용하여 생산 빌드에서 새로운 배포를 수행합니다. 웹팩을 사용하면 단일 배포에 대해 범위가 있습니다. <a href="#/docs/app/api-reference/directives/use-cache-remote#persistence-across-deploys">배포를 통해 Persistence</a>를 참조하십시오.</p>
</blockquote>
<h2 id="incremental-static-regeneration">Incremental Static Regeneration</h2>
<p>동적 임팩트를 가진 경로에서 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>은 빌드 시간에 나열된 URL을 미리 렌더링합니다. 다른 URL은 <a href="#/docs/app/glossary#app-shell">App Shell</a>을 즉시 제공하므로 현재 알려진 임팩트와 다음 방문자를 위해 캐시 된 배경에서 업그레이드됩니다.</p>
<p>전체 연습을 위한 Cache 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<h2 id="bots-and-crawlers">Bots와 크롤러</h2>
<p><a href="#/docs/app/getting-started/caching#prerendering">Partial Prerendering</a>을 통해 메타데이터는 페이지의 나머지가 정적 쉘으로 미리 렌더링되는 동안 동적 할 수 있습니다. 쉘은 즉시 제공되며 이후의 메타데이터 스트림. 일부 봇과 크롤러는이를 처리 할 수 없으며 <code>&lt;head&gt;</code> 태그에 포함 된 메타 데이터를 볼 필요가 있습니다. Next.js는 사용자 에이전트에 의해 감지하고 정적 쉘을 건너 뛰고 요청 시간에 동적 페이지를 렌더링합니다.</p>
<p>빌드 타임 사전 렌더링 중에 사용할 수 있는 데이터 소스는 요청 시간에 사용할 수 있습니다. 그렇지 않으면 렌더링이 던질 수 있으며,이 봇은 500 오류를받습니다. 이 커버와 목록을 변경하는 방법, 사용자 에이전트를 위한 스트리밍 가이드의 <a href="#/docs/app/guides/streaming#bots-and-crawlers">Bots와 크롤러</a>를 참조하십시오.</p>
<h2 id="next-steps">다음 단계</h2>
<p>이 페이지에 언급된 API와 재검증에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started/revalidating">재검증</a> — 시간이 지나거나 요청이 들어올 때 캐시된 데이터를 재검증합니다.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
</ul>
`,
  en: `<blockquote>
<p>This page covers caching with <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, enabled by setting <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents: true</code></a> in your <code>next.config.ts</code> file. If you're not using Cache Components, see the <a href="#/docs/app/guides/caching-without-cache-components">Caching and Revalidating (Previous Model)</a> guide.</p>
</blockquote>
<p>Caching is a technique for storing the result of data fetching and other computations so that future requests for the same data can be served faster, without doing the work again.</p>
<h2 id="enabling-cache-components">Enabling Cache Components</h2>
<p>New App Router apps created with the recommended <a href="#/docs/app/api-reference/cli/create-next-app"><code>create-next-app</code></a> defaults already have Cache Components and Partial Prefetching enabled.</p>
<p>To enable it in an existing or manually created app, add the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> options to your Next config file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

module.exports = nextConfig</code></pre>
<p>Set <code>partialPrefetching</code> explicitly. Leaving it unset logs a warning, because the first release of Cache Components did not include Partial Prefetching. Set it to <code>false</code> only while <a href="#/docs/app/guides/adopting-partial-prefetching">migrating an app that adopted Cache Components before Partial Prefetching</a>. Both features will be enabled everywhere in the next major release, and the options will be removed.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When Cache Components is enabled, <code>GET</code> Route Handlers follow the same prerendering model as pages. See <a href="#/docs/app/getting-started/route-handlers#with-cache-components">Route Handlers with Cache Components</a> for details.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>The <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> directive caches the return value of async functions and components. You can apply it at two levels:</p>
<ul>
<li><strong>Data-level</strong>: Cache a function that fetches or computes data (e.g., <code>getProducts()</code>, <code>getUser(id)</code>)</li>
<li><strong>UI-level</strong>: Cache an entire component or page (e.g., <code>async function BlogPosts()</code>)</li>
</ul>
<p>A cache directive gives a result a lifetime, which Next.js uses for time-based revalidation and rendering optimizations. For on-demand revalidation after a mutation, see <a href="#/docs/app/getting-started/revalidating">Revalidating</a>. See <a href="#/docs/app/getting-started/caching#prerendering">Prerendering</a> for how cached results become part of the static shell and may be included in a <a href="#/docs/app/getting-started/caching#prefetching">prefetch</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>We recommend pairing every cache directive with a <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>. Without one, the implicit <code>default</code> profile applies.</p>
</blockquote>
<p>Arguments and any values captured from parent scopes automatically become part of the <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">cache key</a>, which means different inputs will produce separate cache entries. See <a href="#/docs/app/api-reference/directives/use-cache#cache-output">cache output</a> for what an entry holds, and <a href="#/docs/app/api-reference/directives/use-cache#constraints">serialization requirements and constraints</a> for details on what can be cached and how arguments work.</p>
<h3 id="data-level-caching">Data-level caching</h3>
<p>To cache an asynchronous function that fetches data, add the <code>use cache</code> directive at the top of the function body:</p>
<pre data-lang='tsx highlight={1,4,5} title="app/lib/data.ts"'><code>import { cacheLife } from 'next/cache'

export async function getUsers() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM users')
}</code></pre>
<p>Data-level caching is useful when the same data is used across multiple components, or when you want to cache the data independently from the UI.</p>
<h3 id="ui-level-caching">UI-level caching</h3>
<p>To cache an entire component, page, or layout, add the <code>use cache</code> directive at the top of the component or page body:</p>
<pre data-lang='tsx highlight={1,4,5} title="app/page.tsx"'><code>import { cacheLife } from 'next/cache'

export default async function Page() {
  'use cache'
  cacheLife('hours')

  const users = await db.query('SELECT * FROM users')

  return (
    &lt;ul&gt;
      {users.map((user) =&gt; (
        &lt;li key={user.id}&gt;{user.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p>If you add "<code>use cache</code>" at the top of a file, all exported functions in the file will be cached.</p>
</blockquote>
<h3 id="streaming-uncached-data">Streaming uncached data</h3>
<p>For components that fetch data from an asynchronous source such as an API, a database, or any other async operation, and require fresh data on every request, do not use <code>"use cache"</code>.</p>
<p>Instead, wrap the component in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> and provide a fallback UI. The fallback ships with the prerendered shell while the async work runs at request time.</p>
<pre data-lang='tsx title="page.tsx"'><code>import { Suspense } from 'react'

async function LatestPosts() {
  const data = await fetch('https://api.example.com/posts')
  const posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;My Blog&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading posts...&lt;/p&gt;}&gt;
        &lt;LatestPosts /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>For example, <code>&lt;p&gt;Loading posts...&lt;/p&gt;</code> is included in the static shell, and the posts stream in at request time.</p>
<p>Without a <code>&lt;Suspense&gt;</code> boundary around the uncached read, the dev overlay surfaces the <strong>blocking-route</strong> insight with this fix:</p>
<p>Stream: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Each fix card links to a detailed walkthrough with patterns, code samples, and trade-offs. Click a card to dive in.</p>
</blockquote>
<p><code>&lt;Suspense&gt;</code> provides a fallback UI while async work completes, but it does not itself opt a component into dynamic rendering. If a component only performs synchronous work, it will complete during prerendering regardless of whether it is wrapped in <code>&lt;Suspense&gt;</code>.</p>
<h2 id="working-with-runtime-apis">Working with runtime APIs</h2>
<p>Runtime APIs require information that is only available when a user makes a request. These include:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> - User's cookie data</li>
<li><a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a> - Request headers</li>
<li><a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> - URL query parameters</li>
<li><a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a> - Dynamic route parameters. Use <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> to prerender specific values at build time, or <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> to serve an <a href="#/docs/app/glossary#app-shell">App Shell</a> while unknown params resolve in the background.</li>
</ul>
<p>Components that access runtime APIs should be wrapped in <code>&lt;Suspense&gt;</code>:</p>
<pre data-lang='tsx title="page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

async function UserGreeting() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')?.value || 'light'
  return &lt;p&gt;Your theme: {theme}&lt;/p&gt;
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;UserGreeting /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>A runtime API access without <code>&lt;Suspense&gt;</code> surfaces the same <strong>blocking-route</strong> insight in the dev overlay, with the same fix:</p>
<p>Stream: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Runtime-dependent data can still be given a cache lifetime with <a href="#/docs/app/api-reference/directives/use-cache-private"><code>"use cache: private"</code></a>, another variant that ships with Cache Components. It gives a lifetime to a function that reads cookies, headers, or <code>searchParams</code> directly, so it can be included in a <a href="#/docs/app/getting-started/caching#prefetching">prefetch</a>.</p>
<p>The following section shows an alternative to <code>use cache: private</code>: extracting a runtime value and passing it to a shared cached function.</p>
<h3 id="passing-runtime-values-to-cached-functions">Passing runtime values to cached functions</h3>
<p>You can extract values from runtime APIs and pass them as arguments to cached functions:</p>
<pre data-lang='tsx title="app/profile/page.tsx"'><code>import { cookies } from 'next/headers'
import { Suspense } from 'react'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;ProfileContent /&gt;
    &lt;/Suspense&gt;
  )
}

// Component (not cached) reads runtime data
async function ProfileContent() {
  const session = (await cookies()).get('session')?.value
  return &lt;CachedContent sessionId={session} /&gt;
}

// Cached component receives extracted value as a prop
async function CachedContent({ sessionId }: { sessionId: string }) {
  'use cache'
  // sessionId becomes part of the cache key
  const data = await fetchUserData(sessionId)
  return &lt;div&gt;{data}&lt;/div&gt;
}</code></pre>
<p>At request time, <code>&lt;CachedContent /&gt;</code> executes if no matching cache entry is found, and stores the result for future requests with the same <code>sessionId</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Because <code>&lt;CachedContent /&gt;</code> is gated behind request data, it isn't added to the prerendered static shell. At runtime it's cached <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">in-memory</a> by default, which doesn't persist across serverless requests, so it may re-evaluate on each request. Reach for <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>'use cache: remote'</code></a> for durable, shared caching.</p>
</blockquote>
<p>With this pattern, <a href="#/docs/app/getting-started/caching#prefetching">prefetching</a> can prerender <code>&lt;CachedContent /&gt;</code> with the user's actual session during a client transition and have the result ready before the click. This works even when server-side entries rarely survive between requests, because the lifetime you assign is what lets the result join the prefetch, where the client treats it as fresh for its <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> <code>stale</code> window.</p>
<h2 id="static-cached-and-streaming">Static, cached, and streaming</h2>
<p>Here's a complete example showing static content, cached dynamic content, and streaming dynamic content working together on a single page:</p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'
import Link from 'next/link'

export default function BlogPage() {
  return (
    &lt;&gt;
      {/* Static content - prerendered automatically */}
      &lt;header&gt;
        &lt;h1&gt;Our Blog&lt;/h1&gt;
        &lt;nav&gt;
          &lt;Link href="/"&gt;Home&lt;/Link&gt; | &lt;Link href="/about"&gt;About&lt;/Link&gt;
        &lt;/nav&gt;
      &lt;/header&gt;

      {/* Cached dynamic content - included in the static shell */}
      &lt;BlogPosts /&gt;

      {/* Runtime dynamic content - streams at request time */}
      &lt;Suspense fallback={&lt;p&gt;Loading your preferences...&lt;/p&gt;}&gt;
        &lt;UserPreferences /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

type Post = { id: string; title: string; author: string; date: string }

// Everyone sees the same blog posts (revalidated every hour)
async function BlogPosts() {
  'use cache'
  cacheLife('hours')
  cacheTag('posts')

  const res = await fetch('https://api.vercel.app/blog')
  const posts: Post[] = await res.json()

  return (
    &lt;section&gt;
      &lt;h2&gt;Latest Posts&lt;/h2&gt;
      &lt;ul&gt;
        {posts.map((post) =&gt; (
          &lt;li key={post.id}&gt;
            &lt;h3&gt;{post.title}&lt;/h3&gt;
            &lt;p&gt;
              By {post.author} on {post.date}
            &lt;/p&gt;
          &lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/section&gt;
  )
}

// UI that depends on a value stored in cookies
async function UserPreferences() {
  const theme = (await cookies()).get('theme')?.value || 'light'
  const favoriteCategory = (await cookies()).get('category')?.value

  return (
    &lt;aside&gt;
      &lt;p&gt;Your theme: {theme}&lt;/p&gt;
      {favoriteCategory &amp;&amp; &lt;p&gt;Favorite category: {favoriteCategory}&lt;/p&gt;}
    &lt;/aside&gt;
  )
}</code></pre>
<p>During prerendering, the header (static) and blog posts (cached with <code>use cache</code>) become part of the static shell, along with the fallback UI for user preferences. The UI preferences stored in cookies stream in at request time.</p>
<p>Reading <code>cookies()</code> here doesn't opt-in the whole route into dynamic rendering, the way the previous rendering model did. The Suspense boundary provides fallback UI where the runtime access streams, while static and cached content still ship in the initial HTML.</p>
<p>Just as <code>&lt;Suspense&gt;</code> contains async access, an <strong>error boundary</strong> contains failures: wrap them around a subtree that might error during rendering. Use <a href="#/docs/app/api-reference/functions/catchError"><code>catchError</code></a> for component-level boundaries, or the <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code></a> file convention for route-level boundaries.</p>
<p>As you build, consider that inside <a href="#/docs/app/api-reference/functions/generate-metadata#with-cache-components"><code>generateMetadata</code></a> and <a href="#/docs/app/api-reference/functions/generate-viewport#with-cache-components"><code>generateViewport</code></a>, uncached fetches or runtime data access surface the same insights and errors as in your page, guiding you to the rendering you intend. For incremental static regeneration with both known and unknown param values, see <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>.</p>
<h2 id="random-values-and-timestamps">Random values and timestamps</h2>
<p>Operations like <code>Math.random()</code>, <code>Date.now()</code>, or <code>crypto.randomUUID()</code> produce different values each time they execute. Cache Components requires you to explicitly handle these.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>performance.now()</code> is meant for telemetry, so Next.js doesn't treat it as a value to guard. Use it for timing and pass the result to your logger or metrics rather than rendering it.</p>
</blockquote>
<p><strong>To generate unique values per request</strong>, defer to request time by calling <a href="#/docs/app/api-reference/functions/io"><code>await io()</code></a> before these operations, and wrap the component in <code>&lt;Suspense&gt;</code>:</p>
<pre data-lang='tsx highlight={1,4-6} title="page.tsx"'><code>import { io } from 'next/cache'
import { Suspense } from 'react'

async function UniqueContent() {
  await io()
  const uuid = crypto.randomUUID()
  return &lt;p&gt;Request ID: {uuid}&lt;/p&gt;
}

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;UniqueContent /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>If the code must wait for a real user request, use <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> instead. See <a href="#/docs/app/api-reference/functions/io#how-io-differs-from-connection">how <code>io()</code> differs from <code>connection()</code></a>.</p>
<p>Alternatively, you can <strong>cache the result</strong> so all users see the same value until revalidation:</p>
<pre data-lang='tsx title="page.tsx"'><code>export default async function Page() {
  'use cache'
  const buildId = crypto.randomUUID()
  return &lt;p&gt;Build ID: {buildId}&lt;/p&gt;
}</code></pre>
<p>You don't need to memorize which operations behave this way. The dev overlay surfaces a <strong>blocking-prerender-random</strong>, <strong>blocking-prerender-current-time</strong>, or <strong>blocking-prerender-crypto</strong> insight (depending on the call) with these fixes:</p>
<p>Dynamic: <a href="https://nextjs.org/docs/messages/blocking-prerender-random#generate-on-every-request">Generate on every request</a></p>
<pre data-lang=""><code>await io()
const id = Math.random()
return &lt;Item id={id} /&gt;</code></pre>
<p>Cache: <a href="https://nextjs.org/docs/messages/blocking-prerender-random#cache-the-random-value">Cache the value</a></p>
<pre data-lang=""><code>function RandomId() {
  "use cache"
  return String(Math.random())</code></pre>
<h2 id="predictable-values">Predictable values</h2>
<p>Unlike random values and timestamps, which can vary between renders, module imports, synchronous I/O, and pure computations produce the same result every time they run. Components using only these operations are prerendered automatically, and their output becomes part of the static HTML at build time.</p>
<pre data-lang='tsx title="page.tsx"'><code>import fs from 'node:fs'

export default async function Page() {
  const constants = await import('./constants.json')
  const content = fs.readFileSync('./config.json', 'utf-8')
  const items = JSON.parse(content).items ?? []

  return (
    &lt;div&gt;
      &lt;h1&gt;{constants.appName}&lt;/h1&gt;
      &lt;ul&gt;
        {items.map((item) =&gt; (
          &lt;li key={item.id}&gt;{item.value}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This includes queries to embedded databases with synchronous APIs, such as <code>better-sqlite3</code> or Node.js's built-in <a href="https://nodejs.org/api/sqlite.html"><code>node:sqlite</code></a>. If you need per-request data from a synchronous source, call <a href="#/docs/app/api-reference/functions/io"><code>await io()</code></a> before the query, or <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> if the query must wait for a real user request.</p>
</blockquote>
<p>Some asynchronous APIs read local resources that don't depend on the incoming request, such as fonts or configuration files. When those resources are expected to be the same for every request, read them once at module scope instead of during rendering</p>
<p>If the data should instead be computed during rendering and reused across requests, wrap the read in <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>. If the data depends on the incoming request or is expected to change over time, read it during request-time rendering.</p>
<pre data-lang='tsx title="page.tsx"'><code>import { readFile } from 'node:fs/promises'

const content = await readFile('./config.json', 'utf-8')
const items = JSON.parse(content).items ?? []

export default function Page() {
  return (
    &lt;ul&gt;
      {items.map((item) =&gt; (
        &lt;li key={item.id}&gt;{item.value}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>In this example, the configuration file is expected to be the same for every request, so it is read once at module scope. Calling <code>await readFile()</code> inside the component would be treated as uncached data that must be either accessed within <code>use cache</code> or behind a <code>&lt;Suspense&gt;</code> boundary. Since this file does not depend on the request and is not expected to change, module scope is the simplest option.</p>
<h2 id="prerendering">Prerendering</h2>
<p>At build time, Next.js renders your route's component tree. How each component is handled depends on the APIs it uses:</p>
<ul>
<li><a href="#/docs/app/getting-started/caching#usage"><code>use cache</code></a>: the result is cached and included in the static shell, as long as its lifetime <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">isn't too short</a></li>
<li><a href="#/docs/app/getting-started/caching#streaming-uncached-data"><code>&lt;Suspense&gt;</code></a>: fallback UI is included in the static shell while the content streams at request time</li>
<li><a href="#/docs/app/getting-started/caching#predictable-values">Predictable values</a>: module imports, <code>fs.readFileSync</code>, and pure computations complete during prerender and are included in the static shell automatically</li>
<li><a href="#/docs/app/getting-started/caching#random-values-and-timestamps">Random values and timestamps</a>: use <code>io()</code> + <code>&lt;Suspense&gt;</code> to get a unique value per request, or <code>use cache</code> to share one across users</li>
</ul>
<p>This generates a static shell consisting of HTML for initial page loads and a serialized <a href="#/docs/app/getting-started/server-and-client-components#on-the-server">RSC Payload</a> for client-side navigation, ensuring the browser receives fully rendered content instantly whether users navigate directly to the URL or transition from another page. This rendering approach is called <strong>Partial Prerendering (PPR)</strong>, the default behavior with Cache Components.</p>
<p><img alt="Partially re-rendered Product Page showing static nav and product information, and dynamic cart and recommended products" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/learn/light/thinking-in-ppr.png"/></p>
<p>Every produced static shell can be served directly from a CDN, without going through to the upstream server. This makes direct navigations <a href="#/docs/app/getting-started/caching#instant-navigation">instant</a>.</p>
<p>What ends up in a route's static shell depends on what's known at build time. When a route's <a href="#/docs/app/api-reference/functions/generate-static-params">dynamic params</a> are known, the shell contains that concrete content, and any remaining uncached or runtime data still streams behind its <code>&lt;Suspense&gt;</code> fallback. When the params aren't known, the reusable, URL-independent version is the <a href="#/docs/app/glossary#app-shell"><strong>App Shell</strong></a>: the same static shell with the param-specific parts left behind their fallbacks. <a href="#/docs/app/getting-started/caching#incremental-static-regeneration">Incremental Static Regeneration</a> fills in the concrete versions after the first visit.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Prerendered content inside <code>&lt;Suspense&gt;</code> is normally part of the first paint. On a page with a lot of HTML, a boundary's fallback may still show briefly on a direct visit. See the <a href="#/docs/app/guides/streaming#when-a-fallback-shows-around-static-content">streaming guide</a> to learn why.</p>
</blockquote>
<p>Next.js requires you to explicitly handle components that can't complete during prerendering. It surfaces a validation insight in the dev overlay and dev server console that names the route and points at fixes (cache the access, move it into a <code>&lt;Suspense&gt;</code> boundary, or opt the route out). This validation keeps every route producing a static shell, so direct navigations stay instant.</p>
<p><img alt="Diagram showing partially rendered page on the client, with loading UI for chunks that are being streamed." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<blockquote>
<p><strong>🎥 Watch:</strong></p>
<p>Why Partial Prerendering and how it works → <a href="https://www.youtube.com/watch?v=MTcPrTIBkpA">YouTube (10 minutes)</a>.</p>
</blockquote>
<h3 id="maximizing-the-static-shell">Maximizing the static shell</h3>
<p>The deeper your async work sits in the tree, the more of the page can be prerendered. This is the structural pattern Cache Components rewards: a general practice worth applying everywhere, and the foundation for the instant navigation and prefetching that follow. It applies to all <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">runtime APIs</a> and async operations like data fetches.</p>
<p>Consider a layout that destructures <code>params</code> at the top level:</p>
<pre data-lang='tsx title="app/shop/[slug]/layout.tsx"'><code>export default async function Layout({
  children,
  params,
}: LayoutProps&lt;'/shop/[slug]'&gt;) {
  const { slug } = await params

  return (
    &lt;div&gt;
      &lt;Sidebar /&gt;
      &lt;h1&gt;{slug}&lt;/h1&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>If this param is dynamic (not provided by <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>), it is runtime data and the layout cannot be prerendered.</p>
<p>However, it is often possible to read the parameter value further down the tree. Instead of awaiting at the layout level, pass the params promise down and await there:</p>
<pre data-lang='tsx highlight={3-4,11-16} title="app/shop/[slug]/layout.tsx"'><code>import { Suspense } from 'react'

// Not async: this layout never awaits params
export default function Layout({
  children,
  params,
}: LayoutProps&lt;'/shop/[slug]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Sidebar /&gt;
      &lt;Suspense fallback={&lt;h1&gt;Loading...&lt;/h1&gt;}&gt;
        {/* await happens inside the boundary, so the shell still renders */}
        {params.then(({ slug }) =&gt; (
          &lt;SlugHeading slug={slug} /&gt;
        ))}
      &lt;/Suspense&gt;
      {children}
    &lt;/div&gt;
  )
}

function SlugHeading({ slug }: { slug: string }) {
  return &lt;h1&gt;{slug}&lt;/h1&gt;
}</code></pre>
<p>Now <code>&lt;Sidebar /&gt;</code>, <code>{children}</code>, and the Suspense fallback are all part of the static shell. Only <code>SlugHeading</code> streams in at request time. You can also pass the entire <code>params</code> promise and await it in the child component.</p>
<p>The same principle applies to <code>cookies()</code>, <code>headers()</code>, <code>searchParams</code>, and data fetches. See <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">Reusing data with <code>React.cache</code></a> for a related pattern.</p>
<p>For a complete workflow, see <a href="#/docs/app/guides/optimizing-the-static-shell">Optimizing the static shell</a>.</p>
<h3 id="instant-navigation">Instant navigation</h3>
<p>Cache Components shipped in 16.0.0 with verification that direct visits to a route produce a static shell. Client navigations are different: a <code>&lt;Suspense&gt;</code> boundary that covers a direct visit may not be part of the render during a transition. Getting that structure right is easier when the framework steps in. Cache Components now validates these navigations too, giving you insights and errors that guide you to make navigations to your route instant. For example, wrap data in <code>&lt;Suspense&gt;</code>, cache it with <code>use cache</code>, or move where the access happens.</p>
<p>Read the <a href="#/docs/app/guides/instant-navigation">Instant navigation guide</a> for examples and inspection tools.</p>
<h3 id="prefetching">Prefetching</h3>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> enabled, the router prefetches each route's <a href="#/docs/app/glossary#app-shell">App Shell</a> by default. The App Shell includes static content and session data derived from <code>cookies()</code> and <code>headers()</code>. To also prefetch cached content that depends on a link's <strong>URL data</strong>, such as <code>searchParams</code> or dynamic <code>params</code>, set <code>prefetch={true}</code> on that link.</p>
<p>With <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> pointing at a <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> route, Next.js renders that route's component tree again at prefetch time, this time with the destination URL resolved. The same rules apply, but more of the tree resolves now that its <code>searchParams</code> and <code>params</code> are in scope:</p>
<ul>
<li><a href="#/docs/app/getting-started/caching#usage"><code>use cache</code></a> called with values extracted from runtime APIs (passed as arguments) joins the per-link prefetch</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a> executes on the server, reads runtime data directly, and caches the result in the browser as part of the per-link prefetch</li>
<li><a href="#/docs/app/getting-started/caching#streaming-uncached-data"><code>&lt;Suspense&gt;</code></a> fallbacks stay in the prefetched UI while uncached content streams at request time</li>
</ul>
<p>This per-link prefetch includes cached content that resolves after the destination URL is known. It costs a server invocation per prefetchable link.</p>
<p>For example, take a search page that reads <code>searchParams</code> from the URL:</p>
<pre data-lang='tsx title="app/search/page.tsx"'><code>import { Suspense } from 'react'

export default function SearchPage(props: PageProps&lt;'/search'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading results...&lt;/p&gt;}&gt;
      &lt;Results searchParams={props.searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Results({
  searchParams,
}: Pick&lt;PageProps&lt;'/search'&gt;, 'searchParams'&gt;) {
  const { q } = await searchParams
  const results = await search(q)
  return (
    &lt;ul&gt;
      {results.map((result) =&gt; (
        &lt;li key={result.id}&gt;{result.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

async function search(query: string | string[] | undefined) {
  'use cache'
  return db.search(query)
}</code></pre>
<p>On a direct visit, <code>&lt;Results&gt;</code> streams in behind the fallback.</p>
<p>When a <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> to <code>/search?q=shoes</code> is prefetched, the framework resolves <code>searchParams</code> from the link's URL, so the cached <code>search</code> result is included in the runtime prerender before the click. The browser then reuses it until its <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time passes or the <code>searchParams</code> change.</p>
<p>See <a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> to understand how <code>&lt;Link&gt;</code> prefetching behaves and how to adopt it.</p>
<p>See the <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching guide</a> for full patterns and the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch"><code>prefetch</code> reference</a> for all modes.</p>
<h2 id="where-cached-content-is-stored">Where cached content is stored</h2>
<p>A cached function's output is serialized into an <strong>RSC payload</strong>, at build time or at runtime. This payload is what everything else works from. Next.js renders it into HTML, keeps it in a server or remote store, or sends it to the browser, and <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> sets how long each copy stays fresh:</p>
<ul>
<li><strong>Prerendered output.</strong> The payload is rendered to HTML, and the HTML and RSC payload are stored on disk when self-hosting, or in your platform's durable storage behind a CDN. A direct visit gets the HTML, and a client navigation gets the RSC payload. Together they are the <a href="#/docs/app/getting-started/caching#prerendering">static shell</a> at build time and the concrete page after an <a href="#/docs/app/getting-started/caching#incremental-static-regeneration">ISR</a> upgrade, with <a href="#/docs/app/api-reference/functions/cacheLife#revalidate"><code>revalidate</code></a> and <a href="#/docs/app/api-reference/functions/cacheLife#expire"><code>expire</code></a> controlling when it's rebuilt.</li>
<li><strong>Shared store.</strong> By default the result stays in a per-instance, in-memory store that is ephemeral on serverless. <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a> moves it to a durable <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handler</a> shared across instances, a network roundtrip that pays off only at a <strong>high hit rate</strong>.</li>
<li><strong>Browser.</strong> The payload is included in the RSC sent for a client navigation or <a href="#/docs/app/getting-started/caching#prefetching">prefetch</a>, where the browser keeps it fresh for its <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> window. <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a> results live only here.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>An <a href="#/docs/app/glossary#app-shell">App Shell</a> that reads <code>cookies()</code> or <code>headers()</code> is session-specific, cached per session on the client rather than in the shared server cache.</p>
</blockquote>
<p>Prerendered output and the in-memory store are scoped to a single deployment. A new deploy builds new prerenders and starts with an empty in-memory store. Entries in a durable <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handler</a>, such as the one behind <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a>, can carry over while the cached function's code is unchanged, because the <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">cache key</a> is derived from that code. See <a href="#/docs/app/api-reference/directives/use-cache#runtime-caching-considerations">Runtime caching considerations</a> for per-environment behavior and <a href="#/docs/app/guides/self-hosting#caching-and-isr">Self-hosting</a> for configuring the server cache.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Entries carry over to a new deploy in production builds with Turbopack. With webpack, they are scoped to a single deployment. See <a href="#/docs/app/api-reference/directives/use-cache-remote#persistence-across-deploys">Persistence across deploys</a>.</p>
</blockquote>
<h2 id="incremental-static-regeneration">Incremental Static Regeneration</h2>
<p>In a route with dynamic param segments, <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> prerenders the URLs you list at build time. Any other URL is served the <a href="#/docs/app/glossary#app-shell">App Shell</a> instantly, then upgraded in the background with its now-known params and cached for the next visitor.</p>
<p>See <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> for the full walkthrough.</p>
<h2 id="bots-and-crawlers">Bots and crawlers</h2>
<p>With <a href="#/docs/app/getting-started/caching#prerendering">Partial Prerendering</a>, metadata can be dynamic while the rest of the page is prerendered into a static shell. The shell is served immediately and the metadata streams in after. Some bots and crawlers cannot handle this, and need to see the metadata included in the <code>&lt;head&gt;</code> tag of the document. Next.js detects them by their user agent, skips the static shell, and renders the page dynamically at request time.</p>
<p>Data sources available during the build-time prerender have to be available at request time too. Otherwise the render may throw, and these bots receive a 500 error. See <a href="#/docs/app/guides/streaming#bots-and-crawlers">Bots and crawlers</a> in the Streaming guide for which user agents this covers and how to change the list.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about revalidation and the APIs mentioned on this page.</p>
<ul>
<li><a href="#/docs/app/getting-started/revalidating">Revalidating</a>: Learn how to revalidate cached data using time-based and on-demand strategies.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
</ul>
`
})
