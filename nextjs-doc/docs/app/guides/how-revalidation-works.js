registerDocument("/docs/app/guides/how-revalidation-works", {
  ko: `<p><a href="#/docs/app/getting-started/caching">캐싱</a> 페이지는 <code>use cache</code>, <code>cacheTag</code> 및 <code>cacheLife</code>를 사용하는 방법을 다룹니다. 이 페이지는 내부에서 재검증이 작동하는 방법을 설명합니다. 플랫폼 엔지니어 및 고급 사용자를 위해 사용자 정의 캐시 핸들러 또는 디버그 재검증 동작을 구현하는 시스템을 이해해야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ custom cache handlers</a></p>
<h2 id="the-revalidation-model">Revalidation Model</h2>
<p>Next.js의 대부분의 경로는 수요에 대한 재발견 될 수 있습니다. 이에는 App Router 경로과 Pages Router 경로이 포함되어 있으며, ISR/prerender 캐시 항목이 생성됩니다. 자동적으로 최적화된 페이지 라우터 경로(Pure static output)은 수요에 재검증되지 않습니다. redeploying 없이 캐시된 내용을 업데이트할 수 있는 기능은 Next.js의 렌더링 모델의 핵심 부분입니다. <a href="#/docs/app/guides/rendering-philosophy">↗ rendering model</a></p>
<p>유효성 두 가지 유형이 있습니다.</p>
<ul>
<li>Time-based revalidation은 stale-while-<code>revalidate</code> 패턴을 사용합니다. 캐시된 내용이 즉시 제공되며, 콘텐츠의 연령이 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a> 또는 <code>revalidate</code> 기간을 초과할 때 배경 재생이 트리거됩니다. 스테이플 콘텐츠는 신선한 컨텐츠가 준비되어 있을 때까지 계속 제공됩니다.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag()</a> 또는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath()</a>를 호출하여 캐시 된 콘텐츠를 명시적으로 유효성 재검증. 그 내용에 대한 다음 요청은 신선한 렌더링을 유발합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>res.revalidate()</code>과 <code>x-prerender-revalidate</code> 흐름을 위해 라우터 온-demand ISR APIs (예를 들어)는 여전히 지원되고 서버 캐시 핸들러 (<code>cacheHandler</code>,)를 사용합니다. <code>cacheHandlers</code> 옵션 (plural)은 <code>'use cache'</code> 지침입니다.</p>
</blockquote>
<h2 id="what-gets-revalidated">Revalidated를 얻는 것</h2>
<p>경로를 다시 유효하게 할 때, Next.js는 같은 React 컴포넌트 트리에서 HTML 응답과 RSC 페이로드 (React Server Components payload)를 모두 재생합니다. 둘 다 artifacts는 동일한 캐시 항목에 저장됩니다.</p>
<p>RSC 페이로드가 클라이언트 측 내비게이션에 사용됩니다 때문에이 일관성은 중요합니다. 브라우저 내비게이션 및 클라이언트 측 내비게이션은 동일한 내용을 보아야 합니다.</p>
<h3 id="what-happens-if-they-get-out-of-sync">동기화를 얻은 경우 어떻게 발생하는지</h3>
<p>플랫폼의 캐시가 하나의 렌더링과 다른 RSC 페이로드에서 HTML을 제공하면 클라이언트 측 탐색 중에 stale 또는 mis matching 콘텐츠를 볼 수 있습니다. 1차 완화는 HTML과 RSC 응답을 동일한 TTL 및 유효성 검사 정책과 함께 캐시하고, Next.js 세트가 <code>Vary</code> 헤더를 존중합니다. <a href="#/docs/app/guides/cdn-caching">CDN Caching</a>을 자세히 살펴보십시오. <a href="#/docs/app/guides/cdn-caching">↗ Vary header</a></p>
<p>별도의 하지만 관련 문제는 크로스 배포 skew: 롤링 배포 중, 클라이언트는 배포 A 서버 실행 배치 B에서 응답을받을 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>는 다음과 같이 mitigates: 클라이언트가 서버에서 다른 배포 ID를 감지하면 일관성있는 콘텐츠를 fetch하는 하드 탐색을 유발합니다.</p>
<h2 id="tag-system-architecture">Tag System Architecture</h2>
<p>Next.js는 캐시된 콘텐츠가 유효하지 않은 태그 기반 시스템을 사용합니다. 태그의 두 가지 유형이 있습니다.</p>
<h3 id="explicit-tags">Explicit 태그</h3>
<p>Explicit 태그는 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag()</a> 내부 <code>use cache</code> 기능, 또는 <code>next: { tags: [...] }</code> <code>fetch</code> 통화를 통해 개발자에 의해 설정됩니다. <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag('my-tag', 'max')</a>가 호출되면, 그 태그와 모든 캐시 항목이 유효하지 않습니다.</p>
<h3 id="soft-tags">Soft tags</h3>
<p>소프트 태그는 다음에 의해 자동으로 생성됩니다.js 경로 경로에 따라, <code>_N_T_</code>로 접어. 예를 들어, <code>/blog/hello</code>는 <code>_N_T_/layout</code>, <code>_N_T_/blog/layout</code>, <code>_N_T_/blog/hello/layout</code>, <code>_N_T_/blog/hello</code>과 같은 부드러운 태그를 생성합니다. 경로의 각 세그먼트는 레이아웃 태그를 얻고, 잎 경로 자체.</p>
<p>소프트 태그는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath()</a>을 사용하여 동일한 태그 기반 시스템을 통해 작동 할 수 있습니다. <code>revalidatePath('/blog/hello')</code>가 호출되면 경로의 잎 경로 태그와 조상 레이아웃 소프트 태그와 관련된 캐시 항목 (예 : <code>_N_T_/layout</code>, <code>_N_T_/blog/layout</code>, <code>_N_T_/blog/hello/layout</code> 및 <code>_N_T_/blog/hello</code>).</p>
<p>캐시 핸들러 API에서 소프트 태그는 <code>softTags</code> 매개 변수로 <code>get()</code> 메소드로 전달됩니다. 핸들러는 캐시 항목의 타임스탬프 후에도 소프트 태그가 유효하지 않은지 확인해야 합니다. <code>getExpiration()</code> 메소드는 모든 제공된 태그를 통해 가장 최근의 재발견을 반환하거나, <code>0</code>이 유효하지 않은 경우. 그것은 또한 소프트 태그가 대신 통과해야 신호에 <code>Infinity</code>를 반환 할 수 있습니다 () 그리고 거기에 만료에 대한 검사. 핸들러는 반환된 타임스탬프가 입력한 후, 입력한 번들을 새겨야 합니다. 전체적인 semantics에 대한 캐시 핸들러 API 참조를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">↗ cache handler API</a> <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#getexpiration">↗ cache handler API reference</a></p>
<h2 id="multi-instance-considerations">다중 인스턴스 고려</h2>
<p>load balancer 뒤에 여러 Next.js 인스턴스를 실행할 때, revalidation 이벤트는 기본적으로 로컬입니다. <code>revalidateTag()</code>을 인스턴스에 호출하면 그 인스턴스에서 캐시를 유효하게 합니다. 다른 인스턴스는 유효성에 대해 배울 때까지 stale 콘텐츠를 계속합니다.</p>
<p>캐시 핸들러 API는 분산 된 조정을위한 두 개의 후크를 제공합니다 :</p>
<ul>
<li><code>updateTags()</code>은 <code>revalidateTag()</code>가 호출될 때 호출됩니다. 핸들러는 저장을 공유하기 위해 잘못된 이벤트를 작성해야 합니다(예: Redis 또는 데이터베이스) 그래서 다른 인스턴스는 그것을 발견할 수 있습니다.</li>
<li><code>refreshTags()</code>은 주기적으로 호출되지만 항상 새로운 요청을 시작하기 전에. 핸들러는 최근 유효성 검사를 위해 공유 저장소를 확인하고 해당 로컬 태그 상태를 업데이트해야 합니다.</li>
</ul>
<p>구현 세부 사항 및 Redis 예제를 위해 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">Custom Cache Handlers</a>를 참조하십시오.</p>
<h2 id="implementation-patterns-for-platforms">플랫폼의 구현 패턴</h2>
<h3 id="single-instance">Single 인스턴스</h3>
<p>기본 파일 시스템 캐시는 자동으로 일관성을 처리합니다. 캐시는 로컬 파일 시스템에서 원자이며 태그 상태는 메모리에 유지됩니다. 추가 구성이 필요하지 않습니다.</p>
<h3 id="multi-instance-with-shared-cache">공유 캐시와 멀티 인스</h3>
<p>코디네이션 없이, 각 인스턴스는 각각 콘텐츠와 로컬 캐시만 사용하여 재검증을 처리합니다. 다른 사용자는 해당 인스턴스에 따라 다른 내용을 볼 수 있으며, 주문된 재부동산은 해당 호출을 받은 인스턴스에만 영향을 미칩니다.</p>
<p>이 창을 감소시키고 인스턴스를 통해 재검증을 보장:</p>
<ol>
<li>공유 서비스 (Redis, DynamoDB, 또는 간단한 HTTP API)에서 태그가 유효성 검사를 저장하십시오.</li>
<li><code>updateTags()</code>을 실행하여 공유 서비스로 작성합니다.</li>
<li><code>refreshTags()</code>을 실행하여 공유 서비스에서 읽습니다. 핸들러는 <code>refreshTags()</code>에서 오류를 잡아야 합니다. 만약 그 런치가 발생하면, 예외는 요청 실패로 나타낼 수 있습니다. 오류를 촉구하면 마지막으로 알려진 로컬 태그 상태와 계속할 수 있으며 연결이 복원 될 때까지 잠재적으로 stale 콘텐츠를 제공합니다.</li>
<li>저장 캐시 항목 (HTML + RSC 페이로드) 공유 저장소에. 원자는 잘못 배치 창을 더 감소하지만 정확에 필요하지 않습니다.</li>
</ol>
<h3 id="cdn-integration">CDN 통합</h3>
<p>CDN 캐시가 Next.js 응답이라면 <code>Vary</code> 헤더와 <code>Cache-Control</code> 지시어를 Next.js 세트에 대해 다루어야 합니다. HTML과 RSC 페이로드 응답을 다른 TTL과 별도로 구할 수 없습니다. 세부 사항에 대해 CDN 캐싱을 참조하십시오. <a href="#/docs/app/guides/cdn-caching">↗ CDN Caching</a></p>
<h2 id="graceful-degradation">Graceful Degradation</h2>
<p>재검증 시스템은 엄격한 일관성을 통해 가용성을 우선합니다. 콘텐츠는 항상 제공되며, 인프라 보증이 완전히 충족 될 수 없습니다.</p>
<ul>
<li>캐시 쓰기 실패: 응답은 여전히 쓰기가 비동기이기 때문에 사용자에게 제공됩니다. 캐시 항목은 손실되고, 다음 요청은 신선한 렌더링을 트리거합니다.</li>
<li>캐시는 실패를 읽었습니다: 당신의 핸들러는 내부 과실을 붙잡고 <code>undefined</code>를 돌려보내야 합니다 (문자 놓는 신호). 경로는 그런 다음 서버 렌더링 신선한. 던지기 오류는 캐시 놓기로 처리되지 않습니다. 렌더링 오류로 propagates되므로 항상 <code>undefined</code>을 반환하여 미스트를 신호합니다.</li>
<li>HTML/RSC 캐시 일관성: CDN 캐시 HTML과 RSC 응답 다른 TTL 또는 무효 타이밍, 사용자는 클라이언트 측 항법 도중 잘못된 내용을 볼 수 있습니다. <code>Vary</code> 헤더를 사용하여 이것을 피하십시오.</li>
<li>Cross-deployment skew: 롤링 배포 중에 <a href="#/docs/app/api-reference/config/next-config-js/deploymentId">deploymentId</a>을 구성하여 ID 변경이 일관성있는 콘텐츠를 fetch하는 하드 탐색을 트리거합니다.</li>
</ul>
<p>Cache 실패는 degraded 성과 (말 내용, 여분은), 부서지는 신청에서 유래합니다.</p>
<p>관련 가이드 및 참고.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration">ISR</a>: Incremental Static Regeneration를 사용하여 실행시에 정적 페이지를 생성하거나 업데이트하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Next.js에서 캐시 지시를 사용하는 사용자 정의 캐시 핸들러 구성.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
</ul>
`,
  en: `<p>The <a href="#/docs/app/getting-started/caching">Caching</a> page covers how to use <code>use cache</code>, <code>cacheTag</code>, and <code>cacheLife</code>. This page explains <strong>how revalidation works internally</strong>, for platform engineers and advanced users who need to understand the system to implement <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">custom cache handlers</a> or debug revalidation behavior.</p>
<h2 id="the-revalidation-model">The Revalidation Model</h2>
<p>Most routes in Next.js can be revalidated on demand. This includes App Router routes and Pages Router routes that produce ISR/prerender cache entries. Pages Router routes that are automatically statically optimized (pure static output) are not revalidated on demand. The ability to update cached content without redeploying is a core part of Next.js's <a href="#/docs/app/guides/rendering-philosophy">rendering model</a>.</p>
<p>There are two types of revalidation:</p>
<ul>
<li><strong>Time-based revalidation</strong> uses a stale-while-revalidate pattern. The cached content is served immediately, and a background regeneration is triggered when the content's age exceeds the <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a> or <code>revalidate</code> duration. The stale content continues to be served until the fresh content is ready.</li>
<li><strong>On-demand revalidation</strong> explicitly invalidates cached content by calling <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag()</code></a> or <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath()</code></a>. The next request to that content triggers a fresh render.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Pages Router on-demand ISR APIs (for example <code>res.revalidate()</code> and the <code>x-prerender-revalidate</code> flow) are still supported and use the server cache handler (<code>cacheHandler</code>, singular). The <code>cacheHandlers</code> option (plural) is for <code>'use cache'</code> directives.</p>
</blockquote>
<h2 id="what-gets-revalidated">What Gets Revalidated</h2>
<p>When a route is revalidated, Next.js regenerates <strong>both</strong> the HTML response and the RSC payload (React Server Components payload) from the same React component tree. Both artifacts are stored together in the same cache entry.</p>
<p>This consistency matters because the RSC payload is used for client-side navigations. Browser navigations and client-side navigations should hold the same content.</p>
<h3 id="what-happens-if-they-get-out-of-sync">What happens if they get out of sync</h3>
<p>If a platform's cache serves HTML from one render and an RSC payload from a different render, users may see stale or mismatched content during client-side navigation. The primary mitigation is to cache HTML and RSC responses together with the same TTL and invalidation policy, and to respect the <a href="#/docs/app/guides/cdn-caching"><code>Vary</code> header</a> that Next.js sets. See <a href="#/docs/app/guides/cdn-caching">CDN Caching</a> for details.</p>
<p>A separate but related problem is <strong>cross-deployment skew</strong>: during rolling deployments, a client built with deploy A may receive responses from a server running deploy B. <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> mitigates this: when the client detects a different deployment ID from the server, it triggers a hard navigation to fetch consistent content.</p>
<h2 id="tag-system-architecture">Tag System Architecture</h2>
<p>Next.js uses a tag-based system to track which cached content needs to be invalidated. There are two types of tags:</p>
<h3 id="explicit-tags">Explicit tags</h3>
<p>Explicit tags are set by the developer using <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag()</code></a> inside a <code>use cache</code> function, or via <code>next: { tags: [...] }</code> on a <code>fetch</code> call. When <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag('my-tag', 'max')</code></a> is called, all cache entries with that tag are invalidated.</p>
<h3 id="soft-tags">Soft tags</h3>
<p>Soft tags are automatically generated by Next.js based on the route path, prefixed with <code>_N_T_</code>. For example, the route <code>/blog/hello</code> generates soft tags like <code>_N_T_/layout</code>, <code>_N_T_/blog/layout</code>, <code>_N_T_/blog/hello/layout</code>, and <code>_N_T_/blog/hello</code>. Each segment in the path gets a layout tag, plus the leaf route itself.</p>
<p>Soft tags enable <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath()</code></a> to work through the same tag-based system. When <code>revalidatePath('/blog/hello')</code> is called, it invalidates cache entries associated with that path's leaf route tag and its ancestor layout soft tags (for example <code>_N_T_/layout</code>, <code>_N_T_/blog/layout</code>, <code>_N_T_/blog/hello/layout</code>, and <code>_N_T_/blog/hello</code>).</p>
<p>In the <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cache handler API</a>, soft tags are passed to the <code>get()</code> method as the <code>softTags</code> parameter. Your handler should check whether any soft tag has been invalidated after the cache entry's timestamp. The <code>getExpiration()</code> method returns the most recent revalidation timestamp across all provided tags, or <code>0</code> if none have been revalidated. It can also return <code>Infinity</code> to signal that the soft tags should instead be passed to <code>get()</code> and checked for expiration there. Your handler should treat an entry as stale if the returned timestamp is newer than the entry's own timestamp. See the <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#getexpiration">cache handler API reference</a> for the full semantics.</p>
<h2 id="multi-instance-considerations">Multi-Instance Considerations</h2>
<p>When running multiple Next.js instances behind a load balancer, revalidation events are local by default. Calling <code>revalidateTag()</code> on instance A only invalidates the cache on that instance. Other instances continue serving the stale content until they learn about the invalidation.</p>
<p>The cache handler API provides two hooks for distributed coordination:</p>
<ul>
<li><strong><code>updateTags()</code></strong> is called when <code>revalidateTag()</code> is invoked. Your handler should write the invalidation event to shared storage (for example, Redis or a database) so other instances can discover it.</li>
<li><strong><code>refreshTags()</code></strong> is called periodically, but always before starting a new request. Your handler should check shared storage for recent invalidation events and update its local tag state accordingly.</li>
</ul>
<p>For implementation details and a Redis example, see <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">Custom Cache Handlers</a>.</p>
<h2 id="implementation-patterns-for-platforms">Implementation Patterns for Platforms</h2>
<h3 id="single-instance">Single instance</h3>
<p>The default file-system cache handles consistency automatically. Cache writes are atomic on the local filesystem, and tag state is maintained in memory. No additional configuration is needed.</p>
<h3 id="multi-instance-with-shared-cache">Multi-instance with shared cache</h3>
<p>Without coordination, each instance independently serves content and handles revalidation using only its local cache. Different users may see different content depending on which instance serves their request, and on-demand revalidation only takes effect on the instance that received the call.</p>
<p>To reduce this window and ensure revalidation propagates across instances:</p>
<ol>
<li>Store tag invalidation timestamps in a shared service (Redis, DynamoDB, or a simple HTTP API).</li>
<li>Implement <code>updateTags()</code> to write to the shared service.</li>
<li>Implement <code>refreshTags()</code> to read from the shared service. Your handler must catch errors in <code>refreshTags()</code>: if it throws, the exception propagates as a request failure. Catching the error allows requests to continue with the last known local tag state, serving potentially stale content until connectivity is restored.</li>
<li>Store cache entries (HTML + RSC payload) in shared storage. Atomic writes reduce the mismatch window further but are not required for correctness.</li>
</ol>
<h3 id="cdn-integration">CDN integration</h3>
<p>If a CDN caches Next.js responses, it should respect the <code>Vary</code> header and the <code>Cache-Control</code> directives that Next.js sets. Do not cache HTML and RSC payload responses separately with different TTLs. See <a href="#/docs/app/guides/cdn-caching">CDN Caching</a> for details.</p>
<h2 id="graceful-degradation">Graceful Degradation</h2>
<p>The revalidation system prioritizes availability over strict consistency. Content is always served, even when infrastructure guarantees cannot be fully met:</p>
<ul>
<li><strong>Cache write failure</strong>: the response is still served to the user because writes are asynchronous. The cache entry is lost, and the next request triggers a fresh render.</li>
<li><strong>Cache read failure</strong>: your handler should catch internal errors and return <code>undefined</code> (the cache miss signal). The route is then server-rendered fresh. A thrown error is not treated as a cache miss; it propagates as a render error, so always return <code>undefined</code> to signal a miss.</li>
<li><strong>HTML/RSC cache inconsistency</strong>: if a CDN caches HTML and RSC responses with different TTLs or invalidation timing, users may see mismatched content during client-side navigation. Cache them together and respect the <code>Vary</code> header to avoid this.</li>
<li><strong>Cross-deployment skew</strong>: during rolling deployments, configure <a href="#/docs/app/api-reference/config/next-config-js/deploymentId"><code>deploymentId</code></a> so that a build ID change triggers a hard navigation to fetch consistent content.</li>
</ul>
<p>Cache failures result in degraded performance (stale content, extra renders), not broken applications.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/guides/incremental-static-regeneration">ISR</a>: Learn how to create or update static pages at runtime with Incremental Static Regeneration.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>: Configure custom cache handlers for use cache directives in Next.js.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
</ul>
`
})
