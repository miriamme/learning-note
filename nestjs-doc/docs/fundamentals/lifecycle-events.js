registerDocument("/fundamentals/lifecycle-events", {
  ko: `<p>Nest 애플리케이션, 모든 애플리케이션 요소는 Nest가 관리한 수명주기를 가지고 있습니다. Nest는 평생주기 후크를 제공합니다. 키 수명주기 이벤트에 가시성을 부여하고 그들이 발생할 때 (당신의 모듈, 프로바이더, 또는 컨트롤러에 등록 된 코드를 실행)를 수행 할 수 있습니다.</p>
<h2 id="lifecycle-sequence">Lifecycle 순서</h2>
<p>다음 다이어그램은 Node.js 프로세스 종료 때까지 어플리케이션이 부트 스트랩될 때까지 주요 애플리케이션 수명주기 이벤트의 순서를 설명합니다. 전반적인 수명주기는 3 단계로 나뉩니다. 초기화, 실행 및 종료. 이 라이프사이클은 모듈 및 서비스의 적절한 초기화에 대해 계획하고, 활성 연결을 관리하고, 정교하게 종료 신호를 수신할 때 애플리케이션을 종료 할 수 있습니다.</p>
<figure><img alt="Lifecycle events" class="illustrative-image" loading="lazy" src="assets/lifecycle-events.png"/></figure>
<h2 id="lifecycle-events">생명주기 이벤트</h2>
<p>Lifecycle 이벤트는 애플리케이션의 부트 스트랩 및 종료 중에 발생합니다. 네트 호출 모듈, 프로바이더, 컨트롤러에 등록 된 수명주기 후크 방법 다음의 수명주기 이벤트 (슈트 다운 후크는 먼저 활성화해야 합니다, 애플리케이션 종료에 설명 된대로). 위의 다이어그램에서 표시된 것과 같이, Nest는 연결에 대해 듣고 적절한 언젠가 방식을 호출합니다. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ Application shutdown</a></p>
<p>다음 테이블에서 <code>onModuleInit()</code> 및 <code>onApplicationBootstrap()</code>는 애플리케이션이 초기화 될 때만 트리거됩니다. <code>app.init()</code> 또는 <code>app.listen()</code>를 명시적으로 호출하거나 <code>NestFactory.createApplicationContext()</code>와 독립 애플리케이션을 만들 때, 이는 당신을 위해 초기화합니다.</p>
<p><code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code> 및 <code>onApplicationShutdown()</code> 후크는 <code>app.close()</code>를 명시적으로 호출하거나 프로세스가 시스템 신호를 수신 할 때만 트리거됩니다 (<code>SIGTERM</code>와 같은) 당신은 애플리케이션 부트 스트랩에 <code>enableShutdownHooks()</code> (아래 애플리케이션을 참조). <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ Application shutdown</a></p>
<table>
<thead>
<tr>
<th>Lifecycle Hook 메소드</th>
<th>Lifecycle 이벤트 트리거 후크 방법 호출</th>
</tr>
</thead>
<tbody><tr>
<td><code>onModuleInit()</code></td>
<td>호스트 모듈의 의존성에 한 번 호출되었습니다.</td>
</tr>
<tr>
<td><code>onApplicationBootstrap()</code></td>
<td>모든 모듈이 초기화되었지만 연결에 대해 듣기 전에 호출되었습니다.</td>
</tr>
<tr>
<td><code>onModuleDestroy()</code>*</td>
<td>종료 신호 (예 : <code>SIGTERM</code>)가 수신된 후 호출되었습니다.</td>
</tr>
<tr>
<td><code>beforeApplicationShutdown()</code>*</td>
<td>모든 <code>onModuleDestroy()</code> 핸들러가 완료된 후 호출 (문제 해결 또는 거부);<br/>한 번 완료 (결의 또는 거부), 모든 기존 연결이 닫힙니다 (<code>app.close()</code> 호출).</td>
</tr>
<tr>
<td><code>onApplicationShutdown()</code>*</td>
<td>연결이 닫히는 후에, <code>app.close()</code>의 마지막 단계로 부르십시오.</td>
</tr>
</tbody></table>
<p>* 이 이벤트의 경우 <code>app.close()</code>을 명시적으로 호출하지 않으면 <code>SIGTERM</code>와 같은 시스템 신호를 사용하여 작업을 설정해야 합니다. 아래 애플리케이션을 종료하십시오. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ Application shutdown</a></p>
<blockquote>
<p><code>gracefulShutdown</code> 옵션으로 마이크로서비스 운송업자를 힌트 (TC, <a href="#/microservices/redis#options">Redis</a>, <a href="#/microservices/nats#options">NATS</a>, <a href="#/microservices/mqtt#options">MQTT</a>, <a href="#/microservices/rabbitmq#options">RabbitMQ</a> 및 <a href="#/microservices/grpc#options">gRPC</a> 참조)는 <code>onApplicationShutdown()</code> 이전에 처리 된 마무리가 요청 및 이벤트가 호출됩니다. <a href="#/microservices/basics#getting-started">↗ TCP</a></p>
</blockquote>
<blockquote>
<p>경고 위 나열된 수명주기 후크는 요청시 스코프 클래스에 트리거되지 않습니다. 요청-경쟁한 클래스는 응용 수명주기에 묶여 있지 않으며 수명이 예측할 수 없습니다. 그들은 응답이 전송 된 후 각 요청과 쓰레기 수집에 독점적으로 만들어집니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Nest는 모듈에 의해 <code>onModuleInit()</code> 및 <code>onApplicationBootstrap()</code> 모듈을 호출하여 각 모듈의 거리에서 가져 오기 그래프에서 주문했습니다. 가장 깊은 가져오기 모듈 (그리고 글로벌 모듈) 먼저 이동하고 루트 모듈은 마지막으로 간다. 각 단위의 걸이는 Nest가 다음 단위로 이동하기 전에 기다리고 있습니다. 폐쇄 후크는 역 순서에서 실행됩니다.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p>각 lifecycle 걸이는 공용영역에 의해 대표됩니다. 인터페이스는 TypeScript 컴파일 후 존재하지 않기 때문에 기술적으로 선택적입니다. 아무도, 그것은 강한 타이핑 및 편집기 도구에서 혜택을 사용할 수 있는 좋은 연습입니다. Lifecycle Hook을 등록하려면 적절한 인터페이스를 구현하십시오. 예를 들어, 모듈 초기화 중 특정 클래스(예, 컨트롤러, 프로바이더, 모듈)에 호출하는 방법을 등록하려면 <code>OnModuleInit</code> 인터페이스를 <code>onModuleInit()</code> 메소드를 공급하여 구현합니다.</p>
<pre data-lang="typescript"><code>import { Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class UsersService implements OnModuleInit {
  onModuleInit() {
    console.log(\`The module has been initialized.\`);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  onModuleInit() {
    console.log(\`The module has been initialized.\`);
  }
}</code></pre>
<h2 id="asynchronous-initialization">Asynchronous 초기화</h2>
<p><code>OnModuleInit</code> 및 <code>OnApplicationBootstrap</code> 후크 모두 응용 초기화 프로세스를 끊을 수 있습니다. <code>Promise</code>를 반환하거나 <code>async</code> 및 <code>await</code>로 방법을 표시하는 방법 몸의 비동기 작동의 완료.</p>
<pre data-lang="typescript"><code>async onModuleInit(): Promise&lt;void&gt; {
  await this.fetch();
}</code></pre>
<pre data-lang="javascript"><code>async onModuleInit() {
  await this.fetch();
}</code></pre>
<h2 id="application-shutdown">Application 종료</h2>
<p><code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code> 및 <code>onApplicationShutdown()</code> 후크는 <code>app.close()</code> 또는 <code>SIGTERM</code>와 같은 시스템 신호의 영수증에 명시된 통화에 응답하는 용어 정의 단계에서 호출됩니다. 이 기능은 종종 쿠버네티스와 함께 컨테이너 수명주기를 관리하고 <a href="https://www.heroku.com/">Heroku</a> dynos와 유사한 서비스를 사용하여 사용됩니다. <a href="https://kubernetes.io/">↗ Kubernetes</a></p>
<p>Shutdown Hook listeners 소모 시스템 리소스, 그래서 그들은 기본적으로 비활성화. 폐쇄 후크를 사용하려면, 당신은 <code>enableShutdownHooks()</code> 호출하여 청취를 활성화해야 합니다:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Starts listening for shutdown hooks
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p>NestJS는 Windows에서 애플리케이션 차단 후크를 제한적으로 지원했습니다. <code>SIGINT</code>을 작업뿐만 아니라 <code>SIGBREAK</code> 및 일부 범위, <code>SIGHUP</code>에 기대할 수 있습니다. 그러나 <code>SIGTERM</code>는 Windows에서 작동하지 않습니다. 작업 관리자의 프로세스를 죽이기 때문에 unconditional (이러하지 않는 애플리케이션에 대한 방법이 감지하거나 방지). <code>SIGINT</code>, <code>SIGBREAK</code>, 기타 신호가 Windows에서 처리되는 방법에 대해 자세히 알아 보려면, 신호 이벤트에 libuv 신호 처리 문서와 Node.js 문서를 참조하십시오. <a href="https://docs.libuv.org/en/v1.x/signal.html">↗ libuv signal handling documentation</a> <a href="https://nodejs.org/api/process.html#process_signal_events">↗ signal events</a></p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>enableShutdownHooks()</code>은 청취자를 시작으로 메모리를 소비합니다. Node.js 프로세스에서 여러 개의 Nest 앱을 실행할 때(예: 평행 테스트 실행 중) Node.js는 너무 많은 청취자를 경고할 수 있습니다. 이 이유를 들어, 폐쇄 후크는 기본적으로 활성화되지 않습니다. 단일 Node.js 프로세스에서 여러 인스턴스를 실행할 때이를 염두에 두십시오.</p>
</blockquote>
<p>애플리케이션이 종료 신호를 수신하면 등록 된 <code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code> 및 <code>onApplicationShutdown()</code> 방법을 호출하여 주문합니다. <code>beforeApplicationShutdown()</code> 및 <code>onApplicationShutdown()</code>는 첫 번째 매개 변수 (<code>onModuleDestroy()</code>은 인수가 없습니다)로 해당 신호를받습니다. 등록된 메소드가 약속을 반환하면, Nest는 약속이 해결되거나 거부될 때까지 계속 순서가 계속되지 않습니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class UsersService implements OnApplicationShutdown {
  onApplicationShutdown(signal: string) {
    console.log(signal); // e.g., "SIGINT"
  }
}</code></pre>
<pre data-lang="javascript"><code>@Injectable()
class UsersService {
  onApplicationShutdown(signal) {
    console.log(signal); // e.g., "SIGINT"
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Calling <code>app.close()</code>은 Node.js 프로세스를 종결하지 않습니다. 종료 시퀀스만 실행(<code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code>, <code>onApplicationShutdown()</code> 후크, 아래 서버 종료). 활동 간격이 있는 경우, 긴 실행 배경 작업, 그리고 그래서, 프로세스는 자체에 종료하지 않습니다.</p>
</blockquote>
`,
  en: `<p>A Nest application, as well as every application element, has a lifecycle managed by Nest. Nest provides <strong>lifecycle hooks</strong> that give you visibility into key lifecycle events and let you act (run registered code on your modules, providers, or controllers) when they occur.</p>
<h2 id="lifecycle-sequence">Lifecycle sequence</h2>
<p>The following diagram depicts the sequence of key application lifecycle events, from the time the application is bootstrapped until the Node.js process exits. The overall lifecycle divides into three phases: <strong>initializing</strong>, <strong>running</strong>, and <strong>terminating</strong>. With this lifecycle in mind, you can plan for the appropriate initialization of modules and services, manage active connections, and gracefully shut down your application when it receives a termination signal.</p>
<figure><img alt="Lifecycle events" class="illustrative-image" loading="lazy" src="assets/lifecycle-events.png"/></figure>
<h2 id="lifecycle-events">Lifecycle events</h2>
<p>Lifecycle events happen during application bootstrapping and shutdown. Nest calls registered lifecycle hook methods on modules, providers, and controllers at each of the following lifecycle events (<strong>shutdown hooks</strong> must be enabled first, as described in <a href="#/fundamentals/lifecycle-events#application-shutdown">Application shutdown</a>). As shown in the diagram above, Nest also calls the appropriate underlying methods to begin and stop listening for connections.</p>
<p>In the following table, <code>onModuleInit()</code> and <code>onApplicationBootstrap()</code> are triggered only when the application is initialized: when you call <code>app.init()</code> or <code>app.listen()</code> explicitly, or when you create a standalone application with <code>NestFactory.createApplicationContext()</code>, which initializes it for you.</p>
<p>The <code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code>, and <code>onApplicationShutdown()</code> hooks are triggered only when you call <code>app.close()</code> explicitly, or when the process receives a system signal (such as <code>SIGTERM</code>) and you have called <code>enableShutdownHooks()</code> at application bootstrap (see <a href="#/fundamentals/lifecycle-events#application-shutdown">Application shutdown</a> below).</p>
<table>
<thead>
<tr>
<th>Lifecycle hook method</th>
<th>Lifecycle event triggering the hook method call</th>
</tr>
</thead>
<tbody><tr>
<td><code>onModuleInit()</code></td>
<td>Called once the host module's dependencies have been resolved.</td>
</tr>
<tr>
<td><code>onApplicationBootstrap()</code></td>
<td>Called once all modules have been initialized, but before listening for connections.</td>
</tr>
<tr>
<td><code>onModuleDestroy()</code>*</td>
<td>Called after a termination signal (e.g., <code>SIGTERM</code>) has been received.</td>
</tr>
<tr>
<td><code>beforeApplicationShutdown()</code>*</td>
<td>Called after all <code>onModuleDestroy()</code> handlers have completed (Promises resolved or rejected);<br/>once complete (Promises resolved or rejected), all existing connections will be closed (<code>app.close()</code> called).</td>
</tr>
<tr>
<td><code>onApplicationShutdown()</code>*</td>
<td>Called after connections close, as the last step of <code>app.close()</code>.</td>
</tr>
</tbody></table>
<p>* For these events, if you're not calling <code>app.close()</code> explicitly, you must opt in to make them work with system signals such as <code>SIGTERM</code>. See <a href="#/fundamentals/lifecycle-events#application-shutdown">Application shutdown</a> below.</p>
<blockquote>
<p><strong>Hint</strong> A microservice transporter with the <code>gracefulShutdown</code> option (see <a href="#/microservices/basics#getting-started">TCP</a>, <a href="#/microservices/redis#options">Redis</a>, <a href="#/microservices/nats#options">NATS</a>, <a href="#/microservices/mqtt#options">MQTT</a>, <a href="#/microservices/rabbitmq#options">RabbitMQ</a>, and <a href="#/microservices/grpc#options">gRPC</a>) lets the requests and events being handled finish before <code>onApplicationShutdown()</code> is called.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> The lifecycle hooks listed above are not triggered for <strong>request-scoped</strong> classes. Request-scoped classes are not tied to the application lifecycle, and their lifespan is unpredictable. They are created exclusively for each request and garbage-collected after the response is sent.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Nest calls <code>onModuleInit()</code> and <code>onApplicationBootstrap()</code> module by module, ordered by each module's distance from the root module in the import graph: the most deeply imported modules (and global modules) go first, and the root module goes last. Each module's hooks are awaited before Nest moves on to the next module. The shutdown hooks run in the reverse order.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>Each lifecycle hook is represented by an interface. Interfaces are technically optional because they do not exist after TypeScript compilation. Nonetheless, it's good practice to use them to benefit from strong typing and editor tooling. To register a lifecycle hook, implement the appropriate interface. For example, to register a method to be called during module initialization on a particular class (e.g., a controller, provider, or module), implement the <code>OnModuleInit</code> interface by supplying an <code>onModuleInit()</code> method:</p>
<pre data-lang="typescript"><code>import { Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class UsersService implements OnModuleInit {
  onModuleInit() {
    console.log(\`The module has been initialized.\`);
  }
}</code></pre>
<pre data-lang="javascript"><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  onModuleInit() {
    console.log(\`The module has been initialized.\`);
  }
}</code></pre>
<h2 id="asynchronous-initialization">Asynchronous initialization</h2>
<p>Both the <code>OnModuleInit</code> and <code>OnApplicationBootstrap</code> hooks let you defer the application initialization process. Return a <code>Promise</code>, or mark the method as <code>async</code> and <code>await</code> the completion of an asynchronous operation in the method body.</p>
<pre data-lang="typescript"><code>async onModuleInit(): Promise&lt;void&gt; {
  await this.fetch();
}</code></pre>
<pre data-lang="javascript"><code>async onModuleInit() {
  await this.fetch();
}</code></pre>
<h2 id="application-shutdown">Application shutdown</h2>
<p>The <code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code>, and <code>onApplicationShutdown()</code> hooks are called in the terminating phase, in response to an explicit call to <code>app.close()</code> or, if you opted in, upon receipt of system signals such as <code>SIGTERM</code>. This feature is often used with <a href="https://kubernetes.io/">Kubernetes</a> to manage container lifecycles, with <a href="https://www.heroku.com/">Heroku</a> dynos, and with similar services.</p>
<p>Shutdown hook listeners consume system resources, so they are disabled by default. To use shutdown hooks, you <strong>must enable listeners</strong> by calling <code>enableShutdownHooks()</code>:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Starts listening for shutdown hooks
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<blockquote>
<p><strong>Warning</strong> Due to inherent platform limitations, NestJS has limited support for application shutdown hooks on Windows. You can expect <code>SIGINT</code> to work, as well as <code>SIGBREAK</code> and, to some extent, <code>SIGHUP</code>. However, <code>SIGTERM</code> never works on Windows, because killing a process in the Task Manager is unconditional (there is no way for an application to detect or prevent it). To learn more about how <code>SIGINT</code>, <code>SIGBREAK</code>, and other signals are handled on Windows, see the <a href="https://docs.libuv.org/en/v1.x/signal.html">libuv signal handling documentation</a> and the Node.js documentation on <a href="https://nodejs.org/api/process.html#process_signal_events">signal events</a>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>enableShutdownHooks()</code> consumes memory by starting listeners. When you run multiple Nest apps in a single Node.js process (e.g., during parallel test runs), Node.js may warn about too many listeners. For this reason, shutdown hooks are not enabled by default. Keep this in mind when running multiple instances in a single Node.js process.</p>
</blockquote>
<p>When the application receives a termination signal, it calls any registered <code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code>, and <code>onApplicationShutdown()</code> methods, in that order. <code>beforeApplicationShutdown()</code> and <code>onApplicationShutdown()</code> receive the corresponding signal as their first parameter (<code>onModuleDestroy()</code> takes no arguments). If a registered method returns a promise, Nest doesn't continue the sequence until the promise is resolved or rejected.</p>
<pre data-lang="typescript"><code>@Injectable()
class UsersService implements OnApplicationShutdown {
  onApplicationShutdown(signal: string) {
    console.log(signal); // e.g., "SIGINT"
  }
}</code></pre>
<pre data-lang="javascript"><code>@Injectable()
class UsersService {
  onApplicationShutdown(signal) {
    console.log(signal); // e.g., "SIGINT"
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Calling <code>app.close()</code> doesn't terminate the Node.js process. It only runs the shutdown sequence (the <code>onModuleDestroy()</code>, <code>beforeApplicationShutdown()</code>, and <code>onApplicationShutdown()</code> hooks, plus closing the underlying server). If there are active intervals, long-running background tasks, and so on, the process won't exit on its own.</p>
</blockquote>
`
})
