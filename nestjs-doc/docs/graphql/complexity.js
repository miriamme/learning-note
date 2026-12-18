registerDocument("/graphql/complexity", {
  ko: `<blockquote>
<p>코드에 대한 첫 번째 접근법에만 적용됩니다.</p>
</blockquote>
<p>Query 복잡성은 복잡한 특정 필드가 무엇인지 정의하고 최대 복잡성을 가진 쿼리를 제한 할 수 있습니다. 이 아이디어는 각 분야의 복잡성을 숫자로 표현하는 것입니다. 일반적인 기본은 <code>1</code>의 복잡성을 부여하는 것입니다. 그래도 그래프QL 쿼리의 복잡성을 어떻게 복잡성 추정자로 계산할 수 있습니다. 복잡성 추정기는 필드의 복잡성을 계산하는 기능입니다. 규칙에 대한 모든 수를 추가 할 수 있으며, 다른 후 하나를 실행합니다. 숫자 값을 반환하는 첫 번째 estimator는 그 필드의 복잡성을 결정합니다.</p>
<p><code>@nestjs/graphql</code> 패키지는 그래프ql-query-complexity와 같은 도구와 통합되어 비용 분석에 기반한 솔루션을 제공합니다. 이 라이브러리를 사용하면, 실행할 수 있는 쿼리를 거부할 수 있습니다. <a href="https://github.com/slicknode/graphql-query-complexity">↗ graphql-query-complexity</a></p>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save graphql-query-complexity</code></pre>
<h2 id="getting-started">시작하기</h2>
<p>설치가 완료되면 <code>ComplexityPlugin</code> 클래스를 정의합니다.</p>
<pre data-lang="typescript"><code>import { GraphQLSchemaHost } from '@nestjs/graphql';
import { Plugin } from '@nestjs/apollo';
import {
  ApolloServerPlugin,
  BaseContext,
  GraphQLRequestListener,
} from '@apollo/server';
import { GraphQLError } from 'graphql';
import {
  fieldExtensionsEstimator,
  getComplexity,
  simpleEstimator,
} from 'graphql-query-complexity';

@Plugin()
export class ComplexityPlugin implements ApolloServerPlugin {
  constructor(private gqlSchemaHost: GraphQLSchemaHost) {}

  async requestDidStart(): Promise&lt;GraphQLRequestListener&lt;BaseContext&gt;&gt; {
    const maxComplexity = 20;
    const { schema } = this.gqlSchemaHost;

    return {
      async didResolveOperation({ request, document }) {
        const complexity = getComplexity({
          schema,
          operationName: request.operationName,
          query: document,
          variables: request.variables,
          estimators: [
            fieldExtensionsEstimator(),
            simpleEstimator({ defaultComplexity: 1 }),
          ],
        });
        if (complexity &gt; maxComplexity) {
          throw new GraphQLError(
            \`Query is too complex: \${complexity}. Maximum allowed complexity: \${maxComplexity}\`,
          );
        }
        console.log('Query Complexity:', complexity);
      },
    };
  }
}</code></pre>
<p>데모 목적으로 최대 허용된 복잡성은 <code>20</code>로 설정됩니다. 위의 예는 두 개의 estimators, <code>fieldExtensionsEstimator</code> 및 <code>simpleEstimator</code>를 사용합니다.</p>
<ul>
<li><code>fieldExtensionsEstimator</code>: 스키마의 각 필드에 정의된 복잡한 값을 추출합니다. (필드 <code>extensions</code>)</li>
<li><code>simpleEstimator</code>: 각 필드에 고정 된 복잡성을 반환 ( 정의 된 복잡성없이 필드에 대한 낙하로 사용)</li>
</ul>
<blockquote>
<p><strong>Hint</strong> 모듈의 <code>providers</code> 배열에 이 클래스를 추가하는 것을 기억하십시오.</p>
</blockquote>
<h2 id="field-level-complexity">Field-level 복잡성</h2>
<p>이 플러그인을 사용하면 <code>@Field()</code> 데코레이터로 전달된 옵션 객체의 복잡성을 지정하여 필드의 복잡성을 정의할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Field({ complexity: 3 })
title: string;</code></pre>
<p>또는, estimator 함수를 정의할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Field({ complexity: (options: ComplexityEstimatorArgs) =&gt; ... })
title: string;</code></pre>
<h2 id="querymutation-level-complexity">Query/Mutation-level 복잡성</h2>
<p><code>@Query()</code> 및 <code>@Mutation()</code> 데코레이터는 또한 옵션 객체의 <code>complexity</code> 속성을 받아들입니다.</p>
<pre data-lang="typescript"><code>@Query(() =&gt; [Item], {
  complexity: (options: ComplexityEstimatorArgs) =&gt;
    options.args.count * options.childComplexity,
})
items(@Args('count') count: number) {
  return this.itemsService.getItems({ count });
}</code></pre>
`,
  en: `<blockquote>
<p><strong>Warning</strong> This chapter applies only to the code first approach.</p>
</blockquote>
<p>Query complexity lets you define how complex certain fields are, and restrict queries with a <strong>maximum complexity</strong>. The idea is to express the complexity of each field as a number. A common default is to give each field a complexity of <code>1</code>. You can also customize how the complexity of a GraphQL query is calculated with complexity estimators. A complexity estimator is a function that calculates the complexity of a field. You can add any number of estimators to the rule, and they run one after another. The first estimator that returns a numeric value determines the complexity of that field.</p>
<p>The <code>@nestjs/graphql</code> package integrates with tools like <a href="https://github.com/slicknode/graphql-query-complexity">graphql-query-complexity</a>, which provides a solution based on cost analysis. With this library, you can reject queries that are too costly to execute.</p>
<h2 id="installation">Installation</h2>
<p>To begin, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm install --save graphql-query-complexity</code></pre>
<h2 id="getting-started">Getting started</h2>
<p>Once the installation is complete, define the <code>ComplexityPlugin</code> class:</p>
<pre data-lang="typescript"><code>import { GraphQLSchemaHost } from '@nestjs/graphql';
import { Plugin } from '@nestjs/apollo';
import {
  ApolloServerPlugin,
  BaseContext,
  GraphQLRequestListener,
} from '@apollo/server';
import { GraphQLError } from 'graphql';
import {
  fieldExtensionsEstimator,
  getComplexity,
  simpleEstimator,
} from 'graphql-query-complexity';

@Plugin()
export class ComplexityPlugin implements ApolloServerPlugin {
  constructor(private gqlSchemaHost: GraphQLSchemaHost) {}

  async requestDidStart(): Promise&lt;GraphQLRequestListener&lt;BaseContext&gt;&gt; {
    const maxComplexity = 20;
    const { schema } = this.gqlSchemaHost;

    return {
      async didResolveOperation({ request, document }) {
        const complexity = getComplexity({
          schema,
          operationName: request.operationName,
          query: document,
          variables: request.variables,
          estimators: [
            fieldExtensionsEstimator(),
            simpleEstimator({ defaultComplexity: 1 }),
          ],
        });
        if (complexity &gt; maxComplexity) {
          throw new GraphQLError(
            \`Query is too complex: \${complexity}. Maximum allowed complexity: \${maxComplexity}\`,
          );
        }
        console.log('Query Complexity:', complexity);
      },
    };
  }
}</code></pre>
<p>For demonstration purposes, the maximum allowed complexity is set to <code>20</code>. The example above uses two estimators, <code>fieldExtensionsEstimator</code> and <code>simpleEstimator</code>:</p>
<ul>
<li><code>fieldExtensionsEstimator</code>: extracts the complexity value defined for each field of your schema (through the field's <code>extensions</code>)</li>
<li><code>simpleEstimator</code>: returns a fixed complexity for each field (used as the fallback for fields without a defined complexity)</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Remember to add this class to the <code>providers</code> array of a module.</p>
</blockquote>
<h2 id="field-level-complexity">Field-level complexity</h2>
<p>With this plugin in place, you can define the complexity of any field by specifying the <code>complexity</code> property in the options object passed to the <code>@Field()</code> decorator:</p>
<pre data-lang="typescript"><code>@Field({ complexity: 3 })
title: string;</code></pre>
<p>Alternatively, you can define an estimator function:</p>
<pre data-lang="typescript"><code>@Field({ complexity: (options: ComplexityEstimatorArgs) =&gt; ... })
title: string;</code></pre>
<h2 id="querymutation-level-complexity">Query/Mutation-level complexity</h2>
<p>The <code>@Query()</code> and <code>@Mutation()</code> decorators also accept a <code>complexity</code> property in their options object:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; [Item], {
  complexity: (options: ComplexityEstimatorArgs) =&gt;
    options.args.count * options.childComplexity,
})
items(@Args('count') count: number) {
  return this.itemsService.getItems({ count });
}</code></pre>
`
})
