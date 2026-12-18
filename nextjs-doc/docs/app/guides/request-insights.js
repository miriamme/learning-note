registerDocument("/docs/app/guides/request-insights", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>Insights는 Next.js 앱이 개발 요청을 처리하는 데 시간이 소요되는지 보여줍니다. 컴파일, 모듈 로딩, 데이터 fetching 및 렌더링을 포함하여 각 완료된 App Router 요청의 타임라인을 기록합니다.</p>
<p>이 가이드는 자신의 앱에서 적용할 수 있는 전형적인 성능 감사 워크플로를 통해 걸어갑니다.</p>
<h2 id="example">예제</h2>
<p><code>/reports</code>에 대한 요청을 몇 초 걸립니다. 우리는 개발 오버레이에서 찾을 수 있으며 타임 라인을 검사합니다.</p>
<h3 id="step-1-reproduce-the-slow-request">단계 1: 느린 요청을 재현</h3>
<p><code>next.config.ts</code>의 Enable Request Insights, 개발 서버를 시작:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    requestInsights: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    requestInsights: true,
  },
}

module.exports = nextConfig</code></pre>
<p>이 옵션은 개발 오버레이 및 <code>next experimental-request-insights</code> CLI의 Request Insights 패널을 모두 지원합니다. 개발 서버가 이미 실행되면 계속 시작하십시오.</p>
<p><code>http://localhost:3000/reports</code>을 열고 느리게 재현합니다. 개발 서버는 최신 RSC 및 HTML 페이지 요청을 포함하여 메모리에서 최대 500 개의 완료 요청을 유지하며, 다시 시작될 때까지.</p>
<h3 id="step-2-find-the-request-in-the-overlay">Step 2: 오버레이에서 요청 찾기</h3>
<p>브라우저에서 Next.js 개발 도구를 열고 Request Insights를 선택하십시오. 패널 목록은 경로, 기간, 유형 및 상태와 함께 완료된 요청을 나열합니다.</p>
<p>몇 초 걸린 <code>/reports</code> 요청을 선택하십시오. 페이지를 로딩하면서 다른 요청에서 구분하는 경로, 기간, 유형 및 상태를 사용하십시오.</p>
<h3 id="step-3-inspect-the-request-timeline">단계 3: 요청 타임라인을 검사</h3>
<p>요청을 선택하면 개요, 추적 및 기록 된 fetches를 엽니다. 추적은 요청 타임라인에 각 작업과 그 기간을 보여줍니다. 스팬은 오버랩을 포함하거나 다른 스팬을 포함 할 수 있으므로 위치와 배열을 사용하여 별도의 지연으로 배열 된 작업을 정렬합니다. 각 fetch는 URL, 캐시 상태 및 지속 시간을 보여줍니다.</p>
<p>이 예에서 <code>ResolveMetadata.generateMetadata</code>은 3.53-second <code>/metadata</code> fetch와 3.54 초의 3.65-second 요청을 포함합니다. 편집 및 렌더링은 밀리 초에서 완료, 그래서 그들은 느슨한 설명하지 않습니다. 다음 단계는 <code>generateMetadata</code> 및 데이터 검사를 기다리고 있습니다.</p>
<p><img alt="Request Insights highlighting a 3.53-second metadata fetch" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/request-insights-slow-request.png"/></p>
<h3 id="step-4-inspect-requests-from-the-command-line">4 단계 : 명령 줄에서 요청을 검사</h3>
<p>Insights는 터미널 워크플로우 및 자동화를 위한 CLI를 제공합니다. 경로에 대한 요청 목록:</p>
<pre data-lang="bash"><code>next experimental-request-insights list --route /reports</code></pre>
<p>연쇄 순서에 있는 concurrency를 검열하기 위하여는, 관계되는 시작과 끝 시간을 포함합니다:</p>
<pre data-lang="bash"><code>next experimental-request-insights list --sort start</code></pre>
<p>그 전체 ID 또는 비명 접두사를 사용하여 일치하는 요청을 검사합니다.</p>
<pre data-lang="bash"><code>next experimental-request-insights get 4f83d912</code></pre>
<p><code>--json</code>을 <code>get</code>로 추가하여 스팬 속성을 가진 완전한 요청을 위해, 또는 기계 읽기 쉬운 summaries에 <code>list</code>. 자동 서버 발견이 실패하면 <code>--url http://localhost:3000</code>와 활성 기원을 전달합니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>개발 오버레이에서 느린 개발 요청을 검사하고 CLI를 터미널 워크플로우 또는 자동화에 사용할 수 있습니다.</p>
<p>다음을 설명하고, 다음을 배우는 방법</p>
<ul>
<li><code>next experimental-request-insights</code> CLI 옵션을 사용하십시오. <a href="#/docs/app/api-reference/cli/next#next-experimental-request-insights-options">↗ next experimental-request-insights CLI options</a></li>
<li>Next.js 애플리케이션을 디버그합니다. <a href="#/docs/app/guides/debugging">↗ Debug a Next.js application</a></li>
</ul>
<ul>
<li>다음 CLI: 다음의 CLI: 다음의 CLI와 함께 애플리케이션을 실행하고 구축하는 방법을 알아보세요. <a href="#/docs/app/api-reference/cli/next">↗ next CLI</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>Request Insights shows where time is spent as your Next.js app handles requests in development. It records a timeline for each completed App Router request, including compilation, module loading, data fetching, and rendering.</p>
<p>This guide walks through a typical performance audit workflow that you can apply in your own app.</p>
<h2 id="example">Example</h2>
<p>Suppose a request to <code>/reports</code> takes several seconds. We'll find it in the development overlay and inspect its timeline.</p>
<h3 id="step-1-reproduce-the-slow-request">Step 1: Reproduce the slow request</h3>
<p>Enable Request Insights in <code>next.config.ts</code>, then start the development server:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    requestInsights: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    requestInsights: true,
  },
}

