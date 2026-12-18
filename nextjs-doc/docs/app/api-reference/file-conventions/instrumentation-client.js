registerDocument("/docs/app/api-reference/file-conventions/instrumentation-client", {
  ko: `<p><code>instrumentation-client.js|ts</code> 파일은 모니터링, 분석 코드 및 애플리케이션 전에 실행되는 다른 부작용을 대화식으로 추가 할 수 있습니다. 이 기능은 성능 추적, 오류 모니터링, polyfills, 또는 기타 클라이언트 측 관측 도구 설정에 유용합니다.</p>
<p>그것을 사용하려면 애플리케이션의 루트 또는 <code>src</code> 폴더 내부에 파일을 배치하십시오.</p>
<h2 id="usage">사용법</h2>
<p>서버 측 계측과는 달리 특정 기능을 내보내는 것은 필요하지 않습니다. 파일에서 직접 모니터링 코드를 작성할 수 있습니다. <a href="#/docs/app/guides/instrumentation">↗ server-side instrumentation</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>// Set up performance monitoring
performance.mark('app-init')

// Initialize analytics
console.log('Analytics initialized')

// Set up error tracking
window.addEventListener('error', (event) =&gt; {
  // Send to your error tracking service
  reportError(event.error)
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>// Set up performance monitoring
performance.mark('app-init')

// Initialize analytics
console.log('Analytics initialized')

// Set up error tracking
window.addEventListener('error', (event) =&gt; {
  // Send to your error tracking service
  reportError(event.error)
})</code></pre>
<p>오류 처리 : 기기 코드를 둘러싼 시험 배치 블록을 구현하여 강력한 모니터링을 보장합니다. 이로 인해 다른 계측 기능에 영향을 미치는 개별 추적 실패를 방지합니다.</p>
<h2 id="router-navigation-tracking">라우터 탐색 추적</h2>
<p>앱 라우터 탐색 시작을 관찰 할 <code>onRouterTransitionStart</code>을 내보내는 수 있습니다.</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>export function onRouterTransitionStart(
  url: string,
  navigationType: 'push' | 'replace' | 'traverse'
) {
  console.log(url, navigationType)
}</code></pre>
<p>추가 라우터 전환 정보는 실험입니다. 3 <code>event</code> 인수를 수신할 수 있습니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    instrumentationClientRouterTransitionEvents: true,
  },
}

export default nextConfig</code></pre>
<p>이 이벤트는 이동 메타 데이터 및 소스 컨텍스트가 탐색이 파견 될 때 포함:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import type { RouterTransitionStartEvent, RouterTransitionType } from 'next'

export function onRouterTransitionStart(
  url: string,
  navigationType: RouterTransitionType,
  { id, timestamp, fromRoutes, prefetchIntent }: RouterTransitionStartEvent
) {
  console.log(id, timestamp, url, navigationType, fromRoutes, prefetchIntent)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>export function onRouterTransitionStart(url, navigationType, event) {
  console.log(
    event.id,
    event.timestamp,
    url,
    navigationType,
    event.fromRoutes,
    event.prefetchIntent
  )
}</code></pre>
<p><code>onRouterTransitionStart</code>는 다음과 같습니다.</p>
<ul>
<li><code>url: string</code> - 탐색된 URL</li>
<li><code>navigationType: 'push' | 'replace' | 'traverse'</code> - 항법의 유형</li>
<li><code>event.id</code> - 이 전환을위한 이벤트에 의해 공유 된 opaque ID</li>
<li><code>event.timestamp</code> - 밀리 초에 프레임워크 캡처 유닉스 타임스탬프</li>
<li><code>event.fromRoutes</code> - 항법의 앞에 보이는 경로 본. 1 차적인 <code>children</code> 경로은 첫번째로, deterministic 순서에 있는 평행한 구멍에 의해 뒤에 따릅니다</li>
<li><code>event.prefetchIntent</code> - 링크 탐색을 위해, 클릭된 링크가 <code>full</code> 프리피칭 (<code>full</code>), 사용 자동 프리피칭 (<code>auto</code>)를 요청하거나 prefetching (<code>none</code>)을 요청하지 않았다. 관련 링크가없는 탐색 (programmatic <code>router.push()</code> / <code>router.replace()</code> 또는 브라우저 백 / 앞으로) 이것은 <code>null</code>이므로 링크가 사전 인텐트가 적용되지 않기 때문에</li>
</ul>
<p>Route 항목 사용 파일 시스템 스타일 패턴, 그래서 <code>/blog/hello</code>에서 내비게이션은 <code>/blog/[slug]</code>을보고 할 수 있습니다.</p>
<p>Hook 오류가 격리되어 탐색이나 기타 후크에 영향을 미치지 않습니다.</p>
<h2 id="performance-considerations">성능 고려사항</h2>
<p>경량 계측 코드를 유지하십시오.</p>
<p>Next.js는 개발 초기화 시간을 모니터링하고 16ms보다 길어지며 부드러운 페이지 로딩에 영향을 줄 수 있습니다.</p>
<h2 id="execution-timing">실행 타이밍</h2>
<p><code>instrumentation-client.js</code> 파일은 애플리케이션 수명주기의 특정 지점에서 실행합니다.</p>
<ol>
<li>HTML 문서가 로드된 후</li>
<li>React 하이드레이션 시작</li>
<li>사용자 상호 작용이 가능하기 전에</li>
</ol>
<p>이 타이밍은 초기 애플리케이션 수명주기 이벤트를 캡처해야하는 오류 추적, 분석 및 성능 모니터링을 설정하는 데 이상적입니다.</p>
<p>비동기만, 최고 수준의 코드는 하이드레이션의 앞에 완료에 보장됩니다. 비동기 작업이 시작되었습니다 (<code>Promise</code>, <code>import()</code> 또는 최고 수준의 <code>await</code>)은 기다리고 있으며 하이드레이션가 시작된 후 해결 될 수 있으므로 화재 및 잊어로 치료하십시오. 부품이 실행되기 전에 무언가가 있어야 할 때 <a href="#/docs/app/api-reference/file-conventions/instrumentation-client#polyfills">Polyfills</a>의 동기 패턴 중 하나를 사용하십시오.</p>
<h2 id="see-also">자주 묻는 질문</h2>
<p><code>next.config.js</code> 플러그인 (예를 들어, <code>withSentry</code>처럼 래퍼는 <a href="#/docs/app/api-reference/config/next-config-js/instrumentationClientInject">instrumentationClientInject</a> 옵션을 통해 자신의 클라이언트 계측 모듈을 등록 할 수 있습니다. 이 파일 앞에 주사된 단위는, 배열 순서에서, 이고, 동일한 대패 전환 시작 걸이를 내보내기할지도 모릅니다. Application code는 이 파일 컨벤션을 직접 사용해야 합니다.</p>
<h2 id="examples">예제</h2>
<h3 id="error-tracking">오류 추적</h3>
<p>React의 앞에 오류 추적을 초기화하고 더 나은 디버깅 컨텍스트를 위한 탐색 빵크램을 추가합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import Monitor from './lib/monitoring'

Monitor.initialize()

export function onRouterTransitionStart(url: string) {
  Monitor.pushEvent({
    message: \`Navigation to \${url}\`,
    category: 'navigation',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>import Monitor from './lib/monitoring'

Monitor.initialize()

export function onRouterTransitionStart(url) {
  Monitor.pushEvent({
    message: \`Navigation to \${url}\`,
    category: 'navigation',
  })
}</code></pre>
<h3 id="analytics-tracking">Analytics 추적</h3>
<p>Analytics 및 추적 탐색 이벤트를 사용자 행동 분석에 대한 상세한 메타데이터로 초기화합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import { analytics } from './lib/analytics'

analytics.init()

export function onRouterTransitionStart(url: string, navigationType: string) {
  analytics.track('page_navigation', {
    url,
    type: navigationType,
    timestamp: Date.now(),
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>import { analytics } from './lib/analytics'

analytics.init()

export function onRouterTransitionStart(url, navigationType) {
  analytics.track('page_navigation', {
    url,
    type: navigationType,
    timestamp: Date.now(),
  })
}</code></pre>
<h3 id="performance-monitoring">성능 모니터링</h3>
<p>Performance Observer API 및 성능표로 대화형 및 탐색 성능에 대한 시간을 추적합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>const startTime = performance.now()

const observer = new PerformanceObserver(
  (list: PerformanceObserverEntryList) =&gt; {
    for (const entry of list.getEntries()) {
      if (entry instanceof PerformanceNavigationTiming) {
        console.log('Time to Interactive:', entry.loadEventEnd - startTime)
      }
    }
  }
)

observer.observe({ entryTypes: ['navigation'] })

export function onRouterTransitionStart(url: string) {
  performance.mark(\`nav-start-\${url}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>const startTime = performance.now()

const observer = new PerformanceObserver((list) =&gt; {
  for (const entry of list.getEntries()) {
    if (entry instanceof PerformanceNavigationTiming) {
      console.log('Time to Interactive:', entry.loadEventEnd - startTime)
    }
  }
})

observer.observe({ entryTypes: ['navigation'] })

export function onRouterTransitionStart(url) {
  performance.mark(\`nav-start-\${url}\`)
}</code></pre>
<h3 id="polyfills">Polyfills</h3>
<p><a href="#/docs/app/api-reference/file-conventions/instrumentation-client#execution-timing">실행 타이밍</a>에 주목해 낸 것처럼, 동시에, 하이드레이션 이전에 최고 수준의 코드가 실행되므로, 조건 <code>import()</code> 또는 최고 수준의 <code>await</code>는 하이드레이션가 이미 시작된 후 해결될 수 있습니다.</p>
<p>폴리필을 보장하기 위해 컴포넌트가 실행되기 전에 적용되며, 특성 감지 후 동기로 가져 오기를 지정합니다. 가져오기이 정적이기 때문에, 폴리필은 모든 방문자에게 배를 웁니다.</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import ResizeObserverPolyfill from './lib/polyfills/resize-observer'

if (!window.ResizeObserver) {
  window.ResizeObserver = ResizeObserverPolyfill
}</code></pre>
<p>조건 <code>import()</code>을 가진 polyfill를 여기에서 적재하지 마십시오. 가져오기품은 불을 위해, 그래서 polyfill는 하이드레이션 후에 이미 시작될지도 모릅니다, 당신의 성분을 위해 너무 늦게 일 수 있습니다:</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>// Avoid: the dynamic import is fire-and-forget, so \`ResizeObserver\`
// may still be undefined when your components run.
if (!window.ResizeObserver) {
  import('./lib/polyfills/resize-observer').then((mod) =&gt; {
    window.ResizeObserver = mod.default
  })
}</code></pre>
<p>수요에 적재되는 모든 경우, 특징을 사용하는 코드에서 polyfilling을 선호합니다. 그와 다른 전략을 위한 <a href="#/docs/architecture/supported-browsers#custom-polyfills">사용자 정의 Polyfills</a>를 보십시오.</p>
<p>Next.js는 이미 많은 용도로 사용되는 폴리필 (<code>fetch</code>, <code>URL</code> 및 <code>Object.assign</code>)의 기본을 주사하여 필요한 브라우저에 대해 기본으로 사용해야 합니다. <a href="#/docs/architecture/supported-browsers#polyfills">↗ widely used polyfills</a></p>
<h2 id="version-history">버전의 역사</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>Experimental Router transition 시작 이벤트 소개</td>
</tr>
<tr>
<td><code>v15.3</code></td>
<td><code>instrumentation-client</code> 소개</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>instrumentation-client.js|ts</code> file allows you to add monitoring, analytics code, and other side-effects that run before your application becomes interactive. This is useful for setting up performance tracking, error monitoring, polyfills, or any other client-side observability tools.</p>
<p>To use it, place the file in the <strong>root</strong> of your application or inside a <code>src</code> folder.</p>
<h2 id="usage">Usage</h2>
<p>Unlike <a href="#/docs/app/guides/instrumentation">server-side instrumentation</a>, you do not need to export any specific functions. You can write your monitoring code directly in the file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>// Set up performance monitoring
performance.mark('app-init')

// Initialize analytics
console.log('Analytics initialized')

// Set up error tracking
window.addEventListener('error', (event) =&gt; {
  // Send to your error tracking service
  reportError(event.error)
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>// Set up performance monitoring
performance.mark('app-init')

// Initialize analytics
console.log('Analytics initialized')

// Set up error tracking
window.addEventListener('error', (event) =&gt; {
  // Send to your error tracking service
  reportError(event.error)
})</code></pre>
<p><strong>Error handling:</strong> Implement try-catch blocks around your instrumentation code to ensure robust monitoring. This prevents individual tracking failures from affecting other instrumentation features.</p>
<h2 id="router-navigation-tracking">Router navigation tracking</h2>
<p>You can export <code>onRouterTransitionStart</code> to observe the start of App Router navigations:</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>export function onRouterTransitionStart(
  url: string,
  navigationType: 'push' | 'replace' | 'traverse'
) {
  console.log(url, navigationType)
}</code></pre>
<p>Additional router transition information is experimental. Enable it to receive a third <code>event</code> argument:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    instrumentationClientRouterTransitionEvents: true,
  },
}

export default nextConfig</code></pre>
<p>The event includes the transition metadata and source context known when the navigation is dispatched:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import type { RouterTransitionStartEvent, RouterTransitionType } from 'next'

export function onRouterTransitionStart(
  url: string,
  navigationType: RouterTransitionType,
  { id, timestamp, fromRoutes, prefetchIntent }: RouterTransitionStartEvent
) {
  console.log(id, timestamp, url, navigationType, fromRoutes, prefetchIntent)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>export function onRouterTransitionStart(url, navigationType, event) {
  console.log(
    event.id,
    event.timestamp,
    url,
    navigationType,
    event.fromRoutes,
    event.prefetchIntent
  )
}</code></pre>
<p><code>onRouterTransitionStart</code> receives:</p>
<ul>
<li><code>url: string</code> - The URL being navigated to</li>
<li><code>navigationType: 'push' | 'replace' | 'traverse'</code> - The type of navigation</li>
<li><code>event.id</code> - An opaque ID shared by events for this transition</li>
<li><code>event.timestamp</code> - A framework-captured Unix timestamp in milliseconds</li>
<li><code>event.fromRoutes</code> - Route patterns visible before navigation. The primary <code>children</code> route is first, followed by parallel slots in deterministic order</li>
<li><code>event.prefetchIntent</code> - For link navigations, whether the clicked link requested full prefetching (<code>full</code>), used automatic prefetching (<code>auto</code>), or did not request prefetching (<code>none</code>). For navigations with no associated link (programmatic <code>router.push()</code>/<code>router.replace()</code>, or browser back/forward) this is <code>null</code>, since no link prefetch intent applies</li>
</ul>
<p>Route entries use filesystem-style patterns, so a navigation away from <code>/blog/hello</code> may report <code>/blog/[slug]</code>.</p>
<p>Hook errors are isolated and do not affect navigation or other hooks.</p>
<h2 id="performance-considerations">Performance considerations</h2>
<p>Keep instrumentation code lightweight.</p>
<p>Next.js monitors initialization time in development and will log warnings if it takes longer than 16ms, which could impact smooth page loading.</p>
<h2 id="execution-timing">Execution timing</h2>
<p>The <code>instrumentation-client.js</code> file executes at a specific point in the application lifecycle:</p>
<ol>
<li><strong>After</strong> the HTML document is loaded</li>
<li><strong>Before</strong> React hydration begins</li>
<li><strong>Before</strong> user interactions are possible</li>
</ol>
<p>This timing makes it ideal for setting up error tracking, analytics, and performance monitoring that needs to capture early application lifecycle events.</p>
<p>Only synchronous, top-level code is guaranteed to complete before hydration. Asynchronous work started here (a <code>Promise</code>, <code>import()</code>, or top-level <code>await</code>) is not awaited and may resolve after hydration has begun, so treat it as fire-and-forget. When something must be in place before your components run, use one of the synchronous patterns in <a href="#/docs/app/api-reference/file-conventions/instrumentation-client#polyfills">Polyfills</a>.</p>
<h2 id="see-also">See also</h2>
<p><code>next.config.js</code> plugins (for example, wrappers like <code>withSentry</code>) can register their own client instrumentation module via the <a href="#/docs/app/api-reference/config/next-config-js/instrumentationClientInject"><code>instrumentationClientInject</code></a> option. Injected modules run before this file, in array order, and may export the same router transition start hook. Application code should continue to use this file convention directly.</p>
<h2 id="examples">Examples</h2>
<h3 id="error-tracking">Error tracking</h3>
<p>Initialize error tracking before React starts and add navigation breadcrumbs for better debugging context.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import Monitor from './lib/monitoring'

Monitor.initialize()

export function onRouterTransitionStart(url: string) {
  Monitor.pushEvent({
    message: \`Navigation to \${url}\`,
    category: 'navigation',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>import Monitor from './lib/monitoring'

Monitor.initialize()

export function onRouterTransitionStart(url) {
  Monitor.pushEvent({
    message: \`Navigation to \${url}\`,
    category: 'navigation',
  })
}</code></pre>
<h3 id="analytics-tracking">Analytics tracking</h3>
<p>Initialize analytics and track navigation events with detailed metadata for user behavior analysis.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import { analytics } from './lib/analytics'

analytics.init()

export function onRouterTransitionStart(url: string, navigationType: string) {
  analytics.track('page_navigation', {
    url,
    type: navigationType,
    timestamp: Date.now(),
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>import { analytics } from './lib/analytics'

analytics.init()

export function onRouterTransitionStart(url, navigationType) {
  analytics.track('page_navigation', {
    url,
    type: navigationType,
    timestamp: Date.now(),
  })
}</code></pre>
<h3 id="performance-monitoring">Performance monitoring</h3>
<p>Track Time to Interactive and navigation performance using the Performance Observer API and performance marks.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>const startTime = performance.now()

const observer = new PerformanceObserver(
  (list: PerformanceObserverEntryList) =&gt; {
    for (const entry of list.getEntries()) {
      if (entry instanceof PerformanceNavigationTiming) {
        console.log('Time to Interactive:', entry.loadEventEnd - startTime)
      }
    }
  }
)

observer.observe({ entryTypes: ['navigation'] })

export function onRouterTransitionStart(url: string) {
  performance.mark(\`nav-start-\${url}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="instrumentation-client.js"'><code>const startTime = performance.now()

const observer = new PerformanceObserver((list) =&gt; {
  for (const entry of list.getEntries()) {
    if (entry instanceof PerformanceNavigationTiming) {
      console.log('Time to Interactive:', entry.loadEventEnd - startTime)
    }
  }
})

observer.observe({ entryTypes: ['navigation'] })

export function onRouterTransitionStart(url) {
  performance.mark(\`nav-start-\${url}\`)
}</code></pre>
<h3 id="polyfills">Polyfills</h3>
<p>As noted in <a href="#/docs/app/api-reference/file-conventions/instrumentation-client#execution-timing">Execution timing</a>, only synchronous, top-level code here runs before hydration, so a conditional <code>import()</code> or top-level <code>await</code> may resolve after hydration has already started.</p>
<p>To guarantee a polyfill is applied before your components run, statically import it and apply it synchronously after feature detection. Because the import is static, the polyfill ships to every visitor:</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>import ResizeObserverPolyfill from './lib/polyfills/resize-observer'

if (!window.ResizeObserver) {
  window.ResizeObserver = ResizeObserverPolyfill
}</code></pre>
<p>Avoid loading a polyfill with a conditional <code>import()</code> here. The import is fire-and-forget, so the polyfill may be applied after hydration has already begun, which can be too late for your components:</p>
<pre data-lang='ts title="instrumentation-client.ts"'><code>// Avoid: the dynamic import is fire-and-forget, so \`ResizeObserver\`
// may still be undefined when your components run.
if (!window.ResizeObserver) {
  import('./lib/polyfills/resize-observer').then((mod) =&gt; {
    window.ResizeObserver = mod.default
  })
}</code></pre>
<p>For anything loaded on demand, prefer polyfilling in the code that uses the feature. See <a href="#/docs/architecture/supported-browsers#custom-polyfills">Custom Polyfills</a> for that and other strategies.</p>
<p>Next.js already injects a baseline of <a href="#/docs/architecture/supported-browsers#polyfills">widely used polyfills</a> (such as <code>fetch</code>, <code>URL</code>, and <code>Object.assign</code>) for the browsers that need them, so you only need to add polyfills for features outside that baseline.</p>
<h2 id="version-history">Version history</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td>Experimental router transition start event introduced</td>
</tr>
<tr>
<td><code>v15.3</code></td>
<td><code>instrumentation-client</code> introduced</td>
</tr>
</tbody></table>
`
})
