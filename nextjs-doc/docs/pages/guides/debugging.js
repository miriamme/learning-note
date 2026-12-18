registerDocument("/docs/pages/guides/debugging", {
  ko: `<p>이 문서는 <a href="https://code.visualstudio.com/docs/editor/debugging">VS Code debugger</a>, <a href="https://developers.google.com/web/tools/chrome-devtools">Chrome DevTools</a>, <a href="https://firefox-source-docs.mozilla.org/devtools-user/">Firefox DevTools</a>를 사용하여 전체 소스 맵 지원으로 Next.js frontend 및 backend 코드를 디버깅 할 수 있는 방법을 설명합니다.</p>
<p>Node.js에 첨부할 수 있는 디버거는 Next.js 애플리케이션을 디버깅하는 데도 사용될 수 있습니다. Node.js 디버깅 가이드에서 더 자세한 내용을 확인할 수 있습니다. <a href="https://nodejs.org/learn/getting-started/debugging/">↗ Debugging Guide</a></p>
<h2 id="debugging-with-vs-code">VS Code와 Debugging</h2>
<p>다음 내용으로 프로젝트의 루트에서 <code>.vscode/launch.json</code>라는 파일 생성:</p>
<pre data-lang='json title="launch.json"'><code>{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev -- --inspect"
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000"
    },
    {
      "name": "Next.js: debug client-side (Firefox)",
      "type": "firefox",
      "request": "launch",
      "url": "http://localhost:3000",
      "reAttach": true,
      "pathMappings": [
        {
          "url": "webpack://_N_E",
          "path": "\${workspaceFolder}"
        }
      ]
    },
    {
      "name": "Next.js: debug full stack",
      "type": "node",
      "request": "launch",
      "program": "\${workspaceFolder}/node_modules/next/dist/bin/next",
      "runtimeArgs": ["--inspect"],
      "skipFiles": ["&lt;node_internals&gt;/**"],
      "serverReadyAction": {
        "action": "debugWithEdge",
        "killOnServerStop": true,
        "pattern": "- Local:.+(https?://.+)",
        "uriFormat": "%s",
        "webRoot": "\${workspaceFolder}"
      }
    }
  ]
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>VS Code에서 Firefox 디버깅을 사용하려면 Firefox 디버거 확장을 설치해야 합니다. <a href="https://marketplace.visualstudio.com/items?itemName=firefox-devtools.vscode-firefox-debug">↗ Firefox Debugger extension</a></p>
</blockquote>
<p><code>npm run dev</code>은 <code>yarn dev</code>로 교체 할 수 있습니다. 원사 또는 <code>pnpm dev</code>를 사용하면 pnpm을 사용한다면.</p>
<p>"Next.js: debug full stack" 구성에서 서버가 준비될 때 브라우저가 열리게 하는 <code>serverReadyAction.action</code>는 브라우저를 지정합니다. <code>debugWithEdge</code>는 Edge 브라우저를 실행하는 것을 의미합니다. Chrome을 사용한다면, 이 값을 <code>debugWithChrome</code>로 변경하십시오.</p>
<p>포트 번호를 변경하면 애플리케이션이 시작되면 <code>3000</code>을 <code>http://localhost:3000</code>로 대체하여 대신 사용할 수 있습니다. <a href="#/docs/pages/api-reference/cli/next#next-dev-options">↗ changing the port number</a></p>
<p>다음을 실행하면 root 이외의 디렉터리에서 Next.js (예를 들어, Turborepo를 사용하는 경우) 서버 측에 <code>cwd</code>을 추가하고 전체 스택 디버깅 작업을 추가해야 합니다. 예를 들어, <code>"cwd": "\${workspaceFolder}/apps/web"</code>.</p>
<p>이제 Debug 패널 (<code>Ctrl+Shift+D</code> Windows/Linux, macOS <code>⇧+⌘+D</code>)에 가서, 발사 구성을 선택하고 <code>F5</code>를 누르거나 Debug를 선택합니다. 명령 Palette에서 디버깅을 시작으로 디버깅 세션을 시작합니다.</p>
<h2 id="using-the-debugger-in-jetbrains-webstorm">Jetbrains WebStorm의 Debugger 사용</h2>
<p>런타임 설정 목록의 드롭 다운 메뉴를 클릭하고 <code>Edit Configurations...</code>을 클릭합니다. <code>JavaScript Debug</code> 디버그 구성을 URL로 <code>http://localhost:3000</code>로 만듭니다. 당신의 liking에 사용자 지정 (예를들면. 디버깅을 위한 브라우저, 프로젝트 파일로 저장), 클릭 <code>OK</code>. 이 디버그 구성을 실행하고 선택한 브라우저가 자동으로 열리면 됩니다. 이 시점에서 디버그 모드에서 2개의 애플리케이션이 있어야 합니다. Next.js 노드 애플리케이션 및 클라이언트/브로셔 애플리케이션.</p>
<h2 id="debugging-with-browser-devtools">Browser DevTools와 Debugging</h2>
<h3 id="client-side-code">Client-side code</h3>
<p><code>next dev</code>, <code>npm run dev</code> 또는 <code>yarn dev</code>을 실행하여 개발 서버를 평소대로 시작하세요. 서버가 시작되면 <code>http://localhost:3000</code>(또는 변경 URL)을 선호하는 브라우저에서 엽니다.</p>
<p>Chrome</p>
<ul>
<li>Chrome의 Developer Tools(<code>Ctrl+Shift+J</code> on Windows/Linux, macOS <code>⌥+⌘+I</code>)를 엽니다.</li>
<li>소스 탭으로 이동</li>
</ul>
<p>Firefox</p>
<ul>
<li>Firefox의 개발자 도구 (<code>Ctrl+Shift+I</code> Windows/Linux, macOS <code>⌥+⌘+I</code>)를 엽니다.</li>
<li>Debugger 탭으로 이동</li>
</ul>
<p>브라우저에서 클라이언트 측 코드가 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/debugger">debugger</a> 문에 도달하면 코드 실행이 일시 중지되고 파일이 디버그 영역에서 나타날 것입니다. 또한 파일을 검색하여 Breakpoints를 수동으로 설정할 수 있습니다.</p>
<ul>
<li>Chrome에서: Windows/Linux 또는 macOS에서 <code>⌘+P</code>를 눌러</li>
<li>Firefox: Windows/Linux 또는 <code>⌘+P</code>에서 <code>Ctrl+P</code>을 눌러 macOS에서 파일을 사용하거나 왼쪽 패널에서 파일 트리를 사용하십시오.</li>
</ul>
<p>검색할 때, 소스 파일이 <code>webpack://_N_E/./</code>로 시작하는 경로가 있을 것입니다.</p>
<h3 id="react-developer-tools">React Developer Tools</h3>
<p>React-specific debugging의 경우 <a href="https://react.dev/learn/react-developer-tools">React Developer Tools</a> 브라우저 확장을 설치합니다. 이 필수 도구는 다음과 같습니다.</p>
<ul>
<li>React 컴포넌트 검사</li>
<li>제안과 상태</li>
<li>성능 문제를 식별</li>
</ul>
<h3 id="server-side-code">Server-side 코드</h3>
<p>브라우저 DevTools를 가진 server-side Next.js 코드를 디버그하려면 <code>--inspect</code> 플래그를 통과해야 합니다.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev --inspect</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev -- --inspect</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev --inspect</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run dev --inspect</code></pre>
<p><code>--inspect</code>의 값은 Node.js 프로세스의 밑으로 전달됩니다. 고급 사용 사례에 대한 <code>--inspect</code> docs를 확인하십시오. <a href="https://nodejs.org/api/cli.html#--inspecthostport">↗ --inspect docs for advanced use cases</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>--inspect=0.0.0.0</code>을 사용하여 Docker 컨테이너에서 앱을 실행할 때 로컬 호스트 밖에 원격 디버깅 액세스를 허용하십시오.</p>
</blockquote>
<p><code>--inspect</code> 플래그를 가진 Next.js 서버가 이것을 좋아할 것임을 알립니다.</p>
<pre data-lang='bash title="Terminal"'><code>Debugger listening on ws://127.0.0.1:9229/0cf90313-350d-4466-a748-cd60f4e47c95
For help, see: https://nodejs.org/learn/getting-started/debugging
ready - started server on 0.0.0.0:3000, url: http://localhost:3000</code></pre>
<p>Chrome</p>
<ol>
<li>새로운 탭을 열고 <code>chrome://inspect</code>을 방문하십시오.</li>
<li>리모트 대상 섹션에서 Next.js 애플리케이션을 찾습니다.</li>
<li>별도의 DevTools 창을 열려면 검사를 클릭하십시오.</li>
<li>소스 탭으로 이동</li>
</ol>
<p>Firefox</p>
<ol>
<li>새로운 탭을 열고 <code>about:debugging</code>을 방문하십시오.</li>
<li>왼쪽 사이드바에서 이 Firefox를 클릭하십시오</li>
<li>리모트 대상에서 Next.js 애플리케이션을 찾습니다.</li>
<li>Inspect를 클릭하여 디버거를 엽니다.</li>
<li>Debugger 탭으로 이동</li>
</ol>
<p>서버 측 코드를 디버깅하면 클라이언트 측 디버깅과 비슷하게 작동합니다. 파일 검색시 (<code>Ctrl+P</code>/<code>⌘+P</code>), 소스 파일이 <code>webpack://{application-name}/./</code>로 시작하는 경로가 있습니다 (<code>{application-name}</code>가 <code>package.json</code> 파일에 따라 애플리케이션의 이름을 대체 할 것입니다).</p>
<p><code>--inspect-brk</code> 또는 <code>--inspect-wait</code>를 사용하려면 <code>NODE_OPTIONS</code>를 대신 지정해야 합니다. 예를 들어 <code>NODE_OPTIONS=--inspect-brk next dev</code>.</p>
<h3 id="inspect-server-errors-with-browser-devtools">Browser DevTools를 사용하여 서버 오류를 검사</h3>
<p>오류가 발생하면 소스 코드를 검사하는 것은 오류의 루트 원인을 추적하는 데 도움이 될 수 있습니다.</p>
<p>Next.js는 오류 오버레이의 Next.js 버전 표시 표시를 언젠가 종료된 Node.js 아이콘을 표시합니다. 그 아이콘을 클릭하면 DevTools URL은 클립보드에 복사됩니다. 다음 URL을 검사하는 새로운 브라우저 탭을 열 수 있습니다.js 서버 프로세스.</p>
<h3 id="debugging-on-windows">Windows에서 디버깅</h3>
<p>Windows Defender를 보장하는 것은 당신의 기계에 비활성화됩니다. 이 외부 서비스는 <code>next dev</code>을 사용하여 매우 빠른 새로 고침 시간을 증가 시키는 모든 파일 읽기를 확인합니다. 이것은 Next.js와 관련이 없지만 Next.js 개발에 영향을 미치지 않습니다.</p>
<h2 id="more-information">더 많은 정보</h2>
<p>JavaScript debugger를 사용하는 방법에 대해 자세히 알아 보려면 다음 문서를 살펴보십시오.</p>
<ul>
<li><a href="https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_breakpoints">Node.js는 VS Code에서 디버깅합니다. Breakpoints</a></li>
<li><a href="https://developers.google.com/web/tools/chrome-devtools/javascript">Chrome DevTools : 디버그 JavaScript</a></li>
<li><a href="https://firefox-source-docs.mozilla.org/devtools-user/debugger/">Firefox DevTools : Debugger</a></li>
</ul>
`,
  en: `<p>This documentation explains how you can debug your Next.js frontend and backend code with full source maps support using the <a href="https://code.visualstudio.com/docs/editor/debugging">VS Code debugger</a>, <a href="https://developers.google.com/web/tools/chrome-devtools">Chrome DevTools</a>, or <a href="https://firefox-source-docs.mozilla.org/devtools-user/">Firefox DevTools</a>.</p>
<p>Any debugger that can attach to Node.js can also be used to debug a Next.js application. You can find more details in the Node.js <a href="https://nodejs.org/learn/getting-started/debugging/">Debugging Guide</a>.</p>
<h2 id="debugging-with-vs-code">Debugging with VS Code</h2>
<p>Create a file named <code>.vscode/launch.json</code> at the root of your project with the following content:</p>
<pre data-lang='json title="launch.json"'><code>{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev -- --inspect"
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000"
    },
    {
      "name": "Next.js: debug client-side (Firefox)",
      "type": "firefox",
      "request": "launch",
      "url": "http://localhost:3000",
      "reAttach": true,
      "pathMappings": [
        {
          "url": "webpack://_N_E",
          "path": "\${workspaceFolder}"
        }
      ]
    },
    {
      "name": "Next.js: debug full stack",
      "type": "node",
      "request": "launch",
      "program": "\${workspaceFolder}/node_modules/next/dist/bin/next",
      "runtimeArgs": ["--inspect"],
      "skipFiles": ["&lt;node_internals&gt;/**"],
      "serverReadyAction": {
        "action": "debugWithEdge",
        "killOnServerStop": true,
        "pattern": "- Local:.+(https?://.+)",
        "uriFormat": "%s",
        "webRoot": "\${workspaceFolder}"
      }
    }
  ]
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p>To use Firefox debugging in VS Code, you'll need to install the <a href="https://marketplace.visualstudio.com/items?itemName=firefox-devtools.vscode-firefox-debug">Firefox Debugger extension</a>.</p>
</blockquote>
<p><code>npm run dev</code> can be replaced with <code>yarn dev</code> if you're using Yarn or <code>pnpm dev</code> if you're using pnpm.</p>
<p>In the "Next.js: debug full stack" configuration, <code>serverReadyAction.action</code> specifies which browser to open when the server is ready. <code>debugWithEdge</code> means to launch the Edge browser. If you are using Chrome, change this value to <code>debugWithChrome</code>.</p>
<p>If you're <a href="#/docs/pages/api-reference/cli/next#next-dev-options">changing the port number</a> your application starts on, replace the <code>3000</code> in <code>http://localhost:3000</code> with the port you're using instead.</p>
<p>If you're running Next.js from a directory other than root (for example, if you're using Turborepo) then you need to add <code>cwd</code> to the server-side and full stack debugging tasks. For example, <code>"cwd": "\${workspaceFolder}/apps/web"</code>.</p>
<p>Now go to the Debug panel (<code>Ctrl+Shift+D</code> on Windows/Linux, <code>⇧+⌘+D</code> on macOS), select a launch configuration, then press <code>F5</code> or select <strong>Debug: Start Debugging</strong> from the Command Palette to start your debugging session.</p>
<h2 id="using-the-debugger-in-jetbrains-webstorm">Using the Debugger in Jetbrains WebStorm</h2>
<p>Click the drop down menu listing the runtime configuration, and click <code>Edit Configurations...</code>. Create a <code>JavaScript Debug</code> debug configuration with <code>http://localhost:3000</code> as the URL. Customize to your liking (e.g. Browser for debugging, store as project file), and click <code>OK</code>. Run this debug configuration, and the selected browser should automatically open. At this point, you should have 2 applications in debug mode: the Next.js node application, and the client/browser application.</p>
<h2 id="debugging-with-browser-devtools">Debugging with Browser DevTools</h2>
<h3 id="client-side-code">Client-side code</h3>
<p>Start your development server as usual by running <code>next dev</code>, <code>npm run dev</code>, or <code>yarn dev</code>. Once the server starts, open <code>http://localhost:3000</code> (or your alternate URL) in your preferred browser.</p>
<p>For Chrome:</p>
<ul>
<li>Open Chrome's Developer Tools (<code>Ctrl+Shift+J</code> on Windows/Linux, <code>⌥+⌘+I</code> on macOS)</li>
<li>Go to the <strong>Sources</strong> tab</li>
</ul>
<p>For Firefox:</p>
<ul>
<li>Open Firefox's Developer Tools (<code>Ctrl+Shift+I</code> on Windows/Linux, <code>⌥+⌘+I</code> on macOS)</li>
<li>Go to the <strong>Debugger</strong> tab</li>
</ul>
<p>In either browser, any time your client-side code reaches a <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/debugger"><code>debugger</code></a> statement, code execution will pause and that file will appear in the debug area. You can also search for files to set breakpoints manually:</p>
<ul>
<li>In Chrome: Press <code>Ctrl+P</code> on Windows/Linux or <code>⌘+P</code> on macOS</li>
<li>In Firefox: Press <code>Ctrl+P</code> on Windows/Linux or <code>⌘+P</code> on macOS, or use the file tree in the left panel</li>
</ul>
<p>Note that when searching, your source files will have paths starting with <code>webpack://_N_E/./</code>.</p>
<h3 id="react-developer-tools">React Developer Tools</h3>
<p>For React-specific debugging, install the <a href="https://react.dev/learn/react-developer-tools">React Developer Tools</a> browser extension. This essential tool helps you:</p>
<ul>
<li>Inspect React components</li>
<li>Edit props and state</li>
<li>Identify performance problems</li>
</ul>
<h3 id="server-side-code">Server-side code</h3>
<p>To debug server-side Next.js code with browser DevTools, you need to pass the <code>--inspect</code> flag:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm dev --inspect</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm run dev -- --inspect</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn dev --inspect</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun run dev --inspect</code></pre>
<p>The value of <code>--inspect</code> is passed to the underlying Node.js process. Check out the <a href="https://nodejs.org/api/cli.html#--inspecthostport"><code>--inspect</code> docs for advanced use cases</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use <code>--inspect=0.0.0.0</code> to allow remote debugging access outside localhost, such as when running the app in a Docker container.</p>
</blockquote>
<p>Launching the Next.js server with the <code>--inspect</code> flag will look something like this:</p>
<pre data-lang='bash title="Terminal"'><code>Debugger listening on ws://127.0.0.1:9229/0cf90313-350d-4466-a748-cd60f4e47c95
For help, see: https://nodejs.org/learn/getting-started/debugging
ready - started server on 0.0.0.0:3000, url: http://localhost:3000</code></pre>
<p>For Chrome:</p>
<ol>
<li>Open a new tab and visit <code>chrome://inspect</code></li>
<li>Look for your Next.js application in the <strong>Remote Target</strong> section</li>
<li>Click <strong>inspect</strong> to open a separate DevTools window</li>
<li>Go to the <strong>Sources</strong> tab</li>
</ol>
<p>For Firefox:</p>
<ol>
<li>Open a new tab and visit <code>about:debugging</code></li>
<li>Click <strong>This Firefox</strong> in the left sidebar</li>
<li>Under <strong>Remote Targets</strong>, find your Next.js application</li>
<li>Click <strong>Inspect</strong> to open the debugger</li>
<li>Go to the <strong>Debugger</strong> tab</li>
</ol>
<p>Debugging server-side code works similarly to client-side debugging. When searching for files (<code>Ctrl+P</code>/<code>⌘+P</code>), your source files will have paths starting with <code>webpack://{application-name}/./</code> (where <code>{application-name}</code> will be replaced with the name of your application according to your <code>package.json</code> file).</p>
<p>To use <code>--inspect-brk</code> or <code>--inspect-wait</code>, you have to specify <code>NODE_OPTIONS</code> instead. e.g. <code>NODE_OPTIONS=--inspect-brk next dev</code>.</p>
<h3 id="inspect-server-errors-with-browser-devtools">Inspect Server Errors with Browser DevTools</h3>
<p>When you encounter an error, inspecting the source code can help trace the root cause of errors.</p>
<p>Next.js will display a Node.js icon underneath the Next.js version indicator on the error overlay. By clicking that icon, the DevTools URL is copied to your clipboard. You can open a new browser tab with that URL to inspect the Next.js server process.</p>
<h3 id="debugging-on-windows">Debugging on Windows</h3>
<p>Ensure Windows Defender is disabled on your machine. This external service will check <em>every file read</em>, which has been reported to greatly increase Fast Refresh time with <code>next dev</code>. This is a known issue, not related to Next.js, but it does affect Next.js development.</p>
<h2 id="more-information">More information</h2>
<p>To learn more about how to use a JavaScript debugger, take a look at the following documentation:</p>
<ul>
<li><a href="https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_breakpoints">Node.js debugging in VS Code: Breakpoints</a></li>
<li><a href="https://developers.google.com/web/tools/chrome-devtools/javascript">Chrome DevTools: Debug JavaScript</a></li>
<li><a href="https://firefox-source-docs.mozilla.org/devtools-user/debugger/">Firefox DevTools: Debugger</a></li>
</ul>
`
})
