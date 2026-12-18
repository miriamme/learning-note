registerDocument("/graphql/subscriptions", {
  ko: `<p>쿼리와 데이터를 읽는 데는 GraphQL spec은 <code>subscription</code>라고 불리는 세 번째 작동 유형을 지원합니다. GraphQL 구독은 서버에서 실시간 메시지를 듣는 클라이언트로 데이터를 푸시합니다. 쿼리처럼, 구독은 클라이언트에게 전달되는 필드를 지정합니다. 단 한번의 결과를 즉시 반환하는 대신, 그들은 채널을 열고, 서버는 특정 이벤트가 발생 때마다 클라이언트에게 결과를 보냅니다.</p>
<p><a href="https://www.apollographql.com/docs/react/data/subscriptions">구독</a>을 위한 일반적인 사용 사례는 새로운 객체 또는 업데이트 필드의 생성과 같은 특정 이벤트에 대해 클라이언트를 식별합니다 (A Apollo 문서의 구독 참조).</p>
<h2 id="enable-subscriptions-with-apollo-driver">Apollo 드라이버와 Enable 구독</h2>
<p>구독은 <a href="https://github.com/enisdenjo/graphql-ws">graphql-ws</a> 패키지에 의해 WebSockets에 전송됩니다. <code>@nestjs/graphql</code>은 이미 그것에 의존하지만 프로젝트에서 설치하고 직접 가져 오는 경우 (예 : WebSockets에서 인증 된 <code>Context</code> 유형) : <a href="#/graphql/subscriptions#authentication-over-websockets">↗ Authentication over WebSockets</a></p>
<pre data-lang="bash"><code>$ npm i --save graphql-ws</code></pre>
<p>그런 다음 수송을 가능하게합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': true,
  },
}),</code></pre>
<blockquote>
<p><code>subscriptions-transport-ws</code>의 경고 지원은 <code>@nestjs/graphql</code> v14에서 제거되었습니다. 패키지는 더 이상 의존도가 없으며 <code>'subscriptions-transport-ws'</code> 키는 <code>subscriptions</code> 옵션 객체에서 더 이상 허용되지 않습니다. 업그레이드가 되면 <code>'graphql-ws'</code> 키를 교체하고 클라이언트를 더 새로운 프로토콜로 업데이트합니다. 두 프로토콜은 유선 호환이되므로 <code>subscriptions-transport-ws</code>을 사용하여 여전히 연결할 수 없습니다. <code>onConnect</code> 콜백 서명은 <code>graphql-ws</code>과는 달리 연결 상황에 따라 <code>extra</code> 컨텍스트 값을 <code>extra</code> 필드에 속합니다 (아래 WebSockets에 인증 참조). <a href="#/graphql/subscriptions#authentication-over-websockets">↗ Authentication over WebSockets</a></p>
</blockquote>
<h2 id="code-first">코드가 먼저</h2>
<p>코드와 구독을 만들기 위해 먼저 접근 방식을 사용하여 <code>@Subscription()</code> 데코레이터를 사용하십시오 (<code>@nestjs/graphql</code> 패키지에서 내보내기) <code>graphql-subscriptions</code> 패키지에서 <code>PubSub</code> 클래스를 사용하여 간단한 게시 / 구독 API를 제공합니다.</p>
<p>다음 구독 핸들러는 <code>PubSub#asyncIterableIterator</code>을 호출하여 이벤트에 가입합니다. 이 방법은 단일 인수, <code>triggerName</code>를 가지고 있으며, 이벤트 항목 이름과 일치합니다.</p>
<pre data-lang="typescript"><code>const pubSub = new PubSub();

@Resolver(() =&gt; Author)
export class AuthorResolver {
  // ...
  @Subscription(() =&gt; Comment)
  commentAdded() {
    return pubSub.asyncIterableIterator('commentAdded');
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 모든 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기되며 <code>PubSub</code> 클래스는 <code>graphql-subscriptions</code> 패키지 (<code>npm i graphql-subscriptions</code>)에서 내보내기됩니다.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>PubSub</code>은 간단한 <code>publish</code> 및 <code>subscribe</code> API를 노출하는 클래스입니다. graphql-subscriptions 설정 가이드에서 더 알아보세요. Apollo docs는 기본 구현이 생산에 적합하지 않다는 경고. 생산 앱은 <code>PubSub</code> 구현을 외부 저장소로 백업해야 합니다 (<code>PubSub</code> 구현 목록 참조). <a href="https://www.apollographql.com/docs/graphql-subscriptions/setup.html">↗ graphql-subscriptions setup guide</a> <a href="https://github.com/apollographql/graphql-subscriptions#getting-started-with-your-first-subscription">↗ default implementation</a> <a href="https://github.com/apollographql/graphql-subscriptions#pubsub-implementations">↗ PubSub implementations</a></p>
</blockquote>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>구독, 정의에 의해, 구독의 <code>name</code>가되는 단일 최상위 속성을 가진 객체를 반환합니다. 이 <code>name</code>는 구독 핸들러 방법 (즉, <code>commentAdded</code> 위)의 <code>name</code>에서 상속되거나 <code>@Subscription()</code> 데코레이터에 두 번째 인수에서 <code>name</code> 옵션을 통해 명시적으로 제공됩니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  name: 'commentAdded',
})
subscribeToCommentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>이 생성은 이전 코드 샘플과 동일한 SDL을 생산하지만, 구독 이름에서 메소드 이름을 분리합니다.</p>
<h2 id="publishing">관련 기사</h2>
<p>이벤트를 게시하려면 <code>PubSub#publish</code> 방법을 사용하십시오. 객체 그래프의 일부가 변경되었을 때 클라이언트 측 업데이트를 트리거하는 뮤토리 내에서 종종 호출됩니다. 예를 들어:</p>
<pre data-lang='typescript title="posts/posts.resolver"'><code>@Mutation(() =&gt; Comment)
async addComment(
  @Args('postId', { type: () =&gt; Int }) postId: number,
  @Args('comment', { type: () =&gt; CommentInput }) comment: CommentInput,
) {
  const newComment = this.commentsService.addComment({ id: postId, comment });
  pubSub.publish('commentAdded', { commentAdded: newComment });
  return newComment;
}</code></pre>
<p><code>PubSub#publish</code> 방법은 <code>triggerName</code> (가인, 이벤트 항목 이름으로 생각) 첫 번째 매개 변수로, 이벤트 페이로드를 두 번째로 걸립니다. 언급했듯이, 구독, 정의에 의해, 값을 반환, 그 값은 모양을 가지고. <code>commentAdded</code> 구독을 위한 생성된 SDL에서 다시 봐:</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>이것은 <code>commentAdded</code>이라는 최상위 속성을 가진 객체를 <code>Comment</code> 객체로 돌려야한다는 것을 알려줍니다. <code>PubSub#publish</code> 방법에 의해 방출되는 이벤트 페이로드의 모양은 구독이 반환 될 것으로 예상되는 값의 모양과 일치해야 합니다. 위의 예에서 <code>pubSub.publish('commentAdded', { commentAdded: newComment })</code> 문은 적절한 모양의 페이로드와 <code>commentAdded</code> 이벤트를 게시합니다. 모양이 일치하지 않으면, 구독은 이벤트가 해결 될 때 실패합니다.</p>
<h2 id="filtering-subscriptions">필터링 구독</h2>
<p><code>filter</code>에 특정 이벤트를 설정, <code>filter</code> 속성을 <code>filter</code> 기능 설정. 이 기능은 배열의 <code>filter()</code> 방법로 전달된 콜백과 같이 작동합니다. 이 두 가지 인수가 걸립니다: <code>payload</code>, 이벤트 <code>payload</code> (이벤트 게시자에 의해 전송), <code>variables</code>, 구독 요청으로 전달된 어떤 인수를 포함. 이벤트가 클라이언트 청취자에게 게시되어야 하는지 결정하는 불린을 반환합니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded(@Args('title') title: string) {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<h2 id="mutating-subscription-payloads">구독을 계산하는 것</h2>
<p>출판된 이벤트 페이로드를 변형하려면 <code>resolve</code> 속성을 함수로 설정합니다. 함수는 이벤트 페이로드 (Event Publishers에 의해 전송)을 수신하고 적절한 값을 반환합니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  resolve: value =&gt; value,
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<blockquote>
<p>해결 옵션을 사용한다면, unwrapped payload (우리 예에서, 새로 고침 객체를 직접 반환, 아니 { 코멘트Added: <code>newComment</code> } 객체).</p>
</blockquote>
<p>인젝트된 프로바이더에 접근하기 (예: 외부 서비스로 데이터를 검증하기 위해), 다음의 건설을 사용합니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  resolve(this: AuthorResolver, value) {
    // "this" refers to an instance of "AuthorResolver"
    return value;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>필터와 동일한 건설 작업:</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<h2 id="schema-first">Schema를 먼저</h2>
<p>Nest에 해당 구독을 만들려면 <code>@Subscription()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>const pubSub = new PubSub();

@Resolver('Author')
export class AuthorResolver {
  // ...
  @Subscription()
  commentAdded() {
    return pubSub.asyncIterableIterator('commentAdded');
  }
}</code></pre>
<p><code>filter</code>에 context와 인수를 기반으로 특정 이벤트를 실행하려면 <code>filter</code> 속성을 설정합니다.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>출판된 페이로드를 변환하려면 <code>resolve</code> 함수를 사용합니다.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  resolve: value =&gt; value,
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>인젝트 된 프로바이더 (예를 들어, 외부 서비스에 데이터를 검증)에 액세스하려면 다음 건설을 사용하십시오.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  resolve(this: AuthorResolver, value) {
    // "this" refers to an instance of "AuthorResolver"
    return value;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>필터와 동일한 건설 작업:</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>마지막 단계는 유형 정의 파일을 업데이트하는 것입니다.</p>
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

type Comment {
  id: String
  content: String
}

type Subscription {
  commentAdded(title: String!): Comment
}</code></pre>
<p>이로 인해 단일 <code>commentAdded(title: String!): Comment</code> 구독을 만들었습니다. 전체 스키마 첫 번째 샘플은 NestJS 저장소에서 사용할 수 있습니다. <a href="https://github.com/nestjs/nest/blob/master/sample/12-graphql-schema-first">↗ schema first sample</a></p>
<h2 id="pubsub">PubSub</h2>
<p>위의 예는 로컬 <code>PubSub</code> 인스턴스를 즉시 사용합니다. 선호하는 접근법은 <code>PubSub</code>을 프로바이더로 정의하고 구성자를 통해 주입하는 것입니다 (<code>@Inject()</code> 데코레이터 사용), 그래서 같은 인스턴스는 전체 애플리케이션에 따라 재사용됩니다. 예를 들어, 프로바이더를 다음과 같이 정의하고, 필요한 <code>'PUB_SUB'</code>를 주입합니다. <a href="#/fundamentals/custom-providers">↗ provider</a></p>
<pre data-lang="typescript"><code>{
  provide: 'PUB_SUB',
  useValue: new PubSub(),
}</code></pre>
<h2 id="customize-subscriptions-server">구독 서버를 사용자 정의합니다.</h2>
<p><code>subscriptions</code> 서버를 사용자 정의하려면 (예를 들어, GraphQL 엔드포인트 경로에 기본적으로) <code>graphql-ws</code> 속성에서 <code>subscriptions</code>의 옵션 객체를 전달합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      path: '/graphql',
    },
  },
});</code></pre>
<p>WebSocket <code>server</code>를 직접 구성하려면 (예를 들어 <code>perMessageDeflate</code>, limit <code>maxPayload</code>를 활성화하거나 <code>verifyClient</code> 체크를 추가) <a href="https://github.com/websockets/ws">ws</a> <code>WebSocketServer</code>를 만들고 <code>server</code>로 전달하십시오.</p>
<pre data-lang="typescript"><code>import { WebSocketServer } from 'ws';

GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      server: new WebSocketServer({
        noServer: true,
        path: '/subscriptions',
        maxPayload: 1024 * 1024,
      }),
    },
  },
});</code></pre>
<ul>
<li>서버는 <code>noServer: true</code>: Nest 경로로 HTTP 업그레이드 요청을 변경하고, 그렇지 않으면 던집니다.</li>
<li>서버가 <code>path</code>이면 <code>graphql-ws.path</code>와 GraphQL 엔드포인트 <code>path</code>을 통해 우선이 됩니다.</li>
<li>서버는 <code>graphql-ws</code>에 넘겨져 <code>handleProtocols</code> 옵션을 대체하고 애플리케이션이 종료되면 모든 청취를 제거하고 제거 할 수 있습니다.</li>
<li>각 <code>GraphQLModule</code>에 대한 별도의 서버를 사용; 하나의 인스턴스는 모듈 사이에 공유 할 수 없습니다.</li>
</ul>
<p>다른 <code>upgrade</code> 리리스너가 HTTP 서버를 공유할 때 (예를 들어, <a href="#/websockets/adapter#ws-library">WsAdapter</a>)를 사용하는 게이트웨이, Nest는 다른 경로에 대한 <code>upgrade</code> 요청을 나타낸다. 리리스너가 두 번째 안에 핸디크에 응답하지 않는 경우 연결이 닫습니다. 또 다른 청취자가 늦게 답변하면 요청을 정정한 후 <code>unclaimedUpgradeTimeout</code> (밀리초)로 지연을 올리거나 <code>0</code>로 설정하여 다른 청취자에게 이러한 연결을 남길 수 있습니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      unclaimedUpgradeTimeout: 5000,
    },
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong>는 <code>ws</code> 구현만 지원됩니다. <code>graphql-ws</code>의 Fastify 및 uWebSockets 어댑터는이 방식으로 플러그를 연결할 수 없습니다.</p>
</blockquote>
<h2 id="authentication-over-websockets">WebSockets에 대한 인증 설명.</h2>
<p>사용자가 인증된지 확인하려면 <code>onConnect</code> 콜백 함수를 사용하여 <code>subscriptions</code> 옵션에 지정할 수 있습니다.</p>
<p><code>graphql-ws</code>과 <code>onConnect</code> 콜백은 <code>connectionParams</code>을 포함한 연결 컨텍스트를받습니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      onConnect: (context: Context&lt;any&gt;) =&gt; {
        const { connectionParams, extra } = context;
        const authToken = connectionParams.authToken;
        if (!isValid(authToken)) {
          throw new Error('Token is not valid');
        }
        // when using graphql-ws, additional context values should be stored in the extra field
        extra.user = { user: {} };
      },
    },
  },
  context: ({ extra }) =&gt; {
    // you can now access your additional context value through the extra field
  },
});</code></pre>
<h2 id="enable-subscriptions-with-mercurius-driver">Mercurius 드라이버와 함께 가입</h2>
<p>구독을 활성화하려면 <code>subscription</code> 속성을 <code>true</code>로 설정합니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
  driver: MercuriusDriver,
  subscription: true,
}),</code></pre>
<blockquote>
<p><strong>Hint</strong>는 또한 사용자 정의 이미터, 검증된 들어오는 연결 등을 설정하는 옵션 객체를 전달할 수 있습니다. Mercurius 플러그인 옵션에서 <code>subscription</code> 옵션을 참조하십시오. <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/api/options.md#plugin-options">↗ Mercurius plugin options</a></p>
</blockquote>
<h2 id="code-first-1">코드가 먼저</h2>
<p>코드와 구독을 만들기 위해 먼저 접근 방식을 사용하여 <code>@Subscription()</code> 데코레이터를 사용하십시오 (<code>@nestjs/graphql</code> 패키지에서 내보내기) <code>mercurius</code> 패키지에서 <code>PubSub</code> 클래스를 사용하여 간단한 게시 / 구독 API를 제공합니다.</p>
<p>다음 구독 핸들러는 <code>PubSub#subscribe</code>을 호출하여 이벤트에 가입합니다. 이 방법은 그 인수로 항목 이름을 걸립니다.</p>
<pre data-lang="typescript"><code>@Resolver(() =&gt; Author)
export class AuthorResolver {
  // ...
  @Subscription(() =&gt; Comment)
  commentAdded(@Context('pubsub') pubSub: PubSub) {
    return pubSub.subscribe('commentAdded');
  }
}</code></pre>
<blockquote>
<p>위의 예에서 사용되는 모든 데코레이터는 <code>@nestjs/graphql</code> 패키지에서 내보내기되며 <code>PubSub</code> 클래스는 <code>mercurius</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>PubSub</code>은 간단한 <code>publish</code> 및 <code>subscribe</code> API를 노출하는 클래스입니다. 사용자 정의 <code>PubSub</code> 클래스를 등록하려면 Mercurius 문서에서 사용자 정의 <code>PubSub</code>과 구독을 참조하십시오. <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/subscriptions.md#subscriptions-with-custom-pubsub">↗ Subscriptions with custom PubSub</a></p>
</blockquote>
<p>이 SDL의 GraphQL 스키마의 다음 부분을 생성합니다.</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>구독, 정의에 의해, 구독의 <code>name</code>가되는 단일 최상위 속성을 가진 객체를 반환합니다. 이 <code>name</code>는 구독 핸들러 방법 (즉, <code>commentAdded</code> 위)의 <code>name</code>에서 상속되거나 <code>@Subscription()</code> 데코레이터에 두 번째 인수에서 <code>name</code> 옵션을 통해 명시적으로 제공됩니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  name: 'commentAdded',
})
subscribeToCommentAdded(@Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>이 생성은 이전 코드 샘플과 동일한 SDL을 생산하지만, 구독 이름에서 메소드 이름을 분리합니다.</p>
<h2 id="publishing-1">관련 기사</h2>
<p>이벤트를 게시하려면 <code>PubSub#publish</code> 방법을 사용하십시오. 객체 그래프의 일부가 변경되었을 때 클라이언트 측 업데이트를 트리거하는 뮤토리 내에서 종종 호출됩니다. 예를 들어:</p>
<pre data-lang='typescript title="posts/posts.resolver"'><code>@Mutation(() =&gt; Comment)
async addComment(
  @Args('postId', { type: () =&gt; Int }) postId: number,
  @Args('comment', { type: () =&gt; CommentInput }) comment: CommentInput,
  @Context('pubsub') pubSub: PubSub,
) {
  const newComment = this.commentsService.addComment({ id: postId, comment });
  await pubSub.publish({
    topic: 'commentAdded',
    payload: {
      commentAdded: newComment
    }
  });
  return newComment;
}</code></pre>
<p>언급했듯이, 구독, 정의에 의해, 값을 반환, 그리고 그 값은 모양이 있다. 다시 <code>commentAdded</code> 구독에 대한 생성 된 SDL에서 봐:</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>이것은 <code>commentAdded</code>이라는 최상위 속성을 가진 객체를 <code>Comment</code> 객체로 돌려야한다는 것을 알려줍니다. <code>PubSub#publish</code> 방법에 의해 방출되는 이벤트 페이로드의 모양은 구독이 반환 될 것으로 예상되는 값의 모양과 일치해야 합니다. 위의 예에서 <code>pubSub.publish({ topic: 'commentAdded', payload: { commentAdded: newComment } })</code> 문은 적절한 모양의 페이로드와 <code>commentAdded</code> 이벤트를 게시합니다. 모양이 일치하지 않으면, 구독은 이벤트가 해결 될 때 실패합니다.</p>
<h2 id="filtering-subscriptions-1">필터링 구독</h2>
<p><code>filter</code>에 특정 이벤트를 설정, <code>filter</code> 속성을 <code>filter</code> 기능 설정. 이 기능은 배열의 <code>filter()</code> 방법로 전달된 콜백과 같이 작동합니다. 이 두 가지 인수가 걸립니다: <code>payload</code>, 이벤트 <code>payload</code> (이벤트 게시자에 의해 전송), <code>variables</code>, 구독 요청으로 전달된 어떤 인수를 포함. 이벤트가 클라이언트 청취자에게 게시되어야 하는지 결정하는 불린을 반환합니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded(@Args('title') title: string, @Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>인젝트된 프로바이더에 접근하기 (예: 외부 서비스로 데이터를 검증하기 위해), 다음의 건설을 사용합니다.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded(@Args('title') title: string, @Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<h2 id="schema-first-1">Schema를 먼저</h2>
<p>Nest에 해당 구독을 만들려면 <code>@Subscription()</code> 데코레이터를 사용하십시오.</p>
<pre data-lang="typescript"><code>@Resolver('Author')
export class AuthorResolver {
  // ...
  @Subscription()
  commentAdded(@Context('pubsub') pubSub: PubSub) {
    return pubSub.subscribe('commentAdded');
  }
}</code></pre>
<p><code>filter</code>에 context와 인수를 기반으로 특정 이벤트를 실행하려면 <code>filter</code> 속성을 설정합니다.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded(@Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>인젝트 된 프로바이더 (예를 들어, 외부 서비스에 데이터를 검증)에 액세스하려면 다음 건설을 사용하십시오.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded(@Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>마지막 단계는 유형 정의 파일을 업데이트하는 것입니다.</p>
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

type Comment {
  id: String
  content: String
}

type Subscription {
  commentAdded(title: String!): Comment
}</code></pre>
<p>이로, 우리는 단일 <code>commentAdded(title: String!): Comment</code> 구독을 만들었습니다.</p>
<h2 id="pubsub-1">PubSub</h2>
<p>위의 예는 기본 <code>PubSub</code> 이미터 (<a href="https://github.com/mcollina/mqemitter">mqemitter</a>)를 사용합니다. 생산에 대한 선호하는 접근법은 <code>mqemitter-redis</code>를 사용합니다. 또는 사용자 정의 <code>PubSub</code> 구현을 제공 할 수 있습니다 ( Mercurius 문서의 <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/subscriptions.md">구독</a> 참조).</p>
<pre data-lang="typescript"><code>import mqemitterRedis from 'mqemitter-redis';

GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
  driver: MercuriusDriver,
  subscription: {
    emitter: mqemitterRedis({
      port: 6579,
      host: '127.0.0.1',
    }),
  },
});</code></pre>
<h2 id="authentication-over-websockets-1">WebSockets에 대한 인증 설명.</h2>
<p>사용자가 인증된지 확인하려면 <code>verifyClient</code> 콜백 함수를 사용하여 <code>subscription</code> 옵션에 지정할 수 있습니다.</p>
<p><code>verifyClient</code> 콜백은 <code>info</code> 객체를 첫 번째 인수로 수신합니다. 요청의 헤더를 읽을 수 있습니다.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
  driver: MercuriusDriver,
  subscription: {
    verifyClient: (info, next) =&gt; {
      const authorization = info.req.headers?.authorization as string;
      if (!authorization?.startsWith('Bearer ')) {
        return next(false);
      }
      next(true);
    },
  }
}),</code></pre>
`,
  en: `<p>In addition to fetching data with queries and modifying data with mutations, the GraphQL spec supports a third operation type, called <code>subscription</code>. GraphQL subscriptions push data from the server to clients that choose to listen to real-time messages. Like queries, subscriptions specify a set of fields to be delivered to the client. Instead of immediately returning a single result, however, they open a channel, and the server sends a result to the client every time a particular event occurs.</p>
<p>A common use case for subscriptions is notifying the client about particular events, such as the creation of a new object or updated fields (see <a href="https://www.apollographql.com/docs/react/data/subscriptions">Subscriptions</a> in the Apollo documentation).</p>
<h2 id="enable-subscriptions-with-apollo-driver">Enable subscriptions with Apollo driver</h2>
<p>Subscriptions are transported over WebSockets by the <a href="https://github.com/enisdenjo/graphql-ws">graphql-ws</a> package. <code>@nestjs/graphql</code> already depends on it, but install it in your project as well if you import from it directly (e.g., the <code>Context</code> type used in <a href="#/graphql/subscriptions#authentication-over-websockets">Authentication over WebSockets</a>):</p>
<pre data-lang="bash"><code>$ npm i --save graphql-ws</code></pre>
<p>Then enable the transport:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': true,
  },
}),</code></pre>
<blockquote>
<p><strong>Warning</strong> Support for <code>subscriptions-transport-ws</code> was <strong>removed</strong> in <code>@nestjs/graphql</code> v14. The package is no longer a dependency, and the <code>'subscriptions-transport-ws'</code> key is no longer accepted in the <code>subscriptions</code> options object. If you are upgrading, replace that key with <code>'graphql-ws'</code> and update your clients to the newer protocol. The two protocols are wire-incompatible, so clients still using <code>subscriptions-transport-ws</code> fail to connect. The <code>onConnect</code> callback signature differs as well: with <code>graphql-ws</code>, it receives the connection context, and extra context values belong in its <code>extra</code> field (see <a href="#/graphql/subscriptions#authentication-over-websockets">Authentication over WebSockets</a> below).</p>
</blockquote>
<h2 id="code-first">Code first</h2>
<p>To create a subscription with the code first approach, use the <code>@Subscription()</code> decorator (exported from the <code>@nestjs/graphql</code> package) and the <code>PubSub</code> class from the <code>graphql-subscriptions</code> package, which provides a simple <strong>publish/subscribe API</strong>.</p>
<p>The following subscription handler <strong>subscribes</strong> to an event by calling <code>PubSub#asyncIterableIterator</code>. This method takes a single argument, the <code>triggerName</code>, which corresponds to an event topic name.</p>
<pre data-lang="typescript"><code>const pubSub = new PubSub();

@Resolver(() =&gt; Author)
export class AuthorResolver {
  // ...
  @Subscription(() =&gt; Comment)
  commentAdded() {
    return pubSub.asyncIterableIterator('commentAdded');
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators are exported from the <code>@nestjs/graphql</code> package, while the <code>PubSub</code> class is exported from the <code>graphql-subscriptions</code> package (<code>npm i graphql-subscriptions</code>).</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>PubSub</code> is a class that exposes a simple <code>publish</code> and <code>subscribe</code> API. Learn more in the <a href="https://www.apollographql.com/docs/graphql-subscriptions/setup.html">graphql-subscriptions setup guide</a>. The Apollo docs warn that the <a href="https://github.com/apollographql/graphql-subscriptions#getting-started-with-your-first-subscription">default implementation</a> is not suitable for production. Production apps should use a <code>PubSub</code> implementation backed by an external store (see the list of <a href="https://github.com/apollographql/graphql-subscriptions#pubsub-implementations">PubSub implementations</a>).</p>
</blockquote>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>Subscriptions, by definition, return an object with a single top-level property whose key is the name of the subscription. This name is either inherited from the name of the subscription handler method (i.e., <code>commentAdded</code> above), or provided explicitly through the <code>name</code> option in the second argument to the <code>@Subscription()</code> decorator, as shown below.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  name: 'commentAdded',
})
subscribeToCommentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>This construct produces the same SDL as the previous code sample, but decouples the method name from the subscription name.</p>
<h2 id="publishing">Publishing</h2>
<p>To publish the event, use the <code>PubSub#publish</code> method. It is often called within a mutation to trigger a client-side update when a part of the object graph has changed. For example:</p>
<pre data-lang='typescript title="posts/posts.resolver"'><code>@Mutation(() =&gt; Comment)
async addComment(
  @Args('postId', { type: () =&gt; Int }) postId: number,
  @Args('comment', { type: () =&gt; CommentInput }) comment: CommentInput,
) {
  const newComment = this.commentsService.addComment({ id: postId, comment });
  pubSub.publish('commentAdded', { commentAdded: newComment });
  return newComment;
}</code></pre>
<p>The <code>PubSub#publish</code> method takes a <code>triggerName</code> (again, think of it as an event topic name) as the first parameter, and an event payload as the second. As mentioned, a subscription, by definition, returns a value, and that value has a shape. Look again at the generated SDL for the <code>commentAdded</code> subscription:</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>This tells us that the subscription must return an object with a top-level property named <code>commentAdded</code> whose value is a <code>Comment</code> object. The shape of the event payload emitted by the <code>PubSub#publish</code> method must match the shape of the value the subscription is expected to return. In the example above, the <code>pubSub.publish('commentAdded', { commentAdded: newComment })</code> statement publishes a <code>commentAdded</code> event with the appropriately shaped payload. If the shapes don't match, the subscription fails when the event is resolved.</p>
<h2 id="filtering-subscriptions">Filtering subscriptions</h2>
<p>To filter out specific events, set the <code>filter</code> property to a filter function. This function works like the callback passed to an array's <code>filter()</code> method. It takes two arguments: <code>payload</code>, containing the event payload (as sent by the event publisher), and <code>variables</code>, containing any arguments passed in with the subscription request. It returns a boolean that determines whether the event should be published to client listeners.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded(@Args('title') title: string) {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<h2 id="mutating-subscription-payloads">Mutating subscription payloads</h2>
<p>To transform the published event payload, set the <code>resolve</code> property to a function. The function receives the event payload (as sent by the event publisher) and returns the appropriate value.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  resolve: value =&gt; value,
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<blockquote>
<p><strong>Note</strong> If you use the <code>resolve</code> option, return the unwrapped payload (in our example, return the <code>newComment</code> object directly, not a <code>{ commentAdded: newComment }</code> object).</p>
</blockquote>
<p>To access injected providers (e.g., to validate the data with an external service), use the following construction.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  resolve(this: AuthorResolver, value) {
    // "this" refers to an instance of "AuthorResolver"
    return value;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>The same construction works with filters:</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<h2 id="schema-first">Schema first</h2>
<p>To create an equivalent subscription in Nest, use the <code>@Subscription()</code> decorator.</p>
<pre data-lang="typescript"><code>const pubSub = new PubSub();

@Resolver('Author')
export class AuthorResolver {
  // ...
  @Subscription()
  commentAdded() {
    return pubSub.asyncIterableIterator('commentAdded');
  }
}</code></pre>
<p>To filter out specific events based on context and arguments, set the <code>filter</code> property.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>To transform the published payload, use a <code>resolve</code> function.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  resolve: value =&gt; value,
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>To access injected providers (e.g., to validate the data with an external service), use the following construction:</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  resolve(this: AuthorResolver, value) {
    // "this" refers to an instance of "AuthorResolver"
    return value;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>The same construction works with filters:</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded() {
  return pubSub.asyncIterableIterator('commentAdded');
}</code></pre>
<p>The last step is to update the type definitions file.</p>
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

type Comment {
  id: String
  content: String
}

type Subscription {
  commentAdded(title: String!): Comment
}</code></pre>
<p>With this, we've created a single <code>commentAdded(title: String!): Comment</code> subscription. A full <a href="https://github.com/nestjs/nest/blob/master/sample/12-graphql-schema-first">schema first sample</a> is available in the NestJS repository.</p>
<h2 id="pubsub">PubSub</h2>
<p>The examples above instantiate a local <code>PubSub</code> instance. The preferred approach is to define <code>PubSub</code> as a <a href="#/fundamentals/custom-providers">provider</a> and inject it through the constructor (using the <code>@Inject()</code> decorator), so that the same instance is reused across the whole application. For example, define a provider as follows, then inject <code>'PUB_SUB'</code> where needed.</p>
<pre data-lang="typescript"><code>{
  provide: 'PUB_SUB',
  useValue: new PubSub(),
}</code></pre>
<h2 id="customize-subscriptions-server">Customize subscriptions server</h2>
<p>To customize the subscriptions server (e.g., to change its path, which defaults to the GraphQL endpoint path), pass an options object for <code>graphql-ws</code> in the <code>subscriptions</code> property:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      path: '/graphql',
    },
  },
});</code></pre>
<p>To configure the underlying WebSocket server yourself (e.g., to enable <code>perMessageDeflate</code>, limit <code>maxPayload</code>, or add a <code>verifyClient</code> check), create a <a href="https://github.com/websockets/ws"><code>ws</code></a> <code>WebSocketServer</code> and pass it as <code>server</code>:</p>
<pre data-lang="typescript"><code>import { WebSocketServer } from 'ws';

GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      server: new WebSocketServer({
        noServer: true,
        path: '/subscriptions',
        maxPayload: 1024 * 1024,
      }),
    },
  },
});</code></pre>
<ul>
<li>The server must be created with <code>noServer: true</code>: Nest routes the HTTP upgrade requests to it, and throws otherwise.</li>
<li>If the server has a <code>path</code>, it takes precedence over <code>graphql-ws.path</code> and the GraphQL endpoint path.</li>
<li>The server is handed over to <code>graphql-ws</code>, which replaces its <code>handleProtocols</code> option and, when the application shuts down, closes it and removes all of its listeners.</li>
<li>Use a separate server for each <code>GraphQLModule</code>; one instance can't be shared between modules.</li>
</ul>
<p>When another <code>upgrade</code> listener shares the HTTP server (for example, a gateway using the <a href="#/websockets/adapter#ws-library"><code>WsAdapter</code></a>), Nest leaves upgrade requests for other paths to it, and closes the connection if no listener has answered the handshake within a second. If another listener answers late, for example after authenticating the request, raise the delay with <code>unclaimedUpgradeTimeout</code> (in milliseconds), or set it to <code>0</code> to leave such connections to the other listeners:</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      unclaimedUpgradeTimeout: 5000,
    },
  },
});</code></pre>
<blockquote>
<p><strong>Hint</strong> Only the <code>ws</code> implementation is supported. The Fastify and uWebSockets adapters of <code>graphql-ws</code> can't be plugged in this way.</p>
</blockquote>
<h2 id="authentication-over-websockets">Authentication over WebSockets</h2>
<p>To check whether the user is authenticated, use the <code>onConnect</code> callback function, which you can specify in the <code>subscriptions</code> options.</p>
<p>With <code>graphql-ws</code>, the <code>onConnect</code> callback receives the connection context, including <code>connectionParams</code>.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;ApolloDriverConfig&gt;({
  driver: ApolloDriver,
  subscriptions: {
    'graphql-ws': {
      onConnect: (context: Context&lt;any&gt;) =&gt; {
        const { connectionParams, extra } = context;
        const authToken = connectionParams.authToken;
        if (!isValid(authToken)) {
          throw new Error('Token is not valid');
        }
        // when using graphql-ws, additional context values should be stored in the extra field
        extra.user = { user: {} };
      },
    },
  },
  context: ({ extra }) =&gt; {
    // you can now access your additional context value through the extra field
  },
});</code></pre>
<h2 id="enable-subscriptions-with-mercurius-driver">Enable subscriptions with Mercurius driver</h2>
<p>To enable subscriptions, set the <code>subscription</code> property to <code>true</code>.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
  driver: MercuriusDriver,
  subscription: true,
}),</code></pre>
<blockquote>
<p><strong>Hint</strong> You can also pass an options object to set up a custom emitter, validate incoming connections, etc. See the <code>subscription</code> option in the <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/api/options.md#plugin-options">Mercurius plugin options</a>.</p>
</blockquote>
<h2 id="code-first-1">Code first</h2>
<p>To create a subscription with the code first approach, use the <code>@Subscription()</code> decorator (exported from the <code>@nestjs/graphql</code> package) and the <code>PubSub</code> class from the <code>mercurius</code> package, which provides a simple <strong>publish/subscribe API</strong>.</p>
<p>The following subscription handler <strong>subscribes</strong> to an event by calling <code>PubSub#subscribe</code>. This method takes the topic name as its argument.</p>
<pre data-lang="typescript"><code>@Resolver(() =&gt; Author)
export class AuthorResolver {
  // ...
  @Subscription(() =&gt; Comment)
  commentAdded(@Context('pubsub') pubSub: PubSub) {
    return pubSub.subscribe('commentAdded');
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> All decorators used in the example above are exported from the <code>@nestjs/graphql</code> package, while the <code>PubSub</code> class is exported from the <code>mercurius</code> package.</p>
</blockquote>
<blockquote>
<p><strong>Note</strong> <code>PubSub</code> is a class that exposes a simple <code>publish</code> and <code>subscribe</code> API. To register a custom <code>PubSub</code> class, see <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/subscriptions.md#subscriptions-with-custom-pubsub">Subscriptions with custom PubSub</a> in the Mercurius documentation.</p>
</blockquote>
<p>This generates the following part of the GraphQL schema in SDL:</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>Subscriptions, by definition, return an object with a single top-level property whose key is the name of the subscription. This name is either inherited from the name of the subscription handler method (i.e., <code>commentAdded</code> above), or provided explicitly through the <code>name</code> option in the second argument to the <code>@Subscription()</code> decorator, as shown below.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  name: 'commentAdded',
})
subscribeToCommentAdded(@Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>This construct produces the same SDL as the previous code sample, but decouples the method name from the subscription name.</p>
<h2 id="publishing-1">Publishing</h2>
<p>To publish the event, use the <code>PubSub#publish</code> method. It is often called within a mutation to trigger a client-side update when a part of the object graph has changed. For example:</p>
<pre data-lang='typescript title="posts/posts.resolver"'><code>@Mutation(() =&gt; Comment)
async addComment(
  @Args('postId', { type: () =&gt; Int }) postId: number,
  @Args('comment', { type: () =&gt; CommentInput }) comment: CommentInput,
  @Context('pubsub') pubSub: PubSub,
) {
  const newComment = this.commentsService.addComment({ id: postId, comment });
  await pubSub.publish({
    topic: 'commentAdded',
    payload: {
      commentAdded: newComment
    }
  });
  return newComment;
}</code></pre>
<p>As mentioned, a subscription, by definition, returns a value, and that value has a shape. Look again at the generated SDL for the <code>commentAdded</code> subscription:</p>
<pre data-lang="graphql"><code>type Subscription {
  commentAdded: Comment!
}</code></pre>
<p>This tells us that the subscription must return an object with a top-level property named <code>commentAdded</code> whose value is a <code>Comment</code> object. The shape of the event payload emitted by the <code>PubSub#publish</code> method must match the shape of the value the subscription is expected to return. In the example above, the <code>pubSub.publish({ topic: 'commentAdded', payload: { commentAdded: newComment } })</code> statement publishes a <code>commentAdded</code> event with the appropriately shaped payload. If the shapes don't match, the subscription fails when the event is resolved.</p>
<h2 id="filtering-subscriptions-1">Filtering subscriptions</h2>
<p>To filter out specific events, set the <code>filter</code> property to a filter function. This function works like the callback passed to an array's <code>filter()</code> method. It takes two arguments: <code>payload</code>, containing the event payload (as sent by the event publisher), and <code>variables</code>, containing any arguments passed in with the subscription request. It returns a boolean that determines whether the event should be published to client listeners.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded(@Args('title') title: string, @Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>To access injected providers (e.g., to validate the data with an external service), use the following construction.</p>
<pre data-lang="typescript"><code>@Subscription(() =&gt; Comment, {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded(@Args('title') title: string, @Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<h2 id="schema-first-1">Schema first</h2>
<p>To create an equivalent subscription in Nest, use the <code>@Subscription()</code> decorator.</p>
<pre data-lang="typescript"><code>@Resolver('Author')
export class AuthorResolver {
  // ...
  @Subscription()
  commentAdded(@Context('pubsub') pubSub: PubSub) {
    return pubSub.subscribe('commentAdded');
  }
}</code></pre>
<p>To filter out specific events based on context and arguments, set the <code>filter</code> property.</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter: (payload, variables) =&gt;
    payload.commentAdded.title === variables.title,
})
commentAdded(@Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>To access injected providers (e.g., to validate the data with an external service), use the following construction:</p>
<pre data-lang="typescript"><code>@Subscription('commentAdded', {
  filter(this: AuthorResolver, payload, variables) {
    // "this" refers to an instance of "AuthorResolver"
    return payload.commentAdded.title === variables.title;
  }
})
commentAdded(@Context('pubsub') pubSub: PubSub) {
  return pubSub.subscribe('commentAdded');
}</code></pre>
<p>The last step is to update the type definitions file.</p>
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

type Comment {
  id: String
  content: String
}

type Subscription {
  commentAdded(title: String!): Comment
}</code></pre>
<p>With this, we've created a single <code>commentAdded(title: String!): Comment</code> subscription.</p>
<h2 id="pubsub-1">PubSub</h2>
<p>The examples above use the default <code>PubSub</code> emitter (<a href="https://github.com/mcollina/mqemitter">mqemitter</a>). For production, the preferred approach is to use <code>mqemitter-redis</code>. Alternatively, you can provide a custom <code>PubSub</code> implementation (see <a href="https://github.com/mercurius-js/mercurius/blob/master/docs/subscriptions.md">Subscriptions</a> in the Mercurius documentation).</p>
<pre data-lang="typescript"><code>import mqemitterRedis from 'mqemitter-redis';

GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
  driver: MercuriusDriver,
  subscription: {
    emitter: mqemitterRedis({
      port: 6579,
      host: '127.0.0.1',
    }),
  },
});</code></pre>
<h2 id="authentication-over-websockets-1">Authentication over WebSockets</h2>
<p>To check whether the user is authenticated, use the <code>verifyClient</code> callback function, which you can specify in the <code>subscription</code> options.</p>
<p>The <code>verifyClient</code> callback receives the <code>info</code> object as its first argument, which you can use to read the request's headers.</p>
<pre data-lang="typescript"><code>GraphQLModule.forRoot&lt;MercuriusDriverConfig&gt;({
  driver: MercuriusDriver,
  subscription: {
    verifyClient: (info, next) =&gt; {
      const authorization = info.req.headers?.authorization as string;
      if (!authorization?.startsWith('Bearer ')) {
        return next(false);
      }
      next(true);
    },
  }
}),</code></pre>
`
})
