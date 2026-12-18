registerDocument("/docs/app/api-reference/adapters/implementing-ppr-in-an-adapter", {
  ko: `<p>부분적으로 사전 승인 된 응용 경로에 대한 <code>onBuildComplete</code>은 씨앗에 필요한 데이터를 제공하고 PPR를 재개합니다.</p>
<ul>
<li><code>outputs.prerenders[].fallback.filePath</code>: 생성된 fallback 포탄에 경로 (예를 들면 HTML)</li>
<li><code>outputs.prerenders[].fallback.postponedState</code>: 연속되는 postponed 국가는 연출을 재개하기 위하여 사용했습니다</li>
</ul>
<h2 id="1-seed-shell--postponed-state-at-build-time">1. 씨 포탄 + 포스트는 건축 시간에 국가를 뒀습니다</h2>
<pre data-lang='ts title="my-adapter.ts"'><code>import { readFile } from 'node:fs/promises'

async function seedPprEntries(outputs: AdapterOutputs) {
  for (const prerender of outputs.prerenders) {
    const fallback = prerender.fallback
    if (!fallback?.filePath || !fallback.postponedState) continue

    const shell = await readFile(fallback.filePath, 'utf8')
    await platformCache.set(prerender.pathname, {
      shell,
      postponedState: fallback.postponedState,
      initialHeaders: fallback.initialHeaders,
      initialStatus: fallback.initialStatus,
      initialRevalidate: fallback.initialRevalidate,
      initialExpiration: fallback.initialExpiration,
    })
  }
}</code></pre>
<h2 id="2-runtime-flow-serve-cached-shell-and-resume-in-background">2. 런타임 흐름: 캐시된 포탄을 봉사하고 배경에 있는 이력서</h2>
<p>요청 시간에, 당신은의 concatenation인 단 하나 응답을 흘릴 수 있습니다:</p>
<ol>
<li>캐시 된 HTML 쉘 스트림</li>
<li>스트림을 다시 렌더링 (포크 상태 <code>handler</code>을 호출 한 후 생성)</li>
</ol>
<pre data-lang="text"><code>Client
  | GET /ppr-route
  v
Adapter Router
  |
  |-- read cached shell + postponedState ---&gt; Platform Cache
  |&lt;------------- cache hit -----------------|
  |
  |-- create responseStream = concat(shellStream, resumedStream)
  |
  |-- start piping shellStream ------------&gt; Client (first bytes)
  |
  |-- invoke handler(req, res, { requestMeta: { postponed } })
  |   -------------------------------------&gt; Entrypoint (handler)
  |   &lt;------------------------------------- resumed chunks/cache entry
  |
  |-- append resumed chunks to resumedStream
  |
  '-- client receives one HTTP response:
      [shell bytes........][resumed bytes........]</code></pre>
<h2 id="3-update-cache-with-requestmetaoncacheentryv2">3. <code>requestMeta.onCacheEntryV2</code>를 가진 갱신 캐시</h2>
<p><code>requestMeta.onCacheEntryV2</code>은 응답 캐시 항목이 최대 또는 생성 될 때 호출됩니다. 업데이트 된 쉘 / 게시물 데이터를 persist로 사용하십시오.</p>
<blockquote>
<p><strong>Note:</strong></p>
<ul>
<li><code>requestMeta.onCacheEntry</code>은 여전히 작동하지만, deprecated입니다.</li>
<li>프리퍼 <code>requestMeta.onCacheEntryV2</code>.</li>
<li>어댑터가 내부 <code>onCacheCallback</code> 요약을 사용하는 경우 <code>requestMeta.onCacheEntryV2</code>로 와이어합니다.</li>
</ul>
</blockquote>
<pre data-lang='ts title="my-adapter.ts"'><code>await handler(req, res, {
  waitUntil,
  requestMeta: {
    postponed: cachedPprEntry?.postponedState,
    onCacheEntryV2: async (cacheEntry, meta) =&gt; {
      if (cacheEntry.value?.kind === 'APP_PAGE') {
        const html =
          cacheEntry.value.html &amp;&amp;
          typeof cacheEntry.value.html.toUnchunkedString === 'function'
            ? cacheEntry.value.html.toUnchunkedString()
            : null

        await platformCache.set(meta.url || req.url || '/', {
          shell: html,
          postponedState: cacheEntry.value.postponed,
          headers: cacheEntry.value.headers,
          status: cacheEntry.value.status,
          cacheControl: cacheEntry.cacheControl,
        })
      }

      // Return true only if your adapter already wrote the response itself.
      return false
    },
  },
})</code></pre>
<pre data-lang="text"><code>Entrypoint (handler)
  | onCacheEntryV2(cacheEntry, { url })
  v
requestMeta.onCacheEntryV2 callback
  |
  |-- if APP_PAGE ---&gt; persist html + postponedState + headers ---&gt; Platform Cache
  |
  '-- return false: continue normal Next.js response flow
      return true:  adapter already handled response (short-circuit)</code></pre>
`,
  en: `<p>For partially prerendered app routes, <code>onBuildComplete</code> gives you the data needed to seed and resume PPR:</p>
<ul>
<li><code>outputs.prerenders[].fallback.filePath</code>: path to the generated fallback shell (for example HTML)</li>
<li><code>outputs.prerenders[].fallback.postponedState</code>: serialized postponed state used to resume rendering</li>
</ul>
<h2 id="1-seed-shell--postponed-state-at-build-time">1. Seed shell + postponed state at build time</h2>
<pre data-lang='ts title="my-adapter.ts"'><code>import { readFile } from 'node:fs/promises'

async function seedPprEntries(outputs: AdapterOutputs) {
  for (const prerender of outputs.prerenders) {
    const fallback = prerender.fallback
    if (!fallback?.filePath || !fallback.postponedState) continue

    const shell = await readFile(fallback.filePath, 'utf8')
    await platformCache.set(prerender.pathname, {
      shell,
      postponedState: fallback.postponedState,
      initialHeaders: fallback.initialHeaders,
      initialStatus: fallback.initialStatus,
      initialRevalidate: fallback.initialRevalidate,
      initialExpiration: fallback.initialExpiration,
    })
  }
}</code></pre>
<h2 id="2-runtime-flow-serve-cached-shell-and-resume-in-background">2. Runtime flow: serve cached shell and resume in background</h2>
<p>At request time, you can stream a single response that is the concatenation of:</p>
<ol>
<li>cached HTML shell stream</li>
<li>resumed render stream (generated after invoking <code>handler</code> with postponed state)</li>
</ol>
<pre data-lang="text"><code>Client
  | GET /ppr-route
  v
Adapter Router
  |
  |-- read cached shell + postponedState ---&gt; Platform Cache
  |&lt;------------- cache hit -----------------|
  |
  |-- create responseStream = concat(shellStream, resumedStream)
  |
  |-- start piping shellStream ------------&gt; Client (first bytes)
  |
  |-- invoke handler(req, res, { requestMeta: { postponed } })
  |   -------------------------------------&gt; Entrypoint (handler)
  |   &lt;------------------------------------- resumed chunks/cache entry
  |
  |-- append resumed chunks to resumedStream
  |
  '-- client receives one HTTP response:
      [shell bytes........][resumed bytes........]</code></pre>
<h2 id="3-update-cache-with-requestmetaoncacheentryv2">3. Update cache with <code>requestMeta.onCacheEntryV2</code></h2>
<p><code>requestMeta.onCacheEntryV2</code> is called when a response cache entry is looked up or generated. Use it to persist updated shell/postponed data.</p>
<blockquote>
<p><strong>Note:</strong></p>
<ul>
<li><code>requestMeta.onCacheEntry</code> still works, but is deprecated.</li>
<li>Prefer <code>requestMeta.onCacheEntryV2</code>.</li>
<li>If your adapter uses an internal <code>onCacheCallback</code> abstraction, wire it to <code>requestMeta.onCacheEntryV2</code>.</li>
</ul>
</blockquote>
<pre data-lang='ts title="my-adapter.ts"'><code>await handler(req, res, {
  waitUntil,
  requestMeta: {
    postponed: cachedPprEntry?.postponedState,
    onCacheEntryV2: async (cacheEntry, meta) =&gt; {
      if (cacheEntry.value?.kind === 'APP_PAGE') {
        const html =
          cacheEntry.value.html &amp;&amp;
          typeof cacheEntry.value.html.toUnchunkedString === 'function'
            ? cacheEntry.value.html.toUnchunkedString()
            : null

        await platformCache.set(meta.url || req.url || '/', {
          shell: html,
          postponedState: cacheEntry.value.postponed,
          headers: cacheEntry.value.headers,
          status: cacheEntry.value.status,
          cacheControl: cacheEntry.cacheControl,
        })
      }

      // Return true only if your adapter already wrote the response itself.
      return false
    },
  },
})</code></pre>
<pre data-lang="text"><code>Entrypoint (handler)
  | onCacheEntryV2(cacheEntry, { url })
  v
requestMeta.onCacheEntryV2 callback
  |
  |-- if APP_PAGE ---&gt; persist html + postponedState + headers ---&gt; Platform Cache
  |
  '-- return false: continue normal Next.js response flow
      return true:  adapter already handled response (short-circuit)</code></pre>
`
})
