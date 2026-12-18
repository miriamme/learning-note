registerDocument("/docs/pages/api-reference/config/next-config-js/poweredByHeader", {
  ko: `<p>기본적으로 Next.js는 <code>x-powered-by</code> 헤더를 추가합니다. 이 중 선택하기 위해 <code>next.config.js</code>를 열고 <code>poweredByHeader</code> 구성을 비활성화하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  poweredByHeader: false,
}</code></pre>
`,
  en: `<p>By default Next.js will add the <code>x-powered-by</code> header. To opt-out of it, open <code>next.config.js</code> and disable the <code>poweredByHeader</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  poweredByHeader: false,
}</code></pre>
`
})
