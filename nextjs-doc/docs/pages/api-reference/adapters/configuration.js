registerDocument("/docs/pages/api-reference/adapters/configuration", {
  ko: `<p>어댑터를 사용하려면 <code>adapterPath</code>의 어댑터 모듈에 경로를 지정하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  adapterPath: require.resolve('./my-adapter.js'),
}

module.exports = nextConfig</code></pre>
<p>또는 <code>NEXT_ADAPTER_PATH</code>은 배포 플랫폼에서 Zero-config 사용량을 설정할 수 있습니다.</p>
`,
  en: `<p>To use an adapter, specify the path to your adapter module in <code>adapterPath</code>:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  adapterPath: require.resolve('./my-adapter.js'),
}

module.exports = nextConfig</code></pre>
<p>Alternatively <code>NEXT_ADAPTER_PATH</code> can be set to enable zero-config usage in deployment platforms.</p>
`
})
