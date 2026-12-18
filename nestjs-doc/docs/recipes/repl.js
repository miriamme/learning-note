registerDocument("/recipes/repl", {
  ko: `<p>REPL은 단일 사용자 입력을 가지고 있는 상호 작용하는 환경이며, 이를 실행하고, 결과를 사용자로 반환합니다. REPL 기능은 터미널에서 직접 귀사의 종속 그래프와 통화 방법을 검사할 수 있게 합니다.</p>
<h2 id="usage">사용법</h2>
<p>REPL 모드에서 NestJS 애플리케이션을 실행하려면 새로운 <code>repl.ts</code> 파일을 생성하십시오 ( 기존 <code>main.ts</code> 파일에 따라) 다음 코드를 추가하십시오.</p>
<pre data-lang='typescript title="repl.ts"'><code>import { repl } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  await repl(AppModule);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="repl.js"'><code>import { repl } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  await repl(AppModule);
}
await bootstrap();</code></pre>
<p>다음 명령을 사용하여 터미널에서 REPL을 시작합니다.</p>
<pre data-lang="bash"><code>$ npm run start -- --entryFile repl</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>repl()</code> 함수는 Node.js REPL 서버 객체에 대한 해결을 약속합니다. Node.js REP 옵션을 두 번째 인수로 전달할 수 있습니다. <a href="https://nodejs.org/api/repl.html">↗ Node.js REPL server</a> <a href="https://nodejs.org/api/repl.html#replstartoptions">↗ Node.js REPL options</a></p>
</blockquote>
<p>실행되면 콘솔에서 다음 메시지를 볼 수 있습니다.</p>
<pre data-lang="bash"><code>LOG [NestFactory] Starting Nest application...
LOG [InstanceLoader] AppModule dependencies initialized
LOG REPL initialized</code></pre>
<p>이제 종속 그래프와 상호 작용할 수 있습니다. 예를 들어, <code>AppService</code> 인스턴스(이 예제는 starter 프로젝트를 사용합니다)를 검색하고 <code>getHello()</code> 메소드를 호출할 수 있습니다.</p>
<pre data-lang="typescript"><code>&gt; get(AppService).getHello()
'Hello World!'</code></pre>
<p>터미널에서 JavaScript 코드를 실행할 수 있습니다. 예를 들어, <code>AppController</code> 인스턴스를 로컬 변수로 할당하고 <code>await</code>를 사용하여 비동기 메소드를 호출 할 수 있습니다.</p>
<pre data-lang="typescript"><code>&gt; appController = get(AppController)
AppController { appService: AppService {} }
&gt; await appController.getHello()
'Hello World!'</code></pre>
<p>주어진 프로바이더 또는 관제사에 유효한 모든 공공 방법을 표시하기 위하여는, 다음과 같이 <code>methods()</code> 기능을 이용합니다:</p>
<pre data-lang="typescript"><code>&gt; methods(AppController)

Methods:
 ◻ getHello</code></pre>
<p>모든 등록 모듈을 목록에 인쇄하려면 컨트롤러 및 프로바이더와 함께 <code>debug()</code>을 사용하십시오.</p>
<pre data-lang="typescript"><code>&gt; debug()

AppModule:
 - controllers:
  ◻ AppController
 - providers:
  ◻ AppService</code></pre>
<p>여기에 빠른 데모입니다:</p>
<figure><img alt="REPL example" loading="lazy" src="assets/repl.gif"/></figure>
<p>다음 섹션은 더 자세히 내장 된 기본 함수를 설명합니다.</p>
<h2 id="native-functions">Native 함수</h2>
<p>내장 NestJS REPL은 REPL을 시작할 때 전 세계적으로 사용할 수 있는 몇 가지 기본 함수를 제공합니다. <code>help()</code>을 호출하여 목록을 작성합니다.</p>
<p>함수의 서명 (즉, 예상된 매개변수 및 반환 유형)을 기억하지 않으면 <code>&lt;function_name&gt;.help</code>을 사용하십시오. 예를 들어:</p>
<pre data-lang="text"><code>&gt; $.help
Retrieves an instance of either injectable or controller, otherwise, throws exception.
Interface: $(token: InjectionToken) =&gt; any</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 함수 인터페이스는 TypeScript 함수 타입의 표현 문법으로 작성됩니다. <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions">↗ TypeScript function type expression syntax</a></p>
</blockquote>
<table>
<thead>
<tr>
<th>(주)</th>
<th>설명</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td><code>debug</code></td>
<td>모든 등록 모듈을 목록으로 인쇄하여 컨트롤러 및 프로바이더와 함께 인쇄합니다. 모듈 (예: <code>debug(MyModule)</code>)를 모듈의 구성 요소만 인쇄할 수 있습니다.</td>
<td><code>debug(moduleCls?: ClassRef | string) =&gt; void</code></td>
</tr>
<tr>
<td><code>get</code> 또는 <code>$</code></td>
<td>프로바이더 또는 컨트롤러의 인스턴스를 검색합니다. 찾을 수없는 경우 예외를 던져.</td>
<td><code>get(token: InjectionToken) =&gt; any</code></td>
</tr>
<tr>
<td><code>help</code></td>
<td>모든 사용 가능한 REPL 네이티브 기능을 표시합니다.</td>
<td><code>help() =&gt; void</code></td>
</tr>
<tr>
<td><code>methods</code></td>
<td>주어진 프로바이더 또는 관제사에 유효한 모든 공공 방법을 표시합니다.</td>
<td><code>methods(token: ClassRef | string) =&gt; void</code></td>
</tr>
<tr>
<td><code>resolve</code></td>
<td>프로바이더 또는 관제사의 일시적 또는 요청면을 해결하십시오; 발견할 수 없는 경우에 예외를 던집니다.</td>
<td><code>resolve(token: InjectionToken, contextId: any) =&gt; Promise&lt;any&gt;</code></td>
</tr>
<tr>
<td><code>select</code></td>
<td>모듈 트리를 통해 탐색, 예를 들어, 선택한 모듈에서 특정 인스턴스를 끌어.</td>
<td><code>select(token: DynamicModule | ClassRef) =&gt; INestApplicationContext</code></td>
</tr>
</tbody></table>
<h2 id="watch-mode">Watch 모드</h2>
<p>개발 중에 REPL을 watch Mode에서 실행하는 것이 유용합니다. 코드 변경이 자동으로 반영됩니다.</p>
<pre data-lang="bash"><code>$ npm run start -- --watch --entryFile repl</code></pre>
<p>아래쪽은 REPL의 명령 기록이 각 재부하 후 삭제됩니다. 보존하려면 <code>bootstrap()</code> 함수를 다음과 같이 수정하십시오.</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const replServer = await repl(AppModule);
  replServer.setupHistory(".nestjs_repl_history", (err) =&gt; {
    if (err) {
      console.error(err);
    }
  });
}</code></pre>
<p>역사는 지금 실행과 재부하 사이 보존됩니다.</p>
`,
  en: `<p>A REPL is an interactive environment that takes single user inputs, executes them, and returns the result to the user. The REPL feature lets you inspect your dependency graph and call methods on your providers (and controllers) directly from your terminal.</p>
<h2 id="usage">Usage</h2>
<p>To run your NestJS application in REPL mode, create a new <code>repl.ts</code> file (alongside the existing <code>main.ts</code> file) and add the following code:</p>
<pre data-lang='typescript title="repl.ts"'><code>import { repl } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  await repl(AppModule);
}
await bootstrap();</code></pre>
<pre data-lang='javascript title="repl.js"'><code>import { repl } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  await repl(AppModule);
}
await bootstrap();</code></pre>
<p>Then start the REPL from your terminal with the following command:</p>
<pre data-lang="bash"><code>$ npm run start -- --entryFile repl</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>repl()</code> function returns a promise that resolves to a <a href="https://nodejs.org/api/repl.html">Node.js REPL server</a> object. You can pass <a href="https://nodejs.org/api/repl.html#replstartoptions">Node.js REPL options</a> as its second argument.</p>
</blockquote>
<p>Once it's running, you should see the following messages in your console:</p>
<pre data-lang="bash"><code>LOG [NestFactory] Starting Nest application...
LOG [InstanceLoader] AppModule dependencies initialized
LOG REPL initialized</code></pre>
<p>You can now interact with your dependency graph. For instance, you can retrieve the <code>AppService</code> instance (this example uses the starter project) and call its <code>getHello()</code> method:</p>
<pre data-lang="typescript"><code>&gt; get(AppService).getHello()
'Hello World!'</code></pre>
<p>You can execute any JavaScript code from your terminal. For example, you can assign the <code>AppController</code> instance to a local variable and use <code>await</code> to call an asynchronous method:</p>
<pre data-lang="typescript"><code>&gt; appController = get(AppController)
AppController { appService: AppService {} }
&gt; await appController.getHello()
'Hello World!'</code></pre>
<p>To display all public methods available on a given provider or controller, use the <code>methods()</code> function, as follows:</p>
<pre data-lang="typescript"><code>&gt; methods(AppController)

Methods:
 ◻ getHello</code></pre>
<p>To print all registered modules as a list, together with their controllers and providers, use <code>debug()</code>:</p>
<pre data-lang="typescript"><code>&gt; debug()

AppModule:
 - controllers:
  ◻ AppController
 - providers:
  ◻ AppService</code></pre>
<p>Here's a quick demo:</p>
<figure><img alt="REPL example" loading="lazy" src="assets/repl.gif"/></figure>
<p>The following section describes the built-in native functions in more detail.</p>
<h2 id="native-functions">Native functions</h2>
<p>The built-in NestJS REPL comes with a few native functions that are globally available when you start the REPL. Call <code>help()</code> to list them.</p>
<p>If you don't remember the signature (i.e., the expected parameters and return type) of a function, use <code>&lt;function_name&gt;.help</code>. For instance:</p>
<pre data-lang="text"><code>&gt; $.help
Retrieves an instance of either injectable or controller, otherwise, throws exception.
Interface: $(token: InjectionToken) =&gt; any</code></pre>
<blockquote>
<p><strong>Hint</strong> These function interfaces are written in <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions">TypeScript function type expression syntax</a>.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Function</th>
<th>Description</th>
<th>Signature</th>
</tr>
</thead>
<tbody><tr>
<td><code>debug</code></td>
<td>Prints all registered modules as a list, together with their controllers and providers. Pass a module (e.g., <code>debug(MyModule)</code>) to print only that module's components.</td>
<td><code>debug(moduleCls?: ClassRef | string) =&gt; void</code></td>
</tr>
<tr>
<td><code>get</code> or <code>$</code></td>
<td>Retrieves an instance of a provider or controller; throws an exception if it can't be found.</td>
<td><code>get(token: InjectionToken) =&gt; any</code></td>
</tr>
<tr>
<td><code>help</code></td>
<td>Displays all available REPL native functions.</td>
<td><code>help() =&gt; void</code></td>
</tr>
<tr>
<td><code>methods</code></td>
<td>Displays all public methods available on a given provider or controller.</td>
<td><code>methods(token: ClassRef | string) =&gt; void</code></td>
</tr>
<tr>
<td><code>resolve</code></td>
<td>Resolves a transient or request-scoped instance of a provider or controller; throws an exception if it can't be found.</td>
<td><code>resolve(token: InjectionToken, contextId: any) =&gt; Promise&lt;any&gt;</code></td>
</tr>
<tr>
<td><code>select</code></td>
<td>Navigates through the modules tree, for example, to pull out a specific instance from the selected module.</td>
<td><code>select(token: DynamicModule | ClassRef) =&gt; INestApplicationContext</code></td>
</tr>
</tbody></table>
<h2 id="watch-mode">Watch mode</h2>
<p>During development, it's useful to run the REPL in watch mode so that code changes are reflected automatically:</p>
<pre data-lang="bash"><code>$ npm run start -- --watch --entryFile repl</code></pre>
<p>The downside is that the REPL's command history is discarded after each reload. To preserve it, modify your <code>bootstrap()</code> function as follows:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const replServer = await repl(AppModule);
  replServer.setupHistory(".nestjs_repl_history", (err) =&gt; {
    if (err) {
      console.error(err);
    }
  });
}</code></pre>
<p>The history is now preserved between runs and reloads.</p>
`
})
