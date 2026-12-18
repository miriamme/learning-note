registerDocument("/tutorials/graphql-api", {
  ko: `<p>NestJS, Apollo 및 PostgreSQL을 가진 Node.js 및 TypeScript에 GraphQL API를 빌드하십시오. 일괄된 해결자, 서명인, 오류 코드 및 구독.</p>
<p>API는 블로그를 제공합니다 : 사용자는 게시물을 작성하고, 게시 할 때까지 초안으로 유지하고, 다른 게시물에 대한 의견을합니다. GraphQL 서버는 몇 분이 시작되고 대부분의 예제는 거기 중지합니다. 이 튜토리얼은 그들이 떠나는 것에 그 시간을 소비: Nest를 짓는 N+1 쿼리, 필드 아무도 생각을 통해 누출 초안, 클라이언트가 출발을 말할 수없는 오류, 및 웹소켓은 모든 HTTP 요청을 얻고 체크를 건너 뛰는.</p>
<p>결국, API는:</p>
<ul>
<li>TypeScript 클래스에서 스키마를 생성 (코드 첫째), Node Server에서 Node Adapter에 제공. <a href="#/graphql/quick-start#code-first">↗ code first</a></li>
<li>사용자가, 게시물 및 코멘트를 유지 PostgreSQL을 통해 <a href="#/data/drizzle">Drizzle</a>, 그리고 페이지를 통해 게시물을 cursor.</li>
<li>일괄 처리에 배열 된 필드를로드하므로 SQL 쿼리의 수는 목록으로 성장하지 않습니다.</li>
<li>mutations 및 <a href="#/security/authentication">@nestjs/authentication</a> : 액세스 토큰 및 회전 토큰을 새로 고침하십시오.</li>
<li>모든 경로와 이메일 주소를 통해 저자에 초안을 표시하십시오.</li>
<li>클라이언트가 (<code>UNAUTHENTICATED</code>, <code>FORBIDDEN</code>, <code>BAD_USER_INPUT</code>, <code>NOT_FOUND</code>)에서 행동 할 수 있으며 생산에 예상치 못한 오류를 숨길 수 있습니다.</li>
<li><code>graphql-ws</code>에 서명 한 가입자에 새로운 의견을 밀어.</li>
<li>PostgreSQL에 대한 테스트에서 HTTP와 실제 WebSocket을 통해 테스트합니다.</li>
</ul>
<p>이 작업은, 그리고 각 하나를 추가하는 섹션:</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>posts</code>, <code>post</code>, <code>createPost</code>, <code>updatePost</code>, <code>publishPost</code>, <code>addComment</code></td>
<td><a href="#/tutorials/graphql-api#read-and-write-posts">게시물을 읽고 작성합니다.</a></td>
</tr>
<tr>
<td><code>Post.author</code>, <code>Post.comments</code>, <code>User.posts</code>, <code>User.email</code>, <code>me</code></td>
<td><a href="#/tutorials/graphql-api#batch-nested-fields-with-dataloader">DataLoader와 함께 배치 된 필드</a></td>
</tr>
<tr>
<td><code>signUp</code>, <code>signIn</code>, <code>refreshToken</code></td>
<td><a href="#/tutorials/graphql-api#sign-users-in-with-mutations">mutations로 로그인 사용자</a></td>
</tr>
<tr>
<td><code>commentAdded</code></td>
<td><a href="#/tutorials/graphql-api#push-new-comments-with-subscriptions">구독과 새로운 의견을 밀어.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-graphql-api로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-graphql-api">↗ nestjs/example-graphql-api</a></p>
</blockquote>
<p>Node.js 22.18 이상이 필요하며, 구독 스크립트의 TypeScript를 직접 실행하고, 로컬로 PostgreSQL을 실행하기 위해 WebSocket 클라이언트를 내장하고 있습니다.</p>
<h2 id="create-the-project">프로젝트를 만듭니다.</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하여 프로젝트를 만듭니다. <code>--minimal</code>은 코드가 하나의 파일인 애플리케이션을 생성한다. 이 튜토리얼은 대체한다. <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, 그 파일로 와이어를 설치합니다. 애플리케이션의 자체 파일이 유지됩니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new blog-api --minimal
$ cd blog-api</code></pre>
<p>Express의 <a href="#/http/performance#node-adapter">Node 어댑터</a>를 설치하면 GraphQL 패키지, DataLoader, class-validator 및 구성, 데이터베이스, sign-in 및 rate limiting의 패키지가 제한됩니다.</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node @nestjs/graphql @nestjs/apollo @apollo/server @as-integrations/express5 graphql graphql-ws graphql-subscriptions dataloader class-validator class-transformer zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Apollo 드라이버는 Node 어댑터에서 GraphQL을 통해 GraphQL를 제공합니다. 이 요청과 응답은 Express API가 있습니다. <code>@as-integrations/express5</code> 없이는 <code>The "@as-integrations/express5" package is missing</code>로 시작되는 애플리케이션이 중지됩니다. <code>@nestjs/graphql</code>는 이미 <code>graphql-ws</code>에 달려 있습니다. 테스트 및 스크립트는 클라이언트를 가져옵니다.</p>
<p><code>src/main.ts</code> 삭제: 애플리케이션을 새 것을 작성합니다. 컨테이너에서 PostgreSQL을 시작합니다. <a href="#/tutorials/graphql-api#assemble-the-application">↗ Assemble the application</a></p>
<pre data-lang="bash"><code>$ docker run -d --name blog-db -e POSTGRES_PASSWORD=blog -e POSTGRES_DB=blog -p 5432:5432 postgres:17</code></pre>
<p>프로젝트의 루트 디렉터리에 <code>.env</code> 파일을 작성, <code>ConfigModule</code> 및 <code>drizzle-kit</code> 읽기 :</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:blog@localhost:5432/blog
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>구성은 다른 튜토리얼에서 <code>ConfigModule</code>이 시작되는 Zod 스키마입니다. 이 애플리케이션은 변수가 누락되거나 변형 될 때 시작을 거부합니다. <a href="#/tutorials/rest-api-jwt-authentication#store-notes-in-postgresql">↗ other tutorials</a></p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // Signs the access tokens: at least 32 bytes.
  JWT_SECRET: z.string().min(32),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<h2 id="store-the-blog-in-postgresql">PostgreSQL에서 블로그를 저장합니다.</h2>
<p>Drizzle의 스키마 언어에서 테이블. 새로 고침_tokens는 튜토리얼 1에서 같은 토큰을 새로 고침하는 것을 계속 <code>@nestjs/authentication</code>는 다음과 같습니다. <a href="#/tutorials/rest-api-jwt-authentication#store-the-refresh-tokens">↗ tutorial 1</a></p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

// Milliseconds, like a JavaScript Date: a cursor holds the exact value it compares with.
const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date', precision: 3 });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const posts = pgTable(
  'posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    body: text('body').notNull(),
    // Null while the post is a draft.
    publishedAt: at('published_at'),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // The published list, newest first, with the id as the tiebreaker.
    index('posts_published_at_id_idx').on(table.publishedAt.desc(), table.id.desc()),
    index('posts_author_id_created_at_idx').on(table.authorId, table.createdAt),
  ],
);

export const comments = pgTable(
  'comments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    postId: uuid('post_id')
      .notNull()
      .references(() =&gt; posts.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('comments_post_id_created_at_idx').on(table.postId, table.createdAt)],
);

// What @nestjs/authentication keeps for refresh tokens, stored by their SHA-256.
export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: text('id').primaryKey(),
    familyId: text('family_id').notNull(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    familyExpiresAt: at('family_expires_at').notNull(),
    usedAt: at('used_at'),
    // A family is revoked when any of its tokens is.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

export type UserRow = typeof users.$inferSelect;
export type PostRow = typeof posts.$inferSelect;
export type CommentRow = typeof comments.$inferSelect;</code></pre>
<p>초안은 <code>publishedAt</code>없이 게시물입니다. PostgreSQL은 기본적으로 마이크로 초를 유지하고, JavaScript <code>Date</code> 밀리 초는, 그래서 타임 스탬프는 3의 정밀도가 있습니다: 커서는 정확히 값이 비교되어 있습니다. 프로젝트의 루트 디렉터리에 <code>drizzle.config.ts</code>를 추가하십시오.</p>
<pre data-lang='typescript title="drizzle.config.ts"'><code>import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>스키마에서 첫 번째 마이그레이션을 생성하고 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조)를 적용합니다:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=init
$ npx drizzle-kit migrate</code></pre>
<h2 id="define-the-schema-in-typescript">TypeScript의 스키마를 정의합니다.</h2>
<p>코드에서 첫 번째 접근 방식, Nest는 클래스와 데코레이터에서 GraphQL 스키마를 생성합니다 (물자 유형 참조). 사용자 : <a href="#/graphql/resolvers#object-types">↗ Object types</a></p>
<pre data-lang='typescript title="src/users/user.model"'><code>import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  name: string;

  // Not a @Field: UsersResolver adds it to the schema, for the user themselves only.
  email: string;

  @Field()
  createdAt: Date;
}</code></pre>
<p><code>email</code>은 재산이지만 필드가 아닙니다. 스키마에 넣어있는 체크 인 필드 결실자 만 있습니다. 게시물 및 게시물 목록이 제공된다는 연결, 모양 릴레이 및 대부분의 클라이언트 페이지와 함께: <a href="#/tutorials/graphql-api#batch-nested-fields-with-dataloader">↗ puts it in the schema</a></p>
<pre data-lang='typescript title="src/posts/post.model"'><code>import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Post {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  title: string;

  @Field()
  body: string;

  @Field(() =&gt; Date, { nullable: true, description: 'Null while the post is a draft.' })
  publishedAt: Date | null;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  // Resolved by PostsResolver as \`author\`.
  authorId: string;
}

@ObjectType()
export class PostEdge {
  @Field()
  cursor: string;

  @Field(() =&gt; Post)
  node: Post;
}

@ObjectType()
export class PageInfo {
  @Field()
  hasNextPage: boolean;

  @Field(() =&gt; String, { nullable: true })
  endCursor: string | null;
}

@ObjectType()
export class PostConnection {
  @Field(() =&gt; [PostEdge])
  edges: PostEdge[];

  @Field(() =&gt; PageInfo)
  pageInfo: PageInfo;
}</code></pre>
<p>댓글:</p>
<pre data-lang='typescript title="src/posts/comment.model"'><code>import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Comment {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  body: string;

  @Field()
  createdAt: Date;

  postId: string;
  // Resolved by CommentsResolver as \`author\`.
  authorId: string;
}</code></pre>
<p>게시물의 저자 및 의견은이 클래스의 속성이 아닙니다. 그들은 자신의 해결사와 함께 필드입니다. 배치에로드합니다.</p>
<h3 id="validate-arguments-with-class-validator">class-validator와 함께 유효성 인수</h3>
<p>인수는 <code>@ArgsType()</code>과 <code>@InputType()</code> 클래스의 클래스 유효성 규칙이며, 글로벌 <a href="#/application/validation">Validation</a>Pipe 체크가 해결자 실행하기 전에 (예를 들어). 한 클래스는 GraphQL 유형과 규칙을 모두 정의하므로 두 개의 드리프트가 출발 할 수 없습니다. GraphQL은 잘못된 유형의 값을 거부합니다. 규칙은 UUID의 형식 또는 제목의 길이와 같은 나머지를 확인합니다.</p>
<pre data-lang='typescript title="src/posts/posts.inputs"'><code>import { ArgsType, Field, ID, InputType, Int } from '@nestjs/graphql';
import { IsOptional, IsString, IsUUID, Length, Max, MaxLength, Min, ValidateIf } from 'class-validator';

// Optional, but never null: @IsOptional() would let a null through to a NOT NULL column.
const ifSent = ValidateIf((_object, value) =&gt; value !== undefined);

@ArgsType()
export class PostArgs {
  @Field(() =&gt; ID)
  @IsUUID()
  id: string;
}

/** The size of a list, such as a post's comments. */
@ArgsType()
export class FirstArgs {
  @Field(() =&gt; Int, { defaultValue: 10 })
  @Min(1)
  @Max(50)
  first: number;
}

@ArgsType()
export class PostsArgs extends FirstArgs {
  @Field(() =&gt; String, { nullable: true, description: 'The endCursor of the previous page.' })
  @IsOptional()
  @MaxLength(100)
  after?: string | null;
}

@InputType()
export class CreatePostInput {
  @Field()
  @Length(1, 200)
  title: string;

  @Field()
  @MaxLength(50_000)
  body: string;
}

@InputType()
export class UpdatePostInput {
  @Field(() =&gt; ID)
  @IsUUID()
  id: string;

  @Field(() =&gt; String, { nullable: true })
  @ifSent
  @IsString()
  @Length(1, 200)
  title?: string;

  @Field(() =&gt; String, { nullable: true })
  @ifSent
  @IsString()
  @MaxLength(50_000)
  body?: string;
}

@InputType()
export class AddCommentInput {
  @Field(() =&gt; ID)
  @IsUUID()
  postId: string;

  @Field()
  @Length(1, 5_000)
  body: string;
}

@ArgsType()
export class CommentAddedArgs {
  @Field(() =&gt; ID)
  @IsUUID()
  postId: string;
}</code></pre>
<ul>
<li><strong>선택, 결코 null.</strong> 클라이언트는 어떤 무효 인수를 위해 <code>null</code>을 보낼 수 있습니다. <code>@IsOptional()</code>는 <code>null</code>의 규칙을 지우므로 <code>title: null</code>는 <code>NOT NULL</code> 열에 도달하고 내부 오류로 실패합니다. <code>ifSent</code>는 필드가 누락될 때만 움직입니다.</li>
<li>모든 목록은 최대이며 ids는 UUIDs이어야합니다. PostgreSQL은 자체의 오류로 다른 문자열을 거부 할 것입니다.</li>
</ul>
<h2 id="read-and-write-posts">게시물을 읽고 작성합니다.</h2>
<p>게시물을 읽는 모든 쿼리는 한 가지 조건을 추가하므로 초안이 눈에 보이는 것이 한 곳에서 결정된다는 것을 의미합니다.</p>
<pre data-lang='typescript title="src/posts/visibility.ts"'><code>import { eq, isNotNull, or, type SQL } from 'drizzle-orm';
import { posts } from '../database/schema.js';

/** The posts a viewer may see: every published post, and their own drafts. Every query that reads posts uses it. */
export function visibleTo(viewerId: string | null): SQL {
  const published = isNotNull(posts.publishedAt);
  return viewerId ? or(published, eq(posts.authorId, viewerId))! : published;
}</code></pre>
<p>Nest's GraphQL 드라이버는 코드와 오류로 <code>HttpException</code>을 켭니다. 400은 <code>BAD_REQUEST</code>, 401 <code>UNAUTHENTICATED</code>, 403 <code>FORBIDDEN</code>, 422 <code>BAD_USER_INPUT</code>, 그리고 다른 모든 상태, 404 및 409 그 중 <code>INTERNAL_SERVER_ERROR</code>, 클라이언트에게 아무것도 알려줍니다. 다른 답변은 <code>GraphQLError</code>s가 자신의 코드와 같습니다.</p>
<pre data-lang='typescript title="src/graphql/errors.ts"'><code>import { Catch, type ValidationError } from '@nestjs/common';
import type { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';

export function notFound(what: string): never {
  throw new GraphQLError(\`\${what} not found\`, { extensions: { code: 'NOT_FOUND' } });
}

/** The validation pipe's errors: BAD_USER_INPUT, with every message, by field. */
export function badUserInput(errors: ValidationError[]): GraphQLError {
  const fields = Object.fromEntries(errors.map((error) =&gt; [error.property, Object.values(error.constraints ?? {})]));
  return new GraphQLError(Object.values(fields).flat().join('; '), {
    extensions: { code: 'BAD_USER_INPUT', fields },
  });
}

/** A GraphQLError is an answer the code chose: pass it on. Nest would log it as an unexpected error. */
@Catch(GraphQLError)
export class GraphQLErrorFilter implements GqlExceptionFilter {
  catch(error: GraphQLError) {
    return error;
  }
}</code></pre>
<ul>
<li><strong>badUserInput()</strong>은 <code>ValidationPipe</code>의 기본 예외, 400, 드라이버가 <code>BAD_REQUEST</code>로보고, <code>extensions.originalError</code>의 메시지와 함께.</li>
<li><strong>GraphQLErrorFilter</strong>은 예외 필터입니다. Nest는 <code>HttpException</code>가 예기치 않은 모든 오류를 기록합니다. 그 스택 추적 : 필터없이 모든 <code>NOT_FOUND</code>가 하나 될 것입니다. <a href="#/graphql/other-features#exception-filters">↗ exception filter</a></li>
</ul>
<p>서비스 읽고 게시물 및 코멘트를 작성:</p>
<pre data-lang='typescript title="src/posts/posts.service"'><code>import { ForbiddenException, Inject, Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { isUUID } from 'class-validator';
import { and, desc, eq, isNotNull, lt, or, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { GraphQLError } from 'graphql';
import { PubSub } from 'graphql-subscriptions';
import { comments, posts, type CommentRow, type PostRow } from '../database/schema.js';
import { notFound } from '../graphql/errors.js';
import type { AddCommentInput, CreatePostInput, PostsArgs, UpdatePostInput } from './posts.inputs.js';
import { visibleTo } from './visibility.js';

export const PUB_SUB = Symbol('PUB_SUB');
// One topic per post: a comment wakes the subscribers of its own post only.
export const commentAddedTopic = (postId: string) =&gt; \`commentAdded.\${postId}\`;

@Injectable()
export class PostsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    @Inject(PUB_SUB) private readonly pubSub: PubSub,
  ) {}

  /** Published posts, newest first, one page at a time. */
  async list({ first, after }: PostsArgs) {
    const cursor = after ? decodeCursor(after) : undefined;
    const rows = await this.db
      .select()
      .from(posts)
      .where(
        and(
          isNotNull(posts.publishedAt),
          // After the cursor: published earlier, or in the same millisecond with a smaller id.
          cursor &amp;&amp;
            or(
              lt(posts.publishedAt, cursor.publishedAt),
              and(eq(posts.publishedAt, cursor.publishedAt), lt(posts.id, cursor.id)),
            ),
        ),
      )
      .orderBy(desc(posts.publishedAt), desc(posts.id))
      // One more than a page: if it comes back, there's a next page.
      .limit(first + 1);
    const edges = rows.slice(0, first).map((node) =&gt; ({ node, cursor: encodeCursor(node) }));
    return { edges, pageInfo: { hasNextPage: rows.length &gt; first, endCursor: edges.at(-1)?.cursor ?? null } };
  }

  /** The post, if the viewer may see it: someone else's draft is as missing as an unknown id. */
  async findVisible(id: string, viewerId: string | null): Promise&lt;PostRow | null&gt; {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(and(eq(posts.id, id), visibleTo(viewerId)));
    return post ?? null;
  }

  async create(authorId: string, input: CreatePostInput): Promise&lt;PostRow&gt; {
    const [post] = await this.db
      .insert(posts)
      .values({ ...input, authorId })
      .returning();
    return post;
  }

  async update(authorId: string, { id, ...changes }: UpdatePostInput): Promise&lt;PostRow&gt; {
    // The author is part of the statement: no window between a check and the write.
    const [post] = await this.db
      .update(posts)
      .set({ ...changes, updatedAt: new Date() })
      .where(and(eq(posts.id, id), eq(posts.authorId, authorId)))
      .returning();
    return post ?? this.refuse(id, authorId);
  }

  async publish(authorId: string, id: string): Promise&lt;PostRow&gt; {
    // coalesce(): publishing a published post again keeps its date.
    const [post] = await this.db
      .update(posts)
      .set({ publishedAt: sql\`coalesce(\${posts.publishedAt}, now())\` })
      .where(and(eq(posts.id, id), eq(posts.authorId, authorId)))
      .returning();
    return post ?? this.refuse(id, authorId);
  }

  async addComment(authorId: string, { postId, body }: AddCommentInput): Promise&lt;CommentRow&gt; {
    // Published posts only: to anyone, the author included, a draft takes no comments.
    if (!(await this.findVisible(postId, null))) {
      notFound('Post');
    }
    const [comment] = await this.db.insert(comments).values({ postId, authorId, body }).returning();
    await this.pubSub.publish(commentAddedTopic(postId), { commentAdded: comment });
    return comment;
  }

  /** Why a write matched nothing: someone else's post is FORBIDDEN, if the user may see it. */
  private async refuse(id: string, userId: string): Promise&lt;never&gt; {
    if (await this.findVisible(id, userId)) {
      throw new ForbiddenException('Only the author can change this post');
    }
    notFound('Post');
  }
}

// The cursor is the last post's publication time and id: opaque to clients,
// but client input all the same, checked before it reaches a query.
function encodeCursor(post: PostRow): string {
  return Buffer.from(\`\${post.publishedAt!.getTime()}:\${post.id}\`).toString('base64url');
}

function decodeCursor(cursor: string): { publishedAt: Date; id: string } {
  const [, time, id] = /^(\\d{1,15}):([0-9a-f-]{36})$/.exec(Buffer.from(cursor, 'base64url').toString()) ?? [];
  if (!time || !isUUID(id)) {
    throw new GraphQLError('Invalid cursor', { extensions: { code: 'BAD_USER_INPUT' } });
  }
  return { publishedAt: new Date(Number(time)), id };
}</code></pre>
<ul>
<li>커서가있는 목록 페이지 : 마지막 게시물의 출판 시간과 ID, 주문의 타이 브레이커로 id와 함께, 인덱스 및 조건. 오프셋과는 달리, 커서가 게시되면 이동하지 않습니다. 누군가가 페이지를 읽습니다. 클라이언트는 모두 동일을 입력하고, 쿼리에 도달하기 전에 검사합니다.</li>
<li><strong>쓰기는 WHERE 절에 저자와 하나의 문입니다.</strong> <code>refuse()</code>가 왜 찾지 못하면 사용자가 볼 수 있지만 다른 사람도 <code>FORBIDDEN</code>입니다. 다른 어떤, 다른 사용자의 초안 포함, <code>NOT_FOUND</code>, 존재하지 않는 ID와 동일.</li>
</ul>
<p>해결자는 <code>Post</code>의 쿼리, mutations 및 필드를 서비스 (<a href="#/graphql/resolvers">Resolvers</a> 및 <a href="#/graphql/mutations">Mutations</a> 참조)에 맵합니다.</p>
<pre data-lang='typescript title="src/posts/posts.resolver"'><code>import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Args, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { User } from '../users/user.model.js';
import { UsersLoader } from '../users/users.loader.js';
import { CommentsLoader } from './comments.loader.js';
import { Comment } from './comment.model.js';
import { Post, PostConnection } from './post.model.js';
import { CreatePostInput, FirstArgs, PostArgs, PostsArgs, UpdatePostInput } from './posts.inputs.js';
import { PostsService } from './posts.service.js';

// Anyone may read; a signed-in viewer also sees their own drafts.
@Authenticate({ optional: true })
@Resolver(() =&gt; Post)
export class PostsResolver {
  constructor(
    private readonly postsService: PostsService,
    private readonly usersLoader: UsersLoader,
    private readonly commentsLoader: CommentsLoader,
  ) {}

  @Query(() =&gt; PostConnection)
  posts(@Args() args: PostsArgs) {
    return this.postsService.list(args);
  }

  @Query(() =&gt; Post, { nullable: true })
  post(@Args() { id }: PostArgs, @CurrentUser('id') viewerId: string | null) {
    return this.postsService.findVisible(id, viewerId ?? null);
  }

  @ResolveField(() =&gt; User)
  author(@Parent() post: Post) {
    return this.usersLoader.load(post.authorId);
  }

  @ResolveField(() =&gt; [Comment])
  comments(@Parent() post: Post, @Args() { first }: FirstArgs) {
    return this.commentsLoader.load(post.id, first);
  }

  @Authenticate({ optional: false })
  @Mutation(() =&gt; Post)
  createPost(@CurrentUser('id') userId: string, @Args('input') input: CreatePostInput) {
    return this.postsService.create(userId, input);
  }

  @Authenticate({ optional: false })
  @Mutation(() =&gt; Post)
  updatePost(@CurrentUser('id') userId: string, @Args('input') input: UpdatePostInput) {
    return this.postsService.update(userId, input);
  }

  @Authenticate({ optional: false })
  @Mutation(() =&gt; Post)
  publishPost(@CurrentUser('id') userId: string, @Args() { id }: PostArgs) {
    return this.postsService.publish(userId, id);
  }
}</code></pre>
<ul>
<li><strong>모든 사람에게 열려 있습니다.</strong> <code>@nestjs/authentication</code>의 글로벌 가드는 사용자가 모든 작업에 필요한 경우, 그렇지 않으면 말하지 않는 한. <code>optional</code>로 익명 리더가 얻고 <code>@CurrentUser()</code>는 여전히 요청이 유효한 토큰을 가지고 있을 때 사용자에게 부여됩니다. 그래서 저자는 초안을 볼 수 있습니다. <code>@Public()</code> 작업은 인증이 없으므로 <code>@CurrentUser()</code>는 항상 <code>null</code>입니다.</li>
<li>Mutations는 <code>optional</code> 세트와 함께 사용자를 다시 필요로 합니다. <code>false</code>: 방법 옵션은 클래스에 병합됩니다.</li>
<li><code>author</code>과 <code>comments</code>는 <code>UsersLoader</code>와 <code>CommentsLoader</code>를 통해 다음 섹션이 쓰기.</li>
</ul>
<h2 id="batch-nested-fields-with-dataloader">DataLoader와 함께 배치 된 필드</h2>
<p>저자와 함께 50 개의 게시물에 대한 쿼리는 <code>author</code>의 해결사 50 번 실행되며, 각 사람이 자신의 쿼리를 보내면 요청은 51을 보낼 것입니다. N+1 문제. <a href="https://github.com/graphql/dataloader">DataLoader</a>, 이 문서가 그렇지 않으면 커버가 아니라 GraphQL 프로젝트의 작은 라이브러리는 키 결산자를 하나  tick에 묻고 일괄 함수의 한 호출로로드합니다. 각 테이블에는 자체 로더가 있습니다. 기능의 폴더 : 새로운 필드는 공유 클래스에 있지 않는 테이블의 로더에 대한 방법을 추가합니다. id로 사용자:</p>
<pre data-lang='typescript title="src/users/users.loader"'><code>import { Injectable, Scope } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import DataLoader from 'dataloader';
import { getColumns, inArray } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../database/schema.js';
import type { User } from './user.model.js';

const { passwordHash: _, ...columns } = getColumns(users);

/** Users by id, for one request. */
@Injectable({ scope: Scope.REQUEST })
export class UsersLoader {
  // Batching without a cache: a subscription is one request for as long as it runs,
  // and each of its events must see the rows as they are now.
  private readonly byId = new DataLoader&lt;string, User | undefined&gt;(
    async (ids) =&gt; {
      const rows = await this.db.select(columns).from(users).where(inArray(users.id, [...ids]));
      return ids.map((id) =&gt; rows.find((row) =&gt; row.id === id));
    },
    { cache: false },
  );

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  load(id: string): Promise&lt;User | undefined&gt; {
    return this.byId.load(id);
  }
}</code></pre>
<ul>
<li><strong>Request-scoped.</strong> Nest는 모든 요청에 대한 새로운 인스턴스를 만듭니다 (<a href="#/fundamentals/injection-scopes">주입 범위</a>를 참조하십시오), 그래서 요청의 배치는 다른 뷰어와 결코 섞지 않으며, 아무것도로드되지 않습니다. 범위 거품 위로: 장전기를 주입하는 결심자는 너무 투사합니다. GraphQL에서 요청은 하나의 작업이며, 구독은 다른 소켓이 운반하는 것과 같이 긴 하나의 요청입니다.</li>
<li><strong>캐시 없음.</strong> DataLoader의 캐시를 사용하여 구독의 나중에 이벤트는 첫 번째 이벤트로드를 열 수 있습니다. 저자가 게시 한 후 도착한 의견은 여전히 저자의 게시물을 나열 할 것입니다.</li>
</ul>
<p>각 게시물의 <code>first</code> 의견 : <code>row_number()</code> 번호 각 게시물의 의견은 별도로 <code>LIMIT</code>가 모두 함께 계산 할 것이며, 각 <code>first</code>는 쿼리를 변경하기 때문에 자체 DataLoader를 가져옵니다.</p>
<pre data-lang='typescript title="src/posts/comments.loader"'><code>import { Injectable, Scope } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import DataLoader from 'dataloader';
import { getColumns, inArray, lte, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { comments, type CommentRow } from '../database/schema.js';

/** The first comments of each post, oldest first, for one request. */
@Injectable({ scope: Scope.REQUEST })
export class CommentsLoader {
  // One DataLoader per \`first\`.
  private readonly byFirst = new Map&lt;number, DataLoader&lt;string, CommentRow[]&gt;&gt;();

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  load(postId: string, first: number): Promise&lt;CommentRow[]&gt; {
    let loader = this.byFirst.get(first);
    if (!loader) {
      // No cache, as in UsersLoader.
      loader = new DataLoader((postIds) =&gt; this.firstOfEach([...postIds], first), { cache: false });
      this.byFirst.set(first, loader);
    }
    return loader.load(postId);
  }

  private async firstOfEach(postIds: string[], first: number): Promise&lt;CommentRow[][]&gt; {
    const ranked = this.db
      .select({
        ...getColumns(comments),
        rank: sql&lt;number&gt;\`row_number() over (partition by \${comments.postId} order by \${comments.createdAt}, \${comments.id})\`.as('rank'),
      })
      .from(comments)
      .where(inArray(comments.postId, postIds))
      .as('ranked');
    const rows = await this.db.select().from(ranked).where(lte(ranked.rank, first)).orderBy(ranked.rank);
    return postIds.map((id) =&gt; rows.filter((row) =&gt; row.postId === id));
  }
}</code></pre>
<p>뷰어가 볼 수 있는 각 저자의 최신 글. 요청은 한 뷰어가 있으므로 키가 나올 것입니다. 싱글턴은 첫 뷰어를 계속 유지하고 있습니다.</p>
<pre data-lang='typescript title="src/posts/posts.loader"'><code>import { Injectable, Scope } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import DataLoader from 'dataloader';
import { and, getColumns, inArray, lte, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { posts, type PostRow } from '../database/schema.js';
import { visibleTo } from './visibility.js';

/** The latest posts of each author that the viewer may see, for one request. */
@Injectable({ scope: Scope.REQUEST })
export class PostsLoader {
  // One DataLoader per \`first\`; a request has one viewer.
  private readonly byFirst = new Map&lt;number, DataLoader&lt;string, PostRow[]&gt;&gt;();

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  load(authorId: string, first: number, viewerId: string | null): Promise&lt;PostRow[]&gt; {
    let loader = this.byFirst.get(first);
    if (!loader) {
      // No cache, as in UsersLoader.
      loader = new DataLoader((authorIds) =&gt; this.latestOfEach([...authorIds], first, viewerId), { cache: false });
      this.byFirst.set(first, loader);
    }
    return loader.load(authorId);
  }

  private async latestOfEach(authorIds: string[], first: number, viewerId: string | null): Promise&lt;PostRow[][]&gt; {
    const ranked = this.db
      .select({
        ...getColumns(posts),
        rank: sql&lt;number&gt;\`row_number() over (partition by \${posts.authorId} order by \${posts.publishedAt} desc nulls first, \${posts.id} desc)\`.as('rank'),
      })
      .from(posts)
      .where(and(inArray(posts.authorId, authorIds), visibleTo(viewerId)))
      .as('ranked');
    const rows = await this.db.select().from(ranked).where(lte(ranked.rank, first)).orderBy(ranked.rank);
    return authorIds.map((id) =&gt; rows.filter((row) =&gt; row.authorId === id));
  }
}</code></pre>
<p><code>User.posts</code>은 게시물을 읽습니다. 그래서 해결자는 게시물 폴더에 살고 있습니다. <code>PostsModule</code>는 <code>UsersModule</code>를 <code>UsersLoader</code>에 가져와 역이 없으므로 모듈은 서로 가져올 수 없습니다.</p>
<pre data-lang='typescript title="src/posts/user-posts.resolver"'><code>import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Args, Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { User } from '../users/user.model.js';
import { Post } from './post.model.js';
import { FirstArgs } from './posts.inputs.js';
import { PostsLoader } from './posts.loader.js';

// A field of User, resolved here, in the posts feature: PostsModule imports UsersModule, never the reverse.
@Authenticate({ optional: true })
@Resolver(() =&gt; User)
export class UserPostsResolver {
  constructor(private readonly postsLoader: PostsLoader) {}

  @ResolveField(() =&gt; [Post])
  posts(@Parent() user: User, @Args() { first }: FirstArgs, @CurrentUser('id') viewerId: string | null) {
    return this.postsLoader.load(user.id, first, viewerId ?? null);
  }
}</code></pre>
<p>사용자의 해결자는 <code>me</code> 및 <code>email</code>를 가지고 있습니다.</p>
<pre data-lang='typescript title="src/users/users.resolver"'><code>import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { User } from './user.model.js';

@Authenticate({ optional: true })
@Resolver(() =&gt; User)
export class UsersResolver {
  @Authenticate({ optional: false })
  @Query(() =&gt; User)
  me(@CurrentUser() user: User) {
    return user;
  }

  // Only the user themselves sees their address; anyone else gets null.
  @ResolveField(() =&gt; String, { nullable: true })
  email(@Parent() user: User, @CurrentUser('id') viewerId: string | null) {
    return user.id === viewerId ? user.email : null;
  }
}</code></pre>
<p><code>email</code>은 필드의 해결자, 필드 중간웨어가 아닙니다 : 미들웨어는 <code>graphql-ws</code> 이상 <code>req.user</code>가 소켓의 마지막 인증 작업입니다 (<a href="#/security/authentication#graphql-and-websockets">GraphQL 및 WebSockets</a> 참조), <code>@CurrentUser()</code>이 작동입니다. <a href="#/graphql/field-middleware">↗ field middleware</a></p>
<h2 id="sign-users-in-with-mutations">mutations로 로그인 사용자</h2>
<p>로그인, 로그인 및 새로 고침 작업 튜토리얼 1 : 15 분을 생활하는 액세스 토큰, 모든 사용에서 회전하는 새로 고침 토큰. 여기에 그들은 mutations이고, 세 개의 파일은 튜토리얼 1의 다른 : 사용자는 이름이, 사용자 유형은 GraphQL 모델이며, realm은 블로그입니다. 사용자 저장소는 암호 해시를 볼 수있는 유일한 코드입니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ tutorial 1</a></p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../database/schema.js';
import type { User } from './user.model.js';

const columns = { id: users.id, email: users.email, name: users.name, createdAt: users.createdAt };

/** Only \`User\` objects leave this class: password hashes stay inside. */
@Injectable()
export class UsersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** The new user, or \`null\` when the email is taken. */
  async create(email: string, name: string, passwordHash: string): Promise&lt;User | null&gt; {
    // One statement: two sign-ups with the same email can't both succeed.
    const [user] = await this.db
      .insert(users)
      .values({ email: normalize(email), name, passwordHash })
      .onConflictDoNothing({ target: users.email })
      .returning(columns);
    return user ?? null;
  }

  async findById(id: string): Promise&lt;User | null&gt; {
    const [user] = await this.db.select(columns).from(users).where(eq(users.id, id));
    return user ?? null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string } | null&gt; {
    const [row] = await this.db.select().from(users).where(eq(users.email, normalize(email)));
    if (!row) {
      return null;
    }
    const { passwordHash, ...user } = row;
    return { user, passwordHash };
  }
}

export const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();</code></pre>
<p>사용자 모듈은 인증 코드 및 <code>UsersLoader</code>을 포스트 기능에 제공합니다.</p>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersLoader } from './users.loader.js';
import { UsersRepository } from './users.repository.js';
import { UsersResolver } from './users.resolver.js';

@Module({
  providers: [UsersRepository, UsersLoader, UsersResolver],
  exports: [UsersRepository, UsersLoader],
})
export class UsersModule {}</code></pre>
<p><code>PasswordHasher</code>은 암호화 암호를 해시합니다. <code>verify()</code>는 그런 계정이 없을 때 더미 해시를 확인합니다. 따라서 응답 시간은 이메일이 등록 된 것을 밝혀지지 않습니다.</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { GraphQLError } from 'graphql';
import type { User } from '../users/user.model.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, name: string, password: string): Promise&lt;User&gt; {
    const user = await this.usersRepository.create(email, name, await this.passwordHasher.hash(password));
    if (!user) {
      throw new GraphQLError('Email already registered', { extensions: { code: 'EMAIL_TAKEN' } });
    }
    return user;
  }

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account, verify() checks a dummy hash, so the response
    // time doesn't reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    return valid &amp;&amp; found ? found.user : null;
  }
}</code></pre>
<p><code>JwtBearerProvider</code>은 <code>Authorization</code> 헤더를 읽고, 토큰의 서명, 만료, 발행인 및 청중을 확인하고 <code>validate()</code>에 대한 주장을 전달합니다.</p>
<pre data-lang='typescript title="src/auth/jwt-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { User } from '../users/user.model.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the \`accessToken\` options.
    super({ realm: 'blog' });
    registry.registerProvider(this);
  }

  // Called once the signature, \`exp\`, \`iss\` and \`aud\` checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<p>두 파일은 튜토리얼 1입니다. 저장에서 <code>src/auth/drizzle-refresh-token.store.ts</code>을 복사하면 새로 고침 토큰이 다음과 같습니다. PostgreSQL에서 새로 고침 토큰을 유지하고, <code>UPDATE</code>는 동일한 토큰이 승리하는 두 가지의 리프레시를 정확히 한 번에 전달합니다. <code>User</code>가 <code>../users/user.js</code> 대신 <code>../users/user.model.js</code>에서 가져온 <code>src/auth/auth-types.ts</code>를 복사하여 <code>@CurrentUser('id')</code>은 <code>User</code>의 키만 허용한다. <a href="#/tutorials/rest-api-jwt-authentication#store-the-refresh-tokens">↗ Store the refresh tokens</a> <a href="#/tutorials/rest-api-jwt-authentication#users">↗ Users</a></p>
<p>mutations의 입력, 그리고 그들은 반환:</p>
<pre data-lang='typescript title="src/auth/auth.inputs"'><code>import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, Length, MaxLength } from 'class-validator';

@InputType()
export class SignUpInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @Length(1, 100)
  name: string;

  @Field()
  @Length(12, 128)
  password: string;
}

@InputType()
export class SignInInput {
  @Field()
  @IsEmail()
  email: string;

  // No minimum here: a password set under an older rule still signs in.
  @Field()
  @MaxLength(128)
  password: string;
}

@InputType()
export class RefreshTokenInput {
  @Field()
  @IsNotEmpty()
  refreshToken: string;
}

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;

  @Field(() =&gt; Int, { description: "The access token's lifetime, in seconds." })
  expiresIn: number;
}</code></pre>
<p>해결자는 <code>TokenService</code> 토큰을 발행합니다. 재사용 된 재생 토큰은 두 당사자가 그것을 잡고, 그래서 <code>TokenService</code>는 가족을 부활, 클라이언트가 <code>UNAUTHENTICATED</code>로 가져 <code>AuthenticationError</code>를 던져 (모바일 앱에 이슈 토큰 참조) : <a href="#/security/authentication#issue-tokens-to-the-mobile-app">↗ Issue tokens to the mobile app</a></p>
<pre data-lang='typescript title="src/auth/auth.resolver"'><code>import { Logger, UnauthorizedException, UseGuards } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { SkipThrottle, Throttle, hours, minutes } from '@nestjs/throttler';
import { AuthPayload, RefreshTokenInput, SignInInput, SignUpInput } from './auth.inputs.js';
import { CredentialsService } from './credentials.service.js';
import { GqlThrottlerGuard } from './gql-throttler.guard.js';

@Public()
@UseGuards(GqlThrottlerGuard)
@Resolver()
export class AuthResolver {
  private readonly logger = new Logger(AuthResolver.name);

  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  @SkipThrottle({ account: true })
  @Throttle({ default: { limit: 10, ttl: hours(1) } })
  @Mutation(() =&gt; AuthPayload)
  async signUp(@Args('input') { email, name, password }: SignUpInput) {
    const user = await this.credentialsService.register(email, name, password);
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  @Throttle({
    default: { limit: 30, ttl: minutes(15) },
    account: { limit: 5, ttl: minutes(15) },
  })
  @Mutation(() =&gt; AuthPayload)
  async signIn(@Args('input') { email, password }: SignInInput) {
    const user = await this.credentialsService.verify(email, password);
    if (!user) {
      this.logger.warn('Sign-in failed', { email });
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  // An unknown, expired or reused refresh token is UNAUTHENTICATED; reuse revokes the family.
  @Mutation(() =&gt; AuthPayload)
  refreshToken(@Args('input') { refreshToken }: RefreshTokenInput) {
    return this.tokenService.refresh(refreshToken);
  }
}</code></pre>
<p>auth 단위:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthResolver } from './auth.resolver.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [UsersModule],
  providers: [AuthResolver, JwtAuth, CredentialsService, DrizzleRefreshTokenStore],
})
export class AuthModule {}</code></pre>
<h3 id="rate-limit-sign-in">Rate-limit sign-in</h3>
<p>제한은 튜토리얼 1의입니다. <code>GqlThrottlerGuard</code>는 <code>src/auth/gql-throttler.guard.ts</code>에서 <code>AuthResolver</code>에만 적용된 <a href="#/security/rate-limiting#graphql">GraphQL</a>의 가드입니다. <code>fieldResolverEnhancers</code>는 글로벌 가드가 모든 필드를 해결해 줄 것입니다. 또한 <code>throwThrottlingException()</code> 을 덮어 <code>GraphQLError</code> 를 코드 <code>TOO_MANY_REQUESTS</code> 및 <code>retryAfter</code> 를 던지고, 블록 리프트 (<code>timeToBlockExpire</code>)까지 초가 걸립니다. 429는 <code>INTERNAL_SERVER_ERROR</code> 으로 클라이언트에 도달합니다. <code>AppModule</code> 구성을 설정하는 계정 추적기이며, 요청 신체보다는 mutation의 인수로부터 이메일을 읽는 것은 사용자 저장소의 정상화 ()로 정상화됩니다. 동일한 파일 내보내기: <a href="#/tutorials/rest-api-jwt-authentication#rate-limit-sign-in">↗ tutorial 1's</a></p>
<pre data-lang='typescript title="src/auth/gql-throttler.guard"'><code>// ...

/** The address the mutation's \`input\` names, normalized as the users table stores it, or \`''\`. */
export function accountEmail(context: ExecutionContext): string {
  const email = GqlExecutionContext.create(context).getArgs&lt;{ input?: { email?: unknown } }&gt;().input?.email;
  return typeof email === 'string' ? normalize(email) : '';
}</code></pre>
<h2 id="configure-the-graphql-module">GraphQL 모듈을 구성합니다.</h2>
<p>GraphQL 모듈의 옵션은 클래스에서 온, Nest는 그것의 의존성으로 생성 (<a href="#/graphql/quick-start#async-configuration">Async configuration</a> 참조):</p>
<pre data-lang='typescript title="src/graphql/graphql.config"'><code>import type { IncomingMessage } from 'node:http';
import type { ApolloDriverConfig } from '@nestjs/apollo';
import { Injectable } from '@nestjs/common';
import { WsAuthenticator } from '@nestjs/authentication';
import type { GqlOptionsFactory } from '@nestjs/graphql';
import { GraphQLError, getOperationAST, parse } from 'graphql';
import type { Context, SubscribePayload } from 'graphql-ws';
import type { Extra } from 'graphql-ws/use/ws';

type SocketContext = Context&lt;Record&lt;string, unknown&gt; | undefined, Extra&gt;;

@Injectable()
export class GraphqlConfig implements GqlOptionsFactory&lt;ApolloDriverConfig&gt; {
  constructor(private readonly wsAuthenticator: WsAuthenticator) {}

  createGqlOptions(): ApolloDriverConfig {
    const production = process.env.NODE_ENV === 'production';
    return {
      autoSchemaFile: true,
      sortSchema: true,
      subscriptions: {
        'graphql-ws': {
          onConnect: (context) =&gt; this.authenticateSocket(context as SocketContext),
          onSubscribe: (_context, _id, payload) =&gt; this.checkSocketOperation(payload),
        },
      },
      // Called for every operation. Over graphql-ws, the socket's upgrade request stands in for \`req\`.
      context: ({ req, res, extra }: { req?: IncomingMessage; res?: unknown; extra?: Extra }) =&gt; ({
        req: req ?? extra?.request,
        res,
      }),
      fieldResolverEnhancers: ['guards', 'interceptors', 'filters'],
      formatError: (error) =&gt;
        // In production, an error nobody threw on purpose tells the client nothing.
        production &amp;&amp; error.extensions?.code === 'INTERNAL_SERVER_ERROR'
          ? { message: 'Internal server error', path: error.path, extensions: { code: 'INTERNAL_SERVER_ERROR' } }
          : error,
    };
  }

  /** Runs once per socket: \`false\` closes it with 4403 Forbidden. */
  private async authenticateSocket({ connectionParams, extra }: SocketContext) {
    // Browsers can't set headers on a WebSocket: the token comes in connectionParams,
    // and goes on the upgrade request, where the guard reads it for every operation.
    if (typeof connectionParams?.authorization === 'string') {
      extra.request.headers.authorization = connectionParams.authorization;
    }
    const result = await this.wsAuthenticator.authenticateConnection(extra.socket, extra.request, { required: false });
    return result !== null;
  }

  /**
   * graphql-ws runs operations outside Apollo Server, whose plugins don't apply to them.
   * The socket serves subscriptions only; queries and mutations go over HTTP.
   */
  private checkSocketOperation({ query, operationName }: SubscribePayload) {
    let document;
    try {
      document = parse(query);
    } catch (error) {
      return [error as GraphQLError];
    }
    if (getOperationAST(document, operationName)?.operation !== 'subscription') {
      return [new GraphQLError('Only subscriptions are served over WebSocket: send queries and mutations over HTTP')];
    }
    return undefined;
  }
}</code></pre>
<ul>
<li><code>context</code>은 <a href="#/security/authentication#graphql-and-websockets">GraphQL 및 WebSockets</a>가 요구한 기능입니다. 가드는 <code>context</code>의 <code>req</code>의 헤더를 읽습니다.</li>
<li><strong>fieldResolverEnhancers</strong>은 Nest run guards, interceptors 및 Filter를 현장 해결사에서(Strate Execute Enhancrs at the field resolver level)으로 만듭니다. 가드가 그들에게 <code>@CurrentUser()</code>를 제공합니다. 필터 로그 그들이 던지는 것: 그 외에, <code>Post.author</code>의 오류 로그에 라인 없이 클라이언트에 도달. <a href="#/graphql/other-features#execute-enhancers-at-the-field-resolver-level">↗ Execute enhancers at the field resolver level</a></li>
<li><code>formatError</code>은 생산에 예상치 못한 오류를 숨깁니다. Apollo Server는 스택 추적을 떠나지만 데이터베이스 오류가 호스트를 naming과 같은 메시지를 유지합니다.</li>
<li><strong>소켓은 일단 정정됩니다, 때 그것은 열립니다.</strong> 브라우저는 WebSocket에 헤더를 설정할 수 없습니다. 클라이언트는 <code>connectionParams</code> 토큰을 보냅니다. <code>authenticateSocket()</code>는 업그레이드 요청으로 복사하고, 가드의 프로바이더를 실행하는 <code>WsAuthenticator</code>로 확인합니다. <code>false</code>는 어떤 가동의 앞에 4403를 가진 소켓을 닫습니다.</li>
<li><strong>소켓은 구독만 제공합니다.</strong> <code>graphql-ws</code>은 Apollo Server 외의 자체를 수신하는 것을 실행하므로 Apollo Server의 플러그인은 보이지 않고, 쿼리 또는 mutation을 즉시 구독으로 실행합니다. Apollo 드라이버는 <code>@nestjs/apollo</code> 14.2.2 이후 소켓에 <code>introspection</code> 설정을 적용합니다. 이전에 <code>introspection</code> 쿼리는 프로덕션에서 소켓에 스키마를 얻었다. <code>checkSocketOperation()</code>는 모든 것을 거부하지만 구독, 그래서 쿼리 또는 뮤테이션을 보낼 수있는 유일한 방법은 HTTP, Apollo Server의 체크와.</li>
</ul>
<h2 id="push-new-comments-with-subscriptions">구독과 새로운 의견을 밀어.</h2>
<p>두 명의 결의자는 의견에 대해 제공합니다. <code>author</code> 필드에 대한 한, <code>UsersLoader</code>를 주입하고 <code>addComment</code>의 뮤테이션과 <code>commentAdded</code> <a href="#/graphql/subscriptions">구독</a> (Subscriptions 참조)에 대한 하나. Nest는 <code>@Subscription()</code>를 단일 톤으로 주입하여 요청시 프로바이더를 주입 할 수 없습니다.</p>
<pre data-lang='typescript title="src/posts/comments.resolver"'><code>import { Inject } from '@nestjs/common';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Args, Mutation, Parent, ResolveField, Resolver, Subscription } from '@nestjs/graphql';
import { PubSub } from 'graphql-subscriptions';
import { notFound } from '../graphql/errors.js';
import { User } from '../users/user.model.js';
import { UsersLoader } from '../users/users.loader.js';
import { Comment } from './comment.model.js';
import { AddCommentInput, CommentAddedArgs } from './posts.inputs.js';
import { PostsService, PUB_SUB, commentAddedTopic } from './posts.service.js';

// Request-scoped, since it injects UsersLoader.
@Authenticate({ optional: true })
@Resolver(() =&gt; Comment)
export class CommentAuthorResolver {
  constructor(private readonly usersLoader: UsersLoader) {}

  @ResolveField(() =&gt; User)
  author(@Parent() comment: Comment) {
    return this.usersLoader.load(comment.authorId);
  }
}

// A singleton: Nest requires one for a resolver with a @Subscription().
@Resolver(() =&gt; Comment)
export class CommentsResolver {
  constructor(
    private readonly postsService: PostsService,
    @Inject(PUB_SUB) private readonly pubSub: PubSub,
  ) {}

  @Mutation(() =&gt; Comment)
  addComment(@CurrentUser('id') userId: string, @Args('input') input: AddCommentInput) {
    return this.postsService.addComment(userId, input);
  }

  @Subscription(() =&gt; Comment)
  async commentAdded(@Args() { postId }: CommentAddedArgs, @CurrentUser('id') userId: string) {
    // Subscribing to someone else's draft is the same as to a post that doesn't exist.
    if (!(await this.postsService.findVisible(postId, userId))) {
      notFound('Post');
    }
    // One topic per post: a comment wakes only the subscribers of its own post.
    return this.pubSub.asyncIterableIterator(commentAddedTopic(postId));
  }
}</code></pre>
<ul>
<li>작업 당 인증. 가드는 구독을 위해 실행되며, 토큰은 소켓이 열렸다.</li>
<li>다른 사람의 초안은 <code>NOT_FOUND</code>입니다. 초안은 아무 의견도 가지고 있지만 다른 대답은 클라이언트에게 초안이 존재한다는 것을 알려줍니다.</li>
<li>게시물 당 하나의 주제, 오히려 하나의 주제와 <a href="#/graphql/subscriptions#filtering-subscriptions">filter</a>, 모든 댓글에 모든 구독자의 실행할 것.</li>
</ul>
<p>포스트 단위는 4개의 결실, 서비스, 2개의 장전기 및 <code>PubSub</code>를 제공합니다:</p>
<pre data-lang='typescript title="src/posts/posts.module"'><code>import { Module } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { UsersModule } from '../users/users.module.js';
import { CommentAuthorResolver, CommentsResolver } from './comments.resolver.js';
import { CommentsLoader } from './comments.loader.js';
import { PostsLoader } from './posts.loader.js';
import { PostsResolver } from './posts.resolver.js';
import { PostsService, PUB_SUB } from './posts.service.js';
import { UserPostsResolver } from './user-posts.resolver.js';

@Module({
  // For UsersLoader. UsersModule imports nothing of the posts feature.
  imports: [UsersModule],
  providers: [
    PostsResolver,
    CommentsResolver,
    CommentAuthorResolver,
    UserPostsResolver,
    PostsService,
    PostsLoader,
    CommentsLoader,
    // In memory, in this process: see the production checklist.
    { provide: PUB_SUB, useValue: new PubSub() },
  ],
  exports: [PostsLoader, CommentsLoader],
})
export class PostsModule {}</code></pre>
<h2 id="assemble-the-application">애플리케이션을 조립</h2>
<p>루트 모듈은 구성, 데이터베이스, 인증, GraphQL 및 속도 제한을 등록하고, 모든 작업에 적용하는 파이프 및 필터를 등록합니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { Module, ValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { AuthenticationModule } from '@nestjs/authentication';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { GraphQLModule } from '@nestjs/graphql';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { AuthModule } from './auth/auth.module.js';
import { accountEmail } from './auth/gql-throttler.guard.js';
import { envSchema, type Env } from './config.js';
import { badUserInput, GraphQLErrorFilter } from './graphql/errors.js';
import { GraphqlConfig } from './graphql/graphql.config.js';
import { PostsModule } from './posts/posts.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'blog-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'blog-api',
          audience: 'blog-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      useClass: GraphqlConfig,
    }),
    ThrottlerModule.forRoot([
      // Per IP address, on the mutations that sign users in.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the mutation's input names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context),
        getTracker: (req, context) =&gt; \`\${accountEmail(context)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    UsersModule,
    AuthModule,
    PostsModule,
  ],
  providers: [
    { provide: APP_PIPE, useValue: new ValidationPipe({ transform: true, exceptionFactory: badUserInput }) },
    { provide: APP_FILTER, useClass: GraphQLErrorFilter },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>ObserveModule</code>은 <code>imports</code>에서 먼저, SDK의 빠른 시작으로: 모듈은 역순으로 종료, 그래서 그것은 지속 중지, 다른 사람이 기록 된 것을 보낼 (잠금 해제 참조). <code>createObserveModule()</code>는 <code>ObserveInstrument</code>로 돌려 줄이며 <code>main.ts</code>는 Nest로 전달합니다. <a href="#/observability/sdk#quick-start">↗ SDK's quick start</a> <a href="#/observability/sdk#shutdown">↗ Shutdown</a></li>
<li><strong>키 쌍은 프로젝트를 연결 할 때까지 빈.</strong> SDK가 아무 것도 보내지 않고, 시작에서 이렇게 말합니다. npx @nestjs/observe 링크는 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET를 <code>.env</code>로 작성하고, 시작 스크립트에 <code>--env-file .env</code>를 추가하므로 <code>AppModule</code> 이전에는 SDK가 (단말에서 링크 참조)를 읽을 때 환경이 가져오기되기 전에 있습니다. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a></li>
<li><strong>transform: true</strong>은 클래스의 인스턴스를 구성합니다. 클래스 유효성 검사는 필요합니다. 파이프와 필터는 <code>AppModule</code>의 프로바이더이므로 테스트는 너무 얻게됩니다.</li>
</ul>
<p><code>main.ts</code>은 Node 어댑터에서 애플리케이션을 생성하고, 옵션과 함께 <code>instrument</code>를 세 번째 인수로 만듭니다.</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  logger: new ConsoleLogger({
    // One JSON object per line in production; readable text in development.
    json: production,
    // Masks these properties wherever they appear in a logged object.
    redact: ['password', 'authorization', 'accessToken', 'refreshToken'],
  }),
});
app.useSecurityHeaders({
  // GraphiQL, served outside production only, loads its scripts from unpkg.com.
  contentSecurityPolicy: production
    ? true
    : { directives: { scriptSrc: ["'self'", "'unsafe-inline'", 'https://unpkg.com'] } },
});
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p>로그는 JSON을 생산하는 JSON이며, 암호와 토큰이 마커됩니다. (Jack logging을 참조하세요). 보안 정책은 <code>unpkg.com</code>에서 스크립트를로드하는 GraphiQL의 외부 생산이 용이합니다 (Susagger UI 및 GraphQL IDE를 참조하십시오). CORS는 <code>CORS_ORIGINS</code>만 허용됩니다. (기본값을 참조하세요). <a href="#/application/logger#json-logging">↗ JSON logging</a> <a href="#/security/helmet#swagger-ui-and-graphql-ides">↗ Swagger UI and GraphQL IDEs</a> <a href="#/security/cors#default-allowed-origins">↗ Default allowed origins</a></p>
<h2 id="seed-the-database">데이터베이스를 Seeds에</h2>
<p>스크립트는 블로그 2 사용자, 12 게시 게시물, 초안 각, 및 코멘트를 제공합니다:</p>
<pre data-lang='typescript title="src/database/seed.ts"'><code>import { PasswordHasher } from '@nestjs/authentication';
import { drizzle } from 'drizzle-orm/node-postgres';
import { envSchema } from '../config.js';
import { comments, posts, users } from './schema.js';

// Development data: empties the tables, then adds two users, their posts and comments.
const { NODE_ENV, DATABASE_URL } = envSchema.parse(process.env);
if (NODE_ENV === 'production') {
  throw new Error('Refusing to seed a production database');
}
const db = drizzle(DATABASE_URL);
const passwordHash = await new PasswordHasher().hash('correct horse battery');
await db.execute('TRUNCATE users, posts, comments, refresh_tokens');

const [ada, bob] = await db
  .insert(users)
  .values([
    { email: 'ada@example.com', name: 'Ada', passwordHash },
    { email: 'bob@example.com', name: 'Bob', passwordHash },
  ])
  .returning();
// Twelve published posts, an hour apart, by Ada and Bob in turn, and a draft each.
const published = await db
  .insert(posts)
  .values(
    Array.from({ length: 12 }, (_, i) =&gt; ({
      authorId: [ada, bob][i % 2].id,
      title: \`Post \${i + 1}\`,
      body: \`The body of post \${i + 1}.\`,
      publishedAt: new Date(Date.now() - (12 - i) * 3_600_000),
    })),
  )
  .returning();
await db.insert(posts).values([
  { authorId: ada.id, title: "Ada's draft", body: 'Not ready yet.' },
  { authorId: bob.id, title: "Bob's draft", body: 'Not ready either.' },
]);
// A comment on each post, by the other user.
await db
  .insert(comments)
  .values(published.map((post) =&gt; ({ postId: post.id, authorId: post.authorId === ada.id ? bob.id : ada.id, body: \`About \${post.title}\` })));

console.log(\`Seeded 2 users, \${published.length} published posts and 2 drafts\`);
await db.$client.end();</code></pre>
<p><code>package.json</code>에 스크립트를 추가:</p>
<pre data-lang="json"><code>"db:seed": "node --env-file-if-exists=.env dist/database/seed.js"</code></pre>
<p>애플리케이션을 구축, 그리고 씨앗:</p>
<pre data-lang="bash"><code>$ npm run build
$ npm run db:seed
...
Seeded 2 users, 12 published posts and 2 drafts</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>개발에서 GraphiQL은 <code>http://localhost:3000/graphql</code>에 있으며 API의 자체 URL : 헤더 편집기에서 <code>Authorization</code> 헤더를 추가하여 사용자로 작업을 실행합니다. 컬과 Ada와 Bob의 서명으로 접근 토큰을 보관하십시오.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql --json '{"query":"mutation ($input: SignInInput!) { signIn(input: $input) { accessToken refreshToken expiresIn } }","variables":{"input":{"email":"ada@example.com","password":"correct horse battery"}}}'
{"data":{"signIn":{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"I-NorWBT--e6Jkit...","expiresIn":900}}}
$ ADA=eyJhbGciOiJIUzI1NiIs...
$ BOB=eyJhbGciOiJIUzI1NiIs... # the same, with bob@example.com</code></pre>
<p>게시 된 게시물의 첫 페이지, 다음 하나, 이는 <code>endCursor</code> 후 시작:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql --json '{"query":"{ posts(first: 2) { edges { node { title author { name email } comments(first: 1) { body } } } pageInfo { hasNextPage endCursor } } }"}'
{"data":{"posts":{"edges":[{"node":{"title":"Post 12","author":{"name":"Bob","email":null},"comments":[{"body":"About Post 12"}]}},...],"pageInfo":{"hasNextPage":true,"endCursor":"MTc5NTY3Njg0NzQzMTo3NTYwM2RiNC0xZjJlLTQ1MDYtOTVjNy0wNzM3MmY0NjdiMzc"}}}}
$ curl localhost:3000/graphql --json '{"query":"query ($after: String) { posts(first: 2, after: $after) { edges { node { title } } } }","variables":{"after":"MTc5NTY3Njg0NzQzMTo3NTYwM2RiNC0xZjJlLTQ1MDYtOTVjNy0wNzM3MmY0NjdiMzc"}}'
{"data":{"posts":{"edges":[{"node":{"title":"Post 10"}},{"node":{"title":"Post 9"}}]}}}</code></pre>
<p>Ada의 자신의 목록은 그녀의 초안으로 시작합니다. 밥은 존재하지 않는 ID에 관해서는 <code>null</code>을 가져옵니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql -H "Authorization: Bearer $ADA" --json '{"query":"{ me { posts(first: 2) { id title publishedAt } } }"}'
{"data":{"me":{"posts":[{"id":"5761230b-00cd-4fbd-aedc-7a751770daa9","title":"Ada's draft","publishedAt":null},{"id":"75603db4-1f2e-4506-95c7-07372f467b37","title":"Post 11",...}]}}}
$ curl localhost:3000/graphql -H "Authorization: Bearer $BOB" --json '{"query":"query ($id: ID!) { post(id: $id) { title } }","variables":{"id":"5761230b-00cd-4fbd-aedc-7a751770daa9"}}'
{"data":{"post":null}}</code></pre>
<p>오류는 코드를 수행 : 밥은 Ada의 포스트를 변경할 수 없으며 제목은 <code>null</code>이 될 수 없습니다. 개발에서 <code>extensions</code>는 스택 추적이 있습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql -H "Authorization: Bearer $BOB" --json '{"query":"mutation ($id: ID!) { updatePost(input: { id: $id, title: \\"Mine now\\" }) { title } }","variables":{"id":"75603db4-1f2e-4506-95c7-07372f467b37"}}'
{"errors":[{"message":"Only the author can change this post",...,"extensions":{"code":"FORBIDDEN",...}}],"data":null}
$ curl localhost:3000/graphql -H "Authorization: Bearer $ADA" --json '{"query":"mutation ($id: ID!) { updatePost(input: { id: $id, title: null }) { title } }","variables":{"id":"75603db4-1f2e-4506-95c7-07372f467b37"}}'
{"errors":[{"message":"title must be longer than or equal to 1 characters; title must be a string",...,"extensions":{"code":"BAD_USER_INPUT","fields":{"title":[...]},...}}],"data":null}</code></pre>
<p>짧은 스크립트는 게시물의 의견을 시계, 토큰으로 당신은 그것을 제공:</p>
<pre data-lang='typescript title="scripts/watch-comments.ts"'><code>// Prints the comments added to a post as they arrive: node scripts/watch-comments.ts &lt;postId&gt; &lt;accessToken&gt;
import { createClient } from 'graphql-ws';

const [postId, accessToken] = process.argv.slice(2);
const client = createClient({
  url: process.env.WS_URL ?? 'ws://localhost:3000/graphql',
  // Sent once, when the socket opens. Node.js 22 has a WebSocket client built in, as browsers do.
  connectionParams: { authorization: \`Bearer \${accessToken}\` },
  retryAttempts: 0,
});

try {
  const comments = client.iterate({
    query: 'subscription ($postId: ID!) { commentAdded(postId: $postId) { body author { name } } }',
    variables: { postId },
  });
  for await (const result of comments) {
    console.log(JSON.stringify(result));
  }
} catch (error) {
  // The server closed the socket: 4403 when it refused the token.
  const { code, reason } = error as CloseEvent;
  console.error(\`Closed: \${code} \${reason}\`);
}</code></pre>
<p>두 번째 터미널에서 Ada의 <code>Post 11</code>과 Bob의 토큰의 ID와 함께 실행하고 Ada의 첫 번째로 코멘트를 추가합니다. 스크립트는 그것을 인쇄하고 잘못된 토큰으로 서버는 모든 구독 전에 소켓을 닫습니다.</p>
<pre data-lang="bash"><code>$ node scripts/watch-comments.ts 75603db4-1f2e-4506-95c7-07372f467b37 $BOB
{"data":{"commentAdded":{"body":"Thanks for reading!","author":{"name":"Ada"}}}}
$ node scripts/watch-comments.ts 75603db4-1f2e-4506-95c7-07372f467b37 not-a-token
Closed: 4403 Forbidden</code></pre>
<p>댓글은 첫 번째 터미널에서 Ada로 추가했습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql -H "Authorization: Bearer $ADA" --json '{"query":"mutation ($input: AddCommentInput!) { addComment(input: $input) { id } }","variables":{"input":{"postId":"75603db4-1f2e-4506-95c7-07372f467b37","body":"Thanks for reading!"}}}'
{"data":{"addComment":{"id":"c7ca2df6-811b-4292-9b9b-067281eab611"}}}</code></pre>
<h2 id="test-it">테스트</h2>
<p>테스트는 PostgreSQL 테스트 데이터베이스에서 실제 <code>AppModule</code>을 부팅하고 SQL 문이 전송하고 더 저렴한 암호화 비용을 계산하는 연결. 대부분의 Node 어댑터가 제공하는 <code>app.inject()</code>와 작업이 전송됩니다. WebSocket 테스트는 포트에 들어갑니다.</p>
<pre data-lang='typescript title="test/test-app.ts"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';

export interface TestApp {
  app: NestNodeApplication;
  /** How many SQL statements the application has sent so far. */
  sqlCount: () =&gt; number;
  close: () =&gt; Promise&lt;void&gt;;
}

/** The real AppModule on the database in TEST_DATABASE_URL, emptied first. */
export async function createTestApp(): Promise&lt;TestApp&gt; {
  // Imported here, so a test file can set NODE_ENV before the module reads it.
  const { AppModule } = await import('../src/app.module.js');
  const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  let count = 0;
  const db = drizzle({ client: pool, logger: { logQuery: () =&gt; void count++ } });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  await db.execute(sql\`TRUNCATE users, posts, comments, refresh_tokens CASCADE\`);

  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getDrizzleToken())
    .useValue(db)
    // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
    .overrideProvider(PasswordHasher)
    .useValue(new PasswordHasher({ logN: 10 }))
    .compile();
  const app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
  await app.init();
  return {
    app,
    sqlCount: () =&gt; count,
    close: async () =&gt; {
      await app.close();
      await pool.end();
    },
  };
}

export interface GqlResult {
  data?: any;
  errors?: { message: string; path?: string[]; extensions: { code: string; [key: string]: unknown } }[];
}

let clients = 0;

/** Sends an operation with app.inject(), from an address of its own. */
export async function gql(
  app: NestNodeApplication,
  query: string,
  { variables, token }: { variables?: Record&lt;string, unknown&gt;; token?: string } = {},
): Promise&lt;GqlResult&gt; {
  const res = await app.inject({
    method: 'POST',
    url: '/graphql',
    headers: token ? { authorization: \`Bearer \${token}\` } : {},
    payload: { query, variables },
    // Sign-up is limited per IP address: each test client gets an address of its own.
    remoteAddress: \`10.0.0.\${++clients}\`,
  });
  return res.json();
}

export async function signUp(app: NestNodeApplication, name: string): Promise&lt;{ accessToken: string; refreshToken: string }&gt; {
  const { data } = await gql(app, 'mutation ($input: SignUpInput!) { signUp(input: $input) { accessToken refreshToken } }', {
    variables: { input: { email: \`\${name.toLowerCase()}@example.com\`, name, password: 'correct horse battery' } },
  });
  return data.signUp;
}

/** Creates a post, and publishes it unless it's to stay a draft. */
export async function createPost(app: NestNodeApplication, token: string, title: string, publish = true): Promise&lt;string&gt; {
  const create = 'mutation ($input: CreatePostInput!) { createPost(input: $input) { id } }';
  const { id } = (await gql(app, create, { token, variables: { input: { title, body: '' } } })).data.createPost;
  if (publish) {
    await gql(app, 'mutation ($id: ID!) { publishPost(id: $id) { id } }', { token, variables: { id } });
  }
  return id;
}</code></pre>
<p>테스트 구성은 애플리케이션을 그것의 환경을 제공하고, 데이터베이스를 공유하기 때문에 다른 한 파일을 실행합니다.</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // Node.js loads graphql's CommonJS build for @nestjs/graphql and Apollo Server; without this,
    // Vite would give the tested code its ES module build, a second copy that rejects the schema.
    alias: [{ find: /^graphql$/, replacement: 'graphql/index.js' }],
  },
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    // The files share one test database, which each one empties first.
    fileParallelism: false,
    env: {
      // Validated at startup; the tests replace the connection with their own.
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
    },
  },
});</code></pre>
<p>Vite는 <code>graphql</code>을 ES 모듈 빌드에 해결합니다. Node.js는 <code>@nestjs/graphql</code> 및 Apollo Server를 CommonJS 빌드에 제공합니다. 두 개의 사본과 <code>graphql-ws</code>는 다른 모듈 또는 Realm에서 "Cannot use GraphQLSchema ..."로 실패합니다. 별명으로는 테스트의 코드를 CommonJS 빌드를 제공합니다. 전체 테스트: 모든 경로에 숨겨진 초안, 게시물이 성장함에 따라 평평한 SQL 조사, 그리고 WebSocket 유효 토큰없이 거부:</p>
<pre data-lang='typescript title="test/blog.e2e-spec"'><code>import type { AddressInfo } from 'node:net';
import { createClient } from 'graphql-ws';
import { createPost, createTestApp, gql, signUp, type GqlResult, type TestApp } from './test-app.js';

describe.skipIf(!process.env.TEST_DATABASE_URL)('Blog API (e2e)', () =&gt; {
  let t: TestApp;
  let wsUrl: string;
  let ada: string;
  let bob: string;

  beforeAll(async () =&gt; {
    t = await createTestApp();
    // Port 0: the OS picks a free one.
    await t.app.listen(Number(process.env.TEST_PORT ?? 0), '127.0.0.1');
    wsUrl = \`ws://127.0.0.1:\${(t.app.getHttpServer().address() as AddressInfo).port}/graphql\`;
    ada = (await signUp(t.app, 'Ada')).accessToken;
    bob = (await signUp(t.app, 'Bob')).accessToken;
  });
  afterAll(() =&gt; t.close());

  const post = (token: string, title: string, publish?: boolean) =&gt; createPost(t.app, token, title, publish);
  const code = (result: GqlResult) =&gt; result.errors?.[0].extensions.code;
  const ids = (list: { id: string }[]) =&gt; list.map((item) =&gt; item.id);

  it('hides a draft from everyone but its author, through every path', async () =&gt; {
    const draft = await post(ada, 'Draft', false);
    const published = await post(ada, 'Published');
    const byId = 'query ($id: ID!) { post(id: $id) { id author { posts(first: 50) { id } } } }';
    expect((await gql(t.app, byId, { token: ada, variables: { id: draft } })).data.post.id).toBe(draft);

    for (const token of [bob, undefined]) {
      expect((await gql(t.app, byId, { token, variables: { id: draft } })).data.post).toBeNull();
      const list = await gql(t.app, '{ posts(first: 50) { edges { node { id } } } }', { token });
      expect(list.data.posts.edges.map((edge: any) =&gt; edge.node.id)).not.toContain(draft);
      const viaAuthor = await gql(t.app, byId, { token, variables: { id: published } });
      expect(ids(viaAuthor.data.post.author.posts)).toContain(published);
      expect(ids(viaAuthor.data.post.author.posts)).not.toContain(draft);
    }
    // Writes answer NOT_FOUND, as for an unknown id: nobody learns the draft exists.
    for (const mutation of [
      'mutation ($id: ID!) { updatePost(input: { id: $id, title: "Mine now" }) { id } }',
      'mutation ($id: ID!) { publishPost(id: $id) { id } }',
      'mutation ($id: ID!) { addComment(input: { postId: $id, body: "First!" }) { id } }',
    ]) {
      expect(code(await gql(t.app, mutation, { token: bob, variables: { id: draft } }))).toBe('NOT_FOUND');
    }
    expect(ids((await gql(t.app, '{ me { posts(first: 50) { id } } }', { token: ada })).data.me.posts)).toContain(draft);
  });

  it('batches nested fields: the number of SQL queries stays flat as the posts grow', async () =&gt; {
    const queriesFor = async () =&gt; {
      const before = t.sqlCount();
      const query = '{ posts(first: 50) { edges { node { author { name posts(first: 2) { id } } comments(first: 5) { author { name } } } } } }';
      const { data } = await gql(t.app, query);
      return { posts: data.posts.edges.length, queries: t.sqlCount() - before };
    };
    const addPosts = async (count: number) =&gt; {
      for (let i = 0; i &lt; count; i++) {
        const postId = await post(i % 2 ? ada : bob, \`Post \${i}\`);
        await gql(t.app, 'mutation ($postId: ID!) { addComment(input: { postId: $postId, body: "Nice" }) { id } }', {
          token: i % 2 ? bob : ada,
          variables: { postId },
        });
      }
    };
    await addPosts(3);
    const few = await queriesFor();
    await addPosts(20);
    const many = await queriesFor();

    expect(many.posts).toBe(few.posts + 20);
    expect(many.queries).toBe(few.queries);
    // At most the posts, their authors, the authors' posts, the comments and their authors.
    expect(many.queries).toBeLessThanOrEqual(5);
  });

  it('refuses a WebSocket without a valid token, before any operation', async () =&gt; {
    const postId = await post(ada, 'Guarded');
    for (const token of [undefined, 'not-a-jwt', \`\${ada}x\`]) {
      const client = createClient({ url: wsUrl, connectionParams: { authorization: \`Bearer \${token}\` }, retryAttempts: 0 });
      const comments = client.iterate({ query: 'subscription ($postId: ID!) { commentAdded(postId: $postId) { body } }', variables: { postId } });
      // The client rejects with the CloseEvent: 4403 Forbidden.
      await expect(comments.next()).rejects.toMatchObject({ code: 4403 });
    }
  });
});</code></pre>
<p>예를 들어 나머지와 저장소에서 세 개의 더 파일, 다른 보증을 증명: <a href="https://github.com/nestjs/example-graphql-api">↗ example repository</a></p>
<ul>
<li><code>test/errors.e2e-spec.ts</code>: 익명의 뮤션은 <code>UNAUTHENTICATED</code>이고 비소의 업데이트 <code>FORBIDDEN</code>는, 이메일은 소유자 만 도달, 잘못된 인수는 <code>BAD_USER_INPUT</code>로 읽기 쉬운 메시지, 재사용 된 재생 토큰은 거부, 그 성공자.</li>
<li><code>test/subscriptions.e2e-spec.ts</code>: 구독자는 게시물의 의견과 다른 사람, 다른 사용자의 초안은 <code>NOT_FOUND</code>이고 소켓은 인트로픽션과 mutations를 거부합니다.</li>
<li><code>test/production.e2e-spec.ts</code>: <code>AppModule</code> 이전에 <code>NODE_ENV</code> 세트로 <code>production</code>로 가져가서, 예기치 않은 오류가 마커되고, 목적에 던지는 것은 스택 추적없이 메시지를 유지합니다.</li>
</ul>
<p><code>package.json</code>에 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>테스트 데이터베이스를 한 번 작성한 다음 파일에 대해 실행:</p>
<pre data-lang="bash"><code>$ docker exec blog-db psql -U postgres -c "CREATE DATABASE blog_test"
$ TEST_DATABASE_URL=postgres://postgres:blog@localhost:5432/blog_test npm run test:e2e

 Test Files  4 passed (4)
      Tests  12 passed (12)</code></pre>
<p>각 시험은 부호 없이 그것을 보호합니다. DataLoader가 3개의 로더 중 하나에 없는 SQL count는 게시물과 함께 성장합니다. <code>onConnect</code>없이 토큰이 열리지 않고 소켓. <code>onSubscribe</code> 없이, introspection 쿼리와 mutation은 소켓을 통해 실행됩니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><code>NODE_ENV</code>을 <code>production</code>로 설정하십시오. 인증 모듈은 새로 고침 토큰을 저장하지 않고 시작하지 않고 시작하지 않습니다.<ul>
<li>Introspection은 <code>GRAPHQL_VALIDATION_FAILED</code>, HTTP를 Apollo Server로 넘어, 소켓을 통해 구독을 만 사용할 수 있습니다.</li>
<li><code>/graphql</code>은 GraphiQL, Apollo Server의 CSRF 예방 답변 400을 다른 사이트에서 요청하는 것은 <code>text/plain</code> 포스트와 같은 전경없이 보낼 수 있습니다.</li>
<li>오류는 스택 추적이 없으며 <code>formatError</code>은 <code>Internal server error</code>로 예상치 못한 오류의 메시지를 대체합니다.</li>
</ul>
</li>
<li>플랫폼의 비밀 저장소에 <code>JWT_SECRET</code>을 유지하고, 실행 시간에 주입, 새로운 버전 시작 전에 <code>drizzle-kit migrate</code>를 실행.</li>
<li>in-memory <code>PubSub</code>를 두 번째 인스턴스를 실행하기 전에 바꾸십시오. 한 인스턴스에 추가된 주석은 다른 사람에게 연결된 구독자에 도달하지 않습니다. Redis 또는 다른 브로커 (<code>PubSub</code> 구현 참조)에 의해 한 백업을 사용하여 throttler 공유 저장소를 제공하고, <code>/graphql</code>에서 WebSocket 업그레이드를 전달합니다. <a href="https://github.com/apollographql/graphql-subscriptions#pubsub-implementations">↗ PubSub implementations</a> <a href="#/security/rate-limiting#storages">↗ storage</a></li>
<li>로드밸런서 뒤에, <code>trustProxy</code>을 <code>NodeAdapter</code>로 전달합니다 (노드 어댑터 옵션 참조), 그래서 throttler는 클라이언트의 주소를 볼 수 있습니다. <a href="#/http/performance#node-adapter-options">↗ Node adapter options</a></li>
<li><code>CORS_ORIGINS</code>을 웹 앱의 기원으로 설정하거나 브라우저가 API를 호출하지 않으면 빈 상태로 남깁니다.</li>
<li>플랫폼의 로그 드라이버와 stdout에서 JSON 로그를 수집합니다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 GraphQL 요청을 가동 (텔레메틱스보기 참조)에 의해 깨어 졌고, 각 해결자를 기록하고, 한 번의 propagate 오류를 캡처합니다 (실험 모니터링 참조). <code>@nestjs/graphql</code> 13.4.4 이상이어야 하며 <code>graphql</code> 옵션 태그는 무시하거나 작업의 사용자 이름을 지정합니다. (기록된 내용을 Shaping 참조). <a href="#/observability/dashboard#telemetry-views">↗ Telemetry views</a> <a href="#/observability/error-monitoring">↗ 오류 모니터링</a> <a href="#/observability/sdk#shaping-what-is-recorded">↗ Shaping what is recorded</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>각 사용자가 소유권을 제외한 권한으로 할 수 있는지 결정하십시오. <a href="#/security/authorization">↗ 인가</a></li>
<li>서비스 전반에 걸쳐 스키마를 분할: <a href="#/graphql/federation">Federation</a>.</li>
<li>빌드는 TypeScript 유형에서 <code>@Field()</code> 메타데이터를 추가하자: CLI 플러그인. <a href="#/graphql/cli-plugin">↗ CLI plugin</a></li>
<li>REST에 API의 동일한 종류를 구축: JWT 인증과 REST API를 구축. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></li>
</ul>
`,
  en: `<p>Build a GraphQL API in Node.js and TypeScript with NestJS, Apollo and PostgreSQL: batched resolvers, sign-in, error codes and subscriptions.</p>
<p>The API serves a blog: users write posts, keep them as drafts until they publish them, and comment on each other's posts. A GraphQL server for that takes minutes to start, and most examples stop there. This tutorial spends its time on what they leave out: the N+1 queries that nested fields cause, a draft that leaks through a field nobody thought of, errors a client can't tell apart, and a WebSocket that skips the checks every HTTP request gets.</p>
<p>By the end, the API will:</p>
<ul>
<li>Generate its schema from TypeScript classes (<a href="#/graphql/quick-start#code-first">code first</a>), served by Apollo Server on the Node adapter.</li>
<li>Keep users, posts and comments in PostgreSQL through <a href="#/data/drizzle">Drizzle</a>, and page through posts with a cursor.</li>
<li>Load nested fields in batches, so the number of SQL queries doesn't grow with a list.</li>
<li>Sign users in with mutations and <a href="#/security/authentication"><code>@nestjs/authentication</code></a>: access tokens, and refresh tokens that rotate.</li>
<li>Show a draft to its author only, through every path, and an email address to its owner only.</li>
<li>Answer with codes a client can act on (<code>UNAUTHENTICATED</code>, <code>FORBIDDEN</code>, <code>BAD_USER_INPUT</code>, <code>NOT_FOUND</code>), and hide unexpected errors in production.</li>
<li>Push new comments to signed-in subscribers over <code>graphql-ws</code>.</li>
<li>Prove it in tests against PostgreSQL, over HTTP and a real WebSocket.</li>
</ul>
<p>These are the operations, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Operation</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>posts</code>, <code>post</code>, <code>createPost</code>, <code>updatePost</code>, <code>publishPost</code>, <code>addComment</code></td>
<td><a href="#/tutorials/graphql-api#read-and-write-posts">Read and write posts</a></td>
</tr>
<tr>
<td><code>Post.author</code>, <code>Post.comments</code>, <code>User.posts</code>, <code>User.email</code>, <code>me</code></td>
<td><a href="#/tutorials/graphql-api#batch-nested-fields-with-dataloader">Batch nested fields with DataLoader</a></td>
</tr>
<tr>
<td><code>signUp</code>, <code>signIn</code>, <code>refreshToken</code></td>
<td><a href="#/tutorials/graphql-api#sign-users-in-with-mutations">Sign users in with mutations</a></td>
</tr>
<tr>
<td><code>commentAdded</code></td>
<td><a href="#/tutorials/graphql-api#push-new-comments-with-subscriptions">Push new comments with subscriptions</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-graphql-api">nestjs/example-graphql-api</a>, with its tests and a CI workflow.</p>
</blockquote>
<p>You need Node.js 22.18 or later, which runs the subscription script's TypeScript directly and has a WebSocket client built in, and Docker to run PostgreSQL locally.</p>
<h2 id="create-the-project">Create the project</h2>
<p>Create the project with the <a href="#/cli/overview">Nest CLI</a>. <code>--minimal</code> generates an application whose code is one file, which this tutorial replaces. It also installs the <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, and wires it into that file; the application's own files keep it:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new blog-api --minimal
$ cd blog-api</code></pre>
<p>Install the <a href="#/http/performance#node-adapter">Node adapter</a> in place of Express, the GraphQL packages, DataLoader, class-validator, and the packages for configuration, the database, sign-in and rate limiting:</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node @nestjs/graphql @nestjs/apollo @apollo/server @as-integrations/express5 graphql graphql-ws graphql-subscriptions dataloader class-validator class-transformer zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>The Apollo driver serves GraphQL through Apollo Server's Express integration on the Node adapter too, whose requests and responses have the Express API: without <code>@as-integrations/express5</code>, the application stops at startup with <code>The "@as-integrations/express5" package is missing</code>. <code>@nestjs/graphql</code> depends on <code>graphql-ws</code> already; the tests and a script import its client.</p>
<p>Delete <code>src/main.ts</code>: <a href="#/tutorials/graphql-api#assemble-the-application">Assemble the application</a> writes a new one. Start PostgreSQL in a container:</p>
<pre data-lang="bash"><code>$ docker run -d --name blog-db -e POSTGRES_PASSWORD=blog -e POSTGRES_DB=blog -p 5432:5432 postgres:17</code></pre>
<p>Create a <code>.env</code> file in the project's root directory, which <code>ConfigModule</code> and <code>drizzle-kit</code> read:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:blog@localhost:5432/blog
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>The configuration is a Zod schema, which <code>ConfigModule</code> validates at startup, as in the <a href="#/tutorials/rest-api-jwt-authentication#store-notes-in-postgresql">other tutorials</a>. The application refuses to start when a variable is missing or malformed:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // Signs the access tokens: at least 32 bytes.
  JWT_SECRET: z.string().min(32),
  // The browser origins allowed to call the API, comma-separated. None by default.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =&gt; value.split(',').map((origin) =&gt; origin.trim()).filter(Boolean))
    .pipe(z.array(z.url())),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<h2 id="store-the-blog-in-postgresql">Store the blog in PostgreSQL</h2>
<p>The tables, in Drizzle's schema language. <code>refresh_tokens</code> is what <code>@nestjs/authentication</code> keeps for refresh tokens, as in <a href="#/tutorials/rest-api-jwt-authentication#store-the-refresh-tokens">tutorial 1</a>:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

// Milliseconds, like a JavaScript Date: a cursor holds the exact value it compares with.
const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date', precision: 3 });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const posts = pgTable(
  'posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    body: text('body').notNull(),
    // Null while the post is a draft.
    publishedAt: at('published_at'),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // The published list, newest first, with the id as the tiebreaker.
    index('posts_published_at_id_idx').on(table.publishedAt.desc(), table.id.desc()),
    index('posts_author_id_created_at_idx').on(table.authorId, table.createdAt),
  ],
);

export const comments = pgTable(
  'comments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    postId: uuid('post_id')
      .notNull()
      .references(() =&gt; posts.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('comments_post_id_created_at_idx').on(table.postId, table.createdAt)],
);

// What @nestjs/authentication keeps for refresh tokens, stored by their SHA-256.
export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: text('id').primaryKey(),
    familyId: text('family_id').notNull(),
    userId: text('user_id').notNull(),
    createdAt: at('created_at').notNull(),
    expiresAt: at('expires_at').notNull(),
    familyExpiresAt: at('family_expires_at').notNull(),
    usedAt: at('used_at'),
    // A family is revoked when any of its tokens is.
    revoked: boolean('revoked').notNull().default(false),
    claims: jsonb('claims').$type&lt;Record&lt;string, unknown&gt;&gt;(),
  },
  (table) =&gt; [
    index('refresh_tokens_family_id_idx').on(table.familyId),
    index('refresh_tokens_user_id_idx').on(table.userId),
    index('refresh_tokens_family_expires_at_idx').on(table.familyExpiresAt),
  ],
);

export type UserRow = typeof users.$inferSelect;
export type PostRow = typeof posts.$inferSelect;
export type CommentRow = typeof comments.$inferSelect;</code></pre>
<p>A draft is a post without <code>publishedAt</code>. PostgreSQL keeps microseconds by default, and a JavaScript <code>Date</code> milliseconds, so the timestamps have a precision of 3: a cursor then holds exactly the value it's compared with. Add a <code>drizzle.config.ts</code> to the project's root directory:</p>
<pre data-lang='typescript title="drizzle.config.ts"'><code>import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>Generate the first migration from the schema, and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=init
$ npx drizzle-kit migrate</code></pre>
<h2 id="define-the-schema-in-typescript">Define the schema in TypeScript</h2>
<p>In the code first approach, Nest generates the GraphQL schema from classes and their decorators (see <a href="#/graphql/resolvers#object-types">Object types</a>). A user:</p>
<pre data-lang='typescript title="src/users/user.model"'><code>import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  name: string;

  // Not a @Field: UsersResolver adds it to the schema, for the user themselves only.
  email: string;

  @Field()
  createdAt: Date;
}</code></pre>
<p><code>email</code> is a property, but not a field: only a field resolver that checks who is asking <a href="#/tutorials/graphql-api#batch-nested-fields-with-dataloader">puts it in the schema</a>. A post, and the connection that a list of posts comes in, the shape Relay and most clients page with:</p>
<pre data-lang='typescript title="src/posts/post.model"'><code>import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Post {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  title: string;

  @Field()
  body: string;

  @Field(() =&gt; Date, { nullable: true, description: 'Null while the post is a draft.' })
  publishedAt: Date | null;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  // Resolved by PostsResolver as \`author\`.
  authorId: string;
}

@ObjectType()
export class PostEdge {
  @Field()
  cursor: string;

  @Field(() =&gt; Post)
  node: Post;
}

@ObjectType()
export class PageInfo {
  @Field()
  hasNextPage: boolean;

  @Field(() =&gt; String, { nullable: true })
  endCursor: string | null;
}

@ObjectType()
export class PostConnection {
  @Field(() =&gt; [PostEdge])
  edges: PostEdge[];

  @Field(() =&gt; PageInfo)
  pageInfo: PageInfo;
}</code></pre>
<p>A comment:</p>
<pre data-lang='typescript title="src/posts/comment.model"'><code>import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Comment {
  @Field(() =&gt; ID)
  id: string;

  @Field()
  body: string;

  @Field()
  createdAt: Date;

  postId: string;
  // Resolved by CommentsResolver as \`author\`.
  authorId: string;
}</code></pre>
<p>A post's author and comments aren't properties of these classes: they're fields with resolvers of their own, which load them in batches.</p>
<h3 id="validate-arguments-with-class-validator">Validate arguments with class-validator</h3>
<p>The arguments are <code>@ArgsType()</code> and <code>@InputType()</code> classes with class-validator rules, which the global <code>ValidationPipe</code> checks before a resolver runs (see <a href="#/application/validation">Validation</a>). One class defines both the GraphQL type and its rules, so the two can't drift apart. GraphQL refuses a value of the wrong type; the rules check the rest, such as a UUID's format or a title's length:</p>
<pre data-lang='typescript title="src/posts/posts.inputs"'><code>import { ArgsType, Field, ID, InputType, Int } from '@nestjs/graphql';
import { IsOptional, IsString, IsUUID, Length, Max, MaxLength, Min, ValidateIf } from 'class-validator';

// Optional, but never null: @IsOptional() would let a null through to a NOT NULL column.
const ifSent = ValidateIf((_object, value) =&gt; value !== undefined);

@ArgsType()
export class PostArgs {
  @Field(() =&gt; ID)
  @IsUUID()
  id: string;
}

/** The size of a list, such as a post's comments. */
@ArgsType()
export class FirstArgs {
  @Field(() =&gt; Int, { defaultValue: 10 })
  @Min(1)
  @Max(50)
  first: number;
}

@ArgsType()
export class PostsArgs extends FirstArgs {
  @Field(() =&gt; String, { nullable: true, description: 'The endCursor of the previous page.' })
  @IsOptional()
  @MaxLength(100)
  after?: string | null;
}

@InputType()
export class CreatePostInput {
  @Field()
  @Length(1, 200)
  title: string;

  @Field()
  @MaxLength(50_000)
  body: string;
}

@InputType()
export class UpdatePostInput {
  @Field(() =&gt; ID)
  @IsUUID()
  id: string;

  @Field(() =&gt; String, { nullable: true })
  @ifSent
  @IsString()
  @Length(1, 200)
  title?: string;

  @Field(() =&gt; String, { nullable: true })
  @ifSent
  @IsString()
  @MaxLength(50_000)
  body?: string;
}

@InputType()
export class AddCommentInput {
  @Field(() =&gt; ID)
  @IsUUID()
  postId: string;

  @Field()
  @Length(1, 5_000)
  body: string;
}

@ArgsType()
export class CommentAddedArgs {
  @Field(() =&gt; ID)
  @IsUUID()
  postId: string;
}</code></pre>
<ul>
<li><strong>Optional, never null.</strong> A client may send <code>null</code> for any nullable argument. <code>@IsOptional()</code> skips the rules for <code>null</code> too, so <code>title: null</code> would reach the <code>NOT NULL</code> column and fail there, as an internal error. <code>ifSent</code> skips them only when the field is missing.</li>
<li><strong>Every list has a maximum</strong>, and ids must be UUIDs: PostgreSQL would refuse any other string with an error of its own.</li>
</ul>
<h2 id="read-and-write-posts">Read and write posts</h2>
<p>Every query that reads posts adds one condition, so whether a draft is visible is decided in one place:</p>
<pre data-lang='typescript title="src/posts/visibility.ts"'><code>import { eq, isNotNull, or, type SQL } from 'drizzle-orm';
import { posts } from '../database/schema.js';

/** The posts a viewer may see: every published post, and their own drafts. Every query that reads posts uses it. */
export function visibleTo(viewerId: string | null): SQL {
  const published = isNotNull(posts.publishedAt);
  return viewerId ? or(published, eq(posts.authorId, viewerId))! : published;
}</code></pre>
<p>Nest's GraphQL driver turns an <code>HttpException</code> into an error with a code: 400 becomes <code>BAD_REQUEST</code>, 401 <code>UNAUTHENTICATED</code>, 403 <code>FORBIDDEN</code>, 422 <code>BAD_USER_INPUT</code>, and every other status, 404 and 409 among them, <code>INTERNAL_SERVER_ERROR</code>, which tells a client nothing. The other answers are <code>GraphQLError</code>s with a code of their own:</p>
<pre data-lang='typescript title="src/graphql/errors.ts"'><code>import { Catch, type ValidationError } from '@nestjs/common';
import type { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';

export function notFound(what: string): never {
  throw new GraphQLError(\`\${what} not found\`, { extensions: { code: 'NOT_FOUND' } });
}

/** The validation pipe's errors: BAD_USER_INPUT, with every message, by field. */
export function badUserInput(errors: ValidationError[]): GraphQLError {
  const fields = Object.fromEntries(errors.map((error) =&gt; [error.property, Object.values(error.constraints ?? {})]));
  return new GraphQLError(Object.values(fields).flat().join('; '), {
    extensions: { code: 'BAD_USER_INPUT', fields },
  });
}

/** A GraphQLError is an answer the code chose: pass it on. Nest would log it as an unexpected error. */
@Catch(GraphQLError)
export class GraphQLErrorFilter implements GqlExceptionFilter {
  catch(error: GraphQLError) {
    return error;
  }
}</code></pre>
<ul>
<li><strong><code>badUserInput()</code></strong> replaces the <code>ValidationPipe</code>'s default exception, a 400, which the driver reports as <code>BAD_REQUEST</code>, with the messages in <code>extensions.originalError</code>.</li>
<li><strong><code>GraphQLErrorFilter</code></strong> is an <a href="#/graphql/other-features#exception-filters">exception filter</a>. Nest logs every error that isn't an <code>HttpException</code> as unexpected, with its stack trace: without the filter, every <code>NOT_FOUND</code> would be one.</li>
</ul>
<p>The service reads and writes posts and comments:</p>
<pre data-lang='typescript title="src/posts/posts.service"'><code>import { ForbiddenException, Inject, Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { isUUID } from 'class-validator';
import { and, desc, eq, isNotNull, lt, or, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { GraphQLError } from 'graphql';
import { PubSub } from 'graphql-subscriptions';
import { comments, posts, type CommentRow, type PostRow } from '../database/schema.js';
import { notFound } from '../graphql/errors.js';
import type { AddCommentInput, CreatePostInput, PostsArgs, UpdatePostInput } from './posts.inputs.js';
import { visibleTo } from './visibility.js';

export const PUB_SUB = Symbol('PUB_SUB');
// One topic per post: a comment wakes the subscribers of its own post only.
export const commentAddedTopic = (postId: string) =&gt; \`commentAdded.\${postId}\`;

@Injectable()
export class PostsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    @Inject(PUB_SUB) private readonly pubSub: PubSub,
  ) {}

  /** Published posts, newest first, one page at a time. */
  async list({ first, after }: PostsArgs) {
    const cursor = after ? decodeCursor(after) : undefined;
    const rows = await this.db
      .select()
      .from(posts)
      .where(
        and(
          isNotNull(posts.publishedAt),
          // After the cursor: published earlier, or in the same millisecond with a smaller id.
          cursor &amp;&amp;
            or(
              lt(posts.publishedAt, cursor.publishedAt),
              and(eq(posts.publishedAt, cursor.publishedAt), lt(posts.id, cursor.id)),
            ),
        ),
      )
      .orderBy(desc(posts.publishedAt), desc(posts.id))
      // One more than a page: if it comes back, there's a next page.
      .limit(first + 1);
    const edges = rows.slice(0, first).map((node) =&gt; ({ node, cursor: encodeCursor(node) }));
    return { edges, pageInfo: { hasNextPage: rows.length &gt; first, endCursor: edges.at(-1)?.cursor ?? null } };
  }

  /** The post, if the viewer may see it: someone else's draft is as missing as an unknown id. */
  async findVisible(id: string, viewerId: string | null): Promise&lt;PostRow | null&gt; {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(and(eq(posts.id, id), visibleTo(viewerId)));
    return post ?? null;
  }

  async create(authorId: string, input: CreatePostInput): Promise&lt;PostRow&gt; {
    const [post] = await this.db
      .insert(posts)
      .values({ ...input, authorId })
      .returning();
    return post;
  }

  async update(authorId: string, { id, ...changes }: UpdatePostInput): Promise&lt;PostRow&gt; {
    // The author is part of the statement: no window between a check and the write.
    const [post] = await this.db
      .update(posts)
      .set({ ...changes, updatedAt: new Date() })
      .where(and(eq(posts.id, id), eq(posts.authorId, authorId)))
      .returning();
    return post ?? this.refuse(id, authorId);
  }

  async publish(authorId: string, id: string): Promise&lt;PostRow&gt; {
    // coalesce(): publishing a published post again keeps its date.
    const [post] = await this.db
      .update(posts)
      .set({ publishedAt: sql\`coalesce(\${posts.publishedAt}, now())\` })
      .where(and(eq(posts.id, id), eq(posts.authorId, authorId)))
      .returning();
    return post ?? this.refuse(id, authorId);
  }

  async addComment(authorId: string, { postId, body }: AddCommentInput): Promise&lt;CommentRow&gt; {
    // Published posts only: to anyone, the author included, a draft takes no comments.
    if (!(await this.findVisible(postId, null))) {
      notFound('Post');
    }
    const [comment] = await this.db.insert(comments).values({ postId, authorId, body }).returning();
    await this.pubSub.publish(commentAddedTopic(postId), { commentAdded: comment });
    return comment;
  }

  /** Why a write matched nothing: someone else's post is FORBIDDEN, if the user may see it. */
  private async refuse(id: string, userId: string): Promise&lt;never&gt; {
    if (await this.findVisible(id, userId)) {
      throw new ForbiddenException('Only the author can change this post');
    }
    notFound('Post');
  }
}

// The cursor is the last post's publication time and id: opaque to clients,
// but client input all the same, checked before it reaches a query.
function encodeCursor(post: PostRow): string {
  return Buffer.from(\`\${post.publishedAt!.getTime()}:\${post.id}\`).toString('base64url');
}

function decodeCursor(cursor: string): { publishedAt: Date; id: string } {
  const [, time, id] = /^(\\d{1,15}):([0-9a-f-]{36})$/.exec(Buffer.from(cursor, 'base64url').toString()) ?? [];
  if (!time || !isUUID(id)) {
    throw new GraphQLError('Invalid cursor', { extensions: { code: 'BAD_USER_INPUT' } });
  }
  return { publishedAt: new Date(Number(time)), id };
}</code></pre>
<ul>
<li><strong>The list pages with a cursor</strong>: the last post's publication time and id, with the id as the tiebreaker in the order, the index and the condition. Unlike an offset, a cursor doesn't shift when a post is published while someone reads page 1. It's client input all the same, checked before it reaches a query.</li>
<li><strong>Writes are one statement, with the author in the <code>WHERE</code> clause.</strong> When it matches nothing, <code>refuse()</code> finds out why: a post the user may see, but someone else's, is <code>FORBIDDEN</code>. Anything else, another user's draft included, is <code>NOT_FOUND</code>, the same as an id that doesn't exist.</li>
</ul>
<p>The resolver maps the queries, mutations and fields of <code>Post</code> to the service (see <a href="#/graphql/resolvers">Resolvers</a> and <a href="#/graphql/mutations">Mutations</a>):</p>
<pre data-lang='typescript title="src/posts/posts.resolver"'><code>import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Args, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { User } from '../users/user.model.js';
import { UsersLoader } from '../users/users.loader.js';
import { CommentsLoader } from './comments.loader.js';
import { Comment } from './comment.model.js';
import { Post, PostConnection } from './post.model.js';
import { CreatePostInput, FirstArgs, PostArgs, PostsArgs, UpdatePostInput } from './posts.inputs.js';
import { PostsService } from './posts.service.js';

// Anyone may read; a signed-in viewer also sees their own drafts.
@Authenticate({ optional: true })
@Resolver(() =&gt; Post)
export class PostsResolver {
  constructor(
    private readonly postsService: PostsService,
    private readonly usersLoader: UsersLoader,
    private readonly commentsLoader: CommentsLoader,
  ) {}

  @Query(() =&gt; PostConnection)
  posts(@Args() args: PostsArgs) {
    return this.postsService.list(args);
  }

  @Query(() =&gt; Post, { nullable: true })
  post(@Args() { id }: PostArgs, @CurrentUser('id') viewerId: string | null) {
    return this.postsService.findVisible(id, viewerId ?? null);
  }

  @ResolveField(() =&gt; User)
  author(@Parent() post: Post) {
    return this.usersLoader.load(post.authorId);
  }

  @ResolveField(() =&gt; [Comment])
  comments(@Parent() post: Post, @Args() { first }: FirstArgs) {
    return this.commentsLoader.load(post.id, first);
  }

  @Authenticate({ optional: false })
  @Mutation(() =&gt; Post)
  createPost(@CurrentUser('id') userId: string, @Args('input') input: CreatePostInput) {
    return this.postsService.create(userId, input);
  }

  @Authenticate({ optional: false })
  @Mutation(() =&gt; Post)
  updatePost(@CurrentUser('id') userId: string, @Args('input') input: UpdatePostInput) {
    return this.postsService.update(userId, input);
  }

  @Authenticate({ optional: false })
  @Mutation(() =&gt; Post)
  publishPost(@CurrentUser('id') userId: string, @Args() { id }: PostArgs) {
    return this.postsService.publish(userId, id);
  }
}</code></pre>
<ul>
<li><strong>Reads are open to everyone.</strong> <code>@nestjs/authentication</code>'s global guard requires a user on every operation, unless it says otherwise. With <code>optional</code>, anonymous readers get through, and <code>@CurrentUser()</code> still gets the user when the request has a valid token, so authors see their drafts. A <code>@Public()</code> operation runs no authentication, and <code>@CurrentUser()</code> is always <code>null</code> there.</li>
<li><strong>Mutations require a user again</strong>, with <code>optional</code> set to <code>false</code>: method options are merged over the class's.</li>
<li><strong><code>author</code> and <code>comments</code> go through <code>UsersLoader</code> and <code>CommentsLoader</code></strong>, which the next section writes.</li>
</ul>
<h2 id="batch-nested-fields-with-dataloader">Batch nested fields with DataLoader</h2>
<p>A query for 50 posts with their authors runs the <code>author</code> resolver 50 times, and if each one sent its own query, the request would send 51: the N+1 problem. <a href="https://github.com/graphql/dataloader">DataLoader</a>, a small library from the GraphQL project that this documentation doesn't otherwise cover, collects the keys resolvers ask for in one tick, and loads them with one call of a batch function. Each table has its own loader, in its feature's folder: a new field adds a method to the loader of the table it reads, not to a shared class. Users by id:</p>
<pre data-lang='typescript title="src/users/users.loader"'><code>import { Injectable, Scope } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import DataLoader from 'dataloader';
import { getColumns, inArray } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../database/schema.js';
import type { User } from './user.model.js';

const { passwordHash: _, ...columns } = getColumns(users);

/** Users by id, for one request. */
@Injectable({ scope: Scope.REQUEST })
export class UsersLoader {
  // Batching without a cache: a subscription is one request for as long as it runs,
  // and each of its events must see the rows as they are now.
  private readonly byId = new DataLoader&lt;string, User | undefined&gt;(
    async (ids) =&gt; {
      const rows = await this.db.select(columns).from(users).where(inArray(users.id, [...ids]));
      return ids.map((id) =&gt; rows.find((row) =&gt; row.id === id));
    },
    { cache: false },
  );

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  load(id: string): Promise&lt;User | undefined&gt; {
    return this.byId.load(id);
  }
}</code></pre>
<ul>
<li><strong>Request-scoped.</strong> Nest creates a new instance for every request (see <a href="#/fundamentals/injection-scopes">Injection scopes</a>), so a request's batches never mix with another viewer's, and nothing it loaded outlives it. The scope bubbles up: the resolvers that inject a loader are request-scoped too. In GraphQL, a request is one operation, and a subscription is one request for as long as it runs, whatever else its socket carries.</li>
<li><strong>No cache.</strong> With DataLoader's cache on, the subscription's later events would be served the rows its first event loaded: a comment that arrives after its author publishes a post would still list the author's posts as they were.</li>
</ul>
<p>The first comments of each post: <code>row_number()</code> numbers each post's comments separately, where a <code>LIMIT</code> would count all of them together, and each <code>first</code> gets its own DataLoader, since it changes the query:</p>
<pre data-lang='typescript title="src/posts/comments.loader"'><code>import { Injectable, Scope } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import DataLoader from 'dataloader';
import { getColumns, inArray, lte, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { comments, type CommentRow } from '../database/schema.js';

/** The first comments of each post, oldest first, for one request. */
@Injectable({ scope: Scope.REQUEST })
export class CommentsLoader {
  // One DataLoader per \`first\`.
  private readonly byFirst = new Map&lt;number, DataLoader&lt;string, CommentRow[]&gt;&gt;();

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  load(postId: string, first: number): Promise&lt;CommentRow[]&gt; {
    let loader = this.byFirst.get(first);
    if (!loader) {
      // No cache, as in UsersLoader.
      loader = new DataLoader((postIds) =&gt; this.firstOfEach([...postIds], first), { cache: false });
      this.byFirst.set(first, loader);
    }
    return loader.load(postId);
  }

  private async firstOfEach(postIds: string[], first: number): Promise&lt;CommentRow[][]&gt; {
    const ranked = this.db
      .select({
        ...getColumns(comments),
        rank: sql&lt;number&gt;\`row_number() over (partition by \${comments.postId} order by \${comments.createdAt}, \${comments.id})\`.as('rank'),
      })
      .from(comments)
      .where(inArray(comments.postId, postIds))
      .as('ranked');
    const rows = await this.db.select().from(ranked).where(lte(ranked.rank, first)).orderBy(ranked.rank);
    return postIds.map((id) =&gt; rows.filter((row) =&gt; row.postId === id));
  }
}</code></pre>
<p>The latest posts of each author that the viewer may see. A request has one viewer, so the key leaves it out; a singleton would keep the first viewer it saw:</p>
<pre data-lang='typescript title="src/posts/posts.loader"'><code>import { Injectable, Scope } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import DataLoader from 'dataloader';
import { and, getColumns, inArray, lte, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { posts, type PostRow } from '../database/schema.js';
import { visibleTo } from './visibility.js';

/** The latest posts of each author that the viewer may see, for one request. */
@Injectable({ scope: Scope.REQUEST })
export class PostsLoader {
  // One DataLoader per \`first\`; a request has one viewer.
  private readonly byFirst = new Map&lt;number, DataLoader&lt;string, PostRow[]&gt;&gt;();

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  load(authorId: string, first: number, viewerId: string | null): Promise&lt;PostRow[]&gt; {
    let loader = this.byFirst.get(first);
    if (!loader) {
      // No cache, as in UsersLoader.
      loader = new DataLoader((authorIds) =&gt; this.latestOfEach([...authorIds], first, viewerId), { cache: false });
      this.byFirst.set(first, loader);
    }
    return loader.load(authorId);
  }

  private async latestOfEach(authorIds: string[], first: number, viewerId: string | null): Promise&lt;PostRow[][]&gt; {
    const ranked = this.db
      .select({
        ...getColumns(posts),
        rank: sql&lt;number&gt;\`row_number() over (partition by \${posts.authorId} order by \${posts.publishedAt} desc nulls first, \${posts.id} desc)\`.as('rank'),
      })
      .from(posts)
      .where(and(inArray(posts.authorId, authorIds), visibleTo(viewerId)))
      .as('ranked');
    const rows = await this.db.select().from(ranked).where(lte(ranked.rank, first)).orderBy(ranked.rank);
    return authorIds.map((id) =&gt; rows.filter((row) =&gt; row.authorId === id));
  }
}</code></pre>
<p><code>User.posts</code> reads posts, so its resolver lives in the posts folder: <code>PostsModule</code> imports <code>UsersModule</code> for <code>UsersLoader</code>, and never the reverse, so the modules don't import each other:</p>
<pre data-lang='typescript title="src/posts/user-posts.resolver"'><code>import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Args, Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { User } from '../users/user.model.js';
import { Post } from './post.model.js';
import { FirstArgs } from './posts.inputs.js';
import { PostsLoader } from './posts.loader.js';

// A field of User, resolved here, in the posts feature: PostsModule imports UsersModule, never the reverse.
@Authenticate({ optional: true })
@Resolver(() =&gt; User)
export class UserPostsResolver {
  constructor(private readonly postsLoader: PostsLoader) {}

  @ResolveField(() =&gt; [Post])
  posts(@Parent() user: User, @Args() { first }: FirstArgs, @CurrentUser('id') viewerId: string | null) {
    return this.postsLoader.load(user.id, first, viewerId ?? null);
  }
}</code></pre>
<p>The user resolver has <code>me</code> and <code>email</code>:</p>
<pre data-lang='typescript title="src/users/users.resolver"'><code>import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { User } from './user.model.js';

@Authenticate({ optional: true })
@Resolver(() =&gt; User)
export class UsersResolver {
  @Authenticate({ optional: false })
  @Query(() =&gt; User)
  me(@CurrentUser() user: User) {
    return user;
  }

  // Only the user themselves sees their address; anyone else gets null.
  @ResolveField(() =&gt; String, { nullable: true })
  email(@Parent() user: User, @CurrentUser('id') viewerId: string | null) {
    return user.id === viewerId ? user.email : null;
  }
}</code></pre>
<p><code>email</code> is a field resolver, not a <a href="#/graphql/field-middleware">field middleware</a>: middleware only has the context, whose <code>req.user</code> over <code>graphql-ws</code> is the socket's last authenticated operation's (see <a href="#/security/authentication#graphql-and-websockets">GraphQL and WebSockets</a>), and <code>@CurrentUser()</code> is this operation's.</p>
<h2 id="sign-users-in-with-mutations">Sign users in with mutations</h2>
<p>Sign-up, sign-in and refresh work as in <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">tutorial 1</a>: an access token that lives 15 minutes, and a refresh token that rotates on every use. Here they're mutations, and three files differ from tutorial 1's: users have a name, the user type is the GraphQL model, and the realm is the blog's. The users repository is the only code that sees password hashes:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../database/schema.js';
import type { User } from './user.model.js';

const columns = { id: users.id, email: users.email, name: users.name, createdAt: users.createdAt };

/** Only \`User\` objects leave this class: password hashes stay inside. */
@Injectable()
export class UsersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** The new user, or \`null\` when the email is taken. */
  async create(email: string, name: string, passwordHash: string): Promise&lt;User | null&gt; {
    // One statement: two sign-ups with the same email can't both succeed.
    const [user] = await this.db
      .insert(users)
      .values({ email: normalize(email), name, passwordHash })
      .onConflictDoNothing({ target: users.email })
      .returning(columns);
    return user ?? null;
  }

  async findById(id: string): Promise&lt;User | null&gt; {
    const [user] = await this.db.select(columns).from(users).where(eq(users.id, id));
    return user ?? null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise&lt;{ user: User; passwordHash: string } | null&gt; {
    const [row] = await this.db.select().from(users).where(eq(users.email, normalize(email)));
    if (!row) {
      return null;
    }
    const { passwordHash, ...user } = row;
    return { user, passwordHash };
  }
}

export const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();</code></pre>
<p>The users module provides it to the authentication code, and <code>UsersLoader</code> to the posts feature:</p>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { UsersLoader } from './users.loader.js';
import { UsersRepository } from './users.repository.js';
import { UsersResolver } from './users.resolver.js';

@Module({
  providers: [UsersRepository, UsersLoader, UsersResolver],
  exports: [UsersRepository, UsersLoader],
})
export class UsersModule {}</code></pre>
<p><code>PasswordHasher</code> hashes passwords with scrypt. <code>verify()</code> checks a dummy hash when there's no such account, so the response time doesn't reveal which emails are registered:</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { GraphQLError } from 'graphql';
import type { User } from '../users/user.model.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, name: string, password: string): Promise&lt;User&gt; {
    const user = await this.usersRepository.create(email, name, await this.passwordHasher.hash(password));
    if (!user) {
      throw new GraphQLError('Email already registered', { extensions: { code: 'EMAIL_TAKEN' } });
    }
    return user;
  }

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account, verify() checks a dummy hash, so the response
    // time doesn't reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    return valid &amp;&amp; found ? found.user : null;
  }
}</code></pre>
<p><code>JwtBearerProvider</code> reads the <code>Authorization</code> header, checks the token's signature, expiry, issuer and audience, and passes its claims to <code>validate()</code>:</p>
<pre data-lang='typescript title="src/auth/jwt-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { User } from '../users/user.model.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the \`accessToken\` options.
    super({ realm: 'blog' });
    registry.registerProvider(this);
  }

  // Called once the signature, \`exp\`, \`iss\` and \`aud\` checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<p>Two files are tutorial 1's. Copy <code>src/auth/drizzle-refresh-token.store.ts</code> from <a href="#/tutorials/rest-api-jwt-authentication#store-the-refresh-tokens">Store the refresh tokens</a> as it is: it keeps the refresh tokens in PostgreSQL, and its conditional <code>UPDATE</code> lets exactly one of two refreshes with the same token win. Copy <code>src/auth/auth-types.ts</code> from <a href="#/tutorials/rest-api-jwt-authentication#users">Users</a>, with <code>User</code> imported from <code>../users/user.model.js</code> instead of <code>../users/user.js</code>, so <code>@CurrentUser('id')</code> accepts only keys of <code>User</code>.</p>
<p>The mutations' inputs, and what they return:</p>
<pre data-lang='typescript title="src/auth/auth.inputs"'><code>import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, Length, MaxLength } from 'class-validator';

@InputType()
export class SignUpInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @Length(1, 100)
  name: string;

  @Field()
  @Length(12, 128)
  password: string;
}

@InputType()
export class SignInInput {
  @Field()
  @IsEmail()
  email: string;

  // No minimum here: a password set under an older rule still signs in.
  @Field()
  @MaxLength(128)
  password: string;
}

@InputType()
export class RefreshTokenInput {
  @Field()
  @IsNotEmpty()
  refreshToken: string;
}

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;

  @Field(() =&gt; Int, { description: "The access token's lifetime, in seconds." })
  expiresIn: number;
}</code></pre>
<p>The resolver issues the tokens with <code>TokenService</code>. A reused refresh token means two parties hold it, so <code>TokenService</code> revokes its family, and throws an <code>AuthenticationError</code>, which the client gets as <code>UNAUTHENTICATED</code> (see <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a>):</p>
<pre data-lang='typescript title="src/auth/auth.resolver"'><code>import { Logger, UnauthorizedException, UseGuards } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { SkipThrottle, Throttle, hours, minutes } from '@nestjs/throttler';
import { AuthPayload, RefreshTokenInput, SignInInput, SignUpInput } from './auth.inputs.js';
import { CredentialsService } from './credentials.service.js';
import { GqlThrottlerGuard } from './gql-throttler.guard.js';

@Public()
@UseGuards(GqlThrottlerGuard)
@Resolver()
export class AuthResolver {
  private readonly logger = new Logger(AuthResolver.name);

  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  @SkipThrottle({ account: true })
  @Throttle({ default: { limit: 10, ttl: hours(1) } })
  @Mutation(() =&gt; AuthPayload)
  async signUp(@Args('input') { email, name, password }: SignUpInput) {
    const user = await this.credentialsService.register(email, name, password);
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  @Throttle({
    default: { limit: 30, ttl: minutes(15) },
    account: { limit: 5, ttl: minutes(15) },
  })
  @Mutation(() =&gt; AuthPayload)
  async signIn(@Args('input') { email, password }: SignInInput) {
    const user = await this.credentialsService.verify(email, password);
    if (!user) {
      this.logger.warn('Sign-in failed', { email });
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  // An unknown, expired or reused refresh token is UNAUTHENTICATED; reuse revokes the family.
  @Mutation(() =&gt; AuthPayload)
  refreshToken(@Args('input') { refreshToken }: RefreshTokenInput) {
    return this.tokenService.refresh(refreshToken);
  }
}</code></pre>
<p>The auth module:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthResolver } from './auth.resolver.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [UsersModule],
  providers: [AuthResolver, JwtAuth, CredentialsService, DrizzleRefreshTokenStore],
})
export class AuthModule {}</code></pre>
<h3 id="rate-limit-sign-in">Rate-limit sign-in</h3>
<p>The limits are <a href="#/tutorials/rest-api-jwt-authentication#rate-limit-sign-in">tutorial 1's</a>. <code>GqlThrottlerGuard</code>, in <code>src/auth/gql-throttler.guard.ts</code>, is the guard from <a href="#/security/rate-limiting#graphql">GraphQL</a>, applied to <code>AuthResolver</code> only, since with <code>fieldResolverEnhancers</code> a global guard would count every field resolved. It also overrides <code>throwThrottlingException()</code> to throw a <code>GraphQLError</code> with the code <code>TOO_MANY_REQUESTS</code> and <code>retryAfter</code>, the seconds until the block lifts (<code>timeToBlockExpire</code>): a 429 would reach the client as <code>INTERNAL_SERVER_ERROR</code>. What's this app's own is the <code>account</code> tracker, which <code>AppModule</code> configures, and which reads the email from the mutation's arguments rather than a request body, normalized with the users repository's <code>normalize()</code>. The same file exports it:</p>
<pre data-lang='typescript title="src/auth/gql-throttler.guard"'><code>// ...

/** The address the mutation's \`input\` names, normalized as the users table stores it, or \`''\`. */
export function accountEmail(context: ExecutionContext): string {
  const email = GqlExecutionContext.create(context).getArgs&lt;{ input?: { email?: unknown } }&gt;().input?.email;
  return typeof email === 'string' ? normalize(email) : '';
}</code></pre>
<h2 id="configure-the-graphql-module">Configure the GraphQL module</h2>
<p>The GraphQL module's options come from a class, which Nest creates with its dependencies (see <a href="#/graphql/quick-start#async-configuration">Async configuration</a>):</p>
<pre data-lang='typescript title="src/graphql/graphql.config"'><code>import type { IncomingMessage } from 'node:http';
import type { ApolloDriverConfig } from '@nestjs/apollo';
import { Injectable } from '@nestjs/common';
import { WsAuthenticator } from '@nestjs/authentication';
import type { GqlOptionsFactory } from '@nestjs/graphql';
import { GraphQLError, getOperationAST, parse } from 'graphql';
import type { Context, SubscribePayload } from 'graphql-ws';
import type { Extra } from 'graphql-ws/use/ws';

type SocketContext = Context&lt;Record&lt;string, unknown&gt; | undefined, Extra&gt;;

@Injectable()
export class GraphqlConfig implements GqlOptionsFactory&lt;ApolloDriverConfig&gt; {
  constructor(private readonly wsAuthenticator: WsAuthenticator) {}

  createGqlOptions(): ApolloDriverConfig {
    const production = process.env.NODE_ENV === 'production';
    return {
      autoSchemaFile: true,
      sortSchema: true,
      subscriptions: {
        'graphql-ws': {
          onConnect: (context) =&gt; this.authenticateSocket(context as SocketContext),
          onSubscribe: (_context, _id, payload) =&gt; this.checkSocketOperation(payload),
        },
      },
      // Called for every operation. Over graphql-ws, the socket's upgrade request stands in for \`req\`.
      context: ({ req, res, extra }: { req?: IncomingMessage; res?: unknown; extra?: Extra }) =&gt; ({
        req: req ?? extra?.request,
        res,
      }),
      fieldResolverEnhancers: ['guards', 'interceptors', 'filters'],
      formatError: (error) =&gt;
        // In production, an error nobody threw on purpose tells the client nothing.
        production &amp;&amp; error.extensions?.code === 'INTERNAL_SERVER_ERROR'
          ? { message: 'Internal server error', path: error.path, extensions: { code: 'INTERNAL_SERVER_ERROR' } }
          : error,
    };
  }

  /** Runs once per socket: \`false\` closes it with 4403 Forbidden. */
  private async authenticateSocket({ connectionParams, extra }: SocketContext) {
    // Browsers can't set headers on a WebSocket: the token comes in connectionParams,
    // and goes on the upgrade request, where the guard reads it for every operation.
    if (typeof connectionParams?.authorization === 'string') {
      extra.request.headers.authorization = connectionParams.authorization;
    }
    const result = await this.wsAuthenticator.authenticateConnection(extra.socket, extra.request, { required: false });
    return result !== null;
  }

  /**
   * graphql-ws runs operations outside Apollo Server, whose plugins don't apply to them.
   * The socket serves subscriptions only; queries and mutations go over HTTP.
   */
  private checkSocketOperation({ query, operationName }: SubscribePayload) {
    let document;
    try {
      document = parse(query);
    } catch (error) {
      return [error as GraphQLError];
    }
    if (getOperationAST(document, operationName)?.operation !== 'subscription') {
      return [new GraphQLError('Only subscriptions are served over WebSocket: send queries and mutations over HTTP')];
    }
    return undefined;
  }
}</code></pre>
<ul>
<li><strong><code>context</code> is a function</strong>, as <a href="#/security/authentication#graphql-and-websockets">GraphQL and WebSockets</a> requires: the guard reads the headers of the context's <code>req</code>.</li>
<li><strong><code>fieldResolverEnhancers</code></strong> makes Nest run guards, interceptors and filters on field resolvers too (see <a href="#/graphql/other-features#execute-enhancers-at-the-field-resolver-level">Execute enhancers at the field resolver level</a>). The guard gives them <code>@CurrentUser()</code>. The filters log what they throw: without them, an error in <code>Post.author</code> reaches the client without a line in the logs.</li>
<li><strong><code>formatError</code> hides unexpected errors in production.</strong> Apollo Server leaves out the stack trace there, but keeps the message, such as a database error naming a host.</li>
<li><strong>The socket is authenticated once, when it opens.</strong> A browser can't set headers on a WebSocket, so clients send the token in <code>connectionParams</code>. <code>authenticateSocket()</code> copies it to the upgrade request, and checks it with <code>WsAuthenticator</code>, which runs the guard's providers. <code>false</code> closes the socket with 4403 before any operation.</li>
<li><strong>The socket serves subscriptions only.</strong> <code>graphql-ws</code> executes what it receives itself, outside Apollo Server, so Apollo Server's plugins never see it, and it runs a query or a mutation as readily as a subscription. The Apollo driver applies the <code>introspection</code> setting to the socket since <code>@nestjs/apollo</code> 14.2.2; before that, an introspection query got the schema over the socket even in production. <code>checkSocketOperation()</code> refuses everything but subscriptions, so the only way to send a query or a mutation is HTTP, with Apollo Server's checks.</li>
</ul>
<h2 id="push-new-comments-with-subscriptions">Push new comments with subscriptions</h2>
<p>Two resolvers serve comments: one for the <code>author</code> field, which injects <code>UsersLoader</code>, and one for the <code>addComment</code> mutation and the <code>commentAdded</code> subscription (see <a href="#/graphql/subscriptions">Subscriptions</a>). Nest requires a resolver with a <code>@Subscription()</code> to be a singleton, so it can't inject a request-scoped provider:</p>
<pre data-lang='typescript title="src/posts/comments.resolver"'><code>import { Inject } from '@nestjs/common';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { Args, Mutation, Parent, ResolveField, Resolver, Subscription } from '@nestjs/graphql';
import { PubSub } from 'graphql-subscriptions';
import { notFound } from '../graphql/errors.js';
import { User } from '../users/user.model.js';
import { UsersLoader } from '../users/users.loader.js';
import { Comment } from './comment.model.js';
import { AddCommentInput, CommentAddedArgs } from './posts.inputs.js';
import { PostsService, PUB_SUB, commentAddedTopic } from './posts.service.js';

// Request-scoped, since it injects UsersLoader.
@Authenticate({ optional: true })
@Resolver(() =&gt; Comment)
export class CommentAuthorResolver {
  constructor(private readonly usersLoader: UsersLoader) {}

  @ResolveField(() =&gt; User)
  author(@Parent() comment: Comment) {
    return this.usersLoader.load(comment.authorId);
  }
}

// A singleton: Nest requires one for a resolver with a @Subscription().
@Resolver(() =&gt; Comment)
export class CommentsResolver {
  constructor(
    private readonly postsService: PostsService,
    @Inject(PUB_SUB) private readonly pubSub: PubSub,
  ) {}

  @Mutation(() =&gt; Comment)
  addComment(@CurrentUser('id') userId: string, @Args('input') input: AddCommentInput) {
    return this.postsService.addComment(userId, input);
  }

  @Subscription(() =&gt; Comment)
  async commentAdded(@Args() { postId }: CommentAddedArgs, @CurrentUser('id') userId: string) {
    // Subscribing to someone else's draft is the same as to a post that doesn't exist.
    if (!(await this.postsService.findVisible(postId, userId))) {
      notFound('Post');
    }
    // One topic per post: a comment wakes only the subscribers of its own post.
    return this.pubSub.asyncIterableIterator(commentAddedTopic(postId));
  }
}</code></pre>
<ul>
<li><strong>Authenticated per operation.</strong> The guard runs for the subscription, with the token the socket opened with.</li>
<li><strong>Someone else's draft is <code>NOT_FOUND</code>.</strong> Drafts take no comments, but any other answer would tell the client the draft exists.</li>
<li><strong>One topic per post</strong>, rather than one topic and a <a href="#/graphql/subscriptions#filtering-subscriptions"><code>filter</code></a>, which would run for every subscriber of every post on every comment.</li>
</ul>
<p>The posts module provides the four resolvers, the service, the two loaders and the <code>PubSub</code>:</p>
<pre data-lang='typescript title="src/posts/posts.module"'><code>import { Module } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { UsersModule } from '../users/users.module.js';
import { CommentAuthorResolver, CommentsResolver } from './comments.resolver.js';
import { CommentsLoader } from './comments.loader.js';
import { PostsLoader } from './posts.loader.js';
import { PostsResolver } from './posts.resolver.js';
import { PostsService, PUB_SUB } from './posts.service.js';
import { UserPostsResolver } from './user-posts.resolver.js';

@Module({
  // For UsersLoader. UsersModule imports nothing of the posts feature.
  imports: [UsersModule],
  providers: [
    PostsResolver,
    CommentsResolver,
    CommentAuthorResolver,
    UserPostsResolver,
    PostsService,
    PostsLoader,
    CommentsLoader,
    // In memory, in this process: see the production checklist.
    { provide: PUB_SUB, useValue: new PubSub() },
  ],
  exports: [PostsLoader, CommentsLoader],
})
export class PostsModule {}</code></pre>
<h2 id="assemble-the-application">Assemble the application</h2>
<p>The root module registers the configuration, the database, authentication, GraphQL and the rate limits, and the pipe and filter that apply to every operation:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { Module, ValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { AuthenticationModule } from '@nestjs/authentication';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { GraphQLModule } from '@nestjs/graphql';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { AuthModule } from './auth/auth.module.js';
import { accountEmail } from './auth/gql-throttler.guard.js';
import { envSchema, type Env } from './config.js';
import { badUserInput, GraphQLErrorFilter } from './graphql/errors.js';
import { GraphqlConfig } from './graphql/graphql.config.js';
import { PostsModule } from './posts/posts.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'blog-api',
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          issuer: 'blog-api',
          audience: 'blog-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    GraphQLModule.forRootAsync&lt;ApolloDriverConfig&gt;({
      driver: ApolloDriver,
      useClass: GraphqlConfig,
    }),
    ThrottlerModule.forRoot([
      // Per IP address, on the mutations that sign users in.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the mutation's input names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context),
        getTracker: (req, context) =&gt; \`\${accountEmail(context)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    UsersModule,
    AuthModule,
    PostsModule,
  ],
  providers: [
    { provide: APP_PIPE, useValue: new ValidationPipe({ transform: true, exceptionFactory: badUserInput }) },
    { provide: APP_FILTER, useClass: GraphQLErrorFilter },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>ObserveModule</code> comes first</strong> in <code>imports</code>, as the <a href="#/observability/sdk#quick-start">SDK's quick start</a> does: modules shut down in reverse order, so it stops last, and sends what the others recorded (see <a href="#/observability/sdk#shutdown">Shutdown</a>). <code>createObserveModule()</code> returns it with <code>ObserveInstrument</code>, which <code>main.ts</code> passes to Nest.</li>
<li><strong>The key pair is empty until you link the project.</strong> Without one, the SDK sends nothing, and says so at startup. <code>npx @nestjs/observe link</code> writes <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> into <code>.env</code>, and adds <code>--env-file .env</code> to the <code>start</code> script, so they're in the environment before <code>AppModule</code> is imported, when the SDK reads them (see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>).</li>
<li><strong><code>transform: true</code></strong> makes the arguments instances of their classes, which class-validator needs. The pipe and the filter are providers of <code>AppModule</code>, so the tests get them too.</li>
</ul>
<p><code>main.ts</code> creates the application on the Node adapter, with the options, <code>instrument</code> among them, as the third argument:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  logger: new ConsoleLogger({
    // One JSON object per line in production; readable text in development.
    json: production,
    // Masks these properties wherever they appear in a logged object.
    redact: ['password', 'authorization', 'accessToken', 'refreshToken'],
  }),
});
app.useSecurityHeaders({
  // GraphiQL, served outside production only, loads its scripts from unpkg.com.
  contentSecurityPolicy: production
    ? true
    : { directives: { scriptSrc: ["'self'", "'unsafe-inline'", 'https://unpkg.com'] } },
});
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p>The logs are JSON in production, with passwords and tokens masked (see <a href="#/application/logger#json-logging">JSON logging</a>). The security policy is relaxed outside production for GraphiQL, which loads its scripts from <code>unpkg.com</code> (see <a href="#/security/helmet#swagger-ui-and-graphql-ides">Swagger UI and GraphQL IDEs</a>). CORS allows only <code>CORS_ORIGINS</code> (see <a href="#/security/cors#default-allowed-origins">Default allowed origins</a>).</p>
<h2 id="seed-the-database">Seed the database</h2>
<p>A script gives the blog two users, twelve published posts, a draft each, and comments:</p>
<pre data-lang='typescript title="src/database/seed.ts"'><code>import { PasswordHasher } from '@nestjs/authentication';
import { drizzle } from 'drizzle-orm/node-postgres';
import { envSchema } from '../config.js';
import { comments, posts, users } from './schema.js';

// Development data: empties the tables, then adds two users, their posts and comments.
const { NODE_ENV, DATABASE_URL } = envSchema.parse(process.env);
if (NODE_ENV === 'production') {
  throw new Error('Refusing to seed a production database');
}
const db = drizzle(DATABASE_URL);
const passwordHash = await new PasswordHasher().hash('correct horse battery');
await db.execute('TRUNCATE users, posts, comments, refresh_tokens');

const [ada, bob] = await db
  .insert(users)
  .values([
    { email: 'ada@example.com', name: 'Ada', passwordHash },
    { email: 'bob@example.com', name: 'Bob', passwordHash },
  ])
  .returning();
// Twelve published posts, an hour apart, by Ada and Bob in turn, and a draft each.
const published = await db
  .insert(posts)
  .values(
    Array.from({ length: 12 }, (_, i) =&gt; ({
      authorId: [ada, bob][i % 2].id,
      title: \`Post \${i + 1}\`,
      body: \`The body of post \${i + 1}.\`,
      publishedAt: new Date(Date.now() - (12 - i) * 3_600_000),
    })),
  )
  .returning();
await db.insert(posts).values([
  { authorId: ada.id, title: "Ada's draft", body: 'Not ready yet.' },
  { authorId: bob.id, title: "Bob's draft", body: 'Not ready either.' },
]);
// A comment on each post, by the other user.
await db
  .insert(comments)
  .values(published.map((post) =&gt; ({ postId: post.id, authorId: post.authorId === ada.id ? bob.id : ada.id, body: \`About \${post.title}\` })));

console.log(\`Seeded 2 users, \${published.length} published posts and 2 drafts\`);
await db.$client.end();</code></pre>
<p>Add a script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"db:seed": "node --env-file-if-exists=.env dist/database/seed.js"</code></pre>
<p>Build the application, and seed it:</p>
<pre data-lang="bash"><code>$ npm run build
$ npm run db:seed
...
Seeded 2 users, 12 published posts and 2 drafts</code></pre>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>In development, GraphiQL is at <code>http://localhost:3000/graphql</code>, the API's own URL: add an <code>Authorization</code> header in its headers editor to run operations as a user. With curl, sign in as Ada and Bob, and keep their access tokens:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql --json '{"query":"mutation ($input: SignInInput!) { signIn(input: $input) { accessToken refreshToken expiresIn } }","variables":{"input":{"email":"ada@example.com","password":"correct horse battery"}}}'
{"data":{"signIn":{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"I-NorWBT--e6Jkit...","expiresIn":900}}}
$ ADA=eyJhbGciOiJIUzI1NiIs...
$ BOB=eyJhbGciOiJIUzI1NiIs... # the same, with bob@example.com</code></pre>
<p>The first page of published posts, then the next one, which starts after <code>endCursor</code>:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql --json '{"query":"{ posts(first: 2) { edges { node { title author { name email } comments(first: 1) { body } } } pageInfo { hasNextPage endCursor } } }"}'
{"data":{"posts":{"edges":[{"node":{"title":"Post 12","author":{"name":"Bob","email":null},"comments":[{"body":"About Post 12"}]}},...],"pageInfo":{"hasNextPage":true,"endCursor":"MTc5NTY3Njg0NzQzMTo3NTYwM2RiNC0xZjJlLTQ1MDYtOTVjNy0wNzM3MmY0NjdiMzc"}}}}
$ curl localhost:3000/graphql --json '{"query":"query ($after: String) { posts(first: 2, after: $after) { edges { node { title } } } }","variables":{"after":"MTc5NTY3Njg0NzQzMTo3NTYwM2RiNC0xZjJlLTQ1MDYtOTVjNy0wNzM3MmY0NjdiMzc"}}'
{"data":{"posts":{"edges":[{"node":{"title":"Post 10"}},{"node":{"title":"Post 9"}}]}}}</code></pre>
<p>Ada's own list starts with her draft. Bob gets <code>null</code> for it, as for an id that doesn't exist:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql -H "Authorization: Bearer $ADA" --json '{"query":"{ me { posts(first: 2) { id title publishedAt } } }"}'
{"data":{"me":{"posts":[{"id":"5761230b-00cd-4fbd-aedc-7a751770daa9","title":"Ada's draft","publishedAt":null},{"id":"75603db4-1f2e-4506-95c7-07372f467b37","title":"Post 11",...}]}}}
$ curl localhost:3000/graphql -H "Authorization: Bearer $BOB" --json '{"query":"query ($id: ID!) { post(id: $id) { title } }","variables":{"id":"5761230b-00cd-4fbd-aedc-7a751770daa9"}}'
{"data":{"post":null}}</code></pre>
<p>Errors carry a code: Bob can't change Ada's post, and a title can't be <code>null</code>. In development, <code>extensions</code> also has a stack trace:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql -H "Authorization: Bearer $BOB" --json '{"query":"mutation ($id: ID!) { updatePost(input: { id: $id, title: \\"Mine now\\" }) { title } }","variables":{"id":"75603db4-1f2e-4506-95c7-07372f467b37"}}'
{"errors":[{"message":"Only the author can change this post",...,"extensions":{"code":"FORBIDDEN",...}}],"data":null}
$ curl localhost:3000/graphql -H "Authorization: Bearer $ADA" --json '{"query":"mutation ($id: ID!) { updatePost(input: { id: $id, title: null }) { title } }","variables":{"id":"75603db4-1f2e-4506-95c7-07372f467b37"}}'
{"errors":[{"message":"title must be longer than or equal to 1 characters; title must be a string",...,"extensions":{"code":"BAD_USER_INPUT","fields":{"title":[...]},...}}],"data":null}</code></pre>
<p>A short script watches the comments of a post, with the token you give it:</p>
<pre data-lang='typescript title="scripts/watch-comments.ts"'><code>// Prints the comments added to a post as they arrive: node scripts/watch-comments.ts &lt;postId&gt; &lt;accessToken&gt;
import { createClient } from 'graphql-ws';

const [postId, accessToken] = process.argv.slice(2);
const client = createClient({
  url: process.env.WS_URL ?? 'ws://localhost:3000/graphql',
  // Sent once, when the socket opens. Node.js 22 has a WebSocket client built in, as browsers do.
  connectionParams: { authorization: \`Bearer \${accessToken}\` },
  retryAttempts: 0,
});

try {
  const comments = client.iterate({
    query: 'subscription ($postId: ID!) { commentAdded(postId: $postId) { body author { name } } }',
    variables: { postId },
  });
  for await (const result of comments) {
    console.log(JSON.stringify(result));
  }
} catch (error) {
  // The server closed the socket: 4403 when it refused the token.
  const { code, reason } = error as CloseEvent;
  console.error(\`Closed: \${code} \${reason}\`);
}</code></pre>
<p>Run it in a second terminal, with the id of Ada's <code>Post 11</code> and Bob's token, and add a comment as Ada in the first. The script prints it, and with a wrong token the server closes the socket before any subscription:</p>
<pre data-lang="bash"><code>$ node scripts/watch-comments.ts 75603db4-1f2e-4506-95c7-07372f467b37 $BOB
{"data":{"commentAdded":{"body":"Thanks for reading!","author":{"name":"Ada"}}}}
$ node scripts/watch-comments.ts 75603db4-1f2e-4506-95c7-07372f467b37 not-a-token
Closed: 4403 Forbidden</code></pre>
<p>The comment, added as Ada from the first terminal:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/graphql -H "Authorization: Bearer $ADA" --json '{"query":"mutation ($input: AddCommentInput!) { addComment(input: $input) { id } }","variables":{"input":{"postId":"75603db4-1f2e-4506-95c7-07372f467b37","body":"Thanks for reading!"}}}'
{"data":{"addComment":{"id":"c7ca2df6-811b-4292-9b9b-067281eab611"}}}</code></pre>
<h2 id="test-it">Test it</h2>
<p>The tests boot the real <code>AppModule</code> on a PostgreSQL test database, with a connection that counts the SQL statements it sends, and a cheaper scrypt cost. Most send operations with <code>app.inject()</code>, which the Node adapter provides; the WebSocket tests listen on a port:</p>
<pre data-lang='typescript title="test/test-app.ts"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';

export interface TestApp {
  app: NestNodeApplication;
  /** How many SQL statements the application has sent so far. */
  sqlCount: () =&gt; number;
  close: () =&gt; Promise&lt;void&gt;;
}

/** The real AppModule on the database in TEST_DATABASE_URL, emptied first. */
export async function createTestApp(): Promise&lt;TestApp&gt; {
  // Imported here, so a test file can set NODE_ENV before the module reads it.
  const { AppModule } = await import('../src/app.module.js');
  const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  let count = 0;
  const db = drizzle({ client: pool, logger: { logQuery: () =&gt; void count++ } });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  await db.execute(sql\`TRUNCATE users, posts, comments, refresh_tokens CASCADE\`);

  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getDrizzleToken())
    .useValue(db)
    // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
    .overrideProvider(PasswordHasher)
    .useValue(new PasswordHasher({ logN: 10 }))
    .compile();
  const app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
  await app.init();
  return {
    app,
    sqlCount: () =&gt; count,
    close: async () =&gt; {
      await app.close();
      await pool.end();
    },
  };
}

export interface GqlResult {
  data?: any;
  errors?: { message: string; path?: string[]; extensions: { code: string; [key: string]: unknown } }[];
}

let clients = 0;

/** Sends an operation with app.inject(), from an address of its own. */
export async function gql(
  app: NestNodeApplication,
  query: string,
  { variables, token }: { variables?: Record&lt;string, unknown&gt;; token?: string } = {},
): Promise&lt;GqlResult&gt; {
  const res = await app.inject({
    method: 'POST',
    url: '/graphql',
    headers: token ? { authorization: \`Bearer \${token}\` } : {},
    payload: { query, variables },
    // Sign-up is limited per IP address: each test client gets an address of its own.
    remoteAddress: \`10.0.0.\${++clients}\`,
  });
  return res.json();
}

export async function signUp(app: NestNodeApplication, name: string): Promise&lt;{ accessToken: string; refreshToken: string }&gt; {
  const { data } = await gql(app, 'mutation ($input: SignUpInput!) { signUp(input: $input) { accessToken refreshToken } }', {
    variables: { input: { email: \`\${name.toLowerCase()}@example.com\`, name, password: 'correct horse battery' } },
  });
  return data.signUp;
}

/** Creates a post, and publishes it unless it's to stay a draft. */
export async function createPost(app: NestNodeApplication, token: string, title: string, publish = true): Promise&lt;string&gt; {
  const create = 'mutation ($input: CreatePostInput!) { createPost(input: $input) { id } }';
  const { id } = (await gql(app, create, { token, variables: { input: { title, body: '' } } })).data.createPost;
  if (publish) {
    await gql(app, 'mutation ($id: ID!) { publishPost(id: $id) { id } }', { token, variables: { id } });
  }
  return id;
}</code></pre>
<p>The test configuration gives the application its environment, and runs the files one after another, since they share the database:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // Node.js loads graphql's CommonJS build for @nestjs/graphql and Apollo Server; without this,
    // Vite would give the tested code its ES module build, a second copy that rejects the schema.
    alias: [{ find: /^graphql$/, replacement: 'graphql/index.js' }],
  },
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    // The files share one test database, which each one empties first.
    fileParallelism: false,
    env: {
      // Validated at startup; the tests replace the connection with their own.
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
    },
  },
});</code></pre>
<p>Vite resolves <code>graphql</code> to its ES module build, while Node.js gives <code>@nestjs/graphql</code> and Apollo Server the CommonJS build: two copies, and <code>graphql-ws</code> fails with "Cannot use GraphQLSchema ... from another module or realm". The alias gives the tests' code the CommonJS build too. Three tests in full: a draft hidden on every path, an SQL count that stays flat as the posts grow, and a WebSocket refused without a valid token:</p>
<pre data-lang='typescript title="test/blog.e2e-spec"'><code>import type { AddressInfo } from 'node:net';
import { createClient } from 'graphql-ws';
import { createPost, createTestApp, gql, signUp, type GqlResult, type TestApp } from './test-app.js';

describe.skipIf(!process.env.TEST_DATABASE_URL)('Blog API (e2e)', () =&gt; {
  let t: TestApp;
  let wsUrl: string;
  let ada: string;
  let bob: string;

  beforeAll(async () =&gt; {
    t = await createTestApp();
    // Port 0: the OS picks a free one.
    await t.app.listen(Number(process.env.TEST_PORT ?? 0), '127.0.0.1');
    wsUrl = \`ws://127.0.0.1:\${(t.app.getHttpServer().address() as AddressInfo).port}/graphql\`;
    ada = (await signUp(t.app, 'Ada')).accessToken;
    bob = (await signUp(t.app, 'Bob')).accessToken;
  });
  afterAll(() =&gt; t.close());

  const post = (token: string, title: string, publish?: boolean) =&gt; createPost(t.app, token, title, publish);
  const code = (result: GqlResult) =&gt; result.errors?.[0].extensions.code;
  const ids = (list: { id: string }[]) =&gt; list.map((item) =&gt; item.id);

  it('hides a draft from everyone but its author, through every path', async () =&gt; {
    const draft = await post(ada, 'Draft', false);
    const published = await post(ada, 'Published');
    const byId = 'query ($id: ID!) { post(id: $id) { id author { posts(first: 50) { id } } } }';
    expect((await gql(t.app, byId, { token: ada, variables: { id: draft } })).data.post.id).toBe(draft);

    for (const token of [bob, undefined]) {
      expect((await gql(t.app, byId, { token, variables: { id: draft } })).data.post).toBeNull();
      const list = await gql(t.app, '{ posts(first: 50) { edges { node { id } } } }', { token });
      expect(list.data.posts.edges.map((edge: any) =&gt; edge.node.id)).not.toContain(draft);
      const viaAuthor = await gql(t.app, byId, { token, variables: { id: published } });
      expect(ids(viaAuthor.data.post.author.posts)).toContain(published);
      expect(ids(viaAuthor.data.post.author.posts)).not.toContain(draft);
    }
    // Writes answer NOT_FOUND, as for an unknown id: nobody learns the draft exists.
    for (const mutation of [
      'mutation ($id: ID!) { updatePost(input: { id: $id, title: "Mine now" }) { id } }',
      'mutation ($id: ID!) { publishPost(id: $id) { id } }',
      'mutation ($id: ID!) { addComment(input: { postId: $id, body: "First!" }) { id } }',
    ]) {
      expect(code(await gql(t.app, mutation, { token: bob, variables: { id: draft } }))).toBe('NOT_FOUND');
    }
    expect(ids((await gql(t.app, '{ me { posts(first: 50) { id } } }', { token: ada })).data.me.posts)).toContain(draft);
  });

  it('batches nested fields: the number of SQL queries stays flat as the posts grow', async () =&gt; {
    const queriesFor = async () =&gt; {
      const before = t.sqlCount();
      const query = '{ posts(first: 50) { edges { node { author { name posts(first: 2) { id } } comments(first: 5) { author { name } } } } } }';
      const { data } = await gql(t.app, query);
      return { posts: data.posts.edges.length, queries: t.sqlCount() - before };
    };
    const addPosts = async (count: number) =&gt; {
      for (let i = 0; i &lt; count; i++) {
        const postId = await post(i % 2 ? ada : bob, \`Post \${i}\`);
        await gql(t.app, 'mutation ($postId: ID!) { addComment(input: { postId: $postId, body: "Nice" }) { id } }', {
          token: i % 2 ? bob : ada,
          variables: { postId },
        });
      }
    };
    await addPosts(3);
    const few = await queriesFor();
    await addPosts(20);
    const many = await queriesFor();

    expect(many.posts).toBe(few.posts + 20);
    expect(many.queries).toBe(few.queries);
    // At most the posts, their authors, the authors' posts, the comments and their authors.
    expect(many.queries).toBeLessThanOrEqual(5);
  });

  it('refuses a WebSocket without a valid token, before any operation', async () =&gt; {
    const postId = await post(ada, 'Guarded');
    for (const token of [undefined, 'not-a-jwt', \`\${ada}x\`]) {
      const client = createClient({ url: wsUrl, connectionParams: { authorization: \`Bearer \${token}\` }, retryAttempts: 0 });
      const comments = client.iterate({ query: 'subscription ($postId: ID!) { commentAdded(postId: $postId) { body } }', variables: { postId } });
      // The client rejects with the CloseEvent: 4403 Forbidden.
      await expect(comments.next()).rejects.toMatchObject({ code: 4403 });
    }
  });
});</code></pre>
<p>Three more files, in the <a href="https://github.com/nestjs/example-graphql-api">example repository</a> with the rest of the application, prove the other guarantees:</p>
<ul>
<li><code>test/errors.e2e-spec.ts</code>: an anonymous mutation is <code>UNAUTHENTICATED</code> and a non-author's update <code>FORBIDDEN</code>, an email reaches its owner only, invalid arguments are <code>BAD_USER_INPUT</code> with readable messages, and a reused refresh token is refused, with its successor.</li>
<li><code>test/subscriptions.e2e-spec.ts</code>: a subscriber gets its post's comments and no other's, another user's draft is <code>NOT_FOUND</code>, and the socket refuses introspection and mutations.</li>
<li><code>test/production.e2e-spec.ts</code>: with <code>NODE_ENV</code> set to <code>production</code> before <code>AppModule</code> is imported, an unexpected error is masked, and one thrown on purpose keeps its message without a stack trace.</li>
</ul>
<p>Add a script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Create the test database once, then run the files against it:</p>
<pre data-lang="bash"><code>$ docker exec blog-db psql -U postgres -c "CREATE DATABASE blog_test"
$ TEST_DATABASE_URL=postgres://postgres:blog@localhost:5432/blog_test npm run test:e2e

 Test Files  4 passed (4)
      Tests  12 passed (12)</code></pre>
<p>Each test fails without the code it protects. Without the DataLoader in any of the three loaders, the SQL count grows with the posts. Without <code>onConnect</code>, a socket without a token opens. Without <code>onSubscribe</code>, an introspection query and a mutation run over the socket.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Set <code>NODE_ENV</code> to <code>production</code>.</strong> The authentication module then refuses to start without a store for its refresh tokens, and:<ul>
<li>Introspection is refused, with <code>GRAPHQL_VALIDATION_FAILED</code>, over HTTP by Apollo Server, and over the socket, which serves subscriptions only.</li>
<li><code>/graphql</code> serves no GraphiQL, and Apollo Server's CSRF prevention answers 400 to a request a page on another site could send without a preflight, such as a <code>text/plain</code> post.</li>
<li>Errors carry no stack trace, and <code>formatError</code> replaces an unexpected error's message with <code>Internal server error</code>.</li>
</ul>
</li>
<li><strong>Keep <code>JWT_SECRET</code> in your platform's secret store</strong>, injected at runtime, and run <code>drizzle-kit migrate</code> as a release step, before the new version starts.</li>
<li><strong>Replace the in-memory <code>PubSub</code> before you run a second instance</strong>: a comment added on one instance never reaches a subscriber connected to another. Use one backed by Redis or another broker (see the <a href="https://github.com/apollographql/graphql-subscriptions#pubsub-implementations"><code>PubSub</code> implementations</a>), give the throttler shared <a href="#/security/rate-limiting#storages">storage</a>, and make sure the load balancer forwards WebSocket upgrades on <code>/graphql</code>.</li>
<li><strong>Behind a load balancer, pass <code>trustProxy</code> to <code>NodeAdapter</code></strong> (see <a href="#/http/performance#node-adapter-options">Node adapter options</a>), so the throttler sees the client's address.</li>
<li><strong>Set <code>CORS_ORIGINS</code> to your web app's origins</strong>, or leave it empty if no browser calls the API.</li>
<li><strong>Collect the JSON logs from stdout</strong> with your platform's log driver.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then shows GraphQL requests broken down by operation (see <a href="#/observability/dashboard#telemetry-views">Telemetry views</a>), records each resolver, and captures the errors that propagate out of one (see <a href="#/observability/error-monitoring">Error monitoring</a>). It needs <code>@nestjs/graphql</code> 13.4.4 or later, and its <code>graphql</code> options tag, ignore or name the user of operations (see <a href="#/observability/sdk#shaping-what-is-recorded">Shaping what is recorded</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Decide what each user may do with permissions rather than ownership: <a href="#/security/authorization">Authorization</a>.</li>
<li>Split the schema across services: <a href="#/graphql/federation">Federation</a>.</li>
<li>Let the build add the <code>@Field()</code> metadata from the TypeScript types: <a href="#/graphql/cli-plugin">CLI plugin</a>.</li>
<li>Build the same kind of API over REST: <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a>.</li>
</ul>
`
})
