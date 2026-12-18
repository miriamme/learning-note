registerDocument("/http/performance", {
  ko: `<p>Nest는 HTTP 서버로 직접 대화하지 않습니다. <strong>HTTP 어댑터</strong>를 통해, 1 차적인 작업은 프록시 미들웨어 및 핸들러를 적절한 라이브러리 별 구현에 제공합니다. 이 Nest Framework를 독립적으로 만듭니다. 컨트롤러, 프로바이더, 가드, 파이프 및 필터는 어댑터의 각에 변경되지 않고 하나에서 다른 사람에게 마이그레이션 할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>어댑터</th>
<th>패키지</th>
<th>설치하기</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExpressAdapter</code></td>
<td><code>@nestjs/platform-express</code></td>
<td><a href="https://expressjs.com/">Express</a> (기본값)</td>
</tr>
<tr>
<td><code>FastifyAdapter</code></td>
<td><code>@nestjs/platform-fastify</code></td>
<td><a href="https://fastify.dev/">Fastify</a></td>
</tr>
<tr>
<td><code>NodeAdapter</code></td>
<td><code>@nestjs/platform-node</code></td>
<td>Node.js의 <a href="https://nodejs.org/api/http.html">node:http</a> 모듈</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> A Framework 어댑터는 Express와 유사한 요청/response 파이프라인 처리를 제공하는 라이브러리에만 구현할 수 있습니다.</p>
</blockquote>
<h2 id="choosing-an-adapter">어댑터를 선택</h2>
<p>NestJS v12.3부터 <code>NodeAdapter</code>을 추천합니다. 3개의 (공연 참조)의 가장 빠른 것, 그리고 그것의 요구 및 응답 목표는 급행 작풍 돕기로 옵니다, 그래서 가장 급행 미들웨어 및 급행 접합기를 위해 쓴 대부분의 부호, 그것으로 변하지 않는 일. Nest는 여전히 어댑터를 통과하지 않을 때 Express를 사용합니다. <a href="#/http/performance#node-adapter">Node 어댑터</a>에서 표시된 것과 같이, 선택해야 합니다. NestJS v13에서 <code>NodeAdapter</code>은 기본값이 됩니다. <a href="#/http/performance#performance">↗ Performance</a></p>
<p><code>FastifyAdapter</code>을 선택하여 Fastify 플러그인을 사용하며 경로 제약과 같은 기능을 사용합니다. 애플리케이션이 Node 어댑터가 구현되지 않는 Express API에 의존한다면 <code>ExpressAdapter</code>에 머무르십시오. (<a href="#/http/performance#express-compatibility">Express 호환성</a> 참조) 또는 Express를 지원하는 패키지에 대해. <a href="#/http/performance#route-constraints">↗ route constraints</a></p>
<h2 id="performance">(주)에이치</h2>
<p>우리의 벤치 마크 (<code>wrk</code>과 100 Node.js 24에 연결, 일반 <code>GET</code> 경로에 대한, 매개 변수와 <code>GET</code> 경로, 및 JSON 몸과 <code>POST</code> 경로), Nest <code>ExpressAdapter</code>보다 <code>NodeAdapter</code>에 초당 50 % 더 많은 요청을 처리, 그리고 <code>FastifyAdapter</code>에 대한 5 % 이상. 기계에 동일한 벤치 마크를 실행하려면 Nestjs/nest#18063의 단계를 따르십시오. <a href="https://github.com/nestjs/nest/pull/18063#reproducing-the-benchmark">↗ nestjs/nest#18063</a></p>
<p>어댑터가 각 요청의 작은 부분을 처리하는 것을 염두에두고. 데이터베이스를 쿼리하거나 다른 서비스를 호출하는 경로는 그 시간의 대부분을 대기, 그래서 어댑터의 선택은 가장 가벼운 경로에 대한 높은 요청률.</p>
<p>어댑터가 벤치 마크보다 오히려 자신의 애플리케이션에 변경하는 것을 보려면 <a href="https://www.observe.nestjs.com/?ref=docs-http-adapters">NestJS Observe</a>가 설치된 자체 릴리스로 스위치를 배치하십시오. Observe 레코드는 모든 세 개의 어댑터에 동일한 방법을 요청하고 각 릴리스는 이전 경로 당 대기 시간 및 오류율을 비교하는 것이 배타적이므로 더 빠르고 무거운 것을 얻은 경량 경로가 표시됩니다. (출판 및 그 배타를 참조하십시오). <a href="#/observability/dashboard#releases-and-their-verdicts">↗ Releases and their verdicts</a></p>
<h2 id="node-adapter">Node 어댑터</h2>
<p><code>NodeAdapter</code>은 <code>node:http</code> 모듈에 직접 Nest를 실행하며 다른 프레임워크가 없습니다. 우선, 필요한 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-node</code></pre>
<p>그런 다음 <code>NodeAdapter</code> 인스턴스를 <code>NestFactory.create()</code>로 전달합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestNodeApplication&gt;(
    AppModule,
    new NodeAdapter(),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>NestNodeApplication</code> 타입은 애플리케이션 객체의 플랫폼 별 메소드를 제공합니다. <code>useBodyParser()</code>, <code>useStaticAssets()</code>, <code>setViewEngine()</code>, <code>setBaseViewsDir()</code>, <code>setLocal()</code> 및 <code>inject()</code>.</p>
<p><code>NodeAdapter</code> 인스턴스를 <code>createNestApplication()</code>로 전달하여 최종 테스트에서 테스트합니다. 테스트 모듈은 Express 애플리케이션을 만들지 않고 테스트가 애플리케이션을 사용하도록 해서 실행되지 않고 <code>@nestjs/platform-express</code> 패키지가 설치되지 않은 경우 실패합니다.</p>
<pre data-lang="typescript"><code>app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());</code></pre>
<p>Fastify 어댑터와 마찬가지로 <code>app.inject()</code>은 가벼운 my-request를 사용하여 가짜 요청을 보냅니다. 따라서 테스트는 청취 서버 만 <code>app.init()</code>가 필요하지 않습니다. <a href="https://github.com/fastify/light-my-request">↗ light-my-request</a></p>
<pre data-lang="typescript"><code>const result = await app.inject({ method: 'GET', url: '/cats' });
expect(result.statusCode).toEqual(200);</code></pre>
<h3 id="express-compatibility">Express 호환성</h3>
<p>요청 및 응답은 <code>NodeRequest</code> 및 <code>NodeResponse</code>의 인스턴스입니다 (<code>@nestjs/platform-node</code>에서 제외). 디폴트의 <code>IncomingMessage</code> 및 <code>ServerResponse</code>를 Express-style 속성과 미들웨어, 예외 필터 및 <code>@Res()</code> 핸들러가 <code>req.get()</code>, <code>req.is()</code>, <code>req.route</code>, <code>req.ip</code>, <code>req.ips</code>, <code>req.hostname</code>, <code>res.status()</code>, <code>res.send()</code>, <code>res.json()</code>, <code>res.set()</code>, <code>res.type()</code>, <code>res.cookie()</code>, <code>res.redirect()</code>, <code>res.sendFile()</code> 및 <code>res.locals</code>과 같은 일반적으로 의존하는 방법으로 확장합니다. Middleware는 Express-style 스택에서 실행되며 <code>(req, res, next)</code> 서명을 사용합니다.</p>
<p><code>helmet</code>, <code>compression</code>, <code>cookie-parser</code>, <code>express-session</code>, <code>express-rate-limit</code>, <code>csrf-csrf</code>, <code>morgan</code> 및 <code>passport</code> (<code>@nestjs/passport</code> 가드 포함)와 같은 인기있는 Express 미들웨어 패키지, Express 어댑터와 함께 작업. 이 문서의 장은 Express 및 Fastify (예를 들어, <a href="#/http/compression">압축</a> 또는 <a href="#/http/session">세션</a>)에 대한 별도의 지침을 보여 주면 Express를 따르십시오.</p>
<p>Node adapter는 Express와 거의 다릅니다.</p>
<ul>
<li>루트는 Fastify와 같은 특정성에 의해 일치, 오히려 그들이 등록 된 순서보다.</li>
<li>경로는 일치한 케이스 과민하게, 노선, 미들웨어 및 <code>exclude()</code>과 같은, Fastify와.</li>
<li>라우트 핸들러에서 반환된 문자열은 <code>text/plain</code>, <code>text/html</code>로 전송됩니다.</li>
<li><code>req.path</code>은 라우터 일치하는 데코드 경로이므로, 경로와 같은 경로를 볼 수 있도록 중간체를 확인합니다.</li>
<li>어댑터는 <code>ETag</code> 헤더가 없으며, 조건부 요청 (None-Match, <code>If-Modified-Since</code>)는 핸들러가 <code>ETag</code> 또는 <code>Last-Modified</code> 자체를 설정하더라도, Fastify와 같이 <code>304</code> 개 이상의 전체 응답을 가져옵니다. <code>res.sendFile()</code> 및 <code>useStaticAssets()</code>는 여전히 <code>ETag</code>를 보내고 <code>304</code> 개와 대답을 보냅니다.</li>
<li>100개 이상의 문자가 일치하지 않는 경로 매개변수 (NO 어댑터 옵션 참조). <a href="#/http/performance#node-adapter-options">↗ Node adapter options</a></li>
<li><code>__proto__</code> 또는 <code>constructor.prototype</code> 키가 있는 JSON 바디는 거부됩니다. (체류 파서 참조). <a href="#/http/performance#body-parsers">↗ Body parsers</a></li>
</ul>
<p>Express API는 사용할 수 없습니다. <code>res.render()</code> ( <a href="#/http/mvc">@Render()</a> decorator 대신), <code>res.download()</code>, ress.format(), rees.attachment(), reS.contentType() (use <code>res.type()</code> 대신), reess.jsonp(), re.links(), rese.location() (use Res.set('Location', urldore), res s.proxy(), reles.proxys.proxy(.proxy), res(), 재즈음성(), req.revent. <a href="#/http/performance#node-adapter-options">↗ options</a></p>
<h3 id="node-adapter-options">Node 어댑터 옵션</h3>
<p>Fastify와 마찬가지로, 경로 매개 변수는 100 문자로 캡핑됩니다. 매개 변수가 더 이상 다른 일치 경로로 떨어지는 요청은, 하나가 있다면 (예를 들어 와일드 카드 루트,), <code>414 URI Too Long</code> 응답을 그렇지 않으면. 한계를 바꾸려면 <code>maxParamLength</code> 구성자에 <code>NodeAdapter</code> 옵션을 전달하십시오.</p>
<pre data-lang="typescript"><code>new NodeAdapter({ maxParamLength: 500 });</code></pre>
<p>역 프록시 또는 로드밸런서 뒤에, 연결은 프록시에서 온다, 그래서 <code>req.ip</code> 프록시의 주소이며 <code>req.protocol</code>는 프록시가 TLS를 종료했을 때 <code>'http'</code>입니다. 클라이언트의 주소, 프로토콜 및 호스트 <code>X-Forwarded-For</code>, <code>X-Forwarded-Proto</code> 및 <code>X-Forwarded-Host</code> 헤더에서 신뢰할 수 있는 프록시 세트를 읽고 <code>trustProxy</code> 옵션을 통과합니다. Fastify로 <code>true</code>을 사용하여 프록시, 주소 또는 프록시의 하위넷을 신뢰합니다. (<code>'loopback'</code> 또는 <code>'10.0.0.0/8'</code>, comma-separated 또는 배열에서) 또는 주소와 hop count가 걸리는 함수는 신뢰를 얻는지 여부를 반환합니다.</p>
<pre data-lang="typescript"><code>new NodeAdapter({ trustProxy: 'loopback' });</code></pre>
<p><code>req.ip</code>, <code>req.ips</code>, <code>req.protocol</code>, <code>req.secure</code>, <code>req.hostname</code>는 Express로 작동하므로 <a href="#/controllers#sub-domain-routing">하위 도메인 라우팅</a>이 가능합니다. Express 설정과는 달리, 옵션은 hop count가 없습니다. Fastify와 마찬가지로, 숫자는 프록시가 아니고, 클라이언트에서 프록시를 말할 수 없기 때문에 <code>X-Forwarded-For</code> 헤더를 보낼 수 있습니다.</p>
<blockquote>
<p>경고 신뢰는 애플리케이션의 앞에 프록시 만. 애플리케이션에 직접 도달할 수 있는 클라이언트는 <code>X-Forwarded-*</code> 헤더를 보낼 수 있습니다.</p>
</blockquote>
<p>기본적으로 쿼리 문자열은 Express 및 Fastify와 같이 플랫 키로 파싱됩니다. <code>?filter[where][name]=John</code>은 <code>filter[where][name]</code> 키를 제공합니다. 배열된 객체와 배열을 파기하려면 <code>querystringParser</code> 옵션을 Fastify로 전달합니다. 그것은 쿼리 문자열로 호출, 주요한 <code>?</code> 없이 (그리고 빈 문자열 때 URL은 아무도):</p>
<pre data-lang="typescript"><code>import qs from 'qs';

new NodeAdapter({ querystringParser: (str) =&gt; qs.parse(str) });</code></pre>
<h3 id="body-parsers">Body parsers</h3>
<p>노드 어댑터는 자체 <code>json</code>, <code>urlencoded</code>, <code>text</code> 및 <code>raw</code> 바디 패서저와 함께 제공되므로 <code>body-parser</code> 패키지에 따라 달라지지 않습니다. <code>limit</code>, <code>inflate</code>, <code>strict</code>, <code>type</code>과 같은 <code>body-parser</code> 카운터와 같은 옵션을 가지고 있습니다. Express와 마찬가지로 Nest는 <code>json</code> 및 <code>urlencoded</code> 패서더를 기본적으로 등록하고 <code>rawBody</code> 옵션과 <code>useBodyParser()</code> 방식은 <a href="#/faq/raw-body">Raw body</a>에 설명되어 있습니다.</p>
<p>기본 신체 크기 제한은 <code>100kb</code>이며 Express와 마찬가지로 Fastify 어댑터가 1 MiB의 Fastify의 기본을 상속합니다. 더 큰 몸은 <code>413 Payload Too Large</code> 응답으로 거절됩니다. 한계를 올리려면 <a href="#/faq/raw-body#body-parser-size-limit">Body parser size limit</a>를 참조하십시오.</p>
<p>Fastify처럼 <code>json</code> 패서저는 프로토 타입 속성을 주입하는 신체를 거부합니다. <code>__proto__</code> 또는 <code>constructor.prototype</code> 키가 <code>400 Bad Request</code> 응답을 가져옵니다. 이 키를 대신 드롭하거나 (<code>body-parser</code> 행동)을 유지하려면 <code>onProtoPoisoning</code> 및 <code>onConstructorPoisoning</code> 옵션이 <code>'remove'</code> 또는 <code>'ignore'</code>로 설정합니다. <code>urlencoded</code> 파서는 동일한 옵션을 가지고 있습니다.</p>
<pre data-lang="typescript"><code>app.useBodyParser('json', { onProtoPoisoning: 'remove' });</code></pre>
<h3 id="server-timeouts">Server timeouts</h3>
<p>Express와 마찬가지로 어댑터는 Node의 <code>http.Server</code>의 기본을 유지 : idle은 5 초 (<code>keepAliveTimeout</code>) 이후 닫히며 요청은 300 초 (<code>requestTimeout</code>) 내에서 전체에 도착해야 합니다. 72 초 및 제한이 없는 것을 신속하게 설정하십시오. 로드밸런서 또는 역 프록시 뒤에, 프록시의 idle timeout보다 <code>keepAliveTimeout</code>를 더 이상 유지, 그렇지 않으면 프록시는 서버가 닫고 <code>502 Bad Gateway</code> 응답을 재사용 할 수 있습니다. <code>listen()</code>를 호출하기 전에 서버에서 타임아웃을 설정:</p>
<pre data-lang="typescript"><code>const server = app.getHttpServer();
server.keepAliveTimeout = 72_000;</code></pre>
<h3 id="static-assets-and-views">정적 자산과 전망</h3>
<p><code>useStaticAssets()</code>은 서브콘트랙트 패키지를 사용하여 디렉터리를 제공합니다. 해당 패키지의 옵션이 걸립니다, 플러스 <code>prefix</code>, Express와. <code>setViewEngine()</code>는 Express(<a href="#/http/mvc">Model-View-Controller</a> 참조)와 같은 엔진의 이름을 받아, 또는 <code>@fastify/view</code>의 옵션 객체, 엔진과 <code>templates</code> 디렉터리. <a href="https://www.npmjs.com/package/serve-static">↗ serve-static</a></p>
<h3 id="other-packages">다른 패키지</h3>
<ul>
<li><a href="#/http/file-upload">파일 업로드</a>: <code>FileInterceptor()</code>, 다른 업로드 인터셉터, <code>MulterModule</code> <code>@nestjs/platform-node</code> 대신 <code>@nestjs/platform-express</code> 가져 오기. 그들은 같은 Multer 기반 상호 작용자이므로 파일 업로드 챕터의 나머지는 변경되지 않습니다.</li>
<li>단일 페이지 애플리케이션을 제공: <code>@nestjs/serve-static</code> 패키지 (v12.1.1 이상) 어댑터를 통해 파일을 제공, 그래서 <code>express</code> 패키지가 필요하지 않습니다. 클라이언트 측 경로에 대한 그것의 단점 경로는 <code>@nestjs/platform-node</code> v12.3.1 이상이어야 합니다.</li>
<li><strong>GraphQL:</strong> Express와 같이 <code>@nestjs/apollo</code> 드라이버 (v14.1.1 이상)를 사용합니다. <code>@nestjs/mercurius</code> 드라이버는 Fastify 어댑터가 필요합니다.</li>
</ul>
<h2 id="fastify-adapter">Fastify 어댑터</h2>
<p><a href="https://github.com/fastify/fastify">Fastify</a>는 Express와 유사한 방식으로 디자인 문제를 해결하기 때문에 Nest를 위한 좋은 대안 기구입니다. 플러그인의 자체 생태계와 함께 제공됩니다. Fastify를 사용하려면 아래 그림과 같이 내장 <code>FastifyAdapter</code>을 선택하십시오.</p>
<h3 id="installation">설치</h3>
<p>첫째로, 필요한 포장을 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-fastify</code></pre>
<h3 id="adapter">어댑터</h3>
<p>Fastify 플랫폼이 설치되면 <code>FastifyAdapter</code>을 사용할 수 있습니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter()
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>기본적으로 Fastify는 <code>localhost</code> 인터페이스에서만 듣습니다 (빠른 시작 가이드를 참조). 다른 호스트에 연결을 허용하려면 <code>'0.0.0.0'</code>를 <code>listen()</code> 통화로 지정하십시오. <a href="https://fastify.dev/docs/latest/Guides/Getting-Started/#your-first-server">↗ Fastify getting started guide</a></p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(),
  );
  await app.listen(3000, '0.0.0.0');
}</code></pre>
<h3 id="platform-specific-packages">플랫폼 특정 패키지</h3>
<p><code>FastifyAdapter</code>을 사용할 때 Nest는 HTTP 프로바이더로 Fastify를 사용합니다. Express에서 의존하는 요리법이 작동하지 않을 수 있음을 의미합니다. 대신 Fastify-equivalent 패키지를 사용하십시오.</p>
<h3 id="redirect-response">Redirect 응답</h3>
<p>빠른 핸들 리디렉션은 약간 다르게 Express보다. Fastify로 리디렉션하려면 <code>status()</code>을 가진 상태 코드를 설정한 다음 URL을 <code>redirect()</code>로 호출하십시오.</p>
<pre data-lang="typescript"><code>@Get()
index(@Res() res) {
  res.status(302).redirect('/login');
}</code></pre>
<h3 id="fastify-options">Fastify 옵션</h3>
<p><code>FastifyAdapter</code> 생성기를 통해 Fastify 인스턴스에 옵션을 전달할 수 있습니다. 예를 들어:</p>
<pre data-lang="typescript"><code>new FastifyAdapter({ logger: true });</code></pre>
<h3 id="middleware">미들웨어</h3>
<p>Middleware 기능은 Fastify의 래퍼 대신 <code>req</code> 및 <code>res</code> 객체를받습니다. 이것은 <code>@fastify/middie</code> 패키지가 후드 아래에 사용 된 것과 같은 방법, 작품입니다. 더 많은 정보를 위한 Fastify Middleware 문서를 참조하십시오. <a href="https://fastify.dev/docs/latest/Reference/Middleware/">↗ Fastify middleware documentation</a></p>
<pre data-lang='typescript title="logger.middleware.ts"'><code>import { Injectable, NestMiddleware } from '@nestjs/common';
import type { FastifyRequest, FastifyReply } from 'fastify';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: FastifyRequest['raw'], res: FastifyReply['raw'], next: () =&gt; void) {
    console.log('Request...');
    next();
  }
}</code></pre>
<pre data-lang='javascript title="logger.middleware.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware {
  use(req, res, next) {
    console.log('Request...');
    next();
  }
}</code></pre>
<p>이 Express는 중간체를 포팅할 때 몇 가지 방법으로 다릅니다.</p>
<ul>
<li><code>res</code>은 <code>res.status()</code> 또는 <code>res.json()</code>와 같은 Exp<code>res</code>s 헬퍼가 없으며 <code>TypeError</code>를 던지고 요청은 <code>500</code> 응답으로 실패합니다. 요청을 거부하려면 예외를 던집니다 (예 : <code>throw new UnauthorizedException()</code>), 예외 레이어는 일치 응답으로 전환합니다. <a href="#/exception-filters">↗ exceptions layer</a></li>
<li>중간웨어는 요청 몸을 파쇄하기 전에 실행되며, <code>req</code>은 루트 매개 변수를 수행하지 않습니다. <code>req.body</code> 및 <code>req.params</code>는 <code>undefined</code>입니다. 서명된 몸 확인과 같은 그들에 따라 달라지는 체크는 둘 다 유효하다 후에 실행하는 감시에서 속합니다. <a href="#/guards">↗ guard</a></li>
</ul>
<blockquote>
<p><strong>Hint</strong> Guards, interceptors 및 예외 필터는 <code>switchToHttp()</code>에서 Fastify의 <code>FastifyRequest</code> 및 <code>FastifyReply</code> 래퍼를 얻을 수 있으며 중간 인식이 수신되는 원료가 아닙니다. <code>reply.status()</code> 및 <code>reply.send()</code>를 사용하여 Node.js 응답을 언젠가 하거나 <code>reply.raw</code>을 사용합니다.</p>
</blockquote>
<h3 id="route-config">Route Config</h3>
<p>Fastify의 경로 설정 기능을 적용하려면 <code>@RouteConfig()</code> 데코레이터를 사용하십시오. <a href="https://fastify.dev/docs/latest/Reference/Routes/#config">↗ route config</a></p>
<pre data-lang="typescript"><code>@RouteConfig({ output: 'hello world' })
@Get()
index(@Req() req) {
  return req.routeOptions.config.output;
}</code></pre>
<h3 id="route-constraints">Route Constraints</h3>
<p>Fastify의 노선 제약 기능을 적용하기 위해 <code>@RouteConstraints()</code> 데코레이터를 사용하십시오. <a href="https://fastify.dev/docs/latest/Reference/Routes/#constraints">↗ route constraints</a></p>
<pre data-lang="typescript"><code>@RouteConstraints({ version: '1.2.x' })
newFeature() {
  return 'This works only for version &gt;= 1.2.x';
}</code></pre>
<blockquote>
<p>힌트 <code>@RouteConfig()</code> 및 <code>@RouteConstraints()</code>는 <code>@nestjs/platform-fastify</code>에서 가져오기됩니다.</p>
</blockquote>
<h3 id="example">예제</h3>
<p>작업 예제는 Nestjs/nest 저장소에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/10-fastify">↗ nestjs/nest repository</a></p>
<h2 id="express-adapter">Express 어댑터</h2>
<p><a href="https://expressjs.com/">Express</a>는 널리 이용되고 잘 알려져 있으며, 호환되는 미들웨어의 엄청난 세트를 가지고 있습니다. Nest는 <code>NestFactory.create()</code>에 어댑터를 통과하지 않을 때 <code>@nestjs/platform-express</code> 패키지에서 <code>ExpressAdapter</code>을 사용하므로 설정이 필요하지 않습니다. 애플리케이션 객체의 Express-specific 메소드에 액세스하려면 <code>NestExpressApplication</code> 유형을 통과하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);</code></pre>
<p><code>NodeAdapter</code>이 기본이면 Express에서 애플리케이션을 유지하려면 <code>ExpressAdapter</code> 인스턴스를 명시적으로 전달하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import {
  ExpressAdapter,
  NestExpressApplication,
} from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(
    AppModule,
    new ExpressAdapter(),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
`,
  en: `<p>Nest doesn't talk to an HTTP server directly. It goes through an <strong>HTTP adapter</strong>, whose primary job is to proxy middleware and handlers to the appropriate library-specific implementations. This makes Nest framework independent: your controllers, providers, guards, pipes, and filters run unchanged on each of the adapters below, and you can migrate from one to another.</p>
<table>
<thead>
<tr>
<th>Adapter</th>
<th>Package</th>
<th>Built on</th>
</tr>
</thead>
<tbody><tr>
<td><code>ExpressAdapter</code></td>
<td><code>@nestjs/platform-express</code></td>
<td><a href="https://expressjs.com/">Express</a> (the default)</td>
</tr>
<tr>
<td><code>FastifyAdapter</code></td>
<td><code>@nestjs/platform-fastify</code></td>
<td><a href="https://fastify.dev/">Fastify</a></td>
</tr>
<tr>
<td><code>NodeAdapter</code></td>
<td><code>@nestjs/platform-node</code></td>
<td>The <a href="https://nodejs.org/api/http.html"><code>node:http</code></a> module of Node.js</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> A framework adapter can only be implemented for a library that provides request/response pipeline processing similar to Express.</p>
</blockquote>
<h2 id="choosing-an-adapter">Choosing an adapter</h2>
<p>Starting with NestJS v12.3, we recommend the <code>NodeAdapter</code>. It is the fastest of the three (see <a href="#/http/performance#performance">Performance</a>), and its request and response objects come with the Express-style helpers, so most Express middleware, and most code written for the Express adapter, work with it unchanged. Nest still uses Express when you don't pass an adapter, so you need to opt in, as shown in <a href="#/http/performance#node-adapter">Node adapter</a>. In NestJS v13, the <code>NodeAdapter</code> will become the default.</p>
<p>Choose the <code>FastifyAdapter</code> to use Fastify plugins and features such as <a href="#/http/performance#route-constraints">route constraints</a>. Stay on the <code>ExpressAdapter</code> if your application relies on Express APIs that the Node adapter doesn't implement (see <a href="#/http/performance#express-compatibility">Express compatibility</a>), or on a package that supports only Express.</p>
<h2 id="performance">Performance</h2>
<p>In our benchmarks (<code>wrk</code> with 100 connections on Node.js 24, against a plain <code>GET</code> route, a <code>GET</code> route with a parameter, and a <code>POST</code> route with a JSON body), Nest handled about 50% more requests per second on the <code>NodeAdapter</code> than on the <code>ExpressAdapter</code>, and about 5% more than on the <code>FastifyAdapter</code>. To run the same benchmark on your machine, follow the steps in <a href="https://github.com/nestjs/nest/pull/18063#reproducing-the-benchmark">nestjs/nest#18063</a>.</p>
<p>Keep in mind that the adapter handles only a small part of each request. A route that queries a database or calls other services spends most of its time waiting for them, so the choice of adapter matters most for lightweight routes at high request rates.</p>
<p>To see what switching adapters changes in your own application rather than in a benchmark, deploy the switch as its own release with <a href="https://www.observe.nestjs.com/?ref=docs-http-adapters" title="NestJS Observe">NestJS Observe</a> installed. Observe records requests the same way on all three adapters, and each release gets a verdict that compares latency and error rates per route before and after it, so a lightweight route that got faster and a heavy one that didn't move both show up (see <a href="#/observability/dashboard#releases-and-their-verdicts">Releases and their verdicts</a>).</p>
<h2 id="node-adapter">Node adapter</h2>
<p>The <code>NodeAdapter</code> runs Nest directly on the <code>node:http</code> module, with no other framework in between. First, install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-node</code></pre>
<p>Then pass a <code>NodeAdapter</code> instance to <code>NestFactory.create()</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestNodeApplication&gt;(
    AppModule,
    new NodeAdapter(),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>The <code>NestNodeApplication</code> type gives you the platform-specific methods of the application object: <code>useBodyParser()</code>, <code>useStaticAssets()</code>, <code>setViewEngine()</code>, <code>setBaseViewsDir()</code>, <code>setLocal()</code>, and <code>inject()</code>.</p>
<p>Pass a <code>NodeAdapter</code> instance to <code>createNestApplication()</code> in your end-to-end tests as well. Without one, the testing module creates an Express application, so the tests don't run on the adapter your application uses, and they fail if the <code>@nestjs/platform-express</code> package is not installed:</p>
<pre data-lang="typescript"><code>app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());</code></pre>
<p>As with the Fastify adapter, <code>app.inject()</code> sends a fake request to the application with <a href="https://github.com/fastify/light-my-request">light-my-request</a>, so a test doesn't need a listening server, only <code>app.init()</code>:</p>
<pre data-lang="typescript"><code>const result = await app.inject({ method: 'GET', url: '/cats' });
expect(result.statusCode).toEqual(200);</code></pre>
<h3 id="express-compatibility">Express compatibility</h3>
<p>Requests and responses are instances of <code>NodeRequest</code> and <code>NodeResponse</code> (exported from <code>@nestjs/platform-node</code>). They extend Node's <code>IncomingMessage</code> and <code>ServerResponse</code> with the Express-style properties and methods that middleware, exception filters, and <code>@Res()</code> handlers usually rely on, such as <code>req.get()</code>, <code>req.is()</code>, <code>req.route</code>, <code>req.ip</code>, <code>req.ips</code>, <code>req.hostname</code>, <code>res.status()</code>, <code>res.send()</code>, <code>res.json()</code>, <code>res.set()</code>, <code>res.type()</code>, <code>res.cookie()</code>, <code>res.redirect()</code>, <code>res.sendFile()</code>, and <code>res.locals</code>. Middleware runs in an Express-style stack and uses the same <code>(req, res, next)</code> signature.</p>
<p>Popular Express middleware packages, such as <code>helmet</code>, <code>compression</code>, <code>cookie-parser</code>, <code>express-session</code>, <code>express-rate-limit</code>, <code>csrf-csrf</code>, <code>morgan</code>, and <code>passport</code> (along with the <code>@nestjs/passport</code> guards), work as they do with the Express adapter. When a chapter of this documentation shows separate instructions for Express and Fastify (for example, <a href="#/http/compression">Compression</a> or <a href="#/http/session">Session</a>), follow the Express ones.</p>
<p>The Node adapter deliberately differs from Express in a few places:</p>
<ul>
<li>Routes are matched by specificity, as with Fastify, rather than in the order they were registered.</li>
<li>Paths are matched case-sensitively, for routes, middleware, and <code>exclude()</code> alike, as with Fastify.</li>
<li>A string returned from a route handler is sent as <code>text/plain</code>, not <code>text/html</code>.</li>
<li><code>req.path</code> is the decoded path that the router matched, so a middleware that checks it sees the same path as the routes.</li>
<li>The adapter adds no <code>ETag</code> header, and a conditional request (<code>If-None-Match</code>, <code>If-Modified-Since</code>) gets the full response rather than a <code>304 Not Modified</code>, as with Fastify, even if the handler sets <code>ETag</code> or <code>Last-Modified</code> itself. <code>res.sendFile()</code> and <code>useStaticAssets()</code> still send an <code>ETag</code> and answer with <code>304</code>.</li>
<li>A route parameter longer than 100 characters doesn't match (see <a href="#/http/performance#node-adapter-options">Node adapter options</a>).</li>
<li>A JSON body with <code>__proto__</code> or <code>constructor.prototype</code> keys is rejected (see <a href="#/http/performance#body-parsers">Body parsers</a>).</li>
</ul>
<p>Some Express APIs are not available: <code>res.render()</code> (use the <a href="#/http/mvc"><code>@Render()</code></a> decorator instead), <code>res.download()</code>, <code>res.format()</code>, <code>res.attachment()</code>, <code>res.contentType()</code> (use <code>res.type()</code> instead), <code>res.jsonp()</code>, <code>res.links()</code>, <code>res.location()</code> (use <code>res.set('Location', url)</code> instead), <code>res.vary()</code>, <code>req.accepts()</code> and its variants, <code>req.fresh</code> and <code>req.stale</code>, <code>req.host</code>, <code>req.range()</code>, <code>req.subdomains</code>, <code>req.xhr</code>, mounting an Express application with <code>app.use()</code>, and Express settings, for which the adapter takes <a href="#/http/performance#node-adapter-options">options</a> instead (<code>trustProxy</code> for the <code>trust proxy</code> setting, for example).</p>
<h3 id="node-adapter-options">Node adapter options</h3>
<p>As with Fastify, route parameters are capped at 100 characters. A request whose parameter is longer falls through to another matching route, if there is one (a wildcard route, for example), and gets a <code>414 URI Too Long</code> response otherwise. To change the limit, pass the <code>maxParamLength</code> option to the <code>NodeAdapter</code> constructor:</p>
<pre data-lang="typescript"><code>new NodeAdapter({ maxParamLength: 500 });</code></pre>
<p>Behind a reverse proxy or a load balancer, connections come from the proxy, so <code>req.ip</code> is the proxy's address, and <code>req.protocol</code> is <code>'http'</code> when the proxy terminates TLS. To read the client's address, protocol, and host from the <code>X-Forwarded-For</code>, <code>X-Forwarded-Proto</code>, and <code>X-Forwarded-Host</code> headers that a trusted proxy sets, pass the <code>trustProxy</code> option. As with Fastify, it takes <code>true</code> to trust every proxy, the addresses or subnets of your proxies (such as <code>'loopback'</code> or <code>'10.0.0.0/8'</code>, comma-separated or in an array), or a function that takes an address and its hop count and returns whether to trust it:</p>
<pre data-lang="typescript"><code>new NodeAdapter({ trustProxy: 'loopback' });</code></pre>
<p><code>req.ip</code>, <code>req.ips</code>, <code>req.protocol</code>, <code>req.secure</code>, and <code>req.hostname</code> then work as they do with Express, and so does <a href="#/controllers#sub-domain-routing">sub-domain routing</a>. Unlike the Express setting, the option takes no hop count: as with Fastify, a number trusts no proxy, since it cannot tell a proxy from a client that sends its own <code>X-Forwarded-For</code> header.</p>
<blockquote>
<p><strong>Warning</strong> Trust only the proxies in front of your application. A client that can reach the application directly can send any <code>X-Forwarded-*</code> header.</p>
</blockquote>
<p>By default, query strings are parsed into flat keys, as with Express and Fastify: <code>?filter[where][name]=John</code> gives a <code>filter[where][name]</code> key. To parse nested objects and arrays, pass the <code>querystringParser</code> option, as with Fastify. It is called with the query string, without the leading <code>?</code> (and with an empty string when the URL has none):</p>
<pre data-lang="typescript"><code>import qs from 'qs';

new NodeAdapter({ querystringParser: (str) =&gt; qs.parse(str) });</code></pre>
<h3 id="body-parsers">Body parsers</h3>
<p>The Node adapter comes with its own <code>json</code>, <code>urlencoded</code>, <code>text</code>, and <code>raw</code> body parsers, so it doesn't depend on the <code>body-parser</code> package. They take the same options as their <code>body-parser</code> counterparts, such as <code>limit</code>, <code>inflate</code>, <code>strict</code>, and <code>type</code>. As with Express, Nest registers the <code>json</code> and <code>urlencoded</code> parsers by default, and the <code>rawBody</code> option and the <code>useBodyParser()</code> method work as described in <a href="#/faq/raw-body">Raw body</a>.</p>
<p>The default body size limit is <code>100kb</code>, as with Express, while the Fastify adapter inherits Fastify's default of 1 MiB. A larger body is rejected with a <code>413 Payload Too Large</code> response. To raise the limit, see <a href="#/faq/raw-body#body-parser-size-limit">Body parser size limit</a>.</p>
<p>Like Fastify, the <code>json</code> parser rejects a body that tries to inject prototype properties: a body with a <code>__proto__</code> or <code>constructor.prototype</code> key gets a <code>400 Bad Request</code> response. To drop these keys instead, or to keep them (the <code>body-parser</code> behavior), set the <code>onProtoPoisoning</code> and <code>onConstructorPoisoning</code> options to <code>'remove'</code> or <code>'ignore'</code>. The <code>urlencoded</code> parser takes the same options.</p>
<pre data-lang="typescript"><code>app.useBodyParser('json', { onProtoPoisoning: 'remove' });</code></pre>
<h3 id="server-timeouts">Server timeouts</h3>
<p>As with Express, the adapter keeps the defaults of Node's <code>http.Server</code>: an idle keep-alive connection is closed after 5 seconds (<code>keepAliveTimeout</code>), and a request has to arrive in full within 300 seconds (<code>requestTimeout</code>). Fastify sets these to 72 seconds and no limit. Behind a load balancer or a reverse proxy, keep <code>keepAliveTimeout</code> longer than the proxy's idle timeout, otherwise the proxy can reuse a connection the server is closing and answer <code>502 Bad Gateway</code>. Set the timeouts on the server before calling <code>listen()</code>:</p>
<pre data-lang="typescript"><code>const server = app.getHttpServer();
server.keepAliveTimeout = 72_000;</code></pre>
<h3 id="static-assets-and-views">Static assets and views</h3>
<p><code>useStaticAssets()</code> serves a directory with the <a href="https://www.npmjs.com/package/serve-static">serve-static</a> package. It takes the options of that package, plus a <code>prefix</code>, as with Express. <code>setViewEngine()</code> accepts either the name of an engine, as with Express (see <a href="#/http/mvc">Model-View-Controller</a>), or the options object of <code>@fastify/view</code>, with the engine and the <code>templates</code> directory.</p>
<h3 id="other-packages">Other packages</h3>
<ul>
<li><strong>File upload:</strong> import <code>FileInterceptor()</code>, the other upload interceptors, and <code>MulterModule</code> from <code>@nestjs/platform-node</code> instead of <code>@nestjs/platform-express</code>. They are the same Multer-based interceptors, so the rest of the <a href="#/http/file-upload">File upload</a> chapter applies unchanged.</li>
<li><strong>Serving a single-page application:</strong> the <code>@nestjs/serve-static</code> package (v12.1.1 or later) serves the files through the adapter, so it doesn't need the <code>express</code> package. Its fallback route for client-side paths requires <code>@nestjs/platform-node</code> v12.3.1 or later.</li>
<li><strong>GraphQL:</strong> use the <code>@nestjs/apollo</code> driver (v14.1.1 or later), as with Express. The <code>@nestjs/mercurius</code> driver requires the Fastify adapter.</li>
</ul>
<h2 id="fastify-adapter">Fastify adapter</h2>
<p><a href="https://github.com/fastify/fastify">Fastify</a> is a good alternative framework for Nest because it solves design issues in a similar way to Express. It comes with its own ecosystem of plugins. To use Fastify, choose the built-in <code>FastifyAdapter</code>, as shown below.</p>
<h3 id="installation">Installation</h3>
<p>First, install the required package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-fastify</code></pre>
<h3 id="adapter">Adapter</h3>
<p>Once the Fastify platform is installed, you can use the <code>FastifyAdapter</code>.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter()
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>By default, Fastify listens only on the <code>localhost</code> interface (see the <a href="https://fastify.dev/docs/latest/Guides/Getting-Started/#your-first-server">Fastify getting started guide</a>). To accept connections on other hosts, specify <code>'0.0.0.0'</code> in the <code>listen()</code> call:</p>
<pre data-lang="typescript"><code>async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(),
  );
  await app.listen(3000, '0.0.0.0');
}</code></pre>
<h3 id="platform-specific-packages">Platform specific packages</h3>
<p>When you use the <code>FastifyAdapter</code>, Nest uses Fastify as the <strong>HTTP provider</strong>. This means that recipes that rely on Express may not work. Use Fastify-equivalent packages instead.</p>
<h3 id="redirect-response">Redirect response</h3>
<p>Fastify handles redirect responses slightly differently than Express. To redirect with Fastify, set the status code with <code>status()</code>, then call <code>redirect()</code> with the URL:</p>
<pre data-lang="typescript"><code>@Get()
index(@Res() res) {
  res.status(302).redirect('/login');
}</code></pre>
<h3 id="fastify-options">Fastify options</h3>
<p>You can pass options to the Fastify instance through the <code>FastifyAdapter</code> constructor. For example:</p>
<pre data-lang="typescript"><code>new FastifyAdapter({ logger: true });</code></pre>
<h3 id="middleware">Middleware</h3>
<p>Middleware functions receive the raw <code>req</code> and <code>res</code> objects instead of Fastify's wrappers. This is how the <code>@fastify/middie</code> package, which Nest uses under the hood, works. See the <a href="https://fastify.dev/docs/latest/Reference/Middleware/">Fastify middleware documentation</a> for more information.</p>
<pre data-lang='typescript title="logger.middleware.ts"'><code>import { Injectable, NestMiddleware } from '@nestjs/common';
import type { FastifyRequest, FastifyReply } from 'fastify';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: FastifyRequest['raw'], res: FastifyReply['raw'], next: () =&gt; void) {
    console.log('Request...');
    next();
  }
}</code></pre>
<pre data-lang='javascript title="logger.middleware.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware {
  use(req, res, next) {
    console.log('Request...');
    next();
  }
}</code></pre>
<p>This differs from Express in a few ways that matter when porting middleware:</p>
<ul>
<li>The raw <code>res</code> has no Express helpers such as <code>res.status()</code> or <code>res.json()</code>, so calling them throws a <code>TypeError</code> and the request fails with a <code>500</code> response. To reject a request, throw an exception (for example, <code>throw new UnauthorizedException()</code>), and the <a href="#/exception-filters">exceptions layer</a> turns it into the matching response.</li>
<li>Middleware runs before Fastify parses the request body, and the raw <code>req</code> doesn't carry the route parameters, so <code>req.body</code> and <code>req.params</code> are <code>undefined</code> inside it. Checks that depend on them, such as verifying a signed body, belong in a <a href="#/guards">guard</a>, which runs after both are available.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Guards, interceptors, and exception filters get Fastify's <code>FastifyRequest</code> and <code>FastifyReply</code> wrappers from <code>switchToHttp()</code>, not the raw objects that middleware receives. Use <code>reply.status()</code> and <code>reply.send()</code> there, or <code>reply.raw</code> for the underlying Node.js response.</p>
</blockquote>
<h3 id="route-config">Route Config</h3>
<p>Use the <code>@RouteConfig()</code> decorator to apply Fastify's <a href="https://fastify.dev/docs/latest/Reference/Routes/#config">route config</a> feature.</p>
<pre data-lang="typescript"><code>@RouteConfig({ output: 'hello world' })
@Get()
index(@Req() req) {
  return req.routeOptions.config.output;
}</code></pre>
<h3 id="route-constraints">Route Constraints</h3>
<p>Use the <code>@RouteConstraints()</code> decorator to apply Fastify's <a href="https://fastify.dev/docs/latest/Reference/Routes/#constraints">route constraints</a> feature.</p>
<pre data-lang="typescript"><code>@RouteConstraints({ version: '1.2.x' })
newFeature() {
  return 'This works only for version &gt;= 1.2.x';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@RouteConfig()</code> and <code>@RouteConstraints()</code> are imported from <code>@nestjs/platform-fastify</code>.</p>
</blockquote>
<h3 id="example">Example</h3>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/10-fastify">nestjs/nest repository</a>.</p>
<h2 id="express-adapter">Express adapter</h2>
<p><a href="https://expressjs.com/">Express</a> is widely used, well known, and has an enormous set of compatible middleware. Nest uses the <code>ExpressAdapter</code> from the <code>@nestjs/platform-express</code> package when you don't pass an adapter to <code>NestFactory.create()</code>, so no setup is required. To access the Express-specific methods of the application object, pass the <code>NestExpressApplication</code> type:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);</code></pre>
<p>To keep your application on Express once the <code>NodeAdapter</code> becomes the default, pass an <code>ExpressAdapter</code> instance explicitly:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import {
  ExpressAdapter,
  NestExpressApplication,
} from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(
    AppModule,
    new ExpressAdapter(),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
`
})
