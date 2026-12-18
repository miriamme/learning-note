registerDocument("/docs/app/guides/client-side-data-fetching/swr", {
  ko: `<p><a href="https://swr.vercel.app">SWR</a>을 사용하여 클라이언트 컴포넌트에 데이터를 fetch하고 Server 컴포넌트의 초기 데이터를 제공하고 캐시 서버 데이터를 사용하여 브라우저의 mutations를 조정합니다. 패턴을 선택하기 위해 클라이언트 측 데이터 fetching을 참조하십시오. <a href="#/docs/app/guides/client-side-data-fetching">↗ 클라이언트에서 데이터 가져오기</a></p>
<h2 id="fetch-data-on-the-client">클라이언트의 Fetch 데이터</h2>
<p>SWR는 브라우저에서 완전히 태깅 할 수 있습니다. 초기보기는 하이드레이션 후 브라우저 요청을 기다릴 수 있습니다. 로드 UI가 나타날 수 있도록 인라인 또는 Suspense 로딩 상태를 선택하십시오. 이 예에서 <code>query</code>은 하이드레이션 후 클라이언트 상태에서 빈 및 업데이트를 시작합니다. <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">↗ inline or Suspense loading state</a></p>
<p>컴포넌트가 자신의 로딩 및 오류 상태를 렌더링 할 때 <code>useSWR</code>을 사용하십시오. 조건 키는 상호 작용이 입력 될 때까지 요청을 지연시킵니다.</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import useSWR from 'swr'

type Product = { id: string; name: string }

async function fetcher(url: string): Promise&lt;Product[]&gt; {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export function ProductAutocomplete({ query }: { query: string }) {
  const {
    data = [],
    error,
    isLoading,
  } = useSWR(
    query ? \`/api/products?query=\${encodeURIComponent(query)}\` : null,
    fetcher
  )

  if (!query) return null
  if (error) return &lt;p&gt;Failed to load products.&lt;/p&gt;
  if (isLoading) return &lt;p&gt;Loading products...&lt;/p&gt;

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h2 id="use-suspense-for-client-data">클라이언트 데이터에 대한 Suspense 사용</h2>
<p>가장 가까운 스스펜스 경계가 로딩 UI를 정의해야 할 때 <code>suspense: true</code>을 사용하십시오. 결과 부하가 발생할 때 경계 바깥의 상호 작용 쉘을 유지하십시오.</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import { Suspense } from 'react'
import useSWR from 'swr'

type Product = { id: string; name: string }

async function fetcher(url: string): Promise&lt;Product[]&gt; {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export function ProductAutocomplete({ query }: { query: string }) {
  if (!query) return null

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
      &lt;ProductResults query={query} /&gt;
    &lt;/Suspense&gt;
  )
}

function ProductResults({ query }: { query: string }) {
  const { data } = useSWR(
    \`/api/products?query=\${encodeURIComponent(query)}\`,
    fetcher,
    { suspense: true }
  )

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>비조건적인 키로, SWR는 Suspense가 해결한 후 <code>data</code>을 정의합니다. 가장 가까운 오류 경계를 가진 요청 오류를 처리하십시오. <a href="#/docs/app/getting-started/error-handling#nested-error-boundaries">↗ error boundary</a></p>
<p><code>isLoading</code> 값은 <code>true</code>입니다. 요청이 실행되고 표시되지 않는 데이터가 없습니다. <code>isValidating</code> 값은 <code>true</code>이며, 요청이 실행될 때마다, 배경 재검증이 포함됩니다.</p>
<p>SWR 키에 안정적인 요청 입력을 사용합니다. 렌더링 중 생성 된 값은 <code>Date.now()</code> 또는 <code>new Date()</code>와 같은 새로운 캐시 항목을 다시 마운트 후 생성합니다. 롤링 시간 범위의 경우, 의도 된 새로 고침 간격의 키를 업데이트하십시오.</p>
<p><code>suspense: true</code>로, Suspense는 초기 데이터 상태를 처리합니다. 같은 키에 대한 나중에 다시 유효성 검사는 현재 데이터가 다시 스스펜스 떨어졌다 대신 렌더링 유지. <code>isValidating</code>를 사용하여 배경을 새로 고침 피드백을 제공합니다. SWR 로드 상태에 대해 자세히 알아보세요. <a href="https://swr.vercel.app/docs/advanced/understanding#combining-with-isloading-and-isvalidating-for-better-ux">↗ SWR loading states</a></p>
<p>더 알아보기: SWR 데이터 fetching. <a href="https://swr.vercel.app/docs/data-fetching">↗ SWR data fetching</a></p>
<blockquote>
<p>알아 두기</p>
<p>독립적 인 Suspense는 읽을 수 있습니다 병렬로 시작 할 때 그들은 컴포넌트를 렌더링 할 수 있습니다. 여러 Suspense는 한 컴포넌트에서 읽을 수 순차적으로 실행합니다. 네트워크 폭포와 SWR 스스펜스에 대해 자세히 알아보세요. <a href="#/docs/app/guides/migrating/from-create-react-app#network-waterfalls">↗ network waterfalls</a> <a href="https://swr.vercel.app/docs/suspense">↗ SWR Suspense</a></p>
</blockquote>
<h2 id="provide-initial-data-from-a-server-component">Server Component의 초기 데이터를 제공합니다.</h2>
<p>초기 렌더링이 데이터와 SWR이 브라우저에서 계속 관리해야 할 때 서버 제공된 데이터 패턴을 사용하십시오. SWR 2.3.0 및 React 19, 서버 컴포넌트는 클라이언트가 넘게 걸리기 전에 fallback 데이터를 제공 할 수 있습니다. <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">↗ server-provided data pattern</a></p>
<p>데이터 소유의 경로 세그먼트에 Scope <code>&lt;SWRConfig&gt;</code>. 공급자는 <code>fallback</code>가 소비자에게 가까이 유지하고 공유 레이아웃에 기능을 추가하는 데이터를 방지합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { SWRConfig } from 'swr'
import { getProduct } from './data' // some server-side function
import { productCache } from './product-cache'
import { ProductView } from './product-view'

export default function Page({ params }: PageProps&lt;'/products/[id]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      {params.then(({ id }) =&gt; (
        &lt;ProductData id={id} /&gt;
      ))}
    &lt;/Suspense&gt;
  )
}

function ProductData({ id }: { id: string }) {
  return (
    &lt;SWRConfig
      value={{
        fallback: {
          // Not awaited: only components that read this key suspend
          [productCache.key(id)]: getProduct(id),
        },
      }}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/SWRConfig&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { Suspense } from 'react'
import { SWRConfig } from 'swr'
import { getProduct } from './data' // some server-side function
import { productCache } from './product-cache'
import { ProductView } from './product-view'

export default function Page({ params }) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      {params.then(({ id }) =&gt; (
        &lt;ProductData id={id} /&gt;
      ))}
    &lt;/Suspense&gt;
  )
}

function ProductData({ id }) {
  return (
    &lt;SWRConfig
      value={{
        fallback: {
          // Not awaited: only components that read this key suspend
          [productCache.key(id)]: getProduct(id),
        },
      }}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/SWRConfig&gt;
  )
}</code></pre>
<p>fallback 및 Client Component는 동일한 SWR 키를 사용해야 합니다. 호출 사이트가 동일한 ID를 공유하기 때문에 키 정의:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/product-cache.ts"'><code>export const productCache = {
  key: (id: string) =&gt; \`/api/products/\${id}\`,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/products/[id]/product-cache.js"'><code>export const productCache = {
  key: (id) =&gt; \`/api/products/\${id}\`,
}</code></pre>
<p>페이지 예에서, Promise는 <code>params.then()</code>에 의해 반환 <code>fallback</code>는 경로 매개 변수가 해결 될 때까지 볼 수. <code>ProductData</code>는 SWR <code>fallback</code>에 대한 별도의 unawaited <code>getProduct(id)</code> 약속을 만듭니다. React는 React Server Component payload를 통해 Promise를 전달하며, 데이터가 해결될 때까지 매칭 키 suspends를 읽는 컴포넌트입니다.</p>
<p>Client Component는 <code>useSWR</code>과 동일한 키로 데이터를 읽습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/product-view.tsx"'><code>'use client'

import useSWR from 'swr'
import { productCache } from './product-cache'

type Product = { id: string; name: string }

async function fetcher(url: string): Promise&lt;Product&gt; {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch product')
  return response.json()
}

export function ProductView({ id }: { id: string }) {
  const { data } = useSWR(productCache.key(id), fetcher, { suspense: true })

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/product-view.js"'><code>'use client'

import useSWR from 'swr'
import { productCache } from './product-cache'

async function fetcher(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch product')
  return response.json()
}

export function ProductView({ id }) {
  const { data } = useSWR(productCache.key(id), fetcher, { suspense: true })

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>fallback</code> 키와 <code>useSWR</code> 키는 정확히 일치해야 합니다. 그들은 편향하면 SWR는 <code>fallback</code> 값과 클라이언트에 fetches를 무시합니다.</p>
</blockquote>
<p><code>fallback</code>은 Hook의 초기값을 제공합니다. 기본적으로 SWR는 <code>fallback</code> 데이터를 stale로 취급하며 하이드레이션 후 브라우저의 재검증이 시작됩니다.</p>
<p>SWR는 낙하 데이터에 대한 시간 기반 신선도 창을 제공하지 않습니다. <code>revalidateIfStale: false</code>을 설정하면 캐시 된 데이터를 훅 마운트 할 때 재검증을 곱합니다. 이 설정은 TanStack Query의 <code>staleTime</code>와 달리 모든 마운트에 적용됩니다.</p>
<p>초점, 재연결, 오염 및 <code>mutate</code>은 여전히 열쇠를 재검증 할 수 있습니다. 일정에 새로 고침하려면 <a href="https://swr.vercel.app/docs/revalidation#revalidate-on-interval">refreshInterval</a>를 설정합니다.</p>
<p>SWR 키 포인트는 <code>GET</code> 메소드를 가진 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에. Route Handler는 fallback을 제공하는 동일한 <code>getProduct</code> 함수를 호출 할 수 있으며 브라우저는 재검증 및 오염을 위해 URL을 사용합니다.</p>
<p>자세히 알아보기: SWR 인수 및 키 및 SWR Next.js 앱 라우터. <a href="https://swr.vercel.app/docs/arguments">↗ SWR arguments and keys</a> <a href="https://swr.vercel.app/docs/with-nextjs">↗ SWR with Next.js App Router</a></p>
<h2 id="cache-server-provided-data-with-cache-components">Cache 서버 제공 데이터 Cache 컴포넌트</h2>
<p>이 패턴을 사용하기 전에 <code>next.config.ts</code>에서 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>을 활성화하십시오. SWR fallback으로 사용 된 서버 데이터를 캐시 할 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>을 추가하고 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 프로파일을 선택하고 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>를 적용하면 유효성 검사가 유효하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/data.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'

export async function getProduct(id: string) {
  'use cache'
  cacheLife('max')
  cacheTag(\`product:\${id}\`)

  const product = await db.product.findUnique({ where: { id } })
  if (!product) throw new Error('Product not found')
  return product
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/products/[id]/data.js"'><code>import { cacheLife, cacheTag } from 'next/cache'

export async function getProduct(id) {
  'use cache'
  cacheLife('max')
  cacheTag(\`product:\${id}\`)

  const product = await db.product.findUnique({ where: { id } })
  if (!product) throw new Error('Product not found')
  return product
}</code></pre>
<p>이 예제는 캐시라이프('max')를 사용하므로 제품 태그를 유효성 검사합니다. 캐시 프로파일 내에서, <code>stale</code>은 Next.js 클라이언트 캐시가 prefetched 페이로드를 재사용 할 수 있는 방법을 제어하고 서버 캐시를 다시 유효하게하고 만료하는 동안. 서버 값이 시간과 새로워야 할 때 더 짧은 프로파일을 선택하십시오.</p>
<p>SWR는 별도의 브라우저 캐시를 소유하므로 재검증 옵션은 <code>cacheLife</code>과 일치하지 않습니다.</p>
<p>동일한 뮤테이션 업데이트 브라우저 캐시 및 캐시 서버 데이터를 유효성 검사하면 공유 계약에 대해 두 가지 식별자를 정의 할 수 있습니다.</p>
<pre data-lang='diff title="app/products/[id]/product-cache.ts"'><code> export const productCache = {
   key: (id: string) =&gt; \`/api/products/\${id}\`,
+  tag: (id: string) =&gt; \`product:\${id}\`,
 }</code></pre>
<pre data-lang='diff title="app/products/[id]/product-cache.js"'><code> export const productCache = {
   key: (id) =&gt; \`/api/products/\${id}\`,
+  tag: (id) =&gt; \`product:\${id}\`,
 }</code></pre>
<p>서버 함수는 <code>cacheTag(productCache.tag(id))</code>을 호출할 수 있습니다. 서버 전용 및 클라이언트 전용 가져오기의 이 계약을 유지하므로 캐시 레이어를 재사용할 수 있습니다.</p>
<h2 id="coordinate-server-and-client-caches-after-mutations">mutations 후에 서버 및 클라이언트 캐시</h2>
<p>fallback은 초기값을 제공합니다. 하이드레이션 후 SWR은 브라우저 캐시와 재검증을 관리합니다. 재사용된 데이터를 위해 SWR 키와 서버 태그를 동일한 캐시 컨트랙트에 보관하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/activity/activity-cache.ts"'><code>export const activityCache = {
  key: '/api/activity/unread',
  tag: (userId: string) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/activity/activity-cache.js"'><code>export const activityCache = {
  key: '/api/activity/unread',
  tag: (userId) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p>fallback에 대한 동일한 키를 사용하여 클라이언트 컴포넌트가 읽고, 뮤테이션. SWR로 <a href="https://swr.vercel.app/docs/mutation">mutate</a>에 쓰기를 전달하고 <code>optimisticData</code>를 제공합니다. SWR는 최적화된 가치를 즉시 보여주고 쓰기가 실패한 경우 다시 롤합니다. 이 예제는 최종 값이 알려져 있기 때문에 동작이 성공한 후 낙관적인 가치를 유지한다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/activity/mark-read-button.tsx"'><code>'use client'

import { useSWRConfig } from 'swr'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const { mutate } = useSWRConfig()

  function markRead() {
    return mutate(
      activityCache.key,
      async () =&gt; {
        await markActivityReadAction()
        return { count: 0 }
      },
      {
        optimisticData: { count: 0 },
        revalidate: false,
        rollbackOnError: true,
        throwOnError: false,
      }
    )
  }

  return &lt;button onClick={markRead}&gt;Mark read&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/activity/mark-read-button.js"'><code>'use client'

import { useSWRConfig } from 'swr'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const { mutate } = useSWRConfig()

  function markRead() {
    return mutate(
      activityCache.key,
      async () =&gt; {
        await markActivityReadAction()
        return { count: 0 }
      },
      {
        optimisticData: { count: 0 },
        revalidate: false,
        rollbackOnError: true,
        throwOnError: false,
      }
    )
  }

  return &lt;button onClick={markRead}&gt;Mark read&lt;/button&gt;
}</code></pre>
<p>Server Action은 데이터베이스에 쓰이며 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>과 태그 서버 데이터를 만료합니다. <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>와 캐시 서버 쿼리를 태그하므로 태그 일치 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/activity/actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'
import {
  getCurrentUserId,
  markActivityRead as markActivityReadInDatabase,
} from './data'
import { activityCache } from './activity-cache'

export async function markActivityReadAction() {
  const userId = await getCurrentUserId()
  await markActivityReadInDatabase(userId)
  updateTag(activityCache.tag(userId))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/activity/actions.js"'><code>'use server'

import { updateTag } from 'next/cache'
import {
  getCurrentUserId,
  markActivityRead as markActivityReadInDatabase,
} from './data'
import { activityCache } from './activity-cache'

export async function markActivityReadAction() {
  const userId = await getCurrentUserId()
  await markActivityReadInDatabase(userId)
  updateTag(activityCache.tag(userId))
}</code></pre>
<p>낙관적인 SWR 가치는 현재 스크린을 새롭게 합니다. <code>updateTag</code>는 다음 캐시된 서버가 신선한 활동을 반환합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Server Action이 즉시 작성을 반영해야 하는 캐시드 읽기가 변경될 때 <code>updateTag</code>을 호출합니다. uncached read는 서버 태그가 업데이트되지 않습니다. 다른 잘못된 동작을 위해 클라이언트 측 데이터 fetching을 참조하십시오. <a href="#/docs/app/guides/client-side-data-fetching#coordinate-mutations">↗ 클라이언트에서 데이터 가져오기</a></p>
</blockquote>
<p>라이브 <code>next-spa-patterns</code> 데모 및 소스 코드를 참조하십시오. SWR 뮤테이션 및 낙관적인 업데이트 및 SWR 문서에 대해 자세히 알아보세요. <a href="https://next-spa-patterns.labs.vercel.dev/swr">↗ live next-spa-patterns demo</a> <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/swr">↗ source code</a> <a href="https://swr.vercel.app/docs/mutation">↗ SWR mutation and optimistic updates</a> <a href="https://swr.vercel.app/docs/getting-started">↗ SWR documentation</a></p>
<p>관련 가이드 및 참고.</p>
<ul>
<li><a href="#/docs/app/getting-started/fetching-data">데이터 가져오기</a> — 데이터를 가져오고 해당 데이터에 의존하는 콘텐츠를 스트리밍합니다.</li>
<li><a href="#/docs/app/guides/single-page-applications">SPAs</a>: Next.js는 Single-Page Application (SPA)를 완전히 지원합니다.</li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: route.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: updateTag 함수에 대한 API 참조.</li>
</ul>
`,
  en: `<p>Use <a href="https://swr.vercel.app">SWR</a> to fetch data in Client Components, provide initial data from Server Components, and coordinate browser mutations with cached server data. See <a href="#/docs/app/guides/client-side-data-fetching">Client-side data fetching</a> to choose a pattern.</p>
<h2 id="fetch-data-on-the-client">Fetch data on the client</h2>
<p>SWR can fetch entirely in the browser when the initial view can wait for a browser request after hydration. Choose an <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">inline or Suspense loading state</a> based on where the loading UI should appear. In these examples, <code>query</code> starts empty and updates from client state after hydration.</p>
<p>Use <code>useSWR</code> when the component should render its own loading and error states. A conditional key delays the request until the interaction provides an input:</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import useSWR from 'swr'

type Product = { id: string; name: string }

async function fetcher(url: string): Promise&lt;Product[]&gt; {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export function ProductAutocomplete({ query }: { query: string }) {
  const {
    data = [],
    error,
    isLoading,
  } = useSWR(
    query ? \`/api/products?query=\${encodeURIComponent(query)}\` : null,
    fetcher
  )

  if (!query) return null
  if (error) return &lt;p&gt;Failed to load products.&lt;/p&gt;
  if (isLoading) return &lt;p&gt;Loading products...&lt;/p&gt;

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h2 id="use-suspense-for-client-data">Use Suspense for client data</h2>
<p>Use <code>suspense: true</code> when the nearest Suspense boundary should define the loading UI. Keep the interactive shell outside the boundary so it remains available while the results load:</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import { Suspense } from 'react'
import useSWR from 'swr'

type Product = { id: string; name: string }

async function fetcher(url: string): Promise&lt;Product[]&gt; {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export function ProductAutocomplete({ query }: { query: string }) {
  if (!query) return null

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
      &lt;ProductResults query={query} /&gt;
    &lt;/Suspense&gt;
  )
}

function ProductResults({ query }: { query: string }) {
  const { data } = useSWR(
    \`/api/products?query=\${encodeURIComponent(query)}\`,
    fetcher,
    { suspense: true }
  )

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>With an unconditional key, SWR defines <code>data</code> after Suspense resolves. Handle request errors with the nearest <a href="#/docs/app/getting-started/error-handling#nested-error-boundaries">error boundary</a>.</p>
<p>The <code>isLoading</code> value is <code>true</code> when a request is running and there is no loaded data to display. The <code>isValidating</code> value is <code>true</code> whenever a request is running, including background revalidation.</p>
<p>Use stable request inputs in an SWR key. Values created during render, such as <code>Date.now()</code> or <code>new Date()</code>, produce a new cache entry after a remount. For a rolling time range, update the key on the intended refresh interval.</p>
<p>With <code>suspense: true</code>, Suspense handles the initial no-data state. Later revalidation for the same key keeps the current data rendered instead of showing the Suspense fallback again. Use <code>isValidating</code> to provide background refresh feedback. Learn more about <a href="https://swr.vercel.app/docs/advanced/understanding#combining-with-isloading-and-isvalidating-for-better-ux">SWR loading states</a>.</p>
<p>Learn more: <a href="https://swr.vercel.app/docs/data-fetching">SWR data fetching</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Independent Suspense reads can start in parallel when they render in sibling components. Multiple Suspense reads in one component run sequentially. Learn more about <a href="#/docs/app/guides/migrating/from-create-react-app#network-waterfalls">network waterfalls</a> and <a href="https://swr.vercel.app/docs/suspense">SWR Suspense</a>.</p>
</blockquote>
<h2 id="provide-initial-data-from-a-server-component">Provide initial data from a Server Component</h2>
<p>Use the <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">server-provided data pattern</a> when the initial render needs the data and SWR should continue managing it in the browser. With SWR 2.3.0 and React 19, a Server Component can provide fallback data before the client takes over.</p>
<p>Scope <code>&lt;SWRConfig&gt;</code> to the route segment that owns the data. The provider keeps the <code>fallback</code> close to its consumer and avoids adding feature data to a shared layout:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { SWRConfig } from 'swr'
import { getProduct } from './data' // some server-side function
import { productCache } from './product-cache'
import { ProductView } from './product-view'

export default function Page({ params }: PageProps&lt;'/products/[id]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      {params.then(({ id }) =&gt; (
        &lt;ProductData id={id} /&gt;
      ))}
    &lt;/Suspense&gt;
  )
}

function ProductData({ id }: { id: string }) {
  return (
    &lt;SWRConfig
      value={{
        fallback: {
          // Not awaited: only components that read this key suspend
          [productCache.key(id)]: getProduct(id),
        },
      }}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/SWRConfig&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { Suspense } from 'react'
import { SWRConfig } from 'swr'
import { getProduct } from './data' // some server-side function
import { productCache } from './product-cache'
import { ProductView } from './product-view'

export default function Page({ params }) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
      {params.then(({ id }) =&gt; (
        &lt;ProductData id={id} /&gt;
      ))}
    &lt;/Suspense&gt;
  )
}

function ProductData({ id }) {
  return (
    &lt;SWRConfig
      value={{
        fallback: {
          // Not awaited: only components that read this key suspend
          [productCache.key(id)]: getProduct(id),
        },
      }}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/SWRConfig&gt;
  )
}</code></pre>
<p>The fallback and Client Component must use the same SWR key. Define the key once so both call sites share the same identity:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/product-cache.ts"'><code>export const productCache = {
  key: (id: string) =&gt; \`/api/products/\${id}\`,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/products/[id]/product-cache.js"'><code>export const productCache = {
  key: (id) =&gt; \`/api/products/\${id}\`,
}</code></pre>
<p>In the page example, the Promise returned by <code>params.then()</code> keeps the fallback visible until the route parameters resolve. <code>ProductData</code> then creates a separate, unawaited <code>getProduct(id)</code> Promise for the SWR <code>fallback</code>. React passes that Promise through the React Server Component payload, and the component reading the matching key suspends until the data resolves.</p>
<p>The Client Component reads the data with <code>useSWR</code> using the same key:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/product-view.tsx"'><code>'use client'

import useSWR from 'swr'
import { productCache } from './product-cache'

type Product = { id: string; name: string }

async function fetcher(url: string): Promise&lt;Product&gt; {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch product')
  return response.json()
}

export function ProductView({ id }: { id: string }) {
  const { data } = useSWR(productCache.key(id), fetcher, { suspense: true })

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/product-view.js"'><code>'use client'

import useSWR from 'swr'
import { productCache } from './product-cache'

async function fetcher(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Failed to fetch product')
  return response.json()
}

export function ProductView({ id }) {
  const { data } = useSWR(productCache.key(id), fetcher, { suspense: true })

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>fallback</code> key and the <code>useSWR</code> key must match exactly. If they drift, SWR ignores the fallback value and fetches on the client.</p>
</blockquote>
<p>The <code>fallback</code> provides the hook's initial value. By default, SWR treats fallback data as stale and starts a browser revalidation after hydration.</p>
<p>SWR does not provide a time-based freshness window for fallback data. Setting <code>revalidateIfStale: false</code> skips revalidation when the hook mounts with cached data. This setting applies to every mount, unlike TanStack Query's <code>staleTime</code>.</p>
<p>Focus, reconnect, polling, and <code>mutate</code> can still revalidate the key. To refresh on a schedule, set <a href="https://swr.vercel.app/docs/revalidation#revalidate-on-interval"><code>refreshInterval</code></a>.</p>
<p>The SWR key points to a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> with a <code>GET</code> method. The Route Handler can call the same <code>getProduct</code> function that provides the fallback, while the browser uses the URL for revalidation and polling.</p>
<p>Learn more: <a href="https://swr.vercel.app/docs/arguments">SWR arguments and keys</a> and <a href="https://swr.vercel.app/docs/with-nextjs">SWR with Next.js App Router</a>.</p>
<h2 id="cache-server-provided-data-with-cache-components">Cache server-provided data with Cache Components</h2>
<p>Enable <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> in <code>next.config.ts</code> before using this pattern. You can then cache the server data used as the SWR fallback. Add <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>, choose a <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> profile, and apply <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> so mutations can invalidate it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/data.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'

export async function getProduct(id: string) {
  'use cache'
  cacheLife('max')
  cacheTag(\`product:\${id}\`)

  const product = await db.product.findUnique({ where: { id } })
  if (!product) throw new Error('Product not found')
  return product
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/products/[id]/data.js"'><code>import { cacheLife, cacheTag } from 'next/cache'

export async function getProduct(id) {
  'use cache'
  cacheLife('max')
  cacheTag(\`product:\${id}\`)

  const product = await db.product.findUnique({ where: { id } })
  if (!product) throw new Error('Product not found')
  return product
}</code></pre>
<p>This example uses <code>cacheLife('max')</code> because writes invalidate the product tag. Within the cache profile, <code>stale</code> controls how long the Next.js client cache can reuse a prefetched payload, while <code>revalidate</code> and <code>expire</code> control the server cache. Choose a shorter profile when the server value should refresh with time.</p>
<p>SWR owns a separate browser cache, so its revalidation options do not need to match <code>cacheLife</code>.</p>
<p>When the same mutation updates the browser cache and invalidates cached server data, you may define both identities in one shared contract:</p>
<pre data-lang='diff title="app/products/[id]/product-cache.ts"'><code> export const productCache = {
   key: (id: string) =&gt; \`/api/products/\${id}\`,
+  tag: (id: string) =&gt; \`product:\${id}\`,
 }</code></pre>
<pre data-lang='diff title="app/products/[id]/product-cache.js"'><code> export const productCache = {
   key: (id) =&gt; \`/api/products/\${id}\`,
+  tag: (id) =&gt; \`product:\${id}\`,
 }</code></pre>
<p>The server function can then call <code>cacheTag(productCache.tag(id))</code>. Keep this contract free of server-only and client-only imports so both cache layers can reuse it.</p>
<h2 id="coordinate-server-and-client-caches-after-mutations">Coordinate server and client caches after mutations</h2>
<p>The fallback provides the initial value. After hydration, SWR manages the browser cache and revalidation. For reused data, keep the SWR key and server tag in the same cache contract:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/activity/activity-cache.ts"'><code>export const activityCache = {
  key: '/api/activity/unread',
  tag: (userId: string) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/activity/activity-cache.js"'><code>export const activityCache = {
  key: '/api/activity/unread',
  tag: (userId) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p>Use the same key for the fallback, the Client Component read, and the mutation. With SWR, pass the write to <a href="https://swr.vercel.app/docs/mutation"><code>mutate</code></a> and provide <code>optimisticData</code>. SWR shows the optimistic value immediately and rolls it back if the write fails. This example keeps the optimistic value after the action succeeds because the final value is known:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/activity/mark-read-button.tsx"'><code>'use client'

import { useSWRConfig } from 'swr'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const { mutate } = useSWRConfig()

  function markRead() {
    return mutate(
      activityCache.key,
      async () =&gt; {
        await markActivityReadAction()
        return { count: 0 }
      },
      {
        optimisticData: { count: 0 },
        revalidate: false,
        rollbackOnError: true,
        throwOnError: false,
      }
    )
  }

  return &lt;button onClick={markRead}&gt;Mark read&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/activity/mark-read-button.js"'><code>'use client'

import { useSWRConfig } from 'swr'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const { mutate } = useSWRConfig()

  function markRead() {
    return mutate(
      activityCache.key,
      async () =&gt; {
        await markActivityReadAction()
        return { count: 0 }
      },
      {
        optimisticData: { count: 0 },
        revalidate: false,
        rollbackOnError: true,
        throwOnError: false,
      }
    )
  }

  return &lt;button onClick={markRead}&gt;Mark read&lt;/button&gt;
}</code></pre>
<p>The Server Action writes to the database and expires the tagged server data with <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>. Tag the cached server query with <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> so the tag matches:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/activity/actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'
import {
  getCurrentUserId,
  markActivityRead as markActivityReadInDatabase,
} from './data'
import { activityCache } from './activity-cache'

export async function markActivityReadAction() {
  const userId = await getCurrentUserId()
  await markActivityReadInDatabase(userId)
  updateTag(activityCache.tag(userId))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/activity/actions.js"'><code>'use server'

import { updateTag } from 'next/cache'
import {
  getCurrentUserId,
  markActivityRead as markActivityReadInDatabase,
} from './data'
import { activityCache } from './activity-cache'

export async function markActivityReadAction() {
  const userId = await getCurrentUserId()
  await markActivityReadInDatabase(userId)
  updateTag(activityCache.tag(userId))
}</code></pre>
<p>The optimistic SWR value updates the current screen. <code>updateTag</code> ensures the next cached server read returns fresh activity.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Call <code>updateTag</code> when a Server Action changes a cached read that must reflect the write immediately. An uncached read does not have a server tag to update. See <a href="#/docs/app/guides/client-side-data-fetching#coordinate-mutations">Client-side data fetching</a> for other invalidation behaviors.</p>
</blockquote>
<p>See the <a href="https://next-spa-patterns.labs.vercel.dev/swr">live <code>next-spa-patterns</code> demo</a> and its <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/swr">source code</a>. Learn more about <a href="https://swr.vercel.app/docs/mutation">SWR mutation and optimistic updates</a> and the <a href="https://swr.vercel.app/docs/getting-started">SWR documentation</a>.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>: Learn how to fetch data and stream content that depends on data.</li>
<li><a href="#/docs/app/guides/single-page-applications">SPAs</a>: Next.js fully supports building Single-Page Applications (SPAs).</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: API reference for the route.js special file.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: API Reference for the updateTag function.</li>
</ul>
`
})
