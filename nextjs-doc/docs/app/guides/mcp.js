registerDocument("/docs/app/guides/mcp", {
  ko: `<p><a href="https://modelcontextprotocol.io">Model Context Protocol (MCP)</a>은 AI Agent와 코딩 조수를 하나의 공유 인터페이스를 통해 애플리케이션과 상호 작용할 수 있는 개방형 표준입니다.</p>
<p>Next.js 16 이상에서 개발 서버는 <code>/_next/mcp</code>에서 MCP 엔드포인트를 노출합니다. 코딩 에이전트는 실행중인 앱의 오류, 경로, 로그 및 컴파일 문제의보기를 제공합니다. 에이전트 클라이언트를 연결하려면 <a href="https://www.npmjs.com/package/next-devtools-mcp">next-devtools-mcp</a> 패키지를 설치하십시오.</p>
<p><a href="#/docs/app/guides/ai-agents#next-dev-loop">next-dev-loop</a> 호출 <code>/_next/mcp</code>와 같은 기술이 직접 작동하므로이 설정없이 작동합니다.</p>
<h2 id="getting-started">시작</h2>
<p><a href="https://www.npmjs.com/package/add-mcp">add-mcp</a>를 가진 당신의 기계에 코딩 대리인을 위한 <code>next-devtools-mcp</code>를 설치하십시오:</p>
<pre data-lang='bash title="Terminal"'><code>npx add-mcp next-devtools-mcp@latest</code></pre>
<p>또는 프로젝트의 루트에 <code>.mcp.json</code> 파일에 추가:</p>
<pre data-lang='json title=".mcp.json"'><code>{
  "mcpServers": {
    "next-devtools": {
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    }
  }
}</code></pre>
<p>개발 서버를 시작할 때 <code>next-devtools-mcp</code>은 다음을 실행하는 것과 연결합니다.js 인스턴스. 클라이언트 별 설정의 경우 <code>next-devtools-mcp</code> 저장소를 참조하십시오. <a href="https://github.com/vercel/next-devtools-mcp">↗ next-devtools-mcp repository</a></p>
<h2 id="capabilities">역량</h2>
<p><code>next-devtools-mcp</code>은 Next.js 개발 서버에 에이전트 클라이언트를 연결합니다. 이 도구를 에이전트를 제공합니다:</p>
<ul>
<li><code>nextjs_index</code>: Next.js dev 서버를 실행하고 실행 도구를 나열합니다.</li>
<li><code>nextjs_call</code>: 발견된 dev 서버에 runtime tool을 호출합니다.</li>
<li><code>nextjs_docs</code>: <code>node_modules/next/dist/docs/</code>에 설치된 Next.js와 번들된 버전 일치된 docs에 대리인을 점하십시오.</li>
<li><code>browser_eval</code>: <a href="https://github.com/vercel-labs/agent-browser">agent-browser</a> CLI에서 에이전트를 포인트로 실제 브라우저에서 페이지를 확인합니다.</li>
</ul>
<p><code>nextjs_docs</code>과 <code>browser_eval</code>는 일을 스스로하지 않습니다. 그들은 문서가 또는 CLI를 실행하는 방법, 에이전트가 직접 사용합니다.</p>
<h3 id="runtime-tools">Runtime 도구</h3>
<p><code>nextjs_call</code>을 통해 에이전트는 Next.js 개발 서버가 <code>/_next/mcp</code>에 노출 할 수 있는 도구를 사용할 수 있습니다.</p>
<ul>
<li><code>get_errors</code>: <code>next.config</code> 검증, 브라우저 실행 시간 오류, 소스 맵핑 스택 추적 오류를 빌드하는 차세대 오류 상태를 포함하여 현재 오류 상태를 가져옵니다.</li>
<li><code>get_logs</code>: 브라우저 콘솔 로그와 서버 출력을 포함하는 개발 로그 파일에 경로를 가져옵니다.</li>
<li><code>get_page_metadata</code>: 현재 페이지 렌더링에 기여하는 것에 대한 런타임 메타데이터를 가져옵니다. 브라우저에서 페이지를 열려면.</li>
<li><code>get_project_metadata</code>: 프로젝트 경로와 dev 서버 URL을 가져옵니다.</li>
<li><code>get_routes</code>: 파일시스템을 스캔하여 입력 포인트가 되는 모든 경로를 가져옵니다. 라우터 타입(<code>appRouter</code>, <code>pagesRouter</code>)에 의해 그룹화된 경로로 돌아갑니다. 동적 세그먼트는 <code>[param]</code> 또는 <code>[...slug]</code> 패턴으로 나타납니다.</li>
<li><code>get_server_action_by_id</code>: 소스 파일과 내보내기 이름을 찾기 위해 ID에 의해 서버 동작을 찾습니다.</li>
<li><code>get_compilation_issues</code>: 오류, 누락된 모듈 및 오류를 변환하는 것과 같은 모든 경로 및 반환 컴파일 문제를 위한 모듈 그래프를 구축합니다. 브라우저 세션이 필요하지 않습니다. Turbopack 만.</li>
<li><code>compile_route</code>: HTTP 요청을 하지 않고 특정 경로에 컴파일. <code>routeSpecifier</code> (예를 들어, <code>/blog/[slug]</code>, <code>get_routes</code>로 반환) 또는 <code>path</code> (예를 들어, <code>/blog/hello-world</code>)를 수락하면 매칭 경로로 해결됩니다. 경로에 대한 컴파일 문제들을 반환합니다. 터보팩 전용.</li>
<li><code>get_request_insights</code>: 최근 앱 라우터 요청 타임라인, 서버 fetches 및 캐시 동작을 로컬 스팬 레코더에 의해 캡처. <code>experimental.requestInsights</code>를 요구합니다.</li>
</ul>
<p>컴파일 도구로, 에이전트는 실행중인 dev 서버에서 컴파일하는지 확인할 수 있습니다. 대신 <code>next build</code>을 실행하는 동안 그들은 여전히 편집.</p>
<h2 id="development-workflow">개발 워크플로우</h2>
<ol>
<li>Next.js 개발 서버를 시작하십시오:</li>
</ol>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev</code></pre>
<ol start="2">
<li><p>코딩 에이전트는 <code>next-devtools-mcp</code>을 통해 Next.js 인스턴스를 실행하는 데 연결됩니다.</p>
</li>
<li><p>브라우저에서 작업중인 페이지를 엽니다. <code>get_errors</code> 및 <code>get_page_metadata</code>와 같은 도구는 활성 브라우저 세션에서 읽습니다.</p>
</li>
<li><p>아래 예시로 실행 앱에 대한 에이전트를 요청하십시오.</p>
</li>
</ol>
<h2 id="examples">예제</h2>
<h3 id="error-detection-and-diagnosis">오류 검출 및 진단</h3>
<p>실행중인 앱에서 오류에 대한 귀하의 대리인에게 문의하십시오.</p>
<p>현재 어떤 오류가 내 애플리케이션에 있습니까?</p>
<p>에이전트가</p>
<ul>
<li>실행중인 dev 서버를 <code>nextjs_index</code>로 찾으세요</li>
<li><code>get_errors</code>을 <code>nextjs_call</code>로 호출하여 현재 오류를 검색합니다.</li>
<li>오류 분석 및 수정 제안</li>
</ul>
<p>Agent 응답 (확대 클릭)</p>
<pre data-lang="txt"><code>&gt; fix errors on the page

⏺ I'll check which errors the running app reports before changing anything.

⏺ next-devtools - nextjs_index (MCP)
⏺ next-devtools - nextjs_call (MCP)(port: 3000, toolName: "get_errors")
  ⎿ # Found errors in 1 browser session(s)

    ## Session: /about

    **1 error(s) found**

    ### Runtime Errors

    #### Error 1 (Type: recoverable)

    **Error**: Hydration failed because the server rendered text didn't match the client.

⏺ The /about page renders "server" on the server and "client" in the browser,
  which causes a hydration mismatch. I'll fix the component and check again.</code></pre>
<h3 id="concepts-and-best-practices">개념과 모범 사례</h3>
<p>Ask 개념적인 질문</p>
<p>App Router에서 'use client'를 사용해야 하나요?</p>
<p>이 에이전트는 프로젝트와 답변을 묶은 Next.js docs를 읽고 코드베이스에서 예제와 함께 답변합니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>Next.js 16+ 개발 서버는 <code>/_next/mcp</code>의 MCP 엔드포인트를 실행합니다. <code>next-devtools-mcp</code> 패키지는 이러한 엔드포인트를 발견하고 그들과 소통합니다.</p>
<ul>
<li>다른 포트에서 실행되는 여러 Next.js 인스턴스에 연결</li>
<li>다음의 오른쪽 도구 호출.js dev 서버</li>
<li>에이전트를 한 세트의 도구에 대한 모든 인스턴스</li>
</ul>
<p><code>next-devtools-mcp</code>을 통해 연결되는 에이전트는 Next.js 프로젝트와 버전의 동일한 설정을 사용합니다.</p>
<p>endpoint는 기본적으로 활성화됩니다. 그것을 비활성화하려면, <code>experimental.mcpServer</code>를 <code>next.config</code>에서 <code>false</code>로 설정하십시오.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="mcp-server-not-connecting">MCP 서버 연결하지 않음</h3>
<ul>
<li>Next.js 16 이상 사용</li>
<li>Verify <code>next-devtools-mcp</code>는 에이전트 클라이언트에서 구성되며, 예를 들어 <code>.mcp.json</code></li>
<li><code>experimental.mcpServer</code>가 <code>next.config</code>에서 <code>false</code>로 설정되지 않는다는 것을 확인</li>
<li><code>npm run dev</code>로 개발 서버를 시작하거나 이미 실행된 경우 다시 시작하십시오.</li>
<li>코딩 에이전트가 MCP 서버 구성을 로드했는지 확인하십시오.</li>
</ul>
<ul>
<li>AI 코딩 에이전트: 다음을 돕는 방법을 알아보기.js AI 코딩 에이전트 사용 현재 프레임워크 가이드, 애플리케이션을 검사, 변경 확인, 및 보고서 문제. <a href="#/docs/app/guides/ai-agents">↗ AI Coding Agents</a></li>
</ul>
`,
  en: `<p>The <a href="https://modelcontextprotocol.io">Model Context Protocol (MCP)</a> is an open standard that lets AI agents and coding assistants interact with your applications through one shared interface.</p>
<p>In Next.js 16 and later, the development server exposes an MCP endpoint at <code>/_next/mcp</code>. It gives coding agents the running app's view of errors, routes, logs, and compilation issues. To connect your agent client to it, install the <a href="https://www.npmjs.com/package/next-devtools-mcp"><code>next-devtools-mcp</code></a> package.</p>
<p>Skills such as <a href="#/docs/app/guides/ai-agents#next-dev-loop"><code>next-dev-loop</code></a> call <code>/_next/mcp</code> directly, so they work without this setup.</p>
<h2 id="getting-started">Getting started</h2>
<p>Install <code>next-devtools-mcp</code> for the coding agents on your machine with <a href="https://www.npmjs.com/package/add-mcp"><code>add-mcp</code></a>:</p>
<pre data-lang='bash title="Terminal"'><code>npx add-mcp next-devtools-mcp@latest</code></pre>
<p>Or add it to the <code>.mcp.json</code> file at the root of your project:</p>
<pre data-lang='json title=".mcp.json"'><code>{
  "mcpServers": {
    "next-devtools": {
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    }
  }
}</code></pre>
<p>When you start your development server, <code>next-devtools-mcp</code> discovers and connects to the running Next.js instance. For client-specific setup, see the <a href="https://github.com/vercel/next-devtools-mcp">next-devtools-mcp repository</a>.</p>
<h2 id="capabilities">Capabilities</h2>
<p><code>next-devtools-mcp</code> connects your agent client to the Next.js development server. It gives agents these tools:</p>
<ul>
<li><strong><code>nextjs_index</code></strong>: Discovers running Next.js dev servers and lists the runtime tools each one exposes.</li>
<li><strong><code>nextjs_call</code></strong>: Calls a runtime tool on a discovered dev server.</li>
<li><strong><code>nextjs_docs</code></strong>: Points the agent at the version-matched docs bundled with your installed Next.js in <code>node_modules/next/dist/docs/</code>.</li>
<li><strong><code>browser_eval</code></strong>: Points the agent at the <a href="https://github.com/vercel-labs/agent-browser"><code>agent-browser</code></a> CLI for verifying pages in a real browser.</li>
</ul>
<p><code>nextjs_docs</code> and <code>browser_eval</code> don't do the work themselves. They tell the agent where the docs are or how to run the CLI, and the agent uses them directly.</p>
<h3 id="runtime-tools">Runtime tools</h3>
<p>Through <code>nextjs_call</code>, agents can use the tools the Next.js development server exposes at <code>/_next/mcp</code>:</p>
<ul>
<li><strong><code>get_errors</code></strong>: Get the current error state, including Next.js global errors such as <code>next.config</code> validation, browser runtime errors, and build errors with source-mapped stack traces.</li>
<li><strong><code>get_logs</code></strong>: Get the path to the development log file, which contains browser console logs and server output.</li>
<li><strong><code>get_page_metadata</code></strong>: Get runtime metadata about what contributes to the current page render. Requires the page to be open in a browser.</li>
<li><strong><code>get_project_metadata</code></strong>: Get the project path and dev server URL.</li>
<li><strong><code>get_routes</code></strong>: Get all routes that will become entry points by scanning the filesystem. Returns routes grouped by router type (<code>appRouter</code>, <code>pagesRouter</code>). Dynamic segments appear as <code>[param]</code> or <code>[...slug]</code> patterns.</li>
<li><strong><code>get_server_action_by_id</code></strong>: Look up a Server Action by its ID to find its source file and export name.</li>
<li><strong><code>get_compilation_issues</code></strong>: Build the module graph for all routes and return compilation issues such as resolve errors, missing modules, and transform errors. Doesn't require a browser session. Turbopack only.</li>
<li><strong><code>compile_route</code></strong>: Compile a specific route without making an HTTP request to it. Accepts either a <code>routeSpecifier</code> (for example, <code>/blog/[slug]</code>, as returned by <code>get_routes</code>) or a <code>path</code> (for example, <code>/blog/hello-world</code>), which is resolved to the matching route. Returns any compilation issues for the route. Turbopack only.</li>
<li><strong><code>get_request_insights</code></strong>: Get recent App Router request timelines, server fetches, and cache behavior captured by the local span recorder. Requires <code>experimental.requestInsights</code>.</li>
</ul>
<p>With the compilation tools, agents can check whether code compiles from the running dev server instead of running <code>next build</code> while they are still editing.</p>
<h2 id="development-workflow">Development workflow</h2>
<ol>
<li>Start your Next.js development server:</li>
</ol>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun dev</code></pre>
<ol start="2">
<li><p>Your coding agent connects to the running Next.js instance through <code>next-devtools-mcp</code>.</p>
</li>
<li><p>Open the pages you're working on in the browser. Tools such as <code>get_errors</code> and <code>get_page_metadata</code> read from active browser sessions.</p>
</li>
<li><p>Ask your agent about the running app, as in the examples below.</p>
</li>
</ol>
<h2 id="examples">Examples</h2>
<h3 id="error-detection-and-diagnosis">Error detection and diagnosis</h3>
<p>Ask your agent about errors in the running app:</p>
<p>What errors are currently in my application?</p>
<p>The agent will:</p>
<ul>
<li>Discover the running dev server with <code>nextjs_index</code></li>
<li>Call <code>get_errors</code> through <code>nextjs_call</code> to retrieve the current errors</li>
<li>Analyze the errors and suggest fixes</li>
</ul>
<p><strong>Agent response (click to expand)</strong></p>
<pre data-lang="txt"><code>&gt; fix errors on the page

⏺ I'll check which errors the running app reports before changing anything.

⏺ next-devtools - nextjs_index (MCP)
⏺ next-devtools - nextjs_call (MCP)(port: 3000, toolName: "get_errors")
  ⎿ # Found errors in 1 browser session(s)

    ## Session: /about

    **1 error(s) found**

    ### Runtime Errors

    #### Error 1 (Type: recoverable)

    **Error**: Hydration failed because the server rendered text didn't match the client.

⏺ The /about page renders "server" on the server and "client" in the browser,
  which causes a hydration mismatch. I'll fix the component and check again.</code></pre>
<h3 id="concepts-and-best-practices">Concepts and best practices</h3>
<p>Ask conceptual questions:</p>
<p>When should I use 'use client' in the App Router?</p>
<p>The agent reads the version-matched Next.js docs bundled with your project and answers with examples from your codebase.</p>
<h2 id="how-it-works">How it works</h2>
<p>The Next.js 16+ development server runs a built-in MCP endpoint at <code>/_next/mcp</code>. The <code>next-devtools-mcp</code> package discovers these endpoints and communicates with them, so it can:</p>
<ul>
<li>Connect to multiple Next.js instances running on different ports</li>
<li>Forward tool calls to the right Next.js dev server</li>
<li>Give agents one set of tools for every instance</li>
</ul>
<p>Agents that connect through <code>next-devtools-mcp</code> use the same setup across Next.js projects and versions.</p>
<p>The endpoint is enabled by default. To disable it, set <code>experimental.mcpServer</code> to <code>false</code> in <code>next.config</code>.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="mcp-server-not-connecting">MCP server not connecting</h3>
<ul>
<li>Use Next.js 16 or later</li>
<li>Verify <code>next-devtools-mcp</code> is configured in your agent client, for example in <code>.mcp.json</code></li>
<li>Check that <code>experimental.mcpServer</code> is not set to <code>false</code> in <code>next.config</code></li>
<li>Start your development server with <code>npm run dev</code>, or restart it if it was already running</li>
<li>Check that your coding agent has loaded the MCP server configuration</li>
</ul>
<ul>
<li><a href="#/docs/app/guides/ai-agents">AI Coding Agents</a>: Learn how Next.js helps AI coding agents use current framework guidance, inspect applications, verify changes, and report issues.</li>
</ul>
`
})
