registerDocument("/docs/app/guides/ai-agents/react-introspection", {
  ko: `<p>DOM이 변경되었는지 확인하면 React introspection을 사용하지만 렌더링 된 React 컴포넌트를 찾을 필요가 있습니다. <a href="https://agent-browser.dev/react">agent-browser</a>은 컴포넌트 트리를 읽을 수 있으며, Suspense 경계를 나열하고, 컴포넌트가 상호 작용 후 렌더링되는 레코드를 기록합니다.</p>
<p><code>--json</code>로, 이 명령은 JSON 응답에서 형식 출력을 감싸고 있습니다. 컴포넌트 ID와 같은 값에 대한 보고서 텍스트를 읽고 계산을 렌더링합니다.</p>
<h2 id="open-the-route-with-react-inspection">React 검사로 경로 열기</h2>
<p><a href="https://agent-browser.dev/">agent-browser</a>을 설치하고 React 검사를 사용하여 Next.js 개발 서버에서 경로를 엽니다. 그런 다음 명령어를 위한 동일한 브라우저 세션을 사용하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>export AGENT_BROWSER_SESSION=react-introspection
agent-browser --enable react-devtools open http://localhost:3000</code></pre>
<p><a href="#/docs/app/guides/ai-agents#next-dev-loop">next-dev-loop</a>을 사용하는 경우 브라우저 세션을 다시 사용하세요.</p>
<h2 id="find-the-component-behind-a-piece-of-ui">UI의 조각 뒤에 컴포넌트 찾기</h2>
<p>컴포넌트 이름, ID, 부모 관계와 관련된 현재 React 트리를 나열합니다.</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react tree --json</code></pre>
<p>당신이 투자하는 페이지의 부분을 렌더링하는 컴포넌트를 선택합니다. 나무에서 ID로 <code>42</code>을 대체하여 props, Hooks, state, 및 source 위치를 검사합니다.</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react inspect 42 --json</code></pre>
<h2 id="list-suspense-boundaries">목록 Suspense 경계</h2>
<p>로딩이 어렵다면, 페이지에 Suspense 경계를 나열하십시오.</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react suspense --json</code></pre>
<p>보고서를 사용하여 소스에서 검사하는 떨어뜨리기. <code>--only-dynamic</code>을 추가하여 정적 항목을 숨기십시오. 레이아웃이 당신에게 가져지면 Chrome 성능에서 레이아웃 이동 트랙을 사용하여 이동을 확인합니다. 경계표는 후보자를 찾을 수 있도록 도와줍니다. 교대를 측정하지 않거나 경계를 증명하지 않습니다. <a href="https://developer.chrome.com/docs/devtools/performance/reference#layout-shifts">↗ Layout shifts track in Chrome Performance</a></p>
<h2 id="see-what-rendered-after-an-interaction">상호 작용 후 렌더링 된 것을보십시오.</h2>
<p>녹음을 시작하면 필터를 전환하거나 메뉴를 열 때 상호 작용을 다시 재현합니다.</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react renders start</code></pre>
<p>UI가 정착한 후의 중지 기록</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react renders stop --json</code></pre>
<p>컴포넌트 이름을 사용 하 고 다음 검사 하는 컴포넌트를 결정 하는 카운트를 렌더링 합니다. 변경을 만들기 후, 동일한 상호 작용을 반복 하 고 기록 비교.</p>
<p>React 명령 참조를 참조하여 모든 옵션 또는 React Performance 트랙을 통해 React 작업을 수행하여 성능 녹음에 브라우저 활동을 검사합니다. <a href="https://agent-browser.dev/react#react-commands">↗ React command reference</a> <a href="https://react.dev/reference/dev-tools/react-performance-tracks">↗ React Performance Tracks</a></p>
<ul>
<li>AI 코딩 에이전트: 다음을 돕는 방법을 알아보기.js AI 코딩 에이전트 사용 현재 프레임워크 가이드, 애플리케이션을 검사, 변경 확인, 및 보고서 문제. <a href="#/docs/app/guides/ai-agents">↗ AI Coding Agents</a></li>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>: 다음에 스트리밍이 어떻게 작동하나요?js와 그 데이터를 프로그레시브로 프로그레시브로 렌더링하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>Use React introspection when the DOM shows what changed but you need to find the React component that rendered it. <a href="https://agent-browser.dev/react"><code>agent-browser</code></a> can read the component tree, list Suspense boundaries, and record which components render after an interaction.</p>
<p>With <code>--json</code>, these commands wrap their formatted output in a JSON response. Read the report text for values such as component IDs and render counts.</p>
<h2 id="open-the-route-with-react-inspection">Open the route with React inspection</h2>
<p>Install <a href="https://agent-browser.dev/"><code>agent-browser</code></a> and open a route on your running Next.js development server with React inspection enabled. Use the same browser session for the commands that follow.</p>
<pre data-lang='bash title="Terminal"'><code>export AGENT_BROWSER_SESSION=react-introspection
agent-browser --enable react-devtools open http://localhost:3000</code></pre>
<p>If your agent is using <a href="#/docs/app/guides/ai-agents#next-dev-loop"><code>next-dev-loop</code></a>, reuse the browser session the skill opened.</p>
<h2 id="find-the-component-behind-a-piece-of-ui">Find the component behind a piece of UI</h2>
<p>List the current React tree to see component names, IDs, and parent relationships:</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react tree --json</code></pre>
<p>Pick the component that renders the part of the page you are investigating. Replace <code>42</code> with its ID from the tree to inspect its props, hooks, state, and source location when available:</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react inspect 42 --json</code></pre>
<h2 id="list-suspense-boundaries">List Suspense boundaries</h2>
<p>If a loading fallback is hard to locate, list the Suspense boundaries on the page:</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react suspense --json</code></pre>
<p>Use the report to narrow down which fallback to inspect in the source. Add <code>--only-dynamic</code> to hide static entries. If a layout shift brought you here, use the <a href="https://developer.chrome.com/docs/devtools/performance/reference#layout-shifts">Layout shifts track in Chrome Performance</a> to confirm what moved. The boundary list helps you find candidates; it doesn't measure a shift or prove which boundary caused it.</p>
<h2 id="see-what-rendered-after-an-interaction">See what rendered after an interaction</h2>
<p>Start recording, then reproduce the interaction once, such as switching a filter or opening a menu:</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react renders start</code></pre>
<p>Stop recording after the UI settles:</p>
<pre data-lang='bash title="Terminal"'><code>agent-browser react renders stop --json</code></pre>
<p>Use the component names and render counts to decide which component to inspect next. After making a change, repeat the same interaction and compare the recordings.</p>
<p>See the <a href="https://agent-browser.dev/react#react-commands">React command reference</a> for all options or <a href="https://react.dev/reference/dev-tools/react-performance-tracks">React Performance Tracks</a> to inspect React work alongside browser activity in a performance recording.</p>
<ul>
<li><a href="#/docs/app/guides/ai-agents">AI Coding Agents</a>: Learn how Next.js helps AI coding agents use current framework guidance, inspect applications, verify changes, and report issues.</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a>: Learn how streaming works in Next.js and how to use it to progressively render UI as data becomes available.</li>
</ul>
`
})
