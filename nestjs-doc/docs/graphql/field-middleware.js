registerDocument("/graphql/field-middleware", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>필드 미들웨어는 필드가 해결된 후 또는 arbitrary 코드를 실행할 수 있습니다. 필드 미들웨어를 사용하여 필드의 결과를 변환 할 수 있습니다, 필드의 인수를 검증, 또는 필드 레벨 역할 확인 (예를 들어, 중간 파일 기능에 액세스 할 수 있는 역할은 실행).</p>
<p>여러 <code>middleware</code> 기능을 필드에 연결할 수 있습니다. 이 경우, 그들은 사슬을 따라 순차적으로 호출되며, 각 <code>middleware</code>은 다음 것을 호출 할 것인지 결정합니다. <code>middleware</code> 배열 문제의 기능의 순서. 첫번째 것은 가장 넓은 층입니다, 그래서 그것은 첫번째로 실행하고 마지막을 완료합니다 (<code>graphql-middleware</code> 포장에 모방하십시오). 두 번째는 다음 층이므로 두 번째를 실행하고 두 번째를 마지막에 종료합니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>클라이언트로 돌아가기 전에 필드 값을 로그하는 간단한 미들웨어를 만들 수 있습니다.</p>
<pre data-lang="typescript"><code>import { FieldMiddleware, MiddlewareContext, NextFn } from '@nestjs/graphql';

const loggerMiddleware: FieldMiddleware = async (
  ctx: MiddlewareContext,
  next: NextFn,
) =&gt; {
  const value = await next();
  console.log(value);
  return value;
};</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>MiddlewareContext</code>은 GraphQL의 해결자 함수가 일반적으로 (<code>{ source, args, context, info }</code>)를 수신하는 것과 동일한 인수로 구성되는 객체이며 <code>NextFn</code>는 스택(바운드에서 이 필드) 또는 실제 필드 리플러에서 다음 중간웨어를 실행하는 함가져오기니다.</p>
</blockquote>
<blockquote>
<p>경고 필드 미들웨어 기능은 의존성 또는 접근 Nest의 DI 컨테이너를 주입 할 수 없습니다. 그들은 경량 이어야하며 잠재적으로 시간 소모 작업을 수행하지 않습니다 (데이터베이스에서 데이터를 검색). 외부 서비스를 호출하거나 데이터 소스를 쿼리하는 경우, 가드 또는 인터셉터에 루트 쿼리 또는 멘토 핸들러에 바인딩하고 <code>context</code> 객체에 결과를 할당합니다. 필드 미들웨어 (<code>MiddlewareContext</code> 객체를 통해)에서 액세스 할 수 있습니다.</p>
</blockquote>
<p>필드 미들웨어는 <code>FieldMiddleware</code> 인터페이스와 일치해야 합니다. 위의 예에서, 우리는 먼저 <code>next()</code> 함수를 호출 (실제 필드의 해결자를 실행하고 필드 값을 반환), 그리고 그 다음이 값을 터미널에 기록합니다. 미들웨어 함수에서 반환된 값은 필드 값(중요한 값이 <code>undefined</code>를 반환하면 <code>next()</code>의 값이 사용됩니다)을 대체합니다. 우리는 아무것도 변경하지 않으므로 원래의 값을 반환합니다.</p>
<p>이 곳에서는 <code>@Field()</code> 데코레이터에서 직접 미들웨어를 등록하십시오.</p>
<pre data-lang="typescript"><code>@ObjectType()
export class Recipe {
  @Field({ middleware: [loggerMiddleware] })
  title: string;
}</code></pre>
<p>이제 <code>Recipe</code> 객체 유형의 <code>title</code> 필드를 요청할 때마다 필드의 원래 값은 콘솔에 로그인됩니다.</p>
<blockquote>
<p><a href="#/graphql/extensions">확장 기능</a>으로 필드 레벨 권한 시스템을 구현하는 방법을 배우려면 custom metadata를 사용하여보십시오. <a href="#/graphql/extensions#using-custom-metadata">↗ using custom metadata</a></p>
</blockquote>
<blockquote>
<p>경고 필드 미들웨어는 <code>ObjectType</code> 클래스에만 적용할 수 있습니다. 자세한 내용은 이 GitHub 이슈를 참조하십시오. <a href="https://github.com/nestjs/graphql/issues/2446">↗ this GitHub issue</a></p>
</blockquote>
<p>위에서 언급 한대로 중간 기능 내에서 필드의 값을 제어 할 수 있습니다. 데모 목적으로, 조리법의 제목을 위례하십시오 (현재 경우) :</p>
<pre data-lang="typescript"><code>const value = await next();
return value?.toUpperCase();</code></pre>
<p>이 경우, 각 제목은 요청시 자동으로 위약됩니다.</p>
<p>마찬가지로, 사용자 정의 필드의 해결자에 필드 미들웨어를 바인딩 할 수 있습니다 (<code>@ResolveField()</code> 데코레이터와 주석) :</p>
<pre data-lang="typescript"><code>@ResolveField(() =&gt; String, { middleware: [loggerMiddleware] })
title() {
  return 'Placeholder';
}</code></pre>
<blockquote>
<p>이 페이지는 자동으로 번역 되었다. 원문 언어: How to Improvers in the field fixr level). 이 페이지는 원래 페이지의 번역과 번역, 번역, 편집, 편집, 번역, 번역 및 번역에 대한 번역을 포함한다. <a href="#/graphql/other-features#execute-enhancers-at-the-field-resolver-level">↗ executing enhancers at the field resolver level</a></p>
</blockquote>
<h2 id="applying-middleware-with-a-decorator">미들웨어를 데코레이터로 적용하는 설명입니다.</h2>
<p>또는 <code>@UseFieldMiddleware()</code> 데코레이터와 필드 미들웨어를 적용합니다. 필드와 필드 해커 모두에서 작동하며 <code>@Field()</code> 또는 <code>@ResolveField()</code> 데코레이터 아래에 위 또는 배치 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@ObjectType()
export class Recipe {
  @Field()
  @UseFieldMiddleware(loggerMiddleware)
  title: string;
}

