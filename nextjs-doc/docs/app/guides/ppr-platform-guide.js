registerDocument("/docs/app/guides/ppr-platform-guide", {
  ko: `<p>Partial Prerendering (PPR)은 한 경로를 정적하고 역동적인 렌더링을 결합합니다. 빌드 시간에서 Next.js는 정적 HTML 쉘과 각 PPR 호환 루트의 <code>postponedState</code> blob를 생성합니다. 요청 시간에, 포탄은 즉시 봉사하고 동적인 부분은 클라이언트에 굉장하고 흐릅니다.</p>
<p>이 페이지는 플랫폼이 PPR가 다른 수준에서 지원할 수 있는 방법을 설명합니다.</p>
<h2 id="how-ppr-works">PPR가 어떻게 작동했는지</h2>
<h3 id="build-time">빌드 시간</h3>
<p>각 PPR 경로의 경우, Next.js는 다음과 같습니다.</p>
<ul>
<li>static HTML 포탄은 동적인 내용이 나타나는 suspense fallbacks와 더불어 prerendered 할 수 있는 모든 내용을 포함하는. <a href="#/docs/app/guides/streaming#what-is-streaming">↗ Suspense</a></li>
<li><code>postponedState</code> 값: serialized 문자열. opaque로 치료: 파싱 없이 통과 또는 수정. Altering <code>postponedState</code>는 잘못된 동적 렌더링 출력을 생산.</li>
<li>페이지의 정적 부분에 대한 RSC 페이로드.</li>
</ul>
<h3 id="request-time">요청 시간</h3>
<p>요청이 PPR 경로에 도착하면:</p>
<ol>
<li>서버는 클라이언트에 정적 HTML 쉘을 즉시 보냅니다.</li>
<li>서버는 postponed state를 사용하여 동적 부분을 렌더링합니다.</li>
<li>동적 콘텐츠는 클라이언트에 스트리밍되며, React를 하이드레이션할 수 있는 하이드레이션수량 경계를 부여합니다.</li>
</ol>
<p>클라이언트는 즉시 정적 쉘을 볼 수 있으며 동적 콘텐츠는 해결으로 나타납니다.</p>
<h2 id="storing-ppr-artifacts">PPR Artifacts</h2>
<p>각 PPR 경로은 함께 저장될 2개의 artifacts를 요구합니다:</p>
<ol>
<li>정적 HTML 쉘.</li>
<li><code>postponedState</code> blob입니다.</li>
</ol>
<p>이 저장하고 업데이트해야 합니다. PPR 경로가 재검증되면 (시간 기반 또는 주문 유효성 검사를 통해), Next.js는 쉘과 우편 상태 모두를 함께 재생합니다. 오래된 우편 상태 또는 부버와 새로운 쉘을 제공, 부버는 잘못된 동적 콘텐츠를 생성 할 것입니다. <a href="#/docs/app/guides/incremental-static-regeneration">↗ time-based</a> <a href="#/docs/app/api-reference/functions/revalidateTag">↗ on-demand revalidation</a></p>
<p><a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">requestMeta.onCacheEntryV2</a>을 어댑터에서 사용하여 캐시 업데이트 및 저장 백엔드에 전파하십시오.</p>
<h2 id="origin-only-implementation">Origin-Only 구현</h2>
<p>이것은 가장 간단한 접근이며 HTTP 응답을 지원하는 모든 플랫폼에서 작동합니다.</p>
<p>모든 요청은 Next.js 서버로 직접 이동합니다. 서버는 로컬 캐시에서 쉘을 읽습니다. 그런 다음 렌더링하고 동적 콘텐츠를 스트림합니다. 이것은 <code>next start</code>이 기본적으로 수행되는 것입니다.</p>
<p>추가 인프라가 필요하지 않습니다. 플랫폼이 HTTP 응답을 스트리밍하는 경우 PPR를 지원합니다.</p>
<h2 id="cdn-shell--origin-compute">CDN Shell + Origin Compute</h2>
<p>더 나은 TTFB를 위해, 정체되는 HTML 포탄은 CDN 가장자리에 구워질 수 있습니다. 요구가 도착할 때:</p>
<ol>
<li>CDN은 즉시 캐시된 쉘을 제공합니다 (edge latency).</li>
<li>CDN은 원래 서버 (쉘 스트리밍과 평행)에 대한 이력서 요청을 보냅니다.</li>
<li>Origin 서버는 동적 부분만 렌더링하고 뒤를 움직입니다.</li>
<li>CDN은 클라이언트에게 쉘과 동적 콘텐츠를 단일 스트리밍 응답으로 구성합니다.</li>
</ol>
<p>이 CDN은 단일 스트리밍 응답에 캐시 및 동적 콘텐츠를 결합하기위한 메커니즘을 지원해야 합니다. 동적 콘텐츠가 원래에서 여전히 흐릅니다.</p>
<p>가장 낮은 가능한 대기 시간의 경우, 쉘은 가장자리 저장 (예를 들어, KV는 CDN 캐시보다 <code>onBuildComplete</code>) 동안 팝업됩니다. 이 플랫폼 아키텍처 결정은 Next.js 애플리케이션에 어떤 변경이 필요하지 않습니다.</p>
<h2 id="the-resume-protocol">이력서 프로토콜</h2>
<p>이력서 프로토콜은 다음을 알려줍니다.js 핸들러는 쉘을 건너 뛰고 동적 부분 만 렌더링합니다. 그것은 CDN-to-origin 아키텍처와 어댑터 기반 배포에 의해 별도로 쉘을 제공하는 데 사용됩니다.</p>
<p>표준 <code>next start</code>에서 서버는 쉘과 동적 렌더링을 모두 자동으로 처리합니다.</p>
<h3 id="cdn-to-origin">CDN-to-origin</h3>
<p>CDN이 HTTP 요청을 별도의 Next.js 원산지로 만들 때:</p>
<ul>
<li>헤더 <code>next-resume: 1</code>로 POST 요청을 보냅니다.</li>
<li>요청 몸으로 <code>postponedState</code> blob를 포함.</li>
<li>서버는 deferred Suspense 경계선만 렌더링하고 결과를 스트림합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>POST 요청이 PPR 이력서로 Server Action을 결합하면 요청 본문은 동작체에 의해 연기된 상태를 포함합니다. <code>x-next-resume-state-length</code> 헤더는 포스트퐁 상태 접두사의 바이트 길이를 운반하므로 핸들러는 두 개를 분리 할 수 있습니다. 순수 PPR 이력서 (일반적인 경우), 전체 요청 몸은 연기 된 상태이며이 헤더는 필요하지 않습니다.</p>
</blockquote>
<h3 id="adapter-based">어댑터 기반</h3>
<p>플랫폼이 핸들러 기능을 직접 호출 할 때 :</p>
<ul>
<li><code>req.method</code> set to <code>'POST'</code>, <code>next-resume: 1</code> header on the request, 그리고 <code>postponedState</code> as a request body. (당신은 또한 requestMeta를 통과 할 수 있습니다: { postponedSate } as as as as a third direction to the handler invocation, which is equal but bypasses the HTTP layer totally.)</li>
<li>핸들러는 단수한 스스펜스 경계선만 렌더링하고 <code>res</code>에 결과를  스트리밍합니다.</li>
<li>HTTP 라운드 트립이 필요 없음: 핸들러는 invoked in-process.</li>
</ul>
<h3 id="finding-ppr-routes-in-build-output">PPR 경로를 빌드 출력하는</h3>
<p>어댑터 출력에서, PPR 경로는 렌더링에 의해 식별됩니다Mode: 'PARTIALLY_STATIC' 사전 렌더링 배열. 이 항목을 찾아서 <code>fallback.postponedState</code>를 읽는 <code>outputs.prerenders</code>. <a href="#/docs/app/api-reference/adapters/output-types">↗ adapter output</a></p>
<p><code>pprChain.headers</code>은 이력서 프로토콜에 필요한 헤더를 포함합니다: <code>{ 'next-resume': '1' }</code>.</p>
<p>코드 예제와 자세한 구현을 위해, 어댑터에서 PPR 구현을 참조하십시오. <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">↗ 어댑터에 PPR 구현</a></p>
<h2 id="implementation-checklist">구현 체크리스트에</h2>
<ol>
<li><p>빌드 시간에 PPR 출력을 읽으십시오. 어댑터의 <code>onBuildComplete</code>에서 <code>renderingMode: 'PARTIALLY_STATIC'</code>로 사전 렌더링을 식별합니다. 캐시에서 쉘 HTML 및 <code>postponedState</code>를 저장하십시오.</p>
</li>
<li><p>요청 시간에 쉘을 세울 수 있습니다. PPR 경로에 수신 요청을 위해 즉시 캐시 쉘을 제공하며 스트리밍을 시작합니다.</p>
</li>
<li><p>동적인 연출을 재개합니다. CDN-to-origin의 경우 다음을 통해 POST 요청을 <code>next-resume: 1</code> 헤더와 우편으로 전달합니다. 어댑터 기반: POST 방법과 요청 본문의 우편 상태 (또는 <code>requestMeta: { postponed: postponedState }</code>를 핸들러에 전달)로 핸들러를 직접 호출합니다. 클라이언트로 응답을 Stream합니다.</p>
</li>
<li><p>핸들 캐시 업데이트. 새로운 쉘을 캡처 <code>requestMeta.onCacheEntryV2</code> 사용 + 재부동 상태 쌍 후 재부동, 당신의 캐시 원자로를 업데이트.</p>
</li>
<li><p>지원 우아한 degradation. postponed 상태가 사용되지 않거나 stale, 전체 서버 렌더링으로 돌아갑니다. 사용자는 포탄 첫번째 최적화 없이 완전한 페이지를 가져옵니다.</p>
</li>
</ol>
<p>완전한 어댑터 API 참조 및 구현 예제를 위해 <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a>를 참조하십시오.</p>
<p>관련 가이드 및 참고.</p>
<ul>
<li>렌더링 철학 : Next.js가 컴포넌트 수준에서 스펙트럼으로 정적 및 동적 렌더링을 어떻게 대우하고,이 배포를 의미하는지 알아보십시오. <a href="#/docs/app/guides/rendering-philosophy">↗ Rendering Philosophy</a></li>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>: 다음에 스트리밍이 어떻게 작동하나요?js와 그 데이터를 프로그레시브로 프로그레시브로 렌더링하는 방법을 알아보세요.</li>
<li>Platforms에 배포: Next.js 기능이 특정 플랫폼 기능을 필요로 하는지 이해하고 올바른 배포 대상을 선택하는 방법. <a href="#/docs/app/guides/deploying-to-platforms">↗ Deploying to Platforms</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/adapterPath">adapterPath</a>: Next.js에 대한 사용자 정의 어댑터를 구성하여 빌드 프로세스에 훅합니다.</li>
</ul>
`,
  en: `<p>Partial Prerendering (PPR) combines static and dynamic rendering in a single route. At build time, Next.js generates a static HTML shell and a <code>postponedState</code> blob for each PPR-enabled route. At request time, the shell is served immediately and dynamic portions are rendered and streamed to the client.</p>
<p>This page explains how platforms can implement PPR support at different levels of sophistication.</p>
<h2 id="how-ppr-works">How PPR Works</h2>
<h3 id="build-time">Build time</h3>
<p>For each PPR route, Next.js produces:</p>
<ul>
<li>A <strong>static HTML shell</strong> containing all the content that can be prerendered, with <a href="#/docs/app/guides/streaming#what-is-streaming">Suspense</a> fallbacks where dynamic content will appear.</li>
<li>A <strong><code>postponedState</code></strong> value: a serialized string. Treat it as opaque: pass it through without parsing or modifying it. Altering <code>postponedState</code> produces incorrect dynamic rendering output.</li>
<li>An <strong>RSC payload</strong> for the static portions of the page.</li>
</ul>
<h3 id="request-time">Request time</h3>
<p>When a request arrives for a PPR route:</p>
<ol>
<li>The server sends the static HTML shell to the client immediately.</li>
<li>The server resumes rendering the dynamic portions using the postponed state.</li>
<li>Dynamic content is streamed to the client, allowing React to hydrate the deferred Suspense boundaries.</li>
</ol>
<p>The client sees the static shell instantly, then dynamic content appears as it resolves.</p>
<h2 id="storing-ppr-artifacts">Storing PPR Artifacts</h2>
<p>Each PPR route requires two artifacts to be stored together:</p>
<ol>
<li>The static HTML shell.</li>
<li>The <code>postponedState</code> blob.</li>
</ol>
<p>These must be stored and updated atomically. When a PPR route is revalidated (via <a href="#/docs/app/guides/incremental-static-regeneration">time-based</a> or <a href="#/docs/app/api-reference/functions/revalidateTag">on-demand revalidation</a>), Next.js regenerates both the shell and the postponed state together. Serving a new shell with an old postponed state, or vice versa, will produce incorrect dynamic content.</p>
<p>Use <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter"><code>requestMeta.onCacheEntryV2</code></a> in your adapter to observe cache updates and propagate them to your storage backend.</p>
<h2 id="origin-only-implementation">Origin-Only Implementation</h2>
<p><strong>This is the simplest approach and works on every platform that supports streaming HTTP responses.</strong></p>
<p>All requests go directly to the Next.js server. The server reads the shell from its local cache, sends it, then renders and streams the dynamic content. This is what <code>next start</code> does by default.</p>
<p>No additional infrastructure is needed. If your platform supports streaming HTTP responses, it supports PPR.</p>
<h2 id="cdn-shell--origin-compute">CDN Shell + Origin Compute</h2>
<p>For better TTFB, the static HTML shell can be cached at the CDN edge. When a request arrives:</p>
<ol>
<li>The CDN serves the cached shell immediately (edge latency).</li>
<li>The CDN sends a resume request to the origin server (ideally in parallel with streaming the shell).</li>
<li>The origin server renders only the dynamic portions and streams them back.</li>
<li>The CDN concatenates the shell and dynamic content into a single streaming response to the client.</li>
</ol>
<p>This requires the CDN to support a mechanism for combining cached and dynamic content in a single streaming response. The static shell TTFB drops to edge latency while dynamic content still streams from origin.</p>
<p>For the lowest possible latency, the shell can be served from edge storage (for example, a KV store populated during <code>onBuildComplete</code>) rather than from a CDN cache. This is a platform architecture decision and does not require any changes to the Next.js application.</p>
<h2 id="the-resume-protocol">The Resume Protocol</h2>
<p>The <strong>resume protocol</strong> tells the Next.js handler to skip the shell and render only the dynamic portions. It is used by CDN-to-origin architectures and adapter-based deployments that serve the shell separately.</p>
<p>In standard <code>next start</code>, the server handles both the shell and dynamic render in a single pass automatically.</p>
<h3 id="cdn-to-origin">CDN-to-origin</h3>
<p>When the CDN makes an HTTP request to a separate Next.js origin:</p>
<ul>
<li>Send a <strong>POST</strong> request to the route with the header <code>next-resume: 1</code>.</li>
<li>Include the <code>postponedState</code> blob as the <strong>request body</strong>.</li>
<li>The server will render only the deferred Suspense boundaries and stream the result.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When a POST request combines a Server Action with a PPR resume, the request body contains the postponed state followed by the action body. The <code>x-next-resume-state-length</code> header carries the byte length of the postponed state prefix so the handler can separate the two. For a pure PPR resume (the common case), the entire request body is the postponed state and this header is not needed.</p>
</blockquote>
<h3 id="adapter-based">Adapter-based</h3>
<p>When the platform invokes the handler function directly:</p>
<ul>
<li>Call the entrypoint handler with <code>req.method</code> set to <code>'POST'</code>, the <code>next-resume: 1</code> header on the request, and the <code>postponedState</code> as the request body. (You can also pass <code>requestMeta: { postponed: postponedState }</code> as the third argument to the handler invocation, which is equivalent but bypasses the HTTP layer entirely.)</li>
<li>The handler renders only the deferred Suspense boundaries and streams the result to <code>res</code>.</li>
<li>No HTTP round-trip is needed: the handler is invoked in-process.</li>
</ul>
<h3 id="finding-ppr-routes-in-build-output">Finding PPR routes in build output</h3>
<p>In the <a href="#/docs/app/api-reference/adapters/output-types">adapter output</a>, PPR routes are identified by <code>renderingMode: 'PARTIALLY_STATIC'</code> in the prerenders array. Iterate <code>outputs.prerenders</code> to find these entries and read <code>fallback.postponedState</code>.</p>
<p><code>pprChain.headers</code> contains the headers needed for the resume protocol: <code>{ 'next-resume': '1' }</code>.</p>
<p>For detailed implementation with code examples, see <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">Implementing PPR in an Adapter</a>.</p>
<h2 id="implementation-checklist">Implementation Checklist</h2>
<ol>
<li><p><strong>Read PPR outputs at build time.</strong> In your adapter's <code>onBuildComplete</code>, identify prerenders with <code>renderingMode: 'PARTIALLY_STATIC'</code>. Store the shell HTML and <code>postponedState</code> in your cache.</p>
</li>
<li><p><strong>Serve the shell at request time.</strong> For incoming requests to PPR routes, serve the cached shell immediately and begin streaming.</p>
</li>
<li><p><strong>Resume dynamic rendering.</strong> For CDN-to-origin: send a POST request to the Next.js handler with the <code>next-resume: 1</code> header and the postponed state as the body. For adapter-based: call the handler directly with POST method and the postponed state in the request body (or pass <code>requestMeta: { postponed: postponedState }</code> to the handler). Stream the response back to the client.</p>
</li>
<li><p><strong>Handle cache updates.</strong> Use <code>requestMeta.onCacheEntryV2</code> to capture new shell + postponed state pairs after revalidation, and update your cache atomically.</p>
</li>
<li><p><strong>Support graceful degradation.</strong> If the postponed state is unavailable or stale, fall back to a full server render. The user gets a complete page without the shell-first optimization.</p>
</li>
</ol>
<p>For the complete adapter API reference and implementation examples, see the <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a>.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/guides/rendering-philosophy">Rendering Philosophy</a>: Learn how Next.js treats static and dynamic rendering as a spectrum at the component level, and what this means for deployment.</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a>: Learn how streaming works in Next.js and how to use it to progressively render UI as data becomes available.</li>
<li><a href="#/docs/app/guides/deploying-to-platforms">Deploying to Platforms</a>: Understand which Next.js features require specific platform capabilities and how to choose the right deployment target.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/adapterPath">adapterPath</a>: Configure a custom adapter for Next.js to hook into the build process.</li>
</ul>
`
})
