registerDocument("/docs/app/api-reference/config/next-config-js/agentRules", {
  ko: `<p><code>agentRules</code> 옵션은 <code>next dev</code>가 AI 코딩 에이전트에 대한 버전 일치 문서 지침을 생성하고 업데이트하는지 여부를 제어합니다. 기본적으로 활성화됩니다.</p>
<p><code>agentRules</code>을 <code>false</code>로 설정하여 이 동작을 비활성화합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  agentRules: false,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={3} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
}

module.exports = nextConfig</code></pre>
<h2 id="generated-agent-instructions">Generated 에이전트 지침</h2>
<p><code>agentRules</code>이 활성화되면 <code>next dev</code>는 <code>AGENTS.md</code>에서이 관리 블록을 생성하거나 업데이트합니다.</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-rules --&gt;

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in \`node_modules/next/dist/docs/\` (resolved from this file's directory; in monorepos the \`next\` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by \`next dev\` — verify at \`node_modules/next/dist/server/lib/generate-agent-files.js\`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

&lt;!-- END:nextjs-agent-rules --&gt;</code></pre>
<p>관리 블록은 다음 설치 된 Next.js 버전으로 번들 문서에 직접 에이전트를 지시합니다. Next.js 업데이트는 마커 사이의 컨텐츠와 파일의 나머지를 보존합니다.</p>
<h2 id="disable-agent-rules">Disable Agent 규칙</h2>
<p><code>agentRules</code>을 <code>false</code>로 설정하여 <code>next dev</code>를 생성하거나 관리 블록을 업데이트합니다. 다음 <code>next dev</code> 실행은 기존 에이전트 규칙 블록을 제거하고 다른 모든 콘텐츠를 보존합니다. 처리된 블록만 포함된 경우 Next.js는 파일 대신 빈을 떠난다.</p>
<p>새로운 프로젝트에서 에이전트 파일을 생성하여 <a href="#/docs/app/api-reference/cli/create-next-app">create-next-app</a>을 방지하려면 <code>--no-agents-md</code> 옵션을 통과하십시오. 또한 AgentRules를 설정: 생성된 프로젝트의 Next.js config에서 false를 설정하여 관리된 규칙 블록을 추가하여 <code>next dev</code>를 방지합니다.</p>
<p><code>agentRules</code> 및 <a href="#/docs/app/api-reference/config/next-config-js/agentFeedback">experimental.agentFeedback</a>는 독립적으로 작동합니다. 한 옵션을 변경하면 다른 영향을 미치지 않습니다.</p>
<p>업그레이드 지침은 독립적이며 기본적으로 활성화됩니다. 관리 블록을 생성하는 <code>next dev</code>을 방지하려면 <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">experimental.agentUpgrade: false</a>를 설정하고 <code>experimental.agentFeedback</code>를 비활성화하십시오.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.5.0</code></td>
<td><code>next dev</code>는 모든 시작에 관리 블록을 동기화합니다.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>agentRules</code>을 <code>false</code>로 설정하면 <code>next dev</code>에서 기존 관리 블록을 제거합니다.</td>
</tr>
<tr>
<td><code>v16.3.0</code></td>
<td><code>agentRules</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li>AI 코딩 에이전트: 다음을 돕는 방법을 알아보기.js AI 코딩 에이전트 사용 현재 프레임워크 가이드, 애플리케이션을 검사, 변경 확인, 및 보고서 문제. <a href="#/docs/app/guides/ai-agents">↗ AI Coding Agents</a></li>
<li>AgentFeedback: AI 코딩 에이전트가 준비한 Next.js 문제점 보고서에 대한 검토 흐름을 활성화. <a href="#/docs/app/api-reference/config/next-config-js/agentFeedback">↗ agentFeedback</a></li>
</ul>
`,
  en: `<p>The <code>agentRules</code> option controls whether <code>next dev</code> creates and updates version-matched documentation instructions for AI coding agents. It is enabled by default.</p>
<p>Set <code>agentRules</code> to <code>false</code> to disable this behavior:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={4} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  agentRules: false,
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={3} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
}

module.exports = nextConfig</code></pre>
<h2 id="generated-agent-instructions">Generated agent instructions</h2>
<p>When <code>agentRules</code> is enabled, <code>next dev</code> creates or updates this managed block in <code>AGENTS.md</code>:</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-rules --&gt;

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in \`node_modules/next/dist/docs/\` (resolved from this file's directory; in monorepos the \`next\` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by \`next dev\` — verify at \`node_modules/next/dist/server/lib/generate-agent-files.js\`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

&lt;!-- END:nextjs-agent-rules --&gt;</code></pre>
<p>The managed block directs agents to documentation bundled with the installed Next.js version. Next.js updates only the content between the markers and preserves the rest of the file.</p>
<h2 id="disable-agent-rules">Disable agent rules</h2>
<p>Set <code>agentRules</code> to <code>false</code> to stop <code>next dev</code> from creating or updating the managed block. The next <code>next dev</code> run removes the existing agent rules block and preserves all other content. If the file contained only the managed block, Next.js deletes the file instead of leaving it empty.</p>
<p>To prevent <a href="#/docs/app/api-reference/cli/create-next-app"><code>create-next-app</code></a> from creating agent files in a new project, pass the <code>--no-agents-md</code> option. Also set <code>agentRules: false</code> in the generated project's Next.js config to prevent <code>next dev</code> from adding the managed rules block later.</p>
<p><code>agentRules</code> and <a href="#/docs/app/api-reference/config/next-config-js/agentFeedback"><code>experimental.agentFeedback</code></a> work independently. Changing one option does not affect the other.</p>
<p>Upgrade instructions are also independent and enabled by default. To prevent <code>next dev</code> from creating any managed blocks, also set <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade"><code>experimental.agentUpgrade: false</code></a> and leave <code>experimental.agentFeedback</code> disabled.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.5.0</code></td>
<td><code>next dev</code> synchronizes the managed block on every startup.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td>Setting <code>agentRules</code> to <code>false</code> removes an existing managed block on <code>next dev</code>.</td>
</tr>
<tr>
<td><code>v16.3.0</code></td>
<td><code>agentRules</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/guides/ai-agents">AI Coding Agents</a>: Learn how Next.js helps AI coding agents use current framework guidance, inspect applications, verify changes, and report issues.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/agentFeedback">agentFeedback</a>: Enable a review flow for Next.js issue reports prepared by AI coding agents.</li>
</ul>
`
})