@ResolveField(() =&gt; String)
@UseFieldMiddleware(loggerMiddleware)
description() {
  return 'Placeholder';
}</code></pre>
<p>별도의 데코레이터이기 때문에 구성 데코레이터에서 다른 사람들과 결합 할 수 있습니다.</p>
<pre data-lang="typescript"><code>export function Auth(...roles: Role[]) {
  return applyDecorators(
    Extensions({ roles }),
    UseFieldMiddleware(checkRoleMiddleware),
  );
}</code></pre>
<h2 id="global-field-middleware">Global field Middleware</h2>
<p>특정 분야에 직접 바인딩 된 미들웨어 외에도 전세계의 하나 이상의 미들웨어 기능을 등록 할 수 있습니다. Global Middleware는 모든 객체 유형에 자동으로 연결됩니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  autoSchemaFile: 'schema.gql',
  buildSchemaOptions: {
    fieldMiddleware: [loggerMiddleware],
  },
}),</code></pre>
<blockquote>
<p><strong>Hint</strong> Globally 등록 필드 <code>middleware</code> 기능은 로컬 등록 된 것 전에 실행됩니다. <code>middleware</code>의 <code>@Field()</code> 또는 <code>@ResolveField()</code>의 <code>middleware</code> 옵션을 통과 로컬 <code>middleware</code>는 <code>@UseFieldMiddleware()</code>에 적용되기 전에 실행됩니다 (예를 들어, 가장 낮은 것은 <code>@UseGuards()</code>와 같이 먼저 실행됩니다).</p>
</blockquote>
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>Field middleware lets you run arbitrary code <strong>before or after</strong> a field is resolved. You can use field middleware to convert the result of a field, validate the arguments of a field, or check field-level roles (for example, the roles required to access the field the middleware function runs for).</p>
<p>You can connect multiple middleware functions to a field. In this case, they are called sequentially along a chain, where each middleware decides whether to call the next one. The order of the functions in the <code>middleware</code> array matters. The first one is the outermost layer, so it runs first and finishes last (similar to the <code>graphql-middleware</code> package). The second one is the next layer in, so it runs second and finishes second to last.</p>
<h2 id="getting-started">Getting started</h2>
<p>Let's start by creating a simple middleware that logs a field value before it's sent back to the client:</p>
<pre data-lang="typescript"><code>import { FieldMiddleware, MiddlewareContext, NextFn } from '@nestjs/graphql';

