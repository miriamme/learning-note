registerDocument("/http/session", {
  ko: `<p>HTTP 세션은 <a href="#/http/mvc">MVC</a> 애플리케이션에 특히 유용합니다 여러 요청에 걸쳐 사용자에 대한 정보를 저장합니다.</p>
<h2 id="use-with-express-default">Express (default)와 함께 사용</h2>
<p>먼저, <a href="https://github.com/expressjs/session">express-session</a> 패키지를 설치 (그리고 그 유형, TypeScript 사용자에 대한):</p>
<pre data-lang="shell"><code>$ npm i express-session
$ npm i -D @types/express-session</code></pre>
<p>설치가 완료되면, <code>express-session</code> 중간웨어를 글로벌 미들웨어로 적용(예를 들어, <code>main.ts</code> 파일에서):</p>
<pre data-lang="typescript"><code>import session from 'express-session';
// somewhere in your initialization file
app.use(
  session({
    secret: 'my-secret',
    resave: false,
    saveUninitialized: false,
  }),
);</code></pre>
<blockquote>
<p><strong>Notice</strong> 기본 서버 측 세션 저장은 프로덕션 환경에 맞게 설계되지 않습니다. 그것은 대부분의 조건 하에서 메모리를 누출, 단일 프로세스를 과거 스케일 하지 않습니다, 그리고 디버깅 및 개발을 의미. 표현의 저장소에서 더 많은 것을 읽으십시오. <a href="https://github.com/expressjs/session">↗ express-session repository</a></p>
</blockquote>
<p><code>secret</code>은 세션 ID 쿠키에 서명하는 데 사용됩니다. 문자열 (단 하나 <code>secret</code>) 또는 비밀의 배열이 될 수 있습니다. 배열을 제공하면, 첫 번째 요소는 세션 ID 쿠키에 서명하는 데 사용되며, 모든 요소는 요청 시 서명을 확인할 때 고려됩니다. <code>secret</code>은 쉽게 추측하지 않아야합니다. 무작위 문자 세트는 가장 잘 작동합니다.</p>
<p><code>resave</code> 옵션이 세션을 강제로 저장하는 세션을 강제로 세션을 저장하고, 세션이 요청 중에 절대로 수정되지 않았다면. 기본값은 <code>true</code>이지만, 기본값은 미래에 변화하기 때문에 deprecated입니다.</p>
<p>마찬가지로 <code>saveUninitialized</code> 옵션을 사용하면 저장에 저장 될 "비행"라는 세션을 강제합니다. 새로운 것이 아니라 수정되지 않을 때 세션이 시작되지 않습니다. <code>false</code>를 선택하면 로그인 세션을 구현하거나 서버 저장 사용을 줄이고, 쿠키를 설정하기 전에 권한이 필요한 법률을 준수하는 데 유용합니다. <code>false</code>를 선택하면 클라이언트가 세션없이 여러 병렬 요청을 할 수 있습니다 (<code>saveUninitialized</code> 문서를 참조). <a href="https://github.com/expressjs/session#saveuninitialized">↗ saveUninitialized documentation</a></p>
<p><code>session</code> 미들웨어는 다른 옵션을 허용합니다. Express-<code>session</code> API 문서에서 자세히 읽어 보세요. <a href="https://github.com/expressjs/session#options">↗ express-session API documentation</a></p>
<blockquote>
<p><strong>Hint</strong> The <code>cookie.secure: true</code> 옵션이 권장됩니다. 그러나, 그것은 <code>secure</code> 쿠키가 HTTPS를 통해 전송되기 때문에 HTTPS 활성화 웹 사이트를 요구합니다. <code>secure</code>가 설정되고 HTTP를 통해 사이트에 액세스하면 쿠키가 설정되지 않습니다. Node.js 서버가 프록시 뒤에 실행되고 <code>secure: true</code>를 사용한다면 프록시를 신뢰해야 합니다. Express에서 <code>"trust proxy"</code>를 설정하거나 <code>trustProxy</code> 옵션을 <code>NodeAdapter</code>(요금 제한 참조)로 전달하십시오. <a href="#/security/rate-limiting#proxies">↗ 요청 빈도 제한</a></p>
</blockquote>
<p>이 곳에서는 다음과 같이 route Handlers 내에서 세션 값을 설정하고 읽을 수 있습니다.</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: Request) {
  request.session.visits = request.session.visits ? request.session.visits + 1 : 1;
}</code></pre>
<blockquote>
<p><code>@Req()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기되며 <code>Request</code>는 <code>express</code> 패키지로 가져오기됩니다.</p>
</blockquote>
<p>또는, 당신은 <code>@Session()</code> 데코레이터를 사용하여 요청에서 세션 객체를 추출 할 수 있습니다, 다음과 같이:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Session() session: Record&lt;string, any&gt;) {
  session.visits = session.visits ? session.visits + 1 : 1;
}</code></pre>
<blockquote>
<p><code>@Session()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<h2 id="use-with-fastify">Fastify와 함께 사용</h2>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="shell"><code>$ npm i @fastify/secure-session</code></pre>
<p>설치가 완료되면 <code>@fastify/secure-session</code> 플러그인을 등록하십시오.</p>
<pre data-lang="typescript"><code>import secureSession from '@fastify/secure-session';

// somewhere in your initialization file
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
);
await app.register(secureSession, {
  secret: 'averylogphrasebiggerthanthirtytwochars',
  salt: 'mq9hDxBVDbspDR6n',
});</code></pre>
<blockquote>
<p><strong>Hint</strong>는 키 또는 사용 키 교체를 미리 생성 할 수 있습니다. <a href="https://github.com/fastify/fastify-secure-session">↗ pregenerate a key</a> <a href="https://github.com/fastify/fastify-secure-session#using-keys-with-key-rotation">↗ key rotation</a></p>
</blockquote>
<p>@fastify/secure-session 저장소에서 사용 가능한 옵션에 대해 자세히 알아보세요. <a href="https://github.com/fastify/fastify-secure-session">↗ @fastify/secure-session repository</a></p>
<p>이 곳에서는 다음과 같이 route Handlers 내에서 세션 값을 설정하고 읽을 수 있습니다.</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: FastifyRequest) {
  const visits = request.session.get('visits');
  request.session.set('visits', visits ? visits + 1 : 1);
}</code></pre>
<p>또는, 당신은 <code>@Session()</code> 데코레이터를 사용하여 요청에서 세션 객체를 추출 할 수 있습니다, 다음과 같이:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Session() session: secureSession.Session) {
  const visits = session.get('visits');
  session.set('visits', visits ? visits + 1 : 1);
}</code></pre>
<blockquote>
<p><code>@Session()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기되며 <code>secureSession.Session</code>는 <code>@fastify/secure-session</code> 패키지 (import Statement: <code>import * as secureSession from '@fastify/secure-session'</code>)에서 제공됩니다.</p>
</blockquote>
`,
  en: `<p><strong>HTTP sessions</strong> store information about the user across multiple requests, which is particularly useful for <a href="#/http/mvc">MVC</a> applications.</p>
<h2 id="use-with-express-default">Use with Express (default)</h2>
<p>First, install the <a href="https://github.com/expressjs/session">express-session</a> package (and its types, for TypeScript users):</p>
<pre data-lang="shell"><code>$ npm i express-session
$ npm i -D @types/express-session</code></pre>
<p>Once the installation is complete, apply the <code>express-session</code> middleware as global middleware (for example, in your <code>main.ts</code> file):</p>
<pre data-lang="typescript"><code>import session from 'express-session';
// somewhere in your initialization file
app.use(
  session({
    secret: 'my-secret',
    resave: false,
    saveUninitialized: false,
  }),
);</code></pre>
<blockquote>
<p><strong>Notice</strong> The default server-side session storage is purposely not designed for a production environment. It leaks memory under most conditions, does not scale past a single process, and is meant for debugging and development. Read more in the <a href="https://github.com/expressjs/session">express-session repository</a>.</p>
</blockquote>
<p>The <code>secret</code> is used to sign the session ID cookie. It can be either a string (a single secret) or an array of secrets. If you provide an array, only the first element is used to sign the session ID cookie, while all elements are considered when verifying the signature in requests. The secret should not be easily guessed; a random set of characters works best.</p>
<p>Enabling the <code>resave</code> option forces the session to be saved back to the session store, even if the session was never modified during the request. The default value is <code>true</code>, but relying on the default is deprecated because the default will change in the future.</p>
<p>Likewise, enabling the <code>saveUninitialized</code> option forces a session that is "uninitialized" to be saved to the store. A session is uninitialized when it is new but not modified. Choosing <code>false</code> is useful for implementing login sessions, reducing server storage usage, or complying with laws that require permission before setting a cookie. Choosing <code>false</code> also helps with race conditions where a client makes multiple parallel requests without a session (see the <a href="https://github.com/expressjs/session#saveuninitialized"><code>saveUninitialized</code> documentation</a>).</p>
<p>The <code>session</code> middleware accepts several other options. Read more about them in the <a href="https://github.com/expressjs/session#options">express-session API documentation</a>.</p>
<blockquote>
<p><strong>Hint</strong> The <code>cookie.secure: true</code> option is recommended. However, it requires an HTTPS-enabled website, because secure cookies are only sent over HTTPS. If <code>secure</code> is set and you access your site over HTTP, the cookie is not set. If your Node.js server runs behind a proxy and you use <code>secure: true</code>, you need to trust the proxy: set <code>"trust proxy"</code> in Express, or pass the <code>trustProxy</code> option to the <code>NodeAdapter</code> (see <a href="#/security/rate-limiting#proxies">Rate limiting</a>).</p>
</blockquote>
<p>With this in place, you can set and read session values from within route handlers, as follows:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: Request) {
  request.session.visits = request.session.visits ? request.session.visits + 1 : 1;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Req()</code> decorator is imported from the <code>@nestjs/common</code> package, while <code>Request</code> is imported from the <code>express</code> package.</p>
</blockquote>
<p>Alternatively, you can use the <code>@Session()</code> decorator to extract a session object from the request, as follows:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Session() session: Record&lt;string, any&gt;) {
  session.visits = session.visits ? session.visits + 1 : 1;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Session()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<h2 id="use-with-fastify">Use with Fastify</h2>
<p>First, install the required package:</p>
<pre data-lang="shell"><code>$ npm i @fastify/secure-session</code></pre>
<p>Once the installation is complete, register the <code>@fastify/secure-session</code> plugin:</p>
<pre data-lang="typescript"><code>import secureSession from '@fastify/secure-session';

// somewhere in your initialization file
const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
);
await app.register(secureSession, {
  secret: 'averylogphrasebiggerthanthirtytwochars',
  salt: 'mq9hDxBVDbspDR6n',
});</code></pre>
<blockquote>
<p><strong>Hint</strong> You can also <a href="https://github.com/fastify/fastify-secure-session">pregenerate a key</a> or use <a href="https://github.com/fastify/fastify-secure-session#using-keys-with-key-rotation">key rotation</a>.</p>
</blockquote>
<p>Read more about the available options in the <a href="https://github.com/fastify/fastify-secure-session">@fastify/secure-session repository</a>.</p>
<p>With this in place, you can set and read session values from within route handlers, as follows:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Req() request: FastifyRequest) {
  const visits = request.session.get('visits');
  request.session.set('visits', visits ? visits + 1 : 1);
}</code></pre>
<p>Alternatively, you can use the <code>@Session()</code> decorator to extract a session object from the request, as follows:</p>
<pre data-lang="typescript"><code>@Get()
findAll(@Session() session: secureSession.Session) {
  const visits = session.get('visits');
  session.set('visits', visits ? visits + 1 : 1);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Session()</code> decorator is imported from the <code>@nestjs/common</code> package, while <code>secureSession.Session</code> comes from the <code>@fastify/secure-session</code> package (import statement: <code>import * as secureSession from '@fastify/secure-session'</code>).</p>
</blockquote>
`
})
