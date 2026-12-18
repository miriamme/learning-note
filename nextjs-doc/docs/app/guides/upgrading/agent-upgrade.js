registerDocument("/docs/app/guides/upgrading/agent-upgrade", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>next upgrade --agent</code>을 사용하여 코딩 에이전트 업그레이드를하고 앱을 확인합니다. 명령은 구성 된 정책에서 대상 버전을 결정하고 관련 마이그레이션 가이드와 스킬을 준비하고 에이전트에 작업을 손을 잡습니다.</p>
<p>명령은 App Router 및 Pages Router 프로젝트를 지원합니다. <a href="#/docs/app/api-reference/cli/next#next-upgrade-options">next upgrade</a>을 실행하면 대화 형 코모드 워크플로우가 시작됩니다.</p>
<h2 id="start-an-upgrade">업그레이드</h2>
<p>앱의 디렉터리에서 최신 업그레이드 CLI를 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>workspace root에서 app directory를 전달합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade apps/web --agent=latest</code></pre>
<p><code>next@canary</code>을 사용하여 최신 업그레이드 도구, 심지어 앱이 이전 Next.js 버전을 사용 할 때. CLI는 앱에 설치된 버전을 읽고 이미 운하 버전을 사용했을 때 운하 대상을 선택한다. 프로젝트의 패키지 관리자가 최소 릴리스 나이를 설정하면 CLI는 정책이 허용하는 최신의 운하를 사용합니다.</p>
<h2 id="choose-a-policy">자주 묻는 질문</h2>
<table>
<thead>
<tr>
<th>정책</th>
<th>동작 방식</th>
</tr>
</thead>
<tbody><tr>
<td><code>security</code></td>
<td>영향을받는 안정된 버전의 경우, 가장 중요한 가장 안전한 버전의 최신 버전을 선택하십시오.</td>
</tr>
<tr>
<td><code>latest</code></td>
<td>안정적이고 RC, 베타 및 미리보기 앱을 npm의 <code>latest</code> 안정 출시 또는 <code>canary</code> 앱으로 <code>canary</code> 릴리스로 이동합니다.</td>
</tr>
<tr>
<td><code>experimental-future</code></td>
<td><code>latest</code> 정책에 적용 가능한 미래 기본을 적용하십시오. <a href="#/docs/app/guides/upgrading/agent-upgrade#adopt-future-defaults">↗ Future Defaults</a></td>
</tr>
</tbody></table>
<p><a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">experimental.agentUpgrade</a>에서 문자열 값을 사용하는 정책을 오스트로. 그렇지 않으면 명령은 <code>security</code>를 사용합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent</code></pre>
<p><code>--agent</code>은 <code>--revision</code>와 결합 할 수 없습니다.</p>
<p><code>security</code>는 안정적인 설치를 지원합니다. Canary 설치는 <code>latest</code> 또는 <code>experimental-future</code>를 사용할 수 있습니다. RC, 베타 및 미리보기 설치는 <code>latest</code>를 사용하여 더 새로운 안정적인 릴리스로 이동할 수 있습니다. 다른 사전 릴리스 채널은 지원되지 않습니다.</p>
<h3 id="adopt-future-defaults">미래 디폴트를 채택</h3>
<p>Future Default는 Next.js가 Cache Components 및 Partial Prefetching과 같은 기본으로 활성화할 계획입니다. <code>experimental-future</code> 정책은 업그레이드가 앱이 최신 Next.js 버전을 사용하더라도 앱이 채택하는 데 도움이되는 초기 버전입니다. 새로운 기본으로 이동하면 별도의 마이그레이션 대신 업그레이드의 일부가됩니다.</p>
<p>Next.js 16.3 이상에서 App Router 프로젝트를 위해, 정책은 현재 Cache 컴포넌트 가이드 및 채택 능력을 준비합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=experimental-future</code></pre>
<p>페이지 라우터 프로젝트는 버전 업그레이드를 위해 사용할 수 있지만 프로젝트가 App Router를 사용 할 때까지 캐시 컴포넌트를 제공하지 않습니다.</p>
<p>새로운 기능을 오늘 채택하려면, 자신의 채택 능력을 직접 사용합니다. 캐시 컴포넌트에 마이그레이션 및 Partial Prefetching 채택. <a href="#/docs/app/guides/migrating-to-cache-components#use-the-adoption-skill-recommended">↗ 캐시 컴포넌트로 이전</a> <a href="#/docs/app/guides/adopting-partial-prefetching#use-the-adoption-skill-recommended">↗ 부분 프리페치 도입</a></p>
<h2 id="what-the-command-does">명령이 무엇인지</h2>
<p>에이전트 세션을 시작하기 전에 CLI는 설치 된 버전, 릴리스 메타데이터 및 선택한 정책에 따라 필요한 보안 데이터를 확인합니다. 업그레이드가 필요하거나 대상을 설정할 수 없습니다.</p>
<p>CLI는 적절한 업그레이드를 위해 관련 마이그레이션 가이드를 임시 디렉터리에 복사하고 해당 기술을 준비하고 선택한 대상에 대한 작업을 만듭니다. 주요 업그레이드를 위해, 작업은 모든 주요 버전이 교차하는 가이드를 포함합니다. 또한 중복 작업을 확인하기 위해 에이전트를 요청, 사용할 수 있는 별도의 Git worktree를 사용, 관련 검사를 실행, 결과 확인.</p>
<p>작업은 또한 다음의 <code>experimental.agentUpgrade</code>로 선택한 정책을 저장하기 위해 에이전트를 요청합니다. 미래의 업그레이드 알림을위한. 알림을 비활성화하려면 <code>false</code> 옵션을 설정하십시오.</p>
<p>코딩 에이전트 내에서 명령을 실행할 때, CLI는 현재 에이전트에 대한 작업을 출력합니다. 대화형 터미널에서 설치된 Codex 또는 Claude Code 세션을 시작할 수 있으며 다른 에이전트에 대한 작업을 복사할 수 있습니다. 비동기적인 맨끝에서, 그것은 일을 인쇄합니다.</p>
<h2 id="choose-how-to-run-the-agent">에이전트를 실행하는 방법</h2>
<p>대화형 터미널에서 명령을 시작할 때, 에이전트를 설치한 요청을 요청합니다. 새로운 에이전트 세션을 위해, 당신은 또한 모델을 선택할 수 있습니다, 자동 권한을 사용하는 경우, 별도의 Git worktree를 사용하는 여부. 선택된 에이전트와 CLI 버전에 따라 선택된 선택이 가능합니다.</p>
<p>터미널은 다음과 같은 프롬프트를 보여줍니다.</p>
<pre data-lang='txt title="Terminal"'><code>Multiple coding agents detected. Which one would you like to use?
Use ↑/↓ to choose, then press Enter.

❯ Continue with Codex
  Continue with Claude Code
  Copy prompt for another coding agent
  Cancel

Which Codex model should run the upgrade?
❯ Terra
  Sol
  Cancel

Which reasoning effort should the upgrade use?
  low
  medium
❯ high
  xhigh
  max
  ultra
  Cancel

Use Auto permission mode for Codex?
❯ Yes
  No, ask for approval
  Cancel

Open the upgrade in a separate Git worktree?
❯ Yes
  No</code></pre>
<p>기존 코딩 에이전트에서 명령을 실행할 때, 대신 해당 에이전트에 준비된 작업을 제공합니다. 이 에이전트는 모델, 소원 노력, 그리고 이미 세션에 구성 된 권한을 유지.</p>
<h2 id="run-scheduled-upgrades-on-github">GitHub에서 예정된 업그레이드</h2>
<p>에이전트 업그레이드는 GitHub Actions를 사용하여 CI에서 자동으로 실행할 수 있습니다. 워크플로우를 설정하려면 앱의 디렉터리에서 <code>--ci</code>로 업그레이드 CLI를 실행하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --ci</code></pre>
<p>명령은 <a href="https://cli.github.com">GitHub CLI</a>를 사용하여 저장소에 워크플로우를 추가하는 풀 요청을 엽니다. 설정 풀 요청이 이미 열리거나 워크플로우가 이미 설치되면 CLI는 해당 링크에 링크를 제공합니다.</p>
<p>설정은:</p>
<ul>
<li>GitHub.com <code>origin</code> 및 저장소에 푸시할 수 있는 서명인 GitHub CLI 계정과 워크플로우 파일을 추가합니다.</li>
<li>npm, pnpm 또는 Yarn 1을 사용하여 단일 앱으로 기본 지점에서 <code>package.json</code>을 따라 고정 된 한 잠금 파일이 있습니다. Workspaces, Yarn 2 이상 및 Bun은 지원되지 않습니다.</li>
</ul>
<p>CLI는, 즉, 에이전트와 모델을 사용 하 여 설정 풀 요청을 열지 여부를 확인을 업그레이드 하는 것을 요청 합니다. <code>--ci security</code> 또는 <code>--ci latest</code>를 통과 하는 정책 질문을 건너 뛰기. 다음은 설정의 예입니다.</p>
<pre data-lang='txt title="Terminal"'><code>Choose the upgrade policy:
❯ Security updates (only for security advisories)
  Latest stable release (every new stable release)

Choose the hosted agent for the scheduled GitHub workflow:
❯ Codex with an OpenAI API key
  Claude Code with an Anthropic API key
  Codex with a Vercel AI Gateway API key
  Claude Code with a Vercel AI Gateway API key
  Claude Code with a Claude subscription

Which Codex model should run the upgrade?
❯ Terra
  Sol

Which reasoning effort should the upgrade use?
❯ Model default
  high

Open a setup pull request against acme/web (main)?
❯ Open pull request
  Cancel</code></pre>
<p>설정 풀 요청을 열면 CLI는 두 개의 GitHub Actions 저장소 비밀을 통해 걸어 갑니다. 각 페이지에 값을 생성한 페이지를 열 수 있습니다. 그러면 GitHub CLI를 사용하여 붙여넣지 않고 붙여넣기 값을 읽습니다. 비밀을 건너 <code>gh secret set</code> 또는 설정 &gt; 비밀과 변수 &gt; 동작으로 나중에 추가할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>값</th>
</tr>
</thead>
<tbody><tr>
<td><code>NEXT_UPGRADE_AGENT_CREDENTIAL</code></td>
<td>Codex의 OpenAI API 키, Claude Code의 Anthropic API 키, <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a> API 키, 또는 <code>claude setup-token</code>의 Claude 구독 토큰</td>
</tr>
<tr>
<td><code>NEXT_UPGRADE_PUBLISH_TOKEN</code></td>
<td>이 저장소에 대한 미세 골목 개인 액세스 토큰은 내용을 읽고 내용에 대한 액세스를 작성하고 요청을 풀</td>
</tr>
</tbody></table>
<p>설정 풀 요청은 <code>.github/workflows/next-upgrade.yml</code>을 추가합니다. 이 파일은 특정 커밋에 재사용 가능한 워크플로를 핀으로 만들고 다음의 버전을 기록합니다.js CLI는 설정에 사용됩니다. Codex를 사용하여 앱에 대한 발췌는 <code>security</code> 정책입니다.</p>
<pre data-lang='yaml title=".github/workflows/next-upgrade.yml"'><code>on:
  schedule:
    - cron: '0 0 * * *' # daily
  workflow_dispatch:

jobs:
  upgrade:
    uses: vercel/next-upgrade-action/.github/workflows/next-upgrade.yml@&lt;commit&gt;
    with:
      policy: security
      agent: codex
      # ...
    secrets:
      agent-credential: \${{ secrets.NEXT_UPGRADE_AGENT_CREDENTIAL }}
      publish-token: \${{ secrets.NEXT_UPGRADE_PUBLISH_TOKEN }}</code></pre>
<p>설정 풀 요청을 병합하면 작업 흐름은 기본적으로 매일 실행됩니다. cron expression을 편집하여 일정을 변경할 수 있습니다. 수동으로 실행하려면 Actions &gt; Next.js upgrade &gt; Run 워크플로우로 이동하십시오.</p>
<p>각 CI는 호스팅 에이전트를 시작하기 전에 업그레이드가 필요한지 확인합니다.</p>
<ol>
<li>이전 실행에서 업그레이드 풀 요청이 여전히 열려있을 경우, 워크플로우가 중지됩니다.</li>
<li>다른 경우, 워크플로우는 선택한 정책에 대한 앱을 확인합니다. 앱이 이미 그 정책에 대한 날짜까지라면, 워크플로우가 여기에 있습니다.</li>
<li>업그레이드가 가능하면 호스팅 에이전트 업그레이드 및 앱을 검증합니다. 워크플로우는 다음 검토의 변경 사항과 함께 풀 요청을 엽니다.</li>
</ol>
<h2 id="configure-upgrade-reminders">업그레이드 알림 구성</h2>
<p>업그레이드 알림은 <code>security</code> 정책과 기본으로 활성화됩니다. 다른 정책 또는 삭제 알림을 선택하려면 <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">experimental.agentUpgrade</a>를 설정하십시오.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'latest',
  },
}

