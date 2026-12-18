registerDocument("/docs/app/api-reference/directives/use-cache-remote", {
  ko: `<p><code>use cache</code> 지시어는 대부분의 애플리케이션 요구사항에 충분하지만, 캐시된 작업이 예상보다 더 자주 재 실행되거나, 업스트림 서비스(CMS, 데이터베이스, 외부 APIs)가 기대보다 더 많은 결과를 얻을 수 있음을 알 수 있습니다. <code>use cache</code> 매장 항목이 임의 제한이 있는 경우,</p>
<ul>
<li>새로운 사람을 위한 방을 만들기 위해 evicted 하는 캐시 항목</li>
<li>Memory constraints 의 배포 환경</li>
<li>요청 또는 서버 재시작을 통해 캐시가 발생하지 않음</li>
</ul>
<p><code>use cache</code>은 서버 측 캐싱을 넘어 가치를 제공한다는 점에 주목합니다. 다음을 알려줍니다. 클라이언트 측 네비게이션의 stale 시간을 미리 미리 미리 정의하고 정의할 수 있습니다.</p>
<p><code>'use cache: remote'</code> 지시어는 모든 서버 인스턴스를 통해 공유된 튼튼한 캐싱을 제공하는 in-memory 대신 원격 캐시에 저장되어야 합니다. 이것은 tradeoffs와 함께 제공됩니다 : 캐시 조회에서 인프라 비용 및 네트워크 대기 시간.</p>
<h2 id="usage">사용법</h2>
<p><code>'use cache: remote'</code>을 사용하려면 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a> 플래그를 <code>next.config.ts</code> 파일에 사용하세요.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>그런 다음 <code>'use cache: remote'</code>을 기능 또는 컴포넌트에 추가하면 원격 캐싱이 단화됩니다. 핸들러 구현은 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>를 통해 구성되지만 호스팅 제공 업체는 일반적으로이 자동으로 제공해야 합니다. 자체 호스팅이 있다면 <code>cacheHandlers</code> 구성 참조를 참조하여 캐시 저장을 설정하십시오.</p>
<h3 id="when-to-avoid-remote-caching">원격 캐싱을 방지 할 때</h3>
<ul>
<li>이미 서버 측 캐시 키값 저장소가 데이터 레이어를 감싸는 경우 <code>use cache</code>은 다른 캐싱 레이어를 추가하지 않고 정적 쉘에 데이터를 포함 할 수 있습니다.</li>
<li>작업이 이미 빠르면 (&lt; 50ms)가 근접하거나 로컬 액세스로 인해 원격 캐시 조회가 성능 향상되지 않을 수 있습니다.</li>
<li>캐시 키가 요청당 주로 고유 값이 있는 경우 (search filter, price range, user-specific Parameter), 캐시 utilization은 close-zero일 것입니다.</li>
<li>데이터가 자주 변경되면 (초에서 분), 캐시가 신속하게 stale 이동, 잦은 misss로 이동하고 upstream 재발효를 기다리는</li>
</ul>
<h3 id="when-remote-caching-makes-sense">원격 캐싱이 감각을 만들 때</h3>
<p>원격 캐싱은 대부분의 값을 제공 할 때 내용이 요청 시간에 넣을 때 (정적 쉘 제외). 이 일반적으로 컴포넌트가 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>, <a href="#/docs/app/api-reference/functions/headers">headers()</a> 또는 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a>과 같은 요청 값에 액세스 할 때 발생합니다. 스스펜스 경계 안에 배치하십시오. 이 글에서:</p>
<ul>
<li>각 요청은 컴포넌트를 실행하고 캐시를 봅니다.</li>
<li>Serverless 환경에서 각 인스턴스는 낮은 캐시의 히트율과 함께 자체적인 ephemeral 메모리가 있습니다.</li>
<li>리모트 캐싱은 모든 인스턴스를 통해 공유 캐시를 제공하며, 히트율 향상 및 백엔드 로드 감소</li>
</ul>
<p><code>'use cache: remote'</code>에 대한 시나리오를 컴파일:</p>
<ul>
<li>Rate-limited APIs: 귀하의 업스트림 서비스는 제한이 있거나 요청을 quotas로 타격을 입지</li>
<li>느린 백엔드 보호: 데이터베이스 또는 API는 높은 트래픽의 밑에 bottleneck이 됩니다</li>
<li>비싼 가동: 반복적으로 실행하는 비용으로 인하는 데이타베이스 쿼리 또는 계산</li>
<li>흉내거나 신뢰할 수 없는 서비스: 가끔 실패하거나 가용성 문제가 있는 외부 서비스</li>
</ul>
<p>이 경우, 원격 캐싱의 비용 및 지연은 악화 (한도 오류, 백엔드 오버로드, 높은 compute 청구서 또는 사용자 경험을 향상시켜서만 적용됩니다).</p>
<p>정적 쉘 함량을 위해 <code>use cache</code>은 보통 충분합니다. 상류원이 동시 재발견 요청을 처리할 수 없는 경우 ( rate-limited CMS와 동일), <code>use cache: remote</code>는 공유 캐시 레이어로 작용합니다. 이것은 데이터베이스 앞에 키가치 저장소를 넣어 동일한 패턴이지만 코드에 선언.</p>
<h3 id="how-use-cache-remote-differs-from-use-cache-and-use-cache-private"><code>use cache: remote</code>은 <code>use cache</code>와 <code>use cache: private</code>와 다릅니다.</h3>
<p>Next.js는 세 개의 캐싱 지침을 제공하며, 각 다른 사용 사례를 위해 설계되었습니다.</p>
<table>
<thead>
<tr>
<th>기능</th>
<th><code>use cache</code></th>
<th><code>'use cache: remote'</code></th>
<th><code>'use cache: private'</code></th>
</tr>
</thead>
<tbody><tr>
<td>Server-side 캐싱</td>
<td>In-memory 또는 캐시 핸들러</td>
<td>원격 캐시 핸들러</td>
<td>아무도</td>
</tr>
<tr>
<td>캐시 범위</td>
<td>모든 사용자를 통해 공유</td>
<td>모든 사용자를 통해 공유</td>
<td>Per-client (browser)</td>
</tr>
<tr>
<td>쿠키/헤더를 직접 접근할 수 있습니다.</td>
<td>No (근법으로 전달)</td>
<td>No (근법으로 전달)</td>
<td>예</td>
</tr>
<tr>
<td>Server 캐시 활용</td>
<td>낮은 외부 정적 포탄일 수 있습니다</td>
<td>High (예를 들어 공유)</td>
<td>N/A</td>
</tr>
<tr>
<td>추가 비용</td>
<td>아무도</td>
<td>인프라 (문서, 네트워크)</td>
<td>아무도</td>
</tr>
<tr>
<td>대기권</td>
<td>아무도</td>
<td>캐시 핸들러</td>
<td>아무도</td>
</tr>
<tr>
<td>배포를 통해 Persists</td>
<td>내구성이 있는 캐시 핸들러와</td>
<td>내구성이 있는 캐시 핸들러와</td>
<td>N/A</td>
</tr>
</tbody></table>
<h3 id="persistence-across-deploys">배포를 통해 Persistence</h3>
<p>캐시 항목은 캐시 핸들러가 내구성을 저장 할 때 배포를 통해 지속될 수 있습니다. 생산에서 Turbopack과 함께, <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">캐시 키</a>는 캐시 함수의 코드, Next.js 버전에서 파생되며 코드가 읽을 수있는 실행 환경 변수, 그래서 새로운 배포가 변경되지 않는 동안 입력을 재사용하고 항목이 만료되지 않았거나 유효하지 않은 동안 입력을 재사용합니다. 전체 키 구성에 대한 캐시 키를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handler</a></p>
<p>튼튼한 핸들러는 <code>use cache: remote</code>의 일반적인 케이스이며 호스팅 공급자가 핸들러를 공급하거나 구성하는 경우입니다. 캐시 키는 모든 <code>use cache</code> 기능에 대한 동일한 방법을 구축하므로 <code>use cache</code>에 동일한 적용되므로 내구성 핸들러를 구성하면됩니다. in-memory 핸들러를 사용하면, 항목이 배포를 능가하지 않습니다.</p>
<p>그 입력 중 하나를 변경하는 것은 새로운 키 생성, 이전 항목은 더 이상 도달 할 수 없습니다. 캐시 된 기능을 복원, CMS 클라이언트를 업그레이드, 또는 의존도를 변경하는 것은 새로운 코드가 기대하는 것을 일치하지 않는 값을 생성 할 수 있습니다, 그래서 그 항목은 재조합됩니다.</p>
<h4 id="when-entries-are-not-reused">항목이 재사용되지 않을 때</h4>
<p>Next.js는 모든 환경 변수가 캐시된 코드 읽기를 알 때만 배포를 통해 항목을 재사용합니다. 그렇지 않으면 캐시 키는 빌드 ID를 포함하고, 함수의 항목은 각 배치 후 재조합됩니다. 이 두 가지 경우에 발생합니다 :</p>
<ul>
<li>동적 <code>process.env</code> 액세스 : 캐시 된 기능의 모듈 또는 모듈이 가져 오기, 분석 할 수없는 방법으로 <code>process.env</code>을 읽습니다. 다음의 변수는 영향을 미칠 수 있으므로 Next.js는 이전 배포에서 입력이 여전히 유효하다는 것을 알려지지 않습니다.</li>
<li>webpack 빌드: 캐시 키는 항상 빌드 ID를 포함합니다.</li>
</ul>
<p>배포를 통해 항목 재사용을 유지하려면, 캐시 된 코드의 이름으로 환경 변수를 읽어보십시오:</p>
<pre data-lang='ts title="lib/config.ts"'><code>// Reusable across deploys, the variable name is known at build time
const apiUrl = process.env.API_URL

// Not reusable across deploys, any variable could be read
const region = process.env[regionKey]
const settings = loadSettings(process.env)</code></pre>
<p>해당 경우 배포에 걸쳐 지속되는 데이터에 대해서는 <a href="#/docs/app/api-reference/functions/unstable_cache">unstable_cache</a>을 사용하지 않고 <a href="#/docs/app/api-reference/functions/fetch">fetch</a> 함수를 사용하지 않거나 <code>fetch</code> 캐시에 의존합니다.</p>
<h3 id="caching-with-runtime-data">실행 데이터와 캐싱</h3>
<p><code>use cache</code>과 <code>'use cache: remote'</code> 모두는 쿠키나 검색패러와 같은 런타임값을 직접 추출할 수 없습니다. 이러한 값을 추출하고 함수를 캐시하는 인수로 전달할 수 있습니다. 이 패턴에 대한 런타임 데이터와 참조하세요. <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">↗ with runtime data</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>use cache</code> 상점 항목에 메모리. 서버 환경에서 메모리는 인스턴스 사이에 공유되지 않고 일반적으로 요청을 제공 한 후 파괴되어, 런타임 캐싱을 위해 빈번한 캐시 미트에 이어를 이끌고 있습니다.</p>
</blockquote>
<h3 id="cache-key-considerations">캐시 키 고려 사항</h3>
<p>캐시 키에 포함되는 값에 대해 생각하십시오. 각 고유 값은 캐시 사용량을 줄이기 위해 별도의 캐시 항목을 만듭니다. 검색 필터와이 예제를 고려하십시오.</p>
<pre data-lang='tsx title="app/products/[category]/page.tsx"'><code>import { Suspense } from 'react'

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise&lt;{ category: string }&gt;
  searchParams: Promise&lt;{ minPrice?: string }&gt;
}) {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;ProductList params={params} searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function ProductList({
  params,
  searchParams,
}: {
  params: Promise&lt;{ category: string }&gt;
  searchParams: Promise&lt;{ minPrice?: string }&gt;
}) {
  const { category } = await params

  const { minPrice } = await searchParams

  // Cache only on category (few unique values)
  // Don't include price filter (many unique values)
  const products = await getProductsByCategory(category)

  // Filter price in memory instead of creating cache entries
  // for every price value
  const filtered = minPrice
    ? products.filter((p) =&gt; p.price &gt;= parseFloat(minPrice))
    : products

  return &lt;div&gt;{/* render filtered products */}&lt;/div&gt;
}

async function getProductsByCategory(category: string) {
  'use cache: remote'
  // Only category is part of the cache key
  // Much better utilization than caching every price filter value
  return db.products.findByCategory(category)
}</code></pre>
<p>이 예에서 원격 핸들러는 캐시 입력 당 더 많은 데이터를 저장합니다 ( 범주의 모든 제품) 더 나은 캐시 히트 속도를 달성하기 위해. 이것은 캐시 미트 (당신의 백엔드를 유지)의 비용을 초과 할 때 가치가있다. 더 큰 항목의 저장 비용을 설명합니다.</p>
<p>동일한 원리는 사용자 별 데이터에 적용합니다. 직접 캐싱 per-user 데이터보다 Rather, 사용자가 캐시에 공유 된 데이터를 결정하는 데 선호도를 사용합니다.</p>
<p>예를 들어, 사용자가 세션에 언어 선호를 가지고 있다면, 그 선호도를 추출하고 공유 콘텐츠를 캐시하는 데 사용 :</p>
<ul>
<li>대신 원격 캐싱 <code>getUserProfile(sessionID)</code>, 이는 사용자당 하나의 항목을 만듭니다</li>
<li>Remote cache <code>getCMSContent(language)</code> 을 작성하여 언어당 한 항목 만들기</li>
</ul>
<pre data-lang='tsx title="app/components/welcome-message.tsx"'><code>import { cookies } from 'next/headers'
import { cacheLife } from 'next/cache'

export async function WelcomeMessage() {
  // Extract the language preference (not unique per user)
  const language = (await cookies()).get('language')?.value || 'en'

  // Cache based on language (few unique values: en, es, fr, de, etc.)
  // All users who prefer 'en' share the same cache entry
  const content = await getCMSContent(language)

  return &lt;div&gt;{content.welcomeMessage}&lt;/div&gt;
}

async function getCMSContent(language: string) {
  'use cache: remote'
  cacheLife({ expire: 3600 })
  // Creates ~10-50 cache entries (one per language)
  // instead of thousands (one per user)
  return cms.getHomeContent(language)
}</code></pre>
<p>이 방법은 동일한 언어를 사용하는 모든 사용자는 캐시 입력을 공유하고 캐시 사용 개선 및 CMS에서 부하를 줄입니다.</p>
<p>패턴은 두 가지 예와 동일합니다. 몇몇의 고유 값 (category vs. price, language vs. user ID), 그 치수에 캐시, 필터를 찾아 메모리에 나머지를 선택합니다.</p>
<p><code>getUserProfile</code>에 의해 사용되는 서비스는 프런트로드를 스케일 할 수 없습니다. <code>use cache</code> 지시어를 사용하여 <code>cacheLife</code>을 in-memory 캐싱에 사용할 수 있습니다. 그러나 대부분의 사용자 데이터의 경우 소스에서 직접 fetch하고 싶습니다 (이렇게 위의 가이드라인에 언급 된 키 / 값 저장소에 감싸는).</p>
<p><a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a>만 사용하면 규정 요건을 준수하거나 runtime data를 인수로 전달할 수 없습니다.</p>
<h3 id="nesting-rules">둥지 규칙</h3>
<p>원격 캐시는 특정 배열 규칙이 있습니다:</p>
<ul>
<li>원격 캐시는 다른 원격 캐시 (<code>'use cache: remote'</code>) 안에 배열될 수 있습니다</li>
<li>원격 캐시는 일반 캐시 (<code>'use cache'</code>) 내부에 배열 될 수 있습니다.</li>
<li>원격 캐시는 개인 캐시 (<code>'use cache: private'</code>) 내부에 배열 할 수 없습니다</li>
<li>개인 캐시는 원격 캐시 안쪽에 배열할 수 없습니다</li>
</ul>
<pre data-lang="tsx"><code>// VALID: Remote inside remote
async function outerRemote() {
  'use cache: remote'
  const result = await innerRemote()
  return result
}

async function innerRemote() {
  'use cache: remote'
  return getData()
}

// VALID: Remote inside regular cache
async function outerCache() {
  'use cache'
  // The inner remote cache will work when deferred to request time
  const result = await innerRemote()
  return result
}

async function innerRemote() {
  'use cache: remote'
  return getData()
}

// INVALID: Remote inside private
async function outerPrivate() {
  'use cache: private'
  const result = await innerRemote() // Error!
  return result
}

async function innerRemote() {
  'use cache: remote'
  return getData()
}

// INVALID: Private inside remote
async function outerRemote() {
  'use cache: remote'
  const result = await innerPrivate() // Error!
  return result
}

async function innerPrivate() {
  'use cache: private'
  return getData()
}</code></pre>
<h2 id="examples">예제</h2>
<p>다음 예제는 <code>'use cache: remote'</code>을 사용하는 일반적인 패턴을 보여줍니다. <code>cacheLife</code> 매개 변수 (<code>stale</code>, <code>revalidate</code>, <code>expire</code>)에 대한 자세한 내용은 <code>cacheLife</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife">↗ cacheLife API reference</a></p>
<h3 id="with-user-preferences">사용자 선호도와</h3>
<p>사용자의 통화 선호도에 따라 Cache 제품 가격. 통화가 쿠키에 저장되기 때문에, 이 컴포넌트는 요청 시간에 렌더링합니다. 원격 캐싱은 같은 통화가 캐시 된 가격을 공유하고 서버가없는 환경에서 모든 사용자가 동일한 원격 캐시를 공유하기 때문에 여기에 귀중합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheTag, cacheLife } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export default async function ProductPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;ProductDetails id={id} /&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading price...&lt;/div&gt;}&gt;
        &lt;ProductPrice productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

function ProductDetails({ id }: { id: string }) {
  return &lt;div&gt;Product: {id}&lt;/div&gt;
}

async function ProductPrice({ productId }: { productId: string }) {
  // Reading cookies defers this component to request time
  const currency = (await cookies()).get('currency')?.value ?? 'USD'

  // Cache the price per product and currency combination
  // All users with the same currency share this cache entry
  const price = await getProductPrice(productId, currency)

  return (
    &lt;div&gt;
      Price: {price} {currency}
    &lt;/div&gt;
  )
}

async function getProductPrice(productId: string, currency: string) {
  'use cache: remote'
  cacheTag(\`product-price-\${productId}\`)
  cacheLife({ expire: 3600 }) // 1 hour

  // Cached per (productId, currency) - few currencies means high cache utilization
  return db.products.getPrice(productId, currency)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheTag, cacheLife } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export default async function ProductPage({ params }) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;ProductDetails id={id} /&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading price...&lt;/div&gt;}&gt;
        &lt;ProductPrice productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

function ProductDetails({ id }) {
  return &lt;div&gt;Product: {id}&lt;/div&gt;
}

async function ProductPrice({ productId }) {
  // Reading cookies defers this component to request time
  const currency = (await cookies()).get('currency')?.value ?? 'USD'

  // Cache the price per product and currency combination
  // All users with the same currency share this cache entry
  const price = await getProductPrice(productId, currency)

  return (
    &lt;div&gt;
      Price: {price} {currency}
    &lt;/div&gt;
  )
}

async function getProductPrice(productId, currency) {
  'use cache: remote'
  cacheTag(\`product-price-\${productId}\`)
  cacheLife({ expire: 3600 }) // 1 hour

  // Cached per (productId, currency) - few currencies means high cache utilization
  return db.products.getPrice(productId, currency)
}</code></pre>
<h3 id="reducing-database-load">데이터베이스 부하를 줄이는</h3>
<p>Cache 비싼 데이터베이스 쿼리, 데이터베이스에 부하를 줄입니다. 이 예에서 <code>cookies()</code>, <code>headers()</code> 또는 <code>searchParams</code>에 액세스하지 않습니다. 우리는 정적 쉘에 이러한 통계를 포함하지 않는 요구 사항이 있다면, 우리는 <a href="#/docs/app/api-reference/functions/connection">connection()</a>을 사용하여 명시적으로 요청 시간을 갖추게 할 수 있습니다.</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'
import { cacheLife, cacheTag } from 'next/cache'

export default function DashboardPage() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading stats...&lt;/div&gt;}&gt;
      &lt;DashboardStats /&gt;
    &lt;/Suspense&gt;
  )
}

async function DashboardStats() {
  // Defer to request time
  await connection()

  const stats = await getGlobalStats()

  return &lt;StatsDisplay stats={stats} /&gt;
}

async function getGlobalStats() {
  'use cache: remote'
  cacheTag('global-stats')
  cacheLife({ expire: 60 }) // 1 minute

  // This expensive database query is cached and shared across all users,
  // reducing load on your database
  const stats = await db.analytics.aggregate({
    total_users: 'count',
    active_sessions: 'count',
    revenue: 'sum',
  })

  return stats
}</code></pre>
<p>이 설정으로, 당신의 업스트림 데이터베이스는 몇 명의 사용자가 대시보드를 방문한 것에 관계없이 분 당 가장 하나의 요청을 볼 수 있습니다.</p>
<h3 id="api-responses-in-streaming-contexts">스트리밍 컨텍스트에서 API 응답</h3>
<p>스트리밍 또는 동적 작업 후의 Cache API 응답:</p>
<pre data-lang='tsx title="app/feed/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'
import { cacheLife, cacheTag } from 'next/cache'

export default async function FeedPage() {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
        &lt;FeedItems /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function FeedItems() {
  // Defer to request time
  await connection()

  const items = await getFeedItems()

  return items.map((item) =&gt; &lt;FeedItem key={item.id} item={item} /&gt;)
}

async function getFeedItems() {
  'use cache: remote'
  cacheTag('feed-items')
  cacheLife({ expire: 120 }) // 2 minutes

  // This API call is cached, reducing requests to your external service
  const response = await fetch('https://api.example.com/feed')
  return response.json()
}</code></pre>
<h3 id="computed-data-after-dynamic-checks">동적 체크 후 Computed 데이터</h3>
<p>동적 보안 또는 기능 체크 후 발생 하는 캐시 비싼 계산:</p>
<pre data-lang='tsx title="app/reports/page.tsx"'><code>import { connection } from 'next/server'
import { cacheLife } from 'next/cache'

export default async function ReportsPage() {
  // Defer to request time (for security check)
  await connection()

  const report = await generateReport()

  return &lt;ReportViewer report={report} /&gt;
}

async function generateReport() {
  'use cache: remote'
  cacheLife({ expire: 3600 }) // 1 hour

  // This expensive computation is cached and shared across all authorized users,
  // avoiding repeated calculations
  const data = await db.transactions.findMany()

  return {
    totalRevenue: calculateRevenue(data),
    topProducts: analyzeProducts(data),
    trends: calculateTrends(data),
  }
}</code></pre>
<h3 id="mixed-caching-strategies">혼합 캐싱 전략</h3>
<p>최적의 성능을 위한 정적, 원격 및 개인 캐싱을 결합:</p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'

// Static product data - prerendered at build time
async function getProduct(id: string) {
  'use cache'
  cacheTag(\`product-\${id}\`)

  // This is cached at build time and shared across all users
  return db.products.find({ where: { id } })
}

// Shared pricing data - cached at runtime in remote handler
async function getProductPrice(id: string) {
  'use cache: remote'
  cacheTag(\`product-price-\${id}\`)
  cacheLife({ expire: 300 }) // 5 minutes

  // This is cached at runtime and shared across all users
  return db.products.getPrice({ where: { id } })
}

// User-specific recommendations - private cache per user
async function getRecommendations(productId: string) {
  'use cache: private'
  cacheLife({ expire: 60 }) // 1 minute

  const sessionId = (await cookies()).get('session-id')?.value

  // This is cached per-user and never shared
  return db.recommendations.findMany({
    where: { productId, sessionId },
  })
}

export default async function ProductPage({ params }) {
  const { id } = await params

  // Static product data
  const product = await getProduct(id)

  return (
    &lt;div&gt;
      &lt;ProductDetails product={product} /&gt;

      {/* Dynamic shared price */}
      &lt;Suspense fallback={&lt;PriceSkeleton /&gt;}&gt;
        &lt;ProductPriceComponent productId={id} /&gt;
      &lt;/Suspense&gt;

      {/* Dynamic personalized recommendations */}
      &lt;Suspense fallback={&lt;RecommendationsSkeleton /&gt;}&gt;
        &lt;ProductRecommendations productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

function ProductDetails({ product }) {
  return (
    &lt;div&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;{product.description}&lt;/p&gt;
    &lt;/div&gt;
  )
}

async function ProductPriceComponent({ productId }) {
  // Defer to request time
  await connection()

  const price = await getProductPrice(productId)
  return &lt;div&gt;Price: \${price}&lt;/div&gt;
}

async function ProductRecommendations({ productId }) {
  const recommendations = await getRecommendations(productId)
  return &lt;RecommendationsList items={recommendations} /&gt;
}

function PriceSkeleton() {
  return &lt;div&gt;Loading price...&lt;/div&gt;
}

function RecommendationsSkeleton() {
  return &lt;div&gt;Loading recommendations...&lt;/div&gt;
}

function RecommendationsList({ items }) {
  return (
    &lt;ul&gt;
      {items.map((item) =&gt; (
        &lt;li key={item.id}&gt;{item.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>원격 캐시는 서버 측 캐시 핸들러에 저장되며 모든 사용자를 통해 공유됩니다.</li>
<li>'<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: remote'은 <code>use cache</code>가 서버 측 캐시를 조회하지 않을 수 있는 정적 쉘 밖에 작동합니다.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag()</a> 및 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag()</a>를 사용하여 원격 캐시를 잘못 유효하게하십시오.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife()</a>을 사용하여 캐시 만료를 구성</li>
<li>사용자별 데이터의 경우 <a href="#/docs/app/api-reference/directives/use-cache-private">'use cache: private'</a> 대신 <code>'use cache: remote'</code>를 사용하십시오.</li>
<li>원격 캐시는 computed 또는 fetched 데이터 서버 측을 저장해서 근원 짐을 감소시킵니다</li>
</ul>
</blockquote>
<h2 id="platform-support">플랫폼 지원</h2>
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
<td>예</td>
</tr>
</tbody></table>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>"use cache: remote"</code>은 캐시 컴포넌트 기능으로 활성화됩니다.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li>캐시를 사용: 개인: "<a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>" 지시어를 사용하여 runtime request APIs에 접근하는 함수를 캐시하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Next.js에서 캐시 지시를 사용하는 사용자 정의 캐시 핸들러 구성.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
<li>연결: 연결 기능을 위한 API 참고. <a href="#/docs/app/api-reference/functions/connection">↗ connection</a></li>
</ul>
`,
  en: `<p>While the <code>use cache</code> directive is sufficient for most application needs, you might notice that cached operations are re-running more often than expected, or that your upstream services (CMS, databases, external APIs) are getting more hits than you'd expect. This can happen because <code>use cache</code> stores entries in-memory, which has inherent limitations:</p>
<ul>
<li>Cache entries being evicted to make room for new ones</li>
<li>Memory constraints in your deployment environment</li>
<li>Cache not persisting across requests or server restarts</li>
</ul>
<p>Note that <code>use cache</code> still provides value beyond server-side caching: it informs Next.js what can be prefetched and defines stale times for client-side navigation.</p>
<p>The <code>'use cache: remote'</code> directive lets you declaratively specify that a cached output should be stored in a remote cache instead of in-memory, providing durable caching shared across all server instances. This comes with tradeoffs: infrastructure cost and network latency during cache lookups.</p>
<h2 id="usage">Usage</h2>
<p>To use <code>'use cache: remote'</code>, enable the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> flag in your <code>next.config.ts</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>Then add <code>'use cache: remote'</code> to the functions or components where you've determined remote caching is justified. The handler implementation is configured via <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a>, though hosting providers should typically provide this automatically. If you're self-hosting, see the <code>cacheHandlers</code> configuration reference to set up your cache storage.</p>
<h3 id="when-to-avoid-remote-caching">When to avoid remote caching</h3>
<ul>
<li>If you already have a server-side cache key-value store wrapping your data layer, <code>use cache</code> may be sufficient to include data in the static shell without adding another caching layer</li>
<li>If operations are already fast (&lt; 50ms) due to proximity or local access, the remote cache lookup might not improve performance</li>
<li>If cache keys have mostly unique values per request (search filters, price ranges, user-specific parameters), cache utilization will be near-zero</li>
<li>If data changes frequently (seconds to minutes), cache hits will quickly go stale, leading to frequent misses and waiting for upstream revalidation</li>
</ul>
<h3 id="when-remote-caching-makes-sense">When remote caching makes sense</h3>
<p>Remote caching provides the most value when content is deferred to request time (outside the static shell). This typically happens when a component accesses request values like <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>, <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a>, or <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a>, placing it inside a Suspense boundary. In this context:</p>
<ul>
<li>Each request executes the component and looks up the cache</li>
<li>In serverless environments, each instance has its own ephemeral memory with low cache hit rates</li>
<li>Remote caching provides a shared cache across all instances, improving hit rates and reducing backend load</li>
</ul>
<p>Compelling scenarios for <code>'use cache: remote'</code>:</p>
<ul>
<li><strong>Rate-limited APIs</strong>: Your upstream service has rate limits or request quotas that you risk hitting</li>
<li><strong>Protecting slow backends</strong>: Your database or API becomes a bottleneck under high traffic</li>
<li><strong>Expensive operations</strong>: Database queries or computations that are costly to run repeatedly</li>
<li><strong>Flaky or unreliable services</strong>: External services that occasionally fail or have availability issues</li>
</ul>
<p>In these cases, the cost and latency of remote caching is justified by avoiding worse outcomes (rate limit errors, backend overload, high compute bills, or degraded user experience).</p>
<p>For static shell content, <code>use cache</code> is usually sufficient. If your upstream source can't handle concurrent revalidation requests (like a rate-limited CMS), <code>use cache: remote</code> acts as a shared cache layer. This is the same pattern as putting a key-value store in front of a database, but declared in code.</p>
<h3 id="how-use-cache-remote-differs-from-use-cache-and-use-cache-private">How <code>use cache: remote</code> differs from <code>use cache</code> and <code>use cache: private</code></h3>
<p>Next.js provides three caching directives, each designed for different use cases:</p>
<table>
<thead>
<tr>
<th>Feature</th>
<th><code>use cache</code></th>
<th><code>'use cache: remote'</code></th>
<th><code>'use cache: private'</code></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Server-side caching</strong></td>
<td>In-memory or cache handler</td>
<td>Remote cache handler</td>
<td>None</td>
</tr>
<tr>
<td><strong>Cache scope</strong></td>
<td>Shared across all users</td>
<td>Shared across all users</td>
<td>Per-client (browser)</td>
</tr>
<tr>
<td><strong>Can access cookies/headers directly</strong></td>
<td>No (must pass as arguments)</td>
<td>No (must pass as arguments)</td>
<td>Yes</td>
</tr>
<tr>
<td><strong>Server cache utilization</strong></td>
<td>May be low outside static shell</td>
<td>High (shared across instances)</td>
<td>N/A</td>
</tr>
<tr>
<td><strong>Additional costs</strong></td>
<td>None</td>
<td>Infrastructure (storage, network)</td>
<td>None</td>
</tr>
<tr>
<td><strong>Latency impact</strong></td>
<td>None</td>
<td>Cache handler lookup</td>
<td>None</td>
</tr>
<tr>
<td><strong>Persists across deploys</strong></td>
<td>With a durable cache handler</td>
<td>With a durable cache handler</td>
<td>N/A</td>
</tr>
</tbody></table>
<h3 id="persistence-across-deploys">Persistence across deploys</h3>
<p>Cache entries can persist across deploys when the <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handler</a> that stores them is durable. In production builds with Turbopack, the cache key is derived from the cached function's code, the Next.js version, and the runtime environment variables that code reads, so a new deploy reuses an entry while those inputs are unchanged and the entry hasn't expired or been invalidated. See <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">Cache keys</a> for the full key composition.</p>
<p>A durable handler is the usual case for <code>use cache: remote</code>, where the hosting provider supplies the handler or you configure one. The cache key is built the same way for every <code>use cache</code> function, so the same applies to <code>use cache</code> if you configure a durable handler for it. With the in-memory handler, entries do not outlive the deployment.</p>
<p>A deploy that changes one of those inputs produces new keys, and the previous entries are no longer reachable. Refactoring a cached function, upgrading a CMS client, or changing a dependency could produce a value that doesn't match what the new code expects, so those entries are recomputed.</p>
<h4 id="when-entries-are-not-reused">When entries are not reused</h4>
<p>Next.js reuses an entry across deploys only when it knows every environment variable the cached code reads. Otherwise the cache key includes the build ID, and the function's entries are recomputed after each deploy. This happens in two cases:</p>
<ul>
<li><strong>Dynamic <code>process.env</code> access</strong>: The cached function's module, or a module it imports, reads <code>process.env</code> in a way that can't be analyzed statically. Any variable could affect the result, so Next.js cannot tell whether an entry from a previous deploy is still valid.</li>
<li><strong>webpack builds</strong>: The cache key always includes the build ID.</li>
</ul>
<p>To keep entries reusable across deploys, read environment variables by name in cached code:</p>
<pre data-lang='ts title="lib/config.ts"'><code>// Reusable across deploys, the variable name is known at build time
const apiUrl = process.env.API_URL

// Not reusable across deploys, any variable could be read
const region = process.env[regionKey]
const settings = loadSettings(process.env)</code></pre>
<p>For data that must persist across deploys in those cases, use <a href="#/docs/app/api-reference/functions/unstable_cache"><code>unstable_cache</code></a> for non-<code>fetch</code> functions, or rely on the <a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code></a> cache.</p>
<h3 id="caching-with-runtime-data">Caching with runtime data</h3>
<p>Both <code>use cache</code> and <code>'use cache: remote'</code> can't access runtime values like cookies or search params directly. You can extract these values and pass them as arguments to cached functions. See <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">with runtime data</a> for this pattern.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>use cache</code> stores entries in-memory. In serverless environments, memory is not shared between instances and is typically destroyed after serving a request, leading to frequent cache misses for runtime caching.</p>
</blockquote>
<h3 id="cache-key-considerations">Cache key considerations</h3>
<p>Be thoughtful about which values you include in cache keys. Each unique value creates a separate cache entry, reducing cache utilization. Consider this example with search filters:</p>
<pre data-lang='tsx title="app/products/[category]/page.tsx"'><code>import { Suspense } from 'react'

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise&lt;{ category: string }&gt;
  searchParams: Promise&lt;{ minPrice?: string }&gt;
}) {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
      &lt;ProductList params={params} searchParams={searchParams} /&gt;
    &lt;/Suspense&gt;
  )
}

async function ProductList({
  params,
  searchParams,
}: {
  params: Promise&lt;{ category: string }&gt;
  searchParams: Promise&lt;{ minPrice?: string }&gt;
}) {
  const { category } = await params

  const { minPrice } = await searchParams

  // Cache only on category (few unique values)
  // Don't include price filter (many unique values)
  const products = await getProductsByCategory(category)

  // Filter price in memory instead of creating cache entries
  // for every price value
  const filtered = minPrice
    ? products.filter((p) =&gt; p.price &gt;= parseFloat(minPrice))
    : products

  return &lt;div&gt;{/* render filtered products */}&lt;/div&gt;
}

async function getProductsByCategory(category: string) {
  'use cache: remote'
  // Only category is part of the cache key
  // Much better utilization than caching every price filter value
  return db.products.findByCategory(category)
}</code></pre>
<p>In this example, the remote handler stores more data per cache entry (all products in a category) to achieve better cache hit rates. This is worth it when the cost of cache misses (hitting your backend) outweighs the storage cost of larger entries.</p>
<p>The same principle applies to user-specific data. Rather than caching per-user data directly, use user preferences to determine what shared data to cache.</p>
<p>For example, if users have a language preference in their session, extract that preference and use it to cache shared content:</p>
<ul>
<li>Instead of remote caching <code>getUserProfile(sessionID)</code>, which creates one entry per user</li>
<li>Remote cache <code>getCMSContent(language)</code> to create one entry per language</li>
</ul>
<pre data-lang='tsx title="app/components/welcome-message.tsx"'><code>import { cookies } from 'next/headers'
import { cacheLife } from 'next/cache'

export async function WelcomeMessage() {
  // Extract the language preference (not unique per user)
  const language = (await cookies()).get('language')?.value || 'en'

  // Cache based on language (few unique values: en, es, fr, de, etc.)
  // All users who prefer 'en' share the same cache entry
  const content = await getCMSContent(language)

  return &lt;div&gt;{content.welcomeMessage}&lt;/div&gt;
}

async function getCMSContent(language: string) {
  'use cache: remote'
  cacheLife({ expire: 3600 })
  // Creates ~10-50 cache entries (one per language)
  // instead of thousands (one per user)
  return cms.getHomeContent(language)
}</code></pre>
<p>This way all users who prefer the same language share a cache entry, improving cache utilization and reducing load on your CMS.</p>
<p>The pattern is the same in both examples: find the dimension with fewer unique values (category vs. price, language vs. user ID), cache on that dimension, and filter or select the rest in memory.</p>
<p>If the service used by <code>getUserProfile</code> cannot scale with your frontend load, you may still be able to use the <code>use cache</code> directive with a short <code>cacheLife</code> for in-memory caching. However, for most user data, you likely want to fetch directly from the source (which might already be wrapped in a key/value store as mentioned in the guidelines above).</p>
<p>Only use <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a> if you have compliance requirements or can't refactor to pass runtime data as arguments.</p>
<h3 id="nesting-rules">Nesting rules</h3>
<p>Remote caches have specific nesting rules:</p>
<ul>
<li>Remote caches <strong>can</strong> be nested inside other remote caches (<code>'use cache: remote'</code>)</li>
<li>Remote caches <strong>can</strong> be nested inside regular caches (<code>'use cache'</code>)</li>
<li>Remote caches <strong>cannot</strong> be nested inside private caches (<code>'use cache: private'</code>)</li>
<li>Private caches <strong>cannot</strong> be nested inside remote caches</li>
</ul>
<pre data-lang="tsx"><code>// VALID: Remote inside remote
async function outerRemote() {
  'use cache: remote'
  const result = await innerRemote()
  return result
}

async function innerRemote() {
  'use cache: remote'
  return getData()
}

// VALID: Remote inside regular cache
async function outerCache() {
  'use cache'
  // The inner remote cache will work when deferred to request time
  const result = await innerRemote()
  return result
}

async function innerRemote() {
  'use cache: remote'
  return getData()
}

// INVALID: Remote inside private
async function outerPrivate() {
  'use cache: private'
  const result = await innerRemote() // Error!
  return result
}

async function innerRemote() {
  'use cache: remote'
  return getData()
}

// INVALID: Private inside remote
async function outerRemote() {
  'use cache: remote'
  const result = await innerPrivate() // Error!
  return result
}

async function innerPrivate() {
  'use cache: private'
  return getData()
}</code></pre>
<h2 id="examples">Examples</h2>
<p>The following examples demonstrate common patterns for using <code>'use cache: remote'</code>. For details about <code>cacheLife</code> parameters (<code>stale</code>, <code>revalidate</code>, <code>expire</code>), see the <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code> API reference</a>.</p>
<h3 id="with-user-preferences">With user preferences</h3>
<p>Cache product pricing based on the user's currency preference. Since the currency is stored in a cookie, this component renders at request time. Remote caching is valuable here because all users with the same currency share the cached price, and in serverless environments, all instances share the same remote cache.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheTag, cacheLife } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export default async function ProductPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;ProductDetails id={id} /&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading price...&lt;/div&gt;}&gt;
        &lt;ProductPrice productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

function ProductDetails({ id }: { id: string }) {
  return &lt;div&gt;Product: {id}&lt;/div&gt;
}

async function ProductPrice({ productId }: { productId: string }) {
  // Reading cookies defers this component to request time
  const currency = (await cookies()).get('currency')?.value ?? 'USD'

  // Cache the price per product and currency combination
  // All users with the same currency share this cache entry
  const price = await getProductPrice(productId, currency)

  return (
    &lt;div&gt;
      Price: {price} {currency}
    &lt;/div&gt;
  )
}

async function getProductPrice(productId: string, currency: string) {
  'use cache: remote'
  cacheTag(\`product-price-\${productId}\`)
  cacheLife({ expire: 3600 }) // 1 hour

  // Cached per (productId, currency) - few currencies means high cache utilization
  return db.products.getPrice(productId, currency)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheTag, cacheLife } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export default async function ProductPage({ params }) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;ProductDetails id={id} /&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading price...&lt;/div&gt;}&gt;
        &lt;ProductPrice productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

function ProductDetails({ id }) {
  return &lt;div&gt;Product: {id}&lt;/div&gt;
}

async function ProductPrice({ productId }) {
  // Reading cookies defers this component to request time
  const currency = (await cookies()).get('currency')?.value ?? 'USD'

  // Cache the price per product and currency combination
  // All users with the same currency share this cache entry
  const price = await getProductPrice(productId, currency)

  return (
    &lt;div&gt;
      Price: {price} {currency}
    &lt;/div&gt;
  )
}

async function getProductPrice(productId, currency) {
  'use cache: remote'
  cacheTag(\`product-price-\${productId}\`)
  cacheLife({ expire: 3600 }) // 1 hour

  // Cached per (productId, currency) - few currencies means high cache utilization
  return db.products.getPrice(productId, currency)
}</code></pre>
<h3 id="reducing-database-load">Reducing database load</h3>
<p>Cache expensive database queries, reducing load on your database. In this example, we don't access <code>cookies()</code>, <code>headers()</code>, or <code>searchParams</code>. If we had a requirement to not include these stats in the static shell, we could use <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> to explicitly defer to request time:</p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'
import { cacheLife, cacheTag } from 'next/cache'

export default function DashboardPage() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading stats...&lt;/div&gt;}&gt;
      &lt;DashboardStats /&gt;
    &lt;/Suspense&gt;
  )
}

async function DashboardStats() {
  // Defer to request time
  await connection()

  const stats = await getGlobalStats()

  return &lt;StatsDisplay stats={stats} /&gt;
}

async function getGlobalStats() {
  'use cache: remote'
  cacheTag('global-stats')
  cacheLife({ expire: 60 }) // 1 minute

  // This expensive database query is cached and shared across all users,
  // reducing load on your database
  const stats = await db.analytics.aggregate({
    total_users: 'count',
    active_sessions: 'count',
    revenue: 'sum',
  })

  return stats
}</code></pre>
<p>With this setup, your upstream database sees at most one request per minute, regardless of how many users visit the dashboard.</p>
<h3 id="api-responses-in-streaming-contexts">API responses in streaming contexts</h3>
<p>Cache API responses that are fetched during streaming or after dynamic operations:</p>
<pre data-lang='tsx title="app/feed/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'
import { cacheLife, cacheTag } from 'next/cache'

export default async function FeedPage() {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;
        &lt;FeedItems /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function FeedItems() {
  // Defer to request time
  await connection()

  const items = await getFeedItems()

  return items.map((item) =&gt; &lt;FeedItem key={item.id} item={item} /&gt;)
}

async function getFeedItems() {
  'use cache: remote'
  cacheTag('feed-items')
  cacheLife({ expire: 120 }) // 2 minutes

  // This API call is cached, reducing requests to your external service
  const response = await fetch('https://api.example.com/feed')
  return response.json()
}</code></pre>
<h3 id="computed-data-after-dynamic-checks">Computed data after dynamic checks</h3>
<p>Cache expensive computations that occur after dynamic security or feature checks:</p>
<pre data-lang='tsx title="app/reports/page.tsx"'><code>import { connection } from 'next/server'
import { cacheLife } from 'next/cache'

export default async function ReportsPage() {
  // Defer to request time (for security check)
  await connection()

  const report = await generateReport()

  return &lt;ReportViewer report={report} /&gt;
}

async function generateReport() {
  'use cache: remote'
  cacheLife({ expire: 3600 }) // 1 hour

  // This expensive computation is cached and shared across all authorized users,
  // avoiding repeated calculations
  const data = await db.transactions.findMany()

  return {
    totalRevenue: calculateRevenue(data),
    topProducts: analyzeProducts(data),
    trends: calculateTrends(data),
  }
}</code></pre>
<h3 id="mixed-caching-strategies">Mixed caching strategies</h3>
<p>Combine static, remote, and private caching for optimal performance:</p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { connection } from 'next/server'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'

// Static product data - prerendered at build time
async function getProduct(id: string) {
  'use cache'
  cacheTag(\`product-\${id}\`)

  // This is cached at build time and shared across all users
  return db.products.find({ where: { id } })
}

// Shared pricing data - cached at runtime in remote handler
async function getProductPrice(id: string) {
  'use cache: remote'
  cacheTag(\`product-price-\${id}\`)
  cacheLife({ expire: 300 }) // 5 minutes

  // This is cached at runtime and shared across all users
  return db.products.getPrice({ where: { id } })
}

// User-specific recommendations - private cache per user
async function getRecommendations(productId: string) {
  'use cache: private'
  cacheLife({ expire: 60 }) // 1 minute

  const sessionId = (await cookies()).get('session-id')?.value

  // This is cached per-user and never shared
  return db.recommendations.findMany({
    where: { productId, sessionId },
  })
}

export default async function ProductPage({ params }) {
  const { id } = await params

  // Static product data
  const product = await getProduct(id)

  return (
    &lt;div&gt;
      &lt;ProductDetails product={product} /&gt;

      {/* Dynamic shared price */}
      &lt;Suspense fallback={&lt;PriceSkeleton /&gt;}&gt;
        &lt;ProductPriceComponent productId={id} /&gt;
      &lt;/Suspense&gt;

      {/* Dynamic personalized recommendations */}
      &lt;Suspense fallback={&lt;RecommendationsSkeleton /&gt;}&gt;
        &lt;ProductRecommendations productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

function ProductDetails({ product }) {
  return (
    &lt;div&gt;
      &lt;h1&gt;{product.name}&lt;/h1&gt;
      &lt;p&gt;{product.description}&lt;/p&gt;
    &lt;/div&gt;
  )
}

async function ProductPriceComponent({ productId }) {
  // Defer to request time
  await connection()

  const price = await getProductPrice(productId)
  return &lt;div&gt;Price: \${price}&lt;/div&gt;
}

async function ProductRecommendations({ productId }) {
  const recommendations = await getRecommendations(productId)
  return &lt;RecommendationsList items={recommendations} /&gt;
}

function PriceSkeleton() {
  return &lt;div&gt;Loading price...&lt;/div&gt;
}

function RecommendationsSkeleton() {
  return &lt;div&gt;Loading recommendations...&lt;/div&gt;
}

function RecommendationsList({ items }) {
  return (
    &lt;ul&gt;
      {items.map((item) =&gt; (
        &lt;li key={item.id}&gt;{item.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Remote caches are stored in server-side cache handlers and shared across all users</li>
<li><code>'use cache: remote'</code> works outside the static shell where <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> may not provide server-side cache hits</li>
<li>Use <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag()</code></a> and <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag()</code></a> to invalidate remote caches on-demand</li>
<li>Use <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife()</code></a> to configure cache expiration</li>
<li>For user-specific data, use <a href="#/docs/app/api-reference/directives/use-cache-private"><code>'use cache: private'</code></a> instead of <code>'use cache: remote'</code></li>
<li>Remote caches reduce origin load by storing computed or fetched data server-side</li>
</ul>
</blockquote>
<h2 id="platform-support">Platform Support</h2>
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
<td>Yes</td>
</tr>
</tbody></table>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>"use cache: remote"</code> is enabled with the Cache Components feature.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>: Learn how to use the "use cache: private" directive to cache functions that access runtime request APIs.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Configure custom cache handlers for use cache directives in Next.js.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/connection">connection</a>: API Reference for the connection function.</li>
</ul>
`
})
