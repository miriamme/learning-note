registerDocument("/docs/app/guides/rendering-philosophy", {
  ko: `<h2 id="static-and-dynamic-as-a-spectrum">Spectrum과 Dynamic</h2>
<p>대부분의 웹 프레임워크는 static과 동적 사이의 행을 그릴 수 있습니다. 페이지는 요청 시간에 빌드 시간 또는 서버 렌더링에 사전 렌더링됩니다. 이 모델은 쉽게 이해하고 간단하게 배치 할 수 있습니다. CDN에 정적 파일을 업로드하고 서버의 동적 경로가 표시됩니다.</p>
<p>Next.js는 다른 접근 방식을 취합니다. 정적과 동적 사이의 경계는 컴포넌트 수준에 있으며, 경로 수준이 아닙니다. 단일 페이지는 즉시로드하고 동적 섹션을 해결하는 정적 쉘을 가질 수 있습니다. 캐시된 기능은 동적 경로 안에 살 수 있습니다. 정적 페이지는 redeploy 없이 업데이트될 수 있습니다.</p>
<p>이것은 Partial Prerendering, <a href="#/docs/app/getting-started/caching">Cache Components</a> (<code>use cache</code>) 및 주문형 재발효가 가능합니다. 그들은 증가하지 않는 기능: 그들은 정적을 대우하고 이진 선택 보다는 스펙트럼으로 동적인 연출 모형을 대표합니다. <a href="#/docs/app/api-reference/functions/revalidateTag">↗ on-demand revalidation</a></p>
<h2 id="what-this-enables">이 사용 가능한 것</h2>
<p>이 모델의 이점 개발자와 콘크리트 방법의 사용자:</p>
<ul>
<li>빠른 감지로드 시간. 정적 쉘은 즉시 동적 콘텐츠 스트림을 렌더링합니다. 사용자는 전체 페이지를 렌더링하는 동안 대기의 유용한 콘텐츠를 즉시 볼 수 있습니다.</li>
<li>잉카 잉카 개발자는 멈춤과 재검증을 갖추는 경로를 정적 또는 동적인지 빌드 시간에 멈춰도 멈춤을 낼 수 있습니다. 어떤 페이지는 수요에 재검증될 수 있고, 어떤 기능은 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>로 캐시될 수 있습니다.</li>
<li>Granular 캐싱. <a href="#/docs/app/api-reference/directives/use-cache">use cache</a>과 함께 함수를 캐시, 경로가 아닙니다. 태그를 다시 유효하지, 배포하지 않습니다. 이것은 비싼 데이터베이스 쿼리가 페이지의 나머지의 독립적으로 캐시 될 수 있음을 의미합니다. <a href="#/docs/app/api-reference/functions/revalidateTag">↗ tag</a></li>
</ul>
<h2 id="the-trade-off">Trade-Off</h2>
<p>웹 프레임워크는 정적 및 동적 컨텐츠 사이의 경계를 배치하는 데 다릅니다. 각 접근 방식은 개발자 유연성과 인프라 복잡성 사이의 다른 거래 오프를 만듭니다.</p>
<h3 id="build-time-prerendering">Build-time prerendering</h3>
<p>모든 페이지는 빌드 시간에 생성됩니다. 출력은 0개의 런타임 인프라를 갖춘 CDN 또는 파일 서버에서 제공될 수 있는 정적 파일입니다. 동적 콘텐츠, 어떤 경우, 페이지로드 후 클라이언트 측 fetching을 필요로. 이것은 가장 간단한 모델이지만, 모든 콘텐츠 변경은 재건 및 redeploy가 필요합니다.</p>
<h3 id="route-level-boundaries">Route-level 경계</h3>
<p>각 경로은 정적 또는 동적인지 선택한다. 정적 경로는 빌드 시간에 미리 렌더링되며 동적 경로는 요청당 서버 렌더링됩니다. 인프라는 깨끗하게 분할합니다 : 정적 파일은 CDN로 이동, 동적 경로는 서버에 이동합니다. 이것은 대략 이유에 대해 곧이지만 선택은 경로 당 모든 또는 노팅입니다. 1개의 역동적 요소 (사용자 인사, 실시간 가격)를 가진 주로 정체되는 페이지는 짐 후에 클라이언트에 성분이 완전히 동적인 또는 fetch이어야 합니다.</p>
<h3 id="component-level-boundaries">컴포넌트 수준 경계</h3>
<p>다음은 next.js가 걸립니다. 단 하나 스트리밍 응답 내에서 정적 및 동적 콘텐츠 coexist. 페이지는 즉시로드 할 수 있는 정적 쉘을 가질 수 있습니다, 독립적으로 재검증 기능, 그리고 그것이 해결으로 스트림 동적 섹션, 개발자가 분리 된 경로 또는 클라이언트 측 fetches에 아무것도 분할하지 않고 모든.</p>
<p>거래 오프는 인프라 복잡성입니다. 애플리케이션 코드에서 복잡성을 잘 표현하는 고급 렌더링. 이 선택 때문에 아래 기술 된 인프라 요구 사항.</p>
<h2 id="infrastructure-implications">인프라의 영향</h2>
<p>컴포넌트 레벨 렌더링 모델은 다음을 호스팅하는 플랫폼을위한 직접적인 implications가 있습니다. JS 애플리케이션 :</p>
<ul>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>은 정적 및 동적 콘텐츠가 단일 응답에서 제공됩니다. 서버는 초기 콘텐츠를 먼저 보내고, 동적 부분을 해결합니다. 자세한 내용은 스트리밍을 참조하십시오.</li>
<li>캐시 조정은 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag()</a> 또는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath()</a>를 통해 요구 사항에 부과 될 수 있기 때문에 여러 인스턴스를 실행할 때 필요합니다. 아키텍처에 대한 재검증이 어떻게 작동합니까? <a href="#/docs/app/guides/how-revalidation-works">↗ How Revalidation Works</a></li>
<li>Cache 일관성은 HTML 응답과 RSC 페이로드 (고객의 네비게이션에 사용되는 직렬화된 React Server Components data)를 모두 재생하기 때문에 문제입니다. 이 동기화를 얻으면, 사용자는 탐색 중에 일관성있는 데이터를 볼 수 있습니다. 의향적 요구 사항에 대한 재발견이 어떻게 작동했는지 알아보십시오. <a href="#/docs/app/guides/how-revalidation-works">↗ How Revalidation Works</a></li>
<li>CDN 대기권의 PPR 쉘 배송은 정적 쉘을 별도로 저장하고 동적 렌더링을 다시 시작할 수 있습니다. 구현 세부 사항에 대한 PPR 플랫폼 가이드를 참조하십시오. <a href="#/docs/app/guides/ppr-platform-guide">↗ PPR Platform Guide</a></li>
</ul>
<p>이러한 인프라 요구 사항의 각각은 직접 기능에 대한지도를 제공합니다. 스트리밍은 진보적 인 납품, 캐시 조정을 가능하게합니다. 예를 들어 캐시 일관성은 HTML과 RSC 정렬을 유지하고 PPR-at-edge는 종종 여분의 쉘 / 이력서 통합을 요구합니다.</p>
<h2 id="portability-and-fidelity">Portability 및 Fidelity</h2>
<p>Next.js는 Node.js 서버 프로세스로 실행되며, 단일 프로세스는 모든 기능을 올바르게 처리합니다. 스트리밍 지원은 서버 컴포넌트와 PPR의 진보적 인 납품을 가능하게합니다. 그것 없이, 응답은 버퍼링되지만 여전히 작동을 특징으로합니다. 추가 인프라 투자 (CDN 캐싱, 가장자리 보상, 공유 캐시) 성능 향상 및 멀티 인센티브 배포에서 일관성 간격을 감소.</p>
<p>이 콘크리트를 만들기 위해, 우리는 플랫폼 지원의 2가지 유형 사이 구별합니다:</p>
<p>Functional fidelity는 모든 Next.js 기능을 플랫폼에서 올바르게 작동합니다. 어댑터 테스트 스위트는 계약입니다 : 플랫폼의 어댑터가 테스트를 통과하면 전체 기능적 무도가 있습니다. 이것은 바이너리: 그것은 패스 또는 그것은 하지 않습니다. 테스트 스위트는 플랫폼 파트너로부터 기여를 위해 열려 공정하고 완료됩니다. <a href="#/docs/app/api-reference/adapters/testing-adapters">↗ adapter test suite</a></p>
<p>성능의 불평은 기능으로 최적의 성능 특성을 달성합니다. 예를 들어, PPR의 정적 쉘은 기원 후속보다 CDN 대기권에서 제공되거나 ISR 서빙 stale 콘텐츠는 즉시 하위 초 전파로 배경에서 재활성화됩니다. 성능의 불평은 스펙트럼입니다. 모든 플랫폼은 아키텍처를 기반으로 다른 수준을 달성하고 플랫폼은 시간이 지남에 따라 개선됩니다.</p>
<p>기능적 묵성을 달성하는 플랫폼은 Next.js의 완전 지원 배포 대상입니다. 성능 묵은 플랫폼 차별화가 얼마나 많습니다. 전체 기능 호환성 매트릭스를 위해 플랫폼에 배포하십시오. <a href="#/docs/app/guides/deploying-to-platforms">↗ Deploying to Platforms</a></p>
<h2 id="cdn-feature-compatibility">CDN 기능 호환성</h2>
<p>많은 CDN은 더 깊은 Next.js 통합 (지구 컴퓨팅, 키 가치 저장, blob 저장)에 대한 유용한 원시가 있지만, 최종 PPR 이력서 지원은 여전히 신중하고 맞춤 플랫폼 작업을 필요로 할 수 있습니다. 대부분의 커뮤니티 어댑터는 오늘 다음을 <a href="#/docs/app/getting-started/deploying#adapters">배포</a>합니다.js 이 CDN-specific primitives를 레버리지 않고 Node.js 서버. 현재 어댑터 목록의 배포 페이지를 참조하십시오.</p>
<p>전체 CDN 호환성 테이블 및 CDN 캐싱 동작 세부 사항에 대한 플랫폼에 배포하십시오. <a href="#/docs/app/guides/deploying-to-platforms#cdn-infrastructure-compatibility">↗ Deploying to Platforms</a> <a href="#/docs/app/guides/cdn-caching">↗ CDN Caching</a></p>
<p>이 페이지에 논의된 기능에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>: 다음에 스트리밍이 어떻게 작동하나요?js와 그 데이터를 프로그레시브로 프로그레시브로 렌더링하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a> : Node.js 서버, Docker 이미지 또는 정적 HTML 파일 (정적 내보내기)의 Next.js 애플리케이션을 자체 호스팅하는 방법을 알아보세요.</li>
<li>Platforms에 배포: Next.js 기능이 특정 플랫폼 기능을 필요로 하는지 이해하고 올바른 배포 대상을 선택하는 방법. <a href="#/docs/app/guides/deploying-to-platforms">↗ Deploying to Platforms</a></li>
</ul>
`,
  en: `<h2 id="static-and-dynamic-as-a-spectrum">Static and Dynamic as a Spectrum</h2>
<p>Most web frameworks draw a hard line between static and dynamic at the route level. A page is either prerendered at build time or server-rendered at request time. This model is simple to understand and simple to deploy: you upload static files to a CDN and point dynamic routes at a server.</p>
<p>Next.js takes a different approach: <strong>the boundary between static and dynamic is at the component level, not the route level.</strong> A single page can have a static shell that loads instantly and dynamic sections that stream in as they resolve. A cached function can live inside a dynamic route. A static page can be updated without a redeploy.</p>
<p>This is what Partial Prerendering, <a href="#/docs/app/getting-started/caching">Cache Components</a> (<code>use cache</code>), and <a href="#/docs/app/api-reference/functions/revalidateTag">on-demand revalidation</a> enable. They are not incremental features: they represent a rendering model that treats static and dynamic as a spectrum rather than a binary choice.</p>
<h2 id="what-this-enables">What This Enables</h2>
<p>This model benefits developers and users in concrete ways:</p>
<ul>
<li><strong>Faster perceived load times.</strong> The static shell renders immediately while dynamic content streams in. Users see useful content right away instead of waiting for the entire page to render.</li>
<li><strong>Incremental caching.</strong> Developers can add caching and revalidation incrementally, without deciding upfront at build time whether a route is static or dynamic. Any page can be revalidated on demand, and any function can be cached with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>.</li>
<li><strong>Granular caching.</strong> Cache a function with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a>, not a route. Revalidate a <a href="#/docs/app/api-reference/functions/revalidateTag">tag</a>, not a deployment. This means an expensive database query can be cached independently of the rest of the page.</li>
</ul>
<h2 id="the-trade-off">The Trade-Off</h2>
<p>Web frameworks differ in where they place the boundary between static and dynamic content. Each approach makes a different trade-off between developer flexibility and infrastructure complexity.</p>
<h3 id="build-time-prerendering">Build-time prerendering</h3>
<p>Every page is generated at build time. The output is static files that can be served from any CDN or file server with zero runtime infrastructure. Dynamic content, if any, requires client-side fetching after the page loads. This is the simplest model to deploy, but every content change requires a rebuild and redeploy.</p>
<h3 id="route-level-boundaries">Route-level boundaries</h3>
<p>Each route chooses whether it is static or dynamic. Static routes are prerendered at build time, dynamic routes are server-rendered per request. The infrastructure splits cleanly: static files go to a CDN, dynamic routes go to a server. This is straightforward to reason about but the choice is all-or-nothing per route. A mostly-static page with one dynamic element (a user greeting, a live price) must either be fully dynamic or fetch that element on the client after load.</p>
<h3 id="component-level-boundaries">Component-level boundaries</h3>
<p>This is the approach Next.js takes. Static and dynamic content coexist within a single streaming response. A page can have a static shell that loads instantly, a cached function that revalidates independently, and a dynamic section that streams in as it resolves, all without the developer splitting anything into separate routes or client-side fetches.</p>
<p>The trade-off is infrastructure complexity. A finer-grained rendering boundary transfers complexity from application code into the hosting platform. The infrastructure requirements described below exist because of this choice.</p>
<h2 id="infrastructure-implications">Infrastructure Implications</h2>
<p>The component-level rendering model has direct implications for platforms hosting Next.js applications:</p>
<ul>
<li><strong>Streaming</strong> is required because static and dynamic content are served in a single response. The server sends initial content first, then streams dynamic portions as they resolve. See <a href="#/docs/app/guides/streaming">Streaming</a> for details.</li>
<li><strong>Cache coordination</strong> is required when running multiple instances because any cached content can be invalidated on demand via <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag()</code></a> or <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath()</code></a>. See <a href="#/docs/app/guides/how-revalidation-works">How Revalidation Works</a> for the architecture.</li>
<li><strong>Cache consistency</strong> matters because revalidation regenerates both the HTML response and the RSC payload (the serialized React Server Components data used for client-side navigation). If these get out of sync, users may see inconsistent data during navigation. See <a href="#/docs/app/guides/how-revalidation-works">How Revalidation Works</a> for consistency requirements.</li>
<li><strong>PPR shell delivery at CDN latency</strong> can require additional platform integration to store the static shell separately and resume dynamic rendering correctly. See <a href="#/docs/app/guides/ppr-platform-guide">PPR Platform Guide</a> for implementation details.</li>
</ul>
<p>Each of these infrastructure requirements maps directly to a capability: streaming enables progressive delivery, cache coordination propagates invalidations across instances, cache consistency keeps HTML and RSC aligned, and PPR-at-edge often requires extra shell/resume integration.</p>
<h2 id="portability-and-fidelity">Portability and Fidelity</h2>
<p>Next.js runs as a Node.js server process, and a single process handles every feature correctly. Streaming support enables progressive delivery of Server Components and PPR; without it, responses are buffered but features still work. Additional infrastructure investments (CDN caching, edge compute, shared cache) improve performance and, in multi-instance deployments, reduce consistency gaps.</p>
<p>To make this concrete, we distinguish between two types of platform support:</p>
<p><strong>Functional fidelity</strong> means every Next.js feature works correctly on the platform. The <a href="#/docs/app/api-reference/adapters/testing-adapters">adapter test suite</a> is the contract: if a platform's adapter passes the tests, it has full functional fidelity. This is binary: it passes or it doesn't. The test suite is open to contributions from platform partners to ensure it is fair and complete.</p>
<p><strong>Performance fidelity</strong> means features achieve their optimal performance characteristics. For example, PPR's static shell served at CDN latency rather than origin latency, or ISR serving stale content instantly while revalidating in the background with sub-second propagation. Performance fidelity is a spectrum: every platform will achieve different levels based on their architecture, and platforms will improve over time.</p>
<p>A platform that achieves functional fidelity is a fully supported deployment target for Next.js. Performance fidelity is how platforms differentiate. See <a href="#/docs/app/guides/deploying-to-platforms">Deploying to Platforms</a> for the full feature compatibility matrix.</p>
<h2 id="cdn-feature-compatibility">CDN Feature Compatibility</h2>
<p>Many CDNs have useful primitives for deeper Next.js integration (edge compute, key-value storage, blob storage), but end-to-end PPR resume support is still emerging and may require bespoke platform work. Most community adapters today deploy Next.js as a Node.js server without leveraging these CDN-specific primitives. See the <a href="#/docs/app/getting-started/deploying#adapters">Deploying</a> page for the current list of adapters.</p>
<p>See <a href="#/docs/app/guides/deploying-to-platforms#cdn-infrastructure-compatibility">Deploying to Platforms</a> for the full CDN compatibility table and <a href="#/docs/app/guides/cdn-caching">CDN Caching</a> for caching behavior details.</p>
<p>Learn more about the features discussed on this page.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a>: Learn how streaming works in Next.js and how to use it to progressively render UI as data becomes available.</li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a>: Learn how to self-host your Next.js application on a Node.js server, Docker image, or static HTML files (static exports).</li>
<li><a href="#/docs/app/guides/deploying-to-platforms">Deploying to Platforms</a>: Understand which Next.js features require specific platform capabilities and how to choose the right deployment target.</li>
</ul>
`
})
