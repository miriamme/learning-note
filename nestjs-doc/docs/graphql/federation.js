registerDocument("/graphql/federation", {
  ko: `<p>연맹은 단일 GraphQL 서버를 독립적 인 마이크로서비스로 분할 할 수 있습니다. 그것은 두 가지 구성 요소로 구성되어 있습니다 : 게이트웨이와 하나 이상의 퍼더링 된 마이크로서비스. 각 microservice는 스키마의 일부를 보유하고 게이트웨이는 고객이 소비하는 단일 스키마로 스키마를 병합합니다.</p>
<p>아폴로의 소개에 설명 된대로, federation은 이러한 핵심 원칙을 중심으로 설계되었습니다. <a href="https://blog.apollographql.com/apollo-federation-f260cf525d21">↗ Apollo's introduction to federation</a></p>
<ul>
<li>그래프를 구축해야 선언. 훈제와 함께, 당신은 촉촉한 schema 바느질 코드 대신 스코마 내에서 그래픽을 선언합니다.</li>
<li>코드는 관심에 의해 분리되어야한다, 유형에 의해. 종종 단일 팀 제어 사용자 또는 제품 같은 중요한 유형의 모든 측면을 제어하므로 이러한 유형의 정의는 팀과 코베이스를 가로지르기 때문에 중앙 집중화되어야합니다.</li>
<li>그래프는 소비 할 클라이언트에 대해 간단합니다. 함께, federated 서비스는 클라이언트에서 소비되는 방법을 정확하게 반영하는 완전한 제품 중심의 그래프를 형성할 수 있습니다.</li>
<li>그것은 단지 <strong>GraphQL</strong>, 언어의 spec-compliant 특징을 사용하여. 어떤 언어, 단지 자바 스크립트, federation 구현할 수 있습니다.</li>
</ul>
<blockquote>
<p><code>ApolloFederationDriver</code> 또는 <code>MercuriusFederationDriver</code> 지원 <code>subscriptions</code> (아폴로 <code>subscriptions</code> 옵션, 또는 Mercurius <code>subscription: true</code>)로 구축 된 <strong>Hint</strong> Subgraphs. Apollo Gateway (<code>ApolloGatewayDriver</code>)는 <code>subscriptions</code>를 하위 앨범에 전달하지 않습니다. 단일 federated endpoint를 통해 노출하기 때문에 Apollo Router 또는 Mercurius Gateway (<code>subscription: true</code>를 게이트웨이 및 <code>wsUrl</code>를 각 서비스에 설치)와 같은 federated <code>subscriptions</code>를 지원하는 라우터를 사용합니다.</p>
</blockquote>
<p>다음 섹션에서 우리는 게이트웨이와 두 개의 federated 엔드 포인트로 구성된 데모 애플리케이션을 설정할 것입니다. 사용자 서비스 및 게시물 서비스.</p>
<h2 id="federation-with-apollo">Apollo와 함께 연맹</h2>
<p>필요한 의존성을 설치하여 시작하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @apollo/subgraph</code></pre>
<h2 id="schema-first">Schema를 먼저</h2>
<p>사용자 서비스는 간단한 schema를 제공합니다. <code>@key</code> 지시어는 <code>User</code>의 특정 인스턴스가 <code>id</code>에 의해 fetched 할 수 있는 Apollo 쿼리 플래너를 말합니다. 또한 스키마가 <code>Query</code> 유형을 확장한다는 것을 주의하십시오.</p>
<pre data-lang="graphql"><code>type User @key(fields: "id") {
  id: ID!
  name: String!
}

extend type Query {
  getUser(id: ID!): User
}</code></pre>
<p>해결자는 <code>resolveReference()</code>이라는 추가 방법을 제공합니다. Apollo Gateway는 관련 리소스가 <code>User</code> 인스턴스를 필요로 할 때마다이 메소드를 호출합니다. 게시물 서비스에서이 예를 볼 수 있습니다. 방법은 <code>@ResolveReference()</code> 데코레이터로 표기되어야 합니다.</p>
<pre data-lang="typescript"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { UsersService } from './users.service.js';

@Resolver('User')
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query()
  getUser(@Args('id') id: string) {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: string }) {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>마지막으로, 구성 객체의 <code>ApolloFederationDriver</code> 드라이버와 <code>GraphQLModule</code>을 등록하여 모든 것을 와이어:</p>
<pre data-lang="typescript"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [UsersResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first">코드가 먼저</h2>
<p><code>User</code> 엔티티티티티에 추가하여 시작하십시오.</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  name: string;
}</code></pre>
<p>해결자는 <code>resolveReference()</code>이라는 추가 방법을 제공합니다. Apollo Gateway는 관련 리소스가 <code>User</code> 인스턴스를 필요로 할 때마다이 메소드를 호출합니다. 게시물 서비스에서이 예를 볼 수 있습니다. 방법은 <code>@ResolveReference()</code> 데코레이터로 표기되어야 합니다.</p>
<pre data-lang="ts"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { UsersService } from './users.service.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() =&gt; User)
  getUser(@Args('id') id: number): User {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: number }): User {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>마지막으로, 구성 객체의 <code>ApolloFederationDriver</code> 드라이버와 <code>GraphQLModule</code>을 등록하여 모든 것을 와이어:</p>
<pre data-lang="typescript"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';
import { UsersService } from './users.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: true,
    }),
  ],
  providers: [UsersResolver, UsersService],
})
export class AppModule {}</code></pre>
<p>작업 예제는 코드에 사용할 수 첫째 및 스키마 첫 번째 접근. <a href="https://github.com/nestjs/nest/tree/master/sample/31-graphql-federation-code-first/users-application">↗ code first</a> <a href="https://github.com/nestjs/nest/tree/master/sample/32-graphql-federation-schema-first/users-application">↗ schema first</a></p>
<h2 id="federated-example-posts">페더레이션 예제 — 게시물</h2>
<p>포스트 서비스는 <code>getPosts</code> 쿼리를 통해 집계 된 게시물을 제공하며 <code>User</code> 유형의 <code>user.posts</code> 필드를 확장합니다.</p>
<h2 id="schema-first-1">Schema를 먼저</h2>
<p>포스트 서비스는 <code>extend</code> 키워드로 표시하여 스키마의 <code>User</code> 유형을 참조합니다. <code>User</code> 타입(<code>posts</code>)에 1개의 추가 필드를 선언합니다. <code>@key</code> 지시어를 참고하여 <code>User</code> 인스턴스와 <code>@external</code> 지시어를 일치하도록 하며 <code>id</code> 필드가 다른 곳에서 관리되는 것을 나타냅니다.</p>
<pre data-lang="graphql"><code>type Post @key(fields: "id") {
  id: ID!
  title: String!
  body: String!
  user: User
}

extend type User @key(fields: "id") {
  id: ID! @external
  posts: [Post]
}

extend type Query {
  getPosts: [Post]
}</code></pre>
<p>다음 예에서 <code>PostsResolver</code>은 <code>__typename</code>을 포함하는 참조를 반환하는 <code>getUser()</code> 방법을 제공합니다. 추가 속성이 경우 <code>id</code>의 참조를 해결하기 위해 애플리케이션 필요. Gateway는 <code>__typename</code>을 사용하여 <code>User</code> 유형에 대한 책임있는 마이크로서비스를 핀 포인트하고 해당 인스턴스를 검색합니다. 참고를 해결하려면 게이트웨이는 <code>resolveReference()</code> 방법을 실행하는 사용자 서비스에 대한 요청을 보냅니다.</p>
<pre data-lang="typescript"><code>import { Query, Resolver, Parent, ResolveField } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import type { Post } from './posts.interfaces.js';

@Resolver('Post')
export class PostsResolver {
  constructor(private postsService: PostsService) {}

  @Query('getPosts')
  getPosts() {
    return this.postsService.findAll();
  }

  @ResolveField('user')
  getUser(@Parent() post: Post) {
    return { __typename: 'User', id: post.userId };
  }
}</code></pre>
<p>마지막으로, 사용자 서비스에 <code>GraphQLModule</code>을 등록합니다.</p>
<pre data-lang="typescript"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { PostsResolver } from './posts.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [PostsResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first-1">코드가 먼저</h2>
<p>먼저 <code>User</code> 엔터티티를 나타내는 클래스를 선언합니다. 다른 서비스에서 자체가 살아 있지만,이 서비스는 그것을 사용 (그리고 그것의 정의를 확장). <code>@extends</code> 및 <code>@external</code> 지시어를 참고하십시오.</p>
<pre data-lang="ts"><code>import { Directive, ObjectType, Field, ID } from '@nestjs/graphql';
import { Post } from './post.entity.js';

@ObjectType()
@Directive('@extends')
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  @Directive('@external')
  id: number;

  @Field(() =&gt; [Post])
  posts?: Post[];
}</code></pre>
<p>다음, <code>User</code> 엔티티티티의 확장에 대한 해결자를 만듭니다.</p>
<pre data-lang="ts"><code>import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private readonly postsService: PostsService) {}

  @ResolveField(() =&gt; [Post])
  public posts(@Parent() user: User): Post[] {
    return this.postsService.forAuthor(user.id);
  }
}</code></pre>
<p>그런 다음 <code>Post</code> 엔티티티티 클래스를 정의하십시오.</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { User } from './user.entity.js';

@ObjectType()
@Directive('@key(fields: "id")')
export class Post {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  title: string;

  @Field(() =&gt; Int)
  authorId: number;

  @Field(() =&gt; User)
  user?: User;
}</code></pre>
<p>그리고 그것의 결실:</p>
<pre data-lang="ts"><code>import { Query, Args, ResolveField, Resolver, Parent } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; Post)
export class PostsResolver {
  constructor(private readonly postsService: PostsService) {}

  @Query(() =&gt; Post)
  findPost(@Args('id') id: number): Post {
    return this.postsService.findOne(id);
  }

  @Query(() =&gt; [Post])
  getPosts(): Post[] {
    return this.postsService.all();
  }

  @ResolveField(() =&gt; User)
  user(@Parent() post: Post): any {
    return { __typename: 'User', id: post.authorId };
  }
}</code></pre>
<p>마지막으로 모듈에서 모든 것을 묶습니다. <code>User</code>이 (외부) 유형임을 지정하는 schema 빌드 옵션을 참고하십시오.</p>
<pre data-lang="ts"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { PostsResolver } from './posts.resolver.js';
import { UsersResolver } from './users.resolver.js';
import { PostsService } from './posts.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: true,
      buildSchemaOptions: {
        orphanedTypes: [User],
      },
    }),
  ],
  providers: [PostsResolver, UsersResolver, PostsService],
})
export class AppModule {}</code></pre>
<p>작업 예제는 코드에 사용할 수 첫째 및 스키마 첫 번째 접근. <a href="https://github.com/nestjs/nest/tree/master/sample/31-graphql-federation-code-first/posts-application">↗ code first</a> <a href="https://github.com/nestjs/nest/tree/master/sample/32-graphql-federation-schema-first/posts-application">↗ schema first</a></p>
<h2 id="federated-example-gateway">페더레이션 예제 — 게이트웨이</h2>
<p>필수 의존도를 설치하여 시작하십시오:</p>
<pre data-lang="bash"><code>$ npm install --save @apollo/gateway</code></pre>
<p>게이트웨이는 엔드포인트의 목록을 필요로 하며, 해당 스키마를 자동으로 발견합니다. 따라서 게이트웨이 구현은 코드와 스키마의 첫 번째 접근법 모두 동일합니다.</p>
<pre data-lang="typescript"><code>import { IntrospectAndCompose } from '@apollo/gateway';
import { ApolloGatewayDriver, ApolloGatewayDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloGatewayDriverConfig&gt;({
      driver: ApolloGatewayDriver,
      server: {
        // ... Apollo Server options
      },
      gateway: {
        supergraphSdl: new IntrospectAndCompose({
          subgraphs: [
            { name: 'users', url: 'http://user-service/graphql' },
            { name: 'posts', url: 'http://post-service/graphql' },
          ],
        }),
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>작업 예제는 코드에 사용할 수 첫째 및 스키마 첫 번째 접근. <a href="https://github.com/nestjs/nest/tree/master/sample/31-graphql-federation-code-first/gateway">↗ code first</a> <a href="https://github.com/nestjs/nest/tree/master/sample/32-graphql-federation-schema-first/gateway">↗ schema first</a></p>
<h2 id="federation-with-mercurius">Mercurius와 연맹</h2>
<p>필요한 의존성을 설치하여 시작하십시오.</p>
<pre data-lang="bash"><code>$ npm install --save @apollo/subgraph @nestjs/mercurius</code></pre>
<blockquote>
<p><code>@apollo/subgraph</code> 패키지는 하위 스키마 (<code>buildSubgraphSchema</code> 및 <code>printSubgraphSchema</code> 기능)를 구축해야 합니다.</p>
</blockquote>
<h2 id="schema-first-2">Schema를 먼저</h2>
<p>사용자 서비스는 간단한 schema를 제공합니다. <code>@key</code> 지시어는 <code>User</code>의 특정 인스턴스가 <code>id</code>에 의해 fetched 할 수 있는 Mercurius 쿼리 플래너를 말합니다. 또한 스키마가 <code>Query</code> 유형을 확장한다는 것을 주의하십시오.</p>
<pre data-lang="graphql"><code>type User @key(fields: "id") {
  id: ID!
  name: String!
}

extend type Query {
  getUser(id: ID!): User
}</code></pre>
<p>해결자는 <code>resolveReference()</code>이라는 추가 방법을 제공합니다. Mercurius Gateway는 관련 리소스가 <code>User</code> 인스턴스를 필요로 할 때마다이 메소드를 호출합니다. 게시물 서비스에서이 예를 볼 수 있습니다. 방법은 <code>@ResolveReference()</code> 데코레이터로 표기되어야 합니다.</p>
<pre data-lang="typescript"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { UsersService } from './users.service.js';

@Resolver('User')
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query()
  getUser(@Args('id') id: string) {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: string }) {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>마지막으로, 구성 객체의 <code>MercuriusFederationDriver</code> 드라이버와 <code>GraphQLModule</code>을 등록하여 모든 것을 와이어:</p>
<pre data-lang="typescript"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [UsersResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first-2">코드가 먼저</h2>
<p><code>User</code> 엔티티티티티에 추가하여 시작하십시오.</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  name: string;
}</code></pre>
<p>해결자는 <code>resolveReference()</code>이라는 추가 방법을 제공합니다. Mercurius Gateway는 관련 리소스가 <code>User</code> 인스턴스를 필요로 할 때마다이 메소드를 호출합니다. 게시물 서비스에서이 예를 볼 수 있습니다. 방법은 <code>@ResolveReference()</code> 데코레이터로 표기되어야 합니다.</p>
<pre data-lang="ts"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { UsersService } from './users.service.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() =&gt; User)
  getUser(@Args('id') id: number): User {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: number }): User {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>마지막으로, 구성 객체의 <code>MercuriusFederationDriver</code> 드라이버와 <code>GraphQLModule</code>을 등록하여 모든 것을 와이어:</p>
<pre data-lang="typescript"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';
import { UsersService } from './users.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      autoSchemaFile: true,
    }),
  ],
  providers: [UsersResolver, UsersService],
})
export class AppModule {}</code></pre>
<h2 id="federated-example-posts-1">페더레이션 예제 — 게시물</h2>
<p>포스트 서비스는 <code>getPosts</code> 쿼리를 통해 집계 된 게시물을 제공하며 <code>User</code> 유형의 <code>user.posts</code> 필드를 확장합니다.</p>
<h2 id="schema-first-3">Schema를 먼저</h2>
<p>포스트 서비스는 <code>extend</code> 키워드로 표시하여 스키마의 <code>User</code> 유형을 참조합니다. <code>User</code> 타입(<code>posts</code>)에 1개의 추가 필드를 선언합니다. <code>@key</code> 지시어를 참고하여 <code>User</code> 인스턴스와 <code>@external</code> 지시어를 일치하도록 하며 <code>id</code> 필드가 다른 곳에서 관리되는 것을 나타냅니다.</p>
<pre data-lang="graphql"><code>type Post @key(fields: "id") {
  id: ID!
  title: String!
  body: String!
  user: User
}

extend type User @key(fields: "id") {
  id: ID! @external
  posts: [Post]
}

extend type Query {
  getPosts: [Post]
}</code></pre>
<p>다음 예에서 <code>PostsResolver</code>은 <code>__typename</code>을 포함하는 참조를 반환하는 <code>getUser()</code> 방법을 제공합니다. 추가 속성이 경우 <code>id</code>의 참조를 해결하기 위해 애플리케이션 필요. Gateway는 <code>__typename</code>을 사용하여 <code>User</code> 유형에 대한 책임있는 마이크로서비스를 핀 포인트하고 해당 인스턴스를 검색합니다. 참고를 해결하려면 게이트웨이는 <code>resolveReference()</code> 방법을 실행하는 사용자 서비스에 대한 요청을 보냅니다.</p>
<pre data-lang="typescript"><code>import { Query, Resolver, Parent, ResolveField } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import type { Post } from './posts.interfaces.js';

@Resolver('Post')
export class PostsResolver {
  constructor(private postsService: PostsService) {}

  @Query('getPosts')
  getPosts() {
    return this.postsService.findAll();
  }

  @ResolveField('user')
  getUser(@Parent() post: Post) {
    return { __typename: 'User', id: post.userId };
  }
}</code></pre>
<p>마지막으로, 사용자 서비스에 <code>GraphQLModule</code>을 등록합니다.</p>
<pre data-lang="typescript"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { PostsResolver } from './posts.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [PostsResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first-3">코드가 먼저</h2>
<p>먼저 <code>User</code> 엔터티티를 나타내는 클래스를 선언합니다. 다른 서비스에서 자체가 살아 있지만,이 서비스는 그것을 사용 (그리고 그것의 정의를 확장). <code>@extends</code> 및 <code>@external</code> 지시어를 참고하십시오.</p>
<pre data-lang="ts"><code>import { Directive, ObjectType, Field, ID } from '@nestjs/graphql';
import { Post } from './post.entity.js';

@ObjectType()
@Directive('@extends')
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  @Directive('@external')
  id: number;

  @Field(() =&gt; [Post])
  posts?: Post[];
}</code></pre>
<p>다음, <code>User</code> 엔티티티티의 확장에 대한 해결자를 만듭니다.</p>
<pre data-lang="ts"><code>import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private readonly postsService: PostsService) {}

  @ResolveField(() =&gt; [Post])
  public posts(@Parent() user: User): Post[] {
    return this.postsService.forAuthor(user.id);
  }
}</code></pre>
<p>그런 다음 <code>Post</code> 엔티티티티 클래스를 정의하십시오.</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { User } from './user.entity.js';

@ObjectType()
@Directive('@key(fields: "id")')
export class Post {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  title: string;

  @Field(() =&gt; Int)
  authorId: number;

  @Field(() =&gt; User)
  user?: User;
}</code></pre>
<p>그리고 그것의 결실:</p>
<pre data-lang="ts"><code>import { Query, Args, ResolveField, Resolver, Parent } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; Post)
export class PostsResolver {
  constructor(private readonly postsService: PostsService) {}

  @Query(() =&gt; Post)
  findPost(@Args('id') id: number): Post {
    return this.postsService.findOne(id);
  }

  @Query(() =&gt; [Post])
  getPosts(): Post[] {
    return this.postsService.all();
  }

  @ResolveField(() =&gt; User)
  user(@Parent() post: Post): any {
    return { __typename: 'User', id: post.authorId };
  }
}</code></pre>
<p>마지막으로 모듈에서 모든 것을 묶습니다. <code>User</code>이 (외부) 유형임을 지정하는 schema 빌드 옵션을 참고하십시오.</p>
<pre data-lang="ts"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { PostsResolver } from './posts.resolver.js';
import { UsersResolver } from './users.resolver.js';
import { PostsService } from './posts.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      autoSchemaFile: true,
      buildSchemaOptions: {
        orphanedTypes: [User],
      },
    }),
  ],
  providers: [PostsResolver, UsersResolver, PostsService],
})
export class AppModule {}</code></pre>
<h2 id="federated-example-gateway-1">페더레이션 예제 — 게이트웨이</h2>
<p>필수 의존도를 설치하여 시작하십시오:</p>
<pre data-lang="bash"><code>$ npm install --save @mercuriusjs/gateway</code></pre>
<p>게이트웨이는 엔드포인트의 목록을 필요로 하며, 해당 스키마를 자동으로 발견합니다. 따라서 게이트웨이 구현은 코드와 스키마의 첫 번째 접근법 모두 동일합니다.</p>
<pre data-lang="typescript"><code>import {
  MercuriusGatewayDriver,
  MercuriusGatewayDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusGatewayDriverConfig&gt;({
      driver: MercuriusGatewayDriver,
      gateway: {
        services: [
          { name: 'users', url: 'http://user-service/graphql' },
          { name: 'posts', url: 'http://post-service/graphql' },
        ],
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="federation-2">연맹 2.</h2>
<p><a href="https://www.apollographql.com/docs/federation/federation-2/new-in-federation-2">Apollo docs</a>에 따르면, Federation 2는 원래 Apollo Federation (이 섹션에서 연맹 1라고 함)의 개발자 경험을 향상시키고 대부분의 원본 슈퍼와 호환됩니다.</p>
<blockquote>
<p>경고 Mercurius는 완전히 지지 연맹 2를지지 않습니다. 연맹 2를 지원하는 하위 파일 라이브러리의 아폴로의 목록을 참조하십시오. <a href="https://www.apollographql.com/docs/federation/supported-subgraphs#javascript--typescript">↗ subgraph libraries that support Federation 2</a></p>
</blockquote>
<p>다음 섹션에서 우리는 연맹 2에 이전 예를 업그레이드 할 것입니다.</p>
<h2 id="federated-example-users">페더레이션 예제 — 사용자</h2>
<p>연맹 2에서는, 엔티티티는 하위 그래프가 없습니다. 그래서 <code>Query</code>을 확장 할 필요가 없습니다. 자세한 내용은 Apollo Federation 2 docs의 엔티티티티 주제를 참조하십시오. <a href="https://www.apollographql.com/docs/federation/federation-2/new-in-federation-2#entities">↗ entities topic</a></p>
<h2 id="schema-first-4">Schema를 먼저</h2>
<p>schema에서 <code>extend</code> 키워드를 제거하십시오. 연맹 2에 선택하려면 스키마는 <code>@link</code> 지시와 함께 사용하는 훈계 지침을 가져올 수도 있습니다.</p>
<pre data-lang="graphql"><code>extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

type User @key(fields: "id") {
  id: ID!
  name: String!
}

type Query {
  getUser(id: ID!): User
}</code></pre>
<h2 id="code-first-4">코드가 먼저</h2>
<p>연맹 2을 사용하려면 <code>autoSchemaFile</code> 옵션에서 연맹 버전의 연맹을 지정합니다. Nest를 추가하면 생성 된 스코마에 <code>@link</code> 지시어를 추가합니다.</p>
<pre data-lang="ts"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';
import { UsersService } from './users.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: {
        federation: 2,
      },
    }),
  ],
  providers: [UsersResolver, UsersService],
})
export class AppModule {}</code></pre>
<h2 id="federated-example-posts-2">페더레이션 예제 — 게시물</h2>
<p>동일한 이유를 들어, <code>User</code>과 <code>Query</code>를 확장 할 필요가 없습니다.</p>
<h2 id="schema-first-5">Schema를 먼저</h2>
<p><code>extend</code> 키워드를 제거하고 스키마에서 <code>@external</code> 지시어를 제거하고 <code>@link</code> 지시어를 추가한다.</p>
<pre data-lang="graphql"><code>extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

type Post @key(fields: "id") {
  id: ID!
  title: String!
  body: String!
  user: User
}

type User @key(fields: "id") {
  id: ID!
  posts: [Post]
}

type Query {
  getPosts: [Post]
}</code></pre>
<h2 id="code-first-5">코드가 먼저</h2>
<p><code>User</code> 엔티티티티가 더 이상 확장되지 않기 때문에 <code>@extends</code> 및 <code>@external</code> 지침을 <code>User</code>에서 제거하십시오.</p>
<pre data-lang="ts"><code>import { Directive, ObjectType, Field, ID } from '@nestjs/graphql';
import { Post } from './post.entity.js';

@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  id: number;

  @Field(() =&gt; [Post])
  posts?: Post[];
}</code></pre>
<p>사용자 서비스에서, <code>GraphQLModule</code>을 사용하여 Federation 2를 구성:</p>
<pre data-lang="ts"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { PostsResolver } from './posts.resolver.js';
import { UsersResolver } from './users.resolver.js';
import { PostsService } from './posts.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: {
        federation: 2,
      },
      buildSchemaOptions: {
        orphanedTypes: [User],
      },
    }),
  ],
  providers: [PostsResolver, UsersResolver, PostsService],
})
export class AppModule {}</code></pre>
<h2 id="hiding-operations-from-the-supergraph">슈퍼그래프에서 Hiding 작업</h2>
<p>하위 그래프가 여전히 봉사하면서, 의문, 의문 또는 필드를 유지하려면, 연맹 2의 <code>@inaccessible</code> 지침을 표시하십시오. 코드로 첫 번째 접근법으로 <code>@Directive()</code> 데코레이터를 사용합니다.</p>
<pre data-lang="typescript"><code>@Query(() =&gt; Int)
@Directive('@inaccessible')
internalStats() {
  return this.statsService.count();
}</code></pre>
<p>작업은 하위에 실행할 수 있으며 <code>_service { sdl }</code>에 나열되지만 구성은 클라이언트가 볼 수 있는 슈퍼 스키마에서 나옵니다.</p>
`,
  en: `<p>Federation lets you split a monolithic GraphQL server into independent microservices. It consists of two components: a gateway and one or more federated microservices. Each microservice holds part of the schema, and the gateway merges the schemas into a single schema that clients consume.</p>
<p>As described in <a href="https://blog.apollographql.com/apollo-federation-f260cf525d21">Apollo's introduction to federation</a>, federation is designed around these core principles:</p>
<ul>
<li>Building a graph should be <strong>declarative.</strong> With federation, you compose a graph declaratively from within your schema instead of writing imperative schema stitching code.</li>
<li>Code should be separated by <strong>concern</strong>, not by types. Often no single team controls every aspect of an important type like a User or Product, so the definition of these types should be distributed across teams and codebases, rather than centralized.</li>
<li>The graph should be simple for clients to consume. Together, federated services can form a complete, product-focused graph that accurately reflects how it's being consumed on the client.</li>
<li>It's just <strong>GraphQL</strong>, using only spec-compliant features of the language. Any language, not just JavaScript, can implement federation.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> Subgraphs built with <code>ApolloFederationDriver</code> or <code>MercuriusFederationDriver</code> support subscriptions (with the <code>subscriptions</code> option for Apollo, or <code>subscription: true</code> for Mercurius). The Apollo Gateway (<code>ApolloGatewayDriver</code>) does not forward subscriptions to subgraphs, so to expose them through a single federated endpoint, use a router that supports federated subscriptions, such as Apollo Router, or the Mercurius gateway (set <code>subscription: true</code> on the gateway and <code>wsUrl</code> for each service).</p>
</blockquote>
<p>In the following sections, we'll set up a demo application that consists of a gateway and two federated endpoints: a Users service and a Posts service.</p>
<h2 id="federation-with-apollo">Federation with Apollo</h2>
<p>Start by installing the required dependencies:</p>
<pre data-lang="bash"><code>$ npm install --save @apollo/subgraph</code></pre>
<h2 id="schema-first">Schema first</h2>
<p>The Users service provides a simple schema. The <code>@key</code> directive tells the Apollo query planner that a particular instance of <code>User</code> can be fetched by its <code>id</code>. Also note that the schema extends the <code>Query</code> type.</p>
<pre data-lang="graphql"><code>type User @key(fields: "id") {
  id: ID!
  name: String!
}

extend type Query {
  getUser(id: ID!): User
}</code></pre>
<p>The resolver provides one additional method named <code>resolveReference()</code>. The Apollo gateway calls this method whenever a related resource requires a <code>User</code> instance. You'll see an example of this in the Posts service later. The method must be annotated with the <code>@ResolveReference()</code> decorator.</p>
<pre data-lang="typescript"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { UsersService } from './users.service.js';

@Resolver('User')
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query()
  getUser(@Args('id') id: string) {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: string }) {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>Finally, wire everything up by registering the <code>GraphQLModule</code> with the <code>ApolloFederationDriver</code> driver in the configuration object:</p>
<pre data-lang="typescript"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [UsersResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first">Code first</h2>
<p>Start by adding some extra decorators to the <code>User</code> entity:</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  name: string;
}</code></pre>
<p>The resolver provides one additional method named <code>resolveReference()</code>. The Apollo gateway calls this method whenever a related resource requires a <code>User</code> instance. You'll see an example of this in the Posts service later. The method must be annotated with the <code>@ResolveReference()</code> decorator.</p>
<pre data-lang="ts"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { UsersService } from './users.service.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() =&gt; User)
  getUser(@Args('id') id: number): User {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: number }): User {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>Finally, wire everything up by registering the <code>GraphQLModule</code> with the <code>ApolloFederationDriver</code> driver in the configuration object:</p>
<pre data-lang="typescript"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';
import { UsersService } from './users.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: true,
    }),
  ],
  providers: [UsersResolver, UsersService],
})
export class AppModule {}</code></pre>
<p>Working examples are available for the <a href="https://github.com/nestjs/nest/tree/master/sample/31-graphql-federation-code-first/users-application">code first</a> and <a href="https://github.com/nestjs/nest/tree/master/sample/32-graphql-federation-schema-first/users-application">schema first</a> approaches.</p>
<h2 id="federated-example-posts">Federated example: Posts</h2>
<p>The Posts service serves aggregated posts through the <code>getPosts</code> query, and also extends the <code>User</code> type with a <code>user.posts</code> field.</p>
<h2 id="schema-first-1">Schema first</h2>
<p>The Posts service references the <code>User</code> type in its schema by marking it with the <code>extend</code> keyword. It also declares one additional field on the <code>User</code> type (<code>posts</code>). Note the <code>@key</code> directive, used to match <code>User</code> instances, and the <code>@external</code> directive, which indicates that the <code>id</code> field is managed elsewhere.</p>
<pre data-lang="graphql"><code>type Post @key(fields: "id") {
  id: ID!
  title: String!
  body: String!
  user: User
}

extend type User @key(fields: "id") {
  id: ID! @external
  posts: [Post]
}

extend type Query {
  getPosts: [Post]
}</code></pre>
<p>In the following example, the <code>PostsResolver</code> provides a <code>getUser()</code> method that returns a reference containing <code>__typename</code> plus any additional properties your application needs to resolve the reference, in this case <code>id</code>. The gateway uses <code>__typename</code> to pinpoint the microservice responsible for the <code>User</code> type and retrieve the corresponding instance. To resolve the reference, the gateway sends a request to the Users service described above, which executes its <code>resolveReference()</code> method.</p>
<pre data-lang="typescript"><code>import { Query, Resolver, Parent, ResolveField } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import type { Post } from './posts.interfaces.js';

@Resolver('Post')
export class PostsResolver {
  constructor(private postsService: PostsService) {}

  @Query('getPosts')
  getPosts() {
    return this.postsService.findAll();
  }

  @ResolveField('user')
  getUser(@Parent() post: Post) {
    return { __typename: 'User', id: post.userId };
  }
}</code></pre>
<p>Lastly, register the <code>GraphQLModule</code>, as in the Users service.</p>
<pre data-lang="typescript"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { PostsResolver } from './posts.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [PostsResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first-1">Code first</h2>
<p>First, declare a class representing the <code>User</code> entity. Although the entity itself lives in another service, this service uses it (and extends its definition). Note the <code>@extends</code> and <code>@external</code> directives.</p>
<pre data-lang="ts"><code>import { Directive, ObjectType, Field, ID } from '@nestjs/graphql';
import { Post } from './post.entity.js';

@ObjectType()
@Directive('@extends')
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  @Directive('@external')
  id: number;

  @Field(() =&gt; [Post])
  posts?: Post[];
}</code></pre>
<p>Next, create the resolver for the extension of the <code>User</code> entity:</p>
<pre data-lang="ts"><code>import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private readonly postsService: PostsService) {}

  @ResolveField(() =&gt; [Post])
  public posts(@Parent() user: User): Post[] {
    return this.postsService.forAuthor(user.id);
  }
}</code></pre>
<p>Then define the <code>Post</code> entity class:</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { User } from './user.entity.js';

@ObjectType()
@Directive('@key(fields: "id")')
export class Post {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  title: string;

  @Field(() =&gt; Int)
  authorId: number;

  @Field(() =&gt; User)
  user?: User;
}</code></pre>
<p>And its resolver:</p>
<pre data-lang="ts"><code>import { Query, Args, ResolveField, Resolver, Parent } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; Post)
export class PostsResolver {
  constructor(private readonly postsService: PostsService) {}

  @Query(() =&gt; Post)
  findPost(@Args('id') id: number): Post {
    return this.postsService.findOne(id);
  }

  @Query(() =&gt; [Post])
  getPosts(): Post[] {
    return this.postsService.all();
  }

  @ResolveField(() =&gt; User)
  user(@Parent() post: Post): any {
    return { __typename: 'User', id: post.authorId };
  }
}</code></pre>
<p>Finally, tie everything together in a module. Note the schema build options, which specify that <code>User</code> is an orphaned (external) type.</p>
<pre data-lang="ts"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { PostsResolver } from './posts.resolver.js';
import { UsersResolver } from './users.resolver.js';
import { PostsService } from './posts.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: true,
      buildSchemaOptions: {
        orphanedTypes: [User],
      },
    }),
  ],
  providers: [PostsResolver, UsersResolver, PostsService],
})
export class AppModule {}</code></pre>
<p>Working examples are available for the <a href="https://github.com/nestjs/nest/tree/master/sample/31-graphql-federation-code-first/posts-application">code first</a> and <a href="https://github.com/nestjs/nest/tree/master/sample/32-graphql-federation-schema-first/posts-application">schema first</a> approaches.</p>
<h2 id="federated-example-gateway">Federated example: Gateway</h2>
<p>Start by installing the required dependency:</p>
<pre data-lang="bash"><code>$ npm install --save @apollo/gateway</code></pre>
<p>The gateway requires a list of endpoints, and it discovers the corresponding schemas automatically. Therefore, the gateway implementation is the same for both the code first and schema first approaches.</p>
<pre data-lang="typescript"><code>import { IntrospectAndCompose } from '@apollo/gateway';
import { ApolloGatewayDriver, ApolloGatewayDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloGatewayDriverConfig&gt;({
      driver: ApolloGatewayDriver,
      server: {
        // ... Apollo Server options
      },
      gateway: {
        supergraphSdl: new IntrospectAndCompose({
          subgraphs: [
            { name: 'users', url: 'http://user-service/graphql' },
            { name: 'posts', url: 'http://post-service/graphql' },
          ],
        }),
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<p>Working examples are available for the <a href="https://github.com/nestjs/nest/tree/master/sample/31-graphql-federation-code-first/gateway">code first</a> and <a href="https://github.com/nestjs/nest/tree/master/sample/32-graphql-federation-schema-first/gateway">schema first</a> approaches.</p>
<h2 id="federation-with-mercurius">Federation with Mercurius</h2>
<p>Start by installing the required dependencies:</p>
<pre data-lang="bash"><code>$ npm install --save @apollo/subgraph @nestjs/mercurius</code></pre>
<blockquote>
<p><strong>Note</strong> The <code>@apollo/subgraph</code> package is required to build a subgraph schema (the <code>buildSubgraphSchema</code> and <code>printSubgraphSchema</code> functions).</p>
</blockquote>
<h2 id="schema-first-2">Schema first</h2>
<p>The Users service provides a simple schema. The <code>@key</code> directive tells the Mercurius query planner that a particular instance of <code>User</code> can be fetched by its <code>id</code>. Also note that the schema extends the <code>Query</code> type.</p>
<pre data-lang="graphql"><code>type User @key(fields: "id") {
  id: ID!
  name: String!
}

extend type Query {
  getUser(id: ID!): User
}</code></pre>
<p>The resolver provides one additional method named <code>resolveReference()</code>. The Mercurius gateway calls this method whenever a related resource requires a <code>User</code> instance. You'll see an example of this in the Posts service later. The method must be annotated with the <code>@ResolveReference()</code> decorator.</p>
<pre data-lang="typescript"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { UsersService } from './users.service.js';

@Resolver('User')
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query()
  getUser(@Args('id') id: string) {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: string }) {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>Finally, wire everything up by registering the <code>GraphQLModule</code> with the <code>MercuriusFederationDriver</code> driver in the configuration object:</p>
<pre data-lang="typescript"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [UsersResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first-2">Code first</h2>
<p>Start by adding some extra decorators to the <code>User</code> entity:</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  name: string;
}</code></pre>
<p>The resolver provides one additional method named <code>resolveReference()</code>. The Mercurius gateway calls this method whenever a related resource requires a <code>User</code> instance. You'll see an example of this in the Posts service later. The method must be annotated with the <code>@ResolveReference()</code> decorator.</p>
<pre data-lang="ts"><code>import { Args, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { UsersService } from './users.service.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() =&gt; User)
  getUser(@Args('id') id: number): User {
    return this.usersService.findById(id);
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: number }): User {
    return this.usersService.findById(reference.id);
  }
}</code></pre>
<p>Finally, wire everything up by registering the <code>GraphQLModule</code> with the <code>MercuriusFederationDriver</code> driver in the configuration object:</p>
<pre data-lang="typescript"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';
import { UsersService } from './users.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      autoSchemaFile: true,
    }),
  ],
  providers: [UsersResolver, UsersService],
})
export class AppModule {}</code></pre>
<h2 id="federated-example-posts-1">Federated example: Posts</h2>
<p>The Posts service serves aggregated posts through the <code>getPosts</code> query, and also extends the <code>User</code> type with a <code>user.posts</code> field.</p>
<h2 id="schema-first-3">Schema first</h2>
<p>The Posts service references the <code>User</code> type in its schema by marking it with the <code>extend</code> keyword. It also declares one additional field on the <code>User</code> type (<code>posts</code>). Note the <code>@key</code> directive, used to match <code>User</code> instances, and the <code>@external</code> directive, which indicates that the <code>id</code> field is managed elsewhere.</p>
<pre data-lang="graphql"><code>type Post @key(fields: "id") {
  id: ID!
  title: String!
  body: String!
  user: User
}

extend type User @key(fields: "id") {
  id: ID! @external
  posts: [Post]
}

extend type Query {
  getPosts: [Post]
}</code></pre>
<p>In the following example, the <code>PostsResolver</code> provides a <code>getUser()</code> method that returns a reference containing <code>__typename</code> plus any additional properties your application needs to resolve the reference, in this case <code>id</code>. The gateway uses <code>__typename</code> to pinpoint the microservice responsible for the <code>User</code> type and retrieve the corresponding instance. To resolve the reference, the gateway sends a request to the Users service described above, which executes its <code>resolveReference()</code> method.</p>
<pre data-lang="typescript"><code>import { Query, Resolver, Parent, ResolveField } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import type { Post } from './posts.interfaces.js';

@Resolver('Post')
export class PostsResolver {
  constructor(private postsService: PostsService) {}

  @Query('getPosts')
  getPosts() {
    return this.postsService.findAll();
  }

  @ResolveField('user')
  getUser(@Parent() post: Post) {
    return { __typename: 'User', id: post.userId };
  }
}</code></pre>
<p>Lastly, register the <code>GraphQLModule</code>, as in the Users service.</p>
<pre data-lang="typescript"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { PostsResolver } from './posts.resolver.js';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      typePaths: ['**/*.graphql'],
    }),
  ],
  providers: [PostsResolver],
})
export class AppModule {}</code></pre>
<h2 id="code-first-3">Code first</h2>
<p>First, declare a class representing the <code>User</code> entity. Although the entity itself lives in another service, this service uses it (and extends its definition). Note the <code>@extends</code> and <code>@external</code> directives.</p>
<pre data-lang="ts"><code>import { Directive, ObjectType, Field, ID } from '@nestjs/graphql';
import { Post } from './post.entity.js';

@ObjectType()
@Directive('@extends')
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  @Directive('@external')
  id: number;

  @Field(() =&gt; [Post])
  posts?: Post[];
}</code></pre>
<p>Next, create the resolver for the extension of the <code>User</code> entity:</p>
<pre data-lang="ts"><code>import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; User)
export class UsersResolver {
  constructor(private readonly postsService: PostsService) {}

  @ResolveField(() =&gt; [Post])
  public posts(@Parent() user: User): Post[] {
    return this.postsService.forAuthor(user.id);
  }
}</code></pre>
<p>Then define the <code>Post</code> entity class:</p>
<pre data-lang="ts"><code>import { Directive, Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { User } from './user.entity.js';

@ObjectType()
@Directive('@key(fields: "id")')
export class Post {
  @Field(() =&gt; ID)
  id: number;

  @Field()
  title: string;

  @Field(() =&gt; Int)
  authorId: number;

  @Field(() =&gt; User)
  user?: User;
}</code></pre>
<p>And its resolver:</p>
<pre data-lang="ts"><code>import { Query, Args, ResolveField, Resolver, Parent } from '@nestjs/graphql';
import { PostsService } from './posts.service.js';
import { Post } from './post.entity.js';
import { User } from './user.entity.js';

@Resolver(() =&gt; Post)
export class PostsResolver {
  constructor(private readonly postsService: PostsService) {}

  @Query(() =&gt; Post)
  findPost(@Args('id') id: number): Post {
    return this.postsService.findOne(id);
  }

  @Query(() =&gt; [Post])
  getPosts(): Post[] {
    return this.postsService.all();
  }

  @ResolveField(() =&gt; User)
  user(@Parent() post: Post): any {
    return { __typename: 'User', id: post.authorId };
  }
}</code></pre>
<p>Finally, tie everything together in a module. Note the schema build options, which specify that <code>User</code> is an orphaned (external) type.</p>
<pre data-lang="ts"><code>import {
  MercuriusFederationDriver,
  MercuriusFederationDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { PostsResolver } from './posts.resolver.js';
import { UsersResolver } from './users.resolver.js';
import { PostsService } from './posts.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusFederationDriverConfig&gt;({
      driver: MercuriusFederationDriver,
      autoSchemaFile: true,
      buildSchemaOptions: {
        orphanedTypes: [User],
      },
    }),
  ],
  providers: [PostsResolver, UsersResolver, PostsService],
})
export class AppModule {}</code></pre>
<h2 id="federated-example-gateway-1">Federated example: Gateway</h2>
<p>Start by installing the required dependency:</p>
<pre data-lang="bash"><code>$ npm install --save @mercuriusjs/gateway</code></pre>
<p>The gateway requires a list of endpoints, and it discovers the corresponding schemas automatically. Therefore, the gateway implementation is the same for both the code first and schema first approaches.</p>
<pre data-lang="typescript"><code>import {
  MercuriusGatewayDriver,
  MercuriusGatewayDriverConfig,
} from '@nestjs/mercurius';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

@Module({
  imports: [
    GraphQLModule.forRoot&lt;MercuriusGatewayDriverConfig&gt;({
      driver: MercuriusGatewayDriver,
      gateway: {
        services: [
          { name: 'users', url: 'http://user-service/graphql' },
          { name: 'posts', url: 'http://post-service/graphql' },
        ],
      },
    }),
  ],
})
export class AppModule {}</code></pre>
<h2 id="federation-2">Federation 2</h2>
<p>According to the <a href="https://www.apollographql.com/docs/federation/federation-2/new-in-federation-2">Apollo docs</a>, Federation 2 improves the developer experience of the original Apollo Federation (called Federation 1 in this section) and is backward compatible with most original supergraphs.</p>
<blockquote>
<p><strong>Warning</strong> Mercurius doesn't fully support Federation 2. See Apollo's list of <a href="https://www.apollographql.com/docs/federation/supported-subgraphs#javascript--typescript">subgraph libraries that support Federation 2</a>.</p>
</blockquote>
<p>In the following sections, we'll upgrade the previous example to Federation 2.</p>
<h2 id="federated-example-users">Federated example: Users</h2>
<p>In Federation 2, entities have no originating subgraph, so you no longer need to extend <code>Query</code>. For more details, see the <a href="https://www.apollographql.com/docs/federation/federation-2/new-in-federation-2#entities">entities topic</a> in the Apollo Federation 2 docs.</p>
<h2 id="schema-first-4">Schema first</h2>
<p>Remove the <code>extend</code> keyword from the schema. To opt in to Federation 2, the schema must also import the federation directives it uses with the <code>@link</code> directive:</p>
<pre data-lang="graphql"><code>extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

type User @key(fields: "id") {
  id: ID!
  name: String!
}

type Query {
  getUser(id: ID!): User
}</code></pre>
<h2 id="code-first-4">Code first</h2>
<p>To use Federation 2, specify the federation version in the <code>autoSchemaFile</code> option. Nest then adds the <code>@link</code> directive to the generated schema for you.</p>
<pre data-lang="ts"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { UsersResolver } from './users.resolver.js';
import { UsersService } from './users.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: {
        federation: 2,
      },
    }),
  ],
  providers: [UsersResolver, UsersService],
})
export class AppModule {}</code></pre>
<h2 id="federated-example-posts-2">Federated example: Posts</h2>
<p>For the same reason, you no longer need to extend <code>User</code> and <code>Query</code>.</p>
<h2 id="schema-first-5">Schema first</h2>
<p>Remove the <code>extend</code> keyword and the <code>@external</code> directive from the schema, and add the <code>@link</code> directive:</p>
<pre data-lang="graphql"><code>extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

type Post @key(fields: "id") {
  id: ID!
  title: String!
  body: String!
  user: User
}

type User @key(fields: "id") {
  id: ID!
  posts: [Post]
}

type Query {
  getPosts: [Post]
}</code></pre>
<h2 id="code-first-5">Code first</h2>
<p>Because the <code>User</code> entity is no longer extended, remove the <code>@extends</code> and <code>@external</code> directives from <code>User</code>:</p>
<pre data-lang="ts"><code>import { Directive, ObjectType, Field, ID } from '@nestjs/graphql';
import { Post } from './post.entity.js';

@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() =&gt; ID)
  id: number;

  @Field(() =&gt; [Post])
  posts?: Post[];
}</code></pre>
<p>As in the Users service, configure the <code>GraphQLModule</code> to use Federation 2:</p>
<pre data-lang="ts"><code>import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { User } from './user.entity.js';
import { PostsResolver } from './posts.resolver.js';
import { UsersResolver } from './users.resolver.js';
import { PostsService } from './posts.service.js'; // Not included in this example

@Module({
  imports: [
    GraphQLModule.forRoot&lt;ApolloFederationDriverConfig&gt;({
      driver: ApolloFederationDriver,
      autoSchemaFile: {
        federation: 2,
      },
      buildSchemaOptions: {
        orphanedTypes: [User],
      },
    }),
  ],
  providers: [PostsResolver, UsersResolver, PostsService],
})
export class AppModule {}</code></pre>
<h2 id="hiding-operations-from-the-supergraph">Hiding operations from the supergraph</h2>
<p>To keep a query, mutation or field out of the public supergraph API while the subgraph still serves it, mark it with Federation 2's <code>@inaccessible</code> directive. With the code first approach, use the <code>@Directive()</code> decorator:</p>
<pre data-lang="typescript"><code>@Query(() =&gt; Int)
@Directive('@inaccessible')
internalStats() {
  return this.statsService.count();
}</code></pre>
<p>The operation stays executable on the subgraph and is listed in its <code>_service { sdl }</code>, but composition leaves it out of the supergraph schema that clients see.</p>
`
})
