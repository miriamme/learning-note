registerDocument("/docs/app/api-reference/config/next-config-js/expireTime", {
  ko: `<p>사용자 정의 <code>stale-while-revalidate</code> 만료 시간을 지정할 수 있습니다. CDNs는 ISR 활성화 페이지에 대한 <code>Cache-Control</code> 헤더에서 소비합니다.</p>
<p><code>next.config.js</code>을 열고 <code>expireTime</code> 구성을 추가합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  // one hour in seconds
  expireTime: 3600,
}</code></pre>
<p><code>Cache-Control</code> 헤더를 전송하면 만료된 시간이 특정 재검증 기간에 따라 계산됩니다.</p>
<p>예를 들어, 경로에 15 분의 재검증이 있고 만료된 시간은 생성된 <code>Cache-Control</code> 헤더가 <code>s-maxage=900, stale-while-revalidate=2700</code>이므로 구성 만료 시간보다 15 분 미만의 stale을 유지할 수 있습니다.</p>
`,
  en: `<p>You can specify a custom <code>stale-while-revalidate</code> expire time for CDNs to consume in the <code>Cache-Control</code> header for ISR enabled pages.</p>
<p>Open <code>next.config.js</code> and add the <code>expireTime</code> config:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  // one hour in seconds
  expireTime: 3600,
}</code></pre>
<p>Now when sending the <code>Cache-Control</code> header the expire time will be calculated depending on the specific revalidate period.</p>
<p>For example, if you have a revalidate of 15 minutes on a path and the expire time is one hour the generated <code>Cache-Control</code> header will be <code>s-maxage=900, stale-while-revalidate=2700</code> so that it can stay stale for 15 minutes less than the configured expire time.</p>
`
})