export default nextConfig</code></pre>
<p><code>false</code>에 옵션을 설정하여 알림을 비활성화합니다.</p>
<p>옵션은 자동으로 앱을 업그레이드하지 않습니다. 대화형 터미널에서 <code>next dev</code> 또는 <code>next build</code>는 알림이 열리고 출력을 버퍼하면서 계속됩니다. 업그레이드하기 전에 명령을 중지합니다. 실행 명령을 반환하고 출력을 재생합니다. 다음 버전이 설치 된 버전의 알림을 해소 할 때까지 건너 뛰십시오. <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade#reminder-behavior">Reminder 행동</a>을 자세히 살펴보십시오.</p>
<p>코딩 에이전트가 알림을 만난다면, 가능한 업그레이드를 보고 명령을 재발행한 후 원래 작업을 계속할 수 있습니다.</p>
<p><code>next dev</code> 동안 Next.js DevTools는 지정된 <code>security</code> 취약점에 의해 영향을받을 때 Vulnerability Insight를 보여줄 수 있습니다. 통찰력은 코딩 에이전트와 <code>security</code> 업그레이드를 시작하는 데 사용할 수 있는 신속한 결과를 제공합니다.</p>
<p>CLI는 메타데이터를 출시하고 안정적인 대상, 보안 자문 데이터를 위해 액세스해야 합니다. 대상을 설정할 수 없는 경우 에이전트 세션을 시작하지 않고 이유를 보고합니다.</p>
<ul>
<li><a href="#/docs/app/getting-started/upgrading">업그레이드</a> — Next.js를 최신 정식 버전 또는 카나리 버전으로 업그레이드합니다.</li>
<li>다음 CLI: 다음의 CLI: 다음의 CLI와 함께 애플리케이션을 실행하고 구축하는 방법을 알아보세요. <a href="#/docs/app/api-reference/cli/next">↗ next CLI</a></li>
<li>AgentUpgrade: 코딩 에이전트 업그레이드 및 알림 구성. <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">↗ agentUpgrade</a></li>
<li>AI 코딩 에이전트: 다음을 돕는 방법을 알아보기.js AI 코딩 에이전트 사용 현재 프레임워크 가이드, 애플리케이션을 검사, 변경 확인, 및 보고서 문제. <a href="#/docs/app/guides/ai-agents">↗ AI Coding Agents</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>Use <code>next upgrade --agent</code> to have a coding agent upgrade and verify your app. The command determines the target version from the configured policy, prepares the relevant migration guides and Skills, and hands the task to the agent.</p>
<p>The command supports App Router and Pages Router projects. Running <a href="#/docs/app/api-reference/cli/next#next-upgrade-options"><code>next upgrade</code></a> on its own starts the interactive codemod workflow.</p>
<h2 id="start-an-upgrade">Start an upgrade</h2>
<p>Run the latest upgrade CLI from your app's directory:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>From a workspace root, pass the app directory:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade apps/web --agent=latest</code></pre>
<p>Using <code>next@canary</code> runs the latest upgrade tooling, even when the app uses an older Next.js version. The CLI reads the version installed in the app and selects a canary target only when the app already uses a canary version. If the project's package manager sets a minimum release age, the CLI uses the newest canary that policy allows.</p>
<h2 id="choose-a-policy">Choose a policy</h2>
<table>
<thead>
<tr>
<th>Policy</th>
<th>Behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>security</code></td>
<td>For an affected stable version, selects the latest safe release in the earliest eligible major.</td>
</tr>
<tr>
<td><code>latest</code></td>
<td>Moves stable, RC, beta, and preview apps to npm's <code>latest</code> stable release, or a canary app to the <code>canary</code> release.</td>
</tr>
<tr>
<td><code>experimental-future</code></td>
<td>Applies the <code>latest</code> policy, then adopts applicable <a href="#/docs/app/guides/upgrading/agent-upgrade#adopt-future-defaults">Future Defaults</a>.</td>
</tr>
</tbody></table>
<p>Omit the policy to use the string value from <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade"><code>experimental.agentUpgrade</code></a>. Otherwise, the command uses <code>security</code>:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent</code></pre>
<p><code>--agent</code> cannot be combined with <code>--revision</code>.</p>
<p><code>security</code> supports stable installations. Canary installations can use <code>latest</code> or <code>experimental-future</code>. RC, beta, and preview installations can use <code>latest</code> to move to a newer stable release. Other prerelease channels are not supported.</p>
<h3 id="adopt-future-defaults">Adopt future defaults</h3>
<p>Future Defaults are features Next.js plans to enable by default, such as Cache Components and Partial Prefetching. The <code>experimental-future</code> policy is an early version of how upgrades will help apps adopt them, even when the app already uses the latest Next.js version. Moving to a new default then becomes part of the upgrade instead of a separate migration.</p>
<p>For App Router projects on Next.js 16.3 or later, the policy currently prepares the Cache Components guide and adoption Skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=experimental-future</code></pre>
<p>Pages Router projects can use it for version upgrades, but it does not offer Cache Components until the project uses the App Router.</p>
<p>To adopt new features today, use their adoption Skills directly. See <a href="#/docs/app/guides/migrating-to-cache-components#use-the-adoption-skill-recommended">Migrating to Cache Components</a> and <a href="#/docs/app/guides/adopting-partial-prefetching#use-the-adoption-skill-recommended">Adopting Partial Prefetching</a>.</p>
<h2 id="what-the-command-does">What the command does</h2>
<p>Before starting an agent session, the CLI checks the installed version, release metadata, and any security data required by the selected policy. It stops with an explanation when no upgrade is needed or it cannot establish a target.</p>
<p>For a ready upgrade, the CLI copies the relevant migration guides into a temporary directory, prepares the applicable Skills, and creates a task for the selected target. For a major upgrade, the task includes the guide for every major version crossed. It also asks the agent to check for duplicate work, use a separate Git worktree when available, run the relevant checks, and verify the result.</p>
<p>The task also asks the agent to save the selected policy as <code>experimental.agentUpgrade</code> in <code>next.config</code> for future upgrade reminders. To disable reminders, set the option to <code>false</code>.</p>
<p>When you run the command inside a coding agent, the CLI prints the task for the current agent to follow. In an interactive terminal, it can start an installed Codex or Claude Code session, or copy the task for another agent. In a non-interactive terminal, it prints the task.</p>
<h2 id="choose-how-to-run-the-agent">Choose how to run the agent</h2>
<p>When you start the command from an interactive terminal, it asks which installed agent to use. For a new agent session, you can also choose its model, reasoning effort, whether to use Auto permissions, and whether to use a separate Git worktree. The available choices depend on the selected agent and CLI version.</p>
<p>The terminal shows prompts similar to the following:</p>
<pre data-lang='txt title="Terminal"'><code>Multiple coding agents detected. Which one would you like to use?
Use ↑/↓ to choose, then press Enter.

