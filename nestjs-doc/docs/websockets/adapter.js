registerDocument("/websockets/adapter", {
  ko: `<p>WebSockets 모듈은 플랫폼의 예시입니다. <code>WebSocketAdapter</code> 인터페이스를 구현하여 자체 라이브러리(또는 기본 구현)를 가져올 수 있습니다. 인터페이스는 다음과 같은 테이블에 설명 된 방법을 요구합니다.</p>
<table>
<tr>
<td><code>create</code></td>
<td>전달된 인수를 기반으로 하는 소켓 서버 인스턴스 생성</td>
</tr>
<tr>
<td><code>bindClientConnect</code></td>
<td>클라이언트 연결 이벤트</td>
</tr>
<tr>
<td><code>bindClientDisconnect</code></td>
<td>클라이언트 단선 이벤트(옵션)</td>
</tr>
<tr>
<td><code>bindMessageHandlers</code></td>
<td>해당 메시지 핸들러에 들어오는 메시지</td>
</tr>
<tr>
<td><code>close</code></td>
<td>서버 인스턴스를 정의합니다.</td>
</tr>
</table>
<h2 id="extend-socketio">socket.io를 확장합니다.</h2>
<p><a href="https://github.com/socketio/socket.io">socket.io</a> 패키지는 <code>IoAdapter</code> 클래스에 감싸입니다. 어댑터의 기본 기능을 강화하기 위해 이 클래스를 확장 할 수 있습니다. 예를 들어, 애플리케이션을 공급하면 웹 서비스의 여러 로드밸런스 인스턴스를 통해 이벤트를 방송해야 합니다. 이를 지원하기 위해 <code>IoAdapter</code>을 확장하고 새로운 Socket.io 서버를 즉시 처리하는 단일 방법을 override합니다. 먼저 필요한 패키지를 설치합니다.</p>
<blockquote>
<p>여러 로드밸런스 인스턴스를 가진 socket.io를 사용하려면, 클라이언트의 socket.io 구성에서 <code>transports: ['websocket']</code>을 설정하여 오염을 제거해야 하며, 로드밸런서에서 쿠키 기반 라우팅(sticky session)을 활성화해야 합니다. Redis 혼자 충분하지 않습니다. 더 많은 정보를 위해 socket.io 문서에서 sticky session을 제거하십시오. <a href="https://socket.io/docs/v4/using-multiple-nodes/#enabling-sticky-session">↗ Enabling sticky session</a></p>
</blockquote>
<pre data-lang="bash"><code>$ npm i --save redis socket.io @socket.io/redis-adapter</code></pre>
<p>패키지가 설치되면 <code>RedisIoAdapter</code> 클래스를 만듭니다.</p>
<pre data-lang="typescript"><code>import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';

export class RedisIoAdapter extends IoAdapter {
  private adapterConstructor: ReturnType&lt;typeof createAdapter&gt;;

  async connectToRedis(): Promise&lt;void&gt; {
    const pubClient = createClient({ url: \`redis://localhost:6379\` });
    const subClient = pubClient.duplicate();

    await Promise.all([pubClient.connect(), subClient.connect()]);

    this.adapterConstructor = createAdapter(pubClient, subClient);
  }

  createIOServer(port: number, options?: ServerOptions): any {
    const server = super.createIOServer(port, options);
    server.adapter(this.adapterConstructor);
    return server;
  }
}</code></pre>
<p>그런 다음 새로 만든 Redis 어댑터로 전환하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
const redisIoAdapter = new RedisIoAdapter(app);
await redisIoAdapter.connectToRedis();

app.useWebSocketAdapter(redisIoAdapter);</code></pre>
<h2 id="ws-library">Ws 라이브러리</h2>
<p>또 다른 사용 가능한 어댑터는 <code>WsAdapter</code>이며 프레임워크와 빠른, 완전히 테스트 된 <a href="https://github.com/websockets/ws">ws</a> 라이브러리 사이에 프록시 역할을합니다. 이 어댑터는 기본 브라우저 WebSockets와 완벽하게 호환되며 socket.io 패키지보다 빠릅니다. 그러나, 그것은 많은 신청이 필요하지 않는 상자에서 두드러지게 몇몇 특징을 제안합니다.</p>
<blockquote>
<p><strong>Hint</strong> The <code>ws</code> 라이브러리는 네임스페이스(통신 채널이 <code>socket.io</code>)에 의해 인기를 얻지 못하고 <code>WsAdapter</code>는 <code>namespace</code> 옵션을 설정하면 오류를 발생시킵니다. 이 기능을 mimic로, 다른 경로에 여러 <code>ws</code> 서버를 탑재 (예, <code>@WebSocketGateway({ path: '/users' })</code>).</p>
</blockquote>
<p><code>ws</code>을 사용하기 위해, 먼저 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-ws</code></pre>
<p>패키지가 설치되면 어댑터를 전환하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.useWebSocketAdapter(new WsAdapter(app));</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>WsAdapter</code>는 <code>@nestjs/platform-ws</code>에서 가져오기됩니다.</p>
</blockquote>
<p><code>WsAdapter</code>은 <code>{ event: string, data: any }</code> 형식의 메시지가 처리됩니다. 다른 형식으로 메시지를 수신하고 처리하려면 이 형식으로 변환하는 메시지 파서를 구성하십시오.</p>
<pre data-lang="typescript"><code>const wsAdapter = new WsAdapter(app, {
  // To handle messages in the [event, data] format
  messageParser: (data) =&gt; {
    const [event, payload] = JSON.parse(data.toString());
    return { event, data: payload };
  },
});</code></pre>
<p>또는 <code>setMessageParser()</code> 메소드를 생성한 후 메시지를 파서 설정할 수 있습니다.</p>
<p>게이트웨이가 애플리케이션의 HTTP 서버를 공유할 때 다른 <code>upgrade</code> 청취자는 GraphQL 구독을 위해 그 서버에서 자신의 경로를 제공 할 수 있습니다. <code>WsAdapter</code>는 게이트웨이가 그 청취자들을 섬기는 길을 위해 <code>upgrade</code> 요청을 남겼고, 그 중 어느 누구도 두 번째 안에 핸디크에 응답한 경우 연결을 닫습니다. <code>upgrade</code> 리스너만 있다면, 그런 요청을 바로 닫습니다. 또 다른 청취자가 늦게 답변하면 요청을 정정한 후 <code>unclaimedUpgradeTimeout</code> 옵션 (밀리초)로 지연을 올리거나 <code>0</code>로 설정하여 다른 청취자에게 이러한 연결을 남길 수 있습니다. <code>NaN</code>와 같은 숫자가 아닌 값은 <code>Number()</code>이 설정되지 않는 환경 변수를 만든다는 것입니다. 기본값을 가져옵니다. 5 초를 기다리기 위해: <a href="#/graphql/subscriptions">↗ GraphQL subscriptions</a></p>
<pre data-lang="typescript"><code>const wsAdapter = new WsAdapter(app, {
  unclaimedUpgradeTimeout: 5000,
});</code></pre>
<p>애플리케이션이 닫을 때 (<code>app.close()</code>, 또는 시스템 신호 한 번 폐쇄 후크가 활성화됩니다), <code>WsAdapter</code>는 한 번에 모든 클라이언트를 차단, 그래서 여전히 처리되는 메시지에 대한 응답은 손실됩니다. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ shutdown hooks</a></p>
<p><code>gracefulShutdown</code> 옵션으로, 그것은 그 작업 마무리를 먼저 할 수 있습니다. 새로운 연결을 중지 (애플리케이션의 HTTP 서버의 게이트웨이에 업그레이드 요청은 <code>503</code> 응답을 가져옵니다) 연결 클라이언트에서 새로운 메시지. 클라이언트가 보낸 메시지가 처리되고 응답이 전송되면 가까운 코드 <code>1001</code> ("Going Away")와 클라이언트의 연결을 닫습니다. <code>gracePeriod</code> 옵션은 가장 긴 시간을 설정하면 밀리 초 (기본값: <code>10000</code>); 클라이언트는 여전히 연결 후 연결되고 경고가 기록됩니다. 절대 완료하지 않는 스트림을 반환하는 핸들러는 여전히 처리되고, 그래서 클라이언트는 그 다음을 차단.</p>
<pre data-lang="typescript"><code>app.useWebSocketAdapter(
  new WsAdapter(app, {
    gracefulShutdown: true,
    gracePeriod: 30000,
  }),
);</code></pre>
<blockquote>
<p><code>NestFactory.create()</code>로 만든 애플리케이션에서, <code>onModuleDestroy()</code> 및 <code>beforeApplicationShutdown()</code> 후크가 실행되고 <code>onApplicationShutdown()</code> 이전에는 게이트웨이가 닫힙니다. <code>onApplicationShutdown()</code>의 데이터베이스 연결과 같은 메시지 핸들러가 사용하는 것을 릴리즈합니다.</p>
</blockquote>
<h2 id="limits">제한</h2>
<p>두 내장 어댑터는 클라이언트의 많은 메시지가 동시에 처리되는지 제한합니다. 기본적으로 1<code>0</code><code>0</code><code>0</code>은 <code>IoAdapter</code> 개씩씩씩씩씩 계산합니다. <code>WsAdapter</code>는 클라이언트의 메시지 모두 함께 합니다. 나중에 메시지가 차례로 기다립니다. <code>maxConcurrentMessages</code> 옵션으로 제한을 변경하거나 <code>Infinity</code>로 설정하여 (<code>0</code>로, 메시지가 처리되지 않습니다).</p>
<p><code>IoAdapter</code>은 또한 대기중인 메시지가 제한됩니다. 1 개의 이벤트 대기의 10000 개 이상의 메시지가 차단되고 경고가 기록됩니다. <code>maxWaitingMessages</code> 옵션으로 이것을 변경하거나 <code>Infinity</code>로 설정하여 들어갑니다.</p>
<pre data-lang="typescript"><code>app.useWebSocketAdapter(
  new IoAdapter(app, {
    maxConcurrentMessages: 100,
    maxWaitingMessages: 1000,
  }),
);</code></pre>
<p><code>WsAdapter</code>은 두 개의 더 제한이 있습니다.</p>
<ul>
<li><code>maxPayload</code>: 바이트에서 가장 큰 메시지, 클라이언트가 보낼 수 있음 (기본: 1 MiB; NestJS v12.5의 앞에, <code>ws</code> 기본 1<code>0</code><code>0</code> MiB 적용). 더 큰 것을 보내는 클라이언트는 가까운 부호 <code>1009</code>로 끊어집니다. 게이트웨이의 <code>maxPayload</code> 옵션은 우선순위가 걸립니다. <code>0</code>로 설정하여 한계를 들 수 있습니다.</li>
<li><code>maxSendBufferSize</code>: 얼마나 많은 바이트가 연결되기 전에 전송되는 것을 읽지 않는 클라이언트를 위해 할당될지도 모릅니다 (기본값: 128 MiB). 한계를 들기 위하여 <code>0</code>에 그것을 놓으십시오.</li>
</ul>
<pre data-lang="typescript"><code>app.useWebSocketAdapter(
  new WsAdapter(app, {
    maxPayload: 10 * 1024 * 1024,
  }),
);</code></pre>
<p><code>NaN</code>과 같은 숫자가 아닌 한계는 <code>Number()</code>가 설정되지 않는 환경 변수를 만들고 기본값을 가져옵니다.</p>
<p><code>IoAdapter</code>, 그리고 그 확장을 확장하는 모든 클래스, 또한 메시지를 의미 클라이언트를 차단하는 동일한 바이너리 값 (<code>Buffer</code>, <code>ArrayBuffer</code> 또는 한 번의 전망, 또는 <code>Blob</code>) 더 이상, 그리고 경고를 기록. socket.IO 클라이언트는 그런 메시지를 보낼 수 없습니다.</p>
<h2 id="advanced-custom-adapter">고급 (custom adapter)</h2>
<p>데모 목적으로 <a href="https://github.com/websockets/ws">ws</a> 라이브러리를 수동으로 통합할 수 있습니다. 언급했듯이, 이 라이브러리의 어댑터는 이미 존재합니다. <code>@nestjs/platform-ws</code> 패키지에서 노출 된 <code>WsAdapter</code> 클래스. 단순화 된 구현은 다음과 같습니다.</p>
<pre data-lang='typescript title="ws-adapter.ts"'><code>import WebSocket, { WebSocketServer } from 'ws';
import { WebSocketAdapter, INestApplicationContext } from '@nestjs/common';
import { MessageMappingProperties } from '@nestjs/websockets';
import { Observable, fromEvent, EMPTY } from 'rxjs';
import { mergeMap, filter } from 'rxjs/operators';

export class WsAdapter implements WebSocketAdapter {
  constructor(private app: INestApplicationContext) {}

  create(port: number, options: any = {}): any {
    return new WebSocketServer({ port, ...options });
  }

  bindClientConnect(server: WebSocketServer, callback: (...args: any[]) =&gt; void) {
    server.on('connection', callback);
  }

  bindMessageHandlers(
    client: WebSocket,
    handlers: MessageMappingProperties[],
    process: (data: any) =&gt; Observable&lt;any&gt;,
  ) {
    fromEvent(client, 'message')
      .pipe(
        mergeMap(data =&gt; this.bindMessageHandler(data, handlers, process)),
        filter(result =&gt; result),
      )
      .subscribe(response =&gt; client.send(JSON.stringify(response)));
  }

  bindMessageHandler(
    buffer: any,
    handlers: MessageMappingProperties[],
    process: (data: any) =&gt; Observable&lt;any&gt;,
  ): Observable&lt;any&gt; {
    const message = JSON.parse(buffer.data);
    const messageHandler = handlers.find(
      handler =&gt; handler.message === message.event,
    );
    if (!messageHandler) {
      return EMPTY;
    }
    return process(messageHandler.callback(message.data));
  }

  close(server: WebSocketServer) {
    server.close();
  }
}</code></pre>
<blockquote>
<p><a href="https://github.com/websockets/ws">ws</a> 라이브러리를 사용하려면 자체를 만들기 대신 내장 <code>WsAdapter</code>을 사용하십시오.</p>
</blockquote>
<p>그런 다음 <code>useWebSocketAdapter()</code> 방법의 사용자 정의 어댑터를 설정 :</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.useWebSocketAdapter(new WsAdapter(app));</code></pre>
<h2 id="example">예제</h2>
<p><code>WsAdapter</code>을 사용하는 작업 예는 16 문턱 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/16-gateways-ws">↗ 16-gateways-ws sample</a></p>
`,
  en: `<p>The WebSockets module is platform-agnostic, so you can bring your own library (or even a native implementation) by implementing the <code>WebSocketAdapter</code> interface. The interface requires the methods described in the following table:</p>
<table>
<tr>
<td><code>create</code></td>
<td>Creates a socket server instance based on the passed arguments</td>
</tr>
<tr>
<td><code>bindClientConnect</code></td>
<td>Binds the client connection event</td>
</tr>
<tr>
<td><code>bindClientDisconnect</code></td>
<td>Binds the client disconnection event (optional)</td>
</tr>
<tr>
<td><code>bindMessageHandlers</code></td>
<td>Binds the incoming message to the corresponding message handler</td>
</tr>
<tr>
<td><code>close</code></td>
<td>Terminates a server instance</td>
</tr>
</table>
<h2 id="extend-socketio">Extend socket.io</h2>
<p>The <a href="https://github.com/socketio/socket.io">socket.io</a> package is wrapped in an <code>IoAdapter</code> class. You can extend this class to enhance the adapter's basic functionality. For example, suppose your application must broadcast events across multiple load-balanced instances of your web service. To support this, extend <code>IoAdapter</code> and override the single method responsible for instantiating new socket.io servers. First, install the required packages.</p>
<blockquote>
<p><strong>Warning</strong> To use socket.io with multiple load-balanced instances, you must either disable polling by setting <code>transports: ['websocket']</code> in your clients' socket.io configuration, or enable cookie-based routing (sticky sessions) in your load balancer. Redis alone is not enough. See <a href="https://socket.io/docs/v4/using-multiple-nodes/#enabling-sticky-session">Enabling sticky session</a> in the socket.io documentation for more information.</p>
</blockquote>
<pre data-lang="bash"><code>$ npm i --save redis socket.io @socket.io/redis-adapter</code></pre>
<p>Once the packages are installed, create a <code>RedisIoAdapter</code> class.</p>
<pre data-lang="typescript"><code>import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';

export class RedisIoAdapter extends IoAdapter {
  private adapterConstructor: ReturnType&lt;typeof createAdapter&gt;;

  async connectToRedis(): Promise&lt;void&gt; {
    const pubClient = createClient({ url: \`redis://localhost:6379\` });
    const subClient = pubClient.duplicate();

    await Promise.all([pubClient.connect(), subClient.connect()]);

    this.adapterConstructor = createAdapter(pubClient, subClient);
  }

  createIOServer(port: number, options?: ServerOptions): any {
    const server = super.createIOServer(port, options);
    server.adapter(this.adapterConstructor);
    return server;
  }
}</code></pre>
<p>Then switch to your newly created Redis adapter.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
const redisIoAdapter = new RedisIoAdapter(app);
await redisIoAdapter.connectToRedis();

app.useWebSocketAdapter(redisIoAdapter);</code></pre>
<h2 id="ws-library">Ws library</h2>
<p>Another available adapter is <code>WsAdapter</code>, which acts as a proxy between the framework and the fast, thoroughly tested <a href="https://github.com/websockets/ws">ws</a> library. This adapter is fully compatible with native browser WebSockets and is faster than the socket.io package. However, it offers significantly fewer features out of the box, which many applications don't need.</p>
<blockquote>
<p><strong>Hint</strong> The <code>ws</code> library doesn't support namespaces (communication channels popularized by <code>socket.io</code>), and <code>WsAdapter</code> throws an error if you set the <code>namespace</code> option. To mimic this feature, mount multiple <code>ws</code> servers on different paths (e.g., <code>@WebSocketGateway({ path: '/users' })</code>).</p>
</blockquote>
<p>To use <code>ws</code>, first install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-ws</code></pre>
<p>Once the package is installed, switch the adapter:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.useWebSocketAdapter(new WsAdapter(app));</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>WsAdapter</code> is imported from <code>@nestjs/platform-ws</code>.</p>
</blockquote>
<p>The <code>WsAdapter</code> handles messages in the <code>{ event: string, data: any }</code> format. To receive and process messages in a different format, configure a message parser that converts them into this format.</p>
<pre data-lang="typescript"><code>const wsAdapter = new WsAdapter(app, {
  // To handle messages in the [event, data] format
  messageParser: (data) =&gt; {
    const [event, payload] = JSON.parse(data.toString());
    return { event, data: payload };
  },
});</code></pre>
<p>Alternatively, you can set the message parser after creating the adapter with the <code>setMessageParser()</code> method.</p>
<p>When the gateways share the application's HTTP server, other <code>upgrade</code> listeners can serve their own paths on that server, for example <a href="#/graphql/subscriptions">GraphQL subscriptions</a>. The <code>WsAdapter</code> leaves an upgrade request for a path that none of its gateways serves to those listeners, and closes the connection if none of them has answered the handshake within a second. When it is the only <code>upgrade</code> listener, it closes such a request right away. If another listener answers late, for example after authenticating the request, raise the delay with the <code>unclaimedUpgradeTimeout</code> option (in milliseconds), or set it to <code>0</code> to leave such connections to the other listeners. A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default. To wait five seconds:</p>
<pre data-lang="typescript"><code>const wsAdapter = new WsAdapter(app, {
  unclaimedUpgradeTimeout: 5000,
});</code></pre>
<p>When the application closes (<code>app.close()</code>, or a system signal once <a href="#/fundamentals/lifecycle-events#application-shutdown">shutdown hooks</a> are enabled), the <code>WsAdapter</code> disconnects every client at once, so the replies to messages still being handled are lost.</p>
<p>With the <code>gracefulShutdown</code> option, it lets that work finish first. It stops taking new connections (an upgrade request to a gateway on the application's HTTP server gets a <code>503</code> response) and new messages from connected clients. Once the messages a client sent have been handled and their replies sent, it closes the client's connection with the close code <code>1001</code> ("Going Away"). The <code>gracePeriod</code> option sets the longest time this may take, in milliseconds (default: <code>10000</code>); clients still connected after that are disconnected, and a warning is logged. A handler that returns a stream which never completes is still being handled, so its client is only disconnected then.</p>
<pre data-lang="typescript"><code>app.useWebSocketAdapter(
  new WsAdapter(app, {
    gracefulShutdown: true,
    gracePeriod: 30000,
  }),
);</code></pre>
<blockquote>
<p><strong>Hint</strong> In an application created with <code>NestFactory.create()</code>, the gateways close after the <code>onModuleDestroy()</code> and <code>beforeApplicationShutdown()</code> hooks have run, and before <code>onApplicationShutdown()</code> is called. Release what the message handlers use, such as a database connection, in <code>onApplicationShutdown()</code>.</p>
</blockquote>
<h2 id="limits">Limits</h2>
<p>Both built-in adapters limit how many messages of a client are handled at the same time, 1000 by default: the <code>IoAdapter</code> counts each event separately, the <code>WsAdapter</code> all of a client's messages together. Later messages wait for their turn. Change the limit with the <code>maxConcurrentMessages</code> option, or set it to <code>Infinity</code> to lift it (with <code>0</code>, no message is handled).</p>
<p>The <code>IoAdapter</code> also limits the messages that wait: a client with more than 10000 messages of one event waiting is disconnected, and a warning is logged. Change this with the <code>maxWaitingMessages</code> option, or set it to <code>Infinity</code> to lift it.</p>
<pre data-lang="typescript"><code>app.useWebSocketAdapter(
  new IoAdapter(app, {
    maxConcurrentMessages: 100,
    maxWaitingMessages: 1000,
  }),
);</code></pre>
<p>The <code>WsAdapter</code> takes two more limits:</p>
<ul>
<li><code>maxPayload</code>: the largest message, in bytes, that a client may send (default: 1 MiB; before NestJS v12.5, the <code>ws</code> default of 100 MiB applied). A client that sends a larger one is disconnected with the close code <code>1009</code>. The <code>maxPayload</code> option of a gateway takes precedence. Set it to <code>0</code> to lift the limit.</li>
<li><code>maxSendBufferSize</code>: how many bytes may be queued for a client that doesn't read what it is sent before it is disconnected (default: 128 MiB). Set it to <code>0</code> to lift the limit.</li>
</ul>
<pre data-lang="typescript"><code>app.useWebSocketAdapter(
  new WsAdapter(app, {
    maxPayload: 10 * 1024 * 1024,
  }),
);</code></pre>
<p>A limit that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets its default.</p>
<p>The <code>IoAdapter</code>, and so any class that extends it, also disconnects a client whose message refers to the same binary value (a <code>Buffer</code>, an <code>ArrayBuffer</code> or a view of one, or a <code>Blob</code>) more than once, and logs a warning. Socket.IO clients don't send such messages.</p>
<h2 id="advanced-custom-adapter">Advanced (custom adapter)</h2>
<p>For demonstration purposes, we'll integrate the <a href="https://github.com/websockets/ws">ws</a> library manually. As mentioned, an adapter for this library already exists: the <code>WsAdapter</code> class exposed from the <code>@nestjs/platform-ws</code> package. A simplified implementation could look like this:</p>
<pre data-lang='typescript title="ws-adapter.ts"'><code>import WebSocket, { WebSocketServer } from 'ws';
import { WebSocketAdapter, INestApplicationContext } from '@nestjs/common';
import { MessageMappingProperties } from '@nestjs/websockets';
import { Observable, fromEvent, EMPTY } from 'rxjs';
import { mergeMap, filter } from 'rxjs/operators';

export class WsAdapter implements WebSocketAdapter {
  constructor(private app: INestApplicationContext) {}

  create(port: number, options: any = {}): any {
    return new WebSocketServer({ port, ...options });
  }

  bindClientConnect(server: WebSocketServer, callback: (...args: any[]) =&gt; void) {
    server.on('connection', callback);
  }

  bindMessageHandlers(
    client: WebSocket,
    handlers: MessageMappingProperties[],
    process: (data: any) =&gt; Observable&lt;any&gt;,
  ) {
    fromEvent(client, 'message')
      .pipe(
        mergeMap(data =&gt; this.bindMessageHandler(data, handlers, process)),
        filter(result =&gt; result),
      )
      .subscribe(response =&gt; client.send(JSON.stringify(response)));
  }

  bindMessageHandler(
    buffer: any,
    handlers: MessageMappingProperties[],
    process: (data: any) =&gt; Observable&lt;any&gt;,
  ): Observable&lt;any&gt; {
    const message = JSON.parse(buffer.data);
    const messageHandler = handlers.find(
      handler =&gt; handler.message === message.event,
    );
    if (!messageHandler) {
      return EMPTY;
    }
    return process(messageHandler.callback(message.data));
  }

  close(server: WebSocketServer) {
    server.close();
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> To use the <a href="https://github.com/websockets/ws">ws</a> library, use the built-in <code>WsAdapter</code> instead of creating your own.</p>
</blockquote>
<p>Then set up the custom adapter with the <code>useWebSocketAdapter()</code> method:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.useWebSocketAdapter(new WsAdapter(app));</code></pre>
<h2 id="example">Example</h2>
<p>A working example that uses <code>WsAdapter</code> is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/16-gateways-ws">16-gateways-ws sample</a>.</p>
`
})
