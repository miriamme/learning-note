registerDocument("/docs/pages/api-reference/config/next-config-js/compress", {
  ko: `<p>기본적으로, Next.js는 <code>next start</code> 또는 사용자 정의 서버를 사용할 때 <code>gzip</code> 렌더링 된 콘텐츠 및 정적 파일을 압축하는 것을 사용합니다. 이것은 압축이 형성되지 않는 애플리케이션에 최적화되어 있습니다. 압축이 이미 사용자 지정 서버를 통해 애플리케이션에 구성되면 Next.js는 압축을 추가하지 않습니다.</p>
<p>압축이 활성화되고 알고리즘이 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Encoding">Accept-Encoding</a> (브라우저 허용 옵션)과 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding">Content-Encoding</a> (현재 사용) 헤더를 응답에서 찾고 있는지 확인할 수 있습니다.</p>
<h2 id="disabling-compression">압축 해제</h2>
<p>압축을 해제하려면 <code>compress</code> 구성 옵션을 <code>false</code>로 설정하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compress: false,
}</code></pre>
<p>압축을 갖는 것은 대역폭 사용량을 줄이고 애플리케이션의 성능을 향상시킬 수 있도록 서버에서 구성 된 압축을 해제하지 않는 것이 좋습니다. 예를 들어, <a href="https://nginx.org/">nginx</a>를 사용하고 <code>brotli</code>로 전환하고 <code>compress</code> 옵션을 <code>false</code>로 설정하여 압축을 처리 할 수 있습니다.</p>
`,
  en: `<p>By default, Next.js uses <code>gzip</code> to compress rendered content and static files when using <code>next start</code> or a custom server. This is an optimization for applications that do not have compression configured. If compression is <em>already</em> configured in your application via a custom server, Next.js will not add compression.</p>
<p>You can check if compression is enabled and which algorithm is used by looking at the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Encoding"><code>Accept-Encoding</code></a> (browser accepted options) and <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding"><code>Content-Encoding</code></a> (currently used) headers in the response.</p>
<h2 id="disabling-compression">Disabling compression</h2>
<p>To disable <strong>compression</strong>, set the <code>compress</code> config option to <code>false</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  compress: false,
}</code></pre>
<p>We <strong>do not recommend disabling compression</strong> unless you have compression configured on your server, as compression reduces bandwidth usage and improves the performance of your application. For example, you're using <a href="https://nginx.org/">nginx</a> and want to switch to <code>brotli</code>, set the <code>compress</code> option to <code>false</code> to allow nginx to handle compression.</p>
`
})
