registerDocument("/faq/nest-vs-fastify-express-hono", {
  ko: `<p>빠른, Express 및 호노 경로 요청을 처리기에, 당신은 선택하거나 그 주위에 무슨 말을 쓰기. Nest는 모듈, 의존성 주입, 가드, 파이프 및 첫 번째 파티 패키지와 함께 전체 백엔드를 구성하고 Express, Fastify 또는 Node의 자체 <code>node:http</code> 위에 실행합니다. 그래서 Nest는 Fastify 또는 Express를 대체하지 않습니다 : 그들은 그것이 실행하는 것을 할 수 있습니다. 이 페이지는 당신이 선택하는 데 도움이됩니다.</p>
<h2 id="when-to-use-which">사용 할 때</h2>
<table>
<thead>
<tr>
<th>당신이 건물</th>
<th>더 나은 적합</th>
<th>왜</th>
</tr>
</thead>
<tbody><tr>
<td>성장할 백엔드: 더 많은 모듈, 더 많은 개발자, 데이터베이스, 배경 작업</td>
<td>Nest</td>
<td>모듈, 의존성 주입, 가드 및 파이프는 하나의 구조를 제공하고, 서비스는 테스트가 쉽습니다.</td>
</tr>
<tr>
<td>많은 팀과 긴 라이브 코덱과 엔터프라이즈급 시스템</td>
<td>Nest</td>
<td>모든 팀은 동일한 구조에서 작동하고, 핵심 팀은 기업 지원을 제안합니다 <a href="https://enterprise.nestjs.com">↗ enterprise support</a></td>
</tr>
<tr>
<td>인증, 검증 및 데이터베이스를 가진 작은 API</td>
<td>Nest 또는 Fastify</td>
<td><code>nest new --minimal</code>은 하나의 파일에서 시작, 공식 패키지는 나머지를 추가. Fastify는 플러그인과 같은 수행하고 각 경로의 코드 <a href="#/cli/usages#one-file-projects">↗ 파일 하나</a></td>
</tr>
<tr>
<td>카프카, RabbitMQ, NATS 또는 gRPC에 대한 마이크로서비스</td>
<td>Nest</td>
<td>수송은 첫번째 당이고 1개의 프로그램 모형을 공유합니다 <a href="#/microservices/basics">↗ transports</a></td>
</tr>
<tr>
<td>프록시 또는 webhook 수신기와 같은 몇 가지 경로에 머물 수있는 서비스</td>
<td>Fastify 또는 Hono</td>
<td>구성 할 아무것도 없다.</td>
</tr>
<tr>
<td>Cloudflare 노동자 또는 다른 가장자리 실행 시간에 API</td>
<td>Hono</td>
<td>Web Standards에 내장되어 있으며 기본적으로 실행됩니다. <a href="#/faq/cloudflare-workers">Cloudflare Workers</a>를 참조하십시오.</td>
</tr>
<tr>
<td>A Next.js는 API를 사용한 경로 유형을 프론트엔드, 코드 생성 없이 공유합니다.</td>
<td>Hono</td>
<td>RPC 클라이언트는 경로에서 유형이 있습니다. Nest로, 공유 패키지는 스키마 및 유형이 아닌 <a href="#/recipes/nextjs">↗ a shared package</a></td>
</tr>
<tr>
<td>이미 작동하는 Express 애플리케이션</td>
<td>Express 또는 Nest를 한 번에</td>
<td>Express에서 마이그레이션은 양쪽 측을 옆으로 실행합니다. <a href="#/migrating/express">↗ Migrating from Express</a></td>
</tr>
<tr>
<td>매우 작은 경로에 가장 높은 요청 비율</td>
<td>Fastify</td>
<td>Nest의 앞에 몇 %입니다. 성능보기 <a href="#/faq/nest-vs-fastify-express-hono#performance">↗ Performance</a></td>
</tr>
</tbody></table>
<h2 id="what-comes-with-each">각과 함께 오는 것</h2>
<table>
<thead>
<tr>
<th></th>
<th>Nest</th>
<th>Fastify</th>
<th>Express</th>
<th>Hono</th>
</tr>
</thead>
<tbody><tr>
<td>모듈과 의존성 주입</td>
<td><a href="#/modules">에 내장</a></td>
<td>캡슐화 된 플러그인, 컨테이너 없음</td>
<td>당신을 디자인</td>
<td>당신을 디자인</td>
</tr>
<tr>
<td>요청 유효성 검사</td>
<td><a href="#/application/validation">내장 파이프</a>, 클래스 또는 모든 표준 Schema 라이브러리</td>
<td>각 경로에 JSON Schema를 설명합니다. 내장.</td>
<td>라이브러리를 추가합니다.</td>
<td><code>@hono/zod-validator</code> 또는 유사합니다.</td>
</tr>
<tr>
<td>인증</td>
<td><a href="#/security/authentication">@nestjs/authentication</a>과 <a href="#/guards">가드</a></td>
<td><code>@fastify/jwt</code> 및 기타 플러그인</td>
<td>Passport이나 자신의 미들웨어</td>
<td><code>hono/jwt</code> 및 기타 미들웨어</td>
</tr>
<tr>
<td>OpenAPI</td>
<td><a href="#/openapi/introduction"><code>@nestjs/swagger</code></a></td>
<td><code>@fastify/swagger</code></td>
<td>라이브러리를 추가합니다.</td>
<td><code>@hono/zod-openapi</code></td>
</tr>
<tr>
<td>WebSockets</td>
<td><a href="#/websockets/gateways">Gateways</a>, Socket.IO 또는 <code>ws</code>과</td>
<td><code>@fastify/websocket</code></td>
<td>라이브러리를 추가합니다.</td>
<td><code>@hono/node-ws</code>과 같은 런타임  헬퍼</td>
</tr>
<tr>
<td>배경 작업</td>
<td><a href="#/application/queues">@nestjs/bullmq</a> 및 <a href="#/reliability/workflows">@nestjs/workflows</a> 프로세스에 대한 작업 일</td>
<td>라이브러리를 추가합니다.</td>
<td>라이브러리를 추가합니다.</td>
<td>라이브러리를 추가합니다.</td>
</tr>
<tr>
<td>Microservice 운송</td>
<td><a href="#/microservices/basics"><code>@nestjs/microservices</code></a></td>
<td>라이브러리를 추가합니다.</td>
<td>라이브러리를 추가합니다.</td>
<td>라이브러리를 추가합니다.</td>
</tr>
<tr>
<td>스트리밍 설명.</td>
<td><code>Response</code> 또는 스트림을 반환합니다. <a href="#/http/streaming-responses">↗ Return a Response or a stream</a></td>
<td>핸들러에서 스트림을 보냅니다.</td>
<td>응답에 대한 쓰기</td>
<td><code>streamSSE</code> 및 기타 헬퍼</td>
</tr>
<tr>
<td>테스트</td>
<td>프로바이더를 대체 할 수 있는 <a href="#/fundamentals/testing">@nestjs/testing</a></td>
<td><code>fastify.inject()</code></td>
<td>Supertest를 추가합니다.</td>
<td><code>app.request()</code></td>
</tr>
<tr>
<td>프론트엔드와 공유된 유형들</td>
<td><a href="#/recipes/nextjs">공유 패키지</a></td>
<td>라이브러리를 추가합니다.</td>
<td>라이브러리를 추가합니다.</td>
<td>RPC 클라이언트가 내장되어 있습니다.</td>
</tr>
</tbody></table>
<p>Nest에는 우편, 파일 저장, 캐싱, 자물쇠 및 관측성과 같은 이 테이블 쇼를 위한 첫번째 당 포장이 있습니다. 가득 차있는 명부를 위해 포함되는 건전지를 보십시오. <a href="#/faq/batteries-included">↗ 기능별 공식 패키지</a></p>
<h2 id="how-small-a-nest-application-can-be">작은 Nest 애플리케이션이 될 수있는 방법</h2>
<p><code>nest new my-api --minimal</code>은 코드가 하나의 파일인 <code>src/main.ts</code>인 애플리케이션을 생성합니다.</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

@Injectable()
class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}

@Controller()
class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

@Module({
  controllers: [AppController],
  providers: [AppService],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>nest g resource users</code>은 모듈을 추가하고 <code>src/main.ts</code>가 긴 경우, 루트 모듈을 자체 파일로 이동할 수 있습니다. <a href="#/cli/usages#one-file-projects">One-file 프로젝트</a>를 참조하십시오.</p>
<p>모듈 클래스는 선택도. <code>NestFactory.create()</code>에 메타 데이터를 전달하고 <code>AppModule</code> 선언을 드롭 :</p>
<pre data-lang='typescript title="src/main.ts"'><code>const app = await NestFactory.create({
  controllers: [AppController],
  providers: [AppService],
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>클래스를 다시 가져올 때 metadata에서 루트 모듈을 참조하십시오. <a href="#/modules#root-module-from-metadata">↗ 메타데이터로 루트 모듈 구성하기</a></p>
<p>Fastify, Express 및 Hono는 몇 줄을 시작으로 애플리케이션이 작을 때 이점을 유지합니다. 인증이 성장함에 따라, 그 부품 공유 서비스, 테스트가 어떻게 변화하는지, 디자인에 의존성을 대체하는 방법. Nest는 그 앞에 결정합니다.</p>
<h2 id="performance">(주)에이치</h2>
<p><code>GET /</code>에서 두 번째로 요청하면, 각 서버가 Hello world에 답합니다!, Node.js 24.20에서 3초의 워밍업 후 8초 동안 <code>wrk -t4 -c100</code>을 사용하여. 각 수는 3개의 둥근의 매체입니다:</p>
<table>
<thead>
<tr>
<th>Server</th>
<th><code>GET /</code></th>
</tr>
</thead>
<tbody><tr>
<td>Fastify</td>
<td>57.1k</td>
</tr>
<tr>
<td>Node의 Nest</td>
<td>55.6k</td>
</tr>
<tr>
<td>Node에서 Hono</td>
<td>53.1k</td>
</tr>
<tr>
<td>Fastify의 Nest</td>
<td>52.6k</td>
</tr>
<tr>
<td>Express</td>
<td>37.0k</td>
</tr>
<tr>
<td>Express의 Nest</td>
<td>37.0k</td>
</tr>
</tbody></table>
<p><a href="#/http/performance#node-adapter">NodeAdapter</a>과 마찬가지로 Nest는 일반 Fastify보다 초당 약 3 %의 적은 요청을 처리했으며 Node의 Hono보다 약 5 % 더 많으며 일반 Express보다 약 50 % 더 많은 것을 처리했습니다.</p>
<p>M1 Pro에 별도의 라운드, 경로 매개 변수와 JSON 몸:</p>
<table>
<thead>
<tr>
<th>Server</th>
<th><code>GET /users/:id</code></th>
<th><code>POST /echo</code> (JSON)</th>
</tr>
</thead>
<tbody><tr>
<td>Express</td>
<td>35.6k</td>
<td>30.1k</td>
</tr>
<tr>
<td>Fastify</td>
<td>54.0k</td>
<td>43.5k</td>
</tr>
<tr>
<td>Express의 Nest</td>
<td>34.5k</td>
<td>28.2k</td>
</tr>
<tr>
<td>Fastify의 Nest</td>
<td>48.4k</td>
<td>40.2k</td>
</tr>
<tr>
<td>Node의 Nest</td>
<td>51.0k</td>
<td>42.4k</td>
</tr>
</tbody></table>
<p>Node의 Nest는 일반 패스트리스의 36% 내외에 와서 일반 Express의 41-43%를 유지했습니다.</p>
<p>이 작업을 수행하려면, neest#18063에 있는 단계를 따르십시오, 또한 Hono, Koa, Elysia 및 AdonisJS를 위한 서버가 있는. 다른 기계는 다른 틈을 주고, Hono의 수는 Node만 다루고, 다른 런타임이 실행되지 않습니다. <a href="https://github.com/nestjs/nest/pull/18063#reproducing-the-benchmark">↗ nestjs/nest#18063</a></p>
<p>이 루트는 거의 작동하지 않습니다. 데이터베이스를 쿼리하거나 다른 서비스를 호출하는 경로는 그 시간의 대부분을 대기, 그래서 대부분의 애플리케이션에 이러한 차이는 선택을 결정하지 않을 것입니다.</p>
<h2 id="moving-to-nest-later">나중에 Nest로 이동</h2>
<p>선택은 최종적이지 않습니다:</p>
<ul>
<li>Fastify에서 Nest는 <code>FastifyAdapter</code>을 통해 동일한 서버에 실행되며 플러그인은 작동을 유지합니다. Fastify에서 마이그레이션을 참조하십시오. <a href="#/migrating/fastify">↗ Migrating from Fastify</a></li>
<li>Express에서, 노선은 한 번에 한 번에 한꺼번에 한 번에 이동, 또는 한 번에. Express에서 마이그레이션을 참조하십시오. <a href="#/migrating/express">↗ Migrating from Express</a></li>
</ul>
`,
  en: `<p>Fastify, Express and Hono route requests to your handlers, and you choose or write what goes around them. Nest organizes the whole backend, with modules, dependency injection, guards, pipes and first-party packages, and it runs on top of Express, Fastify or Node's own <code>node:http</code>. So Nest doesn't replace Fastify or Express: they can be what it runs on. This page helps you choose.</p>
<h2 id="when-to-use-which">When to use which</h2>
<table>
<thead>
<tr>
<th>What you're building</th>
<th>Better fit</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>A backend that will grow: more modules, more developers, a database, background jobs</td>
<td>Nest</td>
<td>Modules, dependency injection, guards and pipes give it one structure, and services are easy to test</td>
</tr>
<tr>
<td>An enterprise-grade system, with many teams and a long-lived codebase</td>
<td>Nest</td>
<td>Every team works in the same structure, and the core team offers <a href="https://enterprise.nestjs.com">enterprise support</a></td>
</tr>
<tr>
<td>A small API with authentication, validation and a database</td>
<td>Nest or Fastify</td>
<td><code>nest new --minimal</code> starts from <a href="#/cli/usages#one-file-projects">one file</a>, and first-party packages add the rest. Fastify does the same with plugins and less code around each route</td>
</tr>
<tr>
<td>Microservices over Kafka, RabbitMQ, NATS or gRPC</td>
<td>Nest</td>
<td>The <a href="#/microservices/basics">transports</a> are first-party and share one programming model</td>
</tr>
<tr>
<td>A service that will stay a few routes, such as a proxy or a webhook receiver</td>
<td>Fastify or Hono</td>
<td>There's nothing to organize</td>
</tr>
<tr>
<td>An API on Cloudflare Workers or another edge runtime</td>
<td>Hono</td>
<td>It's built on Web Standards and runs there natively. See <a href="#/faq/cloudflare-workers">Cloudflare Workers</a></td>
</tr>
<tr>
<td>A Next.js frontend sharing route types with its API, with no code generation</td>
<td>Hono</td>
<td>Its RPC client infers types from the routes. With Nest, <a href="#/recipes/nextjs">a shared package</a> holds the schemas and types instead</td>
</tr>
<tr>
<td>An Express application that already works</td>
<td>Express, or Nest one route at a time</td>
<td><a href="#/migrating/express">Migrating from Express</a> runs both side by side</td>
</tr>
<tr>
<td>The highest request rate on routes that do very little</td>
<td>Fastify</td>
<td>It's a few percent ahead of Nest. See <a href="#/faq/nest-vs-fastify-express-hono#performance">Performance</a></td>
</tr>
</tbody></table>
<h2 id="what-comes-with-each">What comes with each</h2>
<table>
<thead>
<tr>
<th></th>
<th>Nest</th>
<th>Fastify</th>
<th>Express</th>
<th>Hono</th>
</tr>
</thead>
<tbody><tr>
<td>Modules and dependency injection</td>
<td><a href="#/modules">Built in</a></td>
<td>Encapsulated plugins, no container</td>
<td>You design it</td>
<td>You design it</td>
</tr>
<tr>
<td>Request validation</td>
<td><a href="#/application/validation">Built-in pipes</a>, with classes or any Standard Schema library</td>
<td>JSON Schema on each route, built in</td>
<td>Add a library</td>
<td><code>@hono/zod-validator</code> or similar</td>
</tr>
<tr>
<td>Authentication</td>
<td><a href="#/security/authentication"><code>@nestjs/authentication</code></a> and <a href="#/guards">guards</a></td>
<td><code>@fastify/jwt</code> and other plugins</td>
<td>Passport or your own middleware</td>
<td><code>hono/jwt</code> and other middleware</td>
</tr>
<tr>
<td>OpenAPI</td>
<td><a href="#/openapi/introduction"><code>@nestjs/swagger</code></a></td>
<td><code>@fastify/swagger</code></td>
<td>Add a library</td>
<td><code>@hono/zod-openapi</code></td>
</tr>
<tr>
<td>WebSockets</td>
<td><a href="#/websockets/gateways">Gateways</a>, with Socket.IO or <code>ws</code></td>
<td><code>@fastify/websocket</code></td>
<td>Add a library</td>
<td>Runtime helpers such as <code>@hono/node-ws</code></td>
</tr>
<tr>
<td>Background jobs</td>
<td><a href="#/application/queues"><code>@nestjs/bullmq</code></a>, and <a href="#/reliability/workflows"><code>@nestjs/workflows</code></a> for processes that take days</td>
<td>Add a library</td>
<td>Add a library</td>
<td>Add a library</td>
</tr>
<tr>
<td>Microservice transports</td>
<td><a href="#/microservices/basics"><code>@nestjs/microservices</code></a></td>
<td>Add a library</td>
<td>Add a library</td>
<td>Add a library</td>
</tr>
<tr>
<td>Streaming</td>
<td><a href="#/http/streaming-responses">Return a <code>Response</code> or a stream</a></td>
<td>Send a stream from a handler</td>
<td>Write to the response</td>
<td><code>streamSSE</code> and other helpers</td>
</tr>
<tr>
<td>Testing</td>
<td><a href="#/fundamentals/testing"><code>@nestjs/testing</code></a>, which can replace providers</td>
<td><code>fastify.inject()</code></td>
<td>Add Supertest</td>
<td><code>app.request()</code></td>
</tr>
<tr>
<td>Types shared with a frontend</td>
<td><a href="#/recipes/nextjs">A shared package</a></td>
<td>Add a library</td>
<td>Add a library</td>
<td>RPC client built in</td>
</tr>
</tbody></table>
<p>Nest has first-party packages for more than this table shows, such as mail, file storage, caching, locks and observability. See <a href="#/faq/batteries-included">Batteries included</a> for the full list.</p>
<h2 id="how-small-a-nest-application-can-be">How small a Nest application can be</h2>
<p><code>nest new my-api --minimal</code> generates an application whose code is one file, <code>src/main.ts</code>:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

@Injectable()
class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}

@Controller()
class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

@Module({
  controllers: [AppController],
  providers: [AppService],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>It stays the same application as it grows. <code>nest g resource users</code> adds a module, and when <code>src/main.ts</code> gets long, you move the root module to its own file. See <a href="#/cli/usages#one-file-projects">One-file projects</a>.</p>
<p>The module class is optional too. Pass its metadata to <code>NestFactory.create()</code> and drop the <code>AppModule</code> declaration:</p>
<pre data-lang='typescript title="src/main.ts"'><code>const app = await NestFactory.create({
  controllers: [AppController],
  providers: [AppService],
});
await app.listen(process.env.PORT ?? 3000);</code></pre>
<p>See <a href="#/modules#root-module-from-metadata">Root module from metadata</a> for when to bring the class back.</p>
<p>Fastify, Express and Hono start with fewer lines, which stays an advantage while the application stays small. As it grows, where authentication lives, how its parts share services, and how tests replace dependencies become yours to design. Nest decides those up front.</p>
<h2 id="performance">Performance</h2>
<p>Requests per second on <code>GET /</code>, with each server answering <code>Hello world!</code>, using <code>wrk -t4 -c100</code> for 8 seconds after a 3-second warm-up, on Node.js 24.20. Each number is the median of 3 rounds:</p>
<table>
<thead>
<tr>
<th>Server</th>
<th><code>GET /</code></th>
</tr>
</thead>
<tbody><tr>
<td>Fastify</td>
<td>57.1k</td>
</tr>
<tr>
<td>Nest on Node</td>
<td>55.6k</td>
</tr>
<tr>
<td>Hono on Node</td>
<td>53.1k</td>
</tr>
<tr>
<td>Nest on Fastify</td>
<td>52.6k</td>
</tr>
<tr>
<td>Express</td>
<td>37.0k</td>
</tr>
<tr>
<td>Nest on Express</td>
<td>37.0k</td>
</tr>
</tbody></table>
<p>So with the <a href="#/http/performance#node-adapter"><code>NodeAdapter</code></a>, Nest handled about 3% fewer requests per second than plain Fastify, about 5% more than Hono on Node, and about 50% more than plain Express.</p>
<p>A separate round on an M1 Pro, with a route parameter and a JSON body:</p>
<table>
<thead>
<tr>
<th>Server</th>
<th><code>GET /users/:id</code></th>
<th><code>POST /echo</code> (JSON)</th>
</tr>
</thead>
<tbody><tr>
<td>Express</td>
<td>35.6k</td>
<td>30.1k</td>
</tr>
<tr>
<td>Fastify</td>
<td>54.0k</td>
<td>43.5k</td>
</tr>
<tr>
<td>Nest on Express</td>
<td>34.5k</td>
<td>28.2k</td>
</tr>
<tr>
<td>Nest on Fastify</td>
<td>48.4k</td>
<td>40.2k</td>
</tr>
<tr>
<td>Nest on Node</td>
<td>51.0k</td>
<td>42.4k</td>
</tr>
</tbody></table>
<p>Here Nest on Node came within 3-6% of plain Fastify and stayed 41-43% ahead of plain Express.</p>
<p>To run these yourself, follow the steps in <a href="https://github.com/nestjs/nest/pull/18063#reproducing-the-benchmark">nestjs/nest#18063</a>, which also have the servers for Hono, Koa, Elysia and AdonisJS. Other machines give different gaps, and Hono's number covers only Node, not the other runtimes it runs on.</p>
<p>These routes do almost no work. A route that queries a database or calls other services spends most of its time waiting for them, so for most applications these differences won't decide the choice.</p>
<h2 id="moving-to-nest-later">Moving to Nest later</h2>
<p>The choice doesn't have to be final:</p>
<ul>
<li>From Fastify, Nest runs on the same server through the <code>FastifyAdapter</code>, and your plugins keep working. See <a href="#/migrating/fastify">Migrating from Fastify</a>.</li>
<li>From Express, routes move one at a time with both serving requests, or all at once. See <a href="#/migrating/express">Migrating from Express</a>.</li>
</ul>
`
})
