registerDocument("/docs/app/guides/client-side-data-fetching/tanstack-query", {
  ko: `<p>클라이언트 컴포넌트에 있는 데이터를 fetch하기 위해 <a href="https://tanstack.com/query">TanStack Query</a>를 사용하여 서버 컴포넌트의 초기 데이터를 제공하고, 캐시된 서버 데이터를 가진 브라우저 mutations를 조정합니다. 패턴을 선택하기 위해 클라이언트 측 데이터 fetching을 참조하십시오. <a href="#/docs/app/guides/client-side-data-fetching">↗ 클라이언트에서 데이터 가져오기</a></p>
<h2 id="set-up-the-provider">공급자를 설정</h2>
<p><code>QueryClientProvider</code>의 TanStack Query를 사용하는 경로들을 감싸고 있습니다. 각 서버 렌더링을 위한 새로운 쿼리 클라이언트를 만들고 브라우저에서 하나의 쿼리 클라이언트를 재사용하십시오.</p>
<pre data-lang='tsx title="app/products/providers.tsx"'><code>'use client'

import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

let browserQueryClient: QueryClient | undefined

function getQueryClient() {
  // Keep server requests isolated and preserve the browser cache across renders.
  if (typeof window === 'undefined') return new QueryClient()
  browserQueryClient ??= new QueryClient()
  return browserQueryClient
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    &lt;QueryClientProvider client={getQueryClient()}&gt;
      {children}
    &lt;/QueryClientProvider&gt;
  )
}</code></pre>
<p>가장 가까운 공유 레이아웃에서 공급자를 렌더링:</p>
<pre data-lang='tsx title="app/products/layout.tsx"'><code>import { Providers } from './providers'

export default function Layout({ children }: LayoutProps&lt;'/products'&gt;) {
  return &lt;Providers&gt;{children}&lt;/Providers&gt;
}</code></pre>
<p>데모 소스에서 완전한 공급자 설정을 보고, TanStack Query Advanced SSR 가이드의 공급자 옵션에 대해 알아보세요. <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/react-query">↗ complete provider setup in the demo source</a> <a href="https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr">↗ TanStack Query Advanced SSR guide</a></p>
<h2 id="fetch-data-on-the-client">클라이언트의 Fetch 데이터</h2>
<p>TanStack Query는 브라우저에서 완전히 태깅 할 수 있습니다. 초기보기는 하이드레이션 후 브라우저 요청을 기다릴 수 있습니다. 로드 UI가 나타날 수 있도록 인라인 또는 Suspense 로딩 상태를 선택하십시오. 이 예에서 <code>query</code>은 하이드레이션 후 클라이언트 상태에서 빈 및 업데이트를 시작합니다. <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">↗ inline or Suspense loading state</a></p>
<p>컴포넌트가 자신의 로딩 및 오류 상태를 렌더링 할 때 <code>useQuery</code>을 사용하십시오. <code>enabled</code> 옵션은 상호 작용이 입력 될 때까지 요청을 지연시킵니다.</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import { useQuery } from '@tanstack/react-query'

type Product = { id: string; name: string }

async function searchProducts(query: string): Promise&lt;Product[]&gt; {
  const response = await fetch(
    \`/api/products?query=\${encodeURIComponent(query)}\`
  )
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export function ProductAutocomplete({ query }: { query: string }) {
  const {
    data = [],
    error,
    isPending,
  } = useQuery({
    queryKey: ['product-search', query],
    queryFn: () =&gt; searchProducts(query),
    enabled: query.length &gt; 0,
  })

  if (!query) return null
  if (error) return &lt;p&gt;Failed to load products.&lt;/p&gt;
  if (isPending) return &lt;p&gt;Loading products...&lt;/p&gt;

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>더 알아보기: TanStack 쿼리 쿼리. <a href="https://tanstack.com/query/latest/docs/framework/react/guides/queries">↗ TanStack Query queries</a></p>
<h2 id="use-suspense-for-client-data">클라이언트 데이터에 대한 Suspense 사용</h2>
<p>가장 가까운 스스펜스 경계가 로딩 UI를 정의해야 할 때 <code>useSuspenseQuery</code>을 사용하십시오. 결과 부하가 발생할 때 경계 바깥의 상호 작용 쉘을 유지하십시오.</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { Suspense } from 'react'

type Product = { id: string; name: string }

async function searchProducts(query: string): Promise&lt;Product[]&gt; {
  const response = await fetch(
    \`/api/products?query=\${encodeURIComponent(query)}\`
  )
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
  const { data } = useSuspenseQuery({
    queryKey: ['product-search', query],
    queryFn: () =&gt; searchProducts(query),
  })

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>초기 요청이 실패하면 <code>useSuspenseQuery</code>는 가장 가까운 오류 경계에 오류를 전파합니다. <a href="#/docs/app/getting-started/error-handling#nested-error-boundaries">↗ error boundary</a></p>
<p>쿼리가 데이터가 있으면, 같은 쿼리에 대한 나중에 refetches는 Suspense fallback을 다시 보여주는 대신 캐시 된 데이터를 유지합니다. <code>isFetching</code>을 사용하여 배경을 새로 고침 피드백을 제공합니다.</p>
<p>초기보기가 데이터가 필요하면 아래에서 보이는 Server Component에서 제공합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>한 컴포넌트에서 다중 <code>useSuspenseQuery</code> 통화는 순차적으로 실행됩니다. sibling 컴포넌트에 독립적 인 쿼리를 넣어 또는 <a href="https://tanstack.com/query/latest/docs/framework/react/reference/useSuspenseQueries">useSuspenseQueries</a>를 사용합니다. 요청 폭포에 대해 자세히 알아보기. <a href="https://tanstack.com/query/latest/docs/framework/react/guides/request-waterfalls">↗ request waterfalls</a></p>
</blockquote>
<h2 id="provide-initial-data-from-a-server-component">Server Component의 초기 데이터를 제공합니다.</h2>
<p>초기 렌더링이 데이터와 TanStack 쿼리가 브라우저에서 계속 관리해야 할 때 서버 제공 된 데이터 패턴을 사용하십시오. 서버 컴포넌트는 클라이언트가 넘게 걸리기 전에 초기 쿼리 데이터를 제공 할 수 있습니다. <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">↗ server-provided data pattern</a></p>
<p>TanStack Query 5.40.0 또는 나중에 구출 쿼리를 탈수 할 수 있습니다. 기다리지 않고 <code>prefetchQuery</code>을 시작하고 <code>&lt;HydrationBoundary&gt;</code>로 탈수 된 상태를 전달합니다. Route Handler의 상대 URL이 브라우저에서 만 해결하기 때문에 서버에서 <code>queryFn</code>을 오버라이드합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { Suspense } from 'react'
import {
  defaultShouldDehydrateQuery,
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query'
import { getProduct } from './data'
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
  const queryClient = new QueryClient()

  // Not awaited, so rendering is not blocked.
  void queryClient.prefetchQuery({
    ...productCache.options(id),
    queryFn: () =&gt; getProduct(id),
  })

  return (
    &lt;HydrationBoundary
      state={dehydrate(queryClient, {
        shouldDehydrateQuery: (query) =&gt;
          defaultShouldDehydrateQuery(query) ||
          query.state.status === 'pending',
      })}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { Suspense } from 'react'
import {
  defaultShouldDehydrateQuery,
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query'
import { getProduct } from './data'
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
  const queryClient = new QueryClient()

  // Not awaited, so rendering is not blocked.
  void queryClient.prefetchQuery({
    ...productCache.options(id),
    queryFn: () =&gt; getProduct(id),
  })

  return (
    &lt;HydrationBoundary
      state={dehydrate(queryClient, {
        shouldDehydrateQuery: (query) =&gt;
          defaultShouldDehydrateQuery(query) ||
          query.state.status === 'pending',
      })}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<p>서버 및 클라이언트 컴포넌트는 동일한 쿼리 키를 사용해야 합니다. 키와 쿼리 옵션을 모두 호출 사이트가 동일한 정체성을 공유합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/product-cache.ts"'><code>import { queryOptions } from '@tanstack/react-query'

export type Product = { id: string; name: string }

export const productCache = {
  key: (id: string) =&gt; ['product', id] as const,
  options: (id: string) =&gt;
    queryOptions({
      queryKey: productCache.key(id),
      queryFn: async (): Promise&lt;Product&gt; =&gt; {
        const res = await fetch(\`/api/products/\${id}\`)
        if (!res.ok) throw new Error('Failed to fetch product')
        return res.json()
      },
      staleTime: 30_000,
    }),
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/products/[id]/product-cache.js"'><code>import { queryOptions } from '@tanstack/react-query'

export const productCache = {
  key: (id) =&gt; ['product', id],
  options: (id) =&gt;
    queryOptions({
      queryKey: productCache.key(id),
      queryFn: async () =&gt; {
        const res = await fetch(\`/api/products/\${id}\`)
        if (!res.ok) throw new Error('Failed to fetch product')
        return res.json()
      },
      staleTime: 30_000,
    }),
}</code></pre>
<p>쿼리 함수는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>를 태우므로 클라이언트에서 실행할 수 있습니다. <code>staleTime</code>은 30 초 동안 신선한 하이드레이션 된 데이터를 유지함으로써 즉각적인 클라이언트의 재채화를 방지합니다. 데이터를 빠르게 변경할 수 있는 방법을 기반으로 한 지속 시간을 선택하십시오.</p>
<p>Bigr 기능은 동일한 캐시 컨트랙트에서 키를 가져올 수 있는 다른 클라이언트 인터페이스 모듈에서 쿼리 옵션을 설정할 수 있습니다. TanStack Query 기본값에 대해 자세히 알아보세요. <a href="https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults">↗ TanStack Query defaults</a></p>
<p>SWR로 <code>params.then()</code>은 <code>&lt;Suspense&gt;</code> 내부 <code>id</code>를 해결하고, 경계 아래 <code>ProductData</code> 프리피트를 해결합니다.</p>
<p>클라이언트 컴포넌트는 <code>useSuspenseQuery</code> (또는 <code>useQuery</code> <code>isPending</code> 및 <code>error</code> 상태 인라인 렌더링)과 동일한 쿼리 키를 읽습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/product-view.tsx"'><code>'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { productCache } from './product-cache'

export function ProductView({ id }: { id: string }) {
  const { data } = useSuspenseQuery(productCache.options(id))

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/product-view.js"'><code>'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { productCache } from './product-cache'

export function ProductView({ id }) {
  const { data } = useSuspenseQuery(productCache.options(id))

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<p>더 알아보기: TanStack Query 고급 SSR. <a href="https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr">↗ TanStack Query Advanced SSR</a></p>
<h2 id="cache-server-provided-data-with-cache-components">Cache 서버 제공 데이터 Cache 컴포넌트</h2>
<p>이 패턴을 사용하기 전에 <code>next.config.ts</code>에서 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>을 활성화하십시오. 그런 다음 TanStack Query에 제공 된 서버 데이터를 캐시 할 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>을 추가하고 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 프로파일을 선택하고 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>를 적용하면 유효성 검사가 유효하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/data.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'
import type { Product } from './product-cache'

export async function getProduct(id: string): Promise&lt;Product&gt; {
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
<p>TanStack Query는 별도의 브라우저 캐시를 소유하므로 <code>staleTime</code>은 <code>cacheLife</code>와 일치할 필요가 없습니다.</p>
<p>Cache 컴포넌트가 활성화되어 Next.js는 클라이언트 컴포넌트를 미리 렌더링합니다. <a href="#/docs/app/getting-started/fetching-data#streaming">Suspense</a>의 초기 렌더링 중 필요한 쿼리를 유지하십시오. TanStack Query는 현재 시간을 읽을 수 있으며, 활성 쿼리 상태를 생성하고, 경계는 현재 시간 렌더링 오류를 올리는 대신 작업 Next.js defer를 시켰습니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time-client">↗ current-time prerender error</a></p>
<p>동일한 뮤테이션 업데이트 브라우저 캐시 및 캐시 서버 데이터를 유효성 검사하면 공유 계약에 대해 두 가지 식별자를 정의 할 수 있습니다.</p>
<pre data-lang='diff title="app/products/[id]/product-cache.ts"'><code> export const productCache = {
   key: (id: string) =&gt; ['product', id] as const,
+  tag: (id: string) =&gt; \`product:\${id}\`,
   // ...
 }</code></pre>
<pre data-lang='diff title="app/products/[id]/product-cache.js"'><code> export const productCache = {
   key: (id) =&gt; ['product', id],
+  tag: (id) =&gt; \`product:\${id}\`,
   // ...
 }</code></pre>
<p>서버 함수는 <code>cacheTag(productCache.tag(id))</code>을 호출할 수 있습니다. 서버 전용 및 클라이언트 전용 가져오기의 이 계약을 유지하므로 캐시 레이어를 재사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>TanStack Query의 <code>dehydrate()</code>은 캐시 컴포넌트의 현재 시간을 읽습니다. 초기 데이터를 캐시하는 사전 렌더링 가능한 하이드레이션 돕기를 사용합니다. <a href="#/docs/app/guides/client-side-data-fetching/tanstack-query#build-a-prerenderable-hydration-state">↗ prerenderable hydration helper</a></p>
</blockquote>
<h2 id="coordinate-server-and-client-caches-after-mutations">mutations 후에 서버 및 클라이언트 캐시</h2>
<p>Hydration는 초기 클라이언트 캐시 값을 제공합니다. 하이드레이션 후 TanStack Query는 브라우저 복사 및 재검증을 소유합니다. 재사용 된 데이터를 위해 동일한 캐시 계약의 쿼리 키 및 서버 태그를 유지합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/activity/activity-cache.ts"'><code>export const activityCache = {
  key: ['activity', 'unread'] as const,
  tag: (userId: string) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/activity/activity-cache.js"'><code>export const activityCache = {
  key: ['activity', 'unread'],
  tag: (userId) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p>뮤테이션에서 <code>useMutation</code>의 <a href="https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates">onMutate</a> 콜백을 사용하여 캐시를 즉시 업데이트하고 쓰기가 실패하면 <code>onError</code>의 이전 값을 복원합니다. 이 예제는 최종 값이 알려져 있기 때문에 액션이 성공한 후 낙관적인 가치를 유지합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/activity/mark-read-button.tsx"'><code>'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const queryClient = useQueryClient()
  const queryKey = activityCache.key

  const markRead = useMutation({
    mutationFn: markActivityReadAction,
    onMutate: async () =&gt; {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData(queryKey)
      queryClient.setQueryData(queryKey, { count: 0 })
      return { previous }
    },
    onError: (_error, _variables, context) =&gt; {
      queryClient.setQueryData(queryKey, context?.previous)
    },
  })

  return &lt;button onClick={() =&gt; markRead.mutate()}&gt;Mark read&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/activity/mark-read-button.js"'><code>'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const queryClient = useQueryClient()
  const queryKey = activityCache.key

  const markRead = useMutation({
    mutationFn: markActivityReadAction,
    onMutate: async () =&gt; {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData(queryKey)
      queryClient.setQueryData(queryKey, { count: 0 })
      return { previous }
    },
    onError: (_error, _variables, context) =&gt; {
      queryClient.setQueryData(queryKey, context?.previous)
    },
  })

  return &lt;button onClick={() =&gt; markRead.mutate()}&gt;Mark read&lt;/button&gt;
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
<p>최적화된 쿼리 값은 현재 화면을 업데이트합니다. <code>updateTag</code>은 다음 캐시된 서버가 신선한 활동을 반환합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Server Action이 즉시 작성을 반영해야 하는 캐시드 읽기가 변경될 때 <code>updateTag</code>을 호출합니다. uncached read는 서버 태그가 업데이트되지 않습니다. 다른 잘못된 동작을 위해 클라이언트 측 데이터 fetching을 참조하십시오. <a href="#/docs/app/guides/client-side-data-fetching#coordinate-mutations">↗ 클라이언트에서 데이터 가져오기</a></p>
</blockquote>
<h2 id="build-a-prerenderable-hydration-state">사전 렌더링 가능한 하이드레이션 상태</h2>
<p>위의 TanStack Query 패턴은 <code>dehydrate()</code>을 사용하여 하이드레이션 상태를 만듭니다. 캐시 컴포넌트로 <code>dehydrate()</code>은 현재 시간 (<code>Date.now()</code>)을 읽고 현재 시간 렌더링 오류를 유발합니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time">↗ current-time prerender error</a></p>
<p>대신, 캐시는 그 번 탬프만하고 손으로 탈수 된 상태를 구축합니다. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>에서 데이터를 읽는 것과 같은 태그로 시간을 읽습니다. 이 태그를 유효성 검사할 때, 데이터와 타임 스탬프가 함께 전해져서 <code>&lt;HydrationBoundary&gt;</code>는 다음 탐색에 클라이언트 쿼리를 덮습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/hydrate.ts"'><code>import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'
import {
  defaultShouldDehydrateQuery,
  QueryClient,
  type DehydratedState,
  type QueryKey,
} from '@tanstack/react-query'

type HydratedQuery = {
  queryKey: QueryKey
  data: unknown
}

type HydrationOptions = {
  tags: string[]
}

async function getHydrationUpdatedAt(tags: string[]) {
  'use cache'
  cacheTag(...tags)
  cacheLife('max')
  return Date.now()
}

export async function dehydrate(
  queries: HydratedQuery[],
  options: HydrationOptions
): Promise&lt;DehydratedState&gt; {
  const updatedAt = await getHydrationUpdatedAt(options.tags)

  const queryClient = new QueryClient()

  for (const query of queries) {
    queryClient.setQueryData(query.queryKey, query.data, { updatedAt })
  }

  return {
    mutations: [],
    queries: queryClient
      .getQueryCache()
      .getAll()
      .filter((query) =&gt; defaultShouldDehydrateQuery(query))
      .map((query) =&gt; ({
        dehydratedAt: updatedAt,
        queryHash: query.queryHash,
        queryKey: query.queryKey,
        state: query.state,
        ...(query.meta ? { meta: query.meta } : {}),
      })),
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/hydrate.js"'><code>import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'
import { defaultShouldDehydrateQuery, QueryClient } from '@tanstack/react-query'

async function getHydrationUpdatedAt(tags) {
  'use cache'
  cacheTag(...tags)
  cacheLife('max')
  return Date.now()
}

export async function dehydrate(queries, options) {
  const updatedAt = await getHydrationUpdatedAt(options.tags)

  const queryClient = new QueryClient()

  for (const query of queries) {
    queryClient.setQueryData(query.queryKey, query.data, { updatedAt })
  }

  return {
    mutations: [],
    queries: queryClient
      .getQueryCache()
      .getAll()
      .filter((query) =&gt; defaultShouldDehydrateQuery(query))
      .map((query) =&gt; ({
        dehydratedAt: updatedAt,
        queryHash: query.queryHash,
        queryKey: query.queryKey,
        state: query.state,
        ...(query.meta ? { meta: query.meta } : {}),
      })),
  }
}</code></pre>
<p>Await는 데이터를 소유하고 데이터를 전달하고 <code>getProduct</code>을 읽는 것과 동일한 태그를 전달하는 세그먼트의 돕는 사람입니다. <code>ProductData</code> 내부 <code>&lt;HydrationBoundary&gt;</code>에 결과를 핸디 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { HydrationBoundary } from '@tanstack/react-query'
import { dehydrate } from '@/app/lib/hydrate'
import { getProduct } from './data'
import { productCache } from './product-cache'
import { ProductView } from './product-view'

async function ProductData({ id }: { id: string }) {
  const product = await getProduct(id)
  const state = await dehydrate(
    [{ queryKey: productCache.key(id), data: product }],
    { tags: [productCache.tag(id)] }
  )

  return (
    &lt;HydrationBoundary state={state}&gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { HydrationBoundary } from '@tanstack/react-query'
import { dehydrate } from '@/app/lib/hydrate'
import { getProduct } from './data'
import { productCache } from './product-cache'
import { ProductView } from './product-view'

async function ProductData({ id }) {
  const product = await getProduct(id)
  const state = await dehydrate(
    [{ queryKey: productCache.key(id), data: product }],
    { tags: [productCache.tag(id)] }
  )

  return (
    &lt;HydrationBoundary state={state}&gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>타임탬프는 하이드레이션된 데이터 변경 시 반드시 미리 해야 합니다. helper suits tag-driven server data because both use the same tags. 시간 구동 서버 데이터의 경우, 데이터와 하이드레이션 타임스탬프를 동일한 캐시 스냅샷에서 비관련 시간 창 유지.</p>
</blockquote>
<p>라이브 <code>next-spa-patterns</code> 데모 및 소스 코드를 참조하십시오. TanStack Query 낙관 업데이트 및 TanStack Query 문서에 대해 자세히 알아보십시오. <a href="https://next-spa-patterns.labs.vercel.dev/react-query">↗ live next-spa-patterns demo</a> <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/react-query">↗ source code</a> <a href="https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates">↗ TanStack Query optimistic updates</a> <a href="https://tanstack.com/query/latest/docs/framework/react/overview">↗ TanStack Query documentation</a></p>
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
  en: `<p>Use <a href="https://tanstack.com/query">TanStack Query</a> to fetch data in Client Components, provide initial data from Server Components, and coordinate browser mutations with cached server data. See <a href="#/docs/app/guides/client-side-data-fetching">Client-side data fetching</a> to choose a pattern.</p>
<h2 id="set-up-the-provider">Set up the provider</h2>
<p>Wrap the routes that use TanStack Query in a <code>QueryClientProvider</code>. Create a new query client for each server render and reuse one query client in the browser:</p>
<pre data-lang='tsx title="app/products/providers.tsx"'><code>'use client'

import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

let browserQueryClient: QueryClient | undefined

function getQueryClient() {
  // Keep server requests isolated and preserve the browser cache across renders.
  if (typeof window === 'undefined') return new QueryClient()
  browserQueryClient ??= new QueryClient()
  return browserQueryClient
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    &lt;QueryClientProvider client={getQueryClient()}&gt;
      {children}
    &lt;/QueryClientProvider&gt;
  )
}</code></pre>
<p>Render the provider from the nearest shared layout:</p>
<pre data-lang='tsx title="app/products/layout.tsx"'><code>import { Providers } from './providers'

export default function Layout({ children }: LayoutProps&lt;'/products'&gt;) {
  return &lt;Providers&gt;{children}&lt;/Providers&gt;
}</code></pre>
<p>See the <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/react-query">complete provider setup in the demo source</a> or learn about provider options in the <a href="https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr">TanStack Query Advanced SSR guide</a>.</p>
<h2 id="fetch-data-on-the-client">Fetch data on the client</h2>
<p>TanStack Query can fetch entirely in the browser when the initial view can wait for a browser request after hydration. Choose an <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">inline or Suspense loading state</a> based on where the loading UI should appear. In these examples, <code>query</code> starts empty and updates from client state after hydration.</p>
<p>Use <code>useQuery</code> when the component should render its own loading and error states. The <code>enabled</code> option delays the request until the interaction provides an input:</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import { useQuery } from '@tanstack/react-query'

type Product = { id: string; name: string }

async function searchProducts(query: string): Promise&lt;Product[]&gt; {
  const response = await fetch(
    \`/api/products?query=\${encodeURIComponent(query)}\`
  )
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export function ProductAutocomplete({ query }: { query: string }) {
  const {
    data = [],
    error,
    isPending,
  } = useQuery({
    queryKey: ['product-search', query],
    queryFn: () =&gt; searchProducts(query),
    enabled: query.length &gt; 0,
  })

  if (!query) return null
  if (error) return &lt;p&gt;Failed to load products.&lt;/p&gt;
  if (isPending) return &lt;p&gt;Loading products...&lt;/p&gt;

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>Learn more: <a href="https://tanstack.com/query/latest/docs/framework/react/guides/queries">TanStack Query queries</a>.</p>
<h2 id="use-suspense-for-client-data">Use Suspense for client data</h2>
<p>Use <code>useSuspenseQuery</code> when the nearest Suspense boundary should define the loading UI. Keep the interactive shell outside the boundary so it remains available while the results load:</p>
<pre data-lang='tsx title="app/product-autocomplete.tsx"'><code>'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { Suspense } from 'react'

type Product = { id: string; name: string }

async function searchProducts(query: string): Promise&lt;Product[]&gt; {
  const response = await fetch(
    \`/api/products?query=\${encodeURIComponent(query)}\`
  )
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
  const { data } = useSuspenseQuery({
    queryKey: ['product-search', query],
    queryFn: () =&gt; searchProducts(query),
  })

  return (
    &lt;ul&gt;
      {data.map((product) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>If the initial request fails, <code>useSuspenseQuery</code> propagates the error to the nearest <a href="#/docs/app/getting-started/error-handling#nested-error-boundaries">error boundary</a>.</p>
<p>After a query has data, later refetches for the same query keep the cached data rendered instead of showing the Suspense fallback again. Use <code>isFetching</code> to provide background refresh feedback.</p>
<p>If the initial view needs the data, provide it from a Server Component as shown below.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Multiple <code>useSuspenseQuery</code> calls in one component run sequentially. Put independent queries in sibling components, or use <a href="https://tanstack.com/query/latest/docs/framework/react/reference/useSuspenseQueries"><code>useSuspenseQueries</code></a>. Learn more about <a href="https://tanstack.com/query/latest/docs/framework/react/guides/request-waterfalls">request waterfalls</a>.</p>
</blockquote>
<h2 id="provide-initial-data-from-a-server-component">Provide initial data from a Server Component</h2>
<p>Use the <a href="#/docs/app/guides/client-side-data-fetching#choose-a-client-fetching-pattern">server-provided data pattern</a> when the initial render needs the data and TanStack Query should continue managing it in the browser. A Server Component can provide initial query data before the client takes over.</p>
<p>TanStack Query 5.40.0 or later can dehydrate pending queries. Start <code>prefetchQuery</code> without awaiting it, then pass the dehydrated state to <code>&lt;HydrationBoundary&gt;</code>. Override <code>queryFn</code> on the server because the Route Handler's relative URL only resolves in the browser:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { Suspense } from 'react'
import {
  defaultShouldDehydrateQuery,
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query'
import { getProduct } from './data'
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
  const queryClient = new QueryClient()

  // Not awaited, so rendering is not blocked.
  void queryClient.prefetchQuery({
    ...productCache.options(id),
    queryFn: () =&gt; getProduct(id),
  })

  return (
    &lt;HydrationBoundary
      state={dehydrate(queryClient, {
        shouldDehydrateQuery: (query) =&gt;
          defaultShouldDehydrateQuery(query) ||
          query.state.status === 'pending',
      })}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { Suspense } from 'react'
import {
  defaultShouldDehydrateQuery,
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query'
import { getProduct } from './data'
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
  const queryClient = new QueryClient()

  // Not awaited, so rendering is not blocked.
  void queryClient.prefetchQuery({
    ...productCache.options(id),
    queryFn: () =&gt; getProduct(id),
  })

  return (
    &lt;HydrationBoundary
      state={dehydrate(queryClient, {
        shouldDehydrateQuery: (query) =&gt;
          defaultShouldDehydrateQuery(query) ||
          query.state.status === 'pending',
      })}
    &gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<p>The server and Client Component must use the same query key. Keep the key and query options together so both call sites share the same identity:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/product-cache.ts"'><code>import { queryOptions } from '@tanstack/react-query'

export type Product = { id: string; name: string }

export const productCache = {
  key: (id: string) =&gt; ['product', id] as const,
  options: (id: string) =&gt;
    queryOptions({
      queryKey: productCache.key(id),
      queryFn: async (): Promise&lt;Product&gt; =&gt; {
        const res = await fetch(\`/api/products/\${id}\`)
        if (!res.ok) throw new Error('Failed to fetch product')
        return res.json()
      },
      staleTime: 30_000,
    }),
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/products/[id]/product-cache.js"'><code>import { queryOptions } from '@tanstack/react-query'

export const productCache = {
  key: (id) =&gt; ['product', id],
  options: (id) =&gt;
    queryOptions({
      queryKey: productCache.key(id),
      queryFn: async () =&gt; {
        const res = await fetch(\`/api/products/\${id}\`)
        if (!res.ok) throw new Error('Failed to fetch product')
        return res.json()
      },
      staleTime: 30_000,
    }),
}</code></pre>
<p>The query function fetches a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> so it can run on the client. The <code>staleTime</code> prevents an immediate client refetch by keeping the hydrated data fresh for 30 seconds. Choose a duration based on how quickly the data can change.</p>
<p>Larger features can place query options in a separate client-facing module as long as every caller imports the key from the same cache contract. Learn more about <a href="https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults">TanStack Query defaults</a>.</p>
<p>As with SWR, <code>params.then()</code> resolves the <code>id</code> inside <code>&lt;Suspense&gt;</code>, and <code>ProductData</code> prefetches below the boundary.</p>
<p>The Client Component reads the same query key with <code>useSuspenseQuery</code> (or <code>useQuery</code> to render <code>isPending</code> and <code>error</code> states inline):</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/product-view.tsx"'><code>'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { productCache } from './product-cache'

export function ProductView({ id }: { id: string }) {
  const { data } = useSuspenseQuery(productCache.options(id))

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/product-view.js"'><code>'use client'

import { useSuspenseQuery } from '@tanstack/react-query'
import { productCache } from './product-cache'

export function ProductView({ id }) {
  const { data } = useSuspenseQuery(productCache.options(id))

  return &lt;h1&gt;{data.name}&lt;/h1&gt;
}</code></pre>
<p>Learn more: <a href="https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr">TanStack Query Advanced SSR</a>.</p>
<h2 id="cache-server-provided-data-with-cache-components">Cache server-provided data with Cache Components</h2>
<p>Enable <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> in <code>next.config.ts</code> before using this pattern. You can then cache the server data provided to TanStack Query. Add <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>, choose a <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> profile, and apply <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> so mutations can invalidate it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/products/[id]/data.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'
import type { Product } from './product-cache'

export async function getProduct(id: string): Promise&lt;Product&gt; {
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
<p>TanStack Query owns a separate browser cache, so its <code>staleTime</code> does not need to match <code>cacheLife</code>.</p>
<p>With Cache Components enabled, Next.js also prerenders Client Components. Keep a query needed during the initial render behind <a href="#/docs/app/getting-started/fetching-data#streaming">Suspense</a>. TanStack Query can read the current time while creating active query state, and the boundary lets Next.js defer that work instead of raising a <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time-client">current-time prerender error</a>.</p>
<p>When the same mutation updates the browser cache and invalidates cached server data, you may define both identities in one shared contract:</p>
<pre data-lang='diff title="app/products/[id]/product-cache.ts"'><code> export const productCache = {
   key: (id: string) =&gt; ['product', id] as const,
+  tag: (id: string) =&gt; \`product:\${id}\`,
   // ...
 }</code></pre>
<pre data-lang='diff title="app/products/[id]/product-cache.js"'><code> export const productCache = {
   key: (id) =&gt; ['product', id],
+  tag: (id) =&gt; \`product:\${id}\`,
   // ...
 }</code></pre>
<p>The server function can then call <code>cacheTag(productCache.tag(id))</code>. Keep this contract free of server-only and client-only imports so both cache layers can reuse it.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>TanStack Query's <code>dehydrate()</code> reads the current time during Cache Components prerendering. Use the <a href="#/docs/app/guides/client-side-data-fetching/tanstack-query#build-a-prerenderable-hydration-state">prerenderable hydration helper</a> for cached initial data.</p>
</blockquote>
<h2 id="coordinate-server-and-client-caches-after-mutations">Coordinate server and client caches after mutations</h2>
<p>Hydration provides the initial client cache value. After hydration, TanStack Query owns the browser copy and its revalidation. For reused data, keep the query key and server tag in the same cache contract:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/activity/activity-cache.ts"'><code>export const activityCache = {
  key: ['activity', 'unread'] as const,
  tag: (userId: string) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/activity/activity-cache.js"'><code>export const activityCache = {
  key: ['activity', 'unread'],
  tag: (userId) =&gt; \`activity:\${userId}\`,
}</code></pre>
<p>On mutation, use <code>useMutation</code>'s <a href="https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"><code>onMutate</code></a> callback to update the cache immediately and restore the previous value in <code>onError</code> if the write fails. This example keeps the optimistic value after the action succeeds because the final value is known:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/activity/mark-read-button.tsx"'><code>'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const queryClient = useQueryClient()
  const queryKey = activityCache.key

  const markRead = useMutation({
    mutationFn: markActivityReadAction,
    onMutate: async () =&gt; {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData(queryKey)
      queryClient.setQueryData(queryKey, { count: 0 })
      return { previous }
    },
    onError: (_error, _variables, context) =&gt; {
      queryClient.setQueryData(queryKey, context?.previous)
    },
  })

  return &lt;button onClick={() =&gt; markRead.mutate()}&gt;Mark read&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/activity/mark-read-button.js"'><code>'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markActivityReadAction } from './actions'
import { activityCache } from './activity-cache'

export function MarkReadButton() {
  const queryClient = useQueryClient()
  const queryKey = activityCache.key

  const markRead = useMutation({
    mutationFn: markActivityReadAction,
    onMutate: async () =&gt; {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData(queryKey)
      queryClient.setQueryData(queryKey, { count: 0 })
      return { previous }
    },
    onError: (_error, _variables, context) =&gt; {
      queryClient.setQueryData(queryKey, context?.previous)
    },
  })

  return &lt;button onClick={() =&gt; markRead.mutate()}&gt;Mark read&lt;/button&gt;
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
<p>The optimistic query value updates the current screen. <code>updateTag</code> ensures the next cached server read returns fresh activity.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Call <code>updateTag</code> when a Server Action changes a cached read that must reflect the write immediately. An uncached read does not have a server tag to update. See <a href="#/docs/app/guides/client-side-data-fetching#coordinate-mutations">Client-side data fetching</a> for other invalidation behaviors.</p>
</blockquote>
<h2 id="build-a-prerenderable-hydration-state">Build a prerenderable hydration state</h2>
<p>The TanStack Query pattern above uses <code>dehydrate()</code> to create the hydration state. With Cache Components, <code>dehydrate()</code> reads the current time (<code>Date.now()</code>) while prerendering and causes a <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time">current-time prerender error</a>.</p>
<p>Instead, cache only that timestamp and build the dehydrated state by hand. Wrap the time read in <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> with the same tags as the data reads. When a mutation invalidates those tags, the data and its timestamp advance together, so <code>&lt;HydrationBoundary&gt;</code> overwrites the client query on the next navigation:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/hydrate.ts"'><code>import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'
import {
  defaultShouldDehydrateQuery,
  QueryClient,
  type DehydratedState,
  type QueryKey,
} from '@tanstack/react-query'

type HydratedQuery = {
  queryKey: QueryKey
  data: unknown
}

type HydrationOptions = {
  tags: string[]
}

async function getHydrationUpdatedAt(tags: string[]) {
  'use cache'
  cacheTag(...tags)
  cacheLife('max')
  return Date.now()
}

export async function dehydrate(
  queries: HydratedQuery[],
  options: HydrationOptions
): Promise&lt;DehydratedState&gt; {
  const updatedAt = await getHydrationUpdatedAt(options.tags)

  const queryClient = new QueryClient()

  for (const query of queries) {
    queryClient.setQueryData(query.queryKey, query.data, { updatedAt })
  }

  return {
    mutations: [],
    queries: queryClient
      .getQueryCache()
      .getAll()
      .filter((query) =&gt; defaultShouldDehydrateQuery(query))
      .map((query) =&gt; ({
        dehydratedAt: updatedAt,
        queryHash: query.queryHash,
        queryKey: query.queryKey,
        state: query.state,
        ...(query.meta ? { meta: query.meta } : {}),
      })),
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/hydrate.js"'><code>import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'
import { defaultShouldDehydrateQuery, QueryClient } from '@tanstack/react-query'

async function getHydrationUpdatedAt(tags) {
  'use cache'
  cacheTag(...tags)
  cacheLife('max')
  return Date.now()
}

export async function dehydrate(queries, options) {
  const updatedAt = await getHydrationUpdatedAt(options.tags)

  const queryClient = new QueryClient()

  for (const query of queries) {
    queryClient.setQueryData(query.queryKey, query.data, { updatedAt })
  }

  return {
    mutations: [],
    queries: queryClient
      .getQueryCache()
      .getAll()
      .filter((query) =&gt; defaultShouldDehydrateQuery(query))
      .map((query) =&gt; ({
        dehydratedAt: updatedAt,
        queryHash: query.queryHash,
        queryKey: query.queryKey,
        state: query.state,
        ...(query.meta ? { meta: query.meta } : {}),
      })),
  }
}</code></pre>
<p>Await the helper in the segment that owns the data, passing the data and the same tags used on the underlying <code>getProduct</code> read. Hand the result to <code>&lt;HydrationBoundary&gt;</code> inside <code>ProductData</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { HydrationBoundary } from '@tanstack/react-query'
import { dehydrate } from '@/app/lib/hydrate'
import { getProduct } from './data'
import { productCache } from './product-cache'
import { ProductView } from './product-view'

async function ProductData({ id }: { id: string }) {
  const product = await getProduct(id)
  const state = await dehydrate(
    [{ queryKey: productCache.key(id), data: product }],
    { tags: [productCache.tag(id)] }
  )

  return (
    &lt;HydrationBoundary state={state}&gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { HydrationBoundary } from '@tanstack/react-query'
import { dehydrate } from '@/app/lib/hydrate'
import { getProduct } from './data'
import { productCache } from './product-cache'
import { ProductView } from './product-view'

async function ProductData({ id }) {
  const product = await getProduct(id)
  const state = await dehydrate(
    [{ queryKey: productCache.key(id), data: product }],
    { tags: [productCache.tag(id)] }
  )

  return (
    &lt;HydrationBoundary state={state}&gt;
      &lt;ProductView id={id} /&gt;
    &lt;/HydrationBoundary&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The timestamp must advance whenever the hydrated data changes. The helper suits tag-driven server data because both use the same tags. For time-driven server data, derive the data and hydration timestamp from the same cached snapshot instead of maintaining unrelated time windows.</p>
</blockquote>
<p>See the <a href="https://next-spa-patterns.labs.vercel.dev/react-query">live <code>next-spa-patterns</code> demo</a> and its <a href="https://github.com/nextjs/next-spa-patterns/tree/main/app/react-query">source code</a>. Learn more about <a href="https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates">TanStack Query optimistic updates</a> and the <a href="https://tanstack.com/query/latest/docs/framework/react/overview">TanStack Query documentation</a>.</p>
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
