registerDocument("/docs/app/api-reference/config/next-config-js/logging", {
  ko: `<h2 id="options">옵션</h2>
<h3 id="fetching">Fetching</h3>
<p>로깅 레벨을 구성하고 전체 URL이 개발 모드에서 Next.js를 실행할 때 콘솔에 로그인했는지 여부를 확인할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<p>Server Components HMR 캐시에서 복원 된 <code>fetch</code> 요청은 기본적으로 로그인되지 않습니다. 그러나 <code>logging.fetches.hmrRefreshes</code>에서 <code>true</code>로 설정하여 활성화 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">↗ Server Components HMR cache</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      hmrRefreshes: true,
    },
  },
}</code></pre>
<h3 id="server-functions">Server Functions</h3>
<p><a href="https://react.dev/reference/rsc/server-functions">Server Function</a> invocations는 개발 중에 기본적으로 로그인됩니다. <code>logging.serverFunctions</code>을 <code>false</code>로 설정하여 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    serverFunctions: false,
  },
}</code></pre>
<p>활성화되면, 터미널은 각 서버 함수 호출을 함수 이름, 인수 및 기간으로 표시합니다.</p>
<pre data-lang='bash title="Terminal"'><code>POST /
  └─ ƒ myAction(arg1, arg2) in 5ms app/actions.ts</code></pre>
<h3 id="incoming-requests">들어오는 요청</h3>
<p>기본적으로 모든 수신 요청은 개발 중에 콘솔에 로그인됩니다. 무시할 요청을 결정하는 <code>incomingRequests</code> 옵션을 사용할 수 있습니다. 이 개발에서만 로그온이 되기 때문에, 이 옵션은 생산 빌드에 영향을 미치지 않습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    incomingRequests: {
      ignore: [/\\/api\\/v1\\/health/],
    },
  },
}</code></pre>
<p>또는 <code>incomingRequests</code>을 <code>false</code>로 설정하여 수신 요청을 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    incomingRequests: false,
  },
}</code></pre>
<h3 id="browser-console-logs">Browser Console Logs</h3>
<p>브라우저 콘솔 로그를 전달할 수 있습니다 (예: <code>console.log</code>, <code>console.warn</code>, <code>console.error</code>) 는 개발 중에 터미널에. 브라우저의 개발자 도구를 확인하려면 필요없이 클라이언트 사이드 코드를 디버깅하는 데 유용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    browserToTerminal: true,
  },
}</code></pre>
<h4 id="options-1">옵션</h4>
<p><code>browserToTerminal</code> 옵션은 다음과 같은 값을 허용합니다.</p>
<table>
<thead>
<tr>
<th>값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>'warn'</code></td>
<td>경고 및 오류만 전달합니다.</td>
</tr>
<tr>
<td><code>'error'</code></td>
<td>단지 오류</td>
</tr>
<tr>
<td><code>true</code></td>
<td>모든 콘솔 출력을 전달 (로그, 정보, 경고, 오류)</td>
</tr>
<tr>
<td><code>false</code></td>
<td>Disable browser log forwarding</td>
</tr>
</tbody></table>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    browserToTerminal: 'warn',
  },
}</code></pre>
<h4 id="source-location">Source Location</h4>
<p>활성화되면 브라우저 로그에는 기본적으로 소스 위치 정보 (파일 경로 및 라인 번호)가 포함되어 있습니다. 예를 들어:</p>
<pre data-lang='tsx highlight={8} title="app/page.tsx"'><code>'use client'

export default function Home() {
  return (
    &lt;button
      type="button"
      onClick={() =&gt; {
        console.log('Hello World')
      }}
    &gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p>버튼을 클릭하면 이 메시지를 터미널으로 인쇄합니다.</p>
<pre data-lang='bash title="Terminal"'><code>[browser] Hello World (app/page.tsx:8:17)</code></pre>
<h3 id="disabling-logging">덩굴을 제거하는</h3>
<p>또한 <code>logging</code>을 <code>false</code>로 설정하여 개발 <code>logging</code>을 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: false,
}</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>browserToTerminal</code> 추가 (<code>experimental.browserDebugInfoInTerminal</code>에서 이동)</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td><code>experimental.browserDebugInfoInTerminal</code> 소개</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td><code>incomingRequests</code> 추가</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>logging: false</code> 옵션 추가, <code>fetches.hmrRefreshes</code> 앱 라우터에 추가</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>logging.fetches</code>은 App Router에 안정적으로 이동</td>
</tr>
</tbody></table>
`,
  en: `<h2 id="options">Options</h2>
<h3 id="fetching">Fetching</h3>
<p>You can configure the logging level and whether the full URL is logged to the console when running Next.js in development mode.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<p>Any <code>fetch</code> requests that are restored from the <a href="#/docs/app/api-reference/config/next-config-js/serverComponentsHmrCache">Server Components HMR cache</a> are not logged by default. However, this can be enabled by setting <code>logging.fetches.hmrRefreshes</code> to <code>true</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      hmrRefreshes: true,
    },
  },
}</code></pre>
<h3 id="server-functions">Server Functions</h3>
<p><a href="https://react.dev/reference/rsc/server-functions">Server Function</a> invocations are logged by default during development. You can disable this by setting <code>logging.serverFunctions</code> to <code>false</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    serverFunctions: false,
  },
}</code></pre>
<p>When enabled, the terminal displays each Server Function call with its function name, arguments, and duration:</p>
<pre data-lang='bash title="Terminal"'><code>POST /
  └─ ƒ myAction(arg1, arg2) in 5ms app/actions.ts</code></pre>
<h3 id="incoming-requests">Incoming Requests</h3>
<p>By default all the incoming requests will be logged in the console during development. You can use the <code>incomingRequests</code> option to decide which requests to ignore.
Since this is only logged in development, this option doesn't affect production builds.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    incomingRequests: {
      ignore: [/\\/api\\/v1\\/health/],
    },
  },
}</code></pre>
<p>Or you can disable incoming request logging by setting <code>incomingRequests</code> to <code>false</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    incomingRequests: false,
  },
}</code></pre>
<h3 id="browser-console-logs">Browser Console Logs</h3>
<p>You can forward browser console logs (such as <code>console.log</code>, <code>console.warn</code>, <code>console.error</code>) to the terminal during development. This is useful for debugging client-side code without needing to check the browser's developer tools.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    browserToTerminal: true,
  },
}</code></pre>
<h4 id="options-1">Options</h4>
<p>The <code>browserToTerminal</code> option accepts the following values:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>'warn'</code></td>
<td>Forward only warnings and errors, by default</td>
</tr>
<tr>
<td><code>'error'</code></td>
<td>Forward only errors</td>
</tr>
<tr>
<td><code>true</code></td>
<td>Forward all console output (log, info, warn, error)</td>
</tr>
<tr>
<td><code>false</code></td>
<td>Disable browser log forwarding</td>
</tr>
</tbody></table>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: {
    browserToTerminal: 'warn',
  },
}</code></pre>
<h4 id="source-location">Source Location</h4>
<p>When enabled, browser logs include source location information (file path and line number) by default. For example:</p>
<pre data-lang='tsx highlight={8} title="app/page.tsx"'><code>'use client'

export default function Home() {
  return (
    &lt;button
      type="button"
      onClick={() =&gt; {
        console.log('Hello World')
      }}
    &gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p>Clicking the button prints this message to the terminal:</p>
<pre data-lang='bash title="Terminal"'><code>[browser] Hello World (app/page.tsx:8:17)</code></pre>
<h3 id="disabling-logging">Disabling Logging</h3>
<p>In addition, you can disable the development logging by setting <code>logging</code> to <code>false</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  logging: false,
}</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td><code>browserToTerminal</code> added (moved from <code>experimental.browserDebugInfoInTerminal</code>)</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td><code>experimental.browserDebugInfoInTerminal</code> introduced</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td><code>incomingRequests</code> added</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>logging: false</code> option added, <code>fetches.hmrRefreshes</code> added for App Router</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>logging.fetches</code> moved to stable for App Router</td>
</tr>
</tbody></table>
`
})