module.exports = nextConfig</code></pre>
<p>This option enables both the <strong>Request Insights</strong> panel in the development overlay and the <code>next experimental-request-insights</code> CLI. If the development server is already running, restart it before continuing.</p>
<p>Open <code>http://localhost:3000/reports</code> and reproduce the slowdown. The development server keeps up to 500 completed requests in memory, including the latest RSC and HTML page requests, until it restarts.</p>
<h3 id="step-2-find-the-request-in-the-overlay">Step 2: Find the request in the overlay</h3>
<p>Open the Next.js development tools in the browser and select <strong>Request Insights</strong>. The panel lists completed requests with their route, duration, type, and status.</p>
<p>Select the <code>/reports</code> request that took several seconds. Use the route, duration, type, and status to distinguish it from other requests made while loading the page.</p>
<h3 id="step-3-inspect-the-request-timeline">Step 3: Inspect the request timeline</h3>
<p>Selecting a request opens its overview, trace, and recorded fetches. The trace places each operation on the request timeline and shows its duration. Spans can overlap or contain other spans, so use their position and nesting to tell nested work apart from separate delays. Each fetch also shows its URL, cache status, and duration.</p>
<p>In this example, <code>ResolveMetadata.generateMetadata</code> contains a 3.53-second <code>/metadata</code> fetch and spans 3.54 seconds of the 3.65-second request. Compilation and rendering complete in milliseconds, so they do not explain the slowdown. The next step is to inspect <code>generateMetadata</code> and the data it awaits.</p>
<p><img alt="Request Insights highlighting a 3.53-second metadata fetch" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/request-insights-slow-request.png"/></p>
<h3 id="step-4-inspect-requests-from-the-command-line">Step 4: Inspect requests from the command line</h3>
<p>Request Insights also provides a CLI for terminal workflows and automation. List requests for a route:</p>
<pre data-lang="bash"><code>next experimental-request-insights list --route /reports</code></pre>
<p>To inspect concurrency in chronological order, include relative start and end times:</p>
<pre data-lang="bash"><code>next experimental-request-insights list --sort start</code></pre>
<p>Then inspect the matching request using its full ID or an unambiguous prefix:</p>
<pre data-lang="bash"><code>next experimental-request-insights get 4f83d912</code></pre>
<p>Add <code>--json</code> to <code>get</code> for the complete request with span attributes, or to <code>list</code> for machine-readable summaries. If automatic server discovery fails, pass the active origin with <code>--url http://localhost:3000</code>.</p>
<h2 id="next-steps">Next steps</h2>
<p>You can now inspect a slow development request in the development overlay and use the CLI for terminal workflows or automation.</p>
<p>Next, learn how to:</p>
<ul>
<li>Use the <a href="#/docs/app/api-reference/cli/next#next-experimental-request-insights-options"><code>next experimental-request-insights</code> CLI options</a>.</li>
<li><a href="#/docs/app/guides/debugging">Debug a Next.js application</a>.</li>
</ul>
<ul>
<li><a href="#/docs/app/api-reference/cli/next">next CLI</a>: Learn how to run and build your application with the Next.js CLI.</li>
</ul>
`
})
