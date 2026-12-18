registerDocument("/docs/app/guides/keeping-pages-static", {
  ko: `<p>Cache 컴포넌트 앞에, <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic = 'force-static'</a>, <code>dynamic = 'force-dynamic'</code>, <code>dynamic = 'error'</code>과 같은 경로 세그먼트 구성은 전체 경로에 대한 렌더링 모드를 선택했습니다. Cache 컴포넌트는 prerendered UI, 캐시 된 콘텐츠 및 요청 특정 콘텐츠가 요청 시간에 렌더링됩니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p>이 유연성은 개인화가 필요한 경로에 유용합니다. 일부 또는 모든 루트가 예측 가능한 성능과 계산 비용을 위해 요청 시간 서버 렌더링을 피해야 할 때 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>을 사용하십시오.</p>
<h2 id="decide-what-should-stay-static">정적을 유지해야 할 결정</h2>
<p>정적 출력은 요청 별 데이터에 의존하지 않습니다. Next.js는 요청 전에 생성하고 요청을 통해 재사용 할 수 있습니다.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 통해, 경로 출력은 세 가지 탐색 단계에서 사용할 수 있습니다. <a href="#/docs/app/glossary#navigation-stages">↗ navigation stages</a></p>
<ol>
<li>기본 <code>&lt;Link&gt;</code>은 앱 쉘을로드합니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></li>
<li><code>&lt;Link prefetch={true}&gt;</code>은 링크의 URL에 대한 내용을로드 할 수 있습니다.</li>
<li>탐색은 클릭 후 남아있는 모든 것을 렌더링합니다.</li>
</ol>
<p>각 <code>ensureStatic</code> 수준은 이 단계의 하나를 통해서 정체되는 필요조건을 확장합니다. 뒤에 오는 도표에서, 회색 표 정체되는 산출 및 파란 표 내용은 요청에 시간을 렌더링할 수 있습니다:</p>
<p><img alt="The Shell, Prefetch, and Navigation stages, with bars showing how each ensureStatic value extends the static requirement through those stages" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/ensure-static-visual.png"/></p>
<p>요청을 기반으로 한 레벨을 선택하면 정적 출력만 사용해야 합니다.</p>
<ul>
<li><code>'shell'</code>: 기본 <code>&lt;Link&gt;</code>로 로드된 앱 쉘.</li>
<li><code>'prefetch'</code>: 앱 쉘과 <code>&lt;Link prefetch={true}&gt;</code>의 퍼 링크 프리팹을 포함할 수 있는 <code>params</code>과 같은 링크의 <a href="#/docs/app/glossary#url-data">URL 데이터</a>에 대한 내용을 포함. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetch</a></li>
<li><code>'navigation'</code>: 사용자가 탐색한 후 응답을 포함하여 완전한 경로.</li>
</ul>
<h2 id="example">예제</h2>
<p>다음 예제는 온라인 상점의 세 가지 부품에 정적 요구 사항을 추가합니다. 공유 카트, 제품 페이지 및 공공 구매 가이드.</p>
<pre data-lang="txt"><code>app/
├── store/
│   ├── layout.tsx         # Shared layout with the cart
│   ├── page.tsx           # Product catalog
│   └── products/
│       └── [slug]/
│           └── page.tsx   # Product details and cart status
├── guides/
│   └── [id]/
│       └── page.tsx       # Editorial buying guides
└── ui/
    ├── cart.tsx
    └── product.tsx
lib/
└── guides.ts</code></pre>
<p>Enable Cache 성분과 부분적인 Prefetching: <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">↗ Partial Prefetching</a></p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<h3 id="step-1-load-a-static-app-shell">1 단계 : 정적 앱 쉘로드</h3>
<p>공유 저장소 레이아웃은 방문자의 카트 수를 표시합니다. <code>CartButton</code>은 서버의 쿠키에서 카운트를 읽습니다.</p>
<pre data-lang='tsx title="app/ui/cart.tsx"'><code>import { cookies } from 'next/headers'

export async function CartButton() {
  const value = Number((await cookies()).get('cart-count')?.value ?? 0)
  return &lt;button&gt;Cart ({value})&lt;/button&gt;
}</code></pre>
<p><code>&lt;Suspense&gt;</code> 내부의 레이아웃 <code>CartButton</code>, 현재 카운트 렌더링 동안 정적 낙하를 제공:</p>
<pre data-lang='tsx title="app/store/layout.tsx"'><code>import Link from 'next/link'
import { Suspense } from 'react'
import { CartButton } from '@/app/ui/cart'

export default function StoreLayout({ children }: LayoutProps&lt;'/store'&gt;) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/store"&gt;Products&lt;/Link&gt;
        &lt;Link href="/guides"&gt;Buying guides&lt;/Link&gt;
        &lt;Suspense fallback={&lt;button&gt;Cart (0)&lt;/button&gt;}&gt;
          &lt;CartButton /&gt;
        &lt;/Suspense&gt;
      &lt;/nav&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>탐색 및 카트가 떨어졌다 방문자를 통해 공유. 저장에 대한 링크를로드하면 사용자의 클릭 전에 서버에서 개인 카트 카운트를 렌더링하지 않아야합니다. <code>ensureStatic = 'shell'</code>을 추가하여 기본 <code>&lt;Link&gt;</code> 요청을 정적 앱 쉘 만 추가하십시오.</p>
<pre data-lang='tsx highlight={5} title="app/store/layout.tsx"'><code>import Link from 'next/link'
import { Suspense } from 'react'
import { CartButton } from '@/app/ui/cart'

export const ensureStatic = 'shell'

export default function StoreLayout({ children }: LayoutProps&lt;'/store'&gt;) {
  // ...
}</code></pre>
<p>기본적으로 <code>&lt;Link&gt;</code> 저장소에 이제는 정적 출력에서 탐색 및 <code>Cart (0)</code>의 fallback을로드합니다. 서버는 나중에 링크가 미리 덮거나 탐색 요청할 때까지 현재 카트 수를 렌더링하지 않습니다. 이 사용자가 클릭하지 않을 수 있는 링크에 대한 요청 시간 서버 작업을 방지합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>CartButton</code>만 App Shell에서 방어해야 하는 경우, 하위트리 내부 <a href="#/docs/app/api-reference/functions/prefetch">await prefetch()</a>로 호출할 수 있습니다. 여기서, 요건은 향후 변경 사항 등 전체 매장 쉘에 적용되므로 레이아웃은 <code>ensureStatic = 'shell'</code>을 사용합니다.</p>
</blockquote>
<h3 id="step-2-prefetch-static-product-details">2단계: Prefetch 정적 제품 세부사항</h3>
<p>각 제품 페이지는 현재 방문자에 따라 카트 동작을 통해 방문자를 재사용 할 수 있는 세부 사항을 결합합니다. <code>ProductDetails</code> 캐시는 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>로 쿼리를 캐시하고 <code>ProductCartStatus</code>는 제품이 이미 카트에 있는지 확인하는 쿠키를 읽습니다.</p>
<pre data-lang='tsx title="app/ui/product.tsx"'><code>import { cookies } from 'next/headers'
import { db } from '@/lib/db'

type Params = Promise&lt;{ slug: string }&gt;

export async function ProductDetails({ params }: { params: Params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return &lt;h1&gt;{product.name}&lt;/h1&gt;
}

export async function ProductCartStatus({ params }: { params: Params }) {
  const { slug } = await params
  const cart = (await cookies()).get('cart')?.value?.split(',') ?? []
  return (
    &lt;button&gt;{cart.includes(slug) ? 'Remove from cart' : 'Add to cart'}&lt;/button&gt;
  )
}

async function getProduct(slug: string) {
  'use cache'
  return db.product.findUniqueOrThrow({ where: { slug } })
}</code></pre>
<p>제품 경로는 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams()</a> 카탈로그의 제품 URL을 미리 렌더링합니다. 별도의 <code>&lt;Suspense&gt;</code> 경계는 제품 세부 사항이 정적 카트의 fallback과 렌더링을 할 수 있습니다.</p>
<pre data-lang='tsx title="app/store/products/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { ProductCartStatus, ProductDetails } from '@/app/ui/product'

export function generateStaticParams() {
  return [{ slug: 'coffee-grinder' }]
}

export default function ProductPage({
  params,
}: PageProps&lt;'/store/products/[slug]'&gt;) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product...&lt;/p&gt;}&gt;
        &lt;ProductDetails params={params} /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;button&gt;Add to cart&lt;/button&gt;}&gt;
        &lt;ProductCartStatus params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>기본 제품 링크는 제품 미백을 포함하는 App Shell을로드합니다. 제품 세부 사항이 이미 사전이므로 카탈로그는 <code>prefetch={true}</code>을 설정하여 클릭하기 전에 포함 할 수 있습니다.</p>
<pre data-lang='tsx title="app/store/page.tsx"'><code>&lt;Link href="/store/products/coffee-grinder" prefetch={true}&gt;
  Coffee grinder
&lt;/Link&gt;</code></pre>
<p>각 눈에 보이는 <code>prefetch={true}</code> 링크는 <code>ProductCartStatus</code>를 사용하여 해당 제품에 대한 카트 동작을 개인화 할 수 있습니다. 20 개의 표시된 제품이있는 그리드는 사용자가 제품을 클릭하기 전에 20 개의 요청 시간 서버 렌더링을 트리거 할 수 있습니다.</p>
<p><code>ensureStatic = 'prefetch'</code>을 추가하여 모든 제품 prefetch 사용만 정적 출력을 만듭니다:</p>
<pre data-lang='tsx highlight={4} title="app/store/products/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { ProductCartStatus, ProductDetails } from '@/app/ui/product'

export const ensureStatic = 'prefetch'

export default function ProductPage({
  params,
}: PageProps&lt;'/store/products/[slug]'&gt;) {
  // ...
}</code></pre>
<p>각 제품 프리팹은 이제 캐시된 제품 세부 사항과 정적 추가를 포함해 호출시 사용시간 서버 렌더링 없이 떨어뜨리기. 현재 카트 상태는 사용자가 링크를 따르는 후 렌더링합니다.</p>
<p><code>ensureStatic</code> 값은 그 이상의 레이아웃을 포함하여 전체 경로가 포함되어 있습니다. 제품 경로에서 <code>'prefetch'</code>는 또한 per-link prefetch를 통해 저장 레이아웃을 유지합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>ProductCartStatus</code>만 per-link prefetches에서 deferred해야 하는 경우, 쿠키를 읽기 전에 탐색()을 호출할 수 있습니다. 여기서 모든 제품 prefetch는 요청시 서버 렌더링을 피해야하므로 페이지는 keepStatic = 'prefetch'를 사용합니다. <a href="#/docs/app/api-reference/functions/navigation">↗ await navigation()</a></p>
</blockquote>
<h3 id="step-3-prerender-the-buying-guides">3 단계 : 구매 가이드를 미리 정의</h3>
<p>상점에는 공개 구매 가이드가 있습니다. 각 가이드는 데이터베이스에서 콘텐츠를 읽고 쿠키에서 테마를 적용합니다.</p>
<pre data-lang='tsx title="app/guides/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { getGuide } from '@/lib/guides'

export default function GuidePage({ params }: PageProps&lt;'/guides/[id]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading guide...&lt;/p&gt;}&gt;
      &lt;Guide params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Guide({ params }: { params: Promise&lt;{ id: string }&gt; }) {
  const { id } = await params
  const guide = await getGuide(id)
  const theme = (await cookies()).get('theme')?.value
  return &lt;article data-theme={theme}&gt;{guide.content}&lt;/article&gt;
}</code></pre>
<p>기존 <code>getGuide()</code>  헬퍼는 데이터베이스 쿼리를 수행합니다.</p>
<pre data-lang='ts title="lib/guides.ts"'><code>import { db } from '@/lib/db'

export async function getGuide(id: string) {
  return db.guide.findUniqueOrThrow({ where: { id } })
}</code></pre>
<p><code>next build</code>은 현재 매장 경로 및 구매 가이드에 대한 부분적인 우선 순위를 생성합니다.</p>
<pre data-lang='text title="Terminal"'><code>Route (app)
├   /guides/[id]
│ └ ◐ /guides/[id]
├ ◐ /store
└   /store/products/[slug]
  ├ ◐ /store/products/[slug]
  └ ◐ /store/products/coffee-grinder

◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>Partial output은 요청 별 카트 UI가 나중에 렌더링하기 때문에 상점 및 제품 경로에 대해 예상됩니다. 구매 가이드는 공개 편집 페이지이므로 요청시 서버 렌더링없이 완전한 정적 출력을 반환해야 합니다. <code>ensureStatic = 'navigation'</code> 추가:</p>
<pre data-lang='diff title="app/guides/[id]/page.tsx"'><code>  import { Suspense } from 'react'
  import { cookies } from 'next/headers'

+ export const ensureStatic = 'navigation'

  export default function GuidePage({ params }) {
    // ...
  }</code></pre>
<p><code>next build</code>을 다시 실행하면, Next.js는 동적 경로가 사전 렌더링 할 수 있는 매개 변수 값을 제공하지 않는 첫 번째 보고서 :</p>
<pre data-lang='bash title="Terminal"'><code>Error: Page "/guides/[id]": \`ensureStatic = "navigation"\` requires an exported \`generateStaticParams()\` function.
Learn more: https://nextjs.org/docs/messages/generate-static-params#with-ensurestatic
    at ignore-listed frames
&gt; Build error occurred
Error: Failed to collect page data for /guides/[id]</code></pre>
<p><code>generateStaticParams()</code> 내보내기 및 최소 구매 가이드 ID를 반환합니다. Next.js는 빌드 중에 반환된 ID를 미리 정의합니다. 첫 번째 요청에 다른 허용 ID를 생성하고 나중에 요청 결과를 저장 할 수 있습니다. <code>'navigation'</code>로, 첫 번째 요청은 해당 페이지가 해당 페이지의 전체 스트림을 스트리밍하는 것보다 기다립니다. Cache 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components#at-runtime">↗ ISR with Cache Components</a></p>
<p>가이드 ID를 미리 정의하는 돕기 추가:</p>
<pre data-lang='ts title="lib/guides.ts"'><code>export async function getGuideIds() {
  const guides = await db.guide.findMany({ select: { id: true } })
  return guides.map(({ id }) =&gt; id)
}</code></pre>
<pre data-lang='tsx highlight={3,7-10} title="app/guides/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { getGuide, getGuideIds } from '@/lib/guides'

export const ensureStatic = 'navigation'

export async function generateStaticParams() {
  const ids = await getGuideIds()
  return ids.map((id) =&gt; ({ id }))
}

export default function GuidePage({ params }: PageProps&lt;'/guides/[id]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading guide...&lt;/p&gt;}&gt;
      &lt;Guide params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Guide({ params }: { params: Promise&lt;{ id: string }&gt; }) {
  const { id } = await params
  const guide = await getGuide(id)
  const theme = (await cookies()).get('theme')?.value
  return &lt;article data-theme={theme}&gt;{guide.content}&lt;/article&gt;
}</code></pre>
<p><code>generateStaticParams()</code>은 매개 변수 값을 제공하지만, 가이드는 여전히 uncached 및 요청 별 작업을 포함합니다. next build 보고서는 경로가 완전히 정적 될 수 없다는 것을 보여줍니다.</p>
<pre data-lang='bash title="Terminal"'><code>Error: Route "/guides/[id]": Next.js encountered uncached or runtime data on a route that must be fully static.

This route is configured to be fully static, but uncached or runtime data prevents it from being fully prerendered.

Ways to fix this:
  - [cache] For uncached data (\`fetch\`, database calls): cache the access with \`"use cache"\` (does not apply to \`connection()\`)
  - [remove] Remove the data access
  - [client] Read the data on the client

Learn more: https://nextjs.org/docs/messages/static-route-dynamic
    at Suspense (&lt;anonymous&gt;)
    at body (&lt;anonymous&gt;)
    at html (&lt;anonymous&gt;)</code></pre>
<p>빌드는 영향을받는 경로 식별하지만, 스택 프레임은 데이터 액세스의 소스 위치를 포함하지 않습니다. 소스 맵핑 코드 프레임을 얻기 위해, <code>next dev</code>을 시작하고 <code>/guides/coffee</code>를 엽니 다. 빌드를 실행할 수 있다면, <a href="#/docs/app/guides/building#debug-prerender-errors">next build --debug-prerender</a>를 사용하십시오.</p>
<p>개발 오버레이는 uncached 데이터베이스 쿼리에 첫 번째 포인트:</p>
<pre data-lang='ts highlight={1} title="lib/guides.ts"'><code>return db.guide.findUniqueOrThrow({ where: { id } })</code></pre>
<p>그것은 uncached 자료를 처리하는 3가지 방법을 선물합니다:</p>
<p>캐시: 데이터를 캐시 <a href="https://nextjs.org/docs/messages/static-route-dynamic#cache-the-data">↗ Cache the data</a></p>
<pre data-lang=""><code>async function getData() {
  "use cache"
  return await db.query(…)</code></pre>
<p>제거: 데이터 액세스를 제거 <a href="https://nextjs.org/docs/messages/static-route-dynamic#remove-the-data-access">↗ Remove the data access</a></p>
<pre data-lang=""><code>async function Page() {
- await connection()
  return &lt;Content /&gt;</code></pre>
<p>Client: 클라이언트에 데이터를 읽으십시오 <a href="https://nextjs.org/docs/messages/static-route-dynamic#read-the-data-on-the-client">↗ Read the data on the client</a></p>
<pre data-lang=""><code>'use client'
const data = useSWR('/api')
return &lt;Content data={data} /&gt;</code></pre>
<p>구매 가이드 내용은 방문자를 통해 공유될 수 있으므로 캐시가 페이지의 정적 요구 사항을 수정합니다. <code>'use cache'</code> 지시어를 <code>getGuide()</code>로 추가하면 Next.js는 쿼리 결과를 재사용할 수 있습니다. <a href="#/docs/app/api-reference/directives/use-cache">↗ 'use cache' directive</a></p>
<pre data-lang='ts highlight={9} title="lib/guides.ts"'><code>import { db } from '@/lib/db'

export async function getGuideIds() {
  const guides = await db.guide.findMany({ select: { id: true } })
  return guides.map(({ id }) =&gt; id)
}

export async function getGuide(id: string) {
  'use cache'
  return db.guide.findUniqueOrThrow({ where: { id } })
}</code></pre>
<p>쿼리가 캐시 된 후, 나머지 요청 별 값에 오버레이 포인트:</p>
<pre data-lang='tsx highlight={1} title="app/guides/[id]/page.tsx"'><code>const theme = (await cookies()).get('theme')?.value</code></pre>
<p>overlay는 이제 runtime 데이터에 대한 수정을 제공합니다.</p>
<p>제거: 데이터 액세스를 제거 <a href="https://nextjs.org/docs/messages/static-route-runtime#remove-the-data-access">↗ Remove the data access</a></p>
<pre data-lang=""><code>async function Page() {
- const store = await cookies()
  return &lt;Content /&gt;</code></pre>
<p>Client: 클라이언트에 데이터를 읽으십시오 <a href="https://nextjs.org/docs/messages/static-route-runtime#read-the-data-on-the-client">↗ Read the data on the client</a></p>
<pre data-lang=""><code>'use client'
use(browser('Read cookie'))
document.cookie.match(/cart=/)</code></pre>
<p>구매 가이드는 방문자 별 테마가 필요하지 않습니다., 그래서 쿠키 액세스를 제거 :</p>
<pre data-lang='diff title="app/guides/[id]/page.tsx"'><code>  import { Suspense } from 'react'
- import { cookies } from 'next/headers'
  import { getGuide, getGuideIds } from '@/lib/guides'

  // ...

  async function Guide({ params }) {
    const { id } = await params
    const guide = await getGuide(id)
-   const theme = (await cookies()).get('theme')?.value
-   return &lt;article data-theme={theme}&gt;{guide.content}&lt;/article&gt;
+   return &lt;article&gt;{guide.content}&lt;/article&gt;
  }</code></pre>
<p>데이터베이스 쿼리 캐시 및 요청 별 테마 제거, <code>next build</code>는 목록 가이드에 대한 전체 정적 페이지를 생산:</p>
<pre data-lang='text title="Terminal"'><code>Route (app)
├   /guides/[id]
│ ├ ◐ /guides/[id]
│ └ ○ /guides/coffee
├ ◐ /store
└   /store/products/[slug]
  ├ ◐ /store/products/[slug]
  └ ◐ /store/products/coffee-grinder

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>목록 가이드는 이제 완전히 사전 렌더링됩니다. unlisted guide ID를 위해, 첫번째 요청은 Next.js가 생성하고 완전한 정적 페이지를 저장하는 동안 기다립니다. 구매 가이드는 더 이상 요청 시간 서버 렌더링을 수행하지 않고 <code>ensureStatic</code>은 그 요구 사항을 깨는 미래 변화를보고합니다.</p>
<p>이제 저장소는 정적 앱 쉘에서 공유 탐색을로드하고 서버를 호출하지 않고 per-link prefetches에 캐시 된 제품 세부 사항을 포함하고 가이드를 구입하기 위해 완전한 정적 출력을 반환합니다. 개인화된 카트 데이터는 여전히 필요할 때 렌더링됩니다.</p>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li>개별 subtrees 렌더링을 제어하는 prefetching을 최적화합니다. <a href="#/docs/app/guides/optimizing-prefetching#defer-work-to-a-later-stage">↗ Optimize prefetching</a></li>
<li>클라이언트 탐색을 즉시 저장 쇼 UI로 검증하는 즉시 탐색을 보장합니다. <a href="#/docs/app/guides/instant-navigation">↗ Ensure instant navigations</a></li>
<li>Cache 컴포넌트에 마이그레이션하여 기존 앱에서 <code>dynamic = 'force-static'</code>과 같은 경로를 설정합니다. <a href="#/docs/app/guides/migrating-to-cache-components">↗ Migrate to Cache Components</a></li>
</ul>
<h2 id="api-reference">API 참조</h2>
<p>1개의 subtree 내의 경로 또는 defer 작업에 맞출 수 있는 정적 출력을 요구합니다.</p>
<ul>
<li>keepStatic: 선택된 경로 출력을 선택하여, 은은 대신에 의향을 유지해야 합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">↗ ensureStatic</a></li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: prefetch 함수를 가진 per-link prefetch 또는 항법까지 defer 주근처 작업.</li>
<li>탐색: 사용자가 탐색 기능으로 이동할 때까지 Defer 런타임 작업. <a href="#/docs/app/api-reference/functions/navigation">↗ navigation</a></li>
</ul>
`,
  en: `<p>Before <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, route segment configs such as <a href="#/docs/app/guides/caching-without-cache-components#dynamic"><code>dynamic = 'force-static'</code></a>, <code>dynamic = 'force-dynamic'</code>, and <code>dynamic = 'error'</code> selected a rendering mode for an entire route. Cache Components lets one route combine prerendered UI, cached content, and request-specific content rendered at request time.</p>
<p>This flexibility is useful for routes that need personalization. Use <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic"><code>ensureStatic</code></a> when some or all of a route must avoid request-time server rendering for predictable performance and compute costs.</p>
<h2 id="decide-what-should-stay-static">Decide what should stay static</h2>
<p>Static output does not depend on request-specific data. Next.js can generate it before a request and reuse it across requests.</p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, route output becomes available in three <a href="#/docs/app/glossary#navigation-stages">navigation stages</a>:</p>
<ol>
<li>A default <code>&lt;Link&gt;</code> loads the <a href="#/docs/app/glossary#app-shell">App Shell</a>.</li>
<li><code>&lt;Link prefetch={true}&gt;</code> can also load content for that link's URL.</li>
<li>The navigation renders anything that remains after the click.</li>
</ol>
<p>Each <code>ensureStatic</code> level extends the static requirement through one of these stages. In the following diagram, gray marks static output and blue marks content that can render at request time:</p>
<p><img alt="The Shell, Prefetch, and Navigation stages, with bars showing how each ensureStatic value extends the static requirement through those stages" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/ensure-static-visual.png"/></p>
<p>Choose a level based on which request must use only static output:</p>
<ul>
<li><code>'shell'</code>: the App Shell loaded by a default <code>&lt;Link&gt;</code>.</li>
<li><code>'prefetch'</code>: the App Shell and the <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetch</a> from <code>&lt;Link prefetch={true}&gt;</code>, which can include content for the link's <a href="#/docs/app/glossary#url-data">URL data</a>, such as <code>params</code>.</li>
<li><code>'navigation'</code>: the complete route, including the response returned after the user navigates.</li>
</ul>
<h2 id="example">Example</h2>
<p>The following example adds static requirements to three parts of an online store: its shared cart, product pages, and public buying guides.</p>
<pre data-lang="txt"><code>app/
├── store/
│   ├── layout.tsx         # Shared layout with the cart
│   ├── page.tsx           # Product catalog
│   └── products/
│       └── [slug]/
│           └── page.tsx   # Product details and cart status
├── guides/
│   └── [id]/
│       └── page.tsx       # Editorial buying guides
└── ui/
    ├── cart.tsx
    └── product.tsx
lib/
└── guides.ts</code></pre>
<p>Enable <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>:</p>
<pre data-lang='ts highlight={4,5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig</code></pre>
<h3 id="step-1-load-a-static-app-shell">Step 1: Load a static App Shell</h3>
<p>The shared store layout displays a visitor's cart count. <code>CartButton</code> reads the count from a cookie on the server:</p>
<pre data-lang='tsx title="app/ui/cart.tsx"'><code>import { cookies } from 'next/headers'

export async function CartButton() {
  const value = Number((await cookies()).get('cart-count')?.value ?? 0)
  return &lt;button&gt;Cart ({value})&lt;/button&gt;
}</code></pre>
<p>The layout places <code>CartButton</code> inside <code>&lt;Suspense&gt;</code>, which provides a static fallback while the current count renders:</p>
<pre data-lang='tsx title="app/store/layout.tsx"'><code>import Link from 'next/link'
import { Suspense } from 'react'
import { CartButton } from '@/app/ui/cart'

export default function StoreLayout({ children }: LayoutProps&lt;'/store'&gt;) {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Link href="/store"&gt;Products&lt;/Link&gt;
        &lt;Link href="/guides"&gt;Buying guides&lt;/Link&gt;
        &lt;Suspense fallback={&lt;button&gt;Cart (0)&lt;/button&gt;}&gt;
          &lt;CartButton /&gt;
        &lt;/Suspense&gt;
      &lt;/nav&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>The navigation and cart fallback are shared across visitors. Loading a link to the store should not render the personalized cart count on the server before the user clicks. Add <code>ensureStatic = 'shell'</code> to make a default <code>&lt;Link&gt;</code> request only the static App Shell:</p>
<pre data-lang='tsx highlight={5} title="app/store/layout.tsx"'><code>import Link from 'next/link'
import { Suspense } from 'react'
import { CartButton } from '@/app/ui/cart'

export const ensureStatic = 'shell'

export default function StoreLayout({ children }: LayoutProps&lt;'/store'&gt;) {
  // ...
}</code></pre>
<p>A default <code>&lt;Link&gt;</code> into the store now loads the navigation and <code>Cart (0)</code> fallback from static output. The server does not render the current cart count until a later per-link prefetch or navigation requests it. This avoids request-time server work for links that the user may never click.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If only <code>CartButton</code> needed to be deferred from the App Shell, you could call <a href="#/docs/app/api-reference/functions/prefetch"><code>await prefetch()</code></a> inside that subtree. Here, the requirement applies to the entire store shell, including future changes, so the layout uses <code>ensureStatic = 'shell'</code>.</p>
</blockquote>
<h3 id="step-2-prefetch-static-product-details">Step 2: Prefetch static product details</h3>
<p>Each product page combines details that can be reused across visitors with a cart action that depends on the current visitor. <code>ProductDetails</code> caches its query with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>, while <code>ProductCartStatus</code> reads a cookie to check whether the product is already in the cart:</p>
<pre data-lang='tsx title="app/ui/product.tsx"'><code>import { cookies } from 'next/headers'
import { db } from '@/lib/db'

type Params = Promise&lt;{ slug: string }&gt;

export async function ProductDetails({ params }: { params: Params }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return &lt;h1&gt;{product.name}&lt;/h1&gt;
}

export async function ProductCartStatus({ params }: { params: Params }) {
  const { slug } = await params
  const cart = (await cookies()).get('cart')?.value?.split(',') ?? []
  return (
    &lt;button&gt;{cart.includes(slug) ? 'Remove from cart' : 'Add to cart'}&lt;/button&gt;
  )
}

async function getProduct(slug: string) {
  'use cache'
  return db.product.findUniqueOrThrow({ where: { slug } })
}</code></pre>
<p>The product route prerenders the catalog's product URL with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams()</code></a>. Separate <code>&lt;Suspense&gt;</code> boundaries let the product details render with a static cart fallback:</p>
<pre data-lang='tsx title="app/store/products/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { ProductCartStatus, ProductDetails } from '@/app/ui/product'

export function generateStaticParams() {
  return [{ slug: 'coffee-grinder' }]
}

export default function ProductPage({
  params,
}: PageProps&lt;'/store/products/[slug]'&gt;) {
  return (
    &lt;&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading product...&lt;/p&gt;}&gt;
        &lt;ProductDetails params={params} /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;button&gt;Add to cart&lt;/button&gt;}&gt;
        &lt;ProductCartStatus params={params} /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>A default product link loads the App Shell, which contains the product fallback. Because the product details are already prerendered, the catalog can include them before the click by setting <code>prefetch={true}</code>:</p>
<pre data-lang='tsx title="app/store/page.tsx"'><code>&lt;Link href="/store/products/coffee-grinder" prefetch={true}&gt;
  Coffee grinder
&lt;/Link&gt;</code></pre>
<p>Each visible <code>prefetch={true}</code> link can render <code>ProductCartStatus</code> to personalize the cart action for that product. A grid with 20 visible products can therefore trigger 20 request-time server renders before the user clicks a product.</p>
<p>Add <code>ensureStatic = 'prefetch'</code> to make every product prefetch use only static output:</p>
<pre data-lang='tsx highlight={4} title="app/store/products/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import { ProductCartStatus, ProductDetails } from '@/app/ui/product'

export const ensureStatic = 'prefetch'

export default function ProductPage({
  params,
}: PageProps&lt;'/store/products/[slug]'&gt;) {
  // ...
}</code></pre>
<p>Each product prefetch now includes the cached product details and the static <strong>Add to cart</strong> fallback without invoking request-time server rendering. The current cart status renders after the user follows the link.</p>
<p>An <code>ensureStatic</code> value covers the whole route, including layouts above the segment that exports it. On product routes, <code>'prefetch'</code> also keeps the store layout static through the per-link prefetch.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If only <code>ProductCartStatus</code> needed to be deferred from per-link prefetches, you could call <a href="#/docs/app/api-reference/functions/navigation"><code>await navigation()</code></a> before reading the cookie. Here, every product prefetch must avoid request-time server rendering, so the page uses <code>ensureStatic = 'prefetch'</code>.</p>
</blockquote>
<h3 id="step-3-prerender-the-buying-guides">Step 3: Prerender the buying guides</h3>
<p>The store also has public buying guides. Each guide reads its content from the database and applies a theme from a cookie:</p>
<pre data-lang='tsx title="app/guides/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { getGuide } from '@/lib/guides'

export default function GuidePage({ params }: PageProps&lt;'/guides/[id]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading guide...&lt;/p&gt;}&gt;
      &lt;Guide params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Guide({ params }: { params: Promise&lt;{ id: string }&gt; }) {
  const { id } = await params
  const guide = await getGuide(id)
  const theme = (await cookies()).get('theme')?.value
  return &lt;article data-theme={theme}&gt;{guide.content}&lt;/article&gt;
}</code></pre>
<p>The existing <code>getGuide()</code> helper performs the database query:</p>
<pre data-lang='ts title="lib/guides.ts"'><code>import { db } from '@/lib/db'

export async function getGuide(id: string) {
  return db.guide.findUniqueOrThrow({ where: { id } })
}</code></pre>
<p><code>next build</code> currently produces partial prerenders for the store routes and the buying guides:</p>
<pre data-lang='text title="Terminal"'><code>Route (app)
├   /guides/[id]
│ └ ◐ /guides/[id]
├ ◐ /store
└   /store/products/[slug]
  ├ ◐ /store/products/[slug]
  └ ◐ /store/products/coffee-grinder

◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>Partial output is expected for the store and product routes because their request-specific cart UI renders later. The buying guides are public editorial pages, so they should return complete static output without request-time server rendering. Add <code>ensureStatic = 'navigation'</code>:</p>
<pre data-lang='diff title="app/guides/[id]/page.tsx"'><code>  import { Suspense } from 'react'
  import { cookies } from 'next/headers'

+ export const ensureStatic = 'navigation'

  export default function GuidePage({ params }) {
    // ...
  }</code></pre>
<p>When running <code>next build</code> again, Next.js first reports that the dynamic route does not provide any parameter values to prerender:</p>
<pre data-lang='bash title="Terminal"'><code>Error: Page "/guides/[id]": \`ensureStatic = "navigation"\` requires an exported \`generateStaticParams()\` function.
Learn more: https://nextjs.org/docs/messages/generate-static-params#with-ensurestatic
    at ignore-listed frames
&gt; Build error occurred
Error: Failed to collect page data for /guides/[id]</code></pre>
<p>Export <code>generateStaticParams()</code> and return at least one buying guide ID. Next.js prerenders the returned IDs during the build. It can generate other allowed IDs on their first request and store the result for later requests. With <code>'navigation'</code>, that first request waits for the complete static page instead of streaming a fallback. See <a href="#/docs/app/guides/incremental-static-regeneration-cache-components#at-runtime">ISR with Cache Components</a>.</p>
<p>Add a helper that returns the guide IDs to prerender:</p>
<pre data-lang='ts title="lib/guides.ts"'><code>export async function getGuideIds() {
  const guides = await db.guide.findMany({ select: { id: true } })
  return guides.map(({ id }) =&gt; id)
}</code></pre>
<pre data-lang='tsx highlight={3,7-10} title="app/guides/[id]/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { getGuide, getGuideIds } from '@/lib/guides'

export const ensureStatic = 'navigation'

export async function generateStaticParams() {
  const ids = await getGuideIds()
  return ids.map((id) =&gt; ({ id }))
}

export default function GuidePage({ params }: PageProps&lt;'/guides/[id]'&gt;) {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading guide...&lt;/p&gt;}&gt;
      &lt;Guide params={params} /&gt;
    &lt;/Suspense&gt;
  )
}

async function Guide({ params }: { params: Promise&lt;{ id: string }&gt; }) {
  const { id } = await params
  const guide = await getGuide(id)
  const theme = (await cookies()).get('theme')?.value
  return &lt;article data-theme={theme}&gt;{guide.content}&lt;/article&gt;
}</code></pre>
<p><code>generateStaticParams()</code> provides the parameter values, but the guide still contains uncached and request-specific work. The next build reports that the route cannot be fully static:</p>
<pre data-lang='bash title="Terminal"'><code>Error: Route "/guides/[id]": Next.js encountered uncached or runtime data on a route that must be fully static.

This route is configured to be fully static, but uncached or runtime data prevents it from being fully prerendered.

Ways to fix this:
  - [cache] For uncached data (\`fetch\`, database calls): cache the access with \`"use cache"\` (does not apply to \`connection()\`)
  - [remove] Remove the data access
  - [client] Read the data on the client

Learn more: https://nextjs.org/docs/messages/static-route-dynamic
    at Suspense (&lt;anonymous&gt;)
    at body (&lt;anonymous&gt;)
    at html (&lt;anonymous&gt;)</code></pre>
<p>The build identifies the affected route, but its stack frames do not include source locations for the data access. To get source-mapped code frames while fixing it, start <code>next dev</code> and open <code>/guides/coffee</code>. If you can only run a build, use <a href="#/docs/app/guides/building#debug-prerender-errors"><code>next build --debug-prerender</code></a>.</p>
<p>The development overlay first points to the uncached database query:</p>
<pre data-lang='ts highlight={1} title="lib/guides.ts"'><code>return db.guide.findUniqueOrThrow({ where: { id } })</code></pre>
<p>It presents three ways to handle uncached data:</p>
<p>Cache: <a href="https://nextjs.org/docs/messages/static-route-dynamic#cache-the-data">Cache the data</a></p>
<pre data-lang=""><code>async function getData() {
  "use cache"
  return await db.query(…)</code></pre>
<p>Remove: <a href="https://nextjs.org/docs/messages/static-route-dynamic#remove-the-data-access">Remove the data access</a></p>
<pre data-lang=""><code>async function Page() {
- await connection()
  return &lt;Content /&gt;</code></pre>
<p>Client: <a href="https://nextjs.org/docs/messages/static-route-dynamic#read-the-data-on-the-client">Read the data on the client</a></p>
<pre data-lang=""><code>'use client'
const data = useSWR('/api')
return &lt;Content data={data} /&gt;</code></pre>
<p>The buying-guide content can be shared across visitors, so the <strong>Cache</strong> fix preserves the page's static requirement. Add the <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code> directive</a> to <code>getGuide()</code> so Next.js can reuse the query result:</p>
<pre data-lang='ts highlight={9} title="lib/guides.ts"'><code>import { db } from '@/lib/db'

export async function getGuideIds() {
  const guides = await db.guide.findMany({ select: { id: true } })
  return guides.map(({ id }) =&gt; id)
}

export async function getGuide(id: string) {
  'use cache'
  return db.guide.findUniqueOrThrow({ where: { id } })
}</code></pre>
<p>After the query is cached, the overlay points to the remaining request-specific value:</p>
<pre data-lang='tsx highlight={1} title="app/guides/[id]/page.tsx"'><code>const theme = (await cookies()).get('theme')?.value</code></pre>
<p>The overlay now presents the fixes for runtime data:</p>
<p>Remove: <a href="https://nextjs.org/docs/messages/static-route-runtime#remove-the-data-access">Remove the data access</a></p>
<pre data-lang=""><code>async function Page() {
- const store = await cookies()
  return &lt;Content /&gt;</code></pre>
<p>Client: <a href="https://nextjs.org/docs/messages/static-route-runtime#read-the-data-on-the-client">Read the data on the client</a></p>
<pre data-lang=""><code>'use client'
use(browser('Read cookie'))
document.cookie.match(/cart=/)</code></pre>
<p>The buying guides do not need a visitor-specific theme, so remove the cookie access:</p>
<pre data-lang='diff title="app/guides/[id]/page.tsx"'><code>  import { Suspense } from 'react'
- import { cookies } from 'next/headers'
  import { getGuide, getGuideIds } from '@/lib/guides'

  // ...

  async function Guide({ params }) {
    const { id } = await params
    const guide = await getGuide(id)
-   const theme = (await cookies()).get('theme')?.value
-   return &lt;article data-theme={theme}&gt;{guide.content}&lt;/article&gt;
+   return &lt;article&gt;{guide.content}&lt;/article&gt;
  }</code></pre>
<p>With the database query cached and the request-specific theme removed, <code>next build</code> produces a complete static page for the listed guide:</p>
<pre data-lang='text title="Terminal"'><code>Route (app)
├   /guides/[id]
│ ├ ◐ /guides/[id]
│ └ ○ /guides/coffee
├ ◐ /store
└   /store/products/[slug]
  ├ ◐ /store/products/[slug]
  └ ◐ /store/products/coffee-grinder

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>The listed guide is now fully prerendered. For an unlisted guide ID, the first request waits while Next.js generates and stores the complete static page. The buying guides no longer perform request-time server rendering, and <code>ensureStatic</code> will report future changes that would break that requirement.</p>
<p>The store now loads shared navigation from its static App Shell, includes cached product details in per-link prefetches without invoking the server, and returns complete static output for buying guides. Personalized cart data still renders when it is needed.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="#/docs/app/guides/optimizing-prefetching#defer-work-to-a-later-stage">Optimize prefetching</a> to control when individual subtrees render.</li>
<li><a href="#/docs/app/guides/instant-navigation">Ensure instant navigations</a> to validate that client navigations into the store show UI immediately.</li>
<li><a href="#/docs/app/guides/migrating-to-cache-components">Migrate to Cache Components</a> to replace route-level configs such as <code>dynamic = 'force-static'</code> in an existing app.</li>
</ul>
<h2 id="api-reference">API reference</h2>
<p>Require static output across a route or defer work within one subtree.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic">ensureStatic</a>: Require selected route output to remain static instead of rendering per request with the ensureStatic route segment config.</li>
<li><a href="#/docs/app/api-reference/functions/prefetch">prefetch</a>: Defer runtime work until a per-link prefetch or navigation with the prefetch function.</li>
<li><a href="#/docs/app/api-reference/functions/navigation">navigation</a>: Defer runtime work until the user navigates with the navigation function.</li>
</ul>
`
})