❯ Continue with Codex
  Continue with Claude Code
  Copy prompt for another coding agent
  Cancel

Which Codex model should run the upgrade?
❯ Terra
  Sol
  Cancel

Which reasoning effort should the upgrade use?
  low
  medium
❯ high
  xhigh
  max
  ultra
  Cancel

Use Auto permission mode for Codex?
❯ Yes
  No, ask for approval
  Cancel

Open the upgrade in a separate Git worktree?
❯ Yes
  No</code></pre>
<p>When you run the command from an existing coding agent, it provides the prepared task to that agent instead. The agent keeps the model, reasoning effort, and permissions already configured for its session.</p>
<h2 id="run-scheduled-upgrades-on-github">Run scheduled upgrades on GitHub</h2>
<p>The agent upgrade can also run automatically in CI with GitHub Actions. To set up the workflow, run the upgrade CLI with <code>--ci</code> from your app's directory:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --ci</code></pre>
<p>The command uses the <a href="https://cli.github.com">GitHub CLI</a> to open a pull request that adds the workflow to your repository. If a setup pull request is already open or the workflow is already installed, the CLI gives you a link to it.</p>
<p>Setup requires:</p>
<ul>
<li>A GitHub.com <code>origin</code> and a signed-in GitHub CLI account that can push to the repository and add workflow files.</li>
<li>A single app using npm, pnpm, or Yarn 1, with one lockfile committed alongside its <code>package.json</code> on the default branch. Workspaces, Yarn 2 and later, and Bun aren't supported.</li>
</ul>
<p>The CLI asks which upgrades to check for, which hosted agent and model to use, and whether to open a setup pull request. Passing <code>--ci security</code> or <code>--ci latest</code> skips the policy question. Here's an example of what setup looks like in the terminal:</p>
<pre data-lang='txt title="Terminal"'><code>Choose the upgrade policy:
❯ Security updates (only for security advisories)
  Latest stable release (every new stable release)

