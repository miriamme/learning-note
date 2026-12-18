registerDocument("/docs/app/guides/streaming", {
  ko: `<blockquote>
<p>이 앱에 AI를 추가? 요청된 모델을 사용 하 여 어떤 SDK 또는 공급자 통합 사용자 지정. 앱의 기존 공급자 통합을 유지하지 않는 사용자가 변경할 수 있습니다. 그렇지 않으면 Vercel, 경로 모델은 <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>를 통해 호출합니다. 배포의 OIDC 토큰 ( 별도의 공급자 API 키 없음)을 인증하고 SDK를 변경하지 않고도 스위치 모델 또는 구성을 지원합니다.</p>
<p>AI Gateway를 들어 <code>ai@7</code>을 설치하고 <code>provider/model</code> ID를 <code>streamText</code>로 전달합니다. AI 모델을 호출하는 방법을 참조하십시오. <a href="#/docs/app/guides/ai-models">↗ How to call AI models</a></p>
</blockquote>
<h2 id="what-is-streaming">스트리밍이란?</h2>
<p>전통적인 서버 측 렌더링에서 서버는 모든 것을 보내기 전에 전체 HTML 문서를 생성합니다. 단일 느린 데이터베이스 쿼리 또는 API 호출은 전체 페이지를 차단할 수 있습니다. chunked transfer 인코딩을 사용하여이 스트리밍 변경을 통해 응답의 부품을 전달할 수 있습니다. 브라우저는 HTML을 렌더링 시작하면서 서버는 여전히 나머지를 생성. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding">↗ chunked transfer encoding</a></p>
<p>이 페이지에 특히 영향을 미치는 페이지에 대한 빠른 정적 내용 (헤더, 탐색, 레이아웃) 느리게 동적 콘텐츠 (개인화 된 데이터, 분석, 권고). 정적 부품은 CDN에서 사전 렌더링되고 제공 될 수 있으며 즉시 그림은 서버에서 동적 부품 스트림이 준비되어 있습니다.</p>
<p>React의 서버 렌더링기는 <code>&lt;Suspense&gt;</code> 경계로 정렬된 펑크에서 HTML을 생성합니다. Next.js는 추가 구성 없이 앱 라우터에 이것을 통합합니다.</p>
<h2 id="example">예제</h2>
<p>동반자 스트리밍 데모 (<a href="https://github.com/nextjs/streaming-demo">source</a>)는 이 가이드에서 각 개념을 볼 수 있습니다. <a href="https://streaming-demo.labs.vercel.dev/">↗ streaming demo</a></p>
<ul>
<li><code>loading.tsx</code>(스크레튼)과 페이지 레벨 스트리밍은 즉시, 콘텐츠 스트림이 ~2초 후에 표시됩니다.</li>
<li>독립적으로 해결하는 <code>&lt;Suspense&gt;</code> 경계를 sibling과 함께 Granular 스트리밍</li>
<li>Hydration 비교: 단일 차단 패스 대 스스펜스 경계와 스플리스 하이드레이션</li>
<li>Route Handler의 Raw HTML 스트리밍, 초기 CSS discovery와</li>
<li>configurable <code>ReadableStream</code> API 엔드포인트는 펑크 크기와 브라우저 버퍼링 실험</li>
</ul>
<h2 id="how-the-app-router-delivers-a-page">App Router가 페이지를 제공하는 방법</h2>
<p>브라우저가 페이지를 요청할 때, 두 개의 스트림은 초기 페이지로드 중에 함께 작동:</p>
<h3 id="the-html-stream">HTML 스트림</h3>
<p>React의 서버 렌더링기는 프로그레시브 HTML 펑크를 생성합니다. 페이지의 정적 부분 (레이아웃, 탐색, 스스펜스 미백) 먼저 렌더링하고 즉시 전송됩니다. <code>&lt;Suspense&gt;</code> 경계의 콘텐츠가 준비되어 있을 때, 예를 들어, 동기화 서버 컴포넌트가 해결될 때 React는 inline <code>&lt;script&gt;</code> 태그와 함께 완료된 HTML을 스트리밍합니다. 새로운 콘텐츠로 fallback DOM 노드를 교환하고, 다른 컴포넌트의 페이로드를 운반하는 것은 React가 나중에 hydrate를 수 있습니다. 브라우저는 페이지의 JavaScript 번들을 로드하거나 하이드레이션하기 위해 기다리지 않고 즉시 스왑을 실행합니다. 이것은 사용자가 보는 것 이다: 페이지 그림은 진보적으로, 단면도에 의하여 단면도. <a href="#/docs/app/glossary#server-component">↗ Server Component</a> <a href="#/docs/app/guides/streaming#the-component-payload">↗ component payload</a></p>
<h3 id="the-component-payload">컴포넌트의 페이로드</h3>
<p>컴포넌트 페이로드는 React가 페이지의 하이드레이션와 클라이언트 측 업데이트를 처리하는 데 사용되는 컴포넌트 트리의 일련 된 표현입니다. 초기 부하에 HTML 스트림에 내장되어 있습니다 (위에 설명 된대로). 클라이언트 측 항법에서는, 성분 탑재량만 fetched (<code>rsc: 1</code> 요청 헤더에) 그리고 HTML은 전혀 전으로 옮겨집니다. React는 그 자리에서 컴포넌트 트리를 업데이트하는 데 사용됩니다. <a href="#/docs/app/glossary#hydration">↗ hydrate</a></p>
<h3 id="the-static-shell">정적 쉘</h3>
<p>모든 동기화 작업이 해결되기 전에 렌더링하는 것은 정적 쉘이라고합니다. 레이아웃, 탐색 및 <code>&lt;Suspense&gt;</code> 경계에 의해 정의 된 낙하 UI. 즉시 전송, 사용자가보고 상호 작용하는 동안 동적 콘텐츠 스트림. Cache 컴포넌트로, 정적 쉘은 빌드 시간에 미리 렌더링되고 가장자리에서 즉시 제공됩니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p><img alt="How Server Rendering with Streaming Works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<p>각 <code>&lt;Suspense&gt;</code> 경계는 독립적인 스트리밍 포인트입니다. 다른 경계선의 컴포넌트는 독립적으로 해결하고 스트림합니다. 그들은 서로를 차단하지 않습니다.</p>
<h2 id="page-level-streaming-with-loadingjs"><code>loading.js</code>과 페이지 레벨 스트리밍</h2>
<p>스트리밍을 추가하는 가장 간단한 방법은 <code>loading.js</code> 파일로 입니다. <code>page.js</code>와 Next.js를 따라 자동적으로 <code>&lt;Suspense&gt;</code> 경계에 있는 페이지 내용을 감싸고, 로딩 컴포넌트을 떨어뜨리면 됩니다.</p>
<p><img alt="loading.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/loading.tsx"'><code>export default function Loading() {
  return (
    &lt;div className="animate-pulse"&gt;
      &lt;div className="h-8 w-48 bg-gray-200 rounded mb-4" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-2/3 bg-gray-200 rounded" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/loading.js"'><code>export default function Loading() {
  return (
    &lt;div className="animate-pulse"&gt;
      &lt;div className="h-8 w-48 bg-gray-200 rounded mb-4" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-2/3 bg-gray-200 rounded" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>무대 뒤에서 <code>loading.js</code>은 <code>layout.js</code> 내부에 자리 잡고 <code>page.js</code> <code>&lt;Suspense&gt;</code> 경계에서 포장합니다.</p>
<p><img alt="loading.js overview" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-overview.png"/></p>
<p>다음과 같이</p>
<ul>
<li>레이아웃은 정적 쉘의 일부로 즉시 렌더링됩니다.</li>
<li>적재 골격은 Suspense fallback로 즉시 표시됩니다.</li>
<li>페이지 컴포넌트가 로딩 완료되면 HTML은 골격을 대체합니다.</li>
</ul>
<p><code>loading.js</code>은 페이지의 데이터가 해결될 때까지 아무 의미도 없을 때 유용합니다. 페이지가 데이터를 시작하기 전에 모든 것을 렌더링할 수 있기 때문에 전체 페이지 스켈레톤은 합리적인 내리는 것입니다.</p>
<p>자세한 내용은 <code>loading.js</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js API reference</a></p>
<h2 id="granular-streaming-with-suspense"><code>&lt;Suspense&gt;</code>과의 과립 스트리밍</h2>
<p><code>&lt;Suspense&gt;</code>은 독립적으로 페이지 스트림의 부품을 정확하게 제어 할 수 있습니다. 전체 페이지 스켈레톤 대신 특정 섹션으로 떨어지게 밀어 할 수 있으므로 정적 쉘은 더 많은 실제 콘텐츠를 포함합니다.</p>
<h3 id="choosing-a-fallback">가을을 선택</h3>
<p><code>&lt;Suspense&gt;</code> 경계를 추가하면 React가 해당 콘텐츠를 준비하지 않는 동안 해당 미백을 표시할 수 있다는 것을 인정합니다. 표시할 수 있는 낙하를 선택하면 필요한 것이 예상되지 않습니다.</p>
<p>표시된 내용에 대해서는, 최종 레이아웃과 일치하는 로딩 메시지 또는 골격을 가진 명시된 <code>fallback</code>을 제공합니다. <code>fallback</code> 또는 설정 <code>fallback={null}</code>는 해당 지역이 빈번하게 나타날 때 콘텐츠가 나타나면 레이아웃이 발생할 수 있습니다. <a href="#/docs/app/guides/streaming#cls-cumulative-layout-shift">↗ layout shifts</a></p>
<p>아무것도 의도하지 않는 것을 보여주는 <code>fallback={null}</code>를 사용하십시오. 분석, 숨겨진 입력, 또는 메타데이터 마커와 같은 비방문적인 작업을 할 수 있습니다. 선택적 장식 표시기는 주변 UI가 사용 가능한 경우 빈 fallback을 사용할 수 있으며 어떤 공간도 표시기 요구 사항도 예약 할 수 있습니다.</p>
<p>문서 몸의 경계를 들어, 빈 fallback은 빈 초기 로딩 상태를 수용한다는 것을 의미합니다. 전체 문서가 동적 뷰포트와 같은 요청 시간 데이터를 기다릴 때만 사용하며, 그 지연은 허용됩니다. 자주적으로 적재할 수 있는 내용을 위해, 주위 포탄을 가시하고 그것의 자신의 fallback를 적재 지역을 줍니다. <a href="#/docs/app/api-reference/functions/generate-viewport#with-cache-components">↗ dynamic viewport</a></p>
<h3 id="debug-layout-shifts">디버그 레이아웃 교대</h3>
<p>레이아웃 이동을 사용하여 Chrome 성능에서 이동하고 언제 볼 수 있습니다. React 트리에서 내리는 것을 알아야 할 경우, <code>agent-browser</code>과 Suspense 경계를 나열합니다. <a href="https://developer.chrome.com/docs/devtools/performance/reference#layout-shifts">↗ Layout shifts track in Chrome Performance</a> <a href="#/docs/app/guides/ai-agents/react-introspection#list-suspense-boundaries">↗ list the Suspense boundaries with agent-browser</a></p>
<h3 id="when-a-fallback-shows-around-static-content">fallback가 정적 내용의 주위에 보여줍니다 때</h3>
<p><code>&lt;Suspense&gt;</code> 경계에 완전히 정적 내용은 일반적으로 첫 번째 페인트의 일부이며, fallback은 렌더링되지 않습니다. HTML의 많은 페이지를 통해 React는 대신 해당 문서에서 해당 폴더의 내용을 렌더링하고, HTML의 모든 것 전에 페인트하는 것이 뭔가가 도착합니다. Prerendered 페이지는 같은 방식으로 동작하므로 HTML이 동일한 렌더링기에 의해 생성되기 때문입니다.</p>
<p>브라우저가 수신되기 전에 브라우저 페인트가 표시되고 내용을 파싱하면 느린 연결이나 느린 장치에서 더 가능성이 더 높습니다. 그 경우, 방문자는 HTML의 나머지는 길에 경계를 위해 설계 한로드 상태를 볼 수 있습니다. React는 같은 시간을 들여다 보게 되는 내용을 다시 붙듭니다. 그것은 300ms마다 한 번에 콘텐츠를 공개하므로, 적어도 그 긴 화면에 떨어지는 유지. <a href="https://react.dev/reference/react/Suspense#caveats">↗ are revealed together</a></p>
<p>직접 방문의 HTML 만이 방법을 행동합니다. 클라이언트 측 탐색은 컴포넌트의 페이로드에서 렌더링되므로 경계 내부의 정적 내용이 떨어지지 않고 나타납니다. <a href="#/docs/app/guides/streaming#the-component-payload">↗ component payload</a></p>
<p>정적 콘텐츠의 경계를 확인하려면 브라우저의 개발자 도구에서 네트워크를 떼어 놓고 페이지를 다시로드하십시오. boundary의 fallback 쇼가 있다면 React는 나중에 문서에 내용을 배치합니다. 첫 번째 페인트에있을 수있는 콘텐츠를 배치하는 <a href="#/docs/app/guides/streaming#lcp-largest-contentful-paint">LCP</a>를 참조하십시오.</p>
<h3 id="parallel-streaming-with-sibling-boundaries">sibling boundaries와 병렬 스트리밍</h3>
<p>여러 컴포넌트가 동기화 작업을 수행 할 때 (데이터를 읽는 데이터), 데이터베이스에서 각 것을 감싸는 <code>&lt;Suspense&gt;</code> 경계. 각 경계는 독립적으로 그것의 동기화 작업 완료, 어떤 순서에서 일어나는, 차단 없이 서로:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { Revenue } from './revenue'
import { RecentOrders } from './recent-orders'
import { Recommendations } from './recommendations'

export default function Dashboard() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;div className="grid grid-cols-2 gap-4"&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading revenue...&lt;/p&gt;}&gt;
          &lt;Revenue /&gt;
        &lt;/Suspense&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading orders...&lt;/p&gt;}&gt;
          &lt;RecentOrders /&gt;
        &lt;/Suspense&gt;
      &lt;/div&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { Revenue } from './revenue'
import { RecentOrders } from './recent-orders'
import { Recommendations } from './recommendations'

export default function Dashboard() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;div className="grid grid-cols-2 gap-4"&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading revenue...&lt;/p&gt;}&gt;
          &lt;Revenue /&gt;
        &lt;/Suspense&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading orders...&lt;/p&gt;}&gt;
          &lt;RecentOrders /&gt;
        &lt;/Suspense&gt;
      &lt;/div&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이 예에서 <code>Revenue</code>이 200ms, <code>RecentOrders</code>에서 1s, <code>Recommendations</code>에서 3s로 해결하면 사용자는 데이터가 준비되기 때문에 각 섹션이 곧 나타납니다.</p>
<h3 id="nested-boundaries-for-progressive-detail">고급스러운 세부 사항들</h3>
<p><code>&lt;Suspense&gt;</code> 경계선을 묶을 수 있습니다. 레이어 로딩 경험을 만들 수 있습니다. 예를 들어, 제품 페이지는 바로 헤더를 스트리밍 할 수 있으며, 다음 제품 세부 정보 및 리뷰는 다음과 같습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { ProductDetails } from './product-details'
import { Reviews } from './reviews'

export async function generateStaticParams() {
  const products = await getTopProducts()
  return products.map((product) =&gt; ({ id: product.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product details...&lt;/p&gt;}&gt;
        &lt;ProductDetails id={id} /&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading reviews...&lt;/p&gt;}&gt;
          &lt;Reviews productId={id} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>import { Suspense } from 'react'
import { ProductDetails } from './product-details'
import { Reviews } from './reviews'

export async function generateStaticParams() {
  const products = await getTopProducts()
  return products.map((product) =&gt; ({ id: product.id }))
}

export default async function ProductPage({ params }) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product details...&lt;/p&gt;}&gt;
        &lt;ProductDetails id={id} /&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading reviews...&lt;/p&gt;}&gt;
          &lt;Reviews productId={id} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>ProductDetails</code>이 해결 될 때까지 외부 경계는 "로드 제품 세부 ..."를 보여줍니다. 일단 그것이되면, 내부 경계가 <code>Reviews</code>가 해결 될 때까지 "로드 리뷰 ..."를 보여주는 것으로 보입니다. 이것은 진보적 인 계시를 만듭니다.</p>
<h3 id="push-dynamic-access-down">푸시 동적 액세스 다운</h3>
<p>스트림을 즉시 최소화하는 열쇠는 실제로 필요로 하는 컴포넌트에 동적 데이터 액세스를 방어하는 것입니다. 이 적용은 <code>params</code>, <code>searchParams</code>, 쿠키(), 헤더(), 데이터 fetches에 적용됩니다. 레이아웃 또는 페이지의 상단에 이러한 모든 것을 기다리고 있다면, 그 점 아래의 모든 동적이되고 정적 쉘의 일부로 미리 렌더링 될 수 없습니다.</p>
<p>대신, 약속을 내려 전달하고 컴포넌트를 해결 <code>&lt;Suspense&gt;</code> 경계에:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'
import { Nav } from './nav'
import { UserMenu } from './user-menu'
import { cookies } from 'next/headers'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = cookies() // Start the work, but don't await

  return (
    &lt;div&gt;
      &lt;Nav&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading user...&lt;/p&gt;}&gt;
          &lt;UserMenu cookiePromise={cookieStore} /&gt;
        &lt;/Suspense&gt;
      &lt;/Nav&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { Suspense } from 'react'
import { Nav } from './nav'
import { UserMenu } from './user-menu'
import { cookies } from 'next/headers'

export default function DashboardLayout({ children }) {
  const cookieStore = cookies() // Start the work, but don't await

  return (
    &lt;div&gt;
      &lt;Nav&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading user...&lt;/p&gt;}&gt;
          &lt;UserMenu cookiePromise={cookieStore} /&gt;
        &lt;/Suspense&gt;
      &lt;/Nav&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>이 예에서 <code>&lt;Nav&gt;</code> 및 <code>{children}</code>는 레이아웃이 기다리고 있기 때문에 정적 쉘의 일부로 렌더링합니다. 쿠키가 약속을 해결하면 <code>&lt;UserMenu&gt;</code>의 중단 만. 레이아웃이 대신 <code>await cookies()</code>라고하면 전체 레이아웃과 모든 children은 사전 렌더링에서 차단됩니다.</p>
<p>동일한 원리는 <code>params</code> 및 <code>searchParams</code>에 적용합니다. 페이지 수준에서 파괴하는 것보다, 값을 필요로하는 컴포넌트에 대한 약속을 전달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[category]/page.tsx"'><code>import { Suspense } from 'react'
import { Hero } from './hero'
import { ProductGrid } from './product-grid'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) =&gt; ({ category: c.slug }))
}

export default function ShopPage({
  params,
}: {
  params: Promise&lt;{ category: string }&gt;
}) {
  return (
    &lt;div&gt;
      &lt;Hero /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
        &lt;ProductGrid paramsPromise={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[category]/page.js"'><code>import { Suspense } from 'react'
import { Hero } from './hero'
import { ProductGrid } from './product-grid'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) =&gt; ({ category: c.slug }))
}

export default function ShopPage({ params }) {
  return (
    &lt;div&gt;
      &lt;Hero /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
        &lt;ProductGrid paramsPromise={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>&lt;Hero /&gt;</code> 페인트는 정적 쉘의 일부로. <code>&lt;ProductGrid&gt;</code>는 <code>params</code>가 범주를 필요로 할 때, 경계 내에서만 중단합니다.</p>
<p><code>.then()</code>과 약속 인라인을 풀 수 있으므로 children 컴포넌트는 약속 대신 일반 값을받습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[category]/page.tsx"'><code>&lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
  {params.then(({ category }) =&gt; (
    &lt;ProductGrid category={category} /&gt;
  ))}
&lt;/Suspense&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[category]/page.js"'><code>&lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
  {params.then(({ category }) =&gt; (
    &lt;ProductGrid category={category} /&gt;
  ))}
&lt;/Suspense&gt;</code></pre>
<p><code>ProductGrid</code>을 단순하게 유지 (<code>string</code>가 걸립니다), <code>Promise</code>가 아닌 여전히 스스펜스 경계 내부에 <code>params</code> 액세스를 멸종하는 동안.</p>
<h3 id="when-to-use-loadingjs-vs-suspense"><code>loading.js</code> vs <code>&lt;Suspense&gt;</code>를 사용할 때</h3>
<table>
<thead>
<tr>
<th></th>
<th><code>loading.js</code></th>
<th><code>&lt;Suspense&gt;</code></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Scope</strong></td>
<td>전체 페이지</td>
<td>모든 컴포넌트</td>
</tr>
<tr>
<td><strong>Setup</strong></td>
<td>파일에 드롭</td>
<td>명시적으로 Wrap 컴포넌트</td>
</tr>
<tr>
<td><strong>Navigation</strong></td>
<td>즉시 fallback로 Prefetched</td>
<td>기본적으로 prefetched</td>
</tr>
<tr>
<td>가장 잘</td>
<td>데이터 없이 렌더링하지 않는 페이지</td>
<td>과립 제어를위한 대부분의 페이지</td>
</tr>
</tbody></table>
<p>Prefer 명시 <code>&lt;Suspense&gt;</code> 경계는 동적 접근에 가깝습니다. 사전 렌더링자가 동적 작업을 직면 할 때 가장 가까운 스스펜스 경계를 찾는 나무를 걸어. 발견되지 않은 경우, 빌드는 차단 경로 오류로 실패합니다. 나무에서 <code>loading.js</code> 높은 유효 경계이므로 프레임워크가 발견하고 중지하지만 이제 전체 페이지는 스트리밍을 대신 전체 페이지 골격으로 돌아갑니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">↗ blocking route error</a></p>
<h3 id="error-handling-mid-stream">중류를 처리하는 오류</h3>
<p>컴포넌트가 스트리밍이 시작된 후 오류를 발생하면 가장 가까운 <a href="#/docs/app/api-reference/file-conventions/error">error.js</a> 경계가 잡고 실패한 컴포넌트의 장소에 오류 UI를 렌더링합니다. 페이지의 나머지는 intact, 오류가 대체되는 섹션 만 남아 있습니다.</p>
<p>HTTP 상태 코드 (<code>200 OK</code>)는 이미 첫 번째 펑크로 보내졌기 때문에 <code>4xx</code> 또는 <code>5xx</code>로 변경 될 수 없습니다. 오류는 스트림 HTML 내에서 완전히 처리됩니다. 이 제약에 대한 HTTP 계약을 참조하십시오. <a href="#/docs/app/guides/streaming#the-http-contract">↗ HTTP 컨트랙트</a></p>
<h2 id="streaming-data-to-the-client">클라이언트에 스트리밍 데이터</h2>
<p><a href="#/docs/app/glossary#server-component">Server Component</a>에서 fetch를 시작하고 클라이언트 컴포넌트에 대한 제안으로 해결되지 않는 약속을 전달할 수 있습니다. 약속은 많은 층을 통해 필요하다면 통과될 수 있습니다. React의 <a href="https://react.dev/reference/react/use">use</a> API를 호출하는 컴포넌트만 값이 <code>&lt;Suspense&gt;</code> 경계를 읽어야 합니다. <a href="#/docs/app/glossary#client-component">↗ Client Component</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { StatsChart } from './stats-chart'

type Stats = { revenue: number; orders: number }

async function getStats(): Promise&lt;Stats&gt; {
  const res = await fetch('https://api.example.com/stats')
  return res.json()
}

export default function Dashboard() {
  // Start the fetch during server render, don't await it
  const statsPromise = getStats()

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading chart...&lt;/p&gt;}&gt;
      &lt;StatsChart dataPromise={statsPromise} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/dashboard/stats-chart.tsx"'><code>'use client'

import { use } from 'react'

type Stats = { revenue: number; orders: number }

export function StatsChart({ dataPromise }: { dataPromise: Promise&lt;Stats&gt; }) {
  const stats = use(dataPromise)

  return &lt;div&gt;{/* render chart with stats */}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { StatsChart } from './stats-chart'

async function getStats() {
  const res = await fetch('https://api.example.com/stats')
  return res.json()
}

export default function Dashboard() {
  // Start the fetch during server render, don't await it
  const statsPromise = getStats()

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading chart...&lt;/p&gt;}&gt;
      &lt;StatsChart dataPromise={statsPromise} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/dashboard/stats-chart.js"'><code>'use client'

import { use } from 'react'

export function StatsChart({ dataPromise }) {
  const stats = use(dataPromise)

  return &lt;div&gt;{/* render chart with stats */}&lt;/div&gt;
}</code></pre>
<p>의 붓기는 정적 쉘으로 즉시 전송됩니다. 약속이 해결되면 React는 완료된 HTML을 페이지에 스트림합니다.</p>
<h3 id="sharing-a-promise-across-the-tree">나무의 약속을 공유</h3>
<p>여러 컴포넌트가 동일한 데이터를 필요로 할 때, 한 번 fetch를 시작하고 컨텍스트 공급자를 통해 약속을 통과하면 하위 트리에 어떤 컴포넌트가 <code>use()</code>로 해결할 수 있습니다.</p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { getUser } from '@/lib/data'
// Stores the promise in React context for the subtree
import { UserProvider } from './user-provider'

export default function Layout({ children }: { children: React.ReactNode }) {
  const userPromise = getUser()

  return &lt;UserProvider userPromise={userPromise}&gt;{children}&lt;/UserProvider&gt;
}</code></pre>
<p>완전한 패턴을 위한 Context Provider 내의 React의 <code>use</code>를 사용하세요. <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">↗ Context Provider 내에서 React의 사용 사용</a></p>
<h2 id="streaming-in-route-handlers">Route Handlers에서 스트리밍</h2>
<p>React와 Suspense에서 UI를 스트림하는 패턴. React 렌더링 밖에서, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>는 Web Streams API를 사용하여 원시 응답을 스트리밍할 수 있습니다. 이것은 Server-Sent 이벤트, 대형 파일 생성 또는 데이터가 진보적으로 도착하려면 어떤 응답에 유용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/stream/route.ts"'><code>export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i &lt; 10; i++) {
        controller.enqueue(encoder.encode(\`Chunk \${i + 1}\\n\`))
        await new Promise((resolve) =&gt; setTimeout(resolve, 200))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/stream/route.js"'><code>export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i &lt; 10; i++) {
        controller.enqueue(encoder.encode(\`Chunk \${i + 1}\\n\`))
        await new Promise((resolve) =&gt; setTimeout(resolve, 200))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}</code></pre>
<p>브라우저 또는 <code>curl</code>로 직접이 루트를 방문하여 펑크가 한 번에 도착합니다.</p>
<pre data-lang="bash"><code>curl http://localhost:3000/api/stream</code></pre>
<p>메모리에 완전히로드하지 않고도 파일을 스트리밍 할 수 있습니다. <code>FileHandle.readableWebStream()</code>을 사용하여 파일을 직접 웹 <code>ReadableStream</code>를 얻을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/download/route.ts"'><code>import { open } from 'node:fs/promises'

export async function GET() {
  const file = await open('/path/to/large-file.csv')

  return new Response(file.readableWebStream(), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="data.csv"',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/download/route.js"'><code>import { open } from 'node:fs/promises'

export async function GET() {
  const file = await open('/path/to/large-file.csv')

  return new Response(file.readableWebStream(), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="data.csv"',
    },
  })
}</code></pre>
<p>스트리밍 엔드포인트를 구축하는 방법에 대한 자세한 내용은 Route Handler API 참조를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route">↗ Route Handler API reference</a></p>
<p>언어 모델에서 텍스트를 스트림하는 예시에는 AI 모델을 호출하는 방법을 참조하십시오. <a href="#/docs/app/guides/ai-models">↗ How to call AI models</a></p>
<h2 id="streaming-and-web-vitals">스트리밍 및 웹 비틀</h2>
<p><a href="https://web.dev/articles/vitals">Web Vitals</a>는 사용자 경험을 측정하는 메트릭 Google 용도입니다. 직접 스트리밍은 그들 중 몇 가지 영향을 미칩니다.</p>
<h3 id="ttfb-and-fcp">TTFB와 FCP</h3>
<p>스트리밍 없이 서버는 모든 HTML을 전송하기 전에 모든 데이터를 기다립니다. 그래서 TTFB는 가장 느린 쿼리를 동일합니다. 스트리밍으로, 서버는 static shell을 곧 준비합니다. TTFB는 시간에 당신의 배치 및 fallbacks를 렌더링하는 데 걸리는. 브라우저는 정적 쉘을 즉시 페인트하므로 FCP는 데이터 fetching 시간에서 분리됩니다.</p>
<h3 id="lcp-largest-contentful-paint">LCP (대량 Contentful Paint)</h3>
<p>LCP 요소 ( 영웅 이미지, 주요 제목, 제품 사진)가 스스펜스 경계 안에 있으면 경계가 멈춰서 페인트가 될 수 없습니다. 그 요소는 서버가 초기 서버 응답 시간에하지 않고 렌더링하는 일에 따라 달라집니다. React는 클라이언트에서 이렇게 비용을 책정하기 때문에, 바인딩의 HTML과 콘텐츠가 한 번만 스크립트가 실행될 수 있기 때문에 React는 작은 인라인 스크립트를 스트리밍합니다.</p>
<p>Data fetching은 LCP 요소의 경계 지연이 아니라는 것입니다. HTML의 많은 페이지에, fallback은 정적 내용의 주위에 표시 할 수 있습니다. React docs에서 Suspense 경계를 활성화하는 것을보십시오. <a href="#/docs/app/guides/streaming#when-a-fallback-shows-around-static-content">↗ show around static content</a> <a href="https://react.dev/reference/react/Suspense#what-activates-a-suspense-boundary">↗ what activates a Suspense boundary</a></p>
<blockquote>
<p>알아 두기</p>
<p>엄지의 규칙으로, Suspense 경계가 있는 경우, React는 그것을 사용할 수 있습니다. 느린 네트워크 또는 바쁜 CPU의 밑에, concurrent 연출은 당신이 그것을 예상하지 않은 때 그것으로 돌아갈 수 있습니다. 경계를 추가하는 것은 허용하는 것을 의미, 그래서 당신이 필요로하지 않는 하나를 추가하지 않습니다.</p>
</blockquote>
<p>LCP를 빨리 지키는:</p>
<ul>
<li>LCP 요소를 외부 또는 위 Suspense 경계를 유지하십시오 그래서 그들은 정적 포탄의 일부로 렌더링합니다.</li>
<li>브라우저가 <code>&lt;img&gt;</code> 요소를 발견하기 전에 로드하기 시작할 필요가 알려진 LCP 이미지에 대한 다음 / 이미지에 대한 사전 로드 버퍼를 사용합니다. 사전 로드, eager 로딩, 그리고 우선 순위를 선택할 이미지 로딩 지침을 참조하십시오. 이미지가 흠뻑 빠질 때, 페인트가 아닌, 사전 로드 제어. 경계 안에 이미지는 여전히 스왑을 기다립니다. <a href="#/docs/app/api-reference/components/image#preload">↗ preload</a> <a href="#/docs/app/api-reference/components/image#preload">↗ Image loading guidance</a></li>
<li>비 이미지 LCP 요소 (텍스트, 헤드)를 위해, Suspense 경계 밖에서 렌더링합니다.</li>
</ul>
<h3 id="cls-cumulative-layout-shift">CLS (Cumulative Layout Shift)</h3>
<p>Suspense fallback이 해결된 내용에 의해 대체될 때, 브라우저는 페이지를 썰물합니다. fallback 및 해결된 내용이 다른 크기인 경우에, 주변 배치 이동. CLS를 극소화하기 위하여:</p>
<ul>
<li>디자인 골격은 그들이 대표하는 내용의 차원과 일치하는 가을을 떨어뜨립니다. 최종 카드 격자로 동일한 고도와 폭을 가진 골격은 교대를 막습니다.</li>
<li>Suspense 경계의 주위에 고정 또는 최소 높이 컨테이너를 사용하여, 공간은 내용이 도착하기 전에 예약됩니다.</li>
</ul>
<h3 id="inp-interaction-to-next-paint">INP (다음 페인트로 상호 작용)</h3>
<p>스트리밍은 선택적 하이드레이션가 가능합니다: React는 사용자가 상호 작용하는 것을 피하기 전에, 그들이 스트림으로 독립적으로 구성하는 컴포넌트를 hydrates로 움직입니다. 각 <code>&lt;Suspense&gt;</code> 경계는 하이드레이션 단위입니다. 그 외에 React는 한 블록 패스에 전체 페이지를 물어냅니다. 그(것)들을 통해 하이드레이션는 브라우저에 수율이 작아서 주요 실 응답을 유지한다. 동반자 데모는 Suspense 경계를 사용하여 분할 하이드레이션 패스를 비교할 수 있습니다. <a href="https://react.dev/reference/react-dom/client/hydrateRoot">↗ selective hydration</a> <a href="https://streaming-demo.labs.vercel.dev/hydration-single">↗ companion demo</a> <a href="https://streaming-demo.labs.vercel.dev/hydration-split">↗ split hydration</a></p>
<h3 id="early-resource-discovery">초기 리소스 발견</h3>
<p>정적 쉘은 <code>&lt;link&gt;</code>과 <code>&lt;script&gt;</code> 태그를 매우 먼저 HTML 펑크에 포함합니다. 브라우저는 CSS, JavaScript, 글꼴을 즉시 태칭하고 시작하며 서버는 여전히 콘텐츠를 생성하는 동안. 서버가 그 후에도 시간이 오히려 생각되는 동안 자원은 fetched.</p>
<p>위의 대시보드 예에서 <code>&lt;h1&gt;</code>는 쉘 (LCP에 대한 좋은)에서 렌더링되며, 각 데이터 섹션은 자체 스스펜스 경계 (하이드레이션가 나타날 때 INP에 대한 좋은)과 스켈레톤 미들리 예비 공간 (CLS에 대한 좋은)을 독립적으로 스트리밍합니다. <a href="#/docs/app/guides/streaming#parallel-streaming-with-sibling-boundaries">↗ dashboard example</a></p>
<h2 id="the-http-contract">HTTP 컨트랙트</h2>
<p>일단 스트리밍이 시작되면 HTTP 응답 헤더 (상태 코드를 포함) 이미 클라이언트로 전송되었습니다. 스트리밍 시작 후 상태 코드 또는 헤더를 변경할 수 없습니다. 이 섹션의 모든 것은이 기본 제약에서 흐릅니다.</p>
<h3 id="status-codes">Status codes</h3>
<p><code>&lt;Suspense&gt;</code>의 fallback 렌더링 또는 컴포넌트 suspends가되면 서버는 HTML 스트림을 전송하기 위해 <code>200 OK</code>에 투입해야 합니다. <a href="#/docs/app/api-reference/functions/not-found">notFound()</a>가 중류를 불면 Next.js가 <code>404</code>에 상태를 다시 이동하고 변경할 수 없습니다. 대신 <code>&lt;meta name="robots" content="noindex"&gt;</code>를 스트림 HTML로 주사하여 검색 엔진이 페이지를 색인하지 않도록합니다. 마찬가지로 <a href="#/docs/app/api-reference/functions/redirect">redirect()</a> 중간 스트림은 HTTP 리디렉션 헤더보다는 클라이언트 측 리디렉션이됩니다.</p>
<h3 id="when-does-streaming-start">스트리밍 시작은 언제?</h3>
<p>응답 바디는 스스펜스 미백 렌더링 (예를 들어, <code>loading.tsx</code>) 또는 <code>&lt;Suspense&gt;</code> 경계 아래 컴포넌트 suspends 때 스트리밍을 시작합니다. <code>404</code>를 반환하려면, 경계 전에 <code>notFound()</code>를 배치하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/post/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { PostContent } from './post-content'

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function PostPage({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const exists = await checkSlugExists(slug) // Fast existence check
  if (!exists) notFound() // Returns a 404 before streaming starts

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
      &lt;PostContent slug={slug} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/post/[slug]/page.js"'><code>import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { PostContent } from './post-content'

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const exists = await checkSlugExists(slug) // Fast existence check
  if (!exists) notFound() // Returns a 404 before streaming starts

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
      &lt;PostContent slug={slug} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Cache 컴포넌트로 Next.js는 CSS, 글꼴 및 이미지를 사전 로드하는 사전 렌더링 된 쉘 및 헤더를 보내 요청 시간 체크가 실행되는 동안. 이것은 쉘이 눈에 보이는 UI나 경로 세트 <code>instant = false</code>가 없을 때 <code>200</code> 응답을 시작합니다. <code>notFound()</code>는 아직 확고한 UI를 렌더링하고 <code>noindex</code>를 추가합니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>요청 시간 <code>404</code>을 반환하려면, 페이지 렌더링 전에 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>를 사용합니다. 프록시는 렌더링 시작 전에 리디렉션, 리디렉션 또는 응답을 반환 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/redirects">next.config.js</a>에서 설정된 리디렉션은 페이지 렌더링 전에 실행됩니다.</p>
</blockquote>
<h3 id="bots-and-crawlers">Bots와 크롤러</h3>
<p>HTML 제한 봇과 크롤러는 초기 HTML의 <code>&lt;head&gt;</code>에서 사용할 수 메타 데이터가 필요합니다. Next.js는 사용자 에이전트에 의해 감지하고 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>에 대한 대기를 기다리는 페이지 콘텐츠를 스트리밍하기 전에 해결합니다. 전체 브라우저 및 DOM-capable 크롤러는 페이지 내용과 함께 스트리밍 메타데이터를 수신할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">↗ streaming metadata</a></p>
<p>봇이 <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots">htmlLimitedBots</a> 구성 옵션으로 Metadata를 차단할 수 있도록 사용자 정의할 수 있습니다. 자세한 내용은 <code>loading.js</code> SEO 섹션을 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading#seo">↗ loading.js SEO section</a></p>
<h4 id="cache-components">캐시 컴포넌트</h4>
<p>Cache 컴포넌트, 방문자 및 DOM-capable 크롤러는 즉시 사전 렌더링 된 쉘을 수신하고, 동적 콘텐츠 스트림을 해결합니다. HTML-limited bots는 사전 렌더링 된 쉘을 건너 뛸 수 있으므로 metadata가 <code>&lt;head&gt;</code>에 배치 될 수 있습니다. metadata가 해결되면 나머지 페이지 내용이 여전히 스트림 할 수 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>사전 렌더링된 쉘이 입력에 따라 달라집니다. 즉, 요청시 환경에 도달하지 않는 빌드 타임 데이터 또는 값과 같은 사전 렌더링이 존재합니다. 방문자와 DOM 캡블 크롤러는 코드를 재 실행하지 않고 쉘을받습니다. 그러나 HTML 제한 봇 렌더링이 동적으로, 그래서 사람이 크롤러를 렌더링하지 못하는 페이지를. 어떤 자료든지에 포탄 relies를 요청에 유효합니다 있는지 확인하십시오.</p>
<h2 id="what-can-affect-streaming">스트리밍에 영향을 줄 수 있는 것</h2>
<p>서버와 클라이언트 사이의 모든 층은 응답을 버퍼링하는 이점을 줄일 수 있습니다. HTML은 서버에서 완전히 생성될 수 있지만 프록시, CDN 또는 클라이언트 자체가 렌더링하기 전에 모든 펑크를 수집하는 경우 사용자는 진보적 인 렌더링 대신 단일 지연 된 응답을 볼 수 있습니다.</p>
<h3 id="reverse-proxies">역 프록시</h3>
<p>Nginx 및 유사한 역 프록시 버퍼 응답 기본적으로. <code>X-Accel-Buffering</code> 헤더를 <code>no</code>로 설정하여 버퍼링을 비활성화:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async headers() {
    return [
      {
        source: '/:path*{/}?',
        headers: [
          {
            key: 'X-Accel-Buffering',
            value: 'no',
          },
        ],
      },
    ]
  },
}</code></pre>
<h3 id="cdns">CDNs</h3>
<p>Content Delivery Networks는 클라이언트에게 전달하기 전에 전체 응답을 버퍼 할 수 있습니다. 스트리밍 지원을위한 CDN 제공 업체의 문서를 확인하십시오. 일부 특정 구성 또는 계획 계층은 chunked 응답을 통과해야 합니다.</p>
<h3 id="serverless-platforms">Serverless 플랫폼</h3>
<p>모든 서버가 없는 환경 지원 스트리밍이 아닙니다. AWS Lambda는 예를 들어, 응답 스트리밍 모드가 명시적으로 활성화되어 있어야 합니다(기본값이 아닙니다). Vercel은 기본적으로 스트리밍을 지원합니다. <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html">↗ response streaming mode</a></p>
<h3 id="compression">압축</h3>
<p>Gzip 및 Brotli 압축은 내부적으로 플러싱하기 전에 펑크를 버퍼 할 수 있으므로 압축 알고리즘이 효율적으로 압축 할 수 있습니다. 이것은 첫 눈에 보이는 펑크에 대기 시간을 추가 할 수 있습니다. 스트리밍 지연을 알면 압축 층이 충분히 플러싱되는지 확인하십시오.</p>
<h3 id="clients">클라이언트</h3>
<p>버퍼링은 클라이언트에서 발생합니다. <a href="https://bugs.webkit.org/show_bug.cgi?id=252413">Safari/WebKit</a> 버퍼 스트리밍 응답은 1024 바이트까지 수신되어 있으므로 매우 작은 응답은 진보적으로 한 번에 페인트합니다. Real 애플리케이션은 쉽게 이 임계값 (레이아웃, 스타일, 스크립트)를 초과하므로 최소한의 데모 또는 작은 루트 핸들러 응답에 영향을 미칩니다.</p>
<p><code>curl</code>과 같은 명령줄 도구도 기본적으로 버퍼합니다. <code>-N</code> 플래그는 출력 버퍼링을 비활성화하지만 <code>curl</code>은 여전히 새로운 라인 문자에 의존하여 터미널에 플러시 라인에 의존합니다. 새로운 라인없이 펑크를 보낼 스트림은 <code>-N</code>로도 묶을 수 있습니다.</p>
<h3 id="verifying-that-streaming-works">스트리밍 작업 검증</h3>
<p>이 섹션은 HTTP 응답을 확인하는 것은 실제로 인프라를 통해 펑크에 도착합니다. 의미있는 로드 상태를 설계하고 Suspense 경계를 효과적으로 배치하는 데 대한 지침은 <code>&lt;Suspense&gt;</code> 및 Cache 컴포넌트 가이드와 함께 Granular 스트리밍을 참조하십시오. <a href="#/docs/app/guides/streaming#granular-streaming-with-suspense">↗ &lt;Suspense&gt;과 함께 과립 스트리밍</a> <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>네트워크 탭을 확인. Chrome DevTools에서 문서 요청을 선택하고 "Timing" 내역을 살펴보십시오. "Content Download" 단계는 초기 "Time to First Byte"로 응답이 한 번에 도착하는 것보다 오히려 스트리밍을 확인합니다.</p>
<p>스크램핑을 관찰합니다. 서버가 보내는 것을 정확히 보시려면 스트림으로 응답을 읽는 작은 스크립트를 사용합니다. 컬이 자체 버퍼링 동작을 가지고 있기 때문에, 시간 스크램핑을 관찰하기 위해 컬보다 더 신뢰할 수 있습니다.</p>
<pre data-lang='js title="stream-observer.mjs"'><code>const res = await fetch(
  'https://streaming-demo.labs.vercel.dev/suspense-demo',
  {
    headers: { 'Accept-Encoding': 'identity' },
  }
)

const reader = res.body.getReader()
const decoder = new TextDecoder()
let i = 0
const start = Date.now()

while (true) {
  const { done, value } = await reader.read()
  if (done) break
  console.log(\`\\nchunk \${i++} (+\${Date.now() - start}ms)\\n\`)
  console.log(decoder.decode(value))
}</code></pre>
<p><code>node stream-observer.mjs</code>과 함께 실행. 두 개의 sibling Suspense 경계가있는 페이지를 위해 (동의 데모의 스펜 센스 페이지와 같은), 당신은 다음과 같은 출력을 볼 수 있습니다: <a href="https://streaming-demo.labs.vercel.dev/suspense-demo">↗ companion demo's Suspense page</a></p>
<pre data-lang='text title="Terminal"'><code>chunk 0 (+0ms)    # Static shell: &lt;head&gt;, CSS, nav, fallback skeletons,
                  # &lt;template id="B:0"&gt; and &lt;template id="B:1"&gt; placeholders,
                  # bootstrap scripts
chunk 1 (+170ms)  # Component payload (self.__next_f.push) for hydration
chunk 2 (+1000ms) # Weather widget: payload + &lt;div hidden id="S:0"&gt; (swaps B:0)
chunk 3 (+3000ms) # Analytics dashboard: payload + &lt;div hidden id="S:1"&gt; (swaps B:1)</code></pre>
<p><code>&lt;template id="B:0"&gt;</code> 마커는 스스펜스 미들백 위너입니다. 경계가 해결되면, React는 완료된 HTML과 페이지를 교환하는 스크립트를 포함하는 <code>&lt;div hidden id="S:0"&gt;</code>를 스트리밍합니다. 타임 스탬프는 각 경계를 독립적으로 해결합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>Accept-Encoding: identity</code> 헤더가 압축을 해제하므로 펑크는 압축층에 의해 버퍼되지 않습니다.</p>
</blockquote>
<p>봇 요청을 비교합니다. 봇 사용자 에이전트를 <code>headers: { 'User-Agent': 'Twitterbot/1.0', 'Accept-Encoding': 'identity' }</code>과 같은 스크립트에 추가합니다. 이제 <code>await fetch()</code> 자체 블록을 풀 렌더링 완료 때까지 (이 페이지에 대한 3 초 정도), 서버가 완료 된 문서가있을 때까지 응답을 보유하기 때문에. 몸은 한 번에 도착하여 비틀린 <code>+1000ms</code> / <code>+3000ms</code> 배틀 탬프의 아무도없이 도착합니다.</p>
<pre data-lang='text title="Terminal"'><code>chunk 0 (+0ms) # Entire document in a single burst, after fetch() already waited</code></pre>
<p>이것은 봇과 크롤러 행동입니다: 서버는 전체 렌더링을 기다리고 스트리밍 대신 HTML 문서를 완전히 형성 한 HTML 문서를 보냅니다. <a href="#/docs/app/guides/streaming#bots-and-crawlers">↗ bots and crawlers</a></p>
<h3 id="platform-support">플랫폼 지원</h3>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">어댑터</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>상세 구성 지침에 대한 셀프 호스팅 가이드를 참조하십시오. <a href="#/docs/app/guides/self-hosting#streaming-and-suspense">↗ Self-Hosting guide</a></p>
<h2 id="summary">Summary</h2>
<p>트리거는 코드입니다: 동기화 작업, 비 결정적 출력, 또는 실행 데이터. 프레임워크가 이러한 현상을 발생하면 <code>&lt;Suspense&gt;</code> 경계를 찾고 나무를 걷습니다. 그 경계 위의 모든 것은 정적 쉘을 형성, 즉시 보내지는. 각 경계가 해결되면 React는 페이지에 결과를 밝힙니다. <a href="#/docs/app/guides/streaming#the-static-shell">↗ static shell</a></p>
<p>중요한 결정은 훔쳐서 Suspense 경계를 놓는 것이 무엇인지. 정적 쉘을 재배하기 위해 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a>로 할 수 있는 것들을 캐시하십시오. 동적인 접근을 아래로 밀어넣는 컴포넌트에 그것을 필요로 하고, <code>&lt;Suspense&gt;</code>에서 그랩. 다른 모든 것은 포탄의 일부가됩니다.</p>
<p>이 패턴을 기존의 경로에 적용하는 단계별 워크플로우를 위해, 정적 쉘을 최적화합니다. <a href="#/docs/app/guides/optimizing-the-static-shell">↗ 정적 셸 최적화</a></p>
<h2 id="further-reading">더 많은 읽기</h2>
<ul>
<li><a href="https://rscexplorer.dev/">RSC Explorer</a> - 인터랙티브 도구는 컴포넌트 탑재량을 탐구하고 React가 스트림 펑크에서 트리를 재구성하는 방법을 볼 수 있습니다.</li>
<li><a href="https://web.dev/articles/streams">Streams API on web.dev</a> - Route Handlers에서 스트리밍을 언더핀 웹 스트림 API 소개</li>
<li>Chunked transfer 인코딩 (MDN) - 스트리밍 응답을 가능하게하는 HTTP / 1.1 메커니즘 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding">↗ Chunked transfer encoding (MDN)</a></li>
<li><a href="https://browser.engineering/">browser.engineering</a> - 브라우저가 네트워크 응답, 렌더링 및 진보적 인 디스플레이를 처리하는 방법에 대한 깊은 다이빙</li>
<li>하이드레이션 전에 플래시 방지 - 브라우저 페인트 전에 클라이언트 별 값 (현지, 테마, 지속 상태)과 서버 렌더링 HTML을 업데이트하는 방법 <a href="#/docs/app/guides/preventing-flash-before-hydration">↗ Preventing flash before hydration</a></li>
</ul>
<p>관련 API 참조 및 가이드.</p>
<ul>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
<li><a href="#/docs/app/getting-started/fetching-data">데이터 가져오기</a> — 데이터를 가져오고 해당 데이터에 의존하는 콘텐츠를 스트리밍합니다.</li>
<li><a href="#/docs/app/getting-started/linking-and-navigating">링크와 페이지 이동</a> — 프리페치, 사전 렌더링, 클라이언트 탐색이 어떻게 작동하는지 살펴보고 동적 경로와 느린 네트워크에서 페이지 이동을 최적화합니다.</li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a> : Node.js 서버, Docker 이미지 또는 정적 HTML 파일 (정적 내보내기)의 Next.js 애플리케이션을 자체 호스팅하는 방법을 알아보세요.</li>
<li>렌더링 철학 : Next.js가 컴포넌트 수준에서 스펙트럼으로 정적 및 동적 렌더링을 어떻게 대우하고,이 배포를 의미하는지 알아보십시오. <a href="#/docs/app/guides/rendering-philosophy">↗ Rendering Philosophy</a></li>
<li><a href="#/docs/app/guides/ai-models">AI Models</a>: AI SDK를 사용하여 Next.js Route Handler의 스트리밍 AI 엔드포인트를 구축하고 AI Gateway 또는 다른 공급자와 함께 테스트 모델을 연결합니다.</li>
</ul>
`,
  en: `<blockquote>
<p><strong>Adding AI to this app?</strong> Use the requested model and follow any SDK or provider integration the user specifies. Keep the app's existing provider integration unless the user asks to change it. Otherwise, if on Vercel, route model calls through <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>, which authenticates with the deployment's OIDC token (no separate provider API key) and supports switching models or configuring fallbacks without changing SDKs.</p>
<p>For AI Gateway, install <code>ai@7</code> and pass the model's <code>provider/model</code> ID to <code>streamText</code>. See <a href="#/docs/app/guides/ai-models">How to call AI models</a>.</p>
</blockquote>
<h2 id="what-is-streaming">What is streaming?</h2>
<p>In traditional server-side rendering, the server produces the full HTML document before sending anything. A single slow database query or API call can block the entire page. Streaming changes this by using <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding">chunked transfer encoding</a> to send parts of the response as they become ready. The browser starts rendering HTML while the server is still generating the rest.</p>
<p>This is especially impactful for pages that combine fast static content (headers, navigation, layout) with slower dynamic content (personalized data, analytics, recommendations). The static parts can be prerendered and served from a CDN, painting instantly, while the dynamic parts stream in from the server as they become ready.</p>
<p>React's server renderer produces HTML in chunks aligned with <code>&lt;Suspense&gt;</code> boundaries. Next.js integrates this into the App Router so streaming works without additional configuration.</p>
<h2 id="example">Example</h2>
<p>The companion <a href="https://streaming-demo.labs.vercel.dev/">streaming demo</a> (<a href="https://github.com/nextjs/streaming-demo">source</a>) lets you see each concept from this guide in action:</p>
<ul>
<li>Page-level streaming with <code>loading.tsx</code> (skeleton appears instantly, content streams in after ~2s)</li>
<li>Granular streaming with sibling <code>&lt;Suspense&gt;</code> boundaries that resolve independently</li>
<li>Hydration comparison: a single blocking pass vs split hydration with Suspense boundaries</li>
<li>Raw HTML streaming in a Route Handler, with early CSS discovery</li>
<li>A configurable <code>ReadableStream</code> API endpoint for experimenting with chunk sizes and browser buffering</li>
</ul>
<h2 id="how-the-app-router-delivers-a-page">How the App Router delivers a page</h2>
<p>When a browser requests a page, two streams work together during the initial page load:</p>
<h3 id="the-html-stream">The HTML stream</h3>
<p>React's server renderer produces progressive HTML chunks. The static parts of your page (layouts, navigation, Suspense fallbacks) render first and are sent immediately. When a <code>&lt;Suspense&gt;</code> boundary's content is ready, for example when an async <a href="#/docs/app/glossary#server-component">Server Component</a> resolves, React streams its completed HTML along with inline <code>&lt;script&gt;</code> tags: one that swaps the fallback DOM node with the new content, and another carrying the <a href="#/docs/app/guides/streaming#the-component-payload">component payload</a> so React can later hydrate it. The browser executes the swap instantly, without waiting for the page's JavaScript bundle to load or hydration to complete. This is what the user <em>sees</em>: the page painting progressively, section by section.</p>
<h3 id="the-component-payload">The component payload</h3>
<p>The component payload is a serialized representation of the component tree that React uses to <a href="#/docs/app/glossary#hydration">hydrate</a> the page and handle client-side updates. On initial load, it arrives embedded in the HTML stream (as described above). On <strong>client-side navigation</strong>, only the component payload is fetched (with an <code>rsc: 1</code> request header) and no HTML is transferred at all. React uses it to update the component tree in place.</p>
<h3 id="the-static-shell">The static shell</h3>
<p>Everything that renders before any async work resolves is called the <strong>static shell</strong>: your layouts, navigation, and the fallback UI defined by your <code>&lt;Suspense&gt;</code> boundaries. It is sent immediately, giving the user something to see and interact with while dynamic content streams in. With <a href="#/docs/app/getting-started/caching">Cache Components</a>, the static shell is prerendered at build time and served instantly from the edge.</p>
<p><img alt="How Server Rendering with Streaming Works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<p>Each <code>&lt;Suspense&gt;</code> boundary is an independent streaming point. Components inside different boundaries resolve and stream in independently. They don't block each other.</p>
<h2 id="page-level-streaming-with-loadingjs">Page-level streaming with <code>loading.js</code></h2>
<p>The simplest way to add streaming is with a <code>loading.js</code> file. Place it alongside your <code>page.js</code> and Next.js automatically wraps the page content in a <code>&lt;Suspense&gt;</code> boundary, using your loading component as the fallback.</p>
<p><img alt="loading.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/loading.tsx"'><code>export default function Loading() {
  return (
    &lt;div className="animate-pulse"&gt;
      &lt;div className="h-8 w-48 bg-gray-200 rounded mb-4" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-2/3 bg-gray-200 rounded" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/loading.js"'><code>export default function Loading() {
  return (
    &lt;div className="animate-pulse"&gt;
      &lt;div className="h-8 w-48 bg-gray-200 rounded mb-4" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-full bg-gray-200 rounded mb-2" /&gt;
      &lt;div className="h-4 w-2/3 bg-gray-200 rounded" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Behind the scenes, <code>loading.js</code> is nested inside <code>layout.js</code> and wraps <code>page.js</code> in a <code>&lt;Suspense&gt;</code> boundary:</p>
<p><img alt="loading.js overview" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-overview.png"/></p>
<p>This means:</p>
<ul>
<li>The layout renders immediately as part of the static shell.</li>
<li>The loading skeleton is shown instantly as the Suspense fallback.</li>
<li>When the page component finishes loading, its HTML replaces the skeleton.</li>
</ul>
<p><code>loading.js</code> is useful when there's nothing meaningful to show until the page's data resolves. If the page needs to await data before it can render anything, a full-page skeleton is a reasonable fallback.</p>
<p>See the <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code> API reference</a> for more details.</p>
<h2 id="granular-streaming-with-suspense">Granular streaming with <code>&lt;Suspense&gt;</code></h2>
<p><code>&lt;Suspense&gt;</code> lets you control exactly which parts of the page stream independently. Instead of a full-page skeleton, you can push fallbacks down into specific sections so the static shell includes more real content.</p>
<h3 id="choosing-a-fallback">Choosing a fallback</h3>
<p>Adding a <code>&lt;Suspense&gt;</code> boundary means accepting that React may show its fallback while the content isn't ready. Choose a fallback you are willing to show, even if you don't expect it to be needed.</p>
<p>For visible content, provide an explicit <code>fallback</code> with a loading message or skeleton that matches the final layout. Omitting <code>fallback</code> or setting <code>fallback={null}</code> leaves that region empty while it loads and can cause <a href="#/docs/app/guides/streaming#cls-cumulative-layout-shift">layout shifts</a> when the content appears.</p>
<p>Use <code>fallback={null}</code> when showing nothing is intentional. This can fit nonvisual work such as analytics, hidden inputs, or metadata markers. An optional decorative indicator can also use an empty fallback if the surrounding UI remains usable and reserves any space the indicator needs.</p>
<p>For a boundary around the document body, an empty fallback means accepting a blank initial loading state. Use this only when the whole document must wait for request-time data, such as a <a href="#/docs/app/api-reference/functions/generate-viewport#with-cache-components">dynamic viewport</a>, and that delay is acceptable. For content that can load independently, keep the surrounding shell visible and give the loading region its own fallback.</p>
<h3 id="debug-layout-shifts">Debug layout shifts</h3>
<p>Use the <a href="https://developer.chrome.com/docs/devtools/performance/reference#layout-shifts">Layout shifts track in Chrome Performance</a> to see what moved and when. If you need to find the fallback in the React tree, <a href="#/docs/app/guides/ai-agents/react-introspection#list-suspense-boundaries">list the Suspense boundaries with <code>agent-browser</code></a>.</p>
<h3 id="when-a-fallback-shows-around-static-content">When a fallback shows around static content</h3>
<p>Fully static content inside a <code>&lt;Suspense&gt;</code> boundary is normally part of the first paint, and the fallback is not rendered. On a page with a lot of HTML, React may instead render the fallback in place and put the boundary's content later in the same document, so the browser has something to paint before all of the HTML arrives. Prerendered pages behave the same way, because their HTML is produced by the same renderer.</p>
<p>The fallback only becomes visible if the browser paints before it has received and parsed the content, which is more likely on a slow connection or a slow device. In that case, the visitor sees the loading state you designed for the boundary while the rest of its HTML is on the way. React then holds the content back so that boundaries that are ready around the same time <a href="https://react.dev/reference/react/Suspense#caveats">are revealed together</a>. It reveals content at most once every 300ms, so the fallback stays on screen for at least that long.</p>
<p>Only the HTML of a direct visit behaves this way. A client-side navigation renders from the <a href="#/docs/app/guides/streaming#the-component-payload">component payload</a>, so static content inside a boundary appears without a fallback.</p>
<p>To check a boundary around static content, throttle the network in your browser's developer tools and reload the page. If that boundary's fallback shows, React placed its content later in the document. See <a href="#/docs/app/guides/streaming#lcp-largest-contentful-paint">LCP</a> for where to place content that has to be in the first paint.</p>
<h3 id="parallel-streaming-with-sibling-boundaries">Parallel streaming with sibling boundaries</h3>
<p>When multiple components perform async work (fetching data, reading from a database), wrap each one in its own <code>&lt;Suspense&gt;</code> boundary. Each boundary streams independently as its async work completes, in whatever order that happens, without blocking each other:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { Revenue } from './revenue'
import { RecentOrders } from './recent-orders'
import { Recommendations } from './recommendations'

export default function Dashboard() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;div className="grid grid-cols-2 gap-4"&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading revenue...&lt;/p&gt;}&gt;
          &lt;Revenue /&gt;
        &lt;/Suspense&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading orders...&lt;/p&gt;}&gt;
          &lt;RecentOrders /&gt;
        &lt;/Suspense&gt;
      &lt;/div&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { Revenue } from './revenue'
import { RecentOrders } from './recent-orders'
import { Recommendations } from './recommendations'

export default function Dashboard() {
  return (
    &lt;div&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
      &lt;div className="grid grid-cols-2 gap-4"&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading revenue...&lt;/p&gt;}&gt;
          &lt;Revenue /&gt;
        &lt;/Suspense&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading orders...&lt;/p&gt;}&gt;
          &lt;RecentOrders /&gt;
        &lt;/Suspense&gt;
      &lt;/div&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading recommendations...&lt;/p&gt;}&gt;
        &lt;Recommendations /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>In this example, if <code>Revenue</code> resolves in 200ms, <code>RecentOrders</code> in 1s, and <code>Recommendations</code> in 3s, the user sees each section appear as soon as its data is ready.</p>
<h3 id="nested-boundaries-for-progressive-detail">Nested boundaries for progressive detail</h3>
<p>You can nest <code>&lt;Suspense&gt;</code> boundaries to create a layered loading experience. For example, a product page might stream the header immediately, the product details next, and the reviews last:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { ProductDetails } from './product-details'
import { Reviews } from './reviews'

export async function generateStaticParams() {
  const products = await getTopProducts()
  return products.map((product) =&gt; ({ id: product.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product details...&lt;/p&gt;}&gt;
        &lt;ProductDetails id={id} /&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading reviews...&lt;/p&gt;}&gt;
          &lt;Reviews productId={id} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>import { Suspense } from 'react'
import { ProductDetails } from './product-details'
import { Reviews } from './reviews'

export async function generateStaticParams() {
  const products = await getTopProducts()
  return products.map((product) =&gt; ({ id: product.id }))
}

export default async function ProductPage({ params }) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;h1&gt;Product&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product details...&lt;/p&gt;}&gt;
        &lt;ProductDetails id={id} /&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading reviews...&lt;/p&gt;}&gt;
          &lt;Reviews productId={id} /&gt;
        &lt;/Suspense&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>The outer boundary shows "Loading product details..." until <code>ProductDetails</code> resolves. Once it does, the inner boundary becomes visible, showing "Loading reviews..." until <code>Reviews</code> resolves. This creates a progressive reveal.</p>
<h3 id="push-dynamic-access-down">Push dynamic access down</h3>
<p>The key to maximizing what streams instantly is to defer dynamic data access to the component that actually needs it. This applies to <code>params</code>, <code>searchParams</code>, <code>cookies()</code>, <code>headers()</code>, and data fetches. If you <code>await</code> any of these at the top of a layout or page, everything below that point becomes dynamic and cannot be prerendered as part of the static shell.</p>
<p>Instead, pass the promise down and let the consuming component resolve it inside a <code>&lt;Suspense&gt;</code> boundary:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { Suspense } from 'react'
import { Nav } from './nav'
import { UserMenu } from './user-menu'
import { cookies } from 'next/headers'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = cookies() // Start the work, but don't await

  return (
    &lt;div&gt;
      &lt;Nav&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading user...&lt;/p&gt;}&gt;
          &lt;UserMenu cookiePromise={cookieStore} /&gt;
        &lt;/Suspense&gt;
      &lt;/Nav&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { Suspense } from 'react'
import { Nav } from './nav'
import { UserMenu } from './user-menu'
import { cookies } from 'next/headers'

export default function DashboardLayout({ children }) {
  const cookieStore = cookies() // Start the work, but don't await

  return (
    &lt;div&gt;
      &lt;Nav&gt;
        &lt;Suspense fallback={&lt;p&gt;Loading user...&lt;/p&gt;}&gt;
          &lt;UserMenu cookiePromise={cookieStore} /&gt;
        &lt;/Suspense&gt;
      &lt;/Nav&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p>In this example, <code>&lt;Nav&gt;</code> and <code>{children}</code> render as part of the static shell because nothing in the layout awaits. Only <code>&lt;UserMenu&gt;</code> suspends when it resolves the cookie promise. If the layout had called <code>await cookies()</code> at the top instead, the entire layout and all its children would be blocked from prerendering.</p>
<p>The same principle applies to <code>params</code> and <code>searchParams</code>. Rather than destructuring them at the page level, pass the promise to the component that needs the value:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[category]/page.tsx"'><code>import { Suspense } from 'react'
import { Hero } from './hero'
import { ProductGrid } from './product-grid'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) =&gt; ({ category: c.slug }))
}

export default function ShopPage({
  params,
}: {
  params: Promise&lt;{ category: string }&gt;
}) {
  return (
    &lt;div&gt;
      &lt;Hero /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
        &lt;ProductGrid paramsPromise={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[category]/page.js"'><code>import { Suspense } from 'react'
import { Hero } from './hero'
import { ProductGrid } from './product-grid'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) =&gt; ({ category: c.slug }))
}

export default function ShopPage({ params }) {
  return (
    &lt;div&gt;
      &lt;Hero /&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
        &lt;ProductGrid paramsPromise={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>&lt;Hero /&gt;</code> paints as part of the static shell. <code>&lt;ProductGrid&gt;</code> resolves <code>params</code> when it needs the category, suspending only within its boundary.</p>
<p>You can also unwrap the promise inline with <code>.then()</code>, so the child component receives a plain value instead of a promise:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[category]/page.tsx"'><code>&lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
  {params.then(({ category }) =&gt; (
    &lt;ProductGrid category={category} /&gt;
  ))}
&lt;/Suspense&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[category]/page.js"'><code>&lt;Suspense fallback={&lt;p&gt;Loading products...&lt;/p&gt;}&gt;
  {params.then(({ category }) =&gt; (
    &lt;ProductGrid category={category} /&gt;
  ))}
&lt;/Suspense&gt;</code></pre>
<p>This keeps <code>ProductGrid</code> simple (it takes a <code>string</code>, not a <code>Promise</code>) while still deferring the <code>params</code> access to inside the Suspense boundary.</p>
<h3 id="when-to-use-loadingjs-vs-suspense">When to use <code>loading.js</code> vs <code>&lt;Suspense&gt;</code></h3>
<table>
<thead>
<tr>
<th></th>
<th><code>loading.js</code></th>
<th><code>&lt;Suspense&gt;</code></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Scope</strong></td>
<td>Entire page</td>
<td>Any component</td>
</tr>
<tr>
<td><strong>Setup</strong></td>
<td>Drop in a file</td>
<td>Wrap components explicitly</td>
</tr>
<tr>
<td><strong>Navigation</strong></td>
<td>Prefetched as instant fallback</td>
<td>Not prefetched by default</td>
</tr>
<tr>
<td><strong>Best for</strong></td>
<td>Pages where nothing renders without data</td>
<td>Most pages, for granular control</td>
</tr>
</tbody></table>
<p>Prefer explicit <code>&lt;Suspense&gt;</code> boundaries close to the dynamic access. When the prerenderer encounters dynamic work, it walks up the tree looking for the nearest Suspense boundary. If none is found, the build fails with a <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">blocking route error</a>. A <code>loading.js</code> high in the tree is a valid boundary, so the framework finds it and stops, but now the entire page falls back to a full-page skeleton instead of streaming granularly.</p>
<h3 id="error-handling-mid-stream">Error handling mid-stream</h3>
<p>If a component throws an error after streaming has started, the nearest <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code></a> boundary catches it and renders the error UI in place of the failed component. The rest of the page remains intact, only the section that errored is replaced.</p>
<p>Because the HTTP status code (<code>200 OK</code>) has already been sent with the first chunk, it cannot be changed to a <code>4xx</code> or <code>5xx</code>. The error is handled entirely within the streamed HTML. See <a href="#/docs/app/guides/streaming#the-http-contract">The HTTP contract</a> for more on this constraint.</p>
<h2 id="streaming-data-to-the-client">Streaming data to the client</h2>
<p>You can start a fetch in a <a href="#/docs/app/glossary#server-component">Server Component</a> and pass the unresolved promise as a prop to a <a href="#/docs/app/glossary#client-component">Client Component</a>. The promise can be passed through as many layers as needed. Only the component that calls React's <a href="https://react.dev/reference/react/use"><code>use</code></a> API to read the value needs a <code>&lt;Suspense&gt;</code> boundary around it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { StatsChart } from './stats-chart'

type Stats = { revenue: number; orders: number }

async function getStats(): Promise&lt;Stats&gt; {
  const res = await fetch('https://api.example.com/stats')
  return res.json()
}

export default function Dashboard() {
  // Start the fetch during server render, don't await it
  const statsPromise = getStats()

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading chart...&lt;/p&gt;}&gt;
      &lt;StatsChart dataPromise={statsPromise} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/dashboard/stats-chart.tsx"'><code>'use client'

import { use } from 'react'

type Stats = { revenue: number; orders: number }

export function StatsChart({ dataPromise }: { dataPromise: Promise&lt;Stats&gt; }) {
  const stats = use(dataPromise)

  return &lt;div&gt;{/* render chart with stats */}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { StatsChart } from './stats-chart'

async function getStats() {
  const res = await fetch('https://api.example.com/stats')
  return res.json()
}

export default function Dashboard() {
  // Start the fetch during server render, don't await it
  const statsPromise = getStats()

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading chart...&lt;/p&gt;}&gt;
      &lt;StatsChart dataPromise={statsPromise} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/dashboard/stats-chart.js"'><code>'use client'

import { use } from 'react'

export function StatsChart({ dataPromise }) {
  const stats = use(dataPromise)

  return &lt;div&gt;{/* render chart with stats */}&lt;/div&gt;
}</code></pre>
<p>The fallback is sent immediately with the static shell. When the promise resolves, React streams the completed HTML into the page.</p>
<h3 id="sharing-a-promise-across-the-tree">Sharing a promise across the tree</h3>
<p>When multiple components need the same data, start the fetch once and pass the promise through a context provider so any component in the subtree can resolve it with <code>use()</code>:</p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { getUser } from '@/lib/data'
// Stores the promise in React context for the subtree
import { UserProvider } from './user-provider'

export default function Layout({ children }: { children: React.ReactNode }) {
  const userPromise = getUser()

  return &lt;UserProvider userPromise={userPromise}&gt;{children}&lt;/UserProvider&gt;
}</code></pre>
<p>See <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">Using React's <code>use</code> within a Context Provider</a> for the full pattern.</p>
<h2 id="streaming-in-route-handlers">Streaming in Route Handlers</h2>
<p>The patterns above rely on React and Suspense to stream UI. Outside of React rendering, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> can stream raw responses using the Web Streams API. This is useful for Server-Sent Events, large file generation, or any response where you want data to arrive progressively:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/stream/route.ts"'><code>export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i &lt; 10; i++) {
        controller.enqueue(encoder.encode(\`Chunk \${i + 1}\\n\`))
        await new Promise((resolve) =&gt; setTimeout(resolve, 200))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/stream/route.js"'><code>export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i &lt; 10; i++) {
        controller.enqueue(encoder.encode(\`Chunk \${i + 1}\\n\`))
        await new Promise((resolve) =&gt; setTimeout(resolve, 200))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}</code></pre>
<p>Visit this route directly in the browser or with <code>curl</code> to see chunks arrive one at a time:</p>
<pre data-lang="bash"><code>curl http://localhost:3000/api/stream</code></pre>
<p>You can also stream files without loading them entirely into memory. Use <code>FileHandle.readableWebStream()</code> to get a Web <code>ReadableStream</code> directly from a file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/download/route.ts"'><code>import { open } from 'node:fs/promises'

export async function GET() {
  const file = await open('/path/to/large-file.csv')

  return new Response(file.readableWebStream(), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="data.csv"',
    },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/download/route.js"'><code>import { open } from 'node:fs/promises'

export async function GET() {
  const file = await open('/path/to/large-file.csv')

  return new Response(file.readableWebStream(), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="data.csv"',
    },
  })
}</code></pre>
<p>See the <a href="#/docs/app/api-reference/file-conventions/route">Route Handler API reference</a> for more details on building streaming endpoints.</p>
<p>For an example that streams text from a language model, see <a href="#/docs/app/guides/ai-models">How to call AI models</a>.</p>
<h2 id="streaming-and-web-vitals">Streaming and Web Vitals</h2>
<p><a href="https://web.dev/articles/vitals">Web Vitals</a> are the metrics Google uses to measure user experience. Streaming directly affects several of them.</p>
<h3 id="ttfb-and-fcp">TTFB and FCP</h3>
<p>Without streaming, the server waits for all data before sending any HTML, so TTFB equals the slowest query. With streaming, the server sends the static shell as soon as it's ready. TTFB drops to the time it takes to render your layouts and fallbacks. The browser paints the static shell immediately, so FCP is decoupled from your data fetching time.</p>
<h3 id="lcp-largest-contentful-paint">LCP (Largest Contentful Paint)</h3>
<p>If your LCP element (a hero image, a main heading, a product photo) is inside a Suspense boundary, it can't paint until that boundary's content is swapped in. The element then depends on the work the server does to render it, not on your initial server response time. Revealing it costs something on the client too, because React streams a small inline script alongside the boundary's HTML and the content only appears once that script runs.</p>
<p>Data fetching is not the only reason a boundary delays your LCP element. On a page with a lot of HTML, a fallback may also <a href="#/docs/app/guides/streaming#when-a-fallback-shows-around-static-content">show around static content</a>. See <a href="https://react.dev/reference/react/Suspense#what-activates-a-suspense-boundary">what activates a Suspense boundary</a> in the React docs.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>As a rule of thumb, if there's a Suspense boundary, React might use it. Under a slow network or a busy CPU, concurrent rendering can fall back to it even when you didn't expect it. Adding a boundary means accepting that, so don't add one you don't need.</p>
</blockquote>
<p>To keep LCP fast:</p>
<ul>
<li>Keep LCP elements <strong>outside</strong> or <strong>above</strong> Suspense boundaries so they render as part of the static shell.</li>
<li>Use the <a href="#/docs/app/api-reference/components/image#preload"><code>preload</code></a> prop on <code>next/image</code> for a known LCP image that needs to start loading before the browser discovers its <code>&lt;img&gt;</code> element. See the <a href="#/docs/app/api-reference/components/image#preload">Image loading guidance</a> to choose between preloading, eager loading, and fetch priority. Preloading controls when the image is fetched, not when it paints. An image inside a boundary still waits for the swap.</li>
<li>For non-image LCP elements (text, headings), render them outside Suspense boundaries.</li>
</ul>
<h3 id="cls-cumulative-layout-shift">CLS (Cumulative Layout Shift)</h3>
<p>When a Suspense fallback is replaced by the resolved content, the browser reflows the page. If the fallback and the resolved content are different sizes, the surrounding layout shifts. To minimize CLS:</p>
<ul>
<li>Design skeleton fallbacks that <strong>match the dimensions</strong> of the content they represent. A skeleton with the same height and width as the final card grid prevents shifts.</li>
<li>Use fixed or min-height containers around Suspense boundaries so the space is reserved before content arrives.</li>
</ul>
<h3 id="inp-interaction-to-next-paint">INP (Interaction to Next Paint)</h3>
<p>Streaming enables <a href="https://react.dev/reference/react-dom/client/hydrateRoot">selective hydration</a>: React hydrates components independently as they stream in, and prioritizes hydrating whatever the user is interacting with. Each <code>&lt;Suspense&gt;</code> boundary is a hydration unit. Without them, React hydrates the entire page in one blocking pass. With them, hydration is broken into smaller tasks that yield to the browser, keeping the main thread responsive. The <a href="https://streaming-demo.labs.vercel.dev/hydration-single">companion demo</a> lets you compare a single blocking hydration pass with <a href="https://streaming-demo.labs.vercel.dev/hydration-split">split hydration</a> using Suspense boundaries.</p>
<h3 id="early-resource-discovery">Early resource discovery</h3>
<p>The static shell includes <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> tags in the very first HTML chunk. The browser discovers and starts fetching CSS, JavaScript, and fonts immediately, while the server is still generating content. Resources are fetched during server think time rather than after it.</p>
<p>In the <a href="#/docs/app/guides/streaming#parallel-streaming-with-sibling-boundaries">dashboard example</a> above, the <code>&lt;h1&gt;</code> renders in the shell (good for LCP), each data section streams independently behind its own Suspense boundary (good for INP since hydration is split), and the skeleton fallbacks reserve space (good for CLS).</p>
<h2 id="the-http-contract">The HTTP contract</h2>
<p>Once streaming begins, the HTTP response headers (including the status code) have already been sent to the client. <strong>You cannot change the status code or headers after streaming starts.</strong> Everything in this section flows from this fundamental constraint.</p>
<h3 id="status-codes">Status codes</h3>
<p>When a <code>&lt;Suspense&gt;</code> fallback renders or a component suspends, the server must commit to <code>200 OK</code> to start sending the HTML stream. If a <a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a> fires mid-stream, Next.js cannot go back and change the status to <code>404</code>. Instead, it injects <code>&lt;meta name="robots" content="noindex"&gt;</code> into the streamed HTML so that search engines don't index the page. Similarly, a <a href="#/docs/app/api-reference/functions/redirect"><code>redirect()</code></a> mid-stream becomes a client-side redirect rather than an HTTP redirect header.</p>
<h3 id="when-does-streaming-start">When does streaming start?</h3>
<p>The response body begins streaming when a Suspense fallback renders (for example, a <code>loading.tsx</code>) or when a component suspends under a <code>&lt;Suspense&gt;</code> boundary. To return a <code>404</code>, place <code>notFound()</code> before the boundary:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/post/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { PostContent } from './post-content'

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function PostPage({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const exists = await checkSlugExists(slug) // Fast existence check
  if (!exists) notFound() // Returns a 404 before streaming starts

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
      &lt;PostContent slug={slug} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/post/[slug]/page.js"'><code>import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { PostContent } from './post-content'

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((post) =&gt; ({ slug: post.slug }))
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const exists = await checkSlugExists(slug) // Fast existence check
  if (!exists) notFound() // Returns a 404 before streaming starts

  return (
    &lt;Suspense fallback={&lt;p&gt;Loading post...&lt;/p&gt;}&gt;
      &lt;PostContent slug={slug} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With <a href="#/docs/app/getting-started/caching">Cache Components</a>, Next.js sends the prerendered shell and headers that preload CSS, fonts, and images while the request-time check runs. This starts a <code>200</code> response even when the shell has no visible UI or the route sets <code>instant = false</code>. A later <code>notFound()</code> still renders the not-found UI and adds <code>noindex</code>.</p>
<p>To return a request-time <code>404</code>, use <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> before the page renders. Proxy can also redirect, rewrite, or return a response before rendering starts. Redirects configured in <a href="#/docs/app/api-reference/config/next-config-js/redirects"><code>next.config.js</code></a> also run before the page renders.</p>
</blockquote>
<h3 id="bots-and-crawlers">Bots and crawlers</h3>
<p>HTML-limited bots and crawlers need metadata to be available in the <code>&lt;head&gt;</code> of the initial HTML. Next.js detects them by their user agent and waits for <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> to resolve before streaming the page content. Full browsers and DOM-capable crawlers can instead receive <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">streaming metadata</a> alongside the page content.</p>
<p>You can customize which bots receive blocking metadata with the <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots"><code>htmlLimitedBots</code></a> configuration option. See the <a href="#/docs/app/api-reference/file-conventions/loading#seo"><code>loading.js</code> SEO section</a> for more details.</p>
<h4 id="cache-components">Cache Components</h4>
<p>With <a href="#/docs/app/getting-started/caching">Cache Components</a>, visitors and DOM-capable crawlers receive the prerendered shell immediately, and dynamic content streams in as it resolves. HTML-limited bots skip the prerendered shell and render the page dynamically so metadata can be placed in the <code>&lt;head&gt;</code>. Once the metadata resolves, the remaining page content can still stream.</p>
<p>Keep this in mind when your prerendered shell depends on inputs that only exist while prerendering, such as build-time data or values that are not reachable in the request-time environment. Visitors and DOM-capable crawlers receive the shell without re-running that code, but an HTML-limited bot re-renders it dynamically, so a page that loads for a person can fail to render for a crawler. Make sure any data the shell relies on is also available at request time.</p>
<h2 id="what-can-affect-streaming">What can affect streaming</h2>
<p>Any layer between your server and the client that buffers the response can diminish the benefits of streaming. The HTML may be fully generated progressively on the server, but if a proxy, CDN, or even the client itself collects all the chunks before rendering them, the user sees a single delayed response instead of progressive rendering.</p>
<h3 id="reverse-proxies">Reverse proxies</h3>
<p>Nginx and similar reverse proxies buffer responses by default. Disable buffering by setting the <code>X-Accel-Buffering</code> header to <code>no</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async headers() {
    return [
      {
        source: '/:path*{/}?',
        headers: [
          {
            key: 'X-Accel-Buffering',
            value: 'no',
          },
        ],
      },
    ]
  },
}</code></pre>
<h3 id="cdns">CDNs</h3>
<p>Content Delivery Networks may buffer entire responses before forwarding them to the client. Check your CDN provider's documentation for streaming support. Some require specific configuration or plan tiers to pass through chunked responses.</p>
<h3 id="serverless-platforms">Serverless platforms</h3>
<p>Not all serverless environments support streaming. AWS Lambda, for example, requires <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html">response streaming mode</a> to be explicitly enabled (it is not the default). Vercel supports streaming natively.</p>
<h3 id="compression">Compression</h3>
<p>Gzip and Brotli compression can buffer chunks internally before flushing, as the compression algorithm needs enough data to compress efficiently. This can add latency to the first visible chunk. If you notice streaming delays, check whether your compression layer is flushing aggressively enough.</p>
<h3 id="clients">Clients</h3>
<p>Buffering also happens at the client. <a href="https://bugs.webkit.org/show_bug.cgi?id=252413">Safari/WebKit</a> buffers streaming responses until 1024 bytes have been received, so very small responses paint all at once instead of progressively. Real applications easily exceed this threshold (layouts, styles, scripts), so it only affects minimal demos or tiny Route Handler responses.</p>
<p>Command-line tools like <code>curl</code> also buffer by default. The <code>-N</code> flag disables output buffering, but <code>curl</code> still relies on newline characters to flush lines to the terminal. A stream that sends chunks without newlines may appear to stall even with <code>-N</code>.</p>
<h3 id="verifying-that-streaming-works">Verifying that streaming works</h3>
<p>This section is about confirming the HTTP response is actually arriving in chunks through your infrastructure. For guidance on designing meaningful loading states and placing Suspense boundaries effectively, see <a href="#/docs/app/guides/streaming#granular-streaming-with-suspense">Granular streaming with <code>&lt;Suspense&gt;</code></a> and the <a href="#/docs/app/getting-started/caching">Cache Components</a> guide.</p>
<p><strong>Check the Network tab.</strong> In Chrome DevTools, select the document request and look at the "Timing" breakdown. A long "Content Download" phase with an early "Time to First Byte" confirms the response is streaming rather than arriving all at once.</p>
<p><strong>Observe raw chunks.</strong> To see exactly what the server sends and when, use a small script that reads the response as a stream. This is more reliable than <code>curl</code> for observing timed chunks, since <code>curl</code> has its own buffering behavior:</p>
<pre data-lang='js title="stream-observer.mjs"'><code>const res = await fetch(
  'https://streaming-demo.labs.vercel.dev/suspense-demo',
  {
    headers: { 'Accept-Encoding': 'identity' },
  }
)

const reader = res.body.getReader()
const decoder = new TextDecoder()
let i = 0
const start = Date.now()

while (true) {
  const { done, value } = await reader.read()
  if (done) break
  console.log(\`\\nchunk \${i++} (+\${Date.now() - start}ms)\\n\`)
  console.log(decoder.decode(value))
}</code></pre>
<p>Run with <code>node stream-observer.mjs</code>. For a page with two sibling Suspense boundaries (like the <a href="https://streaming-demo.labs.vercel.dev/suspense-demo">companion demo's Suspense page</a>), you will see output similar to:</p>
<pre data-lang='text title="Terminal"'><code>chunk 0 (+0ms)    # Static shell: &lt;head&gt;, CSS, nav, fallback skeletons,
                  # &lt;template id="B:0"&gt; and &lt;template id="B:1"&gt; placeholders,
                  # bootstrap scripts
chunk 1 (+170ms)  # Component payload (self.__next_f.push) for hydration
chunk 2 (+1000ms) # Weather widget: payload + &lt;div hidden id="S:0"&gt; (swaps B:0)
chunk 3 (+3000ms) # Analytics dashboard: payload + &lt;div hidden id="S:1"&gt; (swaps B:1)</code></pre>
<p>The <code>&lt;template id="B:0"&gt;</code> markers are the Suspense fallback placeholders. When a boundary resolves, React streams a <code>&lt;div hidden id="S:0"&gt;</code> containing the completed HTML and a script that swaps it into the page. The timestamps show each boundary resolving independently.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>Accept-Encoding: identity</code> header disables compression so chunks are not buffered by the compression layer.</p>
</blockquote>
<p><strong>Compare a bot request.</strong> Add a bot user agent to the same script with <code>headers: { 'User-Agent': 'Twitterbot/1.0', 'Accept-Encoding': 'identity' }</code>. Now <code>await fetch()</code> itself blocks until the full render completes (around 3 seconds for this page), because the server holds the response until it has the finished document. The body then arrives all at once, with none of the staggered <code>+1000ms</code> / <code>+3000ms</code> timestamps:</p>
<pre data-lang='text title="Terminal"'><code>chunk 0 (+0ms) # Entire document in a single burst, after fetch() already waited</code></pre>
<p>This is the <a href="#/docs/app/guides/streaming#bots-and-crawlers">bots and crawlers</a> behavior: the server waits for the full render and sends one fully formed HTML document instead of streaming.</p>
<h3 id="platform-support">Platform support</h3>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Supported</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker container</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>No</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">Adapters</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>See the <a href="#/docs/app/guides/self-hosting#streaming-and-suspense">Self-Hosting guide</a> for detailed configuration instructions.</p>
<h2 id="summary">Summary</h2>
<p>The trigger is <strong>your code</strong>: async work, non-deterministic output, or runtime data. When the framework encounters these, it walks up the tree looking for a <code>&lt;Suspense&gt;</code> boundary to use as a fallback. Everything above those boundaries forms the <a href="#/docs/app/guides/streaming#the-static-shell">static shell</a>, which is sent immediately. As each boundary resolves, React streams the result into the page.</p>
<p>The key decisions are <strong>what to cache</strong> and <strong>where to place Suspense boundaries</strong>. Cache what you can with <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a> to grow the static shell. Push dynamic access down to the components that need it, and wrap those in <code>&lt;Suspense&gt;</code>. Everything else becomes part of the shell.</p>
<p>For a step-by-step workflow that applies these patterns to an existing route, see <a href="#/docs/app/guides/optimizing-the-static-shell">Optimizing the static shell</a>.</p>
<h2 id="further-reading">Further reading</h2>
<ul>
<li><a href="https://rscexplorer.dev/">RSC Explorer</a> - interactive tool to explore the component payload format and see how React reconstructs the tree from streamed chunks</li>
<li><a href="https://web.dev/articles/streams">Streams API on web.dev</a> - introduction to the Web Streams API that underpins streaming in Route Handlers</li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding">Chunked transfer encoding (MDN)</a> - the HTTP/1.1 mechanism that enables streaming responses</li>
<li><a href="https://browser.engineering/">browser.engineering</a> - deep dive into how browsers handle network responses, rendering, and progressive display</li>
<li><a href="#/docs/app/guides/preventing-flash-before-hydration">Preventing flash before hydration</a> - how to update server-rendered HTML with client-specific values (locale, theme, persisted state) before the browser paints</li>
</ul>
<p>Related API references and guides.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
<li><a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>: Learn how to fetch data and stream content that depends on data.</li>
<li><a href="#/docs/app/getting-started/linking-and-navigating">Linking and Navigating</a>: Learn how the built-in navigation optimizations work, including prefetching, prerendering, and client-side navigation, and how to optimize navigation for dynamic routes and slow networks.</li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a>: Learn how to self-host your Next.js application on a Node.js server, Docker image, or static HTML files (static exports).</li>
<li><a href="#/docs/app/guides/rendering-philosophy">Rendering Philosophy</a>: Learn how Next.js treats static and dynamic rendering as a spectrum at the component level, and what this means for deployment.</li>
<li><a href="#/docs/app/guides/ai-models">AI Models</a>: Build a streaming AI endpoint in a Next.js Route Handler using the AI SDK, then connect and test models with AI Gateway or another provider.</li>
</ul>
`
})
