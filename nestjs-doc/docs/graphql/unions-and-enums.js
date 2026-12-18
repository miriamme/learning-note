registerDocument("/graphql/unions-and-enums", {
  ko: `<p>조합 유형은 인터페이스와 유사하지만, 유형 사이의 공통 필드를 지정하지 않습니다 (GraphQL 문서의 조합 유형을 참조). Unions는 단일 필드에서 disjoint 데이터 유형의 반환에 유용합니다. <a href="https://graphql.org/learn/schema/#union-types">↗ union types</a></p>
<h2 id="code-first">코드가 먼저</h2>
<p>GraphQL 조합 유형을 정의하려면 먼저 조합을 구성하는 클래스를 정의합니다. Apollo 문서의 조합 유형 예제를 따르는 것은 두 가지 클래스를 만들 것입니다. 먼저, <code>Book</code>: <a href="https://www.apollographql.com/docs/apollo-server/schema/unions-interfaces/#union-type">↗ union type example</a></p>
<pre data-lang="typescript"><code>import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Book {
  @Field()
  title: string;
}</code></pre>
<p>그리고 그 후에 <code>Author</code>:</p>
<pre data-lang="typescript"><code>import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Author {
  @Field()
  name: string;
}</code></pre>
<p>이 곳에서, <code>createUnionType</code> 기능을 사용하여 <code>ResultUnion</code> 조합을 <code>@nestjs/graphql</code> 패키지에서 내보내기 :</p>
<pre data-lang="typescript"><code>export const ResultUnion = createUnionType({
  name: 'ResultUnion',
  types: () =&gt; [Author, Book] as const,
});</code></pre>
<blockquote>
<p>경고 <code>createUnionType</code> 기능의 <code>types</code> 재산에 의해 반환되는 배열에 const assertion (<code>as const</code>)를 추가하십시오. TypeScript는 컴파일 시간에 잘못된 선언 파일을 생성하고 다른 프로젝트의 조합을 사용하여 오류가 발생했습니다.</p>
</blockquote>
<p>이제 쿼리에 <code>ResultUnion</code>을 참조 할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Query(() =&gt; [ResultUnion])
search(): Array&lt;typeof ResultUnion&gt; {
  return [new Author(), new Book()];
}</code></pre>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Author {
  name: String!
}

type Book {
  title: String!
}

union ResultUnion = Author | Book

type Query {
  search: [ResultUnion!]!
}</code></pre>
<p>라이브러리에 의해 생성 된 기본 <code>resolveType()</code> 기능은 해결자 메소드에서 반환된 값에 근거한 유형을 결정합니다. 이 경우, 일반 JavaScript 객체 리터럴이 아닌 클래스 인스턴스를 반환해야 합니다.</p>
<p>사용자 정의 <code>resolveType()</code> 기능을 제공하기 위해 <code>createUnionType()</code> 기능의 옵션 객체에 <code>resolveType</code> 속성을 전달하십시오.</p>
<pre data-lang="typescript"><code>export const ResultUnion = createUnionType({
  name: 'ResultUnion',
  types: () =&gt; [Author, Book] as const,
  resolveType(value) {
    if (value.name) {
      return Author;
    }
    if (value.title) {
      return Book;
    }
    return null;
  },
});</code></pre>
<h2 id="schema-first">Schema를 먼저</h2>
<p>스키마에 연합을 정의하기 위해 먼저 접근 방식을, SDL과 GraphQL 조합을 만듭니다 :</p>
<pre data-lang="graphql"><code>type Author {
  name: String!
}

type Book {
  title: String!
}

union ResultUnion = Author | Book</code></pre>
<p>그런 다음, 당신은 입력 세대 기능을 사용할 수 있습니다 (GraphQL 빠른 시작 장에서 표시) 해당 TypeScript 정의를 생성하기 위해: <a href="#/graphql/quick-start">↗ GraphQL quick start</a></p>
<pre data-lang="typescript"><code>export class Author {
  name: string;
}

export class Book {
  title: string;
}

export type ResultUnion = Author | Book;</code></pre>
<p>Unions는 해결자 맵에 추가 <code>__resolveType</code> 필드를 요구하여 조합이 해결되는 것을 결정합니다. <code>ResultUnionResolver</code> 클래스를 만들고 <code>__resolveType</code> 메소드를 정의합니다. 콘크리트 유형의 이름을 반환합니다. 모듈에서 프로바이더로 <code>ResultUnionResolver</code>를 등록하십시오.</p>
<pre data-lang="typescript"><code>@Resolver('ResultUnion')
export class ResultUnionResolver {
  @ResolveField()
  __resolveType(value) {
    if (value.name) {
      return 'Author';
    }
    if (value.title) {
      return 'Book';
    }
    return null;
  }
}</code></pre>
<blockquote>
<p>모든 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<h2 id="enums">Enums</h2>
<p>Enumeration 유형은 특정한 허용한 값에 제한되는 사기의 특별한 종류입니다 (GraphQL 문서에 있는 enumeration 유형을 보십시오). 그들은 당신을 허용합니다: <a href="https://graphql.org/learn/schema/#enumeration-types">↗ enumeration types</a></p>
<ul>
<li>이 유형의 어떤 인수가 허용된 값 중 하나인지 검증</li>
<li>필드가 항상 값의 finite set 중 하나가 될 타입 시스템을 통해 통신</li>
</ul>
<h2 id="code-first-1">코드가 먼저</h2>
<p>코드에서 먼저 접근, 당신은 TypeScript enum을 생성하여 GraphQL enum 유형을 정의합니다.</p>
<pre data-lang="typescript"><code>export enum AllowedColor {
  RED,
  GREEN,
  BLUE,
}</code></pre>
<p>이 곳에서, <code>@nestjs/graphql</code> 패키지에서 내보내기 된 <code>registerEnumType</code> 기능을 사용하여 <code>AllowedColor</code> enum을 등록하십시오.</p>
<pre data-lang="typescript"><code>registerEnumType(AllowedColor, {
  name: 'AllowedColor',
});</code></pre>
<p>이제 <code>AllowedColor</code>을 입력할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Field(type =&gt; AllowedColor)
favoriteColor: AllowedColor;</code></pre>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>enum AllowedColor {
  RED
  GREEN
  BLUE
}</code></pre>
<p>enum에 대한 <code>description</code>을 제공하기 위해 <code>description</code> 속성을 <code>registerEnumType()</code> 함수에 전달하십시오.</p>
<pre data-lang="typescript"><code>registerEnumType(AllowedColor, {
  name: 'AllowedColor',
  description: 'The supported colors.',
});</code></pre>
<p>enum 값에 대한 설명을 제공하거나, 값을 deprecated로 표시하고, <code>valuesMap</code> 속성을 통과 :</p>
<pre data-lang="typescript"><code>registerEnumType(AllowedColor, {
  name: 'AllowedColor',
  description: 'The supported colors.',
  valuesMap: {
    RED: {
      description: 'The default color.',
    },
    BLUE: {
      deprecationReason: 'Too blue.',
    },
  },
});</code></pre>
<p>이 SDL의 다음 GraphQL 스키마를 생성합니다.</p>
<pre data-lang="graphql"><code>"""
The supported colors.
"""
enum AllowedColor {
  """
  The default color.
  """
  RED
  GREEN
  BLUE @deprecated(reason: "Too blue.")
}</code></pre>
<h2 id="schema-first-1">Schema를 먼저</h2>
<p>schema에서 enum을 정의하려면 먼저 접근 방식을 사용하여 SDL을 GraphQL enum을 만듭니다.</p>
<pre data-lang="graphql"><code>enum AllowedColor {
  RED
  GREEN
  BLUE
}</code></pre>
<p>그런 다음 태핑 세대 기능을 사용할 수 있습니다 (GraphQL 빠른 시작 장에서 표시) 대응 TypeScript 정의를 생성하기 위해: <a href="#/graphql/quick-start">↗ GraphQL quick start</a></p>
<pre data-lang="typescript"><code>export enum AllowedColor {
  RED = "RED",
  GREEN = "GREEN",
  BLUE = "BLUE"
}</code></pre>
<p>때때로 backend는 public API에 노출된 것보다 enum에 대한 다른 내부 값을 사용합니다. 이 예에서 API는 <code>RED</code>을 포함하지만, 해결자는 대신 <code>#f00</code>를 사용 (A Apollo 문서의 내부 값을 참조). 이를 달성하기 위해 <code>AllowedColor</code> enum의 해결자 객체를 선언하십시오. <a href="https://www.apollographql.com/docs/apollo-server/schema/scalars-enums/#internal-values">↗ internal values</a></p>
<pre data-lang="typescript"><code>export const allowedColorResolver: Partial&lt;Record&lt;keyof typeof AllowedColor, any&gt;&gt; = {
  RED: '#f00',
};</code></pre>
<blockquote>
<p>모든 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>그런 다음 <code>GraphQLModule#forRoot()</code> 메소드의 해결자 속성에 이 해결자 객체를 전달합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  resolvers: {
    AllowedColor: allowedColorResolver,
  },
});</code></pre>
`,
  en: `<p>Union types are similar to interfaces, but they don't specify any common fields between the types (see <a href="https://graphql.org/learn/schema/#union-types">union types</a> in the GraphQL documentation). Unions are useful for returning disjoint data types from a single field.</p>
<h2 id="code-first">Code first</h2>
<p>To define a GraphQL union type, first define the classes that make up the union. Following the <a href="https://www.apollographql.com/docs/apollo-server/schema/unions-interfaces/#union-type">union type example</a> from the Apollo documentation, we'll create two classes. First, <code>Book</code>:</p>
<pre data-lang="typescript"><code>import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Book {
  @Field()
  title: string;
}</code></pre>
<p>And then <code>Author</code>:</p>
<pre data-lang="typescript"><code>import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Author {
  @Field()
  name: string;
}</code></pre>
<p>With this in place, register the <code>ResultUnion</code> union using the <code>createUnionType</code> function exported from the <code>@nestjs/graphql</code> package:</p>
<pre data-lang="typescript"><code>export const ResultUnion = createUnionType({
  name: 'ResultUnion',
  types: () =&gt; [Author, Book] as const,
});</code></pre>
<blockquote>
<p><strong>Warning</strong> Add a const assertion (<code>as const</code>) to the array returned by the <code>types</code> property of the <code>createUnionType</code> function. Without it, TypeScript generates an incorrect declaration file at compile time, and using the union from another project fails with an error.</p>
</blockquote>
<p>Now you can reference <code>ResultUnion</code> in a query:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; [ResultUnion])
search(): Array&lt;typeof ResultUnion&gt; {
  return [new Author(), new Book()];
}</code></pre>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Author {
  name: String!
}

type Book {
  title: String!
}

union ResultUnion = Author | Book

type Query {
  search: [ResultUnion!]!
}</code></pre>
<p>The default <code>resolveType()</code> function generated by the library determines the type based on the value returned from the resolver method. This means that you must return class instances, not plain JavaScript object literals.</p>
<p>To provide a custom <code>resolveType()</code> function, pass the <code>resolveType</code> property in the options object of the <code>createUnionType()</code> function:</p>
<pre data-lang="typescript"><code>export const ResultUnion = createUnionType({
  name: 'ResultUnion',
  types: () =&gt; [Author, Book] as const,
  resolveType(value) {
    if (value.name) {
      return Author;
    }
    if (value.title) {
      return Book;
    }
    return null;
  },
});</code></pre>
<h2 id="schema-first">Schema first</h2>
<p>To define a union in the schema first approach, create a GraphQL union with SDL:</p>
<pre data-lang="graphql"><code>type Author {
  name: String!
}

type Book {
  title: String!
}

union ResultUnion = Author | Book</code></pre>
<p>Then, you can use the typings generation feature (as shown in the <a href="#/graphql/quick-start">GraphQL quick start</a> chapter) to generate the corresponding TypeScript definitions:</p>
<pre data-lang="typescript"><code>export class Author {
  name: string;
}

export class Book {
  title: string;
}

export type ResultUnion = Author | Book;</code></pre>
<p>Unions require an extra <code>__resolveType</code> field in the resolver map to determine which type the union resolves to. Create a <code>ResultUnionResolver</code> class and define the <code>__resolveType</code> method, which returns the name of the concrete type. Remember to register <code>ResultUnionResolver</code> as a provider in a module.</p>
<pre data-lang="typescript"><code>@Resolver('ResultUnion')
export class ResultUnionResolver {
  @ResolveField()
  __resolveType(value) {
    if (value.name) {
      return 'Author';
    }
    if (value.title) {
      return 'Book';
    }
    return null;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators are exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<h2 id="enums">Enums</h2>
<p>Enumeration types are a special kind of scalar restricted to a particular set of allowed values (see <a href="https://graphql.org/learn/schema/#enumeration-types">enumeration types</a> in the GraphQL documentation). They allow you to:</p>
<ul>
<li>validate that any arguments of this type are one of the allowed values</li>
<li>communicate through the type system that a field will always be one of a finite set of values</li>
</ul>
<h2 id="code-first-1">Code first</h2>
<p>In the code first approach, you define a GraphQL enum type by creating a TypeScript enum:</p>
<pre data-lang="typescript"><code>export enum AllowedColor {
  RED,
  GREEN,
  BLUE,
}</code></pre>
<p>With this in place, register the <code>AllowedColor</code> enum using the <code>registerEnumType</code> function exported from the <code>@nestjs/graphql</code> package:</p>
<pre data-lang="typescript"><code>registerEnumType(AllowedColor, {
  name: 'AllowedColor',
});</code></pre>
<p>Now you can reference <code>AllowedColor</code> in your types:</p>
<pre data-lang="typescript"><code>@Field(type =&gt; AllowedColor)
favoriteColor: AllowedColor;</code></pre>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>enum AllowedColor {
  RED
  GREEN
  BLUE
}</code></pre>
<p>To provide a description for the enum, pass the <code>description</code> property to the <code>registerEnumType()</code> function:</p>
<pre data-lang="typescript"><code>registerEnumType(AllowedColor, {
  name: 'AllowedColor',
  description: 'The supported colors.',
});</code></pre>
<p>To provide descriptions for the enum values, or to mark a value as deprecated, pass the <code>valuesMap</code> property:</p>
<pre data-lang="typescript"><code>registerEnumType(AllowedColor, {
  name: 'AllowedColor',
  description: 'The supported colors.',
  valuesMap: {
    RED: {
      description: 'The default color.',
    },
    BLUE: {
      deprecationReason: 'Too blue.',
    },
  },
});</code></pre>
<p>This generates the following GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>"""
The supported colors.
"""
enum AllowedColor {
  """
  The default color.
  """
  RED
  GREEN
  BLUE @deprecated(reason: "Too blue.")
}</code></pre>
<h2 id="schema-first-1">Schema first</h2>
<p>To define an enum in the schema first approach, create a GraphQL enum with SDL:</p>
<pre data-lang="graphql"><code>enum AllowedColor {
  RED
  GREEN
  BLUE
}</code></pre>
<p>Then you can use the typings generation feature (as shown in the <a href="#/graphql/quick-start">GraphQL quick start</a> chapter) to generate the corresponding TypeScript definitions:</p>
<pre data-lang="typescript"><code>export enum AllowedColor {
  RED = "RED",
  GREEN = "GREEN",
  BLUE = "BLUE"
}</code></pre>
<p>Sometimes a backend uses a different internal value for an enum than the one exposed in the public API. In this example, the API contains <code>RED</code>, but resolvers use <code>#f00</code> instead (see <a href="https://www.apollographql.com/docs/apollo-server/schema/scalars-enums/#internal-values">internal values</a> in the Apollo documentation). To accomplish this, declare a resolver object for the <code>AllowedColor</code> enum:</p>
<pre data-lang="typescript"><code>export const allowedColorResolver: Partial&lt;Record&lt;keyof typeof AllowedColor, any&gt;&gt; = {
  RED: '#f00',
};</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators are exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>Then pass this resolver object in the <code>resolvers</code> property of the <code>GraphQLModule#forRoot()</code> method:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  resolvers: {
    AllowedColor: allowedColorResolver,
  },
});</code></pre>
`
})
