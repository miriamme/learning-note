registerDocument("/docs/pages/api-reference/config/next-config-js/onDemandEntries", {
  ko: `<p>Next.js는 서버가 어떻게 흩어지거나 개발중인 메모리 내장 페이지를 유지하는지 몇 가지 옵션을 노출합니다.</p>
<p>기본값을 변경하려면 <code>next.config.js</code>을 열고 <code>onDemandEntries</code> 구성을 추가하십시오.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  onDemandEntries: {
    // period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 2,
  },
}</code></pre>
`,
  en: `<p>Next.js exposes some options that give you some control over how the server will dispose or keep in memory built pages in development.</p>
<p>To change the defaults, open <code>next.config.js</code> and add the <code>onDemandEntries</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  onDemandEntries: {
    // period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 2,
  },
}</code></pre>
`
})
