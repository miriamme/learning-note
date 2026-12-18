registerDocument("/security/helmet", {
  ko: `<p>보안 헤더는 한스 헬멧 세트와 같은 브라우저가 크로스 사이트 스크립트 및 clickjacking과 같은 잘 알려진 웹 공격에 대한 보호를 켜는 것을 말한다. 예시는 <code>Content-Security-Policy</code>, <code>Strict-Transport-Security</code> 및 <code>X-Frame-Options</code>입니다. <a href="https://github.com/helmetjs/helmet">↗ Helmet</a></p>
<p>NestJS v12.1부터 Nest는 <code>app.useSecurityHeaders()</code>을 사용하여 이 헤더를 설정할 수 있습니다. Helmet 8과 동일한 기본을 사용하며 Express, Fastify 및 <a href="#/http/performance#node-adapter">Node 어댑터</a>에 동일한 방법을 작동하며 추가 패키지가 필요하지 않습니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>헤더를 활성화하려면 Nest 애플리케이션 객체의 <code>useSecurityHeaders()</code> 메소드를 호출하십시오.</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule);
app.useSecurityHeaders();
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>헤더는 모든 응답에 설정된다: 경로 응답, <code>404</code> 응답, 오류 응답, <a href="#/security/csrf">CSRF 보호</a>에 의해 거부 응답, 및 서버 상태 이벤트 스트림. <code>X-Powered-By</code> 헤더가 제거됩니다. 다음 규칙은 다음과 같습니다.</p>
<ul>
<li><code>app.init()</code> 또는 <code>app.listen()</code> 이전에 <code>useSecurityHeaders()</code>을 호출합니다. 나중에 호출하거나 두 번 호출하면 오류를 발생시킵니다.</li>
<li>옵션은 메소드를 호출 할 때 유효하므로 잘못된 구성이 시작될 때 실패합니다 (<a href="#/security/helmet#configuring-headers">Configuring headers</a> 참조).</li>
<li>헤더는 프레임워크 레벨 미들웨어 (Express 및 노드 어댑터) 또는 <code>onRequest</code> 후크 (Fastify)에 의해 작성되며, 메소드를 호출하는 지점에 등록됩니다. <code>app.use()</code>로 등록 된 Middleware는 먼저 실행하기 전에, 그리고 이러한 미들웨어가 헤더를 수행하지 않는 응답, 그래서 <code>NestFactory.create()</code> 후 <code>useSecurityHeaders()</code>를 호출.</li>
<li><code>app.enableCsrfProtection()</code>은 동일한 요청 후크를 공유합니다. 주문에 두 가지 방법을 호출 할 수 있습니다. 헤더는 CSRF 체크 실행 전에 항상 작성됩니다.</li>
</ul>
<h2 id="default-headers">기본 헤더</h2>
<p>옵션이 없다면 <code>useSecurityHeaders()</code>은 다음 헤더를 Helmet 8과 같은 값으로 보냅니다.</p>
<table>
<thead>
<tr>
<th>헤더</th>
<th>기본 값</th>
<th>옵션</th>
</tr>
</thead>
<tbody><tr>
<td><code>Content-Security-Policy</code></td>
<td><a href="#/security/helmet#content-security-policy">Content Security Policy</a>를 참조하십시오.</td>
<td><code>contentSecurityPolicy</code></td>
</tr>
<tr>
<td><code>Cross-Origin-Embedder-Policy</code></td>
<td>보내지지 않습니다.</td>
<td><code>crossOriginEmbedderPolicy</code></td>
</tr>
<tr>
<td><code>Cross-Origin-Opener-Policy</code></td>
<td><code>same-origin</code></td>
<td><code>crossOriginOpenerPolicy</code></td>
</tr>
<tr>
<td><code>Cross-Origin-Resource-Policy</code></td>
<td><code>same-origin</code></td>
<td><code>crossOriginResourcePolicy</code></td>
</tr>
<tr>
<td><code>Origin-Agent-Cluster</code></td>
<td><code>?1</code></td>
<td><code>originAgentCluster</code></td>
</tr>
<tr>
<td><code>Referrer-Policy</code></td>
<td><code>no-referrer</code></td>
<td><code>referrerPolicy</code></td>
</tr>
<tr>
<td><code>Strict-Transport-Security</code></td>
<td><code>max-age=31536000; includeSubDomains</code></td>
<td><code>strictTransportSecurity</code></td>
</tr>
<tr>
<td><code>X-Content-Type-Options</code></td>
<td><code>nosniff</code></td>
<td><code>xContentTypeOptions</code></td>
</tr>
<tr>
<td><code>X-DNS-Prefetch-Control</code></td>
<td><code>off</code></td>
<td><code>xDnsPrefetchControl</code></td>
</tr>
<tr>
<td><code>X-Download-Options</code></td>
<td><code>noopen</code></td>
<td><code>xDownloadOptions</code></td>
</tr>
<tr>
<td><code>X-Frame-Options</code></td>
<td><code>SAMEORIGIN</code></td>
<td><code>xFrameOptions</code></td>
</tr>
<tr>
<td><code>X-Permitted-Cross-Domain-Policies</code></td>
<td><code>none</code></td>
<td><code>xPermittedCrossDomainPolicies</code></td>
</tr>
<tr>
<td><code>X-XSS-Protection</code></td>
<td><code>0</code></td>
<td><code>xXssProtection</code></td>
</tr>
<tr>
<td><code>X-Powered-By</code></td>
<td>관련 제품</td>
<td><code>xPoweredBy</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> Browsers는 일반 HTTP를 통해 <code>Strict-Transport-Security</code>을 무시하고 <code>X-XSS-Protection: 0</code>는 취약점 자체의 소스 인 오래된 브라우저의 XSS 감사를 끄고.</p>
</blockquote>
<h2 id="configuring-headers">Headers 구성</h2>
<p>각 옵션은 하나의 헤더를 제어합니다. <code>false</code>을 통과하여 헤더를 아웃, <code>true</code>를 사용하여 기본 값 또는 구성하는 객체를 보냅니다.</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  xFrameOptions: false,
  strictTransportSecurity: { maxAge: 63072000, preload: true },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
});</code></pre>
<p>객체를 수용하는 옵션은 다음과 같은 속성을 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>(주)이엔</th>
</tr>
</thead>
<tbody><tr>
<td><code>contentSecurityPolicy</code></td>
<td><code>directives</code>, <code>useDefaults</code> (기본 <code>true</code>) 및 <code>reportOnly</code> (기본 <code>false</code>). 콘텐츠 보안 정책을 참조하십시오. <a href="#/security/helmet#content-security-policy">↗ Content Security Policy</a></td>
</tr>
<tr>
<td><code>crossOriginEmbedderPolicy</code></td>
<td><code>policy</code>: <code>'require-corp'</code> (<code>true</code>), <code>'credentialless'</code> 또는 <code>'unsafe-none'</code>를 위해.</td>
</tr>
<tr>
<td><code>crossOriginOpenerPolicy</code></td>
<td><code>policy</code>: <code>'same-origin'</code> (기본값), <code>'same-origin-allow-popups'</code>, <code>'noopener-allow-popups'</code> 또는 <code>'unsafe-none'</code>.</td>
</tr>
<tr>
<td><code>crossOriginResourcePolicy</code></td>
<td><code>policy</code>: <code>'same-origin'</code> (기본값), <code>'same-site'</code> 또는 <code>'cross-origin'</code>.</td>
</tr>
<tr>
<td><code>referrerPolicy</code></td>
<td><code>policy</code>: <code>'strict-origin-when-cross-origin'</code> (기본 <code>'no-referrer'</code>), 또는 브라우저가 fallback chain으로 읽는 정책의 목록과 같은 추천 <code>policy</code>.</td>
</tr>
<tr>
<td><code>strictTransportSecurity</code></td>
<td><code>maxAge</code> 초 (기본 <code>31536000</code>, 365 일), <code>includeSubDomains</code> (기본 <code>true</code>) 및 <code>preload</code> (기본 <code>false</code>).</td>
</tr>
<tr>
<td><code>xDnsPrefetchControl</code></td>
<td><code>allow</code> (기본 <code>false</code>). <code>true</code>는 <code>on</code>를 보냅니다.</td>
</tr>
<tr>
<td><code>xFrameOptions</code></td>
<td><code>action</code>: <code>'sameorigin'</code> (기본값) 또는 <code>'deny'</code>.</td>
</tr>
<tr>
<td><code>xPermittedCrossDomainPolicies</code></td>
<td><code>permittedPolicies</code>: <code>'none'</code> (기본값), <code>'master-only'</code>, <code>'by-content-type'</code> 또는 <code>'all'</code>.</td>
</tr>
</tbody></table>
<p>나머지 옵션, <code>originAgentCluster</code>, <code>xContentTypeOptions</code>, <code>xDownloadOptions</code>, <code>xPoweredBy</code> 및 <code>xXssProtection</code>는 불린 만 허용됩니다. 예를 들어 <code>xPoweredBy: false</code>는 <code>X-Powered-By</code> 헤더를 유지합니다.</p>
<p>알려진 옵션, 알 수없는 속성과 잘못된 값은 <code>useSecurityHeaders()</code> 호출 때 던집니다. 헬멧의 유산 옵션 이름은 현재 이름에 힌트로 거부됩니다. 예를 들어 <code>Invalid security headers configuration: unknown option "hsts" (helmet's legacy name, use "strictTransportSecurity").</code></p>
<p>경로는 여전히 <a href="#/controllers#response-headers">@Header()</a> 데코레이터를 가진 헤더를 override 할 수 있습니다, 예를 들어 다른 사이트를로드 이미지를하자 :</p>
<pre data-lang="typescript"><code>@Get('avatars/:id')
@Header('Cross-Origin-Resource-Policy', 'cross-origin')
findAvatar(@Param('id') id: string) {}</code></pre>
<blockquote>
<p>Fastify에 <strong>Hint</strong>, <code>reply.header()</code>는 헤더를 덮고 <code>reply.removeHeader()</code>는 <code>useSecurityHeaders()</code>에 의해 헤더를 제거 할 수 없습니다.</p>
</blockquote>
<h2 id="content-security-policy">Content Security Policy</h2>
<p>기본 <code>Content-Security-Policy</code>은 Helmet 8과 동일합니다. 반 콜론 후 공백없이 한 줄에 전송됩니다.</p>
<pre data-lang="text"><code>default-src 'self';
base-uri 'self';
font-src 'self' https: data:;
form-action 'self';
frame-ancestors 'self';
img-src 'self' data:;
object-src 'none';
script-src 'self';
script-src-attr 'none';
style-src 'self' https: 'unsafe-inline';
upgrade-insecure-requests</code></pre>
<p><code>directives</code> 속성을 사용하여 변경하십시오.</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: ["'self'", 'https://cdn.example.com'],
      connectSrc: ["'self'", 'wss://realtime.example.com'],
      upgradeInsecureRequests: null,
    },
  },
});</code></pre>
<p>다음과 같이 지시 작업:</p>
<ul>
<li>이름은 camelCase (<code>scriptSrc</code>) 또는 kebab-case (<code>'script-src'</code>)에 쓰여져 있습니다.</li>
<li>설정 지시어는 동일한 이름의 기본 지시어를 대체한다. 따라서 <code>'self'</code>을 사용하려는 경우를 포함한다. 다른 지시어는 정책에 추가된다.</li>
<li>값은 문자열 또는 문자열 목록입니다. <code>true</code> 또는 빈 목록은 값없이 지시어를 보내고 <code>null</code> 또는 <code>false</code>는 기본값을 포함하여 지시어를 제거한다.</li>
<li>키워드, 정오 및 해시는 <code>"'self'"</code>에서 단일 인용해야 합니다. 브라우저가 호스트 이름으로 읽을 수 있기 때문에 <code>self</code>가 거부되지 않습니다.</li>
<li>값은 printable ASCII 문자만 포함되며 <code>;</code> 또는 <code>,</code><code>,</code>는 값을 지정할 수 없습니다.</li>
</ul>
<p>여러분의 지시만 보내려면 <code>useDefaults</code>를 <code>false</code>로 설정하십시오. 이 정책은 <code>defaultSrc</code> 지시어를 필요로 합니다. NULL을 설정하면 NULL을 사용하게 됩니다.</p>
<p>페이지를 끊지 않고 정책을 시도하려면 <code>reportOnly</code>을 <code>true</code>로 설정하십시오. 그대는 <code>Content-Security-Policy-Report-Only</code>를 보내고, 브라우저는 그들을 차단하는 대신 위반을 신고한다. <code>report-to</code> 또는 <code>report-uri</code> 지시어를 추가하여 보고서를 수신합니다.</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  contentSecurityPolicy: { reportOnly: true },
});</code></pre>
<p>완전히 머리에 남겨두려면 <code>contentSecurityPolicy</code>을 <code>false</code>로 설정합니다.</p>
<h2 id="swagger-ui-and-graphql-ides">Swagger UI와 GraphQL IDE</h2>
<p>정책은 API 도구의 HTML 페이지를 포함하여 모든 응답에 적용됩니다.</p>
<p><a href="#/openapi/introduction">Swagger UI</a>는 <code>@nestjs/swagger</code>이 제공하는 스크립트와 스타일시트를 애플리케이션에서 로드하므로 기본 정책과 함께 작동합니다. <code>customJs</code> 옵션으로 스크립트를 추가하면 호스트를 <code>scriptSrc</code>로 추가합니다. <code>customJsStr</code> 옵션의 인라인 코드는 <code>'unsafe-inline'</code>를 요구합니다. 기본적으로 <code>upgrade-insecure-requests</code> 지시어는 HTTPS를 통해 브라우저 로드 스크립트와 스타일 시트를 만든다. 그래서 로컬 개발 이외의 Swagger UI를 사용한다면 IP 주소에 도달한 staging 서버의 예시에는 로드가 실패한다. HTTPS를 통해 Swagger UI를 구출하거나 <code>upgradeInsecureRequests: null</code>을 가진 지시어를 제거하십시오.</p>
<p><a href="#/graphql/quick-start#graphql-ide">GraphiQL</a>은 Apollo 드라이버, React와 GraphiQl을 <code>unpkg.com</code>에서 로드하고 인라인 스크립트로 시작합니다. 기본적으로 GraphiQL은 <code>NODE_ENV</code>가 <code>production</code>가 아닌 경우에만 활성화되므로, 정책만 다음을 쉴 수 있습니다.</p>
<pre data-lang="typescript"><code>const isProduction = process.env.NODE_ENV === 'production';

app.useSecurityHeaders({
  contentSecurityPolicy: isProduction
    ? true
    : {
        directives: {
          scriptSrc: ["'self'", "'unsafe-inline'", 'https://unpkg.com'],
        },
      },
});</code></pre>
<p><a href="#/graphql/quick-start#apollo-sandbox">Apollo Sandbox</a>는 <code>ApolloServerPluginLandingPageLocalDefault()</code>과 함께 활성화되어 스크립트, 이미지 및 아폴로의 CDN에서 나타날 수 있으며 프레임의 Sandbox를 포함시킵니다.</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://embeddable-sandbox.cdn.apollographql.com',
      ],
      imgSrc: [
        "'self'",
        'data:',
        'https://apollo-server-landing-page.cdn.apollographql.com',
      ],
      manifestSrc: [
        "'self'",
        'https://apollo-server-landing-page.cdn.apollographql.com',
      ],
      frameSrc: ["'self'", 'https://sandbox.embed.apollographql.com'],
    },
  },
});</code></pre>
<blockquote>
<p><code>script-src</code>의 경고 <code>'unsafe-inline'</code>은 CSP가 크로스 사이트 스크립트에 대한 보호의 대부분을 제공합니다, 모든 페이지의 애플리케이션은 봉사합니다. 생산에 피하십시오.</p>
</blockquote>
<h2 id="using-helmet-directly">Helmet을 직접 사용하여</h2>
<p>이미 Helmet을 사용하도록 애플리케이션을 사용할 수 있습니다. <code>useSecurityHeaders()</code>의 옵션 이름은 Helmet의 것과 동일하므로, 헬멧 구성은 보통 두 예외로 전환 할 때 수행됩니다.</p>
<ul>
<li>CSP 지시어 값은 문자열, 문자열, 불린 또는 <code>null</code>의 목록이어야 한다. Helmet은 per-request nonces를 생성하는 함수는 지원되지 않는다.</li>
<li>헬멧의 유산 옵션 이름은 거부됩니다 :</li>
</ul>
<table>
<thead>
<tr>
<th>Legacy Helmet 이름</th>
<th>옵션</th>
</tr>
</thead>
<tbody><tr>
<td><code>dnsPrefetchControl</code></td>
<td><code>xDnsPrefetchControl</code></td>
</tr>
<tr>
<td><code>frameguard</code></td>
<td><code>xFrameOptions</code></td>
</tr>
<tr>
<td><code>hidePoweredBy</code></td>
<td><code>xPoweredBy</code></td>
</tr>
<tr>
<td><code>hsts</code></td>
<td><code>strictTransportSecurity</code></td>
</tr>
<tr>
<td><code>ieNoOpen</code></td>
<td><code>xDownloadOptions</code></td>
</tr>
<tr>
<td><code>noSniff</code></td>
<td><code>xContentTypeOptions</code></td>
</tr>
<tr>
<td><code>permittedCrossDomainPolicies</code></td>
<td><code>xPermittedCrossDomainPolicies</code></td>
</tr>
<tr>
<td><code>xssFilter</code></td>
<td><code>xXssProtection</code></td>
</tr>
</tbody></table>
<p>Helmet 자체를 사용하려면 플랫폼에 대한 패키지를 설치하고 <code>app.use()</code> 또는 <code>app.use()</code> 호출 할 수 있는 설정 기능 이전에 다른 통화를 등록하십시오. 아래 플랫폼은 순서에 미들웨어를 적용하여 등록되어 있으므로, 루트가 해당 루트에 적용되지 않는 후 Helmet 등록이 적용됩니다. Helmet의 <code>contentSecurityPolicy</code> 옵션과 함께 작업하는 CSP 지침.</p>
<h3 id="express">Express</h3>
<pre data-lang="bash"><code>$ npm i helmet</code></pre>
<pre data-lang="typescript"><code>// main.ts
import helmet from 'helmet';

app.use(helmet());</code></pre>
<h3 id="fastify">Fastify</h3>
<p><code>FastifyAdapter</code>을 사용하면 <a href="https://github.com/fastify/fastify-helmet">@fastify/helmet</a> 패키지를 사용합니다. 그것은 Fastify 플러그인이므로 <code>app.register()</code>로 등록하십시오. <a href="https://fastify.dev/docs/latest/Reference/Plugins/">↗ Fastify plugin</a></p>
<pre data-lang="bash"><code>$ npm i @fastify/helmet</code></pre>
<pre data-lang="typescript"><code>// main.ts
import helmet from '@fastify/helmet';

await app.register(helmet);</code></pre>
`,
  en: `<p>Security headers, such as the ones <a href="https://github.com/helmetjs/helmet">Helmet</a> sets, tell browsers to turn on protections against well-known web attacks like cross-site scripting and clickjacking. Examples are <code>Content-Security-Policy</code>, <code>Strict-Transport-Security</code> and <code>X-Frame-Options</code>.</p>
<p>Starting with NestJS v12.1, Nest can set these headers for you with <code>app.useSecurityHeaders()</code>. It uses the same defaults as Helmet 8, works the same way on Express, Fastify and the <a href="#/http/performance#node-adapter">Node adapter</a>, and needs no extra package.</p>
<h2 id="getting-started">Getting started</h2>
<p>To enable the headers, call the <code>useSecurityHeaders()</code> method on the Nest application object:</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule);
app.useSecurityHeaders();
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>The headers are set on every response: route responses, <code>404</code> responses, error responses, responses rejected by the <a href="#/security/csrf">CSRF protection</a>, and Server-Sent Events streams. The <code>X-Powered-By</code> header is removed. The following rules apply:</p>
<ul>
<li>Call <code>useSecurityHeaders()</code> before <code>app.init()</code> or <code>app.listen()</code>. Calling it afterwards, or calling it twice, throws an error.</li>
<li>Options are validated when you call the method, so a bad configuration fails at startup (see <a href="#/security/helmet#configuring-headers">Configuring headers</a>).</li>
<li>The headers are written by a framework-level middleware (Express and the Node adapter) or <code>onRequest</code> hook (Fastify), registered at the point where you call the method. Middleware registered with <code>app.use()</code> before that call runs first, and responses that such middleware sends itself don't carry the headers, so call <code>useSecurityHeaders()</code> right after <code>NestFactory.create()</code>.</li>
<li><code>app.enableCsrfProtection()</code> shares the same request hook. You can call the two methods in any order: the headers are always written before the CSRF check runs.</li>
</ul>
<h2 id="default-headers">Default headers</h2>
<p>Without options, <code>useSecurityHeaders()</code> sends the following headers, with the same values as Helmet 8:</p>
<table>
<thead>
<tr>
<th>Header</th>
<th>Default value</th>
<th>Option</th>
</tr>
</thead>
<tbody><tr>
<td><code>Content-Security-Policy</code></td>
<td>See <a href="#/security/helmet#content-security-policy">Content Security Policy</a></td>
<td><code>contentSecurityPolicy</code></td>
</tr>
<tr>
<td><code>Cross-Origin-Embedder-Policy</code></td>
<td>Not sent</td>
<td><code>crossOriginEmbedderPolicy</code></td>
</tr>
<tr>
<td><code>Cross-Origin-Opener-Policy</code></td>
<td><code>same-origin</code></td>
<td><code>crossOriginOpenerPolicy</code></td>
</tr>
<tr>
<td><code>Cross-Origin-Resource-Policy</code></td>
<td><code>same-origin</code></td>
<td><code>crossOriginResourcePolicy</code></td>
</tr>
<tr>
<td><code>Origin-Agent-Cluster</code></td>
<td><code>?1</code></td>
<td><code>originAgentCluster</code></td>
</tr>
<tr>
<td><code>Referrer-Policy</code></td>
<td><code>no-referrer</code></td>
<td><code>referrerPolicy</code></td>
</tr>
<tr>
<td><code>Strict-Transport-Security</code></td>
<td><code>max-age=31536000; includeSubDomains</code></td>
<td><code>strictTransportSecurity</code></td>
</tr>
<tr>
<td><code>X-Content-Type-Options</code></td>
<td><code>nosniff</code></td>
<td><code>xContentTypeOptions</code></td>
</tr>
<tr>
<td><code>X-DNS-Prefetch-Control</code></td>
<td><code>off</code></td>
<td><code>xDnsPrefetchControl</code></td>
</tr>
<tr>
<td><code>X-Download-Options</code></td>
<td><code>noopen</code></td>
<td><code>xDownloadOptions</code></td>
</tr>
<tr>
<td><code>X-Frame-Options</code></td>
<td><code>SAMEORIGIN</code></td>
<td><code>xFrameOptions</code></td>
</tr>
<tr>
<td><code>X-Permitted-Cross-Domain-Policies</code></td>
<td><code>none</code></td>
<td><code>xPermittedCrossDomainPolicies</code></td>
</tr>
<tr>
<td><code>X-XSS-Protection</code></td>
<td><code>0</code></td>
<td><code>xXssProtection</code></td>
</tr>
<tr>
<td><code>X-Powered-By</code></td>
<td>Removed</td>
<td><code>xPoweredBy</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> Browsers ignore <code>Strict-Transport-Security</code> over plain HTTP, and <code>X-XSS-Protection: 0</code> turns off the XSS auditor of old browsers, which was a source of vulnerabilities itself.</p>
</blockquote>
<h2 id="configuring-headers">Configuring headers</h2>
<p>Each option controls one header. Pass <code>false</code> to leave the header out, <code>true</code> to send its default value, or an object to configure it:</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  xFrameOptions: false,
  strictTransportSecurity: { maxAge: 63072000, preload: true },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
});</code></pre>
<p>The options that accept an object take the following properties:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Properties</th>
</tr>
</thead>
<tbody><tr>
<td><code>contentSecurityPolicy</code></td>
<td><code>directives</code>, <code>useDefaults</code> (default <code>true</code>) and <code>reportOnly</code> (default <code>false</code>). See <a href="#/security/helmet#content-security-policy">Content Security Policy</a>.</td>
</tr>
<tr>
<td><code>crossOriginEmbedderPolicy</code></td>
<td><code>policy</code>: <code>'require-corp'</code> (sent for <code>true</code>), <code>'credentialless'</code> or <code>'unsafe-none'</code>.</td>
</tr>
<tr>
<td><code>crossOriginOpenerPolicy</code></td>
<td><code>policy</code>: <code>'same-origin'</code> (default), <code>'same-origin-allow-popups'</code>, <code>'noopener-allow-popups'</code> or <code>'unsafe-none'</code>.</td>
</tr>
<tr>
<td><code>crossOriginResourcePolicy</code></td>
<td><code>policy</code>: <code>'same-origin'</code> (default), <code>'same-site'</code> or <code>'cross-origin'</code>.</td>
</tr>
<tr>
<td><code>referrerPolicy</code></td>
<td><code>policy</code>: a referrer policy such as <code>'strict-origin-when-cross-origin'</code> (default <code>'no-referrer'</code>), or a list of policies, which browsers read as a fallback chain.</td>
</tr>
<tr>
<td><code>strictTransportSecurity</code></td>
<td><code>maxAge</code> in seconds (default <code>31536000</code>, which is 365 days), <code>includeSubDomains</code> (default <code>true</code>) and <code>preload</code> (default <code>false</code>).</td>
</tr>
<tr>
<td><code>xDnsPrefetchControl</code></td>
<td><code>allow</code> (default <code>false</code>). <code>true</code> sends <code>on</code>.</td>
</tr>
<tr>
<td><code>xFrameOptions</code></td>
<td><code>action</code>: <code>'sameorigin'</code> (default) or <code>'deny'</code>.</td>
</tr>
<tr>
<td><code>xPermittedCrossDomainPolicies</code></td>
<td><code>permittedPolicies</code>: <code>'none'</code> (default), <code>'master-only'</code>, <code>'by-content-type'</code> or <code>'all'</code>.</td>
</tr>
</tbody></table>
<p>The remaining options, <code>originAgentCluster</code>, <code>xContentTypeOptions</code>, <code>xDownloadOptions</code>, <code>xPoweredBy</code> and <code>xXssProtection</code>, accept only a boolean. For example, <code>xPoweredBy: false</code> keeps the <code>X-Powered-By</code> header.</p>
<p>Unknown options, unknown properties and invalid values throw when <code>useSecurityHeaders()</code> is called. Helmet's legacy option names are rejected with a hint to the current name, for example <code>Invalid security headers configuration: unknown option "hsts" (helmet's legacy name, use "strictTransportSecurity").</code></p>
<p>A route can still override a header with the <a href="#/controllers#response-headers"><code>@Header()</code></a> decorator, for example to let other sites load an image:</p>
<pre data-lang="typescript"><code>@Get('avatars/:id')
@Header('Cross-Origin-Resource-Policy', 'cross-origin')
findAvatar(@Param('id') id: string) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> On Fastify, <code>reply.header()</code> overrides a header as well, but <code>reply.removeHeader()</code> cannot remove a header set by <code>useSecurityHeaders()</code>.</p>
</blockquote>
<h2 id="content-security-policy">Content Security Policy</h2>
<p>The default <code>Content-Security-Policy</code> is the same as Helmet 8's. It is sent on one line, without spaces after the semicolons:</p>
<pre data-lang="text"><code>default-src 'self';
base-uri 'self';
font-src 'self' https: data:;
form-action 'self';
frame-ancestors 'self';
img-src 'self' data:;
object-src 'none';
script-src 'self';
script-src-attr 'none';
style-src 'self' https: 'unsafe-inline';
upgrade-insecure-requests</code></pre>
<p>Use the <code>directives</code> property to change it:</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: ["'self'", 'https://cdn.example.com'],
      connectSrc: ["'self'", 'wss://realtime.example.com'],
      upgradeInsecureRequests: null,
    },
  },
});</code></pre>
<p>Directives work as follows:</p>
<ul>
<li>Names are written in camelCase (<code>scriptSrc</code>) or in kebab-case (<code>'script-src'</code>).</li>
<li>A directive you set <strong>replaces</strong> the default directive of the same name, so include <code>'self'</code> when you want to keep it. Other directives are added to the policy.</li>
<li>A value is a string or a list of strings. <code>true</code> or an empty list sends a directive without a value, and <code>null</code> or <code>false</code> removes a directive, including a default one.</li>
<li>Keywords, nonces and hashes must be single-quoted, as in <code>"'self'"</code>. An unquoted <code>self</code> is rejected, because browsers would read it as a host name.</li>
<li>Values may only contain printable ASCII characters, and neither <code>;</code> nor <code>,</code>, so a value cannot add directives or policies.</li>
</ul>
<p>To send only your own directives, set <code>useDefaults</code> to <code>false</code>. The policy then needs a <code>defaultSrc</code> directive, unless you set <code>defaultSrc: null</code> to leave it out on purpose.</p>
<p>To try a policy without breaking pages, set <code>reportOnly</code> to <code>true</code>. Nest then sends <code>Content-Security-Policy-Report-Only</code>, and browsers report violations instead of blocking them. Add a <code>report-to</code> or <code>report-uri</code> directive to receive the reports.</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  contentSecurityPolicy: { reportOnly: true },
});</code></pre>
<p>To leave the header out entirely, set <code>contentSecurityPolicy</code> to <code>false</code>.</p>
<h2 id="swagger-ui-and-graphql-ides">Swagger UI and GraphQL IDEs</h2>
<p>The policy applies to every response, including the HTML pages of API tools.</p>
<p>The <a href="#/openapi/introduction">Swagger UI</a> served by <code>@nestjs/swagger</code> loads its scripts and stylesheets from your application, so it works with the default policy. If you add scripts with the <code>customJs</code> option, add their hosts to <code>scriptSrc</code>. Inline code from the <code>customJsStr</code> option requires <code>'unsafe-inline'</code>. The default <code>upgrade-insecure-requests</code> directive makes browsers load scripts and stylesheets over HTTPS, so if you serve Swagger UI over plain HTTP outside local development, for example on a staging server reached by IP address, they fail to load. Serve Swagger UI over HTTPS, or remove the directive with <code>upgradeInsecureRequests: null</code>.</p>
<p><a href="#/graphql/quick-start#graphql-ide">GraphiQL</a>, as served by the Apollo driver, loads React and GraphiQL from <code>unpkg.com</code> and starts with an inline script. By default, GraphiQL is only enabled when <code>NODE_ENV</code> is not <code>production</code>, so relax the policy only there:</p>
<pre data-lang="typescript"><code>const isProduction = process.env.NODE_ENV === 'production';

app.useSecurityHeaders({
  contentSecurityPolicy: isProduction
    ? true
    : {
        directives: {
          scriptSrc: ["'self'", "'unsafe-inline'", 'https://unpkg.com'],
        },
      },
});</code></pre>
<p><a href="#/graphql/quick-start#apollo-sandbox">Apollo Sandbox</a>, enabled with <code>ApolloServerPluginLandingPageLocalDefault()</code>, loads its scripts, images and manifest from Apollo's CDN, and embeds the Sandbox in a frame:</p>
<pre data-lang="typescript"><code>app.useSecurityHeaders({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://embeddable-sandbox.cdn.apollographql.com',
      ],
      imgSrc: [
        "'self'",
        'data:',
        'https://apollo-server-landing-page.cdn.apollographql.com',
      ],
      manifestSrc: [
        "'self'",
        'https://apollo-server-landing-page.cdn.apollographql.com',
      ],
      frameSrc: ["'self'", 'https://sandbox.embed.apollographql.com'],
    },
  },
});</code></pre>
<blockquote>
<p><strong>Warning</strong> <code>'unsafe-inline'</code> in <code>script-src</code> gives up most of the protection that CSP offers against cross-site scripting, for every page your application serves. Avoid it in production.</p>
</blockquote>
<h2 id="using-helmet-directly">Using Helmet directly</h2>
<p>Applications that already use Helmet can keep using it. Since the option names of <code>useSecurityHeaders()</code> are the same as Helmet's, a Helmet configuration usually carries over when you switch, with two exceptions:</p>
<ul>
<li>CSP directive values must be strings, lists of strings, booleans or <code>null</code>. Functions, which Helmet accepts to generate per-request nonces, are not supported.</li>
<li>Helmet's legacy option names are rejected:</li>
</ul>
<table>
<thead>
<tr>
<th>Legacy Helmet name</th>
<th>Option</th>
</tr>
</thead>
<tbody><tr>
<td><code>dnsPrefetchControl</code></td>
<td><code>xDnsPrefetchControl</code></td>
</tr>
<tr>
<td><code>frameguard</code></td>
<td><code>xFrameOptions</code></td>
</tr>
<tr>
<td><code>hidePoweredBy</code></td>
<td><code>xPoweredBy</code></td>
</tr>
<tr>
<td><code>hsts</code></td>
<td><code>strictTransportSecurity</code></td>
</tr>
<tr>
<td><code>ieNoOpen</code></td>
<td><code>xDownloadOptions</code></td>
</tr>
<tr>
<td><code>noSniff</code></td>
<td><code>xContentTypeOptions</code></td>
</tr>
<tr>
<td><code>permittedCrossDomainPolicies</code></td>
<td><code>xPermittedCrossDomainPolicies</code></td>
</tr>
<tr>
<td><code>xssFilter</code></td>
<td><code>xXssProtection</code></td>
</tr>
</tbody></table>
<p>To use Helmet itself, install the package for your platform and register it before other calls to <code>app.use()</code> or setup functions that may call <code>app.use()</code>. The underlying platform applies middleware in the order it was registered, so Helmet registered after a route doesn't apply to that route. The CSP directives shown above work with Helmet's <code>contentSecurityPolicy</code> option as well.</p>
<h3 id="express">Express</h3>
<pre data-lang="bash"><code>$ npm i helmet</code></pre>
<pre data-lang="typescript"><code>// main.ts
import helmet from 'helmet';

app.use(helmet());</code></pre>
<h3 id="fastify">Fastify</h3>
<p>With the <code>FastifyAdapter</code>, use the <a href="https://github.com/fastify/fastify-helmet">@fastify/helmet</a> package. It is a <a href="https://fastify.dev/docs/latest/Reference/Plugins/">Fastify plugin</a>, not a middleware, so register it with <code>app.register()</code>:</p>
<pre data-lang="bash"><code>$ npm i @fastify/helmet</code></pre>
<pre data-lang="typescript"><code>// main.ts
import helmet from '@fastify/helmet';

await app.register(helmet);</code></pre>
`
})
