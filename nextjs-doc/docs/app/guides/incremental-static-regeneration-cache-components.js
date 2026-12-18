registerDocument("/docs/app/guides/incremental-static-regeneration-cache-components", {
  ko: `<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>과 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 가진 Incremental 정체되는 재생 (ISR)는 구조에 포함되지 않은 URL에도 즉시 첫번째 방문을, 줍니다. <a href="#/docs/app/glossary#incremental-static-regeneration-isr">↗ Incremental Static Regeneration (ISR)</a></p>
<p>빌드 중, Partial Prerendering splits 각각 두 개의 부품으로 렌더링합니다.</p>
<ul>
<li>App Shell: 일반적인, URL 데이터에 의존하지 않는 페이지의 재사용 가능한 부분</li>
<li>statically 렌더링 가능한 내용의 나머지 : <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>의 URL에 대한 param-specific prerenders</li>
</ul>
<p><code>generateStaticParams</code>에 포함 된 URL에 대한 방문을 위해 Next.js는 캐시에서 완전히 사전 렌더링 된 페이지를 제공합니다. params가 아니었던 URL에 대한 방문을 위해 Next.js는 App Shell을 즉시 제공하며, 이제 알려진 params와 배경에서 업그레이드합니다. URL에 대한 의문은 캐시에서 업그레이드 된 결과를 얻을 수 있으며, 앱 쉘을 완전히 건너 뛰기.</p>
<p>페이지 라우터에서 <a href="#/docs/app/guides/incremental-static-regeneration">ISR</a> 또는 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">fallback: true</a>을 사용한다면, 이것은 캐시 컴포넌트와 동일합니다.</p>
<p><code>next.config</code>에서 캐시 컴포넌트와 부분 모두 활성화. 의 per-route <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch">prefetch = 'partial'</a> export changes how link to that route is prefetched, 하지만 그것은 업그레이 드 App Shells. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ cacheComponents</a> <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ partialPrefetching</a></p>
<p>Cache 컴포넌트는 미백 UI를 포함 할 수 있는 정적 쉘을 미리 렌더링합니다. <code>generateStaticParams</code>에 의해 반환되지 않은 경로에 대한 Next.js는 수요에 대한 경로를 렌더링하고 ISR 캐시에서 완료 된 결과를 저장 할 수 있습니다.</p>
<p>Partial Prefetching은 URL-specific 렌더링의 앞에 제공되는지 결정합니다.</p>
<ul>
<li>Partial Prefetching: <code>&lt;Suspense&gt;</code> 내부 <code>params</code>을 기다릴 수 있습니다. Next.js는 즉시 비거된 경로에 대한 fallback을 제공 할 수 있으며 URL 별 콘텐츠를 렌더링하고 ISR 캐시에서 완성 된 결과를 저장합니다.</li>
<li>Partial Prefetching: unlisted path의 첫 번째 요청은 URL-specific 렌더링을 완료해야 합니다. <a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a>에 의해 생성된 <code>&lt;Suspense&gt;</code> 경계를 제외한 Await <code>params</code>는 다음 URL에 ISR 항목을 만듭니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;Suspense&gt;</code> 내부 <code>params</code>을 기다리는 부분적인 Prefetching없이 Next.js가 URL 별 ISR 항목을 생성하는 대신 공유 fallback을 계속합니다. 경로에 의해 태칭 된 데이터는 여전히 독립적으로 캐시 될 수 있습니다.</p>
</blockquote>
<pre data-lang='ts highlight={4-5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<h2 id="example">예제</h2>
<p>우리는 레시피 API를 사용하여 범주 레이아웃 및 제품 세부 페이지를 갖춘 제품 카탈로그를 구축 할 것입니다. 이 예제에서 사용되는 리소스를 찾을 수 있습니다. <a href="https://next-recipe-api.vercel.dev/">↗ Recipe API</a></p>
<ul>
<li><a href="https://partial-fallbacks.labs.vercel.dev/">계정 만들기</a></li>
<li><a href="https://github.com/nextjs/partial-fallbacks">Code</a></li>
</ul>
<h3 id="prepare-your-routes">당신의 경로를 준비</h3>
<p><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>을 사용하여 임의 값을 정의합니다. 이 루트를 렌더링 할 때, 파라메 값은 빌드 시간에 알려집니다. 사전 렌더링 프로세스는 요청 시간 API 또는 uncached 데이터에 도달 할 때까지 정적 쉘을 구축합니다. 더 자세한 내용을 확인. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/getting-started/caching#prerendering">↗ Prerendering</a></p>
<p>범주 레이아웃은 두 범주를 렌더링 :</p>
<pre data-lang='tsx highlight={5-8} title="app/[category]/layout.tsx"'><code>import Link from 'next/link'
import { Suspense } from 'react'
import { getCategory, getTopCategories } from '../lib/data'

export async function generateStaticParams() {
  const categories = await getTopCategories()
  return categories.map((c) =&gt; ({ category: c.slug }))
}

async function CategoryHeader({
  params,
}: Pick&lt;LayoutProps&lt;'/[category]'&gt;, 'params'&gt;) {
  const { category } = await params
  const data = await getCategory(category)

  return (
    &lt;div&gt;
      &lt;Link href="/"&gt;&amp;larr; All categories&lt;/Link&gt;
      &lt;h1&gt;{data?.name ?? 'Category'}&lt;/h1&gt;
      {data?.description &amp;&amp; &lt;p&gt;{data.description}&lt;/p&gt;}
    &lt;/div&gt;
  )
}

export default function CategoryLayout(props: LayoutProps&lt;'/[category]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        &lt;CategoryHeader params={props.params} /&gt;
      &lt;/Suspense&gt;
      {props.children}
    &lt;/div&gt;
  )
}</code></pre>
<p><code>CategoryLayout</code>이 prop.<code>params</code>를 기다리지 않는 통지. 대신, 그것은 "Suspense&gt; 내부의 <code>CategoryHeader</code>에 약속합니다. 이때는 언리얼 카테고리에 대한 다음을 위해, .js는 여전히 App Shell을 생성 할 수 있습니다. 카테고리에 대한 경계에서 읽기를 유지 <code>generateStaticParams</code> 커버. 일반적으로 알려진 파라m은 여전히 하나의 URL에 속하므로 Suspense 경계 위의 기대는이 레이아웃의 앱 쉘을 URL에 묶을 것입니다. 이 방법을 파괴하는 경로에 대한 즉각적인 탐색을 참조하십시오. <a href="#/docs/app/guides/instant-navigation">↗ 즉시 탐색</a></p>
<p>제품 페이지는 <code>category</code> 당 하나의 제품을 미리 렌더링합니다. <code>generateStaticParams</code>는 부모 <code>category</code> 패러다임을받습니다.</p>
<pre data-lang='tsx highlight={5-12} title="app/[category]/[product]/page.tsx"'><code>import { Suspense } from 'react'
import Link from 'next/link'
import { getProduct, getPopularProducts } from '../../lib/data'

export async function generateStaticParams({
  params,
}: {
  params: { category: string }
}) {
  const products = await getPopularProducts(params.category)
  return products.map((p) =&gt; ({ product: p.slug }))
}

async function ProductDetails(props: PageProps&lt;'/[category]/[product]'&gt;) {
  const { category, product } = await props.params
  const data = await getProduct(category, product)

  if (!data) {
    return &lt;p&gt;Product not found.&lt;/p&gt;
  }

  return (
    &lt;&gt;
      &lt;Link href={\`/\${category}\`} prefetch={true}&gt;
        &amp;larr; Back to products
      &lt;/Link&gt;
      &lt;h2&gt;{data.name}&lt;/h2&gt;
      &lt;p&gt;\${data.price}&lt;/p&gt;
      &lt;p&gt;{data.description}&lt;/p&gt;
    &lt;/&gt;
  )
}

export default function ProductPage(props: PageProps&lt;'/[category]/[product]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading product...&lt;/div&gt;}&gt;
        &lt;ProductDetails {...props} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>JSX에서 <code>&lt;Suspense&gt;</code> 대신 <a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a> 파일을 사용할 수 있습니다. <code>loading.tsx</code>은 세그먼트 가장자리에 경계를 넣고 <code>&lt;Suspense&gt;</code>를 인라인으로하면 트리에 어디에서나 배치 할 수 있습니다.</p>
</blockquote>
<p>데이터 돕는 모듈 레벨에서 <code>'use cache'</code>을 사용하므로 모든 내보내기 된 기능은 캐시됩니다. 이것은 정적 쉘에 포함 된 결과를 봅시다.</p>
<pre data-lang='ts highlight={1} title="app/lib/data.ts"'><code>'use cache'

const API = 'https://next-recipe-api.vercel.dev'

export async function getCategory(slug: string) {
  const res = await fetch(\`\${API}/categories/\${slug}\`)
  if (!res.ok) return null
  return res.json()
}

export async function getProduct(category: string, slug: string) {
  const res = await fetch(\`\${API}/products/\${category}/\${slug}\`)
  if (!res.ok) return null
  return res.json()
}

export async function getTopCategories() {
  const res = await fetch(\`\${API}/categories\`)
  const categories = await res.json()
  return categories.slice(0, 2)
}

export async function getPopularProducts(category: string) {
  const res = await fetch(\`\${API}/products?category=\${category}\`)
  const products = await res.json()
  return products.slice(0, 1)
}</code></pre>
<p>컴포넌트가 <code>cookies()</code> 또는 <code>headers()</code>와 같은 요청시 API에 액세스하면 <code>&lt;Suspense&gt;</code>에서 포장합니다. prerendering 동안, Next.js는 정적 쉘에서 가장 가까운 fallback을 포함합니다. <code>&lt;Link prefetch={true}&gt;</code>의 컴포넌트을 유지하려면 요청시 액세스 전에 <a href="#/docs/app/api-reference/functions/navigation">navigation()</a>를 기다립니다. prefetch static을 유지하십시오. <a href="#/docs/app/guides/optimizing-prefetching#keep-the-prefetch-static">↗ prefetch 정적 유지</a></p>
<h3 id="at-build-time">빌드 시간에</h3>
<p><code>next build</code>을 실행할 때, Next.js는 각 알려진 범주 (<code>tops</code>, <code>shorts</code>)의 레이아웃을 미리 렌더링하고 <code>await params</code> 스윕을 생산하는 하나의 렌더링을 <code>[category]</code>에 대한 앱 쉘을 생성합니다.</p>
<p>각 카테고리의 각 알려진 제품에 대한 페이지를 미리 렌더링 (짧은 아래쪽, 조깅), 그리고 하나 이상의 렌더링을 기다리고있는 params suspends, [제품]에 대한 앱 쉘을 생성.</p>
<p>다음과 같이</p>
<ul>
<li><code>/tops/tee</code>, <code>/shorts/joggers</code> : 완전 정적 페이지, 알려진 두 개의 패러ms</li>
<li><code>/tops/[product]</code>, <code>/shorts/[product]</code> : 카테고리 헤더 렌더링, 제품 쇼 fallback</li>
<li><code>/[category]/[product]</code>: 둘 다 쇼 fallback</li>
</ul>
<p>쉘의 알 수없는 패러ms는 항상 마지막에, 경로 순서에서. URL은 중간에 알 수없는 세그먼트가 없다, 그래서 <code>/[category]/tee</code> 쉘이 없습니다. 목록없는 범주로 방문 <code>/[category]/[product]</code>, 어떤 제품.</p>
<h3 id="at-runtime">실행 시간에</h3>
<p>방문자는 <code>/tops/tee</code>로 이동합니다. 둘 다 퍼짐이 우선 순위였습니다. 그들은 완전히 정적 페이지를 얻습니다.</p>
<p><code>/tops/overshirt</code>에 처음 방문. 제품 <code>overshirt</code>는 알 수 없지만, 카테고리 <code>tops</code>는 사전 렌더링되었습니다. Next.js는 이미 렌더링 된 카테고리 헤더가있는 <code>/tops/[product]</code> 용 앱 쉘을 제공합니다. 제품 스트림.</p>
<p><code>/shoes/basketball-shoes</code>에 대한 첫 번째 방문. 네이터 퍼머는 우선이었다. Next.js는 <code>/[category]/[product]</code>에 대한 일반적인 앱 쉘을 제공합니다. 카테고리와 제품 스트림 모두.</p>
<p>첫 방문 후 Next.js는 현재 알려진 퍼머와 함께 배경의 경로 렌더링. 같은 URL에 다음 방문자는 업그레이드 된 결과를 가져옵니다.</p>
<p><a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>이 unlisted URL에 입력하면 viewport, Next.js는 클릭하기 전에 배경 업그레이드를 시작하며, 첫 번째 방문으로 업그레이드 된 결과에 대한 내비게이션 땅을 이동합니다.</p>
<p>이 페이지에 링크는 <code>prefetch={true}</code>이 필요합니다. 기본 <code>&lt;Link&gt;</code> prefetches는 앱 쉘 만 동일한 경로 공유에 연결됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p>unlisted params의 앱 쉘은 Next.js 16.3에서 제공됩니다. 이어 버전은 응답을 보내기 전에 전체 서버 렌더링을 기다립니다.</p>
</blockquote>
<h3 id="wait-for-complete-static-output">완전한 정적 출력을 위한 대기</h3>
<p>unlisted 매개변수를 위해, <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation">ensureStatic = 'navigation'</a>는 완전한 정체되는 페이지를 위한 첫번째 요구 대기를 만듭니다. 이 요구 사항 없이 Next.js는 배경에 페이지를 생성하면서 미리 렌더링 된 fallback을 반환 할 수 있습니다. Next.js는 나중에 요청할 수 있는 완료된 페이지를 저장합니다.</p>
<h3 id="what-the-upgrade-produces">업그레이드가 생성 된 것</h3>
<p>첫 방문 후 Next.js는 알려진 퍼머와 트리를 사용하여 컴포넌트 트리를 최대한 멀리 밀어 넣기 위해 배경의 페이지를 렌더링합니다.</p>
<ul>
<li>모든 데이터 액세스가 캐시되고 모든 퍼짐이 해결되면 업그레이드는 완전히 정적 페이지를 생성합니다.</li>
<li>모든 패러글이 해결되었지만 렌더링은 여전히 <code>&lt;Suspense&gt;</code> 경계에 감싸인 데이터 또는 요청 시간 API (<code>cookies()</code>, <code>headers()</code>)에 도달하지 못하지만 업그레이드는 그 미들 백과 캐시 된 페이지를 생성합니다. 요청 시간에 uncached 또는 요청 별 부품 스트림.</li>
</ul>
<h2 id="choosing-what-to-prerender">사전 렌더링을 선택</h2>
<p>모든 경로가 우선적으로 필요 없습니다. 모든 페이지는 미리 렌더링 증가 빌드 작업을 생성하고 저장하고 배포 한 출력을 생산합니다. 다음 배포 전에 방문 할 수 없습니다 많은 경로, 그 일을 불필요.</p>
<p>대신 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>을 사용하여 인기있는 페이지 또는 예측 가능한 콘텐츠와 같은 시간보다 최대한 혜택을 얻는 경로를 미리 정의하십시오. 자주 방문한 루트는 수요가 적고 첫 방문 후 업그레이드 된 것으로, 그래서 당신은 결코 요청할 수없는 페이지에 시간과 저장을 구축하지 않습니다.</p>
<h2 id="coming-from-the-pages-router">페이지 라우터에서</h2>
<p>페이지 라우터에서 마이그레이션하는 경우:</p>
<ul>
<li><code>fallback: true</code> in <code>getStaticPaths</code> maps to Cache Components with Partial Prefetching. 방문객은 <code>&lt;Suspense&gt;</code> fallback을 즉시 얻을 수 있으며 Next.js는 다음 방문을 위한 완료된 경로들을 저장합니다.</li>
<li><a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking">fallback: 'blocking'</a>는 Partial Prefetching 없이 캐시 컴포넌트에 대한 맵을 맵니다. <code>params</code> 외부 <code>&lt;Suspense&gt;</code>를 사용하면 첫 번째 요청은 완료된 경로에 대한 대기를 기대합니다. 다음 방문을 위해 저장합니다.</li>
<li><code>router.isFallback</code>은 필요하지 않습니다. 미리 렌더링 단계는 정적 쉘을 생성하고 <code>'use cache'</code>로 더 성장할 수 있습니다.</li>
<li><code>getStaticProps</code> <code>revalidate</code> 맵 <code>'use cache'</code> <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>.</li>
<li><code>getStaticPaths</code> 지도에서 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>로 변환합니다.</li>
</ul>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li>Cache와 캐싱 전체 캐싱 모델에 대 한 컴포넌트 <a href="#/docs/app/getting-started/caching">↗ Caching with Cache Components</a></li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a> 는 어떤 패기 조합이 우선 순위를 지정하는</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a> 앱 쉘에서 skeleton UI 제공</li>
<li>고급스러운 렌더링 UI를 데이터로 활용한 방법을 배우는 것은 <a href="#/docs/app/guides/streaming">↗ 스트리밍</a></li>
<li>기존 ISR <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">cacheHandler</a>을 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>와 <code>'use cache'</code>를 유지하도록 자체 호스팅 <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ Self-hosting</a></li>
</ul>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>: generateStaticParams 함수에 대한 API 참조.</li>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
</ul>
`,
  en: `<p><a href="#/docs/app/glossary#incremental-static-regeneration-isr">Incremental Static Regeneration (ISR)</a> with <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> gives every route an instant first visit, even for URLs that weren't included in the build.</p>
<p>During build, Partial Prerendering splits each render into two parts:</p>
<ul>
<li>The <strong>App Shell</strong>: the generic, reusable part of the page that doesn't depend on URL data</li>
<li>The rest of the statically renderable content: the param-specific prerenders for the URLs you list in <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></li>
</ul>
<p>For a visit to a URL whose params were included in <code>generateStaticParams</code>, Next.js serves the fully prerendered page from the cache. For a visit to a URL whose params weren't, Next.js serves the App Shell instantly, then upgrades it in the background with the now-known params. Subsequent visits to that URL get the upgraded result from the cache, skipping the App Shell entirely.</p>
<p>If you have used <a href="#/docs/app/guides/incremental-static-regeneration">ISR</a> or <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true"><code>fallback: true</code></a> in the Pages Router, this is the Cache Components equivalent.</p>
<p>Enable both <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> in <code>next.config</code>. The per-route <a href="#/docs/app/api-reference/file-conventions/route-segment-config/prefetch"><code>prefetch = 'partial'</code></a> export changes how links to that route are prefetched, but it doesn't upgrade App Shells.</p>
<p>Cache Components prerenders a static shell that can include fallback UI. For paths not returned by <code>generateStaticParams</code>, Next.js can render the path on demand and store the completed result in the ISR cache.</p>
<p>Partial Prefetching determines whether the fallback is served before the URL-specific render completes:</p>
<ul>
<li><strong>With Partial Prefetching:</strong> You can await <code>params</code> inside <code>&lt;Suspense&gt;</code>. Next.js can immediately serve the fallback for an unlisted path, render the URL-specific content, and store the completed result in the ISR cache.</li>
<li><strong>Without Partial Prefetching:</strong> The first request for an unlisted path must wait for the URL-specific render to complete. Await <code>params</code> outside any <code>&lt;Suspense&gt;</code> boundary, including one created by <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a>, so Next.js creates an ISR entry for that URL.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Without Partial Prefetching, awaiting <code>params</code> inside <code>&lt;Suspense&gt;</code> causes Next.js to keep serving the shared fallback instead of creating a URL-specific ISR entry. Data fetched by the route can still be cached independently.</p>
</blockquote>
<pre data-lang='ts highlight={4-5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<h2 id="example">Example</h2>
<p>We'll build a product catalog with category layouts and product detail pages using the <a href="https://next-recipe-api.vercel.dev/">Recipe API</a>. You can find the resources used in this example here:</p>
<ul>
<li><a href="https://partial-fallbacks.labs.vercel.dev/">Demo</a></li>
<li><a href="https://github.com/nextjs/partial-fallbacks">Code</a></li>
</ul>
<h3 id="prepare-your-routes">Prepare your routes</h3>
<p>Use <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> to define which param values to prerender. When rendering these routes, the param values are known at build time. The prerender process builds a static shell until it reaches a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> or uncached data. See <a href="#/docs/app/getting-started/caching#prerendering">Prerendering</a> for more details.</p>
<p>The category layout prerenders two categories:</p>
<pre data-lang='tsx highlight={5-8} title="app/[category]/layout.tsx"'><code>import Link from 'next/link'
import { Suspense } from 'react'
import { getCategory, getTopCategories } from '../lib/data'

export async function generateStaticParams() {
  const categories = await getTopCategories()
  return categories.map((c) =&gt; ({ category: c.slug }))
}

async function CategoryHeader({
  params,
}: Pick&lt;LayoutProps&lt;'/[category]'&gt;, 'params'&gt;) {
  const { category } = await params
  const data = await getCategory(category)

  return (
    &lt;div&gt;
      &lt;Link href="/"&gt;&amp;larr; All categories&lt;/Link&gt;
      &lt;h1&gt;{data?.name ?? 'Category'}&lt;/h1&gt;
      {data?.description &amp;&amp; &lt;p&gt;{data.description}&lt;/p&gt;}
    &lt;/div&gt;
  )
}

export default function CategoryLayout(props: LayoutProps&lt;'/[category]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;
        &lt;CategoryHeader params={props.params} /&gt;
      &lt;/Suspense&gt;
      {props.children}
    &lt;/div&gt;
  )
}</code></pre>
<p>Notice that <code>CategoryLayout</code> does not <code>await props.params</code> itself. Instead, it passes the <code>params</code> promise to <code>CategoryHeader</code> inside <code>&lt;Suspense&gt;</code>. The <code>await</code> happens inside the boundary, so for unknown categories Next.js can still generate the App Shell. Keep the read inside the boundary even for the categories <code>generateStaticParams</code> covers. A statically known param still belongs to one URL, so awaiting it above the Suspense boundary would tie this layout's App Shell to that URL. See <a href="#/docs/app/guides/instant-navigation">Instant navigation</a> for structuring routes this way.</p>
<p>The product page prerenders one product per category. <code>generateStaticParams</code> receives the parent <code>category</code> param:</p>
<pre data-lang='tsx highlight={5-12} title="app/[category]/[product]/page.tsx"'><code>import { Suspense } from 'react'
import Link from 'next/link'
import { getProduct, getPopularProducts } from '../../lib/data'

export async function generateStaticParams({
  params,
}: {
  params: { category: string }
}) {
  const products = await getPopularProducts(params.category)
  return products.map((p) =&gt; ({ product: p.slug }))
}

async function ProductDetails(props: PageProps&lt;'/[category]/[product]'&gt;) {
  const { category, product } = await props.params
  const data = await getProduct(category, product)

  if (!data) {
    return &lt;p&gt;Product not found.&lt;/p&gt;
  }

  return (
    &lt;&gt;
      &lt;Link href={\`/\${category}\`} prefetch={true}&gt;
        &amp;larr; Back to products
      &lt;/Link&gt;
      &lt;h2&gt;{data.name}&lt;/h2&gt;
      &lt;p&gt;\${data.price}&lt;/p&gt;
      &lt;p&gt;{data.description}&lt;/p&gt;
    &lt;/&gt;
  )
}

export default function ProductPage(props: PageProps&lt;'/[category]/[product]'&gt;) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;div&gt;Loading product...&lt;/div&gt;}&gt;
        &lt;ProductDetails {...props} /&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can also use <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> files instead of <code>&lt;Suspense&gt;</code> in JSX. <code>loading.tsx</code> puts the boundary at the segment edge, while inline <code>&lt;Suspense&gt;</code> lets you place it anywhere in the tree.</p>
</blockquote>
<p>The data helpers use <code>'use cache'</code> at the module level so all exported functions are cached. This lets their results be included in the static shell:</p>
<pre data-lang='ts highlight={1} title="app/lib/data.ts"'><code>'use cache'

const API = 'https://next-recipe-api.vercel.dev'

export async function getCategory(slug: string) {
  const res = await fetch(\`\${API}/categories/\${slug}\`)
  if (!res.ok) return null
  return res.json()
}

export async function getProduct(category: string, slug: string) {
  const res = await fetch(\`\${API}/products/\${category}/\${slug}\`)
  if (!res.ok) return null
  return res.json()
}

export async function getTopCategories() {
  const res = await fetch(\`\${API}/categories\`)
  const categories = await res.json()
  return categories.slice(0, 2)
}

export async function getPopularProducts(category: string) {
  const res = await fetch(\`\${API}/products?category=\${category}\`)
  const products = await res.json()
  return products.slice(0, 1)
}</code></pre>
<p>If a component accesses a Request-time API such as <code>cookies()</code> or <code>headers()</code>, wrap it in <code>&lt;Suspense&gt;</code>. During prerendering, Next.js includes the nearest fallback in the static shell. To keep the component out of a <code>&lt;Link prefetch={true}&gt;</code> as well, await <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a> before the request-time access. See <a href="#/docs/app/guides/optimizing-prefetching#keep-the-prefetch-static">Keep the prefetch static</a>.</p>
<h3 id="at-build-time">At build time</h3>
<p>When you run <code>next build</code>, Next.js prerenders the layout for each known category (<code>tops</code>, <code>shorts</code>), plus one render where <code>await params</code> suspends, producing the App Shell for <code>[category]</code>.</p>
<p>It also prerenders the page for each known product under each category (<code>tee</code> under <code>tops</code>, <code>joggers</code> under <code>shorts</code>), plus one render where <code>await params</code> suspends, producing the App Shell for <code>[product]</code>.</p>
<p>These are combined into:</p>
<ul>
<li><code>/tops/tee</code>, <code>/shorts/joggers</code>: fully static pages, both params known</li>
<li><code>/tops/[product]</code>, <code>/shorts/[product]</code>: category header rendered, product shows fallback</li>
<li><code>/[category]/[product]</code>: both show fallback</li>
</ul>
<p>A shell's unknown params always come last, in route order. A URL can't have an unknown segment in the middle, so there is no <code>/[category]/tee</code> shell. A visit with an unlisted category gets <code>/[category]/[product]</code>, whatever the product.</p>
<h3 id="at-runtime">At runtime</h3>
<p>A visitor navigates to <code>/tops/tee</code>. Both params were prerendered. They get a fully static page.</p>
<p>The first visit to <code>/tops/overshirt</code>. The product <code>overshirt</code> is unknown, but the category <code>tops</code> was prerendered. Next.js serves the App Shell for <code>/tops/[product]</code> with the category header already rendered. The product streams in.</p>
<p>The first visit to <code>/shoes/basketball-shoes</code>. Neither param was prerendered. Next.js serves the generic App Shell for <code>/[category]/[product]</code>. Both the category and the product stream in.</p>
<p>After the first visit, Next.js renders these routes in the background with the now-known params. The next visitor to the same URLs gets the upgraded result.</p>
<p>When a <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> to an unlisted URL enters the viewport, Next.js starts the background upgrade before the click, just as a first visit would, so navigation lands on the upgraded result.</p>
<p>Links to these pages need <code>prefetch={true}</code>. A default <code>&lt;Link&gt;</code> prefetches only the App Shell, which links to the same route share.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The App Shell for unlisted params is served from Next.js 16.3. Earlier versions wait for a full server render before sending the response.</p>
</blockquote>
<h3 id="wait-for-complete-static-output">Wait for complete static output</h3>
<p>For an unlisted parameter, <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation"><code>ensureStatic = 'navigation'</code></a> makes the first request wait for the complete static page. Without this requirement, Next.js can return a prerendered fallback while it generates the page in the background. Next.js stores the completed page for later requests.</p>
<h3 id="what-the-upgrade-produces">What the upgrade produces</h3>
<p>After the first visit, Next.js renders the page in the background with the known params and tries to push the static boundary as far down the component tree as possible:</p>
<ul>
<li>If every data access is cached and all params are resolved, the upgrade produces a <strong>fully static page</strong>.</li>
<li>If all params are resolved but the render still reaches uncached data or Request-time APIs (<code>cookies()</code>, <code>headers()</code>) wrapped in <code>&lt;Suspense&gt;</code> boundaries, the upgrade produces a <strong>cached page with those fallbacks</strong>. The uncached or request-specific parts stream in at request time.</li>
</ul>
<h2 id="choosing-what-to-prerender">Choosing what to prerender</h2>
<p>Not every route needs to be prerendered. Every page you prerender increases build work and produces output that has to be stored and deployed. Many routes may never be visited before your next deployment, making that work unnecessary.</p>
<p>Instead, use <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> to prerender the routes that benefit most from being ready ahead of time, such as popular pages or predictable content. Less frequently visited routes are generated on demand and upgraded after their first visit, so you don't spend build time and storage on pages that may never be requested.</p>
<h2 id="coming-from-the-pages-router">Coming from the Pages Router</h2>
<p>If you are migrating from the Pages Router:</p>
<ul>
<li><code>fallback: true</code> in <code>getStaticPaths</code> maps to Cache Components with Partial Prefetching. Visitors get a <code>&lt;Suspense&gt;</code> fallback instantly, and Next.js stores the completed route for subsequent visits.</li>
<li><a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking"><code>fallback: 'blocking'</code></a> maps to Cache Components without Partial Prefetching. Await <code>params</code> outside <code>&lt;Suspense&gt;</code> so the first request waits for the completed route, which Next.js then stores for subsequent visits.</li>
<li><code>router.isFallback</code> is not needed. The prerendering step generates a static shell, and you can grow it further with <code>'use cache'</code>.</li>
<li><code>getStaticProps</code> with <code>revalidate</code> maps to <code>'use cache'</code> with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>.</li>
<li><code>getStaticPaths</code> maps to <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>.</li>
</ul>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="#/docs/app/getting-started/caching">Caching with Cache Components</a> for the full caching model</li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> for controlling which param combinations are prerendered</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> for providing skeleton UI in App Shells</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a> to learn how to progressively render UI as data becomes available</li>
<li><a href="#/docs/app/guides/self-hosting#caching-and-isr">Self-hosting</a> to keep an existing ISR <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath"><code>cacheHandler</code></a> alongside <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a> for <code>'use cache'</code></li>
</ul>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>: API reference for the generateStaticParams function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
</ul>
`
})
