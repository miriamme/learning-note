registerDocument("/docs/app/guides/analytics", {
  ko: `<p>Next.js는 측정 및 보고 성능 측정을 위한 내장 지원이 있습니다. <a href="#/docs/app/api-reference/functions/use-report-web-vitals">useReportWebVitals</a> Hook을 사용하여 보고, 또는 대안으로 관리할 수 있습니다. Vercel은 관리 서비스를 제공하여 자동적으로 수집하고 측정을 시각화합니다. <a href="https://vercel.com/analytics?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">↗ managed service</a></p>
<h2 id="client-instrumentation">고객 계측</h2>
<p>더 고급 분석 및 모니터링 필요시 Next.js는 애플리케이션의 프론트엔드 코드가 실행되기 전에 실행되는 <code>instrumentation-client.js|ts</code> 파일을 제공합니다. 글로벌 분석, 오류 추적, 또는 성능 모니터링 도구를 설정하는 데 이상적입니다.</p>
<p>그것을 사용하려면, 애플리케이션의 루트 디렉터리에 <code>instrumentation-client.js</code> 또는 <code>instrumentation-client.ts</code> 파일을 만듭니다.</p>
<pre data-lang='js title="instrumentation-client.js"'><code>// Initialize analytics before the app starts
console.log('Analytics initialized')

// Set up global error tracking
window.addEventListener('error', (event) =&gt; {
  // Send to your error tracking service
  reportError(event.error)
})</code></pre>
<h2 id="build-your-own">자신을 구축</h2>
<pre data-lang='jsx title="app/_components/web-vitals.js"'><code>'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) =&gt; {
    console.log(metric)
  })
}</code></pre>
<pre data-lang='jsx title="app/layout.js"'><code>import { WebVitals } from './_components/web-vitals'

export default function Layout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;WebVitals /&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><code>useReportWebVitals</code> 후크는 클라이언트 컴포넌트에서 사용되어야하며 <code>WebVitals</code> 컴포넌트에 대한 별도의 파일을 <code>'use client'</code>를 상단에 가져 오기 전에 사용합니다. 이 컴포넌트는 루트 레이아웃에 가져가 클라이언트 경계를 유지하고이 모듈과 그 가져오기에 제한.</p>
</blockquote>
<p>API 참조를 더 많은 정보를 볼 수 있습니다. <a href="#/docs/app/api-reference/functions/use-report-web-vitals">↗ API 레퍼런스</a></p>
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
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/_components/web-vitals.tsx"'><code>'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) =&gt; {
    switch (metric.name) {
      case 'FCP': {
        // handle FCP results
      }
      case 'LCP': {
        // handle LCP results
      }
      // ...
    }
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/_components/web-vitals.js"'><code>'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) =&gt; {
    switch (metric.name) {
      case 'FCP': {
        // handle FCP results
      }
      case 'LCP': {
        // handle LCP results
      }
      // ...
    }
  })
}</code></pre>
<h2 id="sending-results-to-external-systems">외부 시스템에 결과를 보냅니다.</h2>
<p>당신은 당신의 사이트에 실제 사용자 성능을 측정하고 추적 할 수 있는 모든 엔드 포인트에 결과를 보낼 수 있습니다. 예를 들어:</p>
<pre data-lang="js"><code>useReportWebVitals((metric) =&gt; {
  const body = JSON.stringify(metric)
  const url = 'https://example.com/analytics'

  // Use \`navigator.sendBeacon()\` if available, falling back to \`fetch()\`.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, body)
  } else {
    fetch(url, { body, method: 'POST', keepalive: true })
  }
})</code></pre>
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
  en: `<p>Next.js has built-in support for measuring and reporting performance metrics. You can either use the <a href="#/docs/app/api-reference/functions/use-report-web-vitals"><code>useReportWebVitals</code></a> hook to manage reporting yourself, or alternatively, Vercel provides a <a href="https://vercel.com/analytics?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">managed service</a> to automatically collect and visualize metrics for you.</p>
<h2 id="client-instrumentation">Client Instrumentation</h2>
<p>For more advanced analytics and monitoring needs, Next.js provides a <code>instrumentation-client.js|ts</code> file that runs before your application's frontend code starts executing. This is ideal for setting up global analytics, error tracking, or performance monitoring tools.</p>
<p>To use it, create an <code>instrumentation-client.js</code> or <code>instrumentation-client.ts</code> file in your application's root directory:</p>
<pre data-lang='js title="instrumentation-client.js"'><code>// Initialize analytics before the app starts
console.log('Analytics initialized')

// Set up global error tracking
window.addEventListener('error', (event) =&gt; {
  // Send to your error tracking service
  reportError(event.error)
})</code></pre>
<h2 id="build-your-own">Build Your Own</h2>
<pre data-lang='jsx title="app/_components/web-vitals.js"'><code>'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) =&gt; {
    console.log(metric)
  })
}</code></pre>
<pre data-lang='jsx title="app/layout.js"'><code>import { WebVitals } from './_components/web-vitals'

export default function Layout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;WebVitals /&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>Since the <code>useReportWebVitals</code> hook must be used in a Client Component, create a separate file for the <code>WebVitals</code> component with <code>'use client'</code> at the top, before any imports. Import this component into the root layout to keep the client boundary limited to this module and its imports.</p>
</blockquote>
<p>View the <a href="#/docs/app/api-reference/functions/use-report-web-vitals">API Reference</a> for more information.</p>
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
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/_components/web-vitals.tsx"'><code>'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) =&gt; {
    switch (metric.name) {
      case 'FCP': {
        // handle FCP results
      }
      case 'LCP': {
        // handle LCP results
      }
      // ...
    }
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/_components/web-vitals.js"'><code>'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) =&gt; {
    switch (metric.name) {
      case 'FCP': {
        // handle FCP results
      }
      case 'LCP': {
        // handle LCP results
      }
      // ...
    }
  })
}</code></pre>
<h2 id="sending-results-to-external-systems">Sending results to external systems</h2>
<p>You can send results to any endpoint to measure and track
real user performance on your site. For example:</p>
<pre data-lang="js"><code>useReportWebVitals((metric) =&gt; {
  const body = JSON.stringify(metric)
  const url = 'https://example.com/analytics'

  // Use \`navigator.sendBeacon()\` if available, falling back to \`fetch()\`.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, body)
  } else {
    fetch(url, { body, method: 'POST', keepalive: true })
  }
})</code></pre>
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
