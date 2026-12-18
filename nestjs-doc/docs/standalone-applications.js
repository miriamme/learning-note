registerDocument("/standalone-applications", {
  ko: `<p>Nest 애플리케이션을 마운트하는 몇 가지 방법이 있습니다. 웹 앱, 마이크로서비스 또는 베어 Nest 독립 애플리케이션을 만들 수 있습니다 (네트워크 청취자없이). 독립 애플리케이션은 모든 즉석 클래스를 보유 Nest IoC 컨테이너 주위에 래퍼입니다. 독립 애플리케이션 객체를 통해, 당신은 어떤 가져오기 모듈에서 기존 인스턴스에 대한 참조를 얻을 수 있습니다. 이것은 스크립트를 포함한 Nest Framework를 어디에서 활용할 수 있게 해줍니다. <strong>CLI</strong>를 상단에 만들 수도 있습니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>Nest standalone 애플리케이션을 만들려면 다음의 구조를 사용하십시오.</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  // your application logic here ...
}
await bootstrap();</code></pre>
<h2 id="retrieving-providers-from-static-modules">정적 모듈에서 Retrieving 프로바이더</h2>
<p>독립 응용 객체는 Nest 애플리케이션 내에서 등록된 모든 인스턴스에 대한 참조를 얻을 수 있습니다. <code>TasksService</code> 프로바이더가 <code>AppModule</code>에 의해 가져오기되는 <code>TasksModule</code>에 사는 것을 상상해보십시오. 클래스는 CRON 작업 내에서 호출 할 수 있는 방법의 집합을 제공합니다.</p>
<pre data-lang="typescript"><code>const tasksService = app.get(TasksService);</code></pre>
<p><code>TasksService</code> 인스턴스에 액세스하려면 <code>get()</code> 메소드를 사용하십시오. 각 등록된 모듈에서 인스턴스를 검색하는 쿼리와 같은 역할을 하며, 어떤 프로바이더의 토큰을 수용합니다. 엄격한 컨텍스트 검사를 위해, <code>strict: true</code> 속성을 가진 선택권 목표를 통과하십시오. 이 옵션을 사용하여 특정 모듈로 이동하여 선택한 컨텍스트에서 인스턴스를 얻는 것을해야 합니다.</p>
<pre data-lang="typescript"><code>const tasksService = app.select(TasksModule).get(TasksService, { strict: true });</code></pre>
<p>다음 표는 독립 응용 객체의 인스턴스 참조를 검색 할 수 있는 방법을 요약합니다.</p>
<table>
<tr>
<td>
<code>get()</code>
</td>
<td>Application context에서 사용할 수 있는 Controller 또는 Provider(Guards, Filter 등)의 인스턴스를 검색합니다.</td>
</tr>
<tr>
<td>
<code>select()</code>
</td>
<td>모듈 그래프를 통해 Navigates는 선택한 모듈의 특정 인스턴스를 끌어 넣기 위해 (위에 설명된 것처럼 엄격한 모드와 함께 사용).</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> In non-strict mode, root module은 기본적으로 선택됩니다. 다른 모듈을 선택하려면 모듈 그래프를 수동으로 탐색하고 단계별로 이동합니다.</p>
</blockquote>
<p>독립 애플리케이션은 네트워크 청취자가 없습니다, 그래서 Nest는 요청 처리에 묶여 (예를들면, 중간, 상호, 파이프, 가드)이 상황에 사용할 수 없습니다.</p>
<p>예를 들어, 애플리케이션에서 글로벌 인터셉터를 등록하고 <code>app.get()</code> 메소드를 사용하여 컨트롤러 인스턴스를 검색하면, 인터셉터가 컨트롤러의 메소드를 호출할 때 실행되지 않습니다.</p>
<h2 id="retrieving-providers-from-dynamic-modules">동적 모듈에서 Retrieving 프로바이더</h2>
<p><a href="#/fundamentals/dynamic-modules">동적 모듈</a>을 사용하면 <code>app.select()</code>을 애플리케이션에 등록 된 동적 모듈을 나타내는 동일한 객체를 전달합니다. 예를 들어:</p>
<pre data-lang="typescript"><code>export const dynamicConfigModule = ConfigModule.register({ folder: './config' });

@Module({
  imports: [dynamicConfigModule],
})
export class AppModule {}</code></pre>
<p>그 모듈을 나중에 선택 할 수 있습니다.</p>
<pre data-lang="typescript"><code>const configService = app.select(dynamicConfigModule).get(ConfigService, { strict: true });</code></pre>
<h2 id="terminating-phase">용어 정의 단계</h2>
<p>스크립트가 종료된 후 Node.js 프로세스를 종료하려면 (예를 들어, 스크립트 실행 CRON 작업)을 위해 <code>app.close()</code> 메소드를 <code>bootstrap()</code> 함수의 끝 부분에 호출하십시오.</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  // application logic...
  await app.close();
}
await bootstrap();</code></pre>
<p>Lifecycle 이벤트 장에 설명 된대로 <code>app.close()</code> 트리거를 호출하는 것은 폐쇄 수명주기 후크를 트리거합니다. <a href="#/fundamentals/lifecycle-events">↗ lifecycle events</a></p>
<h2 id="example">예제</h2>
<p>GitHub의 독립 애플리케이션 샘플에서 작업 예제를 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/18-context">↗ standalone application sample</a></p>
`,
  en: `<p>There are several ways to mount a Nest application. You can create a web app, a microservice, or a bare Nest <strong>standalone application</strong> (without any network listeners). A standalone application is a wrapper around the Nest <strong>IoC container</strong>, which holds all instantiated classes. Through the standalone application object, you can obtain a reference to any existing instance from any imported module. This lets you take advantage of the Nest framework anywhere, including scripted <strong>CRON</strong> jobs. You can even build a <strong>CLI</strong> on top of it.</p>
<h2 id="getting-started">Getting started</h2>
<p>To create a Nest standalone application, use the following construction:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  // your application logic here ...
}
await bootstrap();</code></pre>
<h2 id="retrieving-providers-from-static-modules">Retrieving providers from static modules</h2>
<p>The standalone application object lets you obtain a reference to any instance registered within the Nest application. Imagine that a <code>TasksService</code> provider lives in a <code>TasksModule</code>, which is imported by <code>AppModule</code>. The class provides a set of methods that you want to call from within a CRON job.</p>
<pre data-lang="typescript"><code>const tasksService = app.get(TasksService);</code></pre>
<p>To access the <code>TasksService</code> instance, use the <code>get()</code> method. It acts like a <strong>query</strong> that searches for an instance in each registered module, and accepts any provider's token. For strict context checking, pass an options object with the <code>strict: true</code> property. With this option in effect, you have to navigate to a specific module to obtain an instance from that selected context.</p>
<pre data-lang="typescript"><code>const tasksService = app.select(TasksModule).get(TasksService, { strict: true });</code></pre>
<p>The following table summarizes the methods available for retrieving instance references from the standalone application object.</p>
<table>
<tr>
<td>
<code>get()</code>
</td>
<td>
      Retrieves an instance of a controller or provider (including guards, filters, and so on) available in the application context.
    </td>
</tr>
<tr>
<td>
<code>select()</code>
</td>
<td>
      Navigates through the module graph to pull out a specific instance of the selected module (used together with strict mode, as described above).
    </td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> In non-strict mode, the root module is selected by default. To select any other module, navigate the module graph manually, step by step.</p>
</blockquote>
<p>A standalone application does not have any network listeners, so Nest features tied to request handling (e.g., middleware, interceptors, pipes, and guards) are not available in this context.</p>
<p>For example, even if you register a global interceptor in your application and then retrieve a controller instance with the <code>app.get()</code> method, the interceptor is not executed when you call the controller's methods.</p>
<h2 id="retrieving-providers-from-dynamic-modules">Retrieving providers from dynamic modules</h2>
<p>When working with <a href="#/fundamentals/dynamic-modules">dynamic modules</a>, pass <code>app.select()</code> the same object that represents the registered dynamic module in the application. For example:</p>
<pre data-lang="typescript"><code>export const dynamicConfigModule = ConfigModule.register({ folder: './config' });

@Module({
  imports: [dynamicConfigModule],
})
export class AppModule {}</code></pre>
<p>You can then select that module later on:</p>
<pre data-lang="typescript"><code>const configService = app.select(dynamicConfigModule).get(ConfigService, { strict: true });</code></pre>
<h2 id="terminating-phase">Terminating phase</h2>
<p>If you want the Node.js process to exit after the script finishes (e.g., for a script running CRON jobs), call the <code>app.close()</code> method at the end of your <code>bootstrap()</code> function:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  // application logic...
  await app.close();
}
await bootstrap();</code></pre>
<p>As described in the <a href="#/fundamentals/lifecycle-events">lifecycle events</a> chapter, calling <code>app.close()</code> triggers the shutdown lifecycle hooks.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/18-context">standalone application sample</a> on GitHub.</p>
`
})
