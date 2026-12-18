registerDocument("/docs/app/api-reference/config/next-config-js/agentUpgrade", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.agentUpgrade</code> 옵션은 <a href="#/docs/app/guides/upgrading/agent-upgrade">next upgrade --agent</a>의 기본 정책을 선택하고 <code>next dev</code> 및 <code>next build</code>의 업그레이드 알림을 제어합니다. 기본적으로 <code>security</code> 정책을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'latest',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: 'latest',
  },
}

module.exports = nextConfig</code></pre>
<p>옵션은 이러한 값을 수용합니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code></td>
<td>업그레이드 알림을 비활성화합니다.</td>
</tr>
<tr>
<td><code>security</code> (과태)</td>
<td>보안 자문을 위한 안정적인 설치를 확인하고 안전한 업그레이드를 권장합니다.</td>
</tr>
<tr>
<td><code>latest</code></td>
<td>앱의 현재 안정 또는 수의 채널에 더 새로운 주요 또는 미성년자 릴리스를 추천한다.</td>
</tr>
<tr>
<td><code>experimental-future</code></td>
<td><code>latest</code> 정책을 사용해서 적용 가능한 미래 기본을 추천합니다. <a href="#/docs/app/guides/upgrading/agent-upgrade#adopt-future-defaults">↗ Future Defaults</a></td>
</tr>
</tbody></table>
<p>옵션은 자동으로 앱을 업그레이드하지 않습니다. <code>next upgrade --agent</code>이 값을 포함하지 않는 경우만 알림 및 정책 만 제어합니다.</p>
<h2 id="reminder-behavior">Reminder 행동</h2>
<p><code>next dev</code> 또는 <code>next build</code> 중의 대상 알림은 이러한 작업을 제공합니다. 명령은 프롬프트 뒤에 계속하고 출력을 버퍼로 결정합니다.</p>
<ul>
<li>업그레이드는 현재 명령을 중지하고 <code>next upgrade --agent</code>을 구성 된 정책으로 시작합니다.</li>
<li>실행 명령을 반환하고 버퍼 출력을 재생합니다.</li>
<li>다음 버전이 설치 된 버전 및 정책에 대한 해체를 저장 때까지 Skip.</li>
</ul>
<p>10 초 이내에 선택할 수 없거나, 버퍼 출력은 약 10 MiB로 성장합니다. 알림은 자동으로 건너 뛸 수 있습니다.</p>
<p>코딩 에이전트가 <code>next dev</code> 또는 <code>next build</code>를 실행할 때, 첫 번째 자격이 된 알림은 명령을 실행하여 업그레이드를보고합니다. 동일한 명령을 신속하게 경고로 원래 작업을 계속합니다.</p>
<p>업그레이드 알림이 활성화되면 <code>next dev</code>은 <code>AGENTS.md</code>로 별도의 관리 업그레이드 블록을 작성합니다. 이 블록은 설치된 CLI의 알림 처리 위임을 위임합니다.</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-upgrade --&gt;

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during \`next dev\` or \`next build\` are part of the \`experimental.agentUpgrade\` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

&lt;!-- END:nextjs-agent-upgrade --&gt;</code></pre>
<p><code>experimental.agentUpgrade: false</code>을 설정하면 다음 <code>next dev</code> 실행에이 블록을 제거합니다. 문서 규칙 (<code>agentRules</code>) 및 피드백 지침 (<code>experimental.agentFeedback</code>) 독립적으로 유지됩니다. <code>create-next-app</code>는 기본 <code>security</code> 정책을 사용하여 새로운 앱에 대한 업그레이드 블록을 포함합니다.</p>
<p>Reminders는 <code>experimental.agentUpgrade</code>을 지원하는 차세대 Next.js 버전이 필요합니다. 현재 일정한 업그레이드 CLI를 실행하면 이전 설치에 알림을 추가하지 않습니다.</p>
<p><code>next dev</code> 동안 Next.js DevTools는 지정된 <code>security</code> 취약점에 의해 영향을받을 때 Vulnerability Insight를 보여줄 수 있습니다. 통찰력은 코딩 에이전트와 <code>security</code> 업그레이드를 시작하는 데 사용할 수 있는 신속한 결과를 제공합니다.</p>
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
<td><code>next dev</code>는 모든 시작에 관리 된 업그레이드 블록을 동기화합니다.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.agentUpgrade</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li>코딩 에이전트로 업그레이드: 코딩 에이전트를 사용하여 업그레이드하고 Next.js 앱을 확인합니다. <a href="#/docs/app/guides/upgrading/agent-upgrade">↗ 코딩 에이전트로 업그레이드하기</a></li>
<li>AI 코딩 에이전트: 다음을 돕는 방법을 알아보기.js AI 코딩 에이전트 사용 현재 프레임워크 가이드, 애플리케이션을 검사, 변경 확인, 및 보고서 문제. <a href="#/docs/app/guides/ai-agents">↗ AI Coding Agents</a></li>
<li>다음 CLI: 다음의 CLI: 다음의 CLI와 함께 애플리케이션을 실행하고 구축하는 방법을 알아보세요. <a href="#/docs/app/api-reference/cli/next">↗ next CLI</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.agentUpgrade</code> option selects the default policy for <a href="#/docs/app/guides/upgrading/agent-upgrade"><code>next upgrade --agent</code></a> and controls upgrade reminders during <code>next dev</code> and <code>next build</code>. It uses the <code>security</code> policy by default.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'latest',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: 'latest',
  },
}

module.exports = nextConfig</code></pre>
<p>The option accepts these values:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>false</code></td>
<td>Disables upgrade reminders.</td>
</tr>
<tr>
<td><code>security</code> (default)</td>
<td>Checks stable installations for security advisories and recommends a safe upgrade when one is available.</td>
</tr>
<tr>
<td><code>latest</code></td>
<td>Recommends a newer major or minor release on the app's current stable or canary channel.</td>
</tr>
<tr>
<td><code>experimental-future</code></td>
<td>Uses the <code>latest</code> policy and also recommends applicable <a href="#/docs/app/guides/upgrading/agent-upgrade#adopt-future-defaults">Future Defaults</a>.</td>
</tr>
</tbody></table>
<p>The option does not upgrade the app automatically. It only controls reminders and the policy used when <code>next upgrade --agent</code> does not include a value.</p>
<h2 id="reminder-behavior">Reminder behavior</h2>
<p>In an interactive terminal, an eligible reminder during <code>next dev</code> or <code>next build</code> offers these actions. The command continues behind the prompt and buffers its output while you decide.</p>
<ul>
<li><strong>Upgrade now</strong> stops the current command and starts <code>next upgrade --agent</code> with the configured policy.</li>
<li><strong>Skip</strong> returns to the running command and replays its buffered output.</li>
<li><strong>Skip until next version</strong> saves the dismissal for the installed version and policy.</li>
</ul>
<p>If you don't choose within ten seconds, or the buffered output grows past about 10 MiB, the reminder skips automatically.</p>
<p>When a coding agent runs <code>next dev</code> or <code>next build</code>, the first eligible reminder stops the command with instructions to report the upgrade. Retrying the same command promptly continues the original task with a warning.</p>
<p>When upgrade reminders are enabled, <code>next dev</code> also writes a separate managed upgrade block to <code>AGENTS.md</code>. This block delegates handling of the installed CLI's reminders:</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-upgrade --&gt;

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during \`next dev\` or \`next build\` are part of the \`experimental.agentUpgrade\` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

&lt;!-- END:nextjs-agent-upgrade --&gt;</code></pre>
<p>Setting <code>experimental.agentUpgrade: false</code> removes this block on the next <code>next dev</code> run. Documentation rules (<code>agentRules</code>) and feedback instructions (<code>experimental.agentFeedback</code>) remain independent. <code>create-next-app</code> includes the upgrade block for new apps using the default <code>security</code> policy.</p>
<p>Reminders require the installed Next.js version to support <code>experimental.agentUpgrade</code>. Running the current canary upgrade CLI does not add reminders to an older installation.</p>
<p>During <code>next dev</code>, Next.js DevTools can also show a <strong>Vulnerability Insight</strong> when the installed version is affected by a known security vulnerability. The insight provides a copyable prompt for starting a <code>security</code> upgrade with a coding agent.</p>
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
<td><code>next dev</code> synchronizes the managed upgrade block on every startup.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.agentUpgrade</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a>: Use a coding agent to upgrade and verify a Next.js app.</li>
<li><a href="#/docs/app/guides/ai-agents">AI Coding Agents</a>: Learn how Next.js helps AI coding agents use current framework guidance, inspect applications, verify changes, and report issues.</li>
<li><a href="#/docs/app/api-reference/cli/next">next CLI</a>: Learn how to run and build your application with the Next.js CLI.</li>
</ul>
`
})
