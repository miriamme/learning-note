registerDocument("/docs/app/guides/caching-without-cache-components", {
  ko: `<blockquote>
<p>이 가이드는 <code>cacheComponents</code> 플래그에서 버전 16에 도입 된 Cache 컴포넌트를 사용하지 않습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a> <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ cacheComponents flag</a></p>
</blockquote>
<h2 id="caching-fetch-requests">캐싱 <code>fetch</code> 요청</h2>
<p>기본적으로 <a href="#/docs/app/api-reference/functions/fetch">fetch</a> 요청은 캐시되지 않습니다. <code>cache</code> 옵션을 <code>'force-cache'</code>로 설정하여 <code>cache</code> 개별 요청을 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { cache: 'force-cache' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { cache: 'force-cache' })
}</code></pre>
<p><code>fetch</code> API 참조를 참조하여 더 많은 것을 배우십시오. <a href="#/docs/app/api-reference/functions/fetch">↗ fetch API reference</a></p>
<h3 id="unstable_cache-for-non-fetch-functions">비 <code>fetch</code> 기능을 위한 <code>unstable_cache</code></h3>
<p><code>unstable_cache</code>은 <code>fetch</code>를 사용하지 않는 데이터베이스 쿼리 및 기타 동기화 기능의 결과를 캐시 할 수 있습니다. <code>unstable_cache</code>을 기능 주위에 랩 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/data.ts"'><code>import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getCachedUser = unstable_cache(
  async (id: string) =&gt; {
    return db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .then((res) =&gt; res[0])
  },
  ['user'], // cache key prefix
  {
    tags: ['user'],
    revalidate: 3600,
  }
)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/data.js"'><code>import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getCachedUser = unstable_cache(
  async (id) =&gt; {
    return db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .then((res) =&gt; res[0])
  },
  ['user'], // cache key prefix
  {
    tags: ['user'],
    revalidate: 3600,
  }
)</code></pre>
<p>세 번째 인수는 다음과 같습니다.</p>
<ul>
<li><code>tags</code>: <code>revalidateTag</code>를 사용하여 <code>tags</code>의 배열.</li>
<li><code>revalidate</code>: 캐시가 재검증되기 전에 초의 수.</li>
</ul>
<p><code>unstable_cache</code> API 참조를 참조하여 더 많은 것을 배우십시오. <a href="#/docs/app/api-reference/functions/unstable_cache">↗ unstable_cache API reference</a></p>
<h3 id="route-segment-config">Route 세그먼트 구성</h3>
<p>페이지, 레이아웃, 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서 설정 옵션을 내보내기하여 경로 수준에서 캐싱 동작을 구성할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/page">↗ Page</a> <a href="#/docs/app/api-reference/file-conventions/layout">↗ Layout</a></p>
<h4 id="dynamic"><code>dynamic</code></h4>
<p>레이아웃이나 페이지의 동적 동작을 완전히 정적 또는 완전 동적으로 변경합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const dynamic = 'auto'
// 'auto' | 'force-dynamic' | 'error' | 'force-static'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js | route.js"'><code>export const dynamic = 'auto'
// 'auto' | 'force-dynamic' | 'error' | 'force-static'</code></pre>
<ul>
<li><code>'auto'</code> (기본값): 동적 동작을 선택하여 모든 컴포넌트을 방지하지 않고도 캐시할 수 있는 기본 옵션입니다.</li>
<li><code>'force-dynamic'</code>: 힘 동적인 연출, 이는 각 사용자를 요청에 시간에 위해 렌더링되는 경로에서 결과할 것입니다. 이 선택권은 다음과 같습니다: <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a><ul>
<li>레이아웃 또는 페이지의 <code>fetch()</code> 요청의 옵션을 <code>{ cache: 'no-store', next: { revalidate: 0 } }</code>로 설정하십시오.</li>
<li>세그먼트 설정 설정 <code>export const fetchCache = 'force-no-store'</code></li>
</ul>
</li>
<li><code>'error'</code>: 강제 사전 렌더링 및 캐시는 어떤 컴포넌트 사용 요청 시간 API 또는 uncached 데이터가 오류를 발생하여 레이아웃 또는 페이지의 데이터를 캐시합니다. 이 옵션은 다음과 같습니다.<ul>
<li><code>getStaticProps()</code> 페이지 디렉터리에.</li>
<li>레이아웃 또는 페이지의 <code>fetch()</code> 요청의 옵션을 <code>{ cache: 'force-cache' }</code>로 설정하십시오.</li>
<li>세그먼트 설정을 <code>fetchCache = 'only-cache'</code>로 설정한다.</li>
</ul>
</li>
<li><code>'force-static'</code>: 힘 미리 설치하고 캐시는 <a href="#/docs/app/api-reference/functions/cookies">cookies</a>, <a href="#/docs/app/api-reference/functions/headers">headers()</a> 및 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a>를 강제로 레이아웃 또는 페이지의 데이터를 빈 값으로 돌려줍니다. <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate">revalidate</a>, <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>, 페이지 또는 레이아웃이 <code>force-static</code>로 렌더링 될 수 있습니다.</li>
</ul>
<h4 id="fetchcache"><code>fetchCache</code></h4>
<p>이 옵션을 사용하면 기본 동작을 무시해야 할 경우만 사용해야 합니다.</p>
<p><code>cache</code> 옵션이 없는 <code>fetch</code> 요청은 <code>next build</code> 중 한 번에 한번에 삽입되어 요청시 API가 사용되기 전에 도달 할 수 있으므로 경로가 그 시점으로 우선 순위를 매기는 것이기 때문입니다. 요청시 API가 모든 요청에 실행된 후 발견된 요청.</p>
<p><code>fetchCache</code>은 레이아웃 또는 페이지의 모든 <code>fetch</code> 요청의 기본 <code>cache</code> 옵션을 무시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const fetchCache = 'auto'
// 'auto' | 'default-cache' | 'only-cache'
// 'force-cache' | 'force-no-store' | 'default-no-store' | 'only-no-store'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js | route.js"'><code>export const fetchCache = 'auto'
// 'auto' | 'default-cache' | 'only-cache'
// 'force-cache' | 'force-no-store' | 'default-no-store' | 'only-no-store'</code></pre>
<ul>
<li><code>'auto'</code> (default): 요청시 API를 요청하기 전에 기본 옵션을 캐시하여 요청시 API를 캐시할 수 없습니다. 요청시 API를 요청시 캐치 요청시 캐치할 수 없습니다.</li>
<li><code>'default-cache'</code>: <code>fetch</code>로 전달될 어떤 <code>cache</code> 선택권든지 허용하지만 선택권이 제공되지 않는 경우에 그 후에 <code>'force-cache'</code>에 <code>cache</code> 선택권을 놓으십시오. 이것은 요청 시간 APIs가 정정으로 간주된 후에 <code>fetch</code> 요구 조차 의미합니다.</li>
<li><code>'only-cache'</code>: 모든 <code>fetch</code> 요청을 <code>cache: 'force-cache'</code>에 기본을 변경하여 캐시를 선택하면 <code>fetch</code> 요청이 <code>cache: 'no-store'</code>를 사용한다면 오류가 발생합니다.</li>
<li><code>'force-cache'</code>: 모든 <code>fetch</code> 요청을 <code>'force-cache'</code>에 모든 <code>fetch</code> 요청의 캐시 옵션을 설정하여 캐시를 선택 합니다.</li>
<li><code>'default-no-store'</code>: <code>fetch</code>로 전달될 어떤 <code>cache</code> 선택권든지 허용하지만 선택권이 제공되지 않는 경우에 그 후에 <code>'no-store'</code>에 <code>cache</code> 선택권을 놓으십시오. 이것은 요청 시간 APIs의 앞에 <code>fetch</code> 요구가 동적인 것으로 겨냥한다는 것을 의미합니다.</li>
<li><code>'only-no-store'</code>: 모든 <code>fetch</code> 요청을 유지하면 <code>cache: 'no-store'</code>에 기본을 변경하여 <code>fetch</code> 요청이 <code>cache: 'force-cache'</code>를 사용한다면 오류가 발생하지 않도록 설정</li>
<li><code>'force-no-store'</code>: 모든 <code>fetch</code> 요청을 확인하여 캐싱을 설정하여 캐시 옵션을 설정하여 <code>'no-store'</code>에 요청. 이 모든 <code>fetch</code> 요청은 <code>'force-cache'</code> 옵션을 제공하더라도 모든 요청을 다시 읽을 수 있습니다.</li>
</ul>
<h5 id="cross-route-segment-behavior">Cross-route 세그먼트 동작</h5>
<ul>
<li>각 레이아웃과 단일 경로의 페이지에 걸쳐 설정된 옵션은 서로 호환되어야 합니다.<ul>
<li><code>'only-cache'</code>과 <code>'force-cache'</code> 모두 제공되면 <code>'force-cache'</code>가 이깁니다. <code>'only-no-store'</code>와 <code>'force-no-store'</code> 모두 제공되면 <code>'force-no-store'</code>가 이깁니다. 힘 옵션은 <code>'force-*'</code>와 단일 세그먼트를 통해 행동을 변경하면 <code>'only-*'</code>에 의한 오류가 발생합니다.</li>
<li><code>'only-*'</code> 및 <code>'force-*'</code> 옵션의 의도는 전체 경로가 완전히 정적 또는 완전히 동적 인 것을 보장하는 것입니다. 이것은 다음과 같습니다.<ul>
<li><code>'only-cache'</code>과 <code>'only-no-store'</code>의 조합은 단일 경로에 허용되지 않습니다.</li>
<li><code>'force-cache'</code>과 <code>'force-no-store'</code>의 조합은 단일 경로에 허용되지 않습니다.</li>
</ul>
</li>
<li>부모는 <code>'default-no-store'</code>을 제공 할 수 없습니다. children가 <code>'auto'</code> 또는 <code>'*-cache'</code>를 제공 할 수 있으므로 동일한 fetch는 다른 행동을 가질 수 있습니다.</li>
</ul>
</li>
<li><code>'auto'</code>로 공유된 부모 레이아웃을 떠나는 것이 일반적이며, 아이 세그먼트의 다이버 덩어리를 사용자 정의할 수 있습니다.</li>
</ul>
<h2 id="time-based-revalidation">Time 기반 재검증</h2>
<p><code>fetch</code>의 <code>next.revalidate</code> 옵션을 사용하여 지정된 수 초 후에 데이터를 재 유효하게합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { next: { revalidate: 3600 } })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { next: { revalidate: 3600 } })
}</code></pre>
<p>비 <code>fetch</code> 함수의 경우 <code>unstable_cache</code>는 <code>revalidate</code> 옵션(위의 예제 참조)을 허용합니다. <a href="#/docs/app/guides/caching-without-cache-components#unstable_cache-for-non-fetch-functions">↗ example above</a></p>
<h3 id="route-segment-config-revalidate">경로 세그먼트 구성 <code>revalidate</code></h3>
<p>레이아웃 또는 페이지에 대한 기본 유효성 시간을 설정합니다. 이 옵션은 <code>revalidate</code> 값을 개별 <code>fetch</code> 요청으로 설정하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const revalidate = false
// false | 0 | number</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js | route.js"'><code>export const revalidate = false
// false | 0 | number</code></pre>
<ul>
<li><code>false</code> (기본값): <code>'force-cache'</code>에 <code>cache</code> 옵션을 설정한 <code>fetch</code>의 <code>cache</code>에 기본 허리스틱은 요청 시간 API가 사용되기 전에 발견됩니다. <code>revalidate: Infinity</code>와 동일하게 자원이 무한하게 캐시되어야한다는 것을 의미합니다. <code>cache: 'no-store'</code> 또는 <code>revalidate: 0</code>을 사용하여 <code>fetch</code> 요청을 사용하여 캐시되고 동적인 렌더링 된 경로를 만들 수 있습니다. 또는 <code>revalidate</code>을 경로를 기본보다 낮은 포지티브 번호로 설정하여 경로의 유효 빈도를 증가시킵니다.</li>
<li><code>0</code>: 레이아웃이나 페이지를 항상 동적 렌더링 하지 않는 경우도 API 또는 un<code>cache</code>d 데이터 <code>fetch</code>es 발견. 이 옵션은 <code>'no-store'</code>에 <code>cache</code> 옵션을 설정하지 않는 <code>fetch</code> 요청의 기본을 변경하지만 <code>'force-cache'</code>로 선택하거나 긍정적 인 <code>revalidate</code>을 사용 <code>fetch</code> 요청을 나타냅니다.</li>
<li><code>number</code>: (초에서) 배치의 기본 유효성 빈도를 설정하거나 <code>n</code> 초로 페이지.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>revalidate 값은 statically analyzable 일 필요가 있습니다. 예를 들어 <code>revalidate = 600</code>은 유효하지만 <code>revalidate = 60 * 10</code>는 아닙니다.</li>
<li>재검증 값은 <code>runtime = 'edge'</code>을 사용하지 않을 때 사용할 수 없습니다.</li>
<li>개발에서 페이지는 항상 주문형으로 렌더링되며 결코 캐시되지 않습니다. 이것은 유효 기간 동안 기다리지 않고 즉시 변경할 수 있습니다.</li>
</ul>
</blockquote>
<h4 id="revalidation-frequency">Revalidation 주파수</h4>
<ul>
<li>각 레이아웃과 단일 경로의 페이지에 대한 가장 낮은 <code>revalidate</code> 전체 경로의 유효성 주파수를 결정합니다. 이 자녀 페이지는 부모 레이아웃으로 자주 재부정됩니다.</li>
<li><code>fetch</code>의 개별 요청은 경로의 기본 <code>revalidate</code>보다 낮은 <code>revalidate</code>를 설정하여 전체 경로의 유효 주파수를 증가시킬 수 있습니다. 이로 인해 동적인 선택이 더 빈번한 재검증이 약간의 기준을 기반으로 합니다.</li>
</ul>
<h2 id="on-demand-revalidation">On-demand revalidation</h2>
<p>이벤트가 끝난 후 캐시 된 데이터를 다시 유효하게하려면 서버 동작이나 Route 핸들러에서 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a> 또는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>를 사용하십시오. <a href="#/docs/app/getting-started/mutating-data">↗ Server Action</a> <a href="#/docs/app/api-reference/file-conventions/route">↗ Route Handler</a></p>
<h3 id="tagging-cached-data">Tagging 캐시 된 데이터</h3>
<p><code>next.tags</code>를 사용하여 <code>fetch</code> 요청을 사용하여 주문 캐시 유효성 검사를 가능하게하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>export async function getUserById(id: string) {
  const data = await fetch(\`https://...\`, {
    next: { tags: ['user'] },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/data.js"'><code>export async function getUserById(id) {
  const data = await fetch(\`https://...\`, {
    next: { tags: ['user'] },
  })
}</code></pre>
<p>비 <code>fetch</code> 함수의 경우 <code>unstable_cache</code>는 <code>tags</code> 옵션(예를 들어 보십시오)도 허용합니다. <a href="#/docs/app/guides/caching-without-cache-components#unstable_cache-for-non-fetch-functions">↗ example above</a></p>
<h3 id="revalidatetag"><code>revalidateTag</code></h3>
<p><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a> 태그로 캐시 된 데이터가 유효하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/actions.ts"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidateTag('user', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/actions.js"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidateTag('user', 'max')
}</code></pre>
<h3 id="revalidatepath"><code>revalidatePath</code></h3>
<p><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>을 사용하는 특정 경로 경로에 대한 모든 캐시 된 데이터를 유효성:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/actions.ts"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/actions.js"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<h2 id="deduplicating-requests">Deduplicating 요청</h2>
<p><code>fetch</code> (자동화되는)를 사용하지 않고 ORM 또는 데이터베이스를 직접 사용하거나 단일 렌더링 패스 내에서 요청을 deduplicate하는 <a href="https://react.dev/reference/react/cache">React cache</a> 함수와 데이터 액세스를 감싸는 경우: <a href="#/docs/app/api-reference/functions/fetch#memoization">↗ automatically memoized</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>import { cache } from 'react'
import { db, posts, eq } from '@/lib/db'

export const getPost = cache(async (id: string) =&gt; {
  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id)),
  })
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/data.js"'><code>import { cache } from 'react'
import { db, posts, eq } from '@/lib/db'

export const getPost = cache(async (id) =&gt; {
  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id)),
  })
})</code></pre>
<h2 id="preloading-data">Preloading data</h2>
<p>이 데이터는 데이터가 초기에 시작될 수 있도록, 이 데이터는 이미 컴포넌트 렌더링에 의해 사용할 수 있습니다.</p>
<p>React의 <a href="https://react.dev/reference/react/cache">cache</a>를 사용하여 <code>server-only</code> 패키지를 결합하여 재사용 가능한 사전 로드 유틸리티를 만듭니다. <a href="https://www.npmjs.com/package/server-only">↗ server-only package</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="utils/get-item.ts"'><code>import { cache } from 'react'
import 'server-only'

export const getItem = cache(async (id: string) =&gt; {
  // ...
})

export const preload = (id: string) =&gt; {
  void getItem(id)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="utils/get-item.js"'><code>import { cache } from 'react'
import 'server-only'

export const getItem = cache(async (id) =&gt; {
  // ...
})

export const preload = (id) =&gt; {
  void getItem(id)
}</code></pre>
<p>그런 다음 <code>preload()</code>을 호출하여 모든 차단 작업이 너무 데이터가 즉시로드 시작합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/item/[id]/page.tsx"'><code>import { getItem, preload, checkIsAvailable } from '@/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  // Start loading item data
  preload(id)
  // Perform another asynchronous task
  const isAvailable = await checkIsAvailable()

  return isAvailable ? &lt;Item id={id} /&gt; : null
}

async function Item({ id }: { id: string }) {
  const result = await getItem(id)
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/item/[id]/page.js"'><code>import { getItem, preload, checkIsAvailable } from '@/lib/data'

export default async function Page({ params }) {
  const { id } = await params
  // Start loading item data
  preload(id)
  // Perform another asynchronous task
  const isAvailable = await checkIsAvailable()

  return isAvailable ? &lt;Item id={id} /&gt; : null
}

async function Item({ id }) {
  const result = await getItem(id)
  // ...
}</code></pre>
<h2 id="statically-generating-dynamic-routes">동적 경로를 생성하는 Statically</h2>
<p><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>과 동적 경로를 미리 정의하고 시간이 지남에 따라 다시 유효하게하려면 <a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration</a> Guide를 참조하십시오.</p>
`,
  en: `<blockquote>
<p>This guide assumes you are <strong>not</strong> using <a href="#/docs/app/getting-started/caching">Cache Components</a> which was introduced in version 16 under the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code> flag</a>.</p>
</blockquote>
<h2 id="caching-fetch-requests">Caching <code>fetch</code> requests</h2>
<p>By default, <a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code></a> requests are not cached. You can cache individual requests by setting the <code>cache</code> option to <code>'force-cache'</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { cache: 'force-cache' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { cache: 'force-cache' })
}</code></pre>
<p>See the <a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code> API reference</a> to learn more.</p>
<h3 id="unstable_cache-for-non-fetch-functions"><code>unstable_cache</code> for non-<code>fetch</code> functions</h3>
<p><code>unstable_cache</code> allows you to cache the result of database queries and other async functions that don't use <code>fetch</code>. Wrap <code>unstable_cache</code> around the function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/data.ts"'><code>import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getCachedUser = unstable_cache(
  async (id: string) =&gt; {
    return db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .then((res) =&gt; res[0])
  },
  ['user'], // cache key prefix
  {
    tags: ['user'],
    revalidate: 3600,
  }
)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/data.js"'><code>import { unstable_cache } from 'next/cache'
import { db } from '@/lib/db'

export const getCachedUser = unstable_cache(
  async (id) =&gt; {
    return db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .then((res) =&gt; res[0])
  },
  ['user'], // cache key prefix
  {
    tags: ['user'],
    revalidate: 3600,
  }
)</code></pre>
<p>The third argument accepts:</p>
<ul>
<li><code>tags</code>: an array of tags for on-demand revalidation with <code>revalidateTag</code>.</li>
<li><code>revalidate</code>: the number of seconds before the cache is revalidated.</li>
</ul>
<p>See the <a href="#/docs/app/api-reference/functions/unstable_cache"><code>unstable_cache</code> API reference</a> to learn more.</p>
<h3 id="route-segment-config">Route segment config</h3>
<p>You can configure caching behavior at the route level by exporting config options from a <a href="#/docs/app/api-reference/file-conventions/page">Page</a>, <a href="#/docs/app/api-reference/file-conventions/layout">Layout</a>, or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>.</p>
<h4 id="dynamic"><code>dynamic</code></h4>
<p>Change the dynamic behavior of a layout or page to fully static or fully dynamic.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const dynamic = 'auto'
// 'auto' | 'force-dynamic' | 'error' | 'force-static'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js | route.js"'><code>export const dynamic = 'auto'
// 'auto' | 'force-dynamic' | 'error' | 'force-static'</code></pre>
<ul>
<li><strong><code>'auto'</code></strong> (default): The default option to cache as much as possible without preventing any components from opting into dynamic behavior.</li>
<li><strong><code>'force-dynamic'</code></strong>: Force <a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a>, which will result in routes being rendered for each user at request time. This option is equivalent to:<ul>
<li>Setting the option of every <code>fetch()</code> request in a layout or page to <code>{ cache: 'no-store', next: { revalidate: 0 } }</code>.</li>
<li>Setting the segment config to <code>export const fetchCache = 'force-no-store'</code></li>
</ul>
</li>
<li><strong><code>'error'</code></strong>: Force prerendering and cache the data of a layout or page by causing an error if any components use Request-time APIs or uncached data. This option is equivalent to:<ul>
<li><code>getStaticProps()</code> in the <code>pages</code> directory.</li>
<li>Setting the option of every <code>fetch()</code> request in a layout or page to <code>{ cache: 'force-cache' }</code>.</li>
<li>Setting the segment config to <code>fetchCache = 'only-cache'</code>.</li>
</ul>
</li>
<li><strong><code>'force-static'</code></strong>: Force prerendering and cache the data of a layout or page by forcing <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a>, <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a> and <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a> to return empty values. It is possible to <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate"><code>revalidate</code></a>, <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a>, or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>, in pages or layouts rendered with <code>force-static</code>.</li>
</ul>
<h4 id="fetchcache"><code>fetchCache</code></h4>
<p><strong>This is an advanced option that should only be used if you specifically need to override the default behavior.</strong></p>
<p>A <code>fetch</code> request that sets no <code>cache</code> option is fetched once during <code>next build</code> if it is reachable <strong>before</strong> any Request-time APIs are used, because the route is prerendered up to that point. Requests discovered <strong>after</strong> a Request-time API run on every request.</p>
<p><code>fetchCache</code> allows you to override the default <code>cache</code> option of all <code>fetch</code> requests in a layout or page.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const fetchCache = 'auto'
// 'auto' | 'default-cache' | 'only-cache'
// 'force-cache' | 'force-no-store' | 'default-no-store' | 'only-no-store'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js | route.js"'><code>export const fetchCache = 'auto'
// 'auto' | 'default-cache' | 'only-cache'
// 'force-cache' | 'force-no-store' | 'default-no-store' | 'only-no-store'</code></pre>
<ul>
<li><strong><code>'auto'</code></strong> (default): The default option to cache <code>fetch</code> requests before Request-time APIs with the <code>cache</code> option they provide and not cache <code>fetch</code> requests after Request-time APIs.</li>
<li><strong><code>'default-cache'</code></strong>: Allow any <code>cache</code> option to be passed to <code>fetch</code> but if no option is provided then set the <code>cache</code> option to <code>'force-cache'</code>. This means that even <code>fetch</code> requests after Request-time APIs are considered static.</li>
<li><strong><code>'only-cache'</code></strong>: Ensure all <code>fetch</code> requests opt into caching by changing the default to <code>cache: 'force-cache'</code> if no option is provided and causing an error if any <code>fetch</code> requests use <code>cache: 'no-store'</code>.</li>
<li><strong><code>'force-cache'</code></strong>: Ensure all <code>fetch</code> requests opt into caching by setting the <code>cache</code> option of all <code>fetch</code> requests to <code>'force-cache'</code>.</li>
<li><strong><code>'default-no-store'</code></strong>: Allow any <code>cache</code> option to be passed to <code>fetch</code> but if no option is provided then set the <code>cache</code> option to <code>'no-store'</code>. This means that even <code>fetch</code> requests before Request-time APIs are considered dynamic.</li>
<li><strong><code>'only-no-store'</code></strong>: Ensure all <code>fetch</code> requests opt out of caching by changing the default to <code>cache: 'no-store'</code> if no option is provided and causing an error if any <code>fetch</code> requests use <code>cache: 'force-cache'</code></li>
<li><strong><code>'force-no-store'</code></strong>: Ensure all <code>fetch</code> requests opt out of caching by setting the <code>cache</code> option of all <code>fetch</code> requests to <code>'no-store'</code>. This forces all <code>fetch</code> requests to be re-fetched every request even if they provide a <code>'force-cache'</code> option.</li>
</ul>
<h5 id="cross-route-segment-behavior">Cross-route segment behavior</h5>
<ul>
<li>Any options set across each layout and page of a single route need to be compatible with each other.<ul>
<li>If both the <code>'only-cache'</code> and <code>'force-cache'</code> are provided, then <code>'force-cache'</code> wins. If both <code>'only-no-store'</code> and <code>'force-no-store'</code> are provided, then <code>'force-no-store'</code> wins. The force option changes the behavior across the route so a single segment with <code>'force-*'</code> would prevent any errors caused by <code>'only-*'</code>.</li>
<li>The intention of the <code>'only-*'</code> and <code>'force-*'</code> options is to guarantee the whole route is either fully static or fully dynamic. This means:<ul>
<li>A combination of <code>'only-cache'</code> and <code>'only-no-store'</code> in a single route is not allowed.</li>
<li>A combination of <code>'force-cache'</code> and <code>'force-no-store'</code> in a single route is not allowed.</li>
</ul>
</li>
<li>A parent cannot provide <code>'default-no-store'</code> if a child provides <code>'auto'</code> or <code>'*-cache'</code> since that could make the same fetch have different behavior.</li>
</ul>
</li>
<li>It is generally recommended to leave shared parent layouts as <code>'auto'</code> and customize the options where child segments diverge.</li>
</ul>
<h2 id="time-based-revalidation">Time-based revalidation</h2>
<p>Use the <code>next.revalidate</code> option on <code>fetch</code> to revalidate data after a specified number of seconds:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { next: { revalidate: 3600 } })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default async function Page() {
  const data = await fetch('https://...', { next: { revalidate: 3600 } })
}</code></pre>
<p>For non-<code>fetch</code> functions, <code>unstable_cache</code> accepts a <code>revalidate</code> option in its configuration (see <a href="#/docs/app/guides/caching-without-cache-components#unstable_cache-for-non-fetch-functions">example above</a>).</p>
<h3 id="route-segment-config-revalidate">Route segment config <code>revalidate</code></h3>
<p>Set the default revalidation time for a layout or page. This option does not override the <code>revalidate</code> value set by individual <code>fetch</code> requests.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx | route.ts"'><code>export const revalidate = false
// false | 0 | number</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js | route.js"'><code>export const revalidate = false
// false | 0 | number</code></pre>
<ul>
<li><strong><code>false</code></strong> (default): The default heuristic to cache any <code>fetch</code> requests that set their <code>cache</code> option to <code>'force-cache'</code> or are discovered before a Request-time API is used. Semantically equivalent to <code>revalidate: Infinity</code> which effectively means the resource should be cached indefinitely. It is still possible for individual <code>fetch</code> requests to use <code>cache: 'no-store'</code> or <code>revalidate: 0</code> to avoid being cached and make the route dynamically rendered. Or set <code>revalidate</code> to a positive number lower than the route default to increase the revalidation frequency of a route.</li>
<li><strong><code>0</code></strong>: Ensure a layout or page is always dynamically rendered even if no Request-time APIs or uncached data fetches are discovered. This option changes the default of <code>fetch</code> requests that do not set a <code>cache</code> option to <code>'no-store'</code> but leaves <code>fetch</code> requests that opt into <code>'force-cache'</code> or use a positive <code>revalidate</code> as is.</li>
<li><strong><code>number</code></strong>: (in seconds) Set the default revalidation frequency of a layout or page to <code>n</code> seconds.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The revalidate value needs to be statically analyzable. For example <code>revalidate = 600</code> is valid, but <code>revalidate = 60 * 10</code> is not.</li>
<li>The revalidate value is not available when using the deprecated <code>runtime = 'edge'</code>.</li>
<li>In Development, Pages are <em>always</em> rendered on-demand and are never cached. This allows you to see changes immediately without waiting for a revalidation period to pass.</li>
</ul>
</blockquote>
<h4 id="revalidation-frequency">Revalidation frequency</h4>
<ul>
<li>The lowest <code>revalidate</code> across each layout and page of a single route will determine the revalidation frequency of the <em>entire</em> route. This ensures that child pages are revalidated as frequently as their parent layouts.</li>
<li>Individual <code>fetch</code> requests can set a lower <code>revalidate</code> than the route's default <code>revalidate</code> to increase the revalidation frequency of the entire route. This allows you to dynamically opt-in to more frequent revalidation for certain routes based on some criteria.</li>
</ul>
<h2 id="on-demand-revalidation">On-demand revalidation</h2>
<p>To revalidate cached data after an event, use <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> or <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> in a <a href="#/docs/app/getting-started/mutating-data">Server Action</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>.</p>
<h3 id="tagging-cached-data">Tagging cached data</h3>
<p>Tag <code>fetch</code> requests with <code>next.tags</code> to enable on-demand cache invalidation:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>export async function getUserById(id: string) {
  const data = await fetch(\`https://...\`, {
    next: { tags: ['user'] },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/data.js"'><code>export async function getUserById(id) {
  const data = await fetch(\`https://...\`, {
    next: { tags: ['user'] },
  })
}</code></pre>
<p>For non-<code>fetch</code> functions, <code>unstable_cache</code> also accepts a <code>tags</code> option (see <a href="#/docs/app/guides/caching-without-cache-components#unstable_cache-for-non-fetch-functions">example above</a>).</p>
<h3 id="revalidatetag"><code>revalidateTag</code></h3>
<p>Invalidate cached data by tag using <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/actions.ts"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidateTag('user', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/actions.js"'><code>import { revalidateTag } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidateTag('user', 'max')
}</code></pre>
<h3 id="revalidatepath"><code>revalidatePath</code></h3>
<p>Invalidate all cached data for a specific route path using <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/actions.ts"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id: string) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/actions.js"'><code>import { revalidatePath } from 'next/cache'

export async function updateUser(id) {
  // Mutate data
  revalidatePath('/profile')
}</code></pre>
<h2 id="deduplicating-requests">Deduplicating requests</h2>
<p>If you are not using <code>fetch</code> (which is <a href="#/docs/app/api-reference/functions/fetch#memoization">automatically memoized</a>), and instead using an ORM or database directly, you can wrap your data access with the <a href="https://react.dev/reference/react/cache">React <code>cache</code></a> function to deduplicate requests within a single render pass:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/data.ts"'><code>import { cache } from 'react'
import { db, posts, eq } from '@/lib/db'

export const getPost = cache(async (id: string) =&gt; {
  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id)),
  })
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/data.js"'><code>import { cache } from 'react'
import { db, posts, eq } from '@/lib/db'

export const getPost = cache(async (id) =&gt; {
  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id)),
  })
})</code></pre>
<h2 id="preloading-data">Preloading data</h2>
<p>You can preload data by creating a utility function that you eagerly call above blocking requests. This lets you initiate data fetching early, so the data is already available by the time the component renders.</p>
<p>Combine the <a href="https://www.npmjs.com/package/server-only"><code>server-only</code> package</a> with React's <a href="https://react.dev/reference/react/cache"><code>cache</code></a> to create a reusable preload utility:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="utils/get-item.ts"'><code>import { cache } from 'react'
import 'server-only'

export const getItem = cache(async (id: string) =&gt; {
  // ...
})

export const preload = (id: string) =&gt; {
  void getItem(id)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="utils/get-item.js"'><code>import { cache } from 'react'
import 'server-only'

export const getItem = cache(async (id) =&gt; {
  // ...
})

export const preload = (id) =&gt; {
  void getItem(id)
}</code></pre>
<p>Then call <code>preload()</code> before any blocking work so the data starts loading immediately:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/item/[id]/page.tsx"'><code>import { getItem, preload, checkIsAvailable } from '@/lib/data'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  // Start loading item data
  preload(id)
  // Perform another asynchronous task
  const isAvailable = await checkIsAvailable()

  return isAvailable ? &lt;Item id={id} /&gt; : null
}

async function Item({ id }: { id: string }) {
  const result = await getItem(id)
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/item/[id]/page.js"'><code>import { getItem, preload, checkIsAvailable } from '@/lib/data'

export default async function Page({ params }) {
  const { id } = await params
  // Start loading item data
  preload(id)
  // Perform another asynchronous task
  const isAvailable = await checkIsAvailable()

  return isAvailable ? &lt;Item id={id} /&gt; : null
}

async function Item({ id }) {
  const result = await getItem(id)
  // ...
}</code></pre>
<h2 id="statically-generating-dynamic-routes">Statically generating dynamic routes</h2>
<p>To prerender dynamic routes with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> and revalidate them over time, see the <a href="#/docs/app/guides/incremental-static-regeneration">Incremental Static Regeneration</a> guide.</p>
`
})
