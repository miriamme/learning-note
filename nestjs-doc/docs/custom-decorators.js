registerDocument("/custom-decorators", {
  ko: `<p>Nest는 <strong>데코레이터</strong>라는 언어 기능에 따라 구축됩니다. Decorators는 많은 프로그래밍 언어로 잘 설치되지만 여전히 비교적 새로운 JavaScript입니다. 더 깊은 모습에 대한 데코레이터 작업, 이 문서를 참조하십시오. 간단한 정의는 여기: <a href="https://medium.com/google-developers/exploring-es7-decorators-76ecb65fb841">↗ this article</a></p>
<blockquote class="external">ES2016의 데코레이터는 함수를 반환하고, 대상, 이름, 속성 디지터를 인수로 취할 수 있는 표현입니다. <code>@</code> 캐릭터로 데코레이터를 접목하여 장식을 시도하고 장식하는 것을 시도하는 것을 매우 최고로 배치하십시오. 데코레이터는 클래스, 방법 또는 속성에 정의 할 수 있습니다.</blockquote>
<h2 id="param-decorators">Param 데코레이터</h2>
<p>Nest는 HTTP route Handlers에서 사용할 수 있는 <strong>param decorators</strong> 세트를 제공합니다. 다음 표는 일반 Express (또는 Fastify) 객체와 함께 나열합니다.</p>
<table>
<tbody>
<tr>
<td><code>@Request(), @Req()</code></td>
<td><code>req</code></td>
</tr>
<tr>
<td><code>@Response(), @Res()</code></td>
<td><code>res</code></td>
</tr>
<tr>
<td><code>@Next()</code></td>
<td><code>next</code></td>
</tr>
<tr>
<td><code>@Session()</code></td>
<td><code>req.session</code></td>
</tr>
<tr>
<td><code>@Param(param?: string)</code></td>
<td><code>req.params</code> / <code>req.params[param]</code></td>
</tr>
<tr>
<td><code>@Body(param?: string)</code></td>
<td><code>req.body</code> / <code>req.body[param]</code></td>
</tr>
<tr>
<td><code>@Query(param?: string)</code></td>
<td><code>req.query</code> / <code>req.query[param]</code></td>
</tr>
<tr>
<td><code>@Headers(param?: string)</code></td>
<td><code>req.headers</code> / <code>req.headers[param]</code></td>
</tr>
<tr>
<td><code>@Ip()</code></td>
<td><code>req.ip</code></td>
</tr>
<tr>
<td><code>@HostParam(param?: string)</code></td>
<td><code>req.hosts</code> / <code>req.hosts[param]</code></td>
</tr>
</tbody>
</table>
<p>당신은 또한 당신의 자신의 관례 장식새김을 창조할 수 있습니다. 이 유용한 이유를 보려면 Node.js 애플리케이션의 일반적인 패턴을 고려하십시오. 속성은 요청 객체에 붙어 있으며, 다음과 같은 코드와 함께 각 라우트 핸들러에서 수동으로 추출됩니다.</p>
<pre data-lang="typescript"><code>const user = req.user;</code></pre>
<p>코드를 더 읽기 쉽고 투명한 만들기 위해 <code>@User()</code> 데코레이터를 만들 수 있으며 컨트롤러의 모든 각도에서 재사용 할 수 있습니다.</p>
<pre data-lang='typescript title="user.decorator.ts"'><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =&gt; {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);</code></pre>
<p>당신은 그것을 사용할 수 있습니다 어디 당신이 그것을 필요로:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@User() user: UserEntity) {
  console.log(user);
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(User())
async findOne(user) {
  console.log(user);
}</code></pre>
<h2 id="passing-data">Passing data</h2>
<p>장식새김의 동작이 약간 상태에 따라 달라지면 <code>data</code> 매개 변수를 사용하여 장식새김의 공장 함수에 인수를 전달합니다. 하나의 사용 케이스는 키로 요청 객체에서 속성을 추출하는 사용자 정의 데코레이터입니다. 예를 들어, 인증 레이어가 요청을 유효하게 하고 요청 객체에 사용자를 첨부합니다. 인증된 요청의 사용자의 엔티티티는 다음과 같습니다. <a href="#/security/authentication#read-the-current-user">↗ authentication layer</a></p>
<pre data-lang="json"><code>{
  "id": 101,
  "firstName": "Alan",
  "lastName": "Turing",
  "email": "alan@email.com",
  "roles": ["admin"]
}</code></pre>
<p>속성 이름을 키로 가져가면 (또는 <code>undefined</code>이 아닌 경우 <code>user</code> 객체가 생성되지 않은 경우)이 존재하는 경우 관련 값을 반환하는 데있어서 속성 이름을 부여합시다.</p>
<pre data-lang='typescript title="user.decorator.ts"'><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const User = createParamDecorator(
  (data: string, ctx: ExecutionContext) =&gt; {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);</code></pre>
<pre data-lang='javascript title="user.decorator.js"'><code>import { createParamDecorator } from '@nestjs/common';

export const User = createParamDecorator((data, ctx) =&gt; {
  const request = ctx.switchToHttp().getRequest();
  const user = request.user;

  return data ? user &amp;&amp; user[data] : user;
});</code></pre>
<p>그런 다음 컨트롤러의 <code>@User()</code> 데코레이터를 통해 특정 속성에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@User('firstName') firstName: string) {
  console.log(\`Hello \${firstName}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(User('firstName'))
async findOne(firstName) {
  console.log(\`Hello \${firstName}\`);
}</code></pre>
<p>다른 속성에 액세스 할 다른 키와 같은 데코레이터를 사용할 수 있습니다. <code>user</code> 객체가 심하거나 복잡하면, 이 라우트 핸들러가 더 단순하고 더 읽기 쉬운 구현을 유지한다.</p>
<blockquote>
<p><strong>Hint</strong> <code>createParamDecorator&lt;T&gt;()</code>은 일반이므로, 명시적으로, 예를 들어, <code>createParamDecorator&lt;string&gt;((data, ctx) =&gt; ...)</code>를 타자를 수 있습니다. 또는, 공장 기능, 예를 들어, <code>createParamDecorator((data: string, ctx) =&gt; ...)</code>의 매개 변수 유형을 지정합니다. <code>data</code>는 <code>any</code>로 구분됩니다.</p>
</blockquote>
<h2 id="working-with-pipes">파이프와 함께 작동</h2>
<p>Nest는 사용자 정의 파라m 장식품을 내장 한 것과 동일한 방식으로 취급합니다 (<code>@Body()</code>, <code>@Param()</code> 및 <code>@Query()</code>). 이 관은 또한 사용자 정의 데코레이터로 할당 된 매개 변수에 대해 실행 (우리의 예에서, <code>user</code> 인수). 또한 관을 주문 장식새김에 직접 적용할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(
  @User(new ValidationPipe({ validateCustomDecorators: true }))
  user: UserEntity,
) {
  console.log(user);
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(User(new ValidationPipe({ validateCustomDecorators: true })))
async findOne(user) {
  console.log(user);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> By default, <code>ValidationPipe</code>는 사용자 정의 데코레이터로 할당 된 인수를 유효하지 않습니다. 위의 예는 validateDecorators 옵션을 <code>true</code>로 설정한 이유입니다.</p>
</blockquote>
<p>사용자 정의 데코레이터는 내장 매개 변수 데코레이터의 <code>schema</code> 옵션을 받아들입니다. Zod <code>schema</code>과 같은 표준 Schema 호환 <code>schema</code>을 통과하고 <code>StandardSchemaValidationPipe</code> 옵션으로 <code>validateCustomDecorators</code> 옵션으로 데코레이터의 값을 유효하게합니다. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang="typescript"><code>@Get()
async findOne(@User('email', { schema: z.email() }) email: string) {
  console.log(email);
}</code></pre>
<p>세부 사항에 대한 검증된 맞춤 데코레이터를 참조하십시오. <a href="#/application/validation#validating-custom-decorators">↗ Validating custom decorators</a></p>
<h2 id="decorator-composition">Decorator 구성</h2>
<p>Nest는 여러 데코레이터를 구성하는 <code>applyDecorators()</code> 돕기 제공합니다. 예를 들어, 단일 데코레이터로 모든 인증 관련 데코레이터를 결합하고 싶은 공급 :</p>
<pre data-lang='typescript title="auth.decorator.ts"'><code>import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';

export function Auth(...roles: Role[]) {
  return applyDecorators(
    SetMetadata('roles', roles),
    UseGuards(AuthGuard, RolesGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: 'Unauthorized' }),
  );
}</code></pre>
<pre data-lang='javascript title="auth.decorator.js"'><code>import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';

export function Auth(...roles) {
  return applyDecorators(
    SetMetadata('roles', roles),
    UseGuards(AuthGuard, RolesGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: 'Unauthorized' }),
  );
}</code></pre>
<p>다음으로이 사용자 정의 <code>@Auth()</code> 데코레이터를 사용할 수 있습니다 :</p>
<pre data-lang="typescript"><code>@Get('users')
@Auth('admin')
findAllUsers() {}</code></pre>
<p>이 모든 4개의 장식품을 단일 선언으로 적용합니다.</p>
<blockquote>
<p><code>@nestjs/swagger</code> 패키지의 <code>@ApiHideProperty()</code> 데코레이터는 작곡할 수 없으며 <code>applyDecorators()</code> 기능으로 제대로 작동하지 않습니다.</p>
</blockquote>
`,
  en: `<p>Nest is built around a language feature called <strong>decorators</strong>. Decorators are well established in many programming languages but are still relatively new to JavaScript. For a deeper look at how decorators work, see <a href="https://medium.com/google-developers/exploring-es7-decorators-76ecb65fb841">this article</a>. Here's a simple definition:</p>
<blockquote class="external">
  An ES2016 decorator is an expression which returns a function and can take a target, name and property descriptor as arguments.
  You apply it by prefixing the decorator with an <code>@</code> character and placing this at the very top of what
  you are trying to decorate. Decorators can be defined for either a class, a method or a property.
</blockquote>
<h2 id="param-decorators">Param decorators</h2>
<p>Nest provides a set of <strong>param decorators</strong> that you can use in HTTP route handlers. The following table lists them along with the plain Express (or Fastify) objects they represent:</p>
<table>
<tbody>
<tr>
<td><code>@Request(), @Req()</code></td>
<td><code>req</code></td>
</tr>
<tr>
<td><code>@Response(), @Res()</code></td>
<td><code>res</code></td>
</tr>
<tr>
<td><code>@Next()</code></td>
<td><code>next</code></td>
</tr>
<tr>
<td><code>@Session()</code></td>
<td><code>req.session</code></td>
</tr>
<tr>
<td><code>@Param(param?: string)</code></td>
<td><code>req.params</code> / <code>req.params[param]</code></td>
</tr>
<tr>
<td><code>@Body(param?: string)</code></td>
<td><code>req.body</code> / <code>req.body[param]</code></td>
</tr>
<tr>
<td><code>@Query(param?: string)</code></td>
<td><code>req.query</code> / <code>req.query[param]</code></td>
</tr>
<tr>
<td><code>@Headers(param?: string)</code></td>
<td><code>req.headers</code> / <code>req.headers[param]</code></td>
</tr>
<tr>
<td><code>@Ip()</code></td>
<td><code>req.ip</code></td>
</tr>
<tr>
<td><code>@HostParam(param?: string)</code></td>
<td><code>req.hosts</code> / <code>req.hosts[param]</code></td>
</tr>
</tbody>
</table>
<p>You can also create your own <strong>custom decorators</strong>. To see why this is useful, consider a common pattern in Node.js applications: properties are attached to the <strong>request</strong> object and then extracted manually in each route handler, with code like the following:</p>
<pre data-lang="typescript"><code>const user = req.user;</code></pre>
<p>To make your code more readable and transparent, you can create a <code>@User()</code> decorator and reuse it across all of your controllers:</p>
<pre data-lang='typescript title="user.decorator.ts"'><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =&gt; {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);</code></pre>
<p>You can then use it wherever you need it:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@User() user: UserEntity) {
  console.log(user);
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(User())
async findOne(user) {
  console.log(user);
}</code></pre>
<h2 id="passing-data">Passing data</h2>
<p>When the behavior of your decorator depends on some condition, use the <code>data</code> parameter to pass an argument to the decorator's factory function. One use case is a custom decorator that extracts a property from the request object by key. Suppose, for example, that your <a href="#/security/authentication#read-the-current-user">authentication layer</a> validates requests and attaches a user entity to the request object. The user entity for an authenticated request might look like this:</p>
<pre data-lang="json"><code>{
  "id": 101,
  "firstName": "Alan",
  "lastName": "Turing",
  "email": "alan@email.com",
  "roles": ["admin"]
}</code></pre>
<p>Let's define a decorator that takes a property name as a key and returns the associated value if it exists (or <code>undefined</code> if it doesn't, or if the <code>user</code> object has not been created):</p>
<pre data-lang='typescript title="user.decorator.ts"'><code>import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const User = createParamDecorator(
  (data: string, ctx: ExecutionContext) =&gt; {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);</code></pre>
<pre data-lang='javascript title="user.decorator.js"'><code>import { createParamDecorator } from '@nestjs/common';

export const User = createParamDecorator((data, ctx) =&gt; {
  const request = ctx.switchToHttp().getRequest();
  const user = request.user;

  return data ? user &amp;&amp; user[data] : user;
});</code></pre>
<p>You can then access a particular property through the <code>@User()</code> decorator in the controller:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@User('firstName') firstName: string) {
  console.log(\`Hello \${firstName}\`);
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(User('firstName'))
async findOne(firstName) {
  console.log(\`Hello \${firstName}\`);
}</code></pre>
<p>You can use the same decorator with different keys to access different properties. If the <code>user</code> object is deep or complex, this keeps route handler implementations simpler and more readable.</p>
<blockquote>
<p><strong>Hint</strong> <code>createParamDecorator&lt;T&gt;()</code> is generic, so you can enforce type safety explicitly, e.g., <code>createParamDecorator&lt;string&gt;((data, ctx) =&gt; ...)</code>. Alternatively, specify a parameter type in the factory function, e.g., <code>createParamDecorator((data: string, ctx) =&gt; ...)</code>. If you omit both, <code>data</code> is typed as <code>any</code>.</p>
</blockquote>
<h2 id="working-with-pipes">Working with pipes</h2>
<p>Nest treats custom param decorators the same way as the built-in ones (<code>@Body()</code>, <code>@Param()</code>, and <code>@Query()</code>). This means pipes also run for parameters annotated with custom decorators (in our examples, the <code>user</code> argument). You can also apply a pipe directly to the custom decorator:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(
  @User(new ValidationPipe({ validateCustomDecorators: true }))
  user: UserEntity,
) {
  console.log(user);
}</code></pre>
<pre data-lang="javascript"><code>@Get()
@Bind(User(new ValidationPipe({ validateCustomDecorators: true })))
async findOne(user) {
  console.log(user);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> By default, <code>ValidationPipe</code> does not validate arguments annotated with custom decorators. That's why the example above sets the <code>validateCustomDecorators</code> option to <code>true</code>.</p>
</blockquote>
<p>Custom decorators also accept the <code>schema</code> option of the built-in parameter decorators. Pass a <a href="https://standardschema.dev/">Standard Schema</a> compatible schema, such as a Zod schema, and a <code>StandardSchemaValidationPipe</code> with the <code>validateCustomDecorators</code> option enabled validates the decorator's value against it:</p>
<pre data-lang="typescript"><code>@Get()
async findOne(@User('email', { schema: z.email() }) email: string) {
  console.log(email);
}</code></pre>
<p>See <a href="#/application/validation#validating-custom-decorators">Validating custom decorators</a> for details.</p>
<h2 id="decorator-composition">Decorator composition</h2>
<p>Nest provides the <code>applyDecorators()</code> helper to compose multiple decorators. For example, suppose you want to combine all authentication-related decorators into a single decorator:</p>
<pre data-lang='typescript title="auth.decorator.ts"'><code>import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';

export function Auth(...roles: Role[]) {
  return applyDecorators(
    SetMetadata('roles', roles),
    UseGuards(AuthGuard, RolesGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: 'Unauthorized' }),
  );
}</code></pre>
<pre data-lang='javascript title="auth.decorator.js"'><code>import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';

export function Auth(...roles) {
  return applyDecorators(
    SetMetadata('roles', roles),
    UseGuards(AuthGuard, RolesGuard),
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: 'Unauthorized' }),
  );
}</code></pre>
<p>You can then use this custom <code>@Auth()</code> decorator as follows:</p>
<pre data-lang="typescript"><code>@Get('users')
@Auth('admin')
findAllUsers() {}</code></pre>
<p>This applies all four decorators with a single declaration.</p>
<blockquote>
<p><strong>Warning</strong> The <code>@ApiHideProperty()</code> decorator from the <code>@nestjs/swagger</code> package is not composable and does not work correctly with the <code>applyDecorators()</code> function.</p>
</blockquote>
`
})
