registerDocument("/docs/app/api-reference/config/next-config-js/useOffline", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><a href="#/docs/app/api-reference/functions/use-offline">useOffline</a> 구성 옵션은 오프라인 연결 감지 및 자동 재시동을 가능하게 합니다. 고장된 항법, 프리피치, 서버 작업 요청. 활성화되면, 클라이언트 컴포넌트에서 현재 오프라인 상태를 읽는 <code>useOffline</code> 후크를 노출시킵니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useOffline: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    useOffline: true,
  },
}</code></pre>
<p>활성화되면 Next.js가:</p>
<ul>
<li>브라우저의 <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/offline_event">offline</a> 및 <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/online_event">online</a> 이벤트를 들어 연결성을 추적합니다.</li>
<li>네트워크 고장을 탐색, prefetch 및 Server Action 요청에서 탐지합니다.</li>
<li>오프라인 동안 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD">HEAD</a> 요청을 사용하여 연결을위한 오염.</li>
<li>자동 재시동 차단된 요청은 한 번 연결이 복원됩니다.</li>
<li><code>next/offline</code>에서 <a href="#/docs/app/api-reference/functions/use-offline">useOffline</a> 후크를 사용할 수 있습니다.</li>
</ul>
<h2 id="how-retry-works">재량 작업</h2>
<p>오프라인 상태는 두 가지 경로 중 하나를 통해 입력됩니다.</p>
<ul>
<li>브라우저 이벤트. Next.js는 <code>window.addEventListener('offline', ...)</code> 리리스를 등록합니다. OS가 네트워크 인터페이스를 다운으로 보고 즉시 차단합니다.</li>
<li>실패 프레임워크 요청. 비-부담, 비-시간 초과 오류가 오프라인 모듈로 호출되는 모든 탐색, 사전피치 또는 서버 작업 요청. 브라우저가 <code>navigator.onLine === true</code>을 보고하는 경우를 잡지만 실제 요청은 원래에 도달 할 수 없습니다 (자막한 DNS, 죽은 상류).</li>
</ul>
<blockquote>
<p>알아 두기</p>
<ul>
<li>자신의 <code>fetch()</code> 통화는 실패할 때 오프라인 상태로 입력하지 않으며, 재발하지 않습니다. 항법, 프리피치 및 서버 작업 요청만 가능합니다.</li>
<li>응답없이 실패하는 프레임워크 요청은 연결성 검사를 시작합니다. 원인은 무엇입니까. 이 브라우저 블록이 포함 된 요청은 CORS가 실패한 다른 기원과 같은. 확인 후 성공 및 요청은 다시 시도됩니다. 다른 근원으로 리디렉션하는 링크를 위해 <code>&lt;a&gt;</code> 태그를 사용합니다. <a href="#/docs/app/api-reference/components/link#linking-to-route-handlers-and-downloads">Route Handlers 및 다운로드 링크</a> 참조.</li>
</ul>
</blockquote>
<p>오프라인 상태에 한 번, polling loop는 연결이 반환된 것을 확인하기 위해 트리를 합니다.</p>
<h3 id="the-connectivity-check">연결 체크</h3>
<p>각 검사는 RSC 헤더 세트를 가진 현재 페이지의 URL에 단 하나 <code>HEAD</code> 요구, 동일한 엔드포인트 항법 사용. 요구는 200 ms 후에 낙관됩니다.</p>
<p>두 가지 결과가 "온라인":</p>
<ol>
<li>fetch는 일반적으로 해결합니다.</li>
<li>200 ms timeout은 요청을 낙관합니다. 진정한 오프라인 요청은 거의 즉시 (DNS 또는 TCP 오류)가 실패하므로 TCP 핸디케이크가 성공한 200ms에서 여전히 종료되고 서버가 도달 할 수 있습니다.</li>
</ol>
<p>다른 모든 거부는 다음 검사를 계획합니다. 오프라인 기간 동안 성공적인 프레임워크 fetch (navigation, prefetch, Server Action)도 온라인으로 다시 국가를 플리핑합니다.</p>
<h3 id="backoff">백오프</h3>
<p>체크 사이 지연은, exponential 아닙니다, 3 초에 모자를 씌우는:</p>
<table>
<thead>
<tr>
<th>Attempt</th>
<th>다음 체크 전에 지연</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>500ms</td>
</tr>
<tr>
<td>2</td>
<td>1 s</td>
</tr>
<tr>
<td>3</td>
<td>2 s</td>
</tr>
<tr>
<td>4과 후</td>
<td>3 s</td>
</tr>
</tbody></table>
<p>브라우저의 <code>online</code> 이벤트 단락 현재 대기를 대기하고 즉시 연결 체크를 실행합니다. 연결은 다음 예정된 진드기를 기다리지 않고 감지됩니다.</p>
<h3 id="giving-up">이름 *</h3>
<p>오염 루프는 자체에 포기하지 않습니다. 3초 캡에서 체크가 성공하거나 페이지의 언로드까지 계속됩니다. 시간 동안 오프라인으로 이동한 장치와 연결이 되면 오염 루프가 정상적으로 작동하고 해결됩니다.</p>
<h3 id="retry-of-framework-requests">프레임워크 요청의 재시</h3>
<p>오프라인 상태는 활성이지만, 모든 탐색, 프리피치 또는 서버 작업이 성공할 때 다음 연결 체크를 기다립니다. 체크가 성공하면 요청이 한 번 실행됩니다. 추가 백 오프가 적용됩니다.</p>
<p>네트워크 오류가 실패하면 앱이 오프라인 상태와 오염 루프가 다시 시작됩니다.</p>
<h3 id="traffic-at-reconnection">재연결에 대한 트래픽</h3>
<p>단일 클라이언트는 그것의 근원에 대하여 교통의 runaway 파열을 일으키지 않습니다:</p>
<ul>
<li>클라이언트가 오프라인이지만, <code>fetch()</code>은 브라우저의 네트워크 레이어에서 로컬로 거부합니다. 요청은 절대로 원산지에 도달하지 않습니다.</li>
<li>polling loop는 한 번에 <code>HEAD</code> 요청을 문제로 3 초에 캡핑 된 지연. 다른 프레임워크 요청은 오프라인 기간 동안 기원으로 전송되지 않습니다.</li>
<li>연결이 반환되면, 각 보류 내비게이션 및 서버 행동 화재가 한 번. 마지막 탐색 시도 만 보류되고, 전형적인 형태 단추는 비활성화되어 있지만 그 동작이 종료됩니다.</li>
<li>Prefetches는 기존의 프리피치 큐를 통해 실행되며, 한 번에 전혀 없습니다. <a href="#/docs/app/guides/prefetching#prefetch-scheduling">↗ existing prefetch queue</a></li>
</ul>
<p>연습에서, 이 기능은 서버의 홍수와는 달리. 오프라인 사용자당 생성되는 유일한 추가 트래픽은 연결이 반환되는 한 빨리 멈추는 HEAD polling입니다. Prefetches, Server Actions, 탐색은 정전없이 같은 시간을 불이 켜져 지연됩니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.x.0</code></td>
<td><code>experimental.useOffline</code> 구성 옵션이 도입되었습니다.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-offline">useOffline</a>: useOffline 걸이를 위한 API 참고.</li>
<li><a href="#/docs/app/guides/progressive-web-apps">PWAs</a>: Next.js와 Progressive Web Application (PWA) 구축 방법을 알아보세요.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>useOffline</code> configuration option enables offline connectivity detection and automatic retry of failed navigation, prefetch, and Server Action requests. When enabled, it also exposes the <a href="#/docs/app/api-reference/functions/use-offline"><code>useOffline</code></a> hook for reading the current offline state from Client Components.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    useOffline: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    useOffline: true,
  },
}</code></pre>
<p>When enabled, Next.js will:</p>
<ul>
<li>Listen for the browser's <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/offline_event"><code>offline</code></a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/online_event"><code>online</code></a> events to track connectivity.</li>
<li>Detect network failures on navigation, prefetch, and Server Action requests.</li>
<li>Poll for connectivity using <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD"><code>HEAD</code></a> requests with backoff while offline.</li>
<li>Automatically retry blocked requests once connectivity is restored.</li>
<li>Make the <a href="#/docs/app/api-reference/functions/use-offline"><code>useOffline</code></a> hook available from <code>next/offline</code>.</li>
</ul>
<h2 id="how-retry-works">How retry works</h2>
<p>The offline state is entered through one of two paths:</p>
<ul>
<li><strong>Browser event.</strong> Next.js registers a <code>window.addEventListener('offline', ...)</code> listener. When the OS reports the network interface as down, the offline state flips on immediately.</li>
<li><strong>Failed framework request.</strong> Any navigation, prefetch, or Server Action request that rejects with a non-abort, non-timeout error calls into the offline module. This catches the case where the browser still reports <code>navigator.onLine === true</code> but the actual request cannot reach the origin (captive portal, broken DNS, dead upstream).</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Your own <code>fetch()</code> calls do not enter the offline state when they fail, and are not retried. Only navigation, prefetch, and Server Action requests are.</li>
<li>A framework request that fails without a response starts the connectivity check, whatever the cause. This includes a request that the browser blocks, such as a redirect to another origin that fails CORS. The check then succeeds and the request is retried. For a link that redirects to another origin, use an <code>&lt;a&gt;</code> tag. See <a href="#/docs/app/api-reference/components/link#linking-to-route-handlers-and-downloads">Linking to Route Handlers and downloads</a>.</li>
</ul>
</blockquote>
<p>Once in the offline state, a polling loop tries to confirm that connectivity has returned.</p>
<h3 id="the-connectivity-check">The connectivity check</h3>
<p>Each check issues a single <code>HEAD</code> request to the current page's URL with the RSC header set, the same endpoint navigations use. The request is aborted after 200 ms.</p>
<p>Two outcomes count as "online":</p>
<ol>
<li>The fetch resolves normally.</li>
<li>The 200 ms timeout aborts the request. A truly offline request fails almost instantly (DNS or TCP error), so if it's still pending at 200 ms the TCP handshake succeeded and the server is reachable.</li>
</ol>
<p>Any other rejection schedules the next check. A successful framework fetch (navigation, prefetch, Server Action) during the offline period also flips the state back to online.</p>
<h3 id="backoff">Backoff</h3>
<p>Delays between checks are stepped, not exponential, and capped at 3 seconds:</p>
<table>
<thead>
<tr>
<th>Attempt</th>
<th>Delay before next check</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>500 ms</td>
</tr>
<tr>
<td>2</td>
<td>1 s</td>
</tr>
<tr>
<td>3</td>
<td>2 s</td>
</tr>
<tr>
<td>4 and after</td>
<td>3 s</td>
</tr>
</tbody></table>
<p>The browser's <code>online</code> event short-circuits the current wait and runs a connectivity check immediately. Reconnection is detected without waiting for the next scheduled tick.</p>
<h3 id="giving-up">Giving up</h3>
<p>The polling loop never gives up on its own. It continues at the 3-second cap until a check succeeds or the page unloads. A device that goes offline for hours and then regains connectivity will have its polling loop resume and resolve normally.</p>
<h3 id="retry-of-framework-requests">Retry of framework requests</h3>
<p>While the offline state is active, any navigation, prefetch, or Server Action waits for the next connectivity check to succeed, whether it was newly issued or already in flight when the connection dropped. When the check succeeds, the request runs once; no extra backoff applies.</p>
<p>If it fails with a network error, the app re-enters the offline state and the polling loop starts again.</p>
<h3 id="traffic-at-reconnection">Traffic at reconnection</h3>
<p>A single client does not produce a runaway burst of traffic against its origin:</p>
<ul>
<li>While the client is offline, a failed <code>fetch()</code> rejects locally at the browser's network layer. The request never reaches the origin.</li>
<li>The polling loop issues one <code>HEAD</code> request at a time, with delays capped at 3 seconds. No other framework requests are sent to the origin during the offline period.</li>
<li>When connectivity returns, each pending navigation and Server Action fires once. Only the last navigation attempt is kept pending, and a typical form button is disabled while its action is pending.</li>
<li>Prefetches run through the <a href="#/docs/app/guides/prefetching#prefetch-scheduling">existing prefetch queue</a>, not all at once.</li>
</ul>
<p>In practice, this feature is unlikely to flood your server. The only extra traffic it generates per offline user is the HEAD polling, which stops as soon as connectivity returns. Prefetches, Server Actions, and navigations fire the same number of times they would have without an outage, just delayed.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.x.0</code></td>
<td><code>experimental.useOffline</code> configuration option introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-offline">useOffline</a>: API Reference for the useOffline hook.</li>
<li><a href="#/docs/app/guides/progressive-web-apps">PWAs</a>: Learn how to build a Progressive Web Application (PWA) with Next.js.</li>
</ul>
`
})
