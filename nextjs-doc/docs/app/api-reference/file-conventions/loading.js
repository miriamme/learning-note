registerDocument("/docs/app/api-reference/file-conventions/loading", {
  ko: `<p>특별한 파일 <code>loading.js</code>은 <a href="https://react.dev/reference/react/Suspense">React Suspense</a>를 사용하여 의미있는 로딩 UI를 만들 수 있습니다. 이 컨벤션을 통해 서버의 즉시 로드 상태를 표시할 수 있으며, 경로 세그먼트의 내용이 스트림에 있습니다. 새로운 내용이 자동으로 교체됩니다. <a href="#/docs/app/api-reference/file-conventions/loading#instant-loading-states">↗ instant loading state</a></p>
<p><img alt="Loading UI" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-ui.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/feed/loading.tsx"'><code>export default function Loading() {
  // Or a custom loading skeleton component
  return &lt;p&gt;Loading...&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/feed/loading.js"'><code>export default function Loading() {
  // Or a custom loading skeleton component
  return &lt;p&gt;Loading...&lt;/p&gt;
}</code></pre>
<p><code>loading.js</code> 파일 내부, 당신은 어떤 경량 로딩 UI를 추가 할 수 있습니다. 당신은 수동으로 toggle Suspense 경계에 <a href="https://react.dev/learn/react-developer-tools">React Developer Tools</a>를 사용하는 데 도움이 될 수 있습니다.</p>
<p>기본적으로, 이 파일은 <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>입니다. 하지만 <code>"use client"</code> 지시어를 통해 클라이언트 컴포넌트로 사용할 수 있습니다.</p>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<p>로딩 UI 컴포넌트는 어떤 매개 변수를 허용하지 않습니다.</p>
<h2 id="behavior">동작 방식</h2>
<h3 id="navigation">Navigation</h3>
<ul>
<li>Fallback UI는 미리 흠뻑 빠지지 않고, 미리 흠뻑 빠지지 않는 것이 아니라, 바로 탐색을 할 수 있습니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetched</a></li>
<li>Navigation은 중단이 불가능하며, 변경 경로는 다른 경로로 나선하기 전에 완전히 로드하는 경로의 내용을 기다릴 필요가 없습니다.</li>
<li>공유 레이아웃은 새로운 경로 세그먼트로드 동안 대화식 유지.</li>
</ul>
<h3 id="instant-loading-states">즉시 로드 미국</h3>
<p>즉시 로드 상태는 탐색시 즉시 표시된 fallback UI입니다. 골격과 척수, 또는 커버 사진, 제목 등과 같은 미래 화면의 작은 의미있는 부분과 같은 로딩 표시기를 미리 확인할 수 있습니다. 이 도움말은 앱이 응답하고 더 나은 사용자 경험을 제공합니다.</p>
<p><code>loading.js</code> 파일을 폴더에 추가하여 로딩 상태를 만듭니다.</p>
<p><img alt="loading.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/loading.tsx"'><code>export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/loading.js"'><code>export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p>같은 폴더에서 <code>loading.js</code>은 <code>layout.js</code> 내부에 배열됩니다. <code>page.js</code> 파일과 <code>&lt;Suspense&gt;</code> 경계 아래에 모든 children를 자동으로 감싸게됩니다.</p>
<p><img alt="loading.js overview" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-overview.png"/></p>
<p>컴포넌트 계층에서 <code>loading.js</code>는 <code>not-found.js</code>, <code>page.js</code>, <code>layout.js</code> 파일을 <code>&lt;Suspense&gt;</code> 경계에 묶습니다. <code>layout.js</code>, <code>template.js</code> 또는 <code>error.js</code>을 같은 세그먼트에 감싸지 않습니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></p>
<blockquote>
<p>알아 두기</p>
<p>레이아웃이 uncached 또는 runtime 데이터 (예 : <code>cookies()</code>, <code>headers()</code> 또는 uncached fetches)에 액세스하면 <code>loading.js</code>는 그에 대한 fallback을 표시하지 않습니다.</p>
<ul>
<li>Cache 컴포넌트 없이: 레이아웃 마무리 렌더링까지 탐색 블록. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></li>
<li>Cache 컴포넌트: 레이아웃에 Uncached 또는 실행 시간 데이터 액세스는 <code>&lt;Suspense&gt;</code>에 명시적으로 감싸야하며, 그렇지 않으면 Next.js는 빌드 시간 오류를 안내합니다. 정적 쉘은 먼저 스트림과 uncached 콘텐츠가 들어 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></li>
</ul>
<p>즉시 탐색을 보장하려면 <code>layout.js</code>에서 <code>page.js</code>로 묶어 데이터를 이동하거나 자체 <code>&lt;Suspense&gt;</code> 경계의 레이아웃에서 실행 시간 데이터 액세스를 포장하십시오. 세부 사항 및 예에 대한 <code>layout.js</code> 동굴을 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/layout#interaction-with-loadingjs">↗ layout.js Caveats</a></p>
</blockquote>
<h3 id="seo">SEO</h3>
<ul>
<li>봇은 스크랩 정적 HTML만 사용하며, Twitterbot과 같은 전체 브라우저와 같은 JavaScript를 실행할 수 없습니다. Next.js는 <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>을 스트리밍하기 전에 해결하고, 메타데이터는 초기 HTML의 <code>&lt;head&gt;</code>에 배치됩니다.</li>
<li>그렇지 않으면, 메타데이터 스트리밍이 사용될 수 있습니다. Next.js는 차단 및 스트리밍 동작을 선택할 사용자 에이전트를 자동으로 감지합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">↗ streaming metadata</a></li>
<li>스트리밍은 서버 렌더링 이후 SEO에 영향을 미치지 않습니다. Google에서 <a href="https://search.google.com/test/rich-results">Rich Results Test</a> tool을 사용하여 페이지가 Google 웹 크롤러에 어떻게 나타나고 직렬화된 HTML (<a href="https://web.dev/rendering-on-the-web/#seo-considerations">source</a>)를 볼 수 있습니다.</li>
</ul>
<h3 id="status-codes">Status codes</h3>
<p>스트리밍 페이지 응답은 <code>200</code> 상태 코드로 시작합니다.</p>
<p>초기 응답 헤더는 응답의 나머지 상태를 설정한다. Next.js는 <a href="#/docs/app/api-reference/functions/redirect">redirect</a>, <a href="#/docs/app/api-reference/functions/not-found">notFound</a>, <a href="#/docs/app/api-reference/functions/forbidden">forbidden</a> 또는 <a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a>과 리디렉션 및 HTTP 액세스 fallbacks를 스트림 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Cache 컴포넌트로 Next.js는 CSS, 글꼴 및 이미지와 같은 리소스를 미리 로드하는 헤더와 함께 사전 렌더링 된 쉘을 먼저 보냅니다. 쉘을 <code>200</code>과의 응답을 시작으로 쉘이 눈에 띄는 UI가 없을 때도.</p>
</blockquote>
<p>예를 들어, 404 페이지가 클라이언트에 스트림되었을 때, Next.js는 스트림 HTML의 <code>&lt;meta name="robots" content="noindex"&gt;</code> 태그를 포함합니다. HTTP 상태가 200 인 경우에도 URL을 색인에서 검색 엔진을 방지합니다. <code>robots</code> 메타 태그에 Google의 지도를 참조하십시오. <a href="https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag">↗ robots meta tag</a></p>
<p>더 많은 컨텍스트를 위해, 스트리밍은 SEO에 영향을 미치고 콘텐츠를 색인할 수 있습니까? 그리고 색인 프로세스를 통해 Google이 자바스크립트를 처리하는 방법. <a href="https://vercel.com/kb/guide/does-streaming-affect-seo">↗ Does streaming affect SEO and can streamed content be indexed?</a> <a href="https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process">↗ How Google handles JavaScript throughout the indexing process</a></p>
<p>일부 크롤러는 "soft 404s"로 이러한 응답을 라벨 수 있습니다. <code>noindex</code> 태그는 검색 결과에서 그들을 유지.</p>
<p>스트리밍 전에 해당 체크를 실행하면 <code>404</code>, <code>403</code> 또는 <code>401</code> 상태의 수신 또는 분석이 시작됩니다.</p>
<p><code>404</code>의 경우 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 슬러그를 확인하고, 그 후에 <code>404</code> 응답을 읽거나 읽을 수 있습니다. 프록시 체크를 빠르고 유지하고 전체 콘텐츠를 읽을 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/proxy#producing-a-response">↗ return a 404 response</a></p>
<p>스트리밍 시작은 언제?</p>
<p>스트림을 시작하면 헤더를 보내고 상태 코드를 수정합니다.</p>
<p>캐시 컴포넌트가 없다면 <code>loading.js</code> 또는 <code>&lt;Suspense&gt;</code>에서 fallback을 렌더링하면 스트리밍을 시작합니다. 해당 중단이 실행될 때, Next.js는 <code>404</code>, <code>403</code> 또는 <code>401</code>를 반환할 수 있습니다.</p>
<p>Cache 컴포넌트로, 중단은 사전 렌더링 중에 실행될 때 상태를 보존할 수 있습니다. 응답이 시작되기 전에. 쉘이 보내진 후 페이지의 요청 시간 체크가 실행되므로 쉘이 빈 상태가 <code>instant = false</code>이 유지되므로 상태는 <code>200</code>이 남아 있습니다.</p>
<h3 id="browser-limits">브라우저 제한</h3>
<p>일부 브라우저는 스트리밍 응답을 버립니다. 응답이 1024 바이트를 초과할 때까지 스트림 응답을 볼 수 없습니다. 일반적으로 "hello world" 애플리케이션에만 영향을 미치지 만 실제 애플리케이션에 영향을 미치지 않습니다. <a href="https://bugs.webkit.org/show_bug.cgi?id=252413">↗ Some browsers</a></p>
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
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>자체 호스팅 Next.js가 언제 스트리밍을 구성하는 방법을 알아보세요. <a href="#/docs/app/guides/self-hosting#streaming-and-suspense">↗ configure streaming</a></p>
<h2 id="examples">예제</h2>
<h3 id="streaming-with-suspense">Suspense와 스트리밍</h3>
<p><code>loading.js</code> 외에도 자체 UI 컴포넌트에 대한 <a href="https://react.dev/reference/react/Suspense">Suspense</a> Boundaries를 수동으로 만들 수 있습니다. App Router는 Suspense와 스트리밍을 지원합니다. 스트리밍을 위한 스트리밍 가이드를 참조하세요. granular Suspense 패턴, Route Handler 스트리밍 및 인프라 고려사항을 포함하여 스트리밍 작업에 대해 자세히 알아보십시오. <a href="#/docs/app/guides/streaming">↗ Streaming guide</a></p>
<p><code>&lt;Suspense&gt;</code>은 비동기 동작(예: fetch data)을 수행하는 컴포넌트를 감싸고, Fallback UI(예: skeleton, spinner)를 보여주는 작업을 수행하며, 작업이 완료되면 컴포넌트에 스왑을 합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { PostFeed, Weather } from './Components'

export default function Posts() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading feed...&lt;/p&gt;}&gt;
        &lt;PostFeed /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading weather...&lt;/p&gt;}&gt;
        &lt;Weather /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { PostFeed, Weather } from './Components'

export default function Posts() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading feed...&lt;/p&gt;}&gt;
        &lt;PostFeed /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading weather...&lt;/p&gt;}&gt;
        &lt;Weather /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>Suspense를 사용하여, 당신은의 이익을 얻을:</p>
<ol>
<li>Server Rendering 스트리밍 - 서버에서 클라이언트로 HTML을 렌더링합니다.</li>
<li>Selective Hydration - React는 사용자 상호 작용을 기반으로 한 컴포넌트를 먼저 만드는 것을 우선합니다.</li>
</ol>
<p>더 많은 스스펜스 예제 및 사용 사례를 보려면 <a href="https://react.dev/reference/react/Suspense">React Documentation</a>을 참조하십시오.</p>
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
<td><code>loading</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The special file <code>loading.js</code> helps you create meaningful Loading UI with <a href="https://react.dev/reference/react/Suspense">React Suspense</a>. With this convention, you can show an <a href="#/docs/app/api-reference/file-conventions/loading#instant-loading-states">instant loading state</a> from the server while the content of a route segment streams in. The new content is automatically swapped in once complete.</p>
<p><img alt="Loading UI" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-ui.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/feed/loading.tsx"'><code>export default function Loading() {
  // Or a custom loading skeleton component
  return &lt;p&gt;Loading...&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/feed/loading.js"'><code>export default function Loading() {
  // Or a custom loading skeleton component
  return &lt;p&gt;Loading...&lt;/p&gt;
}</code></pre>
<p>Inside the <code>loading.js</code> file, you can add any light-weight loading UI. You may find it helpful to use the <a href="https://react.dev/learn/react-developer-tools">React Developer Tools</a> to manually toggle Suspense boundaries.</p>
<p>By default, this file is a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a> - but can also be used as a Client Component through the <code>"use client"</code> directive.</p>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<p>Loading UI components do not accept any parameters.</p>
<h2 id="behavior">Behavior</h2>
<h3 id="navigation">Navigation</h3>
<ul>
<li>The Fallback UI is <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetched</a>, making navigation immediate unless prefetching hasn't completed.</li>
<li>Navigation is interruptible, meaning changing routes does not need to wait for the content of the route to fully load before navigating to another route.</li>
<li>Shared layouts remain interactive while new route segments load.</li>
</ul>
<h3 id="instant-loading-states">Instant Loading States</h3>
<p>An instant loading state is fallback UI that is shown immediately upon navigation. You can prerender loading indicators such as skeletons and spinners, or a small but meaningful part of future screens such as a cover photo, title, etc. This helps users understand the app is responding and provides a better user experience.</p>
<p>Create a loading state by adding a <code>loading.js</code> file inside a folder.</p>
<p><img alt="loading.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/loading.tsx"'><code>export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/loading.js"'><code>export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p>In the same folder, <code>loading.js</code> will be nested inside <code>layout.js</code>. It will automatically wrap the <code>page.js</code> file and any children below in a <code>&lt;Suspense&gt;</code> boundary.</p>
<p><img alt="loading.js overview" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-overview.png"/></p>
<p>In the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, <code>loading.js</code> wraps <code>not-found.js</code>, <code>page.js</code>, and nested <code>layout.js</code> files in a <code>&lt;Suspense&gt;</code> boundary. It does <strong>not</strong> wrap the <code>layout.js</code>, <code>template.js</code>, or <code>error.js</code> in the same segment.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If the layout accesses uncached or runtime data (e.g. <code>cookies()</code>, <code>headers()</code>, or uncached fetches), <code>loading.js</code> will not show a fallback for it.</p>
<ul>
<li><strong>Without <a href="#/docs/app/getting-started/caching">Cache Components</a>:</strong> Navigation blocks until the layout finishes rendering.</li>
<li><strong>With <a href="#/docs/app/getting-started/caching">Cache Components</a>:</strong> Uncached or runtime data access in the layout must be explicitly wrapped in <code>&lt;Suspense&gt;</code>, otherwise Next.js guides you with a build-time error. The static shell streams first, and the uncached content fills in.</li>
</ul>
<p>To ensure instant navigation, move uncached data fetching from <code>layout.js</code> into <code>page.js</code>, or wrap the runtime data access in your layout in its own <code>&lt;Suspense&gt;</code> boundary. See <a href="#/docs/app/api-reference/file-conventions/layout#interaction-with-loadingjs">layout.js Caveats</a> for details and examples.</p>
</blockquote>
<h3 id="seo">SEO</h3>
<ul>
<li>For bots that only scrape static HTML, and cannot execute JavaScript like a full browser, such as Twitterbot, Next.js resolves <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a> before streaming UI, and metadata is placed in the <code>&lt;head&gt;</code> of the initial HTML.</li>
<li>Otherwise, <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">streaming metadata</a> may be used. Next.js automatically detects user agents to choose between blocking and streaming behavior.</li>
<li>Since streaming is server-rendered, it does not impact SEO. You can use the <a href="https://search.google.com/test/rich-results">Rich Results Test</a> tool from Google to see how your page appears to Google's web crawlers and view the serialized HTML (<a href="https://web.dev/rendering-on-the-web/#seo-considerations">source</a>).</li>
</ul>
<h3 id="status-codes">Status codes</h3>
<p>Streaming page responses begin with a <code>200</code> status code.</p>
<p>The initial response headers set the status for the rest of the response. Next.js can then stream redirects and HTTP access fallbacks with <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code></a>, <a href="#/docs/app/api-reference/functions/not-found"><code>notFound</code></a>, <a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden</code></a>, or <a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized</code></a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With Cache Components, Next.js sends the prerendered shell first, along with headers that preload resources such as CSS, fonts, and images. Sending the shell starts the response with a <code>200</code>, even when the shell has no visible UI.</p>
</blockquote>
<p>For example, when a 404 page is streamed to the client, Next.js includes a <code>&lt;meta name="robots" content="noindex"&gt;</code> tag in the streamed HTML. This prevents search engines from indexing that URL even if the HTTP status is 200. See Google’s guidance on the <a href="https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag"><code>robots</code> meta tag</a>.</p>
<p>For more context, see <a href="https://vercel.com/kb/guide/does-streaming-affect-seo">Does streaming affect SEO and can streamed content be indexed?</a> and <a href="https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process">How Google handles JavaScript throughout the indexing process</a>.</p>
<p>Some crawlers may label these responses as “soft 404s”. The <code>noindex</code> tag keeps them out of search results.</p>
<p>Run the corresponding check before streaming starts to return a <code>404</code>, <code>403</code>, or <code>401</code> status for compliance or analytics.</p>
<p>For a <code>404</code>, you can check the slug in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>, then rewrite it to a not-found route or <a href="#/docs/app/api-reference/file-conventions/proxy#producing-a-response">return a <code>404</code> response</a>. Keep Proxy checks fast, and avoid fetching full content there.</p>
<p><strong>When does streaming start?</strong></p>
<p>Starting the stream sends the headers and fixes the status code.</p>
<p>Without Cache Components, rendering a fallback from <code>loading.js</code> or <code>&lt;Suspense&gt;</code> starts streaming. If neither has started the response, Next.js can still return a <code>404</code>, <code>403</code>, or <code>401</code> when the corresponding interrupt runs.</p>
<p>With Cache Components, an interrupt can preserve its status when it runs during prerendering, before the response begins. A request-time check inside the page runs after the shell is sent, even when the shell is empty and the route sets <code>instant = false</code>, so the status remains <code>200</code>.</p>
<h3 id="browser-limits">Browser limits</h3>
<p><a href="https://bugs.webkit.org/show_bug.cgi?id=252413">Some browsers</a> buffer a streaming response. You may not see the streamed response until the response exceeds 1024 bytes. This typically only affects “hello world” applications, but not real applications.</p>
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
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>Learn how to <a href="#/docs/app/guides/self-hosting#streaming-and-suspense">configure streaming</a> when self-hosting Next.js.</p>
<h2 id="examples">Examples</h2>
<h3 id="streaming-with-suspense">Streaming with Suspense</h3>
<p>In addition to <code>loading.js</code>, you can also manually create Suspense Boundaries for your own UI components. The App Router supports streaming with <a href="https://react.dev/reference/react/Suspense">Suspense</a>. See the <a href="#/docs/app/guides/streaming">Streaming guide</a> for more on how streaming works, including granular Suspense patterns, Route Handler streaming, and infrastructure considerations.</p>
<p><code>&lt;Suspense&gt;</code> works by wrapping a component that performs an asynchronous action (e.g. fetch data), showing fallback UI (e.g. skeleton, spinner) while it's happening, and then swapping in your component once the action completes.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { PostFeed, Weather } from './Components'

export default function Posts() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading feed...&lt;/p&gt;}&gt;
        &lt;PostFeed /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading weather...&lt;/p&gt;}&gt;
        &lt;Weather /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { PostFeed, Weather } from './Components'

export default function Posts() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading feed...&lt;/p&gt;}&gt;
        &lt;PostFeed /&gt;
      &lt;/Suspense&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading weather...&lt;/p&gt;}&gt;
        &lt;Weather /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>By using Suspense, you get the benefits of:</p>
<ol>
<li><strong>Streaming Server Rendering</strong> - Progressively rendering HTML from the server to the client.</li>
<li><strong>Selective Hydration</strong> - React prioritizes what components to make interactive first based on user interaction.</li>
</ol>
<p>For more Suspense examples and use cases, please see the <a href="https://react.dev/reference/react/Suspense">React Documentation</a>.</p>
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
<td><code>loading</code> introduced.</td>
</tr>
</tbody></table>
`
})
