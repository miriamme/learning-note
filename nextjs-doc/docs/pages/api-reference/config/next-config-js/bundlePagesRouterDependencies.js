registerDocument("/docs/pages/api-reference/config/next-config-js/bundlePagesRouterDependencies", {
  ko: `<p>페이지 라우터 애플리케이션에 대한 자동 서버 측 의존성 번들링을 가능하게 합니다. App Router에서 자동 의존성 번들링 일치.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<p><a href="#/docs/pages/api-reference/config/next-config-js/serverExternalPackages">serverExternalPackages</a> 옵션을 사용하여 번들 된 특정 패키지를 Explicitly opt-out.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td>실험에서 안정으로 이동. <code>bundlePagesExternals</code>에서 <code>bundlePagesRouterDependencies</code>로 이름을 변경</td>
</tr>
</tbody></table>
`,
  en: `<p>Enable automatic server-side dependency bundling for Pages Router applications. Matches the automatic dependency bundling in App Router.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig</code></pre>
<p>Explicitly opt-out certain packages from being bundled using the <a href="#/docs/pages/api-reference/config/next-config-js/serverExternalPackages"><code>serverExternalPackages</code></a> option.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td>Moved from experimental to stable. Renamed from <code>bundlePagesExternals</code> to <code>bundlePagesRouterDependencies</code></td>
</tr>
</tbody></table>
`
})
