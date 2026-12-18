registerDocument("/graphql/other-features", {
  ko: `<p>GraphQL 세계에서는 <strong>인증</strong>이나 작업의 부작용과 같은 문제의 처리에 대해 많은 논쟁이 있습니다. 일부 사업 논리 내에서 그들을 처리, 일부 사용 더 높은-주문 기능을 사용하여 쿼리와 논리와 mutations를 강화, 다른 사람 schema 지침을 사용. 한 사이즈의 옵션이 없습니다. <a href="https://www.apollographql.com/docs/apollo-server/schema/directives/">↗ schema directives</a></p>
<p>Nest는 <a href="#/guards">가드</a>와 <a href="#/interceptors">인터셉터</a>와 같은 크로스 플랫폼 기능에 이러한 문제를 해결합니다. 이 목표는 중복을 줄이고 잘 구조화, 읽기 쉬운, 일관된 애플리케이션을 만들 수 있도록하는 도구를 제공합니다.</p>
<h2 id="overview">개요</h2>
<p>표준 <a href="#/guards">가드</a>, <a href="#/interceptors">인터셉터</a>, 필터, <a href="#/pipes">파이프</a>를 사용할 수 있습니다 GraphQL과 같은 방법을 어떤 RESTful 애플리케이션과 함께. 당신은 또한 <a href="#/custom-decorators">사용자 정의 데코레이터</a> 기능으로 자신의 데코레이터를 만들 수 있습니다. GraphQL 쿼리 핸들러를 고려하십시오. <a href="#/exception-filters">↗ filters</a></p>
<pre data-lang="typescript"><code>@Query('author')
@UseGuards(AuthGuard)
async getAuthor(@Args('id', ParseIntPipe) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>GraphQL는 가드와 파이프와 같은 방법을 HTTP REST 핸들러가 수행한다. 이 방법은 인증 로직을 감시로 이동할 수 있으며 REST와 GraphQL API를 통해 동일한 보안 클래스를 재사용할 수 있습니다. Interceptors는 두 가지 유형의 애플리케이션을 통해 동일한 방법을 작동:</p>
<pre data-lang="typescript"><code>@Mutation()
@UseInterceptors(EventsInterceptor)
async upvotePost(@Args('postId') postId: number) {
  return this.postsService.upvoteById({ id: postId });
}</code></pre>
<h2 id="execution-context">실행 컨텍스트</h2>
<p>GraphQL은 들어오는 요청에 따라 다른 유형의 데이터를 수신하므로, 가드 및 인터셉터가 GraphQL과 REST와 다를 수 있는 <a href="#/fundamentals/execution-context">실행 컨텍스트</a>가 제공됩니다. GraphQL의 해결자는 인수의 구별 세트를 가지고 있습니다. 루트, <code>args</code>, <code>context</code>, 그리고 <code>info</code>. 따라서, 가드와 인터셉터는 <code>GqlExecutionContext</code>에 generic <code>ExecutionContext</code>를 변환해야 합니다.</p>
<pre data-lang="typescript"><code>import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    return true;
  }
}</code></pre>
<p><code>GqlExecutionContext.create()</code>에 의해 반환된 객체는 각 GraphQL의 해결 인자 (예를들면 <strong>get</strong>Args(), <code>getContext()</code> 등)에 대한 get 메소드를 노출합니다. context를 변형하면 현재 요청에 GraphQL 인수를 선택할 수 있습니다.</p>
<h2 id="exception-filters">예외 필터</h2>
<p>표준 Nest <a href="#/exception-filters">예외 필터</a>는 GraphQL 애플리케이션과 호환됩니다. <code>ExecutionContext</code>과 마찬가지로 GraphQL 앱은 <code>ArgumentsHost</code> 객체를 <code>GqlArgumentsHost</code> 객체로 변환해야 합니다.</p>
<pre data-lang="typescript"><code>@Catch(HttpException)
export class HttpExceptionFilter implements GqlExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const gqlHost = GqlArgumentsHost.create(host);
    return exception;
  }
}</code></pre>
<blockquote>
<p><code>GqlExceptionFilter</code>과 <code>GqlArgumentsHost</code> 모두 <strong>Hint</strong>는 <code>@nestjs/graphql</code> 패키지에서 가져오기됩니다.</p>
</blockquote>
<p>REST 케이스와는 달리, <code>response</code>을 생성하기 위해 기본 <code>response</code> 객체를 사용하지 않습니다.</p>
<h2 id="custom-decorators">사용자 정의 데코레이터</h2>
<p>언급했듯이, <a href="#/custom-decorators">사용자 정의 데코레이터</a>는 GraphQL 해결사로 예상대로 작동합니다.</p>
<pre data-lang="typescript"><code>export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =&gt;
    GqlExecutionContext.create(ctx).getContext().user,
);</code></pre>
<p>다음과 같이 <code>@User()</code> 관례 장식새김을 사용하십시오:</p>
<pre data-lang="typescript"><code>@Mutation()
async upvotePost(
  @User() user: UserEntity,
  @Args('postId') postId: number,
) {}</code></pre>
<blockquote>
<p>위의 예는 <code>user</code> 객체가 GraphQL 애플리케이션의 상황에 할당 된 것을 가정합니다.</p>
</blockquote>
<h2 id="execute-enhancers-at-the-field-resolver-level">현장의 익스플로러 레벨에서 익스플로러 실행</h2>
<p>GraphQL 컨텍스트에서 Nest는 점진적으로 실행되지 않습니다 (인터ceptors, guards, filter) 필드 레벨에서 기본으로 (이 GitHub 이슈 참조): 그들은 단지 최고 수준의 <code>@Query()</code>/<code>@Mutation()</code> 방법을 실행합니다. Nest를 실행하려면, 가드, 또는 <code>@ResolveField()</code>로 할당 된 방법을 필터링하고 <code>fieldResolverEnhancers</code> 옵션이 <code>GqlModuleOptions</code>로 설정하십시오. <code>'interceptors'</code>, <code>'guards'</code>, <code>'filters'</code>의 목록을 적절한대로 전달하십시오. <a href="https://github.com/nestjs/graphql/issues/320#issuecomment-511193229">↗ this GitHub issue</a></p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  fieldResolverEnhancers: ['interceptors']
}),</code></pre>
<blockquote>
<p>현장 결선에 대한 경고 완화 강화는 많은 레코드를 돌려받을 때 성능 문제를 일으킬 수 있으며 현장 결선은 수천 번의 시간을 실행합니다. <code>fieldResolverEnhancers</code>을 활성화하면 현장 해결사에 대해 엄격하게 필요하지 않은 강화 장치를 건너 뛸 수 있습니다. 다음 돕기 기능으로 이것을 할 수 있습니다.</p>
</blockquote>
<pre data-lang="typescript"><code>export function isResolvingGraphQLField(context: ExecutionContext): boolean {
  if (context.getType&lt;GqlContextType&gt;() === 'graphql') {
    const gqlContext = GqlExecutionContext.create(context);
    const info = gqlContext.getInfo();
    const parentType = info.parentType.name;
    return parentType !== 'Query' &amp;&amp; parentType !== 'Mutation';
  }
  return false;
}</code></pre>
<h2 id="creating-a-custom-driver">사용자 정의 드라이버를 만드는 설명.</h2>
<p>Nest는 박스, <code>@nestjs/apollo</code> 및 <code>@nestjs/mercurius</code>, 새로운 사용자 정의 드라이버를 구축하기위한 API를 제공합니다. 사용자 정의 드라이버를 사용하면 GraphQL 라이브러리를 통합하거나 추가 기능으로 기존 통합을 확장 할 수 있습니다.</p>
<p>예를 들어 <a href="https://github.com/graphql/graphql-http">graphql-http</a> 패키지를 통합하려면 다음 드라이버 클래스를 만들 수 있습니다. <code>start()</code>가 호출되면 Nest는 <code>schema</code>을 이미 생성하고 옵션 객체의 <code>schema</code> 속성에 전달했습니다.</p>
<pre data-lang="typescript"><code>import { AbstractGraphQLDriver, GqlModuleOptions } from '@nestjs/graphql';
import { createHandler } from 'graphql-http/lib/use/express';

class ExpressGraphQLDriver extends AbstractGraphQLDriver {
  async start(options: GqlModuleOptions&lt;any&gt;): Promise&lt;void&gt; {
    const { httpAdapter } = this.httpAdapterHost;
    httpAdapter.use('/graphql', createHandler({ schema: options.schema! }));
  }

  async stop() {}
}</code></pre>
<p>그리고 그 후에 그것을 다음과 같이 사용하십시오:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  driver: ExpressGraphQLDriver,
});</code></pre>
`,
  en: `<p>In the GraphQL world, there is a lot of debate about handling concerns like <strong>authentication</strong> or the <strong>side effects</strong> of operations. Some handle them inside the business logic, some use higher-order functions to enhance queries and mutations with authorization logic, and others use <a href="https://www.apollographql.com/docs/apollo-server/schema/directives/">schema directives</a>. There is no one-size-fits-all answer.</p>
<p>Nest helps address these concerns with its cross-platform features, such as <a href="#/guards">guards</a> and <a href="#/interceptors">interceptors</a>. The goal is to reduce redundancy and provide tooling that helps you create well-structured, readable, and consistent applications.</p>
<h2 id="overview">Overview</h2>
<p>You can use standard <a href="#/guards">guards</a>, <a href="#/interceptors">interceptors</a>, <a href="#/exception-filters">filters</a>, and <a href="#/pipes">pipes</a> with GraphQL the same way as with any RESTful application. You can also create your own decorators with the <a href="#/custom-decorators">custom decorators</a> feature. Consider the following GraphQL query handler:</p>
<pre data-lang="typescript"><code>@Query('author')
@UseGuards(AuthGuard)
async getAuthor(@Args('id', ParseIntPipe) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>GraphQL works with guards and pipes the same way as HTTP REST handlers do. This means you can move your authentication logic to a guard, and even reuse the same guard class across a REST and a GraphQL API. Interceptors work the same way across both types of applications:</p>
<pre data-lang="typescript"><code>@Mutation()
@UseInterceptors(EventsInterceptor)
async upvotePost(@Args('postId') postId: number) {
  return this.postsService.upvoteById({ id: postId });
}</code></pre>
<h2 id="execution-context">Execution context</h2>
<p>Since GraphQL receives a different type of data in the incoming request, the <a href="#/fundamentals/execution-context">execution context</a> that guards and interceptors receive differs between GraphQL and REST. GraphQL resolvers have a distinct set of arguments: <code>root</code>, <code>args</code>, <code>context</code>, and <code>info</code>. Therefore, guards and interceptors must transform the generic <code>ExecutionContext</code> into a <code>GqlExecutionContext</code>:</p>
<pre data-lang="typescript"><code>import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    return true;
  }
}</code></pre>
<p>The object returned by <code>GqlExecutionContext.create()</code> exposes a <strong>get</strong> method for each GraphQL resolver argument (e.g., <code>getArgs()</code>, <code>getContext()</code>, etc.). Once you've transformed the context, you can pick out any GraphQL argument for the current request.</p>
<h2 id="exception-filters">Exception filters</h2>
<p>Standard Nest <a href="#/exception-filters">exception filters</a> are compatible with GraphQL applications as well. As with <code>ExecutionContext</code>, GraphQL apps should transform the <code>ArgumentsHost</code> object into a <code>GqlArgumentsHost</code> object:</p>
<pre data-lang="typescript"><code>@Catch(HttpException)
export class HttpExceptionFilter implements GqlExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const gqlHost = GqlArgumentsHost.create(host);
    return exception;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Both <code>GqlExceptionFilter</code> and <code>GqlArgumentsHost</code> are imported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>Unlike in the REST case, you don't use the native <code>response</code> object to generate a response.</p>
<h2 id="custom-decorators">Custom decorators</h2>
<p>As mentioned, the <a href="#/custom-decorators">custom decorators</a> feature works as expected with GraphQL resolvers:</p>
<pre data-lang="typescript"><code>export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) =&gt;
    GqlExecutionContext.create(ctx).getContext().user,
);</code></pre>
<p>Use the <code>@User()</code> custom decorator as follows:</p>
<pre data-lang="typescript"><code>@Mutation()
async upvotePost(
  @User() user: UserEntity,
  @Args('postId') postId: number,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The example above assumes that the <code>user</code> object is assigned to the context of your GraphQL application.</p>
</blockquote>
<h2 id="execute-enhancers-at-the-field-resolver-level">Execute enhancers at the field resolver level</h2>
<p>In the GraphQL context, Nest doesn't run <strong>enhancers</strong> (the generic name for interceptors, guards, and filters) at the field level by default (see <a href="https://github.com/nestjs/graphql/issues/320#issuecomment-511193229">this GitHub issue</a>): they only run for the top-level <code>@Query()</code>/<code>@Mutation()</code> method. To make Nest execute interceptors, guards, or filters for methods annotated with <code>@ResolveField()</code>, set the <code>fieldResolverEnhancers</code> option in <code>GqlModuleOptions</code>. Pass it a list of <code>'interceptors'</code>, <code>'guards'</code>, and/or <code>'filters'</code> as appropriate:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  fieldResolverEnhancers: ['interceptors']
}),</code></pre>
<blockquote>
<p><strong>Warning</strong> Enabling enhancers for field resolvers can cause performance issues when you return many records and your field resolver runs thousands of times. For this reason, when you enable <code>fieldResolverEnhancers</code>, skip the enhancers that aren't strictly necessary for your field resolvers. You can do this with the following helper function:</p>
</blockquote>
<pre data-lang="typescript"><code>export function isResolvingGraphQLField(context: ExecutionContext): boolean {
  if (context.getType&lt;GqlContextType&gt;() === 'graphql') {
    const gqlContext = GqlExecutionContext.create(context);
    const info = gqlContext.getInfo();
    const parentType = info.parentType.name;
    return parentType !== 'Query' &amp;&amp; parentType !== 'Mutation';
  }
  return false;
}</code></pre>
<h2 id="creating-a-custom-driver">Creating a custom driver</h2>
<p>Nest provides two official drivers out of the box, <code>@nestjs/apollo</code> and <code>@nestjs/mercurius</code>, as well as an API for building new <strong>custom drivers</strong>. With a custom driver, you can integrate any GraphQL library, or extend an existing integration with extra features.</p>
<p>For example, to integrate the <a href="https://github.com/graphql/graphql-http"><code>graphql-http</code></a> package, you could create the following driver class. By the time <code>start()</code> is called, Nest has already generated the schema and passed it in the <code>schema</code> property of the options object:</p>
<pre data-lang="typescript"><code>import { AbstractGraphQLDriver, GqlModuleOptions } from '@nestjs/graphql';
import { createHandler } from 'graphql-http/lib/use/express';

class ExpressGraphQLDriver extends AbstractGraphQLDriver {
  async start(options: GqlModuleOptions&lt;any&gt;): Promise&lt;void&gt; {
    const { httpAdapter } = this.httpAdapterHost;
    httpAdapter.use('/graphql', createHandler({ schema: options.schema! }));
  }

  async stop() {}
}</code></pre>
<p>And then use it as follows:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  driver: ExpressGraphQLDriver,
});</code></pre>
`
})
