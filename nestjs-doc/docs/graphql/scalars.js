registerDocument("/graphql/scalars", {
  ko: `<p>GraphQL 객체 유형에는 이름과 필드가 있지만 일부 시점에서 해당 필드는 구체적인 데이터로 해결해야 합니다. Scalar 유형은 데이터가 제공된다. 그들은 쿼리의 잎을 나타냅니다 (GraphQL 문서의 scalar 유형 참조). GraphQL은 다음과 같은 내장 사기 유형이 포함되어 있습니다 : <code>Int</code>, <code>Float</code>, <code>String</code>, <code>Boolean</code> 및 <code>ID</code>. 이러한 외에도 사용자 정의 원자 데이터 유형 (예 : <code>Date</code>)을 지원할 필요가 있습니다. <a href="https://graphql.org/learn/schema/#scalar-types">↗ scalar types</a></p>
<h2 id="code-first">코드가 먼저</h2>
<p>코드는 첫 번째 접근은 5 개의 사기로 배송되며, 기존 GraphQL 유형의 별칭이 세 가지는 다음과 같습니다.</p>
<ul>
<li><code>ID</code> (<code>GraphQLID</code>)의 별명 : 고유 식별자, 종종 객체를 재채화하거나 캐시의 키로 사용됩니다.</li>
<li><code>Int</code> (<code>GraphQLInt</code>) 별칭: 서명된 32 비트 정수</li>
<li><code>Float</code> (<code>GraphQLFloat</code>) 별칭 : 서명 된 이중 정밀도 부동점 값</li>
<li><code>GraphQLISODateTime</code>: UTC의 날짜 시간 문자열 (<code>Date</code> 유형을 나타내는 기본으로 사용)</li>
<li><code>GraphQLTimestamp</code>: 유닉스 epoch의 시작부터 밀리 초의 수로 날짜와 시간을 나타내는 서명 된 정수</li>
</ul>
<p>기본적으로 <code>GraphQLISODateTime</code> (예를 들어, <code>2019-12-03T09:54:33Z</code>)는 <code>Date</code> 유형을 나타냅니다. <code>GraphQLTimestamp</code>를 대신 사용하려면 <code>buildSchemaOptions</code> 객체의 <code>dateScalarMode</code> 속성을 <code>'timestamp'</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  buildSchemaOptions: {
    dateScalarMode: 'timestamp',
  }
}),</code></pre>
<p>마찬가지로 <code>GraphQLFloat</code>은 <code>number</code> 타입의 기본으로 나타냅니다. <code>GraphQLInt</code>를 대신 사용하려면 <code>numberScalarMode</code> 객체의 <code>buildSchemaOptions</code> 속성을 <code>'integer'</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  buildSchemaOptions: {
    numberScalarMode: 'integer',
  }
}),</code></pre>
<p>사용자 정의 사기를 만들 수 있습니다.</p>
<h2 id="override-a-default-scalar">기본 사기를 무시합니다.</h2>
<p><code>Date</code> 사기그릇의 사용자 정의 구현을 만들기 위해, 새로운 클래스를 만듭니다:</p>
<pre data-lang="typescript"><code>import { Scalar, CustomScalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('Date', () =&gt; Date)
export class DateScalar implements CustomScalar&lt;number, Date&gt; {
  description = 'Date custom scalar type';

  parseValue(value: unknown): Date {
    return new Date(value as number); // value from the client
  }

  serialize(value: unknown): number {
    return (value as Date).getTime(); // value sent to the client
  }

  parseLiteral(ast: ValueNode): Date | null {
    if (ast.kind === Kind.INT) {
      return new Date(parseInt(ast.value, 10));
    }
    return null;
  }
}</code></pre>
<p>이 곳에서는 <code>DateScalar</code>을 프로바이더로 등록하십시오.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [DateScalar],
})
export class CommonModule {}</code></pre>
<p>이제 클래스에서 <code>Date</code> 유형을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Field()
creationDate: Date;</code></pre>
<h2 id="import-a-custom-scalar">사용자 정의 사기를 가져옵니다.</h2>
<p>사용자 정의 사기를 사용하려면, 그것을 가져와서 해결자로 등록하십시오. 데모 목적으로 <code>graphql-type-json</code> 패키지를 사용할 수 있습니다. <code>JSON</code> GraphQL 사기 유형 정의.</p>
<p>패키지를 설치하여 시작:</p>
<pre data-lang="bash"><code>$ npm i --save graphql-type-json</code></pre>
<p>패키지가 설치되면 <code>forRoot()</code> 방법에 사용자 정의 된 수정자를 전달합니다.</p>
<pre data-lang="typescript"><code>import GraphQLJSON from 'graphql-type-json';

@Module({
  imports: [
    GraphQLModule.forRoot({
      resolvers: { JSON: GraphQLJSON },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이제 클래스에서 <code>JSON</code> 유형을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Field(() =&gt; GraphQLJSON)
info: JSON;</code></pre>
<p>준비된 사기의 스위트를 위해, <a href="https://www.npmjs.com/package/graphql-scalars">graphql-scalars</a> 패키지를 참조하십시오.</p>
<h2 id="create-a-custom-scalar">사용자 정의 사기를 만듭니다.</h2>
<p>사용자 정의 사기를 정의하려면 새로운 <code>GraphQLScalarType</code> 인스턴스를 만듭니다. 다음 예는 사용자 정의 <code>UUID</code> 사기를 만듭니다.</p>
<pre data-lang="typescript"><code>import { GraphQLScalarType, Kind } from 'graphql';

const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validate(uuid: unknown): string | never {
  if (typeof uuid !== 'string' || !regex.test(uuid)) {
    throw new Error('invalid uuid');
  }
  return uuid;
}

export const CustomUuidScalar = new GraphQLScalarType({
  name: 'UUID',
  description: 'A simple UUID parser',
  serialize: (value) =&gt; validate(value),
  parseValue: (value) =&gt; validate(value),
  parseLiteral: (ast) =&gt;
    validate(ast.kind === Kind.STRING ? ast.value : undefined),
});</code></pre>
<p>그런 다음 <code>forRoot()</code> 방법에 사용자 정의 된 결의자를 전달하십시오.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    GraphQLModule.forRoot({
      resolvers: { UUID: CustomUuidScalar },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이제 클래스에서 <code>UUID</code> 유형을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Field(() =&gt; CustomUuidScalar)
uuid: string;</code></pre>
<h2 id="schema-first">Schema를 먼저</h2>
<p>사용자 정의 사기를 정의하기 위해 (GraphQL 도구 문서에서 사용자 정의 사기를 참조), 유형 정의 및 전용 해결자를 만들. 공식 문서에서 <code>graphql-type-json</code> 패키지를 사용할 수 있습니다. <code>JSON</code> GraphQL 사기 유형 정의. <a href="https://www.apollographql.com/docs/graphql-tools/scalars.html">↗ custom scalars</a></p>
<p>패키지를 설치하여 시작:</p>
<pre data-lang="bash"><code>$ npm i --save graphql-type-json</code></pre>
<p>패키지가 설치되면 <code>forRoot()</code> 방법에 사용자 정의 된 수정자를 전달합니다.</p>
<pre data-lang="typescript"><code>import GraphQLJSON from 'graphql-type-json';

@Module({
  imports: [
    GraphQLModule.forRoot({
      typePaths: ['./**/*.graphql'],
      resolvers: { JSON: GraphQLJSON },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>이제 우리는 우리의 유형 정의에 <code>JSON</code> 사기를 사용할 수 있습니다 :</p>
<pre data-lang="graphql"><code>scalar JSON

type Foo {
  field: JSON
}</code></pre>
<p>scalar 유형을 정의하는 또 다른 방법은 클래스를 만들 것입니다. 당신이 당신의 schema에 <code>Date</code> 유형을 추가하려는 공급 :</p>
<pre data-lang="typescript"><code>import { Scalar, CustomScalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('Date')
export class DateScalar implements CustomScalar&lt;number, Date&gt; {
  description = 'Date custom scalar type';

  parseValue(value: unknown): Date {
    return new Date(value as number); // value from the client
  }

  serialize(value: unknown): number {
    return (value as Date).getTime(); // value sent to the client
  }

  parseLiteral(ast: ValueNode): Date | null {
    if (ast.kind === Kind.INT) {
      return new Date(parseInt(ast.value, 10));
    }
    return null;
  }
}</code></pre>
<p>이 곳에서는 <code>DateScalar</code>을 프로바이더로 등록하십시오.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [DateScalar],
})
export class CommonModule {}</code></pre>
<p>이제는 <code>Date</code> 사기를 입력 정의에 사용할 수 있습니다.</p>
<pre data-lang="graphql"><code>scalar Date</code></pre>
<p>기본적으로, 모든 사용자 정의 사기에 대한 생성 된 TypeScript 정의는 <code>any</code>이며, 이는 type-safe가 아닙니다. Nest가 유형 생성 방법을 지정할 때 사용자 정의 사기를 태핑하는 방법을 구성할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { GraphQLDefinitionsFactory } from '@nestjs/graphql';
import { join } from 'node:path';

const definitionsFactory = new GraphQLDefinitionsFactory();

definitionsFactory.generate({
  typePaths: ['./src/**/*.graphql'],
  path: join(process.cwd(), 'src/graphql.ts'),
  outputAs: 'class',
  defaultScalarType: 'unknown',
  customScalarTypeMapping: {
    DateTime: 'Date',
    BigNumber: '_BigNumber',
  },
  additionalHeader: "import _BigNumber from 'bignumber.js'",
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Alternatively, 당신은 예를 들면, <code>DateTime: Date</code>를 위한 유형 참고를, 사용할 수 있습니다. 이 경우 <code>GraphQLDefinitionsFactory</code>는 TypeScript 정의를 생성하기 위해 지정된 유형 (<code>Date.name</code>)의 <code>name</code> 속성을 사용합니다. 사용자 정의 (비 내장) 유형에 대해, 당신은 또한 가져오기 문 추가해야 합니다.</p>
</blockquote>
<p>이제 다음 GraphQL 사용자 정의 사기 유형이 주어졌습니다.</p>
<pre data-lang="graphql"><code>scalar DateTime
scalar BigNumber
scalar Payload</code></pre>
<p>Nest는 <code>src/graphql.ts</code>의 TypeScript 정의를 생성합니다.</p>
<pre data-lang="typescript"><code>import _BigNumber from 'bignumber.js';

export type DateTime = Date;
export type BigNumber = _BigNumber;
export type Payload = unknown;</code></pre>
<p>여기에서 <code>customScalarTypeMapping</code> 속성은 TypeScript 유형에 각각 맞춤 사기를 매핑합니다. addHeader 속성은 이 유형 정의가 요구된 모든 가져오기을 추가합니다. 마지막으로, <code>defaultScalarType</code>을 <code>'unknown'</code>으로 설정하면 <code>customScalarTypeMapping</code>에서 알 수 없는 사용자 정의 사기를 지정할 수 없습니다. TypeScript는 추가 유형의 안전에 대한 버전 3.0부터 권장됩니다. <a href="https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-0.html#new-unknown-top-type">↗ TypeScript recommends</a></p>
<blockquote>
<p><strong>Hint</strong> 예제는 <code>bignumber.js</code>에서 <code>_BigNumber</code>을 alias에서 가져다 원형 유형 참조를 방지합니다. <a href="https://github.com/Microsoft/TypeScript/issues/12525#issuecomment-263166239">↗ circular type references</a></p>
</blockquote>
`,
  en: `<p>A GraphQL object type has a name and fields, but at some point those fields have to resolve to some concrete data. Scalar types provide that data: they represent the leaves of the query (see <a href="https://graphql.org/learn/schema/#scalar-types">scalar types</a> in the GraphQL documentation). GraphQL includes the following built-in scalar types: <code>Int</code>, <code>Float</code>, <code>String</code>, <code>Boolean</code>, and <code>ID</code>. In addition to these, you may need to support custom atomic data types (e.g., <code>Date</code>).</p>
<h2 id="code-first">Code first</h2>
<p>The code first approach ships with five scalars, three of which are aliases for the existing GraphQL types:</p>
<ul>
<li><code>ID</code> (alias for <code>GraphQLID</code>): a unique identifier, often used to refetch an object or as the key for a cache</li>
<li><code>Int</code> (alias for <code>GraphQLInt</code>): a signed 32-bit integer</li>
<li><code>Float</code> (alias for <code>GraphQLFloat</code>): a signed double-precision floating-point value</li>
<li><code>GraphQLISODateTime</code>: a date-time string in UTC (used by default to represent the <code>Date</code> type)</li>
<li><code>GraphQLTimestamp</code>: a signed integer that represents a date and time as the number of milliseconds since the start of the Unix epoch</li>
</ul>
<p>By default, <code>GraphQLISODateTime</code> (e.g., <code>2019-12-03T09:54:33Z</code>) represents the <code>Date</code> type. To use <code>GraphQLTimestamp</code> instead, set the <code>dateScalarMode</code> property of the <code>buildSchemaOptions</code> object to <code>'timestamp'</code>:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  buildSchemaOptions: {
    dateScalarMode: 'timestamp',
  }
}),</code></pre>
<p>Likewise, <code>GraphQLFloat</code> represents the <code>number</code> type by default. To use <code>GraphQLInt</code> instead, set the <code>numberScalarMode</code> property of the <code>buildSchemaOptions</code> object to <code>'integer'</code>:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  buildSchemaOptions: {
    numberScalarMode: 'integer',
  }
}),</code></pre>
<p>You can also create custom scalars.</p>
<h2 id="override-a-default-scalar">Override a default scalar</h2>
<p>To create a custom implementation of the <code>Date</code> scalar, create a new class:</p>
<pre data-lang="typescript"><code>import { Scalar, CustomScalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('Date', () =&gt; Date)
export class DateScalar implements CustomScalar&lt;number, Date&gt; {
  description = 'Date custom scalar type';

  parseValue(value: unknown): Date {
    return new Date(value as number); // value from the client
  }

  serialize(value: unknown): number {
    return (value as Date).getTime(); // value sent to the client
  }

  parseLiteral(ast: ValueNode): Date | null {
    if (ast.kind === Kind.INT) {
      return new Date(parseInt(ast.value, 10));
    }
    return null;
  }
}</code></pre>
<p>With this in place, register <code>DateScalar</code> as a provider:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [DateScalar],
})
export class CommonModule {}</code></pre>
<p>Now you can use the <code>Date</code> type in your classes:</p>
<pre data-lang="typescript"><code>@Field()
creationDate: Date;</code></pre>
<h2 id="import-a-custom-scalar">Import a custom scalar</h2>
<p>To use a custom scalar, import it and register it as a resolver. For demonstration purposes, we'll use the <code>graphql-type-json</code> package, which defines a <code>JSON</code> GraphQL scalar type.</p>
<p>Start by installing the package:</p>
<pre data-lang="bash"><code>$ npm i --save graphql-type-json</code></pre>
<p>Once the package is installed, pass a custom resolver to the <code>forRoot()</code> method:</p>
<pre data-lang="typescript"><code>import GraphQLJSON from 'graphql-type-json';

@Module({
  imports: [
    GraphQLModule.forRoot({
      resolvers: { JSON: GraphQLJSON },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Now you can use the <code>JSON</code> type in your classes:</p>
<pre data-lang="typescript"><code>@Field(() =&gt; GraphQLJSON)
info: JSON;</code></pre>
<p>For a suite of ready-made scalars, see the <a href="https://www.npmjs.com/package/graphql-scalars">graphql-scalars</a> package.</p>
<h2 id="create-a-custom-scalar">Create a custom scalar</h2>
<p>To define a custom scalar, create a new <code>GraphQLScalarType</code> instance. The following example creates a custom <code>UUID</code> scalar:</p>
<pre data-lang="typescript"><code>import { GraphQLScalarType, Kind } from 'graphql';

const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validate(uuid: unknown): string | never {
  if (typeof uuid !== 'string' || !regex.test(uuid)) {
    throw new Error('invalid uuid');
  }
  return uuid;
}

export const CustomUuidScalar = new GraphQLScalarType({
  name: 'UUID',
  description: 'A simple UUID parser',
  serialize: (value) =&gt; validate(value),
  parseValue: (value) =&gt; validate(value),
  parseLiteral: (ast) =&gt;
    validate(ast.kind === Kind.STRING ? ast.value : undefined),
});</code></pre>
<p>Then pass a custom resolver to the <code>forRoot()</code> method:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    GraphQLModule.forRoot({
      resolvers: { UUID: CustomUuidScalar },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Now you can use the <code>UUID</code> type in your classes:</p>
<pre data-lang="typescript"><code>@Field(() =&gt; CustomUuidScalar)
uuid: string;</code></pre>
<h2 id="schema-first">Schema first</h2>
<p>To define a custom scalar (see <a href="https://www.apollographql.com/docs/graphql-tools/scalars.html">custom scalars</a> in the GraphQL Tools documentation), create a type definition and a dedicated resolver. As in the official documentation, we'll use the <code>graphql-type-json</code> package, which defines a <code>JSON</code> GraphQL scalar type.</p>
<p>Start by installing the package:</p>
<pre data-lang="bash"><code>$ npm i --save graphql-type-json</code></pre>
<p>Once the package is installed, pass a custom resolver to the <code>forRoot()</code> method:</p>
<pre data-lang="typescript"><code>import GraphQLJSON from 'graphql-type-json';

@Module({
  imports: [
    GraphQLModule.forRoot({
      typePaths: ['./**/*.graphql'],
      resolvers: { JSON: GraphQLJSON },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Now we can use the <code>JSON</code> scalar in our type definitions:</p>
<pre data-lang="graphql"><code>scalar JSON

type Foo {
  field: JSON
}</code></pre>
<p>Another way to define a scalar type is to create a class. Suppose you want to add a <code>Date</code> type to your schema:</p>
<pre data-lang="typescript"><code>import { Scalar, CustomScalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

@Scalar('Date')
export class DateScalar implements CustomScalar&lt;number, Date&gt; {
  description = 'Date custom scalar type';

  parseValue(value: unknown): Date {
    return new Date(value as number); // value from the client
  }

  serialize(value: unknown): number {
    return (value as Date).getTime(); // value sent to the client
  }

  parseLiteral(ast: ValueNode): Date | null {
    if (ast.kind === Kind.INT) {
      return new Date(parseInt(ast.value, 10));
    }
    return null;
  }
}</code></pre>
<p>With this in place, register <code>DateScalar</code> as a provider:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [DateScalar],
})
export class CommonModule {}</code></pre>
<p>Now you can use the <code>Date</code> scalar in your type definitions:</p>
<pre data-lang="graphql"><code>scalar Date</code></pre>
<p>By default, the generated TypeScript definition for every custom scalar is <code>any</code>, which isn't type-safe. You can configure how Nest generates typings for your custom scalars when you specify how to generate types:</p>
<pre data-lang="typescript"><code>import { GraphQLDefinitionsFactory } from '@nestjs/graphql';
import { join } from 'node:path';

const definitionsFactory = new GraphQLDefinitionsFactory();

definitionsFactory.generate({
  typePaths: ['./src/**/*.graphql'],
  path: join(process.cwd(), 'src/graphql.ts'),
  outputAs: 'class',
  defaultScalarType: 'unknown',
  customScalarTypeMapping: {
    DateTime: 'Date',
    BigNumber: '_BigNumber',
  },
  additionalHeader: "import _BigNumber from 'bignumber.js'",
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Alternatively, you can use a type reference, for example, <code>DateTime: Date</code>. In this case, <code>GraphQLDefinitionsFactory</code> uses the <code>name</code> property of the specified type (<code>Date.name</code>) to generate the TypeScript definitions. For custom (non-built-in) types, you must also add an import statement.</p>
</blockquote>
<p>Now, given the following GraphQL custom scalar types:</p>
<pre data-lang="graphql"><code>scalar DateTime
scalar BigNumber
scalar Payload</code></pre>
<p>Nest generates the following TypeScript definitions in <code>src/graphql.ts</code>:</p>
<pre data-lang="typescript"><code>import _BigNumber from 'bignumber.js';

export type DateTime = Date;
export type BigNumber = _BigNumber;
export type Payload = unknown;</code></pre>
<p>Here, the <code>customScalarTypeMapping</code> property maps each custom scalar to the TypeScript type to declare for it. The <code>additionalHeader</code> property adds any imports these type definitions require. Lastly, setting <code>defaultScalarType</code> to <code>'unknown'</code> aliases any custom scalar not listed in <code>customScalarTypeMapping</code> to <code>unknown</code> instead of <code>any</code>, which <a href="https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-0.html#new-unknown-top-type">TypeScript recommends</a> since version 3.0 for added type safety.</p>
<blockquote>
<p><strong>Hint</strong> The example imports <code>_BigNumber</code> from <code>bignumber.js</code> under an alias to avoid <a href="https://github.com/Microsoft/TypeScript/issues/12525#issuecomment-263166239">circular type references</a>.</p>
</blockquote>
`
})
