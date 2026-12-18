registerDocument("/guards", {
  ko: `<p>가드는 <code>@Injectable()</code> 데코레이터를 붙이고 <code>CanActivate</code> 인터페이스를 구현한 클래스입니다.</p>
<figure><img alt="Guards" class="illustrative-image" loading="lazy" src="assets/Guards_1.png"/></figure>
<p>가드의 역할은 권한, 역할, 접근 제어 목록(ACL) 등 실행 시점의 조건에 따라 라우트 핸들러가 요청을 처리할지 결정하는 것입니다. 이를 <strong>인가</strong>라고 합니다. 전통적인 Express 앱에서는 인가와 밀접한 관련이 있는 <strong>인증</strong>까지 <a href="#/middleware">미들웨어</a>에서 처리하곤 했습니다. 토큰 검증과 <code>request</code> 객체에 속성을 추가하는 작업은 특정 경로의 컨텍스트나 메타데이터와 무관하므로 미들웨어가 인증에 적합합니다.</p>
<p>하지만 미들웨어는 <code>next()</code>를 호출한 뒤 어떤 핸들러가 실행되는지 알 수 없습니다. 반면 <strong>가드</strong>는 <code>ExecutionContext</code> 인스턴스에 접근해 다음에 실행할 핸들러를 알 수 있습니다. 예외 필터, 파이프, 인터셉터처럼 가드를 사용하면 요청과 응답 처리 과정의 적절한 시점에 선언적으로 로직을 적용해 코드 중복을 줄일 수 있습니다.</p>
<blockquote>
<p>참고 — 가드는 모든 미들웨어가 실행된 뒤, 인터셉터나 파이프보다 먼저 실행됩니다.</p>
</blockquote>
<h2 id="authorization-guard">인가 가드</h2>
<p>언급했듯이, 권한은 가드의 일반적인 사용 사례입니다. 특정 경로는 콜러 (보통 특정 인증 사용자)가 충분한 권한을 가지고있을 때만 사용할 수 있어야 합니다. <code>AuthGuard</code>은 이제 정통 사용자를 가정하고, 요청 헤더에 부착된 토큰을 말합니다. 토큰을 추출하고 검증하고, 요청이 진행될 수 있는지 결정하기 위해 추출된 정보를 사용합니다.</p>
<pre data-lang='typescript title="auth.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise&lt;boolean&gt; | Observable&lt;boolean&gt; {
    const request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}</code></pre>
<pre data-lang='javascript title="auth.guard.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthGuard {
  async canActivate(context) {
    const request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}</code></pre>
<blockquote>
<p><a href="#/security/authentication">인증</a> 메커니즘의 실제 사례를 위해 <strong>Hint</strong>는 인증 장을 참조하십시오. 더 정교한 권한 예제를 위해, 권한 장을 참조하십시오. <a href="#/security/authorization">↗ authorization</a></p>
</blockquote>
<p><code>validateRequest()</code> 함수 안에서 논리는 간단한 또는 필요에 따라 정교하게 될 수 있습니다. 이 예의 점은 요청/response 주기에 적합하는 방법을 보여주기 위한 것입니다.</p>
<p>모든 가드은 <code>canActivate()</code> 방법을 구현해야 합니다. 현재 요청이 허용되는지 나타내는 불린을 반환합니다. 비동기 또는 비동기적으로 (<code>Promise</code> 또는 <code>Observable</code>). Nest는 다음을 결정하기 위해 반환 값을 사용합니다.</p>
<ul>
<li><code>true</code>을 반환하면 요청이 처리됩니다.</li>
<li><code>false</code>을 반환하면 Nest denies가 요청합니다.</li>
</ul>
<h2 id="execution-context">실행 컨텍스트</h2>
<p><code>canActivate()</code> 메소드는 단일 인수, <code>ExecutionContext</code> 인스턴스를 포함합니다. <code>ExecutionContext</code>는 <a href="#/exception-filters#arguments-host">예외 필터</a> 챕터에서 덮인 <code>ArgumentsHost</code>를 확장합니다. 위의 샘플은 <code>ArgumentsHost</code>에 정의 된 동일한 돕기 방법을 사용하여 <code>Request</code> 객체에 대한 참조를 얻을 수 있습니다. 이 항목에 대한 예외 필터 챕터의 <strong>Arguments 호스트</strong> 섹션을 참조하십시오.</p>
<p><code>ArgumentsHost</code> 확장을 통해 <code>ExecutionContext</code>는 현재 실행 프로세스에 대한 추가 세부 정보를 제공하는 여러 돕기 방법을 추가합니다. 이 세부 사항은 다양한 컨트롤러, 방법 및 실행 상황에 걸쳐 작업을 더 일반적인 가드를 구축하는 데 도움이됩니다. <a href="#/fundamentals/execution-context">실행 컨텍스트</a> 장을 참조하여 <code>ExecutionContext</code>에 대해 더 알아보세요.</p>
<h2 id="role-based-authentication">역할 기반 인증</h2>
<p>특정 역할과 사용자에 대한 액세스를 허용하는 기능 가드를 구축합시다. 우리는 기본적인 감시 템플렛으로 시작하고 뒤에 오는 섹션에서 그것을 건설할 것입니다. 지금, 그것은 모든 요청을 진행할 수 있습니다:</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise&lt;boolean&gt; | Observable&lt;boolean&gt; {
    return true;
  }
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class RolesGuard {
  canActivate(context) {
    return true;
  }
}</code></pre>
<h2 id="binding-guards">Binding 가드</h2>
<p>파이프 및 예외 필터와 같은 가드는 컨트롤러-경로, 방법경로, 또는 글로벌경로 될 수 있습니다. 아래, <code>@UseGuards()</code> 데코레이터를 사용하여 컨트롤러-경경화 가드를 설정한다. 데코레이터는 단일 감시 또는 감시의 comma 격리된 명부를 받아들입니다, 그래서 당신은 1개의 선언을 가진 감시의 전체적인 세트를 적용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Controller('cats')
@UseGuards(RolesGuard)
export class CatsController {}</code></pre>
<blockquote>
<p><code>@UseGuards()</code> 데코레이터는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>위의 <code>RolesGuard</code> 클래스 (예를 들어)를 통과하고 프레임워크에 대한 즉각적인 책임을두고 의존성 주입을 가능하게합니다. 파이프 및 예외 필터로, 당신은 또한 in-place 인스턴스를 통과 할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Controller('cats')
@UseGuards(new RolesGuard())
export class CatsController {}</code></pre>
<p>위 건설은 이 컨트롤러에 의해 선언된 모든 핸들러에 가드를 부착합니다. 단일 방법에서만 감시를 적용하려면 <code>@UseGuards()</code> 데코레이터를 사용하여 방법 수준에 사용하십시오.</p>
<p>글로벌 가드를 설정하려면 Nest 애플리케이션 인스턴스의 <code>useGlobalGuards()</code> 메소드를 사용하십시오.</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.useGlobalGuards(new RolesGuard());</code></pre>
<blockquote>
<p><a href="#/faq/hybrid-application">하이브리드 애플리케이션</a>에서 <code>useGlobalGuards()</code>은 기본적으로 연결된 마이크로서비스에 대한 가드를 설정하지 않습니다 (이 동작을 변경하려면 하이브리드 애플리케이션을 참조하십시오). 표준(비 하이브리드) 마이크로서비스 애플리케이션에서 <code>useGlobalGuards()</code>은 전 세계 감시를 거치게 됩니다.</p>
</blockquote>
<p>글로벌 가드는 모든 컨트롤러와 모든 라우트 핸들러에 적용한다. 그러나, 어떤 모듈 (<code>useGlobalGuards()</code>과 함께, 위의 예로)의 외부에 등록 된 글로벌 가드는 종속을 주입 할 수 없기 때문에 등록은 어떤 모듈의 컨텍스트 밖에 발생. 이 문제를 해결하려면 다음 건설을 사용하여 어떤 모듈에서 직접 감시를 등록하십시오.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong>는 이 접근법을 사용하여 보안을 위한 의존성 주입을 수행 할 때, 감시는 당신이 그것을 기록하는 단위에 관계없이 세계적인입니다. 위 예시록 (<code>RolesGuard</code>)가 정의된 모듈에 등록하는 것이 좋습니다. 또한 <code>useClass</code>는 <a href="#/fundamentals/custom-providers">사용자 정의 프로바이더</a>를 등록하는 유일한 방법이 아닙니다. 더 많은 것을 배우기 위하여 Custom Provider를 보십시오.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong>는 <code>APP_GUARD</code> 토큰을 여러 번 등록할 수 있습니다 (동일 또는 다른 모듈); 각 등록 된 가드가 각 요청을 위해 실행되며 등록 주문. <code>APP_GUARD</code> (다른 <code>APP_*</code> 토큰과는 달리)는 부트 스트랩에서 프레임워크가 소비하는 가짜 증거입니다. <code>app.get()</code> 또는 다른 곳에서는 나중에 다시 시도 할 수 없습니다.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Request-scoped 및 transient guards는 <code>APP_GUARD</code> (<code>APP_*</code> 토큰에 등록된 다른 증강 인자) 컨트롤러, 게이트웨이 및 결선에 적용합니다. 통합이 큐어 소비자와 같은 다른 프로바이더에 발견되는 핸들러는 기본적으로 ROId 한 사람을 얻습니다.</p>
</blockquote>
<h2 id="setting-roles-per-handler">핸들러 당 역할 설정 설명.</h2>
<p><code>RolesGuard</code>은 작동하지만 매우 스마트하지 않습니다. 가장 중요한 감시 기능, 실행 상황에 활용하지 않습니다. 역할에 대해 알 수 없습니다. 또는 각 핸들러에 대해 역할이 허용됩니다. 예를 들어 <code>CatsController</code>는 다른 경로에 대한 다른 권한 제도가있을 수 있습니다. 일부 노선은 관리자 사용자에게만 사용할 수 있으며, 다른 사람이 모두 열려 있습니다. 우리는 유연한 및 재사용 가능한 방법으로 경로에 역할을 할 수 있습니까? <a href="#/fundamentals/execution-context">↗ execution context</a></p>
<p>사용자 정의 메타데이터가 재생에 온다 (Re 반사 및 메타데이터 참조). Nest는 정적 <code>Reflector.createDecorator()</code> 방식이나 내장 <code>@SetMetadata()</code> 데코레이터를 통해 핸들러를 경로를 지정한 맞춤 메타데이터를 부착할 수 있습니다. <a href="#/fundamentals/execution-context#reflection-and-metadata">↗ Reflection and metadata</a></p>
<p>예를 들어, 메타데이터를 핸들러에 부착하는 <code>Reflector.createDecorator()</code> 방식의 <code>@Roles()</code> 데코레이터를 만들 수 있습니다. <code>Reflector</code>는 상자에서 기구에 의해 제공되고 <code>@nestjs/core</code> 포장에서 내보내기됩니다.</p>
<pre data-lang='ts title="roles.decorator"'><code>import { Reflector } from '@nestjs/core';

export const Roles = Reflector.createDecorator&lt;string[]&gt;();</code></pre>
<p><code>Roles</code> 데코레이터는 <code>string[]</code>의 단일 인수를 수행하는 함가져오기니다.</p>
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
<p><code>Reflector.createDecorator()</code> 메서드를 사용하는 대신 <code>@SetMetadata()</code> 데코레이터를 사용할 수 있습니다. 더 많은 것을 배우는 저수준 접근법을 참조하십시오. <a href="#/fundamentals/execution-context#low-level-approach">↗ low-level approach</a></p>
<h2 id="putting-it-all-together">모두 함께 넣는 것</h2>
<p>이제 <code>RolesGuard</code>과 함께 묶어 보자. 현재 모든 경우에 <code>true</code>를 반환하고, 모든 요청을 진행할 수 있습니다. 우리는 처리되는 경로에 의해 요구되는 역할과 현재 사용자에게 할당된 역할을 비교하여 반환 값 조건을 만들고 싶습니다. 경로의 역할 (s) (custom metadata)에 접근하려면, 우리는 <code>Reflector</code> 클래스를 다시 사용합니다.</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from './roles.decorator.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get(Roles, context.getHandler());
    if (!roles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return matchRoles(roles, user.roles);
  }
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from './roles.decorator.js';

@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  constructor(reflector) {
    this.reflector = reflector;
  }

  canActivate(context) {
    const roles = this.reflector.get(Roles, context.getHandler());
    if (!roles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return matchRoles(roles, user.roles);
  }
}</code></pre>
<blockquote>
<p>Node.js 애플리케이션에서, <code>request</code> 객체에 권한 있는 사용자를 첨부하는 일반적인 연습입니다. 위의 샘플은 <code>request.user</code>가 사용자 인스턴스와 그 역할을 포함한다는 것을 가정합니다. 앱에서, 당신은 아마 사용자 정의 <a href="#/security/authentication">인증</a> 가드 (또는 미들웨어)에 협회를 만들 것입니다. 이 항목에 대한 자세한 내용은 인증 챕터를 참조하십시오.</p>
</blockquote>
<blockquote>
<p><code>matchRoles()</code> 함수는 Nest가 제공하지 않습니다. 그 논리는 간단한 또는 당신의 신청이 요구한 대로 정교한 일 수 있습니다; 이 예의 점은 요구/response 주기에 적합하는 방법을 보여주기 위한 것입니다.</p>
</blockquote>
<p><code>Reflector</code>를 사용하여 더 자세한 내용을 위한 <strong>Execution context</strong> 챕터의 Reflection 및 metadata 섹션을 참조하십시오. <a href="#/fundamentals/execution-context#reflection-and-metadata">↗ Reflection and metadata</a></p>
<p>충분한 특전이 있는 사용자가 엔드포인트를 요청할 때, Nest는 다음과 같은 응답을 자동으로 반환합니다.</p>
<pre data-lang="json"><code>{
  "statusCode": 403,
  "message": "Forbidden resource",
  "error": "Forbidden"
}</code></pre>
<p>장면 뒤에, 가드가 <code>false</code>을 반환하면 프레임워크는 <code>ForbiddenException</code>를 던집니다. 다른 오류 응답을 반환하려면 대신 자신의 예외를 던집니다. 예를 들어:</p>
<pre data-lang="typescript"><code>throw new UnauthorizedException();</code></pre>
<p>보안에 의해 모든 예외는 예외 레이어 (글로벌 예외 필터 및 현재 상황에 적용되는 예외 필터)에 의해 처리됩니다. <a href="#/exception-filters">↗ exceptions layer</a></p>
<blockquote>
<p>저자를 구현하는 방법의 실제 사례를 위해 <strong>Hint</strong>, 저자 챕터를 참조하십시오. <a href="#/security/authorization">↗ authorization</a></p>
</blockquote>
`,
  en: `<p>A guard is a class annotated with the <code>@Injectable()</code> decorator that implements the <code>CanActivate</code> interface.</p>
<figure><img alt="Guards" class="illustrative-image" loading="lazy" src="assets/Guards_1.png"/></figure>
<p>Guards have a <strong>single responsibility</strong>: they determine whether a given request will be handled by the route handler, based on conditions present at runtime (such as permissions, roles, or ACLs). This is often referred to as <strong>authorization</strong>. In traditional Express applications, authorization (and its close relative, <strong>authentication</strong>, with which it usually collaborates) has typically been handled by <a href="#/middleware">middleware</a>. Middleware is a good fit for authentication, because tasks such as validating a token and attaching properties to the <code>request</code> object are not tied to a particular route context (and its metadata).</p>
<p>Middleware, however, is context-blind by nature: it doesn't know which handler will be executed after it calls <code>next()</code>. <strong>Guards</strong>, on the other hand, have access to the <code>ExecutionContext</code> instance, so they know exactly what will be executed next. Like exception filters, pipes, and interceptors, guards let you interpose processing logic at exactly the right point in the request/response cycle, and do so declaratively. This helps keep your code DRY.</p>
<blockquote>
<p><strong>Hint</strong> Guards are executed <strong>after</strong> all middleware, but <strong>before</strong> any interceptor or pipe.</p>
</blockquote>
<h2 id="authorization-guard">Authorization guard</h2>
<p>As mentioned, <strong>authorization</strong> is a common use case for guards, because specific routes should be available only when the caller (usually a specific authenticated user) has sufficient permissions. The <code>AuthGuard</code> we'll build now assumes an authenticated user, and therefore a token attached to the request headers. It extracts and validates the token, and uses the extracted information to determine whether the request can proceed.</p>
<pre data-lang='typescript title="auth.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise&lt;boolean&gt; | Observable&lt;boolean&gt; {
    const request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}</code></pre>
<pre data-lang='javascript title="auth.guard.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthGuard {
  async canActivate(context) {
    const request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> For a real-world example of an authentication mechanism, see the <a href="#/security/authentication">authentication</a> chapter. For a more sophisticated authorization example, see the <a href="#/security/authorization">authorization</a> chapter.</p>
</blockquote>
<p>The logic inside the <code>validateRequest()</code> function can be as simple or as sophisticated as needed. The point of this example is to show how guards fit into the request/response cycle.</p>
<p>Every guard must implement a <code>canActivate()</code> method. It returns a boolean indicating whether the current request is allowed, either synchronously or asynchronously (via a <code>Promise</code> or an <code>Observable</code>). Nest uses the return value to decide what happens next:</p>
<ul>
<li>if it returns <code>true</code>, the request is processed.</li>
<li>if it returns <code>false</code>, Nest denies the request.</li>
</ul>
<h2 id="execution-context">Execution context</h2>
<p>The <code>canActivate()</code> method takes a single argument, the <code>ExecutionContext</code> instance. <code>ExecutionContext</code> extends <code>ArgumentsHost</code>, which we covered in the exception filters chapter. The sample above uses the same helper methods defined on <code>ArgumentsHost</code> to get a reference to the <code>Request</code> object. See the <strong>Arguments host</strong> section of the <a href="#/exception-filters#arguments-host">exception filters</a> chapter for more on this topic.</p>
<p>By extending <code>ArgumentsHost</code>, <code>ExecutionContext</code> adds several helper methods that provide additional details about the current execution process. These details help you build more generic guards that work across a broad set of controllers, methods, and execution contexts. See the <a href="#/fundamentals/execution-context">execution context</a> chapter to learn more about <code>ExecutionContext</code>.</p>
<h2 id="role-based-authentication">Role-based authentication</h2>
<p>Let's build a more functional guard that permits access only to users with a specific role. We'll start with a basic guard template and build on it in the following sections. For now, it allows all requests to proceed:</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise&lt;boolean&gt; | Observable&lt;boolean&gt; {
    return true;
  }
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>import { Injectable } from '@nestjs/common';

@Injectable()
export class RolesGuard {
  canActivate(context) {
    return true;
  }
}</code></pre>
<h2 id="binding-guards">Binding guards</h2>
<p>Like pipes and exception filters, guards can be controller-scoped, method-scoped, or global-scoped. Below, we set up a controller-scoped guard using the <code>@UseGuards()</code> decorator. The decorator accepts a single guard or a comma-separated list of guards, so you can apply a whole set of guards with one declaration.</p>
<pre data-lang="typescript"><code>@Controller('cats')
@UseGuards(RolesGuard)
export class CatsController {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@UseGuards()</code> decorator is imported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>Above, we passed the <code>RolesGuard</code> class (instead of an instance), leaving responsibility for instantiation to the framework and enabling dependency injection. As with pipes and exception filters, you can also pass an in-place instance:</p>
<pre data-lang="typescript"><code>@Controller('cats')
@UseGuards(new RolesGuard())
export class CatsController {}</code></pre>
<p>The construction above attaches the guard to every handler declared by this controller. To apply the guard to a single method only, use the <code>@UseGuards()</code> decorator at the <strong>method level</strong>.</p>
<p>To set up a global guard, use the <code>useGlobalGuards()</code> method of the Nest application instance:</p>
<pre data-lang="typescript"><code>const app = await NestFactory.create(AppModule);
app.useGlobalGuards(new RolesGuard());</code></pre>
<blockquote>
<p><strong>Notice</strong> In a hybrid application, <code>useGlobalGuards()</code> doesn't set up guards for connected microservices by default (see <a href="#/faq/hybrid-application">Hybrid application</a> to change this behavior). In a standard (non-hybrid) microservice application, <code>useGlobalGuards()</code> does mount the guards globally.</p>
</blockquote>
<p>Global guards apply to every controller and every route handler in the application. However, a global guard registered outside of any module (with <code>useGlobalGuards()</code>, as in the example above) cannot inject dependencies, because the registration happens outside the context of any module. To solve this, register the guard directly from any module using the following construction:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> When you use this approach to perform dependency injection for the guard, the guard is global regardless of the module in which you register it. We recommend registering it in the module where the guard (<code>RolesGuard</code> in the example above) is defined. Also, <code>useClass</code> is not the only way to register a custom provider. See <a href="#/fundamentals/custom-providers">Custom providers</a> to learn more.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> You can register the <code>APP_GUARD</code> token multiple times (in the same or different modules); every registered guard runs for each request, in registration order. <code>APP_GUARD</code> (like the other <code>APP_*</code> tokens) is a pseudo-provider that the framework consumes during bootstrap: it cannot be retrieved later with <code>app.get()</code> or injected elsewhere.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> Request-scoped and transient guards registered with <code>APP_GUARD</code> (and other enhancers registered with the <code>APP_*</code> tokens) apply to controllers, gateways, and resolvers. Handlers that an integration finds on other providers, such as queue consumers, only get the default-scoped ones.</p>
</blockquote>
<h2 id="setting-roles-per-handler">Setting roles per handler</h2>
<p>Our <code>RolesGuard</code> works, but it isn't very smart yet: it doesn't take advantage of the most important guard feature, the <a href="#/fundamentals/execution-context">execution context</a>. It doesn't know about roles, or which roles are allowed for each handler. The <code>CatsController</code>, for example, could have different permission schemes for different routes. Some routes might be available only to admin users, while others are open to everyone. How can we match roles to routes in a flexible and reusable way?</p>
<p>This is where <strong>custom metadata</strong> comes into play (see <a href="#/fundamentals/execution-context#reflection-and-metadata">Reflection and metadata</a>). Nest lets you attach custom <strong>metadata</strong> to route handlers, either through decorators created with the static <code>Reflector.createDecorator()</code> method or through the built-in <code>@SetMetadata()</code> decorator.</p>
<p>For example, let's create a <code>@Roles()</code> decorator with the <code>Reflector.createDecorator()</code> method that attaches the metadata to the handler. <code>Reflector</code> is provided by the framework out of the box and exported from the <code>@nestjs/core</code> package.</p>
<pre data-lang='ts title="roles.decorator"'><code>import { Reflector } from '@nestjs/core';

export const Roles = Reflector.createDecorator&lt;string[]&gt;();</code></pre>
<p>The <code>Roles</code> decorator is a function that takes a single argument of type <code>string[]</code>.</p>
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
<p>Here we've attached the <code>Roles</code> decorator metadata to the <code>create()</code> method, indicating that only users with the <code>admin</code> role should be allowed to access this route.</p>
<p>Alternatively, instead of using the <code>Reflector.createDecorator()</code> method, you can use the built-in <code>@SetMetadata()</code> decorator. See the <a href="#/fundamentals/execution-context#low-level-approach">low-level approach</a> to learn more.</p>
<h2 id="putting-it-all-together">Putting it all together</h2>
<p>Let's now tie this together with our <code>RolesGuard</code>. Currently, it returns <code>true</code> in all cases, allowing every request to proceed. We want to make the return value conditional, based on comparing the <strong>roles assigned to the current user</strong> with the roles required by the route being processed. To access the route's role(s) (custom metadata), we use the <code>Reflector</code> class again, as follows:</p>
<pre data-lang='typescript title="roles.guard.ts"'><code>import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from './roles.decorator.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get(Roles, context.getHandler());
    if (!roles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return matchRoles(roles, user.roles);
  }
}</code></pre>
<pre data-lang='javascript title="roles.guard.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from './roles.decorator.js';

@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  constructor(reflector) {
    this.reflector = reflector;
  }

  canActivate(context) {
    const roles = this.reflector.get(Roles, context.getHandler());
    if (!roles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return matchRoles(roles, user.roles);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> In Node.js applications, it's common practice to attach the authorized user to the <code>request</code> object. The sample above therefore assumes that <code>request.user</code> contains the user instance and its roles. In your app, you will probably make that association in a custom <strong>authentication guard</strong> (or middleware). See the <a href="#/security/authentication">authentication</a> chapter for more information on this topic.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> The <code>matchRoles()</code> function is not provided by Nest. Its logic can be as simple or as sophisticated as your application requires; the point of this example is to show how guards fit into the request/response cycle.</p>
</blockquote>
<p>See the <a href="#/fundamentals/execution-context#reflection-and-metadata">Reflection and metadata</a> section of the <strong>Execution context</strong> chapter for more details on using <code>Reflector</code> in a context-sensitive way.</p>
<p>When a user with insufficient privileges requests an endpoint, Nest automatically returns the following response:</p>
<pre data-lang="json"><code>{
  "statusCode": 403,
  "message": "Forbidden resource",
  "error": "Forbidden"
}</code></pre>
<p>Behind the scenes, when a guard returns <code>false</code>, the framework throws a <code>ForbiddenException</code>. To return a different error response, throw your own exception instead. For example:</p>
<pre data-lang="typescript"><code>throw new UnauthorizedException();</code></pre>
<p>Any exception thrown by a guard is handled by the <a href="#/exception-filters">exceptions layer</a> (the global exception filter and any exception filters applied to the current context).</p>
<blockquote>
<p><strong>Hint</strong> For a real-world example of how to implement authorization, see the <a href="#/security/authorization">authorization</a> chapter.</p>
</blockquote>
`
})
