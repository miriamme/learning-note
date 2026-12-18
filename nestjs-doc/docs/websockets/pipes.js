registerDocument("/websockets/pipes", {
  ko: `<p>일반 파이프와 WebSocket 파이프의 기본 차이는 없습니다. 유일한 차이는 <code>HttpException</code>을 던지는 대신 <code>WsException</code>를 던져야합니다. <code>WsException</code>만 클라이언트에 자신의 메시지에 도달합니다. <code>BadRequestException</code>를 포함한 다른 예외는 기본적으로 생성 된 검증 파이프가 발생한다는 점에서 <code>'Internal server error'</code>로 클라이언트에보고됩니다. <a href="#/pipes">↗ regular pipes</a></p>
<blockquote>
<p><code>WsException</code> 클래스는 <code>@nestjs/websockets</code> 패키지에서 노출됩니다.</p>
</blockquote>
<h2 id="binding-pipes">Binding 파이프</h2>
<p>다음 예제는 수동으로 즉석 방법 - scoped 파이프를 사용합니다. HTTP 기반 애플리케이션과 마찬가지로 Gateway-scoped 파이프 (즉, <code>@UsePipes()</code>)의 게이트웨이 클래스를 장식 할 수 있습니다. <code>app.useGlobalPipes()</code> 또는 <code>APP_PIPE</code> 토큰으로 등록 된 글로벌 파이프는 게이트웨이뿐만 아니라 적용합니다.</p>
<pre data-lang="typescript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new WsException(errors) }))
@SubscribeMessage('events')
handleEvent(client: Client, data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new WsException(errors) }))
@SubscribeMessage('events')
handleEvent(client, data) {
  const event = 'events';
  return { event, data };
}</code></pre>
<p>방법, 게이트웨이 및 글로벌스코프 파이프는 메시지 핸들러의 모든 매개 변수를 위해 실행됩니다. 메시지를 전달하거나 검증하려면 payload만, 대신 매개 변수 레벨에 파이프를 바인딩, 예를 들어, <code>@MessageBody(new ParseIntPipe())</code> 또는 <code>@MessageBody('id', ParseIntPipe)</code>.</p>
<h2 id="schema-based-validation">Schema 기반 검증</h2>
<p>HTTP 매개 변수의 데코레이터처럼 <code>@MessageBody()</code>은 <code>schema</code> 속성을 가진 옵션 객체를 허용합니다. <code>schema</code>는 Zod, Valibot, ArkType과 같은 모든 표준 Schema 호환 라이브러리에서 올 수 있습니다. 내장 <code>StandardSchemaValidationPipe</code>는 <code>schema</code>에 대한 페이로드를 검증하고 <code>schema</code>없이 파라미터를 전달합니다. 자세한 내용은 <a href="#/application/validation#schema-based-validation">Schema 기반 검증</a>을 참조하십시오. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang="typescript"><code>@UsePipes(
  new StandardSchemaValidationPipe({
    exceptionFactory: (issues) =&gt; new WsException(issues),
  }),
)
@SubscribeMessage('events')
handleEvent(@MessageBody({ schema: createEventSchema }) data: CreateEventDto) {
  return data;
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(
  new StandardSchemaValidationPipe({
    exceptionFactory: (issues) =&gt; new WsException(issues),
  }),
)
@Bind(MessageBody({ schema: createEventSchema }))
@SubscribeMessage('events')
handleEvent(data) {
  return data;
}</code></pre>
<p>단일 속성을 추출하고 그것을 검증하려면 속성 키가 먼저 통과하십시오 : <code>@MessageBody('id', { schema: z.number() })</code>.</p>
`,
  en: `<p>There is no fundamental difference between <a href="#/pipes">regular pipes</a> and WebSocket pipes. The only difference is that instead of throwing <code>HttpException</code>, you should throw <code>WsException</code>. Only a <code>WsException</code> reaches the client with its own message. Any other exception, including the <code>BadRequestException</code> that the built-in validation pipes throw by default, is reported to the client as <code>'Internal server error'</code>.</p>
<blockquote>
<p><strong>Hint</strong> The <code>WsException</code> class is exposed from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<h2 id="binding-pipes">Binding pipes</h2>
<p>The following example uses a manually instantiated method-scoped pipe. As with HTTP-based applications, you can also use gateway-scoped pipes (i.e., decorate the gateway class with <code>@UsePipes()</code>). Global pipes registered with <code>app.useGlobalPipes()</code> or the <code>APP_PIPE</code> token apply to gateways as well.</p>
<pre data-lang="typescript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new WsException(errors) }))
@SubscribeMessage('events')
handleEvent(client: Client, data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new WsException(errors) }))
@SubscribeMessage('events')
handleEvent(client, data) {
  const event = 'events';
  return { event, data };
}</code></pre>
<p>Method-, gateway-, and global-scoped pipes run for every parameter of the message handler. To transform or validate only the message payload, bind the pipe at the parameter level instead, e.g., <code>@MessageBody(new ParseIntPipe())</code> or <code>@MessageBody('id', ParseIntPipe)</code>.</p>
<h2 id="schema-based-validation">Schema-based validation</h2>
<p>Like the HTTP parameter decorators, <code>@MessageBody()</code> accepts an options object with a <code>schema</code> property. The schema can come from any <a href="https://standardschema.dev/">Standard Schema</a> compatible library, such as Zod, Valibot, or ArkType. The built-in <code>StandardSchemaValidationPipe</code> validates the payload against that schema, and passes parameters without a schema through unchanged. See <a href="#/application/validation#schema-based-validation">Schema-based validation</a> for details.</p>
<pre data-lang="typescript"><code>@UsePipes(
  new StandardSchemaValidationPipe({
    exceptionFactory: (issues) =&gt; new WsException(issues),
  }),
)
@SubscribeMessage('events')
handleEvent(@MessageBody({ schema: createEventSchema }) data: CreateEventDto) {
  return data;
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(
  new StandardSchemaValidationPipe({
    exceptionFactory: (issues) =&gt; new WsException(issues),
  }),
)
@Bind(MessageBody({ schema: createEventSchema }))
@SubscribeMessage('events')
handleEvent(data) {
  return data;
}</code></pre>
<p>To extract a single property and validate it, pass the property key first: <code>@MessageBody('id', { schema: z.number() })</code>.</p>
`
})
