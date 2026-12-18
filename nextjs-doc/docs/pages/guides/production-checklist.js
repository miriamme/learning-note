registerDocument("/docs/pages/guides/production-checklist", {
  ko: `<p>Next.js 애플리케이션을 생산하기 전에 최적화 및 패턴이 있습니다. 가장 좋은 사용자 경험, 성능 및 보안을 위해 구현해야 합니다.</p>
<p>이 페이지는 애플리케이션을 구축하고 생산하기 전에 참조로 사용할 수 있는 모범 사례를 제공합니다. 또한 자동 Next.js 최적화는 인식해야 합니다. <a href="#/docs/pages/guides/production-checklist#during-development">↗ building your application</a> <a href="#/docs/pages/guides/production-checklist#before-going-to-production">↗ before going to production</a> <a href="#/docs/pages/guides/production-checklist#automatic-optimizations">↗ automatic Next.js optimizations</a></p>
<h2 id="automatic-optimizations">자동 최적화</h2>
<p>이 Next.js 최적화는 기본적으로 활성화되며 구성이 필요하지 않습니다.</p>
<ul>
<li><a href="#/docs/pages/building-your-application/routing/pages-and-layouts">Code-splitting</a>: Next.js는 페이지에 의해 자동으로 애플리케이션 코드를 분할합니다. 이 코드는 현재 페이지에 필요한 코드만 탐색에 로드됩니다. 당신은 또한 게으른 선적 제 3 자 라이브러리를 고려할 수 있습니다, 적절한. <a href="#/docs/pages/guides/lazy-loading">↗ lazy loading</a></li>
<li><a href="#/docs/pages/api-reference/components/link#prefetch">Prefetching</a>: 새로운 경로에 링크가 사용자의 뷰 포트에 입력할 때, Next.js는 배경의 경로를 미리 움직입니다. 이것은 거의 즉시 새로운 경로에 탐색을합니다. 적절한 곳에 prefetching에서 선택할 수 있습니다.</li>
<li><a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">자동 정적 최적화</a>: Next.js는 자동으로 페이지가 정적 (이전에 될 수 있음)가 차단되지 않은 경우를 결정합니다. 최적화된 페이지는 캐시될 수 있으며, 여러 CDN 위치에서 최종 사용자에게 제공됩니다. <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">Server-side Rendering</a>에 적합한 경우,</li>
</ul>
<p>이 기본값은 애플리케이션의 성능을 향상시키고 각 네트워크 요청에 전송된 데이터의 비용과 금액을 줄일 수 있습니다.</p>
<h2 id="during-development">개발 중</h2>
<p>애플리케이션을 구축하는 동안, 우리는 다음과 같은 기능을 사용하여 최고의 성능과 사용자 경험을 보장하는 것이 좋습니다.</p>
<h3 id="routing-and-rendering">Routing과 렌더링</h3>
<ul>
<li><code>&lt;Link&gt;</code> 컴포넌트: 클라이언트 측 항법과 prefetching를 위한 <code>&lt;Link&gt;</code> 성분을 사용하십시오. <a href="#/docs/pages/building-your-application/routing/linking-and-navigating">↗ &lt;Link&gt; component</a></li>
<li>사용자 정의 오류 : Gracefully는 <a href="#/docs/pages/building-your-application/routing/custom-error#500-page">500</a> 및 404 오류를 처리 <a href="#/docs/pages/building-your-application/routing/custom-error">↗ 사용자 지정 오류</a> <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">↗ 404 errors</a></li>
</ul>
<h3 id="data-fetching-and-caching">Data fetching과 캐싱</h3>
<ul>
<li><a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a>: Route Handlers를 사용하여 백엔드 리소스에 액세스하고 클라이언트에 노출되는 민감한 비밀을 방지합니다.</li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">Data Caching</a>: 데이터 요청이 캐시되거나, 캐싱으로 선택되고, 적절한 경우. <code>getStaticProps</code>을 사용하지 않는 요청을 보장하는 것은 적절한 곳에 캐시됩니다.</li>
<li>Incremental 정체되는 재생: 전체 사이트를 재건하지 않고, 내장 된 후 정적 페이지를 업데이트하는 Incremental 정적 재생을 사용합니다. <a href="#/docs/pages/guides/incremental-static-regeneration">↗ Incremental Static Regeneration</a></li>
<li><a href="#/docs/pages/api-reference/file-conventions/public-folder">Static Images</a>: <code>public</code> 디렉터리를 사용하여 애플리케이션의 정적 자산을 자동으로 캐시합니다. 예를 들어 이미지.</li>
</ul>
<h3 id="ui-and-accessibility">UI 및 접근성</h3>
<ul>
<li>Font Module: <a href="#/docs/app/api-reference/components/font">글꼴 모듈</a>을 사용하여 글꼴을 최적화, 자동으로 다른 정적 자산과 글꼴 파일을 호스트, 외부 네트워크 요청을 제거하고 레이아웃 이동을 감소. <a href="https://web.dev/articles/cls">↗ layout shift</a></li>
<li><code>&lt;Image&gt;</code> 컴포넌트: 이미지 컴포넌트를 사용하여 이미지를 최적화하고 레이아웃 이동을 방지하고 WebP와 같은 현대 형식으로 제공합니다. <a href="#/docs/app/api-reference/components/image">↗ &lt;Image&gt; Component</a></li>
<li><a href="#/docs/app/guides/scripts">&lt;Script&gt; 컴포넌트</a>: Script Component를 이용하여 제3자 스크립트를 최적화하고, 메인 스레드를 차단하는 것을 방지합니다.</li>
<li><a href="#/docs/architecture/accessibility#linting">ESLint</a>: 내장 <code>eslint-plugin-jsx-a11y</code> 플러그인을 사용하여 접근성 문제를 일찍 잡기.</li>
</ul>
<h3 id="security">보안</h3>
<ul>
<li><a href="#/docs/app/guides/environment-variables">환경 변수</a>: <code>.env.*</code> 파일을 <code>.gitignore</code>로 추가하고, <code>NEXT_PUBLIC_</code>로만 공개 변수만 접어 줍니다.</li>
<li>콘텐츠 보안 정책: Cross-site scripting, clickjacking 및 기타 코드 주입 공격과 같은 다양한 보안 위협에 대한 애플리케이션을 보호하는 콘텐츠 보안 정책을 추가 고려. <a href="#/docs/app/guides/content-security-policy">↗ Content Security Policy</a></li>
</ul>
<h3 id="metadata-and-seo">Metadata 및 SEO</h3>
<ul>
<li><code>&lt;Head&gt;</code> 컴포넌트: <code>next/head</code> 컴포넌트를 사용하여 페이지 제목, 설명 및 더 많은 내용을 추가합니다. <a href="#/docs/pages/api-reference/components/head">↗ &lt;Head&gt; Component</a></li>
</ul>
<h3 id="type-safety">유형의 안전</h3>
<ul>
<li>TypeScript와 TS 플러그인: TypeScript와 TypeScript 플러그인을 사용하여 더 나은 타입의 안전성을 위해 사용하고, 초기 오류를 잡을 수 있도록 도와줍니다. <a href="#/docs/app/api-reference/config/typescript">↗ TS Plugin</a></li>
</ul>
<h2 id="before-going-to-production">생산하기 전에</h2>
<p>생산하기 전에 <code>next build</code>을 실행하여 애플리케이션을 로컬로 만들고 빌드 오류를 잡을 수 있으며 <code>next start</code>를 실행하여 생산과 같은 환경에서 애플리케이션의 성능을 측정 할 수 있습니다.</p>
<h3 id="core-web-vitals">Core Web Vitals</h3>
<ul>
<li><a href="https://developers.google.com/web/tools/lighthouse">Lighthouse</a>: 사용자가 귀하의 사이트를 경험할 수 있는 방법을 더 잘 이해하기 위해 incognito의 lighthouse를 실행하고 개선 영역을 식별합니다. 이것은 가장된 시험이고 분야 자료 (Core Web Vitals와 같은)를 보고 함께 짝지어야 합니다.</li>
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
<p>This page provides best practices that you can use as a reference when <a href="#/docs/pages/guides/production-checklist#during-development">building your application</a> and <a href="#/docs/pages/guides/production-checklist#before-going-to-production">before going to production</a>, as well as the <a href="#/docs/pages/guides/production-checklist#automatic-optimizations">automatic Next.js optimizations</a> you should be aware of.</p>
<h2 id="automatic-optimizations">Automatic optimizations</h2>
<p>These Next.js optimizations are enabled by default and require no configuration:</p>
<ul>
<li><strong><a href="#/docs/pages/building-your-application/routing/pages-and-layouts">Code-splitting</a>:</strong> Next.js automatically code-splits your application code by pages. This means only the code needed for the current page is loaded on navigation. You may also consider <a href="#/docs/pages/guides/lazy-loading">lazy loading</a> third-party libraries, where appropriate.</li>
<li><strong><a href="#/docs/pages/api-reference/components/link#prefetch">Prefetching</a>:</strong> When a link to a new route enters the user's viewport, Next.js prefetches the route in background. This makes navigation to new routes almost instant. You can opt out of prefetching, where appropriate.</li>
<li><strong><a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatic Static Optimization</a>:</strong> Next.js automatically determines that a page is static (can be prerendered) if it has no blocking data requirements. Optimized pages can be cached, and served to the end-user from multiple CDN locations. You may opt into <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">Server-side Rendering</a>, where appropriate.</li>
</ul>
<p>These defaults aim to improve your application's performance, and reduce the cost and amount of data transferred on each network request.</p>
<h2 id="during-development">During development</h2>
<p>While building your application, we recommend using the following features to ensure the best performance and user experience:</p>
<h3 id="routing-and-rendering">Routing and rendering</h3>
<ul>
<li><strong><a href="#/docs/pages/building-your-application/routing/linking-and-navigating"><code>&lt;Link&gt;</code> component</a>:</strong> Use the <code>&lt;Link&gt;</code> component for client-side navigation and prefetching.</li>
<li><strong><a href="#/docs/pages/building-your-application/routing/custom-error">Custom Errors</a>:</strong> Gracefully handle <a href="#/docs/pages/building-your-application/routing/custom-error#500-page">500</a> and <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">404 errors</a></li>
</ul>
<h3 id="data-fetching-and-caching">Data fetching and caching</h3>
<ul>
<li><strong><a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a>:</strong> Use Route Handlers to access your backend resources, and prevent sensitive secrets from being exposed to the client.</li>
<li><strong><a href="#/docs/pages/building-your-application/data-fetching/get-static-props">Data Caching</a>:</strong> Verify whether your data requests are being cached or not, and opt into caching, where appropriate. Ensure requests that don't use <code>getStaticProps</code> are cached where appropriate.</li>
<li><strong><a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>:</strong> Use Incremental Static Regeneration to update static pages after they've been built, without rebuilding your entire site.</li>
<li><strong><a href="#/docs/pages/api-reference/file-conventions/public-folder">Static Images</a>:</strong> Use the <code>public</code> directory to automatically cache your application's static assets, e.g. images.</li>
</ul>
<h3 id="ui-and-accessibility">UI and accessibility</h3>
<ul>
<li><strong><a href="#/docs/app/api-reference/components/font">Font Module</a>:</strong> Optimize fonts by using the Font Module, which automatically hosts your font files with other static assets, removes external network requests, and reduces <a href="https://web.dev/articles/cls">layout shift</a>.</li>
<li><strong><a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code> Component</a>:</strong> Optimize images by using the Image Component, which automatically optimizes images, prevents layout shift, and serves them in modern formats like WebP.</li>
<li><strong><a href="#/docs/app/guides/scripts"><code>&lt;Script&gt;</code> Component</a>:</strong> Optimize third-party scripts by using the Script Component, which automatically defers scripts and prevents them from blocking the main thread.</li>
<li><strong><a href="#/docs/architecture/accessibility#linting">ESLint</a>:</strong> Use the built-in <code>eslint-plugin-jsx-a11y</code> plugin to catch accessibility issues early.</li>
</ul>
<h3 id="security">Security</h3>
<ul>
<li><strong><a href="#/docs/app/guides/environment-variables">Environment Variables</a>:</strong> Ensure your <code>.env.*</code> files are added to <code>.gitignore</code> and only public variables are prefixed with <code>NEXT_PUBLIC_</code>.</li>
<li><strong><a href="#/docs/app/guides/content-security-policy">Content Security Policy</a>:</strong> Consider adding a Content Security Policy to protect your application against various security threats such as cross-site scripting, clickjacking, and other code injection attacks.</li>
</ul>
<h3 id="metadata-and-seo">Metadata and SEO</h3>
<ul>
<li><strong><a href="#/docs/pages/api-reference/components/head"><code>&lt;Head&gt;</code> Component</a>:</strong> Use the <code>next/head</code> component to add page titles, descriptions, and more.</li>
</ul>
<h3 id="type-safety">Type safety</h3>
<ul>
<li><strong>TypeScript and <a href="#/docs/app/api-reference/config/typescript">TS Plugin</a>:</strong> Use TypeScript and the TypeScript plugin for better type-safety, and to help you catch errors early.</li>
</ul>
<h2 id="before-going-to-production">Before going to production</h2>
<p>Before going to production, you can run <code>next build</code> to build your application locally and catch any build errors, then run <code>next start</code> to measure the performance of your application in a production-like environment.</p>
<h3 id="core-web-vitals">Core Web Vitals</h3>
<ul>
<li><strong><a href="https://developers.google.com/web/tools/lighthouse">Lighthouse</a>:</strong> Run lighthouse in incognito to gain a better understanding of how your users will experience your site, and to identify areas for improvement. This is a simulated test and should be paired with looking at field data (such as Core Web Vitals).</li>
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
