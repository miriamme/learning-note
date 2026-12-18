registerDocument("/docs/pages/api-reference/functions/use-report-web-vitals", {
  ko: `<p><code>useReportWebVitals</code> 후크는 <a href="https://web.dev/vitals/">Core Web Vitals</a>를 보고, 분석 서비스와 함께 사용할 수 있습니다.</p>
<p><code>useReportWebVitals</code>로 전달된 새로운 기능은 해당 포인트까지 사용할 수 있는 메트릭스로 호출됩니다. 복제된 데이터를 방지하기 위해 콜백 함수 참조가 변경되지 않도록 합니다(아래 코드 예에서 표시된 것처럼).</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useReportWebVitals } from 'next/web-vitals'

const logWebVitals = (metric) =&gt; {
  console.log(metric)
}

function MyApp({ Component, pageProps }) {
  useReportWebVitals(logWebVitals)

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h2 id="usereportwebvitals">useReportWebVitals</h2>
<p>Hook의 인수로 전달된 <code>metric</code> 객체는 다음과 같은 속성의 수로 구성됩니다.</p>
<ul>
<li><code>id</code>: 현재 페이지 부하의 상황에 있는 미터를 위한 유일한 식별자</li>
<li><code>name</code>: 성능 메트릭의 <code>name</code>. 가능한 값은 웹 애플리케이션에 <a href="#/docs/pages/api-reference/functions/use-report-web-vitals#web-vitals">Web Vitals</a> 메트릭 (TTFB, FCP, LCP, INP, CLS)의 이름을 포함합니다.</li>
<li><code>delta</code>: 현재 값과 미터의 이전 값의 차이. 값은 일반적으로 밀리 초에서이며, 미터의 값을 초과하는 시간을 나타냅니다.</li>
<li><code>entries</code>: 미터와 관련된 성능 항목의 배열. 이 <code>entries</code>은 미터와 관련된 성능 이벤트에 대한 자세한 정보를 제공합니다. <a href="https://developer.mozilla.org/docs/Web/API/PerformanceEntry">↗ Performance Entries</a></li>
<li><code>navigationType</code>: metric collection을 트리거한 네비게이션 타입의 표시 Values는 <a href="https://developer.mozilla.org/docs/Web/API/PerformanceNavigationTiming/type">PerformanceNavigationTiming.type</a>에서 파생되며 <code>"navigate"</code>, <code>"reload"</code>, <code>"prerender"</code>, <code>"back-forward"</code> (<code>"back_forward"</code>에서 정상화), <code>"back-forward-cache"</code> (BFCache 복원), <code>"restore"</code> (Discard 후에 복원 된 페이지) 및 <code>"soft-navigation"</code>을 포함 할 수 있습니다.</li>
<li><code>navigationId</code>: 미터가 측정된 항법의 ID.</li>
<li><code>navigationURL</code>: 메트릭이 측정된 네비게이션의 URL. 이 URL이 다시 변경된 후, 메트릭이 보고될 수 있기 때문에 부드러운 네비게이션에 특히 유용합니다.</li>
<li><code>navigationStartTime</code>: 미터가 측정된 항법의 시작 시간.</li>
<li><code>navigationInteractionId</code>: 부드러운 탐색을 위해, 탐색을 트리거하는 상호 작용 ID.</li>
<li><code>rating</code>: 미터값의 품질 <code>rating</code>, 성능 평가를 제공합니다. 가능한 값은 <code>"good"</code>, <code>"needs-improvement"</code>, <code>"poor"</code>입니다. <code>rating</code>은 일반적으로 허용되거나 하위 선택적 성능을 나타내는 사전 정의 임계 값에 대한 메트릭 값을 비교하여 결정됩니다.</li>
<li><code>value</code>: 실제 <code>value</code> 또는 성능 입력의 지속 시간, 일반적으로 밀리 초. <code>value</code>은 미터로 추적되는 성능 측면의 정량 측정을 제공합니다. <code>value</code>의 소스는 특정 미터에 따라 측정되며 다양한 성능 API에서 제공 할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/API/Performance_API">↗ Performance API</a></li>
</ul>
<h2 id="web-vitals">Web Vitals</h2>
<p>웹 비틀은 웹 페이지의 사용자 경험을 캡처하는 데 도움이되는 유용한 메트릭스 세트입니다. 다음 웹 핵심은 모두 포함됩니다. <a href="https://web.dev/vitals/">↗ Web Vitals</a></p>
<ul>
<li>첫 바이트 (TTFB)에 시간 <a href="https://developer.mozilla.org/docs/Glossary/Time_to_first_byte">↗ Time to First Byte</a></li>
<li>첫 번째 Contentful Paint (FCP) <a href="https://developer.mozilla.org/docs/Glossary/First_contentful_paint">↗ First Contentful Paint</a></li>
<li>가장 큰 Contentful Paint (LCP) <a href="https://web.dev/lcp/">↗ Largest Contentful Paint</a></li>
<li><a href="https://web.dev/cls/">Cumulative Layout Shift</a> (CLS)</li>
<li>다음 페인트 (INP)에 상호 작용 <a href="https://web.dev/inp/">↗ Interaction to Next Paint</a></li>
</ul>
<p><code>name</code> 속성을 사용하여 이러한 미터의 모든 결과를 처리 할 수 있습니다.</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useReportWebVitals } from 'next/web-vitals'

const handleWebVitals = (metric) =&gt; {
  switch (metric.name) {
    case 'FCP': {
      // handle FCP results
    }
    case 'LCP': {
      // handle LCP results
    }
    // ...
  }
}

function MyApp({ Component, pageProps }) {
  useReportWebVitals(handleWebVitals)

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h2 id="custom-metrics">Custom Metrics</h2>
<p>위에 나열된 핵심 메트릭 외에도, 페이지에 hydrate 및 렌더링을 측정하는 몇 가지 추가 사용자 정의 메트릭이 있습니다.</p>
<ul>
<li><code>Next.js-hydration</code>: 시간이 걸리는 시간의 길이 시작 및 완료 하이드레이션 (ms에서)</li>
<li><code>Next.js-route-change-to-render</code>: 시간이 길에 따라 경로 변경 후 렌더링을 시작하려면 페이지가 걸립니다 (ms에서)</li>
<li><code>Next.js-render</code>: 시간이 길에 따라 렌더링을 완료하는 페이지에 걸리는 시간의 길이 (ms에서)</li>
</ul>
<p>Next.js는 <code>pages/_app</code>에서 내보내기 된 <code>reportWebVitals</code> 기능에 이러한 사용자 정의 미터를보고 <code>useReportWebVitals</code>에 위 나열 된 웹 비틀을보고합니다. 각 항목 포인트는 자체 세트를보고 있으므로 <code>reportWebVitals</code>을 두 번 수신 할 수 있습니다. <a href="#/docs/pages/api-reference/functions/use-report-web-vitals#web-vitals">↗ Web Vitals</a></p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useReportWebVitals } from 'next/web-vitals'

const logWebVitals = (metric) =&gt; {
  console.log(metric)
}

export default function MyApp({ Component, pageProps }) {
  useReportWebVitals(logWebVitals)

  return &lt;Component {...pageProps} /&gt;
}

export function reportWebVitals(metric) {
  switch (metric.name) {
    case 'Next.js-hydration':
      // handle hydration results
      break
    case 'Next.js-route-change-to-render':
      // handle route-change to render results
      break
    case 'Next.js-render':
      // handle render results
      break
    default:
      break
  }
}</code></pre>
<p>이 메트릭스는 사용자 Timing API를 지원하는 모든 브라우저에서 작동합니다. <a href="https://caniuse.com/#feat=user-timing">↗ User Timing API</a></p>
<h2 id="sending-results-to-external-systems">외부 시스템에 결과를 보냅니다.</h2>
<p>당신은 당신의 사이트에 실제 사용자 성능을 측정하고 추적 할 수 있는 모든 엔드 포인트에 결과를 보낼 수 있습니다. 예를 들어:</p>
<pre data-lang="js"><code>function postWebVitals(metric) {
  const body = JSON.stringify(metric)
  const url = 'https://example.com/analytics'

  // Use \`navigator.sendBeacon()\` if available, falling back to \`fetch()\`.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, body)
  } else {
    fetch(url, { body, method: 'POST', keepalive: true })
  }
}

useReportWebVitals(postWebVitals)</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>id</code> 값을 사용하여 <a href="https://analytics.google.com/analytics/web/">Google Analytics</a>를 사용하면 메트릭 배포를 수동으로 구성할 수 있습니다 (퍼센트일 등)</p>
</blockquote>
<blockquote>
<pre data-lang="js"><code>useReportWebVitals((metric) =&gt; {
  // Use \`window.gtag\` if you initialized Google Analytics as this example:
  // https://github.com/vercel/next.js/blob/canary/examples/with-google-analytics
  window.gtag('event', metric.name, {
    value: Math.round(
      metric.name === 'CLS' ? metric.value * 1000 : metric.value
    ), // values must be integers
    event_label: metric.id, // id unique to current page load
    non_interaction: true, // avoids affecting bounce rate.
  })
})</code></pre>
<p>Google Analytics에 대한 자세한 내용을 읽어 보세요. <a href="https://github.com/GoogleChrome/web-vitals#send-the-results-to-google-analytics">↗ sending results to Google Analytics</a></p>
</blockquote>
`,
  en: `<p>The <code>useReportWebVitals</code> hook allows you to report <a href="https://web.dev/vitals/">Core Web Vitals</a>, and can be used in combination with your analytics service.</p>
<p>New functions passed to <code>useReportWebVitals</code> are called with the available metrics up to that point. To prevent reporting duplicated data, ensure that the callback function reference does not change (as shown in the code examples below).</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useReportWebVitals } from 'next/web-vitals'

const logWebVitals = (metric) =&gt; {
  console.log(metric)
}

function MyApp({ Component, pageProps }) {
  useReportWebVitals(logWebVitals)

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h2 id="usereportwebvitals">useReportWebVitals</h2>
<p>The <code>metric</code> object passed as the hook's argument consists of a number of properties:</p>
<ul>
<li><code>id</code>: Unique identifier for the metric in the context of the current page load</li>
<li><code>name</code>: The name of the performance metric. Possible values include names of <a href="#/docs/pages/api-reference/functions/use-report-web-vitals#web-vitals">Web Vitals</a> metrics (TTFB, FCP, LCP, INP, CLS) specific to a web application.</li>
<li><code>delta</code>: The difference between the current value and the previous value of the metric. The value is typically in milliseconds and represents the change in the metric's value over time.</li>
<li><code>entries</code>: An array of <a href="https://developer.mozilla.org/docs/Web/API/PerformanceEntry">Performance Entries</a> associated with the metric. These entries provide detailed information about the performance events related to the metric.</li>
<li><code>navigationType</code>: Indicates the navigation type that triggered metric collection. Values are derived from <a href="https://developer.mozilla.org/docs/Web/API/PerformanceNavigationTiming/type">PerformanceNavigationTiming.type</a> and may include <code>"navigate"</code>, <code>"reload"</code>, <code>"prerender"</code>, <code>"back-forward"</code> (normalized from <code>"back_forward"</code>), <code>"back-forward-cache"</code> (BFCache restore), <code>"restore"</code> (page restored after discard), and <code>"soft-navigation"</code>.</li>
<li><code>navigationId</code>: The ID of the navigation for which the metric was measured.</li>
<li><code>navigationURL</code>: The URL of the navigation for which the metric was measured. This is especially useful for soft navigations because a metric may be reported after the URL has changed again.</li>
<li><code>navigationStartTime</code>: The start time of the navigation for which the metric was measured.</li>
<li><code>navigationInteractionId</code>: For soft navigations, the interaction ID that triggered the navigation.</li>
<li><code>rating</code>: A qualitative rating of the metric value, providing an assessment of the performance. Possible values are <code>"good"</code>, <code>"needs-improvement"</code>, and <code>"poor"</code>. The rating is typically determined by comparing the metric value against predefined thresholds that indicate acceptable or suboptimal performance.</li>
<li><code>value</code>: The actual value or duration of the performance entry, typically in milliseconds. The value provides a quantitative measure of the performance aspect being tracked by the metric. The source of the value depends on the specific metric being measured and can come from various <a href="https://developer.mozilla.org/docs/Web/API/Performance_API">Performance API</a>s.</li>
</ul>
<h2 id="web-vitals">Web Vitals</h2>
<p><a href="https://web.dev/vitals/">Web Vitals</a> are a set of useful metrics that aim to capture the user
experience of a web page. The following web vitals are all included:</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Glossary/Time_to_first_byte">Time to First Byte</a> (TTFB)</li>
<li><a href="https://developer.mozilla.org/docs/Glossary/First_contentful_paint">First Contentful Paint</a> (FCP)</li>
<li><a href="https://web.dev/lcp/">Largest Contentful Paint</a> (LCP)</li>
<li><a href="https://web.dev/cls/">Cumulative Layout Shift</a> (CLS)</li>
<li><a href="https://web.dev/inp/">Interaction to Next Paint</a> (INP)</li>
</ul>
<p>You can handle all the results of these metrics using the <code>name</code> property.</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useReportWebVitals } from 'next/web-vitals'

const handleWebVitals = (metric) =&gt; {
  switch (metric.name) {
    case 'FCP': {
      // handle FCP results
    }
    case 'LCP': {
      // handle LCP results
    }
    // ...
  }
}

function MyApp({ Component, pageProps }) {
  useReportWebVitals(handleWebVitals)

  return &lt;Component {...pageProps} /&gt;
}</code></pre>
<h2 id="custom-metrics">Custom Metrics</h2>
<p>In addition to the core metrics listed above, there are some additional custom metrics that
measure the time it takes for the page to hydrate and render:</p>
<ul>
<li><code>Next.js-hydration</code>: Length of time it takes for the page to start and finish hydrating (in ms)</li>
<li><code>Next.js-route-change-to-render</code>: Length of time it takes for a page to start rendering after a
route change (in ms)</li>
<li><code>Next.js-render</code>: Length of time it takes for a page to finish render after a route change (in ms)</li>
</ul>
<p>Next.js reports these custom metrics to the <code>reportWebVitals</code> function exported from
<code>pages/_app</code>, and reports the <a href="#/docs/pages/api-reference/functions/use-report-web-vitals#web-vitals">Web Vitals</a> listed above to <code>useReportWebVitals</code>.
Each entry point reports its own set, so export <code>reportWebVitals</code> alongside the hook to
receive both:</p>
<pre data-lang='jsx title="pages/_app.js"'><code>import { useReportWebVitals } from 'next/web-vitals'

const logWebVitals = (metric) =&gt; {
  console.log(metric)
}

export default function MyApp({ Component, pageProps }) {
  useReportWebVitals(logWebVitals)

  return &lt;Component {...pageProps} /&gt;
}

export function reportWebVitals(metric) {
  switch (metric.name) {
    case 'Next.js-hydration':
      // handle hydration results
      break
    case 'Next.js-route-change-to-render':
      // handle route-change to render results
      break
    case 'Next.js-render':
      // handle render results
      break
    default:
      break
  }
}</code></pre>
<p>These metrics work in all browsers that support the <a href="https://caniuse.com/#feat=user-timing">User Timing API</a>.</p>
<h2 id="sending-results-to-external-systems">Sending results to external systems</h2>
<p>You can send results to any endpoint to measure and track
real user performance on your site. For example:</p>
<pre data-lang="js"><code>function postWebVitals(metric) {
  const body = JSON.stringify(metric)
  const url = 'https://example.com/analytics'

  // Use \`navigator.sendBeacon()\` if available, falling back to \`fetch()\`.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, body)
  } else {
    fetch(url, { body, method: 'POST', keepalive: true })
  }
}

useReportWebVitals(postWebVitals)</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you use <a href="https://analytics.google.com/analytics/web/">Google Analytics</a>, using the
<code>id</code> value can allow you to construct metric distributions manually (to calculate percentiles,
etc.)</p>
</blockquote>
<blockquote>
<pre data-lang="js"><code>useReportWebVitals((metric) =&gt; {
  // Use \`window.gtag\` if you initialized Google Analytics as this example:
  // https://github.com/vercel/next.js/blob/canary/examples/with-google-analytics
  window.gtag('event', metric.name, {
    value: Math.round(
      metric.name === 'CLS' ? metric.value * 1000 : metric.value
    ), // values must be integers
    event_label: metric.id, // id unique to current page load
    non_interaction: true, // avoids affecting bounce rate.
  })
})</code></pre>
<p>Read more about <a href="https://github.com/GoogleChrome/web-vitals#send-the-results-to-google-analytics">sending results to Google Analytics</a>.</p>
</blockquote>
`
})
