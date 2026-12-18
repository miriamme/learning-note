registerDocument("/docs/app/api-reference/config/next-config-js/agentFeedback", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.agentFeedback</code> 옵션은 <code>next dev</code>가 생성하고 업데이트하는 방법을 제어하여 AI 코딩 에이전트가 다음을 준비합니다.js 문제 보고서는 검토합니다. 기본적으로 비활성화되어 <a href="https://nextjs.org/telemetry">Next.js Telemetry</a>를 활성화해야 합니다. 에이전트 피드백은 CI에서 실행되지 않습니다.</p>
<p>권장 <code>create-next-app</code> 설정으로 만든 새로운 앱은 생성 된 Next.js config의 에이전트 피드백을 가능하게합니다. 다른 애플리케이션에 대한 옵션이 수동으로 설정하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="generated-agent-instructions">Generated 에이전트 지침</h2>
<p><code>experimental.agentFeedback</code> 및 Next.js Telemetry가 CI 밖에 활성화되면 <code>next dev</code>는 <code>AGENTS.md</code>에서이 관리 블록을 생성하거나 업데이트합니다.</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-feedback --&gt;

## Report Next.js feedback

The project owner enabled \`experimental.agentFeedback\`, authorizing this feedback pass. When enabled, \`next dev\` writes this block and restores it if removed. Commit \`AGENTS.md\` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run \`npx --no-install next internal agent-feedback-instructions\` once from the directory whose \`package.json\` declares \`next\` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

&lt;!-- END:nextjs-agent-feedback --&gt;</code></pre>
<p>Next.js 업데이트는 마커와 파일의 나머지를 보존하는 내용 만 업데이트합니다.</p>
<p>에이전트 규칙 및 에이전트 피드백 모두 활성화되면 Next.js는 <code>AGENTS.md</code>에서 관리 블록을 모두 유지합니다.</p>
<h2 id="review-and-send-agent-feedback">검토 및 에이전트 피드백을 보내</h2>
<p>생성된 지시는 대리인은 현재 사용자 요구를 중단 없이 의견 후보자를 유지합니다. 최종 응답 전에 즉시, 에이전트는 하나의 보고 패스를 실행하고 별도의 보고서 초안으로 각 명백한 자격 문제를 준비합니다.</p>
<p>각 보고서 초안은 일반적인 설정, 재생 단계, 관찰 된 사실, 예상 결과, 옵션 제어 또는 작업 주위를 포함합니다.</p>
<p>이 에이전트는 기본 브라우저에서 별도의 검토 양식에서 각 보고서 초안을 열려고합니다. 보고서를 편집 할 수 있습니다, 세부 정보를 제거, 전송없이 양식을 닫거나, 또는 피드백을 선택. 양식이 열릴 때 아무 것도 보내지 않습니다.</p>
<p>양식을 열어, 에이전트는 고객의 정보를 대체하여 보고서를 익명화하고 소스 코드, 로그, 경로, URL, 비밀 및 개인 정보와 프로젝트 세부 정보를 분석하여 보고서를 익명화하려고합니다. 초안을 검토하고 그것을 보내기 전에 포함하지 않는 것을 제거합니다.</p>
<p>양식 제출은 검토 된 내용, 에이전트 이름 및 Next.js 버전의 내용을 보내줍니다. 양식은 프로젝트 파일 또는 기계 메타 데이터를 자동으로 첨부하지 않습니다.</p>
<h2 id="disable-agent-feedback">Disable Agent 피드백</h2>
<p><code>experimental.agentFeedback</code>을 <code>false</code>로 설정하거나 <code>next dev</code>를 생성하거나 관리 블록을 업데이트하는 옵션을 제거하십시오. 다음 <code>next dev</code> 실행은 기존 에이전트 피드백 블록을 제거하고 다른 모든 콘텐츠를 보존합니다. 처리된 블록만 포함된 경우 Next.js는 파일 대신 빈을 떠난다.</p>
<p><code>next telemetry disable</code>을 가진 Next.js Telemetry를 해제하면 관리 된 피드백이 CI 바깥 <code>next dev</code>를 실행하는 다음 시간을 차단합니다. CI에서 <code>next dev</code>는 피드백 블록을 변경하지 않습니다. <code>experimental.agentFeedback</code>가 활성화되면 <code>NEXT_TELEMETRY_DISABLED</code>를 설정하면 블록을 보존합니다. 외부 CI, <code>experimental.agentFeedback</code>를 <code>false</code>로 설정하거나 옵션을 제거하면 <code>NEXT_TELEMETRY_DISABLED</code> 세트와 같은 블록을 제거 할 수 있습니다.</p>
<p>피드백 명령은 CI의 보고 지침을 반환하지 않거나 원격 측정이 비활성화되어 있습니다.</p>
<p><code>experimental.agentFeedback</code>과 <a href="#/docs/app/api-reference/config/next-config-js/agentRules">agentRules</a>는 독립적으로 작동합니다. 한 옵션을 변경하면 다른 영향을 미치지 않습니다.</p>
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
<td>CI 밖에도 피드백과 원격 측정을 통해 <code>next dev</code>은 모든 시작에 관리 블록을 동기화합니다.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.agentFeedback</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li>AI 코딩 에이전트: 다음을 돕는 방법을 알아보기.js AI 코딩 에이전트 사용 현재 프레임워크 가이드, 애플리케이션을 검사, 변경 확인, 및 보고서 문제. <a href="#/docs/app/guides/ai-agents">↗ AI Coding Agents</a></li>
<li>AgentRules: Next.js가 AI 코딩 에이전트에 대한 지침을 작성하는지 여부를 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/agentRules">↗ agentRules</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.agentFeedback</code> option controls whether <code>next dev</code> creates and updates instructions that let AI coding agents prepare Next.js issue reports for your review. It is disabled by default and requires <a href="https://nextjs.org/telemetry">Next.js Telemetry</a> to be enabled. Agent feedback does not run in CI.</p>
<p>New apps created with the recommended <code>create-next-app</code> settings enable agent feedback in the generated Next.js config. For other apps, set the option manually:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="generated-agent-instructions">Generated agent instructions</h2>
<p>When <code>experimental.agentFeedback</code> and Next.js Telemetry are enabled outside CI, <code>next dev</code> creates or updates this managed block in <code>AGENTS.md</code>:</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-feedback --&gt;

## Report Next.js feedback

The project owner enabled \`experimental.agentFeedback\`, authorizing this feedback pass. When enabled, \`next dev\` writes this block and restores it if removed. Commit \`AGENTS.md\` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run \`npx --no-install next internal agent-feedback-instructions\` once from the directory whose \`package.json\` declares \`next\` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

&lt;!-- END:nextjs-agent-feedback --&gt;</code></pre>
<p>Next.js updates only the content between the markers and preserves the rest of the file.</p>
<p>When agent rules and agent feedback are both enabled, Next.js keeps both managed blocks in <code>AGENTS.md</code>.</p>
<h2 id="review-and-send-agent-feedback">Review and send agent feedback</h2>
<p>The generated instructions let the agent retain feedback candidates without interrupting the current user request. Immediately before the final response, the agent runs one reporting pass and prepares each distinct qualifying issue as a separate report draft.</p>
<p>Each report draft contains a generic setup, reproduction steps, observed facts, an expected result, and an optional control or workaround.</p>
<p>The agent attempts to open each report draft once in a separate review form in your default browser. You can edit a report, remove details, close the form without sending, or select <strong>Send feedback</strong>. Nothing is sent when a form opens.</p>
<p>Before opening a form, the agent attempts to anonymize the report by replacing customer and project details with generic descriptions and omitting source code, logs, paths, URLs, secrets, and personal information. Review the draft and remove anything you don't want to include before sending it.</p>
<p>Submitting the form sends the content you reviewed, the agent name, and the Next.js version. The form does not automatically attach project files or machine metadata.</p>
<h2 id="disable-agent-feedback">Disable agent feedback</h2>
<p>Set <code>experimental.agentFeedback</code> to <code>false</code> or remove the option to stop <code>next dev</code> from creating or updating the managed block. The next <code>next dev</code> run removes the existing agent feedback block and preserves all other content. If the file contained only the managed block, Next.js deletes the file instead of leaving it empty.</p>
<p>Disabling Next.js Telemetry with <code>next telemetry disable</code> also removes the managed feedback block the next time you run <code>next dev</code> outside CI. In CI, <code>next dev</code> leaves the feedback block unchanged. When <code>experimental.agentFeedback</code> remains enabled, setting <code>NEXT_TELEMETRY_DISABLED</code> also preserves the block. Outside CI, setting <code>experimental.agentFeedback</code> to <code>false</code> or removing the option still removes the block, even with <code>NEXT_TELEMETRY_DISABLED</code> set.</p>
<p>The feedback command does not return reporting instructions in CI or while telemetry is disabled.</p>
<p><code>experimental.agentFeedback</code> and top-level <a href="#/docs/app/api-reference/config/next-config-js/agentRules"><code>agentRules</code></a> work independently. Changing one option does not affect the other.</p>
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
<td>With feedback and telemetry enabled outside CI, <code>next dev</code> synchronizes the managed block on every startup.</td>
</tr>
<tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.agentFeedback</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/guides/ai-agents">AI Coding Agents</a>: Learn how Next.js helps AI coding agents use current framework guidance, inspect applications, verify changes, and report issues.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/agentRules">agentRules</a>: Configure whether Next.js creates instructions for AI coding agents.</li>
</ul>
`
})
