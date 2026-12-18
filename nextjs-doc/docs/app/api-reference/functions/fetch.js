registerDocument("/docs/app/api-reference/functions/fetch", {
  ko: `<p>Next.js는 서버의 각 요청을 허용하기 위해 웹 <code>fetch()</code> API를 확장하여 자체 지속성 캐싱 및 재검증성을 설정합니다. <a href="https://developer.mozilla.org/docs/Web/API/Fetch_API">↗ Web fetch() API</a></p>
<p>브라우저에서 <code>cache</code> 옵션은 fetch 요청이 브라우저의 HTTP <code>cache</code>과 어떻게 상호 작용하는지 나타냅니다. 이 확장으로 <code>cache</code>은 서버 측 fetch 요청이 프레임워크의 지속성 <code>cache</code>과 어떻게 상호 작용하는지 나타냅니다.</p>
<p>동기화로 <code>fetch</code>를 호출하고 Server 컴포넌트 내에서 직접 기다립니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  let data = await fetch('https://api.vercel.app/blog')
  let posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  let data = await fetch('https://api.vercel.app/blog')
  let posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h2 id="fetchurl-options"><code>fetch(url, options)</code></h2>
<p>Next.js가 <a href="https://developer.mozilla.org/docs/Web/API/Fetch_API">Web fetch() API</a>를 확장하므로 사용 가능한 기본 옵션 중 하나를 사용할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/API/fetch#parameters">↗ native options available</a></p>
<h3 id="optionscache"><code>options.cache</code></h3>
<p>다음과 어떻게 상호 작용해야 하는지 설정하십시오.js 캐싱. <a href="#/docs/app/getting-started/caching">↗ caching</a></p>
<pre data-lang="ts"><code>fetch(\`https://...\`, { cache: 'force-cache' | 'no-store' })</code></pre>
<ul>
<li><code>auto no cache</code> (기본값): Next.js는 개발의 모든 요청에 원격 서버에서 리소스를 태깅하지만 <code>next build</code> 동안 한 번에 충돌합니다. 루트가 정적으로 우선 순위가 될 것입니다. 요청시 API가 경로에 감지되면 Next.js는 모든 요청에 대한 리소스를 읽을 것입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></li>
<li><code>no-store</code>: Next.js는 요청시 원격 서버에서 리소스를 태깅할 수 있습니다. 요청시 API가 경로에 감지되지 않습니다.</li>
<li><code>force-cache</code>: Next.js는 서버 측 캐시에 일치 요청을 찾습니다. URL, 방법, 헤더 및 신체에 대한 요청은 이러한 모든 것이 별도로 캐시됩니다.<ul>
<li>일치하고 신선하다면 캐시에서 반환됩니다.</li>
<li>일치 또는 stale 일치가 없다면 Next.js는 원격 서버에서 리소스를 태우고 다운로드 된 리소스를 업데이트합니다. <code>200</code> HTTP 상태 코드 만 응답합니다.</li>
</ul>
</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>캐싱은 선택이다. 캐시를 설정 : <code>POST</code> 및 권한 부여 또는 쿠키 헤더를 보내는 요청을 포함한 모든 요청을 캐시하는 '힘 캐시'. 래프 모드는 완전히 캐시를 우회합니다 (읽거나 쓰기). <a href="#/docs/app/guides/draft-mode">↗ Draft 모드</a></p>
</blockquote>
<h3 id="optionsnextrevalidate"><code>options.next.revalidate</code></h3>
<pre data-lang="ts"><code>fetch(\`https://...\`, { next: { revalidate: false | 0 | number } })</code></pre>
<p>자원의 캐시 수명을 설정 (초에서).</p>
<ul>
<li><code>false</code> - 자원이 무한하게 캐시합니다. <code>revalidate: Infinity</code>와 똑같은. HTTP 캐시는 시간이 지남에 오래된 리소스를 완화 할 수 있습니다.</li>
<li><code>0</code> - 캐쉬 된에서 리소스를 방지합니다.</li>
<li><code>number</code> - (초에서) 자원이 대부분의 <code>n</code> 초에서 캐시 수명을해야 합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>개별 <code>fetch()</code> 요청이 경로의 기본 재검증보다 낮은 재검증 번호를 설정하면 전체 경로 재검증 간격이 감소됩니다. <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate">↗ default revalidate</a></li>
<li>동일한 경로의 동일한 URL과 같은 두 개의 fetch 요청이 다른 <code>revalidate</code> 값이 있다면, 낮은 값이 사용될 것입니다.</li>
<li><code>{ revalidate: 3600, cache: 'no-store' }</code>과 같은 옵션은 허용되지 않습니다, 둘 다 무시되고, 개발 모드에서 경고는 터미널에 인쇄됩니다.</li>
</ul>
</blockquote>
<h3 id="optionsnexttags"><code>options.next.tags</code></h3>
<pre data-lang="ts"><code>fetch(\`https://...\`, { next: { tags: ['collection'] } })</code></pre>
<p>리소스의 캐시 태그를 설정합니다. 데이터는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>을 사용하여 주문된 On-demand에 다시 유효하게 될 수 있습니다. 사용자 정의 태그의 최대 길이는 256 문자이며 최대 태그 항목은 128입니다.</p>
<h2 id="memoization">Memoization</h2>
<p><code>fetch</code> 요청은 <code>GET</code>를 사용하여 동일한 URL과 옵션이 서버 렌더링 패스 중 자동으로 나모됩니다. 여러 서버 컴포넌트, 레이아웃, 페이지, <code>generateStaticParams</code> 및 <code>generateViewport</code>에서 동일한 <code>fetch</code>을 호출하면 Next.js는 한번만 실행하고 결과를 공유합니다. 이것은 지속성 캐싱과 분리됩니다: memoization는 단일 렌더링 패스에만 지속되며, 요청을 통해 응답 persist를 캐시했습니다. <a href="#/docs/app/glossary#memoization">↗ memoized</a> <a href="#/docs/app/getting-started/caching">↗ caching</a></p>
<p>밖으로 선택하려면 <code>fetch</code>에 <a href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController">AbortController</a> 신호를 전달하십시오.</p>
<pre data-lang="js"><code>const { signal } = new AbortController()
fetch(url, { signal })</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Memoization는 React 컴포넌트 트리의 일부가 없기 때문에 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에서 적용되지 않습니다.</p>
</blockquote>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="fetch-default-auto-no-cache-and-cache-no-store-not-showing-fresh-data-in-development">Fetch default <code>auto no cache</code> 및 <code>cache: 'no-store'</code> 개발에서 신선한 데이터를 표시하지 않음</h3>
<p>Next.js 캐시 <code>fetch</code> 응답은 빠른 응답을 위해 로컬 개발에서 핫 모듈 교체 (HMR)의 Server Components에 응답하고 청구 된 API 통화 비용을 줄이기 위해.</p>
<p>기본적으로 HMR 캐시는 기본 <code>auto no cache</code> 및 <code>cache: 'no-store'</code> 옵션과 같은 모든 fetch 요청에 적용됩니다. 이것은 HMR의 신선한 데이터를 보여지지 않습니다. 그러나 캐시는 탐색 또는 전체 페이지 재로드에 명확하게됩니다. <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">↗ HMR cache</a></p>
<p>자세한 내용은 <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">serverComponentsHmrCache</a> docs를 참조하십시오.</p>
<h3 id="hard-refresh-and-caching-in-development">열심히 새로 고침 및 개발</h3>
<p>개발 모드에서는 <code>cache-control: no-cache</code> 헤더, <code>options.cache</code>, <code>options.next.revalidate</code>, <code>options.next.tags</code>가 무시되고 <code>fetch</code> 요청이 소스에서 제공됩니다.</p>
<p>브라우저는 일반적으로 개발자 도구 또는 하드 리프레시에서 캐시가 비활성화 될 때 <code>cache-control: no-cache</code>을 포함합니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>fetch</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>Next.js extends the <a href="https://developer.mozilla.org/docs/Web/API/Fetch_API">Web <code>fetch()</code> API</a> to allow each request on the server to set its own persistent caching and revalidation semantics.</p>
<p>In the browser, the <code>cache</code> option indicates how a fetch request will interact with the <em>browser's</em> HTTP cache. With this extension, <code>cache</code> indicates how a <em>server-side</em> fetch request will interact with the framework's persistent cache.</p>
<p>You can call <code>fetch</code> with <code>async</code> and <code>await</code> directly within Server Components.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  let data = await fetch('https://api.vercel.app/blog')
  let posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  let data = await fetch('https://api.vercel.app/blog')
  let posts = await data.json()
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<h2 id="fetchurl-options"><code>fetch(url, options)</code></h2>
<p>Since Next.js extends the <a href="https://developer.mozilla.org/docs/Web/API/Fetch_API">Web <code>fetch()</code> API</a>, you can use any of the <a href="https://developer.mozilla.org/docs/Web/API/fetch#parameters">native options available</a>.</p>
<h3 id="optionscache"><code>options.cache</code></h3>
<p>Configure how the request should interact with Next.js <a href="#/docs/app/getting-started/caching">caching</a>.</p>
<pre data-lang="ts"><code>fetch(\`https://...\`, { cache: 'force-cache' | 'no-store' })</code></pre>
<ul>
<li><strong><code>auto no cache</code></strong> (default): Next.js fetches the resource from the remote server on every request in development, but will fetch once during <code>next build</code> because the route will be statically prerendered. If <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a> are detected on the route, Next.js will fetch the resource on every request.</li>
<li><strong><code>no-store</code></strong>: Next.js fetches the resource from the remote server on every request, even if Request-time APIs are not detected on the route.</li>
<li><strong><code>force-cache</code></strong>: Next.js looks for a matching request in its server-side cache. A request matches on its URL, method, headers, and body, so requests that differ in any of these are cached separately.<ul>
<li>If there is a match and it is fresh, it will be returned from the cache.</li>
<li>If there is no match or a stale match, Next.js fetches the resource from the remote server and updates the cache with the downloaded resource. Only responses with a <code>200</code> HTTP status code are stored.</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Caching is opt-in. Set <code>cache: 'force-cache'</code> to cache any request, including <code>POST</code> and requests that send <code>authorization</code> or <code>cookie</code> headers. <a href="#/docs/app/guides/draft-mode">Draft Mode</a> bypasses the cache entirely (no read or write).</p>
</blockquote>
<h3 id="optionsnextrevalidate"><code>options.next.revalidate</code></h3>
<pre data-lang="ts"><code>fetch(\`https://...\`, { next: { revalidate: false | 0 | number } })</code></pre>
<p>Set the cache lifetime of a resource (in seconds).</p>
<ul>
<li><strong><code>false</code></strong> - Cache the resource indefinitely. Semantically equivalent to <code>revalidate: Infinity</code>. The HTTP cache may evict older resources over time.</li>
<li><strong><code>0</code></strong> - Prevent the resource from being cached.</li>
<li><strong><code>number</code></strong> - (in seconds) Specify the resource should have a cache lifetime of at most <code>n</code> seconds.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If an individual <code>fetch()</code> request sets a <code>revalidate</code> number lower than the <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate">default <code>revalidate</code></a> of a route, the whole route revalidation interval will be decreased.</li>
<li>If two fetch requests with the same URL in the same route have different <code>revalidate</code> values, the lower value will be used.</li>
<li>Conflicting options such as <code>{ revalidate: 3600, cache: 'no-store' }</code> are not allowed, both will be ignored, and in development mode a warning will be printed to the terminal.</li>
</ul>
</blockquote>
<h3 id="optionsnexttags"><code>options.next.tags</code></h3>
<pre data-lang="ts"><code>fetch(\`https://...\`, { next: { tags: ['collection'] } })</code></pre>
<p>Set the cache tags of a resource. Data can then be revalidated on-demand using <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>. The max length for a custom tag is 256 characters and the max tag items is 128.</p>
<h2 id="memoization">Memoization</h2>
<p><code>fetch</code> requests using <code>GET</code> with the same URL and options are automatically <a href="#/docs/app/glossary#memoization">memoized</a> during a server render pass. If you call the same <code>fetch</code> in multiple Server Components, layouts, pages, <code>generateStaticParams</code> and <code>generateViewport</code>, Next.js executes it only once and shares the result. This is separate from persistent <a href="#/docs/app/getting-started/caching">caching</a>: memoization lasts only for a single render pass, while cached responses persist across requests.</p>
<p>To opt out, pass an <a href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController"><code>AbortController</code></a> signal to <code>fetch</code>:</p>
<pre data-lang="js"><code>const { signal } = new AbortController()
fetch(url, { signal })</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Memoization does not apply in <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, since they are not part of the React component tree.</p>
</blockquote>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="fetch-default-auto-no-cache-and-cache-no-store-not-showing-fresh-data-in-development">Fetch default <code>auto no cache</code> and <code>cache: 'no-store'</code> not showing fresh data in development</h3>
<p>Next.js caches <code>fetch</code> responses in Server Components across Hot Module Replacement (HMR) in local development for faster responses and to reduce costs for billed API calls.</p>
<p>By default, the <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">HMR cache</a> applies to all fetch requests, including those with the default <code>auto no cache</code> and <code>cache: 'no-store'</code> option. This means uncached requests will not show fresh data between HMR refreshes. However, the cache will be cleared on navigation or full-page reloads.</p>
<p>See the <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache"><code>serverComponentsHmrCache</code></a> docs for more information.</p>
<h3 id="hard-refresh-and-caching-in-development">Hard refresh and caching in development</h3>
<p>In development mode, if the request includes the <code>cache-control: no-cache</code> header, <code>options.cache</code>, <code>options.next.revalidate</code>, and <code>options.next.tags</code> are ignored, and the <code>fetch</code> request is served from the source.</p>
<p>Browsers typically include <code>cache-control: no-cache</code> when the cache is disabled in developer tools or during a hard refresh.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>fetch</code> introduced.</td>
</tr>
</tbody></table>
`
})
