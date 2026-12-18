registerDocument("/http/streaming-responses", {
  ko: `<p>라우트 핸들러는 웹 표준 <code>Response</code>, <code>ReadableStream</code> 또는 동기화 발전기와 같은 동기화 할 수 있습니다. Nest는 생산되고, backpressure와 함께 클라이언트가 멀리 갈 때 그것을 중지합니다. Express, Fastify 및 Node 어댑터와 동일하게 작동합니다.</p>
<p>생성하거나 메모리에 보관하는 동안 그것을 사용하는 동안의 답변을 위해 사용 : LLM의 토큰, 다른 API에 대한 요청, 큰 내보내기.</p>
<blockquote>
<p><strong>Hint</strong> 이 <code>@nestjs/core</code> 12.4.0 이상이 필요합니다. 이전 버전에서는, 이 값의 대부분은 빈 JSON 객체와 200에 응답됩니다.</p>
</blockquote>
<h2 id="returning-a-stream">스트림을 반환합니다.</h2>
<p>스트림의 가장 짧은 방법은 동기화 발전기입니다. 각 값은 클라이언트가 그것을 취할 수 있는 한 빨리 산출됩니다 :</p>
<pre data-lang="typescript"><code>@Get('story')
async *story() {
  for await (const token of this.llm.stream('Tell me a story')) {
    yield token;
  }
}</code></pre>
<p>이미 <code>Response</code>이 있다면, 반환하십시오. AI SDK의 <code>toTextStreamResponse()</code>는 하나가 반환되며 <code>fetch()</code>는 약속 또는 <code>Observable</code>로 하나가 해결됩니다. 클라이언트가 나타날 때 모델 통화를 중지하려면 클라이언트의 단선을 참조하십시오. <a href="#/http/streaming-responses#client-disconnection">↗ Client disconnection</a></p>
<pre data-lang="typescript"><code>@Post('chat')
chat(@Body() { messages }: ChatDto) {
  return streamText({ model, messages }).toTextStreamResponse();
}

@Get('quotes')
quotes() {
  return fetch('https://quotes.example.com/latest');
}</code></pre>
<p><code>ReadableStream</code>은 클라이언트가 왼쪽 때 한 번에 알고있는 것처럼 대부분의 제어를 제공합니다 (클라이언트 차단 참조) : <a href="#/http/streaming-responses#client-disconnection">↗ Client disconnection</a></p>
<pre data-lang="typescript"><code>@Get('ticker')
ticker() {
  let timer: NodeJS.Timeout;
  return new ReadableStream({
    start(controller) {
      timer = setInterval(() =&gt; controller.enqueue(\`\${Date.now()}\\n\`), 1000);
    },
    cancel() {
      clearInterval(timer);
    },
  });
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Response</code> 및 <code>ReadableStream</code>는 Node.js의 글로벌이므로 가져 오기가 없습니다.</p>
</blockquote>
<p><code>Symbol.asyncIterator</code> 메서드를 가진 다른 객체는, Node.js <code>Readable</code>를 그들 중 계산합니다. 배열, 설정 및 기타 동기화 iterables는 JSON으로 직렬화됩니다. 또한 Mongoose 쿼리와 같은 방법이 있음을 알 수 있습니다. 평소처럼 기다리는 것입니다.</p>
<h2 id="what-a-stream-can-yield">스트림을 수율 할 수 있는 것</h2>
<p>각 펑크는 그것의 유형에 따라 보내집니다:</p>
<table>
<thead>
<tr>
<th>Chunk</th>
<th>자주 묻는 질문</th>
<th>기본 <code>Content-Type</code></th>
</tr>
</thead>
<tbody><tr>
<td>문자열</td>
<td>UTF-8 텍스트</td>
<td><code>text/plain; charset=utf-8</code></td>
</tr>
<tr>
<td><code>Uint8Array</code>, <code>Buffer</code>, 기타 바이너리 데이터</td>
<td>그들은 바이트</td>
<td><code>application/octet-stream</code></td>
</tr>
<tr>
<td>다른 것</td>
<td>JSON (<a href="https://github.com/ndjson/ndjson-spec">NDJSON</a>)의 줄</td>
<td><code>application/x-ndjson</code></td>
</tr>
</tbody></table>
<p>첫번째 펑크는 기본 <code>Content-Type</code>을 결정합니다. <code>@Header()</code>로 설정하면, 우선순위가 걸립니다.</p>
<pre data-lang="typescript"><code>@Get('events')
@Header('Content-Type', 'text/event-stream')
async *events() {
  yield 'data: hello\\n\\n';
}</code></pre>
<p><code>undefined</code> 펑크는 아무것도 보내며 <code>JSON.stringify()</code>가 <code>BigInt</code>와 같은 펑크가 스트림을 실패합니다.</p>
<h2 id="status-and-headers">상태와 헤더</h2>
<p>발전기 또는 <code>ReadableStream</code>, <code>@HttpCode()</code> 및 <code>@Header()</code>는 다른 경로에 적용. 그것은 <code>POST</code>의 기본 상태를 포함, 이는 201: <code>@HttpCode(200)</code>를 추가하면 클라이언트가 200을 기대.</p>
<p><code>Response</code>은 전체 답이므로 상태와 헤더는 <code>@HttpCode()</code>, <code>@Header()</code>, 가드 또는 미들웨어가 설정하기 전에 그 세트를 통해 우선 순위를 잡습니다. 헤더는 CORS 헤더와 같은 장소에 머물지 않고 <code>Set-Cookie</code> 값이 이미 추가됩니다. <code>Content-Type</code>가 <code>application/octet-stream</code>로 전송되지 않고 <code>@Header()</code> 또는 미들웨어가 다른 것을 설정하지 않는 한 <code>Response</code>. <code>Response</code>은 항상 상태가 200을 가지고 있으므로 <code>@HttpCode()</code>는 그 효과가 없습니다.</p>
<pre data-lang="typescript"><code>@Post('jobs')
createJob() {
  // A 202, not the 201 of POST. CORS headers set earlier are kept.
  return new Response(this.jobs.progress(), {
    status: 202,
    headers: { 'Content-Type': 'application/x-ndjson' },
  });
}</code></pre>
<p>204 또는 응답.redirect()과 같은 <code>null</code>체와 응답은 상태와 헤더와 몸으로 전송됩니다.</p>
<p><code>fetch()</code> 응답의 몸을 반환하지만, 그 내용 인코딩 및 콘텐츠 길이 헤더를 남겨, 그 연결에 대한 이러한 설명과 함께, <code>Keep-Alive</code>. Nest는 <code>fetch()</code>에서 오는 응답에서 이러한 것을 떨어뜨리고, 그래서 당신은 그것으로 돌려보낼 수 있습니다. 새로운 응답 (upstream.body, 업스트림)과 같이 하나에서 빌드하는 응답은 당신이 그것을 준 헤더로 보내므로 자신을 떠나.</p>
<h2 id="errors">오류</h2>
<p>헤더는 <a href="#/exception-filters">예외 필터</a>가 전송되면 답변 할 수 없기 때문에 첫 번째 펑크를 기다립니다. 그래서 첫 번째 펑크의 오류는 라우트 핸들러의 다른 오류와 같습니다. 예외 필터를 통해 진행되며 클라이언트는 적절한 오류 응답을 얻습니다.</p>
<pre data-lang="typescript"><code>@Get('story')
async *story() {
  // Answered with a 404
  const story = await this.findStory();
  if (!story) {
    throw new NotFoundException();
  }
  yield* story.chapters;
}</code></pre>
<p>먼저 펑크 앞에 헤더를 보내려면, 예를 들어, 클라이언트가 연결이 열리기 때문에 빈 문자열을 먼저 출력합니다. 그 후, 오류는 더 이상 예외 필터에 도달 할 수 없습니다.</p>
<p>헤더가 전송되면 오류가 기록되고 연결이 종료되지 않고 abruptly 닫혀 있으므로 truncated 응답이 완료되면 실수가 될 수 없습니다 : <code>fetch()</code>는 신체를 읽는 동안 거부, <code>curl</code>는 오류를보고. 고객이 잘못되었는지 알고 있어야한다면, 어떤 스트림의 일부를 만들고, 발전기에서 오류를 직접 잡으십시오.</p>
<p>이미 읽은 신체 (예를 들어 <code>await response.text()</code>,) 또는 잠겨 수 없습니다, 그래서 그것은 아무것도 전송 대신 500 실패. async 발전기는 말할 수 없습니다: 그 끝에 달리는 것은 단순히 아무것도 보낼 것입니다.</p>
<h2 id="client-disconnection">Client 단선</h2>
<p>클라이언트가 멀리 갈 때, 또한 첫 번째 펑크 전에, Nest는 스트림을 중지, 그래서 지불 LLM 통화는 아무도에 대해 실행하지 않습니다 :</p>
<ul>
<li><code>ReadableStream</code>, 또는 <code>Response</code>의 몸은 취소되며 <code>cancel()</code>를 한 번에 호출합니다.</li>
<li>Node.js <code>Readable</code>이 파괴됩니다.</li>
<li>async generator's <code>return()</code>는 <code>finally</code> 블록을 실행하는 호출됩니다.</li>
</ul>
<pre data-lang="typescript"><code>@Get('story')
async *story() {
  const llm = await this.llm.connect();
  try {
    for await (const token of llm.stream('Tell me a story')) {
      yield token;
    }
  } finally {
    await llm.close();
  }
}</code></pre>
<blockquote>
<p>경고 JavaScript queues <code>return()</code>는 async generator의 다음 수율까지, 그래서 한 번만 기다리는 발전기는 정착을 기다리고 있습니다. 상류가 오랫동안 조용히 갈 수 있다면, 읽을 수 있는 스트림을 사용, 취소() 즉시 실행.</p>
</blockquote>
<p>스트림을 중지 항상 피드를 중지하지 않습니다. AI SDK의 <code>toTextStreamResponse()</code>의 응답을 취소하면, 그 끝에 모델 호출을 나타낸다. 그리고 그 후, <code>abortSignal</code>이 낙관되지 않는 한, 그 청구서에. 클라이언트가 나타날 때 전화를 중지하려면 취소()에서 구합니다.</p>
<pre data-lang="typescript"><code>@Post('chat')
chat(@Body() { messages }: ChatDto) {
  const abort = new AbortController();
  const answer = streamText({ model, messages, abortSignal: abort.signal });
  const reader = answer.textStream.getReader();
  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
      } else {
        controller.enqueue(value);
      }
    },
    cancel() {
      abort.abort();
    },
  });
}</code></pre>
<p><code>Response</code> 라이브러리에 대해 확인해보세요.</p>
<h2 id="slow-clients">느린 클라이언트</h2>
<p>다음 펑크는 클라이언트가 그것을 취할 때만 읽습니다. 그래서 서버의 메모리를 채우기 대신 천천히 생산자를 느리게 읽는 클라이언트. async 발전기는 단순히 <code>yield</code>에 일시적으로 일시적으로 유지되며 <code>ReadableStream</code>의 <code>pull()</code>는 호출되지 않습니다.</p>
<p>Nest와 클라이언트 사이의 것은 여전히 펑크를 다시 잡고있을 수 있습니다. nginx 버퍼와 같은 <a href="#/http/compression">압축</a> 미들웨어 및 프록시는 응답을 설정합니다. nginx의 경우 <code>X-Accel-Buffering: no</code> 헤더를 설정합니다.</p>
<h2 id="head-requests">HEAD 요청</h2>
<p><code>HEAD</code> 요청은 스트림을 보낼 수 없습니다 : 발전기가 시작되지 않으며 <code>ReadableStream</code>가 취소됩니다. NestJS v12.7부터 웹 스트림이 취소되기 전에 시작되므로 Node.js 스트림이 닫히는 것이 아닙니다. <code>Response</code>에 감싸인 발전기는 첫 번째 펑크로 뛰는 것입니다. 시작하면 발전기를 직접 돌려줍니다. 상태와 헤더는 평소대로 보내지만, 첫 번째 펑크가 결코 읽지 못합니다. 기본 <code>Content-Type</code> 답변 <code>application/octet-stream</code>에 의존하는 경로. <code>@Header()</code>로 설정하면 됩니다.</p>
<h2 id="interceptors">인터셉터</h2>
<p>인터셉터는 스트리밍 시작 전에 도달 한 단일 값으로 스트림을 볼 수 있습니다. <code>finalize()</code>과 <code>timeout()</code>가 스트림 앞에 왔다. 그리고 인터셉터는 펑크를 볼 수 없습니다. <a href="#/interceptors">↗ interceptor</a></p>
<p>스트림은 다른 무언가의 일부로 보내질 수 없습니다. 인터셉터가 일반 객체에 넣으면 <code>data</code> 키가 되기 때문에, Nest는 스트림을 보냅니다. 그곳을 찾아 다른 루트가 래퍼를 유지합니다. Nest는 1 레벨 깊이만 보입니다. 스트림 배열 된 심층적 또는 클래스의 인스턴스에 의해 개최 된 다른 값과 같은 serialized. interceptor는 또한 할 수 있습니다:</p>
<ul>
<li><code>tap()</code>과 같이 전달합니다.</li>
<li>다른 스트림으로 교체, 예를 들어, 먼저 읽고 각 펑크를 변경;</li>
<li>다른 값으로, 예고 또는 <code>null</code>과 같은, Nest는 대신 보내.</li>
</ul>
<p>인터셉터가 일반 값으로 전환되는 스트림은 JSON Round trip과 함께 예를 들어, async generator 또는 <code>ReadableStream</code>의 빈 JSON 객체로 전송됩니다. 전송되지 않는 핸들러의 스트림은 한 번 응답이 넘겨져 있으므로, 인터셉터는 그 후 그것을 읽고 계속 할 수 없습니다.</p>
<p><code>ClassSerializerInterceptor</code>과 <code>StandardSchemaSerializerInterceptor</code>는 각 객체를 출력하는 하나의 스트림을 대체하여 <code>@Exclude()</code>, <code>@Expose()</code> 그룹, <code>@Transform()</code>, 스키마가 JSON의 모든 라인에 적용합니다. 문자열과 바이너리 펑크는 <code>Response</code>과 Node.js <code>Readable</code>이 객체 모드에없는 <code>StandardSchemaSerializerInterceptor</code>가 스키마없이 경로에 혼자 스트림을 나타낸다. <a href="#/application/serialization">↗ serializes</a></p>
<p>내부 경계는 <code>ReadableStream</code> 또는 객체 모드 <code>Readable</code>의 장소에 동기화를받습니다. 클라이언트가 멀리 가고 <code>HEAD</code> 요청은 이 상호ceptors 없이 핸들러의 스트림을 중지합니다. <code>@Transform()</code>가 던져지기 때문에 직렬화에 실패한 객체는 스키마와 일치하지 않으며 다른 오류와 같은 스트림이 실패합니다. 첫 번째 펑크 전에 500과 연결이 종료되면 연결이 종료됩니다. <a href="#/http/streaming-responses#errors">↗ error</a></p>
<h2 id="handlers-that-use-res">@Res()를 사용하는 핸들러</h2>
<p><code>@Res()</code>과의 응답을 주입하는 핸들러는 스스로를 보내므로 Nest는 그것이 반환하는 것을 무시하고 발전기가 결코 시작되지 않습니다. <code>passthrough</code> 옵션으로 <code>@Res()</code>의 반환 스트림은 평소대로 보내집니다.</p>
<h2 id="choosing-how-to-stream">스트림을 선택하는 방법</h2>
<ul>
<li>여기에서 설명 된 스트림, 어떤 형식에서, <code>fetch()</code>과 읽는 시간에 생산 된 아무것도.</li>
<li><a href="#/http/server-sent-events">@Sse()</a> 이벤트는 <code>Observable</code>에서 <code>EventSource</code>로 전송되며 이벤트 ids와 재연결이 허용됩니다.</li>
<li><a href="#/http/file-upload#streaming-files">StreamableFile</a> 파일, <code>Content-Disposition</code> 및 <code>Content-Length</code>.</li>
</ul>
`,
  en: `<p>A route handler can return a web-standard <code>Response</code>, a <code>ReadableStream</code>, or an async iterable such as an async generator. Nest sends it as it is produced, with backpressure, and stops it when the client goes away. It works the same on the Express, Fastify, and Node adapters.</p>
<p>Use it for answers that take a while to produce or are too large to hold in memory: the tokens of an LLM, a request proxied to another API, a large export.</p>
<blockquote>
<p><strong>Hint</strong> This needs <code>@nestjs/core</code> 12.4.0 or later. On older versions, most of these values are answered with an empty JSON object and a 200.</p>
</blockquote>
<h2 id="returning-a-stream">Returning a stream</h2>
<p>The shortest way to stream is an async generator. Each value it yields is sent as soon as the client can take it:</p>
<pre data-lang="typescript"><code>@Get('story')
async *story() {
  for await (const token of this.llm.stream('Tell me a story')) {
    yield token;
  }
}</code></pre>
<p>If you already have a <code>Response</code>, return it. The AI SDK's <code>toTextStreamResponse()</code> returns one, and <code>fetch()</code> resolves to one, as a promise or an <code>Observable</code> of one works too. To stop the model call when the client leaves, see <a href="#/http/streaming-responses#client-disconnection">Client disconnection</a>:</p>
<pre data-lang="typescript"><code>@Post('chat')
chat(@Body() { messages }: ChatDto) {
  return streamText({ model, messages }).toTextStreamResponse();
}

@Get('quotes')
quotes() {
  return fetch('https://quotes.example.com/latest');
}</code></pre>
<p>A <code>ReadableStream</code> gives you the most control, as it knows at once when the client has left (see <a href="#/http/streaming-responses#client-disconnection">Client disconnection</a>):</p>
<pre data-lang="typescript"><code>@Get('ticker')
ticker() {
  let timer: NodeJS.Timeout;
  return new ReadableStream({
    start(controller) {
      timer = setInterval(() =&gt; controller.enqueue(\`\${Date.now()}\\n\`), 1000);
    },
    cancel() {
      clearInterval(timer);
    },
  });
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>Response</code> and <code>ReadableStream</code> are globals of Node.js, so there is nothing to import.</p>
</blockquote>
<p>Any other object with a <code>Symbol.asyncIterator</code> method counts as well, a Node.js <code>Readable</code> among them. Arrays, <code>Set</code>s, and other sync iterables are still serialized as JSON. A thenable that also has that method, such as a Mongoose query, is awaited as usual.</p>
<h2 id="what-a-stream-can-yield">What a stream can yield</h2>
<p>Each chunk is sent according to its type:</p>
<table>
<thead>
<tr>
<th>Chunk</th>
<th>Sent as</th>
<th>Default <code>Content-Type</code></th>
</tr>
</thead>
<tbody><tr>
<td>String</td>
<td>UTF-8 text</td>
<td><code>text/plain; charset=utf-8</code></td>
</tr>
<tr>
<td><code>Uint8Array</code>, <code>Buffer</code>, other binary data</td>
<td>The bytes as they are</td>
<td><code>application/octet-stream</code></td>
</tr>
<tr>
<td>Anything else</td>
<td>A line of JSON (<a href="https://github.com/ndjson/ndjson-spec">NDJSON</a>)</td>
<td><code>application/x-ndjson</code></td>
</tr>
</tbody></table>
<p>The first chunk decides the default <code>Content-Type</code>. Set your own with <code>@Header()</code>, which takes precedence:</p>
<pre data-lang="typescript"><code>@Get('events')
@Header('Content-Type', 'text/event-stream')
async *events() {
  yield 'data: hello\\n\\n';
}</code></pre>
<p>An <code>undefined</code> chunk sends nothing, and a chunk that <code>JSON.stringify()</code> rejects, such as a <code>BigInt</code>, fails the stream.</p>
<h2 id="status-and-headers">Status and headers</h2>
<p>With a generator or a <code>ReadableStream</code>, <code>@HttpCode()</code> and <code>@Header()</code> apply as on any other route. That includes the default status of <code>POST</code>, which is 201: add <code>@HttpCode(200)</code> if your clients expect a 200.</p>
<p>A <code>Response</code> is the whole answer, so its status and headers take precedence over those set before it, by <code>@HttpCode()</code>, <code>@Header()</code>, a guard, or a middleware. Headers it doesn't set stay in place, such as CORS headers, and its <code>Set-Cookie</code> values are added to the ones already there. A <code>Response</code> without a <code>Content-Type</code> is sent as <code>application/octet-stream</code>, unless a <code>@Header()</code> or a middleware has set another. A <code>Response</code> always has a status, 200 unless you set one, so <code>@HttpCode()</code> has no effect on it.</p>
<pre data-lang="typescript"><code>@Post('jobs')
createJob() {
  // A 202, not the 201 of POST. CORS headers set earlier are kept.
  return new Response(this.jobs.progress(), {
    status: 202,
    headers: { 'Content-Type': 'application/x-ndjson' },
  });
}</code></pre>
<p>A <code>Response</code> with a <code>null</code> body, such as a 204 or what <code>Response.redirect()</code> makes, is sent with its status and headers and no body.</p>
<p><code>fetch()</code> decodes the body of the response it returns, but leaves its <code>Content-Encoding</code> and <code>Content-Length</code> headers in place, along with those describing its connection, such as <code>Keep-Alive</code>. Nest drops these from a <code>Response</code> that comes from <code>fetch()</code>, so that you can return it as it is. A <code>Response</code> you build from one, as with <code>new Response(upstream.body, upstream)</code>, is sent with the headers you gave it, so leave those out yourself.</p>
<h2 id="errors">Errors</h2>
<p>The headers wait for the first chunk, because no exception filter can answer once they are sent. So an error before the first chunk is like any other error in a route handler: it goes through the <a href="#/exception-filters">exception filters</a>, and the client gets a proper error response.</p>
<pre data-lang="typescript"><code>@Get('story')
async *story() {
  // Answered with a 404
  const story = await this.findStory();
  if (!story) {
    throw new NotFoundException();
  }
  yield* story.chapters;
}</code></pre>
<p>To send the headers before the first chunk is ready, for example so that a client knows the connection is open, yield an empty string first. From then on, errors can no longer reach the exception filters.</p>
<p>Once the headers are sent, an error is logged, and the connection is closed abruptly rather than ended, so that a truncated answer cannot be mistaken for a complete one: <code>fetch()</code> rejects while reading the body, and <code>curl</code> reports an error. If your clients need to know what went wrong, make that part of what you stream, and catch the error yourself in the generator.</p>
<p>A body that has been read already (with <code>await response.text()</code>, for example) or that is locked can't be sent, so it fails with a 500 instead of sending nothing. An async generator can't tell: one that has run to its end simply sends nothing.</p>
<h2 id="client-disconnection">Client disconnection</h2>
<p>When the client goes away, also before the first chunk, Nest stops the stream, so that a paid LLM call doesn't run on for nobody:</p>
<ul>
<li>a <code>ReadableStream</code>, or the body of a <code>Response</code>, is cancelled, which calls its <code>cancel()</code> at once;</li>
<li>a Node.js <code>Readable</code> is destroyed;</li>
<li>an async generator's <code>return()</code> is called, which runs its <code>finally</code> blocks.</li>
</ul>
<pre data-lang="typescript"><code>@Get('story')
async *story() {
  const llm = await this.llm.connect();
  try {
    for await (const token of llm.stream('Tell me a story')) {
      yield token;
    }
  } finally {
    await llm.close();
  }
}</code></pre>
<blockquote>
<p><strong>Warning</strong> JavaScript queues <code>return()</code> until an async generator's next <code>yield</code>, so a generator waiting in an <code>await</code> stops only once that <code>await</code> settles. If an upstream can go quiet for a long time, use a <code>ReadableStream</code>, whose <code>cancel()</code> runs immediately.</p>
</blockquote>
<p>Stopping a stream doesn't always stop what feeds it. Cancelling the <code>Response</code> of the AI SDK's <code>toTextStreamResponse()</code>, for one, leaves the model call running to its end, and to its bill, unless its <code>abortSignal</code> is aborted. To stop the call when the client leaves, abort it from <code>cancel()</code>:</p>
<pre data-lang="typescript"><code>@Post('chat')
chat(@Body() { messages }: ChatDto) {
  const abort = new AbortController();
  const answer = streamText({ model, messages, abortSignal: abort.signal });
  const reader = answer.textStream.getReader();
  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
      } else {
        controller.enqueue(value);
      }
    },
    cancel() {
      abort.abort();
    },
  });
}</code></pre>
<p>Check this for any <code>Response</code> a library gives you.</p>
<h2 id="slow-clients">Slow clients</h2>
<p>The next chunk is read only when the client can take it, so a client that reads slowly slows the producer down instead of filling the server's memory. An async generator simply stays paused at its <code>yield</code>, and a <code>ReadableStream</code>'s <code>pull()</code> isn't called.</p>
<p>Something between Nest and the client can still hold chunks back. The <a href="#/http/compression">compression</a> middleware and proxies such as nginx buffer the response: for nginx, set the <code>X-Accel-Buffering: no</code> header.</p>
<h2 id="head-requests">HEAD requests</h2>
<p>A <code>HEAD</code> request doesn't send the stream: a generator doesn't even start, and a <code>ReadableStream</code> is cancelled. Starting with NestJS v12.7, a web stream is started before it is cancelled, so that a Node.js stream inside it is closed. A generator wrapped in a <code>Response</code> therefore runs up to its first chunk. Return the generator itself if starting it is expensive. The status and headers are sent as usual, but as the first chunk is never read, a route that relies on the default <code>Content-Type</code> answers <code>application/octet-stream</code>. Set it with <code>@Header()</code> if it matters.</p>
<h2 id="interceptors">Interceptors</h2>
<p>An <a href="#/interceptors">interceptor</a> sees the stream as a single value, which reaches it before streaming starts. So its <code>finalize()</code> and <code>timeout()</code> are over before the stream is, and interceptors don't see the chunks.</p>
<p>A stream can't be sent as part of something else. If an interceptor puts it in a plain object, as a global one that puts every result under a <code>data</code> key does, Nest sends the stream it finds there, and other routes keep their wrapper. Nest looks only one level deep: a stream nested deeper, or held by an instance of a class, is serialized like any other value. An interceptor can also:</p>
<ul>
<li>pass it on, as with <code>tap()</code>;</li>
<li>replace it with another stream, for example one that reads the first and changes each chunk;</li>
<li>return any other value, such as a notice or <code>null</code>, which Nest sends instead.</li>
</ul>
<p>A stream that an interceptor turns into a plain value, with a JSON round trip for example, is sent as that value: an empty JSON object for an async generator or a <code>ReadableStream</code>. A stream of the handler that isn't sent is stopped once the response is over, so an interceptor can't keep reading it after that.</p>
<p>The <code>ClassSerializerInterceptor</code> and the <code>StandardSchemaSerializerInterceptor</code> replace the stream with one that <a href="#/application/serialization">serializes</a> each object it yields, as it yields it, so that <code>@Exclude()</code>, <code>@Expose()</code> groups, <code>@Transform()</code>, and the schema apply to every line of JSON. Strings and binary chunks are sent as they are, as are a <code>Response</code> and a Node.js <code>Readable</code> that isn't in object mode, and the <code>StandardSchemaSerializerInterceptor</code> leaves the stream alone on a route without a schema.</p>
<p>An interceptor bound outside them receives an async iterable in place of a <code>ReadableStream</code> or an object-mode <code>Readable</code>. The client going away and a <code>HEAD</code> request stop the handler's stream as they would without these interceptors. An object that fails to serialize, because a <code>@Transform()</code> throws or the object doesn't match the schema, fails the stream like any other <a href="#/http/streaming-responses#errors">error</a>: with a 500 before the first chunk, and by closing the connection after it.</p>
<h2 id="handlers-that-use-res">Handlers that use @Res()</h2>
<p>A handler that injects the response with <code>@Res()</code> sends it itself, so Nest ignores what it returns, and a generator never starts. With the <code>passthrough</code> option of <code>@Res()</code>, the returned stream is sent as usual.</p>
<h2 id="choosing-how-to-stream">Choosing how to stream</h2>
<ul>
<li><strong>A stream</strong>, as described here, for anything produced over time, in any format, read with <code>fetch()</code>.</li>
<li><a href="#/http/server-sent-events"><strong><code>@Sse()</code></strong></a> for events sent to an <code>EventSource</code> from an <code>Observable</code>, with event ids and the reconnection they allow.</li>
<li><a href="#/http/file-upload#streaming-files"><strong><code>StreamableFile</code></strong></a> for files, with their <code>Content-Disposition</code> and <code>Content-Length</code>.</li>
</ul>
`
})
