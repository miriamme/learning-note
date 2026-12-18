registerDocument("/http/server-sent-events", {
  ko: `<p>Server-Sent Events(SSE)는 클라이언트가 HTTP 연결을 통해 서버에서 자동 업데이트를 수신할 수 있는 서버 푸시 기술입니다. 각 알림은 MDN의 쌍에 의해 종료된 텍스트의 블록으로 전송됩니다 (더 많은 것을 배우기 위해 MDN에 Server-sent 이벤트를 참조). <a href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events">↗ Server-sent events on MDN</a></p>
<blockquote>
<p>완전한 애플리케이션에서 Server-Sent 이벤트를 위해 <strong>Hint</strong>, 각 사용자를 자신의 프로젝트의 업데이트 만 스트리밍하고 Node.js에서 프로젝트 관리 API를 따르십시오. <a href="#/tutorials/project-management-api">↗ Build a project-management API in Node.js</a></p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>@Sse()</code>의 데코레이터에 대한 경로를 설정하려면 서버-Sent 이벤트를 활성화하십시오 (컨트롤러 클래스에 등록 된 경로).</p>
<pre data-lang="typescript"><code>@Sse('sse')
sse(): Observable&lt;MessageEvent&gt; {
  return interval(1000).pipe(map((_) =&gt; ({ data: { hello: 'world' } })));
}</code></pre>
<blockquote>
<p><code>@Sse()</code> 데코레이터와 <code>MessageEvent</code> 인터페이스는 <code>Observable</code>, <code>interval</code> 및 <code>map</code>가 <code>rxjs</code> 패키지에서 가져온 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<blockquote>
<p>경고 서버 상태 이벤트 경로는 <code>Observable</code> 스트림을 반환해야 합니다 (또는 <code>Promise</code>는 아래 표시된 것과 같이 하나에 해결). 동기화 발전기, <code>ReadableStream</code> 또는 웹 <code>Response</code> 대신 스트림하려면 일반 경로에서 반환하십시오. 스트리밍 응답을 참조하십시오. <a href="#/http/server-sent-events#client-disconnection">↗ below</a> <a href="#/http/streaming-responses">↗ 응답 스트리밍</a></p>
</blockquote>
<p>위의 예에서, 우리는 실시간 업데이트를 전파하는 <code>sse</code>라는 루트를 정의했습니다. 클라이언트는 <a href="https://developer.mozilla.org/en-US/docs/Web/API/EventSource">EventSource API</a>를 사용하여 이러한 이벤트를들을 수 있습니다.</p>
<p><code>sse()</code> 메소드는 <code>Observable</code>를 돌려 여러 <code>MessageEvent</code> 객체를 방출합니다 (이 예에서, 새로운 <code>MessageEvent</code> 매 초). 각 <code>MessageEvent</code> 객체는 다음과 같은 인터페이스를 존중해야 합니다.</p>
<pre data-lang="typescript"><code>export interface MessageEvent {
  data?: string | object;
  id?: string;
  type?: string;
  retry?: number;
  comment?: string;
}</code></pre>
<p>Object <code>data</code>은 JSON으로 직렬화됩니다. <code>type</code> 속성은 SSE <code>event</code> 필드로 보내졌으며 <code>comment</code>는 <code>EventSource</code> 클라이언트가 (사용, 예를 들어, 계속 사용)를 무시하는 <code>comment</code> 라인으로 보내집니다. <code>id</code>를 설정하지 않으면 Nest는 각 <code>event</code>에 ID를 증가시킵니다.</p>
<p>이 곳에서는 클라이언트 측 애플리케이션의 <code>EventSource</code> 클래스의 인스턴스를 만들 수 있으며 <code>/sse</code> 경로 (<code>@Sse()</code> 데코레이터 위)를 구성 요소로 전달하는 경로와 일치합니다.</p>
<p><code>EventSource</code> 인스턴스는 <code>text/event-stream</code> 형식의 이벤트를 보내는 HTTP 서버에 대한 지속적 연결을 엽니다. 연결은 <code>EventSource.close()</code>를 호출하여 닫히는 때까지 열립니다.</p>
<p>연결이 열리면 서버에서 수신된 메시지가 이벤트 형태로 전달됩니다. <code>message</code>가 <code>event</code> 필드를 가지고 있다면 트리거 <code>event</code>은 필드 값과 동일한 이름을 가지고 있습니다. <code>event</code> 필드가 존재하지 않는 경우, 일반 <code>message</code> <code>event</code>은 Fired (MDN의 EventSource 문서를 참조). <a href="https://developer.mozilla.org/en-US/docs/Web/API/EventSource">↗ EventSource documentation on MDN</a></p>
<pre data-lang="javascript"><code>const eventSource = new EventSource('/sse');
eventSource.onmessage = ({ data }) =&gt; {
  console.log('New message', JSON.parse(data));
};</code></pre>
<h2 id="status-code-and-headers">Status code와 헤더</h2>
<p><code>@Sse()</code> 노선은 <code>@Header()</code> 데코레이터로 설정된 헤더를 보냅니다. NestJS v12.1.3로 시작하면 handler 또는 stream 시작 전에 응답에 인터셉터 세트가 있고, Fastify에서 헤더를 설정합니다 (이렇게 전송). 핸들러에서 설정하려면 <code>@Res()</code> 데코레이터와 <code>passthrough</code> 옵션의 응답을 주입하십시오.</p>
<pre data-lang="typescript"><code>@Sse('sse')
sse(@Res({ passthrough: true }) res: Response): Observable&lt;MessageEvent&gt; {
  res.status(202);
  res.header('x-version', '1.0.0');
  return interval(1000).pipe(map((_) =&gt; ({ data: { hello: 'world' } })));
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Res</code>는 <code>@nestjs/common</code> 패키지에서 가져오기되며 <code>express</code> 패키지에서 <code>Response</code> 유형입니다. Fastify에서 <code>FastifyReply</code> 패키지에서 <code>fastify</code> 유형을 사용합니다.</p>
</blockquote>
<h2 id="client-disconnection">Client 단선</h2>
<p>클라이언트가 SSE 연결 (예를 들어, <code>eventSource.close()</code>)을 닫을 때, 반환 <code>Observable</code>에서 자동으로 취소를 나눕니다. 이 이벤트 스트림을 중지하고 위의 예의 간격 타이머를 포함하여 모든 관련 리소스를 정리.</p>
<p>클라이언트가 단선할 때 사용자 정의 찢어짐 논리를 실행하려면 <code>finalize</code> 연산자를 사용합니다.</p>
<pre data-lang="typescript"><code>@Sse('sse')
sse(): Observable&lt;MessageEvent&gt; {
  return interval(1000).pipe(
    map((_) =&gt; ({ data: { hello: 'world' } })),
    finalize(() =&gt; console.log('Client disconnected')),
  );
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>finalize</code> 연산자 (<code>rxjs</code>에서 가져온) <code>Observable</code>가 종료 할 때마다 콜백을 실행합니다. 완료, 오류, 또는 비문 (클라이언트 연결 포함). 이 문서는 외부 리소스를 공개 할 수 있는 권리를 만듭니다. 데이터베이스 커서 또는 파일 핸들과 같은 스트림에 묶어.</p>
</blockquote>
<p><code>@Sse()</code> 핸들러는 <code>Observable</code>보다 <code>Promise&lt;Observable&gt;</code>를 직접 돌려주는 동시에 비동기일 수 있습니다. 이 스트림이 먼저 이벤트가 생성되기 전에 비싼 설정이 필요할 때 일반적이다, 데이터베이스 커서를 열고, 모델 세션을 취득하거나 다운 스트림 서비스에 대한 승인.</p>
<pre data-lang="typescript"><code>@Sse('stream')
async stream(): Promise&lt;Observable&lt;MessageEvent&gt;&gt; {
  const session = await createSession();

  return new Observable(subscriber =&gt; {
    // ...produce events from \`session\`
  });
}</code></pre>
<p>이 틈을 나타낸다. 클라이언트가 약속이 여전히 해결되는 동안 차단되면 Nest는 이미 사라진 생산자가 시작되지 않기 때문에 반환 <code>Observable</code>에 결코 가입하지 않습니다. 스트림의 올바른 행동이지만 <code>Observable</code>의 눈물다운 논리가 결코 실행되지 않으며 설치 중 모든 할당되지 않습니다 (<code>session</code> 위) 누출.</p>
<p>그 간격을 닫기 위해, <code>@SseSignal()</code> 장식새김을 가진 요구의 <code>AbortSignal</code>를 주입하십시오:</p>
<pre data-lang="typescript"><code>import { MessageEvent, Sse, SseSignal } from '@nestjs/common';
import { EMPTY, Observable } from 'rxjs';

@Sse('stream')
async stream(@SseSignal() signal: AbortSignal): Promise&lt;Observable&lt;MessageEvent&gt;&gt; {
  const session = await createSession();

  if (signal.aborted) {
    // The client disconnected during setup. The Observable below will never be
    // subscribed, so release the resource here.
    await session.close();
    return EMPTY;
  }

  return new Observable(subscriber =&gt; {
    const stream = session.start();
    stream.on('data', data =&gt; subscriber.next({ data }));

    return () =&gt; {
      stream.stop();
      session.close();
    };
  });
}</code></pre>
<h2 id="signal-lifetime">Signal 일생</h2>
<p>신호는 SSE 응답의 일생을 나타내고, 연결은 아닙니다. 그것은 어떤 이유로든지를 위한 흐린 한 번 낙관됩니다:</p>
<ul>
<li>클라이언트가 분리 된 것</li>
<li><code>Observable</code> 완료;</li>
<li><code>Observable</code> 오류.</li>
</ul>
<p>이것은 신호에게 전체적인 요구를 위한 단 하나 cleanup 걸이를 만듭니다. <code>abort</code> 리스너와 <code>Observable</code>의 자체 스티어링 기능에 걸쳐 찢어지는 스티어링의 대신, 한 번에 신호에 와이어 리소스를 할 수 있으며 각 출구 경로에 출시했습니다.</p>
<pre data-lang="typescript"><code>@Sse('stream')
async stream(@SseSignal() signal: AbortSignal): Promise&lt;Observable&lt;MessageEvent&gt;&gt; {
  // The signal aborts when the response ends, so the fetch is canceled whether
  // the client disconnected or the stream simply finished.
  const upstream = await fetch(UPSTREAM_URL, { signal });

  return new Observable(subscriber =&gt; {
    // ...
  });
}</code></pre>
<p>신호는 또한 정상 완료에 낙관 때문에, <code>signal.aborted</code>는 "고객이 멀리 이동"으로 의미한다? <code>Observable</code>가 반환되기 전에 설정 중에 확인. 그 시점에서 스트림은 아직 완료되지 않았으므로, 비싸지 않은 신호는 클라이언트가 차단을 의미합니다.</p>
<blockquote>
<p><code>abort</code> 이벤트에 유선 된 알림 클린업은 <code>Observable</code>의 눈물다운 기능 옆에 실행할 수 있으므로 idempotent를 만듭니다.</p>
</blockquote>
<p>생산자 내부, 클라이언트가 나타날 때 스트림을 종료 할 수 있는 신호를 사용할 수 있습니다 :</p>
<pre data-lang="typescript"><code>return new Observable&lt;MessageEvent&gt;(subscriber =&gt; {
  const timer = setInterval(() =&gt; subscriber.next({ data: 'tick' }), 1000);
  const onAbort = () =&gt; subscriber.complete();

  signal.addEventListener('abort', onAbort, { once: true });

  return () =&gt; {
    clearInterval(timer);
    signal.removeEventListener('abort', onAbort);
  };
});</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@SseSignal()</code>은 <code>@Sse()</code> 노선에서만 포화됩니다. 다른 라우트 핸들러에서 <code>undefined</code>로 해결됩니다. Express 및 Fastify 플랫폼에서 동일한 방법을 사용합니다.</p>
</blockquote>
<h2 id="slow-clients">느린 클라이언트</h2>
<p><code>Observable</code>은 일시 중지 할 수 없습니다, 그래서 이벤트는 그들을 읽지 않는 클라이언트에 대한 메모리를 기다립니다. 이벤트 <code>data</code>의 4 백만 문자가 스트림이 백업되는 클라이언트를 기다리고 있습니다. Nest는 경고를 기록하고 클라이언트가 <code>Observable</code>에서 삭제되지 않은 경우 연결이 차단되었는지 여부를 차단합니다. <code>EventSource</code>는 다음 재연결, 마지막 이벤트의 ID를 전송. <code>data</code>, <code>comment</code>, <code>type</code>, <code>id</code>의 길이를 측정한 이벤트는 최소 16자 이상이며, 어떤 경우도 있습니다.</p>
<p>클라이언트보다 대량 데이터를 더 빨리 스트리밍하는 경로에 대해 <code>maxPendingDataLength</code> 옵션으로 제한을 올리거나 <code>0</code> 또는 <code>Infinity</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>@Sse('logs', { maxPendingDataLength: 64 * 1024 * 1024 })
logs(): Observable&lt;MessageEvent&gt; {
  // ...
}</code></pre>
<p><code>NaN</code>과 같은 숫자가 아닌 값은 <code>Number()</code>가 설정되지 않는 환경 변수를 만든다는 것입니다. 기본값을 가져옵니다.</p>
<h2 id="example">예제</h2>
<p>작업 예는 28 세 샘플에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/28-sse">↗ 28-sse sample</a></p>
`,
  en: `<p>Server-Sent Events (SSE) is a server push technology that enables a client to receive automatic updates from a server over an HTTP connection. Each notification is sent as a block of text terminated by a pair of newlines (see <a href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events">Server-sent events on MDN</a> to learn more).</p>
<blockquote>
<p><strong>Hint</strong> For Server-Sent Events in a complete application, streaming each user only the updates of their own projects, follow <a href="#/tutorials/project-management-api">Build a project-management API in Node.js</a>.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>To enable Server-Sent Events on a route (a route registered within a <strong>controller class</strong>), annotate the route handler with the <code>@Sse()</code> decorator.</p>
<pre data-lang="typescript"><code>@Sse('sse')
sse(): Observable&lt;MessageEvent&gt; {
  return interval(1000).pipe(map((_) =&gt; ({ data: { hello: 'world' } })));
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Sse()</code> decorator and the <code>MessageEvent</code> interface are imported from the <code>@nestjs/common</code> package, while <code>Observable</code>, <code>interval</code>, and <code>map</code> are imported from the <code>rxjs</code> package.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Server-Sent Events routes must return an <code>Observable</code> stream (or a <code>Promise</code> that resolves to one, as shown <a href="#/http/server-sent-events#client-disconnection">below</a>). To stream from an async generator, a <code>ReadableStream</code>, or a web <code>Response</code> instead, return it from a regular route: see <a href="#/http/streaming-responses">Streaming responses</a>.</p>
</blockquote>
<p>In the example above, we defined a route named <code>sse</code> that propagates real-time updates. Clients can listen to these events using the <a href="https://developer.mozilla.org/en-US/docs/Web/API/EventSource">EventSource API</a>.</p>
<p>The <code>sse()</code> method returns an <code>Observable</code> that emits multiple <code>MessageEvent</code> objects (in this example, a new <code>MessageEvent</code> every second). Each <code>MessageEvent</code> object should respect the following interface to match the specification:</p>
<pre data-lang="typescript"><code>export interface MessageEvent {
  data?: string | object;
  id?: string;
  type?: string;
  retry?: number;
  comment?: string;
}</code></pre>
<p>Object <code>data</code> is serialized to JSON. The <code>type</code> property is sent as the SSE <code>event</code> field, and <code>comment</code> is sent as a comment line, which <code>EventSource</code> clients ignore (useful, for example, as a keep-alive). If you don't set <code>id</code>, Nest assigns an incrementing ID to each event.</p>
<p>With this in place, you can create an instance of the <code>EventSource</code> class in your client-side application, passing the <code>/sse</code> route (which matches the path passed to the <code>@Sse()</code> decorator above) as a constructor argument.</p>
<p>An <code>EventSource</code> instance opens a persistent connection to an HTTP server, which sends events in <code>text/event-stream</code> format. The connection remains open until it's closed by calling <code>EventSource.close()</code>.</p>
<p>Once the connection is open, incoming messages from the server are delivered to your code in the form of events. If the incoming message has an <code>event</code> field, the triggered event has the same name as the field value. If no <code>event</code> field is present, a generic <code>message</code> event is fired (see the <a href="https://developer.mozilla.org/en-US/docs/Web/API/EventSource">EventSource documentation on MDN</a>).</p>
<pre data-lang="javascript"><code>const eventSource = new EventSource('/sse');
eventSource.onmessage = ({ data }) =&gt; {
  console.log('New message', JSON.parse(data));
};</code></pre>
<h2 id="status-code-and-headers">Status code and headers</h2>
<p>An <code>@Sse()</code> route sends the headers set with the <code>@Header()</code> decorator. Starting with NestJS v12.1.3, it also sends the status code that its handler or an interceptor sets on the response before the stream starts, and, on Fastify, the headers they set (Express already sent those). To set them in the handler, inject the response with the <code>@Res()</code> decorator and its <code>passthrough</code> option enabled:</p>
<pre data-lang="typescript"><code>@Sse('sse')
sse(@Res({ passthrough: true }) res: Response): Observable&lt;MessageEvent&gt; {
  res.status(202);
  res.header('x-version', '1.0.0');
  return interval(1000).pipe(map((_) =&gt; ({ data: { hello: 'world' } })));
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Res</code> is imported from the <code>@nestjs/common</code> package, and the <code>Response</code> type from the <code>express</code> package. On Fastify, use the <code>FastifyReply</code> type from the <code>fastify</code> package.</p>
</blockquote>
<h2 id="client-disconnection">Client disconnection</h2>
<p>When a client closes the SSE connection (e.g., with <code>eventSource.close()</code>), Nest automatically unsubscribes from the returned <code>Observable</code>. This stops the event stream and cleans up any associated resources, including the interval timer in the example above.</p>
<p>To run custom teardown logic when a client disconnects, use the <code>finalize</code> operator:</p>
<pre data-lang="typescript"><code>@Sse('sse')
sse(): Observable&lt;MessageEvent&gt; {
  return interval(1000).pipe(
    map((_) =&gt; ({ data: { hello: 'world' } })),
    finalize(() =&gt; console.log('Client disconnected')),
  );
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>finalize</code> operator (imported from <code>rxjs</code>) executes its callback whenever the <code>Observable</code> terminates: by completion, error, or unsubscription (which includes client disconnection). This makes it the right place to release external resources, such as database cursors or file handles, tied to the stream.</p>
</blockquote>
<p>An <code>@Sse()</code> handler can be asynchronous, returning a <code>Promise&lt;Observable&gt;</code> rather than an <code>Observable</code> directly. This is common when the stream needs expensive setup before the first event can be produced, such as opening a database cursor, acquiring a model session, or authorizing against a downstream service.</p>
<pre data-lang="typescript"><code>@Sse('stream')
async stream(): Promise&lt;Observable&lt;MessageEvent&gt;&gt; {
  const session = await createSession();

  return new Observable(subscriber =&gt; {
    // ...produce events from \`session\`
  });
}</code></pre>
<p>This leaves a gap. If the client disconnects <strong>while the promise is still resolving</strong>, Nest never subscribes to the returned <code>Observable</code>, because it doesn't start a producer whose consumer has already gone away. That's the right behavior for the stream, but it means the <code>Observable</code>'s teardown logic never runs, and anything allocated during setup (the <code>session</code> above) leaks.</p>
<p>To close that gap, inject the request's <code>AbortSignal</code> with the <code>@SseSignal()</code> decorator:</p>
<pre data-lang="typescript"><code>import { MessageEvent, Sse, SseSignal } from '@nestjs/common';
import { EMPTY, Observable } from 'rxjs';

@Sse('stream')
async stream(@SseSignal() signal: AbortSignal): Promise&lt;Observable&lt;MessageEvent&gt;&gt; {
  const session = await createSession();

  if (signal.aborted) {
    // The client disconnected during setup. The Observable below will never be
    // subscribed, so release the resource here.
    await session.close();
    return EMPTY;
  }

  return new Observable(subscriber =&gt; {
    const stream = session.start();
    stream.on('data', data =&gt; subscriber.next({ data }));

    return () =&gt; {
      stream.stop();
      session.close();
    };
  });
}</code></pre>
<h2 id="signal-lifetime">Signal lifetime</h2>
<p>The signal represents the lifetime of the <strong>SSE response</strong>, not only the connection. It's aborted once the stream terminates for any reason:</p>
<ul>
<li>the client disconnected;</li>
<li>the <code>Observable</code> completed;</li>
<li>the <code>Observable</code> errored.</li>
</ul>
<p>This makes the signal a single cleanup hook for the whole request. Instead of duplicating teardown across an <code>abort</code> listener and the <code>Observable</code>'s own teardown function, you can wire resources to the signal once and have them released on every exit path:</p>
<pre data-lang="typescript"><code>@Sse('stream')
async stream(@SseSignal() signal: AbortSignal): Promise&lt;Observable&lt;MessageEvent&gt;&gt; {
  // The signal aborts when the response ends, so the fetch is canceled whether
  // the client disconnected or the stream simply finished.
  const upstream = await fetch(UPSTREAM_URL, { signal });

  return new Observable(subscriber =&gt; {
    // ...
  });
}</code></pre>
<p>Because the signal also aborts on normal completion, <code>signal.aborted</code> is only meaningful as a "did the client go away?" check <strong>during setup</strong>, before the <code>Observable</code> is returned. At that point, the stream can't have completed yet, so an aborted signal unambiguously means the client disconnected.</p>
<blockquote>
<p><strong>Notice</strong> Cleanup wired to the <code>abort</code> event may run alongside the <code>Observable</code>'s teardown function, so make it idempotent.</p>
</blockquote>
<p>Inside a producer, you can also use the signal to end the stream when the client leaves:</p>
<pre data-lang="typescript"><code>return new Observable&lt;MessageEvent&gt;(subscriber =&gt; {
  const timer = setInterval(() =&gt; subscriber.next({ data: 'tick' }), 1000);
  const onAbort = () =&gt; subscriber.complete();

  signal.addEventListener('abort', onAbort, { once: true });

  return () =&gt; {
    clearInterval(timer);
    signal.removeEventListener('abort', onAbort);
  };
});</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@SseSignal()</code> is only populated on <code>@Sse()</code> routes; on any other route handler, it resolves to <code>undefined</code>. It works the same way on the Express and Fastify platforms.</p>
</blockquote>
<h2 id="slow-clients">Slow clients</h2>
<p>An <code>Observable</code> can't be paused, so events wait in memory for a client that isn't reading them. Once more than 4 million characters of event data are waiting for a client whose stream is backed up, Nest logs a warning and drops the connection as if the client had disconnected, which also unsubscribes from the <code>Observable</code>. An <code>EventSource</code> then reconnects, sending the ID of the last event it received. An event counts for the length of its <code>data</code>, <code>comment</code>, <code>type</code> and <code>id</code>, and for at least 16 characters, whatever it carries.</p>
<p>For a route that streams bulk data faster than its clients read, raise the limit with the <code>maxPendingDataLength</code> option, or set it to <code>0</code> or <code>Infinity</code> to lift it:</p>
<pre data-lang="typescript"><code>@Sse('logs', { maxPendingDataLength: 64 * 1024 * 1024 })
logs(): Observable&lt;MessageEvent&gt; {
  // ...
}</code></pre>
<p>A value that isn't a number, such as the <code>NaN</code> that <code>Number()</code> makes of an unset environment variable, gets the default.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/28-sse">28-sse sample</a>.</p>
`
})
