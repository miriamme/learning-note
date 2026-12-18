registerDocument("/fundamentals/execution-context", {
  ko: `<p>Nest는 여러 애플리케이션 컨텍스트(예: HTTP 서버 기반, 마이크로서비스 및 WebSockets 애플리케이션 컨텍스트)에서 함수를 작성하는 데 도움이 되는 몇 가지 유틸리티 클래스를 제공합니다. 이 유틸리티는 현재 실행 상황에 대한 정보를 제공합니다. 일반 <a href="#/guards">가드</a>, 필터 및 컨트롤러, 방법 및 실행 상황에 걸쳐 작동되는 상호ceptors를 구축하는 데 사용할 수 있습니다. <a href="#/exception-filters">↗ filters</a> <a href="#/interceptors">↗ interceptors</a></p>
<p>두 개의 그런 클래스를 다룹니다. <code>ArgumentsHost</code>과 <code>ExecutionContext</code>.</p>
<h2 id="argumentshost-class">ArgumentsHost 클래스</h2>
<p><code>ArgumentsHost</code> 클래스는 핸들러로 전달되는 인수를 검색하는 방법을 제공합니다. 적절한 컨텍스트 (예, HTTP, RPC (microservice) 또는 WebSockets)를 선택하여 인수를 검색합니다. 프레임워크는 <code>ArgumentsHost</code>의 인스턴스를 제공하므로 일반적으로 <code>host</code> 매개 변수로 참조되어, 여기서 액세스 할 수 있습니다. 예를 들어, 예외 필터의 <code>catch()</code> 방법은 <code>ArgumentsHost</code> 인스턴스로 호출됩니다. <a href="#/exception-filters#arguments-host">↗ exception filter</a></p>
<p><code>ArgumentsHost</code>은 핸들러의 인수를 통해 요약 역할을 합니다. 예를 들어, HTTP 서버 애플리케이션 (<code>@nestjs/platform-express</code>가 사용중인 경우), <code>host</code> 객체는 <code>[request, response, next]</code> 배열을 캡슐화합니다. <code>request</code>는 <code>request</code> 객체이며 <code>response</code>는 <code>response</code> 객체이며 <code>next</code>은 애플리케이션 <code>request</code>-<code>response</code> 사이클을 제어하는 함가져오기니다. <a href="#/graphql/quick-start">GraphQL</a> 애플리케이션에 대한 다른 한편, <code>host</code> 객체는 <code>[root, args, context, info]</code> 배열을 포함합니다.</p>
<h2 id="current-application-context">현재 애플리케이션 컨텍스트</h2>
<p>일반 <a href="#/guards">가드</a>, 필터, 여러 애플리케이션 컨텍스트를 실행하는 것을 의미하는 <a href="#/interceptors">인터셉터</a>를 구축할 때, 현재 진행중인 애플리케이션의 유형을 결정하는 방법이 필요합니다. 이를 위한 <code>ArgumentsHost</code>의 <code>getType()</code> 메소드를 사용합니다. <code>'http'</code>, <code>'rpc'</code>, 또는 <code>'ws'</code>를 박스에서 반환하고 <code>@nestjs/graphql</code>과 같은 패키지는 자신의 유형을 추가합니다. <a href="#/exception-filters">↗ filters</a></p>
<pre data-lang="typescript"><code>if (host.getType() === 'http') {
  // do something that is only important in the context of regular HTTP requests (REST)
} else if (host.getType() === 'rpc') {
  // do something that is only important in the context of microservice requests
} else if (host.getType&lt;GqlContextType&gt;() === 'graphql') {
  // do something that is only important in the context of GraphQL requests
}</code></pre>
<blockquote>
<p><code>GqlContextType</code> 타입은 <code>@nestjs/graphql</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>애플리케이션 유형으로, 당신은 아래에 보이는 것과 같이 더 일반적인 성분을, 쓸 수 있습니다.</p>
<h2 id="host-handler-arguments">Host handler 인수</h2>
<p>핸들러에 전달되는 인수의 배열을 검색하는 방법은 호스트 객체의 <code>getArgs()</code> 방법입니다.</p>
<pre data-lang="typescript"><code>const [req, res, next] = host.getArgs();</code></pre>
<p><code>getArgByIndex()</code> 메소드를 사용하여 인덱스로 특정 인수를 pluck 할 수 있습니다.</p>
<pre data-lang="typescript"><code>const request = host.getArgByIndex(0);
const response = host.getArgByIndex(1);</code></pre>
<p>이 예제는 일반적으로 권장되지 않은 인덱스의 요청 및 응답 객체를 검색합니다. 이 예제는 특정 실행 상황에 대한 애플리케이션을 결합하기 때문입니다. 대신, 당신은 더 강력하고 재사용 할 수 있는 코드를 만들 수 있습니다 <code>host</code> 객체의 유틸리티 방법 중 하나를 사용하여 적절한 애플리케이션 컨텍스트로 전환. context Switch 유틸리티 방법은 아래에서 표시됩니다.</p>
<pre data-lang="typescript"><code>/**
 * Switch context to RPC.
 */
switchToRpc(): RpcArgumentsHost;
/**
 * Switch context to HTTP.
 */
switchToHttp(): HttpArgumentsHost;
/**
 * Switch context to WebSockets.
 */
switchToWs(): WsArgumentsHost;</code></pre>
<p><code>switchToHttp()</code> 메서드를 사용하여 이전 예제를 다시 작성합시다. <code>host.switchToHttp()</code> 헬퍼 콜은 HTTP 애플리케이션 컨텍스트에 적합한 <code>HttpArgumentsHost</code> 객체를 반환합니다. <code>HttpArgumentsHost</code> 객체는 원하는 객체를 추출하기위한 두 가지 유용한 방법이 있습니다. 예를 들어, Express 타입의 인수로 Express 타입의 패스를 전달하므로, 메서드는 기본적으로 Express 객체를 입력합니다.</p>
<pre data-lang="typescript"><code>const ctx = host.switchToHttp();
const request = ctx.getRequest&lt;Request&gt;();
const response = ctx.getResponse&lt;Response&gt;();</code></pre>
<p>마찬가지로 <code>WsArgumentsHost</code>과 <code>RpcArgumentsHost</code>는 WebSockets 및 microservices 컨텍스트에서 적절한 객체를 반환하는 방법을 가지고 있습니다. 다음은 <code>WsArgumentsHost</code>의 방법입니다.</p>
<pre data-lang="typescript"><code>export interface WsArgumentsHost {
  /**
   * Returns the data object.
   */
  getData&lt;T&gt;(): T;
  /**
   * Returns the client object.
   */
  getClient&lt;T&gt;(): T;
}</code></pre>
<p>그리고 여기에 <code>RpcArgumentsHost</code>의 방법입니다:</p>
<pre data-lang="typescript"><code>export interface RpcArgumentsHost {
  /**
   * Returns the data object.
   */
  getData&lt;T&gt;(): T;

  /**
   * Returns the context object.
   */
  getContext&lt;T&gt;(): T;
}</code></pre>
<h2 id="executioncontext-class">ExecutionContext 클래스</h2>
<p><code>ExecutionContext</code>은 <code>ArgumentsHost</code>를 확장하여 현재 실행 프로세스에 대한 추가 세부 정보를 제공합니다. <code>ArgumentsHost</code>와 같은 Nest는 <code>ExecutionContext</code>의 인스턴스를 제공하여 가드 <code>canActivate()</code> 방법 및 인터셉터 <code>intercept()</code> 방법과 같은 필요한 곳에 제공합니다. 다음 방법을 제공합니다: <a href="#/guards#execution-context">↗ guard</a> <a href="#/interceptors#execution-context">↗ interceptor</a></p>
<pre data-lang="typescript"><code>export interface ExecutionContext extends ArgumentsHost {
  /**
   * Returns the type of the controller class which the current handler belongs to.
   */
  getClass&lt;T&gt;(): Type&lt;T&gt;;
  /**
   * Returns a reference to the handler (method) that will be invoked next in the
   * request pipeline.
   */
  getHandler(): Function;
}</code></pre>
<p><code>getHandler()</code> 메소드는 호출될 핸들러에 대한 참조를 반환합니다. <code>getClass()</code> 메소드는 이 핸들러가 속한 컨트롤러 클래스의 유형을 반환합니다. 예를 들어, HTTP 컨텍스트에서, 현재 처리된 요청이 <code>CatsController</code>에 있는 <code>create()</code> 메소드에 바인딩된 <code>POST</code> 요청이 생성된 경우 <code>getHandler()</code> 메소드에 대한 참조를 반환하고 <code>getClass()</code>는 <code>CatsController</code> 클래스를 반환합니다.</p>
<pre data-lang="typescript"><code>const methodKey = ctx.getHandler().name; // "create"
const className = ctx.getClass().name; // "CatsController"</code></pre>
<p>현재 클래스와 핸들러 방법 모두에 액세스는 큰 유연성을 제공합니다. 가장 중요한 것은, 당신이 읽을 수 있습니다, 가드 나 인터셉터 내에서, <code>Reflector#createDecorator</code> 또는 내장 <code>@SetMetadata()</code> 데코레이터로 만든 데코레이터에 의해 메타 데이터 세트. 다음 섹션은이 사용 사례를 커버합니다.</p>
<h2 id="reflection-and-metadata">반사 및 메타 데이터</h2>
<p>Nest는 <code>Reflector#createDecorator</code> 방식이나 내장 <code>@SetMetadata()</code> 데코레이터로 만든 데코레이터를 통해 사용자 정의 메타 데이터를 경로를 첨부합니다. 이 섹션은 두 가지 접근법을 비교하고 가드 나 인터셉터 내에서 메타 데이터를 액세스하는 방법을 보여줍니다.</p>
<p><code>Reflector#createDecorator</code>을 가진 강력한 유형의 데코레이터를 만들려면 유형의 인수를 지정하십시오. 예를 들어, 문자열의 배열을 인수로 가져 오는 <code>Roles</code> 데코레이터를 만들 수 있습니다.</p>
<pre data-lang='ts title="roles.decorator"'><code>import { Reflector } from '@nestjs/core';

export const Roles = Reflector.createDecorator&lt;string[]&gt;();</code></pre>
<p><code>Roles</code> 데코레이터는 <code>string[]</code> 타입의 단일 인수를 수행하는 함가져오기니다.</p>
<p>이 장식새김을 사용하려면 핸들러가 다음과 같이 표기합니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@Roles(['admin'])
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Roles(['admin'])
@Bind(Body())
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p><code>Roles</code>의 데코레이터 메타데이터를 <code>create()</code>로 연결하여 <code>admin</code> 역할과 사용자만이 이 루트에 접근할 수 있어야 합니다.</p>
<p>경로의 역할 (s) (custom metadata)에 액세스하려면 <code>Reflector</code> 헬퍼 클래스를 다시 사용합니다. <code>Reflector</code>은 정상적인 방법으로 클래스로 주입 할 수 있습니다 :</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>@Injectable()
export class RolesGuard {
  constructor(private reflector: Reflector) {}
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  constructor(reflector) {
    this.reflector = reflector;
  }
}</code></pre>
<blockquote>
<p><code>Reflector</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>이제 핸들러 메타 데이터를 읽으려면 <code>get()</code> 방법을 사용하십시오.</p>
<pre data-lang="typescript"><code>const roles = this.reflector.get(Roles, context.getHandler());</code></pre>
<p><code>Reflector#get</code> 방법은 두 가지 인수가 걸립니다. 데코레이터 참조 및 컨텍스트 (디코더 대상)는 메타 데이터를 검색합니다. 이 예에서 지정된 데코레이터는 <code>Roles</code> (roles.<strong>decorator</strong>.ts 파일을 위의 참조)입니다. 현재 처리된 라우트 핸들러의 메타데이터를 추출하는 <strong>context</strong>.<code>getHandler()</code>로 호출하여 컨텍스트가 제공됩니다. <code>getHandler()</code>는 handler 함수에 대한 참조를 제공합니다.</p>
<p>또는 컨트롤러 레벨에서 메타데이터를 적용할 수 있으므로 컨트롤러 클래스의 모든 경로에 적용할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Roles(['admin'])
@Controller('cats')
export class CatsController {}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Roles(['admin'])
@Controller('cats')
export class CatsController {}</code></pre>
<p>이 경우, 컨트롤러 메타데이터를 추출하기 위해 <code>context.getClass()</code>을 두 번째 인수로 전달합니다 (<code>context.getHandler()</code> 대신 Metadata 추출에 대한 컨텍스트로 컨트롤러 클래스를 제공하려면):</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>const roles = this.reflector.get(Roles, context.getClass());</code></pre>
<p>metadata는 여러 수준에서 제공 될 수 있기 때문에 여러 가지 상황에 따라 메타 데이터를 추출하고 병합해야 합니다. <code>Reflector</code> 클래스는이 두 가지 유틸리티 방법을 제공합니다. 그들은 한 번에 컨트롤러와 방법 메타 데이터를 추출, 다른 방법으로 그들을 결합.</p>
<p>다음 시나리오를 고려하면 <code>Roles</code> 메타데이터를 모두 공급했습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Roles(['user'])
@Controller('cats')
export class CatsController {
  @Post()
  @Roles(['admin'])
  async create(@Body() createCatDto: CreateCatDto) {
    this.catsService.create(createCatDto);
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Roles(['user'])
@Controller('cats')
export class CatsController {
  @Post()
  @Roles(['admin'])
  @Bind(Body())
  async create(createCatDto) {
    this.catsService.create(createCatDto);
  }
}</code></pre>
<p>intent가 <code>'user'</code>을 기본 역할로 지정하고 특정 메소드를 선택적으로 삭제하는 경우 <code>getAllAndOverride()</code> 메소드를 사용합니다. 그것은 첫 번째 정의 값을 반환, 당신이 그들을 통과 주문의 대상을 확인:</p>
<pre data-lang="typescript"><code>const roles = this.reflector.getAllAndOverride(Roles, [context.getHandler(), context.getClass()]);</code></pre>
<p>이 코드와 함께 가드, 위의 메타 데이터 <code>create()</code> 방법의 맥락에서 실행, <code>roles</code> 포함 <code>['admin']</code> 결과.</p>
<p>레벨에서 메타 데이터를 얻으려면 병합 (이 방법은 배열과 객체 모두 병합), <code>getAllAndMerge()</code> 방법을 사용합니다:</p>
<pre data-lang="typescript"><code>const roles = this.reflector.getAllAndMerge(Roles, [context.getHandler(), context.getClass()]);</code></pre>
<p><code>roles</code> 포함 <code>['admin', 'user']</code> (값은 대상의 순서로 요약됩니다).</p>
<p>이 방법의 두 가지를 위해, 당신은 첫 번째 인수로 데코레이터 참조 (또는 메타 데이터 키)를 통과하고 메타 데이터 대상 컨텍스트의 배열 (즉, <code>getHandler()</code> 및 / 또는 <code>getClass()</code> 방법로 호출) 두 번째 인수로.</p>
<h2 id="low-level-approach">저수준 접근법</h2>
<p><code>Reflector#createDecorator</code> 대신 이전 언급했듯이 내장 <code>@SetMetadata()</code> 데코레이터를 사용하여 메타데이터를 핸들러에 부착할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@SetMetadata('roles', ['admin'])
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@SetMetadata('roles', ['admin'])
@Bind(Body())
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<blockquote>
<p><code>@SetMetadata()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p><code>roles</code> 메타데이터(<code>roles</code>은 메타데이터키와 <code>['admin']</code>는 <code>create()</code> 방식에 관련된 값)을 첨부합니다. 이 작품 동안 <code>@SetMetadata()</code>을 직접 사용하는 것이 좋은 연습이 아닙니다. 대신, 아래에 표시된대로 자신의 데코레이터를 만들:</p>
<pre data-lang='typescript title="roles.decorator.ts"'><code>import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: string[]) =&gt; SetMetadata('roles', roles);</code></pre>
<pre data-lang='javascript title="roles.decorator.js"'><code>import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles) =&gt; SetMetadata('roles', roles);</code></pre>
<p>이 접근법은 깨끗하고 더 읽기 쉬운, 그리고 <code>Reflector#createDecorator</code> 접근법과 유사합니다. 차이는 <code>@SetMetadata()</code>로 메타데이터 키와 값에 더 많은 컨트롤이 있으며, 하나의 인수보다 더 많은 데코레이터를 만들 수 있습니다.</p>
<p>사용자 정의 <code>@Roles()</code> 데코레이터로, 당신은 <code>create()</code> 방법을 장식하는 데 사용할 수 있습니다.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@Roles('admin')
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Roles('admin')
@Bind(Body())
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>경로의 역할(s) (custom metadata)에 액세스하려면 <code>Reflector</code> 헬퍼 클래스를 다시 사용하십시오.</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>@Injectable()
export class RolesGuard {
  constructor(private reflector: Reflector) {}
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  constructor(reflector) {
    this.reflector = reflector;
  }
}</code></pre>
<blockquote>
<p><code>Reflector</code> 클래스는 <code>@nestjs/core</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<p>이제 핸들러 메타데이터를 읽으려면 <code>get()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>const roles = this.reflector.get&lt;string[]&gt;('roles', context.getHandler());</code></pre>
<p>여기서, 데코레이터 참조 대신, 당신은 메타 데이터 키를 통과 (이 경우, <code>'roles'</code>) 첫 번째 인수로. 다른 모든 것은 <code>Reflector#createDecorator</code> 예에서 동일하게 남아있다.</p>
`,
  en: `<p>Nest provides several utility classes that help you write applications that function across multiple application contexts (e.g., HTTP server-based, microservices, and WebSockets application contexts). These utilities provide information about the current execution context, which you can use to build generic <a href="#/guards">guards</a>, <a href="#/exception-filters">filters</a>, and <a href="#/interceptors">interceptors</a> that work across a broad set of controllers, methods, and execution contexts.</p>
<p>This chapter covers two such classes: <code>ArgumentsHost</code> and <code>ExecutionContext</code>.</p>
<h2 id="argumentshost-class">ArgumentsHost class</h2>
<p>The <code>ArgumentsHost</code> class provides methods for retrieving the arguments being passed to a handler. It lets you choose the appropriate context (e.g., HTTP, RPC (microservice), or WebSockets) to retrieve the arguments from. The framework provides an instance of <code>ArgumentsHost</code>, typically referenced as a <code>host</code> parameter, in places where you may want to access it. For example, the <code>catch()</code> method of an <a href="#/exception-filters#arguments-host">exception filter</a> is called with an <code>ArgumentsHost</code> instance.</p>
<p><code>ArgumentsHost</code> acts as an abstraction over a handler's arguments. For example, in HTTP server applications (when <code>@nestjs/platform-express</code> is used), the <code>host</code> object encapsulates Express's <code>[request, response, next]</code> array, where <code>request</code> is the request object, <code>response</code> is the response object, and <code>next</code> is a function that controls the application's request-response cycle. For <a href="#/graphql/quick-start">GraphQL</a> applications, on the other hand, the <code>host</code> object contains the <code>[root, args, context, info]</code> array.</p>
<h2 id="current-application-context">Current application context</h2>
<p>When you build generic <a href="#/guards">guards</a>, <a href="#/exception-filters">filters</a>, and <a href="#/interceptors">interceptors</a> that are meant to run across multiple application contexts, you need a way to determine the type of application your method is currently running in. Use the <code>getType()</code> method of <code>ArgumentsHost</code> for this. It returns <code>'http'</code>, <code>'rpc'</code>, or <code>'ws'</code> out of the box, and packages such as <code>@nestjs/graphql</code> add their own types:</p>
<pre data-lang="typescript"><code>if (host.getType() === 'http') {
  // do something that is only important in the context of regular HTTP requests (REST)
} else if (host.getType() === 'rpc') {
  // do something that is only important in the context of microservice requests
} else if (host.getType&lt;GqlContextType&gt;() === 'graphql') {
  // do something that is only important in the context of GraphQL requests
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>GqlContextType</code> type is imported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>With the application type available, you can write more generic components, as shown below.</p>
<h2 id="host-handler-arguments">Host handler arguments</h2>
<p>One way to retrieve the array of arguments being passed to the handler is the host object's <code>getArgs()</code> method:</p>
<pre data-lang="typescript"><code>const [req, res, next] = host.getArgs();</code></pre>
<p>You can pluck a particular argument by index using the <code>getArgByIndex()</code> method:</p>
<pre data-lang="typescript"><code>const request = host.getArgByIndex(0);
const response = host.getArgByIndex(1);</code></pre>
<p>These examples retrieve the request and response objects by index, which is not typically recommended, because it couples the application to a particular execution context. Instead, you can make your code more robust and reusable by using one of the <code>host</code> object's utility methods to switch to the appropriate application context. The context switch utility methods are shown below.</p>
<pre data-lang="typescript"><code>/**
 * Switch context to RPC.
 */
switchToRpc(): RpcArgumentsHost;
/**
 * Switch context to HTTP.
 */
switchToHttp(): HttpArgumentsHost;
/**
 * Switch context to WebSockets.
 */
switchToWs(): WsArgumentsHost;</code></pre>
<p>Let's rewrite the previous example using the <code>switchToHttp()</code> method. The <code>host.switchToHttp()</code> helper call returns an <code>HttpArgumentsHost</code> object that is appropriate for the HTTP application context. The <code>HttpArgumentsHost</code> object has two useful methods for extracting the desired objects. The example also passes Express types as type arguments, so the methods return natively typed Express objects:</p>
<pre data-lang="typescript"><code>const ctx = host.switchToHttp();
const request = ctx.getRequest&lt;Request&gt;();
const response = ctx.getResponse&lt;Response&gt;();</code></pre>
<p>Similarly, <code>WsArgumentsHost</code> and <code>RpcArgumentsHost</code> have methods that return the appropriate objects in the WebSockets and microservices contexts. Here are the methods of <code>WsArgumentsHost</code>:</p>
<pre data-lang="typescript"><code>export interface WsArgumentsHost {
  /**
   * Returns the data object.
   */
  getData&lt;T&gt;(): T;
  /**
   * Returns the client object.
   */
  getClient&lt;T&gt;(): T;
}</code></pre>
<p>And here are the methods of <code>RpcArgumentsHost</code>:</p>
<pre data-lang="typescript"><code>export interface RpcArgumentsHost {
  /**
   * Returns the data object.
   */
  getData&lt;T&gt;(): T;

  /**
   * Returns the context object.
   */
  getContext&lt;T&gt;(): T;
}</code></pre>
<h2 id="executioncontext-class">ExecutionContext class</h2>
<p><code>ExecutionContext</code> extends <code>ArgumentsHost</code>, providing additional details about the current execution process. Like <code>ArgumentsHost</code>, Nest provides an instance of <code>ExecutionContext</code> in places where you may need it, such as the <code>canActivate()</code> method of a <a href="#/guards#execution-context">guard</a> and the <code>intercept()</code> method of an <a href="#/interceptors#execution-context">interceptor</a>. It provides the following methods:</p>
<pre data-lang="typescript"><code>export interface ExecutionContext extends ArgumentsHost {
  /**
   * Returns the type of the controller class which the current handler belongs to.
   */
  getClass&lt;T&gt;(): Type&lt;T&gt;;
  /**
   * Returns a reference to the handler (method) that will be invoked next in the
   * request pipeline.
   */
  getHandler(): Function;
}</code></pre>
<p>The <code>getHandler()</code> method returns a reference to the handler about to be invoked. The <code>getClass()</code> method returns the type of the controller class that this handler belongs to. For example, in an HTTP context, if the currently processed request is a <code>POST</code> request bound to the <code>create()</code> method on <code>CatsController</code>, <code>getHandler()</code> returns a reference to the <code>create()</code> method, and <code>getClass()</code> returns the <code>CatsController</code> <strong>class</strong> (not an instance).</p>
<pre data-lang="typescript"><code>const methodKey = ctx.getHandler().name; // "create"
const className = ctx.getClass().name; // "CatsController"</code></pre>
<p>Access to both the current class and the handler method provides great flexibility. Most importantly, it lets you read, from within guards or interceptors, the metadata set by decorators created with <code>Reflector#createDecorator</code> or by the built-in <code>@SetMetadata()</code> decorator. The following sections cover this use case.</p>
<h2 id="reflection-and-metadata">Reflection and metadata</h2>
<p>Nest lets you attach <strong>custom metadata</strong> to route handlers through decorators created with the <code>Reflector#createDecorator</code> method, or with the built-in <code>@SetMetadata()</code> decorator. This section compares the two approaches and shows how to access the metadata from within a guard or interceptor.</p>
<p>To create strongly typed decorators with <code>Reflector#createDecorator</code>, specify the type argument. For example, let's create a <code>Roles</code> decorator that takes an array of strings as an argument.</p>
<pre data-lang='ts title="roles.decorator"'><code>import { Reflector } from '@nestjs/core';

export const Roles = Reflector.createDecorator&lt;string[]&gt;();</code></pre>
<p>The <code>Roles</code> decorator here is a function that takes a single argument of type <code>string[]</code>.</p>
<p>To use this decorator, annotate the handler with it:</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@Roles(['admin'])
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Roles(['admin'])
@Bind(Body())
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>This attaches the <code>Roles</code> decorator metadata to the <code>create()</code> method, indicating that only users with the <code>admin</code> role should be allowed to access this route.</p>
<p>To access the route's role(s) (custom metadata), use the <code>Reflector</code> helper class again. <code>Reflector</code> can be injected into a class in the normal way:</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>@Injectable()
export class RolesGuard {
  constructor(private reflector: Reflector) {}
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  constructor(reflector) {
    this.reflector = reflector;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Reflector</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>Now, to read the handler metadata, use the <code>get()</code> method:</p>
<pre data-lang="typescript"><code>const roles = this.reflector.get(Roles, context.getHandler());</code></pre>
<p>The <code>Reflector#get</code> method takes two arguments: a decorator reference and a <strong>context</strong> (decorator target) to retrieve the metadata from. In this example, the specified <strong>decorator</strong> is <code>Roles</code> (see the <code>roles.decorator.ts</code> file above). The context is provided by the call to <code>context.getHandler()</code>, which extracts the metadata for the currently processed route handler. Remember, <code>getHandler()</code> gives you a <strong>reference</strong> to the route handler function.</p>
<p>Alternatively, you can apply metadata at the controller level, so that it applies to all routes in the controller class.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Roles(['admin'])
@Controller('cats')
export class CatsController {}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Roles(['admin'])
@Controller('cats')
export class CatsController {}</code></pre>
<p>In this case, to extract controller metadata, pass <code>context.getClass()</code> as the second argument (to provide the controller class as the context for metadata extraction) instead of <code>context.getHandler()</code>:</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>const roles = this.reflector.get(Roles, context.getClass());</code></pre>
<p>Because metadata can be provided at multiple levels, you may need to extract and merge metadata from several contexts. The <code>Reflector</code> class provides two utility methods for this. They extract <strong>both</strong> controller and method metadata at once, and combine them in different ways.</p>
<p>Consider the following scenario, where you've supplied <code>Roles</code> metadata at both levels.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Roles(['user'])
@Controller('cats')
export class CatsController {
  @Post()
  @Roles(['admin'])
  async create(@Body() createCatDto: CreateCatDto) {
    this.catsService.create(createCatDto);
  }
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Roles(['user'])
@Controller('cats')
export class CatsController {
  @Post()
  @Roles(['admin'])
  @Bind(Body())
  async create(createCatDto) {
    this.catsService.create(createCatDto);
  }
}</code></pre>
<p>If your intent is to specify <code>'user'</code> as the default role and override it selectively for certain methods, use the <code>getAllAndOverride()</code> method. It returns the first defined value, checking the targets in the order you pass them:</p>
<pre data-lang="typescript"><code>const roles = this.reflector.getAllAndOverride(Roles, [context.getHandler(), context.getClass()]);</code></pre>
<p>A guard with this code, running in the context of the <code>create()</code> method with the metadata above, results in <code>roles</code> containing <code>['admin']</code>.</p>
<p>To get the metadata from both levels and merge it (this method merges both arrays and objects), use the <code>getAllAndMerge()</code> method:</p>
<pre data-lang="typescript"><code>const roles = this.reflector.getAllAndMerge(Roles, [context.getHandler(), context.getClass()]);</code></pre>
<p>This results in <code>roles</code> containing <code>['admin', 'user']</code> (values are concatenated in the order of the targets).</p>
<p>For both of these methods, you pass the decorator reference (or metadata key) as the first argument, and an array of metadata target contexts (i.e., calls to the <code>getHandler()</code> and/or <code>getClass()</code> methods) as the second argument.</p>
<h2 id="low-level-approach">Low-level approach</h2>
<p>As mentioned earlier, instead of using <code>Reflector#createDecorator</code>, you can use the built-in <code>@SetMetadata()</code> decorator to attach metadata to a handler.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@SetMetadata('roles', ['admin'])
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@SetMetadata('roles', ['admin'])
@Bind(Body())
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@SetMetadata()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>The construction above attaches the <code>roles</code> metadata (<code>roles</code> is the metadata key and <code>['admin']</code> is the associated value) to the <code>create()</code> method. While this works, it's not good practice to use <code>@SetMetadata()</code> directly in your routes. Instead, create your own decorators, as shown below:</p>
<pre data-lang='typescript title="roles.decorator.ts"'><code>import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: string[]) =&gt; SetMetadata('roles', roles);</code></pre>
<pre data-lang='javascript title="roles.decorator.js"'><code>import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles) =&gt; SetMetadata('roles', roles);</code></pre>
<p>This approach is cleaner and more readable, and resembles the <code>Reflector#createDecorator</code> approach. The difference is that with <code>@SetMetadata()</code> you have more control over the metadata key and value, and you can create decorators that take more than one argument.</p>
<p>With the custom <code>@Roles()</code> decorator in place, you can use it to decorate the <code>create()</code> method.</p>
<pre data-lang='typescript title="cats.controller.ts"'><code>@Post()
@Roles('admin')
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<pre data-lang='javascript title="cats.controller.js"'><code>@Post()
@Roles('admin')
@Bind(Body())
async create(createCatDto) {
  this.catsService.create(createCatDto);
}</code></pre>
<p>To access the route's role(s) (custom metadata), use the <code>Reflector</code> helper class again:</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>@Injectable()
export class RolesGuard {
  constructor(private reflector: Reflector) {}
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  constructor(reflector) {
    this.reflector = reflector;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>Reflector</code> class is imported from the <code>@nestjs/core</code> package.</p>
</blockquote>
<p>Now, to read the handler metadata, use the <code>get()</code> method.</p>
<pre data-lang="typescript"><code>const roles = this.reflector.get&lt;string[]&gt;('roles', context.getHandler());</code></pre>
<p>Here, instead of a decorator reference, you pass the metadata <strong>key</strong> (in this case, <code>'roles'</code>) as the first argument. Everything else remains the same as in the <code>Reflector#createDecorator</code> example.</p>
`
})
