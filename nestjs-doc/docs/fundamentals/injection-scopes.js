registerDocument("/fundamentals/injection-scopes", {
  ko: `<p>다른 프로그래밍 언어 배경에서 온 경우, Nest에서 배우기 위해 놀라울 수 있습니다, 거의 모든 것은 들어오는 요청에 따라 공유됩니다 : 데이터베이스에 연결 풀, 글로벌 상태와 단일 톤 서비스, 등. Node.js는 다중 스레드 stateless request/response 모델을 따르지 않습니다. 모든 요청은 별도의 스레드로 처리됩니다. Singleton 인스턴스를 사용하여 Nest 애플리케이션에서 완전히 안전합니다.</p>
<p>그러나 요청 기반 수명이 원하는 행동, 예를 들어, GraphQL 애플리케이션에서 per-request 캐싱, 요청 추적 및 멀티 텐시브가 있습니다. 주입 범위는 당신이 필요로 하는 프로바이더 일생을 얻게 합니다.</p>
<h2 id="provider-scope">프로바이더 범위</h2>
<p>프로바이더는 뒤에 오는 범위의 무엇이든이 있을 수 있습니다:</p>
<table>
<tr>
<td><code>DEFAULT</code></td>
<td>프로바이더의 단일 인스턴스는 전체 애플리케이션을 통해 공유됩니다. 인스턴스 수명은 애플리케이션 수명주기에 직접 연결됩니다. 애플리케이션이 부트 스트랩을 가지고되면, 모든 단일 톤 프로바이더는 즉시되었습니다. Singleton 범위는 기본값입니다.</td>
</tr>
<tr>
<td><code>REQUEST</code></td>
<td>프로바이더의 새로운 인스턴스는 각 수신 요청에 대해 독점적으로 생성됩니다. 요청이 처리 된 후 인스턴스는 쓰레기 수집됩니다.</td>
</tr>
<tr>
<td><code>TRANSIENT</code></td>
<td>소비자를 대상으로 한 소비자는 개인적으로 공유되지 않습니다. 소비자는 소비자가 새로운 전용 인스턴스를 수신하는 것을 거부합니다.</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> Singleton 범위는 대부분의 사용 사례를 권장합니다. 소비자와 요청에 따라 공유 프로바이더는 인스턴스가 캐시 될 수 있음을 의미합니다. 초기화는 애플리케이션 시작시에만 발생합니다.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>scope</code> 속성을 <code>@Injectable()</code> 데코레이터 옵션 객체로 전달하여 <code>scope</code>을 삽입하십시오.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {}</code></pre>
<p>마찬가지로, <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>, 프로바이더 등록의 긴 손으로 <code>scope</code> 속성을 설정:</p>
<pre data-lang="typescript"><code>{
  provide: 'CACHE_MANAGER',
  useClass: CacheManager,
  scope: Scope.TRANSIENT,
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>@nestjs/common</code>에서 <code>Scope</code> enum을 가져갑니다.</p>
</blockquote>
<p>Singleton <code>scope</code>는 기본적으로 선언되지 않습니다. 단 하나톤-경쟁으로 프로바이더를 선언하려는 경우 <code>scope</code> 속성의 <code>Scope.DEFAULT</code> 값을 사용하십시오.</p>
<blockquote>
<p>NestJS v12, WebSocket Gateways 지원 요청-경쟁 프로바이더와 함께 시작. 범위는 소켓 연결에 연결되며 단일 메시지가 아닙니다. 요청시의 게이트웨이를 참조하십시오. <a href="#/websockets/gateways#request-scoped-gateways">↗ Request-scoped gateways</a></p>
</blockquote>
<blockquote>
<p>공지 일부 프로바이더는 단일 톤으로 작동하며 Passport 전략 또는 Cron 컨트롤러와 같은 요청-경쟁 프로바이더를 사용하지 않아야합니다. <a href="#/recipes/passport#request-scoped-strategies">↗ Passport strategies</a></p>
</blockquote>
<h2 id="controller-scope">컨트롤러 범위</h2>
<p>컨트롤러는 컨트롤러에 선언된 모든 라우트 핸들러에 적용할 수 있는 범위도 있습니다. 프로바이더 범위와 같은, 관제사의 범위는 그것의 일생을 선언합니다. 요청시경로 컨트롤러의 경우, 요청시 처리된 경우, 새 인스턴스는 각 inbound 요청 및 쓰레기 수집을 위해 생성됩니다.</p>
<p><code>ControllerOptions</code> 객체의 <code>scope</code> 속성을 가진 Declare 컨트롤러 <code>scope</code> :</p>
<pre data-lang="typescript"><code>@Controller({
  path: 'cats',
  scope: Scope.REQUEST,
})
export class CatsController {}</code></pre>
<blockquote>
<p>경고 관제사는 <code>DEFAULT</code>와 <code>REQUEST</code> 범위만 지원합니다. 다른 클래스가 컨트롤러를 주입하지 않고 <code>Scope.TRANSIENT</code>를 사용하면 결코 건설되지 않습니다. NestJS v12.7부터 Nest는 시작시 경고를 기록합니다.</p>
</blockquote>
<h2 id="scope-hierarchy">Scope hierarchy</h2>
<p><code>REQUEST</code> 범위는 주입 사슬을 거품이 입니다. 요청경로 프로바이더에 달려 있는 관제사는 자체 요구경로 입니다.</p>
<p>다음 의존성 그래프를 고려하십시오 : <code>CatsController &lt;- CatsService &lt;- CatsRepository</code>. <code>CatsService</code>가 요청시(다른 사람은 기본 단색)인 <code>CatsController</code>가 요청시(경로)가 인젝트 서비스에 따라 달라집니다. <code>CatsRepository</code>, <code>CatsService</code>에 의존하지 않는 단일 톤의 ROI를 유지.</p>
<p>Transient-scoped 종속은 그 패턴을 따르지 않습니다. 단일 톤-경도 <code>DogsService</code>이 일시적인 <code>LoggerService</code> 프로바이더를 주입하면 신선한 인스턴스를받습니다. 그러나 <code>DogsService</code>은 싱글 톤-스코프를 유지하므로 <code>DogsService</code>의 새로운 인스턴스에 해결하지 않습니다. 행동을 원하면 <code>DogsService</code>을 <code>TRANSIENT</code>로 표시하고 있습니다.</p>
<h2 id="request-provider">요청 프로바이더</h2>
<p>HTTP 서버 기반 애플리케이션 (예: <code>@nestjs/platform-express</code> 또는 <code>@nestjs/platform-fastify</code>)를 사용하여 요청시 원본 요청 객체에 대한 참조를 할 수 있습니다. 이렇게하려면 <code>REQUEST</code> 객체를 주입합니다.</p>
<p><code>REQUEST</code> 프로바이더는 확실히 요청-경로, 그래서 당신은 그것을 사용 할 때 <code>REQUEST</code> 범위를 명시적으로 지정할 필요가 없습니다 (당신이 할 경우, 그것은 함정). 요청시 프로바이더에 의존하는 모든 프로바이더는 요청 범위를 자동으로 채택하고이 행동은 변경 될 수 없습니다.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {
  constructor(@Inject(REQUEST) private request: Request) {}
}</code></pre>
<p>플랫폼과 프로토콜 차이를 밑으로 하기 때문에, microservice 또는 <a href="#/graphql/quick-start">GraphQL</a> 애플리케이션에서 약간의 inbound 요청에 액세스할 수 있습니다. GraphQL 애플리케이션에서 <code>REQUEST</code> 대신 <code>CONTEXT</code>을 주입하십시오.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, Inject } from '@nestjs/common';
import { CONTEXT } from '@nestjs/graphql';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {
  constructor(@Inject(CONTEXT) private context) {}
}</code></pre>
<p><code>context</code> 값을 <code>GraphQLModule</code>로 구성하여 <code>request</code>를 속성으로 포함시킵니다.</p>
<h2 id="inquirer-provider">Inquirer 프로바이더</h2>
<p>프로바이더가 건설되었는지 클래스를 얻으려면, 예를 들어, 로깅 또는 메트릭스 프로바이더에서 <code>INQUIRER</code> 토큰을 주입하십시오.</p>
<pre data-lang="typescript"><code>import { Inject, Injectable, Scope } from '@nestjs/common';
import { INQUIRER } from '@nestjs/core';

@Injectable({ scope: Scope.TRANSIENT })
export class HelloService {
  constructor(@Inject(INQUIRER) private parentClass: object) {}

  sayHello(message: string) {
    console.log(\`\${this.parentClass?.constructor?.name}: \${message}\`);
  }
}</code></pre>
<p>그런 다음 다음과 같이 사용하십시오:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { HelloService } from './hello.service.js';

@Injectable()
export class AppService {
  constructor(private helloService: HelloService) {}

  getRoot(): string {
    this.helloService.sayHello('My name is getRoot');

    return 'Hello world!';
  }
}</code></pre>
<p>위의 예에서 <code>AppService#getRoot</code>이 호출되면 <code>"AppService: My name is getRoot"</code>는 콘솔에 로그인됩니다.</p>
<h2 id="performance">(주)에이치</h2>
<p>의뢰인은 신청 성과에 영향을 줍니다. Nest 캐시는 가능한 한 많은 메타 데이터로, 여전히 각 요청에 따라 클래스의 인스턴스를 만들 필요가 있습니다. 평균 응답 시간과 전반적인 벤치 마크 결과를 느리게합니다. 프로바이더가 요청을 받지 못하면, 우리는 강력하게 기본 단일 톤 범위를 사용하는 것이 좋습니다.</p>
<blockquote>
<p><strong>Hint</strong> 요청면 프로바이더를 사용하는 제대로 설계 된 애플리케이션은 ~5% 이상으로 대기 시간을 증가하지 않아야합니다.</p>
</blockquote>
<p>많은 프로바이더는 현재 요청에 속한 값을 읽는 경우에만 요구됩니다: 정통한 사용자, tenant, 또는 locale. <code>AsyncLocalStorage</code>에 기반한 각 리퀘스트 저장소는 단일 톤을 유지하고 HTTP 핸들러, 마이크로서비스 메시지 핸들러 및 큐 작업에서 같은 방법을 작동합니다. 애플리케이션이 <a href="#/observability/overview">NestJS Observe</a>를 사용하는 경우, 이미 모든 요청, 메시지 및 작업에 대한 저장소를 유지하십시오. <code>TracerService.setAttribute()</code>로 작성하고 <code>getAttribute()</code>로 어떤 하위 스트림을 읽을 수 있으며, 범위 변경 및 유지 보수를 위해 자신의 상점이 없습니다. 세부 사항 및 대안에 대한 Async 로컬 저장소를 참조하십시오. <a href="#/recipes/async-local-storage#nestjs-observe">↗ 비동기 로컬 스토리지</a></p>
<h2 id="durable-providers">튼튼한 프로바이더</h2>
<p>이전 섹션에서 언급했듯이, 요청면 프로바이더는 최소 1개의 요청면 프로바이더가 있기 때문에 대기 시간을 늘릴 수 있습니다 (컨트롤러 인스턴스로 주입되거나, 그 프로바이더 중 하나에) 컨트롤러 요청면을 만들 수 있습니다. 컨트롤러는 각 개별 요청 및 쓰레기 수집 후 재조합(instantiated)해야 합니다. 즉, 30k 요청이 병렬로, 30k ephemeral 인스턴스 컨트롤러 (그리고 그 요청-경우 프로바이더)가 있습니다.</p>
<p>대부분의 프로바이더가 (데이터베이스 연결 또는 로그 서비스의 간격)에 따라 가장 일반적인 프로바이더가 요청 된 경우, 모든 프로바이더는 요청 된 것으로 간주됩니다. 이 다중 계층 애플리케이션에 도전을 제기 할 수 있습니다, 특히 중앙 요청을 통해 "데이터 소스" 프로바이더와 함께 그들은 요청 객체에서 헤더 또는 토큰을 읽고, 그들의 값에 따라, 해당 데이터베이스 연결 또는 그 10 년 동안 스키마를 검색합니다.</p>
<p>예를 들어, 애플리케이션을 10 다른 고객에 의해 사용 하도록 합니다. 각 고객은 자체 전용 데이터 소스를 가지고 있으며 고객 A가 고객 B의 데이터베이스에 도달 할 수 있도록 원합니다. 이를 달성하기 위한 한 가지 방법은 요청 객체에서 "현재 고객"을 결정하는 요청된 "data source" 프로바이더를 선언하고 해당 데이터베이스를 검색하는 것입니다. 이 접근법은 몇 분 안에 멀티텐트 애플리케이션으로 전환합니다. 그것의 중요한 downside는 신청의 성분의 큰 부분이 "data source" 프로바이더에 의지할 가능성이 있다는 것을, 그래서 그들은 당신의 신청의 성과를 degrades 하는 요청경로 되기 때문에.</p>
<p>10명의 고객으로, 당신은 대신에 10의 개인적인 <a href="#/fundamentals/module-ref#resolving-scoped-providers">DI sub-trees</a>가, 요구 당 각 나무를 recreating 보다는 오히려 고객 당 하나 있을 수 있었습니다. 프로바이더가 각 요청에 정말 독특하고 있는 모든 속성에 의존하지 않는 경우 (예: 요청 UUID), 하지만 당신이 집계 (classify) 요청을 할 수 있는 특정 속성에, 모든 들어오는 요청에 DI 하위 트리를 재구성하는 이유가 없습니다.</p>
<p>이것은 튼튼한 프로바이더가 들어있는 곳이다.</p>
<p>의 프로바이더를 내구성으로 플래그링하기 전에, 당신은 그 "일반 요청 속성"이 무엇인지 말해주는 전략을 등록해야하며 그룹 요청, 즉, 해당 DI 하위 트리와 함께 동료를 제공합니다.</p>
<pre data-lang="typescript"><code>import {
  HostComponentInfo,
  ContextId,
  ContextIdFactory,
  ContextIdStrategy,
} from '@nestjs/core';
import type { Request } from 'express';

const tenants = new Map&lt;string, ContextId&gt;();

export class AggregateByTenantContextIdStrategy implements ContextIdStrategy {
  attach(contextId: ContextId, request: Request) {
    const tenantId = request.headers['x-tenant-id'] as string;
    let tenantSubTreeId: ContextId;

    if (tenants.has(tenantId)) {
      tenantSubTreeId = tenants.get(tenantId);
    } else {
      tenantSubTreeId = ContextIdFactory.create();
      tenants.set(tenantId, tenantSubTreeId);
    }

    // If tree is not durable, return the original "contextId" object
    return (info: HostComponentInfo) =&gt;
      info.isTreeDurable ? tenantSubTreeId : contextId;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 요구 범위, 주입 사슬을 위로 거품이 입니다. B에 따라 내구성이 뛰어나면, 불확실하게 내구성이 뛰어나고 다른 모든 요구경화 의존도가 내구성이 뛰어나다 (A가 <code>Scope.REQUEST</code> 및 내구성으로 명시되지 않는 한). false).</p>
</blockquote>
<blockquote>
<p>이 전략은 많은 10명의 참가자들과 함께 적용되지 않습니다.</p>
</blockquote>
<p>첨부 파일에서 반환된 값은 주어진 호스트를 위해 사용할 수 있는 컨텍스트 식별자를 말합니다. 이 경우, 우리는 10antSubTreeId가 원래 대신 사용되어야한다는 것을 지정합니다. 호스트 구성 요소 (예 : 요청면 컨트롤러)가 튼튼한 (아래로 내구성이 있는지 알아볼 수 있습니다). 또한 위의 예에서, 페이로드가 등록되지 않습니다 (ReQUEST / <code>CONTEXT</code> 프로바이더가 "root", 즉, 하위 트리의 부모).</p>
<p>내구성이 있는 나무에 대한 페이로드를 등록하려면 다음 건설을 사용하십시오.</p>
<pre data-lang="typescript"><code>// The return of \`AggregateByTenantContextIdStrategy#attach\` method:
return {
  resolve: (info: HostComponentInfo) =&gt;
    info.isTreeDurable ? tenantSubTreeId : contextId,
  payload: { tenantId },
};</code></pre>
<p>이제 <code>@Inject(REQUEST)</code> / <code>@Inject(CONTEXT)</code>을 사용하여 <code>REQUEST</code> 프로바이더 (또는 <code>CONTEXT</code> for GraphQL 애플리케이션)를 주입 할 때마다 <code>payload</code> 객체가 주입됩니다 (싱글 속성, <code>tenantId</code>,이 경우).</p>
<blockquote>
<p>경고 제어기 또는 게이트웨이가 요청을 처리 할 때 내구성이 높을 때 <code>REQUEST</code>은 요청을 포함하여 모든 프로바이더의 <code>payload</code>이며, 요구 된 가드, 인터셉터 및 내구성이 없습니다. <a href="#/fundamentals/execution-context">ExecutionContext</a>에서 요청을 읽으십시오.</p>
</blockquote>
<p><code>payload</code>의 속성은 같은 이름의 속성을 대체하는 요청 객체에 복사되지 않는 프로바이더를 위해. 요청이 <code>tenantId</code>와 같은 사용되지 않는 이름을 선택하십시오.</p>
<p>이 전략을 가진, 코드를 어디에서나 등록하십시오 (세계적으로 적용), <code>main.ts</code> 파일에서 예를 들어,:</p>
<pre data-lang="typescript"><code>ContextIdFactory.apply(new AggregateByTenantContextIdStrategy());</code></pre>
<blockquote>
<p><code>ContextIdFactory</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>등록이 완료되면, 모든 요청이 애플리케이션을 조회하기 전에 발생하면, 모든 것이 의도대로 작동합니다.</p>
<p>마지막으로, <code>durable</code> 프로바이더로 정기적인 프로바이더를 돌려, <code>true</code>에 <code>durable</code> 플래그를 설정하고 <code>Scope.REQUEST</code>에 범위를 변경합니다. Nest는 <code>Scope.REQUEST</code>과 명시적으로 선언된 프로바이더에서만 <code>durable</code> 플래그를 읽습니다. 요청시 만 불허하게도 (정신을 통해)는 그 의존성에서 내구성을 강화하고, 위 힌트에 설명된대로 제공합니다.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST, durable: true })
export class CatsService {}</code></pre>
<p>마찬가지로, <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>, 프로바이더 등록의 긴 손으로 <code>durable</code> 속성을 설정:</p>
<pre data-lang="typescript"><code>{
  provide: 'foobar',
  useFactory: () =&gt; { ... },
  scope: Scope.REQUEST,
  durable: true,
}</code></pre>
<blockquote>
<p>완벽한 멀티텐트 애플리케이션에서 튼튼한 프로바이더를 위해 <strong>Hint</strong>, 하위 트리의 경계 숫자와 함께 Node.js에서 멀티텐트 SaaS 백엔드를 따르십시오. <a href="#/tutorials/multi-tenant-saas#give-each-organization-its-own-di-sub-tree">↗ Build a multi-tenant SaaS backend in Node.js</a></p>
</blockquote>
`,
  en: `<p>If you come from a different programming language background, you might be surprised to learn that in Nest, almost everything is shared across incoming requests: a connection pool to the database, singleton services with global state, and so on. Node.js doesn't follow the multi-threaded stateless request/response model, in which every request is processed by a separate thread. Using singleton instances is therefore fully <strong>safe</strong> in Nest applications.</p>
<p>However, there are edge cases where a request-based lifetime is the desired behavior, e.g., per-request caching in GraphQL applications, request tracking, and multi-tenancy. Injection scopes let you obtain the provider lifetime you need.</p>
<h2 id="provider-scope">Provider scope</h2>
<p>A provider can have any of the following scopes:</p>
<table>
<tr>
<td><code>DEFAULT</code></td>
<td>A single instance of the provider is shared across the entire application. The instance lifetime is tied directly to the application lifecycle. Once the application has bootstrapped, all singleton providers have been instantiated. Singleton scope is the default.</td>
</tr>
<tr>
<td><code>REQUEST</code></td>
<td>A new instance of the provider is created exclusively for each incoming <strong>request</strong>. The instance is garbage-collected after the request has been processed.</td>
</tr>
<tr>
<td><code>TRANSIENT</code></td>
<td>Transient providers are not shared across consumers. Each consumer that injects a transient provider receives a new, dedicated instance.</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> Singleton scope is <strong>recommended</strong> for most use cases. Sharing providers across consumers and across requests means that an instance can be cached, and its initialization occurs only once, during application startup.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>Specify injection scope by passing the <code>scope</code> property to the <code>@Injectable()</code> decorator options object:</p>
<pre data-lang="typescript"><code>import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {}</code></pre>
<p>Similarly, for <a href="#/fundamentals/custom-providers">custom providers</a>, set the <code>scope</code> property in the long-hand form of the provider registration:</p>
<pre data-lang="typescript"><code>{
  provide: 'CACHE_MANAGER',
  useClass: CacheManager,
  scope: Scope.TRANSIENT,
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Import the <code>Scope</code> enum from <code>@nestjs/common</code>.</p>
</blockquote>
<p>Singleton scope is the default and doesn't need to be declared. If you want to declare a provider as singleton-scoped explicitly, use the <code>Scope.DEFAULT</code> value for the <code>scope</code> property.</p>
<blockquote>
<p><strong>Hint</strong> Starting with NestJS v12, WebSocket gateways support request-scoped providers. The scope is tied to the socket connection, not to a single message. See <a href="#/websockets/gateways#request-scoped-gateways">Request-scoped gateways</a>.</p>
</blockquote>
<blockquote>
<p><strong>Notice</strong> Some providers must act as singletons and should not use request-scoped providers, like <a href="#/recipes/passport#request-scoped-strategies"><em>Passport strategies</em></a> or <em>Cron controllers</em>.</p>
</blockquote>
<h2 id="controller-scope">Controller scope</h2>
<p>Controllers can also have a scope, which applies to all route handlers declared in that controller. Like provider scope, the scope of a controller declares its lifetime. For a request-scoped controller, a new instance is created for each inbound request and garbage-collected once the request has been processed.</p>
<p>Declare controller scope with the <code>scope</code> property of the <code>ControllerOptions</code> object:</p>
<pre data-lang="typescript"><code>@Controller({
  path: 'cats',
  scope: Scope.REQUEST,
})
export class CatsController {}</code></pre>
<blockquote>
<p><strong>Warning</strong> Controllers support only the <code>DEFAULT</code> and <code>REQUEST</code> scopes. No other class injects a controller, so one with <code>Scope.TRANSIENT</code> is never constructed. Starting with NestJS v12.7, Nest logs a warning for it at startup.</p>
</blockquote>
<h2 id="scope-hierarchy">Scope hierarchy</h2>
<p>The <code>REQUEST</code> scope bubbles up the injection chain. A controller that depends on a request-scoped provider is itself request-scoped.</p>
<p>Consider the following dependency graph: <code>CatsController &lt;- CatsService &lt;- CatsRepository</code>. If <code>CatsService</code> is request-scoped (and the others are default singletons), <code>CatsController</code> becomes request-scoped, because it depends on the injected service. <code>CatsRepository</code>, which doesn't depend on <code>CatsService</code>, remains singleton-scoped.</p>
<p>Transient-scoped dependencies don't follow that pattern. If a singleton-scoped <code>DogsService</code> injects a transient <code>LoggerService</code> provider, it receives a fresh instance of it. However, <code>DogsService</code> stays singleton-scoped, so injecting it anywhere does <em>not</em> resolve to a new instance of <code>DogsService</code>. If you want that behavior, explicitly mark <code>DogsService</code> as <code>TRANSIENT</code> as well.</p>
<h2 id="request-provider">Request provider</h2>
<p>In an HTTP server-based application (e.g., using <code>@nestjs/platform-express</code> or <code>@nestjs/platform-fastify</code>), you may want to access a reference to the original request object when using request-scoped providers. To do so, inject the <code>REQUEST</code> object.</p>
<p>The <code>REQUEST</code> provider is inherently request-scoped, so you don't need to specify the <code>REQUEST</code> scope explicitly when using it (if you do, it is disregarded). Any provider that relies on a request-scoped provider automatically adopts request scope, and this behavior cannot be changed.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {
  constructor(@Inject(REQUEST) private request: Request) {}
}</code></pre>
<p>Because of underlying platform and protocol differences, you access the inbound request slightly differently in microservice or GraphQL applications. In <a href="#/graphql/quick-start">GraphQL</a> applications, inject <code>CONTEXT</code> instead of <code>REQUEST</code>:</p>
<pre data-lang="typescript"><code>import { Injectable, Scope, Inject } from '@nestjs/common';
import { CONTEXT } from '@nestjs/graphql';

@Injectable({ scope: Scope.REQUEST })
export class CatsService {
  constructor(@Inject(CONTEXT) private context) {}
}</code></pre>
<p>Then configure your <code>context</code> value (in the <code>GraphQLModule</code>) to contain <code>request</code> as a property.</p>
<h2 id="inquirer-provider">Inquirer provider</h2>
<p>To get the class in which a provider was constructed, e.g., in logging or metrics providers, inject the <code>INQUIRER</code> token:</p>
<pre data-lang="typescript"><code>import { Inject, Injectable, Scope } from '@nestjs/common';
import { INQUIRER } from '@nestjs/core';

@Injectable({ scope: Scope.TRANSIENT })
export class HelloService {
  constructor(@Inject(INQUIRER) private parentClass: object) {}

  sayHello(message: string) {
    console.log(\`\${this.parentClass?.constructor?.name}: \${message}\`);
  }
}</code></pre>
<p>Then use it as follows:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { HelloService } from './hello.service.js';

@Injectable()
export class AppService {
  constructor(private helloService: HelloService) {}

  getRoot(): string {
    this.helloService.sayHello('My name is getRoot');

    return 'Hello world!';
  }
}</code></pre>
<p>In the example above, when <code>AppService#getRoot</code> is called, <code>"AppService: My name is getRoot"</code> is logged to the console.</p>
<h2 id="performance">Performance</h2>
<p>Request-scoped providers affect application performance. Although Nest caches as much metadata as possible, it still has to create an instance of your class on each request, which slows down your average response time and overall benchmark results. Unless a provider must be request-scoped, we strongly recommend using the default singleton scope.</p>
<blockquote>
<p><strong>Hint</strong> A properly designed application that uses request-scoped providers should not see latency increase by more than ~5%.</p>
</blockquote>
<p>Many providers are request-scoped only to read a value that belongs to the current request: the authenticated user, the tenant, or a locale. For that, a per-request store based on <code>AsyncLocalStorage</code> keeps every provider a singleton and works the same way in HTTP handlers, microservice message handlers, and queue jobs. If your application uses <a href="#/observability/overview">NestJS Observe</a>, it already keeps such a store for every request, message, and job it instruments: write to it with <code>TracerService.setAttribute()</code> and read from anywhere downstream with <code>getAttribute()</code>, with no scope changes and no store of your own to maintain. See <a href="#/recipes/async-local-storage#nestjs-observe">Async local storage</a> for details and the alternatives.</p>
<h2 id="durable-providers">Durable providers</h2>
<p>As mentioned in the previous section, request-scoped providers may increase latency, because having at least one request-scoped provider (injected into the controller instance, or deeper, into one of its providers) makes the controller request-scoped as well. The controller must then be recreated (instantiated) for each individual request and garbage-collected afterward. For, say, 30k requests in parallel, there are 30k ephemeral instances of the controller (and its request-scoped providers).</p>
<p>If a common provider that most providers depend on (think of a database connection or a logger service) is request-scoped, all of those providers automatically become request-scoped as well. This can pose a challenge in <strong>multi-tenant applications</strong>, especially those with a central request-scoped "data source" provider that reads headers or a token from the request object and, based on their values, retrieves the corresponding database connection or schema for that tenant.</p>
<p>For instance, suppose your application is used by 10 different customers. Each customer has its <strong>own dedicated data source</strong>, and you want to make sure customer A can never reach customer B's database. One way to achieve this is to declare a request-scoped "data source" provider that determines the "current customer" from the request object and retrieves the corresponding database. This approach turns your application into a multi-tenant application in a few minutes. Its major downside is that a large part of your application's components likely rely on the "data source" provider, so they implicitly become request-scoped, which degrades your application's performance.</p>
<p>With only 10 customers, you could instead have 10 individual <a href="#/fundamentals/module-ref#resolving-scoped-providers">DI sub-trees</a>, one per customer, rather than recreating each tree per request. If your providers don't rely on any property that's truly unique to each request (e.g., a request UUID), but on specific attributes that let you aggregate (classify) requests, there's no reason to <em>recreate the DI sub-tree</em> on every incoming request.</p>
<p>This is where <strong>durable providers</strong> come in.</p>
<p>Before flagging providers as durable, you must register a <strong>strategy</strong> that tells Nest what those "common request attributes" are, and provides the logic that groups requests, i.e., associates them with their corresponding DI sub-trees.</p>
<pre data-lang="typescript"><code>import {
  HostComponentInfo,
  ContextId,
  ContextIdFactory,
  ContextIdStrategy,
} from '@nestjs/core';
import type { Request } from 'express';

const tenants = new Map&lt;string, ContextId&gt;();

export class AggregateByTenantContextIdStrategy implements ContextIdStrategy {
  attach(contextId: ContextId, request: Request) {
    const tenantId = request.headers['x-tenant-id'] as string;
    let tenantSubTreeId: ContextId;

    if (tenants.has(tenantId)) {
      tenantSubTreeId = tenants.get(tenantId);
    } else {
      tenantSubTreeId = ContextIdFactory.create();
      tenants.set(tenantId, tenantSubTreeId);
    }

    // If tree is not durable, return the original "contextId" object
    return (info: HostComponentInfo) =&gt;
      info.isTreeDurable ? tenantSubTreeId : contextId;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Like request scope, durability bubbles up the injection chain. If A depends on B, which is flagged as <code>durable</code>, A implicitly becomes durable too, provided that all of A's other request-scoped dependencies are durable as well (and unless A is explicitly declared with <code>Scope.REQUEST</code> and <code>durable: false</code>).</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> This strategy is not ideal for applications with a large number of tenants.</p>
</blockquote>
<p>The value returned from the <code>attach</code> method tells Nest which context identifier to use for a given host. In this case, we specify that <code>tenantSubTreeId</code> should be used instead of the original, auto-generated <code>contextId</code> object when the host component (e.g., a request-scoped controller) is flagged as durable (you'll learn how to mark providers as durable below). Also, in the example above, <strong>no payload</strong> is registered (the payload being the <code>REQUEST</code>/<code>CONTEXT</code> provider that represents the "root", i.e., the parent of the sub-tree).</p>
<p>To register the payload for a durable tree, use the following construction instead:</p>
<pre data-lang="typescript"><code>// The return of \`AggregateByTenantContextIdStrategy#attach\` method:
return {
  resolve: (info: HostComponentInfo) =&gt;
    info.isTreeDurable ? tenantSubTreeId : contextId,
  payload: { tenantId },
};</code></pre>
<p>Now, whenever you inject the <code>REQUEST</code> provider (or <code>CONTEXT</code> for GraphQL applications) with <code>@Inject(REQUEST)</code>/<code>@Inject(CONTEXT)</code>, the <code>payload</code> object is injected (consisting of a single property, <code>tenantId</code>, in this case).</p>
<blockquote>
<p><strong>Warning</strong> When the controller or gateway that handles a request is durable, <code>REQUEST</code> is the <code>payload</code> for every provider of that request, including request-scoped guards, interceptors, and pipes that aren't durable. Read the request from the <a href="#/fundamentals/execution-context"><code>ExecutionContext</code></a> there.</p>
</blockquote>
<p>For providers that aren't durable, the properties of the <code>payload</code> are copied onto the request object, where they replace properties of the same name. Choose names that the request doesn't use, such as <code>tenantId</code>.</p>
<p>With this strategy in place, register it anywhere in your code (it applies globally), e.g., in the <code>main.ts</code> file:</p>
<pre data-lang="typescript"><code>ContextIdFactory.apply(new AggregateByTenantContextIdStrategy());</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ContextIdFactory</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>As long as the registration occurs before any request hits your application, everything works as intended.</p>
<p>Finally, to turn a regular provider into a durable provider, set the <code>durable</code> flag to <code>true</code> and change its scope to <code>Scope.REQUEST</code>. Nest reads the <code>durable</code> flag only on providers explicitly declared with <code>Scope.REQUEST</code>; a provider that is request-scoped only implicitly (through its dependencies) derives its durability from those dependencies, as described in the hint above.</p>
<pre data-lang="typescript"><code>import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST, durable: true })
export class CatsService {}</code></pre>
<p>Similarly, for <a href="#/fundamentals/custom-providers">custom providers</a>, set the <code>durable</code> property in the long-hand form of the provider registration:</p>
<pre data-lang="typescript"><code>{
  provide: 'foobar',
  useFactory: () =&gt; { ... },
  scope: Scope.REQUEST,
  durable: true,
}</code></pre>
<blockquote>
<p><strong>Hint</strong> For durable providers in a complete multi-tenant application, with a bounded number of sub-trees, follow <a href="#/tutorials/multi-tenant-saas#give-each-organization-its-own-di-sub-tree">Build a multi-tenant SaaS backend in Node.js</a>.</p>
</blockquote>
`
})
