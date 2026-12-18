registerDocument("/docs/app/api-reference/config/next-config-js/inlineCss", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>&lt;head&gt;</code>의 CSS를 인리싱하는 실험 지원. 이 플래그가 활성화되면 <code>&lt;link&gt;</code> 태그가 아닌 생성 된 <code>&lt;style&gt;</code> 태그가 생성 된 모든 장소를 생성합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="trade-offs">Trade-Offs</h2>
<ul>
<li>임베디드 CSS (Slidwind와 같은)를 사용하고 새로운 방문자에 대한 첫 번째 로드 성능을 최적화하려는 경우</li>
<li>방문자가 공유되고 캐시 된 stylesheets에서 혜택을 누리고 싶다면 Skip</li>
</ul>
<h3 id="when-inline-css-helps">CSS 도움말을 인라인 때</h3>
<p>정상적으로 브라우저는 HTML을 다운로드해야하며 CSS <code>&lt;link&gt;</code> 태그를 발견하고 렌더링 할 수 있기 전에 stylesheets를 요청합니다. Inlining은이 요청 폭포를 제거하므로 스타일은 HTML로 도착하므로 브라우저가 즉시 렌더링 할 수 있습니다. <a href="https://web.dev/learn/performance/optimize-resource-loading#inline_critical_css">↗ eliminates this request waterfall</a></p>
<p>이 혜택은 가장 강한:</p>
<ul>
<li><p>첫 번째 방문자 : CSS 파일이 렌더링 차단 된 이후, 인린싱은 처음 다운로드 지연을 제거하여 처음 방문자 경험. 캐시 된 stylesheets와 방문자를 반환하면이 혜택을 볼 수 없습니다.</p>
</li>
<li><p>성능 메트릭 : CSS 파일에 대한 추가 네트워크 요청을 제거함으로써 인린싱은 <a href="https://web.dev/articles/fcp">첫 번째 Contentful Paint (FCP)</a> 및 <a href="https://web.dev/articles/lcp">가장 큰 Contentful Paint (LCP)</a>를 크게 향상시킬 수 있습니다.</p>
</li>
<li><p>느린 연결: 높 부족 네트워크에 사용자를 위해, 각 추가 요구는 지연을 추가합니다. Inlining는 연결이 느리 때 가장 중요하게 하는 둥근 여행을 감소시킵니다.</p>
</li>
<li><p>Atomic CSS (Tailwind) : 유틸리티 - 첫 번째 프레임워크는 CSS를 작게 유지하면서 사용하는 클래스 만 생성됩니다. 페이지의 스타일은 페이지 복잡성에 비례적으로 성장하지 않습니다. 즉, 일반적으로 훨씬 UI가 구축하는 방법에 관계없이 컴팩트합니다. 이 작업을 수행하면 성능이 크게 HTML을 bloating하지 않고 혜택을 얻을 수 있습니다.</p>
</li>
</ul>
<h3 id="when-external-css-is-better">외부 CSS가 더 나은 때</h3>
<p>스타일은 HTML에서 별도로 캐시 할 수 없습니다. 모든 페이지로드는 동일한 CSS를 다시 다운로드합니다.</p>
<p>이 거래는 대부분의 문제:</p>
<ul>
<li><p>방문객을 반환 : 사이트가 반복적으로 캐시 된 외부 스타일 시트에서 혜택을받을 수있는 사용자. 인 링으로, 그들은 모든 방문에 스타일을 다시 다운로드합니다.</p>
</li>
<li><p>대형 CSS 번들: 외부 스타일 시트는 독립적으로 캐시하고 현대 인프라에서 효율적으로로드합니다. CSS는 모든 HTML 응답으로 도착하며, <a href="https://web.dev/articles/ttfb">Time to First Byte (TTFB)</a>로 증가하며, 캐싱 스타일에서 브라우저를 차단합니다. 이 거래는 작은 CSS (Slidwind 같은 원자 프레임워크)에 작동하지만 더 큰 번들을 위해 오버 헤드를 추가합니다 (부트 스트랩 또는 재료 UI와 같은 컴포넌트 라이브러리).</p>
</li>
<li><p>많은 페이지 공유 스타일: 외부 스타일 시트는 다른 페이지에 탐색 속도를 1 페이지에 캐시. 줄어든 스타일은 크로스 페이지 캐싱 혜택을 제공하지 않습니다.</p>
</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 현재 실험이며 알려진 제한이 있습니다.</p>
<ul>
<li>CSS inlining은 전 세계적으로 적용되며, 페이지에 설정할 수 없습니다.</li>
<li>스타일은 초기 페이지로드 중 복제됩니다. 한 번 SSR에 대한 <code>&lt;style&gt;</code> 태그 내에서 한 번 RSC 페이로드에서 한 번</li>
<li>사전 렌더링 된 페이지에 나선 할 때 스타일은 CSS 대신 <code>&lt;link&gt;</code> 태그를 사용하여 복제를 피하기 위해</li>
<li>이 기능은 개발 모드에서만 사용할 수 없으며 생산 빌드에서만 작동합니다.</li>
</ul>
</blockquote>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>Experimental support for inlining CSS in the <code>&lt;head&gt;</code>. When this flag is enabled, all places where we normally generate a <code>&lt;link&gt;</code> tag will instead have a generated <code>&lt;style&gt;</code> tag.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="trade-offs">Trade-Offs</h2>
<ul>
<li><strong>Enable</strong> if you use atomic CSS (like Tailwind) and want to optimize first-load performance for new visitors</li>
<li><strong>Skip</strong> if returning visitors are common and you want them to benefit from cached stylesheets</li>
</ul>
<h3 id="when-inline-css-helps">When Inline CSS Helps</h3>
<p>Normally, the browser must download HTML, parse it, discover CSS <code>&lt;link&gt;</code> tags, then request stylesheets before it can render. Inlining <a href="https://web.dev/learn/performance/optimize-resource-loading#inline_critical_css">eliminates this request waterfall</a>, so that styles arrive with the HTML, so the browser can render immediately.</p>
<p>This benefit is strongest with:</p>
<ul>
<li><p><strong>First-time visitors</strong>: Since CSS files are render-blocking, inlining eliminates the initial download delay that first-time visitors experience. Returning visitors with cached stylesheets won't see this benefit.</p>
</li>
<li><p><strong>Performance metrics</strong>: By removing additional network requests for CSS files, inlining can significantly improve <a href="https://web.dev/articles/fcp">First Contentful Paint (FCP)</a> and <a href="https://web.dev/articles/lcp">Largest Contentful Paint (LCP)</a>.</p>
</li>
<li><p><strong>Slow connections</strong>: For users on high-latency networks, each additional request adds delay. Inlining reduces round trips, which matters most when connections are slow.</p>
</li>
<li><p><strong>Atomic CSS (Tailwind)</strong>: Utility-first frameworks generate only the classes you use, keeping CSS small. The styles for a page don't grow proportionally with page complexity—they're typically compact regardless of how much UI you build. This makes inlining practical since you get the performance benefit without significantly bloating HTML.</p>
</li>
</ul>
<h3 id="when-external-css-is-better">When External CSS is Better</h3>
<p>Inlined styles cannot be cached separately from HTML. Every page load re-downloads the same CSS.</p>
<p>This trade-off matters most with:</p>
<ul>
<li><p><strong>Returning visitors</strong>: Users who visit your site repeatedly would benefit from cached external stylesheets. With inlining, they re-download styles on every visit.</p>
</li>
<li><p><strong>Large CSS bundles</strong>: External stylesheets cache independently and load efficiently on modern infrastructure. Inlined CSS arrives with every HTML response, increasing <a href="https://web.dev/articles/ttfb">Time to First Byte (TTFB)</a> and preventing browsers from caching styles separately. This trade-off works for small CSS (atomic frameworks like Tailwind), but adds overhead for larger bundles (component libraries like Bootstrap or Material UI).</p>
</li>
<li><p><strong>Many pages sharing styles</strong>: External stylesheets cached on one page speed up navigation to other pages. Inlined styles provide no cross-page caching benefit.</p>
</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This feature is currently experimental and has some known limitations:</p>
<ul>
<li>CSS inlining is applied globally and cannot be configured on a per-page basis</li>
<li>Styles are duplicated during initial page load - once within <code>&lt;style&gt;</code> tags for SSR and once in the RSC payload</li>
<li>When navigating to prerendered pages, styles will use <code>&lt;link&gt;</code> tags instead of inline CSS to avoid duplication</li>
<li>This feature is not available in development mode and only works in production builds</li>
</ul>
</blockquote>
`
})
