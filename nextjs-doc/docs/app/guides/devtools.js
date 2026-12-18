registerDocument("/docs/app/guides/devtools", {
  ko: `<p>Next.js DevTools는 <code>next dev</code>을 실행하면서 오류, 경로 정보 및로드 상태를 검사하는 데 도움이됩니다. 개발 지표는 기본적으로 앱의 하단 왼쪽 모서리에 나타납니다.</p>
<h2 id="open-devtools">Open DevTools</h2>
<p><code>next dev</code>을 시작할 때 Next.js DevTools 버튼은 원형 N 로고로 나타납니다.</p>
<p><img alt="The default Next.js development indicator, a circular N button" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-idle.png"/></p>
<p>Next.js DevTools 버튼을 클릭하여 메뉴를 열고, 또는 앱에서 컨트롤을 다루면 다른 코너에 배지를 드래그하십시오. Next.js가 컴파일하거나 렌더링하는 동안 상태 텍스트는 버튼 옆에 나타납니다.</p>
<h2 id="explore-the-menu">메뉴 보기</h2>
<p>DevTools 메뉴는 정보, 디버깅 도구 및 설정에 액세스 할 수 있습니다.</p>
<p><img alt="DevTools menu, from top to bottom: Bundler, Cache Components, Navigation Inspector, Route Info, and Preferences" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-menu.png"/></p>
<p>위에 표시된 항목은, 정상에서 바닥에:</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>어떻게 해야 하나요?</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Bundler</strong></td>
<td><a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack</a>과 같은 앱을 실행하는 번들러를 표시합니다.</td>
</tr>
<tr>
<td>캐시 컴포넌트</td>
<td>Cache 컴포넌트이 활성화되어 있는지 확인합니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></td>
</tr>
<tr>
<td><strong>Navigation Inspector</strong></td>
<td>Pauses 페이지로드 및 탐색 그래서 당신은로드 상태를 검사 할 수 있습니다. 탐색 검사기 연습을 참조하십시오. <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">↗ Navigation Inspector walkthrough</a></td>
</tr>
<tr>
<td><strong>Route Info</strong></td>
<td>현재 경로의 레이아웃과 페이지를 표시합니다. 편집기에서 파일을 열고, 또는 기존의 로딩, 오류 및 잘못된 경계를 미리 볼 수 있습니다. 미리보기를 정상적인 렌더링으로 지우십시오.</td>
</tr>
<tr>
<td><strong>Preferences</strong></td>
<td>외관, 지표 가시 및 dev 서버 설정. 표시기를 숨기려면, 여기를 사용 표시 표시를 사용하십시오.</td>
</tr>
</tbody></table>
<p>일부 항목은 관련이있을 때만 나타납니다. 이 순서:</p>
<ul>
<li>진단, 상단에서, 빨간색 문제와 호박 통찰력 조사를 보여줍니다. 오류가있을 때 문제가 열리며 그렇지 않으면 통찰력을 볼 수 있습니다. <a href="#/docs/app/guides/devtools#issues-and-insights">문제와 통찰력</a>을 참조하십시오.</li>
<li>묶음 위의 경로, Cache 컴포넌트가 꺼지면 Static 또는 Dynamic을 보여줍니다. 루트 정보를 참조하십시오. <a href="#/docs/app/guides/devtools#route-information">↗ 경로 정보</a></li>
<li>Navigation Inspector 아래 Insights 요청, 요청 시간, 서버 fetches 및 캐시 활동 <code>experimental.requestInsights</code>이 활성화되면. 에이전트는 MCP 실행 도구로이 데이터를 읽을 수 있습니다. <a href="#/docs/app/guides/mcp#runtime-tools">↗ MCP runtime tools</a></li>
<li>Cache, Route Info 위, Disabled 또는 Cold cache state를 설명합니다. Disabled는 하중을 우회한 캐시를 뜻합니다. 예를 들어 하드 리로드 후. 콜드는 로드가 빈 캐시를 채우고, 웜 캐시를 사용하여 로딩 시퀀스를 다시로드합니다.</li>
</ul>
<p>Navigation Inspector, Request Insights 및 Route Info는 App Router에서 사용할 수 있습니다. Navigation Inspector는 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>를 요구합니다.</p>
<h3 id="route-information">경로 정보</h3>
<p>Cache 컴포넌트가 없다면, Route는 요청 시간에 렌더링 된 경로 또는 동적에 대한 정적을 보여줍니다. 설명에 대한 항목을 클릭하거나 빌드 출력을 확인하려면 <a href="#/docs/app/api-reference/cli/next#next-build-options">next build --debug</a>을 실행하십시오. <a href="#/docs/app/glossary#prerendering">↗ prerendered</a> <a href="#/docs/app/glossary#dynamic-rendering">↗ rendered at request time</a></p>
<p>정적 경로를 예상하는 경우</p>
<ul>
<li>App Router: 요청시 API 및 uncached 데이터 요청을 확인하십시오. 경로가 요청시 렌더링을 필요로 할 때 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a> 또는 <a href="https://react.dev/reference/react/Suspense">Suspense</a>를 사용하여 콘텐츠를 스트리밍하십시오. <a href="#/docs/app/glossary#request-time-apis">↗ request-time APIs</a> <a href="#/docs/app/getting-started/fetching-data">↗ uncached data requests</a> <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ stream its content</a></li>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a> 또는 <a href="#/docs/pages/api-reference/functions/get-initial-props">getInitialProps</a>를 사용하는 페이지는 동적입니다.</li>
</ul>
<p>Cache 컴포넌트로, 정적 / 방향 항목은 경로가 미리 렌더링 및 요청 시간 콘텐츠를 결합 할 수 있기 때문에 숨겨져 있습니다.로드 상태를 검사하는 Navigation Inspector를 사용하십시오. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<h2 id="issues-and-insights">문제와 통찰력</h2>
<p>이 지표는 Next.js가 보고서를 가지고 있을 때 확장됩니다. 이슈는 앱의 오류를 보여줍니다. Insights는 Cache 컴포넌트와 앱의 탐색을 차단할 때 지침을 보여줍니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p><img alt="DevTools badge, from left to right: DevTools button, 2 Issues, 1 Insight, and collapse chevron" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-badge.png"/></p>
<p>진단 패널에서 탭을 열 수 있습니다. DevTools 메뉴에서 진단 패널을 열 수도 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 배경에 대한 탐색을 검증하므로, Insight는 페이지가 눈에 보이는 후 나타나는 수 있습니다. 예상된 통찰력을 테스트하면 Insights 배지 또는 브라우저 콘솔의 메시지가 기다립니다. <code>next dev</code>을 실행하는 터미널도 메시지를 기록합니다. <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">↗ validates navigations</a></p>
</blockquote>
<h3 id="inside-the-diagnostics-panel">진단 패널 안쪽에</h3>
<p>패널 상단의 화살표를 사용하거나 왼쪽과 오른쪽 화살표 키를 사용하여 보고서 사이 이동하십시오. 오른쪽 코너는 Next.js 버전과 번들러를 보여줍니다.</p>
<p><img alt="An Issue with the failing line highlighted, the Open in Editor button, and the call stack with ignore-listed frames hidden." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-diagnostics.png"/></p>
<p>DevTools는 브라우저에서 약속 거부를 포함하여, 그것을받을 때 실행 시간 문제 목록을 나열합니다. 몇 가지 문제가 함께 나타나면, 당신이 볼 첫 번째 것은 증상이 될 수 있습니다. 예를 들어, 하이드레이션 잡화 후 React는 클라이언트에서 영향을받는 나무를 다시 렌더링하고 인라인 <code>&lt;script&gt;</code>에 대해 경고 할 수 있습니다. 잘못 수정은 두 메시지 모두 삭제할 수 있습니다. <a href="https://nextjs.org/docs/messages/react-hydration-error">↗ hydration mismatch</a></p>
<ul>
<li>오류 메시지 및 도구 모음 : 복사 오류 정보 복사 메시지 및 사용 가능한 스택 추적 및 코드 스니펫을 복사합니다. 책 아이콘은 사용할 때 관련 문서를 엽니다. Chrome에서 서버를 디버그하려면 Node.js 아이콘을 사용하여 검사기를 부착하고 DevTools URL을 복사하려면 클릭하십시오. <a href="#/docs/app/guides/debugging#inspect-server-errors-with-browser-devtools">↗ debug the server in Chrome</a></li>
<li>소스: DevTools가 소스를 찾을 수 있을 때, 그것은 관련 라인을 강조. 에디터에서 열기를 선택하여 프로젝트에 그 줄을 뛰어. 탐색 통찰력 또한 snippet 아래의 수정 카드를 표시할 수 있습니다. <a href="#/docs/app/guides/devtools#fix-cards-in-navigation-insights">↗ fix cards</a></li>
<li>통화 스택: 각 프레임은 함수 호출을 보여줍니다. 편집기 아이콘을 사용하여 소스를 열고, 또는 프레임 카운트 옆에 표시를 선택하고 의존성에서 무시 목록 통화를 포함. 오류가 <code>cause</code>을 사용하여 다른 오류를 포장하면 원래 메시지와 스택에 의해 Caused 아래를 참조하십시오.</li>
</ul>
<h4 id="fix-cards-in-navigation-insights">내비게이션 인사이트에 있는 카드 수정</h4>
<p><a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">Instant Navigation validation</a>가 차단 작업을 발견하면, 소스 아래에서 이것을 수정하는 방법을 살펴 봅니다. 카드는 경로에 차단 된 것에 달려 있습니다. 예를 들어, 요청이 신선한 데이터를 필요로한다면, 스트림은 페이지 렌더링의 나머지를로드하는 동안 허용한다. 결과를 재사용 할 수 있다면, 캐시를 선택하십시오.</p>
<p>스트림: 랩에서 또는 스스펜스로 이동 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">↗ Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Cache: 컴포넌트 또는 데이터 캐시 <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">↗ Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;</code></pre>
<p>걷기로 카드를 읽으려면. 패널에서, 그 수정 및 코딩 에이전트와 공유하는 진단 세부 사항에 대한 신속한 사본 지침을 복사합니다. 스트리밍 및 캐싱을 사용하는 예시를 위한 <a href="#/docs/app/guides/instant-navigation#fixing-a-navigation-that-blocks">Instant Navigation walkthrough</a>를 참조하거나 유효성 메시지를 검색하십시오. <a href="https://nextjs.org/docs/messages/instant-navigation-validation">↗ validation messages</a></p>
<h3 id="collapse-the-badge">배지를 궤멸</h3>
<p>배지의 끝에 chevron (‹)를 클릭해서 DevTools 버튼을 진단 카운트로 축소하십시오.</p>
<p><img alt="Collapsed red N badge with a diagnostic count" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-collapsed.png"/></p>
<p>붕괴된 조사에는 문제와 통찰력이 모두 포함되어 있습니다. 예를 들어, 하나의 문제와 하나의 통찰력은 2의 계산을 보여줍니다. 다음을 클릭합니다.js DevTools 버튼을 클릭하여 배지를 다시 확장하고, 그 탭을 다시 열려면 문제 또는 통찰력을 클릭합니다.</p>
<p>idle 지표가 숨겨지면 ×는 chevron을 대체하고 새로운 진단이 나타나기 전까지 진단 배지를 해소합니다. 오류를 수정할 때까지 사용할 수 있습니다. <a href="#/docs/app/guides/devtools#show-indicator">↗ hidden</a></p>
<h2 id="move-the-badge">배지를 이동</h2>
<p>오픈 DevTools 패널을 닫고, 배지를 다른 코너로 드래그하십시오. Preferences의 위치 아래 모서리를 선택할 수 있습니다. 프로젝트의 시작 코너를 설정하려면 <a href="#/docs/app/api-reference/config/next-config-js/devIndicators#position">devIndicators.position</a>을 구성하십시오. <a href="#/docs/app/guides/devtools#position">↗ Position</a></p>
<p>브라우저 자동화, 붕괴 또는 <code>instant = false</code> 설정 대신 방해 배지를 이동, 경로에 대한 즉각적인 탐색 검증을 비활성화. 예를 들어, Playwright에서 :</p>
<pre data-lang='ts title="tests/navigation.spec.ts"'><code>const collapse = page.getByRole('button', { name: 'Collapse badge' })
if (await collapse.isVisible()) {
  await collapse.click()
}</code></pre>
<h2 id="preferences">Preferences</h2>
<p>메뉴에서 Preferences를 엽니다. 각 ? 이 가이드의 일치 섹션에 대한 링크.</p>
<p><img alt="Preferences panel, with Appearance, Indicator, and Dev server settings" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-preferences.png"/></p>
<p>아래 설정은 상단에서 하단으로 패널을 따르십시오.</p>
<h3 id="theme">이름 *</h3>
<p>외관 아래, 시스템, 빛, 또는 DevTools에 대 한 어두운 선택.</p>
<h3 id="position">(주)</h3>
<p>배지를 위한 4개의 구석 중 하나를 선택하십시오. 배지를 파괴하는 것은 동일한 조정을 새롭게 합니다. <a href="#/docs/app/api-reference/config/next-config-js/devIndicators#position">devIndicators.position</a>를 참조하여 <code>next.config</code>의 시작 구석을 구성하십시오.</p>
<h3 id="size">크기</h3>
<p>작은, 중간 또는 큰 배지 및 DevTools 패널을 스케일링하십시오.</p>
<h3 id="show-indicator">표시 표시 표시</h3>
<p>지시자의 밑에, idle 배지를 숨기고 현재 진단을 해소하기 위하여 표시 지시자를 끄십시오. 새로운 과실 및 Insights는 아직도 나타나고, 오류를 건설하는 것은 유효합니다.</p>
<p><img alt="Indicator hidden confirmation with an Undo button and instructions to restart the dev server" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-hidden.png"/></p>
<p>임시 확인에서 Undo를 클릭하여 지표를 다시 가져갈 수 있습니다. 기록 된 단축키 또는 dev 서버를 다시 시작할 수도 있습니다. 새로운 진단이 나타나면 DevTools → Preferences를 열고 표시 표시 표시를 다시 켜십시오. <a href="#/docs/app/guides/devtools#keyboard-shortcut">↗ recorded shortcut</a></p>
<p>dev 서버 재시작 또는 1일 패스까지 종료합니다. 표시를 다시 표시 할 때 그 시간이 지나면 페이지를 다시로드합니다. 구성을 통해 유휴 표시기를 숨기려면 <a href="#/docs/app/api-reference/config/next-config-js/devIndicators#hide-the-indicator">devIndicators: false</a>을 설정합니다. 프로젝트의 idle 지표를 복원하기 위해 설정 변경.</p>
<h3 id="keyboard-shortcut">키보드 단축키</h3>
<p>표시하거나 표시 표시를 숨기기하려면 단축키를 사용하십시오. 브라우저는이 애플리케이션에 대한 단축키를 저장합니다. 다음 업그레이드 후 더 이상 작동하지 않으면 DevTools → Preferences에서 다시 기록하십시오.</p>
<ol>
<li>기록 단축키를 클릭합니다. 필드는 단축키를 눌러 변경합니다....</li>
<li>선호한 열쇠 조합을 누르십시오. 분야는 열쇠를 표시하고 간략하게 득점해 보여줍니다.</li>
<li>필드 밖에서 클릭. 표시를 숨기려면 기록 된 키를 눌러 다시 눌러.</li>
</ol>
<p>저장된 조합을 클릭하여 교체 또는 그 ×를 클리어합니다. 단축키가 기록되지 않고, 숨겨지은 확인은 dev 서버를 다시 시작하여 표시기를 복원합니다.</p>
<h3 id="restart-dev-server">Restart dev 서버</h3>
<p>Dev 서버에서 Restart를 클릭하여 브라우저에서 서버를 재시작하십시오. 이 번들러 캐시를 유지합니다.</p>
<h3 id="reset-bundler-cache">재설정 번들러 캐시</h3>
<p>번들러의 파일시스템 캐시를 삭제하고 dev 서버를 다시 시작합니다. stale 오류가 지속되거나 변경되지 않은 경우 이것을 사용하십시오. 이 옵션은 묶음 캐시를 지원하는 번들러에 사용할 수 있습니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>개발 지표를 구성하고 애플리케이션의 행동을 검사합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/devIndicators">devIndicators</a>: devIndicators와 Next.js 개발 지표의 위치와 가시성을 구성합니다.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: 앱을 미리 구성하고 더 많은 콘텐츠를 미리 렌더링하는 방법을 알아 보려면, 즉시 페이지로드 및 클라이언트 탐색을 제공합니다.</li>
<li>디버깅: VS Code, Chrome DevTools, Firefox DevTools와 함께 Next.js 애플리케이션을 디버깅하는 방법을 알아보세요. <a href="#/docs/app/guides/debugging">↗ Debugging</a></li>
</ul>
`,
  en: `<p>Next.js DevTools helps you inspect errors, route information, and loading states while running <code>next dev</code>. Its development indicator appears in the bottom-left corner of your app by default.</p>
<h2 id="open-devtools">Open DevTools</h2>
<p>When you start <code>next dev</code>, the <strong>Next.js DevTools button</strong> appears as a circular <strong>N</strong> logo:</p>
<p><img alt="The default Next.js development indicator, a circular N button" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-idle.png"/></p>
<p>Click the Next.js DevTools button to open the menu, or drag the badge to another corner if it covers a control in your app. While Next.js compiles or renders, status text appears beside the button.</p>
<h2 id="explore-the-menu">Explore the menu</h2>
<p>The DevTools menu gives you access to route information, debugging tools, and Preferences:</p>
<p><img alt="DevTools menu, from top to bottom: Bundler, Cache Components, Navigation Inspector, Route Info, and Preferences" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-menu.png"/></p>
<p>The entries shown above, from top to bottom:</p>
<table>
<thead>
<tr>
<th>Entry</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Bundler</strong></td>
<td>Shows the bundler running your app, such as <a href="#/docs/app/api-reference/config/next-config-js/turbopack">Turbopack</a>.</td>
</tr>
<tr>
<td><strong>Cache Components</strong></td>
<td>Confirms that <a href="#/docs/app/getting-started/caching">Cache Components</a> is enabled.</td>
</tr>
<tr>
<td><strong>Navigation Inspector</strong></td>
<td>Pauses page loads and navigations so you can inspect loading states. See the <a href="#/docs/app/guides/instant-navigation#visualize-loading-states-with-the-nextjs-devtools">Navigation Inspector walkthrough</a>.</td>
</tr>
<tr>
<td><strong>Route Info</strong></td>
<td>Shows the current route's layouts and page. Open files in your editor, or preview existing loading, error, and not-found boundaries. Clear the preview to return to normal rendering.</td>
</tr>
<tr>
<td><strong>Preferences</strong></td>
<td>Opens appearance, indicator visibility, and dev server settings. To hide the indicator, use <strong>Show indicator</strong> here.</td>
</tr>
</tbody></table>
<p>Some entries appear only when relevant, in this order:</p>
<ul>
<li><strong>Diagnostics</strong>, at the top, shows red Issue and amber Insight counts. It opens Issues when there are errors, otherwise Insights. See <a href="#/docs/app/guides/devtools#issues-and-insights">Issues and Insights</a>.</li>
<li><strong>Route</strong>, above <strong>Bundler</strong>, shows Static or Dynamic when Cache Components is off. See <a href="#/docs/app/guides/devtools#route-information">Route information</a>.</li>
<li><strong>Request Insights</strong>, below <strong>Navigation Inspector</strong>, shows request timelines, server fetches, and cache activity when <code>experimental.requestInsights</code> is enabled. Agents can read this data using the <a href="#/docs/app/guides/mcp#runtime-tools">MCP runtime tools</a>.</li>
<li><strong>Cache</strong>, above <strong>Route Info</strong>, explains a <strong>Disabled</strong> or <strong>Cold</strong> cache state. Disabled means the load bypassed caches, for example after a hard reload. Cold means the load filled empty caches; reload to see the loading sequence with warm caches.</li>
</ul>
<p>Navigation Inspector, Request Insights, and Route Info are available in the App Router. Navigation Inspector requires <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>.</p>
<h3 id="route-information">Route information</h3>
<p>Without Cache Components, <strong>Route</strong> shows <strong>Static</strong> for a <a href="#/docs/app/glossary#prerendering">prerendered</a> route or <strong>Dynamic</strong> for a route <a href="#/docs/app/glossary#dynamic-rendering">rendered at request time</a>. Click the entry for an explanation, or run <a href="#/docs/app/api-reference/cli/next#next-build-options"><code>next build --debug</code></a> to check the build output.</p>
<p>If you expected a static route:</p>
<ul>
<li><strong>App Router</strong>: Check for <a href="#/docs/app/glossary#request-time-apis">request-time APIs</a> and <a href="#/docs/app/getting-started/fetching-data">uncached data requests</a>. When a route needs request-time rendering, use <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> or <a href="https://react.dev/reference/react/Suspense"><code>Suspense</code></a> to <a href="#/docs/app/getting-started/linking-and-navigating#streaming">stream its content</a>.</li>
<li><strong>Pages Router</strong>: Pages using <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a> or <a href="#/docs/pages/api-reference/functions/get-initial-props"><code>getInitialProps</code></a> are dynamic.</li>
</ul>
<p>With <a href="#/docs/app/getting-started/caching">Cache Components</a>, the Static/Dynamic entry is hidden because a route can combine prerendered and request-time content. Use Navigation Inspector to inspect its loading states.</p>
<h2 id="issues-and-insights">Issues and Insights</h2>
<p>The indicator expands when Next.js has something to report. <strong>Issues</strong> shows errors in your app. <strong>Insights</strong> shows guidance, for example when uncached data blocks a navigation in an app with <a href="#/docs/app/getting-started/caching">Cache Components</a>.</p>
<p><img alt="DevTools badge, from left to right: DevTools button, 2 Issues, 1 Insight, and collapse chevron" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-badge.png"/></p>
<p>Select a count to open its tab in the diagnostics panel. You can also open the panel from <strong>Diagnostics</strong> in the DevTools menu.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">validates navigations</a> in the background, so an Insight can appear after the page is visible. If you're testing for an expected Insight, wait for the <strong>Insights</strong> badge or its message in the browser console. The terminal running <code>next dev</code> also logs the message.</p>
</blockquote>
<h3 id="inside-the-diagnostics-panel">Inside the diagnostics panel</h3>
<p>Use the arrows at the top of the panel, or the left and right arrow keys, to move between reports. The top-right corner shows the Next.js version and bundler.</p>
<p><img alt="An Issue with the failing line highlighted, the Open in Editor button, and the call stack with ignore-listed frames hidden." loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-diagnostics.png"/></p>
<p>DevTools lists runtime Issues in the order it receives them, including unhandled promise rejections in the browser. If several Issues appear together, the first one you see may be a symptom. For example, after a <a href="https://nextjs.org/docs/messages/react-hydration-error">hydration mismatch</a>, React can render the affected tree again on the client and warn about an inline <code>&lt;script&gt;</code>. Fixing the mismatch can clear both messages.</p>
<ul>
<li><strong>Error message and toolbar:</strong> <strong>Copy Error Info</strong> copies the message and any available stack trace and code snippet. The book icon opens related documentation when available. To <a href="#/docs/app/guides/debugging#inspect-server-errors-with-browser-devtools">debug the server in Chrome</a>, use the Node.js icon to attach the inspector, then click it to copy the DevTools URL.</li>
<li><strong>Source:</strong> When DevTools can locate the source, it highlights the relevant line. Choose <strong>Open in Editor</strong> to jump to that line in your project. Navigation Insights can also show <a href="#/docs/app/guides/devtools#fix-cards-in-navigation-insights">fix cards</a> below the snippet.</li>
<li><strong>Call Stack:</strong> Each frame shows a function call. Use its editor icon to open the source, or choose <strong>Show</strong> next to the frame count to include ignore-listed calls from dependencies. If an error wraps another error using <code>cause</code>, look under <strong>Caused by</strong> for the original message and stack.</li>
</ul>
<h4 id="fix-cards-in-navigation-insights">Fix cards in navigation Insights</h4>
<p>When <a href="#/docs/app/guides/instant-navigation#validate-instant-navigation">Instant Navigation validation</a> finds a blocking operation, look for <strong>Ways to fix this</strong> below the source. The cards depend on what blocked the route. For example, if a request needs fresh data, <strong>Stream</strong> lets the rest of the page render while it loads. If you can reuse the result, choose <strong>Cache</strong>.</p>
<p>Stream: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#wrap-in-or-move-into-suspense">Wrap in or move into Suspense</a></p>
<pre data-lang=""><code>&lt;Suspense fallback={…}&gt;
  &lt;DataChild /&gt;
&lt;/Suspense&gt;</code></pre>
<p>Cache: <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic#cache-the-component-or-data">Cache the component or data</a></p>
<pre data-lang=""><code>async function Posts() {
  "use cache"
  return &lt;List items={…} /&gt;</code></pre>
<p>Click a card to read its walkthrough. In the panel, <strong>Copy prompt</strong> copies instructions for that fix and the diagnostic details to share with a coding agent. See the <a href="#/docs/app/guides/instant-navigation#fixing-a-navigation-that-blocks">Instant Navigation walkthrough</a> for an example that uses both streaming and caching, or browse the <a href="https://nextjs.org/docs/messages/instant-navigation-validation">validation messages</a>.</p>
<h3 id="collapse-the-badge">Collapse the badge</h3>
<p>Click the chevron (‹) at the end of the badge to collapse it to the DevTools button with a diagnostic count:</p>
<p><img alt="Collapsed red N badge with a diagnostic count" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-collapsed.png"/></p>
<p>The collapsed count includes both Issues and Insights. For example, one Issue and one Insight show a count of <strong>2</strong>. Click the Next.js DevTools button to expand the badge again, then click <strong>Issues</strong> or <strong>Insights</strong> to reopen its tab.</p>
<p>When the idle indicator is <a href="#/docs/app/guides/devtools#show-indicator">hidden</a>, <strong>×</strong> replaces the chevron and dismisses the diagnostic badge until a new diagnostic appears. Build errors remain available until you fix them.</p>
<h2 id="move-the-badge">Move the badge</h2>
<p>Close any open DevTools panels, then drag the badge to another corner. You can also choose a corner under <a href="#/docs/app/guides/devtools#position"><strong>Position</strong></a> in Preferences. To set the starting corner for your project, configure <a href="#/docs/app/api-reference/config/next-config-js/devIndicators#position"><code>devIndicators.position</code></a>.</p>
<p>For browser automation, collapse or move an obstructing badge instead of setting <code>instant = false</code>, which disables Instant Navigation validation for the route. For example, in Playwright:</p>
<pre data-lang='ts title="tests/navigation.spec.ts"'><code>const collapse = page.getByRole('button', { name: 'Collapse badge' })
if (await collapse.isVisible()) {
  await collapse.click()
}</code></pre>
<h2 id="preferences">Preferences</h2>
<p>Open <strong>Preferences</strong> from the menu. Each <strong>?</strong> links to the matching section of this guide.</p>
<p><img alt="Preferences panel, with Appearance, Indicator, and Dev server settings" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-preferences.png"/></p>
<p>The settings below follow the panel from top to bottom.</p>
<h3 id="theme">Theme</h3>
<p>Under <strong>Appearance</strong>, choose <strong>System</strong>, <strong>Light</strong>, or <strong>Dark</strong> for DevTools.</p>
<h3 id="position">Position</h3>
<p>Choose one of the four corners for the badge. Dragging the badge updates the same setting. See <a href="#/docs/app/api-reference/config/next-config-js/devIndicators#position"><code>devIndicators.position</code></a> to configure the starting corner in <code>next.config</code>.</p>
<h3 id="size">Size</h3>
<p>Choose <strong>Small</strong>, <strong>Medium</strong>, or <strong>Large</strong> to scale the badge and DevTools panels.</p>
<h3 id="show-indicator">Show indicator</h3>
<p>Under <strong>Indicator</strong>, turn off <strong>Show indicator</strong> to hide the idle badge and dismiss the current diagnostics. New errors and Insights still appear, and build errors remain available.</p>
<p><img alt="Indicator hidden confirmation with an Undo button and instructions to restart the dev server" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/devtools-guide-hidden.png"/></p>
<p>Click <strong>Undo</strong> in the temporary confirmation to bring the indicator back. You can also use your <a href="#/docs/app/guides/devtools#keyboard-shortcut">recorded shortcut</a> or restart the dev server. If a new diagnostic appears, open <strong>DevTools → Preferences</strong> and turn <strong>Show indicator</strong> back on.</p>
<p>Hiding lasts until the dev server restarts or one day passes. Reload the page after that time to show the indicator again. To hide the idle indicator through configuration, set <a href="#/docs/app/api-reference/config/next-config-js/devIndicators#hide-the-indicator"><code>devIndicators: false</code></a>. Change that setting to restore the idle indicator for the project.</p>
<h3 id="keyboard-shortcut">Keyboard shortcut</h3>
<p>Use <strong>Shortcut</strong> to show or hide the indicator. Your browser saves the shortcut for this app. If your shortcut no longer works after upgrading Next.js, record it again in <strong>DevTools → Preferences</strong>.</p>
<ol>
<li>Click <strong>Record shortcut</strong>. The field changes to <strong>Press shortcut…</strong>.</li>
<li>Press your preferred key combination. The field displays the keys and briefly shows <strong>Saved</strong>.</li>
<li>Click outside the field. Press the recorded keys to hide the indicator, then press them again to show it.</li>
</ol>
<p>Click the saved combination to record a replacement, or its <strong>×</strong> to clear it. With no shortcut recorded, the hide confirmation tells you to restart the dev server to restore the indicator.</p>
<h3 id="restart-dev-server">Restart dev server</h3>
<p>Under <strong>Dev server</strong>, click <strong>Restart</strong> to restart the server from your browser. This keeps the bundler cache.</p>
<h3 id="reset-bundler-cache">Reset bundler cache</h3>
<p>Click <strong>Reset</strong> to clear the bundler's filesystem cache and restart the dev server. Use this when stale errors persist or changes don't appear. This option is available for bundlers that support a persistent cache.</p>
<h2 id="next-steps">Next steps</h2>
<p>Configure the development indicator and inspect your application's behavior.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/devIndicators">devIndicators</a>: Configure the position and visibility of the Next.js development indicator with devIndicators.</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant navigation</a>: Learn how to structure your app to prefetch and prerender more content, providing instant page loads and client navigations.</li>
<li><a href="#/docs/app/guides/debugging">Debugging</a>: Learn how to debug your Next.js application with VS Code, Chrome DevTools, or Firefox DevTools.</li>
</ul>
`
})
