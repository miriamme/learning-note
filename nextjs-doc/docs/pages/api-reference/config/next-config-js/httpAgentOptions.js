registerDocument("/docs/pages/api-reference/config/next-config-js/httpAgentOptions", {
  ko: `<p>이전 18 Next.js 버전에서 <a href="#/docs/architecture/supported-browsers#polyfills">undici</a>로 자동적으로 polyfills <code>fetch()</code>를 자동적으로 다루고, 기본적으로 <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Keep-Alive">HTTP Keep-Alive</a>를 활성화합니다.</p>
<p>서버 측에서 모든 <code>fetch()</code> 통화에 대한 HTTP Keep-Alive를 비활성화하려면 <code>next.config.js</code>를 열고 <code>httpAgentOptions</code> 구성을 추가하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  httpAgentOptions: {
    keepAlive: false,
  },
}</code></pre>
`,
  en: `<p>In Node.js versions prior to 18, Next.js automatically polyfills <code>fetch()</code> with <a href="#/docs/architecture/supported-browsers#polyfills">undici</a> and enables <a href="https://developer.mozilla.org/docs/Web/HTTP/Headers/Keep-Alive">HTTP Keep-Alive</a> by default.</p>
<p>To disable HTTP Keep-Alive for all <code>fetch()</code> calls on the server-side, open <code>next.config.js</code> and add the <code>httpAgentOptions</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  httpAgentOptions: {
    keepAlive: false,
  },
}</code></pre>
`
})
