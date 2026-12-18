registerDocument("/docs/app/guides/ai-agents", {
  ko: `<p>AI 코딩 에이전트는 프로젝트에서 Next.js 버전을 미리 업데이트하는 교육 데이터에 의존 할 수 있습니다. 에이전트 사용 현재 API를 돕고 작업을 확인하려면 Next.js는 버전 일치 문서, 관리 된 프로젝트 지침, 에이전트 가이드 업 업그레이드, 실행 도구, 구조 오류, 재사용 가능한 기술 및 옵션 에이전트 피드백을 제공합니다. Next.js 에이전트 평가에 결과를 참조하십시오. <a href="https://nextjs.org/evals">↗ Next.js agent evaluations</a></p>
<p>더 많은 배경을 위해 <a href="https://nextjs.org/blog/next-16-2-ai">Next.js 16.2</a> 및 <a href="https://nextjs.org/blog/next-16-3-ai-improvements">Next.js 16.3</a>에서 도입 된 AI 툴링에 대해 읽으십시오.</p>
&lt;span id="step-1-point-agents-at-the-bundled-docs" /&gt;

<h2 id="version-matched-documentation">버전 일치 문서</h2>
<p>Next.js 16.2 이후 설치 프레임워크 버전과 일치하는 문서가 포함되어 있습니다. 문서는 <code>node_modules/next/dist/docs/</code>에서 사용할 수 있으며 Next.js 문서 사이트의 구조를 미러링합니다. <a href="#/docs">↗ Next.js documentation site</a></p>
<pre data-lang="txt"><code>node_modules/next/dist/docs/
├── app/
│   ├── getting-started/
│   ├── guides/
│   └── api-reference/
├── pages/
├── architecture/
├── messages/
├── index.md
└── llms.txt</code></pre>
<p>번들된 복사본은 네트워크 요청 또는 외부 조회 없이 프로젝트에서 지원되는 API 및 패턴에 대한 코딩 에이전트 액세스를 제공합니다. <a href="#/docs/app/getting-started/upgrading">Upgrading Next.js</a>는 또한 번들된 문서를 업데이트합니다.</p>
<p>이전 패키지는 <code>01-app/02-guides/</code>과 같은 번호 경로를 사용합니다. <code>AGENTS.md</code>가 <code>agents-md</code> codemod에 의해 생성 된 파일 인덱스를 포함하면, 경로를 새로 고침하기 위해 업그레이드 한 후 코드 모듈을 다시 실행합니다.</p>
<p><code>llms.txt</code>을 포함하는 버전에서는, 주제, 제목, 또는 파일명에 의해 인덱스를 검색합니다. 예를 들어, "modal"을 검색하면 설명을 통해 Intercepting Routes 페이지를 찾을 수 있습니다.</p>
<pre data-lang='bash title="macOS or Linux"'><code>grep -i 'modal' node_modules/next/dist/docs/llms.txt</code></pre>
<pre data-lang='powershell title="PowerShell"'><code>Select-String -Pattern 'modal' -Path 'node_modules/next/dist/docs/llms.txt'</code></pre>
<p><code>dist/docs/</code>과 관련된 일치하는 경로를 엽니다. 인덱스에없는 용어가 없다면 Markdown 파일을 직접 검색하십시오.</p>
<h3 id="managed-documentation-instructions">관리 된 문서 지침</h3>
<p>Next.js는 프로젝트 루트에서 <code>AGENTS.md</code> 관리 지침을 통해 번들 된 문서 발견 할 수 있습니다. Claude Code, Codex, Cursor 및 GitHub Copilot과 같은 코딩 에이전트는 세션을 시작할 때이 파일을 읽습니다.</p>
<p><a href="#/docs/app/api-reference/cli/create-next-app">create-next-app</a>은 새로운 프로젝트를 위한 에이전트 파일을 만듭니다. <code>next dev</code>를 실행하거나 기존 프로젝트에 대한 관리 지침을 업데이트하십시오. 블록은 프로젝트가 설치된 문서에 에이전트를 지시합니다.</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-rules --&gt;

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in \`node_modules/next/dist/docs/\` (resolved from this file's directory; in monorepos the \`next\` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by \`next dev\` — verify at \`node_modules/next/dist/server/lib/generate-agent-files.js\`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

&lt;!-- END:nextjs-agent-rules --&gt;</code></pre>
<p>Next.js는 에이전트 규칙 마커와 <code>AGENTS.md</code>의 나머지를 보존하는 내용 만 업데이트합니다.</p>
<p>지식 기술에 대한 <code>AGENTS.md</code>을 비교하는 연구는 숙련 기반 접근법에 대한 최대 79%와 비교하여 번들 된 문서와 100 %의 패스 속도를 발견했습니다. 현재 Next.js 에이전트 평가 결과를 참조하십시오. <a href="https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals">↗ Research comparing AGENTS.md with knowledge Skills</a> <a href="https://nextjs.org/evals">↗ Next.js agent evaluation results</a></p>
<p>관리된 문서 지침은 기본적으로 활성화됩니다. <code>agentRules</code> API 참조를 참조하여 구성하거나 비활성화하십시오. <a href="#/docs/app/api-reference/config/next-config-js/agentRules">↗ agentRules API reference</a></p>
<h3 id="version-support">버전 지원</h3>
<h4 id="nextjs-165-and-later">Next.js 16.5 이상</h4>
<p><code>next dev</code>을 실행하고 <code>AGENTS.md</code>에서 관리된 문서 지침을 기본으로 설정한다. <code>agentRules: false</code>를 설정하여 이 동작을 비활성화한다.</p>
<h4 id="nextjs-163-and-164">Next.js 16.3 및 16.4</h4>
<p>이 버전에는 번들 문서 및 지원 관리 문서 지침이 포함됩니다.</p>
<h4 id="nextjs-162">Next.js 16.2</h4>
<p>Next.js 16.2에는 번들 된 문서를 포함하고 있지만 지시를 자동으로 생성하지 않습니다.</p>
<h4 id="nextjs-161-and-earlier">Next.js 16.1 이전</h4>
<p>Next.js 16.1 이전에는 번들 문서가 포함되지 않습니다. 레거시 <code>agents-md</code> 명령은 <code>.next-docs/</code>에 대한 버전 일치 사본을 다운로드하고 <code>AGENTS.md</code>에서 색인합니다.</p>
<pre data-lang="bash"><code>npx @next/codemod@canary agents-md</code></pre>
<h3 id="docs-over-the-network">네트워크에 Docs</h3>
<p>Next.js 문서는 <code>node_modules</code>을 읽는 대신 페이지에 표시된 에이전트를 위한 Markdown으로도 사용할 수 있습니다. <a href="#/docs">nextjs.org/docs</a>의 모든 페이지에는 <code>.md</code> URL의 일반 Markdown 버전이 있으며 <code>Accept: text/markdown</code> 헤더가 Markdown을 수신하는 클라이언트가 있습니다. <code>/docs/messages</code>의 각 페이지가 포함되어 있습니다.</p>
<p><a href="https://nextjs.org/docs/llms.txt">/docs/llms.txt</a>의 인덱스와 단일 파일 <a href="https://nextjs.org/docs/llms-full.txt">/docs/llms-full.txt</a>는 <code>llms.txt</code> 규칙을 따르고, 다른 도구에 대한 <code>llms.txt</code>를 이미 읽는 에이전트는 다음을 발견 할 수 있습니다.js docs 같은 방법을. <a href="https://llmstxt.org/">↗ llms.txt convention</a></p>
<h2 id="automatic-agent-feedback">자동 에이전트 피드백</h2>
<p>자동 에이전트 피드백은 코딩 에이전트가 현재의 사용자 요청을 중단하지 않고 잠재적 Next.js 문제의 추적을 유지하도록 합니다. 최종 응답 전에, 에이전트는 이러한 문제를 평가하고 기본 브라우저에서 별도의 검토 양식에 각 자격 보고서를 열 수 있습니다.</p>
<p>양식을 열어, 에이전트는 고객의 정보를 대체하여 보고서를 익명화하고 소스 코드, 로그, 경로, URL, 비밀 및 개인 정보와 프로젝트 세부 정보를 분석하여 보고서를 익명화하려고합니다. 초안을 검토하고 당신이 포함하지 않는 것을 제거하십시오. 피드백을 보내지 않을 때까지 아무것도 전송됩니다.</p>
<p>CI 밖에서도 옵션과 Next.js Telemetry를 활성화한 경우 <code>next dev</code>은 <code>AGENTS.md</code>에 다음 관리 피드백 지침을 추가합니다.</p>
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
<p>Next.js 업데이트는 에이전트 피드백 마커와 파일의 나머지를 보존하는 내용 만.</p>
<p>자동 에이전트 피드백은 기본적으로 실험적이고 비활성화되며, <a href="https://nextjs.org/telemetry">Next.js Telemetry</a>가 활성화되면 사용할 수 있습니다. CI에서 실행되지 않습니다. <code>agentFeedback</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/agentFeedback">↗ agentFeedback API reference</a></p>
<h2 id="agent-guided-upgrades">Agent-guided 업그레이드</h2>
<p><code>next upgrade --agent</code>은 유효한 업그레이드를 위해 체크를, 모는 버전 일치한 이동 가이드 및 손은 코딩 대리인에 작업을 합니다. 대리인은 변화를 적용하고 앱을 검증합니다:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>실험적인 <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">agentUpgrade</a> 옵션은 <code>next dev</code> 및 <code>next build</code>의 보안 업그레이드 알림을 기본으로 보여줍니다. 사용 가능한 정책 및 워크플로우에 대한 코딩 에이전트로 업그레이드하십시오. <a href="#/docs/app/guides/upgrading/agent-upgrade">↗ 코딩 에이전트로 업그레이드하기</a></p>
<p>업그레이드 알림이 활성화되면 <code>next dev</code>은 <code>AGENTS.md</code>의 별도 관리 업그레이드 블록을 생성하거나 업데이트합니다. <code>experimental.agentUpgrade: false</code>를 사용하여 알림을 비활성화하고이 블록을 제거하십시오. 문서 규칙 및 피드백 지침은 독립적 인 설정이 있습니다.</p>
&lt;span id="step-2-give-agents-runtime-visibility" /&gt;

<h2 id="runtime-visibility">Runtime 가시성</h2>
<p>에이전트는 실행 애플리케이션을 확인하기 위해 프레임워크와 브라우저 상태 모두 필요. Next.js 및 지원 도구는 구조 텍스트로 이러한 보완적인 레이아웃을 노출.</p>
<p>먼저 <code>next dev</code>은 브라우저 콘솔 오류와 경고를 터미널 (<a href="#/docs/app/api-reference/config/next-config-js/logging">logging.browserToTerminal</a> config)에 전달하므로 이미 출력 에이전트가 수정을 요청한 클라이언트 측 실패를 수행합니다.</p>
<p><code>next dev</code>은 PID, 포트, URL을 <code>.next/dev/lock</code>로 씁니다. <code>next dev</code>을 실행하면 또 다른 개발 서버가 이미 프로젝트를 실행하는 반면, 명령은 기존 서버의 URL과 PID를 출력하고 명령을 중지합니다. 기존 서버로 계속 활성화된 개발 세션을 중단할 수 있습니다.</p>
<p>Framework의 전망은 <code>/_next/mcp</code>에서 Next.js MCP 서버에서 제공되며, 실행중인 dev 서버의 경로, 서버 로그 및 컴파일 문제 노출. <code>get_compilation_issues</code> 및 <code>compile_route</code> 도구 보고서 코드를 컴파일하는 것은 dev 서버에서 스트레이트를 컴파일하는지 여부, 그래서 에이전트는 전체 <code>next build</code>를 실행해야. <a href="#/docs/app/guides/mcp">↗ Next.js MCP server</a></p>
<p><code>next-dev-loop</code> 기술은 <a href="https://github.com/vercel-labs/agent-browser">agent-browser</a>를 통해 브라우저의보기를 추가하고, DOM, 콘솔, 네트워크 및 Web Vitals를 구조화 텍스트로 노출시키는 CLI. 이 기술은 React 검사를 활성화한 브라우저를 엽니다. <a href="#/docs/app/guides/ai-agents/react-introspection">React introspection</a>을 사용하여 컴포넌트 트리, 목록 Suspense 경계를 검사하거나 상호 작용 후 렌더링되는 컴포넌트를 볼 수 있습니다. <a href="#/docs/app/guides/ai-agents#next-dev-loop">↗ next-dev-loop skill</a></p>
<p>다음과 함께.js MCP 서버, <code>next-dev-loop</code>는 프레임워크의 결합과 브라우저의 관점을 하나의 편집 및 검증 루프로 결합합니다.</p>
&lt;span id="inspecting-a-client-navigation" /&gt;

<p>Cache 컴포넌트가 활성화되어 에이전트는 <code>next dev</code>의 링크를 미리 표시된 UI를 탐색 검사 또는 Playwright의 <code>instant()</code>로 검사할 수 있습니다. <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">↗ Navigation Inspector</a> <a href="#/docs/app/guides/instant-navigation#inspect-loading-states-with-browser-automation">↗ Playwright’s instant()</a></p>
&lt;span id="step-3-let-errors-drive-the-fixes" /&gt;

<h2 id="built-in-guidance-for-errors">오류의 내장 지도</h2>
<p>Cache 컴포넌트가 활성화되어 블록 오류가 표시된 수정을 표시하고, 각 다른 거래 오프를 만듭니다. dev overlay는 선택된 수정을 풀레드 프롬프트로 패키지하는 Copy prompt 버튼을 추가합니다. 턴키를 사용하여 턴키를 읽는 데 필요한 정보를 얻고, 턴키를 턴키를 턴키합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p><code>next dev</code> 터미널과 <code>next build</code> 출력에서 동일한 메뉴 인쇄이므로, CI 로그를 읽어주는 에이전트는 다음과 같습니다.</p>
<pre data-lang='txt title="Terminal"'><code>Route "/products/[slug]": Next.js encountered uncached data during prerendering.

\`fetch(...)\` or \`connection()\` accessed outside of \`&lt;Suspense&gt;\` prevents the route
from being prerendered, blocking the page load and leading to a slower user experience.

Ways to fix this:
  - [stream] Provide a placeholder with \`&lt;Suspense fallback={...}&gt;\` around the data access
  - [cache] Cache the data access with \`"use cache"\` (does not apply to \`connection()\`)
  - [block] Set \`export const instant = false\` to allow a blocking route

Learn more: https://nextjs.org/docs/messages/blocking-prerender-dynamic
    at ProductPage (app/products/[slug]/page.tsx:52:32)
    ...</code></pre>
<p><code>next dev</code>은 오버레이 및 터미널에서 소스 맵핑 스택을 가진 모든 유효성 검사 오류를 보여줍니다. 생산은 서버 코드를 축소하고 경로가 실패한 후 중지합니다. 서버 소스 맵을 활성화하고 다른 루트를 계속 검사하기 위해 <a href="#/docs/app/guides/building#debug-prerender-errors">next build --debug-prerender</a>를 사용합니다.</p>
<p>더 많은 링크가 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">/docs/messages</a>가 작성한 per-error 페이지로 해결합니다. 각 페이지는 동일한 모양을 따르고, 각 고침을 위한 canonical 본과 더불어, 다른 고침에 대하여 무역 떨어져, 그리고 gotchas 대리인은 첫번째 시도에 놓을 가능성이 있습니다. 즉시 탐색 가이드는 전체 루프를 통해 수행 에이전트는이 오류에 실행, 즉시 작성 통찰력을 읽기에서 () 수정 전에 실패 테스트하고 한 번에 전달합니다. <a href="#/docs/app/guides/instant-navigation#ai-workflow">↗ Instant navigation guide</a></p>
&lt;span id="step-4-hand-multi-step-workflows-to-skills" /&gt;

<h2 id="skills-for-multi-step-workflows">멀티 스텝 워크플로우에 대한 기술</h2>
<p>Framework 지식은 번들 된 문서에서 제공되며 Skills에서 아닙니다. Benchmark 결과는 항상 사용 가능한 컨텍스트 결과를 보여줍니다. 주문형 리트리발. Skills는 Cache 컴포넌트 또는 앱을 통해 Partial Prefetching을 채택하는 것과 같은 조회보다 작업이 훨씬 더 복잡해지는 작업을 다룹니다. Next.js Skills package 이러한 구조 지침은 에이전트 설치 및 다음과 같이 설정하고, 작업과 관련된 문서 및 실행 도구에 대한 지적을 수행한다. <a href="https://nextjs.org/evals">↗ Benchmark results</a> <a href="#/docs/app/guides/ai-agents#runtime-visibility">↗ runtime tooling</a></p>
<p>Next.js 저장소에 이러한 기술에 대한 소스를 검색하고 Skill.sh에 그들을 찾을 수 있습니다. <a href="https://github.com/vercel/next.js/tree/canary/skills">↗ browse the source for these Skills</a> <a href="https://www.skills.sh/vercel/next.js">↗ find them on skills.sh</a></p>
<p>Skills는 3가지 다른 워크플로 유형들을 제공합니다:</p>
<ul>
<li><code>next-dev-loop</code>과 같은 런타임 기초는 반복 가능한 검사, 편집 및 확인 주기를 어떤 코딩 작업을 제공합니다.</li>
<li>대화형 워크플로우는 사용자가 Cache 컴포넌트 또는 앱을 통해 Partial Prefetching을 채택한 것과 같은 광범위한 변경 사항을 만듭니다.</li>
<li>비틀림 루프는 검증 가능한 목표에 대해 일하며, 진정한 결정에 대해서만 중지합니다.</li>
</ul>
<h3 id="next-dev-loop"><code>next-dev-loop</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-dev-loop">next-dev-loop</a> 런타임 기반은 MCP 서버와 브라우저를 사용하여 실행중인 dev 서버에 대한 변경을 확인합니다. <a href="#/docs/app/guides/mcp">↗ MCP server</a></p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-dev-loop</code></pre>
<p>그런 다음이 프롬프트를 주십시요:</p>
<p>모든 편집 후, 페이지를 여전히 실행 시간에 다음-dev-loop Skill을 사용하여 작동 확인.</p>
<h3 id="next-performance"><code>next-performance</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-performance">next-performance</a> 기술은 앱 라우터 서버 요청 또는 브라우저 측 JavaScript에서 느리게 제공되는지 진단합니다. 서버 대기 시간 및 경로 브라우저 번들 문제를 <a href="#/docs/app/guides/ai-agents#next-bundle-optimizer">next-bundle-optimizer</a>로 요청합니다. <a href="#/docs/app/guides/request-insights">↗ Request Insights</a></p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-performance</code></pre>
<p>신청 변경 전에 진단하는 대리인에게 물어보십시오:</p>
<p>Next.js 앱이 차세대 기술을 사용하여 느리게 느껴지는 이유를 진단합니다.</p>
<h3 id="next-bundle-optimizer"><code>next-bundle-optimizer</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-bundle-optimizer">next-bundle-optimizer</a> 기술은 Turbopack의 번들 분석기를 사용하여 사이트 초기 부하 성능에 영향을 미치는 대형 클라이언트 측면 번들을 식별합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-bundle-optimizer</code></pre>
<p>감사 전용 모드에서는 변경없이 보고서를 생성합니다.</p>
<p>이 사이트의 초기 부하 성능의 보고서를 생성하는 차세대 믹서 기술을 사용합니다.</p>
<p>모든 문제를 해결하기 위해 에이전트를 말할 수도 있고, 그 결과에 따라 사이트를 최적화 할 것입니다. 또는 그것은 신속한 경로 제공에 의해 특정 경로에 초점을.</p>
<h3 id="next-cache-components-adoption"><code>next-cache-components-adoption</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-cache-components-adoption">next-cache-components-adoption</a> Skill은 <a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>에 앱을 마이그레이션합니다.</p>
<ol>
<li>플래그를 켜고 미리 렌더링 할 수없는 경로를 찾습니다.</li>
<li>그 때에 한 가지 기능을 수정, 당신이 이동하기 전에 검사.</li>
<li><code>next dev</code> 및 <code>next build</code>에 대한 기능을 확인합니다.</li>
</ol>
<p>기술 지원은 일련의 풀 요청과 단일 벤치 마이그레이션을 지원합니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-adoption</code></pre>
<p>그런 다음이 프롬프트를 주십시요:</p>
<p>다음 캐시 컴포넌트-adoption Skill을 사용하여이 프로젝트의 캐시 컴포넌트를 채택하십시오.</p>
<h3 id="next-cache-components-optimizer"><code>next-cache-components-optimizer</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-cache-components-optimizer">next-cache-components-optimizer</a> Skill은 초기 부하에서 원하는 유용한 UI를 포함하기 위해 대상 경로의 정적 쉘을 확장합니다.</p>
<ol>
<li>static-shell UI에 대한 <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a> 테스트가 실패했습니다.</li>
<li><code>&lt;Suspense&gt;</code> 경계 아래 데이터를 읽는 것을 자주 통과 할 때까지 경로를 다시 설정합니다.</li>
<li>Refactoring로 전달 테스트를 거친 후, 앞으로의 회귀를 잡습니다.</li>
</ol>
<p>Cache 컴포넌트를 채택한 후 초기 부하 또는 클라이언트 탐색을 최적화합니다. 이미 즉시 대상에 URL 별 콘텐츠를 미리 보시려면 <a href="#/docs/app/guides/ai-agents#next-partial-prefetching-optimizer">next-partial-prefetching-optimizer</a>을 사용하십시오. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-optimizer</code></pre>
<p>다음 에이전트에게 다음과 같은 신속한</p>
<p>/dashboard에 대한 정적 쉘을 다음 캐시 컴포넌트-optimizer Skill을 사용하여 최적화하십시오. 초기 부하에서 헤더 및 프로젝트 목록은 즉시 사용할 수 있어야합니다.</p>
<h3 id="next-partial-prefetching-adoption"><code>next-partial-prefetching-adoption</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-partial-prefetching-adoption">next-partial-prefetching-adoption</a> Skill은 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>에 앱을 이동하며, 링크는 하나의 앱 쉘을 공유합니다.</p>
<ol>
<li>기존 <code>&lt;Link prefetch={true}&gt;</code> 탐색을 감사하고 보존하기 위해 사전 표시된 UI를 식별합니다.</li>
<li>Partial Prefetching을 활성화하기 전에 <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a> 테스트를 통과하는 UI를 캡처 한 다음 동일한 테스트가 변경되지 않을 때까지 각 목적지를 마이그레이션합니다.</li>
<li>플래그를 활성화하고 URL-data 통찰력을 표면으로 해결하고 나중에의 선택적 per-link prefetching 후보자를 표시하십시오.</li>
</ol>
<p>이미 채택된 Cache 컴포넌트와 생산 같은 빌드를 필요로 합니다. prefetch 검증을 위해 실행할 수 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-adoption</code></pre>
<p>그런 다음이 프롬프트를 주십시요:</p>
<p>다음 부분의 사전 준비를 통해 이 프로젝트에서 Partial Prefetching을 채택하십시오.</p>
<h3 id="next-partial-prefetching-optimizer"><code>next-partial-prefetching-optimizer</code></h3>
<p><a href="https://www.skills.sh/vercel/next.js/next-partial-prefetching-optimizer">next-partial-prefetching-optimizer</a> Skill은 대상 탐색 또는 탐색 세트를 취하며 각 클릭 전에 준비한 UI를 통해 작동합니다.</p>
<ol>
<li>각 탐색에 대한 요청된 행동을 미리 읽은 계약으로 켭니다. 탐색을 기다리는 것은 시작될 때입니다.</li>
<li><a href="#/docs/app/guides/testing/playwright#testing-instant-navigations">instant()</a> 테스트에서 각 계약 캡처.</li>
<li>최적화된 프리피칭 패턴을 적용하고 회귀 적용으로 통과 테스트를 유지합니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
</ol>
<p>그것은 캐시 컴포넌트와 부분적인 Prefetching 이미 채택.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-optimizer</code></pre>
<p>다음 에이전트에게 다음과 같은 신속한</p>
<p>/products에서 /products/[id]에 탐색 할 때 제품 제목을 즉시 만드십시오. 다음 부분 프리피칭-optimizer 기술을 사용하십시오.</p>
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
<td><code>next-bundle-optimizer</code> 기술 추가.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>이 가이드에 설명된 API 및 도구에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/mcp">Next.js MCP Server</a>: 내장 MCP 엔드포인트를 통해 Next.js 앱에 코딩 에이전트 액세스를 제공하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/getting-started/upgrading">업그레이드</a> — Next.js를 최신 정식 버전 또는 카나리 버전으로 업그레이드합니다.</li>
<li>AgentRules: Next.js가 AI 코딩 에이전트에 대한 지침을 작성하는지 여부를 구성합니다. <a href="#/docs/app/api-reference/config/next-config-js/agentRules">↗ agentRules</a></li>
<li>AgentFeedback: AI 코딩 에이전트가 준비한 Next.js 문제점 보고서에 대한 검토 흐름을 활성화. <a href="#/docs/app/api-reference/config/next-config-js/agentFeedback">↗ agentFeedback</a></li>
<li>AgentUpgrade: 코딩 에이전트 업그레이드 및 알림 구성. <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">↗ agentUpgrade</a></li>
</ul>
`,
  en: `<p>AI coding agents may rely on training data that predates the Next.js version installed in a project. To help agents use current APIs and verify their work, Next.js provides and evaluates version-matched documentation, managed project instructions, agent-guided upgrades, runtime tools, structured errors, reusable Skills, and optional agent feedback. See the results in the <a href="https://nextjs.org/evals">Next.js agent evaluations</a>.</p>
<p>For more background, read about the AI tooling introduced in <a href="https://nextjs.org/blog/next-16-2-ai">Next.js 16.2</a> and <a href="https://nextjs.org/blog/next-16-3-ai-improvements">Next.js 16.3</a>.</p>
&lt;span id="step-1-point-agents-at-the-bundled-docs" /&gt;

<h2 id="version-matched-documentation">Version-matched documentation</h2>
<p>Next.js 16.2 and later include documentation that matches the installed framework version. The documentation is available at <code>node_modules/next/dist/docs/</code> and mirrors the structure of the <a href="#/docs">Next.js documentation site</a>:</p>
<pre data-lang="txt"><code>node_modules/next/dist/docs/
├── app/
│   ├── getting-started/
│   ├── guides/
│   └── api-reference/
├── pages/
├── architecture/
├── messages/
├── index.md
└── llms.txt</code></pre>
<p>The bundled copy gives coding agents access to the APIs and patterns supported by the project without a network request or external lookup. <a href="#/docs/app/getting-started/upgrading">Upgrading Next.js</a> also updates the bundled documentation.</p>
<p>Older packages use numbered paths such as <code>01-app/02-guides/</code>. If your <code>AGENTS.md</code> contains a file index generated by the <code>agents-md</code> codemod, rerun the codemod after upgrading to refresh its paths.</p>
<p>In versions that include <code>llms.txt</code>, search the index by topic, title, or filename. For example, searching for “modal” finds the Intercepting Routes page through its description:</p>
<pre data-lang='bash title="macOS or Linux"'><code>grep -i 'modal' node_modules/next/dist/docs/llms.txt</code></pre>
<pre data-lang='powershell title="PowerShell"'><code>Select-String -Pattern 'modal' -Path 'node_modules/next/dist/docs/llms.txt'</code></pre>
<p>Open the matching path relative to <code>dist/docs/</code>. If a term isn't in the index, search the Markdown files themselves.</p>
<h3 id="managed-documentation-instructions">Managed documentation instructions</h3>
<p>Next.js makes the bundled documentation discoverable through managed instructions in <code>AGENTS.md</code> at the project root. Coding agents such as Claude Code, Codex, Cursor, and GitHub Copilot read this file when they start a session.</p>
<p><a href="#/docs/app/api-reference/cli/create-next-app"><code>create-next-app</code></a> creates the agent files for new projects. Running <code>next dev</code> creates or updates the managed instructions for existing projects. The block directs the agent to the documentation installed with the project:</p>
<pre data-lang='md title="AGENTS.md"'><code>&lt;!-- BEGIN:nextjs-agent-rules --&gt;

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in \`node_modules/next/dist/docs/\` (resolved from this file's directory; in monorepos the \`next\` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by \`next dev\` — verify at \`node_modules/next/dist/server/lib/generate-agent-files.js\`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

&lt;!-- END:nextjs-agent-rules --&gt;</code></pre>
<p>Next.js updates only the content between the agent rules markers and preserves the rest of <code>AGENTS.md</code>.</p>
<p><a href="https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals">Research comparing <code>AGENTS.md</code> with knowledge Skills</a> found a 100% pass rate with bundled documentation, compared with up to 79% for Skill-based approaches. See the current <a href="https://nextjs.org/evals">Next.js agent evaluation results</a>.</p>
<p>Managed documentation instructions are enabled by default. See the <a href="#/docs/app/api-reference/config/next-config-js/agentRules"><code>agentRules</code> API reference</a> to configure or disable them.</p>
<h3 id="version-support">Version support</h3>
<h4 id="nextjs-165-and-later">Next.js 16.5 and later</h4>
<p>Running <code>next dev</code> creates and updates managed documentation instructions in <code>AGENTS.md</code> by default. Set <code>agentRules: false</code> to disable this behavior.</p>
<h4 id="nextjs-163-and-164">Next.js 16.3 and 16.4</h4>
<p>These versions include bundled documentation and support managed documentation instructions.</p>
<h4 id="nextjs-162">Next.js 16.2</h4>
<p>Next.js 16.2 includes the bundled documentation but does not generate instructions automatically.</p>
<h4 id="nextjs-161-and-earlier">Next.js 16.1 and earlier</h4>
<p>Next.js 16.1 and earlier do not include the bundled documentation. The legacy <code>agents-md</code> command downloads a version-matched copy to <code>.next-docs/</code> and indexes it in <code>AGENTS.md</code>:</p>
<pre data-lang="bash"><code>npx @next/codemod@canary agents-md</code></pre>
<h3 id="docs-over-the-network">Docs over the network</h3>
<p>The Next.js documentation is also available as Markdown over the network for agents that fetch pages instead of reading <code>node_modules</code>. Every page on <a href="#/docs">nextjs.org/docs</a> has a plain Markdown version at its <code>.md</code> URL, and clients that send an <code>Accept: text/markdown</code> header receive Markdown. This includes the per-error pages under <code>/docs/messages</code>.</p>
<p>The index at <a href="https://nextjs.org/docs/llms.txt"><code>/docs/llms.txt</code></a> and the single-file <a href="https://nextjs.org/docs/llms-full.txt"><code>/docs/llms-full.txt</code></a> follow the <a href="https://llmstxt.org/"><code>llms.txt</code> convention</a>, so agents that already read <code>llms.txt</code> for other tools can discover the Next.js docs the same way.</p>
<h2 id="automatic-agent-feedback">Automatic agent feedback</h2>
<p>Automatic agent feedback lets coding agents keep track of potential Next.js issues without interrupting the current user request. Before the final response, the agent evaluates those issues and opens each qualifying report in a separate review form in your default browser.</p>
<p>Before opening a form, the agent attempts to anonymize the report by replacing customer and project details with generic descriptions and omitting source code, logs, paths, URLs, secrets, and personal information. Review the draft and remove anything you don't want to include. Nothing is sent until you select <strong>Send feedback</strong>.</p>
<p>With the option and Next.js Telemetry enabled outside CI, <code>next dev</code> adds the following managed feedback instructions to <code>AGENTS.md</code>:</p>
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
<p>Next.js updates only the content between the agent feedback markers and preserves the rest of the file.</p>
<p>Automatic agent feedback is experimental, disabled by default, and available only when <a href="https://nextjs.org/telemetry">Next.js Telemetry</a> is enabled. It does not run in CI. See the <a href="#/docs/app/api-reference/config/next-config-js/agentFeedback"><code>agentFeedback</code> API reference</a> to enable it.</p>
<h2 id="agent-guided-upgrades">Agent-guided upgrades</h2>
<p><code>next upgrade --agent</code> checks for an available upgrade, gathers the version-matched migration guides, and hands the task to a coding agent. The agent applies the changes and verifies the app:</p>
<pre data-lang='bash title="Terminal"'><code>npx next@canary upgrade --agent=latest</code></pre>
<p>The experimental <a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade"><code>agentUpgrade</code></a> option shows security upgrade reminders during <code>next dev</code> and <code>next build</code> by default. See <a href="#/docs/app/guides/upgrading/agent-upgrade">Upgrade with a coding agent</a> for the available policies and workflow.</p>
<p>When upgrade reminders are enabled, <code>next dev</code> also creates or updates a separate managed upgrade block in <code>AGENTS.md</code>. Set <code>experimental.agentUpgrade: false</code> to disable reminders and remove this block. Documentation rules and feedback instructions have independent settings.</p>
&lt;span id="step-2-give-agents-runtime-visibility" /&gt;

<h2 id="runtime-visibility">Runtime visibility</h2>
<p>Agents need both framework and browser state to verify a running application. Next.js and its supporting tools expose these complementary views as structured text.</p>
<p>First, <code>next dev</code> forwards browser console errors and warnings to the terminal (the <a href="#/docs/app/api-reference/config/next-config-js/logging"><code>logging.browserToTerminal</code></a> config), so the output agents already read carries the client-side failures they're asked to fix.</p>
<p><code>next dev</code> also writes its PID, port, and URL to <code>.next/dev/lock</code>. If you run <code>next dev</code> while another development server is already running for the project, the command prints the existing server's URL and PID, along with a command to stop it. Continue with the existing server when possible to avoid interrupting the active development session.</p>
<p>The <strong>framework's view</strong> comes from the <a href="#/docs/app/guides/mcp">Next.js MCP server</a> at <code>/_next/mcp</code>, which exposes the running dev server's routes, server logs, and compilation issues. Its <code>get_compilation_issues</code> and <code>compile_route</code> tools report whether the code compiles straight from the dev server, so an agent doesn't have to run a full <code>next build</code> to find out.</p>
<p>The <a href="#/docs/app/guides/ai-agents#next-dev-loop"><code>next-dev-loop</code> skill</a> adds the <strong>browser's view</strong> through <a href="https://github.com/vercel-labs/agent-browser"><code>agent-browser</code></a>, a CLI that exposes the DOM, console, network, and Web Vitals as structured text. The skill opens the browser with React inspection enabled. Use <a href="#/docs/app/guides/ai-agents/react-introspection">React introspection</a> to inspect the component tree, list Suspense boundaries, or see which components rendered after an interaction.</p>
<p>Together with the Next.js MCP server, <code>next-dev-loop</code> combines the framework's and the browser's perspectives into one edit-and-verify loop.</p>
&lt;span id="inspecting-a-client-navigation" /&gt;

<p>With Cache Components enabled, an agent can inspect a link’s prefetched UI in <code>next dev</code> with the <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Navigation Inspector</a> or <a href="#/docs/app/guides/instant-navigation#inspect-loading-states-with-browser-automation">Playwright’s <code>instant()</code></a>.</p>
&lt;span id="step-3-let-errors-drive-the-fixes" /&gt;

<h2 id="built-in-guidance-for-errors">Built-in guidance for errors</h2>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> enabled, a blocking error presents labeled fixes, each making a different trade-off. The dev overlay adds a <strong>Copy prompt</strong> button that packages the chosen fix into a paste-ready prompt. The prompt walks the agent through reading the matching error page, applying the canonical pattern, and verifying the result at runtime.</p>
<p>The same menu prints in the <code>next dev</code> terminal and in <code>next build</code> output, so an agent reading CI logs sees it too:</p>
<pre data-lang='txt title="Terminal"'><code>Route "/products/[slug]": Next.js encountered uncached data during prerendering.

\`fetch(...)\` or \`connection()\` accessed outside of \`&lt;Suspense&gt;\` prevents the route
from being prerendered, blocking the page load and leading to a slower user experience.

Ways to fix this:
  - [stream] Provide a placeholder with \`&lt;Suspense fallback={...}&gt;\` around the data access
  - [cache] Cache the data access with \`"use cache"\` (does not apply to \`connection()\`)
  - [block] Set \`export const instant = false\` to allow a blocking route

Learn more: https://nextjs.org/docs/messages/blocking-prerender-dynamic
    at ProductPage (app/products/[slug]/page.tsx:52:32)
    ...</code></pre>
<p><code>next dev</code> shows all validation errors with source-mapped stacks in the overlay and terminal. Production builds minify server code and stop after a route fails. Use <a href="#/docs/app/guides/building#debug-prerender-errors"><code>next build --debug-prerender</code></a> to enable server source maps and continue checking other routes.</p>
<p>The <code>Learn more</code> link resolves to a per-error page under <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic"><code>/docs/messages</code></a> written for agents to read. Each page follows the same shape, with the canonical patterns for every fix, the trade-offs against the other fixes, and the gotchas an agent is likely to miss on a first attempt. The <a href="#/docs/app/guides/instant-navigation#ai-workflow">Instant navigation guide</a> walks through the full loop an agent runs on these errors, from reading the insight to writing an <code>instant()</code> test that fails before the fix and passes once it's in place.</p>
&lt;span id="step-4-hand-multi-step-workflows-to-skills" /&gt;

<h2 id="skills-for-multi-step-workflows">Skills for multi-step workflows</h2>
<p>Framework knowledge comes from the bundled docs, not from Skills. <a href="https://nextjs.org/evals">Benchmark results</a> show that always-available context outperforms on-demand retrieval. Skills cover the tasks that are workflows rather than lookups, such as adopting Cache Components or Partial Prefetching across an app. Next.js Skills package these as structured instructions an agent installs and follows, sequencing the work and pointing at the relevant docs and <a href="#/docs/app/guides/ai-agents#runtime-visibility">runtime tooling</a> along the way.</p>
<p>You can <a href="https://github.com/vercel/next.js/tree/canary/skills">browse the source for these Skills</a> in the Next.js repository and <a href="https://www.skills.sh/vercel/next.js">find them on skills.sh</a>.</p>
<p>The Skills serve three different workflow types:</p>
<ul>
<li><strong>Runtime foundations</strong> such as <code>next-dev-loop</code> give any coding task a repeatable inspect, edit, and verify cycle.</li>
<li><strong>Interactive workflows</strong> make broader changes with user checkpoints, such as adopting Cache Components or Partial Prefetching across an app.</li>
<li><strong>Unattended loops</strong> work toward a verifiable goal and stop only for genuine decisions.</li>
</ul>
<h3 id="next-dev-loop"><code>next-dev-loop</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-dev-loop"><code>next-dev-loop</code></a> runtime foundation verifies changes against a running dev server using the <a href="#/docs/app/guides/mcp">MCP server</a> and browser.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-dev-loop</code></pre>
<p>Then give the agent this prompt:</p>
<p>After every edit, verify the page still works at runtime using the next-dev-loop Skill.</p>
<h3 id="next-performance"><code>next-performance</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-performance"><code>next-performance</code></a> skill diagnoses whether a slowdown comes from an App Router server request or browser-side JavaScript. It uses <a href="#/docs/app/guides/request-insights">Request Insights</a> for server latency and routes browser bundle problems to <a href="#/docs/app/guides/ai-agents#next-bundle-optimizer"><code>next-bundle-optimizer</code></a>.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-performance</code></pre>
<p>Ask the agent to diagnose before changing the application:</p>
<p>Diagnose why this Next.js app is slow using the next-performance Skill.</p>
<h3 id="next-bundle-optimizer"><code>next-bundle-optimizer</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-bundle-optimizer"><code>next-bundle-optimizer</code></a> skill uses Turbopack's bundle analyzer to identify sources of large client-side bundles that impact your site's initial load performance.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-bundle-optimizer</code></pre>
<p>In audit-only mode, it produces a report without making any changes:</p>
<p>Use the next-bundle-optimizer skill to produce a report of the initial load performance of this site.</p>
<p>You can also tell your agent to fix any issues, and it will optimize your site based on its findings. Or have it focus on a specific route by providing the route in the prompt.</p>
<h3 id="next-cache-components-adoption"><code>next-cache-components-adoption</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-cache-components-adoption"><code>next-cache-components-adoption</code></a> Skill migrates an app to <a href="#/docs/app/getting-started/caching">Cache Components</a>:</p>
<ol>
<li>Turns the flag on and finds the routes that can't prerender.</li>
<li>Fixes them one feature at a time, checking in with you before moving on.</li>
<li>Confirms a feature against <code>next dev</code> and <code>next build</code> before leaving it.</li>
</ol>
<p>The Skill supports both a series of pull requests and a single-branch migration.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-adoption</code></pre>
<p>Then give the agent this prompt:</p>
<p>Adopt Cache Components in this project using the next-cache-components-adoption Skill.</p>
<h3 id="next-cache-components-optimizer"><code>next-cache-components-optimizer</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-cache-components-optimizer"><code>next-cache-components-optimizer</code></a> Skill expands a target route's static shell to include the useful UI you want available on an initial load:</p>
<ol>
<li>Writes a failing <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> test for the static-shell UI you named.</li>
<li>Refactors the route until it passes, often by moving a data read below a <code>&lt;Suspense&gt;</code> boundary.</li>
<li>Commits the passing test with the refactoring, so it catches future regressions.</li>
</ol>
<p>Use it after adopting <a href="#/docs/app/getting-started/caching">Cache Components</a> to optimize an initial load or client navigation. To prefetch URL-specific content for an already-instant destination, use the <a href="#/docs/app/guides/ai-agents#next-partial-prefetching-optimizer"><code>next-partial-prefetching-optimizer</code></a> instead.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-cache-components-optimizer</code></pre>
<p>Then give the agent a prompt like:</p>
<p>Optimize the static shell for /dashboard using the next-cache-components-optimizer Skill. On an initial load, the header and project list should be available immediately.</p>
<h3 id="next-partial-prefetching-adoption"><code>next-partial-prefetching-adoption</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-partial-prefetching-adoption"><code>next-partial-prefetching-adoption</code></a> Skill moves an app onto <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>, where links share one App Shell:</p>
<ol>
<li>Audits existing <code>&lt;Link prefetch={true}&gt;</code> navigations and identifies the prefetched UI to preserve.</li>
<li>Captures that UI in passing <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> tests before enabling Partial Prefetching, then migrates each destination until the same tests pass unchanged.</li>
<li>Enables the flag, resolves the URL-data insights it surfaces, and marks optional per-link prefetching candidates for later.</li>
</ol>
<p>It needs <a href="#/docs/app/getting-started/caching">Cache Components</a> already adopted and a production-like build it can run for prefetch verification.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-adoption</code></pre>
<p>Then give the agent this prompt:</p>
<p>Adopt Partial Prefetching in this project using the next-partial-prefetching-adoption Skill.</p>
<h3 id="next-partial-prefetching-optimizer"><code>next-partial-prefetching-optimizer</code></h3>
<p>The <a href="https://www.skills.sh/vercel/next.js/next-partial-prefetching-optimizer"><code>next-partial-prefetching-optimizer</code></a> Skill takes a target navigation or set of navigations and works toward the UI you want ready before each click:</p>
<ol>
<li>Turns the requested behavior for each navigation into a contract for what is prefetched, what waits for navigation, and when prefetching begins.</li>
<li>Captures each contract in an <a href="#/docs/app/guides/testing/playwright#testing-instant-navigations"><code>instant()</code></a> test.</li>
<li>Applies the <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> patterns and keeps the passing tests as regression coverage.</li>
</ol>
<p>It needs Cache Components and Partial Prefetching already adopted.</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel/next.js --skill next-partial-prefetching-optimizer</code></pre>
<p>Then give the agent a prompt like:</p>
<p>Make the product title instant when navigating from /products to /products/[id]. Use the next-partial-prefetching-optimizer Skill.</p>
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
<td><code>next-bundle-optimizer</code> skill added.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the APIs and tools described in this guide.</p>
<ul>
<li><a href="#/docs/app/guides/mcp">Next.js MCP Server</a>: Learn how to give coding agents access to your running Next.js app through the built-in MCP endpoint.</li>
<li><a href="#/docs/app/getting-started/upgrading">Upgrading</a>: Learn how to upgrade your Next.js application to the latest version or canary.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/agentRules">agentRules</a>: Configure whether Next.js creates instructions for AI coding agents.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/agentFeedback">agentFeedback</a>: Enable a review flow for Next.js issue reports prepared by AI coding agents.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/agentUpgrade">agentUpgrade</a>: Configure coding agent upgrades and reminders.</li>
</ul>
`
})
