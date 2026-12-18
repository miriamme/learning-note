registerDocument("/graphql/resolvers", {
  ko: `<p>Resolvers는 <a href="https://graphql.org/">GraphQL</a> 작업 ( 쿼리, 뮤테이션, 또는 구독)을 데이터를 처리하기위한 지침을 제공합니다. 그들은 schema에서 지정 된 모양에 데이터를 반환, 동시 또는 그 모양의 결과로 해결 약속. 일반적으로, 당신은 해결자를 수동으로 만들. 다른 한편으로는 <code>@nestjs/graphql</code> 패키지는, 수정자 맵을 자동으로 생성하여, 데코레이터에 의해 제공된 메타데이터에서 할당된 클래스에 사용. GraphQL API를 패키지로 만드는 방법을 설명하기 위해 간단한 저자 API를 구축 할 것입니다.</p>
<h2 id="code-first">코드가 먼저</h2>
<p>코드에서 첫 번째 접근, 당신은 SDL에서 GraphQL 스키마를 작성하지 않습니다. 대신 TypeScript 데코레이터를 사용하여 TypeScript 클래스 정의에서 SDL을 생성합니다. <code>@nestjs/graphql</code> 패키지는 데코레이터를 통해 정의 된 메타 데이터를 읽고 당신을 위해 스키마를 생성합니다.</p>
<h2 id="object-types">Object 유형</h2>
<p>GraphQL 스키마의 정의의 대부분은 객체 유형입니다. 각 객체 유형은 애플리케이션 클라이언트가 상호 작용할 필요가 있는 도메인 객체를 나타냅니다. 예를 들어, 샘플 API는 저자와 게시물의 목록을 가져야하므로 <code>Author</code> 유형과 <code>Post</code> 유형을 정의합니다.</p>
<p>스키마를 처음 접근하면 SDL의 <code>Author</code> 유형을 정의 할 것입니다.</p>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post!]!
}</code></pre>
<p>코드가 먼저 접근하면 TypeScript 클래스와 스키마를 정의하고 TypeScript 데코레이터를 사용하여 필드를 할당합니다. 코드의 SDL의 상응도는 첫 번째 접근법입니다.</p>
<pre data-lang='typescript title="authors/models/author.model"'><code>import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Post } from '../../posts/models/post.model.js';

@ObjectType()
export class Author {
  @Field(type =&gt; Int)
  id: number;

  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field(type =&gt; [Post])
  posts: Post[];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> TypeScript의 메타데이터 반사 시스템은 여러 가지 제한이 있습니다. 예를 들어, 클래스가 구성되거나 주어진 속성이 선택되거나 필요한지 결정할 수 없습니다. 이러한 제한 때문에, 당신은 각 필드의 GraphQL 유형과 옵션에 대한 메타 데이터를 제공 할 수 있는 스키마 정의 클래스의 <code>@Field()</code> 데코레이터를 사용하거나 CLI 플러그인을 사용하여이 메타 데이터를 생성하십시오. <a href="#/graphql/cli-plugin">↗ CLI plugin</a></p>
</blockquote>
<p><code>Author</code> 객체 타입은 어떤 클래스와 같은 필드 컬렉션으로 만들어져, 각 타입의 표현입니다. 필드의 유형은 다른 객체 유형 또는 사기 유형 일 수 있는 GraphQL 유형에 해당합니다. GraphQL 사기 유형은 단 하나 가치에 해결하는 <code>ID</code>, <code>String</code>, <code>Boolean</code>, 또는 <code>Int</code>와 같은 원시적 (. <a href="https://graphql.org/learn/schema/">↗ GraphQL type</a></p>
<blockquote>
<p>GraphQL의 내장 사기 유형 이외에, 사용자 정의 사기 유형 정의 할 수 있습니다. <a href="#/graphql/scalars">↗ custom scalar types</a></p>
</blockquote>
<p>위의 <code>Author</code> 객체 유형 정의는 Nest가 SDL을 이전으로 생성하는 것을 의미합니다.</p>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post!]!
}</code></pre>
<p><code>@Field()</code> 데코레이터는 옵션 객체를 선택적으로 입력하는 옵션 유형 함수(예: <code>type =&gt; Int</code>)를 허용한다.</p>
<p>TypeScript 타입 시스템의 맵핑이 필요한 경우 GraphQL 타입 시스템은 주변입니다. <code>string</code> 및 <code>boolean</code> 유형에 따라 특정하지는 않지만 GraphQL <code>Int</code> 또는 <code>Float</code> (Type 함수없이 <code>number</code> 맵을 기본으로 <code>Float</code>로 맵 할 수 있습니다) <code>number</code>에 필요합니다. Type 함수는 이 장의 예제에서 보이는 것과 같이 원하는 GraphQL 타입을 반환합니다.</p>
<p>옵션 객체는 다음 키/값 쌍의 모든 것을 가질 수 있습니다:</p>
<ul>
<li><code>nullable</code> : 필드가 <code>nullable</code> (<code>@nestjs/graphql</code>에서 각 필드는 기본값으로 <code>nullable</code>입니다); <code>boolean</code></li>
<li><code>description</code> : 필드 <code>description</code>; <code>string</code></li>
<li><code>deprecationReason</code>을 설명합니다. 이 필드는 deprecated로 표시합니다. <code>string</code>.</li>
</ul>
<p>예를 들면:</p>
<pre data-lang="typescript"><code>@Field({ description: \`Book title\`, deprecationReason: 'Not useful in v2 schema' })
title: string;</code></pre>
<blockquote>
<p><strong>Hint</strong>는 설명, 또는 deprecate, 전체 객체 유형 : <code>@ObjectType({ description: 'Author model' })</code>을 추가 할 수 있습니다. 마찬가지로, 애플리케이션이 여러 GraphQL 엔드포인트를 제공한다면, 특정 모듈에 유형 범위를 할 수 있습니다. <code>@ObjectType({ registerIn: () =&gt; AuthorsModule })</code>. <a href="#/graphql/quick-start#multiple-endpoints">↗ multiple GraphQL endpoints</a></p>
</blockquote>
<p>필드가 배열되면 <code>@Field()</code> 데코레이터 유형 함수의 배열 유형을 아래와 같이 나타냅니다.</p>
<pre data-lang="typescript"><code>@Field(type =&gt; [Post])
posts: Post[];</code></pre>
<blockquote>
<p><strong>Hint</strong> Array 브래킷 표기(<code>[ ]</code>)는 배열의 깊이를 나타냅니다. 예를 들어 <code>[[Int]]</code>는 정수 매트릭스를 나타냅니다.</p>
</blockquote>
<p>배열의 항목 ( 배열 자체가 아닙니다)이 <code>nullable</code>이며, <code>nullable</code> 속성을 <code>'items'</code>로 아래에 표시된 것과 같이 설정합니다.</p>
<pre data-lang="typescript"><code>@Field(type =&gt; [Post], { nullable: 'items' })
posts: Post[];</code></pre>
<blockquote>
<p>배열과 그 항목 모두 <code>nullable</code>, 대신 <code>nullable</code>을 <code>'itemsAndList'</code>로 설정하면 힌트.</p>
</blockquote>
<p><code>Author</code> 객체 타입으로 <code>Post</code> 객체 타입을 정의할 수 있습니다.</p>
<pre data-lang='typescript title="posts/models/post.model"'><code>import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Post {
  @Field(type =&gt; Int)
  id: number;

  @Field()
  title: string;

  @Field(type =&gt; Int, { nullable: true })
  votes?: number;
}</code></pre>
<p><code>Post</code> 객체 유형은 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Post {
  id: Int!
  title: String!
  votes: Int
}</code></pre>
<h2 id="code-first-resolver">코드가 먼저 해결사</h2>
<p>이 시점에서 데이터 그래프에 존재하는 객체(type Definitions)를 정의했지만 클라이언트는 그와 상호 작용하는 방법이 없습니다. 이를 위해, 우리는 해결자 클래스가 필요합니다. 코드에서 첫번째 접근, 해결자 클래스 모두 정의 해결자 함수를 정의하고 Query 유형을 생성합니다. 아래 예는 다음과 같습니다.</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver(() =&gt; Author)
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query(() =&gt; Author)
  async author(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField()
  async posts(@Parent() author: Author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<blockquote>
<p>모든 장식품 (예 : <code>@Resolver</code>, <code>@ResolveField</code>, <code>@Args</code> 등)은 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>여러개의 해결자 클래스를 정의할 수 있으며, Nest는 실행 시간에 결합합니다. 코드 조직에 더 많은 <a href="#/graphql/resolvers#module">모듈</a> 섹션을 참조하세요.</p>
<blockquote>
<p><code>AuthorsService</code>과 <code>PostsService</code> 클래스의 논리는 필요에 따라 간단하고 정교한 일 수 있습니다. 이 예제의 점은 해결자와 다른 프로바이더와 상호 작용하는 방법을 보여줍니다.</p>
</blockquote>
<p><code>AuthorsResolver</code> 위는 1개의 쿼리 결산 기능 및 1개의 필드 결산 기능 정의합니다. 해결자를 만들려면, 방법로 해결자 함수를 클래스를 생성하고, <code>@Resolver()</code> 데코레이터로 클래스를 할당합니다.</p>
<p><code>author()</code> 방법은 요청에서 보낸 <code>id</code>의 저자 객체를 반환하는 쿼리 핸들러입니다. 쿼리 핸들러로 메소드를 표시하려면 <code>@Query()</code> 데코레이터를 사용하십시오.</p>
<p><code>@Resolver()</code> 데코레이터로 전달된 인수는 선택적이지만, 그래프가 비 트리 바이알이 되면 재생됩니다. 이 함수는 객체 그래프를 가로지르는 것처럼 필드 리필러 함수에 의해 사용된 부모 객체를 공급합니다.</p>
<p>이 클래스에는 필드의 해결자 함수( 저자 객체 유형의 게시물 속성)가 포함되어 있기 때문에, <code>@Resolver()</code>의 정의된 모든 필드의 해결자에 대한 부모 유형(즉, 해당 <code>ObjectType</code> 클래스)을 나타내는 값을 전달해야 합니다. 필드의 해결자는 부모 객체에 접근해야 합니다 (이 필드가 해결되는 객체는). 여기서, 필드의 해결자는 저자의 ID와 서비스를 호출하여 저자의 게시물 배열을 포괄합니다. 이는 부모가 @Resolver () 데코레이터에서 확인되어야하는 이유입니다. <code>@Parent()</code> 메서드 매개 변수의 데코레이터로서 필드의 괄호에 해당 부모 객체에 대한 참조를 추출합니다.</p>
<p>여러 <code>@Query()</code>의 해결자 함수를 정의할 수 있습니다. (이 클래스 내에서, 다른 해결자 클래스에서). 이 문서는 문서의 문서에 포함되지 않습니다. 이 문서는 문서에 포함되지 않고, 문서의 편집 및 편집을 위한 것입니다. 이 모델을 정의하고 그들이 사용하는 서비스로 가까이 쿼리를 정의하고 모듈에서 잘 조직을 유지합니다.</p>
<blockquote>
<p><strong>Hint</strong> The Nest CLI는 모든 보일러 플레이트 코드를 생성하는 발전기(schematic)를 제공합니다. 자세한 내용은 CRUD 발전기 레시피를 참조하십시오. <a href="#/recipes/crud-generator">↗ CRUD 생성기</a></p>
</blockquote>
<h2 id="query-type-names">Query 유형 이름</h2>
<p>위의 예에서 <code>@Query()</code> 데코레이터는 GraphQL 쿼리 이름을 메소드 이름에서 파생합니다. 예를 들어 위의 예에서 다음과 같은 건설을 고려하십시오.</p>
<pre data-lang="typescript"><code>@Query(() =&gt; Author)
async author(@Args('id', { type: () =&gt; Int }) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>이 생성은 schema의 저자 쿼리에 대한 다음 항목 (문서는 메서드와 같은 이름을 사용합니다):</p>
<pre data-lang="graphql"><code>type Query {
  author(id: Int!): Author!
}</code></pre>
<blockquote>
<p>GraphQL 쿼리에 대해 자세히 알아보세요. <a href="https://graphql.org/learn/queries/">↗ GraphQL queries</a></p>
</blockquote>
<p>일반적으로, 이 이름은 분리됩니다. 예를 들어 쿼리 핸들러 메소드 <code>getAuthor()</code>을 이름을 지정하지만 <code>author</code>로 쿼리를 노출 할 수 있습니다. 필드의 해결자에 동일하게 적용됩니다. 이렇게하려면 <code>@Query()</code> 및 <code>@ResolveField()</code> 데코레이터에 인수로 맵핑 이름을 전달하십시오.</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver(() =&gt; Author)
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query(() =&gt; Author, { name: 'author' })
  async getAuthor(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField('posts', () =&gt; [Post])
  async getPosts(@Parent() author: Author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<p>위의 <code>getAuthor()</code> 핸들러 방법은 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Query {
  author(id: Int!): Author!
}</code></pre>
<h2 id="query-decorator-options">Query decorator 옵션</h2>
<p><code>@Query()</code>의 데코레이터 옵션 객체 (<code>{name: 'author'}</code>를 넘을 경우)는 키 / 값 쌍의 수를 허용합니다.</p>
<ul>
<li><code>name</code> : <code>name</code> 쿼리; <code>string</code>.</li>
<li><code>description</code>: GraphQL 스키마 문서를 생성하는 데 사용되는 <code>description</code> (예: GraphiQL에서,); <code>string</code></li>
<li><code>deprecationReason</code>: GraphiQL에서 보여준 schema metadata(e.g., GraphiQl); <code>string</code>에서 deprecated로 쿼리를 표시한다.</li>
<li><code>nullable</code>: 쿼리가 null 데이터 응답을 반환할 수 있는지 여부; <code>boolean</code>, <code>'items'</code>, 또는 <code>'itemsAndList'</code> (<code>'items'</code> 및 <code>'itemsAndList'</code>의 세부 사항에 대한 위의 참조)</li>
</ul>
<h2 id="args-decorator-options">Args 데코레이터 옵션</h2>
<p>핸들러 메소드에서 사용 요청에서 인수를 추출하는 <code>@Args()</code> 데코레이터를 사용합니다. 이것은 REST 경로 매개 변수 추출과 같은 많은 작업을 수행합니다. <a href="#/controllers#route-parameters">↗ REST route parameter extraction</a></p>
<p>보통, <code>@Args()</code> 데코레이터는 옵션 객체가 필요하지 않습니다. 예를 들어, 식별자가 문자열이라면 다음 구성이 충분합니다. 즉, 메소드 인수로 사용하기위한 inbound GraphQL 요청에서 이름을 붙입니다.</p>
<pre data-lang="typescript"><code>@Args('id') id: string</code></pre>
<p><code>getAuthor()</code> 메서드는 <code>number</code> 타입을 사용하며, 이는 도전을 제시합니다. TypeScript <code>number</code> 타입은 예상된 GraphQL 표현에 대한 충분한 정보를 수행하지 않습니다 (예를 들어, <code>Int</code> vs. <code>Float</code>). 따라서 형식의 참조를 명시적으로 통과해야, 옵션 객체는 <code>@Args()</code> 데코레이터에 두 번째 인수로 전달:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; Author, { name: 'author' })
async getAuthor(@Args('id', { type: () =&gt; Int }) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>옵션 객체는 다음과 같은 옵션 키 / 값 쌍을 허용합니다.</p>
<ul>
<li><code>type</code> : GraphQL <code>type</code>을 반환하는 함수</li>
<li><code>defaultValue</code> : 기본 값; <code>any</code>.</li>
<li><code>description</code> : <code>description</code> 메타 데이터; <code>string</code></li>
<li><code>deprecationReason</code>: 필드를 deprecate하고 왜 설명하는 메타데이터를 제공합니다; <code>string</code></li>
<li><code>nullable</code>을 설명합니다. 필드가 <code>nullable</code>인지 여부.</li>
</ul>
<p>Query 핸들러 방법은 여러 인수를 취할 수 있습니다. 예를 들어, <code>firstName</code> 및 <code>lastName</code>의 저자를 fetch하고 <code>@Args()</code>를 두 번 호출합니다.</p>
<pre data-lang="typescript"><code>getAuthor(
  @Args('firstName', { nullable: true }) firstName?: string,
  @Args('lastName', { defaultValue: '' }) lastName?: string,
) {}</code></pre>
<blockquote>
<p><code>firstName</code>과 같은 GraphQL <code>null</code>able 필드에 대한 힌트, 필드의 TypeScript 타입에 <code>null</code> 또는 <code>undefined</code>을 추가할 필요가 없습니다. 그러나, <code>null</code>able 필드는 해결자에 대한 이러한 값을 전달할 수 있도록, 그래서 당신은 그에 대해 감시해야 합니다.</p>
</blockquote>
<h2 id="dedicated-arguments-class">Dedicated 인수 클래스</h2>
<p>인라인 <code>@Args()</code> 통화로, 위의 예와 같은 코드는 bloated됩니다. 대신, 전용 <code>GetAuthorArgs</code> 인수 클래스를 만들 수 있으며 다음과 같이 핸들러 메소드에 액세스 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Args() args: GetAuthorArgs</code></pre>
<p><code>@ArgsType()</code>를 사용하여 <code>GetAuthorArgs</code> 클래스를 아래에서 표시하십시오.</p>
<pre data-lang='typescript title="authors/dto/get-author.args"'><code>import { MinLength } from 'class-validator';
import { Field, ArgsType } from '@nestjs/graphql';

@ArgsType()
export class GetAuthorArgs {
  @Field({ nullable: true })
  firstName?: string;

  @Field({ defaultValue: '' })
  @MinLength(3)
  lastName: string;
}</code></pre>
<blockquote>
<p>TypeScript의 메타데이터 반사 시스템의 제한으로 인해, 타입과 선택성을 나타내는 <code>@Field()</code> 데코레이터를 사용하거나 CLI 플러그인을 사용해야 합니다. 이전에 <code>null</code> 또는 <code>undefined</code>를 <code>null</code>able <code>firstName</code> 필드의 유형에 추가할 필요가 없지만, 이 값을 해결자에 대해 감시해야 합니다. <a href="#/graphql/cli-plugin">↗ CLI plugin</a></p>
</blockquote>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Query {
  author(firstName: String, lastName: String! = ""): Author!
}</code></pre>
<blockquote>
<p><code>GetAuthorArgs</code>과 같은 연대 수업은 <a href="#/application/validation">Validation</a>Pipe (수표 참조)와 잘 작동합니다.</p>
</blockquote>
<h2 id="class-inheritance">클래스 상속</h2>
<p>일반 TypeScript 클래스 상속을 사용하여 일반 유틸리티 기능(field and field properties, validations, etc.)을 사용하여 확장 가능한 기본 클래스를 만들 수 있습니다. 예를 들어, 항상 표준 <code>offset</code> 및 <code>limit</code> 필드를 포함, 다른 유형 별 인덱스 필드를 포함 하는 pagination 관련 인수 세트가 있을 수 있습니다. 아래에서 클래스 계층을 설정할 수 있습니다.</p>
<p>기본적인 <code>@ArgsType()</code> 종류:</p>
<pre data-lang="typescript"><code>@ArgsType()
class PaginationArgs {
  @Field(() =&gt; Int)
  offset: number = 0;

  @Field(() =&gt; Int)
  limit: number = 10;
}</code></pre>
<p>기본 <code>@ArgsType()</code> 클래스의 종류별 클래스:</p>
<pre data-lang="typescript"><code>@ArgsType()
class GetAuthorArgs extends PaginationArgs {
  @Field({ nullable: true })
  firstName?: string;

  @Field({ defaultValue: '' })
  @MinLength(3)
  lastName: string;
}</code></pre>
<p>동일한 접근법은 <code>@ObjectType()</code> 객체로 가져갈 수 있습니다. 기본 클래스의 일반적인 속성을 정의하십시오.</p>
<pre data-lang="typescript"><code>@ObjectType()
class Character {
  @Field(() =&gt; Int)
  id: number;

  @Field()
  name: string;
}</code></pre>
<p>subclasses에 type-specific 속성을 추가하십시오:</p>
<pre data-lang="typescript"><code>@ObjectType()
class Warrior extends Character {
  @Field()
  level: number;
}</code></pre>
<p>해결자와 상속을 사용할 수 있으며 TypeScript generic과 결합하여 안전 상태를 유지할 수 있습니다. 예를 들어, 일반 <code>findAll</code> 쿼리를 사용하여 기본 클래스를 만들려면 다음과 같은 구조를 사용합니다.</p>
<pre data-lang="typescript"><code>function BaseResolver&lt;T extends Type&lt;unknown&gt;&gt;(classRef: T): any {
  @Resolver({ isAbstract: true })
  abstract class BaseResolverHost {
    @Query(() =&gt; [classRef], { name: \`findAll\${classRef.name}\` })
    async findAll(): Promise&lt;T[]&gt; {
      return [];
    }
  }
  return BaseResolverHost;
}</code></pre>
<p>다음을 참고하십시오:</p>
<ul>
<li>명시된 반환 유형 (<code>any</code> 위)는 필수; 그렇지 않으면, TypeScript는 개인 클래스 정의의 사용에 대해 불평합니다. <code>any</code> 대신 인터페이스를 정의하는 것이 좋습니다.</li>
<li><code>Type</code>는 <code>@nestjs/common</code> 패키지에서 가져오기됩니다.</li>
<li><code>isAbstract: true</code> 속성은 SDL (Schema 정의 언어 문)이 클래스에 생성되지 않는 것을 나타냅니다. 다른 유형에 이 재산을 설정할 수 있으며 SDL 생성을 억제 할 수 있습니다.</li>
</ul>
<p><code>BaseResolver</code>의 콘크리트 하위 클래스를 만들 수있는 방법은 다음과 같습니다.</p>
<pre data-lang="typescript"><code>@Resolver(() =&gt; Recipe)
export class RecipesResolver extends BaseResolver(Recipe) {
  constructor(private recipesService: RecipesService) {
    super();
  }
}</code></pre>
<p>이 생성은 뒤에 오는 SDL를 생성할 것입니다:</p>
<pre data-lang="graphql"><code>type Query {
  findAllRecipe: [Recipe!]!
}</code></pre>
<h2 id="generics">제품정보</h2>
<p>위 일반적인 사용은 본다. Generics는 재사용 가능한 요약을 구축할 수 있습니다. 예를 들어, GraphQL pagination 가이드를 기반으로 한 커서 기반 pagination 구현입니다. <a href="https://graphql.org/learn/pagination/#pagination-and-edges">↗ GraphQL pagination guide</a></p>
<pre data-lang="typescript"><code>import { Field, ObjectType, Int } from '@nestjs/graphql';
import { Type } from '@nestjs/common';

interface IEdgeType&lt;T&gt; {
  cursor: string;
  node: T;
}

export interface IPaginatedType&lt;T&gt; {
  edges: IEdgeType&lt;T&gt;[];
  nodes: T[];
  totalCount: number;
  hasNextPage: boolean;
}

export function Paginated&lt;T&gt;(classRef: Type&lt;T&gt;): Type&lt;IPaginatedType&lt;T&gt;&gt; {
  @ObjectType(\`\${classRef.name}Edge\`)
  abstract class EdgeType {
    @Field(() =&gt; String)
    cursor: string;

    @Field(() =&gt; classRef)
    node: T;
  }

  @ObjectType({ isAbstract: true })
  abstract class PaginatedType implements IPaginatedType&lt;T&gt; {
    @Field(() =&gt; [EdgeType], { nullable: true })
    edges: EdgeType[];

    @Field(() =&gt; [classRef], { nullable: true })
    nodes: T[];

    @Field(() =&gt; Int)
    totalCount: number;

    @Field()
    hasNextPage: boolean;
  }
  return PaginatedType as Type&lt;IPaginatedType&lt;T&gt;&gt;;
}</code></pre>
<p>정의된 이 기본 클래스를 사용하면 행동을 상속하는 특수 유형을 만들 수 있습니다. 예를 들어:</p>
<pre data-lang="typescript"><code>@ObjectType()
class PaginatedAuthor extends Paginated(Author) {}</code></pre>
<h2 id="schema-first">Schema를 먼저</h2>
<p><a href="#/graphql/quick-start">Quick start</a> 장에서 언급했듯이, schema는 SDL의 schema 유형의 수동으로 정의하여 시작하는 첫 번째 접근법 (GraphQL 유형 언어 참조). 다음 SDL 유형 정의를 고려하십시오. <a href="https://graphql.org/learn/schema/#type-language">↗ GraphQL type language</a></p>
<blockquote>
<p>편의를 위해 <strong>Hint</strong>, 이 장은 아래 그림과 같이 한 위치 (예 : 1 <code>.graphql</code> 파일)에서 SDL의 모든 것을 유지합니다. 연습에서 모듈 조직을 선호 할 수 있습니다. 예를 들어, 각 도메인의 정의에 따라 개별 SDL 파일을 만들 수 있으며 관련 서비스, 해결자 코드 및 그 조직의 전용 디렉터리의 Nest 모듈 클래스로 유지하십시오. Nest는 실행 시간에 모든 개별 스키마 유형 정의를 집계합니다.</p>
</blockquote>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post]
}

type Post {
  id: Int!
  title: String!
  votes: Int
}

type Query {
  author(id: Int!): Author
}</code></pre>
<h2 id="schema-first-resolver">Schema 첫 번째 해결사</h2>
<p>위의 스키마는 단일 쿼리를 노출시킵니다. <code>author(id: Int!): Author</code>.</p>
<blockquote>
<p>GraphQL 쿼리에 대해 자세히 알아보세요. <a href="https://graphql.org/learn/queries/">↗ GraphQL queries</a></p>
</blockquote>
<p>이제 저자 쿼리를 해결 <code>AuthorsResolver</code> 클래스를 만듭니다.</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver('Author')
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query()
  async author(@Args('id') id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField()
  async posts(@Parent() author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<blockquote>
<p>모든 장식품 (예 : <code>@Resolver</code>, <code>@ResolveField</code>, <code>@Args</code> 등)은 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<blockquote>
<p><code>AuthorsService</code>과 <code>PostsService</code> 클래스의 논리는 필요에 따라 간단하고 정교한 일 수 있습니다. 이 예제의 점은 해결자와 다른 프로바이더와 상호 작용하는 방법을 보여줍니다.</p>
</blockquote>
<p><code>@Resolver()</code> 데코레이터는 필요합니다. type의 이름을 가진 선택적인 문자열 인수가 걸립니다. 이 이름은 클래스가 <code>@ResolveField()</code> 데코레이터를 포함 할 때마다 요구됩니다. 모인 유형은 장식 된 방법을 (이 예에서 <code>Author</code> 유형)과 관련되어 있습니다. 대신 <code>@Resolver()</code>을 클래스에 적용하는 대신 각 메소드에 적용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Resolver('Author')
@ResolveField()
async posts(@Parent() author) {
  const { id } = author;
  return this.postsService.findAll({ authorId: id });
}</code></pre>
<p>이 경우 (<code>@Resolver()</code> 메서드 레벨에서), 클래스가 여러 <code>@ResolveField()</code> 방법을 가지고 있다면, 당신은 <code>@Resolver()</code>을 각 단계에 추가해야 합니다. 이것은 가장 잘 연습으로 간주되지 않습니다, 그것은 머리 위를 추가.</p>
<blockquote>
<p><code>@Resolver()</code>에 전달된 모든 클래스 이름 인자는 쿼리에 영향을 미치지 않습니다 (<code>@Query()</code> 장식) 또는 mutations (<code>@Mutation()</code> 장식).</p>
</blockquote>
<blockquote>
<p><code>@Resolver</code>의 데코레이터를 사용하여 방법 수준에서 경고는 코드가 먼저 접근하는 데 지원되지 않습니다.</p>
</blockquote>
<p>위의 예에서 <code>@Query()</code> 및 <code>@ResolveField()</code> 데코레이터는 GraphQL 스키마 필드와 관련되어 있습니다. 예를 들어 위의 예에서 다음과 같은 건설을 고려하십시오.</p>
<pre data-lang="typescript"><code>@Query()
async author(@Args('id') id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>이 생성은 schema의 저자 쿼리에 대한 다음 항목 (문서는 메서드와 같은 이름을 사용합니다):</p>
<pre data-lang="graphql"><code>type Query {
  author(id: Int!): Author
}</code></pre>
<p>컨벤션적으로, 이러한 이름은 decoupled, <code>getAuthor()</code> 또는 <code>getPosts()</code> 같은 이름을 사용하여 해결 방법을. 이렇게하려면 아래 그림과 같이, 지도 이름을 지정합니다:</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver('Author')
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query('author')
  async getAuthor(@Args('id') id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField('posts')
  async getPosts(@Parent() author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The Nest CLI는 모든 보일러 플레이트 코드를 생성하는 발전기(schematic)를 제공합니다. 자세한 내용은 CRUD 발전기 레시피를 참조하십시오. <a href="#/recipes/crud-generator">↗ CRUD 생성기</a></p>
</blockquote>
<h2 id="generating-types">유형 생성</h2>
<p>스키마를 처음 사용하는 경우 먼저 접근법을 사용하며 <code>outputAs: 'class'</code>을 입력하여 <a href="#/graphql/quick-start">Quick start</a> 챕터에서 표시된 것과 같이 생성한 후, 애플리케이션을 실행하면 <code>GraphQLModule.forRoot()</code> 메소드, 예를 들어 <code>src/graphql.ts</code>에 지정된 위치에 다음 파일을 생성합니다.</p>
<pre data-lang='typescript title="graphql.ts"'><code>export class Author {
  id: number;
  firstName?: string;
  lastName?: string;
  posts?: Post[];
}
export class Post {
  id: number;
  title: string;
  votes?: number;
}

export abstract class IQuery {
  abstract author(id: number): Author | Promise&lt;Author&gt;;
}</code></pre>
<p>클래스 생성 (기본 인터페이스에서) 당신은 스키마 첫 번째 접근법 (유효 참조)과 declarative validation decorators를 결합 할 수 있습니다. 예를 들어, <code>class-validator</code>의 <strong>데코레이터</strong>를 생성 된 <code>CreatePostInput</code> 클래스에 추가 할 수 있습니다. 아래에서, <code>title</code> 필드의 최소 및 최대 문자열 길이를 강제하기 위해 : <a href="#/application/validation">↗ 유효성 검사</a></p>
<pre data-lang="typescript"><code>import { MinLength, MaxLength } from 'class-validator';

export class CreatePostInput {
  @MinLength(3)
  @MaxLength(50)
  title: string;
}</code></pre>
<blockquote>
<p>입력의 자동 검증을 활성화하려면 (및 매개 변수), <a href="#/application/validation">Validation</a>Pipe을 사용합니다. 검증 및 <a href="#/pipes">파이프</a> 챕터에서 자세히 알아보세요.</p>
</blockquote>
<p>그러나, decorators는 생성 된 파일에 직접 추가되어 각 파일을 재생하는 것입니다. 대신, 별도의 파일을 만들고 생성 된 클래스를 확장합니다.</p>
<pre data-lang="typescript"><code>import { MinLength, MaxLength } from 'class-validator';
import { Post } from '../../graphql.js';

export class CreatePostInput extends Post {
  @MinLength(3)
  @MaxLength(50)
  title: string;
}</code></pre>
<h2 id="graphql-argument-decorators">GraphQL 인수 데코레이터</h2>
<p>전용 데코레이터와 표준 GraphQL 결의자 인수에 액세스 할 수 있습니다. 지도 아래 표는 일반 Apollo 매개 변수에 Nest 데코레이터입니다.</p>
<table>
<tbody>
<tr>
<td><code>@Root()</code>과 <code>@Parent()</code></td>
<td><code>root</code>/<code>parent</code></td>
</tr>
<tr>
<td><code>@Context(param?: string)</code></td>
<td><code>context</code> / <code>context[param]</code></td>
</tr>
<tr>
<td><code>@Info(param?: string)</code></td>
<td><code>info</code> / <code>info[param]</code></td>
</tr>
<tr>
<td><code>@Args(param?: string)</code></td>
<td><code>args</code> / <code>args[param]</code></td>
</tr>
</tbody>
</table>
<p>이 인수는 다음과 같은 의미가 있습니다.:</p>
<ul>
<li><code>root</code>: 부모 필드에 대한 해결자로부터 반환된 결과를 포함하는 객체, 또는, 상위 레벨 <code>Query</code> 필드의 경우, 서버 구성에서 <code>rootValue</code>.</li>
<li><code>context</code>: 특정 쿼리에 있는 모든 결산자에 의해 공유된 객체; 일반적으로 per-request state를 포함하기 위하여 사용.</li>
<li><code>info</code>: 쿼리의 실행 상태에 대한 정보를 포함하는 객체.</li>
<li><code>args</code>: 쿼리의 필드로 전달된 인수를 가진 객체.</li>
</ul>
<h2 id="module">모듈</h2>
<p>위의 단계로, 우리는 모든 정보를 선언적으로 지정했습니다 <code>GraphQLModule</code>는 해결자를 생성해야 합니다. <code>GraphQLModule</code>은 데코레이터를 통해 제공되는 메타데이터를 소개하고, 클래스를 올바른 해결자 맵으로 자동 변환합니다.</p>
<p>할 필요가있는 다른 것은 해결자 클래스 (<code>AuthorsResolver</code>), 즉, 모듈의 프로바이더로 나열하고 모듈 (<code>AuthorsModule</code>) 어딘가에 그렇게 Nest가 그것을 사용할 수 있다는 것을 가져다 줄 수 있습니다.</p>
<p>예를 들어, <code>AuthorsModule</code>에서 이것을 할 수 있습니다. 이 상황에 필요한 다른 서비스를 제공 할 수도 있습니다. <code>AuthorsModule</code> 어딘가 (예를 들어, 루트 모듈에서 또는 루트 모듈에 의해 가져온 다른 모듈)를 가져올 수 있는지 확인하십시오.</p>
<pre data-lang='typescript title="authors/authors.module"'><code>@Module({
  imports: [PostsModule],
  providers: [AuthorsService, AuthorsResolver],
})
export class AuthorsModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> 그것은 도메인 모델에 의해 코드를 구성하는 데 도움이 (REST API에서 항목 포인트를 구성하는 방법). 이 접근법에서는, 당신의 모형 (<code>ObjectType</code> 종류)를, 결의자 및 단위 당 단 하나 폴더에서 도메인 모형을 대표하는 Nest 단위 안에 서비스를, 지킵니다. 이 작업을 수행하고 각 요소를 생성하기 위해 <a href="#/cli/overview">Nest CLI</a>를 사용 할 때, CLI는이 부품과 함께 (이 파일을 적절한 폴더에 넣기, <code>providers</code> 및 <code>imports</code> 배열에 항목을 추가, 등).</p>
</blockquote>
`,
  en: `<p>Resolvers provide the instructions for turning a <a href="https://graphql.org/">GraphQL</a> operation (a query, mutation, or subscription) into data. They return data in the shape specified in the schema, either synchronously or as a promise that resolves to a result of that shape. Typically, you create a <strong>resolver map</strong> manually. The <code>@nestjs/graphql</code> package, on the other hand, generates the resolver map automatically from the metadata provided by the decorators you use to annotate classes. To demonstrate how to create a GraphQL API with the package, we'll build a simple authors API.</p>
<h2 id="code-first">Code first</h2>
<p>In the code first approach, you don't write the GraphQL schema in SDL by hand. Instead, you use TypeScript decorators to generate the SDL from TypeScript class definitions. The <code>@nestjs/graphql</code> package reads the metadata defined through the decorators and generates the schema for you.</p>
<h2 id="object-types">Object types</h2>
<p>Most of the definitions in a GraphQL schema are <strong>object types</strong>. Each object type you define should represent a domain object that an application client might need to interact with. For example, our sample API needs to fetch a list of authors and their posts, so we define an <code>Author</code> type and a <code>Post</code> type.</p>
<p>With the schema first approach, you would define the <code>Author</code> type in SDL like this:</p>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post!]!
}</code></pre>
<p>With the code first approach, you define the schema with TypeScript classes and annotate their fields with TypeScript decorators. The equivalent of the above SDL in the code first approach is:</p>
<pre data-lang='typescript title="authors/models/author.model"'><code>import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Post } from '../../posts/models/post.model.js';

@ObjectType()
export class Author {
  @Field(type =&gt; Int)
  id: number;

  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field(type =&gt; [Post])
  posts: Post[];
}</code></pre>
<blockquote>
<p><strong>Hint</strong> TypeScript's metadata reflection system has several limitations. For instance, it can't determine which properties a class consists of, or whether a given property is optional or required. Because of these limitations, you must either use the <code>@Field()</code> decorator in your schema definition classes to provide metadata about each field's GraphQL type and optionality, or use the <a href="#/graphql/cli-plugin">CLI plugin</a> to generate this metadata for you.</p>
</blockquote>
<p>The <code>Author</code> object type, like any class, is made of a collection of fields, each declaring a type. A field's type corresponds to a <a href="https://graphql.org/learn/schema/">GraphQL type</a>, which can be either another object type or a scalar type. A GraphQL scalar type is a primitive (like <code>ID</code>, <code>String</code>, <code>Boolean</code>, or <code>Int</code>) that resolves to a single value.</p>
<blockquote>
<p><strong>Hint</strong> In addition to GraphQL's built-in scalar types, you can define <a href="#/graphql/scalars">custom scalar types</a>.</p>
</blockquote>
<p>The <code>Author</code> object type definition above causes Nest to <strong>generate</strong> the SDL shown earlier:</p>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post!]!
}</code></pre>
<p>The <code>@Field()</code> decorator accepts an optional type function (e.g., <code>type =&gt; Int</code>), and optionally an options object.</p>
<p>The type function is required when the mapping between the TypeScript type system and the GraphQL type system is ambiguous. Specifically, it is <strong>not</strong> required for <code>string</code> and <code>boolean</code> types, but it <strong>is</strong> required for <code>number</code>, which can map to either a GraphQL <code>Int</code> or <code>Float</code> (without a type function, <code>number</code> maps to <code>Float</code> by default). The type function returns the desired GraphQL type, as shown in the examples throughout these chapters.</p>
<p>The options object can have any of the following key/value pairs:</p>
<ul>
<li><code>nullable</code>: whether the field is nullable (in <code>@nestjs/graphql</code>, each field is non-nullable by default); <code>boolean</code></li>
<li><code>description</code>: the field description; <code>string</code></li>
<li><code>deprecationReason</code>: marks the field as deprecated; <code>string</code></li>
</ul>
<p>For example:</p>
<pre data-lang="typescript"><code>@Field({ description: \`Book title\`, deprecationReason: 'Not useful in v2 schema' })
title: string;</code></pre>
<blockquote>
<p><strong>Hint</strong> You can also add a description to, or deprecate, the whole object type: <code>@ObjectType({ description: 'Author model' })</code>. Likewise, if your application serves <a href="#/graphql/quick-start#multiple-endpoints">multiple GraphQL endpoints</a>, you can scope a type to a specific module: <code>@ObjectType({ registerIn: () =&gt; AuthorsModule })</code>.</p>
</blockquote>
<p>When the field is an array, you must indicate the array type in the <code>@Field()</code> decorator's type function, as shown below:</p>
<pre data-lang="typescript"><code>@Field(type =&gt; [Post])
posts: Post[];</code></pre>
<blockquote>
<p><strong>Hint</strong> Array bracket notation (<code>[ ]</code>) indicates the depth of the array. For example, <code>[[Int]]</code> represents an integer matrix.</p>
</blockquote>
<p>To declare that an array's items (not the array itself) are nullable, set the <code>nullable</code> property to <code>'items'</code> as shown below:</p>
<pre data-lang="typescript"><code>@Field(type =&gt; [Post], { nullable: 'items' })
posts: Post[];</code></pre>
<blockquote>
<p><strong>Hint</strong> If both the array and its items are nullable, set <code>nullable</code> to <code>'itemsAndList'</code> instead.</p>
</blockquote>
<p>With the <code>Author</code> object type in place, let's define the <code>Post</code> object type.</p>
<pre data-lang='typescript title="posts/models/post.model"'><code>import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Post {
  @Field(type =&gt; Int)
  id: number;

  @Field()
  title: string;

  @Field(type =&gt; Int, { nullable: true })
  votes?: number;
}</code></pre>
<p>The <code>Post</code> object type generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Post {
  id: Int!
  title: String!
  votes: Int
}</code></pre>
<h2 id="code-first-resolver">Code first resolver</h2>
<p>At this point, we've defined the objects (type definitions) that can exist in our data graph, but clients don't yet have a way to interact with them. To address that, we need a resolver class. In the code first approach, a resolver class both defines resolver functions <strong>and</strong> generates the <strong>Query type</strong>. The example below shows how:</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver(() =&gt; Author)
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query(() =&gt; Author)
  async author(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField()
  async posts(@Parent() author: Author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators (e.g., <code>@Resolver</code>, <code>@ResolveField</code>, <code>@Args</code>, etc.) are exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>You can define multiple resolver classes, and Nest combines them at run time. See the <a href="#/graphql/resolvers#module">Module</a> section below for more on code organization.</p>
<blockquote>
<p><strong>Note</strong> The logic inside the <code>AuthorsService</code> and <code>PostsService</code> classes can be as simple or sophisticated as needed. The point of this example is to show how to construct resolvers and how they interact with other providers.</p>
</blockquote>
<p>The <code>AuthorsResolver</code> above defines one query resolver function and one field resolver function. To create a resolver, create a class with resolver functions as methods, and annotate the class with the <code>@Resolver()</code> decorator.</p>
<p>The <code>author()</code> method is a query handler that returns the author object for the <code>id</code> sent in the request. To mark a method as a query handler, use the <code>@Query()</code> decorator.</p>
<p>The argument passed to the <code>@Resolver()</code> decorator is optional, but it comes into play once your graph becomes non-trivial: it supplies the parent object used by field resolver functions as they traverse down an object graph.</p>
<p>Because this class includes a <strong>field resolver</strong> function (for the <code>posts</code> property of the <code>Author</code> object type), you <strong>must</strong> pass the <code>@Resolver()</code> decorator a value that indicates the parent type (i.e., the corresponding <code>ObjectType</code> class) for all field resolvers defined within the class. A field resolver needs access to the parent object (the object that the field being resolved belongs to). Here, the field resolver populates an author's <code>posts</code> array by calling a service with the author's <code>id</code>, which is why the parent object must be identified in the <code>@Resolver()</code> decorator. The <code>@Parent()</code> method parameter decorator then extracts a reference to that parent object in the field resolver.</p>
<p>You can define multiple <code>@Query()</code> resolver functions (both within this class and in other resolver classes). They are aggregated into a single <strong>Query type</strong> definition in the generated SDL, along with the corresponding entries in the resolver map. This lets you define queries close to the models and services they use, and keep them well organized in modules.</p>
<blockquote>
<p><strong>Hint</strong> The Nest CLI provides a generator (schematic) that generates <strong>all the boilerplate code</strong> for you. See the <a href="#/recipes/crud-generator">CRUD generator</a> recipe for details.</p>
</blockquote>
<h2 id="query-type-names">Query type names</h2>
<p>In the examples above, the <code>@Query()</code> decorator derives the GraphQL query name from the method name. For example, consider the following construction from the example above:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; Author)
async author(@Args('id', { type: () =&gt; Int }) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>This generates the following entry for the author query in the schema (the query uses the same name as the method):</p>
<pre data-lang="graphql"><code>type Query {
  author(id: Int!): Author!
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Learn more about <a href="https://graphql.org/learn/queries/">GraphQL queries</a>.</p>
</blockquote>
<p>Conventionally, these names are decoupled. For example, you might name the query handler method <code>getAuthor()</code> but still expose the query as <code>author</code>. The same applies to field resolvers. To do this, pass the mapping names as arguments to the <code>@Query()</code> and <code>@ResolveField()</code> decorators, as shown below:</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver(() =&gt; Author)
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query(() =&gt; Author, { name: 'author' })
  async getAuthor(@Args('id', { type: () =&gt; Int }) id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField('posts', () =&gt; [Post])
  async getPosts(@Parent() author: Author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<p>The <code>getAuthor()</code> handler method above generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Query {
  author(id: Int!): Author!
}</code></pre>
<h2 id="query-decorator-options">Query decorator options</h2>
<p>The <code>@Query()</code> decorator's options object (where we pass <code>{name: 'author'}</code> above) accepts a number of key/value pairs:</p>
<ul>
<li><code>name</code>: name of the query; a <code>string</code></li>
<li><code>description</code>: a description used to generate GraphQL schema documentation (e.g., in GraphiQL); a <code>string</code></li>
<li><code>deprecationReason</code>: marks the query as deprecated in the schema metadata (e.g., shown in GraphiQL); a <code>string</code></li>
<li><code>nullable</code>: whether the query can return a null data response; <code>boolean</code>, <code>'items'</code>, or <code>'itemsAndList'</code> (see above for details of <code>'items'</code> and <code>'itemsAndList'</code>)</li>
</ul>
<h2 id="args-decorator-options">Args decorator options</h2>
<p>Use the <code>@Args()</code> decorator to extract arguments from a request for use in the handler method. This works much like <a href="#/controllers#route-parameters">REST route parameter extraction</a>.</p>
<p>Usually, the <code>@Args()</code> decorator doesn't need an options object. For example, if an identifier is a string, the following construction is sufficient: it plucks the named field from the inbound GraphQL request for use as a method argument.</p>
<pre data-lang="typescript"><code>@Args('id') id: string</code></pre>
<p>The <code>getAuthor()</code> method uses the <code>number</code> type, which presents a challenge: the TypeScript <code>number</code> type doesn't carry enough information about the expected GraphQL representation (e.g., <code>Int</code> vs. <code>Float</code>). You therefore have to pass the type reference <strong>explicitly</strong>, in an options object passed as the second argument to the <code>@Args()</code> decorator:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; Author, { name: 'author' })
async getAuthor(@Args('id', { type: () =&gt; Int }) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>The options object accepts the following optional key/value pairs:</p>
<ul>
<li><code>type</code>: a function returning the GraphQL type</li>
<li><code>defaultValue</code>: a default value; <code>any</code></li>
<li><code>description</code>: description metadata; <code>string</code></li>
<li><code>deprecationReason</code>: to deprecate a field and provide metadata describing why; <code>string</code></li>
<li><code>nullable</code>: whether the field is nullable</li>
</ul>
<p>Query handler methods can take multiple arguments. For example, to fetch an author by <code>firstName</code> and <code>lastName</code>, call <code>@Args()</code> twice:</p>
<pre data-lang="typescript"><code>getAuthor(
  @Args('firstName', { nullable: true }) firstName?: string,
  @Args('lastName', { defaultValue: '' }) lastName?: string,
) {}</code></pre>
<blockquote>
<p><strong>Hint</strong> For a GraphQL nullable field like <code>firstName</code>, you don't need to add <code>null</code> or <code>undefined</code> to the field's TypeScript type. Be aware, however, that a nullable field lets these values through to your resolver, so you need to guard against them there.</p>
</blockquote>
<h2 id="dedicated-arguments-class">Dedicated arguments class</h2>
<p>With inline <code>@Args()</code> calls, code like the example above quickly becomes bloated. Instead, you can create a dedicated <code>GetAuthorArgs</code> arguments class and access it in the handler method as follows:</p>
<pre data-lang="typescript"><code>@Args() args: GetAuthorArgs</code></pre>
<p>Create the <code>GetAuthorArgs</code> class using <code>@ArgsType()</code> as shown below:</p>
<pre data-lang='typescript title="authors/dto/get-author.args"'><code>import { MinLength } from 'class-validator';
import { Field, ArgsType } from '@nestjs/graphql';

@ArgsType()
export class GetAuthorArgs {
  @Field({ nullable: true })
  firstName?: string;

  @Field({ defaultValue: '' })
  @MinLength(3)
  lastName: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Again, due to the limitations of TypeScript's metadata reflection system, you must either use the <code>@Field()</code> decorator to indicate type and optionality, or use the <a href="#/graphql/cli-plugin">CLI plugin</a>. As before, you don't need to add <code>null</code> or <code>undefined</code> to the type of the nullable <code>firstName</code> field, but you do need to guard against these values in your resolvers.</p>
</blockquote>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Query {
  author(firstName: String, lastName: String! = ""): Author!
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Argument classes like <code>GetAuthorArgs</code> work well with the <code>ValidationPipe</code> (see <a href="#/application/validation">Validation</a>).</p>
</blockquote>
<h2 id="class-inheritance">Class inheritance</h2>
<p>You can use standard TypeScript class inheritance to create extensible base classes with generic utility features (fields and field properties, validations, etc.). For example, you may have a set of pagination-related arguments that always include the standard <code>offset</code> and <code>limit</code> fields, plus other type-specific index fields. You can set up a class hierarchy as shown below.</p>
<p>Base <code>@ArgsType()</code> class:</p>
<pre data-lang="typescript"><code>@ArgsType()
class PaginationArgs {
  @Field(() =&gt; Int)
  offset: number = 0;

  @Field(() =&gt; Int)
  limit: number = 10;
}</code></pre>
<p>Type-specific subclass of the base <code>@ArgsType()</code> class:</p>
<pre data-lang="typescript"><code>@ArgsType()
class GetAuthorArgs extends PaginationArgs {
  @Field({ nullable: true })
  firstName?: string;

  @Field({ defaultValue: '' })
  @MinLength(3)
  lastName: string;
}</code></pre>
<p>The same approach can be taken with <code>@ObjectType()</code> objects. Define generic properties on the base class:</p>
<pre data-lang="typescript"><code>@ObjectType()
class Character {
  @Field(() =&gt; Int)
  id: number;

  @Field()
  name: string;
}</code></pre>
<p>Add type-specific properties on subclasses:</p>
<pre data-lang="typescript"><code>@ObjectType()
class Warrior extends Character {
  @Field()
  level: number;
}</code></pre>
<p>You can use inheritance with resolvers as well, and combine it with TypeScript generics to keep type safety. For example, to create a base class with a generic <code>findAll</code> query, use a construction like this:</p>
<pre data-lang="typescript"><code>function BaseResolver&lt;T extends Type&lt;unknown&gt;&gt;(classRef: T): any {
  @Resolver({ isAbstract: true })
  abstract class BaseResolverHost {
    @Query(() =&gt; [classRef], { name: \`findAll\${classRef.name}\` })
    async findAll(): Promise&lt;T[]&gt; {
      return [];
    }
  }
  return BaseResolverHost;
}</code></pre>
<p>Note the following:</p>
<ul>
<li>An explicit return type (<code>any</code> above) is required; otherwise, TypeScript complains about the usage of a private class definition. We recommend defining an interface instead of using <code>any</code>.</li>
<li><code>Type</code> is imported from the <code>@nestjs/common</code> package.</li>
<li>The <code>isAbstract: true</code> property indicates that SDL (Schema Definition Language statements) shouldn't be generated for this class. You can set this property on other types as well to suppress SDL generation.</li>
</ul>
<p>Here's how you could create a concrete subclass of <code>BaseResolver</code>:</p>
<pre data-lang="typescript"><code>@Resolver(() =&gt; Recipe)
export class RecipesResolver extends BaseResolver(Recipe) {
  constructor(private recipesService: RecipesService) {
    super();
  }
}</code></pre>
<p>This construct would generate the following SDL:</p>
<pre data-lang="graphql"><code>type Query {
  findAllRecipe: [Recipe!]!
}</code></pre>
<h2 id="generics">Generics</h2>
<p>We saw one use of generics above. Generics let you build reusable abstractions. For example, here's a cursor-based pagination implementation based on the <a href="https://graphql.org/learn/pagination/#pagination-and-edges">GraphQL pagination guide</a>:</p>
<pre data-lang="typescript"><code>import { Field, ObjectType, Int } from '@nestjs/graphql';
import { Type } from '@nestjs/common';

interface IEdgeType&lt;T&gt; {
  cursor: string;
  node: T;
}

export interface IPaginatedType&lt;T&gt; {
  edges: IEdgeType&lt;T&gt;[];
  nodes: T[];
  totalCount: number;
  hasNextPage: boolean;
}

export function Paginated&lt;T&gt;(classRef: Type&lt;T&gt;): Type&lt;IPaginatedType&lt;T&gt;&gt; {
  @ObjectType(\`\${classRef.name}Edge\`)
  abstract class EdgeType {
    @Field(() =&gt; String)
    cursor: string;

    @Field(() =&gt; classRef)
    node: T;
  }

  @ObjectType({ isAbstract: true })
  abstract class PaginatedType implements IPaginatedType&lt;T&gt; {
    @Field(() =&gt; [EdgeType], { nullable: true })
    edges: EdgeType[];

    @Field(() =&gt; [classRef], { nullable: true })
    nodes: T[];

    @Field(() =&gt; Int)
    totalCount: number;

    @Field()
    hasNextPage: boolean;
  }
  return PaginatedType as Type&lt;IPaginatedType&lt;T&gt;&gt;;
}</code></pre>
<p>With this base class defined, you can create specialized types that inherit its behavior. For example:</p>
<pre data-lang="typescript"><code>@ObjectType()
class PaginatedAuthor extends Paginated(Author) {}</code></pre>
<h2 id="schema-first">Schema first</h2>
<p>As mentioned in the <a href="#/graphql/quick-start">Quick start</a> chapter, in the schema first approach you start by manually defining schema types in SDL (see the <a href="https://graphql.org/learn/schema/#type-language">GraphQL type language</a>). Consider the following SDL type definitions.</p>
<blockquote>
<p><strong>Hint</strong> For convenience, this chapter keeps all of the SDL in one location (e.g., one <code>.graphql</code> file, as shown below). In practice, you may prefer a modular organization. For example, you can create individual SDL files with the type definitions for each domain entity, and keep them with the related services, resolver code, and Nest module class in a dedicated directory for that entity. Nest aggregates all the individual schema type definitions at run time.</p>
</blockquote>
<pre data-lang="graphql"><code>type Author {
  id: Int!
  firstName: String
  lastName: String
  posts: [Post]
}

type Post {
  id: Int!
  title: String!
  votes: Int
}

type Query {
  author(id: Int!): Author
}</code></pre>
<h2 id="schema-first-resolver">Schema first resolver</h2>
<p>The schema above exposes a single query: <code>author(id: Int!): Author</code>.</p>
<blockquote>
<p><strong>Hint</strong> Learn more about <a href="https://graphql.org/learn/queries/">GraphQL queries</a>.</p>
</blockquote>
<p>Now create an <code>AuthorsResolver</code> class that resolves author queries:</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver('Author')
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query()
  async author(@Args('id') id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField()
  async posts(@Parent() author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators (e.g., <code>@Resolver</code>, <code>@ResolveField</code>, <code>@Args</code>, etc.) are exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> The logic inside the <code>AuthorsService</code> and <code>PostsService</code> classes can be as simple or sophisticated as needed. The point of this example is to show how to construct resolvers and how they interact with other providers.</p>
</blockquote>
<p>The <code>@Resolver()</code> decorator is required. It takes an optional string argument with the name of a type. This name is required whenever the class includes <code>@ResolveField()</code> decorators, to tell Nest which parent type the decorated methods are associated with (the <code>Author</code> type in this example). Alternatively, instead of applying <code>@Resolver()</code> to the class, you can apply it to each method:</p>
<pre data-lang="typescript"><code>@Resolver('Author')
@ResolveField()
async posts(@Parent() author) {
  const { id } = author;
  return this.postsService.findAll({ authorId: id });
}</code></pre>
<p>In this case (<code>@Resolver()</code> at the method level), if a class has multiple <code>@ResolveField()</code> methods, you must add <code>@Resolver()</code> to each of them. This is not considered best practice, as it adds overhead.</p>
<blockquote>
<p><strong>Hint</strong> Any class name argument passed to <code>@Resolver()</code> <strong>does not</strong> affect queries (<code>@Query()</code> decorator) or mutations (<code>@Mutation()</code> decorator).</p>
</blockquote>
<blockquote>
<p><strong>Warning</strong> Using the <code>@Resolver</code> decorator at the method level is not supported with the <strong>code first</strong> approach.</p>
</blockquote>
<p>In the examples above, the <code>@Query()</code> and <code>@ResolveField()</code> decorators are associated with GraphQL schema fields based on the method name. For example, consider the following construction from the example above:</p>
<pre data-lang="typescript"><code>@Query()
async author(@Args('id') id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<p>This generates the following entry for the author query in the schema (the query uses the same name as the method):</p>
<pre data-lang="graphql"><code>type Query {
  author(id: Int!): Author
}</code></pre>
<p>Conventionally, these names are decoupled, using names like <code>getAuthor()</code> or <code>getPosts()</code> for the resolver methods. To do this, pass the mapping name as an argument to the decorator, as shown below:</p>
<pre data-lang='typescript title="authors/authors.resolver"'><code>@Resolver('Author')
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  @Query('author')
  async getAuthor(@Args('id') id: number) {
    return this.authorsService.findOneById(id);
  }

  @ResolveField('posts')
  async getPosts(@Parent() author) {
    const { id } = author;
    return this.postsService.findAll({ authorId: id });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The Nest CLI provides a generator (schematic) that generates <strong>all the boilerplate code</strong> for you. See the <a href="#/recipes/crud-generator">CRUD generator</a> recipe for details.</p>
</blockquote>
<h2 id="generating-types">Generating types</h2>
<p>If you use the schema first approach and have enabled typings generation (with <code>outputAs: 'class'</code>, as shown in the <a href="#/graphql/quick-start">Quick start</a> chapter), running the application generates the following file in the location you specified in the <code>GraphQLModule.forRoot()</code> method, e.g., <code>src/graphql.ts</code>:</p>
<pre data-lang='typescript title="graphql.ts"'><code>export class Author {
  id: number;
  firstName?: string;
  lastName?: string;
  posts?: Post[];
}
export class Post {
  id: number;
  title: string;
  votes?: number;
}

export abstract class IQuery {
  abstract author(id: number): Author | Promise&lt;Author&gt;;
}</code></pre>
<p>Generating classes (instead of the default interfaces) lets you combine declarative validation <strong>decorators</strong> with the schema first approach (see <a href="#/application/validation">Validation</a>). For example, you could add <code>class-validator</code> decorators to a generated <code>CreatePostInput</code> class, as shown below, to enforce minimum and maximum string lengths on the <code>title</code> field:</p>
<pre data-lang="typescript"><code>import { MinLength, MaxLength } from 'class-validator';

export class CreatePostInput {
  @MinLength(3)
  @MaxLength(50)
  title: string;
}</code></pre>
<blockquote>
<p><strong>Notice</strong> To enable automatic validation of your inputs (and parameters), use <code>ValidationPipe</code>. Learn more in the <a href="#/application/validation">Validation</a> and <a href="#/pipes">Pipes</a> chapters.</p>
</blockquote>
<p>However, decorators added directly to the generated file are <strong>overwritten</strong> each time the file is regenerated. Instead, create a separate file and extend the generated class.</p>
<pre data-lang="typescript"><code>import { MinLength, MaxLength } from 'class-validator';
import { Post } from '../../graphql.js';

export class CreatePostInput extends Post {
  @MinLength(3)
  @MaxLength(50)
  title: string;
}</code></pre>
<h2 id="graphql-argument-decorators">GraphQL argument decorators</h2>
<p>You can access the standard GraphQL resolver arguments with dedicated decorators. The table below maps the Nest decorators to the plain Apollo parameters they represent.</p>
<table>
<tbody>
<tr>
<td><code>@Root()</code> and <code>@Parent()</code></td>
<td><code>root</code>/<code>parent</code></td>
</tr>
<tr>
<td><code>@Context(param?: string)</code></td>
<td><code>context</code> / <code>context[param]</code></td>
</tr>
<tr>
<td><code>@Info(param?: string)</code></td>
<td><code>info</code> / <code>info[param]</code></td>
</tr>
<tr>
<td><code>@Args(param?: string)</code></td>
<td><code>args</code> / <code>args[param]</code></td>
</tr>
</tbody>
</table>
<p>These arguments have the following meanings:</p>
<ul>
<li><code>root</code>: an object that contains the result returned from the resolver on the parent field, or, in the case of a top-level <code>Query</code> field, the <code>rootValue</code> passed from the server configuration.</li>
<li><code>context</code>: an object shared by all resolvers in a particular query; typically used to contain per-request state.</li>
<li><code>info</code>: an object that contains information about the execution state of the query.</li>
<li><code>args</code>: an object with the arguments passed into the field in the query.</li>
</ul>
<h2 id="module">Module</h2>
<p>With the steps above, we have declaratively specified all the information the <code>GraphQLModule</code> needs to generate a resolver map. The <code>GraphQLModule</code> uses reflection to introspect the metadata provided via the decorators, and transforms the classes into the correct resolver map automatically.</p>
<p>The only other thing you need to do is <strong>provide</strong> the resolver class (<code>AuthorsResolver</code>), i.e., list it as a provider in a module, and import that module (<code>AuthorsModule</code>) somewhere so Nest can use it.</p>
<p>For example, you can do this in an <code>AuthorsModule</code>, which can also provide other services needed in this context. Be sure to import <code>AuthorsModule</code> somewhere (e.g., in the root module, or in another module imported by the root module).</p>
<pre data-lang='typescript title="authors/authors.module"'><code>@Module({
  imports: [PostsModule],
  providers: [AuthorsService, AuthorsResolver],
})
export class AuthorsModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> It helps to organize your code by <strong>domain model</strong> (similar to the way you would organize entry points in a REST API). In this approach, keep your models (<code>ObjectType</code> classes), resolvers, and services together within a Nest module representing the domain model, in a single folder per module. When you do this and use the <a href="#/cli/overview">Nest CLI</a> to generate each element, the CLI wires these parts together for you (placing files in the appropriate folders, adding entries to the <code>providers</code> and <code>imports</code> arrays, etc.).</p>
</blockquote>
`
})
