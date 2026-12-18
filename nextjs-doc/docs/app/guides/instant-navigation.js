registerDocument("/docs/app/guides/instant-navigation", {
  ko: `<p>이 가이드는 즉시 탐색을 이해하고, 초기 UI에서 어떤 것을 시각화하고, 최종 테스트와 함께 행동을 잠그는 경로에 대해 알아 봅니다.</p>
<h2 id="what-instant-means">"instant"는 의미</h2>
<p>브라우저가 새로운 페이지를 렌더링 할 수 있을 때 탐색은 즉시, static, cached, 그리고 오른쪽을 보여주는 fallback 콘텐츠와 함께 사용자 클릭, 서버가 그 fallbacks에 남아있는 콘텐츠를 스트림.</p>
<blockquote>
<p>알아 두기</p>
<p>이 정의는 캐시가 따뜻합니다. 콜드 캐시는 여전히 한 번 캐시 된 결과를 계산하기 위해 서버를 필요로하므로 경로에 첫 번째 탐색은 여전히 대기 할 수 있습니다.</p>
</blockquote>
<p>직접 방문 및 동일한 경로에 클라이언트 탐색은 다른 초기 UI를 생성할 수 있습니다. 직접 방문은 CDN에서 HTML로 정적 쉘을 얻습니다. 클라이언트 탐색은 현재와 목적지 경로 공유를 레이아웃 아래에 다시 렌더링 만, 그 시점의 <code>&lt;Suspense&gt;</code> 경계에 의해 정의 된 낙하 UI는 전환 중에 사용할 수 없습니다. <a href="#/docs/app/glossary#static-shell">↗ static shell</a></p>
<p>새로운 페이지가 즉시 <code>&lt;Suspense&gt;</code> 경계에 따라 나타나는지 여부와 공유된 레이아웃 아래 캐싱.</p>
<p>왜 페이지로드 및 클라이언트 탐색은 다른 초기 UI를 생산</p>
<p>페이지로드에서 전체 페이지는 문서 루트에서 렌더링합니다. 모든 컴포넌트는 서버에서 실행되며, suspends는 전체 나무에서 가장 가까운 <code>&lt;Suspense&gt;</code> 경계에 의해 잡히는 것은 아무것도합니다.</p>
<p><code>/store/shoes</code>과 <code>/store/hats</code> 사이의 클라이언트 탐색에서 <code>/store</code> 레이아웃 렌더링의 컴포넌트 만. 루트 레이아웃의 <code>&lt;Suspense&gt;</code> 경계는 페이지로드에 모든 것을 다루지만,이 탐색에, 그것은 범위의 렌더링 위에 앉아서 트리거하지 않습니다.</p>
<p>이것은 또한 왜 클라이언트 측 걸이는 다르게 행동합니다. 검색이 시작될 때 <code>useSearchParams()</code> suspends는 빌드 시간에 사용할 수 없습니다. 그러나 클라이언트 탐색에, 라우터는 이미 URL에서 params를 가지고 있으며, Hook은 비동기적으로 해결합니다. 동일한 컴포넌트는 클라이언트 탐색에 즉시 렌더링 할 수 있지만 페이지로드의 fallback 뒤에 앉아.</p>
<p><code>prefetch={true}</code>로, 링크가 미리 표시된 경우, 링크의 URL 데이터(<code>searchParams</code> 및 <code>params</code>)를 네비게이션하기 전에 해결합니다. 먼저 앱 쉘과 즉시 루트를 만듭니다. 퍼 링크 프리피칭은 블록을 사용하지 않고도 고정 할 수 없습니다. 패턴에 최적화된 prefetching을 참조하십시오. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
<h2 id="quick-start">빠른 시작</h2>
<p>즉시 탐색의 가장 많은 이점을 얻기 위해서는 Cache 컴포넌트 및 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>을 활성화해야하며, 다음의 유효 오류가 나타나는 경우: <a href="#/docs/app/guides/migrating-to-cache-components">↗ 캐시 컴포넌트</a> <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">↗ validation errors</a></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>이 과정을 에이전트로 자동화 하려면, 각 부분, 다음 캐시 컴포넌트-adoption 및 다음 부분-prefetching-adoption에 대한 기술이 있습니다. 당신이 모든 것을 가능하게하고 싶은 경우에,이 프롬프트를주십시오: <a href="https://www.skills.sh/vercel/next.js/next-cache-components-adoption">↗ next-cache-components-adoption</a> <a href="https://www.skills.sh/vercel/next.js/next-partial-prefetching-adoption">↗ next-partial-prefetching-adoption</a></p>
<p>이 앱에서 캐시 컴포넌트 및 부분적인 Prefetching을 채택하여 탐색이 즉시됩니다. 각 마이그레이션에 대한 기술이 있습니다.</p>
<p>1. 당신이 아무것도 변경하기 전에, 즉시 항법이 무엇인지 평범한 용어에서 설명하고 그것을 채택하는 것은 변경됩니다.</p>
<p>2. 필요한 스킬을 설치, 다음 다음으로 이동으로 next dev-loop 및 에이전트-browser 실행 dev 서버에 대한 변경을 확인: - 다음 캐시-components-adoption: https://www.skills.sh/vercel/next.js/next-cache-components-adoption - 다음 부분-prefetching-adoption: https://www.skills.sh/vercel/next.js/next-partial-prefetching-adoption. https://www.skills.sh/vercel/next.js/next-partial-fetch-preloop-prefetching-adoption.</p>
<p>3. 각 기술은 나에게 결정, 각 풀 요청에 작업 토지의 얼마나 많은 같은. 저의 질문에 대한 답을 작성하고 대신 내 질문에 대한 답변을 기다립니다. Cache 컴포넌트를 먼저 채택하고, Partial Prefetching을 통해 각 기술이 실행됩니다. 전달 빌드에 빠지지 마십시오.</p>
<p>4. 단계 완료하면, 당신이 터치하고 각에 변경되는 경로의 테이블을 보여, 그리고 애플리케이션에 대한 의미를 통해 나를 이야기. 의 아웃 코에 유지, 구현 세부 사항이 아닙니다.</p>
<p>이 가이드의 나머지는 도구가 이러한 마이그레이션 사용, 즉시 차단 탐색을 걸어, 초기 UI에 어떤 땅을 검사, 그리고 최종 테스트와 함께 결과를 잠금.</p>
<h2 id="the-tools">도구</h2>
<h3 id="build-the-static-shell">정적 쉘을 구축</h3>
<p>Cache 컴포넌트로, 캐싱 지시어(<code>"use cache"</code> 및 그 변형)는 다음에 봅시다.js가 정적 쉘에 포함되는 것을 갖는 동작 함수의 결과에 일생을 할당합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/directives/use-cache-private">"use cache: private"</a>은 <code>cookies()</code> 및 <code>headers()</code>와 같은 런타임 API를 읽는 캐싱 함수의 변형입니다. 결과는 브라우저에서만 캐시되어 서버가 아닌. 그것은 정체되는 포탄의 부분일 수 없습니다. <a href="#/docs/app/guides/optimizing-prefetching#use-cache-private">"use cache: private"</a>을 최적화하는 사전표시 가이드에서 미리표시하는 방법을 확인하세요.</p>
</blockquote>
<p><code>&lt;Suspense&gt;</code>은 <code>cookies()</code> 및 <code>headers()</code>과 같은 비스케치 데이터 또는 실행 API를 읽는 트리의 부품을 위한 미백 UI를 선언합니다. 이 해결시 해당 콘텐츠를 떨어뜨릴 때의 스트림을 .</p>
<blockquote>
<p>알아 두기</p>
<p>가을은 <code>cookies()</code>, <code>headers()</code> 또는 전체 URL에 액세스 할 수 있습니다. 빌드 시간에서, 낙진 자체는 suspends, 그리고 <code>&lt;Suspense&gt;</code> 경계는 나무를 더 필요로. <code>prefetch={true}</code>과의 링크에 대해서는, 링크가 미리 표시하기 전에 URL 데이터를 사용할 수 있도록, 그래서 가을은 사전 표시된 UI의 일부가 될 수 있습니다. timetamps 또는 data fetches와 같은 정당한 값은 fallback 내부에 직접 앉을 수 있습니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetching</a></p>
</blockquote>
<p>Next.js는 또한, 나머지 콘텐츠 스트림 동안 클라이언트 탐색 중에 렌더링하는 경로 당 앱 쉘을 생성 할 수 있습니다. Partial Prefetching은 <a href="#/docs/app/glossary#app-shell">App Shell</a>을 기본 <code>&lt;Link&gt;</code> 프리피치로 사용합니다. <code>prefetch={true}</code>과의 링크는 링크의 URL 데이터에 따라 캐시된 콘텐츠를 해결할 수 있습니다.</p>
<h3 id="prefetch-url-data-for-a-link">링크에 대한 Prefetch URL 데이터</h3>
<p><a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>에서 각 가시 <code>&lt;Link&gt;</code>은 기본으로 대상의 앱 쉘을 미리 태우고 있습니다. 각 링크에 별도의 App Shell 요청을 트리거 대신 동일한 경로 공유 하나 앱 쉘에 연결하십시오.</p>
<p>특정 링크에 대한 포탄과 함께 페이지 콘텐츠를 미리 읽기 위해, <a href="#/docs/app/api-reference/components/link#prefetch">prefetch={true}</a>을 설정:</p>
<pre data-lang="tsx"><code>&lt;Link href="/checkout" prefetch&gt;
  Checkout
&lt;/Link&gt;</code></pre>
<p>Partial Prefetching을 활성화한 경우, <code>prefetch={true}</code> 링크를 <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a>으로 선택하여, URL 데이터를 수정하는 URL(<code>params</code>, <code>searchParams</code>, 전체 URL)을 클릭한 후.</p>
<h3 id="validate-instant-navigation">즉시 탐색</h3>
<p>기본적으로 (<code>validationLevel: 'warning'</code>), Cache Components 앱은 개발중인 모든 페이지와 기본 세그먼트를 검증합니다. 유효성 검사는 즉시에서 세그먼트로 탐색을 유지 할 수 있는 것 - 탐색이 차단 될 것, 여기서 <code>&lt;Suspense&gt;</code> 경계가 누락되고, 데이터가 사용자를 무정화하는 도달하는 것.</p>
<p>자동 검증 및 <code>instant</code>을 명시적으로 내보내기하는 유일한 검증된 세그먼트를 선택하려면 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#configuring-validation-defaults">validationLevel</a>를 <code>'manual-warning'</code>로 설정하십시오.</p>
<pre data-lang='ts highlight={7} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    instantInsights: {
      validationLevel: 'manual-warning',
    },
  },
}

export default nextConfig</code></pre>
<p>유효성 검사는 다른 항법을 가장합니다</p>
<p>각 검증된 경로의 경우, Next.js는 경로 계층 구조의 다른 지점에서 초기 페이지로드 및 클라이언트 탐색을 모두 확인합니다.</p>
<p><code>/shop/[slug]</code>과 같은 경로의 유효성 검사:</p>
<ul>
<li>페이지로드 : 루트에서 전체 트리 렌더링. 루트 레이아웃 <code>&lt;Suspense&gt;</code> 모든 잡는다.</li>
<li>클라이언트 탐색 (예 : <code>/shop/shoes</code>에서 <code>/shop/hats</code>) : <code>/shop</code> 레이아웃은 이미 장착되고 렌더링 된 페이지 만 있습니다. 루트 레이아웃의 <code>&lt;Suspense&gt;</code> 경계는이 탐색을 커버하지 않습니다.</li>
</ul>
<p>각 케이스는 독립적으로 검증됩니다. <code>&lt;Suspense&gt;</code> 경계는 한 가지 탐색 경로가 다른 커버 할 수 없습니다. 이 페이지가 페이지로드 체크를 통과 할 수 있지만 클라이언트 탐색에 실패하고, 왜 손으로이 문제를 잡는 것은 경로의 수만큼 어렵습니다.</p>
<h3 id="test-it-in-ci">CI에서 테스트</h3>
<p><code>@next/playwright</code> 패키지는 <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a> 돕기로 이동식에서 즉시 사용할 수 있는 UI에 대한 귀하의 주장을 갖는 것을 제공합니다. 패턴에 대한 e2e 테스트와 회귀를 방지하십시오. <a href="#/docs/app/guides/instant-navigation#prevent-regressions-with-e2e-tests">↗ e2e 테스트로 회귀 방지</a></p>
<h3 id="inspect-loading-states">Inspect 로딩 상태</h3>
<p>Next.js DevTools의 탐색 검사기는 초기 로딩 상태에 페이지를 동결하며 직접 방문 및 클라이언트 탐색에 사전 표시된 목적지에 정적 쉘을 보여줍니다. 쉘에 얼마나 많은 의미있는 내용 땅을 볼 수 있도록 검사기를 사용합니다.</p>
<p>React DevTools Suspense 패널과 함께 페이지의 일부가 정확히 경계 표지를 볼 수 있습니다. 워크플로우에 Next.js DevTools를 사용하여로드 상태를 시각화하십시오. <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">↗ 다음으로로드 상태를 시각화합니다.js DevTools</a></p>
<p>패턴에 대한 정적 쉘을 최적화하여 떨어짐 적용을 줄이고 즉시 완성된 UI를 만듭니다. <a href="#/docs/app/guides/optimizing-the-static-shell">↗ 정적 셸 최적화</a></p>
<h2 id="a-page-that-navigates-instantly">즉시 탐색하는 페이지</h2>
<p>행동에 대한 원시를 보려면 작은 상점 앱을 고려하십시오. 각 제품은 홈페이지와 다른 제품 페이지에서 <code>/store/[slug]</code>에서 자신의 페이지를 가지고 있습니다. 목표는 제품과 제품의 탐색가 즉시입니다.</p>
<p>제품 페이지 fetches 2 개 데이터 : 제품 세부 정보 (이름, 가격) 및 재고.</p>
<ul>
<li><code>slug</code>가 요청 시간에만 알려지지 않는 <code>generateStaticParams</code>은 없습니다.</li>
<li>두 컴포넌트는 <code>params</code>을 기다리고 <code>slug</code>를 훔친다. 각각 자체 <code>&lt;Suspense&gt;</code> 경계를 가지고 있습니다.</li>
<li>제품 정보 거의 변경 및 캐시 된 기능을 사용하여 db에서 queried</li>
<li>재고는 각 요청에 신선해야 합니다. db 쿼리는 <code>&lt;Suspense&gt;</code> 경계 내부입니다.</li>
</ul>
<pre data-lang='tsx highlight={7-12,31} title="app/store/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { db } from '@/lib/db'

export default function ProductPage(props: PageProps&lt;'/store/[slug]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product...&lt;/p&gt;}&gt;
        &lt;ProductInfo params={props.params} /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Checking availability...&lt;/p&gt;}&gt;
        &lt;Inventory params={props.params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

type Params = PageProps&lt;'/store/[slug]'&gt;['params']

async function ProductInfo({ params }: { params: Params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return (
    &lt;&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;\${product.price}&lt;/p&gt;
    &lt;/&gt;
  )
}

async function getProduct(slug: string) {
  'use cache'
  return db.products.findBySlug(slug)
}

async function Inventory({ params }: { params: Params }) {
  const { slug } = await params
  const item = await db.inventory.findBySlug(slug)
  return &lt;p&gt;{item.count} in stock&lt;/p&gt;
}</code></pre>
<p>Cache 컴포넌트는 개발에서이 경로를 자동으로 검증합니다. 뭔가가 탐색을 차단하는 경우, dev 오버레이 표면은 차단 루트 통찰력이 이러한 수정에서 오프딩 컴포넌트와 점을 명명합니다.</p>
<p>Cache: 컴포넌트 또는 데이터 캐시 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">↗ Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;</code></pre>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p>각 수정 카드 링크는 패턴, 코드 샘플 및 거래 오프와 함께 상세한 연습에. 카드를 클릭하고, 또는 복사 프롬프트를 사용하여 에이전트에 대한 수정을 손으로 사용합니다. 루프에 AI 워크플로를 참조하십시오. <a href="#/docs/app/guides/instant-navigation#ai-workflow">↗ AI 워크플로우</a></p>
</blockquote>
<p>검증은 브라우저에서 실제 요청을 사용하여 모든 페이지로드에서 실행되므로 <code>[slug]</code>과 같은 동적 인 파라스는 실제 값에 대해 탐색합니다.</p>
<h3 id="client-component-pages">Client Component Pages</h3>
<p><code>"use client"</code>을 상단에 가진 페이지에 부드러운 탐색은 단일 페이지 앱 전환과 같은 행동하며, 서버가 즉시 작동하도록 탐색 시간에 렌더링하지 않습니다. dev overlay는 권장된 접근법보다 더 큰 영향을 받지 않기 때문에 수정 카드에 포함되지 않습니다. 서버 컴포넌트 모델의 페이지를 유지. 페이지가 완전히 대화식이 될 때 <code>"use client"</code>에 도달하면 클라이언트 컴포넌트가 있어야합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>"use client"</code>은 정적 쉘에 대한 유효성을 건너뛰지 않습니다. <code>useSearchParams()</code> 같은 후크는 여전히 <code>&lt;Suspense&gt;</code> 경계가 필요합니다.</p>
</blockquote>
<h2 id="visualize-loading-states-with-the-nextjs-devtools">다음으로로드 상태를 시각화합니다.js DevTools</h2>
<p>Next.js DevTools의 탐색 검사기를 사용하여 페이지로드 및 동적 데이터 스트림의 앞에 클라이언트 탐색 중에 표시되는 것을 볼 수 있습니다. 미리보기 로딩 상태는 즉시 나타나는 내용이 표시되며 <code>&lt;Suspense&gt;</code> 경계를 배치합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>next dev</code> 서버 캐시를 우회할 때, 즉시 탐색 검증을 건너 뛰습니다. 해당 요청의 유효 오류 또는 통찰력을 볼 수 없습니다. Playwright 테스트를 위해 개발중인 요청 인터네셔널을 참조하십시오. <a href="https://nextjs.org/docs/messages/cache-bypass-in-dev">↗ bypasses server caches</a> <a href="#/docs/app/guides/testing/playwright#request-interception-in-development">↗ 개발에서 요청 인터네트</a></p>
</blockquote>
<p>표시등이 앱의 일부에 덮으면 배지를 다른 코너로 이동하십시오. <a href="#/docs/app/guides/devtools#move-the-badge">↗ move the badge</a></p>
<p>React DevTools Suspense 패널은 이들을 보완합니다. 나무의 <code>&lt;Suspense&gt;</code> 경계를 나열하고, 해당 낙하와 해결된 상태 사이에 각각을 하도록 하자면, 페이지의 일부가 경계표가 정확히 볼 수 있습니다. <a href="https://react.dev/learn/react-developer-tools">↗ React DevTools Suspense panel</a></p>
<p>Navigation Inspector는 캐시 컴포넌트가 활성화되면 사용할 수 있습니다.</p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>Next.js DevTools를 열고 Navigation Inspector를 선택하고 탐색을 켜십시오. 패널은 탐색을 기다리고 있습니다 ... toggle로, 다음 새로 고침 또는 링크 클릭 페이지를 동결 시키므로 쉘을 검사 할 수 있습니다.</p>
<p>제품 페이지를 새로 고침. Inspector는 표 URL을 가진 로드 쉘 라벨링 페이지로드를 보여줍니다. 모두는 나타납니다 : "로드 제품 ..."및 "체크 아웃 가능 ...". 이 경로에는 <code>generateStaticParams</code>이 없습니다, 그래서 정적 포탄은 반복 방문에 조차 제품 세부사항을, 포함하지 않습니다.</p>
<p><img alt="Navigation Inspector panel showing 'Loading shell' labeled 'Page load' with the target URL" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/inspector-load.png"/></p>
<p>페이지를 새로 고침.</p>
<p>제품 세부사항과 재고목록을 보기 위하여 이력서를 누르십시오.</p>
<p><code>/store/shoes</code>에서 <code>/store/hats</code>로 <code>prefetch={true}</code>과 링크를 클릭해 보세요. 제품 이름과 가격은 재고가 여전히 "체크 아웃 가능 여부를 보여줍니다 ...". Inspector는 캡처 된 클라이언트 탐색 클라이언트 nav를 라벨과 소스 및 대상 경로를 나열합니다.</p>
<p><img alt="Navigation Inspector panel showing 'Loading shell' labeled 'Client nav' with source and target routes" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/inspector-client.png"/></p>
<p>고객 내비게이션 후.</p>
<p>링크가 패널을 닫으면, 다시 오픈 탐색 검사기. 재고를로드하고 후속 탐색을 중지하는 탐색에 일시 중지. 이 패널이 항법을 기대하는 경우도 작동합니다 ... 대신 이력서.</p>
<blockquote>
<p>알아 두기</p>
<p>페이지로드 및 클라이언트 탐색은 다른 쉘을 생산할 수 있습니다. <code>useSearchParams</code>과 같은 클라이언트 측 후크는 페이지 부하에 suspend (조사 파라스는 빌드 시간에 알려지지 않습니다) 그러나 클라이언트 탐색에 비동기적으로 해결 (이 라우터는 이미 파라스가 있습니다).</p>
</blockquote>
<h3 id="inspect-loading-states-with-browser-automation">Inspect 로딩 상태 브라우저 자동화</h3>
<p>Cache 컴포넌트가 활성화되어 <code>@next/playwright</code>에서 <code>instant()</code>을 실행중인 <code>next dev</code> 서버에서 사용할 수 있습니다. 그것은 검사기와 같은 탐색을 일시 중지하고 콜백이 완료되면 다시 시작합니다. <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">↗ instant() from @next/playwright</a></p>
<p>클라이언트 탐색을 검사하려면 먼저 소스 페이지를 열고 <code>instant()</code> 내부의 링크를 클릭하십시오. Next.js는 그 링크의 prefetch를 마무리합니다. 저장소 예에서 Hats 링크는 Partial Prefetching 활성화를 사용하여 <code>prefetch={true}</code>를 사용하므로 제품 이름과 가격은 재고가 여전히 로딩 중입니다. 동일한 경로에 기본 <code>&lt;Link&gt;</code>는 모두 fallbacks를 보여줍니다. Calling <code>page.goto('/store/hats')</code> 내부 콜백 대신 페이지로드에 정적 쉘을 체크합니다.</p>
<p>이 링크가 완료된 프리팹을 표시할 수 있는 것을 보여줍니다. 사용자가 클릭하기 전에 실제로 완성된 것을 측정하기 위해, 포장 항법 없이 생산 시험 구조에 있는 연결을 관찰하십시오.</p>
<h2 id="prevent-regressions-with-e2e-tests">e2e 테스트로 회귀 방지</h2>
<p>검증은 개발 중에 구조적 문제를 잡는다. 그러나 코베이스 성장으로, 구조적 검사는 단지 쉘이 존재하는 것을 말해 줄 수 있습니다. 그들은 올바른 내용이 그것에 있는지 말해 줄 수 없습니다. E2E 테스트는 그 격차를 닫습니다. 그들은 사용자가 실제로 탐색이 완료되면, 배의 전반 회귀를 잡을 때 나타납니다.</p>
<p><code>@next/playwright</code>에서 <code>instant()</code>을 사용하여 제품 경로를 테스트합니다. <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">↗ instant() from @next/playwright</a></p>
<p>경로는 두 가지 방법을 도달 할 수 있으며 <code>&lt;Suspense&gt;</code> 경계는 다른 것을 포함하지 않고 하나를 커버 할 수 있습니다.</p>
<ul>
<li>초기 페이지로드: <code>page.goto()</code>을 사용하여 문서 응답에서 정적 UI를 테스트합니다.</li>
<li>클라이언트 탐색: <code>&lt;Link&gt;</code>을 클릭하여 대상의 사전 예시 UI를 테스트합니다. 퍼 링크 프리팹싱은 이 UI에 대한 요청 별 콘텐츠를 추가할 수 있습니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ Per-link prefetching</a></li>
</ul>
<pre data-lang='typescript highlight={6-18,29-41} title="e2e/navigation.test.ts"'><code>import { test, expect } from '@playwright/test'
import { instant } from '@next/playwright'

test.describe('Product page (/store/[slug])', () =&gt; {
  test('is instant on an initial page load', async ({ page, baseURL }) =&gt; {
    await instant(
      page,
      async () =&gt; {
        await page.goto('/store/hats')
        await expect(
          page.getByText('Loading product...').filter({ visible: true })
        ).toBeVisible()
        await expect(
          page.getByText('In stock').filter({ visible: true })
        ).toHaveCount(0)
      },
      { baseURL }
    )
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Baseball Cap'
    )
    await expect(
      page.getByText('In stock').filter({ visible: true })
    ).toBeVisible()
  })

  test('is instant on a client navigation', async ({ page }) =&gt; {
    await page.goto('/store/shoes')
    await instant(page, async () =&gt; {
      await page
        .locator('a[href="/store/hats"]')
        .filter({ visible: true })
        .click()
      await page.waitForURL((url) =&gt; url.pathname === '/store/hats')
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Baseball Cap'
      )
      await expect(
        page.getByText('In stock').filter({ visible: true })
      ).toHaveCount(0)
    })
    await expect(
      page.getByText('In stock').filter({ visible: true })
    ).toBeVisible()
  })
})</code></pre>
<p>예를 들어 경로는 <code>generateStaticParams</code>이 없기 때문에 제품 헤드는 초기 정적 쉘 밖에 있습니다. 초기 로드 범위 내에서 제품 미백을 확인하고 마감 후 헤드링을 확인하십시오. 클라이언트 네비게이션에서, 링크 prefetching은 범위 내에서 사용할 수 있는 제품을 만듭니다.</p>
<p>설치, 생산 설정 및 검색 매개 변수 업데이트를위한 Playwright 가이드를 참조하십시오. <a href="#/docs/app/guides/testing/playwright#installing-the-helper">↗ installation</a> <a href="#/docs/app/guides/testing/playwright#production-builds">↗ production setup</a> <a href="#/docs/app/guides/testing/playwright#search-parameter-updates">↗ search-parameter updates</a></p>
<h2 id="fixing-a-navigation-that-blocks">블록을 차단하는 탐색</h2>
<p>다른 경로, <code>/products/[slug]</code>, 그 fetches 제품 데이터를 공개 API에서 확인하고 다음과 같은 기능을 보여줍니다:</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>export default async function ProductPage(
  props: PageProps&lt;'/products/[slug]'&gt;
) {
  const featured = await getFeatured()
  const { slug } = await props.params
  const res = await fetch(\`https://next-recipe-api.vercel.dev/products/\${slug}\`)
  const product = await res.json()

  return (
    &lt;div&gt;
      &lt;FeaturedSection items={featured} /&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;\${product.price}&lt;/p&gt;
      &lt;p&gt;{product.description}&lt;/p&gt;
    &lt;/div&gt;
  )
}

async function getFeatured() {
  const res = await fetch('https://next-recipe-api.vercel.dev/products?limit=3')
  return res.json()
}</code></pre>
<p>2 <code>fetch()</code> 통화 블록 상단 수준: uncached 추천 목록 fetch 및 per-slug 제품 fetch (<code>params</code>)를 기다리고 있습니다. 둘 다 즉시 유효성 오류로 표면, 한 번에.</p>
<h3 id="step-1-move-the-slug-dependent-work-into-suspense">단계 1: 스스펜스로 슬러그 의존적인 일을 이동</h3>
<p>유효성 검사는 per-slug 제품 fetch 첫번째를 지상에 놓습니다.</p>
<p><img alt="Dev overlay insight for a blocking-route, showing the uncached data access on app/products/[slug]/page.tsx with Stream, Cache, and Block fix cards" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/instant-insight.png"/></p>
<p>슬러그 의존적 인 작업을 sub-component로 추출하고 <code>&lt;Suspense&gt;</code>로 포장하십시오.</p>
<pre data-lang='tsx highlight={21-23} title="app/products/[slug]/page.tsx"'><code>import { Suspense } from 'react'

async function ProductInfo({ params }: { params: Promise&lt;{ slug: string }&gt; }) {
  const { slug } = await params
  const res = await fetch(\`https://next-recipe-api.vercel.dev/products/\${slug}\`)
  const product = await res.json()
  return (
    &lt;&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;\${product.price}&lt;/p&gt;
      &lt;p&gt;{product.description}&lt;/p&gt;
    &lt;/&gt;
  )
}

export default async function ProductPage(
  props: PageProps&lt;'/products/[slug]'&gt;
) {
  const featured = await getFeatured()
  return (
    &lt;div&gt;
      &lt;FeaturedSection items={featured} /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product...&lt;/p&gt;}&gt;
        &lt;ProductInfo params={props.params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이제 <code>await props.params</code>과 함께 제품을 묶어 넣는다. 제품-그림 오류가 명확하고 검증은 다음 블록러에 이동합니다.</p>
<h3 id="step-2-cache-the-featured-fetch">단계 2 : 캐시가 등장하는 fetch</h3>
<p>유효성 검사는 <code>getFeatured()</code>에 불을 붙입니다.</p>
<p><img alt="Dev overlay insight for the uncached getFeatured() fetch, with Stream, Cache, and Block fix cards" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/instant-insight-4.png"/></p>
<p>fetching 함수에 <code>"use cache"</code> 지시어를 추가하십시오:</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>async function getFeatured() {
  'use cache'
  const res = await fetch('https://next-recipe-api.vercel.dev/products?limit=3')
  return res.json()
}</code></pre>
<p>결과는 fetch 레벨에서 캐시됩니다. 추천된 목록은 App Shell로 배송됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p>서버가 없는 배포에서 <code>"use cache"</code>과의 in-memory 캐싱은 인스턴스를 통해 지속되지 않습니다. 지속적인 캐싱을 위해 <a href="#/docs/app/api-reference/directives/use-cache-remote">"use cache: remote"</a>를 사용하는 것을 고려하십시오.</p>
</blockquote>
<p>유효성 통과. DevTools를 열고 클라이언트 탐색을 시도하십시오. 추천된 섹션은 즉시 나타나고 "Loading Product..."는 제품 세부 정보가 흐를 것입니다.</p>
<h3 id="iterate-on-loading-states">적재 상태에 대한 Iterate</h3>
<p>유효성 통과는 항법은 즉시 입니다. 그것은 선적 상태를 의미하지 않습니다. <code>&lt;Suspense&gt;</code> 경계는 나무에서 높은 배치 (say, 전체 페이지를 감싸) 유효성을 만족시킬 수 있지만 모든 탐색에 단일 낙하가있는 페이지의 대부분을 대체합니다.</p>
<p>가장 좋은 로딩 상태는 매우 현실적 유지, 가능한 한 캐시 된 콘텐츠와 데이터가 실제로 비행에 표시하는 가을 백 만 보여줍니다. 제품 페이지는 헤더, 이미지, 그리고 미들백의 가격과 가용성과 같은 총 부하 시간에서도 전체 페이지 스켈레톤보다 더 빠릅니다.</p>
<p><a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">DevTools</a>를 사용하여 사용자가 볼 수 있는지 확인하거나 에이전트와 루프를 자동화하기위한 <a href="#/docs/app/guides/instant-navigation#ai-workflow">AI 워크플로우</a>를 참조하십시오.</p>
<h2 id="ai-workflow">AI 워크플로우</h2>
<p>높은 수준에서, 에이전트는 다음과 같은 단일 탐색을 최적화:</p>
<ul>
<li>Observe: 유효한 검증 통찰력을 읽고 즉시 나타나야 하는 정확한 탐색 및 UI를 선택하십시오.</li>
<li>테스트: 대상 UI 렌더링을 일반적으로 확인, 다음 <code>instant()</code> 테스트를 작성하고 경로 변경 전에 실패 확인.</li>
<li>수정: 유효성 오류는 특정 컴포넌트이며 수정 (<code>use cache</code> 또는 <code>&lt;Suspense&gt;</code>)를 제안한다. 이 에이전트는 수정 및 재 실행 유효성을 적용합니다.</li>
<li>Verify: 생산과 같은 빌드에 대한 테스트를 실행하고 회귀 가드로 통과 테스트를 유지합니다.</li>
</ul>
<p>이 에이전트는 전체 캐싱 모델을 이해 할 필요가 없습니다, 그들은 사라 때까지 통찰력과 오류를 따르는. 앱 별 의도가 필요하지만, 즉시 나타나는 것을 말해, 어떤 스트림을 할 수, 그리고 신선한 것을 유지하는 것. 캐싱 결정이 불완전하다 때, 캐시 수명을 추측하는 것보다 <code>&lt;Suspense&gt;</code> 뒤에 신선한 데이터를 유지.</p>
<p>로드 상태에 대한 결정은 "내 콘텐츠의 최대화, 그리고 척수 뒤에 필요로하는 금액을 감소"는 경계를 밀어 위해 잘 작동. <a href="#/docs/app/guides/instant-navigation#iterate-on-loading-states">↗ iterating on loading states</a></p>
<p>Cache 컴포넌트 경로에 일반적으로 3 개의 레버에 도달하는 에이전트:</p>
<ul>
<li>아래로 밀어 : I / O를 Suspense-wrapped 아이로 추출하여 부모는 정적 및 정적 인 주사를 쉘에 들어갑니다.</li>
<li>캐시: <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>를 가진 쌍 <code>'use cache'</code>는 신선도를 단면도를 할당합니다.</li>
<li>퍼 링크 프리피칭 (nav-only) : 경로가 URL 데이터를 읽을 때 (<code>searchParams</code> 또는 <code>params</code>), 링크를 미리 덮어 넣기로 선택하여 프레임워크가 링크 - 프리피치 시간에 데이터를 해결합니다. <code>cookies()</code> 또는 <code>headers()</code>의 세션 데이터는 앱 쉘에 이미 착륙합니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetching</a></li>
</ul>
<p>각 리팩터는 실제로 착륙을 확인하기 위해 사전 / 후 캡처와 쌍해야 합니다. Identical-looking 캡처는 refactor가 영향을받지 못한다는 것을 의미합니다.</p>
<p>에이전트는 실제로 렌더링을 볼 수, 에이전트-browser와 쌍. React DevTools를 사용하면 컴포넌트 트리를보고 <code>&lt;Suspense&gt;</code> 경계가 여전히 종료되므로 에이전트가 변경을 만들 수 있으므로 쉘을 스냅 샷하고 착륙하고 조정하십시오. 설정에 대한 AI 에이전트 가이드의 실행 시간 가시성을 참조하십시오. <a href="https://github.com/vercel-labs/agent-browser">↗ agent-browser</a> <a href="#/docs/app/guides/ai-agents#runtime-visibility">↗ Runtime 가시성</a></p>
<p><a href="#/docs/app/guides/ai-agents#next-cache-components-optimizer">next-cache-components-optimizer</a> 스킬 패키지 이 루프. 그것은 대상 UI 렌더링을 일반적으로 확인, 수정 전에 실패 <code>instant()</code> 테스트, 다음 생산 같은 빌드에 대해 녹색에 작동하고 회귀 가드로 발송. 초기 부하(hard 항법), 클라이언트 측 내비게이션(soft 항법), 또는 둘 다에 사용.</p>
<h2 id="opting-out">Opting out</h2>
<p>모든 레이아웃 또는 페이지는 즉시 일 수 있습니다. 구조적 수정이 작업 가치가 없거나, 경로가 즉시 탐색을위한 우선 순위가 아니며, 두 범위 중 하나에서 정제 유효성.</p>
<p>dev overlay 표면은 블록 수정으로 모든 통찰력을 따라합니다.</p>
<p>블록: 경로를 차단 허용 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#allow-blocking-route">↗ Allow blocking route</a></p>
<pre data-lang=""><code>// page.tsx or layout.tsx
export const instant = false</code></pre>
<p>페이지 또는 레이아웃 파일에 <code>instant = false</code>을 설정합니다. 이것은 검증 피드백에서 세그먼트를 선택합니다. 세그먼트는 여전히 구조가 지원하면 즉시 탐색 할 수 있습니다. 프레임워크는 표면 통찰력을 그립니다. 아래 부분의 sibling 세그먼트 사이의 탐색은 여전히 유효합니다.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export const instant = false</code></pre>
<p><code>false</code>을 <code>/dashboard/layout.tsx</code>로, 유효성향은 <code>/dashboard</code>로 더 이상 플래그 탐색이 외부에서 사용되지 않습니다. <code>/dashboard/a</code>와 <code>/dashboard/b</code> 사이의 탐색은 여전히 확인됩니다.</p>
<p>children 페이지는 기본적으로 유효합니다. 아이 페이지를 선택하려면, 그 페이지에서 <code>instant = false</code>을 내보내십시오. 클라이언트 컴포넌트 인 경우, 서버 컴포넌트 페이지 래퍼를 사용하십시오. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#client-component-pages">↗ Server Component page wrapper</a></p>
<p>opted-out 세그먼트의 경우, 서버의 탐색 블록. 콘텐츠가 쿠키나 헤더에 따라 달라지지만 알려진 캐시 수명을 가지고 <a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>로 캐싱하면 앱 쉘이 옵트 아웃 대신 클릭을 앞두고 <a href="#/docs/app/api-reference/functions/cacheLife#stale">stale</a> 시간이 적어도 5 분이됩니다.</p>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li>권장 <code>&lt;Link&gt;</code> 기본 및 단계별 채택 경로에 대한 Partial Prefetching 채택 <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a></li>
<li>전체 구성에 대한 <code>instant</code> API 참조 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">↗ instant API reference</a></li>
<li>경로의 부품이 URL 데이터 (<code>searchParams</code> 또는 <code>params</code>)에 따라 달라지고, 탐색 전에 해결해야 <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li><code>use cache</code>, Suspense 및 Partial Prerendering에 배경을 위해 <a href="#/docs/app/getting-started/caching">캐싱</a></li>
<li><code>cacheLife</code> 및 <code>updateTag</code>로 캐시된 데이터를 만료하는 방법을 위해 <a href="#/docs/app/getting-started/revalidating">재검증</a></li>
</ul>
<h2 id="learn-more">더 알아보기</h2>
<p>전체적인 즉시 API, 캐싱 및 재검증을 살펴보십시오.</p>
<ul>
<li>즉, 경로 세그먼트에 대한 즉각적인 내비게이션 검증을 구성합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">↗ instant</a></li>
<li><a href="#/docs/app/guides/testing/playwright">Playwright</a>: End-to-End (E2E) 테스트를 위해 Next.js와 Playwright를 설정하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/devtools">DevTools</a>: Next.js DevTools를 사용하여 진단, 미리보기 로딩 상태를 검사하고 앱을 커버 할 때 개발 지표를 이동하거나 숨깁니다.</li>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/getting-started/revalidating">재검증</a> — 시간이 지나거나 요청이 들어올 때 캐시된 데이터를 재검증합니다.</li>
<li><a href="#/docs/app/guides/prefetching">Prefetching</a>: Next.js에서 prefetching을 구성하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>This guide walks through understanding instant navigations, writing a route that navigates instantly, visualizing what's in the initial UI, and locking the behavior in with end-to-end tests.</p>
<h2 id="what-instant-means">What "instant" means</h2>
<p>A navigation is <strong>instant</strong> when the browser can start rendering the new page the moment the user clicks, with static, cached, and fallback content showing up right away, while the server streams the remaining content into its fallbacks.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This definition assumes caches are warm. Cold caches still require the server to compute the cached result once, so the first navigation to a route may still wait.</p>
</blockquote>
<p>A direct visit and a client navigation to the same route can produce different initial UI. <strong>Direct visits</strong> get the <a href="#/docs/app/glossary#static-shell"><strong>static shell</strong></a> as HTML, typically from a CDN. <strong>Client navigations</strong> only re-render below the layout the current and destination routes share, so the fallback UI defined by a <code>&lt;Suspense&gt;</code> boundary above that point can't be used during the transition.</p>
<p>Whether the new page appears instantly depends on the <code>&lt;Suspense&gt;</code> boundaries and caching present below the shared layout.</p>
<p><strong>Why page loads and client navigations produce different initial UI</strong></p>
<p>On a page load, the entire page renders from the document root. Every component runs on the server, and anything that suspends is caught by the nearest <code>&lt;Suspense&gt;</code> boundary in the full tree.</p>
<p>On a client navigation between <code>/store/shoes</code> and <code>/store/hats</code>, only the components below the <code>/store</code> layout re-render. A <code>&lt;Suspense&gt;</code> boundary in the root layout covers everything on a page load, but on this navigation, it sits above the re-render scope and does not trigger.</p>
<p>This is also why client-side hooks behave differently. <code>useSearchParams()</code> suspends during prerendering because search params are not available at build time. But on a client navigation, the router already has the params from the URL and the hook resolves synchronously. The same component can render immediately on a client navigation but sit behind a fallback on a page load.</p>
<p>With <code>prefetch={true}</code>, per-link prefetching resolves a link's URL data (<code>searchParams</code> and <code>params</code>) before navigation. First make the route instant with its App Shell. Per-link prefetching cannot fix a route that blocks without it. See <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> for the patterns.</p>
<h2 id="quick-start">Quick start</h2>
<p>Getting the most out of Instant Navigation requires enabling <a href="#/docs/app/guides/migrating-to-cache-components">Cache Components</a> and <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>, then following the <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">validation errors</a> that appear:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<p>To help you automate this process with an agent, there's a Skill for each part, <a href="https://www.skills.sh/vercel/next.js/next-cache-components-adoption">next-cache-components-adoption</a> and <a href="https://www.skills.sh/vercel/next.js/next-partial-prefetching-adoption">next-partial-prefetching-adoption</a>. If you'd like to enable everything, give your agent this prompt:</p>
<p>Adopt Cache Components and Partial Prefetching in this app so its navigations become instant. There is a Skill for each migration.</p>
<p>1. Before you change anything, explain to me in plain terms what Instant Navigation is and what adopting it will change.</p>
<p>2. Install the Skills you need, then verify your changes against a running dev server with next-dev-loop and agent-browser as you go:
   - next-cache-components-adoption: https://www.skills.sh/vercel/next.js/next-cache-components-adoption
   - next-partial-prefetching-adoption: https://www.skills.sh/vercel/next.js/next-partial-prefetching-adoption
   - next-dev-loop: https://www.skills.sh/vercel/next.js/next-dev-loop</p>
<p>3. Each Skill leaves decisions to me, like how much of the work lands in each pull request. Put those questions to me and wait for my answers instead of deciding on my behalf. Adopt Cache Components first, then Partial Prefetching, following the workflow each Skill lays out. Don't rush to a passing build.</p>
<p>4. When you finish a step, show me a table of the routes you touched and what changed on each, and talk me through what it means for the app. Keep it to the outcome, not the implementation details.</p>
<p>The rest of this guide covers the tools these migrations use, walks a navigation that blocks to instant, inspects what lands in the initial UI, and locks the result in with end-to-end tests.</p>
<h2 id="the-tools">The tools</h2>
<h3 id="build-the-static-shell">Build the static shell</h3>
<p>With Cache Components, <strong>caching directives</strong> (<code>"use cache"</code> and its variants) assign a lifetime to an async function's result, which is what lets Next.js include it in the static shell.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="#/docs/app/api-reference/directives/use-cache-private"><code>"use cache: private"</code></a> is a variant for caching functions that read runtime APIs like <code>cookies()</code> and <code>headers()</code>. The result is cached in the browser only, not on the server. <strong>It can't be part of the static shell.</strong> See <a href="#/docs/app/guides/optimizing-prefetching#use-cache-private"><code>"use cache: private"</code></a> in the Optimizing prefetching guide for how it pairs with prefetching.</p>
</blockquote>
<p><strong><code>&lt;Suspense&gt;</code></strong> declares fallback UI for parts of the tree that read uncached data or runtime APIs like <code>cookies()</code> and <code>headers()</code>; the content streams into the fallback when it resolves.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A fallback may access <code>cookies()</code>, <code>headers()</code>, or the full URL. At build time, the fallback itself suspends, and a <code>&lt;Suspense&gt;</code> boundary further up the tree is needed. For a link with <code>prefetch={true}</code>, <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> makes URL data available before navigation, so the fallback can become part of the prefetched UI. Cached values like timestamps or data fetches can sit directly inside the fallback.</p>
</blockquote>
<p>Next.js can also generate an <a href="#/docs/app/glossary#app-shell"><strong>App Shell</strong></a> per route, which renders during client navigations while remaining content streams. Partial Prefetching uses the App Shell as the default <code>&lt;Link&gt;</code> prefetch. A link with <code>prefetch={true}</code> can also resolve cached content that depends on that link's URL data.</p>
<h3 id="prefetch-url-data-for-a-link">Prefetch URL data for a link</h3>
<p>Under <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>, each visible <code>&lt;Link&gt;</code> prefetches the destination's App Shell by default. Links to the same route share one App Shell instead of triggering a separate App Shell request for each link.</p>
<p>To prefetch the page content alongside the shell for a specific link, set <a href="#/docs/app/api-reference/components/link#prefetch"><code>prefetch={true}</code></a>:</p>
<pre data-lang="tsx"><code>&lt;Link href="/checkout" prefetch&gt;
  Checkout
&lt;/Link&gt;</code></pre>
<p>With Partial Prefetching enabled, <code>prefetch={true}</code> also opts the link into <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a>, which resolves the per-link URL data (<code>params</code>, <code>searchParams</code>, the full URL) ahead of the click.</p>
<h3 id="validate-instant-navigation">Validate instant navigation</h3>
<p>By <strong>default</strong> (<code>validationLevel: 'warning'</code>), Cache Components apps validate every Page and Default segment in development. Validation surfaces what would keep navigations into a segment from being instant — which navigations would block, where a <code>&lt;Suspense&gt;</code> boundary is missing, and which data is reaching the user uncached.</p>
<p>To opt out of automatic validation and only validate segments that explicitly export <code>instant</code>, set <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#configuring-validation-defaults"><code>validationLevel</code></a> to <code>'manual-warning'</code>:</p>
<pre data-lang='ts highlight={7} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    instantInsights: {
      validationLevel: 'manual-warning',
    },
  },
}

export default nextConfig</code></pre>
<p><strong>How validation simulates different navigations</strong></p>
<p>For each validated route, Next.js checks both the initial page load and client navigations at different points in the route hierarchy.</p>
<p>For a route like <code>/shop/[slug]</code>, validation checks:</p>
<ul>
<li><strong>Page load</strong>: the full tree renders from the root. The root layout <code>&lt;Suspense&gt;</code> catches everything.</li>
<li><strong>Client navigation</strong> (e.g. from <code>/shop/shoes</code> to <code>/shop/hats</code>): the <code>/shop</code> layout is already mounted and only the page below it re-renders. A <code>&lt;Suspense&gt;</code> boundary in the root layout does not cover this navigation.</li>
</ul>
<p>Each case is validated independently. A <code>&lt;Suspense&gt;</code> boundary that covers one navigation path might not cover another. This is why a page can pass the page load check but fail for client navigations, and why catching these issues by hand is difficult as the number of routes grows.</p>
<h3 id="test-it-in-ci">Test it in CI</h3>
<p>The <code>@next/playwright</code> package provides an <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> helper that scopes your assertions to the UI that's immediately available on navigation, so regressions surface in CI. See <a href="#/docs/app/guides/instant-navigation#prevent-regressions-with-e2e-tests">Prevent regressions with e2e tests</a> for the pattern.</p>
<h3 id="inspect-loading-states">Inspect loading states</h3>
<p>The <strong>Navigation Inspector</strong> in the Next.js DevTools freezes the page at its initial loading state, showing the static shell on direct visits and the prefetched destination on client navigations. Use the inspector to see how much meaningful content lands in the shell.</p>
<p>Pair it with the React DevTools Suspense panel to see exactly which boundary covers which part of the page. See <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Visualize loading states with the Next.js DevTools</a> for the workflow.</p>
<p>See <a href="#/docs/app/guides/optimizing-the-static-shell">Optimizing the static shell</a> for patterns to reduce fallback coverage and make more completed UI available immediately.</p>
<h2 id="a-page-that-navigates-instantly">A page that navigates instantly</h2>
<p>To see the primitives in action, consider a small store app. Each product has its own page at <code>/store/[slug]</code>, reachable from the homepage and from other product pages. The goal is that navigating to and between products is instant.</p>
<p>The product page fetches two pieces of data: product details (name, price) and live inventory.</p>
<ul>
<li>There is no <code>generateStaticParams</code>, meaning <code>slug</code> is only known at request time</li>
<li>Both components await <code>params</code> to get the <code>slug</code>, which suspends. Each has its own <code>&lt;Suspense&gt;</code> boundary</li>
<li><strong>Product info</strong> rarely changes and is queried from the db using a cached function</li>
<li><strong>Inventory</strong> must be fresh on each request. The db query is inside a <code>&lt;Suspense&gt;</code> boundary</li>
</ul>
<pre data-lang='tsx highlight={7-12,31} title="app/store/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { db } from '@/lib/db'

export default function ProductPage(props: PageProps&lt;'/store/[slug]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product...&lt;/p&gt;}&gt;
        &lt;ProductInfo params={props.params} /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Checking availability...&lt;/p&gt;}&gt;
        &lt;Inventory params={props.params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

type Params = PageProps&lt;'/store/[slug]'&gt;['params']

async function ProductInfo({ params }: { params: Params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return (
    &lt;&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;\${product.price}&lt;/p&gt;
    &lt;/&gt;
  )
}

async function getProduct(slug: string) {
  'use cache'
  return db.products.findBySlug(slug)
}

async function Inventory({ params }: { params: Params }) {
  const { slug } = await params
  const item = await db.inventory.findBySlug(slug)
  return &lt;p&gt;{item.count} in stock&lt;/p&gt;
}</code></pre>
<p>Cache Components validates this route automatically in development. If something would block a navigation, the dev overlay surfaces a <strong>blocking-route</strong> insight that names the offending component and points at these fixes:</p>
<p>Cache: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;</code></pre>
<p>Stream: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Each fix card links to a detailed walkthrough with patterns, code samples, and trade-offs. Click a card to dive in, or use <strong>Copy prompt</strong> to hand the fix to your agent. See <a href="#/docs/app/guides/instant-navigation#ai-workflow">AI workflow</a> for the loop.</p>
</blockquote>
<p>Validation runs on every page load using the real request from your browser, so dynamic params like <code>[slug]</code> are checked against actual values as you navigate.</p>
<h3 id="client-component-pages">Client Component Pages</h3>
<p>A soft navigation into a page with <code>"use client"</code> at the top behaves like a single-page app transition, with no server render at navigation time, which makes it instant. The dev overlay doesn't include this in its fix cards because it has bigger implications than the recommended approaches, which keep the page in the server-component model. Reach for <code>"use client"</code> when the page is fully interactive and must be a client component.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>"use client"</code> doesn't skip validation for the static shell. Hooks like <code>useSearchParams()</code> still need a <code>&lt;Suspense&gt;</code> boundary.</p>
</blockquote>
<h2 id="visualize-loading-states-with-the-nextjs-devtools">Visualize loading states with the Next.js DevTools</h2>
<p>Use the <strong>Navigation Inspector</strong> in Next.js DevTools to see what appears during page loads and client navigations before dynamic data streams in. Preview loading states to check which content appears immediately and where to place <code>&lt;Suspense&gt;</code> boundaries.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When <code>next dev</code> <a href="https://nextjs.org/docs/messages/cache-bypass-in-dev">bypasses server caches</a>, it skips Instant Navigation validation. You won't see validation errors or insights for that request. For Playwright tests, see <a href="#/docs/app/guides/testing/playwright#request-interception-in-development">Request interception in development</a>.</p>
</blockquote>
<p>If the indicator covers part of your app, <a href="#/docs/app/guides/devtools#move-the-badge">move the badge</a> to another corner.</p>
<p>The <a href="https://react.dev/learn/react-developer-tools">React DevTools Suspense panel</a> complements this: it lists the <code>&lt;Suspense&gt;</code> boundaries in the tree and lets you toggle each one between its fallback and resolved state, so you can see exactly which boundary covers which part of the page.</p>
<p>The Navigation Inspector is available when Cache Components is enabled:</p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>Open the Next.js DevTools and select <strong>Navigation Inspector</strong>, then toggle <strong>Pause on navigations</strong>. The panel shows <strong>Waiting for navigation...</strong> With the toggle on, the next refresh or link click freezes the page so you can inspect the shell.</p>
<p>Refresh the product page. The Inspector shows <strong>Loading shell</strong> labeled <strong>Page load</strong> with the target URL. Both fallbacks appear: "Loading product..." and "Checking availability...". This route has no <code>generateStaticParams</code>, so the static shell doesn't include the product details, even on a repeat visit.</p>
<p><img alt="Navigation Inspector panel showing 'Loading shell' labeled 'Page load' with the target URL" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/inspector-load.png"/></p>
<p>After a page refresh.</p>
<p>Click <strong>Resume</strong> to see the product details and inventory.</p>
<p>Now click a link with <code>prefetch={true}</code> from <code>/store/shoes</code> to <code>/store/hats</code>. The product name and price are visible while inventory still shows "Checking availability...". The Inspector labels a captured client navigation <strong>Client nav</strong> and lists its source and target routes.</p>
<p><img alt="Navigation Inspector panel showing 'Loading shell' labeled 'Client nav' with source and target routes" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/inspector-client.png"/></p>
<p>After a client navigation.</p>
<p>If clicking the link closes the panel, reopen <strong>Navigation Inspector</strong>. Turn off <strong>Pause on navigations</strong> to load the inventory and stop pausing subsequent navigations. This also works if the panel shows <strong>Waiting for navigation...</strong> instead of <strong>Resume</strong>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Page loads and client navigations can produce different shells. Client-side hooks like <code>useSearchParams</code> suspend on page loads (search params are not known at build time) but resolve synchronously on client navigations (the router already has the params).</p>
</blockquote>
<h3 id="inspect-loading-states-with-browser-automation">Inspect loading states with browser automation</h3>
<p>With Cache Components enabled, you can use <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code> from <code>@next/playwright</code></a> on the running <code>next dev</code> server. It pauses the same navigation as the Inspector and resumes it when the callback finishes.</p>
<p>To inspect a client navigation, open the source page first, then click its link inside <code>instant()</code>. Next.js waits for that link’s prefetch to finish. In the store example, the Hats link uses <code>prefetch={true}</code> with Partial Prefetching enabled, so the product name and price are visible while inventory is still loading. A default <code>&lt;Link&gt;</code> to the same route shows both fallbacks. Calling <code>page.goto('/store/hats')</code> inside the callback instead checks the static shell on a page load.</p>
<p>This shows what the link can display with a completed prefetch. To measure whether prefetching actually finished before a user clicked, observe the link in a production test build without pausing navigation.</p>
<h2 id="prevent-regressions-with-e2e-tests">Prevent regressions with e2e tests</h2>
<p>Validation catches structural problems during development, but as the codebase grows, the structural checks can only tell you that a shell exists. They can't tell you whether the right content is in it. E2E tests close that gap: they assert on what the user actually sees when the navigation completes, catching regressions before they ship.</p>
<p>Use <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code> from <code>@next/playwright</code></a> to test the product route above.</p>
<p>A route can be reached two ways, and a <code>&lt;Suspense&gt;</code> boundary can cover one without covering the other:</p>
<ul>
<li><strong>Initial page load</strong>: Use <code>page.goto()</code> to test the static UI from the document response.</li>
<li><strong>Client navigation</strong>: Click a <code>&lt;Link&gt;</code> to test the destination's prefetched UI. <a href="#/docs/app/guides/optimizing-prefetching">Per-link prefetching</a> can add request-specific content to this UI.</li>
</ul>
<pre data-lang='typescript highlight={6-18,29-41} title="e2e/navigation.test.ts"'><code>import { test, expect } from '@playwright/test'
import { instant } from '@next/playwright'

test.describe('Product page (/store/[slug])', () =&gt; {
  test('is instant on an initial page load', async ({ page, baseURL }) =&gt; {
    await instant(
      page,
      async () =&gt; {
        await page.goto('/store/hats')
        await expect(
          page.getByText('Loading product...').filter({ visible: true })
        ).toBeVisible()
        await expect(
          page.getByText('In stock').filter({ visible: true })
        ).toHaveCount(0)
      },
      { baseURL }
    )
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Baseball Cap'
    )
    await expect(
      page.getByText('In stock').filter({ visible: true })
    ).toBeVisible()
  })

  test('is instant on a client navigation', async ({ page }) =&gt; {
    await page.goto('/store/shoes')
    await instant(page, async () =&gt; {
      await page
        .locator('a[href="/store/hats"]')
        .filter({ visible: true })
        .click()
      await page.waitForURL((url) =&gt; url.pathname === '/store/hats')
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Baseball Cap'
      )
      await expect(
        page.getByText('In stock').filter({ visible: true })
      ).toHaveCount(0)
    })
    await expect(
      page.getByText('In stock').filter({ visible: true })
    ).toBeVisible()
  })
})</code></pre>
<p>The example route has no <code>generateStaticParams</code>, so its product heading is outside the initial static shell. Check the product fallback inside the initial-load scope and the heading after it finishes. On a client navigation, per-link prefetching makes the product heading available inside the scope.</p>
<p>See the Playwright guide for <a href="#/docs/app/guides/testing/playwright#installing-the-helper">installation</a>, <a href="#/docs/app/guides/testing/playwright#production-builds">production setup</a>, and <a href="#/docs/app/guides/testing/playwright#search-parameter-updates">search-parameter updates</a>.</p>
<h2 id="fixing-a-navigation-that-blocks">Fixing a navigation that blocks</h2>
<p>Consider a different route, <code>/products/[slug]</code>, that fetches product data from a public API and shows a featured list alongside:</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>export default async function ProductPage(
  props: PageProps&lt;'/products/[slug]'&gt;
) {
  const featured = await getFeatured()
  const { slug } = await props.params
  const res = await fetch(\`https://next-recipe-api.vercel.dev/products/\${slug}\`)
  const product = await res.json()

  return (
    &lt;div&gt;
      &lt;FeaturedSection items={featured} /&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;\${product.price}&lt;/p&gt;
      &lt;p&gt;{product.description}&lt;/p&gt;
    &lt;/div&gt;
  )
}

async function getFeatured() {
  const res = await fetch('https://next-recipe-api.vercel.dev/products?limit=3')
  return res.json()
}</code></pre>
<p>Two <code>fetch()</code> calls block at the top level: an uncached featured-list fetch and a per-slug product fetch (which also awaits <code>params</code>). Both will surface as Instant validation errors, one at a time.</p>
<h3 id="step-1-move-the-slug-dependent-work-into-suspense">Step 1: Move the slug-dependent work into Suspense</h3>
<p>Validation surfaces the per-slug product fetch first.</p>
<p><img alt="Dev overlay insight for a blocking-route, showing the uncached data access on app/products/[slug]/page.tsx with Stream, Cache, and Block fix cards" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/instant-insight.png"/></p>
<p>Extract the slug-dependent work into a sub-component and wrap it with <code>&lt;Suspense&gt;</code>:</p>
<pre data-lang='tsx highlight={21-23} title="app/products/[slug]/page.tsx"'><code>import { Suspense } from 'react'

async function ProductInfo({ params }: { params: Promise&lt;{ slug: string }&gt; }) {
  const { slug } = await params
  const res = await fetch(\`https://next-recipe-api.vercel.dev/products/\${slug}\`)
  const product = await res.json()
  return (
    &lt;&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;\${product.price}&lt;/p&gt;
      &lt;p&gt;{product.description}&lt;/p&gt;
    &lt;/&gt;
  )
}

export default async function ProductPage(
  props: PageProps&lt;'/products/[slug]'&gt;
) {
  const featured = await getFeatured()
  return (
    &lt;div&gt;
      &lt;FeaturedSection items={featured} /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product...&lt;/p&gt;}&gt;
        &lt;ProductInfo params={props.params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Now <code>await props.params</code> and the product fetch suspend together. The product-fetch error clears, and validation moves on to the next blocker.</p>
<h3 id="step-2-cache-the-featured-fetch">Step 2: Cache the featured fetch</h3>
<p>Validation now fires on <code>getFeatured()</code>.</p>
<p><img alt="Dev overlay insight for the uncached getFeatured() fetch, with Stream, Cache, and Block fix cards" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/instant-insight-4.png"/></p>
<p>Add a <code>"use cache"</code> directive to the fetching function:</p>
<pre data-lang='tsx title="app/products/[slug]/page.tsx"'><code>async function getFeatured() {
  'use cache'
  const res = await fetch('https://next-recipe-api.vercel.dev/products?limit=3')
  return res.json()
}</code></pre>
<p>The result is cached at the fetch level. The featured list ships with the App Shell.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In serverless deployments, in-memory caching with <code>"use cache"</code> will not persist across instances. Consider using <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>"use cache: remote"</code></a> for persistent caching.</p>
</blockquote>
<p>Validation passes. Open the DevTools and try a client navigation. The featured section appears immediately, and <strong>"Loading product..."</strong> shows where the product details will stream in.</p>
<h3 id="iterate-on-loading-states">Iterate on loading states</h3>
<p>Validation passing means the navigation is instant. It does not mean the loading states are good. A <code>&lt;Suspense&gt;</code> boundary placed high in the tree (say, wrapping the whole page) might satisfy validation, but it replaces most of the page with a single fallback on every navigation.</p>
<p>The best loading states keep as much real, cached content visible as possible and only show fallbacks where data is actually in flight. A product page that keeps the header, image, and description visible with only the price and availability behind a fallback feels faster than a full-page skeleton, even at the same total load time.</p>
<p>Use the <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">DevTools</a> to see what your users see, or see the <a href="#/docs/app/guides/instant-navigation#ai-workflow">AI workflow</a> for automating the loop with an agent.</p>
<h2 id="ai-workflow">AI workflow</h2>
<p>At a high level, an agent optimizes a single navigation like this:</p>
<ul>
<li><strong>Observe</strong>: read validation insights and choose the exact navigation and UI that should appear immediately.</li>
<li><strong>Test</strong>: confirm the target UI renders normally, then write an <code>instant()</code> test and verify that it fails before changing the route.</li>
<li><strong>Fix</strong>: validation errors name a specific component and suggest a fix (<code>use cache</code> or <code>&lt;Suspense&gt;</code>). The agent applies the fix and re-runs validation.</li>
<li><strong>Verify</strong>: run the test against a production-like build and keep the passing test as a regression guard.</li>
</ul>
<p>The agent doesn't need to understand the full caching model, only to follow the insights and errors until they're gone. It does need your app-specific intent, though. Tell it what should appear immediately, what can stream in, and what must stay fresh. When a caching decision is unclear, keep the data fresh behind <code>&lt;Suspense&gt;</code> rather than guessing a cache lifetime.</p>
<p>For <a href="#/docs/app/guides/instant-navigation#iterate-on-loading-states">iterating on loading states</a>, a prompt like "maximize my content, and reduce the amount that needs to be behind a spinner" works well for pushing boundaries down.</p>
<p>Agents working on a Cache Components route typically reach for three levers:</p>
<ul>
<li><strong>Push down</strong>: extract I/O into a Suspense-wrapped child so the parent stays static and static siblings lift into the shell.</li>
<li><strong>Cache</strong>: pair <code>'use cache'</code> with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> to assign a freshness profile.</li>
<li><strong>Per-link prefetching</strong> (nav-only): when a route reads URL data (<code>searchParams</code> or <code>params</code>), opt it into <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> so the framework resolves that data at link-prefetch time. Session data from <code>cookies()</code> or <code>headers()</code> already lands in the App Shell without it.</li>
</ul>
<p>Each refactor should pair with a before/after capture to verify the change actually landed. Identical-looking captures mean the refactor didn't take effect.</p>
<p>For agents to see what their changes actually render, pair this with <a href="https://github.com/vercel-labs/agent-browser">agent-browser</a>. With React DevTools enabled it reports the component tree and which <code>&lt;Suspense&gt;</code> boundaries are still pending, so an agent can make a change, snapshot the shell, check what landed, and adjust. See <a href="#/docs/app/guides/ai-agents#runtime-visibility">Runtime visibility</a> in the AI agents guide for the setup.</p>
<p>The <a href="#/docs/app/guides/ai-agents#next-cache-components-optimizer"><code>next-cache-components-optimizer</code></a> Skill packages this loop. It confirms the target UI renders normally, writes an <code>instant()</code> test that fails before the fix, then works it to green against a production-like build and ships it as a regression guard. Use it for the initial load (hard navigation), client-side navigation (soft navigation), or both.</p>
<h2 id="opting-out">Opting out</h2>
<p>Not every layout or page can or should be instant. When the structural fix isn't worth the work, or when a route isn't a priority for instant navigation, refine validation at one of two scopes.</p>
<p>The dev overlay surfaces this as the <strong>Block</strong> fix alongside every insight:</p>
<p>Block: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#allow-blocking-route">Allow blocking route</a></p>
<pre data-lang=""><code>// page.tsx or layout.tsx
export const instant = false</code></pre>
<p>Set <code>instant = false</code> on the page or layout file. This opts the segment out of validation feedback. The segment may still navigate instantly if its structure supports it; the framework just won't surface insights for it. Navigations between sibling segments below are still validated.</p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>export const instant = false</code></pre>
<p>With <code>false</code> on <code>/dashboard/layout.tsx</code>, validation no longer flags navigations into <code>/dashboard</code> from outside; navigations between <code>/dashboard/a</code> and <code>/dashboard/b</code> are still checked.</p>
<p>Child pages are still validated by default. To opt out a child page, export <code>instant = false</code> from that page. If it is a Client Component, use a <a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant#client-component-pages">Server Component page wrapper</a>.</p>
<p>For opted-out segments, the navigation blocks on the server. If the content depends on cookies or headers but has a known cache lifetime, caching it with <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a> lets the App Shell carry it ahead of the click instead of opting out, as long as its <a href="#/docs/app/api-reference/functions/cacheLife#stale"><code>stale</code></a> time is at least 5 minutes.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> for the recommended <code>&lt;Link&gt;</code> defaults and a step-by-step adoption path</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant"><code>instant</code> API reference</a> for the full configuration</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> when parts of your route depend on URL data (<code>searchParams</code> or <code>params</code>) and should resolve before navigation</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a> for background on <code>use cache</code>, Suspense, and Partial Prerendering</li>
<li><a href="#/docs/app/getting-started/revalidating">Revalidating</a> for how to expire cached data with <code>cacheLife</code> and <code>updateTag</code></li>
</ul>
<h2 id="learn-more">Learn more</h2>
<p>Explore the full instant API, caching, and revalidation.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant</a>: Configure instant navigation validation for a route segment.</li>
<li><a href="#/docs/app/guides/testing/playwright">Playwright</a>: Learn how to set up Playwright with Next.js for End-to-End (E2E) Testing.</li>
<li><a href="#/docs/app/guides/devtools">DevTools</a>: Use Next.js DevTools to inspect diagnostics, preview loading states, and move or hide the development indicator when it covers your app.</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/getting-started/revalidating">Revalidating</a>: Learn how to revalidate cached data using time-based and on-demand strategies.</li>
<li><a href="#/docs/app/guides/prefetching">Prefetching</a>: Learn how to configure prefetching in Next.js</li>
</ul>
`
})
