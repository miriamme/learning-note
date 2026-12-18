registerDocument("/websockets/gateways", {
  ko: `<p>대부분의 개념은 의존성 주입, 장식, 예외 필터, 파이프, 가드 및 interceptors와 같은이 문서에서 다른 곳에서 논의, 게이트웨이와 동일하게 적용. 가능한 경우, Nest 추상 구현 세부 사항이 동일한 구성 요소가 HTTP 기반 플랫폼, WebSockets 및 microservices를 통해 실행할 수 있도록 합니다. 이 섹션은 WebSockets에 특이한 Nest의 측면을 다룹니다.</p>
<blockquote>
<p>정통 소켓, 객실 및 메시지 내역을 가진 완전한 채팅 백엔드를 위해, Node.js에서 실시간 채팅 백엔드 빌드를 따르십시오. <a href="#/tutorials/realtime-chat">↗ Build a real-time chat backend in Node.js</a></p>
</blockquote>
<p>Nest에서 게이트웨이는 <code>@WebSocketGateway()</code> 데코레이터로 분류됩니다. Gateways는 플랫폼에 적합한 제품입니다. WebSockets 라이브러리를 한 번에 사용하므로 어댑터가 존재합니다. Nest는 두 개의 WebSocket 플랫폼을 상자에 지원합니다. <a href="https://github.com/socketio/socket.io">socket.io</a> 및 <a href="https://github.com/websockets/ws">ws</a>. 당신의 요구에 맞는 것을 선택하는 것. 어댑터 가이드를 따라 자신의 어댑터를 만들 수도 있습니다. <a href="#/websockets/adapter">↗ adapters guide</a></p>
<figure><img alt="Gateways" class="illustrative-image" loading="lazy" src="assets/Gateways_1.png"/></figure>
<blockquote>
<p><strong>Hint</strong> Gateways는 <a href="#/providers">프로바이더</a>입니다: 그들은 클래스 생성기를 통해 의존성을 주입할 수 있으며, 다른 클래스 (프로바이더 및 컨트롤러)는 그들을 주입 할 수 있습니다.</p>
</blockquote>
<h2 id="installation">설치</h2>
<p>WebSockets 기반 애플리케이션을 구축하려면 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/websockets @nestjs/platform-socket.io</code></pre>
<pre data-lang="javascript"><code>$ npm i --save @nestjs/websockets @nestjs/platform-socket.io</code></pre>
<h2 id="overview">개요</h2>
<p>기본적으로 각 게이트웨이는 HTTP 서버와 동일한 포트에 들어갑니다. 다른 포트를 사용하려면, 데코레이터에 첫 번째 인수로 전달, 예를 들어, <code>@WebSocketGateway(80)</code>, <code>80</code>가 선택한 포트 번호입니다. 게이트웨이에 의해 사용되는 네임스페이스를 설정할 수 있습니다. <a href="https://socket.io/docs/v4/namespaces/">↗ namespace</a></p>
<pre data-lang="typescript"><code>@WebSocketGateway(80, { namespace: 'events' })</code></pre>
<blockquote>
<p>경고 게이트웨이는 기존 모듈의 프로바이더 배열에 참조 될 때까지 즉시 처리되지 않습니다.</p>
</blockquote>
<p><code>@WebSocketGateway()</code>의 두 번째 인수는 소켓 서버 생성기에 지원된 서버 옵션을 전달합니다. 사용자 지정 포트가 필요하지 않은 경우, 옵션 객체를 유일한 인수로 전달합니다. <a href="https://socket.io/docs/v4/server-options/">↗ server option</a></p>
<pre data-lang="typescript"><code>@WebSocketGateway(81, { transports: ['websocket'] })</code></pre>
<p>이 게이트웨이는 이제 듣는 것이지만, 수신된 메시지에 아직 구독하지 않습니다. <code>events</code> 메시지에 가입하고 동일한 데이터로 클라이언트에 응답하는 핸들러를 만들 수 있습니다.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(@MessageBody() data: string): string {
  return data;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody())
@SubscribeMessage('events')
handleEvent(data) {
  return data;
}</code></pre>
<blockquote>
<p><code>@SubscribeMessage()</code> 및 <code>@MessageBody()</code> 데코레이터는 <code>@nestjs/websockets</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>게이트웨이가 생성되면 모듈에 등록하십시오.</p>
<pre data-lang='typescript title="events.module.ts"'><code>import { Module } from '@nestjs/common';
import { EventsGateway } from './events.gateway.js';

@Module({
  providers: [EventsGateway]
})
export class EventsModule {}</code></pre>
<p><code>@MessageBody()</code>의 데코레이터에 속성 키를 전달하여 수신 메시지 몸에서 속성을 추출 할 수 있습니다.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(@MessageBody('id') id: number): number {
  // id === messageBody.id
  return id;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody('id'))
@SubscribeMessage('events')
handleEvent(id) {
  // id === messageBody.id
  return id;
}</code></pre>
<p>당신은 decorators를 사용하지 않는 경우, 다음 코드는 기능적으로 동일:</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(client: Socket, data: string): string {
  return data;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@SubscribeMessage('events')
handleEvent(client, data) {
  return data;
}</code></pre>
<p>위의 예에서 <code>handleEvent()</code> 방법은 두 개의 인수가 걸립니다. 첫번째는 플랫폼 별 <code>socket</code> 인스턴스이며, 두번째는 클라이언트로부터 수신된 데이터입니다. 이 접근법은 권장되지 않습니다. 각 단위 테스트에서 <code>socket</code> 인스턴스를 모방해야 합니다. <a href="https://socket.io/docs/v4/server-api/#socket">↗ socket instance</a></p>
<p><code>events</code> 메시지가 수신되면 핸들러는 네트워크에 전송 된 동일한 데이터와 acknowledgment를 보냅니다. 라이브러리별 API, e.g., <code>client.emit()</code> 메소드를 사용하여 메시지를 방출할 수 있습니다. 연결된 소켓 인스턴스에 액세스하려면 <code>@ConnectedSocket()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(
  @MessageBody() data: string,
  @ConnectedSocket() client: Socket,
): string {
  return data;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody(), ConnectedSocket())
@SubscribeMessage('events')
handleEvent(data, client) {
  return data;
}</code></pre>
<blockquote>
<p><code>@ConnectedSocket()</code> 데코레이터는 <code>@nestjs/websockets</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>그러나, 소켓 바이패스 인터셉터를 통해 직접 방출되는 메시지는 핸들러의 <code>return</code> 값을 볼 수 있습니다. 클라이언트에 응답하지 않으려면 <code>return</code> 문 (또는 <code>return</code> <code>null</code> 또는 <code>undefined</code>)을 omit. <code>false</code> 또는 <code>0</code>와 같은 다른 falsy 값은 여전히 응답으로 전송됩니다.</p>
<p>클라이언트가 다음과 같이 메시지를 방출하면 <code>handleEvent()</code> 메소드가 실행됩니다.</p>
<pre data-lang="typescript"><code>socket.emit('events', { name: 'Nest' });</code></pre>
<p>위의 핸들러에 의해 전송된 응답을 수신하려면 클라이언트는 해당 acknowledgment 콜백을 첨부해야 합니다.</p>
<pre data-lang="typescript"><code>socket.emit('events', { name: 'Nest' }, (data) =&gt; console.log(data));</code></pre>
<p>메시지 핸들러에서 값을 반환하면 acknowledgment를 보내지만 고급 시나리오는 종종 acknowledGment 콜백을 통해 직접 제어를 요구합니다.</p>
<p><code>@Ack()</code> 매개 변수 데코레이터는 <code>ack</code> 콜백 기능을 메시지 핸들러로 직접 주입합니다. 당신이 그것을 사용할 때, Nest는 반환 값에 따라 <code>ack</code>nowledgment를 보내지 않습니다, 그래서 당신은 <code>ack()</code> 자신을 호출해야 합니다. 꾸러미가 없다면, 콜백은 메소드의 세 번째 인수로 전달됩니다.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(
  @MessageBody() data: string,
  @Ack() ack: (response: { status: string; data: string }) =&gt; void,
) {
  ack({ status: 'received', data });
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody(), Ack())
@SubscribeMessage('events')
handleEvent(data, ack) {
  ack({ status: 'received', data });
}</code></pre>
<h2 id="multiple-responses">여러 응답</h2>
<p>acknowledgment는 한 번만 파견되고, WebSocket 구현은 그것을 지원하지 않습니다. 이러한 제한을 통해, 두 가지 속성을 가진 객체를 반환: <code>event</code>, 방출 된 <code>event</code>의 이름, <code>data</code>, 클라이언트에 전달하는 페이로드.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(@MessageBody() data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody())
@SubscribeMessage('events')
handleEvent(data) {
  const event = 'events';
  return { event, data };
}</code></pre>
<blockquote>
<p><code>WsResponse</code> 인터페이스는 <code>@nestjs/websockets</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<blockquote>
<p><code>data</code> 필드가 <code>ClassSerializerInterceptor</code>에 의존한다면, <code>WsResponse</code>를 구현하는 클래스 인스턴스를 반환하므로, 인터셉터가 일반 JavaScript 객체 응답을 무시합니다.</p>
</blockquote>
<p>수신 응답(s)를 수신하려면 클라이언트는 다른 이벤트 청취자를 추가해야 합니다.</p>
<pre data-lang="typescript"><code>socket.on('events', (data) =&gt; console.log(data));</code></pre>
<h2 id="asynchronous-responses">Asynchronous 응답</h2>
<p>메시지 핸들러는 비동기 또는 비동기적으로 반응할 수 있으므로 <code>async</code> 방법은 지원됩니다. 메시지 핸들러는 <code>Observable</code>를 반환 할 수 있습니다. 즉, 각 방출 값이 스트림이 완료 될 때까지 클라이언트로 전송됩니다.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
onEvent(@MessageBody() data: unknown): Observable&lt;WsResponse&lt;number&gt;&gt; {
  const event = 'events';
  const response = [1, 2, 3];

  return from(response).pipe(
    map(data =&gt; ({ event, data })),
  );
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody())
@SubscribeMessage('events')
onEvent(data) {
  const event = 'events';
  const response = [1, 2, 3];

  return from(response).pipe(
    map(data =&gt; ({ event, data })),
  );
}</code></pre>
<p>위의 예에서, 메시지 핸들러는 3 번에 응답합니다 (각 항목의 배열에 대해).</p>
<h2 id="lifecycle-hooks">Lifecycle Hooks</h2>
<p>Gateways는 세 개의 라이프 사이클 후크를 지원합니다. 각각은 다음과 같은 테이블에 설명 된 대응 인터페이스가 있습니다.</p>
<table>
<tr>
<td>
<code>OnGatewayInit</code>
</td>
<td>라이브러리별 서버 인스턴스를 인수로 수신하는 <code>afterInit()</code> 메소드를 요구합니다.</td>
</tr>
<tr>
<td>
<code>OnGatewayConnection</code>
</td>
<td>라이브러리 별 클라이언트 소켓 인스턴스를 첫 번째 인수로 수신하는 <code>handleConnection()</code> 메소드를 요구합니다.</td>
</tr>
<tr>
<td>
<code>OnGatewayDisconnect</code>
</td>
<td>라이브러리 별 클라이언트 소켓 인스턴스를 첫 번째 인수로 수신하는 <code>handleDisconnect()</code> 메소드를 요구합니다.</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> 각 lifecycle 공용영역은 <code>@nestjs/websockets</code> 포장에서 드러납니다.</p>
</blockquote>
<blockquote>
<p>경고 Nest는 클라이언트의 메시지를 처리하기 전에 async <code>handleConnection()</code>를 완료하기 위해 기다릴 수 없습니다, 그래서 후크는 게이트가 아닙니다 : 클라이언트를 분리하기 전에 도착 메시지는 여전히 처리됩니다. 각 메시지를 확인하려면, 메시지를 묶어 <a href="#/websockets/guards">가드</a>를 바인딩합니다. 클라이언트를 거부하기 위해 메시지의 모든 처리, 대신 연결 레벨 미들웨어를 사용: <code>afterInit()</code>의 <code>server.use()</code>, 또는 <code>WsAdapter</code>, <code>verifyClient</code> 기능 <code>@WebSocketGateway()</code> 옵션.</p>
</blockquote>
<blockquote>
<p>경고 Nest는 여전히 실행되는 동안 async <code>afterInit()</code>를 기다릴 수 없습니다. 동시에 연결 체크를 등록하고 <code>onModuleInit()</code>에 필요한 모든 비동기 설정이 필요하며, Nest는 클라이언트를 수용하기 전에 기다립니다. 요청시경 또는 일시적인 게이트웨이의 경우 <code>afterInit()</code>은 어떤 인스턴스가 존재하기 전에 실행되므로 <code>server</code> 인수를 사용할 수 있습니다. 게이트웨이의 필드 및 주입된 프로바이더는 <code>undefined</code>입니다.</p>
</blockquote>
<h2 id="server-and-namespace">Server 및 Namespace</h2>
<p>Occasionally, 당신은 기본, 플랫폼 별 서버 인스턴스에 직접 액세스 할 수 있습니다. Nest는 <code>afterInit()</code> 방법 (<code>OnGatewayInit</code> 인터페이스)에 인수로 전달합니다. 또는 <code>@WebSocketServer()</code> 데코레이터를 사용합니다.</p>
<pre data-lang="typescript"><code>@WebSocketServer()
server: Server;</code></pre>
<p>해당 네임스페이스를 검색할 수도 있습니다:</p>
<pre data-lang="typescript"><code>@WebSocketGateway({ namespace: 'my-namespace' })
export class EventsGateway {
  @WebSocketServer()
  namespace: Namespace;
}</code></pre>
<p><code>@WebSocketServer()</code> 데코레이터는 <code>@WebSocketGateway()</code> 데코레이터 저장 된 메타 데이터에 따라 서버 인스턴스를 삽입합니다. <code>@WebSocketGateway()</code>에 <code>namespace</code> 옵션을 전달하면 <code>@WebSocketServer()</code>는 <code>Server</code> 인스턴스 대신 <code>Namespace</code> 인스턴스를 주입합니다.</p>
<blockquote>
<p><code>@WebSocketServer()</code> 데코레이터는 <code>@nestjs/websockets</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>Nest는 서버 인스턴스를 한 번에 사용할 준비가 되어 있습니다.</p>
<h2 id="request-scoped-gateways">Request-scoped Gateways</h2>
<p>NestJS v12로 시작, 게이트웨이 지원 요청-경쟁 프로바이더. Nest는 연결된 소켓 당 모든 요청시의 의존성을 생성합니다. 즉, 연결이 긴 것이므로, 안전하게 연결 상태를 유지할 수 있습니다. <a href="#/fundamentals/injection-scopes">↗ request-scoped</a></p>
<p><code>REQUEST</code> 토큰과 소켓 자체를 주입하면 HTTP 요청을 요청시 지정한 HTTP 프로바이더로 주입하는 것과 같은 방법:</p>
<pre data-lang='typescript title="connection-state.service.ts"'><code>import { Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Socket } from 'socket.io';

@Injectable({ scope: Scope.REQUEST })
export class ConnectionStateService {
  private sequence = 0;

  constructor(@Inject(REQUEST) private readonly client: Socket) {}

  next() {
    return { clientId: this.client.id, sequence: ++this.sequence };
  }
}</code></pre>
<p>Gateway는 다른 프로바이더와 같이 그것을 주입합니다:</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@WebSocketGateway()
export class EventsGateway {
  constructor(private readonly connectionState: ConnectionStateService) {}

  handleConnection(client: Socket) {
    client.emit('connected', this.connectionState.next());
  }

  @SubscribeMessage('state')
  onState() {
    return { event: 'state', data: this.connectionState.next() };
  }
}</code></pre>
<p>범위는 단일 메시지보다 오히려 연결에 연결되므로 <code>sequence</code> 카운터는 소켓에 수신된 모든 메시지에 대한 증가를 초과합니다. 두 번째 클라이언트는 독립적 인 인스턴스를 가져옵니다. Nest는 소켓이 분리될 때 요청된 인스턴스를 아래로 찢습니다.</p>
<blockquote>
<p>HTTP와 같이, 요청-경우 프로바이더는 per-connection 즉석 오버헤드를 추가합니다. per-connection 상태가 필요없는 디폴트 단 하나톤 범위를 사용합니다.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>작업 예는 02 게이트웨이 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/02-gateways">↗ 02-gateways sample</a></p>
`,
  en: `<p>Most of the concepts discussed elsewhere in this documentation, such as dependency injection, decorators, exception filters, pipes, guards, and interceptors, apply equally to gateways. Wherever possible, Nest abstracts implementation details so that the same components can run across HTTP-based platforms, WebSockets, and microservices. This section covers the aspects of Nest that are specific to WebSockets.</p>
<blockquote>
<p><strong>Hint</strong> For a complete chat backend with authenticated sockets, rooms and message history, follow <a href="#/tutorials/realtime-chat">Build a real-time chat backend in Node.js</a>.</p>
</blockquote>
<p>In Nest, a gateway is a class annotated with the <code>@WebSocketGateway()</code> decorator. Gateways are platform-agnostic, so they work with any WebSockets library once an adapter exists for it. Nest supports two WebSocket platforms out of the box: <a href="https://github.com/socketio/socket.io">socket.io</a> and <a href="https://github.com/websockets/ws">ws</a>. Choose the one that best suits your needs. You can also build your own adapter by following the <a href="#/websockets/adapter">adapters guide</a>.</p>
<figure><img alt="Gateways" class="illustrative-image" loading="lazy" src="assets/Gateways_1.png"/></figure>
<blockquote>
<p><strong>Hint</strong> Gateways are <a href="#/providers">providers</a>: they can inject dependencies through the class constructor, and other classes (providers and controllers) can inject them.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>To start building WebSockets-based applications, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/websockets @nestjs/platform-socket.io</code></pre>
<pre data-lang="javascript"><code>$ npm i --save @nestjs/websockets @nestjs/platform-socket.io</code></pre>
<h2 id="overview">Overview</h2>
<p>By default, each gateway listens on the same port as the <strong>HTTP server</strong>. To use a different port, pass it as the first argument to the decorator, e.g., <code>@WebSocketGateway(80)</code>, where <code>80</code> is the chosen port number. You can also set the <a href="https://socket.io/docs/v4/namespaces/">namespace</a> used by the gateway:</p>
<pre data-lang="typescript"><code>@WebSocketGateway(80, { namespace: 'events' })</code></pre>
<blockquote>
<p><strong>Warning</strong> Gateways are not instantiated until they are referenced in the providers array of an existing module.</p>
</blockquote>
<p>The second argument of the <code>@WebSocketGateway()</code> decorator passes any supported <a href="https://socket.io/docs/v4/server-options/">server option</a> to the socket server constructor. If you don't need a custom port, pass the options object as the only argument.</p>
<pre data-lang="typescript"><code>@WebSocketGateway(81, { transports: ['websocket'] })</code></pre>
<p>The gateway is now listening, but it doesn't subscribe to any incoming messages yet. Let's create a handler that subscribes to <code>events</code> messages and responds to the client with the same data.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(@MessageBody() data: string): string {
  return data;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody())
@SubscribeMessage('events')
handleEvent(data) {
  return data;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@SubscribeMessage()</code> and <code>@MessageBody()</code> decorators are imported from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<p>Once the gateway is created, register it in a module.</p>
<pre data-lang='typescript title="events.module.ts"'><code>import { Module } from '@nestjs/common';
import { EventsGateway } from './events.gateway.js';

@Module({
  providers: [EventsGateway]
})
export class EventsModule {}</code></pre>
<p>You can also pass a property key to the <code>@MessageBody()</code> decorator to extract that property from the incoming message body:</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(@MessageBody('id') id: number): number {
  // id === messageBody.id
  return id;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody('id'))
@SubscribeMessage('events')
handleEvent(id) {
  // id === messageBody.id
  return id;
}</code></pre>
<p>If you prefer not to use decorators, the following code is functionally equivalent:</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(client: Socket, data: string): string {
  return data;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@SubscribeMessage('events')
handleEvent(client, data) {
  return data;
}</code></pre>
<p>In the example above, the <code>handleEvent()</code> method takes two arguments. The first is a platform-specific <a href="https://socket.io/docs/v4/server-api/#socket">socket instance</a>, and the second is the data received from the client. This approach isn't recommended, because it requires mocking the <code>socket</code> instance in each unit test.</p>
<p>When the <code>events</code> message is received, the handler sends an acknowledgment with the same data that was sent over the network. You can also emit messages with a library-specific API, e.g., the <code>client.emit()</code> method. To access the connected socket instance, use the <code>@ConnectedSocket()</code> decorator.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(
  @MessageBody() data: string,
  @ConnectedSocket() client: Socket,
): string {
  return data;
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody(), ConnectedSocket())
@SubscribeMessage('events')
handleEvent(data, client) {
  return data;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@ConnectedSocket()</code> decorator is imported from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<p>However, messages you emit directly through the socket bypass interceptors, which only see the handler's return value. If you don't want to respond to the client, omit the <code>return</code> statement (or return <code>null</code> or <code>undefined</code>). Other falsy values, such as <code>false</code> or <code>0</code>, are still sent as a response.</p>
<p>When a client emits the message as follows, the <code>handleEvent()</code> method is executed:</p>
<pre data-lang="typescript"><code>socket.emit('events', { name: 'Nest' });</code></pre>
<p>To receive the response sent by the handler above, the client must attach a corresponding acknowledgment callback:</p>
<pre data-lang="typescript"><code>socket.emit('events', { name: 'Nest' }, (data) =&gt; console.log(data));</code></pre>
<p>Returning a value from a message handler implicitly sends an acknowledgment, but advanced scenarios often require direct control over the acknowledgment callback.</p>
<p>The <code>@Ack()</code> parameter decorator injects the <code>ack</code> callback function directly into a message handler. When you use it, Nest doesn't send an acknowledgment based on the return value, so you must call <code>ack()</code> yourself. Without the decorator, the callback is passed as the third argument of the method.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(
  @MessageBody() data: string,
  @Ack() ack: (response: { status: string; data: string }) =&gt; void,
) {
  ack({ status: 'received', data });
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody(), Ack())
@SubscribeMessage('events')
handleEvent(data, ack) {
  ack({ status: 'received', data });
}</code></pre>
<h2 id="multiple-responses">Multiple responses</h2>
<p>The acknowledgment is dispatched only once, and native WebSocket implementations don't support it. To work around these limitations, return an object with two properties: <code>event</code>, the name of the emitted event, and <code>data</code>, the payload to forward to the client.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
handleEvent(@MessageBody() data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody())
@SubscribeMessage('events')
handleEvent(data) {
  const event = 'events';
  return { event, data };
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>WsResponse</code> interface is imported from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> If your <code>data</code> field relies on <code>ClassSerializerInterceptor</code>, return a class instance that implements <code>WsResponse</code>, because the interceptor ignores plain JavaScript object responses.</p>
</blockquote>
<p>To receive the incoming response(s), the client must add another event listener.</p>
<pre data-lang="typescript"><code>socket.on('events', (data) =&gt; console.log(data));</code></pre>
<h2 id="asynchronous-responses">Asynchronous responses</h2>
<p>Message handlers can respond either synchronously or <strong>asynchronously</strong>, so <code>async</code> methods are supported. A message handler can also return an <code>Observable</code>, in which case each emitted value is sent to the client until the stream completes.</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@SubscribeMessage('events')
onEvent(@MessageBody() data: unknown): Observable&lt;WsResponse&lt;number&gt;&gt; {
  const event = 'events';
  const response = [1, 2, 3];

  return from(response).pipe(
    map(data =&gt; ({ event, data })),
  );
}</code></pre>
<pre data-lang='javascript title="events.gateway.js"'><code>@Bind(MessageBody())
@SubscribeMessage('events')
onEvent(data) {
  const event = 'events';
  const response = [1, 2, 3];

  return from(response).pipe(
    map(data =&gt; ({ event, data })),
  );
}</code></pre>
<p>In the example above, the message handler responds <strong>3 times</strong> (once for each item in the array).</p>
<h2 id="lifecycle-hooks">Lifecycle hooks</h2>
<p>Gateways support three lifecycle hooks. Each has a corresponding interface, described in the following table:</p>
<table>
<tr>
<td>
<code>OnGatewayInit</code>
</td>
<td>
      Requires the <code>afterInit()</code> method, which receives the library-specific server instance as an argument.
    </td>
</tr>
<tr>
<td>
<code>OnGatewayConnection</code>
</td>
<td>
      Requires the <code>handleConnection()</code> method, which receives the library-specific client socket instance as
      its first argument.
    </td>
</tr>
<tr>
<td>
<code>OnGatewayDisconnect</code>
</td>
<td>
      Requires the <code>handleDisconnect()</code> method, which receives the library-specific client socket instance as
      its first argument.
    </td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> Each lifecycle interface is exposed from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Nest doesn't wait for an async <code>handleConnection()</code> to finish before it handles the client's messages, so the hook isn't a gate: messages that arrive before it disconnects the client are still handled. To check each message, bind <a href="#/websockets/guards">guards</a> to the message handlers. To reject a client before any of its messages are handled, use connection-level middleware instead: socket.io's <code>server.use()</code> in <code>afterInit()</code>, or, with <code>WsAdapter</code>, a <code>verifyClient</code> function in the <code>@WebSocketGateway()</code> options.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Nest doesn't wait for an async <code>afterInit()</code> either: clients can connect while it is still running. Register connection checks in it synchronously, and do any asynchronous setup they need in <code>onModuleInit()</code>, which Nest awaits before it accepts clients. For a request-scoped or transient gateway, <code>afterInit()</code> runs before any instance exists, so it can only use its <code>server</code> argument: the fields and injected providers of the gateway are <code>undefined</code>.</p>
</blockquote>
<h2 id="server-and-namespace">Server and Namespace</h2>
<p>Occasionally, you may need direct access to the native, <strong>platform-specific</strong> server instance. Nest passes it as an argument to the <code>afterInit()</code> method (<code>OnGatewayInit</code> interface). Alternatively, use the <code>@WebSocketServer()</code> decorator.</p>
<pre data-lang="typescript"><code>@WebSocketServer()
server: Server;</code></pre>
<p>You can also retrieve the corresponding namespace:</p>
<pre data-lang="typescript"><code>@WebSocketGateway({ namespace: 'my-namespace' })
export class EventsGateway {
  @WebSocketServer()
  namespace: Namespace;
}</code></pre>
<p>The <code>@WebSocketServer()</code> decorator injects a server instance based on the metadata stored by the <code>@WebSocketGateway()</code> decorator. If you pass the <code>namespace</code> option to <code>@WebSocketGateway()</code>, <code>@WebSocketServer()</code> injects a <code>Namespace</code> instance instead of a <code>Server</code> instance.</p>
<blockquote>
<p><strong>Notice</strong> The <code>@WebSocketServer()</code> decorator is imported from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<p>Nest assigns the server instance to this property once it's ready to use.</p>
<h2 id="request-scoped-gateways">Request-scoped gateways</h2>
<p>Starting with NestJS v12, gateways support <a href="#/fundamentals/injection-scopes">request-scoped</a> providers. Nest creates a new instance of every request-scoped dependency per connected socket. That instance lives as long as the connection does, so it can safely hold per-connection state.</p>
<p>Inject the socket itself with the <code>REQUEST</code> token, the same way you inject the HTTP request into a request-scoped HTTP provider:</p>
<pre data-lang='typescript title="connection-state.service.ts"'><code>import { Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Socket } from 'socket.io';

@Injectable({ scope: Scope.REQUEST })
export class ConnectionStateService {
  private sequence = 0;

  constructor(@Inject(REQUEST) private readonly client: Socket) {}

  next() {
    return { clientId: this.client.id, sequence: ++this.sequence };
  }
}</code></pre>
<p>The gateway then injects it like any other provider:</p>
<pre data-lang='typescript title="events.gateway.ts"'><code>@WebSocketGateway()
export class EventsGateway {
  constructor(private readonly connectionState: ConnectionStateService) {}

  handleConnection(client: Socket) {
    client.emit('connected', this.connectionState.next());
  }

  @SubscribeMessage('state')
  onState() {
    return { event: 'state', data: this.connectionState.next() };
  }
}</code></pre>
<p>Because the scope is tied to the connection rather than to a single message, the <code>sequence</code> counter above increments across every message received on that socket, while a second client gets its own independent instance. Nest tears the request-scoped instances down when the socket disconnects.</p>
<blockquote>
<p><strong>Notice</strong> As with HTTP, request-scoped providers add per-connection instantiation overhead. Use the default singleton scope unless you need per-connection state.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/02-gateways">02-gateways sample</a>.</p>
`
})
