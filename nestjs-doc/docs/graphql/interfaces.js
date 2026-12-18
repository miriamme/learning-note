registerDocument("/graphql/interfaces", {
  ko: `<p>많은 유형 체계 같이, GraphQL는 공용영역을 지원합니다. <a href="https://graphql.org/learn/schema/#interfaces">인터페이스</a>는 입력이 인터페이스를 구현하는 데 포함되는 필드 세트를 정의하는 요약 유형입니다 (GraphQL 문서의 인터페이스 참조).</p>
<h2 id="code-first">코드가 먼저</h2>
<p>코드에서 먼저 접근, 당신은 <code>@nestjs/graphql</code> 패키지에서 내보내기 <code>@InterfaceType()</code> 데코레이터로 분류 된 초록색 클래스를 생성하여 GraphQL 인터페이스를 정의합니다.</p>
<pre data-lang="typescript"><code>import { Field, ID, InterfaceType } from '@nestjs/graphql';

@InterfaceType()
export abstract class Character {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  name: string;
}</code></pre>
<blockquote>
<p>경고 TypeScript 인터페이스는 GraphQL 인터페이스를 정의하는 데 사용할 수 없습니다.</p>
</blockquote>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>interface Character {
  id: ID!
  name: String!
}</code></pre>
<p><code>Character</code> 인터페이스를 구현하려면 <code>implements</code> 키를 사용합니다.</p>
<pre data-lang="typescript"><code>@ObjectType({
  implements: () =&gt; [Character],
})
export class Human implements Character {
  id: string;
  name: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@ObjectType()</code> 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>라이브러리에 의해 생성 된 기본 <code>resolveType()</code> 기능은 해결자 메소드에서 반환된 값에 근거한 유형을 결정합니다. 이 경우, 일반 JavaScript 객체 리터럴이 아닌 클래스 인스턴스를 반환해야 합니다.</p>
<p>사용자 정의 <code>resolveType()</code> 기능을 제공하기 위해 <code>resolveType</code> 속성을 <code>@InterfaceType()</code> 데코레이터의 옵션 객체에 전달하십시오.</p>
<pre data-lang="typescript"><code>@InterfaceType({
  resolveType(book) {
    if (book.colors) {
      return ColoringBook;
    }
    return TextBook;
  },
})
export abstract class Book {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  title: string;
}</code></pre>
<h2 id="interface-resolvers">인터페이스 해결자</h2>
<p>지금까지 인터페이스는 객체와 필드 정의를 공유 할 수 있습니다. 또한 필드의 해결자 구현을 공유하려면 전용 인터페이스 해결자를 만듭니다.</p>
<pre data-lang="typescript"><code>import { Args, Info, Parent, ResolveField, Resolver } from '@nestjs/graphql';

@Resolver((type) =&gt; Character) // Reminder: Character is an interface
export class CharacterInterfaceResolver {
  @ResolveField(() =&gt; [Character])
  friends(
    @Parent() character, // Resolved object that implements Character
    @Info() { parentType }, // Type of the object that implements Character
    @Args('search', { type: () =&gt; String }) searchTerm: string,
  ) {
    // Get character's friends
    return [];
  }
}</code></pre>
<p><code>friends</code> 필드 리플렉서는 이제 <code>Character</code> 인터페이스를 구현하는 모든 객체 유형에 대해 자동으로 등록됩니다.</p>
<blockquote>
<p>경고 이 <code>inheritResolversFromInterfaces</code> 속성을 <code>true</code> <code>GraphQLModule</code> 구성에 설정해야 합니다.</p>
</blockquote>
<h2 id="schema-first">Schema를 먼저</h2>
<p>스키마의 인터페이스를 정의하려면 먼저 접근 방식에 GraphQL 인터페이스를 SDL로 만듭니다.</p>
<pre data-lang="graphql"><code>interface Character {
  id: ID!
  name: String!
}</code></pre>
<p>그런 다음, 당신은 입력 세대 기능을 사용할 수 있습니다 (GraphQL 빠른 시작 장에서 표시) 해당 TypeScript 정의를 생성하기 위해: <a href="#/graphql/quick-start">↗ GraphQL quick start</a></p>
<pre data-lang="typescript"><code>export interface Character {
  id: string;
  name: string;
}</code></pre>
<p>인터페이스는 해결자 맵에 추가 <code>__resolveType</code> 필드를 필요로하여 인터페이스가 해결되는 것을 결정합니다. <code>CharactersResolver</code> 클래스를 만들고 <code>__resolveType</code> 메소드를 정의합니다. 콘크리트 유형의 이름을 반환합니다.</p>
<pre data-lang="typescript"><code>@Resolver('Character')
export class CharactersResolver {
  @ResolveField()
  __resolveType(value) {
    if ('age' in value) {
      return 'Person';
    }
    return null;
  }
}</code></pre>
<blockquote>
<p>모든 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
`,
  en: `<p>Like many type systems, GraphQL supports interfaces. An <strong>interface</strong> is an abstract type that defines a set of fields that a type must include to implement the interface (see <a href="https://graphql.org/learn/schema/#interfaces">interfaces</a> in the GraphQL documentation).</p>
<h2 id="code-first">Code first</h2>
<p>In the code first approach, you define a GraphQL interface by creating an abstract class annotated with the <code>@InterfaceType()</code> decorator, exported from the <code>@nestjs/graphql</code> package.</p>
<pre data-lang="typescript"><code>import { Field, ID, InterfaceType } from '@nestjs/graphql';

@InterfaceType()
export abstract class Character {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  name: string;
}</code></pre>
<blockquote>
<p><strong>Warning</strong> TypeScript interfaces cannot be used to define GraphQL interfaces.</p>
</blockquote>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>interface Character {
  id: ID!
  name: String!
}</code></pre>
<p>To implement the <code>Character</code> interface, use the <code>implements</code> key:</p>
<pre data-lang="typescript"><code>@ObjectType({
  implements: () =&gt; [Character],
})
export class Human implements Character {
  id: string;
  name: string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@ObjectType()</code> decorator is exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>The default <code>resolveType()</code> function generated by the library determines the type based on the value returned from the resolver method. This means that you must return class instances, not plain JavaScript object literals.</p>
<p>To provide a custom <code>resolveType()</code> function, pass the <code>resolveType</code> property in the options object of the <code>@InterfaceType()</code> decorator:</p>
<pre data-lang="typescript"><code>@InterfaceType({
  resolveType(book) {
    if (book.colors) {
      return ColoringBook;
    }
    return TextBook;
  },
})
export abstract class Book {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  title: string;
}</code></pre>
<h2 id="interface-resolvers">Interface resolvers</h2>
<p>So far, interfaces have only let you share field definitions with your objects. To also share the field resolver implementations, create a dedicated interface resolver:</p>
<pre data-lang="typescript"><code>import { Args, Info, Parent, ResolveField, Resolver } from '@nestjs/graphql';

@Resolver((type) =&gt; Character) // Reminder: Character is an interface
export class CharacterInterfaceResolver {
  @ResolveField(() =&gt; [Character])
  friends(
    @Parent() character, // Resolved object that implements Character
    @Info() { parentType }, // Type of the object that implements Character
    @Args('search', { type: () =&gt; String }) searchTerm: string,
  ) {
    // Get character's friends
    return [];
  }
}</code></pre>
<p>The <code>friends</code> field resolver is now registered automatically for all object types that implement the <code>Character</code> interface.</p>
<blockquote>
<p><strong>Warning</strong> This requires setting the <code>inheritResolversFromInterfaces</code> property to <code>true</code> in the <code>GraphQLModule</code> configuration.</p>
</blockquote>
<h2 id="schema-first">Schema first</h2>
<p>To define an interface in the schema first approach, create a GraphQL interface with SDL:</p>
<pre data-lang="graphql"><code>interface Character {
  id: ID!
  name: String!
}</code></pre>
<p>Then, you can use the typings generation feature (as shown in the <a href="#/graphql/quick-start">GraphQL quick start</a> chapter) to generate the corresponding TypeScript definitions:</p>
<pre data-lang="typescript"><code>export interface Character {
  id: string;
  name: string;
}</code></pre>
<p>Interfaces require an extra <code>__resolveType</code> field in the resolver map to determine which type the interface resolves to. Create a <code>CharactersResolver</code> class and define the <code>__resolveType</code> method, which returns the name of the concrete type:</p>
<pre data-lang="typescript"><code>@Resolver('Character')
export class CharactersResolver {
  @ResolveField()
  __resolveType(value) {
    if ('age' in value) {
      return 'Person';
    }
    return null;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators are exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
`
})
