registerDocument("/docs/app/guides/production-checklist", {
  ko: `<p>Next.js 애플리케이션을 생산하기 전에 최적화 및 패턴이 있습니다. 가장 좋은 사용자 경험, 성능 및 보안을 위해 구현해야 합니다.</p>
<p>이 페이지는 애플리케이션을 구축하고 생산하기 전에 참조로 사용할 수 있는 모범 사례를 제공합니다. 또한 자동 Next.js 최적화는 인식해야 합니다. <a href="#/docs/app/guides/production-checklist#during-development">↗ building your application</a> <a href="#/docs/app/guides/production-checklist#before-going-to-production">↗ before going to production</a> <a href="#/docs/app/guides/production-checklist#automatic-optimizations">↗ automatic Next.js optimizations</a></p>
<h2 id="automatic-optimizations">자동 최적화</h2>
<p>이 Next.js 최적화는 기본적으로 활성화되며 구성이 필요하지 않습니다.</p>
<ul>
<li>Server Components: Next.js는 Server 컴포넌트를 기본적으로 사용합니다. <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>는 서버에서 실행되며 클라이언트에서 렌더링하려면 JavaScript가 필요하지 않습니다. 그런대로, 그들은 당신의 클라이언트 측 자바 스크립트 번들의 크기에 영향을 미치지 않습니다. 상호 작용을 위해 필요한 <a href="#/docs/app/getting-started/server-and-client-components">Client Components</a>를 사용할 수 있습니다.</li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#how-navigation-works">Code-splitting</a>: Server Components는 경로 세그먼트에 의해 자동 코드 분할을 가능하게 합니다. 당신은 또한 지연 로딩 클라이언트 컴포넌트 및 타사 라이브러리를 고려할 수도 있습니다., 적절 한. <a href="#/docs/app/guides/lazy-loading">↗ lazy loading</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetching</a>: 새로운 경로에 링크가 사용자의 뷰 포트에 입력할 때, Next.js는 배경의 경로를 미리 움직입니다. 이것은 거의 즉시 새로운 경로에 탐색을합니다. 적절한 곳에 prefetching에서 선택할 수 있습니다.</li>
<li><a href="#/docs/app/glossary#prerendering">Prerendering</a>: Next.js prerenders Server and Client Components on the server at build time and caches the 렌더링된 result to improve your application's performance. 특정 경로에 대해 동적 렌더링을 선택할 수 있습니다. <a href="#/docs/app/glossary#dynamic-rendering">↗ Dynamic Rendering</a></li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a>: Next.js 캐시 데이터 요청, 서버 및 클라이언트 컴포넌트의 렌더링 된 결과, 정적 자산 및 더, 서버, 데이터베이스 및 백엔드 서비스에 네트워크 요청의 수를 줄이기 위해. 당신은 캐싱을 선택 할 수 있습니다, 적절한.</li>
</ul>
<p>이 기본값은 애플리케이션의 성능을 향상시키고 각 네트워크 요청에 전송된 데이터의 비용과 금액을 줄일 수 있습니다.</p>
<h2 id="during-development">개발 중</h2>
<p>애플리케이션을 구축하는 동안, 우리는 다음과 같은 기능을 사용하여 최고의 성능과 사용자 경험을 보장하는 것이 좋습니다.</p>
<h3 id="routing-and-rendering">Routing과 렌더링</h3>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a>: 페이지에 UI를 공유하고, 탐색에 부분 렌더링을 활성화하기 위해 레이아웃을 사용합니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ partial rendering</a></li>
<li><code>&lt;Link&gt;</code> 컴포넌트: 클라이언트 측 항법과 prefetching를 위한 <code>&lt;Link&gt;</code> 성분을 사용하십시오. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a> <a href="#/docs/app/getting-started/linking-and-navigating#how-navigation-works">↗ client-side navigation and prefetching</a></li>
<li><a href="#/docs/app/getting-started/error-handling">오류 처리</a> : Gracefully는 사용자 정의 오류 페이지를 생성하여 생산의 모든 오류 및 404 오류를 처리합니다. <a href="#/docs/app/getting-started/error-handling">↗ catch-all errors</a> <a href="#/docs/app/api-reference/file-conventions/not-found">↗ 404 errors</a></li>
<li>클라이언트 및 서버 컴포넌트: 서버 및 클라이언트 컴포넌트에 대한 권장 구성 패턴을 따르고, 클라이언트 측 JavaScript 번들을 증가시키지 않도록 <code>"use client"</code> 경계의 배치를 확인하십시오. Client Components를 RSC Payload에서 브라우저로 전송한 이후, props만 사용할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components#examples">↗ Client and Server Components</a> <a href="#/docs/app/getting-started/server-and-client-components#reducing-js-bundle-size">↗ "use client" boundaries</a> <a href="#/docs/app/getting-started/server-and-client-components#passing-data-from-server-to-client-components">↗ props they use</a></li>
<li>요청시 API: <a href="#/docs/app/api-reference/functions/cookies">cookies</a>과 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> prop과 같은 요청시 API는 사용자가 요청시만 알려지는 데이터들을 읽습니다. <code>&lt;Suspense&gt;</code>에서 사용하는 컴포넌트을 감싸는 것은 경로를 나머지는 여전히 미리 결정할 수 있습니다. Cache 컴포넌트가 없다면, 동적 렌더링으로 전체 경로를 선택 (또는 뿌리 레이아웃에서 사용되는 경우 전체 애플리케이션). <a href="#/docs/app/getting-started/caching#working-with-runtime-apis">↗ Request-time API</a> <a href="#/docs/app/glossary#dynamic-rendering">↗ Dynamic Rendering</a> <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ 루트 레이아웃</a></li>
</ul>
<h3 id="data-fetching-and-caching">Data fetching과 캐싱</h3>
<ul>
<li><a href="#/docs/app/getting-started/fetching-data">Server Components</a>: Server Components를 사용하여 서버에서 fetching data의 이점을 활용합니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>: Route Handlers를 사용하여 클라이언트 컴포넌트에서 백엔드 리소스에 액세스하십시오. 그러나 Server Components에서 Route Handlers를 호출하지 않고 추가 서버 요청을 피하십시오.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">스트리밍</a>: 고급 UI 및 React Suspense를 사용하여 서버에서 클라이언트로 UI를 전송하고 데이터가 fetched되고 있는 동안 차단에서 전체 경로가 차단됩니다.</li>
<li><a href="#/docs/app/getting-started/fetching-data#parallel-data-fetching">Parallel Data Fetching</a>: 네트워크 폭포를 평행으로 끌어 올리는 것을 감속합니다.</li>
<li><a href="#/docs/app/getting-started/caching">Data Caching</a>: 데이터 요청이 캐시되거나, 캐싱으로 선택되고, 적절한 경우. <code>fetch</code>을 사용하지 않는 요청을 보장한다. <a href="#/docs/app/api-reference/functions/unstable_cache">↗ cached</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/public-folder">Static Images</a>: <code>public</code> 디렉터리를 사용하여 애플리케이션의 정적 자산을 자동으로 캐시합니다. 예를 들어 이미지.</li>
</ul>
<h3 id="ui-and-accessibility">UI 및 접근성</h3>
<ul>
<li><p><a href="#/docs/app/guides/forms">Forms and Validation</a>: 서버 동작을 사용하여 폼 제출, 서버 측 유효성 검사 및 오류 처리.</p>
</li>
<li><p><a href="#/docs/app/api-reference/file-conventions/error#global-error">Global Error UI</a>: <code>app/global-error.tsx</code>을 추가하여 앱의 언크러운 오류에 대한 일관성, 접근 가능한 낙하 UI 및 복구를 제공합니다.</p>
</li>
<li><p><a href="#/docs/app/api-reference/file-conventions/not-found#global-not-foundjs-experimental">Global 404</a>: <code>app/global-not-found.tsx</code>을 추가하여 앱의 비유적 경로에 대한 액세스를 제공합니다.</p>
</li>
<li><p>Font Module: <a href="#/docs/app/api-reference/components/font">글꼴 모듈</a>을 사용하여 글꼴을 최적화, 자동으로 다른 정적 자산과 글꼴 파일을 호스트, 외부 네트워크 요청을 제거하고 레이아웃 이동을 감소. <a href="https://web.dev/articles/cls">↗ layout shift</a></p>
</li>
<li><p><code>&lt;Image&gt;</code> 컴포넌트: 이미지 컴포넌트를 사용하여 이미지를 최적화하고 레이아웃 이동을 방지하고 WebP와 같은 현대 형식으로 제공합니다. <a href="#/docs/app/api-reference/components/image">↗ &lt;Image&gt; Component</a></p>
</li>
<li><p><a href="#/docs/app/guides/scripts">&lt;Script&gt; 컴포넌트</a>: Script Component를 이용하여 제3자 스크립트를 최적화하고, 메인 스레드를 차단하는 것을 방지합니다.</p>
</li>
<li><p><a href="#/docs/architecture/accessibility#linting">ESLint</a>: 내장 <code>eslint-plugin-jsx-a11y</code> 플러그인을 사용하여 접근성 문제를 일찍 잡기.</p>
</li>
</ul>
<h3 id="security">보안</h3>
<ul>
<li><p><a href="#/docs/app/api-reference/config/next-config-js/taint">Tainting</a>: 데이터 객체 및/또는 특정 값을 tainting함으로써 클라이언트에 노출되는 민감한 데이터를 방지합니다.</p>
</li>
<li><p>Server Action: 각 동작에 인증 및 권한 부여를 검증합니다. 프록시 또는 레이아웃 또는 페이지 레벨 체크에서만 의존하지 마십시오. <code>server-only</code> <a href="#/docs/app/guides/data-security#data-access-layer">Data Access Layer</a>에 데이터베이스 액세스를 이동하고 비싸는 작업에 제한하는 비율을 고려하십시오. 권장 보안 관행을 검토합니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Actions</a> <a href="#/docs/app/guides/backend-for-frontend#rate-limiting">↗ rate limiting</a> <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">↗ security practices</a></p>
</li>
<li><p><a href="#/docs/app/guides/environment-variables">환경 변수</a>: <code>.env.*</code> 파일을 <code>.gitignore</code>로 추가하고, <code>NEXT_PUBLIC_</code>로만 공개 변수만 접어 줍니다.</p>
</li>
<li><p>콘텐츠 보안 정책: Cross-site scripting, clickjacking 및 기타 코드 주입 공격과 같은 다양한 보안 위협에 대한 애플리케이션을 보호하는 콘텐츠 보안 정책을 추가 고려. <a href="#/docs/app/guides/content-security-policy">↗ Content Security Policy</a></p>
</li>
</ul>
<h3 id="metadata-and-seo">Metadata 및 SEO</h3>
<ul>
<li><a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>: 메타데이터 API를 사용하여 애플리케이션 검색 엔진 최적화(SEO)을 개선하여 페이지 제목, 설명 및 더 많은 정보를 추가합니다.</li>
<li>Graph (OG) 이미지를 엽니다: OG 이미지를 생성하여 소셜 공유를 위한 애플리케이션을 준비합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">↗ Open Graph (OG) images</a></li>
<li>사이트 맵 및 로봇 : 사이트 맵 및 로봇 파일을 생성하여 검색 엔진 크롤링 및 페이지를 색인을 돕습니다. <a href="#/docs/app/api-reference/functions/generate-sitemaps">↗ Sitemaps</a> <a href="#/docs/app/api-reference/file-conventions/metadata/robots">↗ Robots</a></li>
</ul>
<h3 id="type-safety">유형의 안전</h3>
<ul>
<li>TypeScript와 TS 플러그인: TypeScript와 TypeScript 플러그인을 사용하여 더 나은 타입의 안전성을 위해 사용하고, 초기 오류를 잡을 수 있도록 도와줍니다. <a href="#/docs/app/api-reference/config/typescript">↗ TS Plugin</a></li>
</ul>
<h2 id="before-going-to-production">생산하기 전에</h2>
<p>생산하기 전에 <code>next build</code>을 실행하여 애플리케이션을 로컬로 만들고 빌드 오류를 잡을 수 있으며 <code>next start</code>를 실행하여 생산과 같은 환경에서 애플리케이션의 성능을 측정 할 수 있습니다.</p>
<h3 id="core-web-vitals">Core Web Vitals</h3>
<ul>
<li><p><a href="https://developers.google.com/web/tools/lighthouse">Lighthouse</a>: 사용자가 귀하의 사이트를 경험할 수 있는 방법을 더 잘 이해하기 위해 incognito의 lighthouse를 실행하고 개선 영역을 식별합니다. 이것은 가장된 시험이고 분야 자료 (Core Web Vitals와 같은)를 보고 함께 짝지어야 합니다.</p>
</li>
<li><p><code>useReportWebVitals</code> Hook: 이 후크를 사용하여 <a href="https://web.dev/articles/vitals">Core Web Vitals</a> 데이터를 분석 도구로 보낼 수 있습니다. <a href="#/docs/app/api-reference/functions/use-report-web-vitals">↗ useReportWebVitals hook</a></p>
</li>
</ul>
<h3 id="analyzing-bundles">묶음 번들</h3>
<p><code>@next/bundle-analyzer</code> 플러그인을 사용하여 JavaScript 번들의 크기를 분석하고 애플리케이션의 성능에 영향을 미칠 수있는 큰 모듈과 의존성을 식별합니다. <a href="#/docs/app/guides/package-bundling#nextbundle-analyzer-for-webpack">↗ @next/bundle-analyzer plugin</a></p>
<p>또한 다음 도구는 애플리케이션에 새로운 의존성을 추가하는 영향을 이해할 수 있습니다.</p>
<ul>
<li><a href="https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost">가져오기 비용</a></li>
<li><a href="https://packagephobia.com/">패키지 포비아</a></li>
<li><a href="https://bundlephobia.com/">번들 잉태</a></li>
<li><a href="https://bundlejs.com/">bundlejs</a></li>
</ul>
`,
  en: `<p>Before taking your Next.js application to production, there are some optimizations and patterns you should consider implementing for the best user experience, performance, and security.</p>
<p>This page provides best practices that you can use as a reference when <a href="#/docs/app/guides/production-checklist#during-development">building your application</a> and <a href="#/docs/app/guides/production-checklist#before-going-to-production">before going to production</a>, as well as the <a href="#/docs/app/guides/production-checklist#automatic-optimizations">automatic Next.js optimizations</a> you should be aware of.</p>
<h2 id="automatic-optimizations">Automatic optimizations</h2>
<p>These Next.js optimizations are enabled by default and require no configuration:</p>
<ul>
<li><strong><a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>:</strong> Next.js uses Server Components by default. Server Components run on the server, and don't require JavaScript to render on the client. As such, they have no impact on the size of your client-side JavaScript bundles. You can then use <a href="#/docs/app/getting-started/server-and-client-components">Client Components</a> as needed for interactivity.</li>
<li><strong><a href="#/docs/app/getting-started/linking-and-navigating#how-navigation-works">Code-splitting</a>:</strong> Server Components enable automatic code-splitting by route segments. You may also consider <a href="#/docs/app/guides/lazy-loading">lazy loading</a> Client Components and third-party libraries, where appropriate.</li>
<li><strong><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetching</a>:</strong> When a link to a new route enters the user's viewport, Next.js prefetches the route in background. This makes navigation to new routes almost instant. You can opt out of prefetching, where appropriate.</li>
<li><strong><a href="#/docs/app/glossary#prerendering">Prerendering</a>:</strong> Next.js prerenders Server and Client Components on the server at build time and caches the rendered result to improve your application's performance. You can opt into <a href="#/docs/app/glossary#dynamic-rendering">Dynamic Rendering</a> for specific routes, where appropriate. </li>
<li><strong><a href="#/docs/app/getting-started/caching">Caching</a>:</strong> Next.js caches data requests, the rendered result of Server and Client Components, static assets, and more, to reduce the number of network requests to your server, database, and backend services. You may opt out of caching, where appropriate.</li>
</ul>
<p>These defaults aim to improve your application's performance, and reduce the cost and amount of data transferred on each network request.</p>
<h2 id="during-development">During development</h2>
<p>While building your application, we recommend using the following features to ensure the best performance and user experience:</p>
<h3 id="routing-and-rendering">Routing and rendering</h3>
<ul>
<li><strong><a href="#/docs/app/api-reference/file-conventions/layout">Layouts</a>:</strong> Use layouts to share UI across pages and enable <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">partial rendering</a> on navigation.</li>
<li><strong><a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a>:</strong> Use the <code>&lt;Link&gt;</code> component for <a href="#/docs/app/getting-started/linking-and-navigating#how-navigation-works">client-side navigation and prefetching</a>.</li>
<li><strong><a href="#/docs/app/getting-started/error-handling">Error Handling</a>:</strong> Gracefully handle <a href="#/docs/app/getting-started/error-handling">catch-all errors</a> and <a href="#/docs/app/api-reference/file-conventions/not-found">404 errors</a> in production by creating custom error pages.</li>
<li><strong><a href="#/docs/app/getting-started/server-and-client-components#examples">Client and Server Components</a>:</strong> Follow the recommended composition patterns for Server and Client Components, and check the placement of your <a href="#/docs/app/getting-started/server-and-client-components#reducing-js-bundle-size"><code>"use client"</code> boundaries</a> to avoid unnecessarily increasing your client-side JavaScript bundle. Pass Client Components only the <a href="#/docs/app/getting-started/server-and-client-components#passing-data-from-server-to-client-components">props they use</a>, since props are sent to the browser in the RSC Payload.</li>
<li><strong><a href="#/docs/app/getting-started/caching#working-with-runtime-apis">Request-time APIs</a>:</strong> Request-time APIs like <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> and the <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> prop read data that is only known when a user makes a request. Wrap the components that use them in <code>&lt;Suspense&gt;</code> so the rest of the route can still be prerendered. Without Cache Components, using them opts the entire route into <a href="#/docs/app/glossary#dynamic-rendering">Dynamic Rendering</a> (or your whole application if used in the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">Root Layout</a>).</li>
</ul>
<h3 id="data-fetching-and-caching">Data fetching and caching</h3>
<ul>
<li><strong><a href="#/docs/app/getting-started/fetching-data">Server Components</a>:</strong> Leverage the benefits of fetching data on the server using Server Components.</li>
<li><strong><a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>:</strong> Use Route Handlers to access your backend resources from Client Components. But do not call Route Handlers from Server Components to avoid an additional server request.</li>
<li><strong><a href="#/docs/app/api-reference/file-conventions/loading">Streaming</a>:</strong> Use Loading UI and React Suspense to progressively send UI from the server to the client, and prevent the whole route from blocking while data is being fetched.</li>
<li><strong><a href="#/docs/app/getting-started/fetching-data#parallel-data-fetching">Parallel Data Fetching</a>:</strong> Reduce network waterfalls by fetching data in parallel, where appropriate.</li>
<li><strong><a href="#/docs/app/getting-started/caching">Data Caching</a>:</strong> Verify whether your data requests are being cached or not, and opt into caching, where appropriate. Ensure requests that don't use <code>fetch</code> are <a href="#/docs/app/api-reference/functions/unstable_cache">cached</a>.</li>
<li><strong><a href="#/docs/app/api-reference/file-conventions/public-folder">Static Images</a>:</strong> Use the <code>public</code> directory to automatically cache your application's static assets, e.g. images.</li>
</ul>
<h3 id="ui-and-accessibility">UI and accessibility</h3>
<ul>
<li><p><strong><a href="#/docs/app/guides/forms">Forms and Validation</a>:</strong> Use Server Actions to handle form submissions, server-side validation, and handle errors.</p>
</li>
<li><p><strong><a href="#/docs/app/api-reference/file-conventions/error#global-error">Global Error UI</a>:</strong> Add <code>app/global-error.tsx</code> to provide consistent, accessible fallback UI and recovery for uncaught errors across your app.</p>
</li>
<li><p><strong><a href="#/docs/app/api-reference/file-conventions/not-found#global-not-foundjs-experimental">Global 404</a>:</strong> Add <code>app/global-not-found.tsx</code> to serve an accessible 404 for unmatched routes across your app.</p>
</li>
<li><p><strong><a href="#/docs/app/api-reference/components/font">Font Module</a>:</strong> Optimize fonts by using the Font Module, which automatically hosts your font files with other static assets, removes external network requests, and reduces <a href="https://web.dev/articles/cls">layout shift</a>.</p>
</li>
<li><p><strong><a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code> Component</a>:</strong> Optimize images by using the Image Component, which automatically optimizes images, prevents layout shift, and serves them in modern formats like WebP.</p>
</li>
<li><p><strong><a href="#/docs/app/guides/scripts"><code>&lt;Script&gt;</code> Component</a>:</strong> Optimize third-party scripts by using the Script Component, which automatically defers scripts and prevents them from blocking the main thread.</p>
</li>
<li><p><strong><a href="#/docs/architecture/accessibility#linting">ESLint</a>:</strong> Use the built-in <code>eslint-plugin-jsx-a11y</code> plugin to catch accessibility issues early.</p>
</li>
</ul>
<h3 id="security">Security</h3>
<ul>
<li><p><strong><a href="#/docs/app/api-reference/config/next-config-js/taint">Tainting</a>:</strong> Prevent sensitive data from being exposed to the client by tainting data objects and/or specific values.</p>
</li>
<li><p><strong><a href="#/docs/app/getting-started/mutating-data">Server Actions</a>:</strong> Verify authentication and authorization inside each action. Do not rely on Proxy or layout or page level checks alone. Move database access to a <code>server-only</code> <a href="#/docs/app/guides/data-security#data-access-layer">Data Access Layer</a> and consider <a href="#/docs/app/guides/backend-for-frontend#rate-limiting">rate limiting</a> for expensive operations. Review the recommended <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">security practices</a>.</p>
</li>
<li><p><strong><a href="#/docs/app/guides/environment-variables">Environment Variables</a>:</strong> Ensure your <code>.env.*</code> files are added to <code>.gitignore</code> and only public variables are prefixed with <code>NEXT_PUBLIC_</code>.</p>
</li>
<li><p><strong><a href="#/docs/app/guides/content-security-policy">Content Security Policy</a>:</strong> Consider adding a Content Security Policy to protect your application against various security threats such as cross-site scripting, clickjacking, and other code injection attacks.</p>
</li>
</ul>
<h3 id="metadata-and-seo">Metadata and SEO</h3>
<ul>
<li><strong><a href="#/docs/app/getting-started/metadata-and-og-images">Metadata API</a>:</strong> Use the Metadata API to improve your application's Search Engine Optimization (SEO) by adding page titles, descriptions, and more.</li>
<li><strong><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">Open Graph (OG) images</a>:</strong> Create OG images to prepare your application for social sharing.</li>
<li><strong><a href="#/docs/app/api-reference/functions/generate-sitemaps">Sitemaps</a> and <a href="#/docs/app/api-reference/file-conventions/metadata/robots">Robots</a>:</strong> Help Search Engines crawl and index your pages by generating sitemaps and robots files.</li>
</ul>
<h3 id="type-safety">Type safety</h3>
<ul>
<li><strong>TypeScript and <a href="#/docs/app/api-reference/config/typescript">TS Plugin</a>:</strong> Use TypeScript and the TypeScript plugin for better type-safety, and to help you catch errors early.</li>
</ul>
<h2 id="before-going-to-production">Before going to production</h2>
<p>Before going to production, you can run <code>next build</code> to build your application locally and catch any build errors, then run <code>next start</code> to measure the performance of your application in a production-like environment.</p>
<h3 id="core-web-vitals">Core Web Vitals</h3>
<ul>
<li><p><strong><a href="https://developers.google.com/web/tools/lighthouse">Lighthouse</a>:</strong> Run lighthouse in incognito to gain a better understanding of how your users will experience your site, and to identify areas for improvement. This is a simulated test and should be paired with looking at field data (such as Core Web Vitals).</p>
</li>
<li><p><strong><a href="#/docs/app/api-reference/functions/use-report-web-vitals"><code>useReportWebVitals</code> hook</a>:</strong> Use this hook to send <a href="https://web.dev/articles/vitals">Core Web Vitals</a> data to analytics tools.</p>
</li>
</ul>
<h3 id="analyzing-bundles">Analyzing bundles</h3>
<p>Use the <a href="#/docs/app/guides/package-bundling#nextbundle-analyzer-for-webpack"><code>@next/bundle-analyzer</code> plugin</a> to analyze the size of your JavaScript bundles and identify large modules and dependencies that might be impacting your application's performance.</p>
<p>Additionally, the following tools can help you understand the impact of adding new dependencies to your application:</p>
<ul>
<li><a href="https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost">Import Cost</a></li>
<li><a href="https://packagephobia.com/">Package Phobia</a></li>
<li><a href="https://bundlephobia.com/">Bundle Phobia</a></li>
<li><a href="https://bundlejs.com/">bundlejs</a></li>
</ul>
`
})