Choose the hosted agent for the scheduled GitHub workflow:
❯ Codex with an OpenAI API key
  Claude Code with an Anthropic API key
  Codex with a Vercel AI Gateway API key
  Claude Code with a Vercel AI Gateway API key
  Claude Code with a Claude subscription

Which Codex model should run the upgrade?
❯ Terra
  Sol

Which reasoning effort should the upgrade use?
❯ Model default
  high

Open a setup pull request against acme/web (main)?
❯ Open pull request
  Cancel</code></pre>
<p>After opening the setup pull request, the CLI walks you through the two GitHub Actions repository secrets. For each one, it can open the page that creates the value, then reads the value you paste without showing it and stores it with the GitHub CLI. You can also skip a secret and add it later with <code>gh secret set</code> or in <strong>Settings &gt; Secrets and variables &gt; Actions</strong>.</p>
<table>
<thead>
<tr>
<th>Secret</th>
<th>Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>NEXT_UPGRADE_AGENT_CREDENTIAL</code></td>
<td>An OpenAI API key for Codex, an Anthropic API key for Claude Code, a <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a> API key for either, or a Claude subscription token from <code>claude setup-token</code></td>
</tr>
<tr>
<td><code>NEXT_UPGRADE_PUBLISH_TOKEN</code></td>
<td>A fine-grained personal access token for this repository with read and write access to Contents and Pull requests</td>
</tr>
</tbody></table>
<p>The setup pull request adds <code>.github/workflows/next-upgrade.yml</code>. This file pins the reusable workflow to a specific commit and records the version of the Next.js CLI used for setup. Here's an excerpt for an app using Codex with the <code>security</code> policy:</p>
<pre data-lang='yaml title=".github/workflows/next-upgrade.yml"'><code>on:
  schedule:
    - cron: '0 0 * * *' # daily
  workflow_dispatch:

