registerDocument("/security/rate-limiting", {
  ko: `<p>brute-force 공격으로부터 애플리케이션을 보호하는 일반적인 기술은 제한 속도입니다. 시작하려면 <code>@nestjs/throttler</code> 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/throttler</code></pre>
<p>설치가 완료되면 <code>forRoot()</code> 또는 <code>forRootAsync()</code> 방법과 다른 Nest 패키지와 같은 <code>ThrottlerModule</code>을 구성합니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
        },
      ],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이 애플리케이션의 수호한 경로에 대한 글로벌 옵션을 설정합니다: <code>ttl</code>, 밀리 초에 살고 시간, <code>limit</code>, <code>ttl</code> 내의 최대 번호.</p>
<p>모듈이 가져오기되면 <code>ThrottlerGuard</code>을 바인딩하는 방법을 선택하십시오. 감시 장에서 묘사된 어떤 종류의 의무든지 일합니다. 예를 들어, <a href="#/guards#binding-guards">가드</a>를 전 세계적으로 바인딩하기 위해, 이 프로바이더를 어떤 모듈에 추가하십시오.</p>
<pre data-lang="typescript"><code>{
  provide: APP_GUARD,
  useClass: ThrottlerGuard
}</code></pre>
<h2 id="multiple-throttler-definitions">여러 스토틀러 정의</h2>
<p>때로는 여러 개의 throttling 정의를 원합니다. 초당 3 개 이상의 통화와 같은 10 초 당 20 개 통화, 분당 100 개 통화. 이렇게하려면, 지정된 옵션으로 배열에서 정의합니다. <code>@SkipThrottle()</code>과 <code>@Throttle()</code> 데코레이터에서 나중에이 이름을 참조하여 경로 또는 컨트롤러 당 옵션을 변경할 수 있습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000,
        limit: 3,
      },
      {
        name: 'medium',
        ttl: 10000,
        limit: 20
      },
      {
        name: 'long',
        ttl: 60000,
        limit: 100
      }
    ]),
  ],
})
export class AppModule {}</code></pre>
<h2 id="customization">사용자 정의</h2>
<p>컨트롤러 또는 글로벌으로 감시를 바인딩하고 싶지만, 하나 이상의 엔드포인트를 제한할 수 있습니다. 그 동안 <code>@SkipThrottle()</code> 데코레이터를 사용하여 전체 클래스 또는 단일 경로에 대한 스로틀러를 비활성화합니다. <code>@SkipThrottle()</code> 데코레이터는 문자열 키 (throttler name)과 boolean 값을 가진 객체를 허용합니다. 컨트롤러의 대부분을 제외하고는, 하지만 모든 경로가 아닌, 그리고 당신이 하나 이상의 경우 throttler 세트 당 건너 뛰기를 구성할 때 유용합니다. 객체를 전달하지 않으면 기본값은 <code>{ default: true }</code>입니다.</p>
<pre data-lang="typescript"><code>@SkipThrottle()
@Controller('users')
export class UsersController {}</code></pre>
<p><code>@SkipThrottle()</code> 데코레이터는 경로 또는 클래스를 건너 뛰거나 건너 뛰는 클래스 내에서 경로의 건너 뛰기를 나타낼 수 있습니다.</p>
<pre data-lang="typescript"><code>@SkipThrottle()
@Controller('users')
export class UsersController {
  // Rate limiting is applied to this route.
  @SkipThrottle({ default: false })
  dontSkip() {
    return 'List users work with Rate limiting.';
  }
  // This route will skip rate limiting.
  doSkip() {
    return 'List users work without Rate limiting.';
  }
}</code></pre>
<p><code>@Throttle()</code> 데코레이터는 <code>limit</code> 및 <code>ttl</code> 세트를 루트 모듈에 덮어 꽉 또는 느슨한 보안 옵션을 제공합니다. 클래스 또는 방법에 적용할 수 있습니다. 버전 5부터, 데코레이터는 키가 스로틀러 설정 이름이며, 그 값은 <code>limit</code> 및 <code>ttl</code> 키 (그리고, 선택적으로, <code>blockDuration</code>)와 같은 객체를 가지고 루트 모듈에 전달되는 옵션. 루트 옵션의 이름을 설정하지 않았다면, 키 <code>default</code>를 사용합니다.</p>
<pre data-lang="typescript"><code>// Override default configuration for Rate limiting and duration.
@Throttle({ default: { limit: 3, ttl: 60000 } })
@Get()
findAll() {
  return "List users works with custom rate limiting.";
}</code></pre>
<h2 id="proxies">Proxies</h2>
<p>프록시 서버 뒤에 애플리케이션이 실행되면 프록시를 신뢰하는 HTTP 어댑터를 구성합니다. <a href="http://expressjs.com/en/guide/behind-proxies.html">Express</a>, <a href="https://www.fastify.io/docs/latest/Reference/Server/#trustproxy">Fastify</a> 및 <a href="#/http/performance#node-adapter-options">Node 어댑터</a>의 <code>trust proxy</code> 옵션을 참조하십시오.</p>
<p>다음 예제는 Express 어댑터의 <code>trust proxy</code>을 활성화합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
  app.set('trust proxy', 'loopback'); // Trust requests from the loopback address
  await app.listen(3000);
}

await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.set('trust proxy', 'loopback'); // Trust requests from the loopback address
  await app.listen(3000);
}

await bootstrap();</code></pre>
<p>Fastify 어댑터의 경우 <code>trustProxy</code> 옵션을 대신 통과하십시오.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new FastifyAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<blockquote>
<p><code>@nestjs/platform-fastify</code> v<code>1</code>2가 설치되는 v5.<code>1</code>2.<code>1</code> 이상으로 빠른 속도로 경고합니다. <code>trustProxy</code> (<code>1</code>와 같은 hop count)로 통과된 번호는 모든 프록시를 신속하게 식별합니다. <code>request.ip</code>는 프록시의 주소이며, throttler는 프록시 뒤에 모든 클라이언트를 계산합니다. 대신 프록시의 주소 또는 범위를 전달합니다. 예를 들어 위의 예로.</p>
</blockquote>
<p>Node 어댑터의 경우 <code>trustProxy</code> 옵션을 패스하면 Fastify의 동일한 값이 (수는 프록시가 없습니다) :</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestNodeApplication&gt;(
  AppModule,
  new NodeAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new NodeAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<p><code>trust proxy</code> 활성화를 통해 <code>X-Forwarded-For</code> 헤더의 원래 IP 주소를 검색할 수 있습니다. <code>req.ip</code>에 의존하는 대신 이 헤더에서 IP 주소를 추출하는 <code>getTracker()</code> 방법을 무시할 수 있습니다. 다음 예제는 Express 및 Node 어댑터를 위해 <code>req.ips</code>를 동일한 방식으로 주문하는 것입니다.</p>
<pre data-lang='typescript title="throttler-behind-proxy.guard.ts"'><code>import { ThrottlerGuard } from '@nestjs/throttler';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ThrottlerBehindProxyGuard extends ThrottlerGuard {
  protected async getTracker(req: Record&lt;string, any&gt;): Promise&lt;string&gt; {
    return req.ips.length ? req.ips[0] : req.ip; // individualize IP extraction to meet your own needs
  }
}</code></pre>
<blockquote>
<p><a href="https://www.fastify.io/docs/latest/Reference/Request/">Fastify</a>에 <strong>Hint</strong>, <code>request.ips</code>은 가장 가까운 주소에서 주문됩니다. 첫 번째 항목은 프록시의 주소이며,이 가드는 프록시 뒤에 모든 클라이언트를 계산합니다. <code>request.ip</code>를 사용하는 기본 추적기를 유지하십시오. <a href="https://expressjs.com/en/api.html#req.ips">Express</a> 및 Fastify에 대한 요청 객체 API를 참조하십시오.</p>
</blockquote>
<h2 id="websockets">WebSockets</h2>
<p>이 모듈은 WebSockets와 함께 작동하지만 <code>ThrottlerGuard</code> 클래스를 확장하고 <code>handleRequest()</code> 메소드를 overriding해야 합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class WsThrottlerGuard extends ThrottlerGuard {
  async handleRequest(requestProps: ThrottlerRequest): Promise&lt;boolean&gt; {
    const { context, limit, ttl, throttler, blockDuration, generateKey } =
      requestProps;

    const client = context.switchToWs().getClient();
    const tracker = client._socket.remoteAddress;
    const key = generateKey(context, tracker, throttler.name);
    const { totalHits, timeToExpire, isBlocked, timeToBlockExpire } =
      await this.storageService.increment(
        key,
        ttl,
        limit,
        blockDuration,
        throttler.name,
      );

    // Throw an error when the user reached their limit.
    if (isBlocked) {
      await this.throwThrottlingException(context, {
        limit,
        ttl,
        key,
        tracker,
        totalHits,
        timeToExpire,
        isBlocked,
        timeToBlockExpire,
      });
    }

    return true;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 위의 예는 <code>client._socket</code>에서 클라이언트 주소를 읽습니다. <code>@nestjs/platform-ws</code> 패키지와 함께 작동합니다. <code>@nestjs/platform-socket.io</code>를 사용한다면 <code>client._socket</code>을 <code>client.conn</code>로 교체하십시오.</p>
</blockquote>
<p>WebSockets에서 일할 때 다음을 지키십시오:</p>
<ul>
<li><code>APP_GUARD</code> 또는 <code>app.useGlobalGuards()</code>로 이 가드를 등록하지 마십시오. 글로벌 가드는 HTTP 경로를 실행하고, 이 가드는 WebSocket 컨텍스트만 처리합니다.</li>
<li>한계가 도달되면 Nest는 <code>exception</code> 이벤트를 방출하므로 청취자가 준비되도록합니다.</li>
</ul>
<blockquote>
<p>여러 개의 스로틀러 정의를 구성 할 때, <code>handleRequest()</code>은 각 스로틀러 세트에 대해 한 번 실행합니다. 저장 키를 생성 할 때 <code>ThrottlerRequest</code>에서 <code>throttler.name</code>를 통과하고 <code>storageService.increment()</code>를 호출 할 때, 위와 같이, throttler는 자신의 한계를 추적합니다. <a href="#/security/rate-limiting#multiple-throttler-definitions">↗ multiple throttler definitions</a></p>
</blockquote>
<h2 id="graphql">GraphQL</h2>
<p><code>ThrottlerGuard</code>은 GraphQL 요청으로도 작동합니다. 다시, 가드를 확장하지만, 이번에는 <code>getRequestResponse()</code> 방법을 무시합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlThrottlerGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    const gqlCtx = GqlExecutionContext.create(context);
    const ctx = gqlCtx.getContext();
    return { req: ctx.req, res: ctx.res };
  }
}</code></pre>
<p>가드는 GraphQL <code>context</code>에서 <code>req</code> 및 <code>res</code>를 읽습니다. 따라서 <code>context</code> 옵션은 <a href="#/graphql/quick-start#accessing-the-request-and-response-objects">요청 및 응답 객체에 액세스</a>하여 두 가지를 두어야합니다. Fastify로, 옵션은 요청과 대답을받습니다 : <code>context: (request, reply) =&gt; ({ req: request, res: reply })</code>. <code>res</code>가 없다면, 모든 요청은 <code>Cannot read properties of undefined (reading 'header')</code>로 실패합니다. <code>setHeaders</code>는 <code>false</code>입니다.</p>
<p>구독에는 HTTP 요청 및 응답이 없습니다. 따라서 가드가 동일한 방식으로 실패합니다. 제한 속도에서 벗어나려면 <code>shouldSkip()</code> 방법을 무시하십시오.</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlThrottlerGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    const gqlCtx = GqlExecutionContext.create(context);
    const ctx = gqlCtx.getContext();
    return { req: ctx.req, res: ctx.res };
  }

  protected async shouldSkip(context: ExecutionContext): Promise&lt;boolean&gt; {
    const info = GqlExecutionContext.create(context).getInfo();
    return info?.operation.operation === 'subscription';
  }
}</code></pre>
<p>대신 각 구독 해설자에 <code>@SkipThrottle()</code>을 넣을 수도 있습니다. <code>default</code> 스로틀러를 건너 뛰기 때문에 스로틀러 이름을 전달합니다. <code>@SkipThrottle({ short: true, long: true })</code>. <a href="#/security/rate-limiting#multiple-throttler-definitions">↗ named throttlers</a></p>
<h2 id="configuration">설정</h2>
<p>다음 옵션은 <code>ThrottlerModule</code>에 전달된 배열의 각 객체에 유효합니다.</p>
<table>
<tr>
<td><code>name</code></td>
<td>throttler set이 사용중인 트랙에 내부적으로 사용되는 이름. <code>default</code>로 기본값은 전달되지 않는다. throttlers라는 이름을 들어, 이름은 또한 비율 제한 응답 헤더에 부과됩니다 (예 : <code>X-RateLimit-Remaining-long</code>)</td>
</tr>
<tr>
<td><code>ttl</code></td>
<td>각 요청이 저장되어있는 밀리 초 수</td>
</tr>
<tr>
<td><code>limit</code></td>
<td>TTL 내의 최대 요청 수</td>
</tr>
<tr>
<td><code>blockDuration</code></td>
<td>한 번 제한이 도달되면 요청이 차단되는 milliseconds 수. <code>ttl</code> 값에 기본값</td>
</tr>
<tr>
<td><code>ignoreUserAgents</code></td>
<td>throttling 요청시 user Agent와 일치하는 정규식 표현의 배열</td>
</tr>
<tr>
<td><code>skipIf</code></td>
<td><code>ExecutionContext</code>을 가지고 <code>boolean</code>를 단락시키는 기능으로 throttler 논리를 짧 회로합니다. <code>@SkipThrottle()</code>처럼, 하지만 요청에 따라</td>
</tr>
<tr>
<td><code>getTracker</code></td>
<td>이 스로틀러 세트에 대한 기본 추적기 논리를 overrides하는 함수 (아래 표 참조)</td>
</tr>
<tr>
<td><code>generateKey</code></td>
<td>이 throttler 세트에 대한 기본 키 생성 논리를 overrides하는 함수 (아래 표 참조)</td>
</tr>
<tr>
<td><code>setHeaders</code></td>
<td>응답에 대한 속도 제한 헤더를 추가하는지 여부. <code>true</code>에 기본값</td>
</tr>
</table>
<p>사용자 정의 저장을 설정하거나 위의 옵션의 일부를 전 세계적으로 모든 스로틀러 세트에 적용하려면, 배열 대신 옵션 객체를 전달합니다. <code>throttlers</code> 속성에 throttler 세트를 정의하고 다음 테이블에 옵션을 사용합니다.</p>
<table>
<tr>
<td><code>storage</code></td>
<td>throttling의 트랙을 유지 하는 사용자 지정 <a href="#/security/rate-limiting#storages">스토리지</a> 서비스. 저장 참조</td>
</tr>
<tr>
<td><code>ignoreUserAgents</code></td>
<td>throttling 요청시 user Agent와 일치하는 정규식 표현의 배열</td>
</tr>
<tr>
<td><code>skipIf</code></td>
<td><code>ExecutionContext</code>을 가지고 <code>boolean</code>를 단락시키는 기능으로 throttler 논리를 짧 회로합니다. <code>@SkipThrottle()</code>처럼, 하지만 요청에 따라</td>
</tr>
<tr>
<td><code>throttlers</code></td>
<td>throttler 세트의 배열은, 테이블을 위에 사용하여 정의했습니다</td>
</tr>
<tr>
<td><code>errorMessage</code></td>
<td><code>string</code>, 또는 <code>ExecutionContext</code> 및 <code>ThrottlerLimitDetail</code>를 가지고 걸리는 함수는 <code>string</code>을 돌려서 기본 스로틀러 오류 메시지가 넘겨집니다.</td>
</tr>
<tr>
<td><code>getTracker</code></td>
<td>요청과 <code>ExecutionContext</code>을 가지고 있는 함수는 <code>string</code>(또는 <code>Promise</code>)를 반환하며 <code>getTracker()</code> 메소드의 기본 논리를 overriding합니다.</td>
</tr>
<tr>
<td><code>generateKey</code></td>
<td><code>ExecutionContext</code>, 트래커 <code>string</code> 및 <code>string</code>로 throttler 이름을 걸리는 함수이며, <code>string</code>는 속도 제한 값의 저장 키로 사용됩니다. <code>generateKey()</code> 방법의 기본 논리를 무시합니다.</td>
</tr>
<tr>
<td><code>setHeaders</code></td>
<td>응답에 대한 속도 제한 헤더를 추가하는지 여부. <code>true</code>에 기본값</td>
</tr>
<tr>
<td><code>ipv6SubnetPrefix</code></td>
<td>단일 추적기로 IPv6 주소로 그룹에 사용되는 접두사 길이를 설정할 수 있으므로 클라이언트는 하위넷의 주소를 통해 회전하여 제한을 evade 할 수 없습니다. 내장 추적기에만 적용 (Custom <code>getTracker</code>). <code>64</code>에 기본값</td>
</tr>
</table>
<h2 id="async-configuration">Async Configuration</h2>
<p>비동기적으로 설정된 레이트를 로드할 수 있습니다. <code>forRootAsync()</code> 메소드를 사용하여 의존성 주입 및 <code>async</code> 메소드를 지원합니다.</p>
<p>1개의 접근은 공장 기능을 이용하는 것입니다:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =&gt; [
        {
          ttl: config.get('THROTTLE_TTL'),
          limit: config.get('THROTTLE_LIMIT'),
        },
      ],
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>useClass</code> 구문도 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useClass: ThrottlerConfigService,
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>ThrottlerConfigService</code>이 <code>ThrottlerOptionsFactory</code> 인터페이스를 구현하는 데 긴 작업입니다.</p>
<h2 id="storages">스토리지</h2>
<p>내장된 저장은 TTL가 통과될 때까지 요청을 추적하는 in-memory 캐시입니다. 스로틀러모듈의 저장 옵션에 자신의 저장을 전달할 수 있습니다. 클래스가 <code>ThrottlerStorage</code> 인터페이스를 구현하는 것과 같이 스로틀러 모듈의 저장 옵션에.</p>
<p>분산된 서버의 경우 <a href="https://github.com/jmcdo29/nest-lab/tree/main/packages/throttler-storage-redis">Redis</a>의 지역 저장소 프로바이더를 사용하여 하나의 진실을 가지고 사용할 수 있습니다.</p>
<blockquote>
<p>주 <code>ThrottlerStorage</code>는 <code>@nestjs/throttler</code>에서 가져오기될 수 있습니다.</p>
</blockquote>
<h2 id="time-helpers">Time Helpers</h2>
<p><code>@nestjs/throttler</code>는 원시 밀리 초 값보다 더 읽기 쉬운 타이밍을 만드는 5 가지 돕기 기능을 내보내기합니다. <code>seconds</code>, <code>minutes</code>, <code>hours</code>, <code>days</code> 및 <code>weeks</code>. 각 밀리 초의 해당 번호를 반환합니다. 예를 들어 <code>seconds(5)</code>은 <code>5000</code>을 반환합니다.</p>
<h2 id="migration-guide">마이그레이션 가이드</h2>
<p>5 이상 버전으로 마이그레이션하면 배열의 옵션을 감싸는 것은 대부분의 애플리케이션에 충분합니다.</p>
<p>사용자 정의 저장을 사용한다면, <code>ttl</code>과 <code>limit</code>를 배열에 감싸고 옵션 객체의 <code>throttlers</code> 속성에 할당하십시오.</p>
<p><code>@SkipThrottle()</code> 데코레이터는 이제 문자열 키 (throttler name)과 boolean 값을 가진 옵션 객체를 가지고 <code>{ default: true }</code>에 기본적으로.</p>
<p><code>@Throttle()</code> 데코레이터는 이제 문자열 키와 객체를 가지고, 스로틀러 세트의 이름 (가인, <code>'default'</code> 이름을 설정하지 않는 경우), <code>limit</code> 및 <code>ttl</code> 키와 객체의 값.</p>
<blockquote>
<p>경고 <code>ttl</code>은 밀리 초에 있습니다. <code>seconds</code>에서 <code>ttl</code>을 읽을 수 있도록 <code>seconds</code> 헬퍼를 1000으로 곱합니다.</p>
</blockquote>
<p>자세한 내용은 5.0 변경 로그 입력을 참조하십시오. <a href="https://github.com/nestjs/throttler/blob/master/CHANGELOG.md#501">↗ 5.0 changelog entry</a></p>
`,
  en: `<p>A common technique to protect applications from brute-force attacks is <strong>rate limiting</strong>. To get started, install the <code>@nestjs/throttler</code> package.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/throttler</code></pre>
<p>Once the installation is complete, configure the <code>ThrottlerModule</code> like any other Nest package, with the <code>forRoot()</code> or <code>forRootAsync()</code> method.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
        },
      ],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>This sets the global options for the guarded routes of your application: <code>ttl</code>, the time to live in milliseconds, and <code>limit</code>, the maximum number of requests within the <code>ttl</code>.</p>
<p>Once the module has been imported, choose how to bind the <code>ThrottlerGuard</code>. Any kind of binding described in the <a href="#/guards#binding-guards">guards</a> chapter works. For example, to bind the guard globally, add this provider to any module:</p>
<pre data-lang="typescript"><code>{
  provide: APP_GUARD,
  useClass: ThrottlerGuard
}</code></pre>
<h2 id="multiple-throttler-definitions">Multiple Throttler Definitions</h2>
<p>Sometimes you want multiple throttling definitions, such as no more than 3 calls per second, 20 calls per 10 seconds, and 100 calls per minute. To do so, define them in the array with named options. You can reference these names later in the <code>@SkipThrottle()</code> and <code>@Throttle()</code> decorators to change the options per route or controller.</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000,
        limit: 3,
      },
      {
        name: 'medium',
        ttl: 10000,
        limit: 20
      },
      {
        name: 'long',
        ttl: 60000,
        limit: 100
      }
    ]),
  ],
})
export class AppModule {}</code></pre>
<h2 id="customization">Customization</h2>
<p>You may want to bind the guard to a controller or globally, but disable rate limiting for one or more endpoints. For that, use the <code>@SkipThrottle()</code> decorator to disable the throttler for an entire class or a single route. The <code>@SkipThrottle()</code> decorator also accepts an object with string keys (throttler names) and boolean values. This is useful when you want to exclude <em>most</em> of a controller, but not every route, and to configure skipping per throttler set if you have more than one. If you don't pass an object, the default is <code>{ default: true }</code>.</p>
<pre data-lang="typescript"><code>@SkipThrottle()
@Controller('users')
export class UsersController {}</code></pre>
<p>The <code>@SkipThrottle()</code> decorator can skip a route or a class, or negate the skipping of a route within a skipped class.</p>
<pre data-lang="typescript"><code>@SkipThrottle()
@Controller('users')
export class UsersController {
  // Rate limiting is applied to this route.
  @SkipThrottle({ default: false })
  dontSkip() {
    return 'List users work with Rate limiting.';
  }
  // This route will skip rate limiting.
  doSkip() {
    return 'List users work without Rate limiting.';
  }
}</code></pre>
<p>The <code>@Throttle()</code> decorator overrides the <code>limit</code> and <code>ttl</code> set in the root module, to give tighter or looser security options. You can apply it to a class or a method. Since version 5, the decorator takes an object whose keys are throttler set names and whose values are objects with <code>limit</code> and <code>ttl</code> keys (and, optionally, <code>blockDuration</code>), similar to the options passed to the root module. If you didn't set a name in the root options, use the key <code>default</code>:</p>
<pre data-lang="typescript"><code>// Override default configuration for Rate limiting and duration.
@Throttle({ default: { limit: 3, ttl: 60000 } })
@Get()
findAll() {
  return "List users works with custom rate limiting.";
}</code></pre>
<h2 id="proxies">Proxies</h2>
<p>If your application runs behind a proxy server, configure the HTTP adapter to trust the proxy. See the <code>trust proxy</code> options of <a href="http://expressjs.com/en/guide/behind-proxies.html">Express</a>, <a href="https://www.fastify.io/docs/latest/Reference/Server/#trustproxy">Fastify</a>, and the <a href="#/http/performance#node-adapter-options">Node adapter</a>.</p>
<p>The following example enables <code>trust proxy</code> for the Express adapter:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create&lt;NestExpressApplication&gt;(AppModule);
  app.set('trust proxy', 'loopback'); // Trust requests from the loopback address
  await app.listen(3000);
}

await bootstrap();</code></pre>
<pre data-lang='javascript title="main.js"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.set('trust proxy', 'loopback'); // Trust requests from the loopback address
  await app.listen(3000);
}

await bootstrap();</code></pre>
<p>For the Fastify adapter, pass the <code>trustProxy</code> option instead:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new FastifyAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<blockquote>
<p><strong>Warning</strong> In Fastify v5.12.1 and later, which <code>@nestjs/platform-fastify</code> v12 installs, a number passed as <code>trustProxy</code> (a hop count such as <code>1</code>) makes Fastify trust no proxy at all. <code>request.ip</code> is then the proxy's address, and the throttler counts every client behind the proxy as one. Pass the address or range of your proxy instead, as in the example above.</p>
</blockquote>
<p>For the Node adapter, pass its <code>trustProxy</code> option, which takes the same values as Fastify's (a number trusts no proxy there either):</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create&lt;NestNodeApplication&gt;(
  AppModule,
  new NodeAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<pre data-lang='javascript title="main.js"'><code>const app = await NestFactory.create(
  AppModule,
  new NodeAdapter({ trustProxy: 'loopback' }), // Trust requests from the loopback address
);</code></pre>
<p>Enabling <code>trust proxy</code> lets you retrieve the original IP address from the <code>X-Forwarded-For</code> header. You can also override the <code>getTracker()</code> method to extract the IP address from this header instead of relying on <code>req.ip</code>. The following example is for Express and the Node adapter, which order <code>req.ips</code> the same way:</p>
<pre data-lang='typescript title="throttler-behind-proxy.guard.ts"'><code>import { ThrottlerGuard } from '@nestjs/throttler';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ThrottlerBehindProxyGuard extends ThrottlerGuard {
  protected async getTracker(req: Record&lt;string, any&gt;): Promise&lt;string&gt; {
    return req.ips.length ? req.ips[0] : req.ip; // individualize IP extraction to meet your own needs
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> On Fastify, <code>request.ips</code> is ordered from the closest address to the furthest, so its first entry is the proxy's address, and this guard would count every client behind the proxy as one. Keep the default tracker there, which uses <code>request.ip</code>. See the request object API for <a href="https://expressjs.com/en/api.html#req.ips">Express</a> and <a href="https://www.fastify.io/docs/latest/Reference/Request/">Fastify</a>.</p>
</blockquote>
<h2 id="websockets">WebSockets</h2>
<p>This module works with WebSockets, but it requires extending the <code>ThrottlerGuard</code> class and overriding its <code>handleRequest()</code> method, as follows:</p>
<pre data-lang="typescript"><code>@Injectable()
export class WsThrottlerGuard extends ThrottlerGuard {
  async handleRequest(requestProps: ThrottlerRequest): Promise&lt;boolean&gt; {
    const { context, limit, ttl, throttler, blockDuration, generateKey } =
      requestProps;

    const client = context.switchToWs().getClient();
    const tracker = client._socket.remoteAddress;
    const key = generateKey(context, tracker, throttler.name);
    const { totalHits, timeToExpire, isBlocked, timeToBlockExpire } =
      await this.storageService.increment(
        key,
        ttl,
        limit,
        blockDuration,
        throttler.name,
      );

    // Throw an error when the user reached their limit.
    if (isBlocked) {
      await this.throwThrottlingException(context, {
        limit,
        ttl,
        key,
        tracker,
        totalHits,
        timeToExpire,
        isBlocked,
        timeToBlockExpire,
      });
    }

    return true;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The example above reads the client address from <code>client._socket</code>, which works with the <code>@nestjs/platform-ws</code> package. If you use <code>@nestjs/platform-socket.io</code>, replace <code>client._socket</code> with <code>client.conn</code>.</p>
</blockquote>
<p>Keep the following in mind when working with WebSockets:</p>
<ul>
<li>Don't register this guard with <code>APP_GUARD</code> or <code>app.useGlobalGuards()</code>. Global guards also run for HTTP routes, and this guard handles only WebSocket contexts.</li>
<li>When a limit is reached, Nest emits an <code>exception</code> event, so make sure a listener is ready for it.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> When you configure <a href="#/security/rate-limiting#multiple-throttler-definitions">multiple throttler definitions</a>, <code>handleRequest()</code> runs once for each throttler set. Pass <code>throttler.name</code> from the <code>ThrottlerRequest</code> when generating the storage key and when calling <code>storageService.increment()</code>, as shown above, so that each named throttler tracks its own limit.</p>
</blockquote>
<h2 id="graphql">GraphQL</h2>
<p>The <code>ThrottlerGuard</code> also works with GraphQL requests. Again, extend the guard, but this time override the <code>getRequestResponse()</code> method:</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlThrottlerGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    const gqlCtx = GqlExecutionContext.create(context);
    const ctx = gqlCtx.getContext();
    return { req: ctx.req, res: ctx.res };
  }
}</code></pre>
<p>The guard reads <code>req</code> and <code>res</code> from the GraphQL context, so the <code>context</code> option must put both there, as shown in <a href="#/graphql/quick-start#accessing-the-request-and-response-objects">Accessing the request and response objects</a>. With Fastify, the option receives the request and the reply: <code>context: (request, reply) =&gt; ({ req: request, res: reply })</code>. Without <code>res</code>, every request fails with <code>Cannot read properties of undefined (reading 'header')</code>, unless <code>setHeaders</code> is <code>false</code>.</p>
<p>Subscriptions have no HTTP request and response, so the guard fails on them the same way. To leave them out of rate limiting, also override the <code>shouldSkip()</code> method:</p>
<pre data-lang="typescript"><code>@Injectable()
export class GqlThrottlerGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    const gqlCtx = GqlExecutionContext.create(context);
    const ctx = gqlCtx.getContext();
    return { req: ctx.req, res: ctx.res };
  }

  protected async shouldSkip(context: ExecutionContext): Promise&lt;boolean&gt; {
    const info = GqlExecutionContext.create(context).getInfo();
    return info?.operation.operation === 'subscription';
  }
}</code></pre>
<p>You can also put <code>@SkipThrottle()</code> on each subscription resolver instead. It skips the <code>default</code> throttler, so with <a href="#/security/rate-limiting#multiple-throttler-definitions">named throttlers</a>, pass their names: <code>@SkipThrottle({ short: true, long: true })</code>.</p>
<h2 id="configuration">Configuration</h2>
<p>The following options are valid for each object in the array passed to the <code>ThrottlerModule</code>:</p>
<table>
<tr>
<td><code>name</code></td>
<td>the name used internally to track which throttler set is in use. Defaults to <code>default</code> if not passed. For named throttlers, the name is also appended to the rate limit response headers (e.g., <code>X-RateLimit-Remaining-long</code>)</td>
</tr>
<tr>
<td><code>ttl</code></td>
<td>the number of milliseconds that each request is kept in storage</td>
</tr>
<tr>
<td><code>limit</code></td>
<td>the maximum number of requests within the TTL</td>
</tr>
<tr>
<td><code>blockDuration</code></td>
<td>the number of milliseconds for which requests are blocked once the limit is reached. Defaults to the <code>ttl</code> value</td>
</tr>
<tr>
<td><code>ignoreUserAgents</code></td>
<td>an array of regular expressions matching user agents to ignore when throttling requests</td>
</tr>
<tr>
<td><code>skipIf</code></td>
<td>a function that takes the <code>ExecutionContext</code> and returns a <code>boolean</code> to short-circuit the throttler logic. Like <code>@SkipThrottle()</code>, but based on the request</td>
</tr>
<tr>
<td><code>getTracker</code></td>
<td>a function that overrides the default tracker logic for this throttler set (see the table below)</td>
</tr>
<tr>
<td><code>generateKey</code></td>
<td>a function that overrides the default key generation logic for this throttler set (see the table below)</td>
</tr>
<tr>
<td><code>setHeaders</code></td>
<td>whether to add the rate limit headers to the response. Defaults to <code>true</code></td>
</tr>
</table>
<p>To set up a custom storage, or to apply some of the above options globally to every throttler set, pass an options object instead of an array. Define the throttler sets in its <code>throttlers</code> property, and use the options in the following table:</p>
<table>
<tr>
<td><code>storage</code></td>
<td>a custom storage service that keeps track of the throttling. See <a href="#/security/rate-limiting#storages">Storages</a></td>
</tr>
<tr>
<td><code>ignoreUserAgents</code></td>
<td>an array of regular expressions matching user agents to ignore when throttling requests</td>
</tr>
<tr>
<td><code>skipIf</code></td>
<td>a function that takes the <code>ExecutionContext</code> and returns a <code>boolean</code> to short-circuit the throttler logic. Like <code>@SkipThrottle()</code>, but based on the request</td>
</tr>
<tr>
<td><code>throttlers</code></td>
<td>an array of throttler sets, defined using the table above</td>
</tr>
<tr>
<td><code>errorMessage</code></td>
<td>a <code>string</code>, or a function that takes the <code>ExecutionContext</code> and the <code>ThrottlerLimitDetail</code> and returns a <code>string</code>, which overrides the default throttler error message</td>
</tr>
<tr>
<td><code>getTracker</code></td>
<td>a function that takes the request and the <code>ExecutionContext</code> and returns a <code>string</code> (or a <code>Promise</code> of one), overriding the default logic of the <code>getTracker()</code> method</td>
</tr>
<tr>
<td><code>generateKey</code></td>
<td>a function that takes the <code>ExecutionContext</code>, the tracker <code>string</code>, and the throttler name as a <code>string</code>, and returns the <code>string</code> used as the storage key for the rate limit value. This overrides the default logic of the <code>generateKey()</code> method</td>
</tr>
<tr>
<td><code>setHeaders</code></td>
<td>whether to add the rate limit headers to the response. Defaults to <code>true</code></td>
</tr>
<tr>
<td><code>ipv6SubnetPrefix</code></td>
<td>the prefix length used to group IPv6 addresses into a single tracker, so that a client cannot evade the limit by rotating through the addresses of its subnet. Applies only to the built-in tracker (not to a custom <code>getTracker</code>). Defaults to <code>64</code></td>
</tr>
</table>
<h2 id="async-configuration">Async Configuration</h2>
<p>You may want to load your rate limiting configuration asynchronously. Use the <code>forRootAsync()</code> method, which supports dependency injection and <code>async</code> methods.</p>
<p>One approach is to use a factory function:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =&gt; [
        {
          ttl: config.get('THROTTLE_TTL'),
          limit: config.get('THROTTLE_LIMIT'),
        },
      ],
    }),
  ],
})
export class AppModule {}</code></pre>
<p>You can also use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useClass: ThrottlerConfigService,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>This works as long as <code>ThrottlerConfigService</code> implements the <code>ThrottlerOptionsFactory</code> interface.</p>
<h2 id="storages">Storages</h2>
<p>The built-in storage is an in-memory cache that keeps track of requests until their TTL has passed. You can pass your own storage to the <code>storage</code> option of the <code>ThrottlerModule</code>, as long as the class implements the <code>ThrottlerStorage</code> interface.</p>
<p>For distributed servers, you can use the community storage provider for <a href="https://github.com/jmcdo29/nest-lab/tree/main/packages/throttler-storage-redis">Redis</a> to have a single source of truth.</p>
<blockquote>
<p><strong>Note</strong> <code>ThrottlerStorage</code> can be imported from <code>@nestjs/throttler</code>.</p>
</blockquote>
<h2 id="time-helpers">Time Helpers</h2>
<p><code>@nestjs/throttler</code> exports five helper functions that make timings more readable than raw millisecond values: <code>seconds</code>, <code>minutes</code>, <code>hours</code>, <code>days</code>, and <code>weeks</code>. Each returns the equivalent number of milliseconds. For example, <code>seconds(5)</code> returns <code>5000</code>.</p>
<h2 id="migration-guide">Migration Guide</h2>
<p>When migrating to version 5 or later, wrapping your options in an array is enough for most applications.</p>
<p>If you use a custom storage, wrap your <code>ttl</code> and <code>limit</code> in an array and assign it to the <code>throttlers</code> property of the options object.</p>
<p>The <code>@SkipThrottle()</code> decorator now takes an optional object with string keys (the throttler names) and boolean values, which defaults to <code>{ default: true }</code>.</p>
<p>The <code>@Throttle()</code> decorator now takes an object with string keys, the names of the throttler sets (again, <code>'default'</code> if no name is set), and values that are objects with <code>limit</code> and <code>ttl</code> keys.</p>
<blockquote>
<p><strong>Warning</strong> The <code>ttl</code> is now in <strong>milliseconds</strong>. To keep your <code>ttl</code> in seconds for readability, use the <code>seconds</code> helper from this package, which multiplies the value by 1000.</p>
</blockquote>
<p>For more information, see the <a href="https://github.com/nestjs/throttler/blob/master/CHANGELOG.md#501">5.0 changelog entry</a>.</p>
`
})
