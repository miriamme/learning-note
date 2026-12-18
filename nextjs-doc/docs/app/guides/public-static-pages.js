registerDocument("/docs/app/guides/public-static-pages", {
  ko: `<p>페이지는 모든 사용자에게 동일한 콘텐츠를 보여줍니다. 일반적인 예에는 착륙 페이지, 마케팅 페이지 및 제품 페이지가 포함됩니다.</p>
<p>데이터가 공유되기 때문에, 페이지의 이러한 종류는 시간의 앞서서 재사용 될 수 있습니다. 이 리드는 빠른 페이지로드 및 낮은 서버 비용으로 이동합니다. <a href="#/docs/app/glossary#prerendering">↗ prerendered</a></p>
<p>이 가이드는 사용자가 데이터를 공유하는 공공 페이지를 구축하는 방법을 보여줍니다.</p>
<h2 id="example">예제</h2>
<p>예를 들어, 제품 목록 페이지를 만들 것입니다.</p>
<p>우리는 정적 헤더로 시작되며, 외부 데이터를 동기화하고, 응답을 차단하지 않고 렌더링하는 방법을 배우게 됩니다. 마지막으로, 우리는 동적 렌더링에 전체 페이지를 전환하지 않고 사용자 별 프로모션 배너를 추가 할 것입니다. <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></p>
<p>이 예제에서 사용되는 리소스를 찾을 수 있습니다.</p>
<ul>
<li><a href="https://youtu.be/F6romq71KtI">(주)디지</a></li>
<li><a href="https://cache-components-public-pages.labs.vercel.dev/">계정 만들기</a></li>
<li><a href="https://github.com/nextjs/cache-components-public-pages">Code</a></li>
</ul>
<h3 id="step-1-add-a-simple-header">1 단계 : 간단한 헤더를 추가</h3>
<p>간단한 헤더로 시작합시다.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// Static component
function Header() {
  return &lt;h1&gt;Shop&lt;/h1&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Header /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h4 id="static-components">Static 컴포넌트</h4>
<p><code>&lt;Header /&gt;</code> 컴포넌트는 요청과 같은 변경되는 입력에 따라 달라집니다. 외부 데이터, 요청 헤더, 경로 퍼럼, 현재 시간, 또는 임의 값.</p>
<blockquote>
<p>알아 두기</p>
<p>로컬 인식 날짜 또는 시각 플래시없이 시간을 표시해야하는 경우, 하이드레이션 전에 플래시를 방지하십시오. <a href="#/docs/app/guides/preventing-flash-before-hydration">↗ Preventing flash before hydration</a></p>
</blockquote>
<p>출력이 변경되지 않고 시간이 앞서 결정될 수 있으므로, 이 종류의 컴포넌트는 정적 컴포넌트라고합니다. 요청을 기다리는 이유가 없다면 Next.js는 안전하게 빌드 시간에 페이지를 미리 결정할 수 있습니다. <a href="#/docs/app/glossary#build-time">↗ build time</a></p>
<p><a href="#/docs/app/api-reference/cli/next#next-build-options">next build</a>을 실행하여 이것을 확인할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)      Revalidate  Expire
┌ ○ /products           15m      1y
└ ○ /_not-found

○  (Static)  prerendered as static content</code></pre>
<p>제품 경로가 정적으로 표시되어 있지만, 명시적 구성을 추가하지 못했습니다.</p>
<h3 id="step-2-add-the-product-list">2단계: 제품 리스트 추가</h3>
<p>이제 fetch를 만들고 제품 목록을 렌더링합니다.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import db from '@/db'
import { List } from '@/app/products/ui'

function Header() {}

// Dynamic component
async function ProductList() {
  const products = await db.product.findMany()
  return &lt;List items={products} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>헤더와는 달리, 제품 목록은 외부 데이터에 달려 있습니다.</p>
<h4 id="dynamic-components">동적 컴포넌트</h4>
<p>이 자료가 시간 이상 변화할 수 있기 때문에, 렌더링 된 출력은 더 이상 안정되게 보장되지 않습니다. 이것은 제품 목록 동적 컴포넌트를 만듭니다.</p>
<p>가이드없이, 프레임워크는 모든 사용자 요청에 신선한 데이터를 가져와야한다. 이 디자인 선택은 새로운 서버 요청이 페이지를 렌더링하는 표준 웹 행동을 반영합니다.</p>
<p>그러나, 이 컴포넌트가 요청 시간에 렌더링되면 데이터가 응답에서 전체 경로가 지연됩니다. 페이지를 새로 고침하면이 작업을 볼 수 있습니다.</p>
<p>헤더가 즉시 렌더링되지만, 제품 목록이 완성되기까지 브라우저로 전송할 수 없습니다.</p>
<p>이 성능 절벽에서 우리를 보호하기 위해, 우리가이 uncached 데이터를 기다리고있는 첫 번째 시간 Next.js는 경고를 보여줍니다 : <code>&lt;Suspense&gt;</code> 외부의 uncached 데이터에 액세스하는 것은 사전 렌더링 된 경로가 방지합니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">↗ warning</a></p>
<p>이 시점에서 우리는 응답을 차단하는 방법을 결정해야 합니다. 어느 쪽이든:</p>
<ul>
<li>컴포넌트를 캐시하므로 안정되고 페이지의 나머지와 사전 렌더링 될 수 있습니다. <a href="#/docs/app/glossary#cache-components">↗ Cache</a></li>
<li>컴포넌트를 스트리밍하므로 비 차단되고 페이지의 나머지는 기다릴 필요가 없습니다. <a href="#/docs/app/glossary#streaming">↗ Stream</a></li>
</ul>
<p>우리의 경우, 제품 카탈로그는 모든 사용자를 통해 공유됩니다, 그래서 캐싱은 올바른 선택입니다.</p>
<h3 id="cache-components">캐시 컴포넌트</h3>
<p><a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a> 지시어를 사용하여 캐시할 수 있는 함수를 표시할 수 있습니다.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import db from '@/db'
import { List } from '@/app/products/ui'

function Header() {}

// Cache component
async function ProductList() {
  'use cache'
  const products = await db.product.findMany()
  return &lt;List items={products} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>이것은 캐시 컴포넌트로 전환합니다. 처음 실행하면, 우리가 반환하는 것은 캐시되고 재사용됩니다. <a href="#/docs/app/glossary#cache-components">↗ cache component</a></p>
<p>캐시 컴포넌트의 입력이 요청이 도착하기 전에 사용할 수 있다면, 정적 컴포넌트와 같이 미리 렌더링 될 수 있습니다.</p>
<p>우리가 다시 새로 고침하면, 우리는 캐시 컴포넌트가 응답을 차단하지 않기 때문에 페이지로드를 즉시 볼 수 있습니다. 그리고, 우리가 <code>next build</code>을 다시 실행하면, 우리는 페이지가 여전히 정적임을 확인할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)      Revalidate  Expire
┌ ○ /products           15m      1y
└ ○ /_not-found

○  (Static)  prerendered as static content</code></pre>
<p>그러나, 페이지는 거의 영원히 정적을 유지.</p>
<h3 id="step-3-add-a-dynamic-promotion-banner">Step 3: 동적 프로모션 배너 추가</h3>
<p>곧 또는 나중에 간단한 페이지는 일부 동적 콘텐츠를 필요로합니다. 이를 입증하려면 홍보 배너를 추가하십시오.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import db from '@/db'
import { List, Promotion } from '@/app/products/ui'
import { getPromotion } from '@/app/products/data'

function Header() {}

async function ProductList() {}

// Dynamic component
async function PromotionContent() {
  const promotion = await getPromotion()
  return &lt;Promotion data={promotion} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;PromotionContent /&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>다시 한번, 이것은 동적으로 시작. 그리고 전에, 블록 동작 트리거를 도입 Next.js 경고.</p>
<p>지난번, 데이터가 공유되었으므로 캐시 될 수 있었습니다. 이때, 프로모션은 사용자의 위치와 A/B 테스트와 같은 특정 입력에 따라 달라집니다. 따라서 우리는 차단 행동에서 우리의 방법을 캐시 할 수 없습니다.</p>
<h3 id="partial-prerendering">Partial prerendering</h3>
<p>동적 콘텐츠를 추가하면 완전히 차단 렌더링으로 돌아가야 합니다. 스트리밍과의 응답을 차단할 수 있습니다.</p>
<p>Next.js는 기본적으로 스트리밍을 지원합니다. <a href="#/docs/app/glossary#suspense-boundary">Suspense boundary</a>를 사용하여 스트림 응답을 펑크로 빙하는 프레임워크를 말할 수 있으며, 콘텐츠로드를 보여주는 것은 어떨까요?</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import { Suspense } from 'react'
import db from '@/db'
import { List, Promotion, PromotionSkeleton } from '@/app/products/ui'
import { getPromotion } from '@/app/products/data'

function Header() {}

async function ProductList() {}

// Dynamic component (streamed)
async function PromotionContent() {
  const promotion = await getPromotion()
  return &lt;Promotion data={promotion} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;PromotionSkeleton /&gt;}&gt;
        &lt;PromotionContent /&gt;
      &lt;/Suspense&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>fallback은 정적 및 캐시 된 내용의 나머지와 함께 미리 렌더링됩니다. 내부 컴포넌트는 나중에 스트림을 한 번 동기화 작업이 완료됩니다.</p>
<p>이 변경으로 Next.js는 요청시 작업에서 사전 렌더링 작업을 분리 할 수 있으며 경로는 부분적으로 사전 렌더링됩니다. <a href="#/docs/app/glossary#partial-prerendering-ppr">↗ partially prerendered</a></p>
<p>다시, 우리는 <code>next build</code>을 실행하여 이것을 확인할 수 있습니다:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)      Revalidate  Expire
┌ ◐ /products    15m      1y
└ ◐ /_not-found

◐  (Partial Prerender)  Prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>빌드 시간, 대부분의 페이지, 헤더, 제품 목록 및 프로모션 가을백을 포함하여, 렌더링, 캐시 및 콘텐츠 전달 네트워크에 밀어. <a href="#/docs/app/glossary#build-time">↗ build time</a></p>
<p>요청시, 사전등록된 부분은 CDN 노드에서 즉시 사용자에 가까운 상태로 제공됩니다. <a href="#/docs/app/glossary#dynamic-rendering">↗ request time</a></p>
<p>병렬에서, 사용자 특정 프로모션은 서버에서 렌더링되며 클라이언트에 스트리밍되며, fallback 슬롯으로 교환됩니다.</p>
<p>우리는 페이지를 새로 고침하면 페이지의 대부분을 즉시 볼 수 있으며 동적 부품 스트림이 가능합니다.</p>
<h3 id="next-steps">다음 단계</h3>
<p>우리는 동적 콘텐츠의 포켓을 포함하는 대부분의 정적 페이지를 구축하는 방법을 배웠습니다.</p>
<p>우리는 정적 페이지, 추가 동기화 작업을 시작, 그리고 캐싱에 의해 차단 동작을 해결 무엇 사전 렌더링 및 스트리밍 할 수 없습니다. 여기에서, 당신은 할 수 있습니다:</p>
<ul>
<li>선택된 경로 출력을 애플리케이션 변경으로 유지하십시오. <a href="#/docs/app/guides/keeping-pages-static">↗ Keep selected route output static</a></li>
<li>사전 렌더링 된 페이지 또는 캐시 된 데이터를 다시 유효. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ Revalidate prerendered pages or cached data</a></li>
<li>경로 매개 변수로 변형을 만듭니다. <a href="#/docs/app/api-reference/functions/generate-static-params">↗ Create variants with route parameters</a></li>
<li>Cache 컴포넌트 애플리케이션에 인증 추가. <a href="#/docs/app/guides/authentication-with-cache-components">↗ Add authentication to a Cache Components application</a></li>
</ul>
<ul>
<li>페이지를 유지 static: 선택된 경로 출력을 설정으로 앱 변경. <a href="#/docs/app/guides/keeping-pages-static">↗ 페이지를 정적으로 유지하기</a></li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: 동적 경로의 하위 세트를 미리 정의하는 방법을 알아 보려면 나머지를 위해 App Shells를 봉사하고, 첫 번째 방문 후 업그레이드하십시오.</li>
</ul>
`,
  en: `<p>Public pages show the same content to every user. Common examples include landing pages, marketing pages, and product pages.</p>
<p>Since data is shared, these kind of pages can be <a href="#/docs/app/glossary#prerendering">prerendered</a> ahead of time and reused. This leads to faster page loads and lower server costs.</p>
<p>This guide will show you how to build public pages that share data across users.</p>
<h2 id="example">Example</h2>
<p>As an example, we'll build a product list page.</p>
<p>We'll start with a static header, add a product list with async external data, and learn how to render it without blocking the response. Finally, we'll add a user-specific promotion banner without switching the entire page to <a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a>.</p>
<p>You can find the resources used in this example here:</p>
<ul>
<li><a href="https://youtu.be/F6romq71KtI">Video</a></li>
<li><a href="https://cache-components-public-pages.labs.vercel.dev/">Demo</a></li>
<li><a href="https://github.com/nextjs/cache-components-public-pages">Code</a></li>
</ul>
<h3 id="step-1-add-a-simple-header">Step 1: Add a simple header</h3>
<p>Let's start with a simple header.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>// Static component
function Header() {
  return &lt;h1&gt;Shop&lt;/h1&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Header /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h4 id="static-components">Static components</h4>
<p>The <code>&lt;Header /&gt;</code> component doesn't depend on any inputs that change between requests, such as: external data, request headers, route params, the current time, or random values.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you need to display locale-aware dates or times without a visible flash, see <a href="#/docs/app/guides/preventing-flash-before-hydration">Preventing flash before hydration</a>.</p>
</blockquote>
<p>Since its output never changes and can be determined ahead of time, this kind of component is called a <strong>static</strong> component. With no reason to wait for a request, Next.js can safely <strong>prerender</strong> the page at <a href="#/docs/app/glossary#build-time">build time</a>.</p>
<p>We can confirm this by running <a href="#/docs/app/api-reference/cli/next#next-build-options"><code>next build</code></a>.</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)      Revalidate  Expire
┌ ○ /products           15m      1y
└ ○ /_not-found

○  (Static)  prerendered as static content</code></pre>
<p>Notice that the product route is marked as static, even though we didn't add any explicit configuration.</p>
<h3 id="step-2-add-the-product-list">Step 2: Add the product list</h3>
<p>Now, let's fetch and render our product list.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import db from '@/db'
import { List } from '@/app/products/ui'

function Header() {}

// Dynamic component
async function ProductList() {
  const products = await db.product.findMany()
  return &lt;List items={products} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Unlike the header, the product list depends on external data.</p>
<h4 id="dynamic-components">Dynamic components</h4>
<p>Since this data <strong>can</strong> change over time, the rendered output is no longer guaranteed to be stable. This makes the product list a <strong>dynamic</strong> component.</p>
<p>Without guidance, the framework assumes you want to fetch <strong>fresh</strong> data on every user request. This design choice reflects standard web behavior where a new server request renders the page.</p>
<p>However, if this component is rendered at request time, fetching its data will delay the <strong>entire</strong> route from responding. If we refresh the page, we can see this happen.</p>
<p>Even though the header is rendered instantly, it can't be sent to the browser until the product list has finished fetching.</p>
<p>To protect us from this performance cliff, the first time we <strong>await</strong> this uncached data Next.js shows a <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">warning</a>: accessing uncached data outside of <code>&lt;Suspense&gt;</code> prevents the route from being prerendered.</p>
<p>At this point, we have to decide how to <strong>unblock</strong> the response. Either:</p>
<ul>
<li><a href="#/docs/app/glossary#cache-components"><strong>Cache</strong></a> the component, so it becomes <strong>stable</strong> and can be prerendered with the rest of the page.</li>
<li><a href="#/docs/app/glossary#streaming"><strong>Stream</strong></a> the component, so it becomes <strong>non-blocking</strong> and the rest of the page doesn't have to wait for it.</li>
</ul>
<p>In our case, the product catalog is shared across all users, so caching is the right choice.</p>
<h3 id="cache-components">Cache components</h3>
<p>We can mark a function as cacheable using the <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a> directive.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import db from '@/db'
import { List } from '@/app/products/ui'

function Header() {}

// Cache component
async function ProductList() {
  'use cache'
  const products = await db.product.findMany()
  return &lt;List items={products} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>This turns it into a <a href="#/docs/app/glossary#cache-components">cache component</a>. The first time it runs, whatever we return will be cached and reused.</p>
<p>If a cache component's inputs are available <strong>before</strong> the request arrives, it can be prerendered just like a static component.</p>
<p>If we refresh again, we can see the page loads instantly because the cache component doesn't block the response. And, if we run <code>next build</code> again, we can confirm the page is still static:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)      Revalidate  Expire
┌ ○ /products           15m      1y
└ ○ /_not-found

○  (Static)  prerendered as static content</code></pre>
<p>But, pages rarely stay static forever.</p>
<h3 id="step-3-add-a-dynamic-promotion-banner">Step 3: Add a dynamic promotion banner</h3>
<p>Sooner or later, even simple pages need some dynamic content. To demonstrate this, let's add a promotional banner:</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import db from '@/db'
import { List, Promotion } from '@/app/products/ui'
import { getPromotion } from '@/app/products/data'

function Header() {}

async function ProductList() {}

// Dynamic component
async function PromotionContent() {
  const promotion = await getPromotion()
  return &lt;Promotion data={promotion} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;PromotionContent /&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Once again, this starts off as dynamic. And as before, introducing blocking behavior triggers a Next.js warning.</p>
<p>Last time, the data was shared, so it could be cached. This time, the promotion depends on request specific inputs like the user's location and A/B tests, so we can't cache our way out of the blocking behavior.</p>
<h3 id="partial-prerendering">Partial prerendering</h3>
<p>Adding dynamic content doesn't mean we have to go back to a fully blocking render. We can unblock the response with streaming.</p>
<p>Next.js supports streaming by default. We can use a <a href="#/docs/app/glossary#suspense-boundary">Suspense boundary</a> to tell the framework where to slice the streamed response into <em>chunks</em>, and what fallback UI to show while content loads.</p>
<pre data-lang='tsx title="app/products/page.tsx"'><code>import { Suspense } from 'react'
import db from '@/db'
import { List, Promotion, PromotionSkeleton } from '@/app/products/ui'
import { getPromotion } from '@/app/products/data'

function Header() {}

async function ProductList() {}

// Dynamic component (streamed)
async function PromotionContent() {
  const promotion = await getPromotion()
  return &lt;Promotion data={promotion} /&gt;
}

export default async function Page() {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;PromotionSkeleton /&gt;}&gt;
        &lt;PromotionContent /&gt;
      &lt;/Suspense&gt;
      &lt;Header /&gt;
      &lt;ProductList /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>The fallback is prerendered alongside the rest of our static and cached content. The inner component streams in later, once its async work completes.</p>
<p>With this change, Next.js can separate prerenderable work from request-time work and the route becomes <a href="#/docs/app/glossary#partial-prerendering-ppr">partially prerendered</a>.</p>
<p>Again, we can confirm this by running <code>next build</code>:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)      Revalidate  Expire
┌ ◐ /products    15m      1y
└ ◐ /_not-found

◐  (Partial Prerender)  Prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>At <a href="#/docs/app/glossary#build-time"><strong>build time</strong></a>, most of the page, including the header, product list and promotion fallback, is rendered, cached and pushed to a content delivery network.</p>
<p>At <a href="#/docs/app/glossary#dynamic-rendering"><strong>request time</strong></a>, the prerendered part is served instantly from a CDN node close to the user.</p>
<p>In parallel, the user specific promotion is rendered on the server, streamed to the client, and swapped into the fallback slot.</p>
<p>If we refresh the page one last time, we can see most of the page loads instantly, while the dynamic parts stream in as they become available.</p>
<h3 id="next-steps">Next steps</h3>
<p>We've learned how to build mostly static pages that include pockets of dynamic content.</p>
<p>We started with a static page, added async work, and resolved the blocking behavior by caching what could be prerendered and streaming what could not. From here, you can:</p>
<ul>
<li><a href="#/docs/app/guides/keeping-pages-static">Keep selected route output static</a> as the application changes.</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">Revalidate prerendered pages or cached data</a>.</li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">Create variants with route parameters</a>.</li>
<li><a href="#/docs/app/guides/authentication-with-cache-components">Add authentication to a Cache Components application</a>.</li>
</ul>
<ul>
<li><a href="#/docs/app/guides/keeping-pages-static">Keeping pages static</a>: Keep selected route output static as your app changes.</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: Learn how to prerender a subset of dynamic routes, serve App Shells for the rest, and upgrade them after the first visit.</li>
</ul>
`
})
