registerDocument("/docs/pages/api-reference/config/next-config-js/productionBrowserSourceMaps", {
  ko: `<p>소스 맵은 기본적으로 개발 중에 활성화됩니다. 생산 빌드 중, 구성 플래그를 가진 특정 선택이 아닌 클라이언트의 소스를 누출하는 것을 방지하는 것은 불가능합니다.</p>
<p>Next.js는 생성물 구조 중 브라우저 소스 맵 생성을 활성화하기 위해 사용할 수 있는 구성 플래그를 제공합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  productionBrowserSourceMaps: true,
}</code></pre>
<p><code>productionBrowserSourceMaps</code> 옵션이 활성화되면 소스 맵은 JavaScript 파일과 동일한 디렉터리에서 출력됩니다. Next.js는 요청시 자동으로이 파일을 제공합니다.</p>
<ul>
<li>소스 맵 추가는 <code>next build</code> 시간을 증가시킬 수 있습니다.</li>
<li><code>next build</code>의 메모리 사용 증가</li>
</ul>
`,
  en: `<p>Source Maps are enabled by default during development. During production builds, they are disabled to prevent you leaking your source on the client, unless you specifically opt-in with the configuration flag.</p>
<p>Next.js provides a configuration flag you can use to enable browser source map generation during the production build:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  productionBrowserSourceMaps: true,
}</code></pre>
<p>When the <code>productionBrowserSourceMaps</code> option is enabled, the source maps will be output in the same directory as the JavaScript files. Next.js will automatically serve these files when requested.</p>
<ul>
<li>Adding source maps can increase <code>next build</code> time</li>
<li>Increases memory usage during <code>next build</code></li>
</ul>
`
})