const loggerMiddleware: FieldMiddleware = async (
  ctx: MiddlewareContext,
  next: NextFn,
) =&gt; {
  const value = await next();
  console.log(value);
  return value;
};</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>MiddlewareContext</code> is an object that consists of the same arguments that the GraphQL resolver function normally receives (<code>{ source, args, context, info }</code>), while <code>NextFn</code> is a function that executes the next middleware in the stack (bound to this field) or the actual field resolver.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Field middleware functions can't inject dependencies or access Nest's DI container. They are designed to be lightweight and shouldn't perform potentially time-consuming operations (like retrieving data from the database). If you need to call external services or query a data source, do it in a guard or interceptor bound to a root query or mutation handler, and assign the result to the <code>context</code> object. You can then access it from within the field middleware (through the <code>MiddlewareContext</code> object).</p>
</blockquote>
<p>Field middleware must match the <code>FieldMiddleware</code> interface. In the example above, we first call the <code>next()</code> function (which executes the actual field resolver and returns the field value), and then log this value to the terminal. The value returned from the middleware function replaces the field value (if the middleware returns <code>undefined</code>, the value from <code>next()</code> is used). Since we don't want to change anything, we return the original value.</p>
<p>With this in place, register the middleware directly in the <code>@Field()</code> decorator:</p>
<pre data-lang="typescript"><code>@ObjectType()
export class Recipe {
  @Field({ middleware: [loggerMiddleware] })
  title: string;
}</code></pre>
<p>Now, whenever you request the <code>title</code> field of the <code>Recipe</code> object type, the field's original value is logged to the console.</p>
<blockquote>
<p><strong>Hint</strong> To learn how to implement a field-level permissions system with the <a href="#/graphql/extensions">extensions</a> feature, see <a href="#/graphql/extensions#using-custom-metadata">using custom metadata</a>.</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Field middleware can be applied only to <code>ObjectType</code> classes. For more details, see <a href="https://github.com/nestjs/graphql/issues/2446">this GitHub issue</a>.</p>
</blockquote>
<p>As mentioned above, you can control the field's value from within the middleware function. For demonstration purposes, let's uppercase a recipe's title (if present):</p>
<pre data-lang="typescript"><code>const value = await next();
return value?.toUpperCase();</code></pre>
<p>In this case, every title is automatically uppercased when requested.</p>
<p>Likewise, you can bind field middleware to a custom field resolver (a method annotated with the <code>@ResolveField()</code> decorator):</p>
<pre data-lang="typescript"><code>@ResolveField(() =&gt; String, { middleware: [loggerMiddleware] })
title() {
  return 'Placeholder';
}</code></pre>
<blockquote>
<p><strong>Warning</strong> If enhancers are enabled at the field resolver level (see <a href="#/graphql/other-features#execute-enhancers-at-the-field-resolver-level">executing enhancers at the field resolver level</a>), field middleware functions run before any interceptors, guards, etc., <strong>bound to the method</strong> (but after the root-level enhancers registered for query or mutation handlers).</p>
</blockquote>
<h2 id="applying-middleware-with-a-decorator">Applying middleware with a decorator</h2>
<p>Alternatively, apply field middleware with the <code>@UseFieldMiddleware()</code> decorator. It works on both fields and field resolvers, and can be placed above or below the <code>@Field()</code> or <code>@ResolveField()</code> decorator:</p>
<pre data-lang="typescript"><code>@ObjectType()
export class Recipe {
  @Field()
  @UseFieldMiddleware(loggerMiddleware)
  title: string;
}

@ResolveField(() =&gt; String)
@UseFieldMiddleware(loggerMiddleware)
description() {
  return 'Placeholder';
}</code></pre>
<p>Because it's a separate decorator, you can combine it with others in a composed decorator:</p>
<pre data-lang="typescript"><code>export function Auth(...roles: Role[]) {
  return applyDecorators(
    Extensions({ roles }),
    UseFieldMiddleware(checkRoleMiddleware),
  );
}</code></pre>
<h2 id="global-field-middleware">Global field middleware</h2>
<p>In addition to binding middleware directly to a specific field, you can register one or more middleware functions globally. Global middleware is automatically connected to all fields of your object types.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  autoSchemaFile: 'schema.gql',
  buildSchemaOptions: {
    fieldMiddleware: [loggerMiddleware],
  },
}),</code></pre>
<blockquote>
<p><strong>Hint</strong> Globally registered field middleware functions run <strong>before</strong> locally registered ones. Local middleware passed through the <code>middleware</code> option of <code>@Field()</code> or <code>@ResolveField()</code> runs before middleware applied with <code>@UseFieldMiddleware()</code>, which runs in the order given (when the decorator is stacked, the lowest one runs first, as with <code>@UseGuards()</code>).</p>
</blockquote>
`
})
