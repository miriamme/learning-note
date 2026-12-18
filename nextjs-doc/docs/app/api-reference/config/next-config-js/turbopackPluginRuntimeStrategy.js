registerDocument("/docs/app/api-reference/config/next-config-js/turbopackPluginRuntimeStrategy", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackPluginRuntimeStrategy</code> 옵션은 Turbopack이 children 프로세스 또는 노동자 스레드에서 Node.js 평가를 실행하는지 여부를 선택합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
}

module.exports = nextConfig</code></pre>
<p>이 실행 시간은 Node.js 기반 도구를 실행하여 webpack 로더, Babel, PostCSS를 포함한 도구입니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">↗ webpack loaders</a></p>
<h2 id="reference">레퍼런스</h2>
<table>
<thead>
<tr>
<th>값</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>'childProcesses'</code></td>
<td>예</td>
<td>Node.js 평가를 실행하여 자녀 프로세스의 풀에 전달하고 소켓을 통해 의사 소통합니다.</td>
</tr>
<tr>
<td><code>'workerThreads'</code></td>
<td>이름 *</td>
<td>Next.js 프로세스 내에서 worker 스레드에서 Node.js 평가를 실행합니다. 이 아이 프로세스 풀과 비교하여 메모리와 CPU 오버 헤드를 줄일 수 있습니다.</td>
</tr>
<tr>
<td><code>'forceWorkerThreads'</code></td>
<td>이름 *</td>
<td>현재 Node.js 버전이 아래에 설명된 worker-thread 눈물다운 문제점에 의해 영향을 받지 않을 때 worker thread를 사용하십시오. 이 과정을 재출할 수 있습니다.</td>
</tr>
</tbody></table>
<h2 id="nodejs-compatibility">Node.js 호환성</h2>
<p>Node.js 24.13.1 및 newer에서 Node.js worker-thread 눈물다운 문제는 네이티브 애드온이 라이브 Node-API 스레드 안전 기능을 가지고 있는 동안 worker 종료가 끝날 때 프로세스를 재출소할 수 있습니다. <a href="https://github.com/nodejs/node/issues/65100">↗ Node.js worker-thread teardown issue</a></p>
<p><code>turbopackPluginRuntimeStrategy</code>이 영향을받은 Node.js 버전에서 <code>'workerThreads'</code>로 설정되면 Next.js는 경고를 인쇄하고 <code>'childProcesses'</code>로 돌아갑니다. <code>'forceWorkerThreads'</code>를 설정하면 프로세스를 낙관하는 위험에 빠릅니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.turbopackPluginRuntimeStrategy</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack</a>: Turbopack-specific 옵션과 Next.js 구성</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.turbopackPluginRuntimeStrategy</code> option chooses whether Turbopack runs Node.js evaluation in child processes or worker threads.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
}

module.exports = nextConfig</code></pre>
<p>This runtime executes Node.js-based tools, including <a href="#/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders">webpack loaders</a>, Babel, and PostCSS.</p>
<h2 id="reference">Reference</h2>
<table>
<thead>
<tr>
<th>Value</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>'childProcesses'</code></td>
<td>Yes</td>
<td>Runs Node.js evaluation in a pool of child processes and communicates with them over sockets.</td>
</tr>
<tr>
<td><code>'workerThreads'</code></td>
<td>No</td>
<td>Runs Node.js evaluation in worker threads within the Next.js process. This can reduce memory and CPU overhead compared with a child process pool.</td>
</tr>
<tr>
<td><code>'forceWorkerThreads'</code></td>
<td>No</td>
<td>Uses worker threads even when the current Node.js version is affected by the worker-thread teardown issue described below. This can abort the process.</td>
</tr>
</tbody></table>
<h2 id="nodejs-compatibility">Node.js compatibility</h2>
<p>On Node.js 24.13.1 and newer, a <a href="https://github.com/nodejs/node/issues/65100">Node.js worker-thread teardown issue</a> can abort the process when a worker exits while a native addon has a live Node-API thread-safe function.</p>
<p>When <code>turbopackPluginRuntimeStrategy</code> is set to <code>'workerThreads'</code> on an affected Node.js version, Next.js prints a warning and falls back to <code>'childProcesses'</code>. Set <code>'forceWorkerThreads'</code> to bypass the fallback at the risk of aborting the process.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.turbopackPluginRuntimeStrategy</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopack">turbopack</a>: Configure Next.js with Turbopack-specific options</li>
</ul>
`
})
