registerDocument("/docs/app/api-reference/config/next-config-js/supportsImmutableAssets", {
  ko: `<blockquote>
<p><strong>Attention:</strong></p>
<p>이 옵션은 주로 어댑터 저자에 대 한 예정 이다. 앱 개발자는 어댑터 특정 문제를 해결 하는 때만 설정 해야 합니다. <a href="#/docs/app/api-reference/adapters">↗ adapter</a></p>
<p>공급자 또는 어댑터가 지원하지 않을 때이 기능을 활성화하면 부서진 배포에서 발생할 수 있습니다.</p>
</blockquote>
<p>skew 보호가 활성화되면, 정적 자산 요청은 배포 특정 쿼리 매개 변수를 포함, 예를 들어:</p>
<pre data-lang="text"><code>GET https://foo.com/_next/static/chunks/0d_ks0ow7ur6m.js?dpl=&lt;unique-deployment-id&gt;</code></pre>
<p>한 downside는 브라우저가 각 새로운 배포 후 정적 자산을 다시 다운로드해야 할 것입니다. 자산이 변경되지 않을 때도.</p>
<p>Immutable static 자산은 <code>?dpl</code> 쿼리 매개 변수를 허용하고 해당 파일명에 의해 immutable 및 content-addressed 보장되는 정적 자산에 대한 omitted. 이 브라우저는 그 자산을 무한하게 캐시하고 이후 배포 중에 파일을 업로드 할 때 멈출 수 없는 정적 자산을 허용한다.</p>
<pre data-lang="text"><code>GET https://foo.com/_next/static/immutable/chunks/0d_ks0ow7ur6m.js</code></pre>
<p>어댑터가 지원할 때 이 구성 옵션을 사용할 수 있습니다. 어댑터가이 기능을 활성화하지 않은 경우,이 옵션에는 영향을 미치지 않습니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  supportsImmutableAssets: false,
}

module.exports = nextConfig</code></pre>
<p>어댑터의 이 기능을 지원하는 방법에 대한 자세한 내용은 지원 immutable static Asset을 참조하십시오. <a href="#/docs/app/api-reference/adapters/immutable-static-assets">↗ Supporting immutable static assets</a></p>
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
<td>immutable static 자산에 대한 지원 추가.</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p><strong>Attention:</strong></p>
<p>This option is primarily intended for <a href="#/docs/app/api-reference/adapters">adapter</a> authors.
App developers should only set it when troubleshooting adapter-specific issues.</p>
<p><strong>Enabling this feature when your provider or adapter does not support it can result in broken deployments.</strong></p>
</blockquote>
<p>When skew protection is enabled, static asset requests include a deployment-specific query parameter, for example:</p>
<pre data-lang="text"><code>GET https://foo.com/_next/static/chunks/0d_ks0ow7ur6m.js?dpl=&lt;unique-deployment-id&gt;</code></pre>
<p>One downside is that browsers have to download static assets again after each new deployment, even when those assets have not changed.</p>
<p>Immutable static assets allow the <code>?dpl</code> query parameter to be omitted for static assets that are guaranteed to be immutable and content-addressed by their filename. This lets browsers cache those assets indefinitely and allows unchanged static assets to be skipped when uploading files during subsequent deployments:</p>
<pre data-lang="text"><code>GET https://foo.com/_next/static/immutable/chunks/0d_ks0ow7ur6m.js</code></pre>
<p>You can use this config option to opt out of immutable static assets when your adapter has enabled support for them. If your adapter has not enabled this feature, this option has no effect:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  supportsImmutableAssets: false,
}

module.exports = nextConfig</code></pre>
<p>See <a href="#/docs/app/api-reference/adapters/immutable-static-assets">Supporting immutable static assets</a> for more information on how to support this feature in an adapter.</p>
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
<td>Added support for immutable static assets.</td>
</tr>
</tbody></table>
`
})
