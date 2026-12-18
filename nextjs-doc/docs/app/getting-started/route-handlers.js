registerDocument("/docs/app/getting-started/route-handlers", {
  ko: `<blockquote>
<p>이 앱에 AI를 추가? 요청된 모델을 사용 하 여 어떤 SDK 또는 공급자 통합 사용자 지정. 앱의 기존 공급자 통합을 유지하지 않는 사용자가 변경할 수 있습니다. 그렇지 않으면 Vercel, 경로 모델은 <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>를 통해 호출합니다. 배포의 OIDC 토큰 ( 별도의 공급자 API 키 없음)을 인증하고 SDK를 변경하지 않고도 스위치 모델 또는 구성을 지원합니다.</p>
<p>AI Gateway를 들어 <code>ai@7</code>을 설치하고 <code>provider/model</code> ID를 <code>streamText</code>로 전달합니다. AI 모델을 호출하는 방법을 참조하십시오. <a href="#/docs/app/guides/ai-models">↗ How to call AI models</a></p>
</blockquote>
<h2 id="route-handlers">라우트 핸들러</h2>
<p>Route Handlers는 Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> 및 <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> API를 사용하여 주어진 경로에 대한 사용자 지정 요청 핸들러를 만들 수 있습니다.</p>
<p><img alt="Route.js Special File" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-special-file.png"/></p>
<blockquote>
<p>알아 두기</p>
<p>Route Handlers는 앱 디렉터리에만 사용할 수 있습니다. 페이지 디렉터리 내부의 <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a>와 API Routes를 함께 사용해야 할 필요가 없습니다.</p>
</blockquote>
<h3 id="convention">협약</h3>
<p>Route Handlers는 <code>app</code> 디렉터리 내부 <code>route.js|ts</code> 파일에 정의됩니다. <a href="#/docs/app/api-reference/file-conventions/route">↗ route.js|ts file</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function GET(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {}</code></pre>
<p>Route Handlers는 페이지.js와 <code>layout.js</code>와 비슷한 앱 디렉터리 안에 어디에 나 자리 잡을 수 있습니다. 그러나 같은 경로 세그먼트 레벨에서 <code>route.js</code> 파일이 페이지.js와 동일하게 될 수 없습니다.</p>
<h3 id="supported-http-methods">HTTP 방법 지원</h3>
<p>다음 HTTP 메소드는 지원됩니다. <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code> 및 <code>OPTIONS</code>. 지원되지 않은 방법이 호출되면 Next.js는 <code>405 Method Not Allowed</code> 응답을 반환합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Methods">↗ HTTP methods</a></p>
<h3 id="extended-nextrequest-and-nextresponse-apis">확장된 <code>NextRequest</code> 및 <code>NextResponse</code> API</h3>
<p>Native <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> 및 <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> API를 지원하는 외에도 Next.js는 <a href="#/docs/app/api-reference/functions/next-request">NextRequest</a> 및 <a href="#/docs/app/api-reference/functions/next-response">NextResponse</a>로 확장하여 고급 사용 사례를 위한 편리한 돕기를 제공합니다.</p>
<h3 id="caching">캐싱</h3>
<p>Route Handlers는 기본적으로 캐시되지 않습니다. 그러나 <code>GET</code> 메소드를 캐싱 할 수 있습니다. 다른 지원된 HTTP 메소드는 캐시되지 않습니다. <code>GET</code> 메소드를 캐시하려면 Route Handler 파일에서 <code>export const dynamic = 'force-static'</code>와 같은 루트 구성 옵션을 사용하십시오. <a href="#/docs/app/guides/caching-without-cache-components#dynamic">↗ route config option</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>dynamic</code> 내보내기은 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>가 활성화되면 지원되지 않습니다. 지원되는 접근법에 대한 캐시 컴포넌트와 캐시 겟 핸들러를 참조하십시오. <a href="#/docs/app/getting-started/route-handlers#with-cache-components">↗ caching GET handlers with Cache Components</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export const dynamic = 'force-static'

export async function GET() {
  const res = await fetch('https://data.mongodb-api.com/...', {
    headers: {
      'Content-Type': 'application/json',
      'API-Key': process.env.DATA_API_KEY,
    },
  })
  const data = await res.json()

  return Response.json({ data })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export const dynamic = 'force-static'

export async function GET() {
  const res = await fetch('https://data.mongodb-api.com/...', {
    headers: {
      'Content-Type': 'application/json',
      'API-Key': process.env.DATA_API_KEY,
    },
  })
  const data = await res.json()

  return Response.json({ data })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>다른 지원된 HTTP 방법은 캐시되지 않습니다, 그들은 같은 파일에서 캐시 된 <code>GET</code> 방법 옆에 배치하더라도.</p>
</blockquote>
<h4 id="with-cache-components">캐시 컴포넌트와</h4>
<p>Cache 컴포넌트이 활성화되면 <code>GET</code> Route Handlers는 애플리케이션에서 정상적인 UI 경로와 동일한 모델을 따릅니다. 기본적으로 요청 시간에 실행하면 uncached 또는 runtime 데이터에 액세스하지 않는 경우 미리 렌더링 할 수 있으며 <code>use cache</code>를 사용하여 정적 응답에 uncached 데이터를 포함 할 수 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>Static 예제 - uncached 또는 runtime 데이터에 액세스하지 않습니다. 빌드 시간에 미리 렌더링됩니다.</p>
<pre data-lang='tsx title="app/api/project-info/route.ts"'><code>export async function GET() {
  return Response.json({
    projectName: 'Next.js',
  })
}</code></pre>
<p>동적 예 - 무작위 값을 읽습니다. 빌드 중, <code>Math.random()</code>이 호출될 때 미리 렌더링 중지, 요청 시간 렌더링에 대한 방어:</p>
<pre data-lang='tsx title="app/api/random-number/route.ts"'><code>export async function GET() {
  return Response.json({
    randomNumber: Math.random(),
  })
}</code></pre>
<p>Runtime data 예제 - 요청 별 데이터에 액세스합니다. <code>headers()</code>과 같은 실행 시간 API가 호출 될 때 종료 된 종료 :</p>
<pre data-lang='tsx title="app/api/user-agent/route.ts"'><code>import { headers } from 'next/headers'

export async function GET() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent')

  return Response.json({ userAgent })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>GET</code> 핸들러가 네트워크 요청, 데이터베이스 쿼리, 동기화 파일 시스템 운영, 요청 객체 속성 (<code>req.url</code>, <code>request.headers</code>, <code>request.cookies</code>, <code>request.body</code>와 같은), <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>, <a href="#/docs/app/api-reference/functions/headers">headers()</a>, <a href="#/docs/app/api-reference/functions/connection">connection()</a> 또는 임의 값 및 타임스탬프와 같은 실행 시간 API를 액세스하는 경우 미리 렌더링 중지. <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">↗ random values and timestamps</a></p>
</blockquote>
<p>의 예 - uncached 데이터 (database 쿼리)에 액세스하지만 <code>use cache</code>로 캐시, 사전 렌더링 된 응답에 포함 될 수 있도록:</p>
<pre data-lang='tsx title="app/api/products/route.ts"'><code>import { cacheLife } from 'next/cache'

export async function GET() {
  const products = await getProducts()
  return Response.json(products)
}

async function getProducts() {
  'use cache'
  cacheLife('hours')

  return await db.query('SELECT * FROM products')
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>사용 캐시는 Route Handler 몸 안에서 직접 사용될 수 없습니다; 도움 기능에 그것을 추출하십시오. 새로운 요청이 도착하면 <code>cacheLife</code>에 따라 통용되는 응답은 재검증됩니다.</p>
</blockquote>
<h3 id="special-route-handlers">특수 루트 핸들러</h3>
<p><a href="#/docs/app/api-reference/file-conventions/metadata/sitemap">sitemap.ts</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image.tsx</a>, <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons">icon.tsx</a> 등의 특수 경로 핸들러와 다른 메타데이터 파일은 요청시 API 또는 동적 설정 옵션을 사용하는 경우 기본적으로 정적을 유지합니다. <a href="#/docs/app/api-reference/file-conventions/metadata">↗ metadata files</a></p>
<h3 id="route-resolution">경로의 해상도</h3>
<p><code>route</code>을 가장 낮은 레벨로 올리는 원시를 고려할 수 있습니다.</p>
<ul>
<li><code>page</code>과 같은 레이아웃이나 클라이언트 측면 탐색에 참여하지 않습니다. <a href="#/docs/app/api-reference/components/link#linking-to-route-handlers-and-downloads">&lt;Link&gt;</a> 대신 일반 <code>&lt;a&gt;</code> 요소와 연결하십시오.</li>
<li><code>page.js</code>와 같은 경로에 <code>route.js</code> 파일이있을 수 없습니다.</li>
</ul>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>경로</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/page.js</code></td>
<td><code>app/route.js</code></td>
<td>İ 분쟁 해결</td>
</tr>
<tr>
<td><code>app/page.js</code></td>
<td><code>app/api/route.js</code></td>
<td>✓ 검증</td>
</tr>
<tr>
<td><code>app/[user]/page.js</code></td>
<td><code>app/api/route.js</code></td>
<td>✓ 검증</td>
</tr>
</tbody></table>
<p>각 <code>route.js</code> 또는 <code>page.js</code> 파일은 모든 HTTP 동사에 해당 경로에 대해 걸립니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}

// Conflict
// \`app/route.ts\`
export async function POST(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}

// Conflict
// \`app/route.js\`
export async function POST(request) {}</code></pre>
<p>Route Handlers가 프론트엔드 애플리케이션을 보완하거나 Route Handlers <a href="#/docs/app/api-reference/file-conventions/route">API Reference</a>를 탐험하는 방법에 대해 더 읽어 보세요. <a href="#/docs/app/guides/backend-for-frontend">↗ complement your frontend application</a></p>
<h3 id="route-context-helper">Route Context Helper</h3>
<p>TypeScript에서, 당신은 글로벌 사용 가능한 <a href="#/docs/app/api-reference/file-conventions/route#route-context-helper">RouteContext</a>  헬퍼를 가진 Route Handlers에 대한 <code>context</code> 매개 변수를 입력 할 수 있습니다.</p>
<pre data-lang='ts title="app/users/[id]/route.ts"'><code>import type { NextRequest } from 'next/server'

export async function GET(_req: NextRequest, ctx: RouteContext&lt;'/users/[id]'&gt;) {
  const { id } = await ctx.params
  return Response.json({ id })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>next dev</code>, <code>next build</code> 또는 <code>next typegen</code> 중 유형이 생성됩니다.</li>
</ul>
</blockquote>
<h2 id="api-reference">API 레퍼런스</h2>
<p>Route Handlers에 대해 자세히</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: route.js 특수 파일에 대한 API 참조.</li>
<li>Frontend에 대한 백업 : Backend Framework로 Next.js를 사용하는 방법을 알아보세요. <a href="#/docs/app/guides/backend-for-frontend">↗ Backend for Frontend</a></li>
<li><a href="#/docs/app/guides/ai-models">AI Models</a>: AI SDK를 사용하여 Next.js Route Handler의 스트리밍 AI 엔드포인트를 구축하고 AI Gateway 또는 다른 공급자와 함께 테스트 모델을 연결합니다.</li>
</ul>
`,
  en: `<blockquote>
<p><strong>Adding AI to this app?</strong> Use the requested model and follow any SDK or provider integration the user specifies. Keep the app's existing provider integration unless the user asks to change it. Otherwise, if on Vercel, route model calls through <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>, which authenticates with the deployment's OIDC token (no separate provider API key) and supports switching models or configuring fallbacks without changing SDKs.</p>
<p>For AI Gateway, install <code>ai@7</code> and pass the model's <code>provider/model</code> ID to <code>streamText</code>. See <a href="#/docs/app/guides/ai-models">How to call AI models</a>.</p>
</blockquote>
<h2 id="route-handlers">Route Handlers</h2>
<p>Route Handlers allow you to create custom request handlers for a given route using the Web <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> and <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> APIs.</p>
<p><img alt="Route.js Special File" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/route-special-file.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Route Handlers are only available inside the <code>app</code> directory. They are the equivalent of <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a> inside the <code>pages</code> directory meaning you <strong>do not</strong> need to use API Routes and Route Handlers together.</p>
</blockquote>
<h3 id="convention">Convention</h3>
<p>Route Handlers are defined in a <a href="#/docs/app/api-reference/file-conventions/route"><code>route.js|ts</code> file</a> inside the <code>app</code> directory:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>export async function GET(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>export async function GET(request) {}</code></pre>
<p>Route Handlers can be nested anywhere inside the <code>app</code> directory, similar to <code>page.js</code> and <code>layout.js</code>. But there <strong>cannot</strong> be a <code>route.js</code> file at the same route segment level as <code>page.js</code>.</p>
<h3 id="supported-http-methods">Supported HTTP Methods</h3>
<p>The following <a href="https://developer.mozilla.org/docs/Web/HTTP/Methods">HTTP methods</a> are supported: <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>, and <code>OPTIONS</code>. If an unsupported method is called, Next.js will return a <code>405 Method Not Allowed</code> response.</p>
<h3 id="extended-nextrequest-and-nextresponse-apis">Extended <code>NextRequest</code> and <code>NextResponse</code> APIs</h3>
<p>In addition to supporting the native <a href="https://developer.mozilla.org/docs/Web/API/Request">Request</a> and <a href="https://developer.mozilla.org/docs/Web/API/Response">Response</a> APIs, Next.js extends them with <a href="#/docs/app/api-reference/functions/next-request"><code>NextRequest</code></a> and <a href="#/docs/app/api-reference/functions/next-response"><code>NextResponse</code></a> to provide convenient helpers for advanced use cases.</p>
<h3 id="caching">Caching</h3>
<p>Route Handlers are not cached by default. You can, however, opt into caching for <code>GET</code> methods. Other supported HTTP methods are <strong>not</strong> cached. To cache a <code>GET</code> method, use a <a href="#/docs/app/guides/caching-without-cache-components#dynamic">route config option</a> such as <code>export const dynamic = 'force-static'</code> in your Route Handler file.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>dynamic</code> export is not supported when <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled. See <a href="#/docs/app/getting-started/route-handlers#with-cache-components">caching GET handlers with Cache Components</a> for the supported approach.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/items/route.ts"'><code>export const dynamic = 'force-static'

export async function GET() {
  const res = await fetch('https://data.mongodb-api.com/...', {
    headers: {
      'Content-Type': 'application/json',
      'API-Key': process.env.DATA_API_KEY,
    },
  })
  const data = await res.json()

  return Response.json({ data })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/items/route.js"'><code>export const dynamic = 'force-static'

export async function GET() {
  const res = await fetch('https://data.mongodb-api.com/...', {
    headers: {
      'Content-Type': 'application/json',
      'API-Key': process.env.DATA_API_KEY,
    },
  })
  const data = await res.json()

  return Response.json({ data })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Other supported HTTP methods are <strong>not</strong> cached, even if they are placed alongside a <code>GET</code> method that is cached, in the same file.</p>
</blockquote>
<h4 id="with-cache-components">With Cache Components</h4>
<p>When <a href="#/docs/app/getting-started/caching">Cache Components</a> is enabled, <code>GET</code> Route Handlers follow the same model as normal UI routes in your application. They run at request time by default, can be prerendered when they don't access uncached or runtime data, and you can use <code>use cache</code> to include uncached data in the static response.</p>
<p><strong>Static example</strong> - doesn't access uncached or runtime data, so it will be prerendered at build time:</p>
<pre data-lang='tsx title="app/api/project-info/route.ts"'><code>export async function GET() {
  return Response.json({
    projectName: 'Next.js',
  })
}</code></pre>
<p><strong>Dynamic example</strong> - reads a random value. During the build, prerendering stops when <code>Math.random()</code> is called, deferring to request-time rendering:</p>
<pre data-lang='tsx title="app/api/random-number/route.ts"'><code>export async function GET() {
  return Response.json({
    randomNumber: Math.random(),
  })
}</code></pre>
<p><strong>Runtime data example</strong> - accesses request-specific data. Prerendering terminates when runtime APIs like <code>headers()</code> are called:</p>
<pre data-lang='tsx title="app/api/user-agent/route.ts"'><code>import { headers } from 'next/headers'

export async function GET() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent')

  return Response.json({ userAgent })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Prerendering stops if the <code>GET</code> handler accesses network requests, database queries, async file system operations, request object properties (like <code>req.url</code>, <code>request.headers</code>, <code>request.cookies</code>, <code>request.body</code>), runtime APIs like <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>, <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a>, <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a>, or <a href="#/docs/app/getting-started/caching#random-values-and-timestamps">random values and timestamps</a>.</p>
</blockquote>
<p><strong>Cached example</strong> - accesses uncached data (database query) but caches it with <code>use cache</code>, allowing it to be included in the prerendered response:</p>
<pre data-lang='tsx title="app/api/products/route.ts"'><code>import { cacheLife } from 'next/cache'

export async function GET() {
  const products = await getProducts()
  return Response.json(products)
}

async function getProducts() {
  'use cache'
  cacheLife('hours')

  return await db.query('SELECT * FROM products')
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>use cache</code> cannot be used directly inside a Route Handler body; extract it to a helper function. Cached responses revalidate according to <code>cacheLife</code> when a new request arrives.</p>
</blockquote>
<h3 id="special-route-handlers">Special Route Handlers</h3>
<p>Special Route Handlers like <a href="#/docs/app/api-reference/file-conventions/metadata/sitemap"><code>sitemap.ts</code></a>, <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>opengraph-image.tsx</code></a>, and <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons"><code>icon.tsx</code></a>, and other <a href="#/docs/app/api-reference/file-conventions/metadata">metadata files</a> remain static by default unless they use Request-time APIs or dynamic config options.</p>
<h3 id="route-resolution">Route Resolution</h3>
<p>You can consider a <code>route</code> the lowest level routing primitive.</p>
<ul>
<li>They <strong>do not</strong> participate in layouts or client-side navigations like <code>page</code>. Link to them with a plain <code>&lt;a&gt;</code> element instead of <a href="#/docs/app/api-reference/components/link#linking-to-route-handlers-and-downloads"><code>&lt;Link&gt;</code></a>.</li>
<li>There <strong>cannot</strong> be a <code>route.js</code> file at the same route as <code>page.js</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>Page</th>
<th>Route</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/page.js</code></td>
<td><code>app/route.js</code></td>
<td>✗ Conflict</td>
</tr>
<tr>
<td><code>app/page.js</code></td>
<td><code>app/api/route.js</code></td>
<td>✓ Valid</td>
</tr>
<tr>
<td><code>app/[user]/page.js</code></td>
<td><code>app/api/route.js</code></td>
<td>✓ Valid</td>
</tr>
</tbody></table>
<p>Each <code>route.js</code> or <code>page.js</code> file takes over all HTTP verbs for that route.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}

// Conflict
// \`app/route.ts\`
export async function POST(request: Request) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  return &lt;h1&gt;Hello, Next.js!&lt;/h1&gt;
}

// Conflict
// \`app/route.js\`
export async function POST(request) {}</code></pre>
<p>Read more about how Route Handlers <a href="#/docs/app/guides/backend-for-frontend">complement your frontend application</a>, or explore the Route Handlers <a href="#/docs/app/api-reference/file-conventions/route">API Reference</a>.</p>
<h3 id="route-context-helper">Route Context Helper</h3>
<p>In TypeScript, you can type the <code>context</code> parameter for Route Handlers with the globally available <a href="#/docs/app/api-reference/file-conventions/route#route-context-helper"><code>RouteContext</code></a> helper:</p>
<pre data-lang='ts title="app/users/[id]/route.ts"'><code>import type { NextRequest } from 'next/server'

export async function GET(_req: NextRequest, ctx: RouteContext&lt;'/users/[id]'&gt;) {
  const { id } = await ctx.params
  return Response.json({ id })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Types are generated during <code>next dev</code>, <code>next build</code> or <code>next typegen</code>.</li>
</ul>
</blockquote>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about Route Handlers</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/route">route.js</a>: API reference for the route.js special file.</li>
<li><a href="#/docs/app/guides/backend-for-frontend">Backend for Frontend</a>: Learn how to use Next.js as a backend framework</li>
<li><a href="#/docs/app/guides/ai-models">AI Models</a>: Build a streaming AI endpoint in a Next.js Route Handler using the AI SDK, then connect and test models with AI Gateway or another provider.</li>
</ul>
`
})
