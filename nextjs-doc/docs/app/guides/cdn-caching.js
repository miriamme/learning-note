registerDocument("/docs/app/guides/cdn-caching", {
  ko: `<p>Next.js는 CDN이 가장자리에서 응답을 캐시 할 수 있도록 표준 <code>Cache-Control</code> 헤더를 설정합니다. 이 페이지는 CDN 캐싱이 도전적이고 사용자 정의 헤더 의존성을 제거하기위한 방향을 다루는 것을 포함합니다.</p>
<h2 id="what-works-today">오늘 어떤 작품</h2>
<h3 id="cache-control-headers">Cache-Control 헤더</h3>
<p>Next.js는 각 경로의 렌더링 전략을 기반으로 <code>Cache-Control</code> 헤더를 설정합니다.</p>
<ul>
<li>정적 페이지 (재무 없음): <code>s-maxage=31536000</code> (연간)</li>
<li>ISR 페이지 (시간 기반 재검증): <code>s-maxage={revalidate}, stale-while-revalidate={expire - revalidate}</code>. 기본 <code>expire</code>는 1 년이며 <code>stale-while-revalidate</code>는 기본적으로 응답 헤더에 포함되어 있습니다. <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 이것을 사용자 정의 할 수 있습니다.</li>
<li>동적 페이지 (캐싱 없음): <code>private, no-cache, no-store, max-age=0, must-revalidate</code></li>
</ul>
<p><code>s-maxage</code>과 <code>stale-while-revalidate</code>를 존중하는 CDN은 가장자리에 정적 및 ISR 페이지를 캐시 할 수 있습니다. 그러나 CDN-level 캐싱은 혼자서 주문된 재검증 (<a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag()</a> / <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath()</a>)을 지원하지 않습니다. 그 호출은 Next.js 서버 캐시를 유효하게하지만, CDN은 <code>s-maxage</code> TTL이 만료 될 때까지 캐시 된 복사를 계속합니다. CDN에 주문된 재부동산을 전파하려면, CDN의 재부동산 통화와 함께 트리거합니다. 일반적인 패턴은 다음과 같습니다. <code>revalidateTag()</code>/<code>revalidatePath()</code>를 호출하여 Next.js 서버 캐시를 유효성 검사하고 영향을받는 키에 대한 CDN 퍼지 API를 호출하십시오 (HTML과 RSC 변형 포함).</p>
<h3 id="static-assets">Static Asset</h3>
<p><code>/_next/static/</code>에서 제공하는 정적 자산 (JavaScript, CSS, 이미지, 글꼴)은 파일명에 있는 내용 hashes를 포함하고 1 년 <code>max-age</code> 및 <code>immutable</code> 지시가 있습니다: <code>public, max-age=31536000, immutable</code></p>
<p><a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">assetPrefix</a>을 사용하여 다른 도메인 또는 CDN 기원에서 정적 자산을 제공 할 수 있습니다.</p>
<h3 id="static-prefetches-ppr-enabled-routes">정적 프리퍼치 (PPR-enabled 경로)</h3>
<p>경로가 Partial Prerendering 활성화되고 <code>next-router-prefetch</code> 헤더는 설정 (정전 prefetch를 포함), 응답은 deterministic: 그것은 클라이언트의 라우터 상태에 관계없이 동일한 사전 렌더링 된 콘텐츠를 반환합니다. <code>next-router-state-tree</code> 헤더는 이러한 요청에 대해 파싱되지 않습니다. 따라서 응답에 영향을 미치지 않습니다.</p>
<p>PPR 호환 경로의 경우, CDN은 정적 prefetch 응답을 캐시 할 수 있습니다.</p>
<ol>
<li>캐시 키의 <code>_rsc</code> 검색 매개 변수를 포함 (HTML 응답에서 prefetch 변형을 구별).</li>
<li>응답에 <code>Cache-Control</code> 헤더 Next.js 세트를 다시합니다.</li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>PPR없이 경로의 경우 <code>next-router-state-tree</code> 헤더는 현재 라우터 상태를 통과하여 <code>vary</code> 캐시를 증가시키는 세그먼트를 결정하기 위해 사전 그림 요청 중에 읽습니다. Cache 컴포넌트이 활성화되면, 세그먼트 레벨 프리퍼치는 이미 pathname 기반 경로(예: <code>/page.segments/_tree.segment.rsc</code>), CDN을 사용해서 표준 패스명 기반 캐시 키로 이러한 캐시를 캐시할 수 있습니다.</p>
</blockquote>
<h2 id="where-cdn-caching-is-challenging">CDN Caching이 Challenging인지</h2>
<p>App Router 응답은 여러 사용자 지정 요청 헤더에 따라 다를 수 있습니다. Next.js는 CDN에 대한 응답에 <code>Vary</code> 헤더를 설정합니다.</p>
<ul>
<li><code>rsc</code> — 요청이 HTML 대신 React Server Components (RSC) 페이로드를 반환해야 하는지 여부</li>
<li><code>next-router-state-tree</code> - 동적 탐색 중 타겟 세그먼트 업데이트에 사용되는 클라이언트의 현재 라우터 상태</li>
<li><code>next-router-prefetch</code> - 이 예언 요청인지</li>
<li><code>next-router-segment-prefetch</code> - 특정 세그먼트가 prefetched</li>
<li><code>next-url</code> - 인터네트 경로만 사용, URL을 인터네트로 운반 <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">↗ interception routes</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a> (이전 Middleware)는 CDN 캐시 전에 실행되어야하므로 auth, redirects 및 rewrites에 대한 진실의 근원을 유지해야 합니다. CDN 뒤에 <code>proxy.js</code> 배치가 있다면 캐시 레이어를 <code>proxy.js</code> 결정에 따라 경로에 우회 캐싱 할 수 있습니다.</p>
</blockquote>
<p>많은 CDNs는 추가 구성 없이 <code>Vary</code>를 지원하지 않습니다. Next.js는 <code>_rsc</code> 검색 매개 변수를 사용합니다. 캐시 키로 작동하는 관련 요청 헤더 값의 해시가 다른 응답 변형을 보장하는 것은 다른 캐시 키를 얻습니다. 이 <code>Vary</code>을 무시하는 CDNs에서도 정확한 응답을 보장합니다.</p>
<h2 id="handling-headers-at-the-cdn">CDN에서 헤드를 처리</h2>
<h3 id="what-you-can-safely-ignore">안전하게 무시할 수 있는 것</h3>
<p>이 헤더는 프로토콜 오류를 발생하지 않고 특정 경우에 omitted 할 수 있습니다. 서버는 여전히 패시브 응답을 반환하지만 특정 탐색에 더 큰 또는 더 적은 대상이 될 수 있습니다 :</p>
<p><code>next-router-state-tree</code>: 비-prefetch RSC 요청에 부합할 때, 서버는 대상 세그먼트 업데이트 대신 전체 페이로드를 반환합니다.</p>
<p><code>next-router-segment-prefetch</code>: prefetch 요청에 부합할 때, 서버는 세그먼트 별 하나 대신 더 넓은 prefetch payload로 돌아갑니다.</p>
<p><code>next-url</code>: 연동 경로에 사용 하 여 참조 페이지에 따라 응답을 다양 한. omitted 경우, 인터네트 경로는 서버가 대 한 일치 하는 어떤 원래 경로가 알 수 없습니다. 응답은 <code>next-url</code>이 omitted 때 일반 탐색을 위해 반환됩니다. 사용자는 상호 동의 대상 페이지 대신 대상 페이지를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">↗ interception routes</a></p>
<h3 id="what-you-must-preserve">보존해야 할 일</h3>
<p><code>rsc</code> 헤더는 클라이언트에서 서버로 전달되어야 합니다. 이 헤더는 HTML 대신 RSC 페이로드를 반환하는 서버가 말합니다. CDN이 그것을 벗으면 서버는 클라이언트 측 라우터가 RSC 데이터를 기대할 때 HTML을 반환합니다. 클라이언트 측 탐색을 깨고 브라우저 탐색을 대신합니다. <code>Vary</code> 헤더와 <code>_rsc</code> 매개 변수는 RSC 요청 (또는 vice versa)에 캐시 된 HTML 응답을 제공하는 CDN을 방지하기 위해 특별히 존재한다.</p>
<p><code>next-router-prefetch</code>이 현재 유지되면, 프리 펫 헤더와 <code>_rsc</code> 검색 매개 변수를 보존합니다. 프리 펫 흐름의 경우 <code>_rsc</code>는 필수 캐시 연소 디바이더이며 필수로 처리되어야합니다.</p>
<p><code>_rsc</code> 검색 매개 변수는 캐시 키에 포함되어야 합니다. 그것은 응답 변형을 구별합니다 (HTML 대. RSC, 다른 프리피치 유형). CDN을 보장하는 것은 캐시 키에서 쿼리 매개 변수를 스트립하지 않습니다, 일부 CDNs는 기본적으로이 작업을 수행. 기본적으로 RSC 요청이 올바른 <code>_rsc</code> 값 없이 도착하면 서버는 307로 수정된 URL로 수정됩니다. 이 동작은 <code>experimental.validateRSCRequestHeaders</code>에서 <code>false</code>로 설정하여 비활성화 할 수 있습니다. CDNs는이 리디렉션을 따라야한다. 해류 업스트림을 준수하는 플랫폼은 여분의 왕복을 피하기 위해 앞으로 <code>_rsc</code>을 포함 할 요청을 다시 작성할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>오늘 <code>next-url</code>은 <code>_rsc</code> 해시에도 정적 프리퍼치에 포함되어 있습니다. 이것은 안전하게 캐시를 얻지 않고 현재의 방식 아래에서 무시할 수 없습니다. 아래 설명된 경로 기반 방향은 이 간격을 해결합니다.</p>
</blockquote>
<h2 id="direction-pathname-based-cache-keying">방향: Pathname 기반 캐시 키링</h2>
<p>Next.js 팀은 모든 캐시 컴파일 입력을 URL 경로로 이동하여 사용자 정의 헤더에 <code>Vary</code>에 대한 필요를 제거하고 <code>_rsc</code> 검색 매개 변수를 제거합니다. 이것은 위에서 설명한 CDN 캐싱 문제를 해결합니다.</p>
<h3 id="how-it-works">어떻게 작동 하는지</h3>
<p>접근법은 <a href="#/docs/app/guides/static-exports">output: 'export'</a>과 세그먼트 prefetches가 이미 오늘 사용할 수 있는 여정을 확장합니다. 경로명의 파일 확장은 응답 유형을 식별합니다.</p>
<ul>
<li>전체 페이지 RSC: <code>/my/page.rsc</code> 전체 페이지에 RSC 페이로드를 반환</li>
<li>세그먼트 RSC: <code>/my/page.segments/path/to/segment.segment.rsc</code>는 특정 세그먼트를 위한 RSC 탑재량을 반환합니다</li>
</ul>
<p>이 모형의 밑에:</p>
<ul>
<li>pathname은 캐시 키를 결정합니다. pathname의 모든 것은 응답 변형이 반환되는 영향을줍니다.</li>
<li>검색 매개 변수는 반환 응답에 영향을 미치지 않고 안전하게 떨어질 수 있습니다.</li>
<li>표준 HTTP 캐시 헤더 (<code>Cache-Control</code>, <code>max-age</code> 등)는 평소와 동일합니다.</li>
<li>CDN에서 필요로 하는 <code>Vary</code> 지원 없음.</li>
</ul>
<p>CDN은 캐시 키, ignoring 검색 매개 변수, 표준 <code>Cache-Control</code> 헤더를 존중하여 Next.js 응답을 캐시 할 것입니다. <code>Vary</code>를 이해하는 데 필요한 것은 사용자 정의 헤더 또는 프로그램 가장자리 논리를 검사합니다.</p>
<h3 id="what-changes-for-interception-routes">왜곡이 멈춰야 하는가?</h3>
<p>현재 계획에서 <code>next-url</code>은 <code>_rsc</code> 해시에 기여하므로 캐시 미스트를 유발합니다. 경로 이름 기반 방식에서 상호 인식 가변성은 검색 매개 변수 (경로를 지정하지 않음)에 인코딩 될 것입니다.</p>
<ul>
<li>CDN가 검색 퍼레이드를 보존하면, 인터네이션은 제대로 작동합니다.</li>
<li>CDN 드롭 검색 퍼레이드가 없다면, 인터네이션은 지원되지 않습니다. 비결된 페이지에 완전히 어울릴 것이며, 클라이언트 측 네비게이션은 휴식하지 않습니다.</li>
</ul>
<p>이 교차로가 요구 사항보다 옵트 인 CDN 기능을 지원합니다.</p>
<h3 id="current-status">현재 상태</h3>
<p>이 방향은 코베이스 (예를들면 프리 페치 경로, <code>output: 'export'</code> 모드)에서 이미 작동되는 패턴을 확장합니다. 그것은 활성 디자인입니다.</p>
<h2 id="cdn-feature-compatibility">CDN 기능 호환성</h2>
<p>모든 주요 CDN (지능, 키 가치 저장, blob 저장, PPR 재섬)에서 사용할 수 있는 인프라 primitives를 보여주는 전체 테이블에 대해서는 플랫폼에 배포하십시오. <a href="#/docs/app/guides/deploying-to-platforms#cdn-infrastructure-compatibility">↗ Deploying to Platforms</a></p>
<p>관련 가이드 및 참고.</p>
<ul>
<li>Platforms에 배포: Next.js 기능이 특정 플랫폼 기능을 필요로 하는지 이해하고 올바른 배포 대상을 선택하는 방법. <a href="#/docs/app/guides/deploying-to-platforms">↗ Deploying to Platforms</a></li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a> : Node.js 서버, Docker 이미지 또는 정적 HTML 파일 (정적 내보내기)의 Next.js 애플리케이션을 자체 호스팅하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>: 다음에 스트리밍이 어떻게 작동하나요?js와 그 데이터를 프로그레시브로 프로그레시브로 렌더링하는 방법을 알아보세요.</li>
<li>AssetPrefix: 당신의 CDN을 구성하는 AssetPrefix config 옵션을 사용하는 방법을 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">↗ assetPrefix</a></li>
</ul>
`,
  en: `<p>Next.js sets standard <code>Cache-Control</code> headers that CDNs can use to cache responses at the edge. This page covers what works today, where CDN caching is challenging, and the direction toward eliminating custom-header dependencies.</p>
<h2 id="what-works-today">What Works Today</h2>
<h3 id="cache-control-headers">Cache-Control headers</h3>
<p>Next.js sets <code>Cache-Control</code> headers based on the rendering strategy of each route:</p>
<ul>
<li><strong>Static pages</strong> (no revalidation): <code>s-maxage=31536000</code> (one year)</li>
<li><strong>ISR pages</strong> (time-based revalidation): <code>s-maxage={revalidate}, stale-while-revalidate={expire - revalidate}</code>. The default <code>expire</code> is one year, so <code>stale-while-revalidate</code> is included in the response header by default. You can customize this with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>.</li>
<li><strong>Dynamic pages</strong> (no caching): <code>private, no-cache, no-store, max-age=0, must-revalidate</code></li>
</ul>
<p>CDNs that respect <code>s-maxage</code> and <code>stale-while-revalidate</code> can cache static and ISR pages at the edge. However, CDN-level caching alone does not support on-demand revalidation (<a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag()</code></a> / <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath()</code></a>): those calls invalidate the Next.js server cache, but the CDN will continue serving its cached copy until the <code>s-maxage</code> TTL expires. To propagate on-demand revalidation to the CDN, trigger CDN purges alongside your revalidation call. A common pattern is: call <code>revalidateTag()</code>/<code>revalidatePath()</code> to invalidate the Next.js server cache, then call your CDN purge API for the affected keys (including both HTML and RSC variants).</p>
<h3 id="static-assets">Static assets</h3>
<p>Static assets (JavaScript, CSS, images, fonts) served from <code>/_next/static/</code> include content hashes in their filenames and have a 1 year <code>max-age</code> and <code>immutable</code> directive: <code>public, max-age=31536000, immutable</code></p>
<p>You can use <a href="#/docs/app/api-reference/config/next-config-js/assetPrefix"><code>assetPrefix</code></a> to serve static assets from a different domain or CDN origin.</p>
<h3 id="static-prefetches-ppr-enabled-routes">Static prefetches (PPR-enabled routes)</h3>
<p>When a route has Partial Prerendering enabled and the <code>next-router-prefetch</code> header is set (indicating a static prefetch), the response is deterministic: it returns the same prerendered content regardless of the client's router state. The <code>next-router-state-tree</code> header is not parsed for these requests, so it does not affect the response.</p>
<p>For PPR-enabled routes, a CDN can cache static prefetch responses if it:</p>
<ol>
<li>Includes the <code>_rsc</code> search parameter in the cache key (to distinguish prefetch variants from HTML responses).</li>
<li>Respects the <code>Cache-Control</code> headers Next.js sets on the response.</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For routes without PPR, the <code>next-router-state-tree</code> header is read during prefetch requests to determine which segments to include, which increases cache <code>vary</code> as it passes the current router state. When Cache Components is enabled, segment-level prefetches already use pathname-based routes (for example, <code>/page.segments/_tree.segment.rsc</code>), and CDNs can cache these with standard pathname-based cache keys.</p>
</blockquote>
<h2 id="where-cdn-caching-is-challenging">Where CDN Caching Is Challenging</h2>
<p>App Router responses can vary based on several custom request headers. Next.js sets a <code>Vary</code> header on responses to signal this to CDNs:</p>
<ul>
<li><code>rsc</code> — whether the request should return a React Server Components (RSC) payload instead of HTML</li>
<li><code>next-router-state-tree</code> — the client's current router state, used for targeted segment updates during dynamic navigations</li>
<li><code>next-router-prefetch</code> — whether this is a prefetch request</li>
<li><code>next-router-segment-prefetch</code> — the specific segment being prefetched</li>
<li><code>next-url</code> — added only for routes that use <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">interception routes</a>, carries the URL being intercepted</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="#/docs/app/api-reference/file-conventions/proxy"><code>proxy.js</code></a> (previously Middleware) should run before the CDN cache so it remains the source of truth for auth, redirects, and rewrites. If your deployment places <code>proxy.js</code> behind the CDN, configure the cache layer to bypass caching for routes that depend on <code>proxy.js</code> decisions.</p>
</blockquote>
<p>Many CDNs don't support <code>Vary</code> without additional configuration. Next.js addresses this with the <code>_rsc</code> search parameter: a hash of the relevant request header values that acts as a cache-key, ensuring different response variants get different cache keys. This ensures correct responses even on CDNs that ignore <code>Vary</code>.</p>
<h2 id="handling-headers-at-the-cdn">Handling Headers at the CDN</h2>
<h3 id="what-you-can-safely-ignore">What you can safely ignore</h3>
<p>These headers can be omitted in specific cases without causing protocol errors. The server still returns a parseable response, but it may be larger or less targeted to the specific navigation:</p>
<p><strong><code>next-router-state-tree</code></strong>: when omitted on non-prefetch RSC requests, the server returns a full payload instead of a targeted segment update.</p>
<p><strong><code>next-router-segment-prefetch</code></strong>: when omitted on prefetch requests, the server falls back to a broader prefetch payload instead of a segment-specific one.</p>
<p><strong><code>next-url</code></strong>: used for <a href="#/docs/app/api-reference/file-conventions/intercepting-routes">interception routes</a> to vary the response based on the referring page. If omitted, interception routes are not supported as the server doesn't know what original path to match against. The response returned is for regular navigation when <code>next-url</code> is omitted: the user sees the target page instead of the intercepted target page.</p>
<h3 id="what-you-must-preserve">What you must preserve</h3>
<p><strong>The <code>rsc</code> header</strong> must be forwarded from the client to the server. This header tells the server to return an RSC payload instead of HTML. If a CDN strips it, the server returns HTML when the client-side router expects RSC data, which breaks client-side navigation, causing browser navigations instead. The <code>Vary</code> header and <code>_rsc</code> parameter exist specifically to prevent CDNs from serving a cached HTML response to an RSC request (or vice versa).</p>
<p><strong>When <code>next-router-prefetch</code> is present, preserve both the prefetch header and the <code>_rsc</code> search parameter.</strong> For prefetch flows, <code>_rsc</code> is a required cache-busting discriminator and should be treated as mandatory.</p>
<p><strong>The <code>_rsc</code> search parameter</strong> must be included in the cache key. It distinguishes response variants (HTML vs. RSC, different prefetch types). Ensure your CDN does not strip query parameters from cache keys, as some CDNs do this by default. By default, when an RSC request arrives without the correct <code>_rsc</code> value, the server responds with a <strong>307 redirect</strong> to the URL with the correct hash. This behavior can be disabled by setting <code>experimental.validateRSCRequestHeaders</code> to <code>false</code>. CDNs should follow this redirect. Platforms that compute the hash upstream can rewrite requests to include the correct <code>_rsc</code> before forwarding to avoid an extra round trip.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Today, <code>next-url</code> is included in the <code>_rsc</code> hash even during static prefetches. This means you cannot safely ignore it under the current scheme without potentially getting cache misses. The pathname-based direction described below resolves this gap.</p>
</blockquote>
<h2 id="direction-pathname-based-cache-keying">Direction: Pathname-Based Cache Keying</h2>
<p>The Next.js team is working on moving all cache-affecting inputs into the URL pathname, eliminating the need for <code>Vary</code> on custom headers and removing the <code>_rsc</code> search parameter. This resolves the CDN caching challenges described above.</p>
<h3 id="how-it-works">How it works</h3>
<p>The approach extends the routing scheme that <a href="#/docs/app/guides/static-exports"><code>output: 'export'</code></a> and segment prefetches already use today. File extensions in the pathname identify the response type:</p>
<ul>
<li><strong>Full page RSC</strong>: <code>/my/page.rsc</code> returns the RSC payload for the entire page</li>
<li><strong>Segment RSC</strong>: <code>/my/page.segments/path/to/segment.segment.rsc</code> returns the RSC payload for a specific segment</li>
</ul>
<p>Under this model:</p>
<ul>
<li><strong>The pathname determines the cache key.</strong> Anything in the pathname affects which response variant is returned.</li>
<li><strong>Search parameters can be safely dropped</strong> without affecting returned responses.</li>
<li><strong>Standard HTTP cache headers</strong> (<code>Cache-Control</code>, <code>max-age</code>, etc.) are respected as usual.</li>
<li><strong>No <code>Vary</code> support needed</strong> from the CDN.</li>
</ul>
<p>A CDN would cache Next.js responses by using the pathname as the cache key, ignoring search parameters, and respecting standard <code>Cache-Control</code> headers. No need to understand <code>Vary</code>, inspect custom headers, or program edge logic.</p>
<h3 id="what-changes-for-interception-routes">What changes for interception routes</h3>
<p>Under the current scheme, <code>next-url</code> contributes to the <code>_rsc</code> hash, so dropping it causes cache misses. Under the pathname-based scheme, interception variability would be encoded in a search parameter (not the pathname):</p>
<ul>
<li>If a CDN preserves search params, interception works correctly.</li>
<li>If a CDN drops search params, interception is not supported. It would gracefully degrade to the non-intercepted page, client-side navigations won't break.</li>
</ul>
<p>This makes interception route support an opt-in CDN capability rather than a requirement.</p>
<h3 id="current-status">Current status</h3>
<p>This direction extends patterns that are already operational in the codebase (segment prefetch paths, <code>output: 'export'</code> mode). It is in active design.</p>
<h2 id="cdn-feature-compatibility">CDN Feature Compatibility</h2>
<p>For a full table showing the infrastructure primitives available on every major CDN (edge compute, key-value storage, blob storage, PPR resuming), see <a href="#/docs/app/guides/deploying-to-platforms#cdn-infrastructure-compatibility">Deploying to Platforms</a>.</p>
<p>Related guides and references.</p>
<ul>
<li><a href="#/docs/app/guides/deploying-to-platforms">Deploying to Platforms</a>: Understand which Next.js features require specific platform capabilities and how to choose the right deployment target.</li>
<li><a href="#/docs/app/guides/self-hosting">Self-Hosting</a>: Learn how to self-host your Next.js application on a Node.js server, Docker image, or static HTML files (static exports).</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a>: Learn how streaming works in Next.js and how to use it to progressively render UI as data becomes available.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/assetPrefix">assetPrefix</a>: Learn how to use the assetPrefix config option to configure your CDN.</li>
</ul>
`
})
