registerDocument("/faq/hybrid-application", {
  ko: `<p>하이브리드 애플리케이션은 두 개 이상의 다른 소스에서 요청을 듣습니다. microservice 청취기를 가진 HTTP 서버를 결합하거나, 몇몇 다른 microservice 청취자를 결합할 수 있습니다. <code>createMicroservice()</code> 방법은 여러 서버를 지원하지 않습니다. 그래서이 경우 각 마이크로서비스를 수동으로 만들고 시작할 수 있습니다. 이를 위해서는 <code>INestMicroservice</code> 인스턴스를 <code>connectMicroservice()</code> 메소드로 <code>INestApplication</code> 인스턴스에 연결하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
const microservice = app.connectMicroservice&lt;MicroserviceOptions&gt;({
  transport: Transport.TCP,
});

await app.startAllMicroservices();
await app.listen(3001);</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>app.listen(port)</code> 메소드는 지정된 포트에서 HTTP 서버를 시작합니다. 애플리케이션이 HTTP 요청을 처리하지 않으면 <code>app.init()</code> 메소드를 대신 사용하십시오.</p>
</blockquote>
<blockquote>
<p>주의 이 전화의 순서. <code>await app.startAllMicroservices()</code>과 함께 먼저 (위로), microservices는 응용의 수명주기 후크 (<code>onModuleInit</code> 및 <code>onApplicationBootstrap</code>와 같은)의 수명주기 후베이지를 구성하기 시작합니다. <code>app.listen()</code> (또는 <code>app.init()</code>)를 <code>startAllMicroservices()</code> 이전에 호출하면 핸들러가 모든 모듈이 완전히 초기화 될 때까지 메시지를받지 못하면됩니다.</p>
</blockquote>
<p>여러 마이크로서비스 인스턴스를 연결하려면, <code>connectMicroservice()</code>을 각 마이크로서비스에 한 번 호출합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
// microservice #1
const microserviceTcp = app.connectMicroservice&lt;MicroserviceOptions&gt;({
  transport: Transport.TCP,
  options: {
    port: 3002,
  },
});
// microservice #2
const microserviceRedis = app.connectMicroservice&lt;MicroserviceOptions&gt;({
  transport: Transport.REDIS,
  options: {
    host: 'localhost',
    port: 6379,
  },
});

await app.startAllMicroservices();
await app.listen(3001);</code></pre>
<p>여러 마이크로서비스와 하이브리드 응용 분야에서 <code>@MessagePattern()</code>을 단일 운송 전략 (예를 들어, NATS)에 바인딩하여 운송을 식별하는 두 번째 인수를 통과 할 수 있습니다. 내장 전략을 위해, 이것은 <code>Transport</code> enum의 가치입니다; 사용자 정의 운송업자, 그것은 서버 클래스의 <code>transportId</code> 기호입니다. <a href="#/microservices/custom-transport">↗ custom transporter</a></p>
<pre data-lang="typescript"><code>@MessagePattern('time.us.*', Transport.NATS)
getDate(@Payload() data: number[], @Ctx() context: NatsContext) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}
@MessagePattern({ cmd: 'time.us' }, Transport.TCP)
getTCPDate(@Payload() data: number[]) {
  return new Date().toLocaleTimeString(...);
}
@MessagePattern('topic.time.us', XYZServer.Transport) // XYZServer is a custom transporter
getXYZDate(@Payload() data: number[]) {
  return new Date().toLocaleTimeString(...);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('time.us.*', Transport.NATS)
getDate(data, context) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}
@Bind(Payload(), Ctx())
@MessagePattern({ cmd: 'time.us' }, Transport.TCP)
getTCPDate(data, context) {
  return new Date().toLocaleTimeString(...);
}

@Bind(Payload())
@MessagePattern('topic.time.us', XYZServer.Transport)
getXYZDate(data) {
  return new Date().toLocaleTimeString(...);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code>, <code>Transport</code> 및 <code>NatsContext</code>는 <code>@nestjs/microservices</code>에서 가져오기됩니다. <code>XYZServer.Transport</code>는 사용자 정의 운송업자에 의해 노출 <code>transportId</code> 기호에 대해 의미합니다.</p>
</blockquote>
<h2 id="sharing-configuration">Sharing 구성</h2>
<p>기본적으로 연결된 마이크로서비스는 글로벌 파이프, 인터셉터, 가드, 필터를 메인(HTTP 기반) 애플리케이션에 적용하지 않습니다. <code>useGlobal*()</code> 방법 및 <code>APP_PIPE</code>, <code>APP_INTERCEPTOR</code>, <code>APP_GUARD</code> 및 <code>APP_FILTER</code> 토큰을 제공하는 업체로 등록 된 사용자에게 모두 적용됩니다. 이 구성을 상속하려면 <code>connectMicroservice()</code>의 두 번째 인수로 전달되는 옵션 객체의 <code>inheritAppConfig</code> 속성을 설정하십시오.</p>
<pre data-lang="typescript"><code>const microservice = app.connectMicroservice&lt;MicroserviceOptions&gt;(
  {
    transport: Transport.TCP,
  },
  { inheritAppConfig: true },
);</code></pre>
<blockquote>
<p><strong>Hint</strong> By default, 연결된 마이크로서비스는 <code>connectMicroservice()</code>이 호출되는 즉시 메시지 핸들러를 등록합니다. <code>inheritAppConfig</code>를 사용할 때 <code>app.useGlobalPipes()</code>, <code>app.useGlobalGuards()</code>, <code>connectMicroservice()</code> 이전의 다른 <code>useGlobal*()</code> 메소드를 호출하거나 <a href="#/faq/hybrid-application#deferring-initialization">deferInitialization</a>을 통과하십시오. 다른 사람들은 그 이상의 장점을 가지고 등록을 받지 않고 마이크로서비스의 핸들러에 적용되지 않습니다.</p>
</blockquote>
<h2 id="deferring-initialization">초기화에 대한 설명입니다.</h2>
<p>글로벌 리서버 또는 전복 후크를 연결 Microservice()로 리턴한 <code>INestMicroservice</code> 인스턴스에 등록하려면 deferInitialization을 통과하십시오. <code>connectMicroservice()</code> 중 Listener 등록을 건너 뛰고 <code>app.startAllMicroservices()</code> 또는 <code>microservice.listen()</code>로 호출할 때 실행합니다. <a href="#/microservices/pre-request-hooks">↗ pre-request hooks</a></p>
<pre data-lang="typescript"><code>const microservice = app.connectMicroservice&lt;MicroserviceOptions&gt;(
  {
    transport: Transport.TCP,
  },
  { deferInitialization: true },
);

microservice.useGlobalPipes(new ValidationPipe());
await app.startAllMicroservices();</code></pre>
<p><code>deferInitialization: true</code>없이 <code>useGlobalPipes()</code>, <code>useGlobalGuards()</code>, <code>useGlobalInterceptors()</code>, <code>useGlobalFilters()</code> 또는 <code>registerPreRequestHook()</code>을 반환 마이크로서비스 로그에, 그리고 더 나은 또는 후크는 마이크로서비스의 핸들러에 적용되지 않습니다.</p>
<p><code>connectMicroservice()</code> 및 <code>startAllMicroservices()</code> 이전에 <code>app</code>의 글로벌 강화를 등록하면 <code>deferInitialization: true</code>과 <code>inheritAppConfig: true</code>을 결합할 수 있습니다.</p>
<h2 id="shutdown">Shutdown</h2>
<p>NestJS v12.7부터, <code>app.close()</code>은 HTTP 서버가 대기하지 않고 HTTP 서버가 열린 요청을 완료하지 않고 동시에 연결된 마이크로서비스를 닫습니다. 여전히 실행되고 애플리케이션의 자신의 마이크로서비스 중 하나에 메시지를 보낼 요청은 더 이상 응답을 얻을 수 없습니다. 개방형 HTTP 연결도 바로 닫아 <a href="#/faq/keep-alive-connections">forceCloseConnections</a>를 설정한다.</p>
`,
  en: `<p>A hybrid application listens for requests from two or more different sources. It can combine an HTTP server with a microservice listener, or combine several different microservice listeners. The <code>createMicroservice()</code> method doesn't support multiple servers, so in this case you create and start each microservice manually. To do this, connect <code>INestMicroservice</code> instances to the <code>INestApplication</code> instance with the <code>connectMicroservice()</code> method.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
const microservice = app.connectMicroservice&lt;MicroserviceOptions&gt;({
  transport: Transport.TCP,
});

await app.startAllMicroservices();
await app.listen(3001);</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>app.listen(port)</code> method starts an HTTP server on the specified port. If your application doesn't handle HTTP requests, use the <code>app.init()</code> method instead.</p>
</blockquote>
<blockquote>
<p><strong>Notice</strong> The order of these calls matters. With <code>await app.startAllMicroservices()</code> first (as above), the microservices begin consuming messages <strong>before</strong> the application's lifecycle hooks (such as <code>onModuleInit</code> and <code>onApplicationBootstrap</code>) have completed. Call <code>app.listen()</code> (or <code>app.init()</code>) before <code>startAllMicroservices()</code> if your handlers must not receive messages until every module has fully initialized.</p>
</blockquote>
<p>To connect multiple microservice instances, call <code>connectMicroservice()</code> once for each microservice:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
// microservice #1
const microserviceTcp = app.connectMicroservice&lt;MicroserviceOptions&gt;({
  transport: Transport.TCP,
  options: {
    port: 3002,
  },
});
// microservice #2
const microserviceRedis = app.connectMicroservice&lt;MicroserviceOptions&gt;({
  transport: Transport.REDIS,
  options: {
    host: 'localhost',
    port: 6379,
  },
});

await app.startAllMicroservices();
await app.listen(3001);</code></pre>
<p>In a hybrid application with multiple microservices, you can bind <code>@MessagePattern()</code> to a single transport strategy (for example, NATS) by passing a second argument that identifies the transport. For the built-in strategies, this is a value of the <code>Transport</code> enum; for a <a href="#/microservices/custom-transport">custom transporter</a>, it is the <code>transportId</code> symbol of its server class.</p>
<pre data-lang="typescript"><code>@MessagePattern('time.us.*', Transport.NATS)
getDate(@Payload() data: number[], @Ctx() context: NatsContext) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}
@MessagePattern({ cmd: 'time.us' }, Transport.TCP)
getTCPDate(@Payload() data: number[]) {
  return new Date().toLocaleTimeString(...);
}
@MessagePattern('topic.time.us', XYZServer.Transport) // XYZServer is a custom transporter
getXYZDate(@Payload() data: number[]) {
  return new Date().toLocaleTimeString(...);
}</code></pre>
<pre data-lang="javascript"><code>@Bind(Payload(), Ctx())
@MessagePattern('time.us.*', Transport.NATS)
getDate(data, context) {
  console.log(\`Subject: \${context.getSubject()}\`); // e.g. "time.us.east"
  return new Date().toLocaleTimeString(...);
}
@Bind(Payload(), Ctx())
@MessagePattern({ cmd: 'time.us' }, Transport.TCP)
getTCPDate(data, context) {
  return new Date().toLocaleTimeString(...);
}

@Bind(Payload())
@MessagePattern('topic.time.us', XYZServer.Transport)
getXYZDate(data) {
  return new Date().toLocaleTimeString(...);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Payload()</code>, <code>@Ctx()</code>, <code>Transport</code> and <code>NatsContext</code> are imported from <code>@nestjs/microservices</code>. <code>XYZServer.Transport</code> here stands for the <code>transportId</code> symbol exposed by the custom transporter.</p>
</blockquote>
<h2 id="sharing-configuration">Sharing configuration</h2>
<p>By default, connected microservices don't inherit the global pipes, interceptors, guards, and filters configured for the main (HTTP-based) application. This applies both to enhancers registered with the <code>useGlobal*()</code> methods and to those registered as providers with the <code>APP_PIPE</code>, <code>APP_INTERCEPTOR</code>, <code>APP_GUARD</code>, and <code>APP_FILTER</code> tokens.
To inherit this configuration, set the <code>inheritAppConfig</code> property in the options object passed as the second argument of <code>connectMicroservice()</code>:</p>
<pre data-lang="typescript"><code>const microservice = app.connectMicroservice&lt;MicroserviceOptions&gt;(
  {
    transport: Transport.TCP,
  },
  { inheritAppConfig: true },
);</code></pre>
<blockquote>
<p><strong>Hint</strong> By default, a connected microservice registers its message handlers as soon as <code>connectMicroservice()</code> is called. When you use <code>inheritAppConfig</code>, call <code>app.useGlobalPipes()</code>, <code>app.useGlobalGuards()</code>, and the other <code>useGlobal*()</code> methods <strong>before</strong> <code>connectMicroservice()</code>, or pass <a href="#/faq/hybrid-application#deferring-initialization"><code>deferInitialization</code></a>. Otherwise the enhancers they register won't apply to the microservice's handlers.</p>
</blockquote>
<h2 id="deferring-initialization">Deferring initialization</h2>
<p>To register global enhancers or <a href="#/microservices/pre-request-hooks">pre-request hooks</a> directly on the <code>INestMicroservice</code> instance returned by <code>connectMicroservice()</code>, pass <code>deferInitialization: true</code> in its second argument. Nest then skips listener registration during <code>connectMicroservice()</code> and runs it when you call <code>app.startAllMicroservices()</code> (or <code>microservice.listen()</code>):</p>
<pre data-lang="typescript"><code>const microservice = app.connectMicroservice&lt;MicroserviceOptions&gt;(
  {
    transport: Transport.TCP,
  },
  { deferInitialization: true },
);

microservice.useGlobalPipes(new ValidationPipe());
await app.startAllMicroservices();</code></pre>
<p>Without <code>deferInitialization: true</code>, calling <code>useGlobalPipes()</code>, <code>useGlobalGuards()</code>, <code>useGlobalInterceptors()</code>, <code>useGlobalFilters()</code>, or <code>registerPreRequestHook()</code> on the returned microservice logs a warning, and the enhancers or hooks won't apply to the microservice's handlers.</p>
<p>You can also combine <code>deferInitialization: true</code> with <code>inheritAppConfig: true</code> if you register global enhancers on <code>app</code> after <code>connectMicroservice()</code> and before <code>startAllMicroservices()</code>.</p>
<h2 id="shutdown">Shutdown</h2>
<p>Starting with NestJS v12.7, <code>app.close()</code> closes the connected microservices at the same time as the HTTP server, without waiting for the HTTP server to finish its open requests. A request that is still running and sends a message to one of the application's own microservices no longer gets a reply. To close open HTTP connections right away as well, set <a href="#/faq/keep-alive-connections"><code>forceCloseConnections</code></a>.</p>
`
})
