registerDocument("/faq/http-adapter", {
  ko: `<p>Occasionally, Nest Application context 내에서 HTTP Server를 언젠가 설정하거나 외부에서 액세스할 필요가 있습니다.</p>
<p>모든 기본 (platform-specific) HTTP 서버 또는 라이브러리 인스턴스 (예를들면 Express 또는 Fastify)는 어댑터에 감싸입니다. 어댑터는 글로벌 프로바이더로 등록되어 있으므로 애플리케이션 컨텍스트에서 검색하거나 다른 프로바이더로 주입 할 수 있습니다.</p>
<h2 id="outside-application-context-strategy">외부 애플리케이션 컨텍스트 전략</h2>
<p>애플리케이션 컨텍스트의 외부에서 <code>HttpAdapter</code>에 대한 참조를 얻으려면 <code>getHttpAdapter()</code> 메소드를 호출하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
const httpAdapter = app.getHttpAdapter();</code></pre>
<h2 id="as-injectable">주입 가능한 것과 같이</h2>
<p>애플리케이션 컨텍스트 내에서 <code>HttpAdapterHost</code>에 대한 참조를 얻으려면 다른 프로바이더 (예를 들어, constructor injection을 사용하여)와 같은 주입하십시오.</p>
<pre data-lang="typescript"><code>export class CatsService {
  constructor(private adapterHost: HttpAdapterHost) {}
}</code></pre>
<pre data-lang="javascript"><code>@Dependencies(HttpAdapterHost)
export class CatsService {
  constructor(adapterHost) {
    this.adapterHost = adapterHost;
  }
}</code></pre>
<blockquote>
<p><code>HttpAdapterHost</code>는 <code>@nestjs/core</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>HttpAdapterHost</code>은 실제 <code>HttpAdapter</code>가 아닙니다. 실제 <code>HttpAdapter</code> 인스턴스를 얻으려면 <code>httpAdapter</code> 속성을 읽어보십시오.</p>
<pre data-lang="typescript"><code>const adapterHost = app.get(HttpAdapterHost);
const httpAdapter = adapterHost.httpAdapter;</code></pre>
<p><code>httpAdapter</code>은 언더리닝 프레임워크를 감싸는 HTTP 어댑터 인스턴스입니다. <code>ExpressAdapter</code>, <code>FastifyAdapter</code>, <code>NodeAdapter</code>(모든 <code>AbstractHttpAdapter</code> 확장)의 인스턴스입니다.</p>
<p>어댑터 객체는 HTTP 서버와 상호 작용하는 여러 가지 방법을 노출합니다. 라이브러리 인스턴스(예: Express 인스턴스, <code>NodeRouter</code> 요청 청취자( Node adapter)에 직접 액세스하려면 <code>getInstance()</code> 메소드를 호출하십시오.</p>
<pre data-lang="typescript"><code>const instance = httpAdapter.getInstance();</code></pre>
<h2 id="listening-event">Listening 이벤트</h2>
<p>서버가 수신 요청을 듣는 경우 코드를 실행하려면 <code>listen$</code> 스트림에 가입하십시오.</p>
<pre data-lang="typescript"><code>this.httpAdapterHost.listen$.subscribe(() =&gt;
  console.log('HTTP server is listening'),
);</code></pre>
<p><code>HttpAdapterHost</code>은 현재 <code>listening</code>인 경우 <code>listening</code> boolean 속성을 노출합니다.</p>
<pre data-lang="typescript"><code>if (this.httpAdapterHost.listening) {
  console.log('HTTP server is listening');
}</code></pre>
`,
  en: `<p>Occasionally, you may need to access the underlying HTTP server, either from within the Nest application context or from outside of it.</p>
<p>Every native (platform-specific) HTTP server or library instance (e.g., Express or Fastify) is wrapped in an <strong>adapter</strong>. The adapter is registered as a globally available provider, so you can retrieve it from the application context or inject it into other providers.</p>
<h2 id="outside-application-context-strategy">Outside application context strategy</h2>
<p>To get a reference to the <code>HttpAdapter</code> from outside of the application context, call the <code>getHttpAdapter()</code> method:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
const httpAdapter = app.getHttpAdapter();</code></pre>
<h2 id="as-injectable">As injectable</h2>
<p>To get a reference to the <code>HttpAdapterHost</code> from within the application context, inject it like any other provider (e.g., using constructor injection):</p>
<pre data-lang="typescript"><code>export class CatsService {
  constructor(private adapterHost: HttpAdapterHost) {}
}</code></pre>
<pre data-lang="javascript"><code>@Dependencies(HttpAdapterHost)
export class CatsService {
  constructor(adapterHost) {
    this.adapterHost = adapterHost;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>HttpAdapterHost</code> is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>The <code>HttpAdapterHost</code> is <strong>not</strong> an actual <code>HttpAdapter</code>. To get the actual <code>HttpAdapter</code> instance, read its <code>httpAdapter</code> property:</p>
<pre data-lang="typescript"><code>const adapterHost = app.get(HttpAdapterHost);
const httpAdapter = adapterHost.httpAdapter;</code></pre>
<p>The <code>httpAdapter</code> is the HTTP adapter instance that wraps the underlying framework. It is an instance of <code>ExpressAdapter</code>, <code>FastifyAdapter</code>, or <code>NodeAdapter</code> (all of them extend <code>AbstractHttpAdapter</code>).</p>
<p>The adapter object exposes several methods for interacting with the HTTP server. To access the library instance (e.g., the Express instance, or the <code>NodeRouter</code> request listener on the Node adapter) directly, call the <code>getInstance()</code> method:</p>
<pre data-lang="typescript"><code>const instance = httpAdapter.getInstance();</code></pre>
<h2 id="listening-event">Listening event</h2>
<p>To run code when the server starts listening for incoming requests, subscribe to the <code>listen$</code> stream:</p>
<pre data-lang="typescript"><code>this.httpAdapterHost.listen$.subscribe(() =&gt;
  console.log('HTTP server is listening'),
);</code></pre>
<p>The <code>HttpAdapterHost</code> also exposes a <code>listening</code> boolean property that indicates whether the server is currently listening:</p>
<pre data-lang="typescript"><code>if (this.httpAdapterHost.listening) {
  console.log('HTTP server is listening');
}</code></pre>
`
})
