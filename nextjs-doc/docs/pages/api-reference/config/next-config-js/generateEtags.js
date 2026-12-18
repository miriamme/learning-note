registerDocument("/docs/pages/api-reference/config/next-config-js/generateEtags", {
  ko: `<p>Next.js는 기본적으로 모든 페이지에 대한 <a href="https://en.wikipedia.org/wiki/HTTP_ETag">etags</a>를 생성합니다. 캐시 전략에 따라 HTML 페이지에 대한 etag 생성을 비활성화 할 수 있습니다.</p>
<p><code>next.config.js</code>을 열고 <code>generateEtags</code> 옵션을 비활성화하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  generateEtags: false,
}</code></pre>
`,
  en: `<p>Next.js will generate <a href="https://en.wikipedia.org/wiki/HTTP_ETag">etags</a> for every page by default. You may want to disable etag generation for HTML pages depending on your cache strategy.</p>
<p>Open <code>next.config.js</code> and disable the <code>generateEtags</code> option:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  generateEtags: false,
}</code></pre>
`
})
