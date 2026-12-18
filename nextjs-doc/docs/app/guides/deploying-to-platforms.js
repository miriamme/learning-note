registerDocument("/docs/app/guides/deploying-to-platforms", {
  ko: `<p>Next.js는 컴포넌트 수준에서 스펙트럼으로 정적 및 동적 콘텐츠를 처리합니다. 이 모형에 있는 다른 특징은 다른 플랫폼 기능을 요구합니다. 이 페이지는 플랫폼이 지원해야 하는지 이해하고 배포를 구성하는 방법을 이해하는 데 도움이 됩니다. <a href="#/docs/app/guides/rendering-philosophy">↗ treats static and dynamic content as a spectrum</a></p>
<h2 id="minimum-requirements">최소 요구 사항</h2>
<p>Next.js를 실행하려면 플랫폼은 Node.js 서버가 필요합니다. 즉,</p>
<p>단일 <code>next start</code> 프로세스는 모든 Next.js 기능을 올바르게 처리합니다. 서버 컴포넌트, ISR, PPR, 캐시 컴포넌트, 서버 동작, 프록시 및 <code>after()</code>. 스트리밍 지원은 PPR 및 Server Components와 같은 기능을 위해 필요한 내용을 신속하게 전달하기 위해 (그없이, 응답은 여전히 작동하지만 스트리밍 성능 혜택을 잃는 전체로 전파되고 전송됩니다). 추가 인프라 (CDN 캐싱, 가장자리 compute, 공유 캐시)는 주로 성능과 다국적 일관성을 향상시킵니다. 멀티 인스테이션에서 공유 캐시 및 태그 조정은 인스턴스 사이의 stale 다이브를 감소시킵니다. 추가 의존성은 <code>sharp</code> 패키지이며, <a href="#/docs/app/api-reference/components/image">이미지 최적화</a>에 필요한 것입니다.</p>
<h2 id="functional-fidelity-vs-performance-fidelity">기능적인 Fidelity 대. 성과 Fidelity</h2>
<p>Next.js에 대한 플랫폼 지원을 평가하면 두 가지 수준과 구별하는 데 도움이됩니다.</p>
<p>Functional fidelity는 모든 Next.js 기능을 올바르게 작동한다는 것을 의미합니다. 어댑터 테스트 스위트는 계약입니다. 플랫폼의 어댑터가 테스트를 통과하면 Next.js를 지원합니다. 이것은 바이너리입니다. 패스 또는 그렇지 않습니다. <a href="#/docs/app/api-reference/adapters/testing-adapters">↗ adapter test suite</a></p>
<p>성능의 불평은 기능으로 최적의 성능 특성을 달성합니다. 예를 들어, PPR의 정적 쉘은 기원 지연보다 CDN 대기 시간 또는 ISR 서빙 stale 함량이 즉시 하위 2 초 유효성 제안으로 제공됩니다. 성능의 불평은 모든 플랫폼이 건축에 따라 다르게 달성 될 스펙트럼입니다.</p>
<p>기능적 묵성을 달성하는 플랫폼은 Next.js의 완전 지원된 배포 대상입니다. 성능 묵은 플랫폼이 차별화되는 방법이며, 시간이 지남에 따라 증가합니다.</p>
<p>이 렌즈를 통해 아래 기능 행렬을 사용하십시오: "필수 스트리밍" 과 "Shared Cache 권장" 기능적 불능에 필요한 것을 설명합니다. "Edge Stitching"은 성능의 불능 최적화입니다.</p>
<h2 id="feature-support-matrix">기능 지원 매트릭스</h2>
<p>다른 기능은 다른 인프라 기능을 필요로 합니다. "Edge Stitching" 란은 성능 최적화, 정확하지 않은 요구 사항입니다. 모든 기능은 단일 기원 서버에서 올바르게 작동합니다.</p>
<table>
<thead>
<tr>
<th>기능</th>
<th>스트리밍</th>
<th>Shared Cache</th>
<th>Edge Stitching</th>
<th>지원하다</th>
</tr>
</thead>
<tbody><tr>
<td>서버 컴포넌트</td>
<td>필수</td>
<td>이름 *</td>
<td>이름 *</td>
<td>Basic Streaming 지원</td>
</tr>
<tr>
<td>ISR(time-based)</td>
<td>이름 *</td>
<td>. .. . ? ?</td>
<td>이름 *</td>
<td>공유 캐시없이 작동 per-instance</td>
</tr>
<tr>
<td>ISR (주문형)</td>
<td>이름 *</td>
<td>. .. . ? ?</td>
<td>이름 *</td>
<td>꼬리표 전파는 다중 인스턴스를 위해 공유 캐시를 필요로 합니다 <a href="#/docs/app/guides/how-revalidation-works">↗ Tag propagation</a></td>
</tr>
<tr>
<td>Partial Prerendering</td>
<td>필수</td>
<td>. .. . ? ?</td>
<td>선택 사항</td>
<td><a href="#/docs/app/guides/ppr-platform-guide">PPR 플랫폼 가이드</a></td>
</tr>
<tr>
<td>캐시 컴포넌트 (<code>use cache</code>)</td>
<td>필수</td>
<td>. .. . ? ?</td>
<td>이름 *</td>
<td>공유 캐시는 cross-instance 일관성을 가능하게 합니다.</td>
</tr>
<tr>
<td>프록시 / Middleware</td>
<td>이름 *</td>
<td>이름 *</td>
<td>이름 *</td>
<td>가장자리 또는 기원에서 실행</td>
</tr>
<tr>
<td>Server Actions</td>
<td>필수</td>
<td>이름 *</td>
<td>이름 *</td>
<td>스트리밍 응답을 가진 POST 요청</td>
</tr>
<tr>
<td><code>after()</code></td>
<td>이름 *</td>
<td>이름 *</td>
<td>이름 *</td>
<td>은밀한 폐쇄 지원 <a href="#/docs/app/guides/self-hosting#after">↗ graceful shutdown</a></td>
</tr>
</tbody></table>
<p>chunked transfer Encrypt 또는 HTTP/2 스트리밍을 지원해야 하며 클라이언트에게 전송하기 전에 응답을 버퍼하지 않아야 합니다.</p>
<p>Shared Cache 권장은 공유 캐시 백엔드에서 여러 서버 인스턴스를 의미한다. ISR 및 서버 응답 캐싱을 위해, <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">cacheHandler</a>를 사용하십시오. <code>'use cache'</code> 항목에 대해 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>을 사용합니다. 공유 캐시가 없다면, 각 인스턴스는 독립적으로 캐시를 유지한다. - 각 인스턴스에서 여전히 작동하지만, 재검증 이벤트는 예를 들어 propagate가 없습니다.</p>
<h2 id="cdn-infrastructure-compatibility">CDN 인프라 호환성</h2>
<p>각 주요 CDN에 대한 다음 표지도 인프라 primitives. 이들은 사용할 수 있는 건물 블록, 통합 완료 하지:</p>
<table>
<thead>
<tr>
<th>CDN</th>
<th>Edge Compute</th>
<th>Key-Value / 태그</th>
<th>Blob Storage</th>
<th>PPR Resuming</th>
</tr>
</thead>
<tbody><tr>
<td>Cloudflare</td>
<td>노동자</td>
<td>KV</td>
<td>R2</td>
<td>예 (작업자)</td>
</tr>
<tr>
<td>Akamai</td>
<td>EdgeWorkers</td>
<td>EdgeKV</td>
<td>Object Storage</td>
<td>예 (작업자)</td>
</tr>
<tr>
<td>Amazon CloudFront</td>
<td>Lambda@Edge</td>
<td>KeyValueStore</td>
<td>S3</td>
<td>예 (라바다)</td>
</tr>
<tr>
<td>빠르게</td>
<td>Compute</td>
<td>KV Store</td>
<td>Object Storage</td>
<td>예 (WASM)</td>
</tr>
<tr>
<td>Azure</td>
<td>함수</td>
<td>관리 Redis</td>
<td>Blob Storage</td>
<td>예 (서버)</td>
</tr>
<tr>
<td>Google Cloud</td>
<td>Cloud Run</td>
<td>다양한 KV</td>
<td>Cloud Storage</td>
<td>예 (서버)</td>
</tr>
</tbody></table>
<p>이 블록을 사용할 수 있습니다, 통합 완료하지. 대부분의 커뮤니티 어댑터는 오늘 Edge KV 또는 PPR 재suming과 같은 CDN-specific primitives를 레버리지 않고 Docker 컨테이너 또는 Node.js 서버로 Next.js를 <a href="#/docs/app/getting-started/deploying#adapters">배포</a>합니다. 현재 어댑터 목록의 배포 페이지를 참조하십시오. CDN-specific 캐싱 고려 사항 (사용자 정의 헤더에 <code>Vary</code>과 알려진 제한 포함), CDN 캐싱을 참조하십시오. <a href="#/docs/app/guides/cdn-caching">↗ CDN Caching</a></p>
<h2 id="adapters">어댑터</h2>
<p>Next.js는 플랫폼이 차세대 애플리케이션이 인프라를 구축하고 배포하는 방법을 사용자 정의하도록 하는 <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a>를 제공합니다. 어댑터는 빌드 시간에서 실행하고 표준 Next.js 빌드에서 플랫폼 별 출력을 생성합니다. 누구나 사용할 수 있는 특별한 액세스가 필요없는 public API를 사용하여 어댑터를 구축할 수 있습니다.</p>
<p>어댑터 API plus Next.js 캐싱 인터페이스는 완전한 플랫폼 통합 표면을 형성합니다. 어댑터는 빌드 시간 출력을 처리하며 <code>cacheHandler</code> 및 <code>cacheHandlers</code> 커버가 다른 런타임 캐싱 경로가 있습니다. <code>cacheHandler</code> (singular)는 ISR, 경로 핸들러, 패치 <code>fetch</code>/<code>unstable_cache</code> 및 이미지 최적화와 같은 서버 캐시 경로를 포함합니다. <code>cacheHandlers</code> (plural)는 <code>'use cache'</code> 지시를 역행시킵니다.</p>
<h3 id="verified-adapters">검증된 어댑터</h3>
<p>확인된 접합기는 2개의 요구에 응하는 것:</p>
<ol>
<li>오픈 소스. 어댑터 소스 코드는 공개적으로 사용할 수 있도록 커뮤니티와 Next.js 팀은 검사, 기여, 그것을 확인 할 수 있습니다.</li>
<li>호환성 테스트 스위트를 실행합니다. 플랫폼은 어댑터에 대한 전체 Next.js 호환성 테스트 스위트를 실행하는 방법을 제공합니다. 이것은 진행중인 작업과 간격이 남아있는 가시성을 제공합니다. <a href="#/docs/app/api-reference/adapters/testing-adapters">↗ Next.js compatibility test suite</a></li>
</ol>
<p>인증된 어댑터는 Next.js GitHub 조직에서 호스팅되며, Next.js 문서에서 지원된 배포 대상으로 나열되어 있으며, 해당 플랫폼 팀에 의해 유지됩니다. 개인 프레임워크 후크 또는 통합 경로가 없습니다. Vercel의 어댑터는 다른 어댑터와 동일한 공개 API를 사용합니다. <a href="https://github.com/nextjs">↗ Next.js GitHub organization</a></p>
<p>검증된 어댑터 및 플랫폼은 <a href="https://nextjs.org/ecosystem-working-group">Ecosystem Working Group</a>을 통해 검증된 상태를 통해 다음을 수행합니다.</p>
<ul>
<li>조정 테스트. 주요 출시 전에, 우리는 플랫폼 팀과 협력하여 호환성 테스트 스위트 및 표면 문제를 일찍 실행합니다.</li>
<li>초기 액세스. 어댑터 저자는 RFC 및 릴리스 후보자 중 API 변경에 초기 액세스를받습니다.</li>
<li>직접 지원. 접합기 계약이 updating를 필요로 할 때, 우리는 접합기 팀과 직접 일합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>플랫폼은 동일한 공개 API 및 테스트 스위트에 닫히는 소스 어댑터를 구축 할 수 있습니다. 그러나, 닫히는 소스 어댑터는 확인되지 않습니다. Next.js 팀은 검사 할 수없는 것을 확인할 수 없기 때문에.</p>
</blockquote>
<h2 id="a-note-on-infrastructure-requirements">인프라 요구 사항에 대한 참고</h2>
<p>Next.js의 렌더링 모델은 경로를 수준보다는 컴포넌트 수준에서 정적 / 동적 경계를 배치합니다. Finer-grained boundaries는 호스팅 플랫폼에 대한 광범위한 요구 사항에 대한 개발자들에게 더 많은 유연성을 제공합니다. 이 거래 오프는 정의입니다: 이 페이지의 인프라 요구 사항은 렌더링 모델이 제공하는 것 때문에 존재합니다. <a href="#/docs/app/guides/rendering-philosophy">↗ rendering model</a></p>
<p>관련 가이드 및 참고.</p>
<ul>
<li>렌더링 철학 : Next.js가 컴포넌트 수준에서 스펙트럼으로 정적 및 동적 렌더링을 어떻게 대우하고,이 배포를 의미하는지 알아보십시오. <a href="#/docs/app/guides/rendering-philosophy">↗ Rendering Philosophy</a></li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a> : Node.js 서버, Docker 이미지 또는 정적 HTML 파일 (정적 내보내기)의 Next.js 애플리케이션을 자체 호스팅하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/getting-started/deploying">배포</a> — Next.js 애플리케이션을 배포합니다.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/adapterPath">adapterPath</a>: Next.js에 대한 사용자 정의 어댑터를 구성하여 빌드 프로세스에 훅합니다.</li>
</ul>
`,
  en: `<p>Next.js <a href="#/docs/app/guides/rendering-philosophy">treats static and dynamic content as a spectrum</a> at the component level. Different features in this model require different platform capabilities. This page helps you understand what your platform needs to support and how to configure your deployment.</p>
<h2 id="minimum-requirements">Minimum Requirements</h2>
<p>To run Next.js, your platform needs <strong>a Node.js server</strong>. That's it.</p>
<p>A single <code>next start</code> process handles every Next.js feature correctly: Server Components, ISR, PPR, Cache Components, Server Actions, Proxy, and <code>after()</code>. Streaming support is needed for features like PPR and Server Components to deliver content progressively (without it, responses are buffered and sent as a whole, which still works but loses the streaming performance benefit). Additional infrastructure (CDN caching, edge compute, shared cache) primarily improves performance and multi-instance consistency. In multi-instance deployments, shared cache and tag coordination reduce stale divergence between instances. The only additional dependency is the <code>sharp</code> package, which is required for <a href="#/docs/app/api-reference/components/image">Image Optimization</a>.</p>
<h2 id="functional-fidelity-vs-performance-fidelity">Functional Fidelity vs. Performance Fidelity</h2>
<p>When evaluating platform support for Next.js, it helps to distinguish between two levels:</p>
<p><strong>Functional fidelity</strong> means every Next.js feature works correctly. The <a href="#/docs/app/api-reference/adapters/testing-adapters">adapter test suite</a> is the contract: if a platform's adapter passes the tests, it supports Next.js. This is binary: it passes or it doesn't.</p>
<p><strong>Performance fidelity</strong> means features achieve their optimal performance characteristics. Examples include PPR's static shell served at CDN latency rather than origin latency, or ISR serving stale content instantly with sub-second revalidation propagation. Performance fidelity is a spectrum that every platform will achieve differently based on their architecture.</p>
<p>A platform that achieves functional fidelity is a fully supported deployment target for Next.js. Performance fidelity is how platforms differentiate, and it improves incrementally over time.</p>
<p>Use the feature matrix below through this lens: "Streaming Required" and "Shared Cache Recommended" describe what is needed for functional fidelity. "Edge Stitching" is a performance fidelity optimization.</p>
<h2 id="feature-support-matrix">Feature Support Matrix</h2>
<p>Different features require different infrastructure capabilities. The "Edge Stitching" column is a <strong>performance optimization</strong>, not a correctness requirement. All features work correctly from a single origin server.</p>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Streaming</th>
<th>Shared Cache</th>
<th>Edge Stitching</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td>Server Components</td>
<td>Required</td>
<td>No</td>
<td>No</td>
<td>Basic streaming support</td>
</tr>
<tr>
<td>ISR (time-based)</td>
<td>No</td>
<td>Recommended</td>
<td>No</td>
<td>Works per-instance without shared cache</td>
</tr>
<tr>
<td>ISR (on-demand)</td>
<td>No</td>
<td>Recommended</td>
<td>No</td>
<td><a href="#/docs/app/guides/how-revalidation-works">Tag propagation</a> needs shared cache for multi-instance</td>
</tr>
<tr>
<td>Partial Prerendering</td>
<td>Required</td>
<td>Recommended</td>
<td>Optional</td>
<td><a href="#/docs/app/guides/ppr-platform-guide">See PPR Platform Guide</a></td>
</tr>
<tr>
<td>Cache Components (<code>use cache</code>)</td>
<td>Required</td>
<td>Recommended</td>
<td>No</td>
<td>Shared cache enables cross-instance consistency</td>
</tr>
<tr>
<td>Proxy / Middleware</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>Runs at edge or origin</td>
</tr>
<tr>
<td>Server Actions</td>
<td>Required</td>
<td>No</td>
<td>No</td>
<td>POST requests with streaming response</td>
</tr>
<tr>
<td><code>after()</code></td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>Requires <a href="#/docs/app/guides/self-hosting#after">graceful shutdown</a> support</td>
</tr>
</tbody></table>
<p><strong>Streaming Required</strong> means the platform must support chunked transfer encoding or HTTP/2 streaming and must not buffer the response before sending it to the client.</p>
<p><strong>Shared Cache Recommended</strong> means multiple server instances benefit from shared cache backends to coordinate. For ISR and server response caching, use <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath"><code>cacheHandler</code></a>. For <code>'use cache'</code> entries, use <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a>. Without shared cache, each instance maintains its own cache independently — features still work correctly on each instance, but revalidation events don't propagate across instances.</p>
<h2 id="cdn-infrastructure-compatibility">CDN Infrastructure Compatibility</h2>
<p>The following table maps infrastructure primitives for each major CDN. These are available building blocks, not finished integrations:</p>
<table>
<thead>
<tr>
<th>CDN</th>
<th>Edge Compute</th>
<th>Key-Value / Tags</th>
<th>Blob Storage</th>
<th>PPR Resuming</th>
</tr>
</thead>
<tbody><tr>
<td>Cloudflare</td>
<td>Workers</td>
<td>KV</td>
<td>R2</td>
<td>Yes (worker)</td>
</tr>
<tr>
<td>Akamai</td>
<td>EdgeWorkers</td>
<td>EdgeKV</td>
<td>Object Storage</td>
<td>Yes (worker)</td>
</tr>
<tr>
<td>Amazon CloudFront</td>
<td>Lambda@Edge</td>
<td>KeyValueStore</td>
<td>S3</td>
<td>Yes (Lambda)</td>
</tr>
<tr>
<td>Fastly</td>
<td>Compute</td>
<td>KV Store</td>
<td>Object Storage</td>
<td>Yes (WASM)</td>
</tr>
<tr>
<td>Azure</td>
<td>Functions</td>
<td>Managed Redis</td>
<td>Blob Storage</td>
<td>Yes (server)</td>
</tr>
<tr>
<td>Google Cloud</td>
<td>Cloud Run</td>
<td>Various KV</td>
<td>Cloud Storage</td>
<td>Yes (server)</td>
</tr>
</tbody></table>
<p>These are available building blocks, not finished integrations. Most community adapters today deploy Next.js as a Docker container or Node.js server without leveraging CDN-specific primitives like edge KV or PPR resuming. See the <a href="#/docs/app/getting-started/deploying#adapters">Deploying</a> page for the current list of adapters. For CDN-specific caching considerations (including known limitations with <code>Vary</code> on custom headers), see <a href="#/docs/app/guides/cdn-caching">CDN Caching</a>.</p>
<h2 id="adapters">Adapters</h2>
<p>Next.js provides a <a href="#/docs/app/api-reference/config/next-config-js/adapterPath">Deployment Adapter API</a> that lets platforms customize how Next.js applications are built and deployed for their infrastructure. Adapters run at build time and produce platform-specific output from the standard Next.js build. Anyone can build an adapter using the public API with no special access required.</p>
<p>The adapter API plus Next.js caching interfaces form the complete platform integration surface. The adapter handles build-time output, while <code>cacheHandler</code> and <code>cacheHandlers</code> cover different runtime caching paths. <code>cacheHandler</code> (singular) covers server cache paths like ISR, route handlers, patched <code>fetch</code>/<code>unstable_cache</code>, and image optimization. <code>cacheHandlers</code> (plural) configures <code>'use cache'</code> directive backends.</p>
<h3 id="verified-adapters">Verified Adapters</h3>
<p>A <strong>verified adapter</strong> is one that meets two requirements:</p>
<ol>
<li><strong>Open source.</strong> The adapter source code is publicly available so the community and the Next.js team can inspect, contribute to, and verify it.</li>
<li><strong>Runs the compatibility test suite.</strong> The platform provides a way to run the full <a href="#/docs/app/api-reference/adapters/testing-adapters">Next.js compatibility test suite</a> against their adapter. This gives visibility into which features work, which are in progress, and where gaps remain.</li>
</ol>
<p>Verified adapters are hosted under the <a href="https://github.com/nextjs">Next.js GitHub organization</a>, listed as supported deployment targets in the Next.js documentation, and maintained by their respective platform teams. There are no private framework hooks or integration paths: Vercel's adapter uses the same public API as every other adapter.</p>
<p>For verified adapters and platforms working toward verified status through the <a href="https://nextjs.org/ecosystem-working-group">Ecosystem Working Group</a>, the Next.js team commits to:</p>
<ul>
<li><strong>Coordinated testing.</strong> Before major releases, we work with platform teams to run the compatibility test suite and surface issues early.</li>
<li><strong>Early access.</strong> Adapter authors receive early access to API changes during RFCs and release candidates.</li>
<li><strong>Direct support.</strong> When the adapter contract needs updating, we work directly with adapter teams.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Platforms can build closed-source adapters on the same public API and test suite. However, closed-source adapters will not be listed as verified, since the Next.js team cannot verify what it cannot inspect.</p>
</blockquote>
<h2 id="a-note-on-infrastructure-requirements">A Note on Infrastructure Requirements</h2>
<p>Next.js's <a href="#/docs/app/guides/rendering-philosophy">rendering model</a> places the static/dynamic boundary at the component level rather than the route level. Finer-grained boundaries provide more flexibility for developers at the cost of broader requirements for hosting platforms. This is a deliberate trade-off: the infrastructure requirements on this page exist because of what the rendering model delivers.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/guides/rendering-philosophy">Rendering Philosophy</a>: Learn how Next.js treats static and dynamic rendering as a spectrum at the component level, and what this means for deployment.</li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a>: Learn how to self-host your Next.js application on a Node.js server, Docker image, or static HTML files (static exports).</li>
<li><a href="#/docs/app/getting-started/deploying">Deploying</a>: Learn how to deploy your Next.js application.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/adapterPath">adapterPath</a>: Configure a custom adapter for Next.js to hook into the build process.</li>
</ul>
`
})
