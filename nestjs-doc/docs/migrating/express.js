registerDocument("/migrating/express", {
  ko: `<p>Express 애플리케이션은 한 번에 한 번에 한 경로를 나타낼 수 있으며, 두 번의 서빙 요청 또는 한 번에 모두 한 번에 한 개의 경로로 이동할 수 있습니다. 이 페이지는 모두 다를 수 있습니다.</p>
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
<td>Nest는 Express 앱에서 실행되며, 경로는 하나씩 이동</td>
<td>새로운 Nest 애플리케이션은 한 번에 Express 앱을 대체합니다.</td>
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
<td>마지막 Express 릴리스를 배포합니다.</td>
</tr>
<tr>
<td>어떤 Express 버전?</td>
<td>Express 5를 설명하므로 우선 업그레이드합니다.</td>
<td>Express 앱이 만지지 않기 때문에</td>
</tr>
<tr>
<td>기존 미들웨어에 대해?</td>
<td>Nest의 노선도 실행을 계속합니다.</td>
<td>다른 모든 것을 갖게 움직입니다.</td>
</tr>
<tr>
<td>코드에 두 가지 스타일이 얼마나 있습니까?</td>
<td>마지막 경로 이동까지</td>
<td>절대로</td>
</tr>
</tbody></table>
<p>신청이 크면 몇 명이 그에 일할 때 한 번에 한 번에 경로를 이동하거나 기다릴 수 없습니다. 1개의 변화로 검토하는 것이 작을 때 한 번에 그것을 모두 이동하고 당신은 시험과 무슨을 핀 수 있습니다. 또한 코딩 에이전트에 맞게, 한 가지 이동에서 전체 애플리케이션을 번역할 수 있지만, 같은 것을 유지하는 것이 무엇인지 스스로 말할 수 없습니다. <a href="#/migrating/express#give-it-to-a-coding-agent">↗ coding agent</a></p>
<h2 id="one-route-at-a-time">한 번에 한 개의 노선</h2>
<p>Express 앱은 경로, 중간웨어 및 오류 핸들러를 유지하며 새로운 엔드포인트는 Nest에 기록되어 있으며 기존의 하나가 그 다음 변경할 때 이동합니다. 동일한 포트에 대한 두 응답, 같은 미들웨어 뒤에, 그래서 클라이언트, 세션 및 인증은 통지하지 않습니다, 그리고 모든 단계는 자체에 배포 될 수 있습니다.</p>
<h3 id="requirements">요구 사항</h3>
<ul>
<li><strong>Express 5.</strong> Nest's Express 어댑터는 Express 5 애플리케이션을 구동하며 Express 4는 Nest가 시작될 때 실패합니다. Express의 <a href="https://expressjs.com/en/guide/migrating-5.html">마이그레이션 가이드</a>와 코드모드, <code>npx @expressjs/codemod upgrade</code>로 앱을 먼저 업그레이드하십시오.</li>
<li><strong>TypeScript.</strong> 이 페이지의 Nest 코드는 TypeScript입니다. Express 앱이 JavaScript에 작성된 경우, 해당 파일들은 TypeScript의 <code>allowJs</code> 옵션이 나머지와 컴파일할 수 있습니다.</li>
</ul>
<p>CommonJS 앱은 CommonJS. Nest의 패키지는 ESM이며, CommonJS 애플리케이션은 <a href="#/migration-guide#esm-packages">마이그레이션 가이드</a>에 나열된 Node.js 버전에 로드합니다.</p>
<p>Express 옆에 Nest를 설치하십시오:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/core @nestjs/common @nestjs/platform-express reflect-metadata rxjs</code></pre>
<h3 id="run-nest-on-the-express-app">Express 앱에서 Run Nest</h3>
<p>Nest는 일반적으로 자체 Express 앱을 만듭니다. 대신 귀하의 것을하십시오. Listening에서 Express 앱을 중지하고 테스트가 자체를 구축 할 수 있도록 테스트를 구축 할 수 있는 기능을 내보내기하십시오.</p>
<pre data-lang='typescript title="legacy/app.ts"'><code>import express from 'express';
import { authenticate } from './auth.js';
import { errorHandler } from './errors.js';
import { ordersRouter } from './orders.router.js';

export function createLegacyApp() {
  const app = express();
  app.use(express.json());
  app.use(authenticate); // sets req.user
  app.use('/orders', ordersRouter);
  app.use(errorHandler);
  // app.listen(3000); &lt;- Nest listens from now on
  return app;
}</code></pre>
<p>그런 다음 <code>ExpressAdapter</code>로 전달하고 Nest를 듣게하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { createLegacyApp } from './legacy/app.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter(createLegacyApp()),
  );
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<p>Express는 중간체와 경로가 추가되었습니다. Express 앱이 추가된 모든 것은 먼저 온다. Nest는 <code>listen()</code> 또는 <code>init()</code>에서 애플리케이션이 시작될 때 경로가 추가되며 <code>404</code>과 일치하지 않는 경로가 없는 핸들러가 추가됩니다. So:</p>
<ul>
<li>Express 경로는 전에 수행 한대로 답변합니다.</li>
<li>Nest의 경로는 Express 노선이 없습니다.</li>
<li>Nest의 경로는 <code>req.user</code>과 같은 요청에 명시된 Express 미들웨어가 무엇인지, 그리고 그 파서더가 읽는 것을 볼 수 있습니다.</li>
<li>경로에 대한 요청은 Nest의 <code>404</code> 응답을 얻을 수 없습니다.</li>
</ul>
<blockquote>
<p>경고는 <code>app.use((req, res) =&gt; res.status(404).send())</code>와 같은 캐치 전체 <code>404</code> 핸들러를 Express 앱에서 제거합니다. Nest의 경로 전에 제공되므로 요청을 너무 응답하고 Nest의 핸들러가 그 자리에서 알 수없는 경로에 답합니다. 오류 핸들러를 유지하십시오. Express 오류 핸들러는 미들웨어 및 경로의 오류를 수신하므로 Express Routes 오류를 처리하고 Nest의 <a href="#/exception-filters">예외 필터</a>가 Nest의 오류를 처리하는 동안.</p>
</blockquote>
<p>어떤 경로에 대한 애플리케이션의 실행의 일부:</p>
<table>
<thead>
<tr>
<th>부분</th>
<th>Express 노선</th>
<th>Nest 노선</th>
</tr>
</thead>
<tbody><tr>
<td>Express 앱에 추가되는 Middleware (체 파스, 세션, 인증)</td>
<td>예</td>
<td>예</td>
</tr>
<tr>
<td>Express 앱의 오류 핸들러</td>
<td>예</td>
<td>아니요</td>
</tr>
<tr>
<td>Nest를 통해 추가 된 Middleware를 설명합니다. <a href="#/middleware">MiddlewareConsumer</a>, <code>app.use()</code>, <code>app.enableCors()</code>.</td>
<td>아니요</td>
<td>예</td>
</tr>
<tr>
<td><a href="#/guards">가드</a>, <a href="#/interceptors">인터셉터</a>, <a href="#/pipes">파이프</a> 및 <a href="#/exception-filters">예외 필터</a></td>
<td>아니요</td>
<td>예</td>
</tr>
</tbody></table>
<p>Express 앱을 이미 실행하는 것은 Nest의 경로 앞에 있으며, 이 보안은 요청에 넣는 기존 인증 미들웨어가 사용자를 확인할 수 있습니다. <a href="#/guards">↗ guard</a></p>
<pre data-lang='typescript title="authenticated.guard.ts"'><code>import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return Boolean(request.user);
  }
}</code></pre>
<blockquote>
<p>글로벌 접두사와 함께 Nest의 <code>404</code> 핸들러는 접두사에서 경로만 답변합니다. Express 경로가 일치하지 않는 경로는 Express의 기본 <code>404</code> 페이지가 됩니다. <a href="#/faq/global-prefix">↗ global prefix</a></p>
</blockquote>
<h3 id="move-a-route">경로 이동 설명.</h3>
<p>Nest의 새로운 엔드포인트를 작성합니다. 기존의 작업을 이동하려면 Nest 경로로 작성하고 Express 라우터에서 삭제하십시오. Express 경로가 먼저 시작되기 때문에 동일한 방법과 경로가 Express가 사라질 때까지 응답하지 않습니다. 그래서 두 코드를 전환 할 준비가 될 때까지:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthenticatedGuard } from '../authenticated.guard.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
@UseGuards(AuthenticatedGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }
}</code></pre>
<pre data-lang='typescript title="legacy/orders.router"'><code>import express from 'express';
import { getOrder, listOrders } from './orders.handlers.js';

export const ordersRouter = express.Router();

ordersRouter.get('/', listOrders);
// ordersRouter.get('/:id', getOrder); &lt;- deleted: Nest answers GET /orders/:id</code></pre>
<p><code>GET /orders</code>은 Express에 의해 여전히 응답되고 <code>GET /orders/:id</code>는 Express 라우터를 통해 Nest로 떨어졌습니다.</p>
<p>테스트가 Express 앱에 내장될 때, 테스트가 모두 경로를 다룹니다. 어댑터를 <code>createNestApplication()</code>로 전달하고, 동일한 테스트는 이전의 경로를 확인하고 이동 후: <a href="#/fundamentals/testing#end-to-end-testing">↗ End-to-end tests</a></p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { ExpressAdapter } from '@nestjs/platform-express';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { createLegacyApp } from '../src/legacy/app.js';

describe('Orders', () =&gt; {
  let app: INestApplication;

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication(new ExpressAdapter(createLegacyApp()));
    await app.init();
  });

  it('lists orders (Express)', () =&gt; {
    return request(app.getHttpServer()).get('/orders').expect(200);
  });

  it('returns one order (Nest)', () =&gt; {
    return request(app.getHttpServer())
      .get('/orders/ord_1001')
      .set('Authorization', 'Bearer test-token')
      .expect(200);
  });

  afterAll(async () =&gt; {
    await app.close();
  });
});</code></pre>
<h3 id="share-code-between-the-two">두 사이의 공유 코드</h3>
<p>Express 앱은 이미 Nest 코드가 필요한 객체를 가지고 있으며 데이터베이스 풀, 저장소 또는 메일러와 같은 객체가 있습니다. 값 프로바이더로 등록하십시오. Nest는 Express 코드 사용과 동일한 인스턴스를 주입합니다. <a href="#/fundamentals/custom-providers#value-providers-usevalue">↗ value providers</a></p>
<pre data-lang='typescript title="legacy/legacy.module"'><code>import { Global, Module } from '@nestjs/common';
import { OrdersRepository, ordersRepository } from './orders.repository.js';

@Global()
@Module({
  providers: [{ provide: OrdersRepository, useValue: ordersRepository }],
  exports: [OrdersRepository],
})
export class LegacyModule {}</code></pre>
<p><code>LegacyModule</code>에 한 번 <code>AppModule</code>를 가져 오기, 어떤 프로바이더는 <code>OrdersRepository</code>를 클래스로 주입 할 수 있습니다.</p>
<p>다른 방법을도 사용합니다. <code>NestFactory.create()</code> 반환되면 <code>app.get()</code>는 어떤 프로바이더를 반환하므로 Express의 체류 경로는 Nest 서비스로 이미 이동 한 논리를 호출 할 수 있습니다. <code>listen()</code> 전에 루트를 추가하고 Express 앱의 나머지와 같은 Nest의 경로 전에 온다 :</p>
<pre data-lang='typescript title="main.ts"'><code>const legacyApp = createLegacyApp();
const app = await NestFactory.create(AppModule, new ExpressAdapter(legacyApp));
legacyApp.use('/reports', reportsRouter(app.get(ReportsService)));
await app.listen(process.env.PORT ?? 3000);</code></pre>
<h3 id="finish-the-migration">마이그레이션을 완료합니다.</h3>
<p>Express 라우터가 빈 상태일 때 Express 앱의 왼쪽을 Nestware로 이동하십시오. Nestware 또는 <code>app.use()</code>로 중간에 삽입되며 예외 필터로 오류 핸들러가 있습니다. 그런 다음 <code>legacy</code> 폴더를 삭제하고 어댑터 인수없이 애플리케이션을 만듭니다. <a href="#/middleware">↗ Nest middleware</a> <a href="#/exception-filters">↗ exception filter</a></p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);</code></pre>
<h2 id="all-at-once">모든 것을 한 번에</h2>
<p>새로운 Nest 애플리케이션은 한 번의 릴리스에서 Express 앱을 대체합니다. Express 앱이 그대로 유지될 때까지 Express 버전이 실행되고 새로운 애플리케이션이해야 하는 것을 참고할 것입니다.</p>
<p>대부분의 위험은 번역에 안되지 않습니다. 잘못 번역이 크게 실패했기 때문입니다. 오류없이 변경되는 것은 무엇입니까 : 상태 코드, 오류 응답의 모양, 쿼리 문자열이 파싱되는 방법. 그래서 마이그레이션은 그 변경을 통지하는 테스트와 함께 시작합니다.</p>
<h3 id="pin-the-api-with-tests">테스트와 API를 Pin에</h3>
<p>URL만 알고 있는 테스트는, 같은 테스트는 두 가지 애플리케이션에 대해 실행합니다. 모든 라우터와 <code>app.use()</code> 통화를 통해 이동하고 각 경로의 상태 코드, 신체 및 중요한 헤더를 커버하고 실패와 성공을 위해 :</p>
<pre data-lang="typescript"><code>import assert from 'node:assert/strict';
import { test } from 'node:test';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

test('creating an order answers 200', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/orders\`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: \`Bearer \${token}\` },
    body: JSON.stringify({ total: 10 }),
  });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'pending');
});

test('errors keep their shape', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/orders/nope\`, {
    headers: { authorization: \`Bearer \${token}\` },
  });
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), {
    error: { code: 'ORDER_NOT_FOUND', message: 'Order nope not found' },
  });
});</code></pre>
<p>Express 앱에 대해 모든 패스를 받지 못하면 Nest 코드를 작성하기 전에:</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3000 node --test test/contract.test.mjs</code></pre>
<h3 id="translate-the-application">애플리케이션을 번역</h3>
<p>Express One 옆에 <code>nest new</code>과 Nest 애플리케이션을 만들고 각 라우터를 컨트롤러로 이동하십시오.</p>
<table>
<thead>
<tr>
<th>Express</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td><code>express.Router()</code> 리소스</td>
<td>모듈 (<code>nest generate resource</code>)의 컨트롤러 <a href="#/controllers">↗ controller</a> <a href="#/modules">↗ module</a></td>
</tr>
<tr>
<td><code>router.get('/:id', handler)</code></td>
<td><code>@Get(':id')</code>을 방법에</td>
</tr>
<tr>
<td><code>req.params</code>, <code>req.query</code>, <code>req.body</code></td>
<td><code>@Param()</code>, <code>@Query()</code>, <code>@Body()</code></td>
</tr>
<tr>
<td><code>req.body</code>을 손으로 검증하는 설명입니다.</td>
<td>schema 또는 DTO, 또는 검사를 유지하면 테스트가 상태를 핀과 메시지 <a href="#/application/validation">↗ schema or a DTO</a></td>
</tr>
<tr>
<td><code>req.user</code>을 설정하는 인증 중간웨어</td>
<td>그것을 놓는 감시, 그리고 그것을 읽는 관례 꾸미기 <a href="#/guards">↗ guard</a> <a href="#/custom-decorators">↗ custom decorator</a></td>
</tr>
<tr>
<td><code>requireRole('admin')</code></td>
<td>경로에 Metadata를 설명하고, 가드에 의해 읽습니다.</td>
</tr>
<tr>
<td><code>router.param('id', load)</code></td>
<td>관: <code>@Param('id', OrderByIdPipe)</code>. 감시는 관의 앞에, 그래서 입증은 아직도 첫째로 옵니다 <a href="#/pipes">↗ pipe</a></td>
</tr>
<tr>
<td><code>res.json(x)</code></td>
<td><code>return x</code>, <code>@HttpCode()</code> 상태가 기본값이 아닌 경우</td>
</tr>
<tr>
<td><code>res.status(204).end()</code></td>
<td><code>@HttpCode(204)</code>을 설명하고 아무것도 반환합니다.</td>
</tr>
<tr>
<td><code>res.redirect(301, url)</code></td>
<td><code>@Redirect(url, 301)</code></td>
</tr>
<tr>
<td><code>res.cookie()</code></td>
<td><code>@Res({ passthrough: true }) res</code>, 그 다음 <code>res.cookie()</code> 및 <code>return</code>을 평소와 같이</td>
</tr>
<tr>
<td><code>res.type()</code>, <code>res.attachment()</code></td>
<td><code>@Header()</code></td>
</tr>
<tr>
<td><code>res.write()</code></td>
<td><code>@Res() res</code>을 설명하고 Express로 작성합니다.</td>
</tr>
<tr>
<td><code>next(err)</code></td>
<td><code>throw err</code>을 설명하고 예외 필터로 처리했습니다. <a href="#/exception-filters">↗ exception filter</a></td>
</tr>
<tr>
<td>오류 핸들러와 캐치 모든 <code>404</code></td>
<td>하나의 글로벌 예외 필터</td>
</tr>
<tr>
<td><code>app.use(helmet())</code></td>
<td><code>app.use(helmet())</code></td>
</tr>
<tr>
<td><code>app.use(cors(options))</code></td>
<td><code>app.enableCors(options)</code></td>
</tr>
<tr>
<td><code>express.static(dir)</code></td>
<td><code>app.useStaticAssets(dir, { prefix })</code></td>
</tr>
<tr>
<td><code>multer(options).single('file')</code></td>
<td><code>@UseInterceptors(FileInterceptor('file', options))</code>과 <code>@UploadedFile()</code></td>
</tr>
<tr>
<td>데이터베이스 풀 또는 사서함 유지 모듈</td>
<td>Value Provider를 먼저 설명하고, 그 후 서비스. <a href="#/fundamentals/custom-providers#value-providers-usevalue">↗ Value providers</a></td>
</tr>
</tbody></table>
<p>인증과 함께 라우터, 역할 체크 및 매개 변수 핸들러가된다:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Controller('api/orders')
@UseGuards(AuthGuard, RoleGuard)
export class OrdersController {
  @Post()
  @HttpCode(200) // Express answered 200, and a client depends on it
  create(@CurrentUser() user: User, @Body() body?: CreateOrderBody) {
    const { total, tags } = body ?? {};
    if (typeof total !== 'number' || total &lt;= 0) {
      throw new ApiError(422, 'INVALID_TOTAL', 'total must be a positive number');
    }
    return createOrder(user.id, total, tags);
  }

  @Get('summary') // Declared before ':orderId', which would match it too
  @Role('admin')
  summary() {
    return { total: orders.size };
  }

  @Get(':orderId')
  findOne(@CurrentUser() user: User, @Param('orderId', OrderByIdPipe) order: Order) {
    if (user.role !== 'admin' &amp;&amp; order.userId !== user.id) {
      throw new ApiError(403, 'FORBIDDEN', 'Not your order');
    }
    return order;
  }
}</code></pre>
<h3 id="keep-what-would-change-without-an-error">오류없이 변경 될 수 있습니다.</h3>
<p>이 컴파일, 시작 및 오른쪽을 보며, 테스트가 잡는 차이는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Express에서</th>
<th>Nest 애플리케이션에</th>
<th>오래된 행동을 유지하는 데</th>
</tr>
</thead>
<tbody><tr>
<td><code>res.json()</code> 답변 <code>200</code>, <code>POST</code></td>
<td><code>POST</code> 핸들러 답변 <code>201</code></td>
<td><code>@HttpCode(200)</code></td>
</tr>
<tr>
<td>오류는 핸들러를 형성한다.</td>
<td><code>{ statusCode, message, error }</code></td>
<td>글로벌 예외 필터</td>
</tr>
<tr>
<td>알 수없는 루트가 <code>404</code>을 가져옵니다.</td>
<td>Nest의 몸과 <code>NotFoundException</code></td>
<td>동일한 필터</td>
</tr>
<tr>
<td>Malformed JSON이 <code>entity.parse.failed</code>로 핸들러에 도달합니다.</td>
<td><code>BadRequestException</code>, <code>/orders/%FF</code>와 같은 변형 된 URL이 상승</td>
<td>동일한 필터</td>
</tr>
<tr>
<td>100 kB 이상의 JSON 바디는 <code>entity.too.large</code>로 핸들러에 도달합니다.</td>
<td><code>413</code> 상태와 <code>HttpException</code></td>
<td>동일한 필터</td>
</tr>
<tr>
<td>multer 오류가 <code>MulterError</code>로 핸들러에 도달합니다.</td>
<td><code>FileInterceptor</code>은 <code>PayloadTooLargeException</code>의 크기 오류를 발생시키고, 대부분의 다른 사람에 대한 <code>400</code>의</td>
<td>동일한 필터를 설명하거나 multer를 직접 실행합니다.</td>
</tr>
<tr>
<td>몸만 추가하면 파서가 읽습니다.</td>
<td>JSON과 URL 인코딩된 본문을 모두 읽습니다.</td>
<td><code>bodyParser: false</code>에서 <code>NestFactory.create()</code>, 그 다음 <code>app.use(express.json())</code></td>
</tr>
<tr>
<td><code>router.use(authenticate)</code>은 경로가 없는 경로에 대한 답변도</td>
<td>가드는 존재하는 경로에만 실행되므로, 그 경로는 <code>404</code>을 얻습니다.</td>
<td>클라이언트가 말할 수 있는 경우에 <code>consumer.apply(authenticate).forRoutes('api/orders/{*path}')</code>와 더불어 미들웨어로 그것을 지키십시오</td>
</tr>
<tr>
<td><code>router.param()</code>은 경로 자체 미들웨어 전에 실행되므로 누락된 기록은 <code>404</code>입니다.</td>
<td>모든 경비는 관의 앞에, 그래서 <code>requireRole</code>는 <code>403</code>와 더불어 첫째로, 옵니다</td>
<td>핸들러의 역할을 확인, 파이프 후, 클라이언트가 말할 수 있다면</td>
</tr>
<tr>
<td>Express 4에서 <code>?min[total]=10</code>은 <code>{ min: { total: '10' } }</code>입니다.</td>
<td>Express 5의 파서가 <code>{ 'min[total]': '10' }</code>을 제공합니다.</td>
<td><code>app.set('query parser', 'extended')</code></td>
</tr>
<tr>
<td>Express 4에서는 몸이 <code>req.body</code>을 <code>{}</code>로 가지고 있지 않는 요청을 보냅니다.</td>
<td><code>@Body()</code>이 <code>undefined</code>이므로 파괴</td>
<td><code>body ?? {}</code></td>
</tr>
<tr>
<td><code>res.json('1.2.3')</code>이 JSON 문자열을 보냅니다.</td>
<td>문자열을 반환 <code>text/html</code>을 보냅니다.</td>
<td><code>@Res() res</code>, 그 다음 <code>res.json('1.2.3')</code></td>
</tr>
</tbody></table>
<p>경로는 너무 변경해야하지만, 그는 크게 실패 : /search / :term? 시작시 애플리케이션을 중지하고 Search{/:term}을 필요로한다. 와일드카드는 이름, 자산/*path, <code>@Param('path')</code>가 배열로 구분을 부여합니다. Asset/*path는 <code>/assets/</code>와 일치하지 않습니다. 그 후 아무것도, 그래서 Asset/{*path} Express 4가 해당 경로에 답하면 됩니다.</p>
<p>Express 4에서 사용해서 Express 5의 자체 작은 변화를 가져다 줍니다. 정확한 바이트를 비교하는 테스트는 <code>charset=utf-8</code>이 <code>UTF-8</code>라고 하며 리디렉션에 다른 몸이 있다고 합니다. 클라이언트가 그에 따라 달라 져서 Express의 라이브러리의 이전 버전을 피하기 때문에 허용한다.</p>
<p>필터와 <code>main.ts</code>은 대부분을 보유합니다. 그들은 모든 오류에 대한 오류 모양을 유지해야 합니다, ones Nest 포함, 그래서 테스트 기대의 확인. 이 필터는 예를 들어, <code>BadRequestException</code>를 malformed JSON으로 보고합니다.</p>
<pre data-lang='typescript title="common/api-exception.filter"'><code>@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest&lt;Request&gt;();
    const response = http.getResponse&lt;Response&gt;();
    const send = (status: number, code: string, message: string) =&gt;
      response.status(status).json({ error: { code, message } });

    if (exception instanceof ApiError) {
      return send(exception.status, exception.code, exception.message);
    }
    if (exception instanceof NotFoundException) {
      return send(404, 'NOT_FOUND', \`No route for \${request.method} \${request.path}\`);
    }
    if (exception instanceof BadRequestException) {
      return send(400, 'BAD_JSON', 'Malformed JSON');
    }
    if (exception instanceof PayloadTooLargeException) {
      return send(413, 'FILE_TOO_LARGE', 'File too large');
    }
    if (exception instanceof HttpException) {
      return send(exception.getStatus(), 'ERROR', exception.message);
    }
    console.error(exception);
    return send(500, 'INTERNAL', 'Something went wrong');
  }
}</code></pre>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
  app.set('query parser', 'extended');
  app.use(helmet());
  app.enableCors({ origin: 'https://shop.example.com', credentials: true });
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'), { prefix: '/static' });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<h3 id="switch-over">더 많은 정보</h3>
<p>Nest 애플리케이션에 대한 동일한 테스트를 실행하고 테스트보다 애플리케이션을 수정하십시오.</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3001 node --test test/contract.test.mjs</code></pre>
<p>Express 앱의 장소에 배포하면 새로운 앱이 실제 트래픽을 제공 할 때까지 마지막 Express 릴리스를 유지하십시오.</p>
<h2 id="give-it-to-a-coding-agent">코딩 에이전트에 그것</h2>
<p>어떤 접근법은 코딩 에이전트와 함께 작동하고, 모든 경우 애플리케이션이 작은 한 가지 변화에 검토 할 때 더 나은 적합하다. 이 페이지의 에이전트를 포인트하고 테스트에 파악, 그래서 그것은 단지 컴파일 코드에 성공 선언 할 수 없습니다:</p>
<pre data-lang="bash"><code>Migrate this Express application to NestJS all at once, following
https://docs.nestjs.com/migrating/express.md.

1. Before changing anything, write black-box HTTP tests that cover every
   route: status codes, bodies and important headers, failures included.
   Run them against the Express app until they all pass.
2. Build the Nest application next to it, using the page's translation table.
3. Check every row of "Keep what would change without an error".
4. Run the same tests against the Nest application. Don't edit a test to
   make it pass. If behavior has to change, stop and tell me.</code></pre>
`,
  en: `<p>An Express application can move to Nest one route at a time, with both serving requests, or all at once, in a single release. This page covers both.</p>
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
<td>Nest runs on your Express app, and routes move to it one by one</td>
<td>A new Nest application replaces the Express app in one release</td>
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
<td>Deploy the last Express release</td>
</tr>
<tr>
<td>Which Express version?</td>
<td>Express 5, so upgrade first</td>
<td>Any, since the Express app isn't touched</td>
</tr>
<tr>
<td>What about existing middleware?</td>
<td>It keeps running, for Nest's routes too</td>
<td>It moves to Nest with everything else</td>
</tr>
<tr>
<td>How long are there two styles in the code?</td>
<td>Until the last route moves</td>
<td>Never</td>
</tr>
</tbody></table>
<p>Move one route at a time when the application is large, when several people work on it, or when it can't wait. Move it all at once when it's small enough to review as one change and you can pin what it does with tests. That also suits a <a href="#/migrating/express#give-it-to-a-coding-agent">coding agent</a>, which can translate a whole application in one go, but can't tell on its own what must stay the same.</p>
<h2 id="one-route-at-a-time">One route at a time</h2>
<p>The Express app keeps its routes, middleware and error handler, new endpoints are written in Nest, and existing ones move over when you next change them. Both answer on the same port, behind the same middleware, so clients, sessions and authentication don't notice, and every step can be deployed on its own.</p>
<h3 id="requirements">Requirements</h3>
<ul>
<li><strong>Express 5.</strong> Nest's Express adapter drives an Express 5 application, and an Express 4 one fails as soon as Nest starts. Upgrade the app first, with Express's <a href="https://expressjs.com/en/guide/migrating-5.html">migration guide</a> and its codemod, <code>npx @expressjs/codemod upgrade</code>.</li>
<li><strong>TypeScript.</strong> The Nest code on this page is TypeScript. If the Express app is written in JavaScript, its files can stay as they are: TypeScript's <code>allowJs</code> option compiles them with the rest.</li>
</ul>
<p>A CommonJS app can stay CommonJS. Nest's packages are ESM, which a CommonJS application loads on the Node.js versions listed in the <a href="#/migration-guide#esm-packages">migration guide</a>.</p>
<p>Install Nest next to Express:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/core @nestjs/common @nestjs/platform-express reflect-metadata rxjs</code></pre>
<h3 id="run-nest-on-the-express-app">Run Nest on the Express app</h3>
<p>Nest normally creates its own Express app. Give it yours instead. Stop the Express app from listening, and export a function that builds it, so that tests can build their own:</p>
<pre data-lang='typescript title="legacy/app.ts"'><code>import express from 'express';
import { authenticate } from './auth.js';
import { errorHandler } from './errors.js';
import { ordersRouter } from './orders.router.js';

export function createLegacyApp() {
  const app = express();
  app.use(express.json());
  app.use(authenticate); // sets req.user
  app.use('/orders', ordersRouter);
  app.use(errorHandler);
  // app.listen(3000); &lt;- Nest listens from now on
  return app;
}</code></pre>
<p>Then pass it to the <code>ExpressAdapter</code>, and let Nest listen:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { createLegacyApp } from './legacy/app.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter(createLegacyApp()),
  );
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<p>Express runs its middleware and routes in the order they were added. Everything the Express app added comes first. Nest adds its routes when the application starts, in <code>listen()</code> or <code>init()</code>, and then a handler that answers the requests no route matched with a <code>404</code>. So:</p>
<ul>
<li>The Express routes answer as they did before.</li>
<li>Nest's routes answer the requests the Express routes don't.</li>
<li>Nest's routes see what the Express middleware put on the request, such as <code>req.user</code>, and the body its parsers read.</li>
<li>A request for a route neither has gets Nest's <code>404</code> response.</li>
</ul>
<blockquote>
<p><strong>Warning</strong> Remove a catch-all <code>404</code> handler, such as <code>app.use((req, res) =&gt; res.status(404).send())</code>, from the Express app. It comes before Nest's routes, so it answers their requests too, and Nest's handler answers unknown routes in its place. Keep the error handler: an Express error handler only receives the errors of the middleware and routes added before it, so it keeps handling the Express routes' errors, while Nest's <a href="#/exception-filters">exception filters</a> handle the errors of Nest's.</p>
</blockquote>
<p>Which part of the application runs for which routes:</p>
<table>
<thead>
<tr>
<th>Part</th>
<th>Express routes</th>
<th>Nest routes</th>
</tr>
</thead>
<tbody><tr>
<td>Middleware added to the Express app (body parsers, sessions, authentication)</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>The Express app's error handler</td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td>Middleware added through Nest: <a href="#/middleware"><code>MiddlewareConsumer</code></a>, <code>app.use()</code>, <code>app.enableCors()</code></td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/guards">Guards</a>, <a href="#/interceptors">interceptors</a>, <a href="#/pipes">pipes</a> and <a href="#/exception-filters">exception filters</a></td>
<td>No</td>
<td>Yes</td>
</tr>
</tbody></table>
<p>The middleware the Express app already runs is in front of Nest's routes as well, so a <a href="#/guards">guard</a> can check the user that the existing authentication middleware put on the request:</p>
<pre data-lang='typescript title="authenticated.guard.ts"'><code>import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return Boolean(request.user);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> With a <a href="#/faq/global-prefix">global prefix</a>, Nest's <code>404</code> handler answers only the paths under the prefix. A path outside it that no Express route matches gets Express's default <code>404</code> page.</p>
</blockquote>
<h3 id="move-a-route">Move a route</h3>
<p>Write new endpoints in Nest. To move an existing one, write it as a Nest route and delete it from the Express router. Because the Express routes come first, a Nest route with the same method and path doesn't answer until the Express one is gone, so both can be in the code until you're ready to switch:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthenticatedGuard } from '../authenticated.guard.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
@UseGuards(AuthenticatedGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }
}</code></pre>
<pre data-lang='typescript title="legacy/orders.router"'><code>import express from 'express';
import { getOrder, listOrders } from './orders.handlers.js';

export const ordersRouter = express.Router();

ordersRouter.get('/', listOrders);
// ordersRouter.get('/:id', getOrder); &lt;- deleted: Nest answers GET /orders/:id</code></pre>
<p><code>GET /orders</code> is still answered by Express, and <code>GET /orders/:id</code> falls through the Express router to Nest.</p>
<p><a href="#/fundamentals/testing#end-to-end-testing">End-to-end tests</a> cover both kinds of route when the test application is built on the Express app too. Pass the adapter to <code>createNestApplication()</code>, and the same test checks a route before and after it moves:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { ExpressAdapter } from '@nestjs/platform-express';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { createLegacyApp } from '../src/legacy/app.js';

describe('Orders', () =&gt; {
  let app: INestApplication;

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication(new ExpressAdapter(createLegacyApp()));
    await app.init();
  });

  it('lists orders (Express)', () =&gt; {
    return request(app.getHttpServer()).get('/orders').expect(200);
  });

  it('returns one order (Nest)', () =&gt; {
    return request(app.getHttpServer())
      .get('/orders/ord_1001')
      .set('Authorization', 'Bearer test-token')
      .expect(200);
  });

  afterAll(async () =&gt; {
    await app.close();
  });
});</code></pre>
<h3 id="share-code-between-the-two">Share code between the two</h3>
<p>The Express app already has objects that Nest code needs, such as a database pool, repositories, or a mailer. Register them as <a href="#/fundamentals/custom-providers#value-providers-usevalue">value providers</a>, so that Nest injects the same instances the Express code uses:</p>
<pre data-lang='typescript title="legacy/legacy.module"'><code>import { Global, Module } from '@nestjs/common';
import { OrdersRepository, ordersRepository } from './orders.repository.js';

@Global()
@Module({
  providers: [{ provide: OrdersRepository, useValue: ordersRepository }],
  exports: [OrdersRepository],
})
export class LegacyModule {}</code></pre>
<p>Import <code>LegacyModule</code> once in <code>AppModule</code>, and any provider can inject <code>OrdersRepository</code> by its class.</p>
<p>It works the other way too. Once <code>NestFactory.create()</code> returns, <code>app.get()</code> returns any provider, so a route that stays in Express can call logic that has already moved into a Nest service. Add the route before <code>listen()</code>, and it comes before Nest's routes like the rest of the Express app:</p>
<pre data-lang='typescript title="main.ts"'><code>const legacyApp = createLegacyApp();
const app = await NestFactory.create(AppModule, new ExpressAdapter(legacyApp));
legacyApp.use('/reports', reportsRouter(app.get(ReportsService)));
await app.listen(process.env.PORT ?? 3000);</code></pre>
<h3 id="finish-the-migration">Finish the migration</h3>
<p>When the Express routers are empty, move what's left of the Express app into Nest: middleware into <a href="#/middleware">Nest middleware</a> or <code>app.use()</code>, and the error handler into an <a href="#/exception-filters">exception filter</a>. Then delete the <code>legacy</code> folder, and create the application without an adapter argument:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);</code></pre>
<h2 id="all-at-once">All at once</h2>
<p>A new Nest application replaces the Express app in one release. Until then the Express app stays as it is, on whichever version of Express it runs, and it's the reference for what the new application must do.</p>
<p>Most of the risk isn't in the translation, because a wrong translation usually fails loudly. It's in what changes without an error: a status code, the shape of an error response, how a query string is parsed. So the migration starts with tests that notice those changes.</p>
<h3 id="pin-the-api-with-tests">Pin the API with tests</h3>
<p>Write tests that know only URLs, so that the same tests run against both applications. Go through every router and <code>app.use()</code> call, and cover each route's status code, body and important headers, for failures as well as successes:</p>
<pre data-lang="typescript"><code>import assert from 'node:assert/strict';
import { test } from 'node:test';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

test('creating an order answers 200', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/orders\`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: \`Bearer \${token}\` },
    body: JSON.stringify({ total: 10 }),
  });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'pending');
});

test('errors keep their shape', async () =&gt; {
  const res = await fetch(\`\${BASE}/api/orders/nope\`, {
    headers: { authorization: \`Bearer \${token}\` },
  });
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), {
    error: { code: 'ORDER_NOT_FOUND', message: 'Order nope not found' },
  });
});</code></pre>
<p>Run them against the Express app until they all pass, before writing any Nest code:</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3000 node --test test/contract.test.mjs</code></pre>
<h3 id="translate-the-application">Translate the application</h3>
<p>Create the Nest application with <code>nest new</code> next to the Express one, and move each router to a controller:</p>
<table>
<thead>
<tr>
<th>Express</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td><code>express.Router()</code> for a resource</td>
<td>A <a href="#/controllers">controller</a> in a <a href="#/modules">module</a> (<code>nest generate resource</code>)</td>
</tr>
<tr>
<td><code>router.get('/:id', handler)</code></td>
<td><code>@Get(':id')</code> on a method</td>
</tr>
<tr>
<td><code>req.params</code>, <code>req.query</code>, <code>req.body</code></td>
<td><code>@Param()</code>, <code>@Query()</code>, <code>@Body()</code></td>
</tr>
<tr>
<td>Validating <code>req.body</code> by hand</td>
<td>A <a href="#/application/validation">schema or a DTO</a>, or keep the check if the tests pin its status and message</td>
</tr>
<tr>
<td>Authentication middleware that sets <code>req.user</code></td>
<td>A <a href="#/guards">guard</a> that sets it, and a <a href="#/custom-decorators">custom decorator</a> that reads it</td>
</tr>
<tr>
<td><code>requireRole('admin')</code></td>
<td>Metadata on the route, read by a guard</td>
</tr>
<tr>
<td><code>router.param('id', load)</code></td>
<td>A <a href="#/pipes">pipe</a>: <code>@Param('id', OrderByIdPipe)</code>. Guards run before pipes, so authentication still comes first</td>
</tr>
<tr>
<td><code>res.json(x)</code></td>
<td><code>return x</code>, with <code>@HttpCode()</code> when the status isn't the default</td>
</tr>
<tr>
<td><code>res.status(204).end()</code></td>
<td><code>@HttpCode(204)</code>, and return nothing</td>
</tr>
<tr>
<td><code>res.redirect(301, url)</code></td>
<td><code>@Redirect(url, 301)</code></td>
</tr>
<tr>
<td><code>res.cookie()</code></td>
<td><code>@Res({ passthrough: true }) res</code>, then <code>res.cookie()</code> and <code>return</code> as usual</td>
</tr>
<tr>
<td><code>res.type()</code>, <code>res.attachment()</code></td>
<td><code>@Header()</code></td>
</tr>
<tr>
<td><code>res.write()</code></td>
<td><code>@Res() res</code>, then write to it as in Express</td>
</tr>
<tr>
<td><code>next(err)</code></td>
<td><code>throw err</code>, handled by an <a href="#/exception-filters">exception filter</a></td>
</tr>
<tr>
<td>The error handler and catch-all <code>404</code></td>
<td>One global exception filter</td>
</tr>
<tr>
<td><code>app.use(helmet())</code></td>
<td><code>app.use(helmet())</code></td>
</tr>
<tr>
<td><code>app.use(cors(options))</code></td>
<td><code>app.enableCors(options)</code></td>
</tr>
<tr>
<td><code>express.static(dir)</code></td>
<td><code>app.useStaticAssets(dir, { prefix })</code></td>
</tr>
<tr>
<td><code>multer(options).single('file')</code></td>
<td><code>@UseInterceptors(FileInterceptor('file', options))</code> and <code>@UploadedFile()</code></td>
</tr>
<tr>
<td>Modules holding a database pool or a mailer</td>
<td><a href="#/fundamentals/custom-providers#value-providers-usevalue">Value providers</a>, at first, then services</td>
</tr>
</tbody></table>
<p>A router with authentication, a role check and a parameter handler becomes:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>@Controller('api/orders')
@UseGuards(AuthGuard, RoleGuard)
export class OrdersController {
  @Post()
  @HttpCode(200) // Express answered 200, and a client depends on it
  create(@CurrentUser() user: User, @Body() body?: CreateOrderBody) {
    const { total, tags } = body ?? {};
    if (typeof total !== 'number' || total &lt;= 0) {
      throw new ApiError(422, 'INVALID_TOTAL', 'total must be a positive number');
    }
    return createOrder(user.id, total, tags);
  }

  @Get('summary') // Declared before ':orderId', which would match it too
  @Role('admin')
  summary() {
    return { total: orders.size };
  }

  @Get(':orderId')
  findOne(@CurrentUser() user: User, @Param('orderId', OrderByIdPipe) order: Order) {
    if (user.role !== 'admin' &amp;&amp; order.userId !== user.id) {
      throw new ApiError(403, 'FORBIDDEN', 'Not your order');
    }
    return order;
  }
}</code></pre>
<h3 id="keep-what-would-change-without-an-error">Keep what would change without an error</h3>
<p>These are the differences that compile, start and look right, and that your tests have to catch:</p>
<table>
<thead>
<tr>
<th>In Express</th>
<th>In a Nest application</th>
<th>To keep the old behavior</th>
</tr>
</thead>
<tbody><tr>
<td><code>res.json()</code> answers <code>200</code>, on a <code>POST</code> too</td>
<td>A <code>POST</code> handler answers <code>201</code></td>
<td><code>@HttpCode(200)</code></td>
</tr>
<tr>
<td>Errors have the shape your handler gives them</td>
<td><code>{ statusCode, message, error }</code></td>
<td>A global exception filter</td>
</tr>
<tr>
<td>An unknown route gets your <code>404</code></td>
<td><code>NotFoundException</code>, with Nest's body</td>
<td>The same filter</td>
</tr>
<tr>
<td>Malformed JSON reaches your handler as <code>entity.parse.failed</code></td>
<td><code>BadRequestException</code>, which a malformed URL such as <code>/orders/%FF</code> also raises</td>
<td>The same filter</td>
</tr>
<tr>
<td>A JSON body over 100 kB reaches your handler as <code>entity.too.large</code></td>
<td>An <code>HttpException</code> with status <code>413</code></td>
<td>The same filter</td>
</tr>
<tr>
<td>A multer error reaches your handler as <code>MulterError</code></td>
<td><code>FileInterceptor</code> raises <code>PayloadTooLargeException</code> for a size error, and a <code>400</code> for most others</td>
<td>The same filter, or run multer yourself</td>
</tr>
<tr>
<td>Only the body formats you added a parser for are read</td>
<td>JSON and URL-encoded bodies are both read</td>
<td><code>bodyParser: false</code> in <code>NestFactory.create()</code>, then <code>app.use(express.json())</code></td>
</tr>
<tr>
<td><code>router.use(authenticate)</code> also answers for paths with no route under it</td>
<td>A guard runs only on routes that exist, so those paths get a <code>404</code></td>
<td>Keep it as a middleware, with <code>consumer.apply(authenticate).forRoutes('api/orders/{*path}')</code>, if clients can tell</td>
</tr>
<tr>
<td><code>router.param()</code> runs before a route's own middleware, so a missing record is a <code>404</code> for anyone</td>
<td>Every guard runs before any pipe, so <code>requireRole</code> answers first, with a <code>403</code></td>
<td>Check the role in the handler, after the pipe, if clients can tell</td>
</tr>
<tr>
<td>On Express 4, <code>?min[total]=10</code> is <code>{ min: { total: '10' } }</code></td>
<td>Express 5's parser gives <code>{ 'min[total]': '10' }</code></td>
<td><code>app.set('query parser', 'extended')</code></td>
</tr>
<tr>
<td>On Express 4, a request with no body has <code>req.body</code> as <code>{}</code></td>
<td><code>@Body()</code> is <code>undefined</code>, so destructuring it throws</td>
<td><code>body ?? {}</code></td>
</tr>
<tr>
<td><code>res.json('1.2.3')</code> sends a JSON string</td>
<td>Returning a string sends <code>text/html</code></td>
<td><code>@Res() res</code>, then <code>res.json('1.2.3')</code></td>
</tr>
</tbody></table>
<p>Route paths have to change too, but those fail loudly: <code>/search/:term?</code> stops the application at startup, and needs <code>search{/:term}</code>. A wildcard needs a name, <code>assets/*path</code>, and <code>@Param('path')</code> gives its segments as an array. <code>assets/*path</code> doesn't match <code>/assets/</code> with nothing after it, so use <code>assets/{*path}</code> if Express 4 answered that path.</p>
<p>Coming from Express 4 also brings Express 5's own small changes, which tests that compare exact bytes will find: <code>charset=utf-8</code> where static files said <code>UTF-8</code>, and a different body on redirects. No client should depend on those, so accept them rather than pinning old versions of Express's libraries to reproduce them.</p>
<p>The filter and <code>main.ts</code> hold most of it. They must keep your error shape for every error, including the ones Nest raises itself, so check which of them your tests expect. This filter, for example, reports any <code>BadRequestException</code> as malformed JSON:</p>
<pre data-lang='typescript title="common/api-exception.filter"'><code>@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest&lt;Request&gt;();
    const response = http.getResponse&lt;Response&gt;();
    const send = (status: number, code: string, message: string) =&gt;
      response.status(status).json({ error: { code, message } });

    if (exception instanceof ApiError) {
      return send(exception.status, exception.code, exception.message);
    }
    if (exception instanceof NotFoundException) {
      return send(404, 'NOT_FOUND', \`No route for \${request.method} \${request.path}\`);
    }
    if (exception instanceof BadRequestException) {
      return send(400, 'BAD_JSON', 'Malformed JSON');
    }
    if (exception instanceof PayloadTooLargeException) {
      return send(413, 'FILE_TOO_LARGE', 'File too large');
    }
    if (exception instanceof HttpException) {
      return send(exception.getStatus(), 'ERROR', exception.message);
    }
    console.error(exception);
    return send(500, 'INTERNAL', 'Something went wrong');
  }
}</code></pre>
<pre data-lang='typescript title="main.ts"'><code>async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
  app.set('query parser', 'extended');
  app.use(helmet());
  app.enableCors({ origin: 'https://shop.example.com', credentials: true });
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'), { prefix: '/static' });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();</code></pre>
<h3 id="switch-over">Switch over</h3>
<p>Run the same tests against the Nest application, and fix the application rather than the tests:</p>
<pre data-lang="bash"><code>$ BASE_URL=http://localhost:3001 node --test test/contract.test.mjs</code></pre>
<p>When they pass, deploy it in place of the Express app, and keep the last Express release deployable until the new one has served real traffic.</p>
<h2 id="give-it-to-a-coding-agent">Give it to a coding agent</h2>
<p>Either approach works with a coding agent, and all at once is the better fit when the application is small enough to review in one change. Point the agent at this page and hold it to the tests, so that it can't declare success on code that merely compiles:</p>
<pre data-lang="bash"><code>Migrate this Express application to NestJS all at once, following
https://docs.nestjs.com/migrating/express.md.

1. Before changing anything, write black-box HTTP tests that cover every
   route: status codes, bodies and important headers, failures included.
   Run them against the Express app until they all pass.
2. Build the Nest application next to it, using the page's translation table.
3. Check every row of "Keep what would change without an error".
4. Run the same tests against the Nest application. Don't edit a test to
   make it pass. If behavior has to change, stop and tell me.</code></pre>
`
})
