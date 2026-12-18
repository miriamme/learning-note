registerDocument("/websockets/interceptors", {
  ko: `<p>일반 인터셉터와 WebSocket 인터셉터와는 차이가 없습니다. 다음 예제는 수동으로 즉시 처리 된 방법 -scoped interceptor를 사용합니다. HTTP 기반 애플리케이션으로, Gateway-scoped interceptors (i.e., <code>@UseInterceptors()</code>)의 게이트웨이 클래스를 장식 할 수 있습니다. <code>app.useGlobalInterceptors()</code> 또는 <code>APP_INTERCEPTOR</code> 토큰으로 등록된 글로벌 인터셉터는 게이트웨이에 적용되며, <a href="#/interceptors">↗ regular interceptors</a></p>
<pre data-lang="typescript"><code>@UseInterceptors(new TransformInterceptor())
@SubscribeMessage('events')
handleEvent(client: Client, data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang="javascript"><code>@UseInterceptors(new TransformInterceptor())
@SubscribeMessage('events')
handleEvent(client, data) {
  const event = 'events';
  return { event, data };
}</code></pre>
`,
  en: `<p>There is no difference between <a href="#/interceptors">regular interceptors</a> and WebSocket interceptors. The following example uses a manually instantiated method-scoped interceptor. As with HTTP-based applications, you can also use gateway-scoped interceptors (i.e., decorate the gateway class with <code>@UseInterceptors()</code>). Global interceptors registered with <code>app.useGlobalInterceptors()</code> or the <code>APP_INTERCEPTOR</code> token apply to gateways as well.</p>
<pre data-lang="typescript"><code>@UseInterceptors(new TransformInterceptor())
@SubscribeMessage('events')
handleEvent(client: Client, data: unknown): WsResponse&lt;unknown&gt; {
  const event = 'events';
  return { event, data };
}</code></pre>
<pre data-lang="javascript"><code>@UseInterceptors(new TransformInterceptor())
@SubscribeMessage('events')
handleEvent(client, data) {
  const event = 'events';
  return { event, data };
}</code></pre>
`
})
