registerDocument("/docs/app/api-reference/functions/generate-static-params", {
  ko: `<p><code>generateStaticParams</code> 함수는 동적 경로 세그먼트와 함께 사용되며, 요청시 대신 빌드 시간에 경로를 생성 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route segments</a> <a href="#/docs/app/glossary#prerendering">↗ statically generate</a></p>
<p><code>generateStaticParams</code>는 함께 사용될 수 있습니다:</p>
<ul>
<li>페이지 (<code>page.tsx</code>/<code>page.js</code>) <a href="#/docs/app/api-reference/file-conventions/page">↗ Pages</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a> (<code>layout.tsx</code>/<code>layout.js</code>)</li>
<li>경로 핸들러 (<code>route.ts</code>/<code>route.js</code>) <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// Return a list of \`params\` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

// Multiple versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// Return a list of \`params\` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

// Multiple versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
export default async function Page({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a> 옵션은 빌드 시간에 생성되지 않은 경로가 렌더링 될 수 있는지 여부를 제어합니다. 캐시 컴포넌트없이 사용할 수 있습니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation">ensureStatic = 'navigation'</a>을 사용하는 동적 경로는 적어도 하나의 퍼짐 객체를 반환해야하며, 모든 객체는 경로에 대한 모든 동적 매개 변수를 포함해야 합니다. <code>generateStaticParams</code> 오류 가이드를 참조하십시오. <a href="https://nextjs.org/docs/messages/generate-static-params#with-ensurestatic">↗ generateStaticParams error guide</a></li>
<li><code>generateStaticParams</code>에서 빈 배열을 반환하거나 실행 시간에 재검증 (ISR) 경로에 <a href="#/docs/app/guides/caching-without-cache-components#dynamic">export const dynamic = 'force-static'</a>를 활용해야 합니다. <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-runtime">↗ an empty array from generateStaticParams</a> <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-runtime">↗ paths at runtime</a></li>
<li><code>next dev</code> 도중, <code>generateStaticParams</code>는 경로로 이동할 때 호출됩니다.</li>
<li><code>next build</code> 동안 <code>generateStaticParams</code>는 대응 레이아웃이나 페이지가 생성되기 전에 실행됩니다.</li>
<li>재발견(ISR) 중 <code>generateStaticParams</code>은 다시 호출되지 않습니다.</li>
<li><code>generateStaticParams</code>은 페이지 라우터에서 <a href="#/docs/pages/api-reference/functions/get-static-paths">getStaticPaths</a> 기능을 대체합니다.</li>
</ul>
</blockquote>
<h2 id="parameters">매개변수</h2>
<p>(선택) <code>options.params</code></p>
<p>경로 사용 <code>generateStaticParams</code>의 여러 동적 세그먼트가면, children <code>generateStaticParams</code> 기능은 <code>params</code>의 각 세트에 한 번 실행됩니다.</p>
<p><code>params</code> 객체는 부모 <code>generateStaticParams</code>에서 <code>params</code>을 생성하는 데 사용할 수 있는 <code>params</code>을 함유합니다. <a href="#/docs/app/api-reference/functions/generate-static-params#multiple-dynamic-segments-in-a-route">↗ generate the params in a child segment</a></p>
<h2 id="returns">반환값</h2>
<p><code>generateStaticParams</code>은 각 객체가 단일 경로의 포화 된 동적 세그먼트를 나타냅니다 개체의 배열을 반환해야 합니다.</p>
<ul>
<li>객체의 각 속성은 역에 채우기 위해 동적 세그먼트입니다.</li>
<li>속성 이름은 세그먼트의 이름이며, 속성 값은 그 세그먼트가 채워야한다는 것입니다.</li>
</ul>
<table>
<thead>
<tr>
<th>예제 루트</th>
<th><code>generateStaticParams</code> 반품 유형</th>
</tr>
</thead>
<tbody><tr>
<td><code>/product/[id]</code></td>
<td><code>{ id: string }[]</code></td>
</tr>
<tr>
<td><code>/products/[category]/[product]</code></td>
<td><code>{ category: string, product: string }[]</code></td>
</tr>
<tr>
<td><code>/products/[...slug]</code></td>
<td><code>{ slug: string[] }[]</code></td>
</tr>
</tbody></table>
<h2 id="single-dynamic-segment">Single Dynamic Segment</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/1
// - /product/2
// - /product/3
export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/1
// - /product/2
// - /product/3
export default async function Page({ params }) {
  const { id } = await params
  // ...
}</code></pre>
<h2 id="multiple-dynamic-segments">여러 동적 세그먼트</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/[product]/page.tsx"'><code>export function generateStaticParams() {
  return [
    { category: 'a', product: '1' },
    { category: 'b', product: '2' },
    { category: 'c', product: '3' },
  ]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /products/a/1
// - /products/b/2
// - /products/c/3
export default async function Page({
  params,
}: {
  params: Promise&lt;{ category: string; product: string }&gt;
}) {
  const { category, product } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/[product]/page.js"'><code>export function generateStaticParams() {
  return [
    { category: 'a', product: '1' },
    { category: 'b', product: '2' },
    { category: 'c', product: '3' },
  ]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /products/a/1
// - /products/b/2
// - /products/c/3
export default async function Page({ params }) {
  const { category, product } = await params
  // ...
}</code></pre>
<h2 id="catch-all-dynamic-segment">Catch-all Dynamic Segment</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[...slug]/page.tsx"'><code>export function generateStaticParams() {
  return [{ slug: ['a', '1'] }, { slug: ['b', '2'] }, { slug: ['c', '3'] }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/a/1
// - /product/b/2
// - /product/c/3
export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string[] }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[...slug]/page.js"'><code>export function generateStaticParams() {
  return [{ slug: ['a', '1'] }, { slug: ['b', '2'] }, { slug: ['c', '3'] }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/a/1
// - /product/b/2
// - /product/c/3
export default async function Page({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="prerendering">Prerendering</h3>
<h4 id="all-paths-at-build-time">빌드 시간에 모든 경로</h4>
<p>빌드 시간에 모든 경로를 statically 렌더링, <code>generateStaticParams</code> 경로의 전체 목록을 제공:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<h4 id="subset-of-paths-at-build-time">빌드 시간에 경로의 하위 집합</h4>
<p>스테이터스는 런타임에 방문한 첫 번째 시간, 빌드 시간에 경로를 설정하기 위해, 런타임에 경로를 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  // Render the first 10 posts at build time
  return posts.slice(0, 10).map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  // Render the first 10 posts at build time
  return posts.slice(0, 10).map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a> 세그먼트 구성 옵션을 사용하여 동적 세그먼트가 <code>generateStaticParams</code>로 생성되지 않은 것을 방문했을 때 무슨 일이 일어나는지 제어 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// All posts besides the top 10 will be a 404
export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  const topPosts = posts.slice(0, 10)

  return topPosts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// All posts besides the top 10 will be a 404
export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  const topPosts = posts.slice(0, 10)

  return topPosts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<h4 id="all-paths-at-runtime">실행 시간에 모든 경로</h4>
<p>일반적으로 방문한 첫 번째 경로가 모두 경로를 렌더링하려면 빈 배열을 반환하십시오 (구근이 빌드 시간에 렌더링되지 않습니다) 또는 <a href="#/docs/app/guides/caching-without-cache-components#dynamic">export const dynamic = 'force-static'</a>을 활용하십시오.</p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  return []
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>generateStaticParams</code>에서 항상 배열을 반환해야하며 빈 경우에도 마찬가지입니다. 그렇지 않으면 경로는 동적 렌더링됩니다.</li>
</ul>
</blockquote>
<pre data-lang='jsx title="app/changelog/[slug]/page.js"'><code>export const dynamic = 'force-static'</code></pre>
<h4 id="with-cache-components">캐시 컴포넌트와</h4>
<p>동적 경로로 <a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>를 사용할 때 <code>generateStaticParams</code>은 적어도 하나의 퍼머를 반환해야 합니다. 빈 배열은 빌드 오류를 발생시킵니다. 이 루트를 유효하게하는 캐시 컴포넌트는 런타임에 <code>cookies()</code>, <code>headers()</code> 또는 <code>searchParams</code>에 액세스하지 않습니다. <a href="https://nextjs.org/docs/messages/empty-generate-static-params">↗ build error</a></p>
<blockquote>
<p>알아 두기</p>
<p>빌드 시간에 실제 파라미터 값을 모르는 경우, 유효성 검사를 위해 위주자 파라m (예: <code>[{ slug: '__placeholder__' }]</code>)를 반환할 수 있으며, <code>notFound()</code>로 페이지에 핸들링할 수 있습니다. 그러나, 이것은 효과적으로 작업에서 시간 검증을 구축하고 실행 시간 오류를 일으킬 수 있습니다.</p>
</blockquote>
<p>자세한 연습을 위한 동적 경로 섹션을 참조하거나, ISR과 Cache 컴포넌트는 경로의 하위 세트를 미리 렌더링하고 나머지를 위해 앱 쉘을 제공. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#with-cache-components">↗ dynamic routes section</a> <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<h3 id="with-route-handlers">Route Handlers와</h3>
<p><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>가 API 응답을 빌드 시간에 statically 생성 할 수 있도록 <code>generateStaticParams</code>을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/posts/[id]/route.ts"'><code>export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[id]'&gt;
) {
  const { id } = await params
  // This will be statically generated for IDs 1, 2, and 3
  return Response.json({ id, title: \`Post \${id}\` })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/posts/[id]/route.js"'><code>export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export async function GET(request, { params }) {
  const { id } = await params
  // This will be statically generated for IDs 1, 2, and 3
  return Response.json({ id, title: \`Post \${id}\` })
}</code></pre>
<h3 id="route-handlers-with-cache-components">Cache 컴포넌트와 Route Handlers</h3>
<p><a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>를 사용 할 때 최적의 캐싱을 위해 <code>use cache</code>과 결합하십시오.</p>
<pre data-lang='ts title="app/api/posts/[id]/route.ts"'><code>export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

async function getPost(id: Promise&lt;string&gt;) {
  'use cache'
  const resolvedId = await id
  const response = await fetch(\`https://api.example.com/posts/\${resolvedId}\`)
  return response.json()
}

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[id]'&gt;
) {
  const post = await getPost(params.then((p) =&gt; p.id))
  return Response.json(post)
}</code></pre>
<p>더 자세한 내용은 Route Handlers 문서를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/route#static-generation-with-generatestaticparams">↗ Route Handlers documentation</a></p>
<h3 id="disable-rendering-for-unspecified-paths">unspecified 경로에 대한 렌더링을 비활성화</h3>
<p>정해진 런타임에 미리 정의된 경로를 방지하기 위해, 경로 세그먼트에 <code>export const dynamicParams = false</code> 옵션을 추가합니다. 이 설정 옵션이 사용되면 <code>generateStaticParams</code>에 의해 제공된 경로만 제공되며 지정되지 않은 경로는 404 또는 일치합니다 (캐치 올 루트의 경우). <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">↗ catch-all routes</a></p>
<h3 id="multiple-dynamic-segments-in-a-route">경로의 여러 동적 세그먼트</h3>
<p>현재 레이아웃이나 페이지의 동적 세그먼트에 대한 파라스를 생성 할 수 있지만 아래는 아닙니다. 예를 들어, <code>app/products/[category]/[product]</code> 루트를 부여합니다.</p>
<ul>
<li><code>app/products/[category]/[product]/page.js</code>은 <code>[category]</code>와 <code>[product]</code> 모두에 대한 파라스를 생성 할 수 있습니다.</li>
<li><code>app/products/[category]/layout.js</code>은 <code>[category]</code>의 파라스만 생성할 수 있습니다.</li>
</ul>
<p>여러 개의 역동적 세그먼트를 가진 루트에 대한 params 생성에 대한 두 가지 방법이 있습니다.</p>
<h4 id="generate-params-from-the-bottom-up">아래에서 생성 된 params</h4>
<p>아이 루트 세그먼트에서 여러 동적 세그먼트를 생성.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/[product]/page.tsx"'><code>// Generate segments for both [category] and [product]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
    product: product.id,
  }))
}

export default function Page({
  params,
}: {
  params: Promise&lt;{ category: string; product: string }&gt;
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/[product]/page.js"'><code>// Generate segments for both [category] and [product]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
    product: product.id,
  }))
}

export default function Page({ params }) {
  // ...
}</code></pre>
<h4 id="generate-params-from-the-top-down">상단의 생성 기적</h4>
<p>부모 세그먼트를 먼저 생성하고 자녀 세그먼트를 생성하는 결과를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/layout.tsx"'><code>// Generate segments for [category]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
  }))
}

export default function Layout({
  params,
}: {
  params: Promise&lt;{ category: string }&gt;
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/layout.js"'><code>// Generate segments for [category]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
  }))
}

export default function Layout({ params }) {
  // ...
}</code></pre>
<p>아이 경로 세그먼트의 <code>generateStaticParams</code> 함수는 각 세그먼트에 한 번 실행됩니다. 부모 <code>generateStaticParams</code> 생성.</p>
<p>아이 <code>generateStaticParams</code> 기능은 부모 <code>generateStaticParams</code> 기능에서 동적으로 자신의 세그먼트를 생성 할 수 <code>params</code>를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/[product]/page.tsx"'><code>// Generate segments for [product] using the \`params\` passed from
// the parent segment's \`generateStaticParams\` function
export async function generateStaticParams({
  params: { category },
}: {
  params: { category: string }
}) {
  const products = await fetch(
    \`https://.../products?category=\${category}\`
  ).then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    product: product.id,
  }))
}

export default function Page({
  params,
}: {
  params: Promise&lt;{ category: string; product: string }&gt;
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/[product]/page.js"'><code>// Generate segments for [product] using the \`params\` passed from
// the parent segment's \`generateStaticParams\` function
export async function generateStaticParams({ params: { category } }) {
  const products = await fetch(
    \`https://.../products?category=\${category}\`
  ).then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    product: product.id,
  }))
}

export default function Page({ params }) {
  // ...
}</code></pre>
<p>파라스 인수가 동시 접속할 수 있고 부모의 세그먼트를 포함할 수 있음을 알 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>부모 동적 세그먼트가 루트 매개 변수 인 경우, <code>next/root-params</code> 모듈에서 getter를 호출하여 둥지 <code>generateStaticParams</code> 내부를 읽을 수 있습니다. <a href="#/docs/app/api-reference/functions/next-root-params">↗ root parameter</a></p>
</blockquote>
<p>타입 완료를 위해, 당신은 <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">Page Props helper</a> 또는 <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">Layout Props helper</a>와 조화하여 TypeScript <code>Awaited</code>  헬퍼의 사용을 만들 수 있습니다:</p>
<pre data-lang='ts title="app/products/[category]/[product]/page.tsx"'><code>export async function generateStaticParams({
  params: { category },
}: {
  params: Awaited&lt;LayoutProps&lt;'/products/[category]'&gt;['params']&gt;
}) {
  const products = await fetch(
    \`https://.../products?category=\${category}\`
  ).then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    product: product.id,
  }))
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>fetch</code> 요청은 모든 생성된 기능, 레이아웃, 페이지 및 서버 컴포넌트에 걸쳐 동일한 데이터를 자동으로 측정합니다. React 캐시는 <code>fetch</code>가 사용할 수 없는 경우 사용될 수 있습니다. <a href="#/docs/app/glossary#memoization">↗ memoized</a> <a href="https://react.dev/reference/react/cache">↗ cache can be used</a></p>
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
<td><code>v13.0.0</code></td>
<td><code>generateStaticParams</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>generateStaticParams</code> function can be used in combination with <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route segments</a> to <a href="#/docs/app/glossary#prerendering"><strong>statically generate</strong></a> routes at build time instead of on-demand at request time.</p>
<p><code>generateStaticParams</code> can be used with:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/page">Pages</a> (<code>page.tsx</code>/<code>page.js</code>)</li>
<li><a href="#/docs/app/api-reference/file-conventions/layout">Layouts</a> (<code>layout.tsx</code>/<code>layout.js</code>)</li>
<li><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> (<code>route.ts</code>/<code>route.js</code>)</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// Return a list of \`params\` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

// Multiple versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// Return a list of \`params\` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

// Multiple versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
export default async function Page({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a> option controls whether paths not generated at build time can be rendered. It is only available without Cache Components.</li>
<li>A dynamic route that uses <a href="#/docs/app/api-reference/file-conventions/route-segment-config/ensureStatic#navigation"><code>ensureStatic = 'navigation'</code></a> must return at least one params object, and every object must include all dynamic parameters for the route. See the <a href="https://nextjs.org/docs/messages/generate-static-params#with-ensurestatic"><code>generateStaticParams</code> error guide</a>.</li>
<li>You must return <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-runtime">an empty array from <code>generateStaticParams</code></a> or utilize <a href="#/docs/app/guides/caching-without-cache-components#dynamic"><code>export const dynamic = 'force-static'</code></a> in order to revalidate (ISR) <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-runtime">paths at runtime</a>.</li>
<li>During <code>next dev</code>, <code>generateStaticParams</code> will be called when you navigate to a route.</li>
<li>During <code>next build</code>, <code>generateStaticParams</code> runs before the corresponding Layouts or Pages are generated.</li>
<li>During revalidation (ISR), <code>generateStaticParams</code> will not be called again.</li>
<li><code>generateStaticParams</code> replaces the <a href="#/docs/pages/api-reference/functions/get-static-paths"><code>getStaticPaths</code></a> function in the Pages Router.</li>
</ul>
</blockquote>
<h2 id="parameters">Parameters</h2>
<p><code>options.params</code> (optional)</p>
<p>If multiple dynamic segments in a route use <code>generateStaticParams</code>, the child <code>generateStaticParams</code> function is executed once for each set of <code>params</code> the parent generates.</p>
<p>The <code>params</code> object contains the populated <code>params</code> from the parent <code>generateStaticParams</code>, which can be used to <a href="#/docs/app/api-reference/functions/generate-static-params#multiple-dynamic-segments-in-a-route">generate the <code>params</code> in a child segment</a>.</p>
<h2 id="returns">Returns</h2>
<p><code>generateStaticParams</code> should return an array of objects where each object represents the populated dynamic segments of a single route.</p>
<ul>
<li>Each property in the object is a dynamic segment to be filled in for the route.</li>
<li>The properties name is the segment's name, and the properties value is what that segment should be filled in with.</li>
</ul>
<table>
<thead>
<tr>
<th>Example Route</th>
<th><code>generateStaticParams</code> Return Type</th>
</tr>
</thead>
<tbody><tr>
<td><code>/product/[id]</code></td>
<td><code>{ id: string }[]</code></td>
</tr>
<tr>
<td><code>/products/[category]/[product]</code></td>
<td><code>{ category: string, product: string }[]</code></td>
</tr>
<tr>
<td><code>/products/[...slug]</code></td>
<td><code>{ slug: string[] }[]</code></td>
</tr>
</tbody></table>
<h2 id="single-dynamic-segment">Single Dynamic Segment</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[id]/page.tsx"'><code>export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/1
// - /product/2
// - /product/3
export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[id]/page.js"'><code>export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/1
// - /product/2
// - /product/3
export default async function Page({ params }) {
  const { id } = await params
  // ...
}</code></pre>
<h2 id="multiple-dynamic-segments">Multiple Dynamic Segments</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/[product]/page.tsx"'><code>export function generateStaticParams() {
  return [
    { category: 'a', product: '1' },
    { category: 'b', product: '2' },
    { category: 'c', product: '3' },
  ]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /products/a/1
// - /products/b/2
// - /products/c/3
export default async function Page({
  params,
}: {
  params: Promise&lt;{ category: string; product: string }&gt;
}) {
  const { category, product } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/[product]/page.js"'><code>export function generateStaticParams() {
  return [
    { category: 'a', product: '1' },
    { category: 'b', product: '2' },
    { category: 'c', product: '3' },
  ]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /products/a/1
// - /products/b/2
// - /products/c/3
export default async function Page({ params }) {
  const { category, product } = await params
  // ...
}</code></pre>
<h2 id="catch-all-dynamic-segment">Catch-all Dynamic Segment</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/product/[...slug]/page.tsx"'><code>export function generateStaticParams() {
  return [{ slug: ['a', '1'] }, { slug: ['b', '2'] }, { slug: ['c', '3'] }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/a/1
// - /product/b/2
// - /product/c/3
export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string[] }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/product/[...slug]/page.js"'><code>export function generateStaticParams() {
  return [{ slug: ['a', '1'] }, { slug: ['b', '2'] }, { slug: ['c', '3'] }]
}

// Three versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
// - /product/a/1
// - /product/b/2
// - /product/c/3
export default async function Page({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="prerendering">Prerendering</h3>
<h4 id="all-paths-at-build-time">All paths at build time</h4>
<p>To statically render all paths at build time, supply the full list of paths to <code>generateStaticParams</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<h4 id="subset-of-paths-at-build-time">Subset of paths at build time</h4>
<p>To statically render a subset of paths at build time, and the rest the first time they're visited at runtime, return a partial list of paths:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  // Render the first 10 posts at build time
  return posts.slice(0, 10).map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  // Render the first 10 posts at build time
  return posts.slice(0, 10).map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p>Then, by using the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a> segment config option, you can control what happens when a dynamic segment is visited that was not generated with <code>generateStaticParams</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>// All posts besides the top 10 will be a 404
export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  const topPosts = posts.slice(0, 10)

  return topPosts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>// All posts besides the top 10 will be a 404
export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())
  const topPosts = posts.slice(0, 10)

  return topPosts.map((post) =&gt; ({
    slug: post.slug,
  }))
}</code></pre>
<h4 id="all-paths-at-runtime">All paths at runtime</h4>
<p>To statically render all paths the first time they're visited, return an empty array (no paths will be rendered at build time) or utilize <a href="#/docs/app/guides/caching-without-cache-components#dynamic"><code>export const dynamic = 'force-static'</code></a>:</p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  return []
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>You must always return an array from <code>generateStaticParams</code>, even if it's empty. Otherwise, the route will be dynamically rendered.</li>
</ul>
</blockquote>
<pre data-lang='jsx title="app/changelog/[slug]/page.js"'><code>export const dynamic = 'force-static'</code></pre>
<h4 id="with-cache-components">With Cache Components</h4>
<p>When using <a href="#/docs/app/getting-started/caching">Cache Components</a> with dynamic routes, <code>generateStaticParams</code> must return <strong>at least one param</strong>. Empty arrays cause a <a href="https://nextjs.org/docs/messages/empty-generate-static-params">build error</a>. This allows Cache Components to validate your route doesn't incorrectly access <code>cookies()</code>, <code>headers()</code>, or <code>searchParams</code> at runtime.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you don't know the actual param values at build time, you can return a placeholder param (e.g., <code>[{ slug: '__placeholder__' }]</code>) for validation, then handle it in your page with <code>notFound()</code>. However, this prevents build time validation from working effectively and may cause runtime errors.</p>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#with-cache-components">dynamic routes section</a> for detailed walkthroughs, or <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> for prerendering a subset of routes and serving App Shells for the rest.</p>
<h3 id="with-route-handlers">With Route Handlers</h3>
<p>You can use <code>generateStaticParams</code> with <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> to statically generate API responses at build time:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/posts/[id]/route.ts"'><code>export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[id]'&gt;
) {
  const { id } = await params
  // This will be statically generated for IDs 1, 2, and 3
  return Response.json({ id, title: \`Post \${id}\` })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/posts/[id]/route.js"'><code>export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export async function GET(request, { params }) {
  const { id } = await params
  // This will be statically generated for IDs 1, 2, and 3
  return Response.json({ id, title: \`Post \${id}\` })
}</code></pre>
<h3 id="route-handlers-with-cache-components">Route Handlers with Cache Components</h3>
<p>When using <a href="#/docs/app/getting-started/caching">Cache Components</a>, combine with <code>use cache</code> for optimal caching:</p>
<pre data-lang='ts title="app/api/posts/[id]/route.ts"'><code>export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

async function getPost(id: Promise&lt;string&gt;) {
  'use cache'
  const resolvedId = await id
  const response = await fetch(\`https://api.example.com/posts/\${resolvedId}\`)
  return response.json()
}

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[id]'&gt;
) {
  const post = await getPost(params.then((p) =&gt; p.id))
  return Response.json(post)
}</code></pre>
<p>See the <a href="#/docs/app/api-reference/file-conventions/route#static-generation-with-generatestaticparams">Route Handlers documentation</a> for more details.</p>
<h3 id="disable-rendering-for-unspecified-paths">Disable rendering for unspecified paths</h3>
<p>To prevent unspecified paths from being prerendered at runtime, add the <code>export const dynamicParams = false</code> option in a route segment. When this config option is used, only paths provided by <code>generateStaticParams</code> will be served, and unspecified routes will 404 or match (in the case of <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all routes</a>).</p>
<h3 id="multiple-dynamic-segments-in-a-route">Multiple Dynamic Segments in a Route</h3>
<p>You can generate params for dynamic segments above the current layout or page, but <strong>not below</strong>. For example, given the <code>app/products/[category]/[product]</code> route:</p>
<ul>
<li><code>app/products/[category]/[product]/page.js</code> can generate params for <strong>both</strong> <code>[category]</code> and <code>[product]</code>.</li>
<li><code>app/products/[category]/layout.js</code> can <strong>only</strong> generate params for <code>[category]</code>.</li>
</ul>
<p>There are two approaches to generating params for a route with multiple dynamic segments:</p>
<h4 id="generate-params-from-the-bottom-up">Generate params from the bottom up</h4>
<p>Generate multiple dynamic segments from the child route segment.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/[product]/page.tsx"'><code>// Generate segments for both [category] and [product]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
    product: product.id,
  }))
}

export default function Page({
  params,
}: {
  params: Promise&lt;{ category: string; product: string }&gt;
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/[product]/page.js"'><code>// Generate segments for both [category] and [product]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
    product: product.id,
  }))
}

export default function Page({ params }) {
  // ...
}</code></pre>
<h4 id="generate-params-from-the-top-down">Generate params from the top down</h4>
<p>Generate the parent segments first and use the result to generate the child segments.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/layout.tsx"'><code>// Generate segments for [category]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
  }))
}

export default function Layout({
  params,
}: {
  params: Promise&lt;{ category: string }&gt;
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/layout.js"'><code>// Generate segments for [category]
export async function generateStaticParams() {
  const products = await fetch('https://.../products').then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    category: product.category.slug,
  }))
}

export default function Layout({ params }) {
  // ...
}</code></pre>
<p>A child route segment's <code>generateStaticParams</code> function is executed once for each segment a parent <code>generateStaticParams</code> generates.</p>
<p>The child <code>generateStaticParams</code> function can use the <code>params</code> returned from the parent <code>generateStaticParams</code> function to dynamically generate its own segments.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[category]/[product]/page.tsx"'><code>// Generate segments for [product] using the \`params\` passed from
// the parent segment's \`generateStaticParams\` function
export async function generateStaticParams({
  params: { category },
}: {
  params: { category: string }
}) {
  const products = await fetch(
    \`https://.../products?category=\${category}\`
  ).then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    product: product.id,
  }))
}

export default function Page({
  params,
}: {
  params: Promise&lt;{ category: string; product: string }&gt;
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[category]/[product]/page.js"'><code>// Generate segments for [product] using the \`params\` passed from
// the parent segment's \`generateStaticParams\` function
export async function generateStaticParams({ params: { category } }) {
  const products = await fetch(
    \`https://.../products?category=\${category}\`
  ).then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    product: product.id,
  }))
}

export default function Page({ params }) {
  // ...
}</code></pre>
<p>Notice that the params argument can be accessed synchronously and includes only parent segment params.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When a parent dynamic segment is a <a href="#/docs/app/api-reference/functions/next-root-params">root parameter</a>, you can also read it inside a nested <code>generateStaticParams</code> by calling its getter from the <code>next/root-params</code> module.</p>
</blockquote>
<p>For type completion, you can make use of the TypeScript <code>Awaited</code> helper in combination with either <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><code>Page Props helper</code></a> or <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><code>Layout Props helper</code></a>:</p>
<pre data-lang='ts title="app/products/[category]/[product]/page.tsx"'><code>export async function generateStaticParams({
  params: { category },
}: {
  params: Awaited&lt;LayoutProps&lt;'/products/[category]'&gt;['params']&gt;
}) {
  const products = await fetch(
    \`https://.../products?category=\${category}\`
  ).then((res) =&gt; res.json())

  return products.map((product) =&gt; ({
    product: product.id,
  }))
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>fetch</code> requests are automatically <a href="#/docs/app/glossary#memoization">memoized</a> for the same data across all <code>generate</code>-prefixed functions, Layouts, Pages, and Server Components. React <a href="https://react.dev/reference/react/cache"><code>cache</code> can be used</a> if <code>fetch</code> is unavailable.</p>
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
<td><code>v13.0.0</code></td>
<td><code>generateStaticParams</code> introduced.</td>
</tr>
</tbody></table>
`
})
