registerDocument("/migrating/fastify", {
  ko: `<p>빠른 애플리케이션은 Nest로 이동하고 Fastify에 머물 수 있습니다 : 플러그인은 작동 유지, 경로는 한 번에 또는 모두 이동.</p>
<p>Nest는 <code>FastifyAdapter</code>을 통해 Fastify에서 실행되므로 서버의 변경이 없습니다. 라우터, 플러그인, JSON 스키마 및 직렬화는 경로 일치, 어떻게 쿼리 문자열 파스와 얼마나 큰 신체가 될 수 있는지 등 같은 유지. 추가하는 것은 그 주변의 구조입니다. 모듈, 의존성 주입 및 가드 및 파이프는 노선에 의해 등록된 후크의 위치에 있습니다.</p>
<h2 id="choose-an-approach">자주 묻는 질문</h2>
<table>
<thead>
<tr>
<th>Question</th>
<th>한 번에 한 개의 노선</th>
<th>모든 것을 한 번에</th>
</tr>
</thead>
<tbody><tr>
<td>어떻게 작동합니까?</td>
<td>Nest는 Fastify 인스턴스에서 실행되며, 경로는 하나씩 이동</td>
<td>새로운 Nest 애플리케이션은 한 번에 Fastify 애플리케이션을 대체</td>
</tr>
<tr>
<td>배포되는 것은?</td>
<td>각 이동 경로, 그 자체에</td>
<td>모든 것을 한번에</td>
</tr>
<tr>
<td>기능 작업은 어떻게됩니까?</td>
<td>그것은 계속, 새로운 엔드 포인트는 Nest로 이동</td>
<td>그것은 대기, 또는 두 번 작성, 스위치까지</td>
</tr>
<tr>
<td>어떻게 돌아가나요?</td>
<td>1 경로를 복원합니다.</td>
<td>마지막 Fastify 릴리스를 배포합니다.</td>
</tr>
<tr>
<td>어떤 빠른 버전?</td>
<td>Fastify 5, 그래서 업그레이드를 먼저</td>
<td>Fastify 앱이 터치되지 않기 때문에 모든 것</td>
</tr>
<tr>
<td>기존 플러그인에 대해 무엇을 ?</td>
<td>Nest의 노선도 계속 실행</td>
<td>Nest 신청에 다시 등록하십시오.</td>
</tr>
<tr>
<td>코드에 두 가지 스타일이 얼마나 있습니까?</td>
<td>마지막 경로 이동까지</td>
<td>절대로</td>
</tr>
</tbody></table>
<p>신청이 크면 몇 명이 그에 일할 때 한 번에 한 번에 경로를 이동하거나 기다릴 수 없습니다. 1개의 변화로 검토하는 것이 작을 때 한 번에 그것을 모두 이동하고 당신은 시험과 무슨을 핀 수 있습니다. 또한 코딩 에이전트에 적합합니다. <a href="#/migrating/fastify#give-it-to-a-coding-agent">↗ coding agent</a></p>
<h2 id="one-route-at-a-time">한 번에 한 개의 노선</h2>
<p>Fastify 앱은 경로, 플러그인 및 오류 핸들러를 유지하고 새로운 엔드포인트는 Nest에 작성되며 기존의 하나가 변경 될 때 이동합니다. 동일한 포트에 대한 두 응답, 그래서 클라이언트는 통지하지 않습니다, 그리고 모든 단계는 자체에 배포 될 수 있습니다.</p>
<h3 id="requirements">요구 사항</h3>
<ul>
<li><strong>Fastify 5.</strong> Nest의 <code>FastifyAdapter</code>는 플러그인을 등록하여, 4 인스턴스가 곧 Nest가 시작될 때 실패합니다. 앱을 먼저 업그레이드하십시오.</li>
<li><strong>TypeScript.</strong> 이 페이지의 Nest 코드는 TypeScript입니다. Fastify 앱이 JavaScript에 작성되면, 파일이 그대로 유지될 수 있습니다. TypeScript의 <code>allowJs</code> 옵션은 나머지와 컴파일합니다.</li>
</ul>
<p>Fastify 옆에 Nest를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/core @nestjs/common @nestjs/platform-fastify reflect-metadata rxjs</code></pre>
<h3 id="run-nest-on-the-fastify-app">Fastify 앱에서 Run Nest</h3>
<p>Nest는 일반적으로 자체 Fastify 인스턴스를 만듭니다. 대신에 너의것을 줘. 청취에서 앱을 중지하고, 함수가 돌려줍니다. Nest는 인스턴스의 자체 오류와 not-found Handlers를 설정하므로 두 가지는 변경해야 합니다.</p>
<ul>
<li><code>setErrorHandler()</code>을 루트를 보유하는 플러그인으로 이동합니다. 오류를 처리하고, Fastify는 overridden이되는 것에 대해 경고하지 않습니다.</li>
<li><code>setNotFoundHandler()</code> 제거. Nest는 <code>Not found handler already set</code>로 시작을 거부하고 알 수없는 노선을 자체에 응답합니다.</li>
</ul>
<pre data-lang='typescript title="legacy/app.ts"'><code>export async function buildLegacyApp() {
  const app = Fastify();
  await app.register(helmet);
  await app.register(auth); // decorates the instance and the request
  app.addHook('onRequest', async (request, reply) =&gt; {
    reply.header('x-request-id', request.headers['x-request-id'] ?? 'generated');
  });
  await app.register(async (legacy) =&gt; {
    legacy.setErrorHandler(errorHandler);
    await legacy.register(ordersRoutes, { prefix: '/api/orders' });
    await legacy.register(miscRoutes, { prefix: '/api' });
  });
  // await app.listen({ port: 3000 }); &lt;- Nest listens from now on
  return app;
}</code></pre>
<p>그런 다음 <code>FastifyAdapter</code>로 전달하고 Nest를 듣게하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
import { buildLegacyApp } from './legacy/app.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(await buildLegacyApp()),
  );
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<p>이제 모두는 하나의 Fastify 인스턴스에서 요청을 제공합니다:</p>
<ul>
<li>빠른 경로는 이전으로 답변을 얻고, 오류는 자신의 오류 핸들러에 도달합니다.</li>
<li>루트 인스턴스에 등록 된 플러그인과 후크는 Nest의 경로에 너무 적용, 그래서 <code>helmet</code> 그리고 <code>onRequest</code> 후크는 그들을 위해 실행, <code>request.jwtVerify()</code> Nest 가드 내부 작동.</li>
<li>Hooks는 캡슐화 된 플러그인 숙박 내부에 등록되어 항상, 그래서 그들은 Nest의 노선을 실행하지 않습니다.</li>
<li>Nest의 경로의 오류는 <a href="#/exception-filters">예외 필터</a>를 통해 이동, 경로의 요청은 Nest의 <code>404</code> 응답을 얻을 수 없습니다.</li>
</ul>
<h3 id="move-a-route">경로 이동 설명.</h3>
<p>Nest의 경로를 작성하고 같은 변경에서 Fastify에서 삭제하십시오. Fastify의 라우터는 중복을 거부하므로 코드에서 두 가지 모두 <code>Method 'GET' already declared for route</code>과 함께 시작을 중지합니다. 이미 사용 가능한 플러그인은 가드를 백업할 수 있으며 <code>@RouteSchema()</code>는 JSON schema를 이미 가지고 있는 루트를 가지고 있습니다. <a href="#/guards">↗ guard</a></p>
<pre data-lang='typescript title="authenticated.guard.ts"'><code>@Injectable()
export class AuthenticatedGuard implements CanActivate {
  constructor(private readonly users: UsersRepository) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    try {
      const { sub } = await request.jwtVerify();
      request.user = await this.users.find(sub);
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}</code></pre>
<pre data-lang='typescript title="me.controller.ts"'><code>@Controller('api')
export class MeController {
  @Get('me')
  @UseGuards(AuthenticatedGuard)
  @RouteSchema({
    response: {
      200: {
        type: 'object',
        properties: { id: { type: 'string' }, email: { type: 'string' } },
      },
    },
  })
  me(@Req() request: { user: User }) {
    return request.user;
  }
}</code></pre>
<p>오류가 발생하지 않는 것을 읽으십시오. 그것은 모든 이동 경로에 적용되며 위의 응답 스키마가 그 때문에 있습니다. <a href="#/migrating/fastify#keep-what-would-change-without-an-error">↗ Keep what would change without an error</a></p>
<h3 id="finish-the-migration">마이그레이션을 완료합니다.</h3>
<p>패스트리스 경로가 사라지면 <code>app.register()</code>과 Nest 애플리케이션에 플러그인을 등록하고 예외 필터로 오류 핸들러를 켜고 <code>legacy</code> 폴더를 삭제하고 <code>new FastifyAdapter()</code>로 애플리케이션을 만듭니다. <a href="#/exception-filters">↗ exception filter</a></p>
<h2 id="all-at-once">모든 것을 한 번에</h2>
<p>새로운 Nest 애플리케이션은 한 번에 Fastify 애플리케이션을 대체합니다. 그 후 Fastify 앱은 그대로 유지되며 새로운 애플리케이션이해야 할 점입니다. 이전 어댑터를 변경할 계획도 마이그레이션을위한 <code>FastifyAdapter</code>에 머물십시오. 라우터를 유지하고, 구문, 신체 한계 및 경로 구문을 유지하므로 몇 가지가 한 번에 변경할 수 있습니다.</p>
<h3 id="pin-the-api-with-tests">테스트와 API를 Pin에</h3>
<p>URL만 알고 있는 테스트는, 같은 테스트는 두 가지 애플리케이션에 대해 실행합니다. 각 플러그인과 경로를 통해 이동하고 각 경로의 상태 코드, 신체 및 중요한 헤더를 커버하고 실패와 성공을 위해. 응답 schema가 제거 된 상태를 확인 :</p>
<pre data-lang="typescript"><code>import assert from 'node:assert/strict';
import { test } from 'node:test';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

test('the response schema hides internal fields', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/me\`, {
    headers: { authorization: \`Bearer \${token}\` },
  });
  assert.deepEqual(await res.json(), { id: 'u2', email: 'bob@example.com' });
});

test('authentication comes before validation', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/orders\`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ total: -1 }),
  });
  assert.equal(res.status, 401);
});</code></pre>
<p>모든 패스를 읽을 때까지 Fastify 앱에 대해 뛰기, 어떤 Nest 코드를 쓰기 전에:</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3000 node --test test/contract.test.mjs</code></pre>
<h3 id="translate-the-application">애플리케이션을 번역</h3>
<p>Fastify에 <code>nest new</code> 옆에 Nest 애플리케이션을 만들고 <code>FastifyAdapter</code>로 전환하고 컨트롤러에 각 경로 플러그인을 이동합니다. <a href="#/http/performance#fastify-adapter">↗ switch it to the FastifyAdapter</a></p>
<table>
<thead>
<tr>
<th>Fastify</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td><code>app.register(routes, { prefix })</code></td>
<td>모듈에서 컨트롤러, <code>@Controller('api/orders')</code>, <a href="#/controllers">↗ controller</a> <a href="#/modules">↗ module</a></td>
</tr>
<tr>
<td><code>app.get('/:id', handler)</code></td>
<td><code>@Get(':id')</code>을 방법에</td>
</tr>
<tr>
<td><code>request.params</code>, <code>request.query</code>, <code>request.body</code></td>
<td><code>@Param()</code>, <code>@Query()</code>, <code>@Body()</code></td>
</tr>
<tr>
<td><code>schema: { querystring, body, response }</code></td>
<td><code>@RouteSchema()</code>에서 <code>@nestjs/platform-fastify</code>로, 동일한 JSON 스키마와</td>
</tr>
<tr>
<td><code>onRequest: app.authenticate</code></td>
<td>안전 금고 <a href="#/guards">↗ guard</a></td>
</tr>
<tr>
<td><code>preHandler: app.requireRole('admin')</code></td>
<td>경로에 Metadata를 설명하고, 가드에 의해 읽습니다.</td>
</tr>
<tr>
<td><code>request.jwtVerify()</code>과 같은 데코레이터</td>
<td><code>@Req()</code>에 동일한 호출, 플러그인 등록</td>
</tr>
<tr>
<td><code>reply.code(201).send(x)</code></td>
<td><code>return x</code>, <code>@HttpCode()</code> 상태가 기본값이 아닌 경우</td>
</tr>
<tr>
<td><code>reply.code(204).send()</code></td>
<td><code>@HttpCode(204)</code>을 설명하고 아무것도 반환합니다.</td>
</tr>
<tr>
<td><code>reply.redirect(url, 301)</code></td>
<td><code>@Redirect(url, 301)</code></td>
</tr>
<tr>
<td><code>reply.setCookie()</code></td>
<td><code>@Res({ passthrough: true }) reply</code>, 그 다음 <code>reply.setCookie()</code> 및 <code>return</code>을 평소와 같이</td>
</tr>
<tr>
<td><code>reply.type('application/json')</code></td>
<td><code>@Header('content-type', 'application/json')</code></td>
</tr>
<tr>
<td><code>reply.send(stream)</code></td>
<td><code>new StreamableFile(stream, { type })</code></td>
</tr>
<tr>
<td><code>await request.file()</code></td>
<td><code>@Req()</code>에 동일한 통화를 설명합니다. <code>@fastify/multipart</code> 등록.</td>
</tr>
<tr>
<td><code>app.register(plugin, options)</code></td>
<td><code>app.register(plugin, options)</code></td>
</tr>
<tr>
<td><code>app.addHook('onRequest', fn)</code></td>
<td><code>app.getHttpAdapter().getInstance().addHook('onRequest', fn)</code></td>
</tr>
<tr>
<td><code>setErrorHandler()</code>과 <code>setNotFoundHandler()</code></td>
<td>하나의 글로벌 예외 필터 <a href="#/exception-filters">↗ exception filter</a></td>
</tr>
<tr>
<td>데이터베이스 풀로 인스턴스를 꾸는 플러그인</td>
<td>프로바이더 <a href="#/fundamentals/custom-providers#value-providers-usevalue">↗ provider</a></td>
</tr>
</tbody></table>
<p>루트 경로는 같은 라우터가 <code>search/:term?</code>, <code>items/:id(^\\\\d+$)</code>, <code>assets/*</code>, <code>@Param('*')</code>를 읽기 때문에 그대로 유지됩니다.</p>
<h3 id="keep-what-would-change-without-an-error">오류없이 변경 될 수 있습니다.</h3>
<p>이러한 모든 오류없이 데이터를 노출 두, 그래서 먼저 확인 :</p>
<table>
<thead>
<tr>
<th>Fastify에서</th>
<th>Nest 애플리케이션에</th>
<th>오래된 행동을 유지하는 데</th>
</tr>
</thead>
<tbody><tr>
<td>응답 schema는 모든 필드를 제거하지 않습니다 목록, 그래서 handlers는 전체 기록을 반환 할 수 있습니다</td>
<td>스키마가없는, 각 필드는 보내지 않고, <code>passwordHash</code> 포함</td>
<td><code>@RouteSchema({ response })</code>을 각 경로에</td>
</tr>
<tr>
<td><code>POST</code> 답변 <code>200</code> 및 <code>response: { 200: schema }</code>가 적용됩니다.</td>
<td><code>POST</code> 답변 <code>201</code>, <code>200</code>에 키가 큰 스키마가 더 이상 적용되지 않으며 필드가 다시 돌아옵니다.</td>
<td><code>@HttpCode(200)</code> 또는 <code>201</code>의 스키마를 키</td>
</tr>
<tr>
<td><code>onRequest</code>의 인증은 유효성 검사 전에 실행되므로 토큰이 <code>401</code>를 얻지 않는 잘못된 요청이됩니다.</td>
<td><code>@RouteSchema({ body })</code>는 어떤 감시의 앞에 유효성 검사를, 그래서 요구는 유효성 검사를 얻게 합니다</td>
<td>파이프, <code>@Body({ schema })</code>, 가드 후 실행, 그것이 중요 한 경로에 <a href="#/application/validation#schema-based-validation">↗ pipe</a></td>
</tr>
<tr>
<td>오류는 핸들러를 형성한다.</td>
<td><code>{ statusCode, message, error }</code></td>
<td>글로벌 예외 필터</td>
</tr>
<tr>
<td>유효성 검사 오류는 <code>err.validation</code>로 핸들러에 도달</td>
<td>그것은 필터에 도달 같은 방법, <code>exception.validation</code>과</td>
<td>동일한 필터</td>
</tr>
<tr>
<td>알 수없는 경로는 당신의 not-found handler를 가져옵니다</td>
<td>Nest의 몸과 <code>NotFoundException</code></td>
<td>동일한 필터</td>
</tr>
</tbody></table>
<p>필터는 한 Nest를 포함한 모든 오류에 대한 오류 모양을 유지하고 스스로를 신속하게 향상해야 합니다. JSON과 한계에 몸이 <code>HttpException</code>로 도착한 것과 같은 신체 오류가 발생했습니다.</p>
<pre data-lang='typescript title="common/api-exception.filter"'><code>@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest&lt;FastifyRequest&gt;();
    const reply = http.getResponse&lt;FastifyReply&gt;();
    const send = (status: number, code: string, message: string) =&gt;
      reply.code(status).send({ error: { code, message } });

    if (exception instanceof ApiError) {
      return send(exception.status, exception.code, exception.message);
    }
    if (exception instanceof NotFoundException) {
      return send(404, 'NOT_FOUND', \`No route for \${request.method} \${request.url}\`);
    }
    if (exception?.validation) {
      return send(422, 'INVALID_INPUT', exception.message);
    }
    const status =
      exception instanceof HttpException ? exception.getStatus() : exception?.statusCode;
    if (status === 400) {
      return send(400, 'BAD_REQUEST', 'Malformed request');
    }
    if (status &amp;&amp; status &lt; 500) {
      return send(status, exception.code ?? 'ERROR', exception.message);
    }
    return send(500, 'INTERNAL', 'Something went wrong');
  }
}</code></pre>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(),
  );
  await app.register(helmet);
  await app.register(cors, { origin: 'https://shop.example.com', credentials: true });
  await app.register(cookie);
  await app.register(multipart, { limits: { fileSize: 1024 * 1024 } });
  await app.register(fastifyStatic, {
    root: join(import.meta.dirname, '..', 'public'),
    prefix: '/static/',
  });
  await app.register(jwt, { secret: process.env.JWT_SECRET });
  app.getHttpAdapter().getInstance().addHook('onRequest', async (request: FastifyRequest, reply: FastifyReply) =&gt; {
    reply.header('x-request-id', request.headers['x-request-id'] ?? 'generated');
  });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<h3 id="switch-over">더 많은 정보</h3>
<p>Nest 애플리케이션에 대한 동일한 테스트를 실행하고 테스트보다 애플리케이션을 수정하십시오.</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3001 node --test test/contract.test.mjs</code></pre>
<p>그들은 패스를 할 때, Fastify 앱의 장소에 배치하고 새로운 것을 제공 할 때까지 마지막 Fastify 릴리스를 배포 할 수 있습니다.</p>
<h2 id="give-it-to-a-coding-agent">코딩 에이전트에 그것</h2>
<p>어떤 접근법은 코딩 에이전트와 함께 작동하고, 모든 경우 애플리케이션이 작은 한 가지 변화에 검토 할 때 더 나은 적합하다. 이 페이지의 에이전트를 포인트하고 테스트에 파악, 그래서 그것은 단지 컴파일 코드에 성공 선언 할 수 없습니다:</p>
<pre data-lang="bash"><code>Migrate this Fastify application to NestJS all at once, on the FastifyAdapter,
following https://docs.nestjs.com/migrating/fastify.md.

1. Before changing anything, write black-box HTTP tests that cover every
   route: status codes, bodies and important headers, failures included.
   Assert that fields a response schema removes stay removed.
   Run them against the Fastify app until they all pass.
2. Build the Nest application next to it, using the page's translation table.
3. Check every row of "Keep what would change without an error".
4. Run the same tests against the Nest application. Don't edit a test to
   make it pass. If behavior has to change, stop and tell me.</code></pre>
`,
  en: `<p>A Fastify application can move to Nest and stay on Fastify: your plugins keep working, and routes move one at a time or all at once.</p>
<p>Nest runs on Fastify through the <code>FastifyAdapter</code>, so this isn't a change of server. The router, the plugins, the JSON schemas and the serialization stay the same, including how paths match, how query strings parse and how large a body may be. What you add is the structure around them: modules, dependency injection, and guards and pipes in place of hooks registered route by route.</p>
<h2 id="choose-an-approach">Choose an approach</h2>
<table>
<thead>
<tr>
<th>Question</th>
<th>One route at a time</th>
<th>All at once</th>
</tr>
</thead>
<tbody><tr>
<td>How does it work?</td>
<td>Nest runs on your Fastify instance, and routes move to it one by one</td>
<td>A new Nest application replaces the Fastify app in one release</td>
</tr>
<tr>
<td>What gets deployed?</td>
<td>Each moved route, on its own</td>
<td>Everything, once</td>
</tr>
<tr>
<td>What happens to feature work?</td>
<td>It continues, and new endpoints go into Nest</td>
<td>It waits, or gets written twice, until the switch</td>
</tr>
<tr>
<td>How do you go back?</td>
<td>Restore one route</td>
<td>Deploy the last Fastify release</td>
</tr>
<tr>
<td>Which Fastify version?</td>
<td>Fastify 5, so upgrade first</td>
<td>Any, since the Fastify app isn't touched</td>
</tr>
<tr>
<td>What about existing plugins?</td>
<td>They keep running, for Nest's routes too</td>
<td>You register them again on the Nest application</td>
</tr>
<tr>
<td>How long are there two styles in the code?</td>
<td>Until the last route moves</td>
<td>Never</td>
</tr>
</tbody></table>
<p>Move one route at a time when the application is large, when several people work on it, or when it can't wait. Move it all at once when it's small enough to review as one change and you can pin what it does with tests. That also suits a <a href="#/migrating/fastify#give-it-to-a-coding-agent">coding agent</a>.</p>
<h2 id="one-route-at-a-time">One route at a time</h2>
<p>The Fastify app keeps its routes, plugins and error handler, new endpoints are written in Nest, and existing ones move over when you next change them. Both answer on the same port, so clients don't notice, and every step can be deployed on its own.</p>
<h3 id="requirements">Requirements</h3>
<ul>
<li><strong>Fastify 5.</strong> Nest's <code>FastifyAdapter</code> registers plugins that require it, so a Fastify 4 instance fails as soon as Nest starts. Upgrade the app first.</li>
<li><strong>TypeScript.</strong> The Nest code on this page is TypeScript. If the Fastify app is written in JavaScript, its files can stay as they are: TypeScript's <code>allowJs</code> option compiles them with the rest.</li>
</ul>
<p>Install Nest next to Fastify:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/core @nestjs/common @nestjs/platform-fastify reflect-metadata rxjs</code></pre>
<h3 id="run-nest-on-the-fastify-app">Run Nest on the Fastify app</h3>
<p>Nest normally creates its own Fastify instance. Give it yours instead. Stop the app from listening, and have a function return it. Nest sets the instance's own error and not-found handlers, so two things have to change:</p>
<ul>
<li>Move <code>setErrorHandler()</code> into a plugin that holds your routes. It keeps handling their errors, and Fastify won't warn about it being overridden.</li>
<li>Remove <code>setNotFoundHandler()</code>. Nest refuses to start with <code>Not found handler already set</code>, and it answers unknown routes itself.</li>
</ul>
<pre data-lang='typescript title="legacy/app.ts"'><code>export async function buildLegacyApp() {
  const app = Fastify();
  await app.register(helmet);
  await app.register(auth); // decorates the instance and the request
  app.addHook('onRequest', async (request, reply) =&gt; {
    reply.header('x-request-id', request.headers['x-request-id'] ?? 'generated');
  });
  await app.register(async (legacy) =&gt; {
    legacy.setErrorHandler(errorHandler);
    await legacy.register(ordersRoutes, { prefix: '/api/orders' });
    await legacy.register(miscRoutes, { prefix: '/api' });
  });
  // await app.listen({ port: 3000 }); &lt;- Nest listens from now on
  return app;
}</code></pre>
<p>Then pass it to the <code>FastifyAdapter</code>, and let Nest listen:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
import { buildLegacyApp } from './legacy/app.js';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(await buildLegacyApp()),
  );
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<p>Both now serve requests from one Fastify instance:</p>
<ul>
<li>The Fastify routes answer as they did before, and their errors reach their own error handler.</li>
<li>Plugins and hooks registered on the root instance apply to Nest's routes too, so <code>helmet</code> and the <code>onRequest</code> hook above run for them, and <code>request.jwtVerify()</code> works inside a Nest guard.</li>
<li>Hooks registered inside an encapsulated plugin stay inside it, as they always do, so they don't run for Nest's routes.</li>
<li>Errors in Nest's routes go through its <a href="#/exception-filters">exception filters</a>, and a request for a route neither has gets Nest's <code>404</code> response.</li>
</ul>
<h3 id="move-a-route">Move a route</h3>
<p>Write the route in Nest, and delete it from Fastify in the same change. Fastify's router refuses duplicates, so with both in the code the application stops at startup with <code>Method 'GET' already declared for route</code>. A plugin you already use can back a <a href="#/guards">guard</a>, and <code>@RouteSchema()</code> takes the JSON schema the route already has:</p>
<pre data-lang='typescript title="authenticated.guard.ts"'><code>@Injectable()
export class AuthenticatedGuard implements CanActivate {
  constructor(private readonly users: UsersRepository) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    try {
      const { sub } = await request.jwtVerify();
      request.user = await this.users.find(sub);
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}</code></pre>
<pre data-lang='typescript title="me.controller.ts"'><code>@Controller('api')
export class MeController {
  @Get('me')
  @UseGuards(AuthenticatedGuard)
  @RouteSchema({
    response: {
      200: {
        type: 'object',
        properties: { id: { type: 'string' }, email: { type: 'string' } },
      },
    },
  })
  me(@Req() request: { user: User }) {
    return request.user;
  }
}</code></pre>
<p>Read <a href="#/migrating/fastify#keep-what-would-change-without-an-error">Keep what would change without an error</a> as you go. It applies to every moved route, and the response schema above is there because of it.</p>
<h3 id="finish-the-migration">Finish the migration</h3>
<p>When the Fastify routes are gone, register the plugins on the Nest application with <code>app.register()</code>, turn the error handler into an <a href="#/exception-filters">exception filter</a>, delete the <code>legacy</code> folder, and create the application with <code>new FastifyAdapter()</code>.</p>
<h2 id="all-at-once">All at once</h2>
<p>A new Nest application replaces the Fastify app in one release. Until then the Fastify app stays as it is, and it's the reference for what the new application must do. Stay on the <code>FastifyAdapter</code> for the migration, even if you plan to change adapters later: that keeps the router, query parsing, body limits and path syntax as they are, so fewer things can change at once.</p>
<h3 id="pin-the-api-with-tests">Pin the API with tests</h3>
<p>Write tests that know only URLs, so that the same tests run against both applications. Go through every plugin and route, and cover each route's status code, body and important headers, for failures as well as successes. Check that fields a response schema removes stay removed:</p>
<pre data-lang="typescript"><code>import assert from 'node:assert/strict';
import { test } from 'node:test';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

test('the response schema hides internal fields', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/me\`, {
    headers: { authorization: \`Bearer \${token}\` },
  });
  assert.deepEqual(await res.json(), { id: 'u2', email: 'bob@example.com' });
});

test('authentication comes before validation', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/orders\`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ total: -1 }),
  });
  assert.equal(res.status, 401);
});</code></pre>
<p>Run them against the Fastify app until they all pass, before writing any Nest code:</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3000 node --test test/contract.test.mjs</code></pre>
<h3 id="translate-the-application">Translate the application</h3>
<p>Create the Nest application with <code>nest new</code> next to the Fastify one, <a href="#/http/performance#fastify-adapter">switch it to the <code>FastifyAdapter</code></a>, and move each routes plugin to a controller:</p>
<table>
<thead>
<tr>
<th>Fastify</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td><code>app.register(routes, { prefix })</code></td>
<td>A <a href="#/controllers">controller</a>, <code>@Controller('api/orders')</code>, in a <a href="#/modules">module</a></td>
</tr>
<tr>
<td><code>app.get('/:id', handler)</code></td>
<td><code>@Get(':id')</code> on a method</td>
</tr>
<tr>
<td><code>request.params</code>, <code>request.query</code>, <code>request.body</code></td>
<td><code>@Param()</code>, <code>@Query()</code>, <code>@Body()</code></td>
</tr>
<tr>
<td><code>schema: { querystring, body, response }</code></td>
<td><code>@RouteSchema()</code> from <code>@nestjs/platform-fastify</code>, with the same JSON schemas</td>
</tr>
<tr>
<td><code>onRequest: app.authenticate</code></td>
<td>A <a href="#/guards">guard</a></td>
</tr>
<tr>
<td><code>preHandler: app.requireRole('admin')</code></td>
<td>Metadata on the route, read by a guard</td>
</tr>
<tr>
<td>A decorator such as <code>request.jwtVerify()</code></td>
<td>The same call on <code>@Req()</code>, with the plugin registered</td>
</tr>
<tr>
<td><code>reply.code(201).send(x)</code></td>
<td><code>return x</code>, with <code>@HttpCode()</code> when the status isn't the default</td>
</tr>
<tr>
<td><code>reply.code(204).send()</code></td>
<td><code>@HttpCode(204)</code>, and return nothing</td>
</tr>
<tr>
<td><code>reply.redirect(url, 301)</code></td>
<td><code>@Redirect(url, 301)</code></td>
</tr>
<tr>
<td><code>reply.setCookie()</code></td>
<td><code>@Res({ passthrough: true }) reply</code>, then <code>reply.setCookie()</code> and <code>return</code> as usual</td>
</tr>
<tr>
<td><code>reply.type('application/json')</code></td>
<td><code>@Header('content-type', 'application/json')</code></td>
</tr>
<tr>
<td><code>reply.send(stream)</code></td>
<td><code>new StreamableFile(stream, { type })</code></td>
</tr>
<tr>
<td><code>await request.file()</code></td>
<td>The same call on <code>@Req()</code>, with <code>@fastify/multipart</code> registered</td>
</tr>
<tr>
<td><code>app.register(plugin, options)</code></td>
<td><code>app.register(plugin, options)</code></td>
</tr>
<tr>
<td><code>app.addHook('onRequest', fn)</code></td>
<td><code>app.getHttpAdapter().getInstance().addHook('onRequest', fn)</code></td>
</tr>
<tr>
<td><code>setErrorHandler()</code> and <code>setNotFoundHandler()</code></td>
<td>One global <a href="#/exception-filters">exception filter</a></td>
</tr>
<tr>
<td>A plugin that decorates the instance with a database pool</td>
<td>A <a href="#/fundamentals/custom-providers#value-providers-usevalue">provider</a></td>
</tr>
</tbody></table>
<p>Route paths stay as they are, since the same router reads them: <code>search/:term?</code>, <code>items/:id(^\\\\d+$)</code>, and <code>assets/*</code>, with <code>@Param('*')</code>.</p>
<h3 id="keep-what-would-change-without-an-error">Keep what would change without an error</h3>
<p>Two of these expose data without any error at all, so check them first:</p>
<table>
<thead>
<tr>
<th>In Fastify</th>
<th>In a Nest application</th>
<th>To keep the old behavior</th>
</tr>
</thead>
<tbody><tr>
<td>A response schema removes every field it doesn't list, so handlers can return whole records</td>
<td>Without the schema, every field is sent, <code>passwordHash</code> included</td>
<td><code>@RouteSchema({ response })</code> on each route that had one</td>
</tr>
<tr>
<td>A <code>POST</code> answers <code>200</code>, and <code>response: { 200: schema }</code> applies</td>
<td>A <code>POST</code> answers <code>201</code>, so a schema keyed on <code>200</code> no longer applies, and the fields come back too</td>
<td><code>@HttpCode(200)</code>, or key the schema on <code>201</code></td>
</tr>
<tr>
<td>Authentication in <code>onRequest</code> runs before validation, so an invalid request with no token gets a <code>401</code></td>
<td><code>@RouteSchema({ body })</code> validates before any guard, so that request gets a validation error</td>
<td>Validate with a <a href="#/application/validation#schema-based-validation">pipe</a>, <code>@Body({ schema })</code>, which runs after guards, on routes where it matters</td>
</tr>
<tr>
<td>Errors have the shape your handler gives them</td>
<td><code>{ statusCode, message, error }</code></td>
<td>A global exception filter</td>
</tr>
<tr>
<td>A validation error reaches your handler with <code>err.validation</code></td>
<td>It reaches the filter the same way, with <code>exception.validation</code></td>
<td>The same filter</td>
</tr>
<tr>
<td>An unknown route gets your not-found handler</td>
<td><code>NotFoundException</code>, with Nest's body</td>
<td>The same filter</td>
</tr>
</tbody></table>
<p>The filter must keep your error shape for every error, including the ones Nest and Fastify raise themselves. Body errors such as malformed JSON and a body over the limit arrive as an <code>HttpException</code>:</p>
<pre data-lang='typescript title="common/api-exception.filter"'><code>@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest&lt;FastifyRequest&gt;();
    const reply = http.getResponse&lt;FastifyReply&gt;();
    const send = (status: number, code: string, message: string) =&gt;
      reply.code(status).send({ error: { code, message } });

    if (exception instanceof ApiError) {
      return send(exception.status, exception.code, exception.message);
    }
    if (exception instanceof NotFoundException) {
      return send(404, 'NOT_FOUND', \`No route for \${request.method} \${request.url}\`);
    }
    if (exception?.validation) {
      return send(422, 'INVALID_INPUT', exception.message);
    }
    const status =
      exception instanceof HttpException ? exception.getStatus() : exception?.statusCode;
    if (status === 400) {
      return send(400, 'BAD_REQUEST', 'Malformed request');
    }
    if (status &amp;&amp; status &lt; 500) {
      return send(status, exception.code ?? 'ERROR', exception.message);
    }
    return send(500, 'INTERNAL', 'Something went wrong');
  }
}</code></pre>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
    AppModule,
    new FastifyAdapter(),
  );
  await app.register(helmet);
  await app.register(cors, { origin: 'https://shop.example.com', credentials: true });
  await app.register(cookie);
  await app.register(multipart, { limits: { fileSize: 1024 * 1024 } });
  await app.register(fastifyStatic, {
    root: join(import.meta.dirname, '..', 'public'),
    prefix: '/static/',
  });
  await app.register(jwt, { secret: process.env.JWT_SECRET });
  app.getHttpAdapter().getInstance().addHook('onRequest', async (request: FastifyRequest, reply: FastifyReply) =&gt; {
    reply.header('x-request-id', request.headers['x-request-id'] ?? 'generated');
  });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<h3 id="switch-over">Switch over</h3>
<p>Run the same tests against the Nest application, and fix the application rather than the tests:</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3001 node --test test/contract.test.mjs</code></pre>
<p>When they pass, deploy it in place of the Fastify app, and keep the last Fastify release deployable until the new one has served real traffic.</p>
<h2 id="give-it-to-a-coding-agent">Give it to a coding agent</h2>
<p>Either approach works with a coding agent, and all at once is the better fit when the application is small enough to review in one change. Point the agent at this page and hold it to the tests, so that it can't declare success on code that merely compiles:</p>
<pre data-lang="bash"><code>Migrate this Fastify application to NestJS all at once, on the FastifyAdapter,
following https://docs.nestjs.com/migrating/fastify.md.

1. Before changing anything, write black-box HTTP tests that cover every
   route: status codes, bodies and important headers, failures included.
   Assert that fields a response schema removes stay removed.
   Run them against the Fastify app until they all pass.
2. Build the Nest application next to it, using the page's translation table.
3. Check every row of "Keep what would change without an error".
4. Run the same tests against the Nest application. Don't edit a test to
   make it pass. If behavior has to change, stop and tell me.</code></pre>
`
})
