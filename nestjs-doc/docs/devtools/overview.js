registerDocument("/devtools/overview", {
  ko: `<blockquote>
<p><strong>Hint</strong> 이 장은 Nest 프레임워크와 통합 Nest <a href="https://devtools.nestjs.com">Devtools</a>를 다룹니다. Devtools 애플리케이션을 찾고 있다면 Devtools 웹 사이트를 방문하십시오.</p>
</blockquote>
<p>Nest Devtools는 애플리케이션의 내부의 대화 형, 항상 최신보기를 제공합니다. 모듈, 프로바이더, 컨트롤러 및 경로 및 이벤트가 함께 묶습니다. imports와 constructor 서명에서 함께 그림하는 대신, 당신은 검색 할 수 있는 라이브 그래프를 얻을, 필터, 클릭. 이 장은 첫 번째로 Devtools에 로컬 애플리케이션을 연결하여 당신을 걸어.</p>
<p>시작하면 5 분 미만이 소요됩니다. <code>main.ts</code> 파일을 열고 <code>snapshot</code> 속성을 <code>true</code>에 응용 옵션 객체로 설정하십시오.</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    snapshot: true,
  });
  await app.listen(3000);
}</code></pre>
<p>metadata Devtools를 수집하는 Nest는 애플리케이션의 의존성 그래프를 재구성하고 시각화해야 합니다.</p>
<p>Next, Devtools 통합 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i @nestjs/devtools-integration</code></pre>
<p>패키지가 설치되어 <code>app.module.ts</code>을 열고 <code>DevtoolsModule</code>를 가져 오기 :</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    DevtoolsModule.register({
      http: process.env.NODE_ENV !== 'production',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Note</strong> <code>DevtoolsModule</code>가 프로덕션에서 실행되지 않아 <code>NODE_ENV</code>을 확인합니다.</p>
</blockquote>
<p><code>http</code> 플래그는 <code>DevtoolsModule</code>가 모든 것을 소개하는 인트로픽션 서버를 시작한다는 것을 제어합니다. 플래그가 비활성화되면 모듈은 실수로 검토를 과거로 만들면 안전망이 무엇인지 노출하지 않습니다. 실행 시간이 오버 헤드는 무시할 수 있습니다 : <code>snapshot</code> 활성화를 통해 Nest는 애플리케이션 부트 스트랩을 한 번 그래프 메타 데이터를 수집하므로 애플리케이션의 정기적 인 요청 처리가 부패됩니다.</p>
<p><a href="https://devtools.nestjs.com">Devtools</a>Module이 가져오기되고 애플리케이션은 실행됩니다 (<code>npm run start:dev</code>), 당신의 인트로룩 된 그래프를 볼 수있는 오픈 Devtools.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/modules-graph.png"/></figure>
<blockquote>
<p>모든 모듈은 <code>InternalCoreModule</code>에 연결되며, 항상 루트 모듈에 가져다주는 글로벌 모듈입니다. 전 세계적으로 등록되기 때문에 Nest는 응용 분야에서 모든 다른 모듈과 가장자리를 그릴 수 있습니다. 보기를 declutter로, 사이드바에서 Hide 글로벌 모듈 체크박스를 선택합니다.</p>
</blockquote>
<p>후드에서 <code>DevtoolsModule</code>은 경량 HTTP 서버(<code>port</code> 8000에 기본적으로)를 시작으로, 대쉬보드는 실시간으로 애플리케이션을 통합합니다. 추가 설정이 필요 없습니다. <code>port</code> 8000이 찍으면 <code>port</code> 옵션과 다른 것을 <code>DevtoolsModule.register()</code>로 전달합니다.</p>
<p>모든 것을 확인하기 위해 정확히 유선, "클래스"로 그래프보기를 전환합니다. 당신은 다음과 같은 것을 볼 수 있어야합니다 :</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/classes-graph.png"/></figure>
<p>노드를 클릭하면 그래프에 할당된 <strong>"Focus"</strong> 버튼으로 팝업을 열거나, 사이드바의 검색 표시 줄을 특정 노드로 이동합니다.</p>
<blockquote>
<p><strong>Hint</strong> Clicking <strong>Inspect</strong>는 노드가 특정 프로바이더 또는 컨트롤러로 파기하는 데 유용하다는 것을 미리 선택한 <code>/debug</code> 페이지에 걸립니다.</p>
</blockquote>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/node-popup.png"/></figure>
<blockquote>
<p>docs 또는 pull request에 대한 스냅 샷이 필요하십니까? 그래프의 하단 오른쪽 모서리에 PNG로 내보내기를 클릭하십시오.</p>
</blockquote>
<p>사이드바 컨트롤은 특정 애플리케이션의 분기에 줌을 돕는 가장자리 근접을 좁은 좁힐 수 있습니다.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/subtree-view.png"/></figure>
<p>이 새로운 팀 구성원을 내장하는 좋은 방법은 애플리케이션이 함께 어떻게 맞는지 정확히 보여주는 것입니다. 모듈 (say, <code>TasksModule</code>)를 추출할 때 매우 유용합니다. 큰 애플리케이션을 작은 서비스로 나누기 전에 모든 종점과 함께.</p>
<p>Graph Explorer의 모든 것은 실행 애플리케이션과 동기화됩니다. 새로 고침 및 모듈 또는 프로바이더에 만들 수있는 변경은 즉시 반영됩니다. 문서는 문서의 문서가 문서의 문서에 저장되지 않습니다.</p>
<p><strong>Graph Explorer</strong>를 실행 중:</p>
<figure>

</figure>
<h2 id="debugging-cannot-resolve-dependency-errors">"Cannot resolve Dependency" 오류를 수정</h2>
<blockquote>
<p><code>@nestjs/core</code> 9.3.10 이상으로 사용 가능</p>
</blockquote>
<p>잠시 동안 Nest로 일한 경우, 아마도 "Cannot resolve Dependency" 오류로 실행됩니다. 그것은 종종 새로운 팀 구성원이보고, 큰 애플리케이션에 그것은 아래로 추적 할 수 있습니다: 스택 추적은 당신이 누락 된 것을 말해,하지만 왜, 또는 딥 묶인 프로바이더 체인 배선 부록. Devtools는 추측 게임에서 빠르고 시각적 진단으로 이들을 전환합니다.</p>
<p><code>main.ts</code>의 <code>bootstrap()</code> 통화를 업데이트하여 시작하십시오.</p>
<pre data-lang="typescript"><code>bootstrap().catch((err) =&gt; {
  writeFileSync('graph.json', PartialGraphHost.toString() ?? '');
  process.exit(1);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>PartialGraphHost</code>는 <code>@nestjs/core</code>, <code>writeFileSync</code>에서 <code>node:fs</code>로 내보내기됩니다.</p>
</blockquote>
<p><code>abortOnError</code>을 <code>false</code>로 설정해야 합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  snapshot: true,
  abortOnError: false, // &lt;--- THIS
});</code></pre>
<p>이제 애플리케이션이 "Cannot resolve Dependency" 오류로 부트 스트랩을 실패할 때마다 프로젝트 루트에 <code>graph.json</code> 파일 (부분 그래프)을 작성합니다. Devtools로 파일을 드래그하고 드롭하십시오 ( "Interactive"에서 "Preview"모드로 전환).</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/drag-and-drop.png"/></figure>
<p>업로드되면, 당신은 무슨 일이 있었는지 요약 대화 상자와 함께 그래프를 볼 수 있습니다:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/partial-graph-modules-view.png"/></figure>
<p>강조된 <code>TasksModule</code>은 한 가지로, 대화 상자는 수정하는 방법에 대해 포인터를 제공합니다.</p>
<p>"클래스"로 전환하면 전체 이야기를 알려줍니다.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/partial-graph-classes-view.png"/></figure>
<p>그래프는 명확하게 만듭니다 : <code>DiagnosticsService</code>, <code>TasksService</code>가 <code>TasksModule</code> 컨텍스트에서 사용할 수 없습니다. 수정은 <code>DiagnosticsModule</code>를 <code>TasksModule</code>로 가져 오는 것입니다.</p>
<p>다른 파일에 걸쳐 수동으로 가져 오기를 추적하는 느린 과정이 될 것, 당신이 놓칠 수없는, 클릭의 몇으로 전환. 작은 작업 흐름 변화이지만, 수십 개의 모듈을 사용하여 코베이스에서 빠르게 추가됩니다.</p>
<h2 id="routes-explorer">Routes 탐험가</h2>
<p>Routes Explorer 페이지는 모든 등록을 표시합니다.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/routes.png"/></figure>
<blockquote>
<p><strong>Hint</strong> 이 페이지는 HTTP 경로로 제한되지 않습니다. 또한 WebSockets, gRPC, GraphQL 결산기를 커버하고 더 많은 것을 포함합니다.</p>
</blockquote>
<p>Entrypoints는 호스트 컨트롤러에 의해 그룹화되며, 검색 막대를 사용하여 한 번에 점프할 수 있습니다.</p>
<p>모든 항목의 전체 실행 경로의 흐름 그래프를 표시하려면 입력을 클릭하십시오: 모든 경비, 콘센트, 파이프 그 경로에 바인딩. 신청이 어떻게 여행하는지 이해하는 가장 빠른 방법은, 또는 특정 가드, 또는 관이 당신이 그것을 예상할 때 실행되지 않는 이유를 알아내는 것입니다.</p>
<p>이 전망은 유기적으로 성장한 신청에 대부분의 지불합니다, 동일한 감시가 1개의 장소 및 다른 노선 당 노선에 있는 관제사 수준에 적용될지도 모르다. 대신에 데코레이터를 통해 판독은 코베이스를 통해 흩어져, 당신은 실제, 그 경로에 대한 해결 실행 순서를 얻을.</p>
<h2 id="playground">놀이터</h2>
<p>Redeploying없이 애플리케이션에 대한 코드를 실행하려면 <strong>놀이터</strong> 페이지를 열어보십시오.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/sandbox.png"/></figure>
<p>놀이터는 즉시 테스트 및 디버그 엔드 포인트를 제공합니다. 따라서 별도의 HTTP 클라이언트에 도달하지 않고 문제를 추적 할 수 있습니다. 인증 레이어를 완전히 우회할 수 있으며, 추가 로그인 단계 또는 전용 테스트 계정 건너뛰기. 이벤트 구동 애플리케이션에 대한, 당신은 당신의 애플리케이션이 응답하는 방법을 정확히 볼 놀이터에서 이벤트를 직접 트리거 할 수 있습니다.</p>
<p>코드 로그가 놀이터 콘솔에 스트리밍되는 것은 물론, 당신은 항상 후드 아래 무슨 일이 일어나는지 알고.</p>
<p>코드가 비행에 실행하고 결과를 즉시 볼 수 있습니다, 재건 및 서버 재시작하지.</p>
<blockquote>
<p><strong>Hint</strong> 놀이터 요청은 sandbox 세션 토큰으로 인증됩니다. <code>DevtoolsModule</code>은 새로운 토큰을 각번씩 생성하여 앱이 시작되고 콘솔(<code>Sandbox session token: ...</code>)로 인쇄합니다. 이 토큰을 Devtools로 제공해서 놀이터에서 코드를 실행합니다.</p>
</blockquote>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/sandbox-table.png"/></figure>
<blockquote>
<p><strong>Hint</strong> Use <code>console.table()</code> (또는 <code>table()</code>)를 사용하여 객체의 배열을 인쇄합니다.</p>
</blockquote>
<p>활동에 <strong>놀이터</strong>를 참조하십시오 :</p>
<figure>

</figure>
<h2 id="bootstrap-performance-analyzer">부트 스트랩 성능 분석기</h2>
<p>애플리케이션의 시작을 느리게 하는 것은, 부트 스트랩 성능 페이지를 엽니다. 그것은 모든 클래스 노드 (제어기, 프로바이더, 증강자, 그리고 더 많은) 그것의 순간 시간과 함께:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/bootstrap-performance.png"/></figure>
<p>가장 빠른 방법은 당신의 부츠 스트랩 프로세스의 가장 느린 부분을 차지합니다. 이 문제는 시작 시간이 중요한 경로에있을 때 가장 중요 한 경로에, 서버가없는 환경에서 모든 밀리 초 수.</p>
<p>슬로우 부츠 스트랩은 일반적으로 몇 가지 일반적인 원인을 가지고 있습니다. 구성자 내부의 무거운 동기 작업, <code>onModuleInit</code>의 느린 외부 통화를 기다리고, 또는 모듈은 필요할 것보다 훨씬 더 의존성을 즉시. 순간에 정렬 된이 페이지는 코드베이스를 통해 <code>console.time()</code> 통화를 스포킹하지 않고 한 눈에 분명하게됩니다.</p>
<h2 id="audit">감사</h2>
<p>Devtools는 자동으로 당신의 주의를 얻은 일관되게 된 도표 및 표면 과실, 경고 및 hints를 분석합니다. <strong>감사</strong> 페이지에 그들을 찾을 수 있습니다.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/audit.png"/></figure>
<blockquote>
<p>위의 스크린 샷은 사용 가능한 감사 규칙의 샘플 만 보여줍니다.</p>
</blockquote>
<p>애플리케이션의 아키텍처를 위해 소결로 생각하십시오. 그들이 잡기 전에 문제를 잡는 빠른 방법. 일반적으로, 우리는 우리가 제공하는 모든 것을 알고 있습니다. 우리는 우리가 제공하는 모든 제품을 판매하고 있습니다. 우리는 우리가 우리의 제품을 판매하고 있습니다, 우리는 우리의 제품을 판매하고, 우리는 우리의 제품을 공급하고, 우리는 우리의 고객에게서 좋습니다. 테스트 스위트는 이러한 모든 것을 잡지 않지만, 코드베이스를 시간이 지남에 느리게하는 일의 일종입니다. <a href="#/fundamentals/injection-scopes#durable-providers">↗ durable providers</a></p>
<h2 id="preview-static-files">미리보기 정적 파일 설명.</h2>
<p>파일에 serialized graph을 저장하려면 다음 코드를 사용하십시오.</p>
<pre data-lang="typescript"><code>await app.listen(3000); // OR await app.init()
writeFileSync('./graph.json', app.get(SerializedGraph).toString());</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>SerializedGraph</code>는 <code>@nestjs/core</code>에서 내보내기됩니다.</p>
</blockquote>
<p>그런 다음 드래그 앤 드롭 (또는 업로드) 파일 :</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/drag-and-drop.png"/></figure>
<p>이 작업자가 함께 그래프를 공유하고 싶을 때 유용합니다. 버그 보고서에 첨부하거나 애플리케이션을 실행하지 않고 오프라인으로 분석하십시오.</p>
`,
  en: `<blockquote>
<p><strong>Hint</strong> This chapter covers the Nest Devtools integration with the Nest framework. If you are looking for the Devtools application, visit the <a href="https://devtools.nestjs.com">Devtools</a> website.</p>
</blockquote>
<p>Nest Devtools gives you an interactive, always up-to-date view of your application's internals: modules, providers, controllers, and the routes and events that tie them together. Instead of piecing that picture together from imports and constructor signatures, you get a live graph you can search, filter, and click through. This chapter walks you through connecting your local application to Devtools for the first time.</p>
<p>Getting started takes less than five minutes. Open your <code>main.ts</code> file and set the <code>snapshot</code> attribute to <code>true</code> in the application options object:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    snapshot: true,
  });
  await app.listen(3000);
}</code></pre>
<p>This tells Nest to collect the metadata Devtools needs to reconstruct and visualize your application's dependency graph.</p>
<p>Next, install the Devtools integration package:</p>
<pre data-lang="bash"><code>$ npm i @nestjs/devtools-integration</code></pre>
<p>With the package installed, open <code>app.module.ts</code> and import <code>DevtoolsModule</code>:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    DevtoolsModule.register({
      http: process.env.NODE_ENV !== 'production',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Note</strong> We check <code>NODE_ENV</code> here because <code>DevtoolsModule</code> should never run in production.</p>
</blockquote>
<p>The <code>http</code> flag controls whether <code>DevtoolsModule</code> starts its introspection server at all. With the flag disabled, the module doesn't expose anything, which is the safety net you want if this configuration accidentally makes it past a review. The runtime overhead is negligible: with <code>snapshot</code> enabled, Nest collects the graph metadata once, while the application bootstraps, so your application's regular request handling is unaffected.</p>
<p>Once <code>DevtoolsModule</code> is imported and your application is running (<code>npm run start:dev</code>), open <a href="https://devtools.nestjs.com">Devtools</a> to see your introspected graph.</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/modules-graph.png"/></figure>
<blockquote>
<p><strong>Hint</strong> Every module connects to <code>InternalCoreModule</code>, a global module that Nest always imports into the root module. Because it's registered globally, Nest draws an edge between it and every other module in your application. To declutter the view, select the <strong>Hide global modules</strong> checkbox in the sidebar.</p>
</blockquote>
<p>Under the hood, <code>DevtoolsModule</code> starts a lightweight HTTP server (on port 8000 by default) that the dashboard uses to introspect your application in real time. No extra configuration is required. If port 8000 is taken, pass a different one with the <code>port</code> option of <code>DevtoolsModule.register()</code>.</p>
<p>To confirm everything is wired up correctly, switch the graph view to "Classes". You should see something like this:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/classes-graph.png"/></figure>
<p>Click any node to open a popup with a <strong>"Focus"</strong> button that isolates it on the graph, or use the search bar in the sidebar to jump to a specific node.</p>
<blockquote>
<p><strong>Hint</strong> Clicking <strong>Inspect</strong> takes you to the <code>/debug</code> page with that node preselected, which is useful for digging into a specific provider or controller.</p>
</blockquote>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/node-popup.png"/></figure>
<blockquote>
<p><strong>Hint</strong> Need a snapshot for docs or a pull request? Click <strong>Export as PNG</strong> in the bottom-right corner of the graph.</p>
</blockquote>
<p>The sidebar controls let you narrow down edge proximity, which helps you zoom in on a specific branch of your application:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/subtree-view.png"/></figure>
<p>This is a great way to onboard <strong>new team members</strong> by showing them exactly how the application fits together. It's equally useful when you extract a module (say, <code>TasksModule</code>) along with all of its dependencies before splitting a large application into smaller services.</p>
<p>Everything in Graph Explorer stays in sync with your running application: refresh, and any change you've made to your modules or providers is reflected instantly. There's no build step or separate documentation to keep up to date; the graph <strong>is</strong> the documentation.</p>
<p>See <strong>Graph Explorer</strong> in action:</p>
<figure>

</figure>
<h2 id="debugging-cannot-resolve-dependency-errors">Debugging "Cannot resolve dependency" errors</h2>
<blockquote>
<p><strong>Note</strong> Available for <code>@nestjs/core</code> 9.3.10 and above.</p>
</blockquote>
<p>If you've worked with Nest for a while, you've probably run into the <strong>"Cannot resolve dependency"</strong> error. It's often the first error a new team member sees, and on a large application it can be hard to track down: the stack trace tells you what's missing, but not why, or where in a deeply nested provider chain the wiring broke. Devtools turns this from a guessing game into a quick, visual diagnosis.</p>
<p>Start by updating the <code>bootstrap()</code> call in <code>main.ts</code>:</p>
<pre data-lang="typescript"><code>bootstrap().catch((err) =&gt; {
  writeFileSync('graph.json', PartialGraphHost.toString() ?? '');
  process.exit(1);
});</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>PartialGraphHost</code> is exported from <code>@nestjs/core</code>, and <code>writeFileSync</code> from <code>node:fs</code>.</p>
</blockquote>
<p>You also need to set <code>abortOnError</code> to <code>false</code>:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, {
  snapshot: true,
  abortOnError: false, // &lt;--- THIS
});</code></pre>
<p>From now on, whenever your application fails to bootstrap with a <strong>"Cannot resolve dependency"</strong> error, it writes a <code>graph.json</code> file (a partial graph) to your project root. Drag and drop the file into Devtools (switch from "Interactive" to "Preview" mode first) to see exactly where things went wrong:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/drag-and-drop.png"/></figure>
<p>Once uploaded, you'll see the graph along with a dialog summarizing what happened:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/partial-graph-modules-view.png"/></figure>
<p>The highlighted <code>TasksModule</code> is the one to look into, and the dialog gives you pointers on how to fix it.</p>
<p>Switching to the "Classes" view tells the full story:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/partial-graph-classes-view.png"/></figure>
<p>The graph makes it clear: <code>DiagnosticsService</code>, which <code>TasksService</code> depends on, isn't available in the <code>TasksModule</code> context. The fix is to import <code>DiagnosticsModule</code> into <code>TasksModule</code>.</p>
<p>What would otherwise be a slow process of manually tracing imports across several files, hoping you didn't miss one, turns into a couple of clicks. It's a small workflow change, but it adds up quickly on a codebase with dozens of modules.</p>
<h2 id="routes-explorer">Routes explorer</h2>
<p>The <strong>Routes explorer</strong> page shows every entrypoint your application registers:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/routes.png"/></figure>
<blockquote>
<p><strong>Hint</strong> This page isn't limited to HTTP routes. It also covers WebSockets, gRPC, GraphQL resolvers, and more.</p>
</blockquote>
<p>Entrypoints are grouped by their host controllers, and you can use the search bar to jump to the one you're after.</p>
<p>Click any entrypoint to reveal <strong>a flow graph</strong> of its full execution path: every guard, interceptor, and pipe bound to that route. It's the fastest way to understand how a request travels through your application, or to find out why a specific guard, interceptor, or pipe isn't running when you expect it to.</p>
<p>This view pays off most on applications that have grown organically, where the same guard might be applied at the controller level in one place and per route in another. Instead of reading through decorators scattered across the codebase, you get the actual, resolved execution order for that route.</p>
<h2 id="playground">Playground</h2>
<p>To run code against your application without redeploying, open the <strong>Playground</strong> page:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/sandbox.png"/></figure>
<p>The Playground lets you test and debug endpoints <strong>in real time</strong>, so you can track down issues without reaching for a separate HTTP client. You can bypass the authentication layer entirely, skipping the extra login step or a dedicated test account. For event-driven applications, you can trigger events directly from the Playground to see exactly how your application responds.</p>
<p>Anything your code logs is streamed to the Playground's console, so you always know what's happening under the hood.</p>
<p>Run code <strong>on the fly</strong> and see the results instantly, with no rebuilds and no server restarts.</p>
<blockquote>
<p><strong>Hint</strong> Playground requests are authenticated with a sandbox session token. <code>DevtoolsModule</code> generates a new token each time the application starts and prints it to the console (<code>Sandbox session token: ...</code>). Provide this token to Devtools to run code in the Playground.</p>
</blockquote>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/sandbox-table.png"/></figure>
<blockquote>
<p><strong>Hint</strong> Use <code>console.table()</code> (or <code>table()</code>) to pretty-print an array of objects.</p>
</blockquote>
<p>See the <strong>Playground</strong> in action:</p>
<figure>

</figure>
<h2 id="bootstrap-performance-analyzer">Bootstrap performance analyzer</h2>
<p>To find out what's slowing down your application's startup, open the <strong>Bootstrap performance</strong> page. It lists every class node (controllers, providers, enhancers, and more) along with its instantiation time:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/bootstrap-performance.png"/></figure>
<p>It's the quickest way to spot the slowest parts of your bootstrap process. This matters most when startup time is on the critical path, such as in serverless environments where every millisecond counts.</p>
<p>Slow bootstraps usually have a few common causes: heavy synchronous work inside a constructor, a provider awaiting a slow external call in <code>onModuleInit</code>, or a module instantiating far more dependencies than it needs. Sorted by instantiation time, this page makes those outliers obvious at a glance, without sprinkling <code>console.time()</code> calls throughout your codebase.</p>
<h2 id="audit">Audit</h2>
<p>Devtools automatically analyzes your serialized graph and surfaces errors, warnings, and hints that deserve your attention. You'll find them on the <strong>Audit</strong> page:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/audit.png"/></figure>
<blockquote>
<p><strong>Hint</strong> The screenshot above shows only a sample of the available audit rules.</p>
</blockquote>
<p>Think of it as a linter for your application's architecture: a fast way to catch issues before they catch you. Some of the built-in rules flag problems you'd otherwise discover the hard way: a controller carrying far more routes than its neighbors, a module pulling in an unusually large number of dependencies, a provider named <code>SomethingGuard</code> that was never registered as a guard, or a request-scoped provider that's a strong candidate for <a href="#/fundamentals/injection-scopes#durable-providers">durable providers</a>. Your test suite won't catch any of these, but they are exactly the kind of thing that slows a codebase down over time.</p>
<h2 id="preview-static-files">Preview static files</h2>
<p>To save a serialized graph to a file, use the following code:</p>
<pre data-lang="typescript"><code>await app.listen(3000); // OR await app.init()
writeFileSync('./graph.json', app.get(SerializedGraph).toString());</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>SerializedGraph</code> is exported from <code>@nestjs/core</code>.</p>
</blockquote>
<p>Then drag and drop (or upload) the file:</p>
<figure><img alt="Overview" loading="lazy" src="assets/devtools/drag-and-drop.png"/></figure>
<p>This is useful when you want to share a graph with a coworker, attach it to a bug report, or analyze it offline, without running your application.</p>
`
})
