registerDocument("/websockets/guards", {
  ko: `<p>WebSocket 가드와 일반 HTTP 애플리케이션 가드와 같은 기본 차이점이 없습니다. 유일한 차이는 <code>HttpException</code>을 던지는 대신 <code>WsException</code>를 던져야합니다. 가드가 <code>false</code>를 반환하면 Nest는 <code>WsException</code>를 메시지 <code>'Forbidden resource'</code>로 던집니다. <a href="#/guards">↗ regular HTTP application guards</a></p>
<blockquote>
<p><code>WsException</code> 클래스는 <code>@nestjs/websockets</code> 패키지에서 노출됩니다.</p>
</blockquote>
<h2 id="binding-guards">Binding 가드</h2>
<p>다음 예제는 방법경로 감시를 사용합니다. HTTP 기반 애플리케이션으로, Gateway-scoped 가드 (i.e., <code>@UseGuards()</code>)의 게이트웨이 클래스를 장식 할 수 있습니다. <code>app.useGlobalGuards()</code> 또는 <code>APP_GUARD</code> 토큰으로 등록 된 글로벌 가드는 게이트웨이에 적용되며,</p>
<pre data-lang="typescript"><code>@UseGuards(AuthGuard)
@SubscribeMessage('events')
handleEvent(client: Client, data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang="javascript"><code>@UseGuards(AuthGuard)
@SubscribeMessage('events')
handleEvent(client, data) {
  const event = 'events';
  return { event, data };
}</code></pre>
`,
  en: `<p>There is no fundamental difference between WebSocket guards and <a href="#/guards">regular HTTP application guards</a>. The only difference is that instead of throwing <code>HttpException</code>, you should throw <code>WsException</code>. If a guard returns <code>false</code>, Nest throws a <code>WsException</code> with the message <code>'Forbidden resource'</code>.</p>
<blockquote>
<p><strong>Hint</strong> The <code>WsException</code> class is exposed from the <code>@nestjs/websockets</code> package.</p>
</blockquote>
<h2 id="binding-guards">Binding guards</h2>
<p>The following example uses a method-scoped guard. As with HTTP-based applications, you can also use gateway-scoped guards (i.e., decorate the gateway class with <code>@UseGuards()</code>). Global guards registered with <code>app.useGlobalGuards()</code> or the <code>APP_GUARD</code> token apply to gateways as well.</p>
<pre data-lang="typescript"><code>@UseGuards(AuthGuard)
@SubscribeMessage('events')
handleEvent(client: Client, data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang="javascript"><code>@UseGuards(AuthGuard)
@SubscribeMessage('events')
handleEvent(client, data) {
  const event = 'events';
  return { event, data };
}</code></pre>
`
})
