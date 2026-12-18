registerDocument("/docs/app/api-reference/config/next-config-js/reactMaxHeadersLength", {
  ko: `<p>사전 렌더링 중 React는 응답에 추가될 수 있는 헤더를 방출할 수 있습니다. 이 기능은 글꼴, 스크립트, 스타일 시트와 같은 사전 로드 리소스를 허용하여 성능을 향상시킬 수 있습니다. 기본 값은 <code>6000</code>이지만 <code>next.config.js</code>의 <code>reactMaxHeadersLength</code> 옵션을 구성하여 이 값을 무시할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  reactMaxHeadersLength: 1000,
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 옵션은 App Router에서만 사용할 수 있습니다.</p>
</blockquote>
<p>브라우저와 서버 사이에 프록시 유형에 따라 헤더는 truncated 수 있습니다. 예를 들어, 긴 헤더를 지원하지 않는 역 프록시를 사용하는 경우, 헤더가 truncated지 확인하기 위해 낮은 값을 설정해야 합니다.</p>
`,
  en: `<p>During prerendering, React can emit headers that can be added to the response. These can be used to improve performance by allowing the browser to preload resources like fonts, scripts, and stylesheets. The default value is <code>6000</code>, but you can override this value by configuring the <code>reactMaxHeadersLength</code> option in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  reactMaxHeadersLength: 1000,
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This option is only available in App Router.</p>
</blockquote>
<p>Depending on the type of proxy between the browser and the server, the headers can be truncated. For example, if you are using a reverse proxy that doesn't support long headers, you should set a lower value to ensure that the headers are not truncated.</p>
`
})
