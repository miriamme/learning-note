registerDocument("/security/csrf", {
  ko: `<p>Cross-site request forgery (CSRF 또는 XSRF)는 악성 사이트가 사용자의 브라우저가 원치 않는 상태 변경 요청을 애플리케이션에 전송하는 공격입니다. 브라우저가 이러한 요청에 대한 사용자의 쿠키를 첨부하기 때문에, 애플리케이션은 사용자가 목적을 보내었을 때 그들을 치료합니다.</p>
<p>NestJS v12.1부터 Nest는 CSRF 보호를 구축했습니다. Express, Fastify 및 <a href="#/http/performance#node-adapter">Node 어댑터</a>에 동일한 방법을 작동하며 추가 패키지, 쿠키, 세션 또는 클라이언트 코드로 변경할 수 없습니다.</p>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>현대 브라우저는 각 요청이 제공된 서버에게 알려줍니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Sec-Fetch-Site">Sec-Fetch-Site</a> 헤더 (Fetch Metadata의 일부)를 보내면 <code>same-origin</code>는 다른 사이트가 만든 경우, <code>same-site</code> 또는 <code>cross-site</code>를 요청할 때 요청을 만들 수 있습니다. <code>Origin</code> 헤더를 크로스 리긴 요청으로 보냅니다. 내장 보호는 브라우저가 크로스 라이진으로 보고하는 상태 변경 요청을 거부합니다. 1.25의 <a href="https://pkg.go.dev/net/http#CrossOriginProtection">CrossOriginProtection</a> 알고리즘을 따르십시오.</p>
<p>세부사항에서는, 각 요구는 다음과 같이 검사됩니다:</p>
<ol>
<li><code>GET</code>, <code>HEAD</code> 및 <code>OPTIONS</code> 요청은 항상 허용됩니다.</li>
<li>요청이 <code>Sec-Fetch-Site</code> 헤더를 가지고 있다면, <code>same-origin</code>와 <code>none</code> (사용자가 시작되는 탐색)는 허용됩니다. <code>same-site</code>를 포함한 다른 값은 거부됩니다.</li>
<li>요청이 <code>Sec-Fetch-Site</code> 또는 <code>Origin</code> 헤더가없는 경우 브라우저에서 오지 않기 때문에 허용됩니다.</li>
<li>그렇지 않으면 <code>Origin</code> 헤더의 호스트는 요청의 <code>Host</code> 헤더 (<code>:authority</code> HTTP / 2)에 일치해야 합니다. 비교는 경우 불균형이며, 계획의 기본 포트를 무시하므로 <code>https://example.com</code>는 <code>example.com:443</code>를 일치합니다. <code>X-Forwarded-Host</code> 헤더는 무시됩니다.</li>
</ol>
<p>거부 될 요청은 여전히 예외적인 경로와 일치할 때 허용되거나 <code>Origin</code>이 신뢰할 수 있는 기원 중 하나입니다. <a href="#/security/csrf#excluding-routes">↗ excluded route</a> <a href="#/security/csrf#trusted-origins">↗ trusted origins</a></p>
<h2 id="getting-started">시작하기</h2>
<p>보호 기능을 활성화하려면 Nest 애플리케이션 객체의 <code>enableCsrfProtection()</code> 메소드를 호출하십시오.</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule);
app.enableCsrfProtection();
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>체크는 모든 요청에 대해 실행, 존재하지 않는 경로에 요청을 포함, Nest 미들웨어 전에, 몸 파싱, 가드, 인터셉터 및 라우트 핸들러. 다음 규칙은 다음과 같습니다.</p>
<ul>
<li><code>app.init()</code> 또는 <code>app.listen()</code> 이전에 <code>enableCsrfProtection()</code>을 호출합니다. 나중에 호출하거나 두 번 호출하면 오류를 발생시킵니다.</li>
<li>옵션은 메소드를 호출 할 때 유효하므로 나쁜 구성이 시작되지 않습니다. 예를 들어, misspelled 옵션은 <code>Invalid CSRF protection options: unknown option "trustedOrigin" (expected "trustedOrigins", "exclude").</code>을 던집니다.</li>
<li>체크는 프레임워크 레벨 미들웨어 (Express 및 노드 어댑터) 또는 <code>onRequest</code> 후크 (Fastify)로 등록되어 있는 경우 메소드를 호출합니다. <code>app.use()</code>로 등록 된 Middleware는 먼저 전화를 실행하기 전에 <code>NestFactory.create()</code> 이후 <code>enableCsrfProtection()</code>를 호출합니다.</li>
<li><code>app.useSecurityHeaders()</code> (<a href="#/security/helmet">보안 헤더</a> 참조) 같은 요청 후크를 공유합니다. 주문에 두 가지 방법을 호출 할 수 있습니다 : 헤더는 CSRF 체크 실행 전에 항상 작성되므로 거부 요청이 수행됩니다.</li>
<li><code>setGlobalPrefix()</code> 및 <code>enableVersioning()</code>는 <code>enableCsrfProtection()</code> 이전에 호출 할 수 있으므로 예외는 애플리케이션이 초기화 될 때 해결됩니다.</li>
</ul>
<h2 id="rejected-requests">거절된 요청</h2>
<p>거부된 요청은 다른 예외와 같은 글로벌 <a href="#/exception-filters">예외 필터</a>를 통해 진행되는 <code>ForbiddenException</code>이 됩니다. 사용자 정의 필터 없이, 클라이언트는 <code>403</code> 응답을 다음과 같이 수신:</p>
<pre data-lang="json"><code>{
  "message": "Cross-origin request detected from Sec-Fetch-Site header",
  "error": "Forbidden",
  "statusCode": 403
}</code></pre>
<p>요청이 <code>Sec-Fetch-Site</code> 헤더가 없으며 <code>Origin</code>는 <code>Host</code>과 일치하지 않습니다. 메시지는 <code>Cross-origin request detected, and/or browser is out of date: Sec-Fetch-Site is missing, and Origin does not match Host</code>입니다.</p>
<p>체크가 여정의 앞에 뛰기 때문에, 관제사에 의하여 scoped 여과기, 감시 및 interceptors는 거절된 요구에 달릴 수 없습니다.</p>
<h2 id="options">옵션</h2>
<p><code>enableCsrfProtection()</code> 방법은 옵션 객체를 가지고:</p>
<pre data-lang="typescript"><code>app.enableCsrfProtection({
  trustedOrigins: ['https://admin.example.com'],
  exclude: [{ path: 'webhooks/stripe', method: RequestMethod.POST }],
});</code></pre>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>trustedOrigins</code></td>
<td><code>string[]</code></td>
<td>교차로를 보낼 수 있는 근원, 국가 변화 요구. 아무도에 기본값.</td>
</tr>
<tr>
<td><code>exclude</code></td>
<td>경로 및 <code>RouteInfo</code> 객체의 배열, 또는 기능</td>
<td>확인을 건너뛰는 요청. 그렇지 않으면 거부 될 요청에만 상담.</td>
</tr>
</tbody></table>
<p>다른 옵션은 메소드가 호출될 때 거부됩니다.</p>
<h2 id="trusted-origins">신뢰할 수 있는 기원</h2>
<p>프론트엔드는 sibling subdomain의 관리자 패널과 같은 다른 근원에서 봉사하고, 크로스리긴 요청을 보냅니다. 브라우저는 <code>same-site</code> 또는 <code>cross-site</code>로 보고되므로 <code>trustedOrigins</code>의 frontend의 기원을 나열하지 않는 한 거부됩니다.</p>
<pre data-lang="typescript"><code>app.enableCsrfProtection({
  trustedOrigins: ['https://admin.example.com', 'http://localhost:4200'],
});</code></pre>
<p>각 항목은 <code>scheme://host[:port]</code> 양식의 직렬화 된 기원이어야합니다.</p>
<ul>
<li>경로 (<code>/</code>), 쿼리 문자열, 조각, 자격 및 와일드 카드는 허용되지 않습니다. 모든 기원을 별도로 나열하십시오.</li>
<li>Entries는 <code>Origin</code> 헤더를 직렬화하는 방법 브라우저를 정상화합니다. 기본 포트없이 낮은 케이스. <code>https://Example.com:443</code>는 <code>https://example.com</code>이됩니다.</li>
<li><code>Origin</code> 헤더가 정확히 항목 중 하나를 동일하게 할 때 요청이 면제됩니다.</li>
</ul>
<p>잘못된 항목은 시작에서 던져, 예를 들어 <code>Invalid trusted origin "https://example.com/": expected "scheme://host[:port]", without a path, query string or fragment.</code></p>
<blockquote>
<p><a href="#/security/cors">CORS</a>가 허용한 경고 근원은 자동적으로 신뢰되지 않습니다. 십자가origin 정면이 credentials를 가진 국가 변화 요구에, <code>trustedOrigins</code>에 있는 그것의 근원을 너무 목록으로 만들면.</p>
</blockquote>
<h2 id="excluding-routes">예외 경로</h2>
<p>서버 서버 요청은 일반적으로 <code>Sec-Fetch-Site</code> 또는 <code>Origin</code>를 수행하지 않습니다. 따라서 모든 구성없이 검사를 통과합니다. <code>Origin</code> 헤더를 설정하는 웹훅 보낸 사람의 예를 들어, 외국 원산지 요청을 수락해야 할 때 경로가 제외되거나, 크로스 사이트 양식 <code>POST</code> (SAML, OAuth 's <code>form_post</code> 응답 모드)로 애플리케이션을 다시 전송하는 정체성 프로바이더로부터.</p>
<p>예외는 <a href="#/middleware">Middleware</a>Consumer.exclude() (중요한 참조)의 한 것과 같이 선언됩니다. 경로로, 모든 요청 방법을 일치하거나 경로, 방법 및 옵션 버전과 <code>RouteInfo</code> 객체로 일치합니다. 경로는 글로벌 접두사 없이 선언됩니다:</p>
<pre data-lang="typescript"><code>// main.ts
import { RequestMethod } from '@nestjs/common';

app.setGlobalPrefix('api');
app.enableCsrfProtection({
  exclude: [
    // POST /api/webhooks/stripe
    { path: 'webhooks/stripe', method: RequestMethod.POST },
    // POST /api/auth/saml/callback
    { path: 'auth/saml/callback', method: RequestMethod.POST },
  ],
});</code></pre>
<p>예외는 애플리케이션이 초기화될 때 해결됩니다.</p>
<ul>
<li>글로벌 접두사는 추가됩니다. 노선이 제외되지 않는 한. 예외가 접두사에서 제외되는 경로와 매개 변수나 와일드카드가 없는 경우, 접두사 없이 제공되는 경로에 적용된다. 이 경기는 항상 case-sensitive입니다. 예를 들어, <code>webhooks/stripe</code>과는 접두사에서 제외되며 <code>webhooks/*path</code>는 <code>/api/webhooks/github</code> 및 <code>/webhooks/stripe</code> 모두 제외됩니다. <a href="#/faq/global-prefix">↗ global prefix</a></li>
<li>URI 버전으로 <code>version</code> 속성의 <code>version</code> 세그먼트가 추가됩니다. 기본 <code>version</code>은 적용되지 않습니다. 따라서 버전 경로의 배당에 <code>version</code>을 설정하십시오. <a href="#/http/versioning">↗ URI versioning</a></li>
<li>경로 매개 변수와 와일드 카드는 경로 경로에서 작동, 예를 들어 <code>webhooks/:provider</code> 또는 <code>webhooks/*path</code>.</li>
</ul>
<p><code>MiddlewareConsumer.exclude()</code>과는 달리, 경기는 lenient 경기가 제외되지 않는 경로에 도달 할 수 있기 때문에 정확합니다.</p>
<ul>
<li>일치는 case-sensitive이며, 트레일 슬래시는 일치하지 않습니다. 쿼리 문자열은 무시됩니다.</li>
<li>비수형 요청 경로는 결코 일치하지 않습니다: <code>//</code>, <code>.</code> 또는 <code>..</code> 세그먼트, <code>;</code>, <code>#</code>, <code>\\</code>, 또는 % 인코딩 <code>.</code>, <code>/</code> 또는 <code>\\</code><code>.</code> 이러한 요청을 포함하는 경로는 다른 것과 같은 체크를 통해 이동, 그래서 보호가 닫힙니다<code>.</code></li>
<li>Fastify에서, 예외는 <code>rewriteUrl</code> 실행 전에 URL에 대해 일치, <code>MiddlewareConsumer.exclude()</code>와 같이.</li>
</ul>
<p>Fastify 애플리케이션을 사용하면 <code>ignoreTrailingSlash</code> 또는 <code>caseSensitive: false</code> 라우터 옵션을 활성화하면 예외 경로의 변형이 여전히 경로에 도달하지만 제외되지 않습니다. 따라서 거부됩니다. 클라이언트가 그런 변형이 필요한 경우, 명시적으로 나열하십시오. 트레일 슬래시가 배설 경로에서 벗겨지기 때문에, 선택적 그룹을 사용하여 일치합니다.</p>
<pre data-lang="typescript"><code>app.enableCsrfProtection({
  exclude: [
    // matches /webhooks/stripe and /webhooks/stripe/
    { path: 'webhooks/stripe{/}', method: RequestMethod.POST },
    // a variant accepted with caseSensitive: false
    { path: 'webhooks/Stripe', method: RequestMethod.POST },
  ],
});</code></pre>
<p>목록 대신 <code>exclude</code>은 플랫폼 요청 객체 (an Express <code>Request</code>, <code>FastifyRequest</code> 또는 <code>NodeRequest</code>)를 수신하고 <code>true</code>를 반환하여 체크를 건너 뛸 수 있도록 사전을받습니다. 그렇지 않으면 거절 될 요청에만 불립니다.</p>
<blockquote>
<p>경고 전염성이 원시 요청을받습니다. 위의 일치 규칙은 적용되지 않습니다. 예를 들어 <code>request.url</code>이 <code>/public/</code>로 시작되는지 테스트하는 것은 라우터 또는 프록시가 <code>/account</code>로 해결 될 수 있는 <code>/public/../account</code>를 검사합니다. 할 수 있는 경로 목록을 미리.</p>
</blockquote>
<h2 id="limitations">계정 관리</h2>
<ul>
<li>보호는 토큰 계획이 아닙니다. 브라우저의 <code>Sec-Fetch-Site</code> 헤더에 의존합니다. 이는 브라우저가 소스 (HTTPS 또는 <code>localhost</code>) 또는 <code>Origin</code> 헤더에만 보내지 않는 것입니다.</li>
<li><code>GET</code>, <code>HEAD</code> 및 <code>OPTIONS</code> 요청은 절대로 검사되지 않습니다. 이러한 메소드의 핸들러는 국가를 변경하지 않아야합니다.</li>
<li><code>Origin</code>/<code>Host</code> fallback은 계획이 없다는 것을 알 수 없습니다. <code>Sec-Fetch-Site</code>를 보내지 않는 브라우저의 경우 <code>http://example.com</code>에서 <code>https://example.com</code>에 요청이 허용됩니다 (오픈되는 경우), 이동. <a href="#/security/helmet#default-headers">HSTS</a>, <code>app.useSecurityHeaders()</code>는 기본적으로 전송, 이것에 따라 전송.</li>
<li><code>X-Forwarded-Host</code>은 무시됩니다. <code>Host</code> 헤더를 다시 씁니다 프록시 뒤에, <code>Sec-Fetch-Site</code>를 전송하지 않는 브라우저는 낙하를 밝히고 <code>403</code>를받습니다. <code>Host</code>를 보존하거나 <code>trustedOrigins</code>에 대한 공개적인 기원을 추가하는 프록시를 구성합니다.</li>
<li><code>403</code> 응답은 CORS가 <code>NestFactory.create()</code>의 <code>cors</code> 옵션이있는 경우 보호 후 등록되면 CORS 헤더를 수행하지 않습니다.</li>
<li><code>app.use()</code> 이전 <code>enableCsrfProtection()</code>가 체크 전에 등록 된 Middleware, 그런 미들웨어 답변이 검사되지 않은 요청.</li>
<li>WebSocket 업그레이드 요청이 체크되지 않습니다. 귀하의 <a href="#/websockets/gateways">게이트웨이</a>가 쿠키와 연결되는 경우, Handhake의 <code>Origin</code> 헤더를 직접 검증합니다.</li>
</ul>
<h2 id="when-you-need-a-token-based-approach">토큰 기반 접근 방식을 필요로 할 때</h2>
<p>CSRF는 브라우저가 자동 요청을 요청할 수 있도록 비범성 클라이언트와 같은 모바일 앱, CLI 도구 및 기타 서버와 같은 자격 증명을 남겼습니다. CSRF 보호가 필요하지 않습니다. 그들의 요청은 <code>Sec-Fetch-Site</code> 또는 <code>Origin</code>를 수행하고 허용됩니다.</p>
<p>2023년부터 <code>Sec-Fetch-Site</code>을 보낸 모든 상록 브라우저. 머리가 아닌 클라이언트처럼 보이지 않는 매우 오래된 브라우저, 그래서 그들의 요청도 허용됩니다. 이러한 브라우저의 사용자를 보호해야 하는 경우, 아래 설명된 토큰 기반 구성표를 추가합니다.</p>
<h2 id="token-based-protection">토큰 기반 보호</h2>
<p>토큰 기반 계획은 쿠키 또는 세션에 비밀을 저장하고 각 국가 변경 요청으로 일치하는 토큰을 보내도록 클라이언트가 필요합니다. 클라이언트 코드와 패키지에 변경이 필요하며, 아래 플랫폼에 따라 달라집니다.</p>
<h3 id="express">Express</h3>
<p><a href="https://github.com/Psifi-Solutions/csrf-csrf">csrf-csrf</a> 패키지를 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i csrf-csrf</code></pre>
<p>그런 다음 글로벌 미들웨어로 미들웨어를 등록하십시오. <code>doubleCsrf()</code> 기능은 <code>getSecret</code> 및 <code>getSessionIdentifier</code> 옵션이 필요합니다. 다른 옵션에는 기본적으로 있습니다.</p>
<pre data-lang="typescript"><code>// main.ts
import { doubleCsrf } from 'csrf-csrf';

const { doubleCsrfProtection } = doubleCsrf(doubleCsrfOptions);
app.use(doubleCsrfProtection);</code></pre>
<blockquote>
<p>경고 csrf-csrf 문서에 명시된대로, 이 미들웨어는 세션 미들웨어 또는 <code>cookie-parser</code>을 초기화하기 위해 필요합니다. <code>doubleCsrf()</code>는 또한 토큰을 생성하는 기능을 반환합니다. 더 자세한 내용은 문서를 참조하세요. <a href="https://github.com/Psifi-Solutions/csrf-csrf?tab=readme-ov-file#getting-started">↗ csrf-csrf documentation</a></p>
</blockquote>
<h3 id="fastify">Fastify</h3>
<p><a href="https://github.com/fastify/csrf-protection">@fastify/csrf-protection</a> 패키지를 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i @fastify/csrf-protection</code></pre>
<p>그런 다음 Fastify 플러그인으로 등록하십시오.</p>
<pre data-lang="typescript"><code>// main.ts
import fastifyCsrf from '@fastify/csrf-protection';

// after registering a storage plugin
await app.register(fastifyCsrf);</code></pre>
<blockquote>
<p>@fastify/csrf-protection 문서에 설명된 대로 경고, 이 플러그인은 저장 플러그인 (<code>@fastify/cookie</code>, <code>@fastify/session</code>, 또는 <code>@fastify/secure-session</code>)가 등록되기 위하여 먼저 필요합니다. <a href="https://github.com/fastify/csrf-protection#usage">↗ @fastify/csrf-protection documentation</a></p>
</blockquote>
`,
  en: `<p>Cross-site request forgery (CSRF or XSRF) is an attack in which a malicious site makes a user's browser send unwanted, state-changing requests to your application. Because the browser attaches the user's cookies to those requests, the application treats them as if the user had sent them on purpose.</p>
<p>Starting with NestJS v12.1, Nest has built-in CSRF protection. It works the same way on Express, Fastify and the <a href="#/http/performance#node-adapter">Node adapter</a>, and needs no extra package, cookie, session, or change to your client code.</p>
<h2 id="how-it-works">How it works</h2>
<p>Modern browsers tell the server where each request comes from. They send a <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Sec-Fetch-Site"><code>Sec-Fetch-Site</code></a> header (part of Fetch Metadata), which is <code>same-origin</code> when one of your own pages made the request, and <code>same-site</code> or <code>cross-site</code> when another site did. They also send an <code>Origin</code> header with cross-origin requests. The built-in protection rejects state-changing requests that the browser reports as cross-origin, following the algorithm of Go 1.25's <a href="https://pkg.go.dev/net/http#CrossOriginProtection"><code>CrossOriginProtection</code></a>.</p>
<p>In detail, each request is checked as follows:</p>
<ol>
<li><code>GET</code>, <code>HEAD</code> and <code>OPTIONS</code> requests are always allowed.</li>
<li>If the request has a <code>Sec-Fetch-Site</code> header, the values <code>same-origin</code> and <code>none</code> (a navigation the user started, such as opening a bookmark) are allowed. Any other value, including <code>same-site</code>, is rejected.</li>
<li>If the request has neither a <code>Sec-Fetch-Site</code> nor an <code>Origin</code> header, it is allowed, because it does not come from a browser.</li>
<li>Otherwise, the host of the <code>Origin</code> header must match the request's <code>Host</code> header (<code>:authority</code> on HTTP/2). The comparison is case-insensitive and ignores the default port of the scheme, so <code>https://example.com</code> matches <code>example.com:443</code>. The <code>X-Forwarded-Host</code> header is ignored.</li>
</ol>
<p>A request that would be rejected is still allowed when it matches an <a href="#/security/csrf#excluding-routes">excluded route</a>, or when its <code>Origin</code> is one of the <a href="#/security/csrf#trusted-origins">trusted origins</a>.</p>
<h2 id="getting-started">Getting started</h2>
<p>To enable the protection, call the <code>enableCsrfProtection()</code> method on the Nest application object:</p>
<pre data-lang="typescript"><code>// main.ts
const app = await NestFactory.create(AppModule);
app.enableCsrfProtection();
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>The check runs for every request, including requests to routes that do not exist, before Nest middleware, body parsing, guards, interceptors and route handlers. The following rules apply:</p>
<ul>
<li>Call <code>enableCsrfProtection()</code> before <code>app.init()</code> or <code>app.listen()</code>. Calling it afterwards, or calling it twice, throws an error.</li>
<li>Options are validated when you call the method, so a bad configuration fails at startup. For example, a misspelled option throws <code>Invalid CSRF protection options: unknown option "trustedOrigin" (expected "trustedOrigins", "exclude").</code></li>
<li>The check is registered as a framework-level middleware (Express and the Node adapter) or <code>onRequest</code> hook (Fastify) at the point where you call the method. Middleware registered with <code>app.use()</code> before that call runs first, so call <code>enableCsrfProtection()</code> right after <code>NestFactory.create()</code>.</li>
<li><code>app.useSecurityHeaders()</code> (see <a href="#/security/helmet">Security headers</a>) shares the same request hook. You can call the two methods in any order: the headers are always written before the CSRF check runs, so rejected requests carry them too.</li>
<li><code>setGlobalPrefix()</code> and <code>enableVersioning()</code> can be called before or after <code>enableCsrfProtection()</code>, because exclusions are resolved when the application initializes.</li>
</ul>
<h2 id="rejected-requests">Rejected requests</h2>
<p>A rejected request becomes a <code>ForbiddenException</code>, which goes through your global <a href="#/exception-filters">exception filters</a> like any other exception. Without a custom filter, the client receives a <code>403</code> response like this:</p>
<pre data-lang="json"><code>{
  "message": "Cross-origin request detected from Sec-Fetch-Site header",
  "error": "Forbidden",
  "statusCode": 403
}</code></pre>
<p>When the request has no <code>Sec-Fetch-Site</code> header and its <code>Origin</code> does not match <code>Host</code>, the message is <code>Cross-origin request detected, and/or browser is out of date: Sec-Fetch-Site is missing, and Origin does not match Host</code>.</p>
<p>Since the check runs before routing, controller-scoped filters, guards and interceptors don't run for rejected requests.</p>
<h2 id="options">Options</h2>
<p>The <code>enableCsrfProtection()</code> method takes an optional options object:</p>
<pre data-lang="typescript"><code>app.enableCsrfProtection({
  trustedOrigins: ['https://admin.example.com'],
  exclude: [{ path: 'webhooks/stripe', method: RequestMethod.POST }],
});</code></pre>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>trustedOrigins</code></td>
<td><code>string[]</code></td>
<td>Origins that may send cross-origin, state-changing requests. Defaults to none.</td>
</tr>
<tr>
<td><code>exclude</code></td>
<td>an array of paths and <code>RouteInfo</code> objects, or a function</td>
<td>Requests that skip the check. Consulted only for requests that would otherwise be rejected.</td>
</tr>
</tbody></table>
<p>Any other option is rejected when the method is called.</p>
<h2 id="trusted-origins">Trusted origins</h2>
<p>A frontend served from another origin, such as an admin panel on a sibling subdomain, sends cross-origin requests. The browser reports them as <code>same-site</code> or <code>cross-site</code>, so they are rejected unless you list the frontend's origin in <code>trustedOrigins</code>:</p>
<pre data-lang="typescript"><code>app.enableCsrfProtection({
  trustedOrigins: ['https://admin.example.com', 'http://localhost:4200'],
});</code></pre>
<p>Each entry must be a serialized origin in the form <code>scheme://host[:port]</code>:</p>
<ul>
<li>A path (even a trailing <code>/</code>), query string, fragment, credentials and wildcards are not allowed. List every origin separately.</li>
<li>Entries are normalized the way browsers serialize the <code>Origin</code> header: lower-case, without the default port. <code>https://Example.com:443</code> becomes <code>https://example.com</code>.</li>
<li>A request is exempt when its <code>Origin</code> header equals one of the entries exactly.</li>
</ul>
<p>An invalid entry throws at startup, for example <code>Invalid trusted origin "https://example.com/": expected "scheme://host[:port]", without a path, query string or fragment.</code></p>
<blockquote>
<p><strong>Warning</strong> Origins allowed by <a href="#/security/cors">CORS</a> are not trusted automatically. If a cross-origin frontend sends state-changing requests with credentials, list its origin in <code>trustedOrigins</code> too.</p>
</blockquote>
<h2 id="excluding-routes">Excluding routes</h2>
<p>Server-to-server requests usually carry neither <code>Sec-Fetch-Site</code> nor <code>Origin</code>, so they pass the check without any configuration. Exclude a route when it must accept requests with a foreign origin, for example from a webhook sender that sets an <code>Origin</code> header, or from an identity provider that sends the user back to your application with a cross-site form <code>POST</code> (SAML, or OAuth's <code>form_post</code> response mode).</p>
<p>Exclusions are declared like the ones of <code>MiddlewareConsumer.exclude()</code> (see <a href="#/middleware">Middleware</a>): as a path, which matches every request method, or as a <code>RouteInfo</code> object with a <code>path</code>, a <code>method</code>, and an optional <code>version</code>. Paths are declared without the global prefix:</p>
<pre data-lang="typescript"><code>// main.ts
import { RequestMethod } from '@nestjs/common';

app.setGlobalPrefix('api');
app.enableCsrfProtection({
  exclude: [
    // POST /api/webhooks/stripe
    { path: 'webhooks/stripe', method: RequestMethod.POST },
    // POST /api/auth/saml/callback
    { path: 'auth/saml/callback', method: RequestMethod.POST },
  ],
});</code></pre>
<p>Exclusions are resolved when the application initializes:</p>
<ul>
<li>The <a href="#/faq/global-prefix">global prefix</a> is added, unless the route is excluded from it. If an exclusion matches a path that is excluded from the prefix and has no parameters or wildcards, it also applies to that path, which is served without the prefix. This match is always case-sensitive. For example, with <code>webhooks/stripe</code> excluded from the prefix, <code>webhooks/*path</code> excludes both <code>/api/webhooks/github</code> and <code>/webhooks/stripe</code>.</li>
<li>With <a href="#/http/versioning">URI versioning</a>, the version segment of the <code>version</code> property is added. The default version is not applied, so set <code>version</code> on the exclusion of a versioned route.</li>
<li>Route parameters and wildcards work as in route paths, for example <code>webhooks/:provider</code> or <code>webhooks/*path</code>.</li>
</ul>
<p>Unlike <code>MiddlewareConsumer.exclude()</code>, the match is exact, because a lenient match could let a request reach a route that is not excluded:</p>
<ul>
<li>Matching is case-sensitive, and a trailing slash does not match. The query string is ignored.</li>
<li>Non-canonical request paths never match: paths that contain <code>//</code>, <code>.</code> or <code>..</code> segments, <code>;</code>, <code>#</code>, <code>\\</code>, or a percent-encoded <code>.</code>, <code>/</code> or <code>\\</code>. Such requests go through the check like any other, so the protection fails closed.</li>
<li>On Fastify, exclusions are matched against the URL before <code>rewriteUrl</code> runs, as with <code>MiddlewareConsumer.exclude()</code>.</li>
</ul>
<p>If your Fastify application enables the <code>ignoreTrailingSlash</code> or <code>caseSensitive: false</code> router options, variants of an excluded path still reach the route but are not excluded, so they are rejected. If clients need such variants, list them explicitly. Because a trailing slash is stripped from an exclusion path, use an optional group to match it:</p>
<pre data-lang="typescript"><code>app.enableCsrfProtection({
  exclude: [
    // matches /webhooks/stripe and /webhooks/stripe/
    { path: 'webhooks/stripe{/}', method: RequestMethod.POST },
    // a variant accepted with caseSensitive: false
    { path: 'webhooks/Stripe', method: RequestMethod.POST },
  ],
});</code></pre>
<p>Instead of a list, <code>exclude</code> also accepts a predicate that receives the platform request object (an Express <code>Request</code>, a <code>FastifyRequest</code> or a <code>NodeRequest</code>) and returns <code>true</code> to skip the check. It is called only for requests that would otherwise be rejected.</p>
<blockquote>
<p><strong>Warning</strong> A predicate receives the raw request, so none of the matching rules above apply to it. For example, a predicate that tests whether <code>request.url</code> starts with <code>/public/</code> also skips the check for <code>/public/../account</code>, which a router or proxy may resolve to <code>/account</code>. Prefer a list of routes where you can.</p>
</blockquote>
<h2 id="limitations">Limitations</h2>
<ul>
<li>The protection is not a token scheme. It relies on the browser's <code>Sec-Fetch-Site</code> header, which browsers only send to secure origins (HTTPS or <code>localhost</code>), or on the <code>Origin</code> header.</li>
<li><code>GET</code>, <code>HEAD</code> and <code>OPTIONS</code> requests are never checked, so handlers for these methods must not change state.</li>
<li>The <code>Origin</code>/<code>Host</code> fallback does not know the scheme. For browsers that don't send <code>Sec-Fetch-Site</code>, a request from <code>http://example.com</code> to <code>https://example.com</code> is allowed (fails open), as in Go. <a href="#/security/helmet#default-headers">HSTS</a>, which <code>app.useSecurityHeaders()</code> sends by default, mitigates this.</li>
<li><code>X-Forwarded-Host</code> is ignored. Behind a proxy that rewrites the <code>Host</code> header, browsers that don't send <code>Sec-Fetch-Site</code> hit the fallback and receive a <code>403</code>. Configure the proxy to preserve <code>Host</code>, or add your public origin to <code>trustedOrigins</code>.</li>
<li>A <code>403</code> response does not carry CORS headers when CORS is registered after the protection, which is the case with the <code>cors</code> option of <code>NestFactory.create()</code>.</li>
<li>Middleware registered with <code>app.use()</code> before <code>enableCsrfProtection()</code> runs before the check, and requests that such middleware answers are not checked.</li>
<li>WebSocket upgrade requests are not checked. If your <a href="#/websockets/gateways">gateways</a> authenticate connections with cookies, validate the handshake's <code>Origin</code> header yourself.</li>
</ul>
<h2 id="when-you-need-a-token-based-approach">When you need a token-based approach</h2>
<p>CSRF abuses the credentials that a browser attaches to requests automatically, so non-browser clients, such as mobile apps, CLI tools and other servers, don't need CSRF protection. Their requests carry neither <code>Sec-Fetch-Site</code> nor <code>Origin</code>, and are allowed.</p>
<p>Every evergreen browser has sent <code>Sec-Fetch-Site</code> since 2023. Very old browsers that send neither header look like non-browser clients, so their requests are allowed too. If you must protect users of such browsers, add a token-based scheme, as described below.</p>
<h2 id="token-based-protection">Token-based protection</h2>
<p>Token-based schemes store a secret in a cookie or session, and require the client to send a matching token with each state-changing request. They need changes to your client code and a package that depends on the underlying platform.</p>
<h3 id="express">Express</h3>
<p>Install the <a href="https://github.com/Psifi-Solutions/csrf-csrf">csrf-csrf</a> package:</p>
<pre data-lang="bash"><code>$ npm i csrf-csrf</code></pre>
<p>Then register its middleware as global middleware. The <code>doubleCsrf()</code> function requires the <code>getSecret</code> and <code>getSessionIdentifier</code> options; the other options have defaults:</p>
<pre data-lang="typescript"><code>// main.ts
import { doubleCsrf } from 'csrf-csrf';

const { doubleCsrfProtection } = doubleCsrf(doubleCsrfOptions);
app.use(doubleCsrfProtection);</code></pre>
<blockquote>
<p><strong>Warning</strong> As noted in the <a href="https://github.com/Psifi-Solutions/csrf-csrf?tab=readme-ov-file#getting-started">csrf-csrf documentation</a>, this middleware requires session middleware or <code>cookie-parser</code> to be initialized beforehand. <code>doubleCsrf()</code> also returns a function that generates the tokens your routes hand to clients. Please refer to the documentation for further details.</p>
</blockquote>
<h3 id="fastify">Fastify</h3>
<p>Install the <a href="https://github.com/fastify/csrf-protection">@fastify/csrf-protection</a> package:</p>
<pre data-lang="bash"><code>$ npm i @fastify/csrf-protection</code></pre>
<p>Then register it as a Fastify plugin:</p>
<pre data-lang="typescript"><code>// main.ts
import fastifyCsrf from '@fastify/csrf-protection';

// after registering a storage plugin
await app.register(fastifyCsrf);</code></pre>
<blockquote>
<p><strong>Warning</strong> As explained in the <a href="https://github.com/fastify/csrf-protection#usage">@fastify/csrf-protection documentation</a>, this plugin requires a storage plugin (<code>@fastify/cookie</code>, <code>@fastify/session</code>, or <code>@fastify/secure-session</code>) to be registered first.</p>
</blockquote>
`
})
