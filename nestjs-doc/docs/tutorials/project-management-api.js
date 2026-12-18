registerDocument("/tutorials/project-management-api", {
  ko: `<p>NestJS: 프로젝트, 작업 및 의견, 기록 권한, SSE를 통해 라이브 업데이트, 및 due-date 알림을 사용하여 Node.js에서 프로젝트 관리 API를 구축하십시오.</p>
<p>API는 팀에 대한 프로젝트 관리 도구 역할을합니다. 구성원, 상태, 할당 및 구성 날짜, 의견, 브라우저의 라이브 업데이트 및 작업이 인해 이전의 알림과 함께 프로젝트. 그것은 CRUD의 대부분. 이 튜토리얼은 각 기록에 대해 확인한 후, 다른 페이지는 제대로 변경되는 작업 목록과 사용자의 자신의 프로젝트를 수행하는 스트림을 작성할 수 없는 상태 변경 사항이 있습니다.</p>
<p>결국, API는:</p>
<ul>
<li><a href="#/security/authorization">@nestjs/authorization</a> 정책: 프로젝트 멤버가 읽고, 할당자 또는 프로젝트 관리자가 작업을 변경하고, 그 저자는 코멘트를 편집합니다. 프로젝트 밖에서 404를 모든 것에 대해 가져옵니다.</li>
<li><code>todo</code>, <code>in_progress</code> 및 <code>done</code> 사이의 작업을 조건 업데이트로 이동하므로 두 사람이 같은 카드를 한 번에 이동하면 모두 승리 할 수 없습니다.</li>
<li>상태, 할당 및 예상 날짜에 의해 필터링 된 프로젝트의 작업을 나열하고, 키 설정의 질과 각 방법의 인덱스는 목록이 읽습니다.</li>
<li>Server-Sent 이벤트에 대한 프로젝트의 구성원에 대한 모든 변경을 푸시, <a href="#/application/events">@nestjs/event-emitter</a>에 의해 훈제. <a href="#/http/server-sent-events">↗ 서버 전송 이벤트(SSE)</a></li>
<li>일 이내에 작업 할당을 재분명, <a href="#/reliability/locks">@nestjs/locks</a>로 한 인스턴스에서 실행되는 예정된 작업에서.</li>
<li>레이스, 스트림 및 PostgreSQL에 대한 테스트의 알림을 제공합니다.</li>
</ul>
<p>그것은 JWT 인증과 REST API를 구축하는 API에서 시작, 이는 액세스 및 재생 토큰으로 사용자를 표시, Zod와 함께 요청을 검증, 그리고 드리 즐 즈를 통해 PostgreSQL에 데이터를 유지. 이 튜토리얼은 그 부분을 다시 설명하지 않습니다. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></p>
<p>이들은 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/project-management-api#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>POST /projects</code>, <code>GET /projects</code>, <code>GET /projects/:projectId/members</code>, <code>POST /projects/:projectId/members</code></td>
<td><a href="#/tutorials/project-management-api#share-projects-with-their-members">회원들과 공유 프로젝트</a></td>
</tr>
<tr>
<td><code>POST /projects/:projectId/tasks</code>, <code>GET /projects/:projectId/tasks</code>, <code>GET /tasks/:id</code>, <code>PATCH /tasks/:id</code>, <code>POST /tasks/:id/status</code></td>
<td><a href="#/tutorials/project-management-api#add-tasks">작업을 추가합니다.</a></td>
</tr>
<tr>
<td><code>GET /tasks/:taskId/comments</code>, <code>POST /tasks/:taskId/comments</code>, <code>PATCH /comments/:id</code></td>
<td><a href="#/tutorials/project-management-api#comment-on-tasks">작업에 대한 의견 설명.</a></td>
</tr>
<tr>
<td><code>GET /projects/:projectId/events</code></td>
<td><a href="#/tutorials/project-management-api#stream-changes-with-server-sent-events">서버 상태 이벤트와 스트림 변경</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-project-management-api로, 테스트 및 CI 워크플로우로 구성됩니다. <a href="https://github.com/nestjs/example-project-management-api">↗ nestjs/example-project-management-api</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트를 만들고,이 튜토리얼을 사용하는 모든 것을 설치하십시오. 이 JWT 튜토리얼의 패키지는 <code>@nestjs/authorization</code>, <code>@nestjs/event-emitter</code>, <code>@nestjs/schedule</code> 및 <code>@nestjs/locks</code> :</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new projects-api --minimal
$ cd projects-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/authorization @nestjs/event-emitter @nestjs/schedule @nestjs/locks @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> 및 <code>vitest.config.e2e.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code> 및 <code>src/health/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p><code>src/notes/</code> 및 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 :이 애플리케이션의 첫 번째 마이그레이션은 다음 섹션에서 자체 스키마에서 온다. <code>JwtAuth</code>의 <code>realm</code>와 <code>main.ts</code>의 OpenAPI 문서의 제목을 이름을 지정하는 프로젝트에 노트를 이름을 지정합니다. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>마지막으로, 데이터베이스의 URL과 <code>JWT_SECRET</code>을 <code>.env</code>로 추가, JWT 튜토리얼에서, 애플리케이션의 데이터베이스와 함께:</p>
<pre data-lang="bash"><code>$ docker run -d --name projects-db -e POSTGRES_PASSWORD=projects -e POSTGRES_DB=projects -p 5432:5432 postgres:17</code></pre>
<p>그것의 URL은 <code>.env</code>에서, 서명 비밀 옆에:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:projects@localhost:5432/projects
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>프로젝트에 구성원을 추가하는 것은 이메일에 의해 이동, 그래서 <code>UsersRepository</code> 자신의 주소로 사용자를 찾을 수있는 방법을 얻을:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
  async findByEmail(email: string): Promise&lt;User | null&gt; {
    const [user] = await this.db.select(columns).from(users).where(eq(users.email, normalize(email)));
    return user ?? null;
  }</code></pre>
<h2 id="design-the-schema">스키마를 디자인합니다.</h2>
<p>전체 스키마, 하나의 파일. 사용자는 재생 토큰은 JWT 튜토리얼의:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import {
  bigint,
  boolean,
  foreignKey,
  index,
  jsonb,
  pgSequence,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });
const ms = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date', precision: 3 });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const projectMembers = pgTable(
  'project_members',
  {
    projectId: uuid('project_id')
      .notNull()
      .references(() =&gt; projects.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    role: text('role', { enum: ['admin', 'member'] }).notNull(),
  },
  (table) =&gt; [
    primaryKey({ columns: [table.projectId, table.userId] }),
    // "My projects" looks memberships up by user.
    index('project_members_user_id_idx').on(table.userId),
  ],
);

export const tasks = pgTable(
  'tasks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() =&gt; projects.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    description: text('description').notNull(),
    status: text('status', { enum: ['todo', 'in_progress', 'done'] }).notNull().default('todo'),
    assigneeId: uuid('assignee_id'),
    dueAt: at('due_at'),
    remindedAt: at('reminded_at'),
    // To the millisecond, like a JavaScript Date, so a page cursor round-trips exactly.
    createdAt: ms('created_at').notNull().defaultNow(),
    updatedAt: ms('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // The assignee is a member of the task's project, whatever the application does.
    foreignKey({
      name: 'tasks_assignee_is_member_fk',
      columns: [table.projectId, table.assigneeId],
      foreignColumns: [projectMembers.projectId, projectMembers.userId],
    }),
    // One index per way the list is read: all tasks, by status, by assignee.
    index('tasks_project_id_created_at_idx').on(table.projectId, table.createdAt, table.id),
    index('tasks_project_id_status_created_at_idx').on(table.projectId, table.status, table.createdAt, table.id),
    index('tasks_project_id_assignee_id_created_at_idx').on(
      table.projectId,
      table.assigneeId,
      table.createdAt,
      table.id,
    ),
    // The reminder job's scan: open tasks that haven't been reminded yet.
    index('tasks_due_at_unreminded_idx')
      .on(table.dueAt)
      .where(sql\`\${table.remindedAt} is null and \${table.status} &lt;&gt; 'done'\`),
  ],
);

export const comments = pgTable(
  'comments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    taskId: uuid('task_id')
      .notNull()
      .references(() =&gt; tasks.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('comments_task_id_created_at_idx').on(table.taskId, table.createdAt)],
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

// What @nestjs/locks keeps, through DrizzleLockStore: one row per lock key.
export const locks = pgTable('locks', {
  key: text('key').primaryKey(),
  /** The holder's id; null once released. */
  owner: text('owner'),
  fencingToken: bigint('fencing_token', { mode: 'number' }).notNull(),
  /** On the database's clock: every instance agrees on it. */
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
});

/** Fencing tokens for every key: a sequence never goes back, so they only grow. */
export const locksFencingTokenSeq = pgSequence('locks_fencing_token_seq');

export type Project = typeof projects.$inferSelect;
export type Membership = typeof projectMembers.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Comment = typeof comments.$inferSelect;</code></pre>
<ul>
<li>회원은 프로젝트와 사용자의 역할과 프로젝트의 핵심인 <code>project_members</code>의 행이며, <code>admin</code> 또는 <code>member</code>의 역할과 함께 합니다. 역할은 회원에 속하며, 사용자에 속하지 않는, 그래서 Ada는 하나의 프로젝트를 실행하고 다른 <code>member</code>가 될 수 있습니다.</li>
<li><strong>의문은 외국의 열쇠로 회원입니다.</strong> <code>tasks_assignee_is_member_fk</code> 포인트 <code>(project_id, assignee_id)</code> <code>project_members</code>, 그래서 PostgreSQL은 코드가 어떤 프로젝트든 다른 사람에게 할당 된 작업을 거부합니다. <code>assignee_id</code>가 null일 때, 키가 체크되지 않고, 작업이 할당되지 않습니다.</li>
<li>작업의 <code>created_at</code>은 밀리 초에 저장됩니다. 목록의 페이지 커서가 그것을 운반하고, JavaScript <code>Date</code>는 PostgreSQL의 기본값은 마이크로 초입니다. microseconds를 떨어뜨린 커서는 같은 millisecond 안에 생성된 작업을 건너 뛸 것입니다. <a href="#/tutorials/project-management-api#page-through-the-list">목록에서 페이지</a>를 통해 설명합니다.</li>
<li>각 작업 목록은 읽는 인덱스가 있습니다. 프로젝트의 작업, 상태와 그, 할당자의 사람들, 각 순서에서 목록 페이지를 통해. 상기 작업은 자체의 부분 색인을 가지고 있지만, 많은 작업을 수행하지만 작은 유지하지 않은 열린 작업 만 보유.</li>
<li><code>locks</code>과 그 순서는 <code>@nestjs/locks</code>의 경우, 이는 애플리케이션의 데이터베이스에 임대를 유지. 그들은 당신의 데이터베이스에 <code>locks</code> 유지 테이블입니다. <a href="#/reliability/locks#keep-locks-in-your-database">↗ Keep locks in your database</a></li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=projects
$ npx drizzle-kit migrate</code></pre>
<h2 id="share-projects-with-their-members">회원들과 공유 프로젝트</h2>
<p>이 튜토리얼을 등록하면 루트 모듈에 추가됩니다. 다음과 같은 섹션의 기능 모듈과 함께:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule } from '@nestjs/drizzle';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { LocksModule } from '@nestjs/locks';
import { createObserveModule } from '@nestjs/observe';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { ActivityModule } from './activity/activity.module.js';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { DrizzleLockStore } from './database/drizzle-lock.store.js';
import { HealthModule } from './health/health.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'projects-api',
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
          issuer: 'projects-api',
          audience: 'projects-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
    // \`task.*\` and \`comment.*\` listeners need wildcards.
    EventEmitterModule.forRoot({ wildcard: true }),
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) =&gt; \`\${accountEmail(req)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    UsersModule,
    AuthModule,
    ProjectsModule,
    TasksModule,
    ActivityModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    DrizzleLockStore,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>AuthorizationModule</code>은 <code>AuthenticationModule</code> 후 오른쪽에 있습니다. 글로벌 가드를 등록하고, 인증 설정 사용자를 필요로 합니다. 기본적으로 가드 덴니: 경로는 <code>@Can()</code>, <code>@Can.Anyone()</code> 또는 <code>@Public()</code>와 함께 호출할 수 있는 선언이 있는 경우에만 실행됩니다. <code>/auth</code>과 <code>/health</code>의 JWT 튜토리얼의 경로는 이미 <code>@Public()</code>입니다.</li>
<li><code>EventEmitterModule</code>에는 스트림의 청취자를위한 와일드 카드가 있습니다. <code>ScheduleModule</code> 및 <code>LocksModule</code>는 알림 작업을 실행하고 <code>DrizzleLockStore</code>는 PostgreSQL에서 작업의 임대를 유지합니다. 그들은 아래에 자신의 섹션에서 올립니다.</li>
</ul>
<p><code>GET /me</code>은 서명된 사용자를 위해 입니다:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Can } from '@nestjs/authorization';
// ...

@Can.Anyone()
@Controller('me')
export class MeController {
  // ...
}</code></pre>
<h3 id="policies-on-memberships">회원에 대한 정책</h3>
<p>프로젝트에서 무엇을 할 수 있는지는 사용자의 회원에 따라 달라집니다. 따라서 프로젝트 정책은 회원이 기록으로 걸립니다.</p>
<pre data-lang='typescript title="src/projects/project.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { Membership } from '../database/schema.js';
import type { User } from '../users/user.js';

/** \`membership\` is the user's membership of the project, or \`null\` if they have none. */
@Policy()
export class ProjectPolicy {
  // Members see the project, its tasks and their comments.
  view(user: User, membership: Membership | null) {
    return membership?.userId === user.id;
  }

  // Admins add members.
  manage(user: User, membership: Membership | null) {
    return membership?.userId === user.id &amp;&amp; membership.role === 'admin';
  }
}</code></pre>
<p>abilities take <code>User</code>, not <code>User | null</code>: 이 API의 모든 경로는 서명된 사용자를 요구합니다. 서비스 호출, 회원을 로드 한 후, 저자화 장은 기록에 의해 주문 기록과. <code>MembershipsService</code>는 사용자의 회원을로드하고 프로젝트 내부에서 작동하는 모든 서비스에 대해 확인합니다. <a href="#/security/authorization#check-orders-record-by-record">↗ orders record by record</a></p>
<pre data-lang='typescript title="src/projects/memberships.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { projectMembers, type Membership } from '../database/schema.js';
import type { User } from '../users/user.js';
import { ProjectPolicy } from './project.policy.js';

@Injectable()
export class MembershipsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly authorizationService: AuthorizationService,
  ) {}

  /** The user's membership of the project. A project they may not see is a 404, as if it didn't exist. */
  async access(user: User, projectId: string): Promise&lt;Membership | null&gt; {
    const [membership = null] = await this.db
      .select()
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, projectId), eq(projectMembers.userId, user.id)));
    await this.check(user, membership, 'Project not found');
    return membership;
  }

  /** Throws a 404 with \`message\` unless \`membership\` lets the user see its project. */
  async check(user: User, membership: Membership | null, message: string): Promise&lt;void&gt; {
    if (!(await this.authorizationService.can(ProjectPolicy, 'view', user, membership))) {
      throw new NotFoundException(message);
    }
  }
}</code></pre>
<p>프로젝트의 구성원이 404를 얻는 것은 존재하지 않는 프로젝트의 동일한 대답입니다. 403은 존재한다는 것을 확인합니다. <code>can()</code>은 <code>false</code>로 인해 발생하지 않고 404 자체를 던집니다. 뭔가가 <code>authorize()</code>에서 403을 얻을 수 없었던 회원은 <code>ForbiddenException</code>로 변환하는 것을 허용하지 않습니다. 그들은 프로젝트가 거기 있고, 다시 로그인하지 않습니다. <a href="#/security/authorization#tell-guests-from-forbidden-users-and-expose-permissions">↗ the authorization module turns into a ForbiddenException</a></p>
<h3 id="projects-and-members">Projects와 member</h3>
<p>프로젝트는 이름이 있고, 회원은 이메일에 의해 추가됩니다., 관리자 또는 회원으로:</p>
<pre data-lang='typescript title="src/projects/projects.schemas"'><code>import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().trim().min(1).max(200),
});
export type CreateProjectDto = z.infer&lt;typeof createProjectSchema&gt;;

export const addMemberSchema = z.object({
  email: z.email(),
  role: z.enum(['admin', 'member']).default('member'),
});
export type AddMemberDto = z.infer&lt;typeof addMemberSchema&gt;;</code></pre>
<p>이 서비스는 프로젝트와 목록을 작성하고, 회원을 추가하기 전에 프로젝트의 정책을 확인:</p>
<pre data-lang='typescript title="src/projects/projects.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { projectMembers, projects, users } from '../database/schema.js';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';
import { MembershipsService } from './memberships.service.js';
import { ProjectPolicy } from './project.policy.js';
import type { AddMemberDto, CreateProjectDto } from './projects.schemas.js';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly memberships: MembershipsService,
    private readonly authorizationService: AuthorizationService,
    private readonly usersRepository: UsersRepository,
  ) {}

  /** Creates the project with its creator as its first admin, or neither. */
  create(user: User, dto: CreateProjectDto) {
    return this.db.transaction(async (tx) =&gt; {
      const [project] = await tx.insert(projects).values(dto).returning();
      await tx.insert(projectMembers).values({ projectId: project.id, userId: user.id, role: 'admin' });
      return { ...project, role: 'admin' as const };
    });
  }

  /** The projects the user is a member of, with their role in each. */
  findMine(user: User) {
    return this.db
      .select({ id: projects.id, name: projects.name, createdAt: projects.createdAt, role: projectMembers.role })
      .from(projectMembers)
      .innerJoin(projects, eq(projects.id, projectMembers.projectId))
      .where(eq(projectMembers.userId, user.id))
      .orderBy(asc(projects.name));
  }

  async members(user: User, projectId: string) {
    await this.memberships.access(user, projectId);
    return this.db
      .select({ userId: users.id, email: users.email, role: projectMembers.role })
      .from(projectMembers)
      .innerJoin(users, eq(users.id, projectMembers.userId))
      .where(eq(projectMembers.projectId, projectId))
      .orderBy(asc(users.email));
  }

  async addMember(user: User, projectId: string, { email, role }: AddMemberDto) {
    const membership = await this.memberships.access(user, projectId);
    await this.authorizationService.authorize(ProjectPolicy, 'manage', user, membership);
    const member = await this.usersRepository.findByEmail(email);
    if (!member) {
      throw new NotFoundException('No user with this email');
    }
    const [added] = await this.db
      .insert(projectMembers)
      .values({ projectId, userId: member.id, role })
      .onConflictDoNothing()
      .returning();
    if (!added) {
      throw new ConflictException('Already a member');
    }
    return { userId: member.id, email: member.email, role: added.role };
  }
}</code></pre>
<ul>
<li>프로젝트와 첫 번째 관리자는 하나의 거래에서 만들어집니다. 회원이없는 프로젝트는 아무도 볼 수 없으며 아무도 하나를 추가 할 수 없습니다.</li>
<li><code>addMember()</code>은 콜러의 자신의 회원에 대한 <code>manage</code>를 확인합니다 : 그것은 <code>access()</code>로로드, 또한 비 회원에 404을 답변, 그 회원이 관리자의 여부에 대한 정책을 요청.</li>
<li>두 번 추가하면 회원의 기본 키에 <code>onConflictDoNothing()</code>에서 409,: 두 개의 관리자의 동일한 사용자를 한 번에 추가, 하나 그들을 추가하고 다른 학습은 이미 거기. 이 튜토리얼에서 역할 변경은, 그것은 자신의 규칙을 가져 오기 때문에: 프로젝트는 항상 관리자를 유지해야 합니다.</li>
</ul>
<p>모든 경로는 서비스에 권한 확인, 그래서 컨트롤러는 <code>@Can.Anyone()</code> 선언. 그것 없이, 허가는 그들을 모두 거부 할 것이다:</p>
<pre data-lang='typescript title="src/projects/projects.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import type { User } from '../users/user.js';
import { addMemberSchema, createProjectSchema, type AddMemberDto, type CreateProjectDto } from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

const projectId = { schema: z.uuid() };

// Every route checks the caller's membership in the service.
@Can.Anyone()
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(@CurrentUser() user: User, @Body({ schema: createProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(user, dto);
  }

  @Get()
  findMine(@CurrentUser() user: User) {
    return this.projectsService.findMine(user);
  }

  @Get(':projectId/members')
  members(@CurrentUser() user: User, @Param('projectId', projectId) id: string) {
    return this.projectsService.members(user, id);
  }

  @Post(':projectId/members')
  addMember(
    @CurrentUser() user: User,
    @Param('projectId', projectId) id: string,
    @Body({ schema: addMemberSchema }) dto: AddMemberDto,
  ) {
    return this.projectsService.addMember(user, id, dto);
  }
}</code></pre>
<p>프로젝트 모듈은 컨트롤러, 서비스 및 정책을 등록하고 다른 모듈의 회원을 내보내기합니다.</p>
<pre data-lang='typescript title="src/projects/projects.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { MembershipsService } from './memberships.service.js';
import { ProjectPolicy } from './project.policy.js';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

@Module({
  imports: [UsersModule],
  controllers: [ProjectsController],
  providers: [ProjectsService, MembershipsService, ProjectPolicy],
  exports: [MembershipsService],
})
export class ProjectsModule {}</code></pre>
<p><code>ProjectsModule</code> 내보내기 <code>MembershipsService</code>, 작업, 의견 및 스트림에 대 한.</p>
<h2 id="add-tasks">작업을 추가합니다.</h2>
<p>요청 schemas:</p>
<pre data-lang='typescript title="src/tasks/tasks.schemas"'><code>import { z } from 'zod';

const title = z.string().trim().min(1).max(200);
const description = z.string().max(10_000);
const status = z.enum(['todo', 'in_progress', 'done']);
// An instant with its offset, such as 2026-12-01T17:00:00Z.
const instant = z.iso.datetime({ offset: true }).transform((value) =&gt; new Date(value));

export const createTaskSchema = z.object({
  title,
  description: description.default(''),
  assigneeId: z.uuid().optional(),
  dueAt: instant.optional(),
});
export type CreateTaskDto = z.infer&lt;typeof createTaskSchema&gt;;

// \`null\` unassigns a task or clears its due date. Strict: a \`status\` here is a 400, not ignored.
export const updateTaskSchema = z
  .strictObject({ title, description, assigneeId: z.uuid().nullable(), dueAt: instant.nullable() })
  .partial();
export type UpdateTaskDto = z.infer&lt;typeof updateTaskSchema&gt;;

export const commentSchema = z.object({
  body: z.string().trim().min(1).max(5_000),
});
export type CommentDto = z.infer&lt;typeof commentSchema&gt;;

// The client says which status it moves the task from: the status it showed the user.
export const moveTaskSchema = z
  .object({ from: status, to: status })
  .refine(({ from, to }) =&gt; from !== to, { message: 'from and to must differ', path: ['to'] });
export type MoveTaskDto = z.infer&lt;typeof moveTaskSchema&gt;;

export interface TaskCursor {
  createdAt: string;
  id: string;
}

const cursorSchema = z.tuple([z.iso.datetime(), z.uuid()]);

/** The position after the last task of a page, opaque to the client. */
export const encodeCursor = ({ createdAt, id }: { createdAt: Date; id: string }) =&gt;
  Buffer.from(JSON.stringify([createdAt.toISOString(), id])).toString('base64url');

const cursor = z.string().max(200).transform((value, ctx): TaskCursor =&gt; {
  let decoded: unknown;
  try {
    decoded = JSON.parse(Buffer.from(value, 'base64url').toString());
  } catch {}
  const parsed = cursorSchema.safeParse(decoded);
  if (!parsed.success) {
    ctx.addIssue({ code: 'custom', message: 'Invalid cursor' });
    return z.NEVER;
  }
  const [createdAt, id] = parsed.data;
  return { createdAt, id };
});

export const listTasksQuerySchema = z.object({
  status: status.optional(),
  assigneeId: z.uuid().optional(),
  dueBefore: instant.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  after: cursor.optional(),
});
export type ListTasksQuery = z.infer&lt;typeof listTasksQuerySchema&gt;;</code></pre>
<ul>
<li><code>assigneeId</code> 및 <code>dueAt</code>는 <code>null</code>을 업데이트하여 작업을 할당하거나 그로 인해 날짜를 지우지 않습니다. 다른 필드는 <code>null</code>이 아닙니다. <code>null</code> 타이틀은 400입니다.</li>
<li><strong>업데이트 schema는 엄격합니다.</strong> <code>z.strictObject()</code>은 키가 알 수 없으므로 <code>PATCH</code>는 <code>status</code>로 키가 200보다 조용히 무시되는 400입니다. 상태 변경은 자신의 엔드포인트가 있습니다.</li>
<li>즉시는 오프셋을 수행합니다. 오프셋 옵션이있는 <code>z.iso.datetime()</code>은 <code>2026-12-01T17:00:00+01:00</code> 및 2026-12-01t16:00:00Z를 허용하며, 시간이 지남에 따라 날짜를 거부합니다.</li>
<li>커서는 클라이언트, base64url 문자열에 opaque이며 다른 입력과 같은 유효성 검사를 합니다. 타임스탬프에 디코드가 없는 것은 400입니다.</li>
</ul>
<h3 id="who-may-change-a-task">누가 작업을 변경할 수 있는지</h3>
<p>모든 회원은 작업과 의견이 추가됩니다. 작업은 할당자와 프로젝트의 관리자에 대한 것입니다. 작업에 따라 달라지는 작업과 프로젝트의 사용자의 구성원에 따라 능력은 모두 걸립니다.</p>
<pre data-lang='typescript title="src/tasks/task.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { Membership, Task } from '../database/schema.js';
import type { User } from '../users/user.js';

@Policy()
export class TaskPolicy {
  // The assignee or a project admin changes a task. \`membership\` is the user's, in the task's project.
  update(user: User, task: Task, membership: Membership | null) {
    if (membership?.userId !== user.id || membership.projectId !== task.projectId) {
      return false;
    }
    return membership.role === 'admin' || task.assigneeId === user.id;
  }
}</code></pre>
<p>서비스로드는 프로젝트의 사용자의 회원과 함께 각 작업을로드하고, 한 쿼리에서, 그리고 그것이 로드하는 것에 대한 정책을 확인합니다 :</p>
<pre data-lang='typescript title="src/tasks/tasks.service"'><code>import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { and, desc, eq, lt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DatabaseError } from 'pg';
import type { ProjectActivity } from '../activity/project-activity.js';
import { projectMembers, tasks, type Task } from '../database/schema.js';
import { MembershipsService } from '../projects/memberships.service.js';
import type { User } from '../users/user.js';
import { TaskPolicy } from './task.policy.js';
import {
  encodeCursor,
  type CreateTaskDto,
  type ListTasksQuery,
  type MoveTaskDto,
  type UpdateTaskDto,
} from './tasks.schemas.js';

@Injectable()
export class TasksService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly memberships: MembershipsService,
    private readonly authorizationService: AuthorizationService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** Any member adds a task to the project. */
  async create(user: User, projectId: string, dto: CreateTaskDto): Promise&lt;Task&gt; {
    await this.memberships.access(user, projectId);
    const [task] = await this.db
      .insert(tasks)
      .values({ ...dto, projectId })
      .returning()
      .catch(assigneeNotMember);
    this.emit({ type: 'task.created', projectId, data: task });
    return task;
  }

  /** A page of the project's tasks, newest first. */
  async list(user: User, projectId: string, { status, assigneeId, dueBefore, limit, after }: ListTasksQuery) {
    await this.memberships.access(user, projectId);
    const rows = await this.db
      .select()
      .from(tasks)
      .where(
        and(
          eq(tasks.projectId, projectId),
          status ? eq(tasks.status, status) : undefined,
          assigneeId ? eq(tasks.assigneeId, assigneeId) : undefined,
          dueBefore ? lt(tasks.dueAt, dueBefore) : undefined,
          // Keyset pagination: the tasks after the cursor's, in the index's order.
          after
            ? sql\`(\${tasks.createdAt}, \${tasks.id}) &lt; (\${after.createdAt}::timestamptz, \${after.id}::uuid)\`
            : undefined,
        ),
      )
      .orderBy(desc(tasks.createdAt), desc(tasks.id))
      .limit(limit + 1);
    const items = rows.slice(0, limit);
    return { items, nextCursor: rows.length &gt; limit ? encodeCursor(items[items.length - 1]) : null };
  }

  async findOne(user: User, id: string): Promise&lt;Task&gt; {
    return (await this.load(user, id)).task;
  }

  /** The assignee or an admin changes the task's fields. */
  async update(user: User, id: string, dto: UpdateTaskDto): Promise&lt;Task&gt; {
    const { task, membership } = await this.load(user, id);
    await this.authorizationService.authorize(TaskPolicy, 'update', user, task, membership);
    const [updated] = await this.db
      .update(tasks)
      // A new due date gets a new reminder.
      .set({ ...dto, remindedAt: dto.dueAt === undefined ? undefined : null, updatedAt: new Date() })
      .where(eq(tasks.id, id))
      .returning()
      .catch(assigneeNotMember);
    if (!updated) {
      throw new NotFoundException('Task not found');
    }
    this.emit({ type: 'task.updated', projectId: updated.projectId, data: updated });
    return updated;
  }

  /** Moves the task from the status the client saw to another, or answers 409 if it has moved since. */
  async move(user: User, id: string, { from, to }: MoveTaskDto): Promise&lt;Task&gt; {
    const { task, membership } = await this.load(user, id);
    await this.authorizationService.authorize(TaskPolicy, 'update', user, task, membership);
    // Conditional: of two moves from the same status, one wins.
    const [moved] = await this.db
      .update(tasks)
      .set({ status: to, updatedAt: new Date() })
      .where(and(eq(tasks.id, id), eq(tasks.status, from)))
      .returning();
    if (!moved) {
      throw new ConflictException(\`Task is no longer \${from}\`);
    }
    this.emit({ type: 'task.updated', projectId: moved.projectId, data: moved });
    return moved;
  }

  /** The task with the user's membership of its project, in one query. */
  async load(user: User, id: string) {
    const [row] = await this.db
      .select({ task: tasks, membership: projectMembers })
      .from(tasks)
      .leftJoin(projectMembers, and(eq(projectMembers.projectId, tasks.projectId), eq(projectMembers.userId, user.id)))
      .where(eq(tasks.id, id));
    if (!row) {
      throw new NotFoundException('Task not found');
    }
    // A task in a project the user isn't in is as missing as one that doesn't exist.
    await this.memberships.check(user, row.membership, 'Task not found');
    return row;
  }

  private emit(activity: ProjectActivity) {
    this.eventEmitter.emit(activity.type, activity);
  }
}

/** The assignee foreign key's violation as a 400, rather than a 500. */
function assigneeNotMember(error: unknown): never {
  const cause = error instanceof Error ? error.cause : undefined;
  if (cause instanceof DatabaseError &amp;&amp; cause.constraint === 'tasks_assignee_is_member_fk') {
    throw new BadRequestException('The assignee is not a member of this project');
  }
  throw error;
}</code></pre>
<ul>
<li><code>load()</code>은 하나의 쿼리입니다 : 작업, <code>project_members</code>의 콜러의 행 왼쪽. 다른 사람의 프로젝트에서 누락 된 작업과 작업은 동일 404입니다.</li>
<li>이미터는 쓰기가 반환된 후 호출되므로 데이터베이스가 거부되는 변경을 발표합니다. 청취가 자신의 섹션에 있습니다. <a href="#/tutorials/project-management-api#stream-changes-with-server-sent-events">↗ its own section</a></li>
<li><strong>프로젝트 밖에 할당자는 400입니다.</strong> 외국 키는 쓰기를 거부, <code>assigneeNotMember()</code>는 <code>BadRequestException</code>에 한 제약의 위반을 회전. Drizzle는 드라이버의 오류를 포장하므로 constraint의 이름은 <code>cause</code>에 있습니다. 다른 모든 데이터베이스 오류는 여전히 클라이언트에 도달 500, 그것은해야.</li>
<li>새로운 결산일은 <code>reminded_at</code>을 지우므로, 할당자는 새로운 날짜를 너무 상기시킵니다.</li>
</ul>
<h3 id="move-a-task-without-losing-a-change">변경을 잃지 않고 작업을 이동합니다.</h3>
<p>두 사람이 같은 보드를 봐. 밥은 <code>todo</code>에서 <code>in_progress</code>로 작업하고 동시에 Ada는 <code>todo</code>에서 <code>done</code>로 드래그합니다. <code>UPDATE</code>로 상태 만 설정, 두 요청 성공, 마지막 하나의 승리, 그리고 그들 중 하나는 그것을 알고없이 잘못 보드를 찾고 있습니다.</p>
<p>그래서 클라이언트는 그것이 작업이 이동한다는 것을 말한다: 하나는 사용자가 보여. <code>move()</code>은 <code>UPDATE</code>의 상태를 유지하고 작업이 그 상태를 남은 경우, 문 변경 아무것도하지 않고 클라이언트는 작업을 다시로드하고 사용자가 다시 결정하도록 409을 얻고, 클라이언트는 409을 을 얻게됩니다. 상태는 정책의 이전 읽기에 쓰기, 쓰기 진술에서 확인된다 : PostgreSQL은 업데이트를위한 행을 잠금, 그래서 10 <code>todo</code>에서 이동, 정확히 하나의 <code>todo</code>에서 작업을 여전히 찾을 수. 끝에서 테스트는 그 10을 실행합니다. <a href="#/tutorials/project-management-api#test-it">↗ test</a></p>
<h3 id="page-through-the-list">목록에서 페이지</h3>
<p><code>list()</code>은 프로젝트의 작업을 읽습니다., 필터의 모든 것을 최신의 첫 번째. 그것은 오프셋보다 커서가있는 페이지. <code>offset=20</code>로, 사용자가 1로 모든 작업을 읽는 동안 생성 된 작업은, 그래서 두 번째 페이지는 하나 반복; 그리고 PostgreSQL은 오프셋 전에 모든 행을 읽고 디버깅하는 데있어, 그래서 깊은 페이지는 더 느립니다. 커서는 <code>created_at</code>과 ID로 페이지의 마지막 작업을 이름을 붙이고 다음 페이지는 다음과 같이 분류하는 작업입니다.</p>
<pre data-lang="sql"><code>(created_at, id) &lt; ($1, $2)  -- ORDER BY created_at DESC, id DESC</code></pre>
<p>id는 <code>created_at</code> 혼자서 고유하지 않기 때문에 커서에 있습니다. 한 문장에 삽입 된 작업은 그것을 공유합니다. 그리고 커서의 <code>created_at</code>은 왜 열이 밀리 초에 저장되는지 정확히 저장되어야 합니다. PostgreSQL의 기본 정밀도로 <code>21:54:53.387412</code>에서 생성된 작업은 <code>21:54:53.387</code>의 커서를 얻을 것이며, 그 밀리 초의 작업은 페이지에 나타나지 않을 것입니다.</p>
<p>Query의 <code>WHERE</code> 및 <code>ORDER BY</code> 일치 인덱스, 그래서 PostgreSQL은 인덱스 항목의 하나 페이지를 읽는다 그러나 페이지는, 인덱스 상태의 커서와 함께. 50개의 프로젝트에서 100,000개의 작업을 통해 <code>EXPLAIN</code>는 각 목록에서 자체 인덱스를 읽습니다. 뒤로 <code>tasks_project_id_status_created_at_idx</code>는 보드의 <code>todo</code> 열, 할당자의 작업에 대한 <code>tasks_project_id_assignee_id_created_at_idx</code>, 전체 목록의 나중에 페이지에 대한 <code>tasks_project_id_created_at_idx</code>을 보여줍니다. 알림 작업의 스캔은 <code>tasks_due_at_unreminded_idx</code>을 사용합니다.</p>
<p><code>dueBefore</code> 필터는 각 인덱스의 반환을 갖는 것 외에도, 인덱스를 가지고 있지 않는 것: 목록이 좁아지지만, 날짜가 지정된 목록은 null일 수 있는 열에 커서를 필요로 할 것 입니다. 날짜가 같은 기술인 <code>(due_at, id)</code>, 일치를 가진 목록입니다.</p>
<pre data-lang='typescript title="src/tasks/tasks.controller"'><code>import { Body, Controller, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import type { User } from '../users/user.js';
import {
  createTaskSchema,
  listTasksQuerySchema,
  moveTaskSchema,
  updateTaskSchema,
  type CreateTaskDto,
  type ListTasksQuery,
  type MoveTaskDto,
  type UpdateTaskDto,
} from './tasks.schemas.js';
import { TasksService } from './tasks.service.js';

const uuid = { schema: z.uuid() };

// Every route checks the caller's permissions in the service, against the task.
@Can.Anyone()
@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('projects/:projectId/tasks')
  create(
    @CurrentUser() user: User,
    @Param('projectId', uuid) projectId: string,
    @Body({ schema: createTaskSchema }) dto: CreateTaskDto,
  ) {
    return this.tasksService.create(user, projectId, dto);
  }

  @Get('projects/:projectId/tasks')
  list(
    @CurrentUser() user: User,
    @Param('projectId', uuid) projectId: string,
    @Query({ schema: listTasksQuerySchema }) query: ListTasksQuery,
  ) {
    return this.tasksService.list(user, projectId, query);
  }

  @Get('tasks/:id')
  findOne(@CurrentUser() user: User, @Param('id', uuid) id: string) {
    return this.tasksService.findOne(user, id);
  }

  @Patch('tasks/:id')
  update(@CurrentUser() user: User, @Param('id', uuid) id: string, @Body({ schema: updateTaskSchema }) dto: UpdateTaskDto) {
    return this.tasksService.update(user, id, dto);
  }

  @Post('tasks/:id/status')
  @HttpCode(200)
  move(@CurrentUser() user: User, @Param('id', uuid) id: string, @Body({ schema: moveTaskSchema }) dto: MoveTaskDto) {
    return this.tasksService.move(user, id, dto);
  }
}</code></pre>
<p><code>POST /tasks/:id/status</code>은 기존 작업을 변경하므로, 200 미만의 201를 답변합니다.</p>
<h2 id="comment-on-tasks">작업에 대한 의견 설명.</h2>
<p>저자는 코멘트를 편집합니다. 기록은 충분하다, 그래서 능력은 단지 댓글을 가지고:</p>
<pre data-lang='typescript title="src/tasks/comment.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { Comment } from '../database/schema.js';
import type { User } from '../users/user.js';

@Policy()
export class CommentPolicy {
  // Only its author edits a comment: an admin can't edit someone else's either.
  edit(user: User, comment: Comment) {
    return comment.authorId === user.id;
  }
}</code></pre>
<p>그것의 몸 schema, <code>commentSchema</code>는, <code>tasks.schemas.ts</code>에 위에 있습니다. 서비스:</p>
<pre data-lang='typescript title="src/tasks/comments.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { and, asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { ProjectActivity } from '../activity/project-activity.js';
import { comments, projectMembers, tasks, type Comment } from '../database/schema.js';
import { MembershipsService } from '../projects/memberships.service.js';
import type { User } from '../users/user.js';
import { CommentPolicy } from './comment.policy.js';
import type { CommentDto } from './tasks.schemas.js';
import { TasksService } from './tasks.service.js';

@Injectable()
export class CommentsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly tasksService: TasksService,
    private readonly memberships: MembershipsService,
    private readonly authorizationService: AuthorizationService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** The task's comments, oldest first, for members of its project. */
  async list(user: User, taskId: string): Promise&lt;Comment[]&gt; {
    await this.tasksService.load(user, taskId);
    return this.db.select().from(comments).where(eq(comments.taskId, taskId)).orderBy(asc(comments.createdAt)).limit(200);
  }

  /** Any member comments on a task. */
  async create(user: User, taskId: string, { body }: CommentDto): Promise&lt;Comment&gt; {
    const { task } = await this.tasksService.load(user, taskId);
    const [comment] = await this.db.insert(comments).values({ taskId, authorId: user.id, body }).returning();
    this.emit({ type: 'comment.created', projectId: task.projectId, data: comment });
    return comment;
  }

  /** Only the author edits a comment. */
  async update(user: User, id: string, { body }: CommentDto): Promise&lt;Comment&gt; {
    const [row] = await this.db
      .select({ comment: comments, projectId: tasks.projectId, membership: projectMembers })
      .from(comments)
      .innerJoin(tasks, eq(tasks.id, comments.taskId))
      .leftJoin(projectMembers, and(eq(projectMembers.projectId, tasks.projectId), eq(projectMembers.userId, user.id)))
      .where(eq(comments.id, id));
    if (!row) {
      throw new NotFoundException('Comment not found');
    }
    await this.memberships.check(user, row.membership, 'Comment not found');
    await this.authorizationService.authorize(CommentPolicy, 'edit', user, row.comment);
    const [updated] = await this.db
      .update(comments)
      .set({ body, updatedAt: new Date() })
      .where(and(eq(comments.id, id), eq(comments.authorId, user.id)))
      .returning();
    if (!updated) {
      throw new NotFoundException('Comment not found');
    }
    this.emit({ type: 'comment.updated', projectId: row.projectId, data: updated });
    return updated;
  }

  private emit(activity: ProjectActivity) {
    this.eventEmitter.emit(activity.type, activity);
  }
}</code></pre>
<p><code>update()</code>의 체크 주문은 상태 코드를 결정합니다. 프로젝트 밖에 누군가는 프로젝트의 모든 레코드에 관해서는 404을 얻고 저자가 403을 얻지 않는 회원이됩니다. 저자는 <code>UPDATE</code>의 <code>WHERE</code> 절에 너무, 그래서 문은 그것을 전에 일어난 다른 사람의 의견을 변경할 수 없습니다.</p>
<pre data-lang='typescript title="src/tasks/comments.controller"'><code>import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import type { User } from '../users/user.js';
import { commentSchema, type CommentDto } from './tasks.schemas.js';
import { CommentsService } from './comments.service.js';

const uuid = { schema: z.uuid() };

@Can.Anyone()
@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get('tasks/:taskId/comments')
  list(@CurrentUser() user: User, @Param('taskId', uuid) taskId: string) {
    return this.commentsService.list(user, taskId);
  }

  @Post('tasks/:taskId/comments')
  create(@CurrentUser() user: User, @Param('taskId', uuid) taskId: string, @Body({ schema: commentSchema }) dto: CommentDto) {
    return this.commentsService.create(user, taskId, dto);
  }

  @Patch('comments/:id')
  update(@CurrentUser() user: User, @Param('id', uuid) id: string, @Body({ schema: commentSchema }) dto: CommentDto) {
    return this.commentsService.update(user, id, dto);
  }
}</code></pre>
<p><code>TasksModule</code>은 작업, 의견, 정책 및 나중에 섹션의 알림 작업을 등록합니다.</p>
<pre data-lang='typescript title="src/tasks/tasks.module"'><code>import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module.js';
import { CommentPolicy } from './comment.policy.js';
import { CommentsController } from './comments.controller.js';
import { CommentsService } from './comments.service.js';
import { RemindersJob } from './reminders.job.js';
import { TaskPolicy } from './task.policy.js';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

@Module({
  imports: [ProjectsModule],
  controllers: [TasksController, CommentsController],
  providers: [TasksService, CommentsService, TaskPolicy, CommentPolicy, RemindersJob],
})
export class TasksModule {}</code></pre>
<h2 id="stream-changes-with-server-sent-events">서버 상태 이벤트와 스트림 변경</h2>
<p>자체가 재부하에 변경되지 않는 보드. <a href="#/http/server-sent-events">Server-Sent Events</a>가 푸시합니다. 브라우저는 HTTP 응답을 열고 서버는 모든 변경 사항에 대한 이벤트를 작성합니다. 이미 <code>EventEmitter2</code>을 통해 각 변경 이벤트를 방출; 스트림은 그들에게 듣는다.</p>
<p>이벤트는 변경된 것을 말한다, 어떤 프로젝트, 그리고 데이터베이스로 기록을 반환:</p>
<pre data-lang='typescript title="src/activity/project-activity.ts"'><code>import type { Comment, Task } from '../database/schema.js';

/** Something that changed in a project, emitted after the change was written. */
export type ProjectActivity =
  | { type: 'task.created' | 'task.updated'; projectId: string; data: Task }
  | { type: 'comment.created' | 'comment.updated'; projectId: string; data: Comment };</code></pre>
<p>활동 서비스는 그 행사를 듣고, 각 프로젝트의 스트림을 자신의 것만 제공합니다.</p>
<pre data-lang='typescript title="src/activity/activity.service"'><code>import { Injectable, type MessageEvent } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { filter, interval, map, merge, of, Subject, type Observable } from 'rxjs';
import type { ProjectActivity } from './project-activity.js';

@Injectable()
export class ActivityService {
  // One listener for the whole application; each stream filters it.
  private readonly activity$ = new Subject&lt;ProjectActivity&gt;();

  @OnEvent('task.*')
  onTask(activity: ProjectActivity) {
    this.activity$.next(activity);
  }

  @OnEvent('comment.*')
  onComment(activity: ProjectActivity) {
    this.activity$.next(activity);
  }

  /** The project's activity as server-sent events. */
  stream(projectId: string): Observable&lt;MessageEvent&gt; {
    return merge(
      // Tells the client the stream is open: changes from here on reach it.
      of({ comment: 'connected' }),
      this.activity$.pipe(
        filter((activity) =&gt; activity.projectId === projectId),
        map(({ type, data }) =&gt; ({ type, data })),
      ),
      // Proxies close connections that stay silent; a comment every 20 seconds keeps it open.
      interval(20_000).pipe(map(() =&gt; ({ comment: 'keep-alive' }))),
    );
  }
}</code></pre>
<ul>
<li><strong>전체적인 애플리케이션에 대한 한 명의 청취자가 있습니다.</strong> <code>@OnEvent()</code>는 <code>onTask()</code> 및 <code>onComment()</code>을 한 번 시작으로 등록하고, <code>Subject</code>로 각 이벤트를 밀어줍니다. 각 오픈 스트림은 그것을 구독하고 자신의 프로젝트의 이벤트를 유지합니다. 대신 각 연결에 대한 이미터에 청취를 추가하면 <code>maxListeners</code>, 10을 기본으로 전달하고, eleventh 브라우저 탭으로, EventEmitter2는 메모리 누출에 대해 경고합니다.</li>
<li><code>type</code>은 이벤트의 이름이므로 브라우저가 <code>addEventListener('task.updated', ...)</code>를 듣고 <code>data</code>는 JSON으로 전송됩니다. (사용을 참조하십시오). <a href="#/http/server-sent-events#usage">↗ 사용법</a></li>
<li>첫 번째 메시지는 댓글입니다, <code>: connected</code>. 클라이언트에게 말하고, 결국 테스트, 스트림이 구독된다 : 도달에 그 순간에서 변경. 댓글은 <code>EventSource</code>에 의해 무시됩니다.</li>
<li>20 초마다 자동 응답을 닫는 프록시를 통해 연결이 열립니다. 클라이언트가 나올 때, <code>Observable</code>에서 비공개가 아닌, <code>Subject</code> (클라이언트 단속)에 대한 간격과 구독을 중지합니다. <a href="#/http/server-sent-events#client-disconnection">↗ Client disconnection</a></li>
</ul>
<p>스트림은 프로젝트의 구성원을위한 것입니다. 체크의 명백한 장소는 핸들러입니다. 다른 컨트롤러에서, 하지만 <code>@Sse()</code> 경로는 핸들러가 호출 될 때 그 헤더를 전송: 동기화 핸들러가 <code>NotFoundException</code>를 던질 때 클라이언트는 <code>200</code>와 <code>data: Project not found</code>와 함께 <code>event: error</code> 스트림을 얻을. 그 앞에 감시는, 그래서 그것의 예외 진짜 404입니다:</p>
<pre data-lang='typescript title="src/activity/project-member.guard"'><code>import { Injectable, NotFoundException, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { z } from 'zod';
import { MembershipsService } from '../projects/memberships.service.js';
import type { User } from '../users/user.js';

/**
 * Checks that the user is a member of the route's project before the handler runs.
 * An \`@Sse()\` route sends its headers before an async handler settles, so a 404
 * thrown there would reach the client as an \`error\` event on a 200 stream.
 */
@Injectable()
export class ProjectMemberGuard implements CanActivate {
  constructor(private readonly memberships: MembershipsService) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    const { user, params } = context.switchToHttp().getRequest&lt;{ user: User; params: { projectId: string } }&gt;();
    // Guards run before pipes, so the id isn't validated yet.
    if (!z.uuid().safeParse(params.projectId).success) {
      throw new NotFoundException('Project not found');
    }
    await this.memberships.access(user, params.projectId);
    return true;
  }
}</code></pre>
<p>컨트롤러는 스트림의 앞에 감시를 넣어:</p>
<pre data-lang='typescript title="src/activity/activity.controller"'><code>import { Controller, Param, Sse, UseGuards, type MessageEvent } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import type { Observable } from 'rxjs';
import { ActivityService } from './activity.service.js';
import { ProjectMemberGuard } from './project-member.guard.js';

@Can.Anyone()
@UseGuards(ProjectMemberGuard)
@Controller('projects/:projectId/events')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  // Only members get here: ProjectMemberGuard checked the project before the stream started.
  @Sse()
  stream(@Param('projectId') projectId: string): Observable&lt;MessageEvent&gt; {
    return this.activityService.stream(projectId);
  }
}</code></pre>
<p>활동 모듈은 컨트롤러와 서비스를 등록하고, 감시의 회원 확인을 위한 프로젝트 모듈을 가져옵니다:</p>
<pre data-lang='typescript title="src/activity/activity.module"'><code>import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module.js';
import { ActivityController } from './activity.controller.js';
import { ActivityService } from './activity.service.js';

@Module({
  imports: [ProjectsModule],
  controllers: [ActivityController],
  providers: [ActivityService],
})
export class ActivityModule {}</code></pre>
<p><code>ProjectMemberGuard</code>은 글로벌 가드 후 실행되므로 사용자는 <code>MembershipsService.access()</code>를 재사용하고, 스트림과 API의 나머지는 비회원과 동일하게 답합니다. 핸들러 자체는 <code>Observable</code>를 반환합니다.</p>
<blockquote>
<p>브라우저의 <code>EventSource</code>을 <strong>Hint</strong>는 <code>Authorization</code> 헤더를 보내지 않으며, 이 API는 그 헤더에서 액세스 토큰을 가져다줍니다. 브라우저에서, <code>fetch()</code> 스트림을 읽으십시오. 헤더를 보내며 스트림으로 몸을 돌려줍니다. 마지막 테스트가 수행되거나, 그것을 감싸는 라이브러리가 있습니다.</p>
</blockquote>
<h2 id="remind-assignees-before-tasks-are-due">작업이 인해 이전 할당 된 이유</h2>
<p>1분이면, 작업은 일 이내에 모든 열린 작업의 할당을 상기시킵니다. <a href="#/application/task-scheduling">@nestjs/schedule</a>은 API의 하나 이상의 인스턴스와 함께 실행되며, <code>@nestjs/locks</code>에서 <a href="#/application/task-scheduling#running-on-several-instances">@OnOneInstance()</a>가 1에 유지됩니다. 예를 들어, 해당 저장소를 통해 한 곳에 보관하고, 패키지는 저장소의 계약을 정의하고, 해당 저장소를 애플리케이션에 나타낸다. <code>DrizzleLockStore</code>를 가져 오기 Keep <code>locks</code> 데이터베이스에서, Drizzle 버전, 그리고 <code>src/database/drizzle-lock.store.ts</code>로 저장. 위 스키마 <code>locks</code> 테이블과 순서에 작동합니다. 한 가지 변경을 만드십시오: 장의 애플리케이션은 <code>./drizzle.js</code>에서 <code>Database</code> 유형의 자체를 가지고, 그래서 <code>NodePgDatabase</code>를 <code>drizzle-orm/node-postgres</code>에서 그 자리에 가져, 생성자의 <code>db</code> 매개 변수를 입력합니다. <a href="#/reliability/locks#keep-locks-in-your-database">↗ Keep locks in your database</a></p>
<p>상점의 방법의 각각은 하나의 조건부 문이므로 잠금을 위해 경주하는 모든 인스턴스의 수를 정확히 하나의 가져옵니다; 챕터는 각각 설명합니다. 이 저장소는 구성자에서 자체를 등록하고 <code>AppModule</code>은 프로바이더로 나열합니다. 시작시, locks module logs the store it use:</p>
<pre data-lang="bash"><code>LOG [LocksModule] LocksStorage: DrizzleLockStore</code></pre>
<p>작업 :</p>
<pre data-lang='typescript title="src/tasks/reminders.job"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { OnOneInstance } from '@nestjs/locks';
import { Cron, CronExpression } from '@nestjs/schedule';
import { and, eq, isNull, lte, ne, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { tasks, users } from '../database/schema.js';

@Injectable()
export class RemindersJob {
  private readonly logger = new Logger(RemindersJob.name);

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Reminds assignees of open tasks due within a day, once per task. Returns how many it sent. */
  @Cron(CronExpression.EVERY_MINUTE, { name: 'task-reminders' })
  @OnOneInstance({ key: 'tasks:due-reminders' })
  async sendReminders(): Promise&lt;number&gt; {
    // Claims the tasks in the statement that finds them: of two runs at once, each task goes to one.
    const due = await this.db
      .update(tasks)
      .set({ remindedAt: new Date() })
      .from(users)
      .where(
        and(
          eq(users.id, tasks.assigneeId),
          isNull(tasks.remindedAt),
          ne(tasks.status, 'done'),
          lte(tasks.dueAt, sql\`now() + interval '1 day'\`),
        ),
      )
      .returning({ id: tasks.id, title: tasks.title, dueAt: tasks.dueAt, email: users.email });
    for (const task of due) {
      // Send the email here, for example with @nestjs/mail.
      this.logger.log(\`Reminder to \${task.email}: "\${task.title}" is due \${task.dueAt?.toISOString()}\`);
    }
    return due.length;
  }
}</code></pre>
<ul>
<li><strong>업무는 그 사실을 발견한 진술에서 업무를 주장합니다.</strong> <code>UPDATE ... SET reminded_at = now() WHERE reminded_at IS NULL ... RETURNING</code> 둘 다 결점 작업을 선택하고, 두 번의 실행은 오버랩, 각 작업은 그들 중 하나에 반환됩니다. <code>SELECT</code>는 <code>UPDATE</code>이 수행한 후, 두 가지 작업과 테스트가 수행됩니다. 그 버전의 3개의 오버랩핑 실행은 한 작업에 대해 세 개의 알림을 보냈습니다.</li>
<li><code>@OnOneInstance()</code>은 한 인스턴스에서 스캔을 유지합니다. 스케줄러가 일하는 첫 번째 인스턴스는 임대를 갖게 되고 다른 사람들은 진드기를 건너 뛰게 됩니다. 그런 경우, 또 다른 하나는 다음 진드기에 대해 작업이 걸립니다 (각 작업을 한 인스턴스에서 실행하십시오). 주장은 자신의 것에 불가능하게 만듭니다. 임대는 다른 인스턴스를 저장하고 작업의 실행을 유지하고, 로그는 한 곳에서. <a href="#/reliability/locks#run-each-job-on-one-instance">↗ Run each job on one instance</a></li>
<li>알림이 전송되기 전에 주장됩니다. 실패를 보내면 알림이 두 번 전송되지 않도록 잃습니다. 이메일의 경우 <a href="#/application/mail">@nestjs/mail</a>로 보내면, retries가 큐에서 보내집니다. <a href="#/application/queues">↗ queue</a></li>
<li>미스 트래킹은 스스로 잡아. 작업은 "마지막 분"작업이 아니라, 다음 사람이 덮지 않은 진드기를 갖는다.</li>
</ul>
<p>시험의 마지막 단계는 생각을 밖으로 보여줍니다. <a href="#/tutorials/project-management-api#try-it">↗ last step of Try it</a></p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>JWT 튜토리얼에서 Ada, Bob 및 Eve를 등록하고 변수에 액세스 토큰을 유지하십시오 (이동 및 긴 신체는 여기에 단축되고 아래) :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ EVE="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Ada는 프로젝트를 만들고, 그것의 관리입니다. 이브, 누가 그것에 하지, 그것을 위해 404를 얻습니다. Ada는 회원을 볼 수 있는 밥을 추가하지만 누군가를 스스로 추가할 수 없습니다:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/projects -H "$ADA" --json '{"name":"Website relaunch"}'
{"id":"b1dddeba-0a00-4997-9ed4-eec8e255e2fa","name":"Website relaunch","createdAt":"2026-11-19T22:15:10.624Z","role":"admin"}
$ PROJECT=b1dddeba-0a00-4997-9ed4-eec8e255e2fa
$ curl -i localhost:3000/projects/$PROJECT/tasks -H "$EVE"
HTTP/1.1 404 Not Found
{"message":"Project not found","error":"Not Found","statusCode":404}
$ curl localhost:3000/projects/$PROJECT/members -H "$ADA" --json '{"email":"bob@example.com"}'
{"userId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","email":"bob@example.com","role":"member"}
$ curl -i localhost:3000/projects/$PROJECT/members -H "$BOB" --json '{"email":"eve@example.com"}'
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}
$ curl localhost:3000/projects/$PROJECT/members -H "$BOB"
[{"userId":"8290d579-c516-4f78-9688-7bae25ba082c","email":"ada@example.com","role":"admin"},{"userId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","email":"bob@example.com","role":"member"}]</code></pre>
<p>작업은 이브에 할당되지 않을 수 없습니다, 누가 회원이 아닙니다. Ada는 대신 밥에 할당, 밥은 자신의 것의 하나를 추가:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/projects/$PROJECT/tasks -H "$ADA" --json '{"title":"Write the launch post","assigneeId":"8e73d73c-58e6-419a-a717-c77d845a6b9c"}'
{"message":"The assignee is not a member of this project","error":"Bad Request","statusCode":400}
$ curl localhost:3000/projects/$PROJECT/tasks -H "$ADA" --json '{"title":"Write the launch post","assigneeId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","dueAt":"2026-12-01T17:00:00+01:00"}'
{"id":"b9690f26-f034-4985-b635-2bd112d5b132","projectId":"b1dddeba-...","title":"Write the launch post","description":"","status":"todo","assigneeId":"c1ffc2db-...","dueAt":"2026-12-01T16:00:00.000Z","remindedAt":null,"createdAt":"2026-11-19T22:15:10.951Z","updatedAt":"2026-11-19T22:15:10.951Z"}
$ curl localhost:3000/projects/$PROJECT/tasks -H "$BOB" --json '{"title":"Fix the footer links"}'
{"id":"a77318f3-3f27-4bb0-bc4b-fe8c0c12057b",...,"title":"Fix the footer links","description":"","status":"todo","assigneeId":null,...}</code></pre>
<p>Bob은 두 번째 작업을 생성했지만 아무도는 그것을 할당하고 밥은 관리자가 아니며, 그는 그것을 바꿀 수 없습니다. 그리고 상태는 업데이트의 필드가 아닙니다.</p>
<pre data-lang="bash"><code>$ curl -i -X PATCH localhost:3000/tasks/a77318f3-3f27-4bb0-bc4b-fe8c0c12057b -H "$BOB" --json '{"title":"Fix footer links"}'
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}
$ curl -X PATCH localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132 -H "$BOB" --json '{"status":"done"}'
{"message":["Unrecognized key: \\"status\\""],"error":"Bad Request","statusCode":400}</code></pre>
<p>밥은 그의 작업을 시작합니다. Ada, 그의 보드는 여전히 <code>todo</code>에서 보여, 거기에서 그것을 닫는, 그리고 다시보고 말했다:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/status -H "$BOB" --json '{"from":"todo","to":"in_progress"}'
{"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"status":"in_progress",...,"updatedAt":"2026-11-19T22:15:11.149Z"}
$ curl -X POST localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/status -H "$ADA" --json '{"from":"todo","to":"done"}'
{"message":"Task is no longer todo","error":"Conflict","statusCode":409}</code></pre>
<p>목록, 필터링, 그 페이지는 시간에:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/projects/$PROJECT/tasks?status=in_progress&amp;assigneeId=c1ffc2db-5cf3-4835-b05a-1e0daf80903b" -H "$ADA"
{"items":[{"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"title":"Write the launch post",...,"status":"in_progress",...}],"nextCursor":null}
$ curl "localhost:3000/projects/$PROJECT/tasks?limit=1" -H "$ADA"
{"items":[{"id":"a77318f3-3f27-4bb0-bc4b-fe8c0c12057b",...,"title":"Fix the footer links",...}],"nextCursor":"WyIyMDI2LTExLTE5VDIyOjE1OjExLjAzOVoiLCJhNzczMThmMy0zZjI3LTRiYjAtYmM0Yi1mZThjMGMxMjA1N2IiXQ"}
$ curl "localhost:3000/projects/$PROJECT/tasks?limit=1&amp;after=WyIyMDI2LTExLTE5VDIyOjE1OjExLjAzOVoiLCJhNzczMThmMy0zZjI3LTRiYjAtYmM0Yi1mZThjMGMxMjA1N2IiXQ" -H "$ADA"
{"items":[{"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"title":"Write the launch post",...}],"nextCursor":null}
$ curl "localhost:3000/projects/$PROJECT/tasks?dueBefore=2026-12-24&amp;after=abc" -H "$ADA"
{"message":["dueBefore: Invalid ISO datetime","after: Invalid cursor"],"error":"Bad Request","statusCode":400}</code></pre>
<p>Bob의 의견. Ada는 관리자이며, 여전히 그의 의견을 편집 할 수 없습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/comments -H "$BOB" --json '{"body":"First draft is in the doc."}'
{"id":"022d3d18-54e4-41ec-936e-8ab377731af8","taskId":"b9690f26-...","authorId":"c1ffc2db-...","body":"First draft is in the doc.","createdAt":"2026-11-19T22:15:11.352Z","updatedAt":"2026-11-19T22:15:11.352Z"}
$ curl -X PATCH localhost:3000/comments/022d3d18-54e4-41ec-936e-8ab377731af8 -H "$ADA" --json '{"body":"Rewritten"}'
{"message":"Forbidden","statusCode":403}</code></pre>
<p>스트림은 일반 404과 함께 이브를 답변하고, 모든 스트림이 시작되기 전에 401 토큰없이 요청합니다. Ada는 (<code>-N</code>는 컬의 버퍼링을 해제)를 열고 다른 터미널 Bob은 작업과 의견에 가깝습니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/projects/$PROJECT/events -H "$EVE"
HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
{"message":"Project not found","error":"Not Found","statusCode":404}
$ curl -N localhost:3000/projects/$PROJECT/events -H "$ADA"
: connected

event: task.updated
id: 1
data: {"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"status":"done",...,"updatedAt":"2026-11-19T22:15:12.507Z"}

event: comment.created
id: 2
data: {"id":"8970ada9-2ce4-4a7f-9144-e12069fbd9a0","taskId":"b9690f26-...","authorId":"c1ffc2db-...","body":"Published.",...}</code></pre>
<p>어떤 회원은 작업의 의견, 가장 오래된 첫 번째, 그리고 이브는 404을 그들에게 읽는다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/comments -H "$BOB"
[{"id":"022d3d18-54e4-41ec-936e-8ab377731af8",...,"body":"First draft is in the doc.",...},{"id":"8970ada9-2ce4-4a7f-9144-e12069fbd9a0",...,"body":"Published.",...}]
$ curl -i localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/comments -H "$EVE"
HTTP/1.1 404 Not Found
{"message":"Task not found","error":"Not Found","statusCode":404}</code></pre>
<p>마지막으로, 일 이내에 작업. 처음 시작 후 첫 번째 진드기에, 인스턴스는 작업의 임대를 취하고, 작업이 존재하는 후 첫 진드기에, 작업은 밥을 상기, 한 번:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/projects/$PROJECT/tasks -H "$ADA" --json '{"title":"Send the newsletter","assigneeId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","dueAt":"2026-11-20T01:00:00Z"}'
{"id":"e0b29e6d-cc14-4251-a64e-61fbe530e072",...,"title":"Send the newsletter",...,"dueAt":"2026-11-20T01:00:00.000Z","remindedAt":null,...}</code></pre>
<p>로그는 임대를 수행하고, 알림:</p>
<pre data-lang="bash"><code>LOG [Locks] RemindersJob.sendReminders runs on this instance (lease "tasks:due-reminders:owner", fencing token 1)
LOG [RemindersJob] Reminder to bob@example.com: "Send the newsletter" is due 2026-11-20T01:00:00.000Z</code></pre>
<h2 id="test-it">테스트</h2>
<p>전자 상거래 튜토리얼에서, 여기에는 통화에 관한 것이 보장, PGlite와 같은 처리 데이터베이스는 단 하나 연결이, 누가 진정으로 경주 할 수 없습니다. 그래서 테스트는 실제 PostgreSQL 서버에 대해 실행, 연결 풀을 통해. 스트림 테스트는 실제 HTTP 응답을 읽습니다. 그래서 애플리케이션은 무료 포트에 들며 다른 사람은 <code>app.inject()</code>과 요청을 보냅니다.</p>
<pre data-lang='typescript title="test/projects.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { SchedulerRegistry } from '@nestjs/schedule';
import { Test } from '@nestjs/testing';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { onTestFinished } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { tasks } from '../src/database/schema.js';
import { RemindersJob } from '../src/tasks/reminders.job.js';

// A real PostgreSQL with a pool, so concurrent requests really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Project management API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, projects, refresh_tokens, locks CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // The stream test reads a real response, so the application listens.
    await app.listen(0, '127.0.0.1');
    // The test runs the reminder job itself.
    app.get(SchedulerRegistry).getCronJob('task-reminders').stop();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up. Each user has an address of their own: requests are rate-limited per IP address. */
  async function signUp(name: string) {
    const remoteAddress = \`10.0.0.\${++clients}\`;
    const payload = { email: \`\${name}@example.com\`, password: 'correct horse battery' };
    const res = await app.inject({ method: 'POST', url: '/auth/sign-up', payload, remoteAddress });
    const headers = { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    const me = await app.inject({ method: 'GET', url: '/me', headers, remoteAddress });
    return { id: me.json&lt;{ id: string }&gt;().id, headers, remoteAddress };
  }
  type Client = Awaited&lt;ReturnType&lt;typeof signUp&gt;&gt;;

  const call = ({ headers, remoteAddress }: Client, method: 'GET' | 'POST' | 'PATCH', url: string, payload?: object) =&gt;
    app.inject({ method, url, headers, remoteAddress, payload });

  /** A project of \`admin\`'s, with \`members\` added. */
  async function createProject(admin: Client, ...members: string[]) {
    const { id } = (await call(admin, 'POST', '/projects', { name: 'Website relaunch' })).json&lt;{ id: string }&gt;();
    for (const name of members) {
      await call(admin, 'POST', \`/projects/\${id}/members\`, { email: \`\${name}@example.com\` });
    }
    return id;
  }

  async function createTask(client: Client, projectId: string, payload: object = {}) {
    const res = await call(client, 'POST', \`/projects/\${projectId}/tasks\`, { title: 'Write the launch post', ...payload });
    return res.json&lt;{ id: string }&gt;().id;
  }

  let ada: Client, bob: Client, carol: Client, eve: Client;
  beforeAll(async () =&gt; {
    [ada, bob, carol, eve] = await Promise.all(['ada', 'bob', 'carol', 'eve'].map(signUp));
  });

  it('checks every request against the project, the task or the comment', async () =&gt; {
    const projectId = await createProject(ada, 'bob', 'carol');
    const taskId = await createTask(ada, projectId, { assigneeId: bob.id });
    const rename = (client: Client) =&gt; call(client, 'PATCH', \`/tasks/\${taskId}\`, { title: 'Write the launch post, v2' });

    expect((await call(eve, 'GET', \`/projects/\${projectId}/tasks\`)).statusCode).toBe(404); // not a member
    expect((await call(bob, 'POST', \`/projects/\${projectId}/members\`, { email: 'eve@example.com' })).statusCode).toBe(403);
    expect((await rename(eve)).statusCode).toBe(404);
    expect((await rename(carol)).statusCode).toBe(403); // a member, but not the assignee
    expect((await rename(bob)).statusCode).toBe(200);
    expect((await rename(ada)).statusCode).toBe(200); // an admin
    expect((await call(ada, 'PATCH', \`/tasks/\${taskId}\`, { assigneeId: eve.id })).statusCode).toBe(400);

    const comment = await call(carol, 'POST', \`/tasks/\${taskId}/comments\`, { body: 'Looks good' });
    const commentUrl = \`/comments/\${comment.json&lt;{ id: string }&gt;().id}\`;
    expect((await call(bob, 'GET', \`/tasks/\${taskId}/comments\`)).json()).toHaveLength(1);
    expect((await call(eve, 'GET', \`/tasks/\${taskId}/comments\`)).statusCode).toBe(404);
    expect((await call(ada, 'PATCH', commentUrl, { body: 'Edited by an admin' })).statusCode).toBe(403);
    expect((await call(carol, 'PATCH', commentUrl, { body: 'Looks great' })).statusCode).toBe(200);
  });

  it('moves a task once when ten moves from the same status race', async () =&gt; {
    const projectId = await createProject(ada, 'bob');
    const taskId = await createTask(ada, projectId, { assigneeId: bob.id });

    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) =&gt;
        call(i % 2 ? ada : bob, 'POST', \`/tasks/\${taskId}/status\`, { from: 'todo', to: i % 2 ? 'in_progress' : 'done' }),
      ),
    );

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([200, ...Array(9).fill(409)]);
  });

  it('pages through tasks created at the same instant without gaps or repeats', async () =&gt; {
    const projectId = await createProject(ada);
    // One statement: all five rows get the same created_at.
    await db.insert(tasks).values(Array.from({ length: 5 }, (_, i) =&gt; ({ projectId, title: \`Task \${i}\`, description: '' })));

    const seen: string[] = [];
    let after = '';
    do {
      const res = await call(ada, 'GET', \`/projects/\${projectId}/tasks?limit=2\${after &amp;&amp; \`&amp;after=\${after}\`}\`);
      const page = res.json&lt;{ items: { id: string }[]; nextCursor: string | null }&gt;();
      seen.push(...page.items.map((task) =&gt; task.id));
      after = page.nextCursor ?? '';
    } while (after);

    expect(new Set(seen).size).toBe(5);
    expect(seen).toHaveLength(5);
  });

  it("streams a project's changes to its members, and nobody else's", async () =&gt; {
    const [projectA, projectB] = [await createProject(ada, 'bob'), await createProject(ada)];
    const [taskA, taskB] = [await createTask(ada, projectA), await createTask(ada, projectB)];

    expect((await fetch(\`\${await app.getUrl()}/projects/\${projectA}/events\`, { headers: eve.headers })).status).toBe(404);

    const stream = await openStream(bob, projectA);
    await stream.readUntil(': connected');
    // A change in a project Bob isn't in, then one in his.
    await call(ada, 'PATCH', \`/tasks/\${taskB}\`, { title: 'Not for Bob' });
    await call(ada, 'PATCH', \`/tasks/\${taskA}\`, { title: 'For Bob' });

    const received = await stream.readUntil(\`"id":"\${taskA}"\`);
    expect(received).toContain('event: task.updated');
    expect(received).not.toContain(taskB);
  });

  it('reminds each assignee once, however many runs overlap', async () =&gt; {
    const job = app.get(RemindersJob);
    await job.sendReminders(); // takes the job's lease: from here on, every call on this instance runs
    const projectId = await createProject(ada, 'bob');
    const dueAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    await createTask(ada, projectId, { assigneeId: bob.id, dueAt });
    const doneTask = await createTask(ada, projectId, { assigneeId: bob.id, dueAt });
    await call(bob, 'POST', \`/tasks/\${doneTask}/status\`, { from: 'todo', to: 'done' });

    const sent = await Promise.all([1, 2, 3].map(() =&gt; job.sendReminders()));

    expect(sent.reduce((sum, count) =&gt; sum + count, 0)).toBe(1);
    expect(await job.sendReminders()).toBe(0);
  });

  /** Opens a project's event stream as \`client\`. */
  async function openStream(client: Client, projectId: string) {
    const controller = new AbortController();
    // Closed when the test ends, pass or fail: an open response would keep app.close() waiting.
    onTestFinished(() =&gt; controller.abort());
    const url = \`\${await app.getUrl()}/projects/\${projectId}/events\`;
    const res = await fetch(url, { headers: client.headers, signal: controller.signal });
    const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
    let received = '';
    return {
      /** Reads until \`text\` has arrived, and returns everything received. */
      async readUntil(text: string) {
        while (!received.includes(text)) {
          const { value, done } = await reader.read();
          if (done) {
            throw new Error('The stream ended');
          }
          received += value;
        }
        return received;
      },
    };
  }
});</code></pre>
<ul>
<li>모든 사용자는 자신의 주소에서 요청을 보내, 프로덕션에서: 가입은 IP 주소 당 10 시간 제한, 그리고 모든 경로에 100 분.</li>
<li>cron은 <code>SchedulerRegistry</code> (동적 인 크론 작업을 참조)을 통해 중지되므로 테스트는 선택 할 때 작업을 호출하고 분당 회전의 진드기가 먼저 테스트의 작업을 주장 할 수 없습니다. 첫 번째 호출은 작업의 임대를 취합니다. 그 후,이 인스턴스의 모든 호출은 실행되므로 3 개의 호출은 정말 오버랩입니다. <a href="#/application/task-scheduling#dynamic-cron-jobs">↗ Dynamic cron jobs</a></li>
<li>스트림은 테스트 종료, 패스 또는 실패 때 닫힙니다 : 개방 응답은 <code>app.close()</code> 대기를 유지 할 것입니다.</li>
</ul>
<p>테스트에 대한 데이터베이스를 작성, 그들은 테이블을 압착하고, JWT 튜토리얼의 새로 만들기 상점 테스트, 다른 후 하나의 파일 :</p>
<pre data-lang="bash"><code>$ docker exec projects-db psql -U postgres -c "CREATE DATABASE projects_test"
$ TEST_DATABASE_URL=postgres://postgres:projects@localhost:5432/projects_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  10 passed (10)</code></pre>
<p><code>move()</code>의 상태 상태를 <code>load()</code> 읽기 상태의 체크로 바꾸고 "작업을 한 번 이동" 실패 : 10의 3은 시도한 실행에서 성공했습니다. PostgreSQL의 기본 정밀도로 <code>created_at</code>를 저장하고, 시효 시험은 다섯 가지 작업을 모두 볼 수 있습니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 이 API에 대한 특정: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>이벤트를 인스턴스간에 팬 합니다.</strong> <code>EventEmitter2</code>은 in-process: 두 개의 인스턴스와 함께, 한 개의 스트림에 저장 한 변경은 그 하나 만에 열 수 있습니다. 서비스 및 스트림 사이의 공유 채널을 넣어 PostgreSQL의 <code>LISTEN</code>/<code>NOTIFY</code> 또는 Redis pub/sub과 같은, 그리고 인스턴스 당 <code>Subject</code>를 유지.</li>
<li><strong>reconnect 후에 클라이언트가 재부하.</strong> 이벤트는 일단 전송, 스트림은 그 순간에 열려, 저장되지, 그래서 분 놓친 그 분에 대한 단선 된 클라이언트. <code>EventSource</code>은 스스로 재연결한다. 재연결에 클라이언트가 다시 작업 목록을 뚫습니다.</li>
<li><strong>스트림의 앞에 프록시를 확인합니다.</strong> Nest는 <code>X-Accel-Buffering: no</code>을 보내고 20 초마다 유지 보수적 인 코멘트를 보내지만 짧은 idle timeout을 가진 부하 잔액, 또는 응답을 버퍼 한 사람, 여전히 잘라 또는 스트림을 지연합니다. 모든 오픈 스트림은 개방 연결입니다. proxy의 크기와 오픈 브라우저 탭 당 하나에 대한 서버의 연결 제한.</li>
<li><code>NODE_ENV</code>을 <code>production</code>로 설정하면 JWT 튜토리얼의 체크리스트가 말한다. <code>LocksModule</code>는 등록한 자물쇠 상점 없이 시작을 거부합니다. 인증 모듈은 각 인스턴스에서 모든 작업을 실행하는 대신 새로 토큰 저장소가 없으므로 주의합니다.</li>
<li>CI에서 잠금 저장소의 계약 스위트를 실행합니다. <code>lockStoreContract()</code> <code>@nestjs/locks/testing</code>에서 저장 계약의 모든 규칙을 확인하고 <code>concurrent: true</code>에 포함 된 레이스, 당신이 실행하는 PostgreSQL 버전에 대해. <a href="#/reliability/locks#the-store-contract">↗ the store contract</a></li>
<li><strong>회원을 주의 깊게 제거하십시오.</strong> 할당된 외국 키는 회원이 할당된 작업을 가지고 있는 동안 회원을 삭제하는 것을 거부합니다. 제거로 같은 거래에서 그들을 할당하고, 회원의 개방 스트림을 닫습니다., 그들은 열릴 때.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 모든 경로의 대기 시간을보고, 평균 및 p95, 그래서 그것의 인덱스가 느린 <code>GET /projects/:projectId/tasks</code>로 표시되는 필터 조합. Cron은 작업으로 실행되며, 기간과 결과가 발생하며, 알림 작업이 보고될 때 작업 침묵 경고 화재가 발생합니다. 충돌된 스케줄러가 절대로 알려지지 않습니다. (cron job 실제로 ran을 알 수 있습니다.). <a href="#/application/task-scheduling#knowing-a-cron-job-actually-ran">↗ Knowing a cron job actually ran</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>아직 계정이 없는 사람들, 이<a href="#/application/mail">메일</a>: 메일, 단일 사용 토큰.</li>
<li>이<a href="#/application/mail">메일</a> 주소로 알림을 보내주세요: 메일 및 <a href="#/application/queues">큐</a>.</li>
<li>사용자가 열 내에서 작업을 재주문하거나 프로젝트 사이에 이동하십시오. 둘 다 <code>move()</code>과 같은 조건 업데이트입니다.</li>
<li>경로와 작업이 생산에 느리고, 요청시: <a href="#/observability/overview">Observability</a>.</li>
<li>동일한 기반에 전자 상거래 백엔드를 구축하십시오. 전자 상거래 백엔드는. <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend</a></li>
</ul>
`,
  en: `<p>Build a project-management API in Node.js with NestJS: projects, tasks and comments, per-record permissions, live updates over SSE, and due-date reminders.</p>
<p>The API serves a project-management tool for teams: projects with members, tasks with a status, an assignee and a due date, comments, live updates in the browser, and reminders before tasks are due. Most of it is CRUD. The parts that aren't are where several people work on the same records at once, so this tutorial spends its time there: permissions checked against each record, status changes that can't overwrite each other, a task list that pages correctly while it changes, and a stream that carries only a user's own projects.</p>
<p>By the end, the API will:</p>
<ul>
<li>Check every request against the record it touches, with <a href="#/security/authorization"><code>@nestjs/authorization</code></a> policies: project members read, the assignee or a project admin changes a task, and only its author edits a comment. Someone outside a project gets a 404 for everything in it.</li>
<li>Move tasks between <code>todo</code>, <code>in_progress</code> and <code>done</code> with conditional updates, so two people moving the same card at once can't both win.</li>
<li>List a project's tasks filtered by status, assignee and due date, with keyset pagination and an index for each way the list is read.</li>
<li>Push every change to the project's members over <a href="#/http/server-sent-events">Server-Sent Events</a>, fed by <a href="#/application/events"><code>@nestjs/event-emitter</code></a>.</li>
<li>Remind assignees of tasks due within a day, from a scheduled job that runs on one instance with <a href="#/reliability/locks"><code>@nestjs/locks</code></a>.</li>
<li>Prove the races, the stream and the reminders in tests against PostgreSQL.</li>
</ul>
<p>It starts from the API of <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a>, which signs users in with access and refresh tokens, validates requests with Zod, and keeps its data in PostgreSQL through Drizzle. This tutorial doesn't explain those parts again.</p>
<p>These are the endpoints, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/project-management-api#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>POST /projects</code>, <code>GET /projects</code>, <code>GET /projects/:projectId/members</code>, <code>POST /projects/:projectId/members</code></td>
<td><a href="#/tutorials/project-management-api#share-projects-with-their-members">Share projects with their members</a></td>
</tr>
<tr>
<td><code>POST /projects/:projectId/tasks</code>, <code>GET /projects/:projectId/tasks</code>, <code>GET /tasks/:id</code>, <code>PATCH /tasks/:id</code>, <code>POST /tasks/:id/status</code></td>
<td><a href="#/tutorials/project-management-api#add-tasks">Add tasks</a></td>
</tr>
<tr>
<td><code>GET /tasks/:taskId/comments</code>, <code>POST /tasks/:taskId/comments</code>, <code>PATCH /comments/:id</code></td>
<td><a href="#/tutorials/project-management-api#comment-on-tasks">Comment on tasks</a></td>
</tr>
<tr>
<td><code>GET /projects/:projectId/events</code></td>
<td><a href="#/tutorials/project-management-api#stream-changes-with-server-sent-events">Stream changes with server-sent events</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-project-management-api">nestjs/example-project-management-api</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <code>@nestjs/authorization</code>, <code>@nestjs/event-emitter</code>, <code>@nestjs/schedule</code> and <code>@nestjs/locks</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new projects-api --minimal
$ cd projects-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/authorization @nestjs/event-emitter @nestjs/schedule @nestjs/locks @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> and <code>vitest.config.e2e.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code> and <code>src/health/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out <code>src/notes/</code> and the JWT tutorial's <code>drizzle/</code> folder: this application's first migration comes from its own schema, in the next section. Rename the notes to the projects where they're named: the <code>realm</code> in <code>JwtAuth</code> and the title of the OpenAPI document in <code>main.ts</code>. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Finally, add the database's URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial, with a database of the application's own:</p>
<pre data-lang="bash"><code>$ docker run -d --name projects-db -e POSTGRES_PASSWORD=projects -e POSTGRES_DB=projects -p 5432:5432 postgres:17</code></pre>
<p>Its URL goes in <code>.env</code>, next to the signing secret:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:projects@localhost:5432/projects
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>Adding a member to a project goes by email, so <code>UsersRepository</code> gets a method that finds a user by their address:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
  async findByEmail(email: string): Promise&lt;User | null&gt; {
    const [user] = await this.db.select(columns).from(users).where(eq(users.email, normalize(email)));
    return user ?? null;
  }</code></pre>
<h2 id="design-the-schema">Design the schema</h2>
<p>The whole schema, in one file. The users and refresh tokens are the JWT tutorial's:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import {
  bigint,
  boolean,
  foreignKey,
  index,
  jsonb,
  pgSequence,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });
const ms = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date', precision: 3 });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const projectMembers = pgTable(
  'project_members',
  {
    projectId: uuid('project_id')
      .notNull()
      .references(() =&gt; projects.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    role: text('role', { enum: ['admin', 'member'] }).notNull(),
  },
  (table) =&gt; [
    primaryKey({ columns: [table.projectId, table.userId] }),
    // "My projects" looks memberships up by user.
    index('project_members_user_id_idx').on(table.userId),
  ],
);

export const tasks = pgTable(
  'tasks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() =&gt; projects.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    description: text('description').notNull(),
    status: text('status', { enum: ['todo', 'in_progress', 'done'] }).notNull().default('todo'),
    assigneeId: uuid('assignee_id'),
    dueAt: at('due_at'),
    remindedAt: at('reminded_at'),
    // To the millisecond, like a JavaScript Date, so a page cursor round-trips exactly.
    createdAt: ms('created_at').notNull().defaultNow(),
    updatedAt: ms('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // The assignee is a member of the task's project, whatever the application does.
    foreignKey({
      name: 'tasks_assignee_is_member_fk',
      columns: [table.projectId, table.assigneeId],
      foreignColumns: [projectMembers.projectId, projectMembers.userId],
    }),
    // One index per way the list is read: all tasks, by status, by assignee.
    index('tasks_project_id_created_at_idx').on(table.projectId, table.createdAt, table.id),
    index('tasks_project_id_status_created_at_idx').on(table.projectId, table.status, table.createdAt, table.id),
    index('tasks_project_id_assignee_id_created_at_idx').on(
      table.projectId,
      table.assigneeId,
      table.createdAt,
      table.id,
    ),
    // The reminder job's scan: open tasks that haven't been reminded yet.
    index('tasks_due_at_unreminded_idx')
      .on(table.dueAt)
      .where(sql\`\${table.remindedAt} is null and \${table.status} &lt;&gt; 'done'\`),
  ],
);

export const comments = pgTable(
  'comments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    taskId: uuid('task_id')
      .notNull()
      .references(() =&gt; tasks.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('comments_task_id_created_at_idx').on(table.taskId, table.createdAt)],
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

// What @nestjs/locks keeps, through DrizzleLockStore: one row per lock key.
export const locks = pgTable('locks', {
  key: text('key').primaryKey(),
  /** The holder's id; null once released. */
  owner: text('owner'),
  fencingToken: bigint('fencing_token', { mode: 'number' }).notNull(),
  /** On the database's clock: every instance agrees on it. */
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
});

/** Fencing tokens for every key: a sequence never goes back, so they only grow. */
export const locksFencingTokenSeq = pgSequence('locks_fencing_token_seq');

export type Project = typeof projects.$inferSelect;
export type Membership = typeof projectMembers.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Comment = typeof comments.$inferSelect;</code></pre>
<ul>
<li><strong>A membership is a row of <code>project_members</code></strong>, keyed by project and user, with the user's role in that project: <code>admin</code> or <code>member</code>. Roles belong to the membership, not to the user, so Ada can run one project and be a member of another.</li>
<li><strong>The assignee is a member, by a foreign key.</strong> <code>tasks_assignee_is_member_fk</code> points <code>(project_id, assignee_id)</code> at <code>project_members</code>, so PostgreSQL refuses a task assigned to someone outside its project, whatever the code does. When <code>assignee_id</code> is null, the key isn't checked, and the task is unassigned.</li>
<li><strong><code>created_at</code> of a task is stored to the millisecond.</strong> The list's page cursor carries it, and a JavaScript <code>Date</code> holds milliseconds while PostgreSQL's default is microseconds. A cursor that dropped the microseconds would skip the tasks created within the same millisecond; <a href="#/tutorials/project-management-api#page-through-the-list">Page through the list</a> explains it.</li>
<li><strong>Each way the task list is read has an index</strong>: all of a project's tasks, those with a status, and those of an assignee, each in the order the list pages through them. The reminder job has a partial index of its own, holding only the open tasks that haven't been reminded yet, so it stays small however many tasks are done.</li>
<li><strong><code>locks</code> and its sequence are for <code>@nestjs/locks</code></strong>, which keeps its leases in the application's database. They are the tables of <a href="#/reliability/locks#keep-locks-in-your-database">Keep locks in your database</a>.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=projects
$ npx drizzle-kit migrate</code></pre>
<h2 id="share-projects-with-their-members">Share projects with their members</h2>
<p>Register the modules this tutorial adds in the root module, with the feature modules of the sections that follow:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule } from '@nestjs/drizzle';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { LocksModule } from '@nestjs/locks';
import { createObserveModule } from '@nestjs/observe';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { ActivityModule } from './activity/activity.module.js';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { DrizzleLockStore } from './database/drizzle-lock.store.js';
import { HealthModule } from './health/health.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'projects-api',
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
          issuer: 'projects-api',
          audience: 'projects-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
    // \`task.*\` and \`comment.*\` listeners need wildcards.
    EventEmitterModule.forRoot({ wildcard: true }),
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    ThrottlerModule.forRoot([
      // Per IP address, on every route.
      { name: 'default', ttl: minutes(1), limit: 100 },
      // Per email and IP address, wherever the request body names an account.
      {
        name: 'account',
        ttl: minutes(15),
        limit: 5,
        skipIf: (context) =&gt; !accountEmail(context.switchToHttp().getRequest()),
        getTracker: (req) =&gt; \`\${accountEmail(req)}|\${normalizeIp(req.ip)}\`,
      },
    ]),
    UsersModule,
    AuthModule,
    ProjectsModule,
    TasksModule,
    ActivityModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    DrizzleLockStore,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>AuthorizationModule</code> comes right after <code>AuthenticationModule</code>. Both register a global guard, and authorization's needs the user that authentication sets. Its guard <strong>denies by default</strong>: a route runs only if it declares who may call it, with <code>@Can()</code>, <code>@Can.Anyone()</code>, or <code>@Public()</code>. The JWT tutorial's routes under <code>/auth</code> and <code>/health</code> are <code>@Public()</code> already.</li>
<li><code>EventEmitterModule</code> has wildcards on, for the stream's listeners. <code>ScheduleModule</code> and <code>LocksModule</code> run the reminder job, and <code>DrizzleLockStore</code> keeps the job's lease in PostgreSQL. They come up in their own sections below.</li>
</ul>
<p><code>GET /me</code> is for any signed-in user:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Can } from '@nestjs/authorization';
// ...

@Can.Anyone()
@Controller('me')
export class MeController {
  // ...
}</code></pre>
<h3 id="policies-on-memberships">Policies on memberships</h3>
<p>Who may do what in a project depends on the user's membership of it, so the project policy takes the membership as its record:</p>
<pre data-lang='typescript title="src/projects/project.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { Membership } from '../database/schema.js';
import type { User } from '../users/user.js';

/** \`membership\` is the user's membership of the project, or \`null\` if they have none. */
@Policy()
export class ProjectPolicy {
  // Members see the project, its tasks and their comments.
  view(user: User, membership: Membership | null) {
    return membership?.userId === user.id;
  }

  // Admins add members.
  manage(user: User, membership: Membership | null) {
    return membership?.userId === user.id &amp;&amp; membership.role === 'admin';
  }
}</code></pre>
<p>The abilities take <code>User</code>, not <code>User | null</code>: every route of this API requires a signed-in user. Services call them, after loading the membership, as the authorization chapter does with <a href="#/security/authorization#check-orders-record-by-record">orders record by record</a>. <code>MembershipsService</code> loads the user's membership and checks it, for every service that works inside a project:</p>
<pre data-lang='typescript title="src/projects/memberships.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { projectMembers, type Membership } from '../database/schema.js';
import type { User } from '../users/user.js';
import { ProjectPolicy } from './project.policy.js';

@Injectable()
export class MembershipsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly authorizationService: AuthorizationService,
  ) {}

  /** The user's membership of the project. A project they may not see is a 404, as if it didn't exist. */
  async access(user: User, projectId: string): Promise&lt;Membership | null&gt; {
    const [membership = null] = await this.db
      .select()
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, projectId), eq(projectMembers.userId, user.id)));
    await this.check(user, membership, 'Project not found');
    return membership;
  }

  /** Throws a 404 with \`message\` unless \`membership\` lets the user see its project. */
  async check(user: User, membership: Membership | null, message: string): Promise&lt;void&gt; {
    if (!(await this.authorizationService.can(ProjectPolicy, 'view', user, membership))) {
      throw new NotFoundException(message);
    }
  }
}</code></pre>
<p>A user who isn't a member of a project gets a 404 for it, the same answer as for a project that doesn't exist; a 403 would confirm that it exists. <code>can()</code> resolves to <code>false</code> on a denial instead of throwing, so the service throws the 404 itself. Members who aren't allowed something get a 403 from <code>authorize()</code>, which <a href="#/security/authorization#tell-guests-from-forbidden-users-and-expose-permissions">the authorization module turns into a <code>ForbiddenException</code></a>: they know the project is there, and signing in again won't help.</p>
<h3 id="projects-and-members">Projects and members</h3>
<p>A project has a name, and a member is added by email, as an admin or a member:</p>
<pre data-lang='typescript title="src/projects/projects.schemas"'><code>import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().trim().min(1).max(200),
});
export type CreateProjectDto = z.infer&lt;typeof createProjectSchema&gt;;

export const addMemberSchema = z.object({
  email: z.email(),
  role: z.enum(['admin', 'member']).default('member'),
});
export type AddMemberDto = z.infer&lt;typeof addMemberSchema&gt;;</code></pre>
<p>The service creates projects and lists their members, and checks the project's policy before adding a member:</p>
<pre data-lang='typescript title="src/projects/projects.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { projectMembers, projects, users } from '../database/schema.js';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';
import { MembershipsService } from './memberships.service.js';
import { ProjectPolicy } from './project.policy.js';
import type { AddMemberDto, CreateProjectDto } from './projects.schemas.js';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly memberships: MembershipsService,
    private readonly authorizationService: AuthorizationService,
    private readonly usersRepository: UsersRepository,
  ) {}

  /** Creates the project with its creator as its first admin, or neither. */
  create(user: User, dto: CreateProjectDto) {
    return this.db.transaction(async (tx) =&gt; {
      const [project] = await tx.insert(projects).values(dto).returning();
      await tx.insert(projectMembers).values({ projectId: project.id, userId: user.id, role: 'admin' });
      return { ...project, role: 'admin' as const };
    });
  }

  /** The projects the user is a member of, with their role in each. */
  findMine(user: User) {
    return this.db
      .select({ id: projects.id, name: projects.name, createdAt: projects.createdAt, role: projectMembers.role })
      .from(projectMembers)
      .innerJoin(projects, eq(projects.id, projectMembers.projectId))
      .where(eq(projectMembers.userId, user.id))
      .orderBy(asc(projects.name));
  }

  async members(user: User, projectId: string) {
    await this.memberships.access(user, projectId);
    return this.db
      .select({ userId: users.id, email: users.email, role: projectMembers.role })
      .from(projectMembers)
      .innerJoin(users, eq(users.id, projectMembers.userId))
      .where(eq(projectMembers.projectId, projectId))
      .orderBy(asc(users.email));
  }

  async addMember(user: User, projectId: string, { email, role }: AddMemberDto) {
    const membership = await this.memberships.access(user, projectId);
    await this.authorizationService.authorize(ProjectPolicy, 'manage', user, membership);
    const member = await this.usersRepository.findByEmail(email);
    if (!member) {
      throw new NotFoundException('No user with this email');
    }
    const [added] = await this.db
      .insert(projectMembers)
      .values({ projectId, userId: member.id, role })
      .onConflictDoNothing()
      .returning();
    if (!added) {
      throw new ConflictException('Already a member');
    }
    return { userId: member.id, email: member.email, role: added.role };
  }
}</code></pre>
<ul>
<li><strong>A project and its first admin are created in one transaction.</strong> A project without a member would be visible to nobody, and nobody could ever add one.</li>
<li><strong><code>addMember()</code> checks <code>manage</code> against the caller's own membership</strong>: it loads it with <code>access()</code>, which also answers 404 to non-members, then asks the policy whether that membership is an admin's.</li>
<li><strong>Adding someone twice is a 409</strong>, from <code>onConflictDoNothing()</code> on the membership's primary key: of two admins adding the same user at once, one adds them and the other learns they're already there. Changing a role isn't in this tutorial, because it brings a rule of its own: a project must always keep an admin.</li>
</ul>
<p>Every route checks permissions in the service, so the controller declares <code>@Can.Anyone()</code>. Without it, the authorization guard would deny them all:</p>
<pre data-lang='typescript title="src/projects/projects.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import type { User } from '../users/user.js';
import { addMemberSchema, createProjectSchema, type AddMemberDto, type CreateProjectDto } from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

const projectId = { schema: z.uuid() };

// Every route checks the caller's membership in the service.
@Can.Anyone()
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(@CurrentUser() user: User, @Body({ schema: createProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(user, dto);
  }

  @Get()
  findMine(@CurrentUser() user: User) {
    return this.projectsService.findMine(user);
  }

  @Get(':projectId/members')
  members(@CurrentUser() user: User, @Param('projectId', projectId) id: string) {
    return this.projectsService.members(user, id);
  }

  @Post(':projectId/members')
  addMember(
    @CurrentUser() user: User,
    @Param('projectId', projectId) id: string,
    @Body({ schema: addMemberSchema }) dto: AddMemberDto,
  ) {
    return this.projectsService.addMember(user, id, dto);
  }
}</code></pre>
<p>The projects module registers the controller, the services and the policy, and exports the memberships for the other modules:</p>
<pre data-lang='typescript title="src/projects/projects.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { MembershipsService } from './memberships.service.js';
import { ProjectPolicy } from './project.policy.js';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

@Module({
  imports: [UsersModule],
  controllers: [ProjectsController],
  providers: [ProjectsService, MembershipsService, ProjectPolicy],
  exports: [MembershipsService],
})
export class ProjectsModule {}</code></pre>
<p><code>ProjectsModule</code> exports <code>MembershipsService</code>, for the tasks, comments and the stream.</p>
<h2 id="add-tasks">Add tasks</h2>
<p>The request schemas:</p>
<pre data-lang='typescript title="src/tasks/tasks.schemas"'><code>import { z } from 'zod';

const title = z.string().trim().min(1).max(200);
const description = z.string().max(10_000);
const status = z.enum(['todo', 'in_progress', 'done']);
// An instant with its offset, such as 2026-12-01T17:00:00Z.
const instant = z.iso.datetime({ offset: true }).transform((value) =&gt; new Date(value));

export const createTaskSchema = z.object({
  title,
  description: description.default(''),
  assigneeId: z.uuid().optional(),
  dueAt: instant.optional(),
});
export type CreateTaskDto = z.infer&lt;typeof createTaskSchema&gt;;

// \`null\` unassigns a task or clears its due date. Strict: a \`status\` here is a 400, not ignored.
export const updateTaskSchema = z
  .strictObject({ title, description, assigneeId: z.uuid().nullable(), dueAt: instant.nullable() })
  .partial();
export type UpdateTaskDto = z.infer&lt;typeof updateTaskSchema&gt;;

export const commentSchema = z.object({
  body: z.string().trim().min(1).max(5_000),
});
export type CommentDto = z.infer&lt;typeof commentSchema&gt;;

// The client says which status it moves the task from: the status it showed the user.
export const moveTaskSchema = z
  .object({ from: status, to: status })
  .refine(({ from, to }) =&gt; from !== to, { message: 'from and to must differ', path: ['to'] });
export type MoveTaskDto = z.infer&lt;typeof moveTaskSchema&gt;;

export interface TaskCursor {
  createdAt: string;
  id: string;
}

const cursorSchema = z.tuple([z.iso.datetime(), z.uuid()]);

/** The position after the last task of a page, opaque to the client. */
export const encodeCursor = ({ createdAt, id }: { createdAt: Date; id: string }) =&gt;
  Buffer.from(JSON.stringify([createdAt.toISOString(), id])).toString('base64url');

const cursor = z.string().max(200).transform((value, ctx): TaskCursor =&gt; {
  let decoded: unknown;
  try {
    decoded = JSON.parse(Buffer.from(value, 'base64url').toString());
  } catch {}
  const parsed = cursorSchema.safeParse(decoded);
  if (!parsed.success) {
    ctx.addIssue({ code: 'custom', message: 'Invalid cursor' });
    return z.NEVER;
  }
  const [createdAt, id] = parsed.data;
  return { createdAt, id };
});

export const listTasksQuerySchema = z.object({
  status: status.optional(),
  assigneeId: z.uuid().optional(),
  dueBefore: instant.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  after: cursor.optional(),
});
export type ListTasksQuery = z.infer&lt;typeof listTasksQuerySchema&gt;;</code></pre>
<ul>
<li><strong><code>assigneeId</code> and <code>dueAt</code> take <code>null</code> in an update</strong>, which unassigns the task or clears its due date. The other fields aren't nullable: a <code>null</code> title is a 400.</li>
<li><strong>The update schema is strict.</strong> <code>z.strictObject()</code> refuses keys it doesn't know, so a <code>PATCH</code> with a <code>status</code> is a 400 that names the key, rather than a 200 that quietly ignored it. Status changes have their own endpoint.</li>
<li><strong>Instants carry their offset.</strong> <code>z.iso.datetime()</code> with the <code>offset</code> option accepts <code>2026-12-01T17:00:00+01:00</code> and <code>2026-12-01T16:00:00Z</code>, and refuses a date without a time, whose time zone would be a guess.</li>
<li><strong>The cursor is opaque to the client</strong>, a base64url string, and validated like any other input: one that doesn't decode to a timestamp and an id is a 400.</li>
</ul>
<h3 id="who-may-change-a-task">Who may change a task</h3>
<p>Any member adds tasks and comments. Changing a task is for its assignee and the project's admins, which depends on the task and on the user's membership of its project, so the ability takes both:</p>
<pre data-lang='typescript title="src/tasks/task.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { Membership, Task } from '../database/schema.js';
import type { User } from '../users/user.js';

@Policy()
export class TaskPolicy {
  // The assignee or a project admin changes a task. \`membership\` is the user's, in the task's project.
  update(user: User, task: Task, membership: Membership | null) {
    if (membership?.userId !== user.id || membership.projectId !== task.projectId) {
      return false;
    }
    return membership.role === 'admin' || task.assigneeId === user.id;
  }
}</code></pre>
<p>The service loads each task together with the user's membership of its project, in one query, and checks the policies against what it loaded:</p>
<pre data-lang='typescript title="src/tasks/tasks.service"'><code>import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { and, desc, eq, lt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DatabaseError } from 'pg';
import type { ProjectActivity } from '../activity/project-activity.js';
import { projectMembers, tasks, type Task } from '../database/schema.js';
import { MembershipsService } from '../projects/memberships.service.js';
import type { User } from '../users/user.js';
import { TaskPolicy } from './task.policy.js';
import {
  encodeCursor,
  type CreateTaskDto,
  type ListTasksQuery,
  type MoveTaskDto,
  type UpdateTaskDto,
} from './tasks.schemas.js';

@Injectable()
export class TasksService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly memberships: MembershipsService,
    private readonly authorizationService: AuthorizationService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** Any member adds a task to the project. */
  async create(user: User, projectId: string, dto: CreateTaskDto): Promise&lt;Task&gt; {
    await this.memberships.access(user, projectId);
    const [task] = await this.db
      .insert(tasks)
      .values({ ...dto, projectId })
      .returning()
      .catch(assigneeNotMember);
    this.emit({ type: 'task.created', projectId, data: task });
    return task;
  }

  /** A page of the project's tasks, newest first. */
  async list(user: User, projectId: string, { status, assigneeId, dueBefore, limit, after }: ListTasksQuery) {
    await this.memberships.access(user, projectId);
    const rows = await this.db
      .select()
      .from(tasks)
      .where(
        and(
          eq(tasks.projectId, projectId),
          status ? eq(tasks.status, status) : undefined,
          assigneeId ? eq(tasks.assigneeId, assigneeId) : undefined,
          dueBefore ? lt(tasks.dueAt, dueBefore) : undefined,
          // Keyset pagination: the tasks after the cursor's, in the index's order.
          after
            ? sql\`(\${tasks.createdAt}, \${tasks.id}) &lt; (\${after.createdAt}::timestamptz, \${after.id}::uuid)\`
            : undefined,
        ),
      )
      .orderBy(desc(tasks.createdAt), desc(tasks.id))
      .limit(limit + 1);
    const items = rows.slice(0, limit);
    return { items, nextCursor: rows.length &gt; limit ? encodeCursor(items[items.length - 1]) : null };
  }

  async findOne(user: User, id: string): Promise&lt;Task&gt; {
    return (await this.load(user, id)).task;
  }

  /** The assignee or an admin changes the task's fields. */
  async update(user: User, id: string, dto: UpdateTaskDto): Promise&lt;Task&gt; {
    const { task, membership } = await this.load(user, id);
    await this.authorizationService.authorize(TaskPolicy, 'update', user, task, membership);
    const [updated] = await this.db
      .update(tasks)
      // A new due date gets a new reminder.
      .set({ ...dto, remindedAt: dto.dueAt === undefined ? undefined : null, updatedAt: new Date() })
      .where(eq(tasks.id, id))
      .returning()
      .catch(assigneeNotMember);
    if (!updated) {
      throw new NotFoundException('Task not found');
    }
    this.emit({ type: 'task.updated', projectId: updated.projectId, data: updated });
    return updated;
  }

  /** Moves the task from the status the client saw to another, or answers 409 if it has moved since. */
  async move(user: User, id: string, { from, to }: MoveTaskDto): Promise&lt;Task&gt; {
    const { task, membership } = await this.load(user, id);
    await this.authorizationService.authorize(TaskPolicy, 'update', user, task, membership);
    // Conditional: of two moves from the same status, one wins.
    const [moved] = await this.db
      .update(tasks)
      .set({ status: to, updatedAt: new Date() })
      .where(and(eq(tasks.id, id), eq(tasks.status, from)))
      .returning();
    if (!moved) {
      throw new ConflictException(\`Task is no longer \${from}\`);
    }
    this.emit({ type: 'task.updated', projectId: moved.projectId, data: moved });
    return moved;
  }

  /** The task with the user's membership of its project, in one query. */
  async load(user: User, id: string) {
    const [row] = await this.db
      .select({ task: tasks, membership: projectMembers })
      .from(tasks)
      .leftJoin(projectMembers, and(eq(projectMembers.projectId, tasks.projectId), eq(projectMembers.userId, user.id)))
      .where(eq(tasks.id, id));
    if (!row) {
      throw new NotFoundException('Task not found');
    }
    // A task in a project the user isn't in is as missing as one that doesn't exist.
    await this.memberships.check(user, row.membership, 'Task not found');
    return row;
  }

  private emit(activity: ProjectActivity) {
    this.eventEmitter.emit(activity.type, activity);
  }
}

/** The assignee foreign key's violation as a 400, rather than a 500. */
function assigneeNotMember(error: unknown): never {
  const cause = error instanceof Error ? error.cause : undefined;
  if (cause instanceof DatabaseError &amp;&amp; cause.constraint === 'tasks_assignee_is_member_fk') {
    throw new BadRequestException('The assignee is not a member of this project');
  }
  throw error;
}</code></pre>
<ul>
<li><strong><code>load()</code> is one query</strong>: the task, left-joined with the caller's row of <code>project_members</code>. A missing task and a task in someone else's project are the same 404.</li>
<li><strong>The emitter is called after the write has returned</strong>, so nothing announces a change the database refused. The stream that listens comes in <a href="#/tutorials/project-management-api#stream-changes-with-server-sent-events">its own section</a>.</li>
<li><strong>An assignee outside the project is a 400.</strong> The foreign key refuses the write, and <code>assigneeNotMember()</code> turns that one constraint's violation into a <code>BadRequestException</code>. Drizzle wraps the driver's error, so the constraint's name is on its <code>cause</code>. Any other database error still reaches the client as a 500, as it should.</li>
<li><strong>A new due date clears <code>reminded_at</code></strong>, so the assignee is reminded of the new date too.</li>
</ul>
<h3 id="move-a-task-without-losing-a-change">Move a task without losing a change</h3>
<p>Two people look at the same board. Bob drags a task from <code>todo</code> to <code>in_progress</code> and, at the same moment, Ada drags it from <code>todo</code> to <code>done</code>. With an <code>UPDATE</code> that only sets the status, both requests succeed, the last one wins, and one of them is looking at a board that is wrong without knowing it.</p>
<p>So the client says which status it moves the task <strong>from</strong>: the one it showed the user. <code>move()</code> makes that the condition of its <code>UPDATE</code>, and when the task has left that status in the meantime, the statement changes nothing and the client gets a 409, which tells it to reload the task and let the user decide again. The status is checked in the statement that writes, not in the policy's earlier read: PostgreSQL locks the row for the update, so of ten moves from <code>todo</code> at once, exactly one finds the task still in <code>todo</code>. The <a href="#/tutorials/project-management-api#test-it">test</a> at the end runs those ten.</p>
<h3 id="page-through-the-list">Page through the list</h3>
<p><code>list()</code> reads a page of a project's tasks, newest first, with any of the filters. It pages with a <strong>cursor</strong> rather than an offset. With <code>offset=20</code>, a task created while the user reads the first page shifts every task down by one, so the second page repeats one; and PostgreSQL has to read and discard every row before the offset, so deep pages get slower. A cursor names the last task of the page instead, by its <code>created_at</code> and its id, and the next page is the tasks that sort after it:</p>
<pre data-lang="sql"><code>(created_at, id) &lt; ($1, $2)  -- ORDER BY created_at DESC, id DESC</code></pre>
<p>The id is in the cursor because <code>created_at</code> alone isn't unique: tasks inserted by one statement share it. And the cursor's <code>created_at</code> must be exactly the stored one, which is why the column is stored to the millisecond. With PostgreSQL's default precision, a task created at <code>21:54:53.387412</code> would get a cursor of <code>21:54:53.387</code>, and the tasks of that millisecond that sort after it would never appear on a page.</p>
<p>The query's <code>WHERE</code> and <code>ORDER BY</code> match an index, so PostgreSQL reads one page of index entries however deep the page is, with the cursor in the index condition. With 100,000 tasks in 50 projects, <code>EXPLAIN</code> shows each list reading its own index, backward: <code>tasks_project_id_status_created_at_idx</code> for a board's <code>todo</code> column, <code>tasks_project_id_assignee_id_created_at_idx</code> for an assignee's tasks, and <code>tasks_project_id_created_at_idx</code> for a later page of the whole list. The reminder job's scan uses <code>tasks_due_at_unreminded_idx</code>.</p>
<p><code>dueBefore</code> filters the rows each index returns, rather than having an index of its own: it narrows a list, but a list sorted by due date would need a cursor on a column that can be null. A list that pages by due date is the same technique with <code>(due_at, id)</code>, and an index to match.</p>
<pre data-lang='typescript title="src/tasks/tasks.controller"'><code>import { Body, Controller, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import type { User } from '../users/user.js';
import {
  createTaskSchema,
  listTasksQuerySchema,
  moveTaskSchema,
  updateTaskSchema,
  type CreateTaskDto,
  type ListTasksQuery,
  type MoveTaskDto,
  type UpdateTaskDto,
} from './tasks.schemas.js';
import { TasksService } from './tasks.service.js';

const uuid = { schema: z.uuid() };

// Every route checks the caller's permissions in the service, against the task.
@Can.Anyone()
@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('projects/:projectId/tasks')
  create(
    @CurrentUser() user: User,
    @Param('projectId', uuid) projectId: string,
    @Body({ schema: createTaskSchema }) dto: CreateTaskDto,
  ) {
    return this.tasksService.create(user, projectId, dto);
  }

  @Get('projects/:projectId/tasks')
  list(
    @CurrentUser() user: User,
    @Param('projectId', uuid) projectId: string,
    @Query({ schema: listTasksQuerySchema }) query: ListTasksQuery,
  ) {
    return this.tasksService.list(user, projectId, query);
  }

  @Get('tasks/:id')
  findOne(@CurrentUser() user: User, @Param('id', uuid) id: string) {
    return this.tasksService.findOne(user, id);
  }

  @Patch('tasks/:id')
  update(@CurrentUser() user: User, @Param('id', uuid) id: string, @Body({ schema: updateTaskSchema }) dto: UpdateTaskDto) {
    return this.tasksService.update(user, id, dto);
  }

  @Post('tasks/:id/status')
  @HttpCode(200)
  move(@CurrentUser() user: User, @Param('id', uuid) id: string, @Body({ schema: moveTaskSchema }) dto: MoveTaskDto) {
    return this.tasksService.move(user, id, dto);
  }
}</code></pre>
<p><code>POST /tasks/:id/status</code> changes an existing task, so it answers 200 rather than 201.</p>
<h2 id="comment-on-tasks">Comment on tasks</h2>
<p>Only its author edits a comment. The record is enough for that, so the ability takes just the comment:</p>
<pre data-lang='typescript title="src/tasks/comment.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { Comment } from '../database/schema.js';
import type { User } from '../users/user.js';

@Policy()
export class CommentPolicy {
  // Only its author edits a comment: an admin can't edit someone else's either.
  edit(user: User, comment: Comment) {
    return comment.authorId === user.id;
  }
}</code></pre>
<p>Its body schema, <code>commentSchema</code>, is in <code>tasks.schemas.ts</code> above. The service:</p>
<pre data-lang='typescript title="src/tasks/comments.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorizationService } from '@nestjs/authorization';
import { InjectDrizzle } from '@nestjs/drizzle';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { and, asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { ProjectActivity } from '../activity/project-activity.js';
import { comments, projectMembers, tasks, type Comment } from '../database/schema.js';
import { MembershipsService } from '../projects/memberships.service.js';
import type { User } from '../users/user.js';
import { CommentPolicy } from './comment.policy.js';
import type { CommentDto } from './tasks.schemas.js';
import { TasksService } from './tasks.service.js';

@Injectable()
export class CommentsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly tasksService: TasksService,
    private readonly memberships: MembershipsService,
    private readonly authorizationService: AuthorizationService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** The task's comments, oldest first, for members of its project. */
  async list(user: User, taskId: string): Promise&lt;Comment[]&gt; {
    await this.tasksService.load(user, taskId);
    return this.db.select().from(comments).where(eq(comments.taskId, taskId)).orderBy(asc(comments.createdAt)).limit(200);
  }

  /** Any member comments on a task. */
  async create(user: User, taskId: string, { body }: CommentDto): Promise&lt;Comment&gt; {
    const { task } = await this.tasksService.load(user, taskId);
    const [comment] = await this.db.insert(comments).values({ taskId, authorId: user.id, body }).returning();
    this.emit({ type: 'comment.created', projectId: task.projectId, data: comment });
    return comment;
  }

  /** Only the author edits a comment. */
  async update(user: User, id: string, { body }: CommentDto): Promise&lt;Comment&gt; {
    const [row] = await this.db
      .select({ comment: comments, projectId: tasks.projectId, membership: projectMembers })
      .from(comments)
      .innerJoin(tasks, eq(tasks.id, comments.taskId))
      .leftJoin(projectMembers, and(eq(projectMembers.projectId, tasks.projectId), eq(projectMembers.userId, user.id)))
      .where(eq(comments.id, id));
    if (!row) {
      throw new NotFoundException('Comment not found');
    }
    await this.memberships.check(user, row.membership, 'Comment not found');
    await this.authorizationService.authorize(CommentPolicy, 'edit', user, row.comment);
    const [updated] = await this.db
      .update(comments)
      .set({ body, updatedAt: new Date() })
      .where(and(eq(comments.id, id), eq(comments.authorId, user.id)))
      .returning();
    if (!updated) {
      throw new NotFoundException('Comment not found');
    }
    this.emit({ type: 'comment.updated', projectId: row.projectId, data: updated });
    return updated;
  }

  private emit(activity: ProjectActivity) {
    this.eventEmitter.emit(activity.type, activity);
  }
}</code></pre>
<p>The order of the checks in <code>update()</code> decides the status code: someone outside the project gets a 404, as for every record of a project, and a member who isn't the author gets a 403. The author is in the <code>UPDATE</code>'s <code>WHERE</code> clause too, so the statement can't change someone else's comment whatever happened before it.</p>
<pre data-lang='typescript title="src/tasks/comments.controller"'><code>import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import type { User } from '../users/user.js';
import { commentSchema, type CommentDto } from './tasks.schemas.js';
import { CommentsService } from './comments.service.js';

const uuid = { schema: z.uuid() };

@Can.Anyone()
@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get('tasks/:taskId/comments')
  list(@CurrentUser() user: User, @Param('taskId', uuid) taskId: string) {
    return this.commentsService.list(user, taskId);
  }

  @Post('tasks/:taskId/comments')
  create(@CurrentUser() user: User, @Param('taskId', uuid) taskId: string, @Body({ schema: commentSchema }) dto: CommentDto) {
    return this.commentsService.create(user, taskId, dto);
  }

  @Patch('comments/:id')
  update(@CurrentUser() user: User, @Param('id', uuid) id: string, @Body({ schema: commentSchema }) dto: CommentDto) {
    return this.commentsService.update(user, id, dto);
  }
}</code></pre>
<p><code>TasksModule</code> registers the tasks, the comments, their policies, and the reminder job of a later section:</p>
<pre data-lang='typescript title="src/tasks/tasks.module"'><code>import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module.js';
import { CommentPolicy } from './comment.policy.js';
import { CommentsController } from './comments.controller.js';
import { CommentsService } from './comments.service.js';
import { RemindersJob } from './reminders.job.js';
import { TaskPolicy } from './task.policy.js';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

@Module({
  imports: [ProjectsModule],
  controllers: [TasksController, CommentsController],
  providers: [TasksService, CommentsService, TaskPolicy, CommentPolicy, RemindersJob],
})
export class TasksModule {}</code></pre>
<h2 id="stream-changes-with-server-sent-events">Stream changes with server-sent events</h2>
<p>A board that doesn't update itself shows changes only on a reload. <a href="#/http/server-sent-events">Server-Sent Events</a> push them: the browser keeps one HTTP response open, and the server writes an event to it for every change. The services already emit an event for each change through <code>EventEmitter2</code>; the stream listens to them.</p>
<p>An event says what changed, in which project, and carries the record as the database returned it:</p>
<pre data-lang='typescript title="src/activity/project-activity.ts"'><code>import type { Comment, Task } from '../database/schema.js';

/** Something that changed in a project, emitted after the change was written. */
export type ProjectActivity =
  | { type: 'task.created' | 'task.updated'; projectId: string; data: Task }
  | { type: 'comment.created' | 'comment.updated'; projectId: string; data: Comment };</code></pre>
<p>The activity service listens for those events, and gives each project's stream only its own:</p>
<pre data-lang='typescript title="src/activity/activity.service"'><code>import { Injectable, type MessageEvent } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { filter, interval, map, merge, of, Subject, type Observable } from 'rxjs';
import type { ProjectActivity } from './project-activity.js';

@Injectable()
export class ActivityService {
  // One listener for the whole application; each stream filters it.
  private readonly activity$ = new Subject&lt;ProjectActivity&gt;();

  @OnEvent('task.*')
  onTask(activity: ProjectActivity) {
    this.activity$.next(activity);
  }

  @OnEvent('comment.*')
  onComment(activity: ProjectActivity) {
    this.activity$.next(activity);
  }

  /** The project's activity as server-sent events. */
  stream(projectId: string): Observable&lt;MessageEvent&gt; {
    return merge(
      // Tells the client the stream is open: changes from here on reach it.
      of({ comment: 'connected' }),
      this.activity$.pipe(
        filter((activity) =&gt; activity.projectId === projectId),
        map(({ type, data }) =&gt; ({ type, data })),
      ),
      // Proxies close connections that stay silent; a comment every 20 seconds keeps it open.
      interval(20_000).pipe(map(() =&gt; ({ comment: 'keep-alive' }))),
    );
  }
}</code></pre>
<ul>
<li><strong>There's one listener for the whole application.</strong> <code>@OnEvent()</code> registers <code>onTask()</code> and <code>onComment()</code> once, at startup, and they push every event into a <code>Subject</code>; each open stream subscribes to it and keeps its own project's events. Adding a listener to the emitter for each connection instead would pass <code>maxListeners</code>, ten by default, with the eleventh browser tab, and EventEmitter2 would warn about a memory leak.</li>
<li><strong><code>type</code> becomes the event's name</strong>, so a browser listens with <code>addEventListener('task.updated', ...)</code>, and <code>data</code> is sent as JSON (see <a href="#/http/server-sent-events#usage">Usage</a>).</li>
<li><strong>The first message is a comment, <code>: connected</code>.</strong> It tells the client, and the test at the end, that the stream is subscribed: changes from that moment on reach it. Comments are ignored by <code>EventSource</code>.</li>
<li><strong>A comment every 20 seconds keeps the connection open</strong> through proxies that close a silent response. When the client goes away, Nest unsubscribes from the <code>Observable</code>, which stops the interval and the subscription to the <code>Subject</code> (<a href="#/http/server-sent-events#client-disconnection">Client disconnection</a>).</li>
</ul>
<p>The stream is for members of the project only. The obvious place for that check is the handler, as in the other controllers, but an <code>@Sse()</code> route sends its headers as soon as the handler is called: when an async handler then throws a <code>NotFoundException</code>, the client gets a <code>200</code> and a stream whose only event is <code>event: error</code> with <code>data: Project not found</code>. A guard runs before that, so its exception is a real 404:</p>
<pre data-lang='typescript title="src/activity/project-member.guard"'><code>import { Injectable, NotFoundException, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { z } from 'zod';
import { MembershipsService } from '../projects/memberships.service.js';
import type { User } from '../users/user.js';

/**
 * Checks that the user is a member of the route's project before the handler runs.
 * An \`@Sse()\` route sends its headers before an async handler settles, so a 404
 * thrown there would reach the client as an \`error\` event on a 200 stream.
 */
@Injectable()
export class ProjectMemberGuard implements CanActivate {
  constructor(private readonly memberships: MembershipsService) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    const { user, params } = context.switchToHttp().getRequest&lt;{ user: User; params: { projectId: string } }&gt;();
    // Guards run before pipes, so the id isn't validated yet.
    if (!z.uuid().safeParse(params.projectId).success) {
      throw new NotFoundException('Project not found');
    }
    await this.memberships.access(user, params.projectId);
    return true;
  }
}</code></pre>
<p>The controller puts that guard in front of the stream:</p>
<pre data-lang='typescript title="src/activity/activity.controller"'><code>import { Controller, Param, Sse, UseGuards, type MessageEvent } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import type { Observable } from 'rxjs';
import { ActivityService } from './activity.service.js';
import { ProjectMemberGuard } from './project-member.guard.js';

@Can.Anyone()
@UseGuards(ProjectMemberGuard)
@Controller('projects/:projectId/events')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  // Only members get here: ProjectMemberGuard checked the project before the stream started.
  @Sse()
  stream(@Param('projectId') projectId: string): Observable&lt;MessageEvent&gt; {
    return this.activityService.stream(projectId);
  }
}</code></pre>
<p>The activity module registers the controller and the service, and imports the projects module for the guard's membership check:</p>
<pre data-lang='typescript title="src/activity/activity.module"'><code>import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module.js';
import { ActivityController } from './activity.controller.js';
import { ActivityService } from './activity.service.js';

@Module({
  imports: [ProjectsModule],
  controllers: [ActivityController],
  providers: [ActivityService],
})
export class ActivityModule {}</code></pre>
<p><code>ProjectMemberGuard</code> runs after the global guards, so the user is signed in by then, and it reuses <code>MembershipsService.access()</code>, so the stream and the rest of the API answer non-members alike. The handler itself only returns the <code>Observable</code>.</p>
<blockquote>
<p><strong>Hint</strong> The browser's <code>EventSource</code> can't send an <code>Authorization</code> header, and this API takes its access tokens from that header. In the browser, read the stream with <code>fetch()</code>, which sends the header and returns the body as a stream, as the test at the end does, or with a library that wraps it.</p>
</blockquote>
<h2 id="remind-assignees-before-tasks-are-due">Remind assignees before tasks are due</h2>
<p>Once a minute, a job reminds the assignee of every open task due within a day. <a href="#/application/task-scheduling"><code>@nestjs/schedule</code></a> runs it, and with more than one instance of the API, it runs on every instance: <a href="#/application/task-scheduling#running-on-several-instances"><code>@OnOneInstance()</code></a> from <code>@nestjs/locks</code> keeps it on one. The instances agree on which one through a lock store they share, and the package defines the store's contract and leaves the store to the application. Take <code>DrizzleLockStore</code> from <a href="#/reliability/locks#keep-locks-in-your-database">Keep locks in your database</a>, the Drizzle version, and save it as <code>src/database/drizzle-lock.store.ts</code>. It works on the <code>locks</code> table and sequence of the schema above. Make one change: the chapter's application has a <code>Database</code> type of its own, from <code>./drizzle.js</code>, so import <code>NodePgDatabase</code> from <code>drizzle-orm/node-postgres</code> in its place, and type the constructor's <code>db</code> parameter with it.</p>
<p>Each of the store's methods is one conditional statement, so of any number of instances racing for a lock, exactly one gets it; the chapter explains each. The store registers itself from its constructor, and <code>AppModule</code> lists it as a provider. At startup, the locks module logs the store it uses:</p>
<pre data-lang="bash"><code>LOG [LocksModule] LocksStorage: DrizzleLockStore</code></pre>
<p>The job:</p>
<pre data-lang='typescript title="src/tasks/reminders.job"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { OnOneInstance } from '@nestjs/locks';
import { Cron, CronExpression } from '@nestjs/schedule';
import { and, eq, isNull, lte, ne, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { tasks, users } from '../database/schema.js';

@Injectable()
export class RemindersJob {
  private readonly logger = new Logger(RemindersJob.name);

  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Reminds assignees of open tasks due within a day, once per task. Returns how many it sent. */
  @Cron(CronExpression.EVERY_MINUTE, { name: 'task-reminders' })
  @OnOneInstance({ key: 'tasks:due-reminders' })
  async sendReminders(): Promise&lt;number&gt; {
    // Claims the tasks in the statement that finds them: of two runs at once, each task goes to one.
    const due = await this.db
      .update(tasks)
      .set({ remindedAt: new Date() })
      .from(users)
      .where(
        and(
          eq(users.id, tasks.assigneeId),
          isNull(tasks.remindedAt),
          ne(tasks.status, 'done'),
          lte(tasks.dueAt, sql\`now() + interval '1 day'\`),
        ),
      )
      .returning({ id: tasks.id, title: tasks.title, dueAt: tasks.dueAt, email: users.email });
    for (const task of due) {
      // Send the email here, for example with @nestjs/mail.
      this.logger.log(\`Reminder to \${task.email}: "\${task.title}" is due \${task.dueAt?.toISOString()}\`);
    }
    return due.length;
  }
}</code></pre>
<ul>
<li><strong>The job claims the tasks in the statement that finds them.</strong> <code>UPDATE ... SET reminded_at = now() WHERE reminded_at IS NULL ... RETURNING</code> both selects the due tasks and marks them, so of two runs that overlap, each task is returned to one of them. A <code>SELECT</code> followed by an <code>UPDATE</code> would hand the same tasks to both, and the test at the end shows it: three overlapping runs of that version sent three reminders for one task.</li>
<li><strong><code>@OnOneInstance()</code> keeps the scan on one instance.</strong> The first instance whose scheduler fires the job takes its lease, and the others skip their ticks. When that instance stops, another one takes the job over at its next tick (see <a href="#/reliability/locks#run-each-job-on-one-instance">Run each job on one instance</a>). The claim makes duplicates impossible on its own; the lease saves the other instances the work, and keeps the job's runs, and its logs, in one place.</li>
<li><strong>A reminder is claimed before it's sent.</strong> If sending fails, that reminder is lost rather than sent twice. For email, send it with <a href="#/application/mail"><code>@nestjs/mail</code></a>, from a <a href="#/application/queues">queue</a> that retries.</li>
<li><strong>Missed ticks catch up by themselves.</strong> The job takes everything that is due, not "the last minute's" tasks, so a tick that didn't run is covered by the next one.</li>
</ul>
<p>The <a href="#/tutorials/project-management-api#try-it">last step of Try it</a> shows a reminder going out.</p>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>Sign up Ada, Bob and Eve, as in the JWT tutorial, and keep their access tokens in variables (tokens and long bodies are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ EVE="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Ada creates a project, and is its admin. Eve, who isn't in it, gets a 404 for it. Ada adds Bob, who can see the members but can't add anyone himself:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/projects -H "$ADA" --json '{"name":"Website relaunch"}'
{"id":"b1dddeba-0a00-4997-9ed4-eec8e255e2fa","name":"Website relaunch","createdAt":"2026-11-19T22:15:10.624Z","role":"admin"}
$ PROJECT=b1dddeba-0a00-4997-9ed4-eec8e255e2fa
$ curl -i localhost:3000/projects/$PROJECT/tasks -H "$EVE"
HTTP/1.1 404 Not Found
{"message":"Project not found","error":"Not Found","statusCode":404}
$ curl localhost:3000/projects/$PROJECT/members -H "$ADA" --json '{"email":"bob@example.com"}'
{"userId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","email":"bob@example.com","role":"member"}
$ curl -i localhost:3000/projects/$PROJECT/members -H "$BOB" --json '{"email":"eve@example.com"}'
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}
$ curl localhost:3000/projects/$PROJECT/members -H "$BOB"
[{"userId":"8290d579-c516-4f78-9688-7bae25ba082c","email":"ada@example.com","role":"admin"},{"userId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","email":"bob@example.com","role":"member"}]</code></pre>
<p>A task can't be assigned to Eve, who isn't a member. Ada assigns it to Bob instead, and Bob adds one of his own:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/projects/$PROJECT/tasks -H "$ADA" --json '{"title":"Write the launch post","assigneeId":"8e73d73c-58e6-419a-a717-c77d845a6b9c"}'
{"message":"The assignee is not a member of this project","error":"Bad Request","statusCode":400}
$ curl localhost:3000/projects/$PROJECT/tasks -H "$ADA" --json '{"title":"Write the launch post","assigneeId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","dueAt":"2026-12-01T17:00:00+01:00"}'
{"id":"b9690f26-f034-4985-b635-2bd112d5b132","projectId":"b1dddeba-...","title":"Write the launch post","description":"","status":"todo","assigneeId":"c1ffc2db-...","dueAt":"2026-12-01T16:00:00.000Z","remindedAt":null,"createdAt":"2026-11-19T22:15:10.951Z","updatedAt":"2026-11-19T22:15:10.951Z"}
$ curl localhost:3000/projects/$PROJECT/tasks -H "$BOB" --json '{"title":"Fix the footer links"}'
{"id":"a77318f3-3f27-4bb0-bc4b-fe8c0c12057b",...,"title":"Fix the footer links","description":"","status":"todo","assigneeId":null,...}</code></pre>
<p>Bob created the second task, but nobody is assigned to it and Bob isn't an admin, so he can't change it. And the status isn't a field of the update:</p>
<pre data-lang="bash"><code>$ curl -i -X PATCH localhost:3000/tasks/a77318f3-3f27-4bb0-bc4b-fe8c0c12057b -H "$BOB" --json '{"title":"Fix footer links"}'
HTTP/1.1 403 Forbidden
{"message":"Forbidden","statusCode":403}
$ curl -X PATCH localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132 -H "$BOB" --json '{"status":"done"}'
{"message":["Unrecognized key: \\"status\\""],"error":"Bad Request","statusCode":400}</code></pre>
<p>Bob starts his task. Ada, whose board still showed it in <code>todo</code>, tries to close it from there, and is told to look again:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/status -H "$BOB" --json '{"from":"todo","to":"in_progress"}'
{"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"status":"in_progress",...,"updatedAt":"2026-11-19T22:15:11.149Z"}
$ curl -X POST localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/status -H "$ADA" --json '{"from":"todo","to":"done"}'
{"message":"Task is no longer todo","error":"Conflict","statusCode":409}</code></pre>
<p>The list, filtered, then a page at a time:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/projects/$PROJECT/tasks?status=in_progress&amp;assigneeId=c1ffc2db-5cf3-4835-b05a-1e0daf80903b" -H "$ADA"
{"items":[{"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"title":"Write the launch post",...,"status":"in_progress",...}],"nextCursor":null}
$ curl "localhost:3000/projects/$PROJECT/tasks?limit=1" -H "$ADA"
{"items":[{"id":"a77318f3-3f27-4bb0-bc4b-fe8c0c12057b",...,"title":"Fix the footer links",...}],"nextCursor":"WyIyMDI2LTExLTE5VDIyOjE1OjExLjAzOVoiLCJhNzczMThmMy0zZjI3LTRiYjAtYmM0Yi1mZThjMGMxMjA1N2IiXQ"}
$ curl "localhost:3000/projects/$PROJECT/tasks?limit=1&amp;after=WyIyMDI2LTExLTE5VDIyOjE1OjExLjAzOVoiLCJhNzczMThmMy0zZjI3LTRiYjAtYmM0Yi1mZThjMGMxMjA1N2IiXQ" -H "$ADA"
{"items":[{"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"title":"Write the launch post",...}],"nextCursor":null}
$ curl "localhost:3000/projects/$PROJECT/tasks?dueBefore=2026-12-24&amp;after=abc" -H "$ADA"
{"message":["dueBefore: Invalid ISO datetime","after: Invalid cursor"],"error":"Bad Request","statusCode":400}</code></pre>
<p>Bob comments. Ada is an admin, and still can't edit his comment:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/comments -H "$BOB" --json '{"body":"First draft is in the doc."}'
{"id":"022d3d18-54e4-41ec-936e-8ab377731af8","taskId":"b9690f26-...","authorId":"c1ffc2db-...","body":"First draft is in the doc.","createdAt":"2026-11-19T22:15:11.352Z","updatedAt":"2026-11-19T22:15:11.352Z"}
$ curl -X PATCH localhost:3000/comments/022d3d18-54e4-41ec-936e-8ab377731af8 -H "$ADA" --json '{"body":"Rewritten"}'
{"message":"Forbidden","statusCode":403}</code></pre>
<p>The stream answers Eve with a plain 404, and a request without a token with a 401, before any stream starts. Ada opens it (<code>-N</code> turns off curl's buffering), and in another terminal Bob closes his task and comments on it:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/projects/$PROJECT/events -H "$EVE"
HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
{"message":"Project not found","error":"Not Found","statusCode":404}
$ curl -N localhost:3000/projects/$PROJECT/events -H "$ADA"
: connected

event: task.updated
id: 1
data: {"id":"b9690f26-f034-4985-b635-2bd112d5b132",...,"status":"done",...,"updatedAt":"2026-11-19T22:15:12.507Z"}

event: comment.created
id: 2
data: {"id":"8970ada9-2ce4-4a7f-9144-e12069fbd9a0","taskId":"b9690f26-...","authorId":"c1ffc2db-...","body":"Published.",...}</code></pre>
<p>Any member reads a task's comments, oldest first, and Eve gets a 404 for them:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/comments -H "$BOB"
[{"id":"022d3d18-54e4-41ec-936e-8ab377731af8",...,"body":"First draft is in the doc.",...},{"id":"8970ada9-2ce4-4a7f-9144-e12069fbd9a0",...,"body":"Published.",...}]
$ curl -i localhost:3000/tasks/b9690f26-f034-4985-b635-2bd112d5b132/comments -H "$EVE"
HTTP/1.1 404 Not Found
{"message":"Task not found","error":"Not Found","statusCode":404}</code></pre>
<p>Last, a task due within a day. At the first tick after startup, the instance takes the job's lease, and at the first tick after the task exists, the job reminds Bob, once:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/projects/$PROJECT/tasks -H "$ADA" --json '{"title":"Send the newsletter","assigneeId":"c1ffc2db-5cf3-4835-b05a-1e0daf80903b","dueAt":"2026-11-20T01:00:00Z"}'
{"id":"e0b29e6d-cc14-4251-a64e-61fbe530e072",...,"title":"Send the newsletter",...,"dueAt":"2026-11-20T01:00:00.000Z","remindedAt":null,...}</code></pre>
<p>The log shows the lease being taken, and the reminder:</p>
<pre data-lang="bash"><code>LOG [Locks] RemindersJob.sendReminders runs on this instance (lease "tasks:due-reminders:owner", fencing token 1)
LOG [RemindersJob] Reminder to bob@example.com: "Send the newsletter" is due 2026-11-20T01:00:00.000Z</code></pre>
<h2 id="test-it">Test it</h2>
<p>As in the e-commerce tutorial, the guarantees that matter here are about concurrency, and an in-process database such as PGlite has a single connection, where requests never truly race. So the tests run against a real PostgreSQL server, through a connection pool. The stream test reads a real HTTP response, so the application listens on a free port, and the others send requests with <code>app.inject()</code>:</p>
<pre data-lang='typescript title="test/projects.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { SchedulerRegistry } from '@nestjs/schedule';
import { Test } from '@nestjs/testing';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { onTestFinished } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { tasks } from '../src/database/schema.js';
import { RemindersJob } from '../src/tasks/reminders.job.js';

// A real PostgreSQL with a pool, so concurrent requests really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Project management API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, projects, refresh_tokens, locks CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // The stream test reads a real response, so the application listens.
    await app.listen(0, '127.0.0.1');
    // The test runs the reminder job itself.
    app.get(SchedulerRegistry).getCronJob('task-reminders').stop();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up. Each user has an address of their own: requests are rate-limited per IP address. */
  async function signUp(name: string) {
    const remoteAddress = \`10.0.0.\${++clients}\`;
    const payload = { email: \`\${name}@example.com\`, password: 'correct horse battery' };
    const res = await app.inject({ method: 'POST', url: '/auth/sign-up', payload, remoteAddress });
    const headers = { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    const me = await app.inject({ method: 'GET', url: '/me', headers, remoteAddress });
    return { id: me.json&lt;{ id: string }&gt;().id, headers, remoteAddress };
  }
  type Client = Awaited&lt;ReturnType&lt;typeof signUp&gt;&gt;;

  const call = ({ headers, remoteAddress }: Client, method: 'GET' | 'POST' | 'PATCH', url: string, payload?: object) =&gt;
    app.inject({ method, url, headers, remoteAddress, payload });

  /** A project of \`admin\`'s, with \`members\` added. */
  async function createProject(admin: Client, ...members: string[]) {
    const { id } = (await call(admin, 'POST', '/projects', { name: 'Website relaunch' })).json&lt;{ id: string }&gt;();
    for (const name of members) {
      await call(admin, 'POST', \`/projects/\${id}/members\`, { email: \`\${name}@example.com\` });
    }
    return id;
  }

  async function createTask(client: Client, projectId: string, payload: object = {}) {
    const res = await call(client, 'POST', \`/projects/\${projectId}/tasks\`, { title: 'Write the launch post', ...payload });
    return res.json&lt;{ id: string }&gt;().id;
  }

  let ada: Client, bob: Client, carol: Client, eve: Client;
  beforeAll(async () =&gt; {
    [ada, bob, carol, eve] = await Promise.all(['ada', 'bob', 'carol', 'eve'].map(signUp));
  });

  it('checks every request against the project, the task or the comment', async () =&gt; {
    const projectId = await createProject(ada, 'bob', 'carol');
    const taskId = await createTask(ada, projectId, { assigneeId: bob.id });
    const rename = (client: Client) =&gt; call(client, 'PATCH', \`/tasks/\${taskId}\`, { title: 'Write the launch post, v2' });

    expect((await call(eve, 'GET', \`/projects/\${projectId}/tasks\`)).statusCode).toBe(404); // not a member
    expect((await call(bob, 'POST', \`/projects/\${projectId}/members\`, { email: 'eve@example.com' })).statusCode).toBe(403);
    expect((await rename(eve)).statusCode).toBe(404);
    expect((await rename(carol)).statusCode).toBe(403); // a member, but not the assignee
    expect((await rename(bob)).statusCode).toBe(200);
    expect((await rename(ada)).statusCode).toBe(200); // an admin
    expect((await call(ada, 'PATCH', \`/tasks/\${taskId}\`, { assigneeId: eve.id })).statusCode).toBe(400);

    const comment = await call(carol, 'POST', \`/tasks/\${taskId}/comments\`, { body: 'Looks good' });
    const commentUrl = \`/comments/\${comment.json&lt;{ id: string }&gt;().id}\`;
    expect((await call(bob, 'GET', \`/tasks/\${taskId}/comments\`)).json()).toHaveLength(1);
    expect((await call(eve, 'GET', \`/tasks/\${taskId}/comments\`)).statusCode).toBe(404);
    expect((await call(ada, 'PATCH', commentUrl, { body: 'Edited by an admin' })).statusCode).toBe(403);
    expect((await call(carol, 'PATCH', commentUrl, { body: 'Looks great' })).statusCode).toBe(200);
  });

  it('moves a task once when ten moves from the same status race', async () =&gt; {
    const projectId = await createProject(ada, 'bob');
    const taskId = await createTask(ada, projectId, { assigneeId: bob.id });

    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) =&gt;
        call(i % 2 ? ada : bob, 'POST', \`/tasks/\${taskId}/status\`, { from: 'todo', to: i % 2 ? 'in_progress' : 'done' }),
      ),
    );

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([200, ...Array(9).fill(409)]);
  });

  it('pages through tasks created at the same instant without gaps or repeats', async () =&gt; {
    const projectId = await createProject(ada);
    // One statement: all five rows get the same created_at.
    await db.insert(tasks).values(Array.from({ length: 5 }, (_, i) =&gt; ({ projectId, title: \`Task \${i}\`, description: '' })));

    const seen: string[] = [];
    let after = '';
    do {
      const res = await call(ada, 'GET', \`/projects/\${projectId}/tasks?limit=2\${after &amp;&amp; \`&amp;after=\${after}\`}\`);
      const page = res.json&lt;{ items: { id: string }[]; nextCursor: string | null }&gt;();
      seen.push(...page.items.map((task) =&gt; task.id));
      after = page.nextCursor ?? '';
    } while (after);

    expect(new Set(seen).size).toBe(5);
    expect(seen).toHaveLength(5);
  });

  it("streams a project's changes to its members, and nobody else's", async () =&gt; {
    const [projectA, projectB] = [await createProject(ada, 'bob'), await createProject(ada)];
    const [taskA, taskB] = [await createTask(ada, projectA), await createTask(ada, projectB)];

    expect((await fetch(\`\${await app.getUrl()}/projects/\${projectA}/events\`, { headers: eve.headers })).status).toBe(404);

    const stream = await openStream(bob, projectA);
    await stream.readUntil(': connected');
    // A change in a project Bob isn't in, then one in his.
    await call(ada, 'PATCH', \`/tasks/\${taskB}\`, { title: 'Not for Bob' });
    await call(ada, 'PATCH', \`/tasks/\${taskA}\`, { title: 'For Bob' });

    const received = await stream.readUntil(\`"id":"\${taskA}"\`);
    expect(received).toContain('event: task.updated');
    expect(received).not.toContain(taskB);
  });

  it('reminds each assignee once, however many runs overlap', async () =&gt; {
    const job = app.get(RemindersJob);
    await job.sendReminders(); // takes the job's lease: from here on, every call on this instance runs
    const projectId = await createProject(ada, 'bob');
    const dueAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    await createTask(ada, projectId, { assigneeId: bob.id, dueAt });
    const doneTask = await createTask(ada, projectId, { assigneeId: bob.id, dueAt });
    await call(bob, 'POST', \`/tasks/\${doneTask}/status\`, { from: 'todo', to: 'done' });

    const sent = await Promise.all([1, 2, 3].map(() =&gt; job.sendReminders()));

    expect(sent.reduce((sum, count) =&gt; sum + count, 0)).toBe(1);
    expect(await job.sendReminders()).toBe(0);
  });

  /** Opens a project's event stream as \`client\`. */
  async function openStream(client: Client, projectId: string) {
    const controller = new AbortController();
    // Closed when the test ends, pass or fail: an open response would keep app.close() waiting.
    onTestFinished(() =&gt; controller.abort());
    const url = \`\${await app.getUrl()}/projects/\${projectId}/events\`;
    const res = await fetch(url, { headers: client.headers, signal: controller.signal });
    const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
    let received = '';
    return {
      /** Reads until \`text\` has arrived, and returns everything received. */
      async readUntil(text: string) {
        while (!received.includes(text)) {
          const { value, done } = await reader.read();
          if (done) {
            throw new Error('The stream ended');
          }
          received += value;
        }
        return received;
      },
    };
  }
});</code></pre>
<ul>
<li><strong>Every user sends their requests from an address of their own</strong>, as in production: sign-up is limited to 10 an hour per IP address, and every route to 100 a minute.</li>
<li><strong>The cron is stopped</strong> through <code>SchedulerRegistry</code> (see <a href="#/application/task-scheduling#dynamic-cron-jobs">Dynamic cron jobs</a>), so the test calls the job when it chooses, and a tick at the turn of a minute can't claim the test's tasks first. The first call takes the job's lease; after that, every call on this instance runs, so the three calls really overlap.</li>
<li><strong>The stream is closed when its test ends</strong>, pass or fail: an open response would keep <code>app.close()</code> waiting for it.</li>
</ul>
<p>Create a database for the tests, since they truncate the tables, and run them with the JWT tutorial's refresh-token store test, one file after the other:</p>
<pre data-lang="bash"><code>$ docker exec projects-db psql -U postgres -c "CREATE DATABASE projects_test"
$ TEST_DATABASE_URL=postgres://postgres:projects@localhost:5432/projects_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  10 passed (10)</code></pre>
<p>Replace the status condition in <code>move()</code> with a check of the status that <code>load()</code> read, and "moves a task once" fails: three of the ten moves succeeded in the run that tried it. Store <code>created_at</code> with PostgreSQL's default precision, and the paging test sees two of the five tasks.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For this API in particular:</p>
<ul>
<li><strong>Fan the events out between instances.</strong> <code>EventEmitter2</code> is in-process: with two instances, a change saved on one reaches the streams open on that one only. Put a shared channel between the services and the stream, such as PostgreSQL's <code>LISTEN</code>/<code>NOTIFY</code> or Redis pub/sub, and keep the <code>Subject</code> per instance.</li>
<li><strong>Have clients reload after a reconnect.</strong> Events are sent once, to the streams open at that moment, and not stored, so a client that was disconnected for a minute missed that minute. An <code>EventSource</code> reconnects by itself; on reconnecting, the client fetches the task list again.</li>
<li><strong>Check the proxy in front of the stream.</strong> Nest sends <code>X-Accel-Buffering: no</code> and the keep-alive comment every 20 seconds keeps idle connections open, but a load balancer with a shorter idle timeout, or one that buffers responses, still cuts or delays the stream. Every open stream is also an open connection: size the proxy's and the server's connection limits for one per open browser tab.</li>
<li><strong>Set <code>NODE_ENV</code> to <code>production</code></strong>, as the JWT tutorial's checklist says. <code>LocksModule</code> then refuses to start without a registered lock store, as the authentication module does without its refresh-token store, instead of running every job on every instance.</li>
<li><strong>Run the lock store's contract suite in CI.</strong> <code>lockStoreContract()</code> from <code>@nestjs/locks/testing</code> checks every rule of <a href="#/reliability/locks#the-store-contract">the store contract</a>, races included with <code>concurrent: true</code>, against the PostgreSQL version you run.</li>
<li><strong>Remove members carefully.</strong> The assignee foreign key refuses to delete a membership while that member has tasks assigned. Unassign them in the same transaction as the removal, and close the member's open streams, which checked membership once, when they opened.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then reports the latency of every route, its average and p95, so a filter combination that misses its index shows up as a slow <code>GET /projects/:projectId/tasks</code>. It reports cron runs as jobs, with their duration and outcome, and a job silence alert fires when the reminder job stops reporting, which a crashed scheduler never tells you itself (see <a href="#/application/task-scheduling#knowing-a-cron-job-actually-ran">Knowing a cron job actually ran</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Invite people who don't have an account yet, by email: <a href="#/application/mail">Mail</a>, with a single-use token.</li>
<li>Send the reminders by email with retries: <a href="#/application/mail">Mail</a> and <a href="#/application/queues">Queues</a>.</li>
<li>Let users reorder tasks within a column, or move them between projects; both are conditional updates like <code>move()</code>.</li>
<li>See which routes and jobs are slow in production, request by request: <a href="#/observability/overview">Observability</a>.</li>
<li>Build an e-commerce backend on the same foundation: <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend</a>.</li>
</ul>
`
})
