registerDocument("/microservices/pipes", {
  ko: `<p>Microservice 파이프는 일반 파이프와 같은 방법을 작동한다. <code>HttpException</code> 대신 <code>RpcException</code>을 던지는 것이 유일한 차이점입니다. 사용자 정의 예외 필터가 처리되지 않고 <code>HttpException</code>는 메시지 처리 중에 발생하며 클라이언트가 일반적인 <code>Internal server error</code> 메시지로 도달합니다. <a href="#/pipes">↗ regular pipes</a></p>
<blockquote>
<p><code>RpcException</code> 클래스는 <code>@nestjs/microservices</code> 패키지에서 노출됩니다.</p>
</blockquote>
<h2 id="binding-pipes">Binding 파이프</h2>
<p>다음 예제는 수동으로 즉석 방법 - scoped 파이프를 사용합니다. <code>exceptionFactory</code> 옵션은 <code>ValidationPipe</code>가 기본 <code>BadRequestException</code> 대신 <code>RpcException</code>를 던집니다. HTTP 기반 애플리케이션과 마찬가지로 Controller-scoped 파이프 (즉, <code>@UsePipes()</code> 데코레이터와 컨트롤러 클래스를 접목)도 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new RpcException(errors) }))
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new RpcException(errors) }))
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<p><code>@Payload()</code> 데코레이터는 <code>schema</code> 옵션을 수락합니다. <code>StandardSchemaValidationPipe</code> (<code>@nestjs/common</code>에서 내보내기)은 표준 슈마 (예 : Zod <code>schema</code>)에 대한 페이로드를 검증합니다. 동일한 방식으로 <code>exceptionFactory</code> 옵션을 구성하므로 유효 오류가 <code>RpcException</code>로 던져집니다. <a href="#/application/validation#schema-based-validation">↗ Standard Schema</a></p>
<pre data-lang="typescript"><code>@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new RpcException(issues) }))
@MessagePattern({ cmd: 'sum' })
accumulate(@Payload({ schema: z.array(z.number()) }) data: number[]): number {
  return data.reduce((a, b) =&gt; a + b, 0);
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new RpcException(issues) }))
@Bind(Payload({ schema: z.array(z.number()) }))
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return data.reduce((a, b) =&gt; a + b, 0);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Global Pipe는 메인 HTTP 애플리케이션에 등록되어 <code>inheritAppConfig</code> 옵션을 설정하지 않고 <a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에 연결된 마이크로서비스에 적용하지 않습니다. 구성을 공유합니다. <a href="#/faq/hybrid-application#sharing-configuration">↗ sharing configuration</a></p>
</blockquote>
`,
  en: `<p>Microservice pipes work the same way as <a href="#/pipes">regular pipes</a>. The only difference is that they should throw <code>RpcException</code> instead of <code>HttpException</code>. Unless a custom exception filter handles it, an <code>HttpException</code> thrown during message handling reaches the client as a generic <code>Internal server error</code> message.</p>
<blockquote>
<p><strong>Hint</strong> The <code>RpcException</code> class is exposed from the <code>@nestjs/microservices</code> package.</p>
</blockquote>
<h2 id="binding-pipes">Binding pipes</h2>
<p>The following example uses a manually instantiated method-scoped pipe. The <code>exceptionFactory</code> option makes <code>ValidationPipe</code> throw an <code>RpcException</code> instead of its default <code>BadRequestException</code>. As with HTTP-based applications, you can also use controller-scoped pipes (i.e., prefix the controller class with a <code>@UsePipes()</code> decorator).</p>
<pre data-lang="typescript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new RpcException(errors) }))
@MessagePattern({ cmd: 'sum' })
accumulate(data: number[]): number {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(new ValidationPipe({ exceptionFactory: (errors) =&gt; new RpcException(errors) }))
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return (data || []).reduce((a, b) =&gt; a + b);
}</code></pre>
<p>The <code>@Payload()</code> decorator also accepts a <code>schema</code> option, which lets <code>StandardSchemaValidationPipe</code> (exported from <code>@nestjs/common</code>) validate the payload against a <a href="#/application/validation#schema-based-validation">Standard Schema</a> (e.g., a Zod schema). Configure its <code>exceptionFactory</code> option in the same way, so that validation errors are thrown as <code>RpcException</code>:</p>
<pre data-lang="typescript"><code>@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new RpcException(issues) }))
@MessagePattern({ cmd: 'sum' })
accumulate(@Payload({ schema: z.array(z.number()) }) data: number[]): number {
  return data.reduce((a, b) =&gt; a + b, 0);
}</code></pre>
<pre data-lang="javascript"><code>@UsePipes(new StandardSchemaValidationPipe({ exceptionFactory: (issues) =&gt; new RpcException(issues) }))
@Bind(Payload({ schema: z.array(z.number()) }))
@MessagePattern({ cmd: 'sum' })
accumulate(data) {
  return data.reduce((a, b) =&gt; a + b, 0);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Global pipes registered on the main HTTP application don't apply to microservices connected to a <a href="#/faq/hybrid-application">hybrid application</a> unless you set the <code>inheritAppConfig</code> option. See <a href="#/faq/hybrid-application#sharing-configuration">sharing configuration</a>.</p>
</blockquote>
`
})
