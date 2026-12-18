registerDocument("/docs/app/guides/optimizing-the-static-shell", {
  ko: `<p>Cache 컴포넌트는 요청 시간 콘텐츠 스트림 동안 정적 쉘을 미리 정의 할 수 있습니다. 쉘은 경로의 레이아웃, 탐색, 헤드링, 집중된 로드 상태를 유지할 수 있습니다. 페이지 교체 대신 하나의 넓은 fallback. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>Cache 컴포넌트 이전에 작성된 앱은 종종 레이아웃 또는 페이지의 상단에 요청 데이터를 기다립니다. 캐시 컴포넌트가 활성화 된 상태에서 이러한 경로는 이미 작은 정적 쉘을 가지고 있지만 때로는 하나의 넓은로드 상태를 만들었습니다.</p>
<p>이 가이드에서는 각 데이터를 읽는 UI를 함으로써 쉘을 확장하는 방법을 배우게 됩니다. 이는 필요한 작업을 캐싱하고, <code>&lt;Suspense&gt;</code> 경계를 중심으로 한 요청 시간을 이동할 수 있습니다. 이 패턴은 페이지 스트림의 나머지로 초기 및 예비 공간을 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 가이드는 아래 설명된 정적 쉘과 즉각적인 탐색 검증을 가능하게 하는 Cache 컴포넌트에 초점을 맞추고 있습니다. <code>&lt;Suspense&gt;</code> 경계를 중심으로 한 스트리밍, 폭포를 피하고 안정적인 적재 상태를 설계하는 데 필요한 UI에 더 가까운 이동 데이터 액세스와 같은 언더리스 패턴의 많은, 다른 앱 라우터 애플리케이션에도 유용합니다. 캐시 지시어와 검증 작업 흐름은 캐시 컴포넌트가 필요합니다.</p>
</blockquote>
<h2 id="use-the-optimizer-skill-recommended">최적화 기술을 사용 (추천)</h2>
<p><a href="#/docs/app/guides/ai-agents#next-cache-components-optimizer">next-cache-components-optimizer</a> 기술은 코딩 에이전트와이 가이드를 적용합니다. 이 가이드는 <code>instant()</code> 검증 루프를 사용하여 의도한 정적 쉘을 캡처하고 현재 행동을 증명하고 회귀 적용으로 전달 테스트를 유지합니다. <a href="#/docs/app/guides/optimizing-the-static-shell#step-4-verify-the-instant-ui">↗ instant() verification loop</a></p>
<p>이 기술은 대상 UI가 즉시 투입되지 않는 클라이언트 탐색을 타겟팅할 수 있습니다. 이 페이지는 자동으로 번역 되었다. 원문 언어: How to the destination 세그먼트 that change, then verifies the name 항법 through its real link. 대상이 이미 즉시 UI를 가지고 있고 클릭하기 전에 추가 URL 별 콘텐츠를 포함하려는 경우, 대신 <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>을 사용하십시오.</p>
<p>기술을 설치</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-optimizer</code></pre>
<p>그런 다음 에이전트를 경로를 제공하고 UI는 정적 쉘에 있어야한다.</p>
<p>/[team]/settings에 대한 정적 쉘을 최적화하여 다음 캐시 컴포넌트 최적화 기술. 초기 부하에서 설정 프레임과 헤더는 즉시 사용할 수 있어야 합니다.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>을 활성화하고, 검증 오류를 첫번째로 차단하는 경로의 해결. 마이그레이션 워크플로우를 위해, 캐시 컴포넌트에 마이그레이션을 참조하십시오. <a href="#/docs/app/guides/migrating-to-cache-components">↗ 캐시 컴포넌트로 이전</a></p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>고객 네비게이션을 위해 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>을 활용해 보세요. Partial Prefetching을 활성화한 상태에서 <code>&lt;Link prefetch={true}&gt;</code>은 클릭하기 전에 캐시된 URL 별 콘텐츠를 포함하고, 더 많은 UI를 즉시 탐색 할 수 있습니다. prefetching을 최적화하여 콘텐츠를 미리 읽을 수 있습니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
<h2 id="patterns">패턴</h2>
<p>뒤에 오는 본은 정체되는 포탄에서 더 유용한 UI를 만들 수 있습니다:</p>
<table>
<thead>
<tr>
<th>패턴</th>
<th>때 사용</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/guides/optimizing-the-static-shell#keep-static-ui-in-the-shell">쉘에 정적 UI 유지</a></td>
<td>UI는 데이터가 필요하지 않습니다.</td>
<td>UI는 정적 쉘에서 렌더링 할 수 있습니다.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/optimizing-the-static-shell#stream-request-time-work">스트림 요청 시간 작업</a></td>
<td>지역은 요청 시간에만 알려진 데이터가 필요합니다.</td>
<td>가장 가까운 <code>&lt;Suspense&gt;</code> fallback은 첫 번째를 렌더링 할 수 있습니다.</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/optimizing-the-static-shell#cache-reusable-work">Cache 재사용 가능한 작업</a></td>
<td>결과가 요청을 통해 재사용될 수 있습니다.</td>
<td>완성된 결과는 정적 포탄에서 렌더링할 수 있습니다</td>
</tr>
</tbody></table>
<h3 id="keep-static-ui-in-the-shell">쉘에 정적 UI 유지</h3>
<p><code>&lt;Suspense&gt;</code> 경계 제어 UI의 일부가 그 fallback은 children가 중단 될 때 교체합니다. Static UI는 문제 없이 경계 안에 앉아서 할 수 있습니다. 그러나, 동일한 경계가 느린 또는 요청 시간 작업을 포함하면, 그 fallback은 일시적으로 정적 UI를 대체합니다.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// Before: one loading state replaces the whole page
&lt;Suspense fallback={&lt;ProductsSkeleton /&gt;}&gt;
  &lt;h1&gt;Products&lt;/h1&gt;
  &lt;p&gt;Browse the latest products.&lt;/p&gt;
  &lt;LiveInventory /&gt;
&lt;/Suspense&gt;</code></pre>
<p>헤드, 탐색, 캐시 된 콘텐츠 및 기타 안정적인 UI를 보면서, 그들이의 일부가 될 필요가 없다는 모든 로드 상태에서 꺼내십시오. 그런 다음 중단을 소멸 할 수 있는 작은 지역에 아래로 이동하십시오.</p>
<pre data-lang='tsx highlight={3-4} title="app/products/page.tsx"'><code>// After: only inventory uses the loading state
&lt;main&gt;
  &lt;h1&gt;Products&lt;/h1&gt;
  &lt;p&gt;Browse the latest products.&lt;/p&gt;
  &lt;Suspense fallback={&lt;InventorySkeleton /&gt;}&gt;
    &lt;LiveInventory /&gt;
  &lt;/Suspense&gt;
&lt;/main&gt;</code></pre>
<p>기본 헤드 또는 기타 대형 Contentful Paint 후보자는 재사용 가능한 데이터에 따라, 그 데이터를 캐시 그래서 완료된 내용이 포탄에서 렌더링 할 수 있습니다. 데이터가 요청을 기다리면, 로딩 상태를 집중시켜 페이지의 나머지를 다시 잡지 않습니다. <a href="#/docs/app/guides/streaming#lcp-largest-contentful-paint">↗ Largest Contentful Paint candidate</a> <a href="#/docs/app/guides/optimizing-the-static-shell#cache-reusable-work">↗ cache that data</a></p>
<h3 id="stream-request-time-work">스트림 요청 시간 작업</h3>
<p>일부 데이터는 요청이 도착할 때까지 알려지지 않으며, 모든 요청에 대해 재조정되어야하거나 미리 렌더링을 위해 캐시 수명이 너무 짧습니다. 레이아웃이나 페이지가 상단 근처에 작동을 기다리고 있다면 렌더링에서 전체 페이지를 차단할 수 있습니다. 결과가 필요한 지역을 분할하고 해당 지역은 페이지를 나머지는 먼저 렌더링 할 수 있도록합니다.</p>
<h4 id="push-data-access-down">푸시 데이터 액세스 다운</h4>
<p>logical UI 영역에서 요청 시간 데이터를 해결합니다. 이것은 서버에서 전달된 약속을 풀기 위해 데이터 또는 클라이언트 컴포넌트를 기다리는 서버 컴포넌트가 될 수 있습니다.</p>
<p>서버 컴포넌트로 데이터 액세스를 이동합니다. 페이지가 요청 시간 데이터를 자체적으로 해결하면 머리와 다른 독립적 인 UI가 작업을 완료 할 때까지 렌더링 할 수 없습니다.</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// Before: request-time work blocks the page
export default async function ProductPage({
  params,
}: PageProps&lt;'/products/[slug]'&gt;) {
  const { slug } = await params
  const product = await db.products.findBySlug(slug)

  return (
    &lt;main&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;ProductDetails product={product} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><code>params</code>, <code>searchParams</code> 또는 다른 요청 시간 데이터를 관련 UI 영역을 나타내는 Server Component로 읽으십시오. <code>&lt;Suspense&gt;</code> 뒤에 컴포넌트가 있으므로 작업이 해결하는 동안 렌더링 할 수 있습니다.</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// After: only the product region waits
import { Suspense } from 'react'

export default function ProductPage({ params }: PageProps&lt;'/products/[slug]'&gt;) {
  return (
    &lt;main&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ProductSkeleton /&gt;}&gt;
        &lt;Product params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}

async function Product({
  params,
}: Pick&lt;PageProps&lt;'/products/[slug]'&gt;, 'params'&gt;) {
  const { slug } = await params
  const product = await db.products.findBySlug(slug)
  return &lt;ProductDetails product={product} /&gt;
}</code></pre>
<p>머리와 제품 fallback는 요청 시간 제품 쿼리 마무리 전에 렌더링 할 수 있습니다. <code>cookies()</code> 및 <code>headers()</code>와 같은 API를 요청하면 집중된 컴포넌트로 이동할 수 있습니다.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'

export default function DashboardLayout({ children }) {
  return (
    &lt;DashboardShell&gt;
      &lt;Suspense fallback={&lt;UserMenuSkeleton /&gt;}&gt;
        &lt;UserMenu /&gt;
      &lt;/Suspense&gt;
      {children}
    &lt;/DashboardShell&gt;
  )
}

async function UserMenu() {
  const cookieStore = await cookies()
  const menuStyle = cookieStore.get('menu-style')?.value ?? 'compact'

  return &lt;DashboardMenu menuStyle={menuStyle} /&gt;
}</code></pre>
<p>레이아웃은 <code>DashboardShell</code> 이전에 <code>UserMenu</code>를 반환 할 수 있습니다 들어오는 요청을 읽습니다.</p>
<p>약속 인라인을 해결하십시오. 작은 지역을 위해, 당신은 약속을 기다리는 다른 성분을 창조할 필요가 없습니다. 경계 안쪽에 <code>.then()</code>를 가진 <code>params</code>, <code>searchParams</code> 또는 다른 약속 인라인을 해결하십시오:</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>&lt;Suspense fallback={&lt;ProductTabsSkeleton /&gt;}&gt;
  {searchParams.then(({ tab = 'details' }) =&gt; (
    &lt;ProductTabs activeTab={tab} /&gt;
  ))}
&lt;/Suspense&gt;</code></pre>
<p>클라이언트 컴포넌트에 대한 약속을 전달합니다. 대화 형 클라이언트 컴포넌트는 서버에서 데이터를 fetched 할 수 있습니다. 부모의 데이터가 부모의 안정 UI를 다시 잡고 있는지 확인하십시오.</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// Before: the page waits for the chart data
export default async function DashboardPage() {
  const activity = await getActivity()

  return (
    &lt;main&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;ActivityChart data={activity} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>그것을 기다리지 않고 요청을 시작, 다음 <code>&lt;Suspense&gt;</code> 뒤에 클라이언트 컴포넌트에 약속을 전달:</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// After: the heading can render while the chart waits
import { Suspense } from 'react'
import { getActivity } from '@/app/lib/data'
import { ActivityChart } from './activity-chart'

export default function DashboardPage() {
  const activityPromise = getActivity()

  return (
    &lt;Suspense fallback={&lt;ActivityChartSkeleton /&gt;}&gt;
      &lt;ActivityChart dataPromise={activityPromise} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>클라이언트 컴포넌트는 React의 <a href="https://react.dev/reference/react/use">use()</a>과 약속을 펼치지 않습니다.</p>
<pre data-lang='tsx title="app/dashboard/activity-chart.tsx"'><code>'use client'

import { use } from 'react'

type Activity = { date: string; value: number }

export function ActivityChart({
  dataPromise,
}: {
  dataPromise: Promise&lt;Activity[]&gt;
}) {
  const activity = use(dataPromise)

  return &lt;Chart data={activity} /&gt;
}</code></pre>
<p>URL 데이터의 경우, 클라이언트 컴포넌트는 종종 약속을 받기 대신 <a href="#/docs/app/api-reference/functions/use-params">useParams()</a> 또는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a>를 호출 할 수 있습니다. 두 후크는 이미 라우터가 URL을 가지고 있기 때문에 클라이언트 탐색에서 비동기적으로 해결합니다.</p>
<p>더 많은 예제를 위해 동적 액세스를 푸시하십시오. 요청 시간 작업이 더 가까이 UI에 있습니다. <a href="#/docs/app/guides/streaming#push-dynamic-access-down">↗ 푸시 동적 액세스 다운</a></p>
<h4 id="design-loading-states">Design 로드 상태</h4>
<p>이 재공장 이전의 경로는 전체 세그먼트에 대한 <code>loading.tsx</code> 파일에 의존할 수 있습니다. 페이지가 한 단위로로드하는 동안 종종 충분합니다. 더 완료된 UI를 공개하기 위해 데이터 액세스를 푸시하면 <code>&lt;Suspense&gt;</code> 경계를 집중하고 로드 상태를 더 deliberately 선택합니다. <code>loading.tsx</code> 파일은 외부 낙하로 유지하거나 더 이상 더 이상 필요로 할 때 제거 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.tsx file</a> <a href="#/docs/app/guides/streaming#granular-streaming-with-suspense">↗ &lt;Suspense&gt; boundaries</a></p>
<p>독립적 인 지역을 별도로 공개합니다. 각 완료 지역이 예측 가능한 차원을 할 때 sibling 경계를 사용하여 자신에 나타날 수 있습니다. 각 fallback은 완료 된 지역이 필요한 공간을 예약해야 합니다.</p>
<pre data-lang='tsx title="app/account/page.tsx"'><code>&lt;Suspense fallback={&lt;AccountHeaderSkeleton /&gt;}&gt;
  &lt;AccountHeader /&gt;
&lt;/Suspense&gt;
&lt;Suspense fallback={&lt;ActivitySkeleton /&gt;}&gt;
  &lt;Activity /&gt;
&lt;/Suspense&gt;</code></pre>
<p>단계에 관련된 지구를 공개합니다. 그룹이 처음 나타나면 더 자세히 설명하거나, 그 자체가 아래의 내용을 이동할 수 있도록하여 변수 높이 영역을 공개 할 때의 경계는 다음과 같습니다.</p>
<pre data-lang='tsx title="app/account/page.tsx"'><code>&lt;Suspense fallback={&lt;AccountSkeleton /&gt;}&gt;
  &lt;AccountHeader /&gt;
  &lt;Suspense fallback={&lt;ActivitySkeleton /&gt;}&gt;
    &lt;Activity /&gt;
  &lt;/Suspense&gt;
&lt;/Suspense&gt;</code></pre>
<p>React는 여전히 동일한 렌더링 중 독립적으로 도달 가능한 작업을 시작할 수 있습니다. 배열은 공개 순서를 변경합니다. 독립적 인 요청을 순차적으로 만들지 않습니다.</p>
<p>변수 길이의 내용에 대해서는, 다른 옵션은 더 많은 표시 또는 아래 내용을 더 많은 제어하기 위해 예상 가능한 붕괴 상태를 렌더링하는 것입니다.</p>
<p>경로가 평행한 슬롯을 사용할 때 각 슬롯은 자체 로드 상태로 스트리밍 할 수 있습니다. 로딩 및 오류 UI를 병렬 경로로 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/parallel-routes#loading-and-error-ui">↗ Loading and Error UI with Parallel Routes</a></p>
<p>로딩 및 완료 UI에 대한 동일한 레이아웃을 사용합니다. Fallbacks는 컴포넌트와 반응형 레이아웃 변경으로 완료된 UI에서 벗어나지 못할 수 있습니다. 경계 밖에 레이아웃을 소유하는 용기를 보관하십시오. 이 예에서 skeleton 카드와 완제품 카드 모두 동일한 응답 그리드를 사용합니다.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>&lt;ProductGrid&gt;
  &lt;Suspense fallback={&lt;ProductCardSkeletons /&gt;}&gt;
    &lt;ProductCards /&gt;
  &lt;/Suspense&gt;
&lt;/ProductGrid&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p>UI를 다시 설정하거나 업데이트하면 skeleton은 완성된 컴포넌트의 크기 또는 응답 레이아웃과 더 이상 일치할 수 없습니다. 컴포넌트 옆에 골격을 유지하거나 같은 파일에서 내보내는 것은 컴포넌트가 <code>&lt;Suspense&gt;</code>에 감싸는 데 쉽게 업데이트 및 재사용 할 수 있습니다.</p>
</blockquote>
<p>해결된 컴포넌트가 <code>null</code>을 반환하는 권한화 게이트와 같은 시각적 풋프린트가 없을 때만 빈 떨어짐을 사용하십시오. 그렇지 않으면 완료된 UI의 공간을 예약하는 fallback을 제공합니다.</p>
<p>관련 데이터-그림 패턴. 스트리핑 작업 후,이 패턴은 필요한 것보다 나중에 요청을 스스로 방지 할 수 있습니다 :</p>
<ul>
<li>여러 독립적 인 요청이 한 지역에 머물려면 병렬 데이터를 사용하여 함께 시작하십시오. <a href="#/docs/app/getting-started/fetching-data#parallel-data-fetching">↗ parallel data fetching</a></li>
<li>React가 렌더링에서 데이터 의존도를 늦게 도달하면, 미리 로드를 사용하여 빨리 시작합니다. <a href="#/docs/app/getting-started/fetching-data#preloading-data">↗ preloading</a></li>
</ul>
<h3 id="cache-reusable-work">Cache 재사용 가능한 작업</h3>
<p>페이지 차단을 해제한 후, 각 async subtree가 실제로 각 요청에 대해 재조합해야 하는지 고려하십시오. 기능 또는 컴포넌트가 부모 또는 형제를 구호하지 않습니다. 결과를 재사용 할 수 있을 때, 함수나 컴포넌트를 캐시하여 완성된 UI를 정적 쉘에서 렌더링할 수 있습니다. 결과가 생길 수 있는 데이터가 얼마나 신선하게 되도록 하는 데에 따라 수명을 주기:</p>
<pre data-lang='tsx title="app/products/product-list.tsx"'><code>// Before: the query runs for every request
export async function ProductList() {
  const products = await db.products.findMany()
  return &lt;List products={products} /&gt;
}</code></pre>
<pre data-lang='tsx highlight={5-6} title="app/products/product-list.tsx"'><code>// After: the reusable result can render in the shell
import { cacheLife } from 'next/cache'

export async function ProductList() {
  'use cache'
  cacheLife('hours')

  const products = await db.products.findMany()
  return &lt;List products={products} /&gt;
}</code></pre>
<p>애플리케이션이 캐시 된 결과를 변경할 수 있다면, 캐시 된 쓰기에 캐시 된 읽음을 <a href="#/docs/app/getting-started/revalidating">on-demand revalidation</a>.</p>
<p>관련 캐싱 패턴. 이 패턴은 요청에서 파생 된 값, 한 가지 요청 내에서 재사용, 동적 경로:</p>
<ul>
<li><code>cookies()</code>, <code>headers()</code> 또는 다른 실행 API에서 값을 사용하여 결과를 캐시하려면 캐시 된 범위 이외의 값을 읽고 인수로 전달하십시오. <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">↗ read the value outside the cached scope and pass it as an argument</a></li>
<li>요청을 통해 결과를 인식하지 않고 한 서버 요청 동안 일치 통화를 deduplicate하려면 <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">React cache()</a>을 사용하십시오.</li>
<li>알려진 동적 경로를 미리 정의하고 다른 사람을 수요에 생성하려면, 캐시 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></li>
</ul>
<p><a href="#/docs/app/getting-started/caching#usage">캐싱</a>에서 캐시 범위와 수명에 대해 자세히 알아보세요.</p>
<h2 id="follow-validation-as-you-refactor">유효성을 다시 설정하면</h2>
<p>Cache 컴포넌트가 활성화되어, <code>next dev</code>는 각 페이지 부하 또는 클라이언트 탐색이 즉각적인 UI를 가지고 있는지 확인합니다. 경로는 이미 한 항목 포인트에 대한 즉각적인 UI를 가지고 있지만 다른 통찰력을 보여줍니다. 예를 들어, 공유 레이아웃의 낙하는 해당 레이아웃 내에서 클라이언트 탐색을 덮지 않고 페이지로드를 커버 할 수 있습니다. <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">↗ next dev validates whether each page load or client navigation has instant UI</a></p>
<p>의향이 나타나면, 특정 페이지로드 또는 클라이언트 탐색이 즉각적인 결과 또는 fallback이 필요합니다. 위 또는 낙관자 기술에 대한 유용한 대상입니다. 다른 입구 포인트가 동일한 경로에 이미 즉시 있습니다. 위의 패턴에 대한 제안 된 수정지도 :</p>
<p>Cache: 컴포넌트 또는 데이터 캐시 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">↗ Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;</code></pre>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>인사이트를 해결하면 인사이트를 즉시 입력합니다. UI가 즉시 사용할 수 있는지 결정하지 않습니다. <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Navigation Inspector</a>를 사용하여 더 유용한 UI를 포함하기 위해 위의 패턴을 적용하거나 최적화 기술에 대한 경로와 의도한 인스턴트 UI를 제공합니다. <a href="#/docs/app/guides/optimizing-the-static-shell#use-the-optimizer-skill-recommended">↗ optimizer skill</a></p>
<h2 id="example">예제</h2>
<p>해당 레이아웃과 페이지의 상단에 요청 데이터를 기다리고있는 팀 설정 경로를 고려하십시오. 이 구조는 Cache 컴포넌트 전에 작성된 App Router 애플리케이션에 자연을 느낄 수 있습니다. 또한 페이지의 라우터에서 수행 할 수 있습니다. <code>getServerSideProps</code> 로드 데이터와 같은 경로 수준 기능이있는 페이지의 렌더링. App Router에서 동일한 구조는 정적 쉘에서 설정 UI의 none을 나타냅니다. <a href="#/docs/app/guides/migrating/app-router-migration#step-6-migrating-data-fetching-methods">↗ Pages Router</a></p>
<p>예시는 한 레이아웃과 한 페이지로 시작:</p>
<pre data-lang='text title="Folder structure"'><code>app/[team]/settings/
├── layout.tsx
└── page.tsx</code></pre>
<p>레이아웃은 설정 프레임을 렌더링하기 전에 인증을 해결합니다.</p>
<pre data-lang='tsx title="app/[team]/settings/layout.tsx"'><code>import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function SettingsLayout({ children }) {
  const cookieStore = await cookies()
  const requestHeaders = await headers()
  const user = await getCurrentUser({ cookieStore, requestHeaders })

  if (!user) redirect('/login')

  return &lt;SettingsShell&gt;{children}&lt;/SettingsShell&gt;
}</code></pre>
<p>페이지는 URL 데이터, 팀 설정 및 헤더를 렌더링하기 전에 재사용 가능한 계획 설명에 대한 기다립니다.</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>export default async function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  const { team } = await params
  const { section = 'profile' } = await searchParams
  const [settings, plans] = await Promise.all([
    getTeamSettings(team, section),
    db.plan.findMany(),
  ])

  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;SettingsTabs activeSection={section} /&gt;
      &lt;PlanList plans={plans} /&gt;
      &lt;SettingsForm settings={settings} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>다음 단계는 정적 쉘에서 사용할 수 있는 더 많은 것을 만들기 위해 완료된 페이지와 그 허가 행동을 유지합니다.</p>
<h3 id="step-1-move-url-dependent-work-behind-suspense">1 단계 : Suspense 뒤에 URL 의존하는 일을 이동</h3>
<p>현재 페이지는 모든 UI를 렌더링하기 전에 약속을 모두 해결합니다.</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>// Before: URL data blocks the page
export default async function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  const { team } = await params
  const { section = 'profile' } = await searchParams
  const settings = await getTeamSettings(team, section)

  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;SettingsTabs activeSection={section} /&gt;
      &lt;SettingsForm settings={settings} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>설정 탭은 대화형이므로 <code>useSearchParams()</code>과 URL을 직접 읽을 수 있습니다. 서버 렌더링 양식은 <code>params</code> 및 <code>searchParams</code>가 약속하며 값이 필요한지를 해결합니다.</p>
<p>우선 순위 중, 두 지역은 URL에 따라 달라집니다, 그래서 외부 경계는 그룹에 대한 하나의 낙하를 제공합니다. URL이 사용되면 탭이 렌더링 할 수 있습니다. 이 양식은 설정 쿼리를 기다릴 수 있으므로, 배열 된 경계는 서버 작업이 완료 될 때까지 자신의로드 상태를 유지:</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>// After: the heading renders before URL-dependent content
import { Suspense } from 'react'

export default function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;Suspense fallback={&lt;SettingsContentSkeleton /&gt;}&gt;
        &lt;SettingsTabs /&gt;
        &lt;Suspense fallback={&lt;SettingsFormSkeleton /&gt;}&gt;
          &lt;TeamSettings params={params} searchParams={searchParams} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>탭은 URL에서 활성 섹션을 읽습니다.</p>
<pre data-lang='tsx title="app/[team]/settings/settings-tabs.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export function SettingsTabs() {
  const section = useSearchParams().get('section') ?? 'profile'

  return &lt;Tabs activeSection={section} /&gt;
}</code></pre>
<p>양식은 URL을 모두 기대합니다. 쿼리를 시작하기 전에 값에 따라 달라집니다.</p>
<pre data-lang='tsx title="app/[team]/settings/team-settings.tsx"'><code>export async function TeamSettings({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  const [{ team }, { section = 'profile' }] = await Promise.all([
    params,
    searchParams,
  ])
  const settings = await getTeamSettings(team, section)

  return &lt;SettingsForm settings={settings} /&gt;
}</code></pre>
<p>미리 렌더링 된 쉘은 <code>SettingsContentSkeleton</code>을 보여줍니다. URL이 사용할 때 탭은 설정 쿼리가 완료 될 때까지 배열 된 양식 경계가로드 상태에 남아있는 동안 삭제됩니다.</p>
<p>계획 쿼리는 URL 값에 따라 달라지지 않습니다. URL 의존 지점이 종료되는 동안 활성화 컴포넌트로 이동합니다. 이 시점에서 각 요청에 대해 여전히 실행되므로 임시 경계를 유지합니다.</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>// After: the independent plan query starts with the page
import { Suspense } from 'react'

export default function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;Suspense fallback={&lt;PlanOptionsSkeleton /&gt;}&gt;
        &lt;PlanOptions /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;SettingsContentSkeleton /&gt;}&gt;
        &lt;SettingsTabs /&gt;
        &lt;Suspense fallback={&lt;SettingsFormSkeleton /&gt;}&gt;
          &lt;TeamSettings params={params} searchParams={searchParams} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/[team]/settings/plan-options.tsx"'><code>export async function PlanOptions() {
  const plans = await db.plan.findMany()
  return &lt;PlanList plans={plans} /&gt;
}</code></pre>
<p>헤드링은 직접 렌더링합니다. <code>PlanOptions</code>과 URL 의존 설정 지점은 독립적으로 시작할 수 있습니다.</p>
<h3 id="step-2-move-authentication-behind-suspense">2단계: Suspense의 뒤의 인증</h3>
<p>현재 레이아웃은 설정 프레임을 렌더링하기 전에 요청 API를 해결합니다.</p>
<pre data-lang='tsx title="app/[team]/settings/layout.tsx"'><code>// Before: authentication blocks the layout
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function SettingsLayout({ children }) {
  const cookieStore = await cookies()
  const requestHeaders = await headers()
  const user = await getCurrentUser({ cookieStore, requestHeaders })

  if (!user) redirect('/login')

  return &lt;SettingsShell&gt;{children}&lt;/SettingsShell&gt;
}</code></pre>
<p><code>cookies()</code>과 <code>headers()</code>를 <code>&lt;Suspense&gt;</code> 뒤에 인증 게이트로 읽습니다. 레이아웃은 인증에 대한 대기없이 설정 프레임을 렌더링 할 수 있습니다.</p>
<pre data-lang='tsx title="app/[team]/settings/layout.tsx"'><code>// After: only the authorization gate waits for the request
import { Suspense } from 'react'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

export default function SettingsLayout({ children }) {
  return (
    &lt;SettingsShell&gt;
      &lt;Suspense fallback={null}&gt;
        &lt;AuthGate /&gt;
      &lt;/Suspense&gt;
      {children}
    &lt;/SettingsShell&gt;
  )
}

async function AuthGate() {
  const [cookieStore, requestHeaders] = await Promise.all([
    cookies(),
    headers(),
  ])
  const user = await getCurrentUser({ cookieStore, requestHeaders })

  if (!user) redirect('/login')

  return null
}</code></pre>
<p><code>AuthGate</code>은 요청 값이 필요한 유일한 컴포넌트이므로 해당 읽음을 소유합니다. 경계는 설정 프레임과 페이지가 포탄에 머물도록합니다. 공인 게이트가 <code>null</code>를 반환하기 때문에 빈 fallback이 경계를 맞습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized()</a> 또는 <a href="#/docs/app/api-reference/functions/forbidden">forbidden()</a>와 같은 권한이 중단되면 스트리밍 시작 후 실행됩니다. UI를 렌더링 할 수 있지만 응답 상태는 <code>200</code>입니다. HTTP <code>401</code> 또는 <code>403</code> 상태가 중요하면 스트리밍이 시작되기 전에 액세스 권한을 확인하십시오. 상태 코드를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
</blockquote>
<p>layout redirect는 데이터베이스 쿼리 또는 Server Action을 자체로 보호하지 않습니다. 페이지에 사용된 데이터 액세스 함수에 대한 인증 확인을 유지하고, 인증 완료 전에 쉘에서 안전한 UI를 포함합니다. 완전한 패턴을 위한 캐시 컴포넌트을 가진 인증 참조. <a href="#/docs/app/guides/authentication-with-cache-components">↗ Authentication with Cache Components</a></p>
<h3 id="step-3-cache-the-reusable-plan-data">3 단계 : 재사용 가능한 계획 데이터를 캐시</h3>
<p>팀 설정은 현재와 각 요청에 대한 권한이 있어야하므로 <code>&lt;Suspense&gt;</code>의 요청 시간 작업을 계속합니다. 계획 설명은 팀 전반에 걸쳐 공유되며 알려진 일정에 변경되므로 <code>PlanOptions</code>는 캐시 할 수 있습니다.</p>
<pre data-lang='tsx title="app/[team]/settings/plan-options.tsx"'><code>// Before: the query runs for every request
export async function PlanOptions() {
  const plans = await db.plan.findMany()
  return &lt;PlanList plans={plans} /&gt;
}</code></pre>
<pre data-lang='tsx highlight={5-6} title="app/[team]/settings/plan-options.tsx"'><code>// After: the reusable plans can render in the shell
import { cacheLife } from 'next/cache'

export async function PlanOptions() {
  'use cache'
  cacheLife('hours')

  const plans = await db.plan.findMany()
  return &lt;PlanList plans={plans} /&gt;
}</code></pre>
<p><code>PlanOptions</code>에는 요청 시간 의존도가 없습니다. 그러면 Next.js가 정적 쉘을 생성하는 동안 해결할 수 있습니다. 기존 <code>&lt;Suspense&gt;</code> 경계는 그 것을 막지 않습니다. 이 루트에 필요한 것은 아닙니다. 경계가 제거 될 수 있습니다. 캐시된 컴포넌트이 요청시 데이터가 처음 도달하면 콜드 캐시를 커버할 수 있습니다.</p>
<p>작성이 계획 설명 변경되면 해당 뮤테이션에서 주문된 유효성 검사를 사용합니다. <a href="#/docs/app/getting-started/revalidating">↗ on-demand revalidation</a></p>
<pre data-lang='tsx highlight={3} title="app/[team]/settings/page.tsx"'><code>&lt;main&gt;
  &lt;h1&gt;Settings&lt;/h1&gt;
  &lt;PlanOptions /&gt;
  &lt;Suspense fallback={&lt;SettingsContentSkeleton /&gt;}&gt;
    &lt;SettingsTabs /&gt;
    &lt;Suspense fallback={&lt;SettingsFormSkeleton /&gt;}&gt;
      &lt;TeamSettings params={params} searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  &lt;/Suspense&gt;
&lt;/main&gt;</code></pre>
<p>다시 한번 완료된 경로는 세 단계로 표시됩니다.</p>
<ol>
<li><p>정적 쉘에서. URL 의존 지역이 그 낙하를 보여줍니다 동안 헤드 및 캐시 된 계획 옵션 렌더링.</p>
<pre data-lang="tsx"><code>&lt;h1&gt;Settings&lt;/h1&gt;
&lt;PlanOptions /&gt;
&lt;SettingsContentSkeleton /&gt;</code></pre>
</li>
<li><p>URL이 사용할 수 있습니다. 탭은 설정 쿼리가 배열 된 fallback 뒤에 계속되는 동안 내용 skeleton을 대체합니다.</p>
<pre data-lang="tsx"><code>&lt;h1&gt;Settings&lt;/h1&gt;
&lt;PlanOptions /&gt;
&lt;SettingsTabs /&gt;
&lt;SettingsFormSkeleton /&gt;</code></pre>
</li>
<li><p>설정로드 후. 완료된 양식은 골격을 대체합니다.</p>
<pre data-lang="tsx"><code>&lt;h1&gt;Settings&lt;/h1&gt;
&lt;PlanOptions /&gt;
&lt;SettingsTabs /&gt;
&lt;TeamSettings /&gt;</code></pre>
</li>
</ol>
<p>이 페이지는 즉시 유용한 UI를 렌더링하면서 요청 별 콘텐츠 스트림을 집중적인 fallbacks. 다음 단계는이 계약을 잠그는 것입니다.</p>
<h3 id="step-4-verify-the-instant-ui">단계 4: 즉시 UI를 검증</h3>
<p><a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a>을 사용하여 요청 시간 서버 내용과 페이지를 즉시 사용할 수 있는 assert를 보게 됩니다. 이 assertions에 영향을 미치는 방법에 대한 초기 페이지 부하를 참조하십시오. <a href="#/docs/app/guides/testing/playwright#initial-page-loads">↗ initial page loads</a></p>
<pre data-lang='ts highlight={7-10,17,20-21,26-27} title="e2e/settings-navigation.test.ts"'><code>import { expect, test, type Page } from '@playwright/test'
import { instant } from '@next/playwright'

async function expectInstantSettingsUI(page: Page) {
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
  await expect(page.getByTestId('plan-options')).toBeVisible()
  await expect(page.getByTestId('settings-tabs')).toBeVisible()
  await expect(page.getByTestId('settings-form-skeleton')).toBeVisible()
  await expect(page.getByTestId('settings-content-skeleton')).toHaveCount(0)
  await expect(page.getByTestId('team-settings-form')).toHaveCount(0)
}

test('shows settings UI before request-time work completes', async ({
  page,
  baseURL,
}) =&gt; {
  await instant(
    page,
    async () =&gt; {
      await page.goto('/acme/settings')
      await expectInstantSettingsUI(page)
    },
    { baseURL }
  )

  await expect(page.getByTestId('team-settings-form')).toBeVisible()
  await expect(page.getByTestId('settings-form-skeleton')).toHaveCount(0)
})</code></pre>
<p>콜백 내부, 헤드링 및 캐시 된 계획 옵션은 볼 수 있습니다. Hydration는 이미 브라우저 URL에서 탭을 렌더링했지만 <code>instant()</code>은 <code>SettingsFormSkeleton</code> 뒤에 요청 시간 양식을 유지합니다. 최종 승인은 완료된 양식이 일시 중지가 릴리스된 후 로드 상태를 대체한다는 것을 확인합니다.</p>
<p><code>next start</code>에 대한 테스트를 위해 생산 설정을 따르십시오. <a href="#/docs/app/guides/testing/playwright#production-builds">↗ production setup</a></p>
<p>완료된 경로는 같은 설정 데이터, 리디렉션, 오류 상태, 그리고 원래 경로와 상호 작용을해야 합니다.</p>
<h3 id="step-5-include-url-specific-content-in-the-instant-ui">5 단계 : 즉시 UI의 URL 별 콘텐츠를 포함</h3>
<p>직접 방문은 공유 정적 쉘과 <code>SettingsContentSkeleton</code>로 시작되므로 경로가 <code>searchParams</code>를 미리 알아두지 않습니다. URL이 사용되면 탭은 그 떨어짐을 대체합니다.</p>
<p>클라이언트 탐색 중 <code>SettingsTabs</code>은 동시에 URL을 읽을 수 있습니다. 대상 <code>params</code> 또는 <code>searchParams</code>에 따라 다른 서버 콘텐츠는 공유 쉘의 일부가 아닙니다. 작업이 캐시 할 수 있다면, per-link prefetch는 스트리밍 대신 클릭하기 전에 해결 할 수 있습니다.</p>
<p>URL-specific 콘텐츠가 선택된 링크가 클릭되기 전에 최적화된 프리피칭을 사용하세요. 가이드는 작업 비용을 기준으로 사전피치 정책을 선택하는 방법을 다룹니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
<h2 id="learn-more">더 알아보기</h2>
<p>이 가이드에서 사용되는 API에 대해 자세히 알아보세요.</p>
<ul>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li>캐시를 사용: 원격: 원격 캐시를 사용하는 방법을 알아내기: 원격" persistent를 위한 지시, 원격 캐시 핸들러를 사용하여 공유 캐싱. <a href="#/docs/app/api-reference/directives/use-cache-remote">↗ 사용 캐시: 리모트</a></li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
</ul>
`,
  en: `<p><a href="#/docs/app/getting-started/caching">Cache Components</a> can prerender a static shell while request-time content streams in. The shell can keep the route's layout, navigation, headings, and focused loading states visible instead of replacing the page with one broad fallback.</p>
<p>Apps written before Cache Components often await request data near the top of a layout or page. With Cache Components enabled, those routes may already have a small static shell, sometimes made up of one broad loading state.</p>
<p>In this guide, you'll learn how to expand the shell by tracing each data read to the UI that needs it, caching reusable work, and moving request-time work behind focused <code>&lt;Suspense&gt;</code> boundaries. These patterns keep important content available early and reserve space as the rest of the page streams in.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This guide focuses on Cache Components, which enable the static shell and instant navigation validation described below. Many of the underlying patterns, such as moving data access closer to the UI that needs it, streaming with focused <code>&lt;Suspense&gt;</code> boundaries, avoiding waterfalls, and designing stable loading states, are also useful in other App Router applications. The cache directives and validation workflow require Cache Components.</p>
</blockquote>
<h2 id="use-the-optimizer-skill-recommended">Use the optimizer skill (recommended)</h2>
<p>The <a href="#/docs/app/guides/ai-agents#next-cache-components-optimizer"><code>next-cache-components-optimizer</code></a> skill applies this guide with a coding agent. It uses the <a href="#/docs/app/guides/optimizing-the-static-shell#step-4-verify-the-instant-ui"><code>instant()</code> verification loop</a> below to capture the intended static shell, prove the current behavior, and keep the passing test as regression coverage.</p>
<p>The skill can also target a client navigation whose destination UI does not commit immediately. It applies the same patterns to the destination segments that change, then verifies the named navigation through its real link. If the destination already has instant UI and you want to include additional URL-specific content before the click, use <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> instead.</p>
<p>Install the skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-optimizer</code></pre>
<p>Then give the agent the route and the UI that should be in its static shell:</p>
<p>Optimize the static shell for /[team]/settings using the next-cache-components-optimizer Skill. On an initial load, the settings frame and heading should be available immediately.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>Enable <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> and resolve the route's blocking validation errors first. For the migration workflow, see <a href="#/docs/app/guides/migrating-to-cache-components">Migrating to Cache Components</a>.</p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>For client navigations, consider enabling <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a> as well. With Partial Prefetching enabled, <code>&lt;Link prefetch={true}&gt;</code> can include cached URL-specific content before the click, making more UI available immediately on navigation. See <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> to choose which content to prefetch.</p>
<h2 id="patterns">Patterns</h2>
<p>The following patterns can make more useful UI available in the static shell:</p>
<table>
<thead>
<tr>
<th>Pattern</th>
<th>Use it when</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/guides/optimizing-the-static-shell#keep-static-ui-in-the-shell">Keep static UI in the shell</a></td>
<td>UI does not need data</td>
<td>The UI can render in the static shell</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/optimizing-the-static-shell#stream-request-time-work">Stream request-time work</a></td>
<td>A region needs data that is only known at request time</td>
<td>Its nearest <code>&lt;Suspense&gt;</code> fallback can render first</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/optimizing-the-static-shell#cache-reusable-work">Cache reusable work</a></td>
<td>A result can be reused across requests</td>
<td>The completed result can render in the static shell</td>
</tr>
</tbody></table>
<h3 id="keep-static-ui-in-the-shell">Keep static UI in the shell</h3>
<p>A <code>&lt;Suspense&gt;</code> boundary controls which part of the UI its fallback replaces when a child suspends. Static UI can sit inside a boundary without a problem. However, if the same boundary also contains slow or request-time work, that fallback temporarily replaces the static UI too.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// Before: one loading state replaces the whole page
&lt;Suspense fallback={&lt;ProductsSkeleton /&gt;}&gt;
  &lt;h1&gt;Products&lt;/h1&gt;
  &lt;p&gt;Browse the latest products.&lt;/p&gt;
  &lt;LiveInventory /&gt;
&lt;/Suspense&gt;</code></pre>
<p>To keep headings, navigation, cached content, and other stable UI visible, take them out of any loading state they do not need to be part of. Then move the boundary down to the smaller region that can suspend:</p>
<pre data-lang='tsx highlight={3-4} title="app/products/page.tsx"'><code>// After: only inventory uses the loading state
&lt;main&gt;
  &lt;h1&gt;Products&lt;/h1&gt;
  &lt;p&gt;Browse the latest products.&lt;/p&gt;
  &lt;Suspense fallback={&lt;InventorySkeleton /&gt;}&gt;
    &lt;LiveInventory /&gt;
  &lt;/Suspense&gt;
&lt;/main&gt;</code></pre>
<p>When the primary heading or other <a href="#/docs/app/guides/streaming#lcp-largest-contentful-paint">Largest Contentful Paint candidate</a> depends on reusable data, <a href="#/docs/app/guides/optimizing-the-static-shell#cache-reusable-work">cache that data</a> so the completed content can render in the shell. If the data must wait for the request, keep its loading state focused so it does not hold back the rest of the page.</p>
<h3 id="stream-request-time-work">Stream request-time work</h3>
<p>Some data cannot be known until a request arrives, must be recomputed for every request, or has a cache lifetime too short for prerendering. If a layout or page awaits that work near the top, it can block the whole page from rendering. Split out the region that needs the result and let only that region suspend so the rest of the page can render first.</p>
<h4 id="push-data-access-down">Push data access down</h4>
<p>Resolve request-time data in the logical UI region that uses it. This can be a Server Component that awaits the data or a Client Component that unwraps a promise passed from the server.</p>
<p><strong>Move data access into a Server Component.</strong> When the page resolves request-time data itself, its heading and other independent UI cannot render until that work finishes:</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// Before: request-time work blocks the page
export default async function ProductPage({
  params,
}: PageProps&lt;'/products/[slug]'&gt;) {
  const { slug } = await params
  const product = await db.products.findBySlug(slug)

  return (
    &lt;main&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;ProductDetails product={product} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>Move <code>params</code>, <code>searchParams</code>, or another request-time data read into the Server Component that represents the relevant UI region. Place that component behind <code>&lt;Suspense&gt;</code> so its siblings can render while the work resolves:</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>// After: only the product region waits
import { Suspense } from 'react'

export default function ProductPage({ params }: PageProps&lt;'/products/[slug]'&gt;) {
  return (
    &lt;main&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ProductSkeleton /&gt;}&gt;
        &lt;Product params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}

async function Product({
  params,
}: Pick&lt;PageProps&lt;'/products/[slug]'&gt;, 'params'&gt;) {
  const { slug } = await params
  const product = await db.products.findBySlug(slug)
  return &lt;ProductDetails product={product} /&gt;
}</code></pre>
<p>The heading and product fallback can render before the request-time product query finishes. Request APIs such as <code>cookies()</code> and <code>headers()</code> can also be moved into a focused component:</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'

export default function DashboardLayout({ children }) {
  return (
    &lt;DashboardShell&gt;
      &lt;Suspense fallback={&lt;UserMenuSkeleton /&gt;}&gt;
        &lt;UserMenu /&gt;
      &lt;/Suspense&gt;
      {children}
    &lt;/DashboardShell&gt;
  )
}

async function UserMenu() {
  const cookieStore = await cookies()
  const menuStyle = cookieStore.get('menu-style')?.value ?? 'compact'

  return &lt;DashboardMenu menuStyle={menuStyle} /&gt;
}</code></pre>
<p>The layout can return <code>DashboardShell</code> before <code>UserMenu</code> reads the incoming request.</p>
<p><strong>Resolve a promise inline.</strong> For a small region, you do not need to create another component only to await a promise. Resolve <code>params</code>, <code>searchParams</code>, or another promise inline with <code>.then()</code> inside the boundary:</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>&lt;Suspense fallback={&lt;ProductTabsSkeleton /&gt;}&gt;
  {searchParams.then(({ tab = 'details' }) =&gt; (
    &lt;ProductTabs activeTab={tab} /&gt;
  ))}
&lt;/Suspense&gt;</code></pre>
<p><strong>Pass a promise to a Client Component.</strong> An interactive Client Component may need data fetched on the server. Awaiting that data in its parent would also hold back the parent's stable UI:</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// Before: the page waits for the chart data
export default async function DashboardPage() {
  const activity = await getActivity()

  return (
    &lt;main&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;ActivityChart data={activity} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>Start the request without awaiting it, then pass the promise to the Client Component behind <code>&lt;Suspense&gt;</code>:</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>// After: the heading can render while the chart waits
import { Suspense } from 'react'
import { getActivity } from '@/app/lib/data'
import { ActivityChart } from './activity-chart'

export default function DashboardPage() {
  const activityPromise = getActivity()

  return (
    &lt;Suspense fallback={&lt;ActivityChartSkeleton /&gt;}&gt;
      &lt;ActivityChart dataPromise={activityPromise} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>The Client Component unwraps the promise with React's <a href="https://react.dev/reference/react/use"><code>use()</code></a>:</p>
<pre data-lang='tsx title="app/dashboard/activity-chart.tsx"'><code>'use client'

import { use } from 'react'

type Activity = { date: string; value: number }

export function ActivityChart({
  dataPromise,
}: {
  dataPromise: Promise&lt;Activity[]&gt;
}) {
  const activity = use(dataPromise)

  return &lt;Chart data={activity} /&gt;
}</code></pre>
<p>For URL data, a Client Component can often call <a href="#/docs/app/api-reference/functions/use-params"><code>useParams()</code></a> or <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a> instead of receiving a promise. Both hooks resolve synchronously during a client navigation because the router already has the URL.</p>
<p>See <a href="#/docs/app/guides/streaming#push-dynamic-access-down">Push dynamic access down</a> for more examples of resolving request-time work closer to the UI that uses it.</p>
<h4 id="design-loading-states">Design loading states</h4>
<p>Before this refactor, a route might rely on one <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code> file</a> for the whole segment. That is often enough while the page loads as one unit. As you push data access down to reveal more completed UI, use focused <a href="#/docs/app/guides/streaming#granular-streaming-with-suspense"><code>&lt;Suspense&gt;</code> boundaries</a> and choose their loading states more deliberately. The <code>loading.tsx</code> file can remain as an outer fallback, or be removed when the route no longer needs it.</p>
<p><strong>Reveal independent regions separately.</strong> Use sibling boundaries when each completed region has predictable dimensions and can appear on its own. Each fallback should reserve the space its completed region needs:</p>
<pre data-lang='tsx title="app/account/page.tsx"'><code>&lt;Suspense fallback={&lt;AccountHeaderSkeleton /&gt;}&gt;
  &lt;AccountHeader /&gt;
&lt;/Suspense&gt;
&lt;Suspense fallback={&lt;ActivitySkeleton /&gt;}&gt;
  &lt;Activity /&gt;
&lt;/Suspense&gt;</code></pre>
<p><strong>Reveal related regions in stages.</strong> Nest boundaries when the group should first appear together and then reveal more detail, or when revealing a variable-height region by itself could shift the content below it:</p>
<pre data-lang='tsx title="app/account/page.tsx"'><code>&lt;Suspense fallback={&lt;AccountSkeleton /&gt;}&gt;
  &lt;AccountHeader /&gt;
  &lt;Suspense fallback={&lt;ActivitySkeleton /&gt;}&gt;
    &lt;Activity /&gt;
  &lt;/Suspense&gt;
&lt;/Suspense&gt;</code></pre>
<p>React can still start independently reachable work during the same render. Nesting changes the reveal order. It does not make independent requests sequential.</p>
<p>For variable-length content, another option is to render a predictable collapsed state with a Show more or Load more control so content below can appear without shifting later.</p>
<p>When a route uses parallel slots, each slot can stream with its own loading state. See <a href="#/docs/app/api-reference/file-conventions/parallel-routes#loading-and-error-ui">Loading and Error UI with Parallel Routes</a>.</p>
<p><strong>Use the same layout for loading and completed UI.</strong> Fallbacks can drift away from the completed UI as components and responsive layouts change. Keep the container that owns the layout outside the boundary. In this example, the skeleton cards and completed product cards both use the same responsive grid:</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>&lt;ProductGrid&gt;
  &lt;Suspense fallback={&lt;ProductCardSkeletons /&gt;}&gt;
    &lt;ProductCards /&gt;
  &lt;/Suspense&gt;
&lt;/ProductGrid&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>As you refactor or update the UI, a skeleton might no longer match the completed component's size or responsive layout. Keeping the skeleton next to the component, or exporting it from the same file, makes it easier to update and reuse whenever that component needs to be wrapped in <code>&lt;Suspense&gt;</code>.</p>
</blockquote>
<p>Use an empty fallback only when the resolved component also has no visual footprint, such as an authorization gate that returns <code>null</code>. Otherwise, provide a fallback that reserves space for the completed UI.</p>
<p><strong>Related data-fetching patterns.</strong> After splitting work into streamed regions, these patterns can prevent the requests themselves from starting later than necessary:</p>
<ul>
<li>When multiple independent requests must stay in one region, use <a href="#/docs/app/getting-started/fetching-data#parallel-data-fetching">parallel data fetching</a> to start them together.</li>
<li>When React reaches a data dependency later in the render, use <a href="#/docs/app/getting-started/fetching-data#preloading-data">preloading</a> to start it sooner.</li>
</ul>
<h3 id="cache-reusable-work">Cache reusable work</h3>
<p>After isolating work that would block the page, consider whether each async subtree actually needs to be recomputed for every request. Caching a function or component does not cache its parents or siblings. When a result can be reused, cache the function or component so its completed UI can render in the static shell. Give the result a lifetime based on how fresh the data needs to be:</p>
<pre data-lang='tsx title="app/products/product-list.tsx"'><code>// Before: the query runs for every request
export async function ProductList() {
  const products = await db.products.findMany()
  return &lt;List products={products} /&gt;
}</code></pre>
<pre data-lang='tsx highlight={5-6} title="app/products/product-list.tsx"'><code>// After: the reusable result can render in the shell
import { cacheLife } from 'next/cache'

export async function ProductList() {
  'use cache'
  cacheLife('hours')

  const products = await db.products.findMany()
  return &lt;List products={products} /&gt;
}</code></pre>
<p>If the application can change a cached result, connect the cached read to its writes with <a href="#/docs/app/getting-started/revalidating">on-demand revalidation</a>.</p>
<p><strong>Related caching patterns.</strong> These patterns cover values derived from a request, reuse within one request, and dynamic routes:</p>
<ul>
<li>To cache a result using a value from <code>cookies()</code>, <code>headers()</code>, or another runtime API, <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">read the value outside the cached scope and pass it as an argument</a>.</li>
<li>To deduplicate matching calls during one server request without persisting the result across requests, use <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">React <code>cache()</code></a>.</li>
<li>To prerender known dynamic routes and generate others on demand, see <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>.</li>
</ul>
<p>Learn more about cache scopes and lifetimes in <a href="#/docs/app/getting-started/caching#usage">Caching</a>.</p>
<h2 id="follow-validation-as-you-refactor">Follow validation as you refactor</h2>
<p>With Cache Components enabled, <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation"><code>next dev</code> validates whether each page load or client navigation has instant UI</a>. A route may already have instant UI for one entry point but show an insight for another. For example, a fallback in a shared layout may cover a page load without covering a client navigation within that layout.</p>
<p>If an insight appears while you refactor, that specific page load or client navigation needs an immediate result or fallback. It is a useful target for the patterns above or the optimizer skill, even when another entry point to the same route is already instant. The suggested fixes map to the patterns above:</p>
<p>Cache: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;</code></pre>
<p>Stream: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Resolving the insight makes that entry point instant. It does not decide which UI should be available immediately. Use the <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Navigation Inspector</a> to inspect what appears and apply the patterns above to include more useful UI, or give the route and the intended instant UI to the <a href="#/docs/app/guides/optimizing-the-static-shell#use-the-optimizer-skill-recommended">optimizer skill</a>.</p>
<h2 id="example">Example</h2>
<p>Consider a team settings route that awaits request data near the top of both its layout and page. This structure may feel natural in an App Router application written before Cache Components. It can also carry over from the <a href="#/docs/app/guides/migrating/app-router-migration#step-6-migrating-data-fetching-methods">Pages Router</a>, where a route-level function such as <code>getServerSideProps</code> loads data before rendering the page. In the App Router, the same structure leaves none of the settings UI in the static shell.</p>
<p>The example starts with one layout and one page:</p>
<pre data-lang='text title="Folder structure"'><code>app/[team]/settings/
├── layout.tsx
└── page.tsx</code></pre>
<p>The layout resolves authentication before rendering the settings frame:</p>
<pre data-lang='tsx title="app/[team]/settings/layout.tsx"'><code>import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function SettingsLayout({ children }) {
  const cookieStore = await cookies()
  const requestHeaders = await headers()
  const user = await getCurrentUser({ cookieStore, requestHeaders })

  if (!user) redirect('/login')

  return &lt;SettingsShell&gt;{children}&lt;/SettingsShell&gt;
}</code></pre>
<p>The page then waits for its URL data, team settings, and reusable plan descriptions before rendering the heading:</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>export default async function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  const { team } = await params
  const { section = 'profile' } = await searchParams
  const [settings, plans] = await Promise.all([
    getTeamSettings(team, section),
    db.plan.findMany(),
  ])

  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;SettingsTabs activeSection={section} /&gt;
      &lt;PlanList plans={plans} /&gt;
      &lt;SettingsForm settings={settings} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>The following steps keep the completed page and its authorization behavior while making more of it available in the static shell.</p>
<h3 id="step-1-move-url-dependent-work-behind-suspense">Step 1: Move URL-dependent work behind Suspense</h3>
<p>The current page resolves both URL promises before rendering any UI:</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>// Before: URL data blocks the page
export default async function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  const { team } = await params
  const { section = 'profile' } = await searchParams
  const settings = await getTeamSettings(team, section)

  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;SettingsTabs activeSection={section} /&gt;
      &lt;SettingsForm settings={settings} /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>The settings tabs are interactive, so they can read the URL directly with <code>useSearchParams()</code>. The server-rendered form receives the <code>params</code> and <code>searchParams</code> promises and resolves them where their values are needed.</p>
<p>During prerendering, both regions depend on the URL, so an outer boundary provides one fallback for the group. Once the URL is available, the tabs can render. The form also waits for the settings query, so a nested boundary keeps its own loading state visible until the server work finishes:</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>// After: the heading renders before URL-dependent content
import { Suspense } from 'react'

export default function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;Suspense fallback={&lt;SettingsContentSkeleton /&gt;}&gt;
        &lt;SettingsTabs /&gt;
        &lt;Suspense fallback={&lt;SettingsFormSkeleton /&gt;}&gt;
          &lt;TeamSettings params={params} searchParams={searchParams} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>The tabs read the active section from the URL:</p>
<pre data-lang='tsx title="app/[team]/settings/settings-tabs.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export function SettingsTabs() {
  const section = useSearchParams().get('section') ?? 'profile'

  return &lt;Tabs activeSection={section} /&gt;
}</code></pre>
<p>The form awaits both URL promises before starting the query that depends on their values:</p>
<pre data-lang='tsx title="app/[team]/settings/team-settings.tsx"'><code>export async function TeamSettings({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  const [{ team }, { section = 'profile' }] = await Promise.all([
    params,
    searchParams,
  ])
  const settings = await getTeamSettings(team, section)

  return &lt;SettingsForm settings={settings} /&gt;
}</code></pre>
<p>The prerendered shell shows <code>SettingsContentSkeleton</code>. Once the URL is available, the tabs replace that fallback while the nested form boundary stays in its loading state until the settings query finishes.</p>
<p>The plan query does not depend on either URL value. Move it into a sibling component so React can start it while the URL-dependent branch is pending. It still runs for each request at this point, so keep a temporary boundary:</p>
<pre data-lang='tsx title="app/[team]/settings/page.tsx"'><code>// After: the independent plan query starts with the page
import { Suspense } from 'react'

export default function SettingsPage({
  params,
  searchParams,
}: PageProps&lt;'/[team]/settings'&gt;) {
  return (
    &lt;main&gt;
      &lt;h1&gt;Settings&lt;/h1&gt;
      &lt;Suspense fallback={&lt;PlanOptionsSkeleton /&gt;}&gt;
        &lt;PlanOptions /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;SettingsContentSkeleton /&gt;}&gt;
        &lt;SettingsTabs /&gt;
        &lt;Suspense fallback={&lt;SettingsFormSkeleton /&gt;}&gt;
          &lt;TeamSettings params={params} searchParams={searchParams} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/[team]/settings/plan-options.tsx"'><code>export async function PlanOptions() {
  const plans = await db.plan.findMany()
  return &lt;PlanList plans={plans} /&gt;
}</code></pre>
<p>The heading renders directly. <code>PlanOptions</code> and the URL-dependent settings branch can begin independently.</p>
<h3 id="step-2-move-authentication-behind-suspense">Step 2: Move authentication behind Suspense</h3>
<p>The current layout resolves the request APIs before rendering the settings frame:</p>
<pre data-lang='tsx title="app/[team]/settings/layout.tsx"'><code>// Before: authentication blocks the layout
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function SettingsLayout({ children }) {
  const cookieStore = await cookies()
  const requestHeaders = await headers()
  const user = await getCurrentUser({ cookieStore, requestHeaders })

  if (!user) redirect('/login')

  return &lt;SettingsShell&gt;{children}&lt;/SettingsShell&gt;
}</code></pre>
<p>Instead, move the <code>cookies()</code> and <code>headers()</code> reads into an authentication gate behind <code>&lt;Suspense&gt;</code>. The layout can then render the settings frame without waiting for authentication:</p>
<pre data-lang='tsx title="app/[team]/settings/layout.tsx"'><code>// After: only the authorization gate waits for the request
import { Suspense } from 'react'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

export default function SettingsLayout({ children }) {
  return (
    &lt;SettingsShell&gt;
      &lt;Suspense fallback={null}&gt;
        &lt;AuthGate /&gt;
      &lt;/Suspense&gt;
      {children}
    &lt;/SettingsShell&gt;
  )
}

async function AuthGate() {
  const [cookieStore, requestHeaders] = await Promise.all([
    cookies(),
    headers(),
  ])
  const user = await getCurrentUser({ cookieStore, requestHeaders })

  if (!user) redirect('/login')

  return null
}</code></pre>
<p><code>AuthGate</code> is the only component that needs the request values, so it owns those reads. Its boundary lets the settings frame and page stay in the shell. An empty fallback fits this boundary because an authorized gate also returns <code>null</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If an authorization interrupt such as <a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized()</code></a> or <a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden()</code></a> runs after streaming starts, it can render its UI, but the response status remains <code>200</code>. If the HTTP <code>401</code> or <code>403</code> status matters, check access before streaming begins. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a>.</p>
</blockquote>
<p>A layout redirect does not protect a database query or Server Action by itself. Keep authorization checks in the data access functions used by the page, and include only safe UI in the shell before authentication completes. See <a href="#/docs/app/guides/authentication-with-cache-components">Authentication with Cache Components</a> for the complete pattern.</p>
<h3 id="step-3-cache-the-reusable-plan-data">Step 3: Cache the reusable plan data</h3>
<p>The team settings must stay current and authorized for each request, so they continue as request-time work behind <code>&lt;Suspense&gt;</code>. Plan descriptions are shared across teams and change on a known schedule, so <code>PlanOptions</code> can cache them:</p>
<pre data-lang='tsx title="app/[team]/settings/plan-options.tsx"'><code>// Before: the query runs for every request
export async function PlanOptions() {
  const plans = await db.plan.findMany()
  return &lt;PlanList plans={plans} /&gt;
}</code></pre>
<pre data-lang='tsx highlight={5-6} title="app/[team]/settings/plan-options.tsx"'><code>// After: the reusable plans can render in the shell
import { cacheLife } from 'next/cache'

export async function PlanOptions() {
  'use cache'
  cacheLife('hours')

  const plans = await db.plan.findMany()
  return &lt;PlanList plans={plans} /&gt;
}</code></pre>
<p><code>PlanOptions</code> has no request-time dependency, so Next.js can resolve it while generating the static shell. Its existing <code>&lt;Suspense&gt;</code> boundary does not prevent that. The fallback is not needed for this route, so the boundary may be removed. Keep a boundary when a cached component is first reached after request-time data so it can cover a cold cache.</p>
<p>If a write changes the plan descriptions, use <a href="#/docs/app/getting-started/revalidating">on-demand revalidation</a> from the corresponding mutation.</p>
<pre data-lang='tsx highlight={3} title="app/[team]/settings/page.tsx"'><code>&lt;main&gt;
  &lt;h1&gt;Settings&lt;/h1&gt;
  &lt;PlanOptions /&gt;
  &lt;Suspense fallback={&lt;SettingsContentSkeleton /&gt;}&gt;
    &lt;SettingsTabs /&gt;
    &lt;Suspense fallback={&lt;SettingsFormSkeleton /&gt;}&gt;
      &lt;TeamSettings params={params} searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  &lt;/Suspense&gt;
&lt;/main&gt;</code></pre>
<p>With the refactor complete, the route reveals in three stages:</p>
<ol>
<li><p><strong>In the static shell.</strong> The heading and cached plan options render while the URL-dependent region shows its fallback.</p>
<pre data-lang="tsx"><code>&lt;h1&gt;Settings&lt;/h1&gt;
&lt;PlanOptions /&gt;
&lt;SettingsContentSkeleton /&gt;</code></pre>
</li>
<li><p><strong>Once the URL is available.</strong> The tabs replace the content skeleton while the settings query continues behind its nested fallback.</p>
<pre data-lang="tsx"><code>&lt;h1&gt;Settings&lt;/h1&gt;
&lt;PlanOptions /&gt;
&lt;SettingsTabs /&gt;
&lt;SettingsFormSkeleton /&gt;</code></pre>
</li>
<li><p><strong>After the settings load.</strong> The completed form replaces its skeleton.</p>
<pre data-lang="tsx"><code>&lt;h1&gt;Settings&lt;/h1&gt;
&lt;PlanOptions /&gt;
&lt;SettingsTabs /&gt;
&lt;TeamSettings /&gt;</code></pre>
</li>
</ol>
<p>The page now renders useful UI immediately while request-specific content streams into focused fallbacks. The next step is to lock this contract in.</p>
<h3 id="step-4-verify-the-instant-ui">Step 4: Verify the instant UI</h3>
<p>Use <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> to hold back request-time server content and assert which parts of the page are available immediately. See <a href="#/docs/app/guides/testing/playwright#initial-page-loads">initial page loads</a> for how hydration affects these assertions.</p>
<pre data-lang='ts highlight={7-10,17,20-21,26-27} title="e2e/settings-navigation.test.ts"'><code>import { expect, test, type Page } from '@playwright/test'
import { instant } from '@next/playwright'

async function expectInstantSettingsUI(page: Page) {
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
  await expect(page.getByTestId('plan-options')).toBeVisible()
  await expect(page.getByTestId('settings-tabs')).toBeVisible()
  await expect(page.getByTestId('settings-form-skeleton')).toBeVisible()
  await expect(page.getByTestId('settings-content-skeleton')).toHaveCount(0)
  await expect(page.getByTestId('team-settings-form')).toHaveCount(0)
}

test('shows settings UI before request-time work completes', async ({
  page,
  baseURL,
}) =&gt; {
  await instant(
    page,
    async () =&gt; {
      await page.goto('/acme/settings')
      await expectInstantSettingsUI(page)
    },
    { baseURL }
  )

  await expect(page.getByTestId('team-settings-form')).toBeVisible()
  await expect(page.getByTestId('settings-form-skeleton')).toHaveCount(0)
})</code></pre>
<p>Inside the callback, the heading and cached plan options stay visible. Hydration has already rendered the tabs from the browser URL, while <code>instant()</code> keeps the request-time form behind <code>SettingsFormSkeleton</code>. The final assertions confirm that the completed form replaces its loading state after the pause is released.</p>
<p>For tests against <code>next start</code>, follow the <a href="#/docs/app/guides/testing/playwright#production-builds">production setup</a>.</p>
<p>The completed route should have the same settings data, redirects, error states, and interactions as the original route.</p>
<h3 id="step-5-include-url-specific-content-in-the-instant-ui">Step 5: Include URL-specific content in the instant UI</h3>
<p>The direct visit starts with the shared static shell and <code>SettingsContentSkeleton</code> because the route does not know <code>searchParams</code> during prerendering. Once the URL is available, the tabs replace that fallback.</p>
<p>During a client navigation, <code>SettingsTabs</code> can read the URL synchronously. Other server content that depends on the destination's <code>params</code> or <code>searchParams</code> is not part of the shared shell. If that work is cacheable, a per-link prefetch can resolve it before the click instead of streaming it afterward.</p>
<p>Use <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> when URL-specific content should be ready before a selected link is clicked. The guide also covers how to choose a prefetch policy based on the cost of the work.</p>
<h2 id="learn-more">Learn more</h2>
<p>Learn more about the APIs used in this guide.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>: Learn how to use the "use cache: remote" directive for persistent, shared caching using remote cache handlers.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
</ul>
`
})
