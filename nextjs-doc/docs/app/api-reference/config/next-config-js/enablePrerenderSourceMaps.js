registerDocument("/docs/app/api-reference/config/next-config-js/enablePrerenderSourceMaps", {
  ko: `<p><code>enablePrerenderSourceMaps</code> 옵션은 <code>next build</code>의 사전 렌더링 단계 동안 Node.js 사용 기존 소스 맵을 허용합니다. 소스 맵이 유효 할 때 오류 스택 추적 포인트는 원본 소스 코드로 이동합니다. <code>true</code>에 기본값입니다.</p>
<p>이 옵션은 소스 맵을 생성하지 않습니다. Webpack은 기본적으로 서버 소스 맵을 생성하지 않습니다. 사전 렌더링 오류를 조사 할 때 생성하려면 <a href="#/docs/app/api-reference/cli/next#debugging-prerender-errors">next build --debug-prerender</a>을 사용하십시오.</p>
<p>그것을 비활성화하려면 <code>enablePrerenderSourceMaps</code>을 <code>false</code>로 설정하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  enablePrerenderSourceMaps: false,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={3} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  enablePrerenderSourceMaps: false,
}

module.exports = nextConfig</code></pre>
<h2 id="reference">레퍼런스</h2>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>enablePrerenderSourceMaps</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
</tbody></table>
<p>미리 렌더링하는 동안 소스 맵을 제거하면 메모리 사용을 줄일 수 있지만, 디버그에 오류를 제거 할 수 있습니다. <a href="#/docs/app/guides/memory-usage#disable-source-maps">↗ build memory usage</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>cacheComponents</code>가 활성화된지 여부에 관계없이 <code>true</code>로 기본 변경됩니다.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>enablePrerenderSourceMaps</code>는 <code>experimental.enablePrerenderSourceMaps</code>에서 최상위 활성화PrerenderSourceMaps 옵션을 옮겼습니다.</td>
</tr>
</tbody></table>
<ul>
<li>Memory 용법: 개발 및 생산에 있는 당신의 신청에 의해 이용된 기억을 낙관하십시오. <a href="#/docs/app/guides/memory-usage">↗ Memory Usage</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/productionBrowserSourceMaps">productionBrowserSourceMaps</a>: 생산 빌드 중에 브라우저 소스 맵 생성을 활성화합니다.</li>
</ul>
`,
  en: `<p>The <code>enablePrerenderSourceMaps</code> option lets Node.js use existing source maps during the prerender phase of <code>next build</code>. When source maps are available, error stack traces point to the original source code. It defaults to <code>true</code>.</p>
<p>This option does not generate source maps. Webpack does not generate server source maps by default. To generate them when investigating prerender errors, use <a href="#/docs/app/api-reference/cli/next#debugging-prerender-errors"><code>next build --debug-prerender</code></a>.</p>
<p>To disable it, set <code>enablePrerenderSourceMaps</code> to <code>false</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  enablePrerenderSourceMaps: false,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={3} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  enablePrerenderSourceMaps: false,
}

module.exports = nextConfig</code></pre>
<h2 id="reference">Reference</h2>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>enablePrerenderSourceMaps</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
</tbody></table>
<p>Disabling source maps during prerendering can reduce <a href="#/docs/app/guides/memory-usage#disable-source-maps">build memory usage</a>, but makes prerendering errors harder to debug.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>The default changed to <code>true</code>, regardless of whether <code>cacheComponents</code> is enabled.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>enablePrerenderSourceMaps</code> moved from <code>experimental.enablePrerenderSourceMaps</code> to the top-level <code>enablePrerenderSourceMaps</code> option.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/guides/memory-usage">Memory Usage</a>: Optimize memory used by your application in development and production.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/productionBrowserSourceMaps">productionBrowserSourceMaps</a>: Enables browser source map generation during the production build.</li>
</ul>
`
})
