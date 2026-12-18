registerDocument("/graphql/mutations", {
  ko: `<p>GraphQL의 대부분의 토론은 데이터 fetching에 중점을두고 있지만, 모든 전체 데이터 플랫폼은 서버 측 데이터를 수정하는 방법을 필요로합니다. REST에서, 어떤 요청은 서버에서 부작용을 일으킬 수 있지만, 최고의 연습은 <code>GET</code> 요청에서 데이터를 수정하지 않습니다. GraphQL는 유사합니다: 기술적으로, 어떤 질문든지 자료를 쓸 것을 실행될 수 있었습니다. 그러나 REST와 마찬가지로, 컨벤션은 GraphQL 문서에 명시적으로 쓰여지는 작업의 일부를 보내야 합니다. <a href="https://graphql.org/learn/queries/#mutations">↗ 뮤테이션</a></p>
<p>공식 Apollo 문서는 <code>upvotePost()</code> 뮤테이션 예제를 사용하여 포스트 <code>votes</code> 속성을 증가시킵니다. Nest에 해당하는 뮤테이션을 만들려면 <code>@Mutation()</code> 데코레이터를 사용하십시오. <a href="https://www.apollographql.com/docs/graphql-tools/generate-schema.html">↗ Apollo documentation</a></p>
<h2 id="code-first">코드가 먼저</h2>
<p><a href="#/graphql/resolvers">Resolvers</a> 장에서 <code>AuthorsResolver</code>에 다른 방법을 추가하십시오.</p>
<pre data-lang="typescript"><code>@Mutation(() =&gt; Post)
async upvotePost(@Args({ name: 'postId', type: () =&gt; Int }) postId: number) {
  return this.postsService.upvoteById({ id: postId });
}</code></pre>
<blockquote>
<p>모든 장식품 (예 : <code>@Resolver</code>, <code>@ResolveField</code>, <code>@Args</code> 등)은 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Mutation {
  upvotePost(postId: Int!): Post!
}</code></pre>
<p><code>upvotePost()</code> 메소드는 <code>postId</code> (<code>Int</code>)을 인수로 가져가 업데이트 된 <code>Post</code> 엔터티를 반환합니다. <a href="#/graphql/resolvers">Resolvers</a> 챕터에 설명 된 이유를 들어, 예상 유형이 명시적으로 설정해야 합니다.</p>
<p>mutation이 인수로 객체를 가져야 할 경우 입력 유형을 만듭니다. 입력 유형은 인수로 전달될 수 있는 특수 타입의 객체 타입입니다. (GraphQL 문서의 입력 유형을 참조하세요). 입력 유형을 선언하려면 <code>@InputType()</code> 데코레이터를 사용하십시오. <a href="https://graphql.org/learn/schema/#input-types">↗ Input types</a></p>
<pre data-lang="typescript"><code>import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class UpvotePostInput {
  @Field()
  postId: number;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@InputType()</code> decorator는 인수로 옵션 객체를 가지고 있으므로, 예를 들어 입력 유형의 설명을 지정합니다. TypeScript의 메타데이터 반사 시스템의 제한으로, <code>@Field()</code> 데코레이터를 사용하여 유형을 나타내는데, CLI 플러그인을 사용해야 합니다. <a href="#/graphql/cli-plugin">↗ CLI plugin</a></p>
</blockquote>
<p>그런 다음 해결자 클래스에서이 유형을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Mutation(() =&gt; Post)
async upvotePost(
  @Args('upvotePostData') upvotePostData: UpvotePostInput,
) {}</code></pre>
<h2 id="mutation-payload-query">Mutation payload 쿼리</h2>
<p>뮤테이션 페이로드는 루트 <code>Query</code> 유형을 노출 할 수 있으므로 고객은 단일 왕복 여행에서 뮤토션 후 모든 데이터를 읽을 수 있습니다. 코드에서 첫 번째 접근법, 이름을 기준으로 생성 된 루트 유형을 참조:</p>
<pre data-lang="typescript"><code>@ObjectType()
export class AddTodoPayload {
  @Field(() =&gt; Todo)
  todo: Todo;

  @Field(() =&gt; 'Query')
  query: object;
}

@Mutation(() =&gt; AddTodoPayload)
addTodo(@Args('title') title: string) {
  const todo = this.todosService.create(title);
  return { todo, query: {} };
}</code></pre>
<p>어떤 값은 <code>query</code> 값 (비싼 객체가 충분합니다)로 작동하므로 루트 <code>query</code> 의 해결자는 부모에 의존하지 않습니다. 스키마에서 첫 번째 접근법은 SDL의 페이로드 유형에 <code>query: Query!</code>를 선언합니다.</p>
<h2 id="schema-first">Schema를 먼저</h2>
<p><a href="#/graphql/resolvers">Resolvers</a> 장에서 <code>AuthorsResolver</code>을 확장합니다.</p>
<pre data-lang="typescript"><code>@Mutation()
async upvotePost(@Args('postId') postId: number) {
  return this.postsService.upvoteById({ id: postId });
}</code></pre>
<p>이 예제는 <code>PostsService</code>의 <code>votes</code> 속성을 갖는 비즈니스 논리 (post 및 incrementing)가 있다는 것을 가정합니다. 그 논리는 필요에 따라 간단하고 정교한 일 수 있습니다. 이 예의 점은 해결자가 다른 프로바이더와 상호 작용하는 방법을 보여줍니다.</p>
<p>마지막 단계는 기존 유형 정의에 대한 의문을 추가하는 것입니다.</p>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post]
}

type Post {
  id: Int!
  title: String
  votes: Int
}

type Query {
  author(id: Int!): Author
}

type Mutation {
  upvotePost(postId: Int!): Post
}</code></pre>
<p><code>upvotePost(postId: Int!): Post</code> 뮤테이션은 이제 애플리케이션의 GraphQL API의 일부입니다.</p>
`,
  en: `<p>Most discussions of GraphQL focus on data fetching, but any complete data platform needs a way to modify server-side data as well. In REST, any request could cause side effects on the server, but best practice is not to modify data in <code>GET</code> requests. GraphQL is similar: technically, any query could be implemented to write data. However, as with REST, the convention is to send any operation that causes writes explicitly as a mutation (see <a href="https://graphql.org/learn/queries/#mutations">Mutations</a> in the GraphQL documentation).</p>
<p>The official <a href="https://www.apollographql.com/docs/graphql-tools/generate-schema.html">Apollo documentation</a> uses an <code>upvotePost()</code> mutation example, which increments a post's <code>votes</code> property. To create an equivalent mutation in Nest, use the <code>@Mutation()</code> decorator.</p>
<h2 id="code-first">Code first</h2>
<p>Add another method to the <code>AuthorsResolver</code> from the <a href="#/graphql/resolvers">Resolvers</a> chapter.</p>
<pre data-lang="typescript"><code>@Mutation(() =&gt; Post)
async upvotePost(@Args({ name: 'postId', type: () =&gt; Int }) postId: number) {
  return this.postsService.upvoteById({ id: postId });
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators (e.g., <code>@Resolver</code>, <code>@ResolveField</code>, <code>@Args</code>, etc.) are exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Mutation {
  upvotePost(postId: Int!): Post!
}</code></pre>
<p>The <code>upvotePost()</code> method takes <code>postId</code> (<code>Int</code>) as an argument and returns the updated <code>Post</code> entity. For the reasons explained in the <a href="#/graphql/resolvers">Resolvers</a> chapter, you have to set the expected type explicitly.</p>
<p>If the mutation needs to take an object as an argument, create an <strong>input type</strong>. An input type is a special kind of object type that can be passed in as an argument (see <a href="https://graphql.org/learn/schema/#input-types">Input types</a> in the GraphQL documentation). To declare an input type, use the <code>@InputType()</code> decorator.</p>
<pre data-lang="typescript"><code>import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class UpvotePostInput {
  @Field()
  postId: number;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@InputType()</code> decorator takes an options object as an argument, so you can, for example, specify the input type's description. Due to the limitations of TypeScript's metadata reflection system, you must either use the <code>@Field()</code> decorator to indicate a type, or use the <a href="#/graphql/cli-plugin">CLI plugin</a>.</p>
</blockquote>
<p>You can then use this type in the resolver class:</p>
<pre data-lang="typescript"><code>@Mutation(() =&gt; Post)
async upvotePost(
  @Args('upvotePostData') upvotePostData: UpvotePostInput,
) {}</code></pre>
<h2 id="mutation-payload-query">Mutation payload query</h2>
<p>A mutation payload can expose the root <code>Query</code> type, so clients can refetch any data after a mutation in a single round trip. In the code first approach, reference the generated root type by its name:</p>
<pre data-lang="typescript"><code>@ObjectType()
export class AddTodoPayload {
  @Field(() =&gt; Todo)
  todo: Todo;

  @Field(() =&gt; 'Query')
  query: object;
}

@Mutation(() =&gt; AddTodoPayload)
addTodo(@Args('title') title: string) {
  const todo = this.todosService.create(title);
  return { todo, query: {} };
}</code></pre>
<p>Any value works as the <code>query</code> value (an empty object is enough), because the root query resolvers don't depend on their parent. In the schema first approach, declare <code>query: Query!</code> on the payload type in your SDL.</p>
<h2 id="schema-first">Schema first</h2>
<p>Extend the <code>AuthorsResolver</code> from the <a href="#/graphql/resolvers">Resolvers</a> chapter.</p>
<pre data-lang="typescript"><code>@Mutation()
async upvotePost(@Args('postId') postId: number) {
  return this.postsService.upvoteById({ id: postId });
}</code></pre>
<p>This example assumes that the business logic (querying the post and incrementing its <code>votes</code> property) lives in the <code>PostsService</code>. That logic can be as simple or sophisticated as needed. The point of this example is to show how resolvers interact with other providers.</p>
<p>The last step is to add the mutation to the existing type definitions.</p>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post]
}

type Post {
  id: Int!
  title: String
  votes: Int
}

type Query {
  author(id: Int!): Author
}

type Mutation {
  upvotePost(postId: Int!): Post
}</code></pre>
<p>The <code>upvotePost(postId: Int!): Post</code> mutation is now part of the application's GraphQL API.</p>
`
})
