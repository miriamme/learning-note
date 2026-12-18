registerDocument("/docs/app/api-reference/config/next-config-js/outputHashSalt", {
  ko: `<p><code>outputHashSalt</code>은 구성 가능한 소금 문자열을 각 콘텐츠에 저장된 출력 파일명(chunks, Asset)에 통합하는 옵션입니다. 이 값은 모든 출력 해시를 변경할 수 있으며, 소스 파일을 수정하지 않고 배포할 수 없는 캐시된 자산을 유효하게 하는 것이 좋습니다.</p>
<p>출력 해시 소금을 구성하려면 <code>next.config.js</code>에서 <code>outputHashSalt</code>을 설정하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  outputHashSalt: 'my-deployment-salt',
}

module.exports = nextConfig</code></pre>
<p>Webpack과 Turbopack 번들러 모두 함께 작동합니다.</p>
<p><code>NEXT_HASH_SALT</code> 환경 변수는 동일한 용도로도 사용할 수 있습니다. 둘 다 놓을 때, 값은 유효 소금을 형성하기 위하여 concatenated (<code>outputHashSalt + NEXT_HASH_SALT</code>)입니다. 이 프로젝트는 환경 변수를 통해 빌드 시간에 주입 된 per-deployment salt를 구성하는 per-project salt를 결합 할 수 있습니다.</p>
<pre data-lang='bash title="Terminal"'><code>NEXT_HASH_SALT=my-deployment-salt next build</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>16.3.0</code></td>
<td><code>outputHashSalt</code> 추가되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>outputHashSalt</code> is an option that incorporates a configurable salt string into every content-addressed output filename (chunks, assets). Changing this value forces all output hashes to change, which is useful for invalidating cached assets across deployments without modifying source files.</p>
<p>To configure the output hash salt, set <code>outputHashSalt</code> in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  outputHashSalt: 'my-deployment-salt',
}

module.exports = nextConfig</code></pre>
<p>This works with both Webpack and Turbopack bundlers.</p>
<p>The <code>NEXT_HASH_SALT</code> environment variable can also be used for the same purpose. When both are set, the values are <strong>concatenated</strong> (<code>outputHashSalt + NEXT_HASH_SALT</code>) to form the effective salt. This lets you combine a per-project salt baked into the config with a per-deployment salt injected at build time via environment variable.</p>
<pre data-lang='bash title="Terminal"'><code>NEXT_HASH_SALT=my-deployment-salt next build</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>16.3.0</code></td>
<td><code>outputHashSalt</code> was added.</td>
</tr>
</tbody></table>
`
})