jobs:
  upgrade:
    uses: vercel/next-upgrade-action/.github/workflows/next-upgrade.yml@&lt;commit&gt;
    with:
      policy: security
      agent: codex
      # ...
    secrets:
      agent-credential: \${{ secrets.NEXT_UPGRADE_AGENT_CREDENTIAL }}
      publish-token: \${{ secrets.NEXT_UPGRADE_PUBLISH_TOKEN }}</code></pre>
<p>Once you merge the setup pull request, the workflow runs daily by default. You can change the schedule by editing the cron expression. To start a run manually, go to <strong>Actions &gt; Next.js upgrade &gt; Run workflow</strong>.</p>
<p>Each CI run checks whether an upgrade is needed before it starts a hosted agent:</p>
<ol>
<li>If an upgrade pull request from an earlier run is still open, the workflow stops.</li>
<li>Otherwise, the workflow checks the app against the selected policy. If the app is already up to date for that policy, the workflow stops here.</li>
<li>If an upgrade is available, the hosted agent upgrades and verifies the app. The workflow then opens a pull request with the changes for review.</li>
</ol>
<h2 id="configure-upgrade-reminders">Configure upgrade reminders</h2>
<p>Upgrade reminders are enabled by default with the <code>security</code> policy. Set <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade"><code>experimental.agentUpgrade</code></a> to choose another policy or disable reminders:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'latest',
  },
}

