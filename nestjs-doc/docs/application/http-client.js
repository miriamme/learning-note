registerDocument("/application/http-client", {
  ko: `<p>대부분의 애플리케이션은 HTTP에 다른 서비스를 호출. <code>@nestjs/http-client</code> 패키지는 Node.js로 발송하는 <code>fetch</code> API에 내장된 클라이언트를 제공합니다. <code>fetch</code>가 나타낸 것을 추가합니다. 기본 URL, 기본 헤더, JSON body, path 및 쿼리 매개 변수, typed responses, timeouts, retries, interceptors 및 client라는 이름을 붙입니다. Nest 모듈로 구성하고 다른 프로바이더와 같이 주입합니다.</p>
<p>패키지는 <code>@nestjs/common</code>과 <code>@nestjs/core</code> 외에는 의존하지 않습니다. 모든 방법은 Promise를 반환하므로 <code>await</code> 요청 및 <code>try</code> / <code>catch</code>로 실패를 처리하십시오. Observables를 선호한다면 RxJS와 함께 작업하십시오. <a href="#/application/http-client#working-with-rxjs">↗ Working with RxJS</a></p>
<blockquote>
<p><strong>Hint</strong> 이 패키지는 <code>@nestjs/axios</code>에서 Axios 기반 <code>HttpModule</code>을 대체합니다. 이 장은 설명하는 데 사용됩니다. <code>@nestjs/axios</code>는 사용할 수 있습니다. <code>@nestjs/axios</code>에서 스위치로 마이그레이션하십시오. <a href="#/application/http-client#migrating-from-nestjsaxios">↗ Migrating from @nestjs/axios</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>시작하려면 패키지를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/http-client</code></pre>
<h2 id="getting-started">시작하기</h2>
<p><code>HttpClientModule</code>을 모듈로 가져 오기 요청을 만들고 <code>register()</code> 메소드를 클라이언트를 등록하십시오.</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { HttpClientModule } from '@nestjs/http-client';
import { CatsService } from './cats.service.js';

@Module({
  imports: [
    HttpClientModule.register({
      baseUrl: 'https://api.example.com/v1',
      timeout: '5s',
    }),
  ],
  providers: [CatsService],
})
export class CatsModule {}</code></pre>
<p>그런 다음 <code>HttpClient</code> 클래스를 주입하십시오.</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { HttpClient } from '@nestjs/http-client';
import type { Cat } from './interfaces/cat.interface.js';

@Injectable()
export class CatsService {
  constructor(private readonly http: HttpClient) {}

  async findAll(): Promise&lt;Cat[]&gt; {
    const { data } = await this.http.get&lt;Cat[]&gt;('/cats');
    return data;
  }
}</code></pre>
<p>요청은 <code>https://api.example.com/v1/cats</code>로 이동합니다. 상대 URL은 <code>baseUrl</code>에 정확히 하나 <code>/</code> 사이, 그래서 <code>/v1</code> 접두사는 유지 (새로운 URL ('<code>/</code>cats', base), 그것을 드롭 할). <code>baseUrl</code>없이 클라이언트는 절대 URL을 요구합니다.</p>
<p>다른 <code>register()</code> 방법처럼, 각 호출은 모듈에 대한 클라이언트를 만듭니다. 클라이언트가 모든 모듈에서 주입 할 수 있도록 <code>isGlobal: true</code>를 설정합니다.</p>
<h2 id="named-clients">Named 클라이언트</h2>
<p>애플리케이션은 일반적으로 몇 업스트림 서비스, 자체 기본 URL, 자격 증명, 및 타임 아웃과 각각에 대해 이야기합니다. 각 클라이언트에게 <code>name</code>을 제공하십시오.</p>
<pre data-lang='typescript title="repos.module.ts"'><code>@Module({
  imports: [
    HttpClientModule.register({
      name: 'github',
      baseUrl: 'https://api.github.com',
      headers: { accept: 'application/vnd.github+json' },
    }),
  ],
  providers: [ReposService],
})
export class ReposModule {}</code></pre>
<p>그리고 <code>@InjectHttpClient()</code> 장식새김으로 주입하십시오:</p>
<pre data-lang='typescript title="repos.service.ts"'><code>@Injectable()
export class ReposService {
  constructor(@InjectHttpClient('github') private readonly github: HttpClient) {}
}</code></pre>
<p>이름없이 등록된 클라이언트는 <code>HttpClient</code>로 주입된 기본 클라이언트입니다. <code>getHttpClientToken(name)</code> 함수는 테스트 및 사용자 정의 프로바이더에서 유용하다 클라이언트의 주입 토큰을 반환합니다.</p>
<h2 id="application-wide-defaults">Application-wide 기본값</h2>
<p><code>user-agent</code> 헤더, 타임아웃, 리트리 정책, 또는 로깅 인터셉터와 같은 모든 클라이언트 공유가 <code>HttpClientModule.forRoot()</code>로 이동합니다. root 모듈에서 한번 가져 오기. 항상 글로벌:</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    HttpClientModule.forRoot({
      headers: { 'user-agent': 'cats-service/1.0' },
      timeout: '10s',
    }),
    CatsModule,
    ReposModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code>은 클라이언트 자체를 등록하지 않으며 <code>baseUrl</code>를 사용하지 않습니다. 각 클라이언트의 기본 설정은 세 가지 예외로 승리합니다. 헤더는 합리화됩니다 (기본적으로 제거하려면 클라이언트에서 <code>null</code>에 헤더를 설정하십시오), 재량 설정은 필드에 의해 결합 된 필드이며, <code>forRoot()</code> 인터셉터는 클라이언트의 소유 전에 실행됩니다.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p>구성 장에서 <code>ConfigService</code>과 같은 다른 프로바이더로부터 클라이언트의 옵션을 구축하려면 <code>registerAsync()</code>를 사용하십시오. <a href="#/application/configuration#getting-started">↗ configuration</a></p>
<pre data-lang='typescript title="repos.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpClientModule, type Duration } from '@nestjs/http-client';
import { ReposService } from './repos.service.js';

@Module({
  imports: [
    HttpClientModule.registerAsync({
      name: 'github',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =&gt; ({
        baseUrl: config.getOrThrow&lt;string&gt;('GITHUB_API_URL'),
        headers: { authorization: \`Bearer \${config.getOrThrow&lt;string&gt;('GITHUB_TOKEN')}\` },
        timeout: config.get&lt;Duration&gt;('GITHUB_TIMEOUT', '5s'),
      }),
    }),
  ],
  providers: [ReposService],
})
export class ReposModule {}</code></pre>
<p>공장은 <code>async</code>일 수 있습니다. 그것은 같은 옵션을 등록 (), 유형 <code>HttpClientFactoryOptions</code>, 이름을 제외하고, <code>isGlobal</code>, 가져오기, 및 상호 수용인 클래스: Nest는 모듈을 구축해야, 공장 실행 전에, 그래서 그들은 <code>useFactory</code>에 다음 이동. 그 중 하나를 반환 하는 공장 시작에 애플리케이션을 중지.</p>
<p>공장 대신 <code>HttpClientOptionsFactory</code> 인터페이스를 구현하는 클래스를 통과 할 수 있습니다. 클라이언트의 모듈 내부에 즉시 나눌 수 있으며 <code>createHttpClientOptions()</code> 방법을 호출합니다.</p>
<pre data-lang='typescript title="github-client.config.ts"'><code>@Injectable()
export class GithubClientConfig implements HttpClientOptionsFactory {
  constructor(private readonly config: ConfigService) {}

  createHttpClientOptions(): HttpClientFactoryOptions {
    return { baseUrl: this.config.getOrThrow&lt;string&gt;('GITHUB_API_URL') };
  }
}</code></pre>
<pre data-lang="typescript"><code>HttpClientModule.registerAsync({
  name: 'github',
  imports: [ConfigModule],
  useClass: GithubClientConfig,
});</code></pre>
<p>이미 개인 사본을 만들 대신 존재하는 프로바이더를 재사용하려면 <code>useExisting: GithubClientConfig</code>을 <code>imports</code>로 내보내는 모듈과 함께 전달하십시오. <code>forRootAsync()</code>는 동일한 방법을 사용합니다. <code>useClass</code> 또는 <code>useExisting</code> 클래스는 <code>HttpClientModuleOptionsFactory</code>을 <code>createHttpClientModuleOptions()</code> 방식으로 구현합니다.</p>
<h2 id="making-requests">요청을 작성합니다.</h2>
<p>클라이언트는 각 HTTP 동사에 대한 <code>method</code>가 있습니다. <code>get()</code>, <code>post()</code>, <code>put()</code>, <code>patch()</code>, <code>delete()</code>, <code>head()</code> 및 <code>options()</code>. 각 하나는 URL과 옵션 객체를 가지고 있으며 <code>HttpResponse</code>에 해결합니다. <code>request()</code> <code>method</code>은 <code>method</code> 옵션으로 동사합니다.</p>
<pre data-lang='typescript title="repos.service.ts"'><code>@Injectable()
export class ReposService {
  constructor(@InjectHttpClient('github') private readonly github: HttpClient) {}

  async findAll(org: string): Promise&lt;Repo[]&gt; {
    const { data } = await this.github.get&lt;Repo[]&gt;('/orgs/:org/repos', {
      params: { org },
      query: { type: 'public', sort: 'updated', topic: ['nest', 'typescript'] },
    });
    return data;
  }

  async createIssue(owner: string, repo: string, issue: CreateIssueDto): Promise&lt;Issue&gt; {
    const { data } = await this.github.post&lt;Issue&gt;('/repos/:owner/:repo/issues', {
      params: { owner, repo },
      json: issue,
    });
    return data;
  }
}</code></pre>
<p>옵션 미러는 Nest 컨트롤러가 요청에서 읽는 것 :</p>
<ul>
<li><code>params</code>는 경로의 <code>:name</code> 세그먼트를 채우고, URI 인코딩<code>.</code> <code>params</code>이 omitted일 때, 값이 던져지지 않고 세그먼트를 일치하거나 다른 엔드포인트 (비어 있는 문자열, <code>.</code> 또는 <code>..</code>) <code>.</code>에 요청을 이동할 수 있는 값을 일치시키는 열쇠를 사용합니다<code>.</code></li>
<li><code>query</code>은 객체 또는 <code>URLSearchParams</code> 인스턴스이며, <code>query</code>에 이미 URL에 추가됩니다. 배열은 열쇠 (<code>topic=nest&amp;topic=typescript</code>)를 반복합니다, <code>Date</code> 가치는 ISO 끈이 되고, <code>null</code>와 <code>undefined</code> 가치는 건너집니다. 위의 첫 번째 요청은 <code>https://api.github.com/orgs/nestjs/repos?type=public&amp;sort=updated&amp;topic=nest&amp;topic=typescript</code>로 이동합니다.</li>
<li><code>json</code>은 <code>JSON.stringify()</code>로 일련되고, <code>content-type: application/json</code> 헤더를 설정하면 됩니다.</li>
<li><code>body</code>은 <code>fetch</code>로 전달됩니다. 문자열, <code>Buffer</code>, <code>FormData</code>, <code>URLSearchParams</code>, <code>Blob</code>, 웹 또는 Node.js 스트림 또는 동기화가 가능합니다. <code>json</code> 또는 <code>body</code>을 모두 통과하십시오. <code>GET</code> 또는 <code>HEAD</code> 요청은 <code>body</code>가 전송되기 전에 던졌습니다.</li>
<li><code>headers</code>은 클라이언트의 <code>headers</code>에 병합됩니다. <code>null</code> 값은 헤더를 제거합니다.</li>
<li><code>timeout</code>, <code>retry</code>, <code>signal</code>, <code>throwOnHttpError</code>, <code>redirect</code> 및 <code>dispatcher</code>는 클라이언트의 설정을 하나의 요청에 대한 과도하고 아래 커버됩니다.</li>
<li><code>context</code>은 <a href="#/application/http-client#interceptors">인터셉터</a>가 읽을 수있는 무료 유형 객체입니다.</li>
</ul>
<p><code>Repo[]</code>과 같은 유형의 인수는 <code>data</code>를 설명합니다. 실행 시간에 아무런 체크도, 그래서 APIs에서 응답을 유효하게 제어하지 않습니다. <code>responseType</code> 옵션은 신체가 읽는 방법을 제어합니다.</p>
<table>
<thead>
<tr>
<th><code>responseType</code></th>
<th><code>data</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>'auto'</code> (기본값)</td>
<td><code>content-type</code>이 JSON(<code>+json</code> 타입 포함)인 경우, JSON을 파싱합니다. <code>undefined</code> 몸이 빈 경우, <code>204</code> 및 <code>205</code> 응답 및 <code>HEAD</code> 요청에 대한. <code>304</code> 응답은 기본적으로, 어떤 non-2xx 처럼 던집니다; <code>throwOnHttpError: false</code>, 그것의 <code>data</code>는 <code>undefined</code>입니다.</td>
</tr>
<tr>
<td><code>'json'</code></td>
<td>JSON을 파싱, 내용 유형이 모두.</td>
</tr>
<tr>
<td><code>'text'</code></td>
<td>문자열.</td>
</tr>
<tr>
<td><code>'arrayBuffer'</code></td>
<td><code>ArrayBuffer</code>. 를</td>
</tr>
<tr>
<td><code>'stream'</code></td>
<td>Node.js <code>Readable</code>. 스트리밍 응답을 참조하십시오. <a href="#/application/http-client#streaming-responses">↗ 응답 스트리밍</a></td>
</tr>
<tr>
<td><code>'response'</code></td>
<td>웹 <code>Response</code>, 몸 읽지 않은.</td>
</tr>
</tbody></table>
<p><code>data</code>의 유형은 <code>responseType</code>를 따르므로 <code>responseType: 'text'</code>는 <code>HttpResponse&lt;string&gt;</code>에 해결합니다. 몸이 유효하지 않은 성공적인 응답은 JSON이지만, <code>HttpParseError</code>로 거부되었습니다. 응답 객체는 다음과 같은 모양을 가지고 있습니다.</p>
<pre data-lang="typescript"><code>interface HttpResponse&lt;T&gt; {
  status: number;
  statusText: string;
  ok: boolean;
  headers: Headers; // a web Headers object: headers.get('etag')
  data: T;
  url: string; // the final URL, after redirects
  request: HttpRequest; // the request that was sent, after interceptors ran
}</code></pre>
<h2 id="timeouts-and-cancellation">Timeouts 및 취소</h2>
<p><code>fetch</code>은 <code>timeout</code>가 자체가 없으며, 5분의 undici의 제한으로 Node.js 내부의 HTTP 클라이언트가 없습니다. 각 클라이언트에서 <code>timeout</code>를 설정, 밀리 초 또는 <code>'500ms'</code>, <code>'5s'</code>, 또는 <code>'2m'</code>와 같은 지속 문자열로. 잘못된 값은 시작시에 실패하며, 옵션 이름을 붙인 오류가 있습니다. <code>0</code>는 <code>timeout</code>가 아닌 기본 값입니다.</p>
<p>타임아웃은 각 시도에 적용되며, 전체 통화에 적용되지 않습니다. 그것은 시도의 상호 작용기를 커버하고 응답 몸을 읽습니다. <code>responseType: 'stream'</code> 및 <code>'response'</code>의 경우, 헤더가 도착하면 긴 다운로드가 차단되지 않습니다. 이때, 시도는 <code>HttpTimeoutError</code>로 실패하고, 요청은 다른 일시적인 실패 후와 같은 재향 군인입니다. <a href="#/application/http-client#retries">↗ transient failure</a></p>
<p>요청을 취소하려면 <code>AbortSignal</code> 옵션을 <code>signal</code>로 전달하십시오. 그것은 운동과 결합됩니다. <code>signal</code>의 <code>reason</code>로 취소된 요청은 <code>fetch</code>가 동작하며, 두 시도 사이의 기다리는 동안 절대로 재조정되지 않습니다.</p>
<p>retries의 때문에, 통화는 <code>attempts × timeout</code>까지 걸릴 수 있으며, 시도 사이의 대기. 전체 통화에 한도를 넣어, 신호로 마감을 통과 :</p>
<pre data-lang="typescript"><code>const { data } = await this.github.get&lt;Repo&gt;('/repos/:owner/:repo', {
  params: { owner, repo },
  signal: AbortSignal.timeout(10_000),
});</code></pre>
<p>기한은 <code>TimeoutError</code>라는 <code>DOMException</code>과 함께합니다. <code>toHttpException()</code>는 <code>HttpTimeoutError</code>와 같은 <code>504 Gateway Timeout</code>에 맵을 맵니다. 다른 신호와 결합하려면 AbortSignal.any (signal, AbortSignal).timeout (10_000))를 사용하십시오.</p>
<h2 id="retries">Retries</h2>
<p>Retries는 기본적으로 있습니다. 어떤 구성이 없다면 클라이언트는 <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PUT</code> 및 <code>DELETE</code>에 대한 3 가지 시도를 구성하고 HTTP가 idempotent로 정의하는 방법. 그것은 후에 retries:</p>
<ul>
<li>연결 오류, 거부 또는 재설정 연결 (체가 읽는 동안 재설정 포함),</li>
<li>각 시간의 시간의 설명,.</li>
<li><code>408</code>, <code>429</code>, <code>500</code>, <code>502</code>, <code>503</code> 및 <code>504</code> 응답.</li>
</ul>
<p>시도 사이에, 클라이언트는 exponential 백 오프와 전체 지터를 기다립니다: 첫 번째 시도 후 최대 200 ms의 임의 지연, 초당 후 400 ms까지, 그래서, 30 초에 캡핑. <code>Retry-After</code> 응답 헤더, 초 또는 HTTP 날짜로, 백오프를 대체합니다. 캡보다 더 많은 것을 요청할 때 클라이언트는 모두 기다릴 수 없으며 <code>429</code> 또는 <code>503</code> 응답을 즉시 반환합니다. 그 몸이 스트림이 결코 재발하지 않는 요청, 첫 번째 시도가 그것을 소비했기 때문에.</p>
<p><code>retry</code> 옵션은 하나의 시도에 대한 시도, <code>false</code>의 수를 가지고, 또는 객체:</p>
<pre data-lang="typescript"><code>HttpClientModule.register({
  name: 'github',
  baseUrl: 'https://api.github.com',
  retry: {
    attempts: 4, // in total, including the first request
    backoff: { delay: '500ms', factor: 2, maxDelay: '5s', jitter: 'full' },
    retryIf: (error, attempt) =&gt; !(error instanceof HttpNetworkError),
    methods: ['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE'],
    statusCodes: [408, 429, 500, 502, 503, 504],
  },
}),</code></pre>
<p>모든 필드는 기본값을 유지한다. <code>backoff</code>은 실패한 시도의 수를 수신하는 기능이며 오류가 발생하며 지속 시간을 반환합니다. <code>jitter</code>는 <code>'full'</code>, <code>'equal'</code> (보통 지연의 적어도 절반), 또는 <code>'none'</code> 일 수 있습니다. <code>retryIf</code>는 클라이언트가 어쨌든 재부팅 할 실패에 대해 물어 져서 기본을 축소할 수 있지만 그 이상은 없습니다. <code>methods</code> 및 <code>statusCodes</code>을 사용하십시오. <code>HttpResponseError</code> (<code>body</code>), <code>HttpTimeoutError</code> 또는 <code>HttpNetworkError</code>를 실패한 시도로받습니다.</p>
<p>재량 설정은 계층화됩니다: <code>forRoot()</code>, 그 후 클라이언트, 그 후 요청. 각 층은 단지 필드를 설정하고 나중에 레이어는 이전 <code>false</code> 후 다시 retries를 돌려 줄 수 있습니다. <code>methods</code> 및 <code>statusCodes</code>는 대신 기본 목록을 대체합니다.</p>
<p><code>POST</code> 및 <code>PATCH</code>는 재조합되지 않습니다. 예를 들어 두 번 고객을 충전 할 수 있기 때문에 예를 들어, 두 번 고객을 충전하십시오. upstream API가 idempotency 키를 지원할 때, 그 요청에 대해 하나를 보내고 선택:</p>
<pre data-lang="typescript"><code>const { data } = await this.payments.post&lt;Charge&gt;('/charges', {
  json: charge,
  headers: { 'idempotency-key': \`charge-\${order.id}\` },
  retry: { methods: ['POST'] },
});</code></pre>
<p>키는 작동을 식별하므로 모든 시도는 동일한 것을 보내고 업스트림은 두 번째 충전을 만들기 대신 원래 결과를 반환합니다. 대신 클라이언트에서 <code>methods: ['POST']</code>을 설정하면 <code>GET</code> retries를 중지합니다. 목록은 기본 하나를 대체합니다.</p>
<blockquote>
<p>서비스 체인을 따라 경고 리트리. B, B 통화 C를 호출하면 모든 hop는 3 시도를 할 수 있으며 C가 이미 struggling이 될 때 C가 정확히 도착하는 9 통화로 전환 할 수 없습니다. 1개의 층에서만, 보통 외부 의존도를 부르는 서비스, 그리고 당신의 자신의 서비스를 부르는 클라이언트에 <code>retry: false</code>를 놓으십시오.</p>
</blockquote>
<h2 id="handling-errors">오류 처리</h2>
<p>요청은 다음 오류 중 하나와 거부합니다. <code>HttpClientError</code> 클래스를 확장하는 모든 것 :</p>
<table>
<thead>
<tr>
<th>오류</th>
<th>언제</th>
<th>필드</th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpResponseError</code></td>
<td>상류는 비-2xx 상태에 응답했습니다.</td>
<td><code>status</code>, <code>statusText</code>, <code>headers</code>, <code>body</code> (파시 JSON, 그렇지 않으면 텍스트), <code>method</code>, <code>url</code></td>
</tr>
<tr>
<td><code>HttpTimeoutError</code></td>
<td><code>timeout</code>은 마지막 시도에 탈출.</td>
<td><code>timeoutMs</code>, <code>method</code>, <code>url</code></td>
</tr>
<tr>
<td><code>HttpNetworkError</code></td>
<td>연결이 실패했습니다 : DNS, 거부 또는 재설정 연결, TLS, 또는 클라이언트가 거부 (다른 기원 또는 <code>redirect: 'error'</code>)로 리디렉션됩니다.</td>
<td><code>cause</code> (예를 들면, <code>cause.code</code> 세트와 함께 <code>ECONNREFUSED</code>), <code>method</code>, <code>url</code></td>
</tr>
<tr>
<td><code>HttpParseError</code></td>
<td>성공적인 응답은 유효하지 않습니다. JSON, 그것은 예상되었지만.</td>
<td><code>status</code>, <code>statusText</code>, <code>headers</code>, <code>body</code> (원본), <code>method</code>, <code>url</code></td>
</tr>
</tbody></table>
<p>취소 요청은 신호의 이유와 거부, 과 오류는 interceptors propagate로 변경되지 않습니다. 클라이언트가 잘못된 <code>params</code> 값과 같은 전송을 거부, <code>TypeError</code>로 거부합니다. 대신 값으로 비-2xx 응답을 수신하려면 클라이언트 또는 요청에 <code>throwOnHttpError: false</code>을 설정하고 <code>ok</code> 또는 <code>status</code>를 직접 확인하십시오.</p>
<p>이 오류 중 하나가 라우트 핸들러를 탈출하면 Nest가 <code>500 Internal Server Error</code>을 답합니다. API의 호출기를 위해, 비록 실패 업스트림은 일반적으로 <code>502 Bad Gateway</code>이고, 그 때에 응답하지 않는 것은 <code>504 Gateway Timeout</code>입니다. <code>toHttpException()</code> 함수는 다음과 같이 오류를 매립합니다.</p>
<table>
<thead>
<tr>
<th>오류</th>
<th>Becomes</th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpResponseError</code></td>
<td><code>502 Bad Gateway</code>, 또는 상류 상태 및 상태가 <code>forward</code>에 나열되면 몸</td>
</tr>
<tr>
<td><code>HttpTimeoutError</code>, <code>TimeoutError</code>의 <code>AbortSignal.timeout()</code> 마감일</td>
<td><code>504 Gateway Timeout</code></td>
</tr>
<tr>
<td><code>HttpNetworkError</code>, <code>HttpParseError</code></td>
<td><code>502 Bad Gateway</code></td>
</tr>
<tr>
<td><code>HttpException</code>을 포함한 다른 것</td>
<td>반환되지 않은, 그래서 Nest는 평소처럼 취급</td>
</tr>
</tbody></table>
<pre data-lang='typescript title="repos.service.ts"'><code>async findOne(owner: string, repo: string): Promise&lt;Repo&gt; {
  try {
    const { data } = await this.github.get&lt;Repo&gt;('/repos/:owner/:repo', {
      params: { owner, repo },
    });
    return data;
  } catch (error) {
    if (error instanceof HttpResponseError &amp;&amp; error.status === 404) {
      throw new NotFoundException(\`Repository \${owner}/\${repo} not found\`);
    }
    throw toHttpException(error);
  }
}</code></pre>
<p>기본적으로, 업스트림 바디는 콜러에 전달되지 않습니다, 그것은 업스트림의 내부를 설명 할 수 있기 때문에. 몸과 함께 선택한 상태를 전달하려면 신체가 <code>422</code>과 같은 신체가 수정하는 것을 말하는 호출자에 대해, toHttpException (error, options)을 앞으로 설정 <code>[422]</code> 또는 모든 상태에 대해 <code>true</code>로 사용합니다. 원래 오류는 예외의 원인으로 유지됩니다.</p>
<p>Nest의 내장 예외 필터는 <code>HttpException</code>을 로그하지 않습니다. <code>502</code> 또는 <code>504</code>는 추적을 남길 수 없습니다. <code>toHttpException()</code>는 <code>5xx</code>로 전환하는 모든 실패를 <code>HttpClient</code> 컨텍스트와 함께 기록합니다. <a href="#/exception-filters#exceptions-logging">↗ doesn't log</a></p>
<pre data-lang="text"><code>ERROR [HttpClient] GET https://api.github.com/repos/nestjs/nest failed with 503 Service Unavailable; answering 502 Bad Gateway</code></pre>
<p><code>log</code> 옵션은 <code>false</code> 옵션으로 다른 것을 설정할 때, 자신의 예외 필터와 같은, 이미 업스트림 실패를 로그.</p>
<p>모든 서비스에서 매핑 오류 대신 핸들러가 변경되지 않고 예외 필터로 맵을 남기도록 할 수 있습니다. 이것은 <code>try</code>/<code>catch</code>의 무료 전화 사이트를 유지하고, 더 많은 사람들이 원래 오류를 볼 수 있습니다 : <a href="#/exception-filters#binding-filters">↗ exception filter</a></p>
<pre data-lang='typescript title="http-client-error.filter.ts"'><code>import { ArgumentsHost, Catch } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { HttpClientError, toHttpException } from '@nestjs/http-client';

@Catch(HttpClientError)
export class HttpClientErrorFilter extends BaseExceptionFilter {
  catch(error: HttpClientError, host: ArgumentsHost) {
    super.catch(toHttpException(error), host);
  }
}</code></pre>
<p><code>AbortSignal.timeout()</code> 마감일은 <code>HttpClientError</code>이 아니며 마감일을 사용하는 경우 <code>DOMException</code>를 <code>@Catch()</code>로 추가합니다. <code>toHttpException()</code>는 <code>HttpException</code>를 반환하므로 microservice 또는 WebSocket 핸들러에서 오류를 <code>RpcException</code> 또는 <code>WsException</code>로 변환합니다.</p>
<blockquote>
<p><strong>Hint</strong> Error 메시지와 객체가 로그에서 종료되므로 클라이언트는 그 중 비밀을 유지합니다. 메시지는 응답 <code>body</code>를 포함하지 않으며, <code>GET https://api.example.com/users?email=***</code>에서 쿼리 값이 마친 URL이 있습니다. <code>url</code>, <code>headers</code> 및 <code>body</code> 필드는 비 유연합니다. 코드가 읽고, 그러나 로그와 <code>JSON.stringify()</code>가 그들을 떠나.</p>
</blockquote>
<h2 id="interceptors">인터셉터</h2>
<p>interceptor는 클라이언트가 보내는 모든 요청을 포장합니다. 그것은 요청과 <code>next</code> 기능을 수신하고 결과를 반환 웹 <code>Response</code>. 가장 간단한 형태는 기능입니다:</p>
<pre data-lang='typescript title="api-key.interceptor.ts"'><code>import type { HttpClientInterceptorFn } from '@nestjs/http-client';

export function apiKeyInterceptor(apiKey: string): HttpClientInterceptorFn {
  return (request, next) =&gt; {
    request.headers.set('x-api-key', apiKey);
    return next(request);
  };
}</code></pre>
<p><code>HttpRequest</code> 객체는 <code>method</code>, <code>url</code> (<code>URL</code> 인스턴스), <code>headers</code> (<code>Headers</code> 인스턴스), <code>body</code>, <code>signal</code>, <code>attempt</code> 번호, 요청의 <code>context</code>을 보유합니다. <code>next()</code>에 수정된 복사를 전달할 수 있습니다. Interceptors는 상태 체크의 앞에 응답을, 그래서 <code>4xx</code> 또는 <code>5xx</code> 응답은 그(것)들을 역시 도달합니다. <code>next()</code>가 어떻게 해결했는지, 또는 <code>Response</code>가 자신의 것을 반환해야 합니다.</p>
<p>상호명은 다른 프로바이더를 필요로 할 때, <code>HttpClientInterceptor</code> 인터페이스를 구현하는 클래스로 작성하십시오.</p>
<pre data-lang='typescript title="github-auth.interceptor.ts"'><code>import { Injectable } from '@nestjs/common';
import type { HttpClientInterceptor, HttpHandler, HttpRequest } from '@nestjs/http-client';
import { GithubTokenService } from './github-token.service.js';

@Injectable()
export class GithubAuthInterceptor implements HttpClientInterceptor {
  constructor(private readonly tokens: GithubTokenService) {}

  async intercept(request: HttpRequest, next: HttpHandler): Promise&lt;Response&gt; {
    request.headers.set('authorization', \`Bearer \${await this.tokens.getToken()}\`);
    return next(request);
  }
}</code></pre>
<p>등록 () 또는 <code>forRoot()</code>의 상호 동의어 배열에 전달, 또는 async 변형에 <code>useFactory</code>에 다음:</p>
<pre data-lang='typescript title="repos.module.ts"'><code>@Module({
  imports: [
    HttpClientModule.register({
      name: 'github',
      baseUrl: 'https://api.github.com',
      interceptors: [GithubAuthInterceptor],
    }),
  ],
  providers: [GithubTokenService, GithubAuthInterceptor, ReposService],
})
export class ReposModule {}</code></pre>
<p>Nest는 애플리케이션이 초기화될 때 인터셉트 클래스를 해결하므로 인터셉트는 동일한 클라이언트를 주입하는 서비스에 따라도 의존할 수 있습니다. 클래스가 애플리케이션에서 어디에서나 제공되는 경우 <code>GithubAuthInterceptor</code>가 위와 같이 인스턴스가 사용됩니다. 다른, Nest는 클라이언트의 자신의 단위 안쪽에 그것을 창조합니다, 이는 세계적인 프로바이더를 보고하고 당신이 등록의 가져오기 선택권에 통과하는 단위 (). async 공장은 또한 apiKeyInterceptor (config.getOrThrow ('API_KEY')와 같은 기능 및 인스턴스에 대한 상호 동의서를 반환 할 수 있습니다.</p>
<p>Interceptors는 목록으로 만들어진 순서에서 실행되며, 첫 번째 1개의 외부이며, <code>forRoot()</code> 인터셉터는 클라이언트의 소유 전에 실행됩니다. 시도 당 한 번 실행, 그래서 재스트는 신선한 토큰을 얻을, <code>request.attempt</code>는 시도하는 그들을 말한다. 시도가 실패하면 <code>next()</code>는 <code>HttpNetworkError</code> 또는 <code>HttpTimeoutError</code>로 거부하거나 구출 이유가 있습니다. 이것은 상류 트래픽을 로그 할 수 있는 좋은 장소를 만듭니다 :</p>
<pre data-lang='typescript title="http-logging.interceptor.ts"'><code>import { Injectable, Logger } from '@nestjs/common';
import type { HttpClientInterceptor, HttpHandler, HttpRequest } from '@nestjs/http-client';

@Injectable()
export class HttpLoggingInterceptor implements HttpClientInterceptor {
  private readonly logger = new Logger('HttpClient');

  async intercept(request: HttpRequest, next: HttpHandler): Promise&lt;Response&gt; {
    const target = \`\${request.method} \${request.url.origin}\${request.url.pathname}\`;
    const start = performance.now();
    try {
      const response = await next(request);
      const ms = Math.round(performance.now() - start);
      this.logger.log(\`\${target} \${response.status} \${ms}ms (attempt \${request.attempt})\`);
      return response;
    } catch (error) {
      this.logger.warn(\`\${target} failed: \${(error as Error).name} (attempt \${request.attempt})\`);
      throw error;
    }
  }
}</code></pre>
<p><code>HttpClientModule.forRoot()</code> 및 <code>interceptors: [HttpLoggingInterceptor]</code>로 등록하면 각 클라이언트의 요청을 로그합니다. 자주 개인 데이터 또는 키를 운반하는 쿼리 문자열없이 경로를 로그합니다.</p>
<blockquote>
<p>tracing에 대한 <strong>Hint</strong>, 당신은 인터셉터가 필요하지 않습니다. <a href="#/observability/distributed-tracing#http-to-http">NestJS Observe</a>는 모든 아웃 바운드 <code>fetch</code> 통화를 스팬으로 기록하고 다른 Nest 서비스에 추적 ID를 전파합니다.</p>
</blockquote>
<h2 id="streaming-responses">응답 스트리밍</h2>
<p>메모리에서 버퍼링하지 않고 큰 응답을 전달하려면 <code>responseType: 'stream'</code>을 설정합니다. <code>data</code>는 <a href="#/http/file-upload#streaming-files">StreamableFile</a>의 라우트 핸들러에서 반환 할 수 있는 Node.js <code>Readable</code>입니다.</p>
<pre data-lang='typescript title="invoices.controller.ts"'><code>@Get(':id/pdf')
async download(@Param('id') id: string): Promise&lt;StreamableFile&gt; {
  const { data, headers } = await this.billing.get('/invoices/:id/pdf', {
    params: { id },
    responseType: 'stream',
  });
  return new StreamableFile(data, {
    type: headers.get('content-type') ?? 'application/pdf',
  });
}</code></pre>
<p>이 타이머가 도착하면, <code>signal</code>을 취소하는 동안 다운로드를 중지합니다. 비 2xx 응답은 <code>HttpResponseError</code>로 읽고 던져, 평소처럼. <code>length</code> 옵션으로 업스트림 <code>content-length</code> 헤더를 통과하지 마십시오 : <code>fetch</code>는 gzip 및 brotli 몸을 압축, 그래서 스트림은 헤더가 말한다보다 더 길 수 있습니다. 웹 <code>ReadableStream</code>의 경우 <code>responseType: 'response'</code>을 사용하며 <code>data.body</code>을 읽습니다.</p>
<h2 id="proxies-tls-and-redirects">Proxies, TLS 및 리디렉션</h2>
<p>Node.js의 <code>fetch</code>은 undici에서 실행되며, 기본 <code>dispatcher</code>는 유지 보수적 인 연결의 풀을 유지하므로 일반적인 경우 구성이 필요하지 않습니다. 풀 사이즈를 변경하려면 프록시를 통해 경로, 또는 사용자 정의 TLS 설정 (개인 CA, 또는 클라이언트 인증서)를 사용하여 undici <code>dispatcher</code>를 <code>dispatcher</code> 옵션으로 전달하십시오.</p>
<pre data-lang='typescript title="partner.module.ts"'><code>import { readFileSync } from 'node:fs';
import { Agent } from 'undici';

@Module({
  imports: [
    HttpClientModule.register({
      name: 'partner',
      baseUrl: 'https://partner.example.com',
      dispatcher: new Agent({
        connections: 20,
        connect: {
          ca: readFileSync('certs/partner-ca.pem'),
          cert: readFileSync('certs/client.pem'),
          key: readFileSync('certs/client-key.pem'),
        },
      }),
    }),
  ],
})
export class PartnerModule {}</code></pre>
<p>프록시의 경우 <code>new ProxyAgent('http://proxy.internal:3128')</code>을 통과합니다. Node.js는 내장 모듈에서 이러한 클래스를 노출하지 않으므로 <code>undici</code> 패키지를 직접 설치하십시오 (<code>@nestjs/http-client</code>는 그것에 의존하지 않습니다), Node.js 릴리스 번들을 중요한 버전과 마찬가지로 선호합니다. Axios가 <code>httpsAgent</code>로 허용되는 Node.js <code>http.Agent</code>는 <code>fetch</code>과 작동하지 않으며 컴파일을 실패합니다. <code>HTTP_PROXY</code>, <code>HTTPS_PROXY</code>, <code>NO_PROXY</code> 환경변수에서 프록시를 통해 각 클라이언트를 경로로 설정하려면 Node.js를 <code>--use-env-proxy</code>(또는 <code>NODE_USE_ENV_PROXY=1</code>)로 실행하여 지원되는 릴리스에 시작합니다.</p>
<p><code>redirect</code> 옵션은 <code>3xx</code> 응답이 처리되는 방법을 제어합니다. <code>baseUrl</code> 클라이언트는 자신의 기원에만 리디렉션을 따르고 <code>HttpNetworkError</code>와 다른 호스트에 실패합니다. 그 헤더가 업스트림의 자격 증명 (<a href="#/application/http-client#security">보안</a> 참조)를 수행하기 때문에. <code>baseUrl</code>가 없는 클라이언트는 <code>fetch</code>가 어디에서나 리디렉션을 하게 되어, <code>authorization</code>과 <code>cookie</code> 헤더를 떨어뜨릴 수 있지만, 다른 사람이 아닌지.</p>
<p><code>redirect</code>을 <code>'follow'</code>로 설정하여 <code>baseUrl</code>로 리디렉션을 가로지르는 것을 목적으로 한 API를 사용하여 <code>'error'</code>로 <code>redirect</code>로 리디렉트를 켜거나 <code>'manual'</code>로 <code>3xx</code> 응답을 수신합니다. <code>3xx</code> 응답은 성공적이지 않습니다, 그래서 <code>'manual'</code> <code>throwOnHttpError: false</code>과 <code>location</code> 헤더를 읽을 수 결합.</p>
<h2 id="security">보안</h2>
<p>클라이언트는 몇 가지 일반적인 실수에 대해 감시합니다.</p>
<ul>
<li><code>baseUrl</code> 클라이언트는 그 기원에 요청을 보냅니다. 같은 기원에 절대 URL, 같은 질 링크, 작품, 하지만 다른 호스트는 아무것도 전송 하기 전에 던져. 다른 호스트에 리디렉션은 너무 실패, 요청 전에 반복. 클라이언트의 헤더와 인터셉터는 업스트림의 자격 증명을 수행하고 사용자 입력 또는 업스트림 응답에서 찍은 URL은 그들을받지 않아야합니다. <code>baseUrl</code>없이 클라이언트를 사용하여 arbitrary 호스트 또는 <code>redirect: 'follow'</code>를 호출하는 경우 다른 호스트에 리디렉션하는 API를 사용합니다.</li>
<li><strong>Path 매개변수는 인코딩됩니다.</strong> 문자열 개입 경로로 <code>params</code> 및 <code>query</code>의 요청 값을 넣으십시오. 그들은 URI 인코딩, <code>params</code> 값과 같은 <code>..</code> 다른 엔드 포인트에 요청을 이동 대신 던져.</li>
<li><strong>URL의 필수 사항이 거부됩니다.</strong> <code>baseUrl</code> 또는 <code>https://user:pass@example.com</code> 던지기와 같은 URL을 요청합니다. 대신 <code>authorization</code> 헤더에서 자격 증명을 보냅니다. 줄의 틈이 던져진 헤드 값은 메시지의 값에 할당하지 않고.</li>
<li>오류는 처리 오류에 설명 된대로 로그인 할 수 있습니다. <a href="#/application/http-client#handling-errors">↗ 오류 처리</a></li>
</ul>
<h2 id="testing">테스트</h2>
<p>stub <code>fetch</code>은 외부 API를 호출하는 코드를 테스트하는 가장 쉬운 방법입니다. <code>HttpClientModule.forRoot()</code>로 전달하고 각 클라이언트는 기본 URL, 헤더, 재스트리 정책 및 인터셉터를 유지하면서 그것을 사용합니다. stub는 표준 <code>Response</code>를 반환해야 합니다.</p>
<pre data-lang='typescript title="repos.service.spec.ts"'><code>import { Test } from '@nestjs/testing';
import { HttpClientModule } from '@nestjs/http-client';
import { vi } from 'vitest';
import { ReposModule } from './repos.module.js';
import { ReposService } from './repos.service.js';

describe('ReposService', () =&gt; {
  const fetch = vi.fn&lt;typeof globalThis.fetch&gt;();
  let repos: ReposService;

  beforeEach(async () =&gt; {
    fetch.mockReset();
    const moduleRef = await Test.createTestingModule({
      imports: [HttpClientModule.forRoot({ fetch }), ReposModule],
    }).compile();
    await moduleRef.init();
    repos = moduleRef.get(ReposService);
  });

  it('lists the public repositories of an organization', async () =&gt; {
    fetch.mockResolvedValueOnce(Response.json([{ name: 'nest' }]));

    await expect(repos.findAll('nestjs')).resolves.toEqual([{ name: 'nest' }]);
    const [url] = fetch.mock.calls[0];
    expect(String(url)).toBe(
      'https://api.github.com/orgs/nestjs/repos?type=public&amp;sort=updated&amp;topic=nest&amp;topic=typescript',
    );
  });

  it('retries a 503', async () =&gt; {
    fetch
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json([]));

    await expect(repos.findAll('nestjs')).resolves.toEqual([]);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});</code></pre>
<p><code>mockResolvedValueOnce()</code>가 위와 같이 모든 호출을 <code>Response</code>을 호출하십시오. 응답 몸은 한 번만 읽을 수 있으므로 <code>mockResolvedValue()</code>는 재스트에 이미 읽는 응답을 할 것입니다. <code>fetch</code> 옵션을 설정한 클라이언트는 <code>forRoot()</code> 기본을 통해 클라이언트의 설정이 승리하기 때문에 유지됩니다. 각 요청에 <code>globalThis.fetch</code>를 호출하지 않고 클라이언트, 그래서 <code>vi.stubGlobal('fetch', stub)</code>도 작동합니다.</p>
<p><code>forRoot()</code>을 호출하는 애플리케이션의 최종 테스트에 대한, 대신 옵션이 과도. 이 <code>forRoot()</code> 또는 <code>useFactory</code>에 직접 전달 된 인터셉터를 제외하고 모든 <code>forRoot()</code> 옵션을 교체합니다.</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(HTTP_CLIENT_MODULE_OPTIONS)
  .useValue({ fetch })
  .compile();</code></pre>
<p>테스트에서 HTTP를 완전히 유지하려면 <code>overrideProvider(getHttpClientToken('github'))</code> 클라이언트 자체를 대체하십시오. 스크립트의 예로, <code>new HttpClient(options)</code> 클라이언트를 만듭니다.</p>
<h2 id="working-with-rxjs">RxJS와 함께 일하는 설명입니다.</h2>
<p>RxJS 연산자와 요청을 구성하려면 Observable에서 포장하십시오. <code>defer()</code>은 Observable이 구독되면 요청을 시작하며 <code>from()</code>가 즉시 시작합니다.</p>
<pre data-lang="typescript"><code>import { defer } from 'rxjs';

const cats$ = defer(() =&gt; this.http.get&lt;Cat[]&gt;('/cats'));</code></pre>
<p>언바우에 요청을 취소합니다. <code>switchMap()</code>과 같은 경우 <code>AbortController</code>에 대한 비공개가 연결됩니다.</p>
<pre data-lang="typescript"><code>import { Observable } from 'rxjs';

function fromRequest&lt;T&gt;(send: (signal: AbortSignal) =&gt; Promise&lt;T&gt;): Observable&lt;T&gt; {
  return new Observable&lt;T&gt;((subscriber) =&gt; {
    const controller = new AbortController();
    send(controller.signal).then(
      (value) =&gt; {
        subscriber.next(value);
        subscriber.complete();
      },
      (error) =&gt; subscriber.error(error),
    );
    return () =&gt; controller.abort();
  });
}

const cats$ = fromRequest((signal) =&gt; this.http.get&lt;Cat[]&gt;('/cats', { signal }));</code></pre>
<h2 id="migrating-from-nestjsaxios"><code>@nestjs/axios</code>에서 마이그레이션</h2>
<p><code>@nestjs/axios</code> 패키지는 사용할 수 있으며 두 패키지는 측에 의해 설치 될 수 있습니다. 다음 테이블은 <code>@nestjs/http-client</code>에 그것의 특징을지도:</p>
<table>
<thead>
<tr>
<th><code>@nestjs/axios</code></th>
<th><code>@nestjs/http-client</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpModule.register()</code>을 <code>baseURL</code>로</td>
<td><code>HttpClientModule.register()</code>을 <code>baseUrl</code>로</td>
</tr>
<tr>
<td><code>HttpModule.registerAsync()</code></td>
<td><code>HttpClientModule.registerAsync()</code>, <code>name</code>도 걸립니다.</td>
</tr>
<tr>
<td><code>HttpModuleOptionsFactory</code>을 <code>createHttpOptions()</code>로</td>
<td><code>HttpClientOptionsFactory</code>을 <code>createHttpClientOptions()</code>로</td>
</tr>
<tr>
<td><code>extraProviders</code>에 <code>registerAsync()</code></td>
<td>프로바이더를 내보내기하는 단위는, <code>imports</code>에서 통과했습니다</td>
</tr>
<tr>
<td>모듈 가져오기 당 하나의 <code>HttpService</code></td>
<td><code>@InjectHttpClient(name)</code>과 함께 주입된 Named 클라이언트</td>
</tr>
<tr>
<td><code>HttpService</code> 방법을 설명합니다. 즉, 관찰 가능한 반환.</td>
<td><code>HttpClient</code> 메소드를 설명합니다. 즉, Promises를 반환합니다.</td>
</tr>
<tr>
<td><code>firstValueFrom(this.httpService.get(url))</code></td>
<td><code>await this.http.get(url)</code></td>
</tr>
<tr>
<td><code>post(url, data)</code></td>
<td><code>json</code> (또는 <code>body</code>)의 데이터와 <code>post(url, options)</code></td>
</tr>
<tr>
<td>요청 설정에서 <code>params</code></td>
<td><code>query</code>. Arrays는 키를 반복, Axios가 <code>key[]=</code>를 쓰는 곳. <code>@nestjs/http-client</code>에서 <code>params</code>는 <code>:name</code> 경로 세그먼트를 채우고, 일치하지 않는 키를 던집니다.</td>
</tr>
<tr>
<td><code>response.headers['etag']</code></td>
<td><code>response.headers.get('etag')</code></td>
</tr>
<tr>
<td><code>AxiosError</code>을 <code>error.response?.status</code>로</td>
<td><code>error.status</code> 및 <code>error.body</code>로 <code>HttpResponseError</code></td>
</tr>
<tr>
<td><code>error.code === 'ECONNABORTED'</code></td>
<td><code>HttpTimeoutError</code></td>
</tr>
<tr>
<td><code>validateStatus: () =&gt; true</code></td>
<td><code>throwOnHttpError: false</code></td>
</tr>
<tr>
<td><code>axiosRef</code> (Axios 인스턴스)</td>
<td>언더리닝 인스턴스 없음. 클라이언트의 옵션을 사용하거나 <code>fetch</code>로 사용자 정의 기능을 전달합니다.</td>
</tr>
<tr>
<td><code>axiosRef.interceptors.request.use()</code>과 <code>response.use()</code></td>
<td><code>interceptors</code>, 요청과 응답 모두에 대한 하나의 기능</td>
</tr>
<tr>
<td><code>httpsAgent</code> 또는 <code>proxy</code></td>
<td><code>dispatcher</code>, undici <code>Agent</code> 또는 <code>ProxyAgent</code></td>
</tr>
<tr>
<td><code>maxRedirects: 0</code></td>
<td><code>redirect: 'manual'</code></td>
</tr>
<tr>
<td><code>axios-retry</code>을 추가하지 않는 한, 아무 retries도</td>
<td>idempotent 메소드에 대한 기본으로 의존합니다. <code>retry: false</code>은 Axios 동작을 복원합니다.</td>
</tr>
<tr>
<td>전체 요청에 대한 <code>timeout</code></td>
<td><code>timeout</code> 시도 당, 또한 <code>'5s'</code>와 같은 문자열</td>
</tr>
<tr>
<td><code>onUploadProgress</code>, <code>onDownloadProgress</code></td>
<td>해당 없음. 대신 스트림의 바이트를 계산합니다.</td>
</tr>
</tbody></table>
`,
  en: `<p>Most applications call other services over HTTP. The <code>@nestjs/http-client</code> package provides a client for this, built on the <code>fetch</code> API that ships with Node.js. It adds what <code>fetch</code> leaves out: base URLs, default headers, JSON bodies, path and query parameters, typed responses, timeouts, retries, interceptors, and named clients. You configure it as a Nest module and inject it like any other provider.</p>
<p>The package has no dependencies besides <code>@nestjs/common</code> and <code>@nestjs/core</code>. Every method returns a Promise, so you <code>await</code> requests and handle failures with <code>try</code>/<code>catch</code>. If you prefer Observables, see <a href="#/application/http-client#working-with-rxjs">Working with RxJS</a>.</p>
<blockquote>
<p><strong>Hint</strong> This package replaces the Axios-based <code>HttpModule</code> from <code>@nestjs/axios</code>, which this chapter used to describe. <code>@nestjs/axios</code> remains available. See <a href="#/application/http-client#migrating-from-nestjsaxios">Migrating from @nestjs/axios</a> to switch.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>To get started, install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/http-client</code></pre>
<h2 id="getting-started">Getting started</h2>
<p>Import <code>HttpClientModule</code> into the module that makes the requests, and register a client with the <code>register()</code> method:</p>
<pre data-lang='typescript title="cats.module.ts"'><code>import { Module } from '@nestjs/common';
import { HttpClientModule } from '@nestjs/http-client';
import { CatsService } from './cats.service.js';

@Module({
  imports: [
    HttpClientModule.register({
      baseUrl: 'https://api.example.com/v1',
      timeout: '5s',
    }),
  ],
  providers: [CatsService],
})
export class CatsModule {}</code></pre>
<p>Then inject the <code>HttpClient</code> class:</p>
<pre data-lang='typescript title="cats.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { HttpClient } from '@nestjs/http-client';
import type { Cat } from './interfaces/cat.interface.js';

@Injectable()
export class CatsService {
  constructor(private readonly http: HttpClient) {}

  async findAll(): Promise&lt;Cat[]&gt; {
    const { data } = await this.http.get&lt;Cat[]&gt;('/cats');
    return data;
  }
}</code></pre>
<p>The request goes to <code>https://api.example.com/v1/cats</code>. A relative URL is appended to <code>baseUrl</code> with exactly one <code>/</code> between them, so the <code>/v1</code> prefix is kept (unlike <code>new URL('/cats', base)</code>, which would drop it). A client without a <code>baseUrl</code> requires absolute URLs.</p>
<p>Like other <code>register()</code> methods, each call creates a client for the module that imports it. To make a client injectable in every module, set <code>isGlobal: true</code>.</p>
<h2 id="named-clients">Named clients</h2>
<p>An application usually talks to several upstream services, each with its own base URL, credentials, and timeouts. Give each client a <code>name</code>:</p>
<pre data-lang='typescript title="repos.module.ts"'><code>@Module({
  imports: [
    HttpClientModule.register({
      name: 'github',
      baseUrl: 'https://api.github.com',
      headers: { accept: 'application/vnd.github+json' },
    }),
  ],
  providers: [ReposService],
})
export class ReposModule {}</code></pre>
<p>and inject it with the <code>@InjectHttpClient()</code> decorator:</p>
<pre data-lang='typescript title="repos.service.ts"'><code>@Injectable()
export class ReposService {
  constructor(@InjectHttpClient('github') private readonly github: HttpClient) {}
}</code></pre>
<p>A client registered without a name is the default client, injected as <code>HttpClient</code>. The <code>getHttpClientToken(name)</code> function returns the injection token of a client, which is useful in tests and custom providers.</p>
<h2 id="application-wide-defaults">Application-wide defaults</h2>
<p>Settings that every client shares, such as a <code>user-agent</code> header, a timeout, a retry policy, or a logging interceptor, go into <code>HttpClientModule.forRoot()</code>. Import it once, in the root module. It is always global:</p>
<pre data-lang='typescript title="app.module.ts"'><code>@Module({
  imports: [
    HttpClientModule.forRoot({
      headers: { 'user-agent': 'cats-service/1.0' },
      timeout: '10s',
    }),
    CatsModule,
    ReposModule,
  ],
})
export class AppModule {}</code></pre>
<p><code>forRoot()</code> doesn't register a client itself, and it doesn't take a <code>baseUrl</code>. Each client's own settings win over its defaults, with three exceptions: headers are merged (set a header to <code>null</code> in a client to remove a default), retry settings are merged field by field, and the <code>forRoot()</code> interceptors run before the client's own.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>To build a client's options from other providers, such as the <code>ConfigService</code> from the <a href="#/application/configuration#getting-started">configuration</a> chapter, use <code>registerAsync()</code>:</p>
<pre data-lang='typescript title="repos.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpClientModule, type Duration } from '@nestjs/http-client';
import { ReposService } from './repos.service.js';

@Module({
  imports: [
    HttpClientModule.registerAsync({
      name: 'github',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =&gt; ({
        baseUrl: config.getOrThrow&lt;string&gt;('GITHUB_API_URL'),
        headers: { authorization: \`Bearer \${config.getOrThrow&lt;string&gt;('GITHUB_TOKEN')}\` },
        timeout: config.get&lt;Duration&gt;('GITHUB_TIMEOUT', '5s'),
      }),
    }),
  ],
  providers: [ReposService],
})
export class ReposModule {}</code></pre>
<p>The factory can be <code>async</code>. It returns the same options as <code>register()</code>, typed <code>HttpClientFactoryOptions</code>, except for <code>name</code>, <code>isGlobal</code>, <code>imports</code>, and interceptor classes: Nest needs those to build the module, before the factory runs, so they go next to <code>useFactory</code>. A factory that returns one of them stops the application at startup.</p>
<p>Instead of a factory, you can pass a class that implements the <code>HttpClientOptionsFactory</code> interface. Nest instantiates it inside the client's module and calls its <code>createHttpClientOptions()</code> method:</p>
<pre data-lang='typescript title="github-client.config.ts"'><code>@Injectable()
export class GithubClientConfig implements HttpClientOptionsFactory {
  constructor(private readonly config: ConfigService) {}

  createHttpClientOptions(): HttpClientFactoryOptions {
    return { baseUrl: this.config.getOrThrow&lt;string&gt;('GITHUB_API_URL') };
  }
}</code></pre>
<pre data-lang="typescript"><code>HttpClientModule.registerAsync({
  name: 'github',
  imports: [ConfigModule],
  useClass: GithubClientConfig,
});</code></pre>
<p>To reuse a provider that already exists instead of creating a private copy, pass <code>useExisting: GithubClientConfig</code>, with the module that exports it in <code>imports</code>. <code>forRootAsync()</code> works the same way. Its <code>useClass</code> or <code>useExisting</code> class implements <code>HttpClientModuleOptionsFactory</code>, with a <code>createHttpClientModuleOptions()</code> method.</p>
<h2 id="making-requests">Making requests</h2>
<p>A client has a method for each HTTP verb: <code>get()</code>, <code>post()</code>, <code>put()</code>, <code>patch()</code>, <code>delete()</code>, <code>head()</code>, and <code>options()</code>. Each one takes a URL and an optional options object, and resolves to an <code>HttpResponse</code>. The <code>request()</code> method takes the verb as the <code>method</code> option.</p>
<pre data-lang='typescript title="repos.service.ts"'><code>@Injectable()
export class ReposService {
  constructor(@InjectHttpClient('github') private readonly github: HttpClient) {}

  async findAll(org: string): Promise&lt;Repo[]&gt; {
    const { data } = await this.github.get&lt;Repo[]&gt;('/orgs/:org/repos', {
      params: { org },
      query: { type: 'public', sort: 'updated', topic: ['nest', 'typescript'] },
    });
    return data;
  }

  async createIssue(owner: string, repo: string, issue: CreateIssueDto): Promise&lt;Issue&gt; {
    const { data } = await this.github.post&lt;Issue&gt;('/repos/:owner/:repo/issues', {
      params: { owner, repo },
      json: issue,
    });
    return data;
  }
}</code></pre>
<p>The options mirror what a Nest controller reads from a request:</p>
<ul>
<li><code>params</code> fills the <code>:name</code> segments of the path, URI-encoded. A segment without a value throws, even when <code>params</code> is omitted, and so does a key that matches no segment, or a value that would move the request to another endpoint (an empty string, <code>.</code>, or <code>..</code>).</li>
<li><code>query</code> is an object or a <code>URLSearchParams</code> instance, appended to any query already in the URL. Arrays repeat the key (<code>topic=nest&amp;topic=typescript</code>), <code>Date</code> values become ISO strings, and <code>null</code> and <code>undefined</code> values are skipped. The first request above goes to <code>https://api.github.com/orgs/nestjs/repos?type=public&amp;sort=updated&amp;topic=nest&amp;topic=typescript</code>.</li>
<li><code>json</code> is serialized with <code>JSON.stringify()</code>, and sets the <code>content-type: application/json</code> header unless you set one.</li>
<li><code>body</code> is passed to <code>fetch</code> as is: a string, <code>Buffer</code>, <code>FormData</code>, <code>URLSearchParams</code>, <code>Blob</code>, a web or Node.js stream, or an async iterable. Pass either <code>json</code> or <code>body</code>, not both. A <code>GET</code> or <code>HEAD</code> request with a body throws before anything is sent.</li>
<li><code>headers</code> is merged over the client's headers. A <code>null</code> value removes a header.</li>
<li><code>timeout</code>, <code>retry</code>, <code>signal</code>, <code>throwOnHttpError</code>, <code>redirect</code>, and <code>dispatcher</code> override the client's settings for one request, and are covered below.</li>
<li><code>context</code> is a free-form object that <a href="#/application/http-client#interceptors">interceptors</a> can read.</li>
</ul>
<p>The type argument, such as <code>Repo[]</code>, describes <code>data</code>. Nothing checks it at runtime, so validate responses from APIs you don't control. The <code>responseType</code> option controls how the body is read:</p>
<table>
<thead>
<tr>
<th><code>responseType</code></th>
<th><code>data</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>'auto'</code> (default)</td>
<td>Parsed JSON when the <code>content-type</code> is JSON (including <code>+json</code> types), otherwise a string. <code>undefined</code> when the body is empty, for <code>204</code> and <code>205</code> responses, and for <code>HEAD</code> requests. A <code>304</code> response throws by default, like any non-2xx; with <code>throwOnHttpError: false</code>, its <code>data</code> is <code>undefined</code>.</td>
</tr>
<tr>
<td><code>'json'</code></td>
<td>Parsed JSON, whatever the content type.</td>
</tr>
<tr>
<td><code>'text'</code></td>
<td>A string.</td>
</tr>
<tr>
<td><code>'arrayBuffer'</code></td>
<td>An <code>ArrayBuffer</code>.</td>
</tr>
<tr>
<td><code>'stream'</code></td>
<td>A Node.js <code>Readable</code>. See <a href="#/application/http-client#streaming-responses">Streaming responses</a>.</td>
</tr>
<tr>
<td><code>'response'</code></td>
<td>The web <code>Response</code>, with its body unread.</td>
</tr>
</tbody></table>
<p>The type of <code>data</code> follows <code>responseType</code>, so <code>responseType: 'text'</code> resolves to <code>HttpResponse&lt;string&gt;</code>. A successful response whose body isn't valid JSON, although it was expected to be, rejects with an <code>HttpParseError</code>. The response object has the following shape:</p>
<pre data-lang="typescript"><code>interface HttpResponse&lt;T&gt; {
  status: number;
  statusText: string;
  ok: boolean;
  headers: Headers; // a web Headers object: headers.get('etag')
  data: T;
  url: string; // the final URL, after redirects
  request: HttpRequest; // the request that was sent, after interceptors ran
}</code></pre>
<h2 id="timeouts-and-cancellation">Timeouts and cancellation</h2>
<p><code>fetch</code> has no timeout of its own, apart from the 5-minute limits of undici, the HTTP client inside Node.js. Set a <code>timeout</code> on each client, either in milliseconds or as a duration string such as <code>'500ms'</code>, <code>'5s'</code>, or <code>'2m'</code>. An invalid value fails at startup, with an error that names the option. <code>0</code> means no timeout, which is the default.</p>
<p>The timeout applies to <strong>each attempt</strong>, not to the whole call. It covers the attempt's interceptors and reading the response body. For <code>responseType: 'stream'</code> and <code>'response'</code>, it stops once the headers arrive, so a long download isn't cut off. When it elapses, the attempt fails with an <code>HttpTimeoutError</code>, and the request is retried like after any other <a href="#/application/http-client#retries">transient failure</a>.</p>
<p>To cancel a request, pass an <code>AbortSignal</code> as the <code>signal</code> option. It is combined with the timeout. A cancelled request rejects with the signal's <code>reason</code>, as <code>fetch</code> does, and is never retried, even while it waits between two attempts.</p>
<p>Because of retries, a call can take up to <code>attempts × timeout</code>, plus the waits between attempts. To put a limit on the whole call, pass a deadline as the signal:</p>
<pre data-lang="typescript"><code>const { data } = await this.github.get&lt;Repo&gt;('/repos/:owner/:repo', {
  params: { owner, repo },
  signal: AbortSignal.timeout(10_000),
});</code></pre>
<p>The deadline rejects with a <code>DOMException</code> named <code>TimeoutError</code>, which <code>toHttpException()</code> maps to <code>504 Gateway Timeout</code>, like an <code>HttpTimeoutError</code>. To combine it with another signal, use <code>AbortSignal.any([signal, AbortSignal.timeout(10_000)])</code>.</p>
<h2 id="retries">Retries</h2>
<p>Retries are <strong>on by default</strong>. Without any configuration, a client makes up to 3 attempts for <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PUT</code>, and <code>DELETE</code>, the methods that HTTP defines as idempotent. It retries after:</p>
<ul>
<li>connection errors, such as a refused or reset connection (including a reset while the body is read),</li>
<li>per-attempt timeouts,</li>
<li><code>408</code>, <code>429</code>, <code>500</code>, <code>502</code>, <code>503</code>, and <code>504</code> responses.</li>
</ul>
<p>Between attempts, the client waits with exponential backoff and full jitter: a random delay of up to 200 ms after the first attempt, up to 400 ms after the second, and so on, capped at 30 seconds. A <code>Retry-After</code> response header, in seconds or as an HTTP date, replaces the backoff. When it asks for more than the cap, the client doesn't wait at all, and returns (or throws) the <code>429</code> or <code>503</code> response right away. A request whose body is a stream is never retried, because the first attempt consumed it.</p>
<p>The <code>retry</code> option takes a number of attempts, <code>false</code> for a single attempt, or an object:</p>
<pre data-lang="typescript"><code>HttpClientModule.register({
  name: 'github',
  baseUrl: 'https://api.github.com',
  retry: {
    attempts: 4, // in total, including the first request
    backoff: { delay: '500ms', factor: 2, maxDelay: '5s', jitter: 'full' },
    retryIf: (error, attempt) =&gt; !(error instanceof HttpNetworkError),
    methods: ['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE'],
    statusCodes: [408, 429, 500, 502, 503, 504],
  },
}),</code></pre>
<p>Every field you omit keeps its default. <code>backoff</code> can also be a function that receives the number of the attempt that failed and its error, and returns a duration. <code>jitter</code> can be <code>'full'</code>, <code>'equal'</code> (at least half of the computed delay), or <code>'none'</code>. <code>retryIf</code> is only asked about failures the client would retry anyway, so it can narrow the defaults but not widen them; use <code>methods</code> and <code>statusCodes</code> for that. It receives the <code>HttpResponseError</code> (with its <code>body</code>), <code>HttpTimeoutError</code>, or <code>HttpNetworkError</code> of the attempt that failed.</p>
<p>Retry settings are layered: <code>forRoot()</code>, then the client, then the request. Each layer overrides only the fields it sets, and a later layer can turn retries back on after an earlier <code>false</code>. <code>methods</code> and <code>statusCodes</code>, however, <strong>replace</strong> the default lists instead of adding to them.</p>
<p><code>POST</code> and <code>PATCH</code> aren't retried, because repeating them could, for example, charge a customer twice. When the upstream API supports idempotency keys, send one and opt in for that request:</p>
<pre data-lang="typescript"><code>const { data } = await this.payments.post&lt;Charge&gt;('/charges', {
  json: charge,
  headers: { 'idempotency-key': \`charge-\${order.id}\` },
  retry: { methods: ['POST'] },
});</code></pre>
<p>The key identifies the operation, so every attempt sends the same one, and the upstream returns the original result instead of creating a second charge. Setting <code>methods: ['POST']</code> on the client instead would also stop <code>GET</code> retries, since the list replaces the default one.</p>
<blockquote>
<p><strong>Warning</strong> Retries multiply along a chain of services. If service A calls B, B calls C, and every hop makes 3 attempts, one failing request to C turns into 9 calls to C, which arrive exactly when C is already struggling. Retry at one layer only, usually the service that calls the external dependency, and set <code>retry: false</code> on clients that call your own services.</p>
</blockquote>
<h2 id="handling-errors">Handling errors</h2>
<p>A request rejects with one of the following errors, all of which extend the <code>HttpClientError</code> class:</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>When</th>
<th>Fields</th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpResponseError</code></td>
<td>The upstream answered with a non-2xx status.</td>
<td><code>status</code>, <code>statusText</code>, <code>headers</code>, <code>body</code> (parsed JSON, otherwise text), <code>method</code>, <code>url</code></td>
</tr>
<tr>
<td><code>HttpTimeoutError</code></td>
<td>The <code>timeout</code> elapsed on the last attempt.</td>
<td><code>timeoutMs</code>, <code>method</code>, <code>url</code></td>
</tr>
<tr>
<td><code>HttpNetworkError</code></td>
<td>The connection failed: DNS, a refused or reset connection, TLS, or a redirect the client refused (to another origin, or with <code>redirect: 'error'</code>).</td>
<td><code>cause</code> (for example, with <code>cause.code</code> set to <code>ECONNREFUSED</code>), <code>method</code>, <code>url</code></td>
</tr>
<tr>
<td><code>HttpParseError</code></td>
<td>A successful response isn't valid JSON, although it was expected to be.</td>
<td><code>status</code>, <code>statusText</code>, <code>headers</code>, <code>body</code> (the raw text), <code>method</code>, <code>url</code></td>
</tr>
</tbody></table>
<p>A cancelled request rejects with the signal's reason, and errors thrown by interceptors propagate unchanged. A request the client refuses to send, such as one with an invalid <code>params</code> value, rejects with a <code>TypeError</code>. To receive non-2xx responses as values instead, set <code>throwOnHttpError: false</code> on the client or on a request, and check <code>ok</code> or <code>status</code> yourself.</p>
<p>If one of these errors escapes a route handler, Nest answers <code>500 Internal Server Error</code>. For your API's callers, though, a failing upstream is usually a <code>502 Bad Gateway</code>, and one that doesn't answer in time is a <code>504 Gateway Timeout</code>. The <code>toHttpException()</code> function maps the errors accordingly:</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>Becomes</th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpResponseError</code></td>
<td><code>502 Bad Gateway</code>, or the upstream status and body when the status is listed in <code>forward</code></td>
</tr>
<tr>
<td><code>HttpTimeoutError</code>, or the <code>TimeoutError</code> of an <code>AbortSignal.timeout()</code> deadline</td>
<td><code>504 Gateway Timeout</code></td>
</tr>
<tr>
<td><code>HttpNetworkError</code>, <code>HttpParseError</code></td>
<td><code>502 Bad Gateway</code></td>
</tr>
<tr>
<td>Anything else, including an <code>HttpException</code></td>
<td>Returned unchanged, so Nest handles it as usual</td>
</tr>
</tbody></table>
<pre data-lang='typescript title="repos.service.ts"'><code>async findOne(owner: string, repo: string): Promise&lt;Repo&gt; {
  try {
    const { data } = await this.github.get&lt;Repo&gt;('/repos/:owner/:repo', {
      params: { owner, repo },
    });
    return data;
  } catch (error) {
    if (error instanceof HttpResponseError &amp;&amp; error.status === 404) {
      throw new NotFoundException(\`Repository \${owner}/\${repo} not found\`);
    }
    throw toHttpException(error);
  }
}</code></pre>
<p>By default, the upstream body isn't passed on to the caller, since it may describe the upstream's internals. To pass selected statuses through with their body, such as a <code>422</code> whose body tells the caller what to fix, use <code>toHttpException(error, options)</code> with <code>forward</code> set to <code>[422]</code>, or to <code>true</code> for every status. The original error is kept as the exception's <code>cause</code>.</p>
<p>Nest's built-in exception filter <a href="#/exception-filters#exceptions-logging">doesn't log</a> an <code>HttpException</code>, so a <code>502</code> or <code>504</code> would leave no trace. <code>toHttpException()</code> therefore logs every failure that it turns into a <code>5xx</code>, with the <code>HttpClient</code> context:</p>
<pre data-lang="text"><code>ERROR [HttpClient] GET https://api.github.com/repos/nestjs/nest failed with 503 Service Unavailable; answering 502 Bad Gateway</code></pre>
<p>Set the <code>log</code> option to <code>false</code> when something else, such as your own exception filter, already logs upstream failures.</p>
<p>Instead of mapping errors in every service, you can let them leave the handler unchanged and map them in an <a href="#/exception-filters#binding-filters">exception filter</a>. This keeps call sites free of <code>try</code>/<code>catch</code>, and interceptors further out still see the original error:</p>
<pre data-lang='typescript title="http-client-error.filter.ts"'><code>import { ArgumentsHost, Catch } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { HttpClientError, toHttpException } from '@nestjs/http-client';

@Catch(HttpClientError)
export class HttpClientErrorFilter extends BaseExceptionFilter {
  catch(error: HttpClientError, host: ArgumentsHost) {
    super.catch(toHttpException(error), host);
  }
}</code></pre>
<p>An <code>AbortSignal.timeout()</code> deadline isn't an <code>HttpClientError</code>, so add <code>DOMException</code> to <code>@Catch()</code> if you use deadlines. <code>toHttpException()</code> returns an <code>HttpException</code>, so in a microservice or WebSocket handler, convert the errors to an <code>RpcException</code> or <code>WsException</code> yourself.</p>
<blockquote>
<p><strong>Hint</strong> Error messages and objects end up in logs, so the client keeps secrets out of them. A message never includes the response body, and the URL in it has its query values masked, as in <code>GET https://api.example.com/users?email=***</code>. The <code>url</code>, <code>headers</code>, and <code>body</code> fields are non-enumerable: your code can read them, but loggers and <code>JSON.stringify()</code> leave them out.</p>
</blockquote>
<h2 id="interceptors">Interceptors</h2>
<p>An interceptor wraps every request a client sends. It receives the request and a <code>next</code> function that sends it, and returns the resulting web <code>Response</code>. The simplest form is a function:</p>
<pre data-lang='typescript title="api-key.interceptor.ts"'><code>import type { HttpClientInterceptorFn } from '@nestjs/http-client';

export function apiKeyInterceptor(apiKey: string): HttpClientInterceptorFn {
  return (request, next) =&gt; {
    request.headers.set('x-api-key', apiKey);
    return next(request);
  };
}</code></pre>
<p>The <code>HttpRequest</code> object holds the <code>method</code>, the <code>url</code> (a <code>URL</code> instance), the <code>headers</code> (a <code>Headers</code> instance), the <code>body</code>, the <code>signal</code>, the <code>attempt</code> number, and the request's <code>context</code>. You can change it in place, or pass a modified copy to <code>next()</code>. Interceptors see the response <strong>before</strong> the status check, so a <code>4xx</code> or <code>5xx</code> response reaches them too. An interceptor must return what <code>next()</code> resolves to, or a <code>Response</code> of its own.</p>
<p>When an interceptor needs other providers, write it as a class that implements the <code>HttpClientInterceptor</code> interface:</p>
<pre data-lang='typescript title="github-auth.interceptor.ts"'><code>import { Injectable } from '@nestjs/common';
import type { HttpClientInterceptor, HttpHandler, HttpRequest } from '@nestjs/http-client';
import { GithubTokenService } from './github-token.service.js';

@Injectable()
export class GithubAuthInterceptor implements HttpClientInterceptor {
  constructor(private readonly tokens: GithubTokenService) {}

  async intercept(request: HttpRequest, next: HttpHandler): Promise&lt;Response&gt; {
    request.headers.set('authorization', \`Bearer \${await this.tokens.getToken()}\`);
    return next(request);
  }
}</code></pre>
<p>Pass interceptors in the <code>interceptors</code> array of <code>register()</code> or <code>forRoot()</code>, or next to <code>useFactory</code> in the async variants:</p>
<pre data-lang='typescript title="repos.module.ts"'><code>@Module({
  imports: [
    HttpClientModule.register({
      name: 'github',
      baseUrl: 'https://api.github.com',
      interceptors: [GithubAuthInterceptor],
    }),
  ],
  providers: [GithubTokenService, GithubAuthInterceptor, ReposService],
})
export class ReposModule {}</code></pre>
<p>Nest resolves interceptor classes when the application initializes, so an interceptor may even depend on a service that injects the same client. If the class is a provider anywhere in the application, as <code>GithubAuthInterceptor</code> is above, that instance is used. Otherwise, Nest creates it inside the client's own module, which sees global providers and the modules you pass in the <code>imports</code> option of <code>register()</code>. An async factory may also return interceptors in its options, but only functions and instances, such as <code>apiKeyInterceptor(config.getOrThrow('API_KEY'))</code>.</p>
<p>Interceptors run in the order they are listed, the first one outermost, and the <code>forRoot()</code> interceptors run before the client's own. They run <strong>once per attempt</strong>, so a retry gets a fresh token, and <code>request.attempt</code> tells them which attempt it is. When an attempt fails, <code>next()</code> rejects with an <code>HttpNetworkError</code> or <code>HttpTimeoutError</code>, or with the abort reason. This makes an interceptor a good place to log upstream traffic:</p>
<pre data-lang='typescript title="http-logging.interceptor.ts"'><code>import { Injectable, Logger } from '@nestjs/common';
import type { HttpClientInterceptor, HttpHandler, HttpRequest } from '@nestjs/http-client';

@Injectable()
export class HttpLoggingInterceptor implements HttpClientInterceptor {
  private readonly logger = new Logger('HttpClient');

  async intercept(request: HttpRequest, next: HttpHandler): Promise&lt;Response&gt; {
    const target = \`\${request.method} \${request.url.origin}\${request.url.pathname}\`;
    const start = performance.now();
    try {
      const response = await next(request);
      const ms = Math.round(performance.now() - start);
      this.logger.log(\`\${target} \${response.status} \${ms}ms (attempt \${request.attempt})\`);
      return response;
    } catch (error) {
      this.logger.warn(\`\${target} failed: \${(error as Error).name} (attempt \${request.attempt})\`);
      throw error;
    }
  }
}</code></pre>
<p>Registered with <code>HttpClientModule.forRoot()</code> and <code>interceptors: [HttpLoggingInterceptor]</code>, it logs the requests of every client. It logs the path without the query string, which often carries personal data or keys.</p>
<blockquote>
<p><strong>Hint</strong> For tracing, you don't need an interceptor. <a href="#/observability/distributed-tracing#http-to-http">NestJS Observe</a> records every outbound <code>fetch</code> call as a span, and propagates the trace id to other Nest services.</p>
</blockquote>
<h2 id="streaming-responses">Streaming responses</h2>
<p>To pass a large response through without buffering it in memory, set <code>responseType: 'stream'</code>. The <code>data</code> is a Node.js <code>Readable</code>, which you can return from a route handler in a <a href="#/http/file-upload#streaming-files"><code>StreamableFile</code></a>:</p>
<pre data-lang='typescript title="invoices.controller.ts"'><code>@Get(':id/pdf')
async download(@Param('id') id: string): Promise&lt;StreamableFile&gt; {
  const { data, headers } = await this.billing.get('/invoices/:id/pdf', {
    params: { id },
    responseType: 'stream',
  });
  return new StreamableFile(data, {
    type: headers.get('content-type') ?? 'application/pdf',
  });
}</code></pre>
<p>The timeout stops once the headers arrive, while cancelling the <code>signal</code> still stops the download. A non-2xx response is read and thrown as an <code>HttpResponseError</code>, as usual. Don't pass the upstream's <code>content-length</code> header on as the <code>length</code> option: <code>fetch</code> decompresses gzip and brotli bodies, so the stream can be longer than the header says. For the web <code>ReadableStream</code>, use <code>responseType: 'response'</code> and read <code>data.body</code>.</p>
<h2 id="proxies-tls-and-redirects">Proxies, TLS, and redirects</h2>
<p>Node.js's <code>fetch</code> runs on undici, whose default dispatcher keeps a pool of keep-alive connections, so the common case needs no configuration. To change the pool size, route through a proxy, or use custom TLS settings (a private CA, or client certificates), pass an undici dispatcher as the <code>dispatcher</code> option:</p>
<pre data-lang='typescript title="partner.module.ts"'><code>import { readFileSync } from 'node:fs';
import { Agent } from 'undici';

@Module({
  imports: [
    HttpClientModule.register({
      name: 'partner',
      baseUrl: 'https://partner.example.com',
      dispatcher: new Agent({
        connections: 20,
        connect: {
          ca: readFileSync('certs/partner-ca.pem'),
          cert: readFileSync('certs/client.pem'),
          key: readFileSync('certs/client-key.pem'),
        },
      }),
    }),
  ],
})
export class PartnerModule {}</code></pre>
<p>For a proxy, pass <code>new ProxyAgent('http://proxy.internal:3128')</code>. Node.js doesn't expose these classes from a built-in module, so install the <code>undici</code> package yourself (<code>@nestjs/http-client</code> doesn't depend on it), preferably with the major version that your Node.js release bundles. A Node.js <code>http.Agent</code>, which Axios accepts as <code>httpsAgent</code>, doesn't work with <code>fetch</code>, and fails to compile. To route every client through the proxy from the <code>HTTP_PROXY</code>, <code>HTTPS_PROXY</code>, and <code>NO_PROXY</code> environment variables instead, start Node.js with <code>--use-env-proxy</code> (or set <code>NODE_USE_ENV_PROXY=1</code>) on a release that supports it.</p>
<p>The <code>redirect</code> option controls how <code>3xx</code> responses are handled. A client with a <code>baseUrl</code> follows redirects on its own origin only, and fails one to another host with an <code>HttpNetworkError</code>, since its headers carry that upstream's credentials (see <a href="#/application/http-client#security">Security</a>). A client without a <code>baseUrl</code> lets <code>fetch</code> follow redirects anywhere, dropping the <code>authorization</code> and <code>cookie</code> headers when the origin changes, but not others.</p>
<p>Set <code>redirect</code> to <code>'follow'</code> to follow redirects anywhere with a <code>baseUrl</code> too, for an API that intentionally redirects to another host, to <code>'error'</code> to fail on every redirect, or to <code>'manual'</code> to receive <code>3xx</code> responses as they are. A <code>3xx</code> response isn't a success, so combine <code>'manual'</code> with <code>throwOnHttpError: false</code> to read its <code>location</code> header.</p>
<h2 id="security">Security</h2>
<p>The client guards against a few common mistakes:</p>
<ul>
<li><strong>A client with a <code>baseUrl</code> only sends requests to its origin.</strong> An absolute URL on the same origin, such as a pagination link, works, but one on another host throws before anything is sent. A redirect to another host fails too, before the request is repeated there. The client's headers and interceptors carry that upstream's credentials, and a URL taken from user input or from an upstream response must not receive them. Use a client without a <code>baseUrl</code> to call arbitrary hosts, or <code>redirect: 'follow'</code> for an API that redirects to another host on purpose.</li>
<li><strong>Path parameters are encoded.</strong> Put request values in <code>params</code> and <code>query</code> instead of building the path with string interpolation. They are URI-encoded, and a <code>params</code> value such as <code>..</code> throws instead of moving the request to another endpoint.</li>
<li><strong>Credentials in URLs are refused.</strong> A <code>baseUrl</code> or request URL such as <code>https://user:pass@example.com</code> throws. Send credentials in the <code>authorization</code> header instead. A header value with a line break throws, without quoting the value in the message.</li>
<li><strong>Errors are safe to log</strong>, as described in <a href="#/application/http-client#handling-errors">Handling errors</a>.</li>
</ul>
<h2 id="testing">Testing</h2>
<p>A stub <code>fetch</code> is the easiest way to test code that calls an external API. Pass it to <code>HttpClientModule.forRoot()</code>, and every client uses it, while keeping its base URL, headers, retry policy, and interceptors. The stub only has to return a standard <code>Response</code>:</p>
<pre data-lang='typescript title="repos.service.spec.ts"'><code>import { Test } from '@nestjs/testing';
import { HttpClientModule } from '@nestjs/http-client';
import { vi } from 'vitest';
import { ReposModule } from './repos.module.js';
import { ReposService } from './repos.service.js';

describe('ReposService', () =&gt; {
  const fetch = vi.fn&lt;typeof globalThis.fetch&gt;();
  let repos: ReposService;

  beforeEach(async () =&gt; {
    fetch.mockReset();
    const moduleRef = await Test.createTestingModule({
      imports: [HttpClientModule.forRoot({ fetch }), ReposModule],
    }).compile();
    await moduleRef.init();
    repos = moduleRef.get(ReposService);
  });

  it('lists the public repositories of an organization', async () =&gt; {
    fetch.mockResolvedValueOnce(Response.json([{ name: 'nest' }]));

    await expect(repos.findAll('nestjs')).resolves.toEqual([{ name: 'nest' }]);
    const [url] = fetch.mock.calls[0];
    expect(String(url)).toBe(
      'https://api.github.com/orgs/nestjs/repos?type=public&amp;sort=updated&amp;topic=nest&amp;topic=typescript',
    );
  });

  it('retries a 503', async () =&gt; {
    fetch
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json([]));

    await expect(repos.findAll('nestjs')).resolves.toEqual([]);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});</code></pre>
<p>Give every call its own <code>Response</code>, as <code>mockResolvedValueOnce()</code> does above: a response body can be read only once, so <code>mockResolvedValue()</code> would hand an already-read response to a retry. A client that sets its own <code>fetch</code> option keeps it, since a client's settings win over the <code>forRoot()</code> defaults. A client without one calls <code>globalThis.fetch</code> on every request, so <code>vi.stubGlobal('fetch', stub)</code> works too.</p>
<p>For an end-to-end test of an application that already calls <code>forRoot()</code>, override its options instead. This replaces every <code>forRoot()</code> option, except the interceptors passed directly to <code>forRoot()</code> or next to <code>useFactory</code>, which keep running:</p>
<pre data-lang="typescript"><code>const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(HTTP_CLIENT_MODULE_OPTIONS)
  .useValue({ fetch })
  .compile();</code></pre>
<p>To keep HTTP out of a test entirely, replace the client itself with <code>overrideProvider(getHttpClientToken('github'))</code>. Outside of Nest, for example in a script, create a client with <code>new HttpClient(options)</code>.</p>
<h2 id="working-with-rxjs">Working with RxJS</h2>
<p>To compose a request with RxJS operators, wrap it in an Observable. <code>defer()</code> starts the request when the Observable is subscribed to, while <code>from()</code> starts it immediately:</p>
<pre data-lang="typescript"><code>import { defer } from 'rxjs';

const cats$ = defer(() =&gt; this.http.get&lt;Cat[]&gt;('/cats'));</code></pre>
<p>Neither one cancels the request on unsubscribe. When you need that, for example with <code>switchMap()</code>, connect unsubscription to an <code>AbortController</code>:</p>
<pre data-lang="typescript"><code>import { Observable } from 'rxjs';

function fromRequest&lt;T&gt;(send: (signal: AbortSignal) =&gt; Promise&lt;T&gt;): Observable&lt;T&gt; {
  return new Observable&lt;T&gt;((subscriber) =&gt; {
    const controller = new AbortController();
    send(controller.signal).then(
      (value) =&gt; {
        subscriber.next(value);
        subscriber.complete();
      },
      (error) =&gt; subscriber.error(error),
    );
    return () =&gt; controller.abort();
  });
}

const cats$ = fromRequest((signal) =&gt; this.http.get&lt;Cat[]&gt;('/cats', { signal }));</code></pre>
<h2 id="migrating-from-nestjsaxios">Migrating from <code>@nestjs/axios</code></h2>
<p>The <code>@nestjs/axios</code> package remains available, and both packages can be installed side by side while you migrate. The following table maps its features to <code>@nestjs/http-client</code>:</p>
<table>
<thead>
<tr>
<th><code>@nestjs/axios</code></th>
<th><code>@nestjs/http-client</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>HttpModule.register()</code> with <code>baseURL</code></td>
<td><code>HttpClientModule.register()</code> with <code>baseUrl</code></td>
</tr>
<tr>
<td><code>HttpModule.registerAsync()</code></td>
<td><code>HttpClientModule.registerAsync()</code>, which also takes a <code>name</code></td>
</tr>
<tr>
<td><code>HttpModuleOptionsFactory</code> with <code>createHttpOptions()</code></td>
<td><code>HttpClientOptionsFactory</code> with <code>createHttpClientOptions()</code></td>
</tr>
<tr>
<td><code>extraProviders</code> in <code>registerAsync()</code></td>
<td>A module that exports the providers, passed in <code>imports</code></td>
</tr>
<tr>
<td>One <code>HttpService</code> per importing module</td>
<td>Named clients, injected with <code>@InjectHttpClient(name)</code></td>
</tr>
<tr>
<td><code>HttpService</code> methods, which return Observables</td>
<td><code>HttpClient</code> methods, which return Promises</td>
</tr>
<tr>
<td><code>firstValueFrom(this.httpService.get(url))</code></td>
<td><code>await this.http.get(url)</code></td>
</tr>
<tr>
<td><code>post(url, data)</code></td>
<td><code>post(url, options)</code>, with the data in <code>json</code> (or <code>body</code>)</td>
</tr>
<tr>
<td><code>params</code> in the request config</td>
<td><code>query</code>. Arrays repeat the key, where Axios writes <code>key[]=</code>. In <code>@nestjs/http-client</code>, <code>params</code> fills <code>:name</code> path segments, and throws for a key that matches none.</td>
</tr>
<tr>
<td><code>response.headers['etag']</code></td>
<td><code>response.headers.get('etag')</code></td>
</tr>
<tr>
<td><code>AxiosError</code> with <code>error.response?.status</code></td>
<td><code>HttpResponseError</code> with <code>error.status</code> and <code>error.body</code></td>
</tr>
<tr>
<td><code>error.code === 'ECONNABORTED'</code></td>
<td><code>HttpTimeoutError</code></td>
</tr>
<tr>
<td><code>validateStatus: () =&gt; true</code></td>
<td><code>throwOnHttpError: false</code></td>
</tr>
<tr>
<td><code>axiosRef</code> (the Axios instance)</td>
<td>No underlying instance. Use the client's options, or pass a custom function as <code>fetch</code>.</td>
</tr>
<tr>
<td><code>axiosRef.interceptors.request.use()</code> and <code>response.use()</code></td>
<td><code>interceptors</code>, with one function for both the request and the response</td>
</tr>
<tr>
<td><code>httpsAgent</code> or <code>proxy</code></td>
<td><code>dispatcher</code>, an undici <code>Agent</code> or <code>ProxyAgent</code></td>
</tr>
<tr>
<td><code>maxRedirects: 0</code></td>
<td><code>redirect: 'manual'</code></td>
</tr>
<tr>
<td>No retries, unless you add <code>axios-retry</code></td>
<td>Retries on by default for idempotent methods. <code>retry: false</code> restores the Axios behavior.</td>
</tr>
<tr>
<td><code>timeout</code> for the whole request</td>
<td><code>timeout</code> per attempt, also as a string such as <code>'5s'</code></td>
</tr>
<tr>
<td><code>onUploadProgress</code>, <code>onDownloadProgress</code></td>
<td>No equivalent. Count the bytes of a stream instead.</td>
</tr>
</tbody></table>
`
})
