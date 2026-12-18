registerDocument("/microservices/interceptors", {
  ko: `<p>Microservice interceptors는 정규적인 interceptors와 동일한 방법을 일합니다. 다음 예제는 수동으로 즉시 처리 된 방법 -scoped interceptor를 사용합니다. HTTP 기반 애플리케이션으로, 컨트롤러-경로 인터셉터(i.e., <code>@UseInterceptors()</code> 데코레이터와 컨트롤러 클래스를 접목)도 사용할 수 있습니다. <a href="#/interceptors">↗ regular interceptors</a></p>
<pre data-lang="typescript"><code>@UseInterceptors(new TransformInterceptor())
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UseInterceptors(new TransformInterceptor())
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Global Interceptors는 메인 HTTP 애플리케이션에 등록되어 <code>inheritAppConfig</code> 옵션을 설정하지 않고 <a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에 연결된 마이크로서비스에 적용하지 않습니다. 구성을 공유합니다. <a href="#/faq/hybrid-application#sharing-configuration">↗ sharing configuration</a></p>
</blockquote>
`,
  en: `<p>Microservice interceptors work the same way as <a href="#/interceptors">regular interceptors</a>. The following example uses a manually instantiated method-scoped interceptor. As with HTTP-based applications, you can also use controller-scoped interceptors (i.e., prefix the controller class with a <code>@UseInterceptors()</code> decorator).</p>
<pre data-lang="typescript"><code>@UseInterceptors(new TransformInterceptor())
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UseInterceptors(new TransformInterceptor())
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Global interceptors registered on the main HTTP application don't apply to microservices connected to a <a href="#/faq/hybrid-application">hybrid application</a> unless you set the <code>inheritAppConfig</code> option. See <a href="#/faq/hybrid-application#sharing-configuration">sharing configuration</a>.</p>
</blockquote>
`
})
