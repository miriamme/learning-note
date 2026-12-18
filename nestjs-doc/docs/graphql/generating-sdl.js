registerDocument("/graphql/generating-sdl", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>GraphQL SDL 스키마를 수동으로 생성하려면 (즉, 애플리케이션을 실행하지 않고, 데이터베이스에 연결, 해결사 등을 훅링), <code>GraphQLSchemaBuilderModule</code>을 사용합니다.</p>
<pre data-lang="typescript"><code>async function generateSchema() {
  const app = await NestFactory.create(GraphQLSchemaBuilderModule);
  await app.init();

  const gqlSchemaFactory = app.get(GraphQLSchemaFactory);
  const schema = await gqlSchemaFactory.create([RecipesResolver]);
  console.log(printSchema(schema));
}</code></pre>
<blockquote>
<p><code>GraphQLSchemaBuilderModule</code> 및 <code>GraphQLSchemaFactory</code>는 <code>@nestjs/graphql</code> 패키지에서 가져오기됩니다. <code>printSchema</code> 기능은 <code>graphql</code> 패키지에서 가져온 것입니다.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>gqlSchemaFactory.create()</code> 방법은 해결자 클래스 참조의 배열을 걸립니다. 예를 들어:</p>
<pre data-lang="typescript"><code>const schema = await gqlSchemaFactory.create([
  RecipesResolver,
  AuthorsResolver,
  PostsResolver,
]);</code></pre>
<p>그것은 또한 선택적 두 번째 인수를 흩어지 클래스의 배열:</p>
<pre data-lang="typescript"><code>const schema = await gqlSchemaFactory.create(
  [RecipesResolver, AuthorsResolver, PostsResolver],
  [DurationScalar, DateScalar],
);</code></pre>
<p>마지막으로, 당신은 옵션을 통과 할 수 있습니다 객체 (같은 <code>BuildSchemaOptions</code> <code>GraphQLModule</code> 구성의 buildSchemaOptionS 속성에 의해 허용):</p>
<pre data-lang="typescript"><code>const schema = await gqlSchemaFactory.create([RecipesResolver], {
  skipCheck: true,
  orphanedTypes: [],
});</code></pre>
<ul>
<li><code>skipCheck</code>: 스키마 검증을 건너; boolean, <code>false</code>에 기본</li>
<li><code>orphanedTypes</code>: 클래스의 배열은 명시적으로 참조되지 않는 경우에도 생성 할 수 있습니다 (즉, 객체 그래프의 일부가 아닙니다). 일반적으로, 선언 된 클래스는 아니지만 그래프에서 어디에서나 참조하지 않습니다.</li>
</ul>
<h2 id="federation">페더레이션</h2>
<p><code>GraphQLSchemaFactory</code>은 일반 GraphQL 스키마를 구축합니다. Apollo Federation에 대해 아무것도 알지 못합니다. 코드의 SDL을 먼저 제거한 하위 파일을 얻으려면 (예를 들어 <code>rover subgraph check</code> 또는 <code>rover supergraph compose</code>)로 전달하기 위해 <code>printSubgraphSchema</code> 대신 <code>printSchema</code>에서 <code>@apollo/subgraph</code>로 인쇄하므로 <code>@key</code>, <code>@shareable</code> 또는 <code>@external</code>과 같은 지침이 유지됩니다. <a href="#/graphql/federation">↗ federated</a></p>
<pre data-lang="typescript"><code>import { printSubgraphSchema } from '@apollo/subgraph';

async function generateSchema() {
  const app = await NestFactory.create(GraphQLSchemaBuilderModule);
  await app.init();

  const gqlSchemaFactory = app.get(GraphQLSchemaFactory);
  const schema = await gqlSchemaFactory.create([UsersResolver], {
    orphanedTypes: [User],
  });
  console.log(printSubgraphSchema(schema));
}</code></pre>
<p>연맹 2의 경우, 인쇄된 SDL는 또한 federation 명세를 연결해야 합니다, 또는 그것은 연맹 1 이하로 대우됩니다. <code>@link</code>을 직접 사전 처리하고, 모든 federation 지시어를 사용하여 유형의 사용:</p>
<pre data-lang="typescript"><code>const sdl = \`extend schema @link(url: "https://specs.apollo.dev/federation/v2.14", import: ["@key", "@shareable", "@external"])

\${printSubgraphSchema(schema)}\`;</code></pre>
<blockquote>
<p><code>_entities</code>을 통해만 참조되는 <strong>Hint</strong> Entity 타입 (예를 들어 <code>@extends</code> stubs는 <code>@ResolveReference()</code>)은 루트 유형에서 도달 할 수 없습니다. <code>orphanedTypes</code>에서 전달하십시오. 그렇지 않으면, schema는 그들 없이 생성됩니다.</p>
</blockquote>
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>To generate a GraphQL SDL schema manually (i.e., without running an application, connecting to the database, hooking up resolvers, etc.), use the <code>GraphQLSchemaBuilderModule</code>:</p>
<pre data-lang="typescript"><code>async function generateSchema() {
  const app = await NestFactory.create(GraphQLSchemaBuilderModule);
  await app.init();

  const gqlSchemaFactory = app.get(GraphQLSchemaFactory);
  const schema = await gqlSchemaFactory.create([RecipesResolver]);
  console.log(printSchema(schema));
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>GraphQLSchemaBuilderModule</code> and <code>GraphQLSchemaFactory</code> are imported from the <code>@nestjs/graphql</code> package. The <code>printSchema</code> function is imported from the <code>graphql</code> package.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>The <code>gqlSchemaFactory.create()</code> method takes an array of resolver class references. For example:</p>
<pre data-lang="typescript"><code>const schema = await gqlSchemaFactory.create([
  RecipesResolver,
  AuthorsResolver,
  PostsResolver,
]);</code></pre>
<p>It also takes an optional second argument with an array of scalar classes:</p>
<pre data-lang="typescript"><code>const schema = await gqlSchemaFactory.create(
  [RecipesResolver, AuthorsResolver, PostsResolver],
  [DurationScalar, DateScalar],
);</code></pre>
<p>Lastly, you can pass an options object (the same <code>BuildSchemaOptions</code> accepted by the <code>buildSchemaOptions</code> property of the <code>GraphQLModule</code> configuration):</p>
<pre data-lang="typescript"><code>const schema = await gqlSchemaFactory.create([RecipesResolver], {
  skipCheck: true,
  orphanedTypes: [],
});</code></pre>
<ul>
<li><code>skipCheck</code>: skip schema validation; boolean, defaults to <code>false</code></li>
<li><code>orphanedTypes</code>: an array of classes to generate even though they aren't explicitly referenced (i.e., aren't part of the object graph). Normally, a class that is declared but not referenced anywhere in the graph is omitted.</li>
</ul>
<h2 id="federation">Federation</h2>
<p><code>GraphQLSchemaFactory</code> builds a plain GraphQL schema: it knows nothing about Apollo Federation. To get the SDL of a code first <a href="#/graphql/federation">federated</a> subgraph (for example, to pass it to <code>rover subgraph check</code> or <code>rover supergraph compose</code>), print it with <code>printSubgraphSchema</code> from <code>@apollo/subgraph</code> instead of <code>printSchema</code>, so that directives such as <code>@key</code>, <code>@shareable</code> or <code>@external</code> are kept:</p>
<pre data-lang="typescript"><code>import { printSubgraphSchema } from '@apollo/subgraph';

async function generateSchema() {
  const app = await NestFactory.create(GraphQLSchemaBuilderModule);
  await app.init();

  const gqlSchemaFactory = app.get(GraphQLSchemaFactory);
  const schema = await gqlSchemaFactory.create([UsersResolver], {
    orphanedTypes: [User],
  });
  console.log(printSubgraphSchema(schema));
}</code></pre>
<p>For Federation 2, the printed SDL must also link the federation specification, or it is treated as a Federation 1 subgraph. Prepend the <code>@link</code> yourself, importing every federation directive your types use:</p>
<pre data-lang="typescript"><code>const sdl = \`extend schema @link(url: "https://specs.apollo.dev/federation/v2.14", import: ["@key", "@shareable", "@external"])

\${printSubgraphSchema(schema)}\`;</code></pre>
<blockquote>
<p><strong>Hint</strong> Entity types that are only referenced through <code>_entities</code> (for example, <code>@extends</code> stubs resolved with <code>@ResolveReference()</code>) aren't reachable from the root types, so pass them in <code>orphanedTypes</code>. Otherwise, the schema is generated without them.</p>
</blockquote>
`
})
