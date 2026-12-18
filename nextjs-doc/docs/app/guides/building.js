registerDocument("/docs/app/guides/building", {
  ko: `<p><code>next build</code>을 실행하면 생산에 대한 애플리케이션을 컴파일하고, 자격이 된 경로를 미리 렌더링하고 각 경로가 제공되는 방법을 보여주는 경로 테이블을 인쇄합니다. <a href="#/docs/app/glossary#prerendering">↗ prerenders</a></p>
<h2 id="what-next-build-does"><code>next build</code>은</h2>
<p><code>next build</code>을 실행하면 빌드가 이 단계를 통해 이동합니다.</p>
<ol>
<li>설정. 로드 환경 변수 (<code>.env</code> 파일), <a href="#/docs/app/api-reference/config/next-config-js">next.config</a>를 검증하고 빌드 ID를 생성합니다. <a href="#/docs/app/guides/environment-variables">↗ environment variables</a> <a href="#/docs/app/api-reference/config/next-config-js/generateBuildId">↗ build ID</a></li>
<li>Route discovery. <code>app/</code>과 <code>pages/</code> 디렉터를 스캔하여 <a href="#/docs/app/api-reference/file-conventions/proxy">proxy</a> 및 <a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation</a>과 같은 루트 수준의 컨벤션 파일을 검색합니다. TypeScript 경로 정의를 생성하십시오.</li>
<li>컴파일. 클라이언트, 서버, 그리고 <a href="#/docs/app/api-reference/turbopack">Turbopack</a>(또는 웹팩)과 같은 가장자리 코드를 묶습니다. Transpiles TypeScript 및 JSX, 트리샤크 사용되지 않는 코드, CSS 및 글꼴을 최적화합니다.</li>
<li>정적 분석. 사전 렌더링 versus on-demand 렌더링에 대한 각 경로를 분류합니다. <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a> 출력을 수집합니다. 캐시 컴포넌트로, 사전 차단 오류를 확인합니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">↗ prerender-blocking errors</a></li>
<li>사전 렌더링. 미리 렌더링 정적 페이지와 PPR 쉘 HTML. 클라이언트 측 탐색을위한 RSC 페이로드 생성. <a href="#/docs/app/getting-started/server-and-client-components#on-the-server">↗ RSC payloads</a></li>
<li>출력. <code>.next/</code>에 빌드를 작성합니다. <a href="#/docs/app/guides/self-hosting">output: 'standalone'</a>의 번들만 실행시에 필요한 파일만 묶습니다. <a href="#/docs/app/guides/static-exports">output: 'export'</a>의 경우 전체 정적 사이트를 생성합니다. 경로 테이블을 인쇄합니다.</li>
</ol>
<p><a href="#/docs/app/api-reference/config/next-config-js/typescript">typescript.ignoreBuildErrors</a>이 활성화된 경우 빌드 체크 TypeScript.</p>
<p><code>next dev</code>은 <code>.next/dev</code>의 실행 개발 서버의 상태 및 증가 컴파일 캐시를 저장합니다. <code>.next</code>를 삭제하거나 이동하여 개발 서버가 재창조를 갖는다. 격리된 생산 빌드를 실행하려면 별도의 <a href="#/docs/app/api-reference/config/next-config-js/distDir">distDir</a>를 구성합니다.</p>
<h2 id="reading-the-build-output">빌드 출력을 읽는</h2>
<p>빌드 명령은 패키지 관리자에 따라 다릅니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm build</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run build</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn build</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run build</code></pre>
<p>성공적인 빌드 후 Next.js는 각 경로 옆에 기호가있는 경로 테이블을 인쇄합니다.</p>
<p>Cache 컴포넌트가 활성화된지 여부에 따라 기호가 다릅니다.</p>
<h3 id="without-cache-components">캐시 컴포넌트없이</h3>
<p>Cache 컴포넌트없이, App Router 페이지 및 페이지 라우터 경로는 이러한 렌더링 분류를 사용합니다.</p>
<table>
<thead>
<tr>
<th>Symbol</th>
<th>이름</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>○</code></td>
<td>Static</td>
<td>Next.js는 HTML로 전체 경로를 미리 정의합니다.</td>
</tr>
<tr>
<td><code>●</code></td>
<td>SSG</td>
<td>Next.js는 <code>generateStaticParams</code> 또는 <code>getStaticProps</code>에서 HTML로 경로가 표시됩니다.</td>
</tr>
<tr>
<td><code>ƒ</code></td>
<td>(주)삼성</td>
<td>Next.js는 수요에 대한 경로 렌더링.</td>
</tr>
</tbody></table>
<h3 id="with-cache-components">캐시 컴포넌트와</h3>
<p>Cache 컴포넌트로, <a href="#/docs/app/getting-started/caching#static-cached-and-streaming">Partial Prerendering</a>은 App Router 페이지의 유일한 렌더링 모델입니다. 이 페이지의 경우, 기호는 HTML이 생성 된 빌드를 설명합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<table>
<thead>
<tr>
<th>Symbol</th>
<th>이름</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>○</code></td>
<td>Static</td>
<td>Next.js는 HTML로 전체 경로를 미리 정의합니다.</td>
</tr>
<tr>
<td><code>◐</code></td>
<td>Partial Prerender</td>
<td>Next.js는 정적 HTML 쉘을 미리 렌더링하고 수요에 남아있는 콘텐츠를 렌더링합니다.</td>
</tr>
<tr>
<td><code>ƒ</code></td>
<td>(주)삼성</td>
<td>Next.js는 수요에 대한 경로 렌더링.</td>
</tr>
</tbody></table>
<p>Cache 컴포넌트 페이지의 경우 <code>ƒ</code>은 빈 HTML 사전 렌더링을 허용하는 빌드를 의미합니다. Next.js는 요청 경로 렌더링합니다. 동적 경로는 <code>generateStaticParams</code>로 반환되지 않은 경로에 대한 fallback도 포함될 수 있습니다.</p>
<h3 id="other-route-entries">다른 경로 항목</h3>
<p>요청 의존 루트 핸들러 (API 엔드 포인트), 프록시 (중요), <code>icon</code>, <code>opengraph-image</code> 및 <code>twitter-image</code> 사용 <code>ƒ</code>와 같은 동적 메타 데이터 경로. 이 항목은 수요에 렌더링하고 PPR를 사용하지 않습니다. <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></p>
<h3 id="prerender-validation">Prerender validation</h3>
<p>Cache 컴포넌트로, <code>next build</code>는 각 앱 라우터 페이지가 정적 쉘을 생산할 수 있다는 것을 검증합니다. <code>&lt;Suspense&gt;</code> 이외의 기적, 쿠키(), 헤더()와 같은 요청시간 값은 런타임 데이터 오류를 생성합니다. Uncached 데이터는 uncached 데이터 오류를 생성합니다. 각 오류 링크는 해당 데이터 소스에 적용하는 수정입니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">↗ runtime data error</a> <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">↗ uncached data error</a></p>
<h3 id="debug-prerender-errors">디버그 prerender 오류</h3>
<p>생산은 서버 코드를 축소하고 omit 서버 소스 맵을 기본적으로 만듭니다. 자세한 스택 추적 및 코드 프레임에 대한 <a href="#/docs/app/api-reference/cli/next#debugging-prerender-errors">--debug-prerender</a>을 사용하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>next build --debug-prerender</code></pre>
<p>서버 분화가 비활성화되어 서버 소스 맵을 활성화하고 빌드의 나머지를 중지하는 한 실패 경로가 방지합니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>--debug-prerender</code>로 제작된 빌드를 배포하지 마십시오. 이 빌드에는 디버깅 옵션이 포함되어 있으며 생산에 최적화되지 않습니다.</p>
</blockquote>
<h3 id="build-specific-routes">특정 루트</h3>
<p><a href="#/docs/app/api-reference/cli/next#building-specific-routes">--debug-build-paths</a>을 사용하여 큰 애플리케이션을 디버깅하면서 선택한 경로를 컴파일하고 미리 렌더링합니다. 옵션은 comma-separated 경로와 glob 패턴을 받아들입니다. <code>!</code>를 사용하여 패턴을 접어 내십시오. <code>--debug-prerender</code>과 결합 할 수도 있습니다.</p>
<p>해당 경로는 경로 테이블에 나타납니다. App Router 경로을 선택할 때, Next.js는 내장 <code>/_not-found</code> 경로도 포함되어 있습니다.</p>
<h2 id="example">예제</h2>
<blockquote>
<p>알아 두기</p>
<p>다음 예제는 <code>cacheComponents: true</code> 및 <code>partialPrefetching: true</code> <code>next.config.ts</code>에서 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>과 Cache 컴포넌트를 사용합니다. Cache 컴포넌트가 비활성화 될 때 경로 기호와 사전 렌더링 오류가 다릅니다. 설정을위한 <a href="#/docs/app/getting-started/caching#enabling-cache-components">Enabling Cache 컴포넌트</a>를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
</blockquote>
<h3 id="find-blocking-work">블록 작업</h3>
<p>이 예에서 상점 애플리케이션은 동적 <code>[id]</code> 세그먼트를 가진 제품 페이지가 있습니다.</p>
<pre data-lang="txt"><code>app/
├── layout.tsx
├── page.tsx
└── products/
    └── [id]/
        └── page.tsx</code></pre>
<p>페이지는 제품을 읽는 <code>id</code> param를 읽습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export default async function Page({ params }) {
  const { id } = await params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><code>next build</code>을 실행합니다. Next.js는 빌드 출력을 인쇄하기 전에 할 수 있는 각 경로의 많은 우선 순위를 부여합니다. 이 경우 빌드가 실패합니다.</p>
<pre data-lang='bash title="Terminal"'><code>Error: Route "/products/[id]": Next.js encountered uncached or runtime data during prerendering.

\`fetch(...)\`, \`cookies()\`, \`headers()\`, \`params\`, \`searchParams\`, or \`connection()\` accessed outside of \`&lt;Suspense&gt;\` prevents the route from being prerendered, blocking the page load and leading to a slower user experience.

Ways to fix this:
  - [stream] Provide a placeholder with \`&lt;Suspense fallback={...}&gt;\` around the data access
  - [cache] For uncached data (\`fetch\`, database calls): cache the access with \`"use cache"\` (does not apply to \`connection()\`)
  - [block] Set \`export const instant = false\` to allow a blocking route

Learn more: https://nextjs.org/docs/messages/blocking-prerender-dynamic
    at body (&lt;anonymous&gt;)
    at html (&lt;anonymous&gt;)
To get a more detailed stack trace and pinpoint the issue, try one of the following:
  - Start the app in development mode by running \`next dev\`, then open "/products/[id]" in your browser to investigate the error.
  - Rerun the production build with \`next build --debug-prerender\` to generate better stack traces.
Error occurred prerendering page "/products/[id]".</code></pre>
<p>오류는 요청 시간 작업을 차단하는 것이지만, <code>body</code> 및 <code>html</code>에 스택 만 포인트를 차단합니다. 소스 라인을 식별하지 않습니다. 두 개의 디버깅 옵션을 결합하면 제품 경로에 대한 자세한 스택 추적을 생성합니다.</p>
<pre data-lang='bash title="Terminal"'><code>next build --debug-prerender --debug-build-paths="app/products/[id]/page.tsx"</code></pre>
<p>스택은 이제 페이지에 첫 번째 차단 된 액세스 포인트, <code>params</code> 읽기 :</p>
<pre data-lang='bash title="Terminal"'><code>Error: Route "/products/[id]": Next.js encountered uncached or runtime data during prerendering.
  ...
    at Page (app/products/[id]/page.tsx:2:30)
  1 | export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
&gt; 2 |   const { id } = await props.params
    |                              ^
  3 |   const res = await fetch(\`https://api.example.com/products/\${id}\`)
  4 |   const product = await res.json()</code></pre>
<p>자세한 스택은 <a href="#/docs/app/api-reference/file-conventions/page#params-optional">params</a>을 첫번째 차단된 접근으로 읽습니다.</p>
<p>개발 중 <code>next dev</code>은 소스에 해결하는 스택 프레임과 함께 dev 오버레이 및 터미널에서 모든 검증 오류를 보여줍니다. 편집으로 검증을 다시 실행합니다. 개발 워크플로우에 대한 즉각적인 탐색을 경험하십시오. <a href="#/docs/app/guides/instant-navigation">↗ 즉각적인 페이지 이동</a></p>
<p>이 가이드는 워크스테이션의 나머지를 위해 생산 빌드를 사용하므로 각 변경이 경로 테이블에 영향을 미치는 방법을 비교할 수 있습니다.</p>
<p>오류는 요청 시간 작업이 스트림 할 수 있는지 여부를 기준으로 세 가지 옵션을 제공합니다, 캐시되거나 경로를 차단해야 합니다. 첫 번째 접근법은 fallback UI를 스트리밍합니다.</p>
<h3 id="a-streaming-product-page">스트리밍 제품 페이지</h3>
<p>경로를 사용할 때 오류의 <code>[stream]</code> 옵션을 선택하면 요청시 데이터로드를 표시하는 데 유용합니다. Next.js는 fallback을 갖는 사전 렌더링을 통해 제품 페이지와 제품 데이터가 해결된 후 대체합니다. 이 경로에서 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a> 파일은 fallback을 제공합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/loading.tsx"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/loading.js"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><code>loading.js</code>는 <code>&lt;Suspense&gt;</code> 경계에 있는 페이지를 감싸고, 그 낙하로 적재 성분을 이용합니다. Next.js는 제품 경로의 정적 쉘으로이 fallback을 미리 정의합니다. 페이지는 params를 읽고 요청 시간에 제품을 태치, 다음 완료된 내용으로 fallback을 대체합니다.</p>
<p>더 많은 과립 <a href="#/docs/app/guides/streaming">스트리밍</a>을 위해, 요청시 데이터가 필요한 컴포넌트 주위에 명시된 <code>&lt;Suspense&gt;</code> 경계를 추가합니다. 페이지의 더는 정적 쉘에 머물 수 있습니다. 스트리밍을 참조하십시오.</p>
<p>애플리케이션을 구축</p>
<pre data-lang='bash title="Terminal"'><code>next build</code></pre>
<p>빌드 패스</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└ ◐ /products/[id]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p><code>◐</code> 기호는 쉘을 제공하고 나머지 콘텐츠를 스트림합니다.</p>
<h3 id="prerendered-product-pages">Prerendered 제품 페이지</h3>
<p>이제 루트는 <code>loading.js</code>에서 세그먼트 전체의 fallback을 가지고 있습니다. 알려진 제품에 대한 페이지를 미리 설치하려면 <code>loading.js</code>을 유지하고 <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>를 사용하여 ID를 제공하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page({ params }) {
  const { id } = await params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p>애플리케이션을 다시</p>
<pre data-lang='bash title="Terminal"'><code>next build</code></pre>
<p>Next.js 이제 각 제품 ID에 대한 페이지를 미리 결정하려고합니다.</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└   /products/[id]      # Route pattern group
  ├ ◐ /products/[id]    # Fallback row
  ├ ◐ /products/1       # Product content streams into the static shell
  ├ ◐ /products/2
  └ ◐ [+10 more paths]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>unmarked <code>/products/[id]</code> 행 그룹은 아래에서 경로 출력을합니다. 테이블에 맞는 것보다 더 많은 사전 경로가있을 때 Next.js는 <code>[+N more paths]</code>로 짧은 목록 종료를 인쇄합니다. 각 들여진 행은 <code>◐</code>를 유지합니다. <code>loading.js</code> fallback은 미리 렌더링되며, 요청 시간에 제품 부하를 고정하고 그 쉘에 스트림합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>generateStaticParams</code>은 선택 사항입니다. 경로 이름이 빌드 시간과 우선 순위에서 알려지면 사용하십시오. 캐시 컴포넌트로 적어도 하나의 퍼머를 반환해야 합니다. 빈 배열은 빌드 오류를 발생합니다. <a href="https://nextjs.org/docs/messages/empty-generate-static-params">↗ build error</a></p>
</blockquote>
<h3 id="cached-product-data">관련 제품 데이터</h3>
<p>오류의 <code>[cache]</code> 옵션을 선택하면 제품 조회가 각 방문자의 실행 대신 요청에 따라 재사용 될 수 있습니다. Caching lets Next.js는 알려진 제품을 미리 렌더링 할 때 제품 데이터를 포함하며, 그 경로에 대한 완전한 HTML을 생산합니다. <code>use cache</code>를 조회에 추가하십시오:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

async function getProduct(id: string) {
  'use cache'
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  return res.json()
}

export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const product = await getProduct(id)
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

async function getProduct(id) {
  'use cache'
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  return res.json()
}

export default async function Page({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p>애플리케이션을 재건 <code>○</code>로 나열된 파라스를 보여줍니다. 그들의 파라스는 알려져 있으며 데이터는 캐시되어 있으므로 Next.js는 전체 페이지마다 사전 렌더링됩니다. 가을 행은 <code>◐</code>를 유지 :</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└   /products/[id]      # Route pattern group
  ├ ◐ /products/[id]    # Fallback row
  ├ ○ /products/1       # Full HTML prerender
  ├ ○ /products/2
  └ ○ [+10 more paths]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p><code>/products/[id]</code> 떨어짐은 <code>generateStaticParams</code>로 반품되지 않는 제품 ID를 나타냅니다. 빌드가 모든 제품 ID를 알 수 없기 때문에 <code>◐</code>를 유지한다. 언리스트 제품으로 처음 방문하면 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>은 다음의 <code>loading.js</code> fallback을 즉시 제공합니다.js는 ID를 위한 페이지를 렌더링하고 ISR 캐시에 저장합니다. 나중에 방문은 가을 대신 완료된 페이지를받습니다. 완전한 업그레이드 흐름을 위한 Cache 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/glossary#incremental-static-regeneration-isr">↗ ISR cache</a> <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
<p>캐시된 기능 또는 컴포넌트을 포함하는 경로는 또한 <code>Revalidate</code>와 <code>Expire</code> 열을 보여줄 수 있습니다. 경로는 모든 캐시를 가로 질러 가장 짧은 <code>revalidate</code> 및 <code>expire</code>를 보여줍니다. Caches는 <code>default</code> 프로파일을 사용할 때 명시되지 않은 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 호출이 없습니다. 동일한 캐시 된 데이터를 렌더링하는 <code>/products</code> 목록 페이지는이 출력을 생성합니다. <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">↗ default profile</a></p>
<pre data-lang='bash title="Terminal"'><code>Route (app)           Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ○ /products                15m      1y
└   /products/[id]
  ├ ◐ /products/[id]
  ├ ○ /products/1            15m      1y
  ├ ○ /products/2            15m      1y
  └ ○ [+10 more paths]</code></pre>
<p>기본 <code>use cache</code> 프로파일은 15 분 후에 다시 유효하게합니다. 루트의 기본 <a href="#/docs/app/api-reference/config/next-config-js/expireTime">expireTime</a>는 1 년이므로 테이블은 <code>15m</code> 및 <code>1y</code>를 보여줍니다. <code>next.config.ts</code>의 두 값을 구성 할 수 있습니다. <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">↗ use cache profile</a></p>
<h3 id="a-blocking-product-page">제품 페이지 차단</h3>
<p>요청시 작업이 올바른 행동을 기다리는 경우 오류의 <code>[block]</code> 옵션을 선택합니다. 이 루트는 응답하기 전에 완료된 결과를 필요로 할 수 있습니다, 또는 Cache 컴포넌트가 증가하는 동안 어려운 재원을 끊을 수 있습니다. <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">↗ adopting Cache Components incrementally</a></p>
<p>이 제품 경로는 현재 차단을 유지해야 합니다. <code>generateStaticParams</code>을 유지하고 <code>loading</code> 파일을 제거하고 <code>use cache</code> 지침을 설정 한 다음 <code>instant = false</code>를 설정하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { notFound } from 'next/navigation'

export const instant = false

export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  if (!res.ok) {
    notFound()
  }
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { notFound } from 'next/navigation'

export const instant = false

export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page({ params }) {
  const { id } = await params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  if (!res.ok) {
    notFound()
  }
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><code>loading</code> 경계 제거로, 페이지가 <code>params</code>와 제품 조회를 기다리고있는 동안 떨어지지 않습니다. <code>use cache</code> 제거는 각 요청에 대한 검색도 실행을 의미합니다. 클라이언트 탐색 중, 현재 페이지는 제품 페이지 또는 UI가 준비되어 있지 않은 때까지 볼 수 있습니다.</p>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant">instant = false</a>는 비 빈틈 쉘 체크를 포함하여이 경로에 대한 즉각적인 탐색 유효성을 비활성화합니다. 이 루트가 여전히 사전 렌더링 할 수 있는 동안 제품 페이지 또는 잘못된 UI를 기다리는 탐색을 할 수 있습니다.</p>
<p>빌드 출력은 이제 보여줍니다 :</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└   /products/[id]      # Route pattern group
  ├ ƒ /products/[id]    # Empty fallback for unlisted IDs
  ├ ƒ /products/1       # Rendered on request with no HTML prerender
  ├ ƒ /products/2
  └ ƒ [+10 more paths]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand</code></pre>
<p>indented <code>/products/[id]</code> 행은 <code>generateStaticParams</code>로 반환되지 않는 ID에 대한 fallback입니다. 다른 indented 행은 생성된 제품 경로입니다. 제품 조회는 HTML을 생성하기 전에 생성 된 경로 차단, <code>params</code>는 첫 번째로 떨어지는 차단. 모든 사전 렌더링은 빈이며 <code>ƒ</code>를 사용합니다. 공유 레이아웃이 <code>children</code>를 <code>&lt;Suspense&gt;</code>에 감싸면 Next.js는 정적 쉘으로 떨어지고 <code>◐</code>을 대신 사용합니다.</p>
<p><a href="https://nextjs.org/docs/messages/blocking-prerender-random">Math.random()</a>, <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time">new Date()</a>, <a href="https://nextjs.org/docs/messages/blocking-prerender-crypto">crypto.randomUUID()</a>과 같은 동시 값은 여전히 오류를 생성합니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>배포, 캐싱 및 구성에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started/deploying">배포</a> — Next.js 애플리케이션을 배포합니다.</li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: 동적 경로의 하위 세트를 미리 정의하는 방법을 알아 보려면 나머지를 위해 App Shells를 봉사하고, 첫 번째 방문 후 업그레이드하십시오.</li>
<li><a href="#/docs/app/guides/ci-build-caching">CI Build Caching</a>: Next.js 빌드를 캐시하는 CI를 구성하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>Running <code>next build</code> compiles your application for production, <a href="#/docs/app/glossary#prerendering">prerenders</a> eligible routes, and prints a route table showing how each route is served.</p>
<h2 id="what-next-build-does">What <code>next build</code> does</h2>
<p>When you run <code>next build</code>, the build moves through these phases:</p>
<ol>
<li><strong>Setup.</strong> Loads <a href="#/docs/app/guides/environment-variables">environment variables</a> (<code>.env</code> files), validates your <a href="#/docs/app/api-reference/config/next-config-js"><code>next.config</code></a>, and generates a <a href="#/docs/app/api-reference/config/next-config-js/generateBuildId">build ID</a>.</li>
<li><strong>Route discovery.</strong> Scans the <code>app/</code> and <code>pages/</code> directories for routes, and detects root-level convention files like <a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy</code></a> and <a href="#/docs/app/api-reference/file-conventions/instrumentation"><code>instrumentation</code></a>. Generates TypeScript route definitions.</li>
<li><strong>Compilation.</strong> Bundles client, server, and edge code with <a href="#/docs/app/api-reference/turbopack">Turbopack</a> (or webpack). Transpiles TypeScript and JSX, tree-shakes unused code, and optimizes CSS and fonts.</li>
<li><strong>Static analysis.</strong> Classifies each route for prerendering versus on-demand rendering. Collects <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> output. With Cache Components, checks for <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">prerender-blocking errors</a>.</li>
<li><strong>Prerendering.</strong> Prerenders static pages and PPR shells to HTML. Generates <a href="#/docs/app/getting-started/server-and-client-components#on-the-server">RSC payloads</a> for client-side navigation.</li>
<li><strong>Output.</strong> Writes the build to <code>.next/</code>. For <a href="#/docs/app/guides/self-hosting"><code>output: 'standalone'</code></a>, bundles only the files needed at runtime. For <a href="#/docs/app/guides/static-exports"><code>output: 'export'</code></a>, generates a full static site. Prints the route table.</li>
</ol>
<p>The build checks TypeScript unless <a href="#/docs/app/api-reference/config/next-config-js/typescript"><code>typescript.ignoreBuildErrors</code></a> is enabled.</p>
<p><code>next dev</code> stores the running development server's state and incremental compilation caches in <code>.next/dev</code>. Deleting or moving <code>.next</code> discards that state, so the development server has to recreate it. To run an isolated production build, configure a separate <a href="#/docs/app/api-reference/config/next-config-js/distDir"><code>distDir</code></a>.</p>
<h2 id="reading-the-build-output">Reading the build output</h2>
<p>The build command depends on your package manager:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm build</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run build</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn build</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run build</code></pre>
<p>After a successful build, Next.js prints a route table with a symbol next to each route.</p>
<p>The symbols differ depending on whether Cache Components is enabled.</p>
<h3 id="without-cache-components">Without Cache Components</h3>
<p>Without Cache Components, App Router pages and Pages Router routes use these rendering classifications:</p>
<table>
<thead>
<tr>
<th>Symbol</th>
<th>Name</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>○</code></td>
<td>Static</td>
<td>Next.js prerenders the entire route as HTML.</td>
</tr>
<tr>
<td><code>●</code></td>
<td>SSG</td>
<td>Next.js prerenders paths from <code>generateStaticParams</code> or <code>getStaticProps</code> as HTML.</td>
</tr>
<tr>
<td><code>ƒ</code></td>
<td>Dynamic</td>
<td>Next.js renders the route on demand.</td>
</tr>
</tbody></table>
<h3 id="with-cache-components">With Cache Components</h3>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, <a href="#/docs/app/getting-started/caching#static-cached-and-streaming">Partial Prerendering</a> is the only rendering model for App Router pages. For these pages, the symbols describe how much HTML the build produced:</p>
<table>
<thead>
<tr>
<th>Symbol</th>
<th>Name</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>○</code></td>
<td>Static</td>
<td>Next.js prerenders the entire route as HTML.</td>
</tr>
<tr>
<td><code>◐</code></td>
<td>Partial Prerender</td>
<td>Next.js prerenders a static HTML shell and renders the remaining content on demand.</td>
</tr>
<tr>
<td><code>ƒ</code></td>
<td>Dynamic</td>
<td>Next.js renders the route on demand.</td>
</tr>
</tbody></table>
<p>For a Cache Components page, <code>ƒ</code> means the build accepted an empty HTML prerender. Next.js renders the route on request. A dynamic route can also include a fallback for pathnames not returned by <code>generateStaticParams</code>.</p>
<h3 id="other-route-entries">Other route entries</h3>
<p>Request-dependent <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> (API endpoints), Proxy (Middleware), and dynamic metadata routes such as <code>icon</code>, <code>opengraph-image</code>, and <code>twitter-image</code> use <code>ƒ</code>. These entries render on demand and do not use PPR.</p>
<h3 id="prerender-validation">Prerender validation</h3>
<p>With Cache Components, <code>next build</code> validates that each App Router page can produce a static shell. Request-time values such as <code>params</code>, <code>cookies()</code>, and <code>headers()</code> outside of <code>&lt;Suspense&gt;</code> produce a <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">runtime data error</a>. Uncached data produces an <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">uncached data error</a>. Each error links to the fixes that apply to that data source.</p>
<h3 id="debug-prerender-errors">Debug prerender errors</h3>
<p>Production builds minify server code and omit server source maps by default. Use <a href="#/docs/app/api-reference/cli/next#debugging-prerender-errors"><code>--debug-prerender</code></a> for more detailed stack traces and code frames:</p>
<pre data-lang='bash title="Terminal"'><code>next build --debug-prerender</code></pre>
<p>The option disables server minification, enables server source maps, and prevents one failed route from stopping the rest of the build.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Do not deploy builds produced with <code>--debug-prerender</code>. These builds include debugging options and are not optimized for production.</p>
</blockquote>
<h3 id="build-specific-routes">Build specific routes</h3>
<p>Use <a href="#/docs/app/api-reference/cli/next#building-specific-routes"><code>--debug-build-paths</code></a> to compile and prerender selected routes while debugging a large application. The option accepts comma-separated paths and glob patterns. Prefix a pattern with <code>!</code> to exclude it. You can also combine it with <code>--debug-prerender</code>.</p>
<p>Only matching routes appear in the route table. When you select an App Router route, Next.js also includes the built-in <code>/_not-found</code> route.</p>
<h2 id="example">Example</h2>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The following example uses <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> with <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, enabled with <code>cacheComponents: true</code> and <code>partialPrefetching: true</code> in <code>next.config.ts</code>. The route symbols and prerender errors differ when Cache Components is disabled. See <a href="#/docs/app/getting-started/caching#enabling-cache-components">Enabling Cache Components</a> for setup.</p>
</blockquote>
<h3 id="find-blocking-work">Find blocking work</h3>
<p>In this example, a store application has a product page with a dynamic <code>[id]</code> segment:</p>
<pre data-lang="txt"><code>app/
├── layout.tsx
├── page.tsx
└── products/
    └── [id]/
        └── page.tsx</code></pre>
<p>The page reads the <code>id</code> param to fetch the product:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export default async function Page({ params }) {
  const { id } = await params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p>Run <code>next build</code>. Next.js prerenders as much of each route as it can before printing the build output. In this case, the build fails:</p>
<pre data-lang='bash title="Terminal"'><code>Error: Route "/products/[id]": Next.js encountered uncached or runtime data during prerendering.

\`fetch(...)\`, \`cookies()\`, \`headers()\`, \`params\`, \`searchParams\`, or \`connection()\` accessed outside of \`&lt;Suspense&gt;\` prevents the route from being prerendered, blocking the page load and leading to a slower user experience.

Ways to fix this:
  - [stream] Provide a placeholder with \`&lt;Suspense fallback={...}&gt;\` around the data access
  - [cache] For uncached data (\`fetch\`, database calls): cache the access with \`"use cache"\` (does not apply to \`connection()\`)
  - [block] Set \`export const instant = false\` to allow a blocking route

Learn more: https://nextjs.org/docs/messages/blocking-prerender-dynamic
    at body (&lt;anonymous&gt;)
    at html (&lt;anonymous&gt;)
To get a more detailed stack trace and pinpoint the issue, try one of the following:
  - Start the app in development mode by running \`next dev\`, then open "/products/[id]" in your browser to investigate the error.
  - Rerun the production build with \`next build --debug-prerender\` to generate better stack traces.
Error occurred prerendering page "/products/[id]".</code></pre>
<p>The error shows that request-time work is blocking prerendering, but the stack only points to <code>body</code> and <code>html</code>. It does not identify the source line. Combining the two debugging options produces a detailed stack trace for the product route:</p>
<pre data-lang='bash title="Terminal"'><code>next build --debug-prerender --debug-build-paths="app/products/[id]/page.tsx"</code></pre>
<p>The stack now points to the first blocked access in the page, the <code>params</code> read:</p>
<pre data-lang='bash title="Terminal"'><code>Error: Route "/products/[id]": Next.js encountered uncached or runtime data during prerendering.
  ...
    at Page (app/products/[id]/page.tsx:2:30)
  1 | export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
&gt; 2 |   const { id } = await props.params
    |                              ^
  3 |   const res = await fetch(\`https://api.example.com/products/\${id}\`)
  4 |   const product = await res.json()</code></pre>
<p>The detailed stack identifies the <a href="#/docs/app/api-reference/file-conventions/page#params-optional"><code>params</code></a> read as the first blocked access.</p>
<p>During development, <code>next dev</code> shows all validation errors in the dev overlay and terminal with stack frames that resolve to your source. It reruns validation as you edit. See <a href="#/docs/app/guides/instant-navigation">Ensuring instant navigations</a> for the development workflow.</p>
<p>This guide uses production builds for the rest of the walkthrough so you can compare how each change affects the route table.</p>
<p>The error offers three options based on whether the request-time work can stream, be cached, or must block the route. The first approach streams fallback UI.</p>
<h3 id="a-streaming-product-page">A streaming product page</h3>
<p>Choose the error's <code>[stream]</code> option when the route has useful UI to show while request-time data loads. Next.js prerenders that fallback, then replaces it with the product page after the params and product data resolve. In this route, a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> file provides the fallback:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/loading.tsx"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/loading.js"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><code>loading.js</code> wraps the page in a <code>&lt;Suspense&gt;</code> boundary and uses the loading component as its fallback. Next.js prerenders this fallback as the product route's static shell. The page reads the params and fetches the product at request time, then replaces the fallback with the completed content.</p>
<p>For more granular streaming, add an explicit <code>&lt;Suspense&gt;</code> boundary around only the component that needs request-time data. More of the page can then stay in the static shell. See <a href="#/docs/app/guides/streaming">Streaming</a>.</p>
<p>Build the application:</p>
<pre data-lang='bash title="Terminal"'><code>next build</code></pre>
<p>The build passes:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└ ◐ /products/[id]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>The <code>◐</code> symbol shows that the route serves a static shell and streams the remaining content.</p>
<h3 id="prerendered-product-pages">Prerendered product pages</h3>
<p>The route now has a segment-wide fallback from <code>loading.js</code>. To prerender pages for known products, keep <code>loading.js</code> and use <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> to provide their IDs:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page({ params }) {
  const { id } = await params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p>Rebuild the application:</p>
<pre data-lang='bash title="Terminal"'><code>next build</code></pre>
<p>Next.js now attempts to prerender a page for each product ID:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└   /products/[id]      # Route pattern group
  ├ ◐ /products/[id]    # Fallback row
  ├ ◐ /products/1       # Product content streams into the static shell
  ├ ◐ /products/2
  └ ◐ [+10 more paths]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>The unmarked <code>/products/[id]</code> row groups the route outputs beneath it. When there are more prerendered paths than fit in the table, Next.js prints a short list ending with <code>[+N more paths]</code>. Each indented row stays <code>◐</code>. The <code>loading.js</code> fallback is prerendered, then the product loads at request time and streams into that shell.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>generateStaticParams</code> is optional. Use it when a set of pathnames is known at build time and worth prerendering. With Cache Components, it must return at least one param. An empty array causes a <a href="https://nextjs.org/docs/messages/empty-generate-static-params">build error</a>.</p>
</blockquote>
<h3 id="cached-product-data">Cached product data</h3>
<p>Choose the error's <code>[cache]</code> option when the product lookup can be reused across requests instead of running for every visitor. Caching lets Next.js include the product data when it prerenders a known product, producing complete HTML for those paths. Add <code>use cache</code> to the lookup:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

async function getProduct(id: string) {
  'use cache'
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  return res.json()
}

export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const product = await getProduct(id)
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

async function getProduct(id) {
  'use cache'
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  return res.json()
}

export default async function Page({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p>Rebuilding the application shows the listed params as <code>○</code>. Their params are known and their data is cached, so Next.js prerenders each page in full. The fallback row remains <code>◐</code>:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└   /products/[id]      # Route pattern group
  ├ ◐ /products/[id]    # Fallback row
  ├ ○ /products/1       # Full HTML prerender
  ├ ○ /products/2
  └ ○ [+10 more paths]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content</code></pre>
<p>The <code>/products/[id]</code> fallback represents product IDs not returned by <code>generateStaticParams</code>. It stays <code>◐</code> because the build does not know every product ID. On the first visit to an unlisted product, <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a> serves the <code>loading.js</code> fallback immediately while Next.js renders the page for that ID and stores it in the <a href="#/docs/app/glossary#incremental-static-regeneration-isr">ISR cache</a>. Later visits receive the completed page instead of the fallback. See <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> for the complete upgrade flow.</p>
<p>Routes that contain cached functions or components can also show <code>Revalidate</code> and <code>Expire</code> columns. A route reports the shortest <code>revalidate</code> and <code>expire</code> across all the caches it contains. Caches use the <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles"><code>default</code> profile</a> when there is no explicit <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> call. A <code>/products</code> listing page that renders the same cached data produces this output:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)           Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ○ /products                15m      1y
└   /products/[id]
  ├ ◐ /products/[id]
  ├ ○ /products/1            15m      1y
  ├ ○ /products/2            15m      1y
  └ ○ [+10 more paths]</code></pre>
<p>The default <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles"><code>use cache</code> profile</a> revalidates after 15 minutes. The route's default <a href="#/docs/app/api-reference/config/next-config-js/expireTime"><code>expireTime</code></a> is one year, so the table shows <code>15m</code> and <code>1y</code>. You can configure both values in <code>next.config.ts</code>.</p>
<h3 id="a-blocking-product-page">A blocking product page</h3>
<p>Choose the error's <code>[block]</code> option when waiting for request-time work is the correct behavior for the route. The route may need the completed result before it responds, or you may want to defer a difficult refactor while <a href="#/docs/app/guides/migrating-to-cache-components#adopting-incrementally">adopting Cache Components incrementally</a>.</p>
<p>Suppose this product route needs to remain blocking for now. Keep <code>generateStaticParams</code>, remove the <code>loading</code> file and the <code>use cache</code> directive, then set <code>instant = false</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import { notFound } from 'next/navigation'

export const instant = false

export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page(props: PageProps&lt;'/products/[id]'&gt;) {
  const { id } = await props.params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  if (!res.ok) {
    notFound()
  }
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>import { notFound } from 'next/navigation'

export const instant = false

export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products')
  const products = await res.json()
  return products.slice(0, 12).map((product) =&gt; ({ id: product.id }))
}

export default async function Page({ params }) {
  const { id } = await params
  const res = await fetch(\`https://api.example.com/products/\${id}\`)
  if (!res.ok) {
    notFound()
  }
  const product = await res.json()
  return &lt;div&gt;{product.name}&lt;/div&gt;
}</code></pre>
<p>With the <code>loading</code> boundary removed, no fallback can render while the page awaits <code>params</code> and the product lookup. Removing <code>use cache</code> means the lookup also runs for each request. During a client navigation, the current page stays visible until the product page or not-found UI is ready.</p>
<p><a href="#/docs/app/api-reference/file-conventions/route-segment-config/instant"><code>instant = false</code></a> disables instant-navigation validation for this route, including the non-empty static shell check. This lets the navigation wait for the product page or not-found UI, while the route can still prerender.</p>
<p>The build output now shows:</p>
<pre data-lang='bash title="Terminal"'><code>Route (app)
┌ ○ /
├ ○ /_not-found
└   /products/[id]      # Route pattern group
  ├ ƒ /products/[id]    # Empty fallback for unlisted IDs
  ├ ƒ /products/1       # Rendered on request with no HTML prerender
  ├ ƒ /products/2
  └ ƒ [+10 more paths]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand</code></pre>
<p>The indented <code>/products/[id]</code> row is the fallback for IDs not returned by <code>generateStaticParams</code>. The other indented rows are the generated product paths. The product lookup blocks the generated paths before they produce HTML, while <code>params</code> blocks the fallback first. Every prerender is empty and uses <code>ƒ</code>. When a shared layout wraps <code>children</code> in <code>&lt;Suspense&gt;</code>, Next.js preserves its fallback as the static shell and uses <code>◐</code> instead.</p>
<p>Synchronous values such as <a href="https://nextjs.org/docs/messages/blocking-prerender-random"><code>Math.random()</code></a>, <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time"><code>new Date()</code></a>, and <a href="https://nextjs.org/docs/messages/blocking-prerender-crypto"><code>crypto.randomUUID()</code></a> still produce prerender errors.</p>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about deploying, caching, and configuring production builds.</p>
<ul>
<li><a href="#/docs/app/getting-started/deploying">Deploying</a>: Learn how to deploy your Next.js application.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a>: Learn how to prerender a subset of dynamic routes, serve App Shells for the rest, and upgrade them after the first visit.</li>
<li><a href="#/docs/app/guides/ci-build-caching">CI Build Caching</a>: Learn how to configure CI to cache Next.js builds</li>
</ul>
`
})
