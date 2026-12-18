registerDocument("/graphql/directives", {
  ko: `<p><a href="https://graphql.org/learn/queries/#directives">지시어</a>는 필드나 파편 포함에 첨부되며, 서버의 욕망(GraphQL 문서의 지시 참조)을 어떤 방식으로 쿼리의 실행에 영향을 미칠 수 있습니다. GraphQL 사양은 여러 가지 기본 지침을 제공합니다.</p>
<ul>
<li><code>@include(if: Boolean)</code>: 인수가 <code>true</code>인 경우에만 이 필드를 포함</li>
<li><code>@skip(if: Boolean)</code>을 설명합니다. 이 필드를 인수가 <code>true</code>인 경우 건너뛰십시오.</li>
<li><code>@deprecated(reason: String)</code>: 메시지를 가진 deprecated로 필드를 표시하십시오</li>
</ul>
<p>지시어는 <code>@</code> 문자로 예언된 식별자이며, 선택적으로 이름을 따서 따옴표로 나타낸다. GraphQL 쿼리 및 스키마 언어의 거의 모든 요소가 나타나는 것이 특징입니다.</p>
<h2 id="custom-directives">사용자 지정 지침</h2>
<p>Apollo 또는 Mercurius가 지시를 충족할 때 어떻게 발생했는지 정의하려면 변압기 기능을 만듭니다. 이 기능은 스키마 (필드 정의, 유형 정의 등)의 위치를 통해 이데테에 <code>mapSchema</code> 기능을 사용하고 해당 변환을 적용합니다.</p>
<pre data-lang="typescript"><code>import { getDirective, MapperKind, mapSchema } from '@graphql-tools/utils';
import { defaultFieldResolver, GraphQLSchema } from 'graphql';

export function upperDirectiveTransformer(
  schema: GraphQLSchema,
  directiveName: string,
) {
  return mapSchema(schema, {
    [MapperKind.OBJECT_FIELD]: (fieldConfig) =&gt; {
      const upperDirective = getDirective(
        schema,
        fieldConfig,
        directiveName,
      )?.[0];

      if (upperDirective) {
        const { resolve = defaultFieldResolver } = fieldConfig;

        // Replace the original resolver with a function that *first* calls
        // the original resolver, then converts its result to upper case
        fieldConfig.resolve = async function (source, args, context, info) {
          const result = await resolve(source, args, context, info);
          if (typeof result === 'string') {
            return result.toUpperCase();
          }
          return result;
        };
        return fieldConfig;
      }
    },
  });
}</code></pre>
<p>Next, <code>GraphQLModule#forRoot()</code> 메소드에서 GraphDirectiveTransformer 함수를 적용합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  // ...
  transformSchema: (schema) =&gt; upperDirectiveTransformer(schema, 'upper'),
});</code></pre>
<p>등록되면 <code>@upper</code> 지시어는 schema에서 사용할 수 있습니다. 지시사항이 사용중인 접근법에 따라 달라집니다. (첫 번째 또는 스키마를 먼저 불러오기).</p>
<h2 id="code-first">코드가 먼저</h2>
<p>코드에서 첫 번째 접근법은 <code>@Directive()</code> 데코레이터를 사용하여 지시를 적용하십시오.</p>
<pre data-lang="typescript"><code>@Directive('@upper')
@Field()
title: string;</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>@Directive()</code> 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>직접 필드, 필드 해설, 입력 및 객체 유형, 쿼리, mutations 및 구독에 적용 할 수 있습니다. 다음 예제는 쿼리 핸들러 수준에서 지시어를 적용합니다.</p>
<pre data-lang="typescript"><code>@Directive('@deprecated(reason: "This query will be removed in the next version")')
@Query(() =&gt; Author, { name: 'author' })
async getAuthor(@Args({ name: 'id', type: () =&gt; Int }) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<blockquote>
<p><code>@Directive()</code> 데코레이터를 통해 적용되는 경고 지침은 생성 된 스키마 정의 파일에 반영되지 않습니다.</p>
</blockquote>
<p>마지막으로, <code>GraphQLModule</code> 구성의 지시를 선언합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  // ...,
  transformSchema: schema =&gt; upperDirectiveTransformer(schema, 'upper'),
  buildSchemaOptions: {
    directives: [
      new GraphQLDirective({
        name: 'upper',
        locations: [DirectiveLocation.FIELD_DEFINITION],
      }),
    ],
  },
}),</code></pre>
<blockquote>
<p><code>GraphQLDirective</code>과 <code>DirectiveLocation</code> 둘 다 <strong>Hint</strong>는 <code>graphql</code> 포장에서 내보내기됩니다.</p>
</blockquote>
<h2 id="schema-first">Schema를 먼저</h2>
<p>schema에서 첫 번째 접근법은 SDL에서 직접 지침을 적용합니다.</p>
<pre data-lang="graphql"><code>directive @upper on FIELD_DEFINITION

type Post {
  id: Int!
  title: String! @upper
  votes: Int
}</code></pre>
`,
  en: `<p>A directive can be attached to a field or fragment inclusion, and can affect execution of the query in any way the server desires (see <a href="https://graphql.org/learn/queries/#directives">directives</a> in the GraphQL documentation). The GraphQL specification provides several default directives:</p>
<ul>
<li><code>@include(if: Boolean)</code>: include this field in the result only if the argument is <code>true</code></li>
<li><code>@skip(if: Boolean)</code>: skip this field if the argument is <code>true</code></li>
<li><code>@deprecated(reason: String)</code>: mark the field as deprecated, with a message</li>
</ul>
<p>A directive is an identifier preceded by an <code>@</code> character, optionally followed by a list of named arguments. Directives can appear after almost any element in the GraphQL query and schema languages.</p>
<h2 id="custom-directives">Custom directives</h2>
<p>To define what happens when Apollo or Mercurius encounters your directive, create a transformer function. This function uses the <code>mapSchema</code> function to iterate through locations in your schema (field definitions, type definitions, etc.) and apply the corresponding transformations.</p>
<pre data-lang="typescript"><code>import { getDirective, MapperKind, mapSchema } from '@graphql-tools/utils';
import { defaultFieldResolver, GraphQLSchema } from 'graphql';

export function upperDirectiveTransformer(
  schema: GraphQLSchema,
  directiveName: string,
) {
  return mapSchema(schema, {
    [MapperKind.OBJECT_FIELD]: (fieldConfig) =&gt; {
      const upperDirective = getDirective(
        schema,
        fieldConfig,
        directiveName,
      )?.[0];

      if (upperDirective) {
        const { resolve = defaultFieldResolver } = fieldConfig;

        // Replace the original resolver with a function that *first* calls
        // the original resolver, then converts its result to upper case
        fieldConfig.resolve = async function (source, args, context, info) {
          const result = await resolve(source, args, context, info);
          if (typeof result === 'string') {
            return result.toUpperCase();
          }
          return result;
        };
        return fieldConfig;
      }
    },
  });
}</code></pre>
<p>Next, apply the <code>upperDirectiveTransformer</code> function in the <code>GraphQLModule#forRoot()</code> method using the <code>transformSchema</code> option:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  // ...
  transformSchema: (schema) =&gt; upperDirectiveTransformer(schema, 'upper'),
});</code></pre>
<p>Once registered, the <code>@upper</code> directive can be used in your schema. How you apply the directive depends on the approach you use (code first or schema first).</p>
<h2 id="code-first">Code first</h2>
<p>In the code first approach, use the <code>@Directive()</code> decorator to apply the directive:</p>
<pre data-lang="typescript"><code>@Directive('@upper')
@Field()
title: string;</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>@Directive()</code> decorator is exported from the <code>@nestjs/graphql</code> package.</p>
</blockquote>
<p>Directives can be applied to fields, field resolvers, input and object types, as well as queries, mutations, and subscriptions. The following example applies a directive at the query handler level:</p>
<pre data-lang="typescript"><code>@Directive('@deprecated(reason: "This query will be removed in the next version")')
@Query(() =&gt; Author, { name: 'author' })
async getAuthor(@Args({ name: 'id', type: () =&gt; Int }) id: number) {
  return this.authorsService.findOneById(id);
}</code></pre>
<blockquote>
<p><strong>Warning</strong> Directives applied through the <code>@Directive()</code> decorator are not reflected in the generated schema definition file.</p>
</blockquote>
<p>Lastly, declare the directives in the <code>GraphQLModule</code> configuration:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  // ...,
  transformSchema: schema =&gt; upperDirectiveTransformer(schema, 'upper'),
  buildSchemaOptions: {
    directives: [
      new GraphQLDirective({
        name: 'upper',
        locations: [DirectiveLocation.FIELD_DEFINITION],
      }),
    ],
  },
}),</code></pre>
<blockquote>
<p><strong>Hint</strong> Both <code>GraphQLDirective</code> and <code>DirectiveLocation</code> are exported from the <code>graphql</code> package.</p>
</blockquote>
<h2 id="schema-first">Schema first</h2>
<p>In the schema first approach, apply directives directly in SDL:</p>
<pre data-lang="graphql"><code>directive @upper on FIELD_DEFINITION

type Post {
  id: Int!
  title: String! @upper
  votes: Int
}</code></pre>
`
})
