registerDocument("/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath", {
  ko: `<p>다음을 구성할 수 있습니다.js 캐시 위치 persist 캐시 페이지 및 데이터는 내구성 스토리지에 캐시, 또는 다음의 여러 컨테이너 또는 인스턴스를 통해 캐시를 공유 할 수 있습니다.js 애플리케이션.</p>
<blockquote>
<p>알아 두기</p>
<p><code>cacheHandler</code>(singular) 구성은 Next.js에서 ISR, handler 응답 및 최적화된 이미지 저장 및 재검증과 같은 서버 캐시 작업을 위해 특별히 사용됩니다. <code>'use cache'</code> 지시어에 의해 사용되지 않습니다. <code>'use cache'</code> 지시어를 위해서 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>(plural)을 사용한다. <a href="#/docs/app/api-reference/config/next-config-js/cacheMaxMemorySize">cacheMaxMemorySize</a>는 둘 다에서 분리되고, 각을 위한 in-memory 캐시를 치수를 재십시오.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  cacheMaxMemorySize: 0, // disable default in-memory caching
}</code></pre>
<p>작업 구현을 위한 Redis <code>cacheHandler</code> 예제를 참조하고, 공유 저장소가 필요한 핸들러가 다시 덮는 것을 위한 구성. <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">↗ Redis cacheHandler example</a> <a href="#/docs/app/guides/self-hosting#configuring-caching">↗ Caching 구성</a></p>
<h2 id="api-reference">API 레퍼런스</h2>
<p>캐시 핸들러는 다음 방법을 구현할 수 있습니다: <code>get</code>, <code>set</code>, <code>revalidateTag</code>, <code>resetRequestCache</code>.</p>
<h3 id="get"><code>get()</code></h3>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>key</code></td>
<td><code>string</code></td>
<td>캐시 된 값의 열쇠.</td>
</tr>
<tr>
<td><code>ctx</code></td>
<td><code>object</code></td>
<td>캐시 항목 종류를 포함하여 텍스트.</td>
</tr>
</tbody></table>
<p><code>ctx</code> 매개 변수는 <code>kind</code> 속성을 포함하고 캐시 항목의 유형을 검색합니다. 가능한 값은 <code>'APP_PAGE'</code>, <code>'APP_ROUTE'</code>, <code>'PAGES'</code>, <code>'FETCH'</code> 및 <code>'IMAGE'</code>을 포함합니다.</p>
<p>캐시 키는 opaque 식별자입니다. 전체 키를 읽고 쓰기 항목을 저장합니다. 키는 요청 경로가 아닙니다.</p>
<p>응답 키는 응답 종류와 SHA-256 해시 소스 경로의 다른 경로 공유 항목에서 유지. 페이지 라우터 소스는 경로 정의의 대문자를 사용하므로 인덱스 모듈은 묶음에 동일한 정체성을 가지고 있습니다. App Router 소스는 경로 그룹 및 평행 슬롯을 포함하여 전체 페이지 모듈 이름을 사용합니다. 예를 들어, <code>/blog/[slug]</code>가 생성한 <code>/blog/post</code>에 대한 페이지 라우터 응답은 <code>/route-cache/PAGES/&lt;route-hash&gt;/$/blog/post</code>를 사용한다. <code>&lt;route-hash&gt;</code>는 UTF-8 소스 문자열 <code>/blog/[slug]</code>의 64character hexadecimal SHA-256 digest이다. 이 추가 디렉터리 깊이를 바인딩하고 디스크에 Unicode 소스 이름을 확장하는 것을 방지합니다. 요청 경로는 읽기 가능; 소스 경로는 해시에서 복구 할 수 없습니다. 이전의 키가 <code>pathname</code>로 계산하는 핸들러는 이 네임스페이스를 고려해야 합니다. Fetch 캐시 키가 변경되지 않습니다.</p>
<p>빌드 어댑터없이, 사전 응답은 역사적인 <code>server/pages</code> 및 <code>server/app</code> 경로에 남아. 메타데이터는 각 immutable 빌드씨를 생산하는 정확한 범위의 키, 소스 소유자 및 fallback 상태를 식별합니다. 내장 파일 시스템 캐시는 역사적인 씨앗을 읽기 전에 메타 데이터를 정의하고, 원래의 아티피트와 그 나이를 유지하면서 <code>server/route-cache</code>에 대한 완전한 응답을 촉진합니다. 어댑터가 구성되면 빌드 타임 응답 artifacts는 스코어드 <code>server/route-cache</code> 키에 직접 작성하여 캘리브레이션 경로는 어댑터 패키지 전에 다른 하나를 겹쳐 쌓일 수 없습니다. Static <code>output: 'export'</code>는 정상 공공 내보내기 파일을 방출하는 것을 계속합니다. Runtime은 읽고 쓰다만 범위의 키를 사용합니다. 사용자 정의 캐시 핸들러는 opaque 범위의 키를 수신하고 역사적인 경로로 정복하지 않습니다. 외부 응답 캐시는 중요한 변경을 보존해야 합니다.</p>
<p>Runtime Packaging은 기존의 소스 루트 메타 데이터를 미리 정의해야 합니다. Next.js는 허용된 매개 변수와 선택된 경로의 렌더링 모드를 확인하는 데도 사용됩니다.</p>
<p>invoking Next.js 이전에 캐시 된 응답을 읽는 통합은 항목 선택시 소스 루트 소유권을 보존해야 합니다. 경로 네임스페이스를 제거하거나 경로 이름 전용 캐시 항목에 다시 떨어지는 것은 고립을 물리 칩니다.</p>
<p>캐시된 값 또는 <code>null</code>을 찾을 수 없는 경우 반환합니다.</p>
<h3 id="set"><code>set()</code></h3>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>key</code></td>
<td><code>string</code></td>
<td>아래 데이터를 저장하는 열쇠.</td>
</tr>
<tr>
<td><code>data</code></td>
<td>자료 또는 <code>null</code></td>
<td>캐시 된 데이터.</td>
</tr>
<tr>
<td><code>ctx</code></td>
<td><code>{ tags: [] }</code></td>
<td>캐시 태그가 제공됨.</td>
</tr>
</tbody></table>
<p><code>data</code> 객체는 캐시 항목의 유형을 나타내는 <code>kind</code> 속성을 포함합니다. 이미지 최적화를 위해 <code>kind</code>는 <code>'IMAGE'</code>이고 <code>data</code>는 <code>buffer</code>, <code>etag</code>, <code>extension</code> 및 <code>revalidate</code>과 같은 특성을 포함합니다.</p>
<p><code>Promise&lt;void&gt;</code>을 반환합니다.</p>
<h3 id="revalidatetag"><code>revalidateTag()</code></h3>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>tag</code></td>
<td><code>string</code> 또는 <code>string[]</code></td>
<td>캐시 태그가 재부정됩니다.</td>
</tr>
</tbody></table>
<p><code>Promise&lt;void&gt;</code>을 반환합니다. 데이터 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag()</a> 함수를 다시 유효하게 하는 것에 대해 자세히 알아보세요. <a href="#/docs/app/guides/incremental-static-regeneration">↗ revalidating data</a></p>
<h3 id="resetrequestcache"><code>resetRequestCache()</code></h3>
<p>이 방법은 다음 요청 전에 단일 요청을 위해 임시 in-memory 캐시를 재설정합니다.</p>
<p><code>void</code>을 반환합니다.</p>
<p>알아 두기</p>
<ul>
<li><code>revalidatePath</code>은 캐시 태그의 상단에 편익 레이어입니다. <code>revalidatePath</code> 호출하면 <code>revalidateTag</code> 함수를 호출합니다. 그러면 경로에 따라 캐시 키 태그를 입력 할 수 있습니다.</li>
</ul>
<h2 id="image-optimization-caching">이미지 최적화 캐싱</h2>
<p><code>cacheHandler</code>은 <code>next/image</code>에서 최적화된 이미지를 캐싱하는데도 사용될 수 있습니다. 이를 가능하게 하기 위해 <code>images.customCacheHandler</code>를 <code>true</code>로 <code>next.config.js</code>로 설정하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  images: {
    customCacheHandler: true,
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 선택 플래그는 다음 주요 버전의 기본 동작이 될 것입니다. 설정하면 이미지 최적화 항목에 대한 캐시 핸들러를 준비할 수 있습니다.</p>
</blockquote>
<p><code>kind</code> 속성을 사용하여 캐시 입력 유형과 다른 위치에 이미지를 저장하려면 필요한 경우 이미지 처리가 별도로 처리 할 수 있습니다.</p>
<p>이미지 캐시 항목을 처리 할 때 <code>kind</code>은 <code>'IMAGE'</code>이고 데이터는 <code>buffer</code>, <code>etag</code>, <code>extension</code> 및 <code>revalidate</code> 속성을 포함합니다.</p>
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
<p>다음을 실행할 때 ISR을 구성하는 방법을 알아보세요.js. <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ configure ISR</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>cacheHandler</code> 이미지 최적화 캐싱 지원.</td>
</tr>
<tr>
<td><code>v14.1.0</code></td>
<td><code>cacheHandler</code>로 이름을 변경하고 안정적이 되었습니다.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td><code>incrementalCacheHandlerPath</code> 지원 <code>revalidateTag</code>.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td>독립 출력을 위한 <code>incrementalCacheHandlerPath</code> 지원.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Experimental <code>incrementalCacheHandlerPath</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>You can configure the Next.js cache location if you want to persist cached pages and data to durable storage, or share the cache across multiple containers or instances of your Next.js application.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>cacheHandler</code> (singular) configuration is specifically used by Next.js for server cache operations such as storing and revalidating ISR, route handler responses, and optimized images. It is <strong>not</strong> used by <code>'use cache'</code> directives. For <code>'use cache'</code> directives, use <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a> (plural) instead. <a href="#/docs/app/api-reference/config/next-config-js/cacheMaxMemorySize"><code>cacheMaxMemorySize</code></a> is separate from both, and sizes the in-memory cache for each.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  cacheMaxMemorySize: 0, // disable default in-memory caching
}</code></pre>
<p>See the <a href="https://github.com/vercel/next.js/tree/canary/examples/cache-handler-redis">Redis <code>cacheHandler</code> example</a> for a working implementation, and <a href="#/docs/app/guides/self-hosting#configuring-caching">Configuring Caching</a> for what a handler backed by a shared store needs.</p>
<h2 id="api-reference">API Reference</h2>
<p>The cache handler can implement the following methods: <code>get</code>, <code>set</code>, <code>revalidateTag</code>, and <code>resetRequestCache</code>.</p>
<h3 id="get"><code>get()</code></h3>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>key</code></td>
<td><code>string</code></td>
<td>The key to the cached value.</td>
</tr>
<tr>
<td><code>ctx</code></td>
<td><code>object</code></td>
<td>Context including the cache entry kind.</td>
</tr>
</tbody></table>
<p>The <code>ctx</code> parameter contains a <code>kind</code> property that indicates the type of cache entry being retrieved. Possible values include <code>'APP_PAGE'</code>, <code>'APP_ROUTE'</code>, <code>'PAGES'</code>, <code>'FETCH'</code>, and <code>'IMAGE'</code>.</p>
<p>Cache keys are opaque identifiers. Preserve the entire key when reading and writing entries; a key is not a request pathname.</p>
<p>Response keys include the response kind and a SHA-256 hash of the source route to keep different routes from sharing entries. Pages Router sources use the route definition's canonical <code>pathname</code>, so an index module has the same identity in both bundlers. App Router sources use the full <code>page</code> module name, including route groups and parallel slots. For example, a Pages Router response for <code>/blog/post</code> generated by <code>/blog/[slug]</code> uses <code>/route-cache/PAGES/&lt;route-hash&gt;/$/blog/post</code>, where <code>&lt;route-hash&gt;</code> is the 64-character hexadecimal SHA-256 digest of the UTF-8 source string <code>/blog/[slug]</code>. This bounds the added directory depth and avoids expanding Unicode source names on disk. The request pathname remains readable; the source route cannot be recovered from its hash. Handlers that previously interpreted keys as pathnames must account for this namespace. Fetch cache keys are unchanged.</p>
<p>Without a build adapter, prerendered responses remain at their historical <code>server/pages</code> and <code>server/app</code> paths. Their metadata identifies the exact scoped key, source owner, and fallback status that produced each immutable build seed. The built-in filesystem cache verifies that metadata before reading a historical seed, then promotes the complete response to <code>server/route-cache</code> while retaining the original artifact and its age. When an adapter is configured, build-time response artifacts are written directly to their scoped <code>server/route-cache</code> keys so colliding routes cannot overwrite one another before the adapter packages them. Static <code>output: 'export'</code> continues to emit normal public export files. Runtime reads and writes use only scoped keys. Custom cache handlers receive the opaque scoped key and are never queried with a historical pathname; an external response cache must preserve that key unchanged.</p>
<p>Runtime packaging must preserve the existing source-route metadata in the prerender manifest. Next.js also uses it to verify the allowed parameters and rendering mode of the selected route.</p>
<p>Integrations that read cached responses before invoking Next.js must also preserve source-route ownership when selecting entries. Removing the route namespace or falling back to pathname-only cache entries defeats that isolation.</p>
<p>Returns the cached value or <code>null</code> if not found.</p>
<h3 id="set"><code>set()</code></h3>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>key</code></td>
<td><code>string</code></td>
<td>The key to store the data under.</td>
</tr>
<tr>
<td><code>data</code></td>
<td>Data or <code>null</code></td>
<td>The data to be cached.</td>
</tr>
<tr>
<td><code>ctx</code></td>
<td><code>{ tags: [] }</code></td>
<td>The cache tags provided.</td>
</tr>
</tbody></table>
<p>The <code>data</code> object contains a <code>kind</code> property that indicates the type of cache entry. For image optimization, <code>kind</code> will be <code>'IMAGE'</code> and the data will include properties like <code>buffer</code>, <code>etag</code>, <code>extension</code>, and <code>revalidate</code>.</p>
<p>Returns <code>Promise&lt;void&gt;</code>.</p>
<h3 id="revalidatetag"><code>revalidateTag()</code></h3>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>tag</code></td>
<td><code>string</code> or <code>string[]</code></td>
<td>The cache tags to revalidate.</td>
</tr>
</tbody></table>
<p>Returns <code>Promise&lt;void&gt;</code>. Learn more about <a href="#/docs/app/guides/incremental-static-regeneration">revalidating data</a> or the <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag()</code></a> function.</p>
<h3 id="resetrequestcache"><code>resetRequestCache()</code></h3>
<p>This method resets the temporary in-memory cache for a single request before the next request.</p>
<p>Returns <code>void</code>.</p>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>revalidatePath</code> is a convenience layer on top of cache tags. Calling <code>revalidatePath</code> will call your <code>revalidateTag</code> function, which you can then choose if you want to tag cache keys based on the path.</li>
</ul>
<h2 id="image-optimization-caching">Image Optimization Caching</h2>
<p>The <code>cacheHandler</code> can also be used for caching optimized images from <code>next/image</code>. To enable this, set <code>images.customCacheHandler</code> to <code>true</code> in your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheHandler: require.resolve('./cache-handler.js'),
  images: {
    customCacheHandler: true,
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This opt-in flag will become the default behavior in the next major version. Setting it now allows you to prepare your cache handler for image optimization entries.</p>
</blockquote>
<p>You can use the <code>kind</code> property to differentiate between cache entry types and handle images separately if needed, for example to implement an eviction policy or store images in a different location.</p>
<p>When handling image cache entries, the <code>kind</code> will be <code>'IMAGE'</code> and the data will include <code>buffer</code>, <code>etag</code>, <code>extension</code>, and <code>revalidate</code> properties.</p>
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
<p>Learn how to <a href="#/docs/app/guides/self-hosting#caching-and-isr">configure ISR</a> when self-hosting Next.js.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>cacheHandler</code> support for image optimization caching.</td>
</tr>
<tr>
<td><code>v14.1.0</code></td>
<td>Renamed to <code>cacheHandler</code> and became stable.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td><code>incrementalCacheHandlerPath</code> support for <code>revalidateTag</code>.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td><code>incrementalCacheHandlerPath</code> support for standalone output.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Experimental <code>incrementalCacheHandlerPath</code> added.</td>
</tr>
</tbody></table>
`
})
