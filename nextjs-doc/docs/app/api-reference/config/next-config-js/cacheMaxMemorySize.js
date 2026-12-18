registerDocument("/docs/app/api-reference/config/next-config-js/cacheMaxMemorySize", {
  ko: `<p><code>cacheMaxMemorySize</code>은 바이트에서 크기, in-memory 캐시의 각 Next.js 서버 인스턴스를 유지한다. 기본값은 50 MB입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheMaxMemorySize: 50 * 1024 * 1024, // 50 MB, the default
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheMaxMemorySize: 50 * 1024 * 1024, // 50 MB, the default
}

module.exports = nextConfig</code></pre>
<p>옵션 크기 두 개의 별도의 캐시</p>
<ul>
<li>사전 렌더링 된 페이지를 저장하는 서버 캐시, 핸들러 응답 및 최적화 된 이미지. <code>0</code>에 설정하면 사용자 정의 <code>cacheHandler</code>를 채택하면, 그래서 per-instance 복사보다 오히려 상점에 이동 읽습니다. <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">↗ custom cacheHandler</a></li>
<li><a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a> 뒤에 내장 핸들러. <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers">cacheHandlers</a>를 통해 자신의 핸들러를 등록하면 핸들러가 자신의 메모리를 관리하고이 옵션이 더 이상 적용되지 않습니다.</li>
</ul>
<p><code>cacheMaxMemorySize: 0</code>을 설정하면 in-memory 캐시 모두 비활성화합니다. <code>use cache</code>가 서버가 서버 환경에서 어떻게 동작하는지, 이는 요청 사이에 거의 살아남는 항목이 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>next dev</code>은 이 옵션에 관계없이 자체 메모리 캐시를 유지하므로 신속하게 다시로드합니다. 생산은 구성 된 값을 정확히 준수합니다.</p>
</blockquote>
`,
  en: `<p><code>cacheMaxMemorySize</code> sets the size, in bytes, of the in-memory cache each Next.js server instance keeps. It defaults to 50 MB.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheMaxMemorySize: 50 * 1024 * 1024, // 50 MB, the default
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheMaxMemorySize: 50 * 1024 * 1024, // 50 MB, the default
}

module.exports = nextConfig</code></pre>
<p>The option sizes two separate caches:</p>
<ul>
<li>The server cache that stores prerendered pages, route handler responses, and optimized images. Set this to <code>0</code> when adopting a <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">custom <code>cacheHandler</code></a>, so reads go to your store rather than a per-instance copy.</li>
<li>The built-in handler behind <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a>. If you register your own handler through <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers"><code>cacheHandlers</code></a>, that handler manages its own memory and this option no longer applies to it.</li>
</ul>
<p>Setting <code>cacheMaxMemorySize: 0</code> disables both in-memory caches. It is also a way to mimic how <code>use cache</code> behaves in a serverless environment, where entries rarely survive between requests.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>next dev</code> keeps its own in-memory cache regardless of this option, so reloads stay fast. Production honors the configured value exactly.</p>
</blockquote>
`
})
