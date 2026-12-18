registerDocument("/microservices/guards", {
  ko: `<p>Microservice 가드는 일반 HTTP 애플리케이션 가드와 같은 방법을 작동한다. <code>HttpException</code> 대신 <code>RpcException</code>을 던지는 것이 유일한 차이점입니다. 가드가 <code>false</code>를 반환하면 Nest는 <code>RpcException</code>을 <code>Forbidden resource</code> 메시지로 던집니다. <a href="#/guards">↗ regular HTTP application guards</a></p>
<blockquote>
<p><code>RpcException</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 노출됩니다.</p>
</blockquote>
<h2 id="binding-guards">Binding 가드</h2>
<p>다음 예제는 방법경로 감시를 사용합니다. HTTP 기반 애플리케이션으로, 컨트롤러-경로 감시(즉, <code>@UseGuards()</code> 데코레이터와 컨트롤러 클래스를 접목)도 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@UseGuards(AuthGuard)
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UseGuards(AuthGuard)
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Global 가드는 메인 HTTP 애플리케이션에 등록되어 <code>inheritAppConfig</code> 옵션을 설정하지 않고 <a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에 연결된 마이크로서비스에 적용하지 않습니다. 구성을 공유합니다. <a href="#/faq/hybrid-application#sharing-configuration">↗ sharing configuration</a></p>
</blockquote>
`,
  en: `<p>Microservice guards work the same way as <a href="#/guards">regular HTTP application guards</a>. The only difference is that they should throw <code>RpcException</code> instead of <code>HttpException</code>. When a guard returns <code>false</code>, Nest throws an <code>RpcException</code> with the <code>Forbidden resource</code> message.</p>
<blockquote>
<p><strong>Hint</strong> The <code>RpcException</code> class is exposed from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="binding-guards">Binding guards</h2>
<p>The following example uses a method-scoped guard. As with HTTP-based applications, you can also use controller-scoped guards (i.e., prefix the controller class with a <code>@UseGuards()</code> decorator).</p>
<pre data-lang="typescript"><code>@UseGuards(AuthGuard)
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UseGuards(AuthGuard)
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Global guards registered on the main HTTP application don't apply to microservices connected to a <a href="#/faq/hybrid-application">hybrid application</a> unless you set the <code>inheritAppConfig</code> option. See <a href="#/faq/hybrid-application#sharing-configuration">sharing configuration</a>.</p>
</blockquote>
`
})
