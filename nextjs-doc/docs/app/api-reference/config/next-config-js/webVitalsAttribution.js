registerDocument("/docs/app/api-reference/config/next-config-js/webVitalsAttribution", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>Web Vitals와 관련된 문제를 디버깅 할 때, 우리는 문제가의 소스를 핀으로 할 수 있다면 종종 도움이된다. 예를 들어, Cumulative Layout Shift (CLS)의 경우 단일 최대 레이아웃 이동이 발생했을 때 교대 한 첫 번째 요소를 알고 싶을 수 있습니다. 또는, 가장 큰 Contentful Paint (LCP)의 경우, 우리는 페이지에 LCP와 일치하는 요소를 식별 할 수 있습니다. LCP 요소가 이미지 리소스의 URL을 알고 있다면 우리가 최적화해야 할 자산을 찾을 수 있습니다.</p>
<p>웹 비틀즈 점수에 가장 큰 기여자를 지정하는 aka <a href="https://github.com/GoogleChrome/web-vitals/blob/4ca38ae64b8d1e899028c692f94d4c56acfc996c/README.md#attribution">attribution</a>은 <a href="https://developer.mozilla.org/docs/Web/API/PerformanceEventTiming">PerformanceEventTiming</a>, <a href="https://developer.mozilla.org/docs/Web/API/PerformanceNavigationTiming">PerformanceNavigationTiming</a> 및 <a href="https://developer.mozilla.org/docs/Web/API/PerformanceResourceTiming">PerformanceResourceTiming</a>에 대한 항목과 같은 더 심층 정보를 얻을 수 있습니다.</p>
<p>속성은 다음의 기본값으로 비활성화되지만 <code>next.config.js</code>에서 다음을 지정하여 메트릭 당 활성화 될 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    webVitalsAttribution: ['CLS', 'LCP'],
  },
}</code></pre>
<p>유효 attribution 값은 <a href="https://github.com/vercel/next.js/blob/442378d21dd56d6e769863eb8c2cb521a463a2e0/packages/next/shared/lib/utils.ts#L43">NextWebVitalsMetric</a> 유형에 지정된 모든 <code>web-vitals</code> 미터입니다.</p>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>When debugging issues related to Web Vitals, it is often helpful if we can pinpoint the source of the problem.
For example, in the case of Cumulative Layout Shift (CLS), we might want to know the first element that shifted when the single largest layout shift occurred.
Or, in the case of Largest Contentful Paint (LCP), we might want to identify the element corresponding to the LCP for the page.
If the LCP element is an image, knowing the URL of the image resource can help us locate the asset we need to optimize.</p>
<p>Pinpointing the biggest contributor to the Web Vitals score, aka <a href="https://github.com/GoogleChrome/web-vitals/blob/4ca38ae64b8d1e899028c692f94d4c56acfc996c/README.md#attribution">attribution</a>,
allows us to obtain more in-depth information like entries for <a href="https://developer.mozilla.org/docs/Web/API/PerformanceEventTiming">PerformanceEventTiming</a>, <a href="https://developer.mozilla.org/docs/Web/API/PerformanceNavigationTiming">PerformanceNavigationTiming</a> and <a href="https://developer.mozilla.org/docs/Web/API/PerformanceResourceTiming">PerformanceResourceTiming</a>.</p>
<p>Attribution is disabled by default in Next.js but can be enabled <strong>per metric</strong> by specifying the following in <code>next.config.js</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    webVitalsAttribution: ['CLS', 'LCP'],
  },
}</code></pre>
<p>Valid attribution values are all <code>web-vitals</code> metrics specified in the <a href="https://github.com/vercel/next.js/blob/442378d21dd56d6e769863eb8c2cb521a463a2e0/packages/next/shared/lib/utils.ts#L43"><code>NextWebVitalsMetric</code></a> type.</p>
`
})
