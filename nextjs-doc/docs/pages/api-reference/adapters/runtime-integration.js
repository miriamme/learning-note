registerDocument("/docs/pages/api-reference/adapters/runtime-integration", {
  ko: `<p>Deployment Adapter API는 빌드 타임 인터페이스입니다. 그것은 구축 된 플랫폼과 경로 요청을 알려줍니다. Runtime 동작 (복구 처리, 스트리밍, 캐싱)은 Next.js 서버 자체에 의해 처리되고 캐시 인터페이스 <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">cacheHandler</a> 및 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>.</p>
<p>함께, 어댑터 및 캐시 인터페이스는 완전한 플랫폼 통합 표면을 형성합니다.</p>
<ul>
<li>Adapter (build-time): 프로세스 빌드 출력, 구성 라우팅, 플랫폼 별 인프라 설정.</li>
<li>캐시 인터페이스 (런타임): <code>cacheHandler</code>은 인스턴스를 가로지르는 ISR/server 캐시 저장과 재검증을 관리합니다. <code>cacheHandlers</code>는 <code>'use cache'</code> 지시어를 백업하고 태그 조정을 구성합니다.</li>
</ul>
<h2 id="handler-context">Handler Context에</h2>
<p>입력을 호출하면 어댑터는 다음의 <code>ctx</code> 객체를 전달합니다.js 핸들러. 주요 필드는 다음과 같습니다.</p>
<ul>
<li><code>ctx.waitUntil</code>: 약속을 수용하는 기능. 응답이 전송된 후에 서버가 살아 있는 서버를 유지하기 위하여 이것을 사용하여, 완전한에 캐시 재검증 같이 배경 일을 허용하.</li>
<li><code>requestMeta.onCacheEntryV2</code> (<code>addRequestMeta</code>)를 통해 설정 : 캐시 입력이 생성되거나 보인 경우 불이 켜지는 콜백. 이 작업을 사용하여 모든 캐시 작업을 관찰하십시오 (그냥 PPR가 아닙니다) 및 플랫폼의 저장 백엔드에 대한 propagate 캐시 업데이트를 제공합니다. 이 호출은 요청을 처리 한 인스턴스에 불을 풉니다. 멀티 인스테이션을 위해, 어댑터는 공유 저장소에 업데이트가 완료되어야합니다. 수정 패턴에 대한 Revalidation Works는 어떻게 작동합니까? <a href="#/docs/app/guides/how-revalidation-works">↗ How Revalidation Works</a></li>
</ul>
`,
  en: `<p>The Deployment Adapter API is a <strong>build-time</strong> interface. It tells your platform what was built and how to route requests. <strong>Runtime</strong> behavior (request handling, streaming, caching) is handled by the Next.js server itself and by the cache interfaces <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath"><code>cacheHandler</code></a> and <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a>.</p>
<p>Together, the adapter and cache interfaces form the complete platform integration surface:</p>
<ul>
<li><strong>Adapter</strong> (build-time): processes build outputs, configures routing, and sets up platform-specific infrastructure.</li>
<li><strong>Cache Interfaces</strong> (runtime): <code>cacheHandler</code> manages ISR/server cache storage and revalidation across instances; <code>cacheHandlers</code> configures <code>'use cache'</code> directive backends and tag coordination.</li>
</ul>
<h2 id="handler-context">Handler Context</h2>
<p>When invoking entrypoints, adapters pass a <code>ctx</code> object to the Next.js handler. Key fields include:</p>
<ul>
<li><strong><code>ctx.waitUntil</code></strong>: a function that accepts a promise. Use this to keep the serverless function alive after the response is sent, allowing background work like cache revalidation to complete.</li>
<li><strong><code>requestMeta.onCacheEntryV2</code></strong> (set via <code>addRequestMeta</code>): a callback that fires when a cache entry is generated or looked up. Use this to observe all cache operations (not just PPR) and propagate cache updates to your platform's storage backend. This callback fires on the instance that handled the request. For multi-instance deployments, your adapter should propagate updates to shared storage. See <a href="#/docs/app/guides/how-revalidation-works">How Revalidation Works</a> for coordination patterns.</li>
</ul>
`
})
