registerDocument("/graphql/plugins", {
  ko: `<p>Plugins는 특정 이벤트에 대한 응답에서 사용자 정의 작업을 수행하여 Apollo Server의 핵심 기능을 확장 할 수 있습니다. 이 이벤트는 GraphQL 요청 수명주기의 개별 단계와 Apollo Server 자체의 시작에 해당합니다 ( Apollo 문서에서 <a href="https://www.apollographql.com/docs/apollo-server/integrations/plugins/">플러그인</a> 참조). 예를 들어, 기본 로깅 플러그인은 Apollo Server로 전송된 각 요청의 GraphQL 쿼리 문자열을 로그 할 수 있습니다.</p>
<h2 id="custom-plugins">사용자 정의 플러그인</h2>
<p>플러그인을 만들기 위해 <code>@Plugin()</code> 꾸러미로 분류 된 클래스를 선언하고 <code>@nestjs/apollo</code> 패키지에서 내보내기했습니다. 더 나은 코드 autocompletion를 위해, 또한 <code>@apollo/server</code> 포장에서 <code>ApolloServerPlugin</code> 공용영역을 실행하십시오.</p>
<pre data-lang="typescript"><code>import { ApolloServerPlugin, GraphQLRequestListener } from '@apollo/server';
import { Plugin } from '@nestjs/apollo';

@Plugin()
export class LoggingPlugin implements ApolloServerPlugin {
  async requestDidStart(): Promise&lt;GraphQLRequestListener&lt;any&gt;&gt; {
    console.log('Request started');
    return {
      async willSendResponse() {
        console.log('Will send response');
      },
    };
  }
}</code></pre>
<p>이 곳에서는 <code>LoggingPlugin</code>을 프로바이더로 등록하십시오.</p>
<pre data-lang="typescript"><code>@Module({
  providers: [LoggingPlugin],
})
export class CommonModule {}</code></pre>
<p>Nest는 플러그인을 자동으로 즉시 구현하고 Apollo Server에 적용합니다.</p>
<h2 id="using-external-plugins">외부 플러그인을 사용하여</h2>
<p>Apollo Server는 박스에서 여러 <code>plugins</code>을 제공합니다. 기존 플러그인을 사용하려면 <code>plugins</code> 배열에 가져 오기 및 추가하십시오.</p>
<pre data-lang="typescript"><code>import { ApolloServerPluginCacheControl } from '@apollo/server/plugin/cacheControl';

GraphQLModule.forRoot({
  // ...
  plugins: [ApolloServerPluginCacheControl({ defaultMaxAge: 5 })],
}),</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>ApolloServerPluginCacheControl</code> 플러그인은 <code>@apollo/server/plugin/cacheControl</code> 입력점에서 @apollo /server 패키지에 내보내기됩니다.</p>
</blockquote>
<h2 id="plugins-with-mercurius">Mercurius와 플러그인</h2>
<p>기존의 Mercurius-specific Fastify <a href="https://mercurius.dev/#/docs/plugins">플러그인</a> 중 일부는 플러그인 트리에 Mercurius 플러그인 후에 로드되어야합니다 (Merurius 문서의 플러그인 참조).</p>
<blockquote>
<p>경고 수은 - 업로드는 예외입니다 : 주요 파일에 등록하십시오. <a href="https://github.com/mercurius-js/mercurius-upload">↗ mercurius-upload</a></p>
</blockquote>
<p>이 경우 <code>MercuriusDriver</code>은 옵션 <code>plugins</code> 구성 옵션을 노출합니다. 두 개의 속성이있는 객체의 배열이 걸립니다 : <code>plugin</code> 및 <code>options</code>. 예를 들어, 캐시 <code>plugin</code>를 등록하면 다음과 같습니다. <a href="https://github.com/mercurius-js/cache">↗ cache plugin</a></p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  driver: MercuriusDriver,
  // ...
  plugins: [
    {
      plugin: cache,
      options: {
        ttl: 10,
        policy: {
          Query: {
            add: true
          }
        }
      },
    }
  ]
}),</code></pre>
`,
  en: `<p>Plugins let you extend Apollo Server's core functionality by performing custom operations in response to certain events. These events correspond to individual phases of the GraphQL request lifecycle, and to the startup of Apollo Server itself (see <a href="https://www.apollographql.com/docs/apollo-server/integrations/plugins/">plugins</a> in the Apollo documentation). For example, a basic logging plugin might log the GraphQL query string of each request sent to Apollo Server.</p>
<h2 id="custom-plugins">Custom plugins</h2>
<p>To create a plugin, declare a class annotated with the <code>@Plugin()</code> decorator, exported from the <code>@nestjs/apollo</code> package. For better code autocompletion, also implement the <code>ApolloServerPlugin</code> interface from the <code>@apollo/server</code> package.</p>
<pre data-lang="typescript"><code>import { ApolloServerPlugin, GraphQLRequestListener } from '@apollo/server';
import { Plugin } from '@nestjs/apollo';

@Plugin()
export class LoggingPlugin implements ApolloServerPlugin {
  async requestDidStart(): Promise&lt;GraphQLRequestListener&lt;any&gt;&gt; {
    console.log('Request started');
    return {
      async willSendResponse() {
        console.log('Will send response');
      },
    };
  }
}</code></pre>
<p>With this in place, register <code>LoggingPlugin</code> as a provider:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [LoggingPlugin],
})
export class CommonModule {}</code></pre>
<p>Nest automatically instantiates the plugin and applies it to Apollo Server.</p>
<h2 id="using-external-plugins">Using external plugins</h2>
<p>Apollo Server provides several plugins out of the box. To use an existing plugin, import it and add it to the <code>plugins</code> array:</p>
<pre data-lang="typescript"><code>import { ApolloServerPluginCacheControl } from '@apollo/server/plugin/cacheControl';

GraphQLModule.forRoot({
  // ...
  plugins: [ApolloServerPluginCacheControl({ defaultMaxAge: 5 })],
}),</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>ApolloServerPluginCacheControl</code> plugin is exported from the <code>@apollo/server/plugin/cacheControl</code> entry point of the <code>@apollo/server</code> package.</p>
</blockquote>
<h2 id="plugins-with-mercurius">Plugins with Mercurius</h2>
<p>Some of the existing Mercurius-specific Fastify plugins must be loaded after the Mercurius plugin in the plugin tree (see <a href="https://mercurius.dev/#/docs/plugins">plugins</a> in the Mercurius documentation).</p>
<blockquote>
<p><strong>Warning</strong> <a href="https://github.com/mercurius-js/mercurius-upload">mercurius-upload</a> is an exception: register it in the main file.</p>
</blockquote>
<p>For this, <code>MercuriusDriver</code> exposes an optional <code>plugins</code> configuration option. It takes an array of objects with two properties: <code>plugin</code> and its <code>options</code>. For example, registering the <a href="https://github.com/mercurius-js/cache">cache plugin</a> looks like this:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot({
  driver: MercuriusDriver,
  // ...
  plugins: [
    {
      plugin: cache,
      options: {
        ttl: 10,
        policy: {
          Query: {
            add: true
          }
        }
      },
    }
  ]
}),</code></pre>
`
})
