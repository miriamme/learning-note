registerDocument("/graphql/quick-start", {
  ko: `<h2 id="harnessing-the-power-of-typescript--graphql">TypeScript &amp; GraphQL의 힘을 활용</h2>
<p><a href="https://graphql.org/">GraphQL</a>은 API와 기존 데이터로 쿼리를 수행하기위한 실행 시간의 쿼리 언어입니다. 그것은 REST APIs로 일반적으로 발견 된 많은 문제를 해결합니다. 배경을 위해, GraphQL와 REST의이 비교를 참조하십시오. <a href="https://www.typescriptlang.org/">TypeScript</a>와 결합된 GraphQL은 쿼리와 엔드투엔드 타이핑을 위한 더 나은 타입의 안전성을 제공합니다. <a href="https://www.apollographql.com/blog/graphql-vs-rest">↗ comparison of GraphQL and REST</a></p>
<p>GraphQL의 기본 이해를 가정하고 내장 <code>@nestjs/graphql</code> 모듈과 작업에 초점을 맞추고 있습니다. <code>GraphQLModule</code>는 <a href="https://www.apollographql.com/">Apollo</a> Server(<code>@nestjs/apollo</code> 드라이버) 또는 <a href="https://github.com/mercurius-js/mercurius">Mercurius</a>(<code>@nestjs/mercurius</code> 드라이버)를 사용할 수 있습니다. Nest는 패키지 모두에 대한 공식 통합을 제공합니다 (아래 제 3 자 통합 참조). <a href="#/graphql/quick-start#third-party-integrations">↗ third-party integrations</a></p>
<p>또한 자신의 드라이버를 구축 할 수 있습니다 (사용자 정의 드라이버 만들기 참조). <a href="#/graphql/other-features#creating-a-custom-driver">↗ Creating a custom driver</a></p>
<blockquote>
<p>인증, 일괄 배열 된 필드, 원 필드 승인 및 구독과 함께 단계별로 완료 GraphQL API 단계를 구축하려면 Node.js에서 GraphQL의 API를 빌드하십시오. <a href="#/tutorials/graphql-api">↗ Build a GraphQL API in Node.js</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p>필요한 패키지를 설치하여 시작:</p>
<pre data-lang="bash"><code># For Express and Apollo (default)
$ npm i @nestjs/graphql @nestjs/apollo @apollo/server @as-integrations/express5 graphql

# For Fastify and Apollo
# npm i @nestjs/graphql @nestjs/apollo @apollo/server @as-integrations/fastify graphql

# For Fastify and Mercurius
# npm i @nestjs/graphql @nestjs/mercurius graphql mercurius</code></pre>
<blockquote>
<p>경고 <code>@nestjs/apollo</code> v14는 <strong>Apollo Server v5</strong> (<code>@apollo/server</code> 패키지)를 요구합니다. 이전 Apollo Server 버전에서 업그레이드하면 Apollo Server 마이그레이션 가이드를 참조하십시오. <a href="https://www.apollographql.com/docs/apollo-server/migration/">↗ Apollo Server migration guide</a></p>
</blockquote>
<h2 id="overview">개요</h2>
<p>Nest는 GraphQL 애플리케이션을 구축하는 두 가지 방법을 제공합니다 : 코드 먼저 스키마 먼저. 당신을 가장 적합한 한 것을 선택하십시오. 이 그래프QL 섹션의 대부분의 장은 두 부분으로 나뉩니다. 코드에 대한 하나 먼저 접근법과 스키마에 대한 하나.</p>
<p>코드에서 첫 번째 접근, 당신은 해당 GraphQL 스키마를 생성하기 위해 데코레이터와 TypeScript 클래스를 사용합니다. 이 접근은 TypeScript에서 독점적으로 작동하고 언어 구문 사이에 전환을 방지하는 것을 선호하는 경우 적합합니다.</p>
<p>schema에서 첫 번째 접근법, 진실의 소스는 GraphQL SDL (Schema 정의 언어) 파일의 집합입니다. SDL은 플랫폼간에 스키마 파일을 공유하는 언어 학습 방법입니다. Nest는 GraphQL 스키마에서 TypeScript 정의(클래스 또는 인터페이스)를 생성하므로 중복 보일러 플레이트 코드를 작성할 필요가 없습니다.</p>
<h2 id="getting-started-with-graphql--typescript">GraphQL &amp; TypeScript로 시작된 Getting</h2>
<blockquote>
<p>다음 챕터는 <code>@nestjs/apollo</code> 패키지를 사용합니다. 대신 Mercurius를 사용하려면 <a href="#/graphql/quick-start#mercurius-integration">Mercurius 통합</a>을 참조하십시오.</p>
</blockquote>
<p>패키지가 설치되면 <code>GraphQLModule</code>을 가져와 <code>forRoot()</code> 정적 방식으로 구성합니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>Mercurius 통합을 위해 <strong>Hint</strong>는, 대신 <code>MercuriusDriver</code>와 <code>MercuriusDriverConfig</code>를 이용합니다. 둘 다 <code>@nestjs/mercurius</code> 포장에서 내보내기됩니다.</p>
</blockquote>
<p><code>forRoot()</code> 방법은 아래 드라이버 인스턴스로 전달되는 옵션 객체를 가지고 (A <a href="https://www.apollographql.com/docs/apollo-server/api/apollo-server">Apollo</a> and <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/api/options.md#plugin-options">Mercurius</a>의 사용 가능한 설정을 참조). 예를 들어, GraphQL IDE를 비활성화하려면 다음 옵션을 통과하십시오.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      graphiql: false,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>graphql-playground</code> IDE는 <code>@nestjs/graphql</code> v14에서 제거되었습니다. <code>playground</code> 옵션은 GraphiQL의 deprecated boolean alias로만 유지됩니다. <code>playground: false</code>는 랜딩 페이지와 <code>playground: true</code>를 비활성화하여 GraphiQ L을 활성화합니다. 새로운 코드에서 <code>graphiql</code>를 사용합니다.</p>
</blockquote>
<p>Apollo 드라이버를 사용하면 <code>ApolloServer</code> 생성기에 이러한 옵션이 전달됩니다.</p>
<h2 id="accessing-the-request-and-response-objects">요청 및 응답 객체에 액세스</h2>
<p><code>context</code> 옵션은 각 요청에 대한 GraphQL 실행 <code>context</code>을 구축하는 공장입니다. 당신의 해결자에게 아래의 요청 및 응답 객체를 노출시키는 데 사용 :</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  context: ({ req, res }) =&gt; ({ req, res }),
}),</code></pre>
<p><code>@Context()</code> 데코레이터와의 결실에서 그(것)들을 읽을 수 있습니다:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; String)
userAgent(@Context('req') req: Request): string {
  return req.headers['user-agent'] ?? '';
}</code></pre>
<blockquote>
<p>GraphQL 컨텍스트에서 실행되는 <strong>Hint</strong> Guards, interceptors 및 다른 증강자는 <code>GqlExecutionContext.create(context).getContext()</code> (다른 기능을 참조)를 통해 동일한 객체에 도달 할 수 있습니다. <a href="#/graphql/other-features">↗ 그 밖의 기능</a></p>
</blockquote>
<h2 id="graphql-ide">GraphQL IDE</h2>
<p><a href="https://github.com/graphql/graphiql">GraphiQL</a>는 기본 그래픽, 대화형, 인-browser GraphQL IDE입니다. GraphQL 서버 자체와 같은 URL에 제공되므로 기본 GraphQL 서버를 구성하고 액세스 할 수 있습니다. 이제 시도하려면 코드를 먼저 샘플 애플리케이션을 설치하고 빌드하십시오. 이 코드 샘플과 함께 다음을하면 GraphiQL은 Resolvers 챕터에서 단계를 완료하면 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/23-graphql-code-first">↗ code first sample application</a> <a href="#/graphql/resolvers">↗ Resolvers chapter</a></p>
<p>애플리케이션을 실행하고 브라우저를 열고 <code>http://localhost:3000/graphql</code>로 이동하십시오 (host 및 포트는 구성에 따라 다를 수 있습니다). 아래 표시된 GraphiQL을 볼 수 있습니다.</p>
<figure>
<img alt="" loading="lazy" src="assets/playground.png"/>
</figure>
<blockquote>
<p><code>@nestjs/mercurius</code> 통합은 <a href="https://github.com/graphql/graphiql">GraphiQL</a>을 사용하며,</p>
</blockquote>
<h3 id="enabling-and-disabling-graphiql">Enabling 및 GraphiQL을 비활성화</h3>
<p><code>@nestjs/graphql</code> v14로 GraphiQL은 GraphQL IDE 만 내장되어 있습니다. 이전 <code>graphql-playground</code>가 제거되었습니다. Apollo 드라이버를 사용하면 <code>NODE_ENV</code>가 <code>production</code>가 아닌 때마다 GraphiQL이 자동으로 활성화됩니다. 개발에서, 그것은 어떤 구성없이 작동합니다; <code>production</code>에서, 착륙 페이지는 기본적으로 비활성화됩니다.</p>
<p>그것을 명시적으로 제어하려면 <code>graphiql</code> 옵션을 사용하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: true, // force it on, including in production
}),</code></pre>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: false, // disable the landing page entirely
}),</code></pre>
<blockquote>
<p>경고 <code>playground</code> 옵션은 여전히 존재하지만 <code>graphiql</code>의 탈선 boolean 별명으로만 존재합니다. 둘 다 설정되면 <code>graphiql</code>가 우선합니다. <code>graphiql: false</code> 및 <code>playground: true</code>에서 <code>playground: false</code>을 <code>graphiql: true</code>로 마이그레이션하십시오.</p>
</blockquote>
<h3 id="configuring-graphiql">GraphiQL 구성 설명.</h3>
<p>GraphiQL을 활성화하고 동시에 구성하려면 boolean 대신 객체를 전달하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: {
    url: '/graphql',
    headers: {
      authorization: 'Bearer &lt;token&gt;',
    },
    shouldPersistHeaders: true,
    isHeadersEditorEnabled: true,
    inputValueDeprecation: false,
  },
}),</code></pre>
<p>사용 가능한 옵션은:</p>
<table>
<tr>
<td><code>url</code></td>
<td>IDE는 작업이 종료됩니다. 드라이버의 <code>path</code> 옵션에 기본값을 설정하면 IDE가 다른 URL을 하나보다 정렬해야 합니다.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Headers는 개발 중에 모든 요청, 예를 들어, 사전 설정된 <code>authorization</code> 헤더에 적용됩니다. 헤더 편집기가 활성화되면 사용자는 동일한 헤더를 설정하면 사용자의 값은 우선순위가 걸립니다.</td>
</tr>
<tr>
<td><code>shouldPersistHeaders</code></td>
<td>헤더 편집기의 내용이 브라우저 저장에 대해 지속되는지 여부. 기본값: <code>true</code>.</td>
</tr>
<tr>
<td><code>isHeadersEditorEnabled</code></td>
<td>헤더 편집기가 편집기 도구 안쪽에 표시됩니다. <code>false</code>로 설정하여 편집 헤더에서 사용자를 방지합니다. 기본값: <code>true</code>.</td>
</tr>
<tr>
<td><code>inputValueDeprecation</code></td>
<td><code>true</code>이면, schema 문서에는 deprecated 입력 필드와 인수 값이 포함되어 있으며, introspection은 그(것)들을 반환합니다. 기본값: <code>false</code>.</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> GraphiQL은 기본 외부 생산에 의해 활성화되기 때문에, 일반적인 설정은 <code>graphiql: false</code>을 공공적으로 도달 할 수없는 비 프로덕션 환경에만 설정하는 것입니다.</p>
</blockquote>
<h3 id="subscriptions-in-the-ide">IDE에서 구독</h3>
<p><a href="#/graphql/subscriptions">subscriptions</a>를 사용하는 경우 <code>graphql-ws</code>을 사용하십시오. <code>subscriptions-transport-ws</code>의 지원이 제거되었습니다. <code>subscriptions</code> 키로 더 이상 허용되지 않으며 패키지는 더 이상 의존하지 않습니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': true,
  },
}),</code></pre>
<p>GraphiQL은 서버에 대한 구독 작업을 직접 실행할 수 있습니다.</p>
<h2 id="code-first">코드가 먼저</h2>
<p>코드에서 첫 번째 접근, 당신은 해당 GraphQL 스키마를 생성하기 위해 데코레이터와 TypeScript 클래스를 사용합니다.</p>
<p>코드를 사용하기 위해 먼저 접근 방식을 사용하여 <code>autoSchemaFile</code> 속성을 옵션 객체에 추가하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
}),</code></pre>
<p><code>autoSchemaFile</code> 속성 값은 자동으로 생성 된 스키마가 기록 된 경로입니다. 대안으로, schema는 기억에 날아갈 수 있습니다. 이렇게하려면 <code>autoSchemaFile</code> 속성을 <code>true</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
}),</code></pre>
<p>기본적으로 생성 된 스키마의 유형은 포함 된 모듈에서 정의 된 순서로 나타납니다. 스키마 lexicographically를 정렬하려면 <code>sortSchema</code> 속성을 <code>true</code>로 설정합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
  sortSchema: true,
}),</code></pre>
<h2 id="example">예제</h2>
<p>완전히 작동 코드 첫 번째 샘플은 NestJS 저장소에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/23-graphql-code-first">↗ code first sample</a></p>
<h2 id="schema-first">Schema를 먼저</h2>
<p>스키마를 처음 사용하는 것은 옵션 객체에 <code>typePaths</code> 속성을 추가하여 시작합니다. <code>typePaths</code> 속성은 <code>GraphQLModule</code>를 알려줍니다. GraphQL SDL 스키마 정의 파일을 작성할 것입니다. 이 파일은 메모리에 결합되어 몇 가지 파일로 스키마를 분할하고 해결사 옆에 보관할 수 있습니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],
}),</code></pre>
<p>당신은 일반적으로 GraphQL SDL 유형에 대응하는 TypeScript <code>definitions</code> (클래스 및 인터페이스)가 필요합니다. 손으로 작성하면 적색하고 멸종하며 진실의 단일 소스없이 잎합니다. 모든 변화는 TypeScript <code>definitions</code>를 업데이트하는 SDL 힘으로 변경됩니다. 이 주소를 입력하려면 <code>@nestjs/graphql</code> 패키지는 초기 구문 트리 (<a href="https://en.wikipedia.org/wiki/Abstract_syntax_tree">AST</a>)에서 TypeScript <code>definitions</code>를 자동으로 생성합니다. 이 기능을 활성화하려면 <code>GraphQLModule</code> 구성시 <code>definitions</code> 속성을 추가하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],
  definitions: {
    path: join(process.cwd(), 'src/graphql.ts'),
  },
}),</code></pre>
<p><code>definitions</code> 객체의 <code>path</code> 속성은 생성 된 TypeScript 출력을 저장할 위치를 지정합니다. 기본적으로 모든 생성된 TypeScript 타입은 인터페이스입니다. 대신 클래스를 생성하려면 <code>outputAs</code> 속성을 <code>'class'</code>로 설정합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],
  definitions: {
    path: join(process.cwd(), 'src/graphql.ts'),
    outputAs: 'class',
  },
}),</code></pre>
<p>이 접근법은 TypeScript 정의를 각번씩 생성한다. 또는, 당신은 수요에 그들을 생성 스크립트를 작성할 수 있습니다. 예를 들어, 다음 <code>generate-typings.ts</code> 스크립트를 생성합니다.</p>
<pre data-lang="typescript"><code>import { GraphQLDefinitionsFactory } from '@nestjs/graphql';
import { join } from 'node:path';

const definitionsFactory = new GraphQLDefinitionsFactory();
definitionsFactory.generate({
  typePaths: ['./src/**/*.graphql'],
  path: join(process.cwd(), 'src/graphql.ts'),
  outputAs: 'class',
});</code></pre>
<p>이제 이 스크립트를 실행할 수 있습니다.</p>
<pre data-lang="bash"><code>$ ts-node generate-typings</code></pre>
<blockquote>
<p><strong>Hint</strong>는 스크립트를 미리 컴파일할 수 있습니다 (예: <code>tsc</code>)와 <code>node</code>를 사용하여 실행할 수 있습니다.</p>
</blockquote>
<p>스크립트의 <code>watch</code> 모드를 활성화하려면 (<code>.graphql</code> 파일 변경 시 입력을 재생), <code>watch</code> 옵션을 <code>generate()</code> 방법로 전달합니다.</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  typePaths: ['./src/**/*.graphql'],
  path: join(process.cwd(), 'src/graphql.ts'),
  outputAs: 'class',
  watch: true,
});</code></pre>
<p>모든 객체 유형에 대한 추가 <code>__typename</code> 필드를 생성하려면 <code>emitTypenameField</code> 옵션을 활성화하십시오.</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  // ...
  emitTypenameField: true,
});</code></pre>
<p>해결사 (queries, mutations, subscriptions)를 인수없이 일반 필드로 생성하려면 <code>skipResolverArgs</code> 옵션을 활성화하십시오.</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  // ...
  skipResolverArgs: true,
});</code></pre>
<p>정규형Script enum 대신 TypeScript 조합 유형으로 enums를 생성하려면 <code>enumsAsTypes</code> 옵션을 <code>true</code>로 설정하십시오.</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  // ...
  enumsAsTypes: true,
});</code></pre>
<h2 id="apollo-sandbox">Apollo Sandbox</h2>
<p>GraphiQL 대신 <a href="https://www.apollographql.com/blog/announcement/platform/apollo-sandbox-an-open-graphql-ide-for-local-development/">Apollo Sandbox</a>를 로컬 개발용 GraphQL IDE로 사용하려면 다음 구성을 사용하십시오.</p>
<pre data-lang="typescript"><code>import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      graphiql: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="example-1">예제</h2>
<p>완전히 작동 schema 첫번째 표본은 NestJS 저장소에서 유효합니다. <a href="https://github.com/nestjs/nest/tree/master/sample/12-graphql-schema-first">↗ schema first sample</a></p>
<h2 id="accessing-generated-schema">생성 된 스키마에 액세스하는 설명.</h2>
<p>일부 상황에서 생성 된 스키마 객체에 대한 참조를 원할 수 있습니다. 예를 들어, 최종 테스트에서 <code>graphql</code> 패키지를 직접 사용하여 쿼리를 실행할 수 있습니다. HTTP 청취자없이.</p>
<p>생성 된 스키마에 액세스 할 수 있습니다 (코드는 먼저 또는 스키마 첫 번째 접근 방식) <code>GraphQLSchemaHost</code> 클래스를 사용하여:</p>
<pre data-lang="typescript"><code>const { schema } = app.get(GraphQLSchemaHost);</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>GraphQLSchemaHost#schema</code> getter를 호출해야 애플리케이션이 초기화 된 후 (<code>onModuleInit</code> Hook이 <code>app.listen()</code> 또는 <code>app.init()</code> 방법 중 하나에 의해 트리거되었습니다).</p>
</blockquote>
<h2 id="async-configuration">비동기 설정</h2>
<p>모듈 옵션을 정적으로 전달해야 할 때 statically 대신 <code>forRootAsync()</code> 방법을 사용합니다. 가장 역동적인 모듈과 마찬가지로 Nest는 동기화 구성을 위한 여러 기법을 제공합니다.</p>
<p>1개의 기술은 공장 기능을 이용하기 위한 것입니다:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  useFactory: () =&gt; ({
    typePaths: ['./**/*.graphql'],
  }),
}),</code></pre>
<p>다른 공장 프로바이더 같이, 공장 기능은 async이고 <code>inject</code>를 통해서 <code>inject</code> 의존도 할 수 있습니다. <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ factory providers</a></p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    typePaths: configService.get&lt;string[]&gt;('GRAPHQL_TYPE_PATHS'),
  }),
  inject: [ConfigService],
}),</code></pre>
<p>또는, 당신은 아래에 표시된 것과 같이 공장 대신에 종류를 사용하여 <code>GraphQLModule</code>를 구성할 수 있습니다:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  useClass: GqlConfigService,
}),</code></pre>
<p><code>GraphQLModule</code> 내부의 <code>GqlConfigService</code>를 즉시 구현하고 옵션 객체를 만들 수 있도록 사용합니다. <code>GqlConfigService</code>는 아래에서 보이는 것과 같이 <code>GqlOptionsFactory</code> 인터페이스를 구현해야 합니다. <code>GraphQLModule</code>는 공급된 종류의 즉석 객체에 <code>createGqlOptions()</code> 메소드를 호출합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class GqlConfigService implements GqlOptionsFactory {
  createGqlOptions(): ApolloDriverConfig {
    return {
      typePaths: ['./**/*.graphql'],
    };
  }
}</code></pre>
<p><code>GraphQLModule</code> 내부의 개인 복사를 만드는 대신 기존 옵션 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  imports: [ConfigModule],
  useExisting: ConfigService,
}),</code></pre>
<h2 id="mercurius-integration">Mercurius 통합</h2>
<p>Apollo 대신, <a href="#/http/performance#fastify-adapter">Fastify</a> 사용자는 <code>@nestjs/mercurius</code> 드라이버를 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { MercuriusDriver, MercuriusDriverConfig } from '@nestjs/mercurius';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
      driver: MercuriusDriver,
      graphiql: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>애플리케이션이 실행되면 브라우저를 열고 <a href="https://github.com/graphql/graphiql">GraphiQL IDE</a>를 볼 <code>http://localhost:3000/graphiql</code>로 이동하십시오.</p>
</blockquote>
<p><code>forRoot()</code> 방법은 아래 드라이버 인스턴스로 전달되는 옵션 객체를 가지고 있습니다. 사용 가능한 설정에 대한 Mercurius 플러그인 옵션을 참조하십시오. <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/api/options.md#plugin-options">↗ Mercurius plugin options</a></p>
<blockquote>
<p>경고 Apollo Server와 달리 Mercurius는 CSRF 예방을 기본적으로 활성화하지 않으며 <code>FastifyAdapter</code>는 <code>application/x-www-form-urlencoded</code> 본체를 파기하므로 다른 사이트에 일반 HTML 양식을 사용하여 사용자의 쿠키와 함께 뮤테이션을 보낼 수 있습니다. 쿠키를 가진 GraphQL 요청을 인증하면 Nest의 <a href="#/security/csrf">CSRF 보호</a> 기능을 활성화하거나 Mercurius <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/security/csrf-prevention.md">csrfPrevention</a> 옵션을 설정합니다.</p>
</blockquote>
<h2 id="multiple-endpoints">여러 엔드포인트</h2>
<p><code>@nestjs/graphql</code> 모듈은 한 번에 여러 엔드포인트를 제공 할 수 있으며, 어떤 모듈이 엔드포인트에 포함되는 것을 결정합니다. 기본적으로 <code>GraphQLModule</code>는 전체 애플리케이션을 통해 해결자를 검색합니다. 이 스캔을 모듈의 하위 설정으로 제한하려면 <code>include</code> 속성을 사용하십시오.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  include: [CatsModule],
}),</code></pre>
<p>코드에서 첫 번째 접근법, <code>include</code> 옵션은 모듈이 해결자를 위해 스캔 한 것을 결정합니다. <code>@ObjectType()</code>, <code>@InputType()</code>, <code>@InterfaceType()</code>, <code>@ArgsType()</code>, <code>registerEnumType()</code> / <code>createUnionType()</code>을 통해 장식된 유형은 모든 생성 된 스키마에서 종료됩니다. 특정 모듈에 대한 유형 범위를 위해 <code>registerIn</code> 옵션을 사용하십시오.</p>
<pre data-lang="typescript"><code>@ObjectType({ registerIn: () =&gt; CatsModule })
export class Cat {
  @Field()
  name: string;
}</code></pre>
<p>스키마가 <code>include: [CatsModule]</code>로 제작되면 <code>CatsModule</code>에 할당된 유일한 유형은 그 부분이 되고 다른 모듈에 할당된 유형은 남을 수 있습니다. <code>registerIn</code>가 기본 동작을 유지하지 않고 모든 스키마에서 사용할 수 있습니다.</p>
<p><code>registerIn</code> 옵션은 <code>@InputType()</code>, <code>@InterfaceType()</code>, <code>@ArgsType()</code>, <code>registerEnumType()</code> 및 <code>createUnionType()</code>에서 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>@InputType({ registerIn: () =&gt; CatsModule })
export class CreateCatInput {
  @Field()
  name: string;
}

registerEnumType(CatBreed, {
  name: 'CatBreed',
  registerIn: () =&gt; CatsModule,
});

export const CatsUnion = createUnionType({
  name: 'CatsUnion',
  types: () =&gt; [Lion, Tiger] as const,
  registerIn: () =&gt; CatsModule,
});</code></pre>
<blockquote>
<p><strong>Hint</strong> 당신은 단위 종류 자체 또는 공장 기능 돌려보낼 수 있습니다. 타입과 모듈 참조를 각각 다른 경우 공장 양식 (<code>() =&gt; CatsModule</code>)을 미리 작성하십시오. 이 단위 해상도를 끊고 원형 가져오기에 의한 오류를 피합니다.</p>
</blockquote>
<h2 id="third-party-integrations">제 3 자 통합</h2>
<ul>
<li><a href="https://github.com/dotansimha/graphql-yoga">GraphQL 요가</a></li>
</ul>
<h2 id="example-2">예제</h2>
<p>작업 Mercurius 샘플은 NestJS 저장소에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/33-graphql-mercurius">↗ Mercurius sample</a></p>
`,
  en: `<h2 id="harnessing-the-power-of-typescript--graphql">Harnessing the power of TypeScript &amp; GraphQL</h2>
<p><a href="https://graphql.org/">GraphQL</a> is a query language for APIs and a runtime for fulfilling those queries with your existing data. It solves many problems typically found with REST APIs. For background, see this <a href="https://www.apollographql.com/blog/graphql-vs-rest">comparison of GraphQL and REST</a>. Combined with <a href="https://www.typescriptlang.org/">TypeScript</a>, GraphQL gives you better type safety for your queries and end-to-end typing.</p>
<p>This chapter assumes a basic understanding of GraphQL and focuses on working with the built-in <code>@nestjs/graphql</code> module. The <code>GraphQLModule</code> can be configured to use <a href="https://www.apollographql.com/">Apollo</a> Server (with the <code>@nestjs/apollo</code> driver) or <a href="https://github.com/mercurius-js/mercurius">Mercurius</a> (with the <code>@nestjs/mercurius</code> driver). Nest provides official integrations for both packages (see also the <a href="#/graphql/quick-start#third-party-integrations">third-party integrations</a> below).</p>
<p>You can also build your own driver (see <a href="#/graphql/other-features#creating-a-custom-driver">Creating a custom driver</a>).</p>
<blockquote>
<p><strong>Hint</strong> To build a complete GraphQL API step by step, with authentication, batched nested fields, per-field authorization and subscriptions, follow <a href="#/tutorials/graphql-api">Build a GraphQL API in Node.js</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>Start by installing the required packages:</p>
<pre data-lang="bash"><code># For Express and Apollo (default)
$ npm i @nestjs/graphql @nestjs/apollo @apollo/server @as-integrations/express5 graphql

# For Fastify and Apollo
# npm i @nestjs/graphql @nestjs/apollo @apollo/server @as-integrations/fastify graphql

# For Fastify and Mercurius
# npm i @nestjs/graphql @nestjs/mercurius graphql mercurius</code></pre>
<blockquote>
<p><strong>Warning</strong> <code>@nestjs/apollo</code> v14 requires <strong>Apollo Server v5</strong> (the <code>@apollo/server</code> package). If you are upgrading from an older Apollo Server version, see the <a href="https://www.apollographql.com/docs/apollo-server/migration/">Apollo Server migration guide</a>.</p>
</blockquote>
<h2 id="overview">Overview</h2>
<p>Nest offers two ways of building GraphQL applications: <strong>code first</strong> and <strong>schema first</strong>. Choose the one that suits you best. Most chapters in this GraphQL section are divided into two parts: one for the <strong>code first</strong> approach and one for the <strong>schema first</strong> approach.</p>
<p>In the <strong>code first</strong> approach, you use decorators and TypeScript classes to generate the corresponding GraphQL schema. This approach suits you if you prefer to work exclusively in TypeScript and avoid switching between language syntaxes.</p>
<p>In the <strong>schema first</strong> approach, the source of truth is a set of GraphQL SDL (Schema Definition Language) files. SDL is a language-agnostic way to share schema files between platforms. Nest generates your TypeScript definitions (as classes or interfaces) from the GraphQL schemas, so you don't have to write redundant boilerplate code.</p>
<h2 id="getting-started-with-graphql--typescript">Getting started with GraphQL &amp; TypeScript</h2>
<blockquote>
<p><strong>Hint</strong> The following chapters use the <code>@nestjs/apollo</code> package. To use Mercurius instead, see <a href="#/graphql/quick-start#mercurius-integration">Mercurius integration</a>.</p>
</blockquote>
<p>Once the packages are installed, import the <code>GraphQLModule</code> and configure it with the <code>forRoot()</code> static method.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> For the Mercurius integration, use <code>MercuriusDriver</code> and <code>MercuriusDriverConfig</code> instead. Both are exported from the <code>@nestjs/mercurius</code> package.</p>
</blockquote>
<p>The <code>forRoot()</code> method takes an options object, which is passed through to the underlying driver instance (see the available settings for <a href="https://www.apollographql.com/docs/apollo-server/api/apollo-server">Apollo</a> and <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/api/options.md#plugin-options">Mercurius</a>). For example, to disable the GraphQL IDE, pass the following options:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      graphiql: false,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>graphql-playground</code> IDE was removed in <code>@nestjs/graphql</code> v14. The <code>playground</code> option remains only as a <strong>deprecated boolean alias for GraphiQL</strong>: <code>playground: false</code> disables the landing page and <code>playground: true</code> enables GraphiQL. Use <code>graphiql</code> in new code.</p>
</blockquote>
<p>With the Apollo driver, these options are forwarded to the <code>ApolloServer</code> constructor.</p>
<h2 id="accessing-the-request-and-response-objects">Accessing the request and response objects</h2>
<p>The <code>context</code> option is a factory that builds the GraphQL execution context for each request. Use it to expose the underlying request and response objects to your resolvers:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  context: ({ req, res }) =&gt; ({ req, res }),
}),</code></pre>
<p>You can then read them in a resolver with the <code>@Context()</code> decorator:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; String)
userAgent(@Context('req') req: Request): string {
  return req.headers['user-agent'] ?? '';
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Guards, interceptors, and other enhancers running in the GraphQL context can reach the same object via <code>GqlExecutionContext.create(context).getContext()</code> (see <a href="#/graphql/other-features">Other features</a>).</p>
</blockquote>
<h2 id="graphql-ide">GraphQL IDE</h2>
<p><a href="https://github.com/graphql/graphiql">GraphiQL</a> is the default graphical, interactive, in-browser GraphQL IDE. It is served on the same URL as the GraphQL server itself, so you need a basic GraphQL server configured and running to access it. To try it now, install and build the <a href="https://github.com/nestjs/nest/tree/master/sample/23-graphql-code-first">code first sample application</a>. If you're following along with these code samples, GraphiQL becomes available once you've completed the steps in the <a href="#/graphql/resolvers">Resolvers chapter</a>.</p>
<p>With your application running, open your browser and navigate to <code>http://localhost:3000/graphql</code> (host and port may vary depending on your configuration). You will see GraphiQL, as shown below.</p>
<figure>
<img alt="" loading="lazy" src="assets/playground.png"/>
</figure>
<blockquote>
<p><strong>Note</strong> The <code>@nestjs/mercurius</code> integration uses <a href="https://github.com/graphql/graphiql">GraphiQL</a> as well.</p>
</blockquote>
<h3 id="enabling-and-disabling-graphiql">Enabling and disabling GraphiQL</h3>
<p>As of <code>@nestjs/graphql</code> v14, GraphiQL is the only built-in GraphQL IDE; the older <code>graphql-playground</code> has been removed. With the Apollo driver, GraphiQL is enabled automatically whenever <code>NODE_ENV</code> is not <code>production</code>. In development, it works without any configuration; in production, the landing page is disabled by default.</p>
<p>To control it explicitly, use the <code>graphiql</code> option:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: true, // force it on, including in production
}),</code></pre>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: false, // disable the landing page entirely
}),</code></pre>
<blockquote>
<p><strong>Warning</strong> The <code>playground</code> option still exists, but only as a <strong>deprecated boolean alias</strong> for <code>graphiql</code>. If both are set, <code>graphiql</code> takes precedence. Migrate <code>playground: false</code> to <code>graphiql: false</code> and <code>playground: true</code> to <code>graphiql: true</code>.</p>
</blockquote>
<h3 id="configuring-graphiql">Configuring GraphiQL</h3>
<p>To enable GraphiQL and configure it at the same time, pass an object instead of a boolean:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  graphiql: {
    url: '/graphql',
    headers: {
      authorization: 'Bearer &lt;token&gt;',
    },
    shouldPersistHeaders: true,
    isHeadersEditorEnabled: true,
    inputValueDeprecation: false,
  },
}),</code></pre>
<p>The available options are:</p>
<table>
<tr>
<td><code>url</code></td>
<td>Endpoint the IDE sends operations to. Defaults to the driver's <code>path</code> option, so set it only when the IDE should target a different URL than the one it is served from.</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>Headers applied to every request, e.g., a preconfigured <code>authorization</code> header during development. If the headers editor is enabled and the user sets the same header, the user's value takes precedence.</td>
</tr>
<tr>
<td><code>shouldPersistHeaders</code></td>
<td>Whether the contents of the headers editor are persisted in browser storage. Default: <code>true</code>.</td>
</tr>
<tr>
<td><code>isHeadersEditorEnabled</code></td>
<td>Whether the headers editor is shown inside the editor tools. Set to <code>false</code> to prevent users from editing headers. Default: <code>true</code>.</td>
</tr>
<tr>
<td><code>inputValueDeprecation</code></td>
<td>If <code>true</code>, schema documentation includes deprecated input fields and argument values, and introspection returns them. Default: <code>false</code>.</td>
</tr>
</table>
<blockquote>
<p><strong>Hint</strong> Because GraphiQL is enabled by default outside production, a common setup is to leave the default in place and set <code>graphiql: false</code> only for publicly reachable non-production environments where the IDE should not be exposed.</p>
</blockquote>
<h3 id="subscriptions-in-the-ide">Subscriptions in the IDE</h3>
<p>If your application uses <a href="#/graphql/subscriptions">subscriptions</a>, use <code>graphql-ws</code>. Support for <code>subscriptions-transport-ws</code> has been <strong>removed</strong>: it is no longer accepted as a <code>subscriptions</code> key, and the package is no longer a dependency.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': true,
  },
}),</code></pre>
<p>GraphiQL can then execute subscription operations against your server directly.</p>
<h2 id="code-first">Code first</h2>
<p>In the <strong>code first</strong> approach, you use decorators and TypeScript classes to generate the corresponding GraphQL schema.</p>
<p>To use the code first approach, start by adding the <code>autoSchemaFile</code> property to the options object:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
}),</code></pre>
<p>The <code>autoSchemaFile</code> property value is the path where the automatically generated schema is written. Alternatively, the schema can be generated on the fly in memory. To do so, set the <code>autoSchemaFile</code> property to <code>true</code>:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: true,
}),</code></pre>
<p>By default, the types in the generated schema appear in the order they are defined in the included modules. To sort the schema lexicographically, set the <code>sortSchema</code> property to <code>true</code>:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
  sortSchema: true,
}),</code></pre>
<h2 id="example">Example</h2>
<p>A fully working <a href="https://github.com/nestjs/nest/tree/master/sample/23-graphql-code-first">code first sample</a> is available in the NestJS repository.</p>
<h2 id="schema-first">Schema first</h2>
<p>To use the schema first approach, start by adding a <code>typePaths</code> property to the options object. The <code>typePaths</code> property tells the <code>GraphQLModule</code> where to look for the GraphQL SDL schema definition files you'll write. These files are combined in memory, so you can split your schema into several files and keep them next to their resolvers.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],
}),</code></pre>
<p>You will typically also need TypeScript definitions (classes and interfaces) that correspond to the GraphQL SDL types. Writing them by hand is redundant and tedious, and it leaves you without a single source of truth: every change to the SDL forces you to update the TypeScript definitions as well. To address this, the <code>@nestjs/graphql</code> package can <strong>automatically generate</strong> TypeScript definitions from the abstract syntax tree (<a href="https://en.wikipedia.org/wiki/Abstract_syntax_tree">AST</a>). To enable this feature, add the <code>definitions</code> property when configuring the <code>GraphQLModule</code>.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],
  definitions: {
    path: join(process.cwd(), 'src/graphql.ts'),
  },
}),</code></pre>
<p>The <code>path</code> property of the <code>definitions</code> object specifies where to save the generated TypeScript output. By default, all generated TypeScript types are interfaces. To generate classes instead, set the <code>outputAs</code> property to <code>'class'</code>.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],
  definitions: {
    path: join(process.cwd(), 'src/graphql.ts'),
    outputAs: 'class',
  },
}),</code></pre>
<p>This approach generates the TypeScript definitions each time the application starts. Alternatively, you can write a script that generates them on demand. For example, create the following <code>generate-typings.ts</code> script:</p>
<pre data-lang="typescript"><code>import { GraphQLDefinitionsFactory } from '@nestjs/graphql';
import { join } from 'node:path';

const definitionsFactory = new GraphQLDefinitionsFactory();
definitionsFactory.generate({
  typePaths: ['./src/**/*.graphql'],
  path: join(process.cwd(), 'src/graphql.ts'),
  outputAs: 'class',
});</code></pre>
<p>Now you can run this script on demand:</p>
<pre data-lang="bash"><code>$ ts-node generate-typings</code></pre>
<blockquote>
<p><strong>Hint</strong> You can compile the script beforehand (e.g., with <code>tsc</code>) and use <code>node</code> to execute it.</p>
</blockquote>
<p>To enable watch mode for the script (regenerating the typings whenever a <code>.graphql</code> file changes), pass the <code>watch</code> option to the <code>generate()</code> method.</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  typePaths: ['./src/**/*.graphql'],
  path: join(process.cwd(), 'src/graphql.ts'),
  outputAs: 'class',
  watch: true,
});</code></pre>
<p>To generate an additional <code>__typename</code> field for every object type, enable the <code>emitTypenameField</code> option:</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  // ...
  emitTypenameField: true,
});</code></pre>
<p>To generate resolvers (queries, mutations, subscriptions) as plain fields without arguments, enable the <code>skipResolverArgs</code> option:</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  // ...
  skipResolverArgs: true,
});</code></pre>
<p>To generate enums as TypeScript union types instead of regular TypeScript enums, set the <code>enumsAsTypes</code> option to <code>true</code>:</p>
<pre data-lang="typescript"><code>definitionsFactory.generate({
  // ...
  enumsAsTypes: true,
});</code></pre>
<h2 id="apollo-sandbox">Apollo Sandbox</h2>
<p>To use <a href="https://www.apollographql.com/blog/announcement/platform/apollo-sandbox-an-open-graphql-ide-for-local-development/">Apollo Sandbox</a> instead of GraphiQL as a GraphQL IDE for local development, use the following configuration:</p>
<pre data-lang="typescript"><code>import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      graphiql: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="example-1">Example</h2>
<p>A fully working <a href="https://github.com/nestjs/nest/tree/master/sample/12-graphql-schema-first">schema first sample</a> is available in the NestJS repository.</p>
<h2 id="accessing-generated-schema">Accessing generated schema</h2>
<p>In some circumstances, you may want a reference to the generated schema object. For example, in end-to-end tests you can then run queries with the <code>graphql</code> package directly, without any HTTP listeners.</p>
<p>You can access the generated schema (in either the code first or schema first approach) using the <code>GraphQLSchemaHost</code> class:</p>
<pre data-lang="typescript"><code>const { schema } = app.get(GraphQLSchemaHost);</code></pre>
<blockquote>
<p><strong>Hint</strong> You must call the <code>GraphQLSchemaHost#schema</code> getter after the application has been initialized (after the <code>onModuleInit</code> hook has been triggered by either the <code>app.listen()</code> or <code>app.init()</code> method).</p>
</blockquote>
<h2 id="async-configuration">Async configuration</h2>
<p>When you need to pass module options asynchronously instead of statically, use the <code>forRootAsync()</code> method. As with most dynamic modules, Nest provides several techniques for async configuration.</p>
<p>One technique is to use a factory function:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  useFactory: () =&gt; ({
    typePaths: ['./**/*.graphql'],
  }),
}),</code></pre>
<p>Like other <a href="#/fundamentals/custom-providers#factory-providers-usefactory">factory providers</a>, the factory function can be async and can inject dependencies through <code>inject</code>.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    typePaths: configService.get&lt;string[]&gt;('GRAPHQL_TYPE_PATHS'),
  }),
  inject: [ConfigService],
}),</code></pre>
<p>Alternatively, you can configure the <code>GraphQLModule</code> using a class instead of a factory, as shown below:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  useClass: GqlConfigService,
}),</code></pre>
<p>The construction above instantiates <code>GqlConfigService</code> inside <code>GraphQLModule</code> and uses it to create the options object. <code>GqlConfigService</code> must implement the <code>GqlOptionsFactory</code> interface, as shown below. The <code>GraphQLModule</code> calls the <code>createGqlOptions()</code> method on the instantiated object of the supplied class.</p>
<pre data-lang="typescript"><code>@Injectable()
class GqlConfigService implements GqlOptionsFactory {
  createGqlOptions(): ApolloDriverConfig {
    return {
      typePaths: ['./**/*.graphql'],
    };
  }
}</code></pre>
<p>To reuse an existing options provider instead of creating a private copy inside the <code>GraphQLModule</code>, use the <code>useExisting</code> syntax.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  imports: [ConfigModule],
  useExisting: ConfigService,
}),</code></pre>
<h2 id="mercurius-integration">Mercurius integration</h2>
<p>Instead of Apollo, <a href="#/http/performance#fastify-adapter">Fastify</a> users can use the <code>@nestjs/mercurius</code> driver.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { MercuriusDriver, MercuriusDriverConfig } from '@nestjs/mercurius';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
      driver: MercuriusDriver,
      graphiql: true,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Once the application is running, open your browser and navigate to <code>http://localhost:3000/graphiql</code> to see the <a href="https://github.com/graphql/graphiql">GraphiQL IDE</a>.</p>
</blockquote>
<p>The <code>forRoot()</code> method takes an options object, which is passed through to the underlying driver instance. See the <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/api/options.md#plugin-options">Mercurius plugin options</a> for the available settings.</p>
<blockquote>
<p><strong>Warning</strong> Unlike Apollo Server, Mercurius doesn't enable CSRF prevention by default, and the <code>FastifyAdapter</code> parses <code>application/x-www-form-urlencoded</code> bodies, so a plain HTML form on another site can send a mutation with the user's cookies. If you authenticate GraphQL requests with cookies, enable Nest's <a href="#/security/csrf">CSRF protection</a> or set the Mercurius <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/security/csrf-prevention.md"><code>csrfPrevention</code></a> option.</p>
</blockquote>
<h2 id="multiple-endpoints">Multiple endpoints</h2>
<p>The <code>@nestjs/graphql</code> module can also serve multiple endpoints at once, and you decide which modules are included in which endpoint. By default, <code>GraphQLModule</code> searches for resolvers throughout the whole application. To limit this scan to a subset of modules, use the <code>include</code> property.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  include: [CatsModule],
}),</code></pre>
<p>In the <strong>code first</strong> approach, the <code>include</code> option only determines which modules are scanned for resolvers. Types decorated with <code>@ObjectType()</code>, <code>@InputType()</code>, <code>@InterfaceType()</code>, <code>@ArgsType()</code>, or registered through <code>registerEnumType()</code> / <code>createUnionType()</code> still end up in every generated schema. To scope a type to a specific module, use the <code>registerIn</code> option:</p>
<pre data-lang="typescript"><code>@ObjectType({ registerIn: () =&gt; CatsModule })
export class Cat {
  @Field()
  name: string;
}</code></pre>
<p>When a schema is built with <code>include: [CatsModule]</code>, only types assigned to <code>CatsModule</code> become part of it, and types assigned to other modules are left out. Types without <code>registerIn</code> keep the default behavior and are available in every schema that references them.</p>
<p>The <code>registerIn</code> option is available on <code>@InputType()</code>, <code>@InterfaceType()</code>, and <code>@ArgsType()</code>, as well as <code>registerEnumType()</code> and <code>createUnionType()</code>:</p>
<pre data-lang="typescript"><code>@InputType({ registerIn: () =&gt; CatsModule })
export class CreateCatInput {
  @Field()
  name: string;
}

registerEnumType(CatBreed, {
  name: 'CatBreed',
  registerIn: () =&gt; CatsModule,
});

export const CatsUnion = createUnionType({
  name: 'CatsUnion',
  types: () =&gt; [Lion, Tiger] as const,
  registerIn: () =&gt; CatsModule,
});</code></pre>
<blockquote>
<p><strong>Hint</strong> You can pass either the module class itself or a factory function returning it. Prefer the factory form (<code>() =&gt; CatsModule</code>) whenever the type and the module reference each other: it defers module resolution and avoids errors caused by circular imports.</p>
</blockquote>
<h2 id="third-party-integrations">Third-party integrations</h2>
<ul>
<li><a href="https://github.com/dotansimha/graphql-yoga">GraphQL Yoga</a></li>
</ul>
<h2 id="example-2">Example</h2>
<p>A working <a href="https://github.com/nestjs/nest/tree/master/sample/33-graphql-mercurius">Mercurius sample</a> is available in the NestJS repository.</p>
`
})
