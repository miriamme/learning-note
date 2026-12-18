registerDocument("/docs/app/api-reference/config/next-config-js/staleTimes", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>staleTimes</code>은 클라이언트 캐시의 페이지 세그먼트의 캐싱을 가능하게하는 실험적인 특징입니다. per-scope 클라이언트 stale 시간의 안정적인 대안을 위해, <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 및 <a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>를 가진 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>를 사용하십시오. <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<p>실험적인 기능을 활성화하고 실험적인 <code>staleTimes</code> 플래그를 설정하여 사용자 정의 유효성 시간을 제공 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
}

module.exports = nextConfig</code></pre>
<p><code>static</code> 및 <code>dynamic</code> 속성은 링크 prefetching의 다른 유형에 따라 시간 기간 (초)과 대응합니다. <a href="#/docs/app/api-reference/components/link#prefetch">↗ link prefetching</a></p>
<ul>
<li><code>dynamic</code> 속성은 페이지가 정적으로 생성되지 않았거나 완전히 미리 덮어 (<code>prefetch={true}</code>)를 사용할 때 사용됩니다.<ul>
<li>기본값: 0 초 (현금하지 않음)</li>
</ul>
</li>
<li><code>static</code> 속성은 <code>Link</code>에 <code>prefetch</code> prop이 <code>true</code>로 설정되거나 <a href="#/docs/app/api-reference/functions/use-router">router.prefetch</a>를 호출 할 때, <code>static</code>ally 생성 된 페이지에 사용됩니다.<ul>
<li>기본: 5 분</li>
</ul>
</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>로딩은 <code>static</code> 기간 동안 재사용할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ Loading boundaries</a></li>
<li>이 부분적인 렌더링에 영향을 미치지 않습니다. 공유 레이아웃은 모든 탐색에 자동으로 refetched되지 않습니다. 페이지 세그먼트 만 변경됩니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ partial rendering</a></li>
<li>이 변경되지 않습니다. / 앞으로 캐싱 행동을 방지하기 위해 레이아웃 이동을 방지하고 브라우저 스크롤 위치를 방지하기 위해. <a href="#/docs/app/glossary#client-cache">↗ back/forward caching</a></li>
</ul>
</blockquote>
<h3 id="version-history">버전 기록</h3>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>dynamic</code> <code>staleTimes</code>는 30s에서 0s로 변경됩니다.</td>
</tr>
<tr>
<td><code>v14.2.0</code></td>
<td>실험 <code>staleTimes</code> 도입.</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p><code>staleTimes</code> is an experimental feature that enables caching of page segments in the <a href="#/docs/app/glossary#client-cache">Client Cache</a>. For a stable alternative with per-scope client stale times, use <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> with <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>.</p>
<p>You can enable this experimental feature and provide custom revalidation times by setting the experimental <code>staleTimes</code> flag:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
}

module.exports = nextConfig</code></pre>
<p>The <code>static</code> and <code>dynamic</code> properties correspond with the time period (in seconds) based on different types of <a href="#/docs/app/api-reference/components/link#prefetch">link prefetching</a>.</p>
<ul>
<li>The <code>dynamic</code> property is used when the page is neither statically generated nor fully prefetched (e.g. with <code>prefetch={true}</code>).<ul>
<li>Default: 0 seconds (not cached)</li>
</ul>
</li>
<li>The <code>static</code> property is used for statically generated pages, or when the <code>prefetch</code> prop on <code>Link</code> is set to <code>true</code>, or when calling <a href="#/docs/app/api-reference/functions/use-router"><code>router.prefetch</code></a>.<ul>
<li>Default: 5 minutes</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/loading">Loading boundaries</a> are considered reusable for the <code>static</code> period defined in this configuration.</li>
<li>This doesn't affect <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">partial rendering</a>, <strong>meaning shared layouts won't automatically be refetched on every navigation, only the page segment that changes.</strong></li>
<li>This doesn't change <a href="#/docs/app/glossary#client-cache">back/forward caching</a> behavior to prevent layout shift and to prevent losing the browser scroll position.</li>
</ul>
</blockquote>
<h3 id="version-history">Version History</h3>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td>The <code>dynamic</code> <code>staleTimes</code> default changed from 30s to 0s.</td>
</tr>
<tr>
<td><code>v14.2.0</code></td>
<td>Experimental <code>staleTimes</code> introduced.</td>
</tr>
</tbody></table>
`
})