export default nextConfig</code></pre>
<p>Set the option to <code>false</code> to disable reminders.</p>
<p>The option does not upgrade the app automatically. In an interactive terminal, <code>next dev</code> or <code>next build</code> continues while the reminder is open and buffers its output. <strong>Upgrade now</strong> stops the command before starting the upgrade. <strong>Skip</strong> returns to the running command and replays that output. <strong>Skip until next version</strong> dismisses the reminder for the installed version. See <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade#reminder-behavior">Reminder behavior</a> for details.</p>
<p>When a coding agent encounters a reminder, it reports the available upgrade and can continue the original task after retrying the command.</p>
<p>During <code>next dev</code>, Next.js DevTools can also show a <strong>Vulnerability Insight</strong> when the installed version is affected by a known security vulnerability. The insight provides a copyable prompt for starting a <code>security</code> upgrade with a coding agent.</p>
<p>The CLI needs access to release metadata and, for stable targets, security advisory data. If it cannot establish a target, it reports the reason without starting an agent session.</p>
<ul>
<li><a href="#/docs/app/getting-started/upgrading">Upgrading</a>: Learn how to upgrade your Next.js application to the latest version or canary.</li>
<li><a href="#/docs/app/api-reference/cli/next">next CLI</a>: Learn how to run and build your application with the Next.js CLI.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">agentUpgrade</a>: Configure coding agent upgrades and reminders.</li>
<li><a href="#/docs/app/guides/ai-agents">AI Coding Agents</a>: Learn how Next.js helps AI coding agents use current framework guidance, inspect applications, verify changes, and report issues.</li>
</ul>
`
})
