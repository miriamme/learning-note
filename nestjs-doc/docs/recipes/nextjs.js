registerDocument("/recipes/nextjs", {
  ko: `<p>Next.js 애플리케이션은 Nest를 백엔드로 사용할 수 있습니다. 브라우저의 1개의 저장소, 브라우저의 1개의 기원, 그리고 두 애플리케이션에 의해 공유된 schemas를 요청합니다.</p>
<p>Route 핸들러와 Server Actions는 작은 백엔드를 위해 충분합니다. 그것은 성장, 배경 작업, webhooks, 공공 API, 모바일 클라이언트 또는 자신의 팀, 그것은 그 Nest가 그것을 제공하는 구조가 필요합니다: 모듈, 의존성 주입, 가드, 모든 경로에 검증. Next.js는 렌더링을 유지하고 Nest는 다음과 같은 모든 것을 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>Next.js</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td>페이지, 레이아웃 및 서버 구성 요소</td>
<td>API 및 그 뒤에 사업 규칙</td>
</tr>
<tr>
<td>양식과 브라우저의 상태</td>
<td>양식이 보내는 것을 검증합니다.</td>
</tr>
<tr>
<td>렌더링하는 Fetching 데이터</td>
<td>데이터베이스와 다른 모든 데이터 소스</td>
</tr>
<tr>
<td></td>
<td>로그인, 권한, webhooks, 큐, 예약된 작업</td>
</tr>
<tr>
<td></td>
<td>모바일 앱과 같은 다른 클라이언트</td>
</tr>
</tbody></table>
<p>이 페이지는 Next.js에 다음의 Nest 애플리케이션을 설정하고, 그 다음 다른 사람에게서 백엔드를 이동합니다:</p>
<ul>
<li>npm workspaces로 한 저장소에서 모두 살고 있습니다.</li>
<li>브라우저는 다음에 <code>/api</code>을 호출합니다.js 기원, 그리고 Next.js는 CORS없이 Nest에 요청을 전달합니다.</li>
<li>공유 패키지의 Zod 스키마는 브라우저의 양식을 검증하고 Nest의 동일한 요청을 검증합니다.</li>
<li>이미 답을 유지하고, 한 번에 Nest로 이동해야 합니다. <a href="#/recipes/nextjs#migrate-a-nextjs-backend-to-nest">↗ move to Nest</a></li>
</ul>
<h2 id="project-layout">Project layout</h2>
<pre data-lang="bash"><code>acme/
├── apps/
│   ├── api/          # Nest
│   └── web/          # Next.js
├── packages/
│   └── contracts/    # schemas and types both apps use
└── package.json</code></pre>
<p>루트 <code>package.json</code>은 작업 공간 선언 :</p>
<pre data-lang='json title="package.json"'><code>{
  "name": "acme",
  "private": true,
  "workspaces": ["apps/*", "packages/*"]
}</code></pre>
<p>패키지를 설치하지 않고 두 애플리케이션을 작성하고, 루트에서 한 번 모든 것을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npx @nestjs/cli new api --directory apps/api --skip-git --skip-install --package-manager npm
$ npx create-next-app@latest apps/web --yes --src-dir --disable-git --skip-install
$ npm install</code></pre>
<p><code>--skip-git</code>은 <code>.gitignore</code>없이 Nest 애플리케이션을 잎, 그래서 저장소의 루트에 하나를 추가:</p>
<pre data-lang="bash"><code>node_modules
dist
.env</code></pre>
<p>Next.js 개발 서버는 포트 <code>3000</code>을 가지고 있으므로 <code>apps/api/src/main.ts</code>에서 다른 것을 Nest를 부여하고 <code>/api</code> 아래 루트를 넣어 브라우저가 호출됩니다.</p>
<pre data-lang='typescript title="apps/api/src/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3001);
}

await bootstrap();</code></pre>
<h2 id="send-api-to-nest"><code>/api</code>을 Nest로 보냅니다.</h2>
<p>Next.js는 다른 서버에 요청을 전달하고 브라우저가 리디렉션을 본지 않고 응답을 반환합니다. <code>apps/web/next.config.ts</code>에서 다음.js 앱이 Nest에 스스로 대답하지 않는 모든 <code>/api</code> 요청을 보냅니다. <a href="https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites">↗ rewrites</a></p>
<pre data-lang='typescript title="apps/web/next.config"'><code>import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      fallback: [
        {
          source: '/api/:path*',
          destination: \`\${process.env.API_URL}/api/:path*\`,
        },
      ],
    };
  },
};

export default nextConfig;</code></pre>
<p>브라우저는 1개의 기원, Next.js 하나에 대해 이야기합니다. 세션과 같은 Nest 세트가 그 기원을 저장하고 모든 요청으로 다시 보내므로 Nest와 Next.js와 같은 별을 도달하고 Nest는 <a href="#/security/cors">CORS</a> 구성이 필요하지 않습니다.</p>
<p><code>fallback</code>은 Next.js가 모든 페이지를 확인하고 핸들러를 경로를 체크한 후 실행합니다. 동적 것들이 포함되어 있습니다. <code>src/app/api/orders/[id]/route.ts</code>와 같은 기존의 라우트 핸들러는 요청을 응답하고 나머지는 Nest 만 도달합니다. 앱이 Nest의 <code>404</code> 응답을 얻지 못하는 <code>/api</code> 경로. <code>afterFiles</code> 리깅은 동적 경로 전에 실행되며, handler의 Nest에 대한 요청을 전달합니다.</p>
<p><code>apps/web/.env.development</code> 개발을위한 <code>API_URL</code> 설정 :</p>
<pre data-lang="bash"><code>API_URL=http://localhost:3001</code></pre>
<blockquote>
<p>경고 Next.js는 <code>rewrites()</code>을 읽을 때 애플리케이션을 구축 할 때 <code>API_URL</code>는 <code>next build</code>에 설정해야 합니다. 애플리케이션이 시작되면 다른 값은 변경되지 않습니다.</p>
</blockquote>
<p>모든 API는 다시 작성 해제를 통해 진행됩니다: 쿠키, 웹훅 서명을위한 원시 요청 기관, 서버 - 침묵 이벤트 그들은 작성된대로, 및 <code>ws</code> 어댑터와 <a href="#/websockets/gateways">WebSockets</a>. 두 제한은 악화되지 않고 <code>500</code> 및 유용한 오류가 없습니다. 10 MB 이상의 요청 몸과 30 초 이상의 시작을 갖는 응답은 언어 모델로 호출됩니다. Next.js의 두 가지 실험 옵션으로 그들을 올리십시오. <a href="#/http/webhooks">↗ webhook</a> <a href="#/http/server-sent-events">↗ server-sent events</a></p>
<pre data-lang='typescript title="apps/web/next.config"'><code>const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: '100mb',
    proxyTimeout: 120_000,
  },
  // ...
};</code></pre>
<p>Nest는 또한 클라이언트로 Next.js 서버를 볼 수 있으므로 <code>req.ip</code>는 주소이며 <a href="#/security/rate-limiting">@nestjs/throttler</a>와 같은 IP 주소 당 요청을 제한하는 것은 모든 방문자를 한대로 다룰 수 있습니다. Next.js는 <code>X-Forwarded-For</code> 자체를 추가하지 않지만 앞의 로드밸런서에 의해 한 세트에 전달합니다. 만약 당신이 하나가 있다면, 다음에.js 서버 신뢰: call <code>app.set('trust proxy', 1)</code> <code>NestExpressApplication</code>에서, 또는 패스워드 그것의 주소를 전달(<code>'loopback'</code> 같은 호스트에서 실행할 때) <code>FastifyAdapter</code> 또는 <code>NodeAdapter</code>의 <code>trustProxy</code> 옵션으로 (값 제한 참조). 한 번에, 그것을 떠나, 또는 방문자는 어떤 주소를 주장 할 수 있습니다. <a href="#/security/rate-limiting#proxies">↗ 요청 빈도 제한</a></p>
<h2 id="share-schemas-between-the-apps">앱간에 공유 스키마</h2>
<p>Nest는 Zod One과 같은 <a href="https://standardschema.dev/">Standard Schema</a> schema에 대한 요청 바디를 검증합니다. (<a href="#/application/validation#schema-based-validation">Schema 기반 검증</a> 참조). 자신의 패키지에 스키마를 넣어, <code>packages/contracts</code>, 그리고 Next.js 애플리케이션은 Nest가 요청을 확인하는 매우 스키마와 함께 그것의 양식을 검증, 그리고 둘 다에서 입력을 사용.</p>
<pre data-lang='json title="packages/contracts/package.json"'><code>{
  "name": "@acme/contracts",
  "private": true,
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "dependencies": {
    "zod": "^4.0.0"
  },
  "devDependencies": {
    "typescript": "^6.0.0"
  }
}</code></pre>
<pre data-lang='json title="packages/contracts/tsconfig.json"'><code>{
  "compilerOptions": {
    "module": "nodenext",
    "target": "es2023",
    "declaration": true,
    "outDir": "dist",
    "rootDir": "src",
    "strict": true
  },
  "include": ["src"]
}</code></pre>
<pre data-lang='typescript title="packages/contracts/src/index.ts"'><code>import { z } from 'zod';

export const createOrderSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
});
export type CreateOrderInput = z.infer&lt;typeof createOrderSchema&gt;;

export const orderSchema = createOrderSchema.extend({
  id: z.string(),
  status: z.enum(['pending', 'paid', 'shipped']),
});
export type Order = z.infer&lt;typeof orderSchema&gt;;</code></pre>
<p>패키지는 컴파일되어, 두 애플리케이션 가져 오기 일반 JavaScript 및 그 유형 선언. 애플리케이션에 추가하고, 그것을 구축 (<code>npm run dev -w @acme/contracts</code> 모든 변경에 그것을 다시 구축):</p>
<pre data-lang="bash"><code>$ npm install
$ npm i --save @acme/contracts -w api -w web
$ npm run build -w @acme/contracts</code></pre>
<p>Nest에서 <code>StandardSchemaValidationPipe</code>을 바인딩하고 <code>@Body()</code>에 스키마를 전달하십시오.</p>
<pre data-lang='typescript title="apps/api/src/main.ts"'><code>import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  await app.listen(process.env.PORT ?? 3001);
}

await bootstrap();</code></pre>
<pre data-lang='typescript title="apps/api/src/orders/orders.controller"'><code>import { Body, Controller, Get, Post } from '@nestjs/common';
import { createOrderSchema, type CreateOrderInput, type Order } from '@acme/contracts';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(): Promise&lt;Order[]&gt; {
    return this.ordersService.findAll();
  }

  @Post()
  create(@Body({ schema: createOrderSchema }) input: CreateOrderInput): Promise&lt;Order&gt; {
    return this.ordersService.create(input);
  }
}</code></pre>
<p>Next.js에서 양식은 이전의 schema와 동일한 입력을 확인합니다.</p>
<pre data-lang="typescript"><code>const input = createOrderSchema.safeParse({
  productId: formData.get('productId'),
  quantity: Number(formData.get('quantity')),
});
if (!input.success) {
  setError(input.error.issues[0].message);
  return;
}
await fetch('/api/orders', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(input.data),
});</code></pre>
<p>스크립트나 앱의 이전 버전에서 양식에서 제공되지 않는 요청은 Nest가 확인한 상태입니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "error": "Bad Request",
  "message": [
    "productId: Too small: expected string to have &gt;=1 characters",
    "quantity: Too big: expected number to be &lt;=20"
  ]
}</code></pre>
<p>하나의 명령으로 모든 것을 실행하려면 <code>concurrently</code>을 루트에 추가하고 <code>package.json</code>에 두 개의 스크립트를 추가하십시오. 공유 패키지는 가져 오기 전에 내장해야 합니다.</p>
<pre data-lang="bash"><code>$ npm i --save-dev concurrently</code></pre>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "npm run build -w @acme/contracts &amp;&amp; concurrently -n contracts,api,web \\"npm run dev -w @acme/contracts\\" \\"npm run start:dev -w api\\" \\"npm run dev -w web\\"",
    "build": "npm run build -w @acme/contracts &amp;&amp; npm run build -w api &amp;&amp; npm run build -w web"
  }
}</code></pre>
<h2 id="sign-users-in">로그인 사용자</h2>
<p>로그인은 Nest에 속합니다. API는 보호하는 것이 무엇인지 때문입니다. <a href="#/security/authentication">@nestjs/authentication</a>는 <code>HttpOnly</code> 쿠키에서 세션을 유지하고, 브라우저에서 다른 요청과 같이 <code>/api/auth/sign-in</code>에 게시하여 양식 표시를 작성합니다. 그 장은 그것을 구축하고, 한 설정은 다음.js 뒤에 실행하는 것이 중요합니다.</p>
<p>모듈은 다른 기원에서 <code>POST</code>에 세션 쿠키를 무시하고, 한 곳에서 서명을 거부, 교차 사이트 요청을 중지합니다. 다시 작성 뒤에, Nest의 자신의 호스트는 <code>localhost:3001</code> 브라우저의 <code>Origin</code>는 <code>http://localhost:3000</code>입니다. <code>Sec-Fetch-Site</code>를 보내는 브라우저는 어쨌든 전달되지만 <code>Origin</code> 만 보내는 클라이언트는 <code>403</code>을 가져옵니다. 그래서 신뢰할 수 있는 Next.js 기원을 이름:</p>
<pre data-lang='typescript title="apps/api/src/app.module"'><code>AuthenticationModule.forRoot({
  session: {
    absoluteTtl: '14d',
    idleTtl: '3d',
    trustedOrigins: [process.env.WEB_ORIGIN ?? 'http://localhost:3000'],
  },
}),</code></pre>
<p>다른 기원의 요청은 여전히 거절됩니다.</p>
<h2 id="call-nest-from-the-nextjs-server">Next.js 서버에서 콜 Nest</h2>
<p>Server Components and Server Actions run on the Next.js 서버, 그래서 그들은 다시 쓰기없이 Nest를 직접 호출합니다. 브라우저의 쿠키는 귀하가 그 요청을 하지 않는 한, 그래서 그에 게 한 돕는:</p>
<pre data-lang='typescript title="apps/web/src/lib/api.ts"'><code>import { cookies } from 'next/headers';

/** Calls Nest from the Next.js server, on behalf of the browser that made the request. */
export async function api(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  headers.set('cookie', (await cookies()).toString());
  return fetch(\`\${process.env.API_URL}/api\${path}\`, { ...init, headers });
}</code></pre>
<pre data-lang='typescript title="apps/web/src/app/orders/page.tsx"'><code>import { redirect } from 'next/navigation';
import type { Order } from '@acme/contracts';
import { api } from '@/lib/api';

export default async function OrdersPage() {
  const response = await api('/orders');
  if (response.status === 401) {
    redirect('/sign-in');
  }
  const orders: Order[] = await response.json();
  return (
    &lt;ul&gt;
      {orders.map((order) =&gt; (
        &lt;li key={order.id}&gt;
          {order.productId} × {order.quantity} ({order.status})
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  );
}</code></pre>
<blockquote>
<p><code>next build</code>에서 쿠키를 읽지 않고 fetches를 읽지 않으면 Nest가 빌드에서 닿을 수 있는 페이지 또는 <code>fetch failed</code>로 실패합니다.</p>
</blockquote>
<h2 id="migrate-a-nextjs-backend-to-nest">Nest에 다음을 다시 마이그레이션합니다.</h2>
<p>Next.js의 자신의 백엔드 가이드는 백엔드 기능 "풀 백엔드 교체가 아닙니다."라고 말합니다. Next.js 백엔드는 하나가 될 때까지 잘 작동하며, 별도의 백엔드를 점유하면 두 개의 간단한 작업이 될 수 있습니다. <a href="https://nextjs.org/docs/app/guides/backend-for-frontend">↗ backend guide</a></p>
<h3 id="why-it-can-be-simpler">왜 더 간단 할 수 있는지</h3>
<p>그것은 더 적은 부호가 아닙니다. 동일한 4개의 엔드포인트 (리스트, 생성, 읽기 및 취소 주문, 서명된 사용자를 위해)는 Nest 관제사와 서비스로 노선 핸들러에 있는 동일한 줄에 관하여 왔습니다. 어떤 변화가 기억해야 하는지:</p>
<table>
<thead>
<tr>
<th></th>
<th>Route 핸들러</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td>세션을 확인하는 설명입니다.</td>
<td>모든 핸들러에서, 4 시간 여기. 잊어버린 핸들러는 공개</td>
<td>글로벌 가드에서 한 번. <code>401</code>이 <code>@Public()</code>를 표시 할 때까지 새로운 경로 답변 <a href="#/security/authentication">↗ global guard</a></td>
</tr>
<tr>
<td>신체를 검증하는 설명입니다.</td>
<td>각 핸들러가 그것을 파고 <code>400</code>을 자체 제작합니다.</td>
<td><code>@Body({ schema })</code> 및 핸들러는 유효 입력으로만 실행됩니다.</td>
</tr>
<tr>
<td>누락 된 레코드</td>
<td>각 핸들러는 자체 <code>404</code>을 구축하고, 돕는 것은 그것을 위해 요구를 끝낼 수 없습니다</td>
<td><code>throw new NotFoundException()</code>을 어디에서나 서비스와 같은</td>
</tr>
<tr>
<td>논리를 테스트합니다.</td>
<td>핸들러는 <code>was called outside a request scope</code>를 던지는 <code>cookies()</code>를 읽었습니다. 테스트는 <code>next/headers</code>를 모방해야 합니다.</td>
<td>서비스는 클래스입니다: <code>new OrdersService()</code>, HTTP 없음 및 프레임워크의 모성</td>
</tr>
<tr>
<td>endpoint를 찾는 설명입니다.</td>
<td>경로 당 하나의 파일, 폴더 이름의 경로</td>
<td>리소스당 하나의 컨트롤러</td>
</tr>
<tr>
<td>일정한 작업</td>
<td>아무것도 내장, 그래서 플랫폼은 URL을 호출해야</td>
<td><code>@Cron()</code>, 같은 과정에서 애플리케이션의 나머지</td>
</tr>
<tr>
<td>WebSockets</td>
<td>핸들러가 lambda 함수로 배포되는 작업을 하지 마세요.</td>
<td><a href="#/websockets/gateways">게이트웨이</a></td>
</tr>
</tbody></table>
<p>다음은 두 개의 네 개의 엔드 포인트 중 하나입니다. 라우트 핸들러로:</p>
<pre data-lang='typescript title="apps/web/src/app/api/orders/[id]/cancel/route.ts"'><code>import { NextResponse } from 'next/server';
import { db, getSession } from '@/lib/backend';

export async function POST(_: Request, { params }: { params: Promise&lt;{ id: string }&gt; }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const order = db.find(id);
  if (!order || order.userId !== session.userId) {
    return NextResponse.json({ message: 'Not found' }, { status: 404 });
  }
  order.status = 'cancelled';
  return NextResponse.json(order);
}</code></pre>
<p>다른 핸들러는 첫 번째 줄을 반복합니다. Nest에서, 가드는 이미 세션을 검사하고, 다른 방법은 그것을 재사용 할 수 있는 규칙을 보유하고 테스트는 도달 할 수 있습니다 :</p>
<pre data-lang='typescript title="apps/api/src/orders/orders.controller"'><code>@Post(':id/cancel')
@HttpCode(200)
cancel(@CurrentUser() user: User, @Param('id') id: string) {
  return this.ordersService.cancel(user.id, id);
}</code></pre>
<pre data-lang='typescript title="apps/api/src/orders/orders.service"'><code>findOne(userId: string, id: string) {
  const order = this.rows.get(id);
  if (!order || order.userId !== userId) {
    throw new NotFoundException();
  }
  return order;
}

cancel(userId: string, id: string) {
  const order = this.findOne(userId, id);
  order.status = 'cancelled';
  return order;
}</code></pre>
<pre data-lang='typescript title="apps/api/src/orders/orders.service.spec"'><code>it("doesn't let another user cancel an order", () =&gt; {
  const orders = new OrdersService();
  const { id } = orders.create('u1', { productId: 'kibble', quantity: 1 });
  expect(() =&gt; orders.cancel('u2', id)).toThrow(NotFoundException);
});</code></pre>
<p>돕기와 함께 방법의 일부를 얻을 수 있습니다: <code>withSession()</code> 래퍼, 그 다음 검증에 대 한 하나, 그 응답으로 오류를 회전. 그것은 합리적인 단계이며, 자체 감시, 파이프 및 예외 필터를 작성하고 있습니다.</p>
<p>그것은 뭔가를 요한다. 두 번째 애플리케이션이 배포되고, 구성을 다시 작성하고, 서버 구성 요소와 데이터 사이의 네트워크 hop. 백엔드가 하나의 클라이언트와 배경 작업이 없는 몇 명의 핸들러가 있다면, 경로를 핸들러에 머물러 보세요.</p>
<h3 id="what-goes-where">어디로가는 것</h3>
<p>Nest의 새로운 엔드포인트를 작성하고 다음 변경할 때 기존의 원을 이동하십시오. Next.js 백엔드의 각 조각은 이동할 수 있는 곳입니다.</p>
<table>
<thead>
<tr>
<th>Next.js에서</th>
<th>Nest에</th>
</tr>
</thead>
<tbody><tr>
<td>라우트 핸들러</td>
<td>컨트롤러 방법 <a href="#/controllers">↗ controller</a></td>
</tr>
<tr>
<td>Server Component 또는 Server Action에 대한 데이터베이스 쿼리</td>
<td><code>api()</code>을 통해 호출되는 엔드포인트 뒤에 서비스 <a href="#/providers">↗ service</a></td>
</tr>
<tr>
<td>모든 핸들러의 상단에 <code>getSession()</code></td>
<td><a href="#/security/authentication">@nestjs/authentication</a>, <code>@CurrentUser()</code>의 글로벌 가드</td>
</tr>
<tr>
<td><code>request.json()</code>을 손으로 검사하는 설명입니다.</td>
<td><code>@Body({ schema })</code></td>
</tr>
<tr>
<td>핸들러 내부의 역할 체크</td>
<td><a href="#/security/authorization"><code>@nestjs/authorization</code></a></td>
</tr>
<tr>
<td><code>request.text()</code>을 읽는 웹훅 라우트 핸들러</td>
<td><code>@VerifyWebhook()</code>에서 <a href="#/http/webhooks">@nestjs/webhooks</a></td>
</tr>
<tr>
<td>플랫폼에 의해 호출 된 cron 경로</td>
<td><code>@Cron()</code>에서 <a href="#/application/task-scheduling">@nestjs/schedule</a></td>
</tr>
<tr>
<td><code>after()</code>로 시작된 작업은 이메일을 보내</td>
<td>큐와 <a href="#/application/mail">@nestjs/mail</a> <a href="#/application/queues">↗ queue</a></td>
</tr>
</tbody></table>
<h3 id="move-one-route">하나의 경로를 이동합니다.</h3>
<p>동일한 경로의 밑에 Nest에 있는 엔드포인트를 쓰고, 라우트 핸들러를 삭제합니다. URL은 변경되지 않습니다. 그래서 어떤 클라이언트도 없습니다. 경로를 핸들러가 다시 쓰기 전에 와서, 둘 다 코드에서 할 수 있습니다. 경로를 핸들러를 삭제합니다.</p>
<p>그런 다음 고객이 볼 수있는 것을 확인 :</p>
<ul>
<li>상태 코드. <code>NextResponse.json()</code>은 <code>POST</code>에서 <code>200</code> 답변을 받으며, Nest <code>POST</code>는 <code>201</code>를 답합니다. <code>@HttpCode(200)</code>를 추가하지 않고도.</li>
<li>이제 <code>{ statusCode, message, error }</code>인 오류의 모양. 글로벌 예외 필터는 클라이언트가 그것에 따라 오래된 모양을 유지한다. <a href="#/migrating/express#keep-what-would-change-without-an-error">↗ global exception filter</a></li>
<li>동적 세그먼트. <code>[id]</code>은 <code>:id</code>가되고, <code>*path</code>가 <code>@Param('path')</code>가 세그먼트의 배열이다는 캐치 올 <code>[...path]</code>가 됩니다.</li>
</ul>
<h3 id="move-queries-out-of-pages">페이지의 이동 쿼리</h3>
<p>데이터베이스를 직접 쿼리하는 서버 구성 요소 또는 서버 동작은 요청을 대신하고 쿼리는 Nest 서비스에 이동:</p>
<pre data-lang='typescript title="apps/web/src/app/orders/actions.ts"'><code>'use server';

import { revalidatePath } from 'next/cache';
import { createOrderSchema } from '@acme/contracts';
import { api } from '@/lib/api';

export async function placeOrder(formData: FormData) {
  const input = createOrderSchema.parse({
    productId: formData.get('productId'),
    quantity: Number(formData.get('quantity')),
  });
  const response = await api('/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new Error('The order was refused.');
  }
  revalidatePath('/orders');
}</code></pre>
<p><code>apps/web</code>에서 아무것도 데이터베이스 클라이언트를 더 가져, 다음에서 제거.js 애플리케이션, 그래서 페이지는 API를 주위에 갈 수 없습니다.</p>
<h2 id="deployment">배포</h2>
<p>두 가지 애플리케이션은 별도로 배치합니다. 플랫폼이 무엇이든, 주문은 동일합니다. <code>@acme/contracts</code>을 구축 한 다음 <code>API_URL</code> 세트와 함께 <code>next build</code>를 구축하십시오.</p>
<p>Nest는 Node.js가 (Deployment 참조)를 실행합니다. Vercel의 Next.js 애플리케이션을 <a href="#/deployment">배포</a>하면 Nest의 주소로 <code>API_URL</code>을 설정합니다. Vercel은 Nest를 자체 프로젝트로 배포할 수 있습니다. 모바일 앱과 같은 다른 클라이언트는 Nest의 주소를 직접 호출하고 다른 소스에서 브라우저에서 실행하는 경우 <a href="#/security/cors">CORS</a> 구성을 필요로합니다. <a href="https://vercel.com/docs/frameworks/backend/nestjs">↗ deploy Nest</a></p>
`,
  en: `<p>A Next.js application can use Nest as its backend: one repository, one origin for the browser, and request schemas shared by both applications.</p>
<p>Route handlers and Server Actions are enough for a small backend. As it grows, with background jobs, webhooks, a public API, a mobile client or a team of its own, it needs the structure that Nest gives it: modules, dependency injection, guards, and validation on every route. Next.js keeps rendering, and Nest takes over everything behind it:</p>
<table>
<thead>
<tr>
<th>Next.js</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td>Pages, layouts and Server Components</td>
<td>The API, and the business rules behind it</td>
</tr>
<tr>
<td>Forms, and the state of the browser</td>
<td>Validating what the forms send</td>
</tr>
<tr>
<td>Fetching data to render it</td>
<td>The database, and every other data source</td>
</tr>
<tr>
<td></td>
<td>Sign-in, permissions, webhooks, queues, scheduled jobs</td>
</tr>
<tr>
<td></td>
<td>Other clients, such as a mobile app</td>
</tr>
</tbody></table>
<p>This page sets up a Nest application next to a Next.js one, and then moves a backend from one to the other:</p>
<ul>
<li>Both live in one repository, as npm workspaces.</li>
<li>The browser calls <code>/api</code> on the Next.js origin, and Next.js passes the request on to Nest, so cookies work without CORS.</li>
<li>Zod schemas in a shared package validate a form in the browser and the same request in Nest.</li>
<li>The route handlers you already have keep answering, and <a href="#/recipes/nextjs#migrate-a-nextjs-backend-to-nest">move to Nest</a> one at a time.</li>
</ul>
<h2 id="project-layout">Project layout</h2>
<pre data-lang="bash"><code>acme/
├── apps/
│   ├── api/          # Nest
│   └── web/          # Next.js
├── packages/
│   └── contracts/    # schemas and types both apps use
└── package.json</code></pre>
<p>The root <code>package.json</code> declares the workspaces:</p>
<pre data-lang='json title="package.json"'><code>{
  "name": "acme",
  "private": true,
  "workspaces": ["apps/*", "packages/*"]
}</code></pre>
<p>Create both applications without installing their packages, then install everything once, from the root:</p>
<pre data-lang="bash"><code>$ npx @nestjs/cli new api --directory apps/api --skip-git --skip-install --package-manager npm
$ npx create-next-app@latest apps/web --yes --src-dir --disable-git --skip-install
$ npm install</code></pre>
<p><code>--skip-git</code> also leaves the Nest application without a <code>.gitignore</code>, so add one at the root of the repository:</p>
<pre data-lang="bash"><code>node_modules
dist
.env</code></pre>
<p>The Next.js development server takes port <code>3000</code>, so give Nest another one in <code>apps/api/src/main.ts</code>, and put its routes under <code>/api</code>, the path the browser will call:</p>
<pre data-lang='typescript title="apps/api/src/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3001);
}

await bootstrap();</code></pre>
<h2 id="send-api-to-nest">Send <code>/api</code> to Nest</h2>
<p>Next.js <a href="https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a> pass a request on to another server and return its response, without the browser seeing a redirect. In <code>apps/web/next.config.ts</code>, send every <code>/api</code> request that the Next.js app doesn't answer itself to Nest:</p>
<pre data-lang='typescript title="apps/web/next.config"'><code>import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      fallback: [
        {
          source: '/api/:path*',
          destination: \`\${process.env.API_URL}/api/:path*\`,
        },
      ],
    };
  },
};

export default nextConfig;</code></pre>
<p>The browser talks to one origin, the Next.js one. A cookie that Nest sets, such as a session, is stored for that origin and sent back with every request to it, so it reaches Nest and Next.js alike, and Nest needs no <a href="#/security/cors">CORS</a> configuration.</p>
<p><code>fallback</code> rewrites run after Next.js has checked all of its pages and route handlers, dynamic ones included. So an existing route handler, such as <code>src/app/api/orders/[id]/route.ts</code>, keeps answering its requests, and only the rest reach Nest. An <code>/api</code> path that neither app has gets Nest's <code>404</code> response. An <code>afterFiles</code> rewrite would run before dynamic routes, and pass that route handler's requests to Nest.</p>
<p>Set <code>API_URL</code> for development in <code>apps/web/.env.development</code>:</p>
<pre data-lang="bash"><code>API_URL=http://localhost:3001</code></pre>
<blockquote>
<p><strong>Warning</strong> Next.js reads <code>rewrites()</code> when it builds the application, so <code>API_URL</code> must also be set for <code>next build</code>: a different value when the application starts doesn't change where its rewrites go.</p>
</blockquote>
<p>Everything an API does goes through the rewrite untouched: cookies, raw request bodies for <a href="#/http/webhooks">webhook</a> signatures, <a href="#/http/server-sent-events">server-sent events</a> as they're written, and <a href="#/websockets/gateways">WebSockets</a> with the <code>ws</code> adapter. Two limits fail badly, with a <code>500</code> and no useful error: a request body over 10 MB, and a response that takes more than 30 seconds to start, such as a call to a language model. Raise them with two experimental options of Next.js:</p>
<pre data-lang='typescript title="apps/web/next.config"'><code>const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: '100mb',
    proxyTimeout: 120_000,
  },
  // ...
};</code></pre>
<p>Nest also sees the Next.js server as the client, so <code>req.ip</code> is its address, and anything that limits requests per IP address, such as <a href="#/security/rate-limiting"><code>@nestjs/throttler</code></a>, treats all your visitors as one. Next.js doesn't add <code>X-Forwarded-For</code> itself, but it passes on the one set by a load balancer in front of it. If you have one, trust the Next.js server: call <code>app.set('trust proxy', 1)</code> on the <code>NestExpressApplication</code>, or pass its address (<code>'loopback'</code> when it runs on the same host) as the <code>trustProxy</code> option of the <code>FastifyAdapter</code> or the <code>NodeAdapter</code> (see <a href="#/security/rate-limiting#proxies">Rate limiting</a>). Without one, leave it off, or a visitor can claim any address.</p>
<h2 id="share-schemas-between-the-apps">Share schemas between the apps</h2>
<p>Nest validates a request body against any <a href="https://standardschema.dev/">Standard Schema</a> schema, such as a Zod one (see <a href="#/application/validation#schema-based-validation">Schema-based validation</a>). Put the schemas in a package of their own, <code>packages/contracts</code>, and the Next.js app validates its forms with the very schema that Nest checks the request against, and both use the types inferred from it.</p>
<pre data-lang='json title="packages/contracts/package.json"'><code>{
  "name": "@acme/contracts",
  "private": true,
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "dependencies": {
    "zod": "^4.0.0"
  },
  "devDependencies": {
    "typescript": "^6.0.0"
  }
}</code></pre>
<pre data-lang='json title="packages/contracts/tsconfig.json"'><code>{
  "compilerOptions": {
    "module": "nodenext",
    "target": "es2023",
    "declaration": true,
    "outDir": "dist",
    "rootDir": "src",
    "strict": true
  },
  "include": ["src"]
}</code></pre>
<pre data-lang='typescript title="packages/contracts/src/index.ts"'><code>import { z } from 'zod';

export const createOrderSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
});
export type CreateOrderInput = z.infer&lt;typeof createOrderSchema&gt;;

export const orderSchema = createOrderSchema.extend({
  id: z.string(),
  status: z.enum(['pending', 'paid', 'shipped']),
});
export type Order = z.infer&lt;typeof orderSchema&gt;;</code></pre>
<p>The package is compiled, so that both applications import plain JavaScript and its type declarations. Add it to both applications, and build it (<code>npm run dev -w @acme/contracts</code> rebuilds it on every change):</p>
<pre data-lang="bash"><code>$ npm install
$ npm i --save @acme/contracts -w api -w web
$ npm run build -w @acme/contracts</code></pre>
<p>In Nest, bind the <code>StandardSchemaValidationPipe</code> and pass the schema to <code>@Body()</code>:</p>
<pre data-lang='typescript title="apps/api/src/main.ts"'><code>import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  await app.listen(process.env.PORT ?? 3001);
}

await bootstrap();</code></pre>
<pre data-lang='typescript title="apps/api/src/orders/orders.controller"'><code>import { Body, Controller, Get, Post } from '@nestjs/common';
import { createOrderSchema, type CreateOrderInput, type Order } from '@acme/contracts';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(): Promise&lt;Order[]&gt; {
    return this.ordersService.findAll();
  }

  @Post()
  create(@Body({ schema: createOrderSchema }) input: CreateOrderInput): Promise&lt;Order&gt; {
    return this.ordersService.create(input);
  }
}</code></pre>
<p>In Next.js, a form checks its input with the same schema before it sends anything:</p>
<pre data-lang="typescript"><code>const input = createOrderSchema.safeParse({
  productId: formData.get('productId'),
  quantity: Number(formData.get('quantity')),
});
if (!input.success) {
  setError(input.error.issues[0].message);
  return;
}
await fetch('/api/orders', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(input.data),
});</code></pre>
<p>A request that doesn't come from your form, from a script or an older version of the app, is still checked, by Nest:</p>
<pre data-lang="json"><code>{
  "statusCode": 400,
  "error": "Bad Request",
  "message": [
    "productId: Too small: expected string to have &gt;=1 characters",
    "quantity: Too big: expected number to be &lt;=20"
  ]
}</code></pre>
<p>To run everything with one command, add <code>concurrently</code> to the root, and two scripts to its <code>package.json</code>. The shared package has to be built before the applications that import it:</p>
<pre data-lang="bash"><code>$ npm i --save-dev concurrently</code></pre>
<pre data-lang='json title="package.json"'><code>{
  "scripts": {
    "dev": "npm run build -w @acme/contracts &amp;&amp; concurrently -n contracts,api,web \\"npm run dev -w @acme/contracts\\" \\"npm run start:dev -w api\\" \\"npm run dev -w web\\"",
    "build": "npm run build -w @acme/contracts &amp;&amp; npm run build -w api &amp;&amp; npm run build -w web"
  }
}</code></pre>
<h2 id="sign-users-in">Sign users in</h2>
<p>Sign-in belongs to Nest, since the API is what it protects. <a href="#/security/authentication"><code>@nestjs/authentication</code></a> keeps the session in an <code>HttpOnly</code> cookie, and a form signs in by posting to <code>/api/auth/sign-in</code> through the rewrite, like any other request from the browser. That chapter builds it, and one setting is specific to running behind Next.js.</p>
<p>The module ignores a session cookie on a <code>POST</code> from another origin, and refuses sign-ins from one, to stop cross-site request forgery. Behind a rewrite, Nest's own host is <code>localhost:3001</code> while the browser's <code>Origin</code> is <code>http://localhost:3000</code>. Browsers that send <code>Sec-Fetch-Site</code> pass anyway, but a client that sends only <code>Origin</code> gets a <code>403</code>. So name the Next.js origin as trusted:</p>
<pre data-lang='typescript title="apps/api/src/app.module"'><code>AuthenticationModule.forRoot({
  session: {
    absoluteTtl: '14d',
    idleTtl: '3d',
    trustedOrigins: [process.env.WEB_ORIGIN ?? 'http://localhost:3000'],
  },
}),</code></pre>
<p>Requests from any other origin are still refused.</p>
<h2 id="call-nest-from-the-nextjs-server">Call Nest from the Next.js server</h2>
<p>Server Components and Server Actions run on the Next.js server, so they call Nest directly, without the rewrite. The browser's cookies don't go with those requests unless you forward them, so put that in one helper:</p>
<pre data-lang='typescript title="apps/web/src/lib/api.ts"'><code>import { cookies } from 'next/headers';

/** Calls Nest from the Next.js server, on behalf of the browser that made the request. */
export async function api(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  headers.set('cookie', (await cookies()).toString());
  return fetch(\`\${process.env.API_URL}/api\${path}\`, { ...init, headers });
}</code></pre>
<pre data-lang='typescript title="apps/web/src/app/orders/page.tsx"'><code>import { redirect } from 'next/navigation';
import type { Order } from '@acme/contracts';
import { api } from '@/lib/api';

export default async function OrdersPage() {
  const response = await api('/orders');
  if (response.status === 401) {
    redirect('/sign-in');
  }
  const orders: Order[] = await response.json();
  return (
    &lt;ul&gt;
      {orders.map((order) =&gt; (
        &lt;li key={order.id}&gt;
          {order.productId} × {order.quantity} ({order.status})
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  );
}</code></pre>
<blockquote>
<p><strong>Warning</strong> A page that fetches without reading cookies may be rendered during <code>next build</code>, so Nest has to be reachable from the build, or it fails with <code>fetch failed</code>.</p>
</blockquote>
<h2 id="migrate-a-nextjs-backend-to-nest">Migrate a Next.js backend to Nest</h2>
<p>Next.js's own <a href="https://nextjs.org/docs/app/guides/backend-for-frontend">backend guide</a> says that its backend capabilities "are not a full backend replacement". A Next.js backend works well until it has to be one, and past that point a separate backend can be the simpler of the two.</p>
<h3 id="why-it-can-be-simpler">Why it can be simpler</h3>
<p>It isn't less code. The same four endpoints (list, create, read and cancel an order, for a signed-in user) came to about the same number of lines in route handlers as in a Nest controller and service. What changes is what you have to remember:</p>
<table>
<thead>
<tr>
<th></th>
<th>Route handlers</th>
<th>Nest</th>
</tr>
</thead>
<tbody><tr>
<td>Checking the session</td>
<td>In every handler, four times here. A handler that forgets is public</td>
<td>Once, in a <a href="#/security/authentication">global guard</a>. A new route answers <code>401</code> until you mark it <code>@Public()</code></td>
</tr>
<tr>
<td>Validating a body</td>
<td>Each handler parses it and builds its own <code>400</code></td>
<td><code>@Body({ schema })</code>, and the handler only runs with valid input</td>
</tr>
<tr>
<td>A missing record</td>
<td>Each handler builds its own <code>404</code>, and a helper can't end the request for it</td>
<td><code>throw new NotFoundException()</code> from anywhere, such as a service</td>
</tr>
<tr>
<td>Testing the logic</td>
<td>Handlers read <code>cookies()</code>, which throws <code>was called outside a request scope</code>, so a test has to mock <code>next/headers</code></td>
<td>A service is a class: <code>new OrdersService()</code>, with no HTTP and no mocks of the framework</td>
</tr>
<tr>
<td>Finding an endpoint</td>
<td>One file per path, with the path in the folder names</td>
<td>One controller per resource</td>
</tr>
<tr>
<td>Scheduled jobs</td>
<td>Nothing built in, so a platform has to call a URL</td>
<td><code>@Cron()</code>, in the same process as the rest of the application</td>
</tr>
<tr>
<td>WebSockets</td>
<td>Won't work where handlers are deployed as lambda functions, says the same guide</td>
<td><a href="#/websockets/gateways">Gateways</a></td>
</tr>
</tbody></table>
<p>Here's one of those four endpoints in both. As a route handler:</p>
<pre data-lang='typescript title="apps/web/src/app/api/orders/[id]/cancel/route.ts"'><code>import { NextResponse } from 'next/server';
import { db, getSession } from '@/lib/backend';

export async function POST(_: Request, { params }: { params: Promise&lt;{ id: string }&gt; }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const order = db.find(id);
  if (!order || order.userId !== session.userId) {
    return NextResponse.json({ message: 'Not found' }, { status: 404 });
  }
  order.status = 'cancelled';
  return NextResponse.json(order);
}</code></pre>
<p>The other handlers repeat its first lines. In Nest, the guard has already checked the session, and the service holds the rule, where the other methods can reuse it and a test can reach it:</p>
<pre data-lang='typescript title="apps/api/src/orders/orders.controller"'><code>@Post(':id/cancel')
@HttpCode(200)
cancel(@CurrentUser() user: User, @Param('id') id: string) {
  return this.ordersService.cancel(user.id, id);
}</code></pre>
<pre data-lang='typescript title="apps/api/src/orders/orders.service"'><code>findOne(userId: string, id: string) {
  const order = this.rows.get(id);
  if (!order || order.userId !== userId) {
    throw new NotFoundException();
  }
  return order;
}

cancel(userId: string, id: string) {
  const order = this.findOne(userId, id);
  order.status = 'cancelled';
  return order;
}</code></pre>
<pre data-lang='typescript title="apps/api/src/orders/orders.service.spec"'><code>it("doesn't let another user cancel an order", () =&gt; {
  const orders = new OrdersService();
  const { id } = orders.create('u1', { productId: 'kibble', quantity: 1 });
  expect(() =&gt; orders.cancel('u2', id)).toThrow(NotFoundException);
});</code></pre>
<p>You can get part of the way with helpers: a <code>withSession()</code> wrapper, then one for validation, then one that turns errors into responses. That's a reasonable step, and it's also writing your own guards, pipes and exception filters.</p>
<p>It does cost something. There's a second application to deploy, a rewrite to configure, and a network hop between a Server Component and its data. If your backend is a few handlers with one client and no background work, stay on route handlers.</p>
<h3 id="what-goes-where">What goes where</h3>
<p>Write new endpoints in Nest, and move the existing ones when you next change them. Each piece of a Next.js backend has a place to go:</p>
<table>
<thead>
<tr>
<th>In Next.js</th>
<th>In Nest</th>
</tr>
</thead>
<tbody><tr>
<td>A route handler</td>
<td>A <a href="#/controllers">controller</a> method</td>
</tr>
<tr>
<td>A database query in a Server Component or a Server Action</td>
<td>A <a href="#/providers">service</a> behind an endpoint, called through <code>api()</code></td>
</tr>
<tr>
<td><code>getSession()</code> at the top of every handler</td>
<td>The global guard of <a href="#/security/authentication"><code>@nestjs/authentication</code></a>, and <code>@CurrentUser()</code></td>
</tr>
<tr>
<td>Checking <code>request.json()</code> by hand</td>
<td><code>@Body({ schema })</code></td>
</tr>
<tr>
<td>Role checks inside handlers</td>
<td><a href="#/security/authorization"><code>@nestjs/authorization</code></a></td>
</tr>
<tr>
<td>A webhook route handler that reads <code>request.text()</code></td>
<td><code>@VerifyWebhook()</code> from <a href="#/http/webhooks"><code>@nestjs/webhooks</code></a></td>
</tr>
<tr>
<td>A cron route called by the platform</td>
<td><code>@Cron()</code> from <a href="#/application/task-scheduling"><code>@nestjs/schedule</code></a></td>
</tr>
<tr>
<td>Work started with <code>after()</code>, such as sending email</td>
<td>A <a href="#/application/queues">queue</a>, and <a href="#/application/mail"><code>@nestjs/mail</code></a></td>
</tr>
</tbody></table>
<h3 id="move-one-route">Move one route</h3>
<p>Write the endpoint in Nest under the same path, and delete the route handler. The URL doesn't change, so neither does any client. Because route handlers come before the rewrite, both can be in the code until you delete the route handler.</p>
<p>Then check what a client can see:</p>
<ul>
<li><strong>The status code.</strong> <code>NextResponse.json()</code> answers <code>200</code> on a <code>POST</code>, and a Nest <code>POST</code> answers <code>201</code> unless you add <code>@HttpCode(200)</code>.</li>
<li><strong>The shape of an error</strong>, which is now <code>{ statusCode, message, error }</code>. A <a href="#/migrating/express#keep-what-would-change-without-an-error">global exception filter</a> keeps the old shape if clients depend on it.</li>
<li><strong>Dynamic segments.</strong> <code>[id]</code> becomes <code>:id</code>, and a catch-all <code>[...path]</code> becomes <code>*path</code>, whose <code>@Param('path')</code> is an array of segments.</li>
</ul>
<h3 id="move-queries-out-of-pages">Move queries out of pages</h3>
<p>A Server Component or a Server Action that queries the database directly makes a request instead, and the query moves to a Nest service:</p>
<pre data-lang='typescript title="apps/web/src/app/orders/actions.ts"'><code>'use server';

import { revalidatePath } from 'next/cache';
import { createOrderSchema } from '@acme/contracts';
import { api } from '@/lib/api';

export async function placeOrder(formData: FormData) {
  const input = createOrderSchema.parse({
    productId: formData.get('productId'),
    quantity: Number(formData.get('quantity')),
  });
  const response = await api('/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new Error('The order was refused.');
  }
  revalidatePath('/orders');
}</code></pre>
<p>When nothing in <code>apps/web</code> imports the database client any more, remove it from the Next.js application, so that a page can't go around the API.</p>
<h2 id="deployment">Deployment</h2>
<p>The two applications deploy separately. Whatever the platform, the order is the same: build <code>@acme/contracts</code>, then the applications, with <code>API_URL</code> set for <code>next build</code>.</p>
<p>Nest runs anywhere Node.js does (see <a href="#/deployment">Deployment</a>). If you deploy the Next.js application on Vercel, set <code>API_URL</code> in its environment to Nest's address. Vercel can <a href="https://vercel.com/docs/frameworks/backend/nestjs">deploy Nest</a> too, as a project of its own. Other clients, such as a mobile app, call Nest's address directly, and need a <a href="#/security/cors">CORS</a> configuration only if they run in a browser on another origin.</p>
`
})
