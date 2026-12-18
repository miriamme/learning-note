registerDocument("/docs/app/api-reference/adapters/runtime-integration", {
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
<h2 id="ppr-chain-headers">PPR Chain Headers</h2>
<p>출력 유형에서 <code>pprChain.headers</code>은 이력서 프로토콜에 필요한 헤더를 포함합니다. 특히 <code>{ 'next-resume': '1' }</code>가 포함되어 있습니다. <a href="#/docs/app/api-reference/adapters/output-types#prerenders-outputsprerenders">↗ prerenders output type</a> <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">↗ resume protocol</a></p>
<p>어댑터가 시동 쉘을 가진 PPR-enabled 경로를 감지하면 됩니다.</p>
<ol>
<li>다음의 내부 요청에 <code>pprChain.headers</code>을 설정합니다.js 핸들러.</li>
<li>요청체로 <code>postponedState</code>을 POST로 요청을 보냅니다.</li>
<li>핸들러는 단수한 스스펜스 경계선만 렌더링하고 결과를 스트림합니다.</li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>표준 <code>next start</code>에서 서버는 쉘과 동적 렌더링을 모두 자동으로 처리합니다. 이력서 프로토콜은 어댑터 기반 배포 및 CDN-to-origin 아키텍처에 유용합니다. 전체 구현 상황에 대한 PPR 플랫폼 가이드를 참조하십시오. <a href="#/docs/app/guides/ppr-platform-guide">↗ PPR Platform Guide</a></p>
</blockquote>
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
<h2 id="ppr-chain-headers">PPR Chain Headers</h2>
<p>In the <a href="#/docs/app/api-reference/adapters/output-types#prerenders-outputsprerenders">prerenders output type</a>, <code>pprChain.headers</code> contains the headers needed for the <a href="#/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter">resume protocol</a>. Specifically, it contains <code>{ 'next-resume': '1' }</code>.</p>
<p>When your adapter detects a PPR-enabled route with a cached static shell:</p>
<ol>
<li>Set the <code>pprChain.headers</code> on the internal request to the Next.js handler.</li>
<li>Send the request as a <strong>POST</strong> with the <code>postponedState</code> as the request body.</li>
<li>The handler will render only the deferred Suspense boundaries and stream the result.</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In standard <code>next start</code>, the server handles both the shell and dynamic render in a single pass automatically. The resume protocol is useful for adapter-based deployments and CDN-to-origin architectures that want to serve the shell separately. See the <a href="#/docs/app/guides/ppr-platform-guide">PPR Platform Guide</a> for the full implementation context.</p>
</blockquote>
`
})
