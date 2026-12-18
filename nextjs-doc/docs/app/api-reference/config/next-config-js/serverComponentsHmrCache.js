registerDocument("/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>실험적인 <code>serverComponentsHmrCache</code> 옵션은 핫 모듈 교체 (HMR)의 서버 컴포넌트에 <code>fetch</code> 응답을 캐시 할 수 있습니다 로컬 개발에서 새로 고침. 이 결과가 빠른 응답으로 감소하고 청구 된 API 통화에 대한 비용을 절감합니다.</p>
<p>기본적으로 HMR 캐시는 <code>cache: 'no-store'</code> 옵션과 같은 모든 <code>fetch</code> 요청에 적용됩니다. 이것은 HMR의 신선한 데이터를 보여지지 않습니다. 그러나 캐시는 탐색 또는 전체 페이지 재로드에 명확하게됩니다.</p>
<p><code>serverComponentsHmrCache</code>을 <code>false</code>로 설정하여 HMR 캐시를 <code>next.config.js</code> 파일에서 비활성화 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsHmrCache: false, // defaults to true
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false, // defaults to true
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p>알아 두기</p>
<p>더 나은 관찰성을 위해, 우리는 개발 도중 콘솔에서 태치 캐시를 기록하고 놓는 <a href="#/docs/app/api-reference/config/next-config-js/logging">logging.fetches</a> 선택권을 사용하여 추천합니다.</p>
</blockquote>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The experimental <code>serverComponentsHmrCache</code> option allows you to cache <code>fetch</code> responses in Server Components across Hot Module Replacement (HMR) refreshes in local development. This results in faster responses and reduced costs for billed API calls.</p>
<p>By default, the HMR cache applies to all <code>fetch</code> requests, including those with the <code>cache: 'no-store'</code> option. This means uncached requests will not show fresh data between HMR refreshes. However, the cache will be cleared on navigation or full-page reloads.</p>
<p>You can disable the HMR cache by setting <code>serverComponentsHmrCache</code> to <code>false</code> in your <code>next.config.js</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsHmrCache: false, // defaults to true
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false, // defaults to true
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For better observability, we recommend using the <a href="#/docs/app/api-reference/config/next-config-js/logging"><code>logging.fetches</code></a> option which logs fetch cache hits and misses in the console during development.</p>
</blockquote>
`
})
