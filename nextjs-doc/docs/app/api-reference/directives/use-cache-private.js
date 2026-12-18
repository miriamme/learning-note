registerDocument("/docs/app/api-reference/directives/use-cache-private", {
  ko: `<p><code>'use cache: private'</code> 지시어는 <code>cookies()</code>, <code>headers()</code>, <code>searchParams</code>과 같은 실행시간 요청 API에 접근할 수 있는 기능을 허용한다. 생산에서, 한 요청 내에서 일치 통화는 동일한 결과를 재사용 할 수 있지만 Next.js는 요청을 통해 서버 캐시에 저장하지 않습니다. 개발에서 Next.js는 메모리에 저장하고 요청의 쿠키와 헤더에 의해 키워지고, 신선한 결과가 배경에 생성되는 동안 다음 일치하는 요청으로 제공합니다.</p>
<p>클라이언트 라우터는 <code>cacheLife</code>로 구성된 <code>stale</code> 시간 동안 브라우저 메모리에서 렌더링 된 출력을 유지할 수 있습니다. 이 클라이언트 측 캐시는 페이지 재로드의 지속되지 않습니다. <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">↗ stale time</a></p>
<p><code>'use cache: private'</code>에 도달하면:</p>
<ul>
<li>이미 runtime data에 접근하고, runtime access를 외부로 이동하고 인수가 실제적이지 않다는 것을 의미하는 함수를 캐시하고 싶습니다. <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">↗ move the runtime access outside and pass values as arguments</a></li>
<li>서버 캐시에서 제외될 요청 별 데이터가 필요하며, 생산 요청을 통해 persist가 됩니다.</li>
</ul>
<p>개인 캐시 함수는 요청 시간에 실행되며 정적 쉘 생성에서 제외됩니다. 컴포넌트가 그 결과가 필요하기 전에 개인 캐시 기능을 시작하려면 Preloading 데이터를 참조하십시오. <a href="#/docs/app/getting-started/caching#prerendering">↗ static shell</a> <a href="#/docs/app/getting-started/fetching-data#preloading-data">↗ Preloading data</a></p>
<p><code>'use cache: private'</code>의 사용자 정의 캐시 핸들러를 구성 할 수 없습니다.</p>
<p>다른 캐시 지시어의 비교를 위해서는 캐시를 사용하는 방법을 참고하십시오: 사용 캐시와 사용 캐시와 관련된 원격이 다릅니다: 개인. <a href="#/docs/app/api-reference/directives/use-cache-remote#how-use-cache-remote-differs-from-use-cache-and-use-cache-private">↗ 캐시를 사용하는 방법 : 사용 캐시와 사용 캐시와 같은 원격 다릅니다 : 개인</a></p>
<h2 id="usage">사용법</h2>
<p><code>'use cache: private'</code>을 사용하려면 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a> 플래그를 <code>next.config.ts</code> 파일에 사용하세요.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>그런 다음 <code>'use cache: private'</code>을 <code>cacheLife</code> 구성과 함께 함수에 추가하십시오.</p>
<h3 id="basic-example">Basic 예제</h3>
<p>이 예에서 <code>'use cache: private'</code> 범위 내에서 쿠키에 액세스 할 수 있음을 보여줍니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }]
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
      &lt;Suspense fallback={&lt;div&gt;Loading recommendations...&lt;/div&gt;}&gt;
        &lt;Recommendations productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function Recommendations({ productId }: { productId: string }) {
  const recommendations = await getRecommendations(productId)

  return (
    &lt;div&gt;
      {recommendations.map((rec) =&gt; (
        &lt;ProductCard key={rec.id} product={rec} /&gt;
      ))}
    &lt;/div&gt;
  )
}

async function getRecommendations(productId: string) {
  'use cache: private'
  cacheTag(\`recommendations-\${productId}\`)
  cacheLife({ stale: 60 })

  // Access cookies within private cache functions
  const sessionId = (await cookies()).get('session-id')?.value || 'guest'

  return getPersonalizedRecommendations(productId, sessionId)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }]
}

export default async function ProductPage({ params }) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;ProductDetails id={id} /&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading recommendations...&lt;/div&gt;}&gt;
        &lt;Recommendations productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function Recommendations({ productId }) {
  const recommendations = await getRecommendations(productId)

  return (
    &lt;div&gt;
      {recommendations.map((rec) =&gt; (
        &lt;ProductCard key={rec.id} product={rec} /&gt;
      ))}
    &lt;/div&gt;
  )
}

async function getRecommendations(productId) {
  'use cache: private'
  cacheTag(\`recommendations-\${productId}\`)
  cacheLife({ stale: 60 })

  // Access cookies within private cache functions
  const sessionId = (await cookies()).get('session-id')?.value || 'guest'

  return getPersonalizedRecommendations(productId, sessionId)
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>stale</code> 시간은 최소 30 초가 소요됩니다. 1 링크가 작동하기 전에 적어도 5 분이 필요합니다. 이 페이지는 루트의 앱 쉘에 포함될 수 있습니다. 자세한 내용은 <code>cacheLife</code> 사전 렌더링 작업을 참조하십시오. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a> <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior">↗ cacheLife prerendering behavior</a></p>
</blockquote>
<h3 id="configuring-the-client-stale-time">클라이언트 stale 시간 구성</h3>
<p>Private Cache Functions는 경로의 클라이언트 캐시에 <code>stale</code> 시간을 기여합니다. 함수만 요청면의 디듀이먼트를 필요로 하는 경우 <code>cacheLife({ stale: Infinity })</code>를 사용하여 경로의 <code>stale</code> 시간을 낮추기 위해 유지하십시오. <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<p>Next.js는 경로의 캐시 항목에서 가장 짧은 <code>stale</code> 시간을 사용하므로 다른 캐시 또는 경로 설정은 여전히 무한한 값을 설정할 수 있습니다. <code>stale</code>을 <code>Infinity</code>로 설정하면 생산 요청을 통해 서버에서 개인 결과를 저장하지 않습니다. 클라이언트 라우터가 알려진 간격 후에 개인화 된 출력을 재 유효하게 할 때 finite 값을 사용하십시오.</p>
<h2 id="request-apis-allowed-in-private-caches">개인 캐시에서 허용 된 API 요청</h2>
<p>다음 요청 별 API는 <code>'use cache: private'</code> 함수 안에 사용될 수 있습니다:</p>
<table>
<thead>
<tr>
<th>API</th>
<th><code>use cache</code>에 허용</th>
<th><code>'use cache: private'</code>에 허용</th>
</tr>
</thead>
<tbody><tr>
<td><code>cookies()</code></td>
<td>이름 *</td>
<td>예</td>
</tr>
<tr>
<td><code>headers()</code></td>
<td>이름 *</td>
<td>예</td>
</tr>
<tr>
<td><code>searchParams</code></td>
<td>이름 *</td>
<td>예</td>
</tr>
<tr>
<td><code>connection()</code></td>
<td>이름 *</td>
<td>이름 *</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Note:</strong></p>
<p><a href="#/docs/app/api-reference/functions/connection">connection()</a> API는 <code>use cache</code> 및 <code>'use cache: private'</code> 모두에서 안전하게 캐시 할 수없는 연결 특정 정보를 제공합니다.</p>
</blockquote>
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
<td><code>"use cache: private"</code>은 캐시 컴포넌트 기능으로 활성화됩니다.</td>
</tr>
</tbody></table>
<h2 id="related">관련 문서</h2>
<p>관련 API 참조를 볼 수 있습니다.</p>
<ul>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: 캐시 기능이나 컴포넌트을 위한 캐시 만료 시간을 설정하는 캐시 라이프 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>The <code>'use cache: private'</code> directive allows functions to access runtime request APIs like <code>cookies()</code>, <code>headers()</code>, and <code>searchParams</code> within a cached scope. In production, matching calls within one request can reuse the same result, but Next.js does not store it in a server cache across requests. In development, Next.js stores it in memory, keyed by the request's cookies and headers, and serves it to the next matching request while a fresh result is generated in the background.</p>
<p>The client router can keep the rendered output in browser memory for the <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior"><code>stale</code> time</a> configured with <code>cacheLife</code>. This client-side cache does not persist across page reloads.</p>
<p>Reach for <code>'use cache: private'</code> when:</p>
<ul>
<li>You want to cache a function that already accesses runtime data, and refactoring to <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">move the runtime access outside and pass values as arguments</a> is not practical.</li>
<li>You need request-specific data to be excluded from server caches that persist across production requests.</li>
</ul>
<p>Private Cache Functions run at request time and are excluded from <a href="#/docs/app/getting-started/caching#prerendering">static shell</a> generation. To start a private Cache Function before a component needs its result, see <a href="#/docs/app/getting-started/fetching-data#preloading-data">Preloading data</a>.</p>
<p>It is <strong>not</strong> possible to configure custom cache handlers for <code>'use cache: private'</code>.</p>
<p>For a comparison of the different cache directives, see <a href="#/docs/app/api-reference/directives/use-cache-remote#how-use-cache-remote-differs-from-use-cache-and-use-cache-private">How <code>use cache: remote</code> differs from <code>use cache</code> and <code>use cache: private</code></a>.</p>
<h2 id="usage">Usage</h2>
<p>To use <code>'use cache: private'</code>, enable the <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> flag in your <code>next.config.ts</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig</code></pre>
<p>Then add <code>'use cache: private'</code> to your function along with a <code>cacheLife</code> configuration.</p>
<h3 id="basic-example">Basic example</h3>
<p>In this example, we demonstrate that you can access cookies within a <code>'use cache: private'</code> scope:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }]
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
      &lt;Suspense fallback={&lt;div&gt;Loading recommendations...&lt;/div&gt;}&gt;
        &lt;Recommendations productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function Recommendations({ productId }: { productId: string }) {
  const recommendations = await getRecommendations(productId)

  return (
    &lt;div&gt;
      {recommendations.map((rec) =&gt; (
        &lt;ProductCard key={rec.id} product={rec} /&gt;
      ))}
    &lt;/div&gt;
  )
}

async function getRecommendations(productId: string) {
  'use cache: private'
  cacheTag(\`recommendations-\${productId}\`)
  cacheLife({ stale: 60 })

  // Access cookies within private cache functions
  const sessionId = (await cookies()).get('session-id')?.value || 'guest'

  return getPersonalizedRecommendations(productId, sessionId)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { cacheLife, cacheTag } from 'next/cache'

export async function generateStaticParams() {
  return [{ id: '1' }]
}

export default async function ProductPage({ params }) {
  const { id } = await params

  return (
    &lt;div&gt;
      &lt;ProductDetails id={id} /&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading recommendations...&lt;/div&gt;}&gt;
        &lt;Recommendations productId={id} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}

async function Recommendations({ productId }) {
  const recommendations = await getRecommendations(productId)

  return (
    &lt;div&gt;
      {recommendations.map((rec) =&gt; (
        &lt;ProductCard key={rec.id} product={rec} /&gt;
      ))}
    &lt;/div&gt;
  )
}

async function getRecommendations(productId) {
  'use cache: private'
  cacheTag(\`recommendations-\${productId}\`)
  cacheLife({ stale: 60 })

  // Access cookies within private cache functions
  const sessionId = (await cookies()).get('session-id')?.value || 'guest'

  return getPersonalizedRecommendations(productId, sessionId)
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>stale</code> time must be at least 30 seconds for per-link prefetching to work, and at least 5 minutes for the content to be included in the route's <a href="#/docs/app/glossary#app-shell">App Shell</a>. See <a href="#/docs/app/api-reference/functions/cacheLife#prerendering-behavior"><code>cacheLife</code> prerendering behavior</a> for details.</p>
</blockquote>
<h3 id="configuring-the-client-stale-time">Configuring the client stale time</h3>
<p>Private Cache Functions contribute their <code>stale</code> time to the route's <a href="#/docs/app/glossary#client-cache">Client Cache</a>. If a function only needs request-scoped deduplication, use <code>cacheLife({ stale: Infinity })</code> to keep it from lowering the route's stale time.</p>
<p>Next.js uses the shortest stale time from the route's cache entries, so another cache or route setting can still set a finite value. Setting <code>stale</code> to <code>Infinity</code> does not store the private result on the server across production requests. Use a finite value when the client router should revalidate personalized output after a known interval.</p>
<h2 id="request-apis-allowed-in-private-caches">Request APIs allowed in private caches</h2>
<p>The following request-specific APIs can be used inside <code>'use cache: private'</code> functions:</p>
<table>
<thead>
<tr>
<th>API</th>
<th>Allowed in <code>use cache</code></th>
<th>Allowed in <code>'use cache: private'</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>cookies()</code></td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td><code>headers()</code></td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td><code>searchParams</code></td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td><code>connection()</code></td>
<td>No</td>
<td>No</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Note:</strong></p>
<p>The <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> API is prohibited in both <code>use cache</code> and <code>'use cache: private'</code> as it provides connection-specific information that cannot be safely cached.</p>
</blockquote>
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
<td><code>"use cache: private"</code> is enabled with the Cache Components feature.</td>
</tr>
</tbody></table>
<h2 id="related">Related</h2>
<p>View related API references.</p>
<ul>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>: Learn how to use the cacheLife function to set the cache expiration time for a cached function or component.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
</ul>
`
})
