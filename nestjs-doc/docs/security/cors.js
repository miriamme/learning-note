registerDocument("/security/cors", {
  ko: `<p>Cross-origin 리소스 공유 (CORS)는 다른 도메인에서 요청할 수 있는 리소스를 허용하는 메커니즘입니다. 언더의 Nest는 Express <a href="https://github.com/expressjs/cors">cors</a> Package 또는 Fastify <a href="https://github.com/fastify/fastify-cors">@fastify/cors</a> Package를 사용하여 언더리닝 플랫폼에 따라 사용합니다. 이 패키지는 요구 사항에 맞게 사용자 정의 할 수 있는 다양한 옵션을 제공합니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>CORS를 활성화하려면 Nest 애플리케이션 객체의 <code>enableCors()</code> 메소드를 호출합니다.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.enableCors();
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p><code>enableCors()</code> 방법은 선택적 구성 객체를 사용합니다. 해당 이용 가능한 속성은 공식 CORS 구성 옵션 문서에 설명되어 있습니다. 또는, 각 요청에 대한 구성 객체를 컴파일하는 콜백 함수를 전달합니다. <a href="https://github.com/expressjs/cors#configuration-options">↗ CORS configuration options</a> <a href="https://github.com/expressjs/cors#customizing-cors-settings-dynamically-per-request">↗ callback function</a></p>
<p><code>create()</code> 방법의 옵션 객체를 통해 CORS를 활성화 할 수 있습니다. <code>cors</code> 속성을 <code>true</code>로 설정하여 기본 설정으로 CORS를 활성화하거나 CORS 구성 객체를 전달하거나 <code>cors</code> 속성 값으로 콜백 함수를 전달하여 동작을 사용자 정의합니다. <a href="https://github.com/expressjs/cors#configuration-options">↗ CORS configuration object</a> <a href="https://github.com/expressjs/cors#customizing-cors-settings-dynamically-per-request">↗ callback function</a></p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, { cors: true });
await app.listen(process.env.PORT ?? 3000);</code></pre>
<h2 id="default-allowed-origins">기본 허용 된 기원</h2>
<p><code>origin</code> 옵션이 없는 <code>enableCors()</code> 또는 <code>cors: true</code>로 모든 어댑터 응답 요청은 <code>Access-Control-Allow-Origin: *</code>로 <code>origin</code>에서 요청합니다. 모든 웹 사이트는 방문자의 브라우저에서 API를 호출하고 응답을 읽을 수 있습니다. 브라우저는 쿠키 또는 HTTP 인증을 수행하는 요청에 응답을 공유하지 않지만, 요청은 방문자 네트워크에서 온, 그래서 IP 수당 뒤에 네트워크 위치를 신뢰하는 API는, 어떤 사이트에서 읽을 수 있습니다.</p>
<p>자신의 프론트엔드에서만 요청을 받아, 그들의 기원을 나열합니다.</p>
<pre data-lang="typescript"><code>app.enableCors({
  origin: ['https://app.example.com', 'https://admin.example.com'],
});</code></pre>
<blockquote>
<p>경고 <code>origin: true</code>과 <code>credentials: true</code>를 결합하지 마십시오. <code>origin: true</code>은 요청의 <code>Origin</code> 헤더를 다시 정정하여, 웹 사이트가 서명된 사용자를 대신하여 정정된 요청을 보내며 응답을 읽을 수 있습니다.</p>
</blockquote>
<h2 id="default-allowed-methods">기본 허용 방법</h2>
<p>두 패키지는 동일한 기본을 공유하지 않습니다, 그래서 <code>enableCors()</code> 옵션은 두 플랫폼에서 동일한 <code>Access-Control-Allow-Methods</code> 광고를하지 않습니다. Express <a href="https://github.com/expressjs/cors">cors</a> 패키지는 <code>GET,HEAD,PUT,PATCH,POST,DELETE</code>를 답하며 <a href="https://github.com/fastify/fastify-cors">@fastify/cors</a>는 CORS-safelisted 메소드만 답합니다. <code>GET,HEAD,POST</code>. <a href="https://fetch.spec.whatwg.org/#methods">↗ CORS-safelisted methods</a></p>
<blockquote>
<p>Fastify에 경고, 크로스 라이진 <code>PUT</code>, <code>PATCH</code>, 또는 <code>DELETE</code>는 당신이 방법을 직접 나열하지 않는 한 미리 빛 단계에서 거부됩니다. 동일한 응용 코드는 Express에서 작동합니다.</p>
</blockquote>
<p>패키지는 동일한 <code>methods</code> 옵션을 읽기 때문에 API가 안전한 목록 밖에서 다른 소스에서 호출 될 때마다 명시적으로 정의하십시오. <code>enableCors()</code>에 의해 허용되며 <code>create()</code> 옵션 객체의 <code>cors</code> 속성에 의해 사용됩니다.</p>
<pre data-lang="typescript"><code>app.enableCors({
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
});</code></pre>
`,
  en: `<p>Cross-origin resource sharing (CORS) is a mechanism that allows resources to be requested from another domain. Under the hood, Nest uses the Express <a href="https://github.com/expressjs/cors">cors</a> package or the Fastify <a href="https://github.com/fastify/fastify-cors">@fastify/cors</a> package, depending on the underlying platform. These packages provide various options that you can customize to your requirements.</p>
<h2 id="getting-started">Getting started</h2>
<p>To enable CORS, call the <code>enableCors()</code> method on the Nest application object.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.enableCors();
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>The <code>enableCors()</code> method takes an optional configuration object. Its available properties are described in the official <a href="https://github.com/expressjs/cors#configuration-options">CORS configuration options</a> documentation. Alternatively, pass a <a href="https://github.com/expressjs/cors#customizing-cors-settings-dynamically-per-request">callback function</a> that computes the configuration object for each request.</p>
<p>You can also enable CORS through the options object of the <code>create()</code> method. Set the <code>cors</code> property to <code>true</code> to enable CORS with default settings, or pass a <a href="https://github.com/expressjs/cors#configuration-options">CORS configuration object</a> or <a href="https://github.com/expressjs/cors#customizing-cors-settings-dynamically-per-request">callback function</a> as the <code>cors</code> property value to customize its behavior.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule, { cors: true });
await app.listen(process.env.PORT ?? 3000);</code></pre>
<h2 id="default-allowed-origins">Default allowed origins</h2>
<p>Without an <code>origin</code> option, as with <code>enableCors()</code> or <code>cors: true</code>, every adapter answers requests from any origin with <code>Access-Control-Allow-Origin: *</code>. Any website can then call your API from a visitor's browser and read the responses. The browser won't share responses to requests that carry cookies or HTTP authentication, but the requests come from the visitor's network, so an API that trusts its network location, such as an intranet service or one behind an IP allowlist, can be read from any site.</p>
<p>To accept requests only from your own frontends, list their origins:</p>
<pre data-lang="typescript"><code>app.enableCors({
  origin: ['https://app.example.com', 'https://admin.example.com'],
});</code></pre>
<blockquote>
<p><strong>Warning</strong> Don't combine <code>origin: true</code> with <code>credentials: true</code>. <code>origin: true</code> echoes back the request's <code>Origin</code> header, so any website could send authenticated requests on behalf of a signed-in user and read the responses.</p>
</blockquote>
<h2 id="default-allowed-methods">Default allowed methods</h2>
<p>The two packages do not share the same defaults, so <code>enableCors()</code> with no options does not advertise the same <code>Access-Control-Allow-Methods</code> on both platforms. The Express <a href="https://github.com/expressjs/cors">cors</a> package answers <code>GET,HEAD,PUT,PATCH,POST,DELETE</code>, while <a href="https://github.com/fastify/fastify-cors">@fastify/cors</a> answers only the <a href="https://fetch.spec.whatwg.org/#methods">CORS-safelisted methods</a>: <code>GET,HEAD,POST</code>.</p>
<blockquote>
<p><strong>Warning</strong> On Fastify, a cross-origin <code>PUT</code>, <code>PATCH</code>, or <code>DELETE</code> is rejected at the preflight stage unless you list the method yourself. The same application code works on Express.</p>
</blockquote>
<p>Both packages read the same <code>methods</code> option, so define it explicitly whenever your API is called from another origin with a method outside the safelist. It is accepted by <code>enableCors()</code> and by the <code>cors</code> property of the <code>create()</code> options object alike.</p>
<pre data-lang="typescript"><code>app.enableCors({
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
});</code></pre>
`
})
