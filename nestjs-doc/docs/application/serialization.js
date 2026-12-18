registerDocument("/application/serialization", {
  ko: `<p>직렬화는 목표가 네트워크 응답에서 반환되기 전에 일어나. 변환 및 클라이언트로 전송된 데이터를 위생화하기위한 규칙을 정의 할 수 있는 권리 공간입니다. 예를 들어, 암호와 같은 민감한 데이터는 항상 응답에서 제외되어야하며 일부 속성은 더 많은 변환이 필요할 수 있습니다. 모든 핸들러에서 수동으로 이러한 변환을 수행하면 tedious 및 오류 프로, 그리고 모든 경우가 덮여 있는지 확인하기 어렵습니다.</p>
<h2 id="overview">개요</h2>
<p>Nest는 이러한 규칙을 설명하는 두 개의 내장 상호 콘센트를 제공합니다.</p>
<ul>
<li><p><code>ClassSerializerInterceptor</code>는 <a href="https://github.com/typestack/class-transformer">class-transformer</a> 패키지를 사용합니다. 라우트 핸들러에 의해 반환된 값이 걸리며 <code>instanceToPlain()</code> 함수를 적용하여 <code>class-transformer</code> 장식품을 개성 또는 DTO 클래스에 선언합니다. 이 장의 첫 번째 부분은이 접근 방식을 다룹니다.</p>
</li>
<li><p><code>StandardSchemaSerializerInterceptor</code>는 <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, <a href="https://arktype.io/">ArkType</a> 또는 다른 표준 Schema 호환 라이브러리에 쓰여진 스키마와 응답을 검증하고 변환합니다. <a href="#/application/serialization#schema-based-serialization">Schema 기반 serialization</a>을 참조하십시오. <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Neither 인터셉터는 <a href="#/http/file-upload#streaming-files">StreamableFile</a> 응답을 직렬화합니다.</p>
</blockquote>
<p>스트림 응답은 HTTP 경로의 시간에 한 객체를 일렬로 세웁니다. 각 객체 모드 <code>Readable</code> 또는 <code>ReadableStream</code> 수율은 JSON의 라인으로 보내지기 전에 인터셉터를 통해 이동합니다. 문자열과 바이너리 펑크는 변경되지 않습니다. <a href="#/http/streaming-responses#interceptors">↗ streamed response</a></p>
<h2 id="exclude-properties">속성을 제외합니다.</h2>
<p><code>password</code> 속성을 제외한 모든 응답에서 사용자의 엔티티티티를 제외합니다. 다음과 같이 엔티티티를 주석:</p>
<pre data-lang="typescript"><code>import { Exclude } from 'class-transformer';

export class UserEntity {
  id: number;
  firstName: string;
  lastName: string;

  @Exclude()
  password: string;

  constructor(partial: Partial&lt;UserEntity&gt;) {
    Object.assign(this, partial);
  }
}</code></pre>
<p>이제는 이 클래스의 인스턴스를 반환하는 라우트 핸들러와 컨트롤러를 고려:</p>
<pre data-lang="typescript"><code>@UseInterceptors(ClassSerializerInterceptor)
@Get()
findOne(): UserEntity {
  return new UserEntity({
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    password: 'password',
  });
}</code></pre>
<blockquote>
<p>경고 핸들러는 클래스의 인스턴스를 반환해야 합니다. <code>{ user: new UserEntity() }</code>과 같은 일반 JavaScript 객체는 올바르게 일련되지 않습니다. 일반 객체를 직렬화하려면 <a href="#/application/serialization#transform-plain-objects">Transform 일반 객체</a>를 참조하십시오.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> <code>ClassSerializerInterceptor</code>는 <code>@nestjs/common</code>에서 가져오기됩니다.</p>
</blockquote>
<p>이 엔드포인트가 요청되면 클라이언트는 다음 응답을받습니다.</p>
<pre data-lang="json"><code>{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe"
}</code></pre>
<p>인터셉터는 또한 애플리케이션을 경계 할 수 있습니다 (빈딩 인터셉터 참조). 함께, 인터셉터 및 엔티티티 클래스 선언은 <code>UserEntity</code> omits를 <code>password</code> 속성을 반환하는 모든 라우트 핸들러가 한 곳에서이 규칙을 시행합니다. <a href="#/interceptors#binding-interceptors">↗ Binding interceptors</a></p>
<h2 id="expose-properties">Expose 속성</h2>
<p>속성에 대한 별명 이름을 제공 하는 <code>@Expose()</code> 데코레이터를 사용하거나 아래 표시된대로 함수 (similar to <strong>getter</strong>)와 속성 값을 준수합니다.</p>
<pre data-lang="typescript"><code>@Expose()
get fullName(): string {
  return \`\${this.firstName} \${this.lastName}\`;
}</code></pre>
<h2 id="transform">Transform</h2>
<p>추가 데이터 변환을위한 <code>@Transform()</code> 데코레이터를 사용합니다. 예를 들어, 다음 구성은 전체 객체 대신 <code>RoleEntity</code>의 <code>name</code> 속성을 반환합니다.</p>
<pre data-lang="typescript"><code>@Transform(({ value }) =&gt; value.name)
role: RoleEntity;</code></pre>
<h2 id="pass-options">Pass 옵션</h2>
<p>변환 기능의 기본 동작을 무시하려면 <code>@SerializeOptions()</code> 데코레이터에 옵션을 전달합니다.</p>
<pre data-lang="typescript"><code>@SerializeOptions({
  excludePrefixes: ['_'],
})
@Get()
findOne(): UserEntity {
  return new UserEntity();
}</code></pre>
<blockquote>
<p><code>@SerializeOptions()</code> 데코레이터는 <code>@nestjs/common</code>에서 가져오기됩니다.</p>
</blockquote>
<p><code>@SerializeOptions()</code>에 전달된 옵션은 <code>instanceToPlain()</code> 함수의 두 번째 인수로 전달됩니다. 이 예에서 <code>_</code> 접두사로 시작하는 모든 속성은 제외됩니다.</p>
<h2 id="transform-plain-objects">Transform 일반 객체</h2>
<p><code>type</code> 옵션은 <code>@SerializeOptions()</code>의 응답을 직렬화하기 전에 지정된 클래스의 인스턴스로 변환하므로 클래스의 <code>class-transformer</code> 데코레이터는 핸들러가 일반 객체를 반환 할 때도 적용됩니다. 이 클래스를 즉시 또는 <code>plainToInstance()</code> 호출 할 필요가 제거.</p>
<p>아래 예에서, 두 조건부 지점은 일반 JavaScript 객체를 반환, 이는 관련된 장식품으로 <code>UserEntity</code> 인스턴스로 변환됩니다:</p>
<pre data-lang="typescript"><code>@UseInterceptors(ClassSerializerInterceptor)
@SerializeOptions({ type: UserEntity })
@Get()
findOne(@Query('id', ParseIntPipe) id: number): UserEntity {
  if (id === 1) {
    return {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      password: 'password',
    };
  }

  return {
    id: 2,
    firstName: 'Kamil',
    lastName: 'Mysliwiec',
    password: 'password2',
  };
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Declaring the handler's return type lets TypeScript check that the 반환된 일반 객체는 DTO 또는 엔터티의 모양을 일치시킵니다. <code>plainToInstance()</code> 함수는 이 유형의 검사를 제공하지 않습니다. 따라서 잘못된 객체는 unnoticed 할 수 있습니다.</p>
</blockquote>
<blockquote>
<p>경고 응답은 유형 종류에 의해 형성되고, 반환된 값의 종류에 의해 아닙니다. 다른 법인의 인스턴스와 같은 유형 클래스의 인스턴스가 아닌 값은 일반 객체와 같이 변환됩니다. <code>@Exclude()</code>과 같은 자체 클래스의 데코레이터는 무시되며, 유형 클래스가 비정되지 않은 속성이 무시됩니다. 타입 클래스의 속성을 보내려면 <code>@Expose()</code>로 각각 장식하고 excludeExtraneousValues를 추가하십시오. <code>@SerializeOptions()</code> 데코레이터의 옵션에 대한 사실.</p>
</blockquote>
<h2 id="schema-based-serialization">Schema 기반 serialization</h2>
<p><code>StandardSchemaSerializerInterceptor</code>은 클래스 데코레이터 대신 스키마와 반응합니다. schema는 API를 남겨두는 것을 정확하게 설명합니다: interceptor는 schema를 통해서 라우트 핸들러에 의해 반환된 가치를 실행하고 클라이언트에 schema의 산출을 보냅니다. <a href="https://standardschema.dev/">Standard Schema</a> 사양을 구현하는 스키마를 허용합니다. 이 섹션의 예는 Zod를 사용합니다.</p>
<p><code>z.object()</code> 스트립 속성 때문에 스키마 선언하지 않습니다, 응답 스키마도 허용 목록입니다. 다음 schema는 사용자가 <code>password</code>가 전송되지 않았는지 보증합니다. 심지어 서비스가 전체 데이터베이스 행을 반환 할 때 :</p>
<pre data-lang='typescript title="user-response.schema.ts"'><code>import { z } from 'zod';

export const userResponseSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
});

export type UserResponse = z.infer&lt;typeof userResponseSchema&gt;;</code></pre>
<p>interceptor를 비우고 <code>@SerializeOptions()</code> 데코레이터의 <code>schema</code> 옵션으로 <code>schema</code>을 선택하십시오.</p>
<pre data-lang='typescript title="users.controller.ts"'><code>import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  SerializeOptions,
  StandardSchemaSerializerInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { userResponseSchema } from './user-response.schema.js';
import { UsersService } from './users.service.js';

@Controller('users')
@UseInterceptors(StandardSchemaSerializerInterceptor)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  @SerializeOptions({ schema: userResponseSchema })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Get()
  @SerializeOptions({ schema: userResponseSchema })
  findAll() {
    return this.usersService.findAll();
  }
}</code></pre>
<p>이 서비스는 <code>password</code> 속성을 포함 하는 사용자 레코드를 반환, 하지만 클라이언트는 선언 된 속성만 수신:</p>
<pre data-lang="json"><code>{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe"
}</code></pre>
<p>핸들러가 배열을 반환하면 <code>findAll()</code>이, 인터셉터는 HTTP 경로에 스트림 응답의 각 객체와 같이 각 요소에 스키마를 적용합니다. 단일 항목의 스키마를 통과, 배열 스키마. <a href="#/http/streaming-responses#interceptors">↗ streamed response</a></p>
<p><code>null</code>, <code>undefined</code>, primitive 값, <code>StreamableFile</code> 응답은 schema 없이 핸들러의 응답으로 변경되지 않습니다.</p>
<h2 id="transforming-responses-with-schemas">schemas와 응답을 변환하는 설명.</h2>
<p>Schema 변환은 <code>@Expose()</code>과 <code>@Transform()</code>가 클래스에 대해 무엇을 덮습니다. 다음 스키마는 computed <code>fullName</code> 속성을 추가하고 그 이름을 가진 배열 된 <code>role</code> 객체를 대체합니다.</p>
<pre data-lang='typescript title="user-response.schema.ts"'><code>import { z } from 'zod';

export const userResponseSchema = z
  .object({
    id: z.number(),
    firstName: z.string(),
    lastName: z.string(),
    role: z.object({ id: z.number(), name: z.string() }),
  })
  .transform((user) =&gt; ({
    id: user.id,
    fullName: \`\${user.firstName} \${user.lastName}\`,
    role: user.role.name,
  }));</code></pre>
<p><code>admin</code> 역할과 사용자를 위해 클라이언트는 다음과 같습니다.</p>
<pre data-lang="json"><code>{
  "id": 1,
  "fullName": "John Doe",
  "role": "admin"
}</code></pre>
<p>Valibot와 쓴 동일한 스키마는 <code>v.pipe()</code>과 <code>v.transform()</code>를 사용합니다.</p>
<pre data-lang="typescript"><code>import * as v from 'valibot';

export const userResponseSchema = v.pipe(
  v.object({
    id: v.number(),
    firstName: v.string(),
    lastName: v.string(),
    role: v.object({ id: v.number(), name: v.string() }),
  }),
  v.transform((user) =&gt; ({
    id: user.id,
    fullName: \`\${user.firstName} \${user.lastName}\`,
    role: user.role.name,
  })),
);</code></pre>
<h2 id="binding-the-schema-serializer">schema serializer를 바인딩합니다.</h2>
<p><code>@SerializeOptions()</code>은 컨트롤러 클래스뿐만 아니라 라우트 핸들러를 장식 할 수 있습니다. 클래스에 설정 스키마는 모든 핸들러에 적용되며 핸들러에 설정된 스키마는 우선순위가 걸립니다.</p>
<pre data-lang="typescript"><code>@Controller('users')
@UseInterceptors(StandardSchemaSerializerInterceptor)
@SerializeOptions({ schema: userResponseSchema })
export class UsersController {}</code></pre>
<p>인터셉터 애플리케이션을 바인딩하려면 <code>Reflector</code> 인스턴스를 통과하면, 인터셉터가 <code>@SerializeOptions()</code> 메타데이터를 읽는 것을 사용합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.useGlobalInterceptors(
  new StandardSchemaSerializerInterceptor(app.get(Reflector)),
);</code></pre>
<p>또는, <code>APP_INTERCEPTOR</code> 토큰으로 등록, 바인딩 인터셉터에 설명 된 것과 같은 Nest는 <code>Reflector</code>를 당신을 위해 주입합니다. 스키마가없는 핸들러는 글로벌 인터셉터에 영향을 미치지 않습니다. <a href="#/interceptors#binding-interceptors">↗ Binding interceptors</a></p>
<p>인터셉터 생성기는 핸들러와 컨트롤러가 스키마를 설정할 때도 기본 옵션을 허용한다.</p>
<table>
<tr>
<td><code>schema</code></td>
<td><code>@SerializeOptions()</code>이 제공하지 않는 경우 사용되는 기본 스키마.</td>
</tr>
<tr>
<td><code>validateOptions</code></td>
<td>옵션은 schema의 <code>~standard.validate()</code> 방법로 전달, 라이브러리에 대한 지원. 핸들러는 <code>@SerializeOptions()</code>의 <code>validateOptions</code> 옵션으로 배제 할 수 있습니다.</td>
</tr>
</table>
<h2 id="serialization-errors">직렬화 오류</h2>
<p>누락된 또는 잘못된 재산과 같은 스키마와 일치하지 않는 응답은 서버의 버그를 나타내며 요청을 가진 문제가 아닙니다. 이 경우, 인터셉터는 schema의 문제를 나열하는 오류를 던지고 클라이언트는 부분적으로 직렬화 된 데이터 대신 <code>500 Internal Server Error</code> 응답을받습니다. 문제 포함 오류 메시지는 기본 예외 필터에 의해 로그됩니다.</p>
<p>Valibot를 사용하는 작업 예는 여기에 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/36-valibot-serializer">↗ here</a></p>
<h2 id="example">예제</h2>
<p><code>ClassSerializerInterceptor</code>의 작업 예는 여기에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/21-serializer">↗ here</a></p>
<h2 id="websockets-and-microservices">WebSockets 및 Microservices</h2>
<p>는 HTTP 애플리케이션(예: Express 또는 Fastify)을 사용하여 예를 보여줍니다. <code>ClassSerializerInterceptor</code>과 <code>StandardSchemaSerializerInterceptor</code> 모두는 WebSockets 및 microservices와 동일하게 작동하며, 수송에 상관없이 작동합니다. 예외는 스트림입니다: HTTP 경로에만 직렬화 된 각 객체, 및 WebSockets, microservices 및 GraphQL 구독과 같은 다른 운송을 산출하고, handler로 스트림을 수신합니다.</p>
<h2 id="learn-more">더 알아보기.</h2>
<p>클래스 트랜스포머 저장소에 대한 사용 가능한 데코레이터와 옵션에 대해 더 읽어보십시오. 스키마 라이브러리의 경우 <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a> 및 <a href="https://arktype.io/">ArkType</a> 문서를 참조하십시오. <a href="https://github.com/typestack/class-transformer">↗ class-transformer</a></p>
`,
  en: `<p>Serialization happens before objects are returned in a network response. It is the right place to define rules for transforming and sanitizing the data sent to the client. For example, sensitive data such as passwords must always be excluded from the response, and some properties may need further transformation, such as returning only a subset of an entity's properties. Performing these transformations manually in every handler is tedious and error-prone, and makes it hard to be sure that every case is covered.</p>
<h2 id="overview">Overview</h2>
<p>Nest provides two built-in interceptors that apply these rules declaratively:</p>
<ul>
<li><p><code>ClassSerializerInterceptor</code> uses the <a href="https://github.com/typestack/class-transformer">class-transformer</a> package. It takes the value returned by a route handler and applies the <code>instanceToPlain()</code> function to it, which honors the <code>class-transformer</code> decorators declared on the entity or DTO class. The first part of this chapter covers this approach.</p>
</li>
<li><p><code>StandardSchemaSerializerInterceptor</code> validates and transforms responses with a schema written in <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, <a href="https://arktype.io/">ArkType</a>, or any other <a href="https://standardschema.dev/">Standard Schema</a> compatible library. See <a href="#/application/serialization#schema-based-serialization">Schema-based serialization</a>.</p>
</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Neither interceptor serializes <a href="#/http/file-upload#streaming-files">StreamableFile</a> responses.</p>
</blockquote>
<p>A <a href="#/http/streaming-responses#interceptors">streamed response</a> is serialized one object at a time on HTTP routes: each object that an async generator, an object-mode <code>Readable</code>, or a <code>ReadableStream</code> yields goes through the interceptor before it is sent as a line of JSON. Strings and binary chunks are sent unchanged.</p>
<h2 id="exclude-properties">Exclude properties</h2>
<p>Suppose you want to exclude the <code>password</code> property of a user entity from every response. Annotate the entity as follows:</p>
<pre data-lang="typescript"><code>import { Exclude } from 'class-transformer';

export class UserEntity {
  id: number;
  firstName: string;
  lastName: string;

  @Exclude()
  password: string;

  constructor(partial: Partial&lt;UserEntity&gt;) {
    Object.assign(this, partial);
  }
}</code></pre>
<p>Now consider a controller with a route handler that returns an instance of this class:</p>
<pre data-lang="typescript"><code>@UseInterceptors(ClassSerializerInterceptor)
@Get()
findOne(): UserEntity {
  return new UserEntity({
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    password: 'password',
  });
}</code></pre>
<blockquote>
<p><strong>Warning</strong> The handler must return an instance of the class. A plain JavaScript object, such as <code>{ user: new UserEntity() }</code>, is not serialized correctly. To serialize plain objects, see <a href="#/application/serialization#transform-plain-objects">Transform plain objects</a>.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The <code>ClassSerializerInterceptor</code> is imported from <code>@nestjs/common</code>.</p>
</blockquote>
<p>When this endpoint is requested, the client receives the following response:</p>
<pre data-lang="json"><code>{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe"
}</code></pre>
<p>The interceptor can also be bound application-wide (see <a href="#/interceptors#binding-interceptors">Binding interceptors</a>). Together, the interceptor and the entity class declaration ensure that <strong>every</strong> route handler that returns a <code>UserEntity</code> omits the <code>password</code> property, which enforces this rule in one place.</p>
<h2 id="expose-properties">Expose properties</h2>
<p>Use the <code>@Expose()</code> decorator to provide alias names for properties, or to compute a property value with a function (similar to a <strong>getter</strong>), as shown below.</p>
<pre data-lang="typescript"><code>@Expose()
get fullName(): string {
  return \`\${this.firstName} \${this.lastName}\`;
}</code></pre>
<h2 id="transform">Transform</h2>
<p>Use the <code>@Transform()</code> decorator for additional data transformation. For example, the following construct returns the <code>name</code> property of the <code>RoleEntity</code> instead of the whole object.</p>
<pre data-lang="typescript"><code>@Transform(({ value }) =&gt; value.name)
role: RoleEntity;</code></pre>
<h2 id="pass-options">Pass options</h2>
<p>To override the default behavior of the transformation functions, pass options to the <code>@SerializeOptions()</code> decorator.</p>
<pre data-lang="typescript"><code>@SerializeOptions({
  excludePrefixes: ['_'],
})
@Get()
findOne(): UserEntity {
  return new UserEntity();
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@SerializeOptions()</code> decorator is imported from <code>@nestjs/common</code>.</p>
</blockquote>
<p>Options passed to <code>@SerializeOptions()</code> are forwarded as the second argument of the underlying <code>instanceToPlain()</code> function. In this example, all properties that begin with the <code>_</code> prefix are excluded.</p>
<h2 id="transform-plain-objects">Transform plain objects</h2>
<p>The <code>type</code> option of <code>@SerializeOptions()</code> converts responses into instances of the specified class before they are serialized, so the class's <code>class-transformer</code> decorators apply even when the handler returns a plain object. This removes the need to instantiate the class or call <code>plainToInstance()</code> in every handler.</p>
<p>In the example below, both conditional branches return plain JavaScript objects, which are converted into <code>UserEntity</code> instances with the relevant decorators applied:</p>
<pre data-lang="typescript"><code>@UseInterceptors(ClassSerializerInterceptor)
@SerializeOptions({ type: UserEntity })
@Get()
findOne(@Query('id', ParseIntPipe) id: number): UserEntity {
  if (id === 1) {
    return {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      password: 'password',
    };
  }

  return {
    id: 2,
    firstName: 'Kamil',
    lastName: 'Mysliwiec',
    password: 'password2',
  };
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Declaring the handler's return type lets TypeScript check that the returned plain object matches the shape of the DTO or entity. The <code>plainToInstance()</code> function doesn't provide this type checking, so a mismatched object can go unnoticed.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> The response is shaped by the <code>type</code> class, not by the class of the returned value. A value that isn't an instance of the <code>type</code> class, such as an instance of another entity, is converted like a plain object: the decorators of its own class, such as <code>@Exclude()</code>, are ignored, and properties that the <code>type</code> class doesn't declare are copied unchanged. To send only the properties of the <code>type</code> class, decorate each of them with <code>@Expose()</code> and add <code>excludeExtraneousValues: true</code> to the options of the same <code>@SerializeOptions()</code> decorator.</p>
</blockquote>
<h2 id="schema-based-serialization">Schema-based serialization</h2>
<p>The <code>StandardSchemaSerializerInterceptor</code> shapes responses with a schema instead of class decorators. The schema describes exactly what leaves the API: the interceptor runs the value returned by the route handler through the schema and sends the schema's output to the client. It accepts any schema that implements the <a href="https://standardschema.dev/">Standard Schema</a> specification. The examples in this section use Zod.</p>
<p>Because <code>z.object()</code> strips properties the schema doesn't declare, a response schema is also an allowlist. The following schema guarantees that a user's <code>password</code> is never sent, even when the service returns the full database row:</p>
<pre data-lang='typescript title="user-response.schema.ts"'><code>import { z } from 'zod';

export const userResponseSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
});

export type UserResponse = z.infer&lt;typeof userResponseSchema&gt;;</code></pre>
<p>Bind the interceptor and select the schema with the <code>schema</code> option of the <code>@SerializeOptions()</code> decorator:</p>
<pre data-lang='typescript title="users.controller.ts"'><code>import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  SerializeOptions,
  StandardSchemaSerializerInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { userResponseSchema } from './user-response.schema.js';
import { UsersService } from './users.service.js';

@Controller('users')
@UseInterceptors(StandardSchemaSerializerInterceptor)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  @SerializeOptions({ schema: userResponseSchema })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Get()
  @SerializeOptions({ schema: userResponseSchema })
  findAll() {
    return this.usersService.findAll();
  }
}</code></pre>
<p>The service returns user records that include a <code>password</code> property, but the client receives only the declared properties:</p>
<pre data-lang="json"><code>{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe"
}</code></pre>
<p>When a handler returns an array, as <code>findAll()</code> does, the interceptor applies the schema to <strong>each element</strong>, as it does to each object of a <a href="#/http/streaming-responses#interceptors">streamed response</a> on an HTTP route. Pass the schema of a single item, not an array schema.</p>
<p><code>null</code>, <code>undefined</code>, primitive values, and <code>StreamableFile</code> responses are sent unchanged, as are responses of handlers without a schema.</p>
<h2 id="transforming-responses-with-schemas">Transforming responses with schemas</h2>
<p>Schema transformations cover what <code>@Expose()</code> and <code>@Transform()</code> do for classes. The following schema adds a computed <code>fullName</code> property and replaces the nested <code>role</code> object with its name:</p>
<pre data-lang='typescript title="user-response.schema.ts"'><code>import { z } from 'zod';

export const userResponseSchema = z
  .object({
    id: z.number(),
    firstName: z.string(),
    lastName: z.string(),
    role: z.object({ id: z.number(), name: z.string() }),
  })
  .transform((user) =&gt; ({
    id: user.id,
    fullName: \`\${user.firstName} \${user.lastName}\`,
    role: user.role.name,
  }));</code></pre>
<p>For a user with the <code>admin</code> role, the client receives:</p>
<pre data-lang="json"><code>{
  "id": 1,
  "fullName": "John Doe",
  "role": "admin"
}</code></pre>
<p>The same schema written with Valibot uses <code>v.pipe()</code> and <code>v.transform()</code>:</p>
<pre data-lang="typescript"><code>import * as v from 'valibot';

export const userResponseSchema = v.pipe(
  v.object({
    id: v.number(),
    firstName: v.string(),
    lastName: v.string(),
    role: v.object({ id: v.number(), name: v.string() }),
  }),
  v.transform((user) =&gt; ({
    id: user.id,
    fullName: \`\${user.firstName} \${user.lastName}\`,
    role: user.role.name,
  })),
);</code></pre>
<h2 id="binding-the-schema-serializer">Binding the schema serializer</h2>
<p><code>@SerializeOptions()</code> can decorate a controller class as well as a route handler. A schema set on the class applies to all of its handlers, and a schema set on a handler takes precedence:</p>
<pre data-lang="typescript"><code>@Controller('users')
@UseInterceptors(StandardSchemaSerializerInterceptor)
@SerializeOptions({ schema: userResponseSchema })
export class UsersController {}</code></pre>
<p>To bind the interceptor application-wide, pass it the <code>Reflector</code> instance, which the interceptor uses to read the <code>@SerializeOptions()</code> metadata:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule);
app.useGlobalInterceptors(
  new StandardSchemaSerializerInterceptor(app.get(Reflector)),
);</code></pre>
<p>Alternatively, register it with the <code>APP_INTERCEPTOR</code> token, as described in <a href="#/interceptors#binding-interceptors">Binding interceptors</a>, and Nest injects the <code>Reflector</code> for you. Handlers without a schema are not affected by the global interceptor.</p>
<p>The interceptor constructor also accepts default options, which apply when neither the handler nor its controller sets a schema:</p>
<table>
<tr>
<td><code>schema</code></td>
<td>The default schema used when <code>@SerializeOptions()</code> doesn't provide one.</td>
</tr>
<tr>
<td><code>validateOptions</code></td>
<td>Options forwarded to the schema's <code>~standard.validate()</code> method, for libraries that support them. A handler can override them with the <code>validateOptions</code> option of <code>@SerializeOptions()</code>.</td>
</tr>
</table>
<h2 id="serialization-errors">Serialization errors</h2>
<p>A response that doesn't match its schema, such as a record with a missing or mistyped property, indicates a bug on the server, not a problem with the request. In that case, the interceptor throws an error that lists the schema's issues, and the client receives a <code>500 Internal Server Error</code> response instead of partially serialized data. The error message, including the issues, is logged by the default exception filter.</p>
<p>A working example that uses Valibot is available <a href="https://github.com/nestjs/nest/tree/master/sample/36-valibot-serializer">here</a>.</p>
<h2 id="example">Example</h2>
<p>A working example of the <code>ClassSerializerInterceptor</code> is available <a href="https://github.com/nestjs/nest/tree/master/sample/21-serializer">here</a>.</p>
<h2 id="websockets-and-microservices">WebSockets and Microservices</h2>
<p>While this chapter shows examples using HTTP applications (e.g., Express or Fastify), both <code>ClassSerializerInterceptor</code> and <code>StandardSchemaSerializerInterceptor</code> work the same for WebSockets and microservices, regardless of the transport. The exception is a stream: only on HTTP routes is each object it yields serialized, and other transports, such as WebSockets, microservices, and GraphQL subscriptions, receive the stream as the handler returned it.</p>
<h2 id="learn-more">Learn more</h2>
<p>Read more about available decorators and options in the <a href="https://github.com/typestack/class-transformer">class-transformer</a> repository. For schema libraries, see the <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a>, and <a href="https://arktype.io/">ArkType</a> documentation.</p>
`
})
