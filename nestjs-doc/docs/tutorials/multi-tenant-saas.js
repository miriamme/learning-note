registerDocument("/tutorials/multi-tenant-saas", {
  ko: `<p>NestJS 및 PostgreSQL을 사용하여 Node.js에서 멀티텐트 SaaS 백엔드를 구축하십시오. 조직, 역할, 이메일 초대 및 각 쿼리는 10개의 임의로 구성되었습니다.</p>
<p>이 애플리케이션은 사용자가 만들고 가입하는 조직, 역할 소유자와 회원, 관리자 및 회원, 그리고 하나의 조직에 속하는 프로젝트와 그 아무도 밖에 볼 수 있습니다. 다중 강화 백엔드는 절대 깨지지 않는 한 규칙을 가진 정규적인 CRUD입니다: 요청은 단지 그것의 자신의 10ant의 자료를 만 접촉합니다. 이 튜토리얼은 그 규칙에 시간을 보내고, 올바른 <code>WHERE</code> 항목보다 더 많은 것을 얻은 몇 가지 장소에: 초대, 역할 변경, 그리고 조직의 마지막 소유자.</p>
<p>결국, API는:</p>
<ul>
<li><code>/orgs/:orgId/projects</code>에서 경로에서 조직을 가져 와서 요청 당 통화의 회원을 한 번 확인하고, 회원이 아닌 사람에게 404을 답변하는 데 404의 대답을 갖는 데.</li>
<li>조직의 ID를 각 쿼리의 <code>WHERE</code> 항목에 넣어, 그래서 다른 열거에서 ID는 아무것도 찾을 수 없습니다.</li>
<li><a href="#/application/mail">@nestjs/mail</a>과 함께 이메일을 통해 사람들, 한 번 작업하는 링크를 통해, 그들은 보내진 주소 만.</li>
<li>조건부 성명서와 회원을 변경하고, 조직은 지난 소유자를 잃지 않고, 두 명의 소유자가 동일한 순간에 떼어 낼 때.</li>
<li>조직의 구성원 및 초대에 대한 모든 변경을 기록하고, 모든 삭제 된 프로젝트는 감사 로그에서 동일한 거래로.</li>
<li>조직 당 한 번 프로젝트의 서비스를 구축, 내구성이 있는 DI 서브 트리에서, 조직의 ID가 생성될 때 고정.</li>
<li>PostgreSQL에 대한 테스트에서 10분의 경계와 마지막 저작자를 증명합니다.</li>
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
<td><a href="#/tutorials/multi-tenant-saas#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>POST /orgs</code>, <code>GET /orgs</code>, <code>GET /orgs/:orgId/audit-events</code></td>
<td><a href="#/tutorials/multi-tenant-saas#create-organizations">조직을 만듭니다.</a></td>
</tr>
<tr>
<td><code>GET /orgs/:orgId/projects</code>, <code>POST /orgs/:orgId/projects</code>, <code>GET /orgs/:orgId/projects/:projectId</code>, <code>DELETE /orgs/:orgId/projects/:projectId</code></td>
<td><a href="#/tutorials/multi-tenant-saas#scope-every-query-to-the-organization">조직에 대한 모든 쿼리</a></td>
</tr>
<tr>
<td><code>GET /orgs/:orgId/members</code>, <code>PATCH /orgs/:orgId/members/:userId</code>, <code>DELETE /orgs/:orgId/members/:userId</code></td>
<td><a href="#/tutorials/multi-tenant-saas#never-lose-the-last-owner">마지막 소유자를 잃지 못합니다.</a></td>
</tr>
<tr>
<td><code>POST /orgs/:orgId/invitations</code>, <code>POST /invitations/accept</code></td>
<td><a href="#/tutorials/multi-tenant-saas#invite-members-by-email">이메일에 의해 Invite 회원</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-multi-tenant-saas로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-multi-tenant-saas">↗ nestjs/example-multi-tenant-saas</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트를 만들고, 이 튜토리얼을 사용하는 모든 것을 설치합니다. 이 JWT 튜토리얼의 패키지 플러스 <code>@nestjs/mail</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new saas-api --minimal
$ cd saas-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/mail @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/main.ts</code>, <code>drizzle.config.ts</code> 및 <code>vitest.config.e2e.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code> 및 <code>src/health/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p><code>src/notes/</code> 및 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 :이 애플리케이션의 첫 번째 마이그레이션은 다음 섹션에서 자체 스키마에서 온다. <code>JwtAuth</code>의 <code>realm</code>와 <code>main.ts</code>의 OpenAPI 문서의 제목을 이름을 지정하는 새로운 애플리케이션에 노트를 이름을 지정합니다. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>PostgreSQL 서버를 Application의 데이터베이스로 시작하십시오.</p>
<pre data-lang="bash"><code>$ docker run -d --name saas-db -e POSTGRES_PASSWORD=saas -e POSTGRES_DB=saas -p 5432:5432 postgres:17</code></pre>
<p>JWT 튜토리얼에서 <code>JWT_SECRET</code>을 <code>.env</code>로 추가하십시오.</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:saas@localhost:5432/saas
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>이메일 주소가 프론트엔드에 있는 경우, 설정은 주소가 뜹니다.</p>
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
  // Where the frontend lives: invitation links point there.
  APP_URL: z.url().default('http://localhost:5173'),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>루트 모듈은 JWT 튜토리얼의 기능 모듈과 함께, 메일 모듈, <a href="#/tutorials/multi-tenant-saas#invite-members-by-email">이메일에 의해 Invite 회원</a> 설명, 그리고 튼튼한 프로바이더를위한 전략, 각 조직을 자신의 DI 하위 트리 설명하는: <a href="#/tutorials/multi-tenant-saas#give-each-organization-its-own-di-sub-tree">↗ Give each organization its own DI sub-tree</a></p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe, type OnModuleInit } from '@nestjs/common';
import { APP_GUARD, APP_PIPE, ContextIdFactory } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { LogMailTransport, MailModule } from '@nestjs/mail';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { InvitationsModule } from './invitations/invitations.module.js';
import { OrganizationsModule } from './organizations/organizations.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { OrganizationContextIdStrategy } from './tenancy/organization-context-id.strategy.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'saas-api',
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
          issuer: 'saas-api',
          audience: 'saas-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    MailModule.forRoot({
      // Development: logs each mail, its links included, instead of sending it.
      transport: new LogMailTransport(),
      from: 'SaaS API &lt;no-reply@example.com&gt;',
    }),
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
    OrganizationsModule,
    ProjectsModule,
    InvitationsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule implements OnModuleInit {
  onModuleInit() {
    // Before the first request: one DI sub-tree per organization, for durable providers.
    ContextIdFactory.apply(new OrganizationContextIdStrategy());
  }
}</code></pre>
<h2 id="design-the-schema">스키마를 디자인합니다.</h2>
<p>전체 스키마, 하나의 파일. 사용자는 재생 토큰은 JWT 튜토리얼의:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, primaryKey, text, timestamp, unique, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const organizations = pgTable('organizations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

// Who belongs to which organization, and as what.
export const memberships = pgTable(
  'memberships',
  {
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    role: text('role', { enum: ['owner', 'admin', 'member'] }).notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // What the guard looks up on every request.
    primaryKey({ columns: [table.orgId, table.userId] }),
    // "My organizations".
    index('memberships_user_id_idx').on(table.userId),
  ],
);

export const invitations = pgTable(
  'invitations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    email: text('email').notNull(),
    role: text('role', { enum: ['admin', 'member'] }).notNull(),
    // The SHA-256 of the token in the link: a copy of this table invites nobody.
    tokenHash: text('token_hash').notNull().unique(),
    invitedBy: uuid('invited_by')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    expiresAt: at('expires_at').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  // One open invitation per address and organization: inviting again replaces it.
  (table) =&gt; [unique('invitations_org_id_email_key').on(table.orgId, table.email)],
);

export const projects = pgTable(
  'projects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    description: text('description').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('projects_org_id_created_at_idx').on(table.orgId, table.createdAt)],
);

// Who changed what, written in the same transaction as the change.
export const auditEvents = pgTable(
  'audit_events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    actorId: uuid('actor_id')
      .notNull()
      .references(() =&gt; users.id),
    action: text('action').notNull(),
    data: jsonb('data').$type&lt;Record&lt;string, unknown&gt;&gt;().notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('audit_events_org_id_created_at_idx').on(table.orgId, table.createdAt)],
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

export type Role = (typeof memberships.$inferSelect)['role'];
export type Project = typeof projects.$inferSelect;</code></pre>
<ul>
<li><strong>회원은 조직 및 사용자에 의해 키워집니다.</strong> 다음 섹션의 가드가 각 요청에 따라 하나씩 봅니다. 그리고 그 중 하나는 읽습니다. 사용자는 두 번 조직에 속할 수 없습니다.</li>
<li>모든 테이블에는 <code>org_id</code>이 있으며 인덱스가 시작됩니다. 모든 쿼리는 해당 테이블 필터의 인덱스를 사용할 수 있으므로 각 쿼리를 사용할 수 있습니다.</li>
<li>JWT 튜토리얼의 새로 고침 토큰으로 토큰의 해시를 저장합니다. 테이블을 읽거나 백업을 읽는 누군가는, 그들이 거기 찾아내는 무슨을 가진 초대장을 받아들일 수 없습니다.</li>
<li>감사 로그는 다른 사람과 같은 테이블이며, 같은 거래에 의해 변경되는 기록입니다.</li>
<li>조직의 구성원, 프로젝트, 초대 및 감사 행사에 대한 캐스케이드를 삭제합니다. 이 튜토리얼에서 아무것도 하나 삭제, 하지만 당신이 추가 할 때, tenant의 아무것도 뒤에 왼쪽.</li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=saas
$ npx drizzle-kit migrate</code></pre>
<h2 id="resolve-the-organization-from-the-route">경로에서 조직을 해결하는 설명.</h2>
<p>조직에 속한 모든 경로는 경로에 id가 있습니다: <code>/orgs/:orgId/projects</code>, <code>/orgs/:orgId/members</code>. 그 중 어떤 점에서, 뭔가 두 질문에 대답해야: 서명 된 사용자의 구성원이 조직, 그리고이 경로에 충분한 역할은? 한 쿼리와 함께 가드가 모두 답을 받으며 핸들러의 요청에 대한 답변을 나눕니다. <a href="#/guards">↗ guard</a></p>
<p>회원의 유형, 그리고 두 개의 데코레이터 가드와 함께 이동합니다. <code>@MinRole()</code>은 가장 낮은 역할을 경로를 수락, 핸들러 당 역할 설정, <code>@CurrentMembership()</code>는 감시가로드되는 것을 주입하는 기적 데코레이터입니다 : <a href="#/guards#setting-roles-per-handler">↗ Setting roles per handler</a> <a href="#/custom-decorators#param-decorators">↗ param decorator</a></p>
<pre data-lang='typescript title="src/organizations/membership.ts"'><code>import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Role } from '../database/schema.js';

export type { Role };

/** The signed-in user's membership in the organization of the route. */
export interface Membership {
  orgId: string;
  userId: string;
  role: Role;
}

/** The lowest role a route accepts: \`@MinRole('admin')\` lets admins and owners in. */
export const MinRole = Reflector.createDecorator&lt;Role&gt;();

/** The membership that \`OrganizationGuard\` loaded for this request. */
export const CurrentMembership = createParamDecorator(
  (_data: unknown, context: ExecutionContext): Membership =&gt; context.switchToHttp().getRequest().membership,
);</code></pre>
<p>가드은 <code>:orgId</code> 노선의 회원을 보며, 요청을 요청하고, 요청에 회원을 남겨주십시오.</p>
<pre data-lang='typescript title="src/organizations/organization.guard"'><code>import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { z } from 'zod';
import { memberships } from '../database/schema.js';
import type { User } from '../users/user.js';
import { MinRole, type Membership, type Role } from './membership.js';

const rank: Record&lt;Role, number&gt; = { member: 1, admin: 2, owner: 3 };
const uuid = z.uuid();

/** Resolves \`:orgId\` to the signed-in user's membership, once per request. */
@Injectable()
export class OrganizationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    const request = context
      .switchToHttp()
      .getRequest&lt;{ params: { orgId?: string }; user: User; membership?: Membership }&gt;();
    const orgId = request.params.orgId;
    // Guards run before pipes, so the id isn't validated yet.
    if (!uuid.safeParse(orgId).success) {
      throw notFound();
    }
    const [membership] = await this.db
      .select({ orgId: memberships.orgId, userId: memberships.userId, role: memberships.role })
      .from(memberships)
      .where(and(eq(memberships.orgId, orgId!), eq(memberships.userId, request.user.id)));
    // Not a member: the organization might as well not exist.
    if (!membership) {
      throw notFound();
    }
    const required = this.reflector.getAllAndOverride(MinRole, [context.getHandler(), context.getClass()]) ?? 'member';
    if (rank[membership.role] &lt; rank[required]) {
      throw new ForbiddenException(\`Requires the \${required} role\`);
    }
    request.membership = membership;
    return true;
  }
}

const notFound = () =&gt; new NotFoundException('Organization not found');</code></pre>
<ul>
<li>보안은 인증 후 실행됩니다. Nest는 글로벌 보안을 처음 실행하므로 컨트롤러의 <code>@UseGuards()</code> 실행을 한 번에 <code>@nestjs/authentication</code>는 토큰을 확인하고 <code>request.user</code>를 설정했습니다.</li>
<li><strong>id는 감시에서 유효합니다.</strong> 가드는 관의 앞에, 그래서 <code>@Param()</code>의 <code>schema</code> 선택권은 아직 <code>orgId</code>를 검사하지 않습니다. 체크없이 <code>/orgs/not-a-uuid/projects</code>는 PostgreSQL에 도달 할 것이며 <code>uuid</code> 열에 대한 문자열을 거부하고 클라이언트는 500을 얻을 것입니다.</li>
<li>비회원은 404, JWT 튜토리얼의 다른 사용자의 노트와 같이 존재하는 조직과 동일한 답변을 가져옵니다. A 403은 ID가 누군가에 속한다는 것을 확인 할 것입니다.</li>
<li>이 역할은 너무 낮은 403을 얻은 회원입니다. 그들은 조직이 존재한다는 것을 알고 있습니다. 상태는 그들의 역할이 아니라, 그들의 기호 인, 문제입니다.</li>
<li><code>getAllAndOverride()</code>은 먼저 <code>@MinRole()</code>의 방법을 읽습니다. 그 클래스의. 컨트롤러는 경로에 대한 기본 설정할 수 있으며, 경로가 올릴 수 있습니다. 없이, 어떤 멤버가 들어옵니다.</li>
</ul>
<p>아래 각 컨트롤러는 <code>@UseGuards(OrganizationGuard)</code>을 가진 감시를 적용합니다. 컨트롤러의 모듈에서 즉시 동기화하고 그 의존성을 주입하므로 프로바이더 입장이 필요하지 않습니다.</p>
<blockquote>
<p>왜 가드이 아닌 <a href="#/security/authorization">@nestjs/authorization</a>의 정책이 아니 되었습니까? 즉, 패키지의 글로벌 가드가 컨트롤러의 가드 전에 실행되므로 <code>@Can()</code> 체크는 회원이 가드 로드를 사용하지 못하며 비회원이 404을 받아야하는 403로 denies를 사용할 수 없습니다. 한 번의 권한을 부여하는 것은 역할의 사다리를 넘어 성장, 회원과 함께 귀하의 서비스에 대한 정책을 호출, 로 확인 주문 기록으로 기록은 주문. <a href="#/security/authorization#check-orders-record-by-record">↗ Check orders record by record</a></p>
</blockquote>
<h2 id="create-organizations">조직을 만듭니다.</h2>
<p>조직에 속한 분들에게 변화, 그리고 무엇으로, 감사 기록으로 이동, 그래서 삭제 된 프로젝트를 수행. 각 항목은 변경의 자신의 거래에 의해 작성됩니다 : 변경이 다시 롤하면, 그래서 그 항목은, 그리고 모든 변경은 약속 한. 돕는 각 통화에서 볼 수있는 규칙을 만듭니다.</p>
<pre data-lang='typescript title="src/audit/audit.ts"'><code>import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { auditEvents } from '../database/schema.js';

export type AuditEntry = Pick&lt;typeof auditEvents.$inferInsert, 'orgId' | 'actorId' | 'action' | 'data'&gt;;

/** Records a change. Pass the change's transaction: the entry commits, or rolls back, with it. */
export async function audit(tx: Pick&lt;NodePgDatabase, 'insert'&gt;, entry: AuditEntry): Promise&lt;void&gt; {
  await tx.insert(auditEvents).values(entry);
}</code></pre>
<p>조직의 이름을 얻고 구성원의 역할 변경은 새로운 역할을합니다.</p>
<pre data-lang='typescript title="src/organizations/organizations.schemas"'><code>import { z } from 'zod';

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(1).max(100),
});
export type CreateOrganizationDto = z.infer&lt;typeof createOrganizationSchema&gt;;

export const changeRoleSchema = z.object({
  role: z.enum(['owner', 'admin', 'member']),
});
export type ChangeRoleDto = z.infer&lt;typeof changeRoleSchema&gt;;</code></pre>
<p>이 서비스는 조직을 만들고, 서명된 사용자의 목록을 작성하고, 조직의 감사 로그를 읽습니다.</p>
<pre data-lang='typescript title="src/organizations/organizations.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { asc, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import { auditEvents, memberships, organizations } from '../database/schema.js';

const columns = {
  id: organizations.id,
  name: organizations.name,
  createdAt: organizations.createdAt,
  role: memberships.role,
};

@Injectable()
export class OrganizationsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Creates an organization, with its creator as the first owner. */
  create(userId: string, name: string) {
    return this.db.transaction(async (tx) =&gt; {
      const [organization] = await tx.insert(organizations).values({ name }).returning();
      await tx.insert(memberships).values({ orgId: organization.id, userId, role: 'owner' });
      await audit(tx, { orgId: organization.id, actorId: userId, action: 'organization.created', data: { name } });
      return { ...organization, role: 'owner' as const };
    });
  }

  /** The organizations the user belongs to, with their role in each. */
  findMine(userId: string) {
    return this.db
      .select(columns)
      .from(memberships)
      .innerJoin(organizations, eq(organizations.id, memberships.orgId))
      .where(eq(memberships.userId, userId))
      .orderBy(asc(organizations.name));
  }

  auditLog(orgId: string) {
    return this.db
      .select()
      .from(auditEvents)
      .where(eq(auditEvents.orgId, orgId))
      .orderBy(desc(auditEvents.createdAt))
      .limit(100);
  }
}</code></pre>
<ul>
<li>조직의 생성은 하나의 거래입니다: 조직, 그것의 첫 번째 소유자, 감사 항목. 소유자가없는 조직은 실패 반도에 의해 뒤에 남을 수 없습니다.</li>
<li><code>GET /orgs</code>은 사용자의 회원에서 시작되므로, 해당 단체를 나열하고, 그 외에는 가드가 없는 것도 없습니다.</li>
</ul>
<pre data-lang='typescript title="src/organizations/organizations.controller"'><code>import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { CurrentMembership, MinRole, type Membership } from './membership.js';
import { OrganizationGuard } from './organization.guard.js';
import { createOrganizationSchema, type CreateOrganizationDto } from './organizations.schemas.js';
import { OrganizationsService } from './organizations.service.js';

@Controller('orgs')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createOrganizationSchema }) dto: CreateOrganizationDto) {
    return this.organizationsService.create(userId, dto.name);
  }

  @Get()
  findMine(@CurrentUser('id') userId: string) {
    return this.organizationsService.findMine(userId);
  }

  @UseGuards(OrganizationGuard)
  @MinRole('admin')
  @Get(':orgId/audit-events')
  auditLog(@CurrentMembership() { orgId }: Membership) {
    return this.organizationsService.auditLog(orgId);
  }
}</code></pre>
<p><code>POST /orgs</code> 및 <code>GET /orgs</code>에는 <code>:orgId</code>가 없습니다. 따라서 보안을하지 마십시오. 서명 된 사용자는 조직을 만들 수 있습니다. 감사 로그의 경로는 관리자 및 소유자입니다.</p>
<h2 id="scope-every-query-to-the-organization">조직에 대한 모든 쿼리</h2>
<p>프로젝트는 조직에 속합니다. 새로운 프로젝트는 이름과 선택적 설명이 걸립니다.</p>
<pre data-lang='typescript title="src/projects/projects.schemas"'><code>import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().trim().min(1).max(200),
  description: z.string().max(5_000).default(''),
});
export type CreateProjectDto = z.infer&lt;typeof createProjectSchema&gt;;</code></pre>
<p>서비스에서 모든 쿼리는 조직의 ID를 가지고 프로젝트의 ID 옆에 <code>WHERE</code> 항목에 넣어 :</p>
<pre data-lang='typescript title="src/projects/projects.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import { projects, type Project } from '../database/schema.js';
import type { Membership } from '../organizations/membership.js';
import type { CreateProjectDto } from './projects.schemas.js';

@Injectable()
export class ProjectsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(orgId: string): Promise&lt;Project[]&gt; {
    return this.db
      .select()
      .from(projects)
      .where(eq(projects.orgId, orgId))
      .orderBy(desc(projects.createdAt), desc(projects.id))
      .limit(100);
  }

  async findOne(orgId: string, id: string): Promise&lt;Project&gt; {
    const [project] = await this.db.select().from(projects).where(this.inOrg(orgId, id));
    return project ?? notFound();
  }

  async create(orgId: string, dto: CreateProjectDto): Promise&lt;Project&gt; {
    const [project] = await this.db
      .insert(projects)
      .values({ ...dto, orgId })
      .returning();
    return project;
  }

  remove({ orgId, userId }: Membership, id: string): Promise&lt;void&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const [project] = await tx.delete(projects).where(this.inOrg(orgId, id)).returning();
      if (!project) {
        notFound();
      }
      await audit(tx, {
        orgId,
        actorId: userId,
        action: 'project.deleted',
        data: { projectId: id, name: project.name },
      });
    });
  }

  /** The project, if it belongs to the organization: another tenant's project is as missing as one that doesn't exist. */
  private inOrg(orgId: string, id: string) {
    return and(eq(projects.id, id), eq(projects.orgId, orgId));
  }
}

function notFound(): never {
  throw new NotFoundException('Project not found');
}</code></pre>
<p>컨트롤러는 보안을 로드한 회원의 ID를 갖는다.</p>
<pre data-lang='typescript title="src/projects/projects.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { CurrentMembership, MinRole, type Membership } from '../organizations/membership.js';
import { OrganizationGuard } from '../organizations/organization.guard.js';
import { createProjectSchema, type CreateProjectDto } from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

const projectId = { schema: z.uuid() };

// Every member reads and creates projects; only admins and owners delete them.
@UseGuards(OrganizationGuard)
@Controller('orgs/:orgId/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll(@CurrentMembership() { orgId }: Membership) {
    return this.projectsService.findAll(orgId);
  }

  @Get(':projectId')
  findOne(@CurrentMembership() { orgId }: Membership, @Param('projectId', projectId) id: string) {
    return this.projectsService.findOne(orgId, id);
  }

  @Post()
  create(@CurrentMembership() { orgId }: Membership, @Body({ schema: createProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(orgId, dto);
  }

  @MinRole('admin')
  @Delete(':projectId')
  @HttpCode(204)
  remove(@CurrentMembership() membership: Membership, @Param('projectId', projectId) id: string) {
    return this.projectsService.remove(membership, id);
  }
}</code></pre>
<p>프로젝트 모듈의 컨트롤러 및 서비스를 등록하십시오.</p>
<pre data-lang='typescript title="src/projects/projects.module"'><code>import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}</code></pre>
<p>두 개의 체크는 다른 것을 보호하고, 각 하나는 다른 것을 필요로 합니다:</p>
<ul>
<li>보안 검사는 사용자가 URL에 조직에 속한다는 것을 확인합니다.</li>
<li><code>WHERE</code> 절은 프로젝트가 그 조직에 속한다는 것을 확인합니다. 이 없으면 Acme의 구성원은 <code>/orgs/&lt;Acme's id&gt;/projects/&lt;Globex's project id&gt;</code>를 통해 Globex의 프로젝트를 읽을 수 있습니다. 가드는 Acme에 속하고 있기 때문에 쿼리는 혼자서 프로젝트를 찾을 수 있습니다.</li>
</ul>
<p>조직 ID는 URL에서, URL에서, 아니 감시에서, 옵니다, 그래서 핸들러는 id를 사용할 수 없습니다 감시를 검사하지 않았습니다. 다음 섹션은 서비스 자체로 id를 이동합니다. 또 다른 10개의 프로젝트는 존재하지 않는 것 같이 404입니다. 프로젝트가 관리자를 필요로하고 <code>DELETE</code>과 같은 거래에 감사 항목을 작성합니다.</p>
<h2 id="give-each-organization-its-own-di-sub-tree">각 조직에게 자체 DI 하위 트리를 제공합니다.</h2>
<p><code>ProjectsService</code>은 싱글턴이며, 모든 방법 중 하나는 조직의 ID가 걸립니다. Nest는 또한 생성 될 때 id가 고정 된 한 조직에 대한 프로바이더를 구축 할 수 있습니다 : 튼튼한 프로바이더. 요청면 프로바이더는 각 요구에 다시 건설됩니다. 내구성이 강한 것은 요청에 따라 한 번, 조직 당 한 번, 그리고 그룹의 나중에 요청을 재사용합니다. context id 전략은 Nest에게 요청이 속한다는 것을 말합니다. <a href="#/fundamentals/injection-scopes#durable-providers">↗ durable provider</a></p>
<pre data-lang='typescript title="src/tenancy/organization-context-id.strategy"'><code>import { ContextIdFactory, type ContextId, type ContextIdResolver, type ContextIdStrategy } from '@nestjs/core';
import { z } from 'zod';

/** What durable providers get as \`REQUEST\`: only what the strategy puts here. */
export interface OrganizationPayload {
  orgId: string | null;
}

const uuid = z.uuid();

/** One DI sub-tree per organization, for the requests of \`/orgs/:orgId/...\`. */
export class OrganizationContextIdStrategy implements ContextIdStrategy {
  // Least recently used first.
  private readonly trees = new Map&lt;string, { contextId: ContextId; payload: OrganizationPayload }&gt;();

  constructor(private readonly maxTrees = 1_000) {}

  attach(contextId: ContextId, request: { params?: { orgId?: string } }): ContextIdResolver {
    // Runs before every guard, authentication included: this is still the client's input.
    const orgId = request.params?.orgId?.toLowerCase();
    if (!orgId || !uuid.safeParse(orgId).success) {
      // No organization: this request's own sub-tree, durable providers included.
      return { resolve: () =&gt; contextId, payload: { orgId: null } };
    }
    let tree = this.trees.get(orgId);
    if (tree) {
      this.trees.delete(orgId); // set again below, as the most recently used
    } else {
      tree = { contextId: ContextIdFactory.create(), payload: { orgId } };
    }
    this.trees.set(orgId, tree);
    if (this.trees.size &gt; this.maxTrees) {
      // Forget the least recently used organization: its instances can be garbage-collected.
      this.trees.delete(this.trees.keys().next().value!);
    }
    const durable = tree.contextId;
    return { resolve: (info) =&gt; (info.isTreeDurable ? durable : contextId), payload: tree.payload };
  }
}</code></pre>
<ul>
<li><code>attach()</code>은 <code>request.params.orgId</code>를 읽습니다. 노드 어댑터에서 경로의 매개 변수는 이미 실행될 때 설정됩니다. <code>attach()</code>에서 <code>request.params</code>를 기록하면 <code>orgId</code>의 <code>/orgs/:orgId/projects</code> 요청을 보여줍니다.</li>
<li>그것은 각 감시, 포함되는 입증의 앞에 달립니다, 그래서 ID는 아직도 클라이언트의 입력입니다. UUID만이 나무를 얻고 있습니다. 다른 사람은 요청의 자신의 맥락 ID를 얻고, 그래서 아무것도 내구성이 공유 또는 그것을 위해 보관.</li>
<li><strong>나무의 수가 씌운다.</strong> 장의 예는 <code>Map</code>을 유지하여 모든 새로운 ID로 성장하고, 누구, 서명하거나하지 않고, 만들 수 있습니다. UUIDs. 과거 <code>maxTrees</code>, 전략은 조직을 가장 최근에 사용. Nest는 <code>WeakMap</code>의 프로바이더의 인스턴스를 컨텍스트 ID 객체 (<code>InstanceWrapper</code> in <code>@nestjs/core</code>)에 의해 키 입력하므로 잊어 버린 조직의 인스턴스는 마지막 요청이 완료되면 쓰레기 수집 될 수 있습니다. <code>--expose-gc</code>과 2의 캡과 함께 실행중인 경우, evicted 조직의 인스턴스가 수집되었고, 다음 요청은 새로운 것을 만들었습니다.</li>
<li>payload는 <code>REQUEST</code>로 내구성이 있는 프로바이더가 얻고, 그 전략이 그곳에 넣는 것만 보유하고 있습니다. 조직의 ID. 로그인 사용자는 그것에 없습니다, 그리고 다른 것은 요청에 없습니다.</li>
<li>요청시스코프 컨트롤러 통화 <code>attach()</code>에 도달하는 유일한 요청. <code>/auth</code>, <code>/me</code> 및 <code>/orgs</code> (id없이)의 경로는 단일 톤에 의해 제공되며 결코하지 않습니다.</li>
</ul>
<p>첫 번째 요청 전에 전략을 등록하십시오. <code>AppModule</code>은 <code>onModuleInit()</code>에서 수행하므로 <code>main.ts</code>을 실행하지 않는 최종 테스트가 끝났습니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe, type OnModuleInit } from '@nestjs/common';
import { APP_GUARD, APP_PIPE, ContextIdFactory } from '@nestjs/core';
import { OrganizationContextIdStrategy } from './tenancy/organization-context-id.strategy.js';
// ...

@Module({
  // ...
})
export class AppModule implements OnModuleInit {
  onModuleInit() {
    // Before the first request: one DI sub-tree per organization, for durable providers.
    ContextIdFactory.apply(new OrganizationContextIdStrategy());
  }
}</code></pre>
<p><code>ProjectsService</code>은 내구성이됩니다. <code>REQUEST</code>를 주입하고 구성기에서 조직의 ID를 가져 와서 모든 쿼리에 추가하십시오.</p>
<pre data-lang='typescript title="src/projects/projects.service"'><code>import { Inject, Injectable, Logger, NotFoundException, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import { projects, type Project } from '../database/schema.js';
import type { OrganizationPayload } from '../tenancy/organization-context-id.strategy.js';
import type { CreateProjectDto } from './projects.schemas.js';

/** One instance per organization, built with its id: no caller can pass another one. */
@Injectable({ scope: Scope.REQUEST, durable: true })
export class ProjectsService {
  private readonly orgId: string;

  constructor(
    // The strategy's payload, not the HTTP request: this instance serves every request of the organization.
    @Inject(REQUEST) { orgId }: OrganizationPayload,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {
    // Not a valid organization id: built for this request alone, which the guard would refuse anyway.
    if (!orgId) {
      throw new NotFoundException('Organization not found');
    }
    this.orgId = orgId;
    new Logger(ProjectsService.name).log(\`Created for organization \${orgId}\`);
  }

  findAll(): Promise&lt;Project[]&gt; {
    return this.db
      .select()
      .from(projects)
      .where(eq(projects.orgId, this.orgId))
      .orderBy(desc(projects.createdAt), desc(projects.id))
      .limit(100);
  }

  async findOne(id: string): Promise&lt;Project&gt; {
    const [project] = await this.db.select().from(projects).where(this.inOrg(id));
    return project ?? notFound();
  }

  async create(dto: CreateProjectDto): Promise&lt;Project&gt; {
    const [project] = await this.db
      .insert(projects)
      .values({ ...dto, orgId: this.orgId })
      .returning();
    return project;
  }

  remove(actorId: string, id: string): Promise&lt;void&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const [project] = await tx.delete(projects).where(this.inOrg(id)).returning();
      if (!project) {
        notFound();
      }
      await audit(tx, {
        orgId: this.orgId,
        actorId,
        action: 'project.deleted',
        data: { projectId: id, name: project.name },
      });
    });
  }

  private inOrg(id: string) {
    return and(eq(projects.id, id), eq(projects.orgId, this.orgId));
  }
}

function notFound(): never {
  throw new NotFoundException('Project not found');
}</code></pre>
<p>그 방법은 더 이상 ID를 가지고, 그래서 컨트롤러는 그것을 통과 중지:</p>
<pre data-lang='typescript title="src/projects/projects.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { z } from 'zod';
import { MinRole } from '../organizations/membership.js';
import { OrganizationGuard } from '../organizations/organization.guard.js';
import { createProjectSchema, type CreateProjectDto } from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

const projectId = { schema: z.uuid() };

// Durable too, through ProjectsService: one instance per organization.
// Every member reads and creates projects; only admins and owners delete them.
@UseGuards(OrganizationGuard)
@Controller('orgs/:orgId/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll() {
    return this.projectsService.findAll();
  }

  @Get(':projectId')
  findOne(@Param('projectId', projectId) id: string) {
    return this.projectsService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @MinRole('admin')
  @Delete(':projectId')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('projectId', projectId) id: string) {
    return this.projectsService.remove(userId, id);
  }
}</code></pre>
<p>애플리케이션을 재시작하고 두 조직의 프로젝트를 6 번 나열하고, 둘 다의 일원으로 interleaved. <code>BOB</code>, <code>ACME</code> 및 <code>GLOBEX</code> 변수는 다음과 같이 설정됩니다. <a href="#/tutorials/multi-tenant-saas#try-it">↗ Try it</a></p>
<pre data-lang="bash"><code>$ for org in $ACME $ACME $GLOBEX $ACME $GLOBEX $GLOBEX; do curl -s -o /dev/null -w '%{http_code} ' localhost:3000/orgs/$org/projects -H "$BOB"; done
200 200 200 200 200 200</code></pre>
<p>애플리케이션의 로그에는 조직 당 한 줄이 있으며, 각 서비스의 구성자에서 조직의 첫 번째 요청에 따라 다음과 같은 줄이 있습니다.</p>
<pre data-lang="bash"><code>LOG [ProjectsService] Created for organization dcf74914-8aff-4ea0-938f-8054466e6e4b
LOG [ProjectsService] Created for organization a679e0ce-fb7c-449e-89d9-644c25f82783</code></pre>
<ul>
<li><strong>내구성 거품 위로.</strong> <code>ProjectsController</code>은 내구성이 뛰어난 프로바이더와 요청에 따라 다른 어떤 것도에 따라 내구성이 뛰어납니다. 따라서 내구성이 뛰어납니다: 조직 당 1개의 인스턴스, 조직의 첫 번째 요청에 따라 구축되어 내구성이 뛰어난 프로바이더가 설명합니다. 다른 관제사 및 서비스는 싱글턴을 체재합니다. 모든 요청에 따라 설계 된 모든 요구 사항에 따라 내구성이없는 요청면 프로바이더를 주입 한 프로바이더는 모든 요청면에 따라 달라집니다. <a href="#/fundamentals/injection-scopes#durable-providers">↗ Durable providers</a></li>
<li><strong>어떤 비용.</strong> 프로젝트 경로에 대한 모든 요청은 이제 <code>attach()</code>과 <code>Map</code> 조회를 실행하고 각 조직의 첫 번째 요청은 컨트롤러 및 서비스를 구축합니다. 요청시 서비스(공연 참조)는 모두 구축할 수 있습니다. 이 튜토리얼은 차이를 측정하지 않았습니다. <a href="#/fundamentals/injection-scopes#performance">↗ Performance</a></li>
<li><strong>생성자는 감시 전에 실행합니다.</strong> Nest는 요청면 컨트롤러와 의존성을 구축하기 전에 모든 경비를 실행합니다. UUID가 아닌 ID를 위해, 생성자는 404를 감시가 대답할 것입니다. 토큰이 없는 조직의 잘 형성된 ID를 위해, 또는 토큰 없이 요청을, 나무는 건축되고, 그 후 보호자는 요청을 거부합니다. 모자는 그런 나무가 얼마나 많은 경계를 덮습니다.</li>
<li><strong>나무는 캐시, 권한 부여 경계가 아닙니다.</strong> <code>OrganizationGuard</code>은 여전히 콜러가 조직을 사용할 수 있는지 결정합니다. 동일한 경로 매개 변수에서 전략을 읽습니다. 그들은 같은 것을 읽어야한다 : 한 나무에서 모든 조직을 넣어 전략과,이 튜토리얼의 끝에서 열성 테스트는 Bob이 글로브스의 URL을 통해 Acme의 프로젝트를 읽기 때문에, 그 글로브스의 회원이 그를 사용하도록합니다.</li>
<li><strong>사용자 또는 요청에 속한 것은 튼튼한 프로바이더로 간다.</strong> 조직의 모든 요청은 인스턴스를 공유하므로 필드는 다음 하나의 읽음이 무엇인지, 누구든지 그것을 보낼 수 있습니다. <code>remove()</code>로 사용자가 인수로 들어가는 것은 <code>@CurrentUser()</code>에서 배우의 ID를 갖게 되며, 이는 튼튼한 컨트롤러에서 처리되는 요청을 읽습니다. <code>REQUEST</code>는 내구성이 없는 요청면에서 HTTP 요청 자체이며, 유료로드의 필드가 지정되었지만, 생성자는 가드 전에 실행됩니다. <code>request.user</code>는 여전히 빈번하고 핸들러가 메소드를 호출하는 시간에 의해 설정됩니다.</li>
</ul>
<p>id를 전달하는 하나의 데이터베이스로 이전 섹션에서 쿼리를 범위를 설정 한 후, 모든 프로바이더는 싱글 톤을 유지합니다. 각 조직이 한 번 건물을 한 번에 한 번에 구축 할 수 있는 객체가 필요합니다. 연결 풀과 같은 조직의 자신의 데이터베이스에 동일한 생성기로 만들었습니다.</p>
<h2 id="never-lose-the-last-owner">마지막 소유자를 잃지 못합니다.</h2>
<p>소유자 및 관리자는 회원을 관리합니다. 규칙 :</p>
<ul>
<li>관리자는 회원과 관리자의 역할을 변경하고 제거합니다. 소유자 만 소유자 만 소유자는 소유자 만 변경하거나 소유자를 제거합니다.</li>
<li>조직은 항상 적어도 하나의 소유자가 있습니다.</li>
</ul>
<p>두 번째 규칙은 단단한 것입니다. 명백한 버전은 소유자를 계산하고, 2 개 이상의 경우만 데모합니다. 두 명의 주인이 두 명의 주인이 서로 얽히고 두 명의 주인이 닿지 않고 조직이 아무도 없습니다. <code>WHERE</code> 절에서 계산을 가진 조건 <code>UPDATE</code>은 어느 것을 도울 수 없습니다: 두 개의 문은 다른 행을 업데이트, 그래서 다른 동안 기다리지 않고, 각 하나는 여전히 두 명의 소유자를 볼 수 있습니다. 이 튜토리얼의 끝에서 테스트는 10 가지 레이스를 실행합니다. 아래 잠금없이, 10 조직의 9 또는 10은 소유자가없는 것을 끝내고, 모든 실행에서. <a href="#/tutorials/multi-tenant-saas#test-it">↗ test</a></p>
<p>수정은 회원을 만지고 하기 전에 조직의 행 잠금을 수행 합니다. 한 조직의 회원으로 변경하면 한 번에 실행되며, 각 사람은 이전의 것을 알 수 있습니다.</p>
<pre data-lang='typescript title="src/organizations/members.service"'><code>import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, exists, ne, or, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { alias } from 'drizzle-orm/pg-core';
import { audit } from '../audit/audit.js';
import { memberships, organizations, users } from '../database/schema.js';
import type { Membership, Role } from './membership.js';

const others = alias(memberships, 'others');

@Injectable()
export class MembersService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(orgId: string) {
    return this.db
      .select({ userId: users.id, email: users.email, role: memberships.role, joinedAt: memberships.createdAt })
      .from(memberships)
      .innerJoin(users, eq(users.id, memberships.userId))
      .where(eq(memberships.orgId, orgId))
      .orderBy(asc(users.email));
  }

  changeRole(actor: Membership, userId: string, role: Role) {
    return this.db.transaction(async (tx) =&gt; {
      const manager = await this.lock(tx, actor);
      if (role === 'owner' &amp;&amp; manager.role !== 'owner') {
        throw new ForbiddenException('Only owners can make owners');
      }
      const [member] = await tx
        .update(memberships)
        .set({ role })
        .where(
          and(
            this.manageable(manager, userId),
            // Demoting an owner needs another owner to stay.
            role === 'owner' ? undefined : this.leavesAnOwner(tx),
          ),
        )
        .returning();
      if (!member) {
        return this.refuse(tx, manager, userId);
      }
      await audit(tx, {
        orgId: actor.orgId,
        actorId: actor.userId,
        action: 'member.role_changed',
        data: { userId, role },
      });
      return member;
    });
  }

  remove(actor: Membership, userId: string) {
    return this.db.transaction(async (tx) =&gt; {
      const manager = await this.lock(tx, actor);
      const [member] = await tx
        .delete(memberships)
        .where(and(this.manageable(manager, userId), this.leavesAnOwner(tx)))
        .returning();
      if (!member) {
        return this.refuse(tx, manager, userId);
      }
      await audit(tx, { orgId: actor.orgId, actorId: actor.userId, action: 'member.removed', data: { userId } });
    });
  }

  /**
   * Locks the organization's row until the transaction ends, so changes to its
   * memberships run one at a time, each seeing the one before it. Returns the
   * actor's membership as it is now: the guard read it before the lock.
   */
  private async lock(tx: Pick&lt;NodePgDatabase, 'select'&gt;, actor: Membership): Promise&lt;Membership&gt; {
    await tx
      .select({ id: organizations.id })
      .from(organizations)
      .where(eq(organizations.id, actor.orgId))
      .for('update');
    // A statement of its own, so it sees what committed while it waited for the lock.
    const [current] = await tx
      .select({ role: memberships.role })
      .from(memberships)
      .where(and(eq(memberships.orgId, actor.orgId), eq(memberships.userId, actor.userId)));
    if (!current) {
      throw new NotFoundException('Organization not found');
    }
    if (current.role === 'member') {
      throw new ForbiddenException('Requires the admin role');
    }
    return { ...actor, role: current.role };
  }

  /** The member's row, if the actor may change it: admins change admins and members, owners anyone. */
  private manageable(actor: Membership, userId: string) {
    return and(
      eq(memberships.orgId, actor.orgId),
      eq(memberships.userId, userId),
      actor.role === 'owner' ? undefined : ne(memberships.role, 'owner'),
    );
  }

  /** True unless the row is the organization's last owner. */
  private leavesAnOwner(tx: Pick&lt;NodePgDatabase, 'select'&gt;) {
    return or(
      ne(memberships.role, 'owner'),
      exists(
        tx
          .select({ one: sql\`1\` })
          .from(others)
          .where(
            and(eq(others.orgId, memberships.orgId), eq(others.role, 'owner'), ne(others.userId, memberships.userId)),
          ),
      ),
    );
  }

  /** Why a change matched no row: 404, 403 or 409. */
  private async refuse(tx: Pick&lt;NodePgDatabase, 'select'&gt;, actor: Membership, userId: string): Promise&lt;never&gt; {
    const [member] = await tx
      .select({ role: memberships.role })
      .from(memberships)
      .where(and(eq(memberships.orgId, actor.orgId), eq(memberships.userId, userId)));
    if (!member) {
      throw new NotFoundException('Member not found');
    }
    if (member.role === 'owner' &amp;&amp; actor.role !== 'owner') {
      throw new ForbiddenException('Only owners can change owners');
    }
    throw new ConflictException('An organization needs at least one owner');
  }
}</code></pre>
<ul>
<li><code>lock()</code>은 모든 멤버십 변경에서 첫 번째 실행. 조직의 행에 <code>SELECT ... FOR UPDATE</code>는 동일한 조직의 두 번째 변경을 처음 하나의 커밋까지 기다립니다. 회원 변경은 잠금을 가져와 자신의 조직에만 : 읽기, 프로젝트 쓰기 및 기타 조직은 기다릴 수 없습니다.</li>
<li><strong>배우의 역할은 자물쇠 아래 다시 읽습니다.</strong> 요청이 시작될 때 가드가 읽고, 다른 변경은 나중에 배우를 철저히 제거할 수 있습니다. 가드의 사본으로, 3 명의 소유자와 조직에서, Ada는 Bob이 Ada를 데모하면서 밥을 제거 할 수 있으며 둘 다 성공할 수 있지만 두 주문은 허용하지 않습니다. PostgreSQL의 기본 고립 수준에서 각 진술은 시작하기 전에 필요한 데이터를 볼 수 있으므로 자물쇠가 그것을 열거 한 변경을 볼 수 있습니다. 관리자가 없거나 주인이 403을 얻지 못하고, 더 이상 회원이 404를 얻지 못하는 배우.</li>
<li>대상에 대한 규칙은 성명 <code>WHERE</code> 절에 있습니다. 현재 역할과 다른 소유자가 남아 있는지 여부. <code>UPDATE</code>는 자물쇠가 부여된 후 시작되므로 두 명의 소유자가 한 번에 두 번 단계로 진행하면 두 번째의 정복은 첫 번째의 정서적을 볼 수 있으며 두 번째 결정은 행이 변경되지 않습니다.</li>
<li>행 변경 없음: <code>refuse()</code> 왜, 같은 자물쇠 아래 읽기: 404 사용자가 회원이 아니었을 때, 403 관리자가 소유자를 만질 때, 409 변경이 소유자를 떠날 때.</li>
<li>감사 항목은 같은 거래로 변경 될 때만 작성됩니다. 거부 된 변경 기록은 아무것도 기록하고, 항목이 실패하면 변경 목록이 다시 나타납니다.</li>
</ul>
<pre data-lang='typescript title="src/organizations/members.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Patch, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { CurrentMembership, MinRole, type Membership } from './membership.js';
import { MembersService } from './members.service.js';
import { OrganizationGuard } from './organization.guard.js';
import { changeRoleSchema, type ChangeRoleDto } from './organizations.schemas.js';

const userId = { schema: z.uuid() };

@UseGuards(OrganizationGuard)
@Controller('orgs/:orgId/members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Get()
  findAll(@CurrentMembership() { orgId }: Membership) {
    return this.membersService.findAll(orgId);
  }

  @MinRole('admin')
  @Patch(':userId')
  changeRole(
    @CurrentMembership() actor: Membership,
    @Param('userId', userId) id: string,
    @Body({ schema: changeRoleSchema }) { role }: ChangeRoleDto,
  ) {
    return this.membersService.changeRole(actor, id, role);
  }

  @MinRole('admin')
  @Delete(':userId')
  @HttpCode(204)
  remove(@CurrentMembership() actor: Membership, @Param('userId', userId) id: string) {
    return this.membersService.remove(actor, id);
  }
}</code></pre>
<p>두 컨트롤러와 조직 모듈의 두 서비스 모두 등록:</p>
<pre data-lang='typescript title="src/organizations/organizations.module"'><code>import { Module } from '@nestjs/common';
import { MembersController } from './members.controller.js';
import { MembersService } from './members.service.js';
import { OrganizationsController } from './organizations.controller.js';
import { OrganizationsService } from './organizations.service.js';

@Module({
  controllers: [OrganizationsController, MembersController],
  providers: [OrganizationsService, MembersService],
})
export class OrganizationsModule {}</code></pre>
<h2 id="invite-members-by-email">이메일에 의해 Invite 회원</h2>
<p>관리자는 이메일 주소를 통해 누군가를 초대합니다. 초대 메일은 토큰과 링크를 보유하고, 서명된 사용자를 조직에 추가합니다. <a href="#/application/mail">@nestjs/mail</a>는 그것을 보냅니다. <code>LogMailTransport</code>로 루트 모듈 등록 <code>MailModule</code>, 모든 메일을 로그, 포함 링크, 대신 전송. <code>production</code>에서 SMTP 또는 이메일 API로 전환하여 <code>production</code> 쇼에서 전송; <code>NODE_ENV</code>가 <code>production</code>이고 운송이 개발 중 하나입니다 때 시작되는 단위 경고. <a href="#/application/mail#send-in-production">↗ Send in production</a></p>
<p>메일 클래스는 초대를 렌더링합니다. <code>html</code> 태그 템플릿을 사용하여 인라인을 작성하는 것이 작습니다. 모든 값이 삽입되어 <code>&lt;b&gt;Acme&lt;/b&gt;</code>라는 조직이 텍스트로 도착하지 않고 표시 할 수 있습니다.</p>
<pre data-lang='typescript title="src/invitations/invitation.mail"'><code>import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';

export interface InvitationMailData {
  organization: string;
  invitedBy: string;
  url: string;
}

@Injectable()
export class InvitationMail implements Mailable&lt;InvitationMailData&gt; {
  render({ organization, invitedBy, url }: InvitationMailData) {
    return {
      subject: \`Join \${organization}\`,
      // \`html\` escapes every value: an organization named &lt;script&gt; stays text.
      html: html\`
        &lt;p&gt;\${invitedBy} invited you to join \${organization}.&lt;/p&gt;
        &lt;p&gt;&lt;a href="\${url}"&gt;Accept the invitation&lt;/a&gt;&lt;/p&gt;
        &lt;p&gt;The link works once, within 7 days.&lt;/p&gt;
      \`,
    };
  }
}</code></pre>
<p>주소와 역할을 담당하고, 하나의 토큰을 링크에서 받아 들일 수 있습니다.</p>
<pre data-lang='typescript title="src/invitations/invitations.schemas"'><code>import { z } from 'zod';

export const createInvitationSchema = z.object({
  // Stored as users.email is, so the accepting user's address matches it.
  email: z.email().transform((email) =&gt; email.normalize('NFC').toLowerCase()),
  // Owners are made, not invited: see PATCH /orgs/:orgId/members/:userId.
  role: z.enum(['admin', 'member']).default('member'),
});
export type CreateInvitationDto = z.infer&lt;typeof createInvitationSchema&gt;;

export const acceptInvitationSchema = z.object({
  token: z.string().min(1).max(100),
});
export type AcceptInvitationDto = z.infer&lt;typeof acceptInvitationSchema&gt;;</code></pre>
<p>서비스 초대를 만들고 메일을 보내며, 누군가가 허용할 때 토큰을 지출합니다.</p>
<pre data-lang='typescript title="src/invitations/invitations.service"'><code>import { createHash, randomBytes } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Mailer } from '@nestjs/mail';
import { and, eq, gt } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import type { Env } from '../config.js';
import { invitations, memberships, organizations } from '../database/schema.js';
import type { Membership } from '../organizations/membership.js';
import type { User } from '../users/user.js';
import { InvitationMail } from './invitation.mail.js';
import type { CreateInvitationDto } from './invitations.schemas.js';

const TTL_MS = 7 * 24 * 60 * 60 * 1000;

const columns = {
  id: invitations.id,
  email: invitations.email,
  role: invitations.role,
  expiresAt: invitations.expiresAt,
  createdAt: invitations.createdAt,
};

const hash = (token: string) =&gt; createHash('sha256').update(token).digest('hex');

@Injectable()
export class InvitationsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly mailer: Mailer,
    private readonly config: ConfigService&lt;Env, true&gt;,
  ) {}

  async invite(actor: Membership, inviter: User, { email, role }: CreateInvitationDto) {
    const token = randomBytes(32).toString('base64url');
    const values = { role, tokenHash: hash(token), invitedBy: actor.userId, expiresAt: new Date(Date.now() + TTL_MS) };

    const { invitation, organization } = await this.db.transaction(async (tx) =&gt; {
      // Inviting the same address again replaces the token: the earlier link stops working.
      const [invitation] = await tx
        .insert(invitations)
        .values({ ...values, orgId: actor.orgId, email })
        .onConflictDoUpdate({
          target: [invitations.orgId, invitations.email],
          set: { ...values, createdAt: new Date() },
        })
        .returning(columns);
      const [organization] = await tx
        .select({ name: organizations.name })
        .from(organizations)
        .where(eq(organizations.id, actor.orgId));
      await audit(tx, { orgId: actor.orgId, actorId: actor.userId, action: 'invitation.sent', data: { email, role } });
      return { invitation, organization };
    });

    // After the commit, never inside the transaction: it would hold its connection
    // and locks for as long as the mail server takes to answer.
    const url = new URL('/invitations/accept', this.config.get('APP_URL', { infer: true }));
    url.searchParams.set('token', token);
    await this.mailer.send(InvitationMail, {
      to: email,
      data: { organization: organization.name, invitedBy: inviter.email, url: url.href },
    });
    return invitation;
  }

  /** Spends the token: the signed-in user joins the organization it was sent for. */
  accept(user: User, token: string) {
    return this.db.transaction(async (tx) =&gt; {
      // Taking the invitation is the first statement: of two requests with the same
      // token, one deletes the row and the other finds nothing.
      const [invitation] = await tx
        .delete(invitations)
        .where(
          and(
            eq(invitations.tokenHash, hash(token)),
            // Only for the address it was sent to, so a forwarded link is useless.
            eq(invitations.email, user.email),
            gt(invitations.expiresAt, new Date()),
          ),
        )
        .returning();
      if (!invitation) {
        throw new NotFoundException('Invitation not found or expired');
      }
      // Already a member: keep the role they have.
      const [joined] = await tx
        .insert(memberships)
        .values({ orgId: invitation.orgId, userId: user.id, role: invitation.role })
        .onConflictDoNothing()
        .returning();
      if (joined) {
        await audit(tx, {
          orgId: invitation.orgId,
          actorId: user.id,
          action: 'member.joined',
          data: { invitationId: invitation.id, role: invitation.role },
        });
      }
      const [membership] = await tx
        .select({ orgId: memberships.orgId, userId: memberships.userId, role: memberships.role })
        .from(memberships)
        .where(and(eq(memberships.orgId, invitation.orgId), eq(memberships.userId, user.id)));
      return membership;
    });
  }
}</code></pre>
<ul>
<li>토큰은 32 임의 바이트이며 SHA-256 만 저장됩니다. 토큰 자체는 우편 및 기타 다른 곳에서 존재합니다.</li>
<li>동일한 주소를 다시 초대하면 조직과 주소에 대한 upsert와 초대를 대체합니다. 이전 링크는 해시가 사라지기 때문에 작동 중지합니다.</li>
<li><strong>메일은 거래가 진행된 후 발송됩니다.</strong> 내부 전송은 트랜잭션을 열고 연결 및 잠금을 유지하고 메일 서버가 응답하는 데 걸리는 한. 전송이 실패하면 클라이언트는 오류와 초대가 존재하므로 다시 신선한 링크를 보내줍니다. 메일이 잃지 않아야 할 때, 대신 아웃 박스를 통해 보내면 주문이 진행되는 후 보내주세요. <a href="#/application/mail#send-after-the-order-commits">↗ Send after the order commits</a></li>
<li>수락은 <code>DELETE ... RETURNING</code>과 초대를 첫 번째 문으로 취합니다. 동일한 토큰과 두 가지 요청은 두 가지 행을 얻을 수 없습니다. 두 번째는 첫 번째 거래에 대한 대기, 그리고 그 다음 아무것도 찾을 수 없습니다. 토큰은 사용되지 않는 한 한 한 번 정확히 보냈다.</li>
<li><strong>초대는 주소에 대한 유일한 전송되었습니다.</strong> <code>DELETE</code>은 서명된 사용자의 이메일도 일치합니다. 앞으로의 링크는 다른 사람이 가입하고 초대를 보낼 수 없습니다. Expired 초대는 아무것도 일치합니다.</li>
<li>이미 회원이 당신의 역할을 유지했을 때 수락. <code>onConflictDoNothing()</code>는 회원으로 소유자를 돌리기보다는 기존 회원을 나타낸다.</li>
</ul>
<p>초대는 관리자가 걸립니다. 수락은 서명 된 사용자를 가지고 있으므로 경로는 <code>/orgs/:orgId</code> 밖에 있습니다.</p>
<pre data-lang='typescript title="src/invitations/invitations.controller"'><code>import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { CurrentMembership, MinRole, type Membership } from '../organizations/membership.js';
import { OrganizationGuard } from '../organizations/organization.guard.js';
import type { User } from '../users/user.js';
import {
  acceptInvitationSchema,
  createInvitationSchema,
  type AcceptInvitationDto,
  type CreateInvitationDto,
} from './invitations.schemas.js';
import { InvitationsService } from './invitations.service.js';

@Controller()
export class InvitationsController {
  constructor(private readonly invitationsService: InvitationsService) {}

  @UseGuards(OrganizationGuard)
  @MinRole('admin')
  @Post('orgs/:orgId/invitations')
  invite(
    @CurrentMembership() actor: Membership,
    @CurrentUser() user: User,
    @Body({ schema: createInvitationSchema }) dto: CreateInvitationDto,
  ) {
    return this.invitationsService.invite(actor, user, dto);
  }

  // No :orgId and no guard: the user isn't a member yet. The token says which organization.
  @Post('invitations/accept')
  @HttpCode(200)
  accept(@CurrentUser() user: User, @Body({ schema: acceptInvitationSchema }) { token }: AcceptInvitationDto) {
    return this.invitationsService.accept(user, token);
  }
}</code></pre>
<p>컨트롤러, 서비스 및 초대 모듈의 메일 클래스 등록 :</p>
<pre data-lang='typescript title="src/invitations/invitations.module"'><code>import { Module } from '@nestjs/common';
import { InvitationMail } from './invitation.mail.js';
import { InvitationsController } from './invitations.controller.js';
import { InvitationsService } from './invitations.service.js';

@Module({
  controllers: [InvitationsController],
  providers: [InvitationsService, InvitationMail],
})
export class InvitationsModule {}</code></pre>
<p><code>POST /orgs/:orgId/invitations</code>의 요청 체는 이메일 이름을 지정하므로 JWT 튜토리얼 <code>account</code> throttler는 초대 주소와 IP 주소 당 그것을 계산합니다. 관리자는 15 분에 한 주소 5 번 초대 할 수 있으며, 이는 얼마나 많은 메일 한 inbox가 당신에게 도착하는지 공정한 제한입니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>JWT 튜토리얼에서 Ada, Bob 및 Carol을 등록하고 액세스 토큰을 유지하십시오 (여기와 아래) :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ CAROL="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Ada는 Acme를 만들고 Bob은 Globex를 만듭니다. 각 사람은 생성 된 조직의 소유자입니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs -H "$ADA" --json '{"name":"Acme"}'
{"id":"1a01c225-98f1-405b-8603-91b4598b2862","name":"Acme","createdAt":"2026-11-19T22:02:34.959Z","role":"owner"}
$ curl localhost:3000/orgs -H "$BOB" --json '{"name":"Globex"}'
{"id":"3bde374d-da6b-496b-8ddc-5accb192b6ec","name":"Globex","createdAt":"2026-11-19T22:02:34.999Z","role":"owner"}
$ ACME=1a01c225-98f1-405b-8603-91b4598b2862
$ GLOBEX=3bde374d-da6b-496b-8ddc-5accb192b6ec</code></pre>
<p>Ada는 Acme에 프로젝트를 추가합니다. Bob의 경우 Acme는 존재하지 않으며, Globex의 경로에서 Acme의 프로젝트는 없습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs/$ACME/projects -H "$ADA" --json '{"name":"Website redesign"}'
{"id":"49b827a9-2fca-403b-bb6e-d31a461fa796","orgId":"1a01c225-98f1-405b-8603-91b4598b2862","name":"Website redesign","description":"","createdAt":"2026-11-19T22:02:35.036Z","updatedAt":"2026-11-19T22:02:35.036Z"}
$ PROJECT=49b827a9-2fca-403b-bb6e-d31a461fa796
$ curl -i localhost:3000/orgs/$ACME/projects -H "$BOB"
HTTP/1.1 404 Not Found
{"message":"Organization not found","error":"Not Found","statusCode":404}
$ curl localhost:3000/orgs/$GLOBEX/projects/$PROJECT -H "$BOB"
{"message":"Project not found","error":"Not Found","statusCode":404}
$ curl localhost:3000/orgs/not-a-uuid/projects -H "$BOB"
{"message":"Organization not found","error":"Not Found","statusCode":404}</code></pre>
<p>Ada는 관리자로 밥을 초대하고, Carol는 회원으로. 응답은 토큰을 포함하지 않습니다; 메일 만:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs/$ACME/invitations -H "$ADA" --json '{"email":"bob@example.com","role":"admin"}'
{"id":"7645d709-4b9d-4165-b0d3-f0ebfdd46451","email":"bob@example.com","role":"admin","expiresAt":"2026-11-26T22:02:35.113Z","createdAt":"2026-11-19T22:02:35.114Z"}
$ curl localhost:3000/orgs/$ACME/invitations -H "$ADA" --json '{"email":"carol@example.com"}'
{"id":"ccf6b16b-419d-43ca-b4c0-ddf073b89ffe","email":"carol@example.com","role":"member","expiresAt":"2026-11-26T22:02:35.138Z","createdAt":"2026-11-19T22:02:35.139Z"}</code></pre>
<p>이 애플리케이션의 로그는 <code>debug</code> 레벨의 텍스트 부분과 각 메일을 보여줍니다.</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Join Acme" to bob@example.com
DEBUG [LogMailTransport] ada@example.com invited you to join Acme.

Accept the invitation (http://localhost:5173/invitations/accept?token=CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4)

The link works once, within 7 days.</code></pre>
<p>Carol은 Bob의 링크를 사용할 수 없습니다. Bob은 한 번에 한 번에 사용할 수 있습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/invitations/accept -H "$CAROL" --json '{"token":"CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4"}'
{"message":"Invitation not found or expired","error":"Not Found","statusCode":404}
$ curl localhost:3000/invitations/accept -H "$BOB" --json '{"token":"CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4"}'
{"orgId":"1a01c225-98f1-405b-8603-91b4598b2862","userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f","role":"admin"}
$ curl localhost:3000/invitations/accept -H "$BOB" --json '{"token":"CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4"}'
{"message":"Invitation not found or expired","error":"Not Found","statusCode":404}
$ curl localhost:3000/orgs -H "$BOB"
[{"id":"1a01c225-98f1-405b-8603-91b4598b2862","name":"Acme","createdAt":"2026-11-19T22:02:34.959Z","role":"admin"},{"id":"3bde374d-da6b-496b-8ddc-5accb192b6ec","name":"Globex","createdAt":"2026-11-19T22:02:34.999Z","role":"owner"}]</code></pre>
<p>Carol은 초대를 동일한 방식으로 받아들입니다. 회원으로, 그녀는 회원을보고, 누구에게도 초대 할 수 없습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs/$ACME/members -H "$CAROL"
[{"userId":"e506ea03-5119-42d3-ad94-8c07e4a9f7c5","email":"ada@example.com","role":"owner","joinedAt":"2026-11-19T22:02:34.959Z"},{"userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f","email":"bob@example.com","role":"admin","joinedAt":"2026-11-19T22:02:36.215Z"},{"userId":"b25e382d-62c2-47c5-8f58-3680c6af6dc1","email":"carol@example.com","role":"member","joinedAt":"2026-11-19T22:02:36.266Z"}]
$ curl localhost:3000/orgs/$ACME/invitations -H "$CAROL" --json '{"email":"dave@example.com"}'
{"message":"Requires the admin role","error":"Forbidden","statusCode":403}
$ ADA_ID=e506ea03-5119-42d3-ad94-8c07e4a9f7c5
$ BOB_ID=da02b285-ec5c-419e-a6e4-9efaa8e3d87f
$ CAROL_ID=b25e382d-62c2-47c5-8f58-3680c6af6dc1</code></pre>
<p>Bob, 관리자, 소유자 또는 터치 하나 할 수 없습니다. Ada, 유일한 소유자, 다른 것까지 단계 아래로 할 수 없습니다 :</p>
<pre data-lang="bash"><code>$ curl -X PATCH localhost:3000/orgs/$ACME/members/$CAROL_ID -H "$BOB" --json '{"role":"owner"}'
{"message":"Only owners can make owners","error":"Forbidden","statusCode":403}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$ADA_ID -H "$BOB" --json '{"role":"member"}'
{"message":"Only owners can change owners","error":"Forbidden","statusCode":403}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$ADA_ID -H "$ADA" --json '{"role":"admin"}'
{"message":"An organization needs at least one owner","error":"Conflict","statusCode":409}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$BOB_ID -H "$ADA" --json '{"role":"owner"}'
{"orgId":"1a01c225-98f1-405b-8603-91b4598b2862","userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f","role":"owner","createdAt":"2026-11-19T22:02:36.215Z"}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$ADA_ID -H "$ADA" --json '{"role":"admin"}'
{"orgId":"1a01c225-98f1-405b-8603-91b4598b2862","userId":"e506ea03-5119-42d3-ad94-8c07e4a9f7c5","role":"admin","createdAt":"2026-11-19T22:02:34.959Z"}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$BOB_ID -H "$BOB" --json '{"role":"admin"}'
{"message":"An organization needs at least one owner","error":"Conflict","statusCode":409}</code></pre>
<p>Bob, 이제 소유자, Carol을 제거, Ada, 관리자, 프로젝트 삭제 (일부 답변 <code>204 No Content</code>). 감사 로그는 모든 변경, 최신 첫째, 그리고 거부 된 요청에 대한 아무것도:</p>
<pre data-lang="bash"><code>$ curl -X DELETE localhost:3000/orgs/$ACME/members/$CAROL_ID -H "$BOB"
$ curl -X DELETE localhost:3000/orgs/$ACME/projects/$PROJECT -H "$ADA"
$ curl -s localhost:3000/orgs/$ACME/audit-events -H "$BOB" | jq -c '.[] | {action, data}'
{"action":"project.deleted","data":{"name":"Website redesign","projectId":"49b827a9-2fca-403b-bb6e-d31a461fa796"}}
{"action":"member.removed","data":{"userId":"b25e382d-62c2-47c5-8f58-3680c6af6dc1"}}
{"action":"member.role_changed","data":{"role":"admin","userId":"e506ea03-5119-42d3-ad94-8c07e4a9f7c5"}}
{"action":"member.role_changed","data":{"role":"owner","userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f"}}
{"action":"member.joined","data":{"role":"member","invitationId":"ccf6b16b-419d-43ca-b4c0-ddf073b89ffe"}}
{"action":"member.joined","data":{"role":"admin","invitationId":"7645d709-4b9d-4165-b0d3-f0ebfdd46451"}}
{"action":"invitation.sent","data":{"role":"member","email":"carol@example.com"}}
{"action":"invitation.sent","data":{"role":"admin","email":"bob@example.com"}}
{"action":"organization.created","data":{"name":"Acme"}}</code></pre>
<p>각 항목은 <code>id</code>, <code>orgId</code>, <code>actorId</code>의 변경을 만든, <code>createdAt</code>.</p>
<h2 id="test-it">테스트</h2>
<p>여기에 중요 한 보증은 약 10 종족과 인종: 하나의 조직의 구성원은 다른 사람의 아무것도 얻을, 초대는 한 번 보냈다, 두 명의 소유자는 소유자와 조직으로 아래로 단계 수 없습니다. PGlite와 같은 인 처리 데이터베이스는 단일 연결이 있으며, 요청이 정말 레이스가없는 경우, 이 <a href="#/application/mail#testing">테스트</a>는 실제 PostgreSQL 서버와 연결 풀을 통해 실행되는 <code>app.inject()</code> 전송 요청을 동시에 실행합니다. 메일 수송은 <code>InMemoryMailTransport</code>로 대체됩니다. 메일을 수신하는 것을 유지하므로 시험은 초대의 링크를 따를 수 있습니다 (메일 장에서 테스트 참조) :</p>
<pre data-lang='typescript title="test/organizations.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { Logger } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { and, eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { auditEvents, memberships } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so concurrent requests really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('SaaS API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  const mailbox = new InMemoryMailTransport();
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, organizations, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      // Keeps the mails, so the test can follow the invitation link.
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, and returns their id and a function that sends requests as them. */
  async function signUp(name: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email: \`\${name}@example.com\`, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user gets one of their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    const headers = { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    const me = await app.inject({ method: 'GET', url: '/me', headers });
    const send = (method: 'GET' | 'POST' | 'PATCH' | 'DELETE', url: string, payload?: object) =&gt;
      app.inject({ method, url, headers, payload });
    return { id: me.json&lt;{ id: string }&gt;().id, send };
  }

  async function createOrganization(owner: Awaited&lt;ReturnType&lt;typeof signUp&gt;&gt;, name: string) {
    const res = await owner.send('POST', '/orgs', { name });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string }&gt;().id;
  }

  it("keeps each organization's data to its members", async () =&gt; {
    const ada = await signUp('ada');
    const bob = await signUp('bob');
    const acme = await createOrganization(ada, 'Acme');
    const globex = await createOrganization(bob, 'Globex');
    const project = (await ada.send('POST', \`/orgs/\${acme}/projects\`, { name: 'Roadmap' })).json&lt;{ id: string }&gt;();

    // Through Acme's routes: Bob isn't a member, so Acme doesn't exist for him.
    for (const path of ['/members', '/projects', \`/projects/\${project.id}\`, '/audit-events']) {
      expect((await bob.send('GET', \`/orgs/\${acme}\${path}\`)).statusCode).toBe(404);
    }
    // Through his own organization's routes: the WHERE clause doesn't find Acme's project.
    expect((await bob.send('GET', \`/orgs/\${globex}/projects/\${project.id}\`)).statusCode).toBe(404);
    expect((await bob.send('DELETE', \`/orgs/\${globex}/projects/\${project.id}\`)).statusCode).toBe(404);
    expect((await bob.send('GET', '/orgs/not-a-uuid/projects')).statusCode).toBe(404);

    expect((await ada.send('GET', \`/orgs/\${acme}/projects/\${project.id}\`)).json()).toMatchObject({ name: 'Roadmap' });
  });

  /** The organizations a ProjectsService was created for, while \`run\` ran. */
  async function projectsServicesCreated(run: () =&gt; Promise&lt;unknown&gt;) {
    const log = vi.spyOn(Logger.prototype, 'log');
    try {
      await run();
      return log.mock.calls.map(([message]) =&gt; String(message)).filter((m) =&gt; m.startsWith('Created for organization'));
    } finally {
      log.mockRestore();
    }
  }

  it('builds one ProjectsService per organization, and reuses it', async () =&gt; {
    const ada = await signUp('ada-durable');
    const initech = await createOrganization(ada, 'Initech');

    const created = await projectsServicesCreated(() =&gt;
      Promise.all(Array.from({ length: 5 }, () =&gt; ada.send('GET', \`/orgs/\${initech}/projects\`))),
    );

    expect(created).toEqual([\`Created for organization \${initech}\`]);
  });

  it("never serves one organization's requests from another's instance", async () =&gt; {
    const ada = await signUp('ada-two-orgs');
    const [hooli, piedPiper] = await Promise.all([
      createOrganization(ada, 'Hooli'),
      createOrganization(ada, 'Pied Piper'),
    ]);

    // Interleaved, at the same time: five projects in each organization.
    const created = await projectsServicesCreated(() =&gt;
      Promise.all(
        Array.from({ length: 10 }, (_, i) =&gt;
          ada.send('POST', \`/orgs/\${i % 2 ? piedPiper : hooli}/projects\`, { name: \`Project \${i}\` }),
        ),
      ),
    );

    expect(created.sort()).toEqual([hooli, piedPiper].sort().map((id) =&gt; \`Created for organization \${id}\`));
    for (const orgId of [hooli, piedPiper]) {
      const list = (await ada.send('GET', \`/orgs/\${orgId}/projects\`)).json&lt;{ orgId: string }[]&gt;();
      expect(list).toHaveLength(5);
      expect(list.every((project) =&gt; project.orgId === orgId)).toBe(true);
    }
  });

  it('invites by email, with a link that works once, for its recipient only', async () =&gt; {
    const ada = await signUp('ada-inviter');
    const carol = await signUp('carol');
    const dave = await signUp('dave');
    const acme = await createOrganization(ada, 'Acme');

    expect((await ada.send('POST', \`/orgs/\${acme}/invitations\`, { email: 'carol@example.com' })).statusCode).toBe(201);
    const mail = mailbox.assertSent({ to: 'carol@example.com', subject: 'Join Acme' });
    const token = mail.link('/invitations/accept').searchParams.get('token');

    // Someone the link was forwarded to can't use it.
    expect((await dave.send('POST', '/invitations/accept', { token })).statusCode).toBe(404);
    // Accepted twice at once: one request spends the token.
    const results = await Promise.all([1, 2].map(() =&gt; carol.send('POST', '/invitations/accept', { token })));
    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([200, 404]);

    expect((await carol.send('GET', \`/orgs/\${acme}/projects\`)).statusCode).toBe(200);
    // A member doesn't invite, delete projects or change roles.
    expect((await carol.send('POST', \`/orgs/\${acme}/invitations\`, { email: 'eve@example.com' })).statusCode).toBe(403);
    expect((await carol.send('PATCH', \`/orgs/\${acme}/members/\${carol.id}\`, { role: 'admin' })).statusCode).toBe(403);
  });

  it('never leaves an organization without an owner', async () =&gt; {
    const ada = await signUp('ada-owner');
    const bob = await signUp('bob-owner');
    // Ten organizations, each with two owners who step down at the same moment.
    const orgs = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; createOrganization(ada, \`Org \${i}\`)));
    await db.insert(memberships).values(orgs.map((orgId) =&gt; ({ orgId, userId: bob.id, role: 'owner' as const })));

    const results = await Promise.all(
      orgs.flatMap((orgId) =&gt; [
        ada.send('PATCH', \`/orgs/\${orgId}/members/\${ada.id}\`, { role: 'admin' }),
        bob.send('PATCH', \`/orgs/\${orgId}/members/\${bob.id}\`, { role: 'admin' }),
      ]),
    );

    for (const [i, orgId] of orgs.entries()) {
      expect([results[2 * i].statusCode, results[2 * i + 1].statusCode].sort()).toEqual([200, 409]);
      const owners = await db
        .select()
        .from(memberships)
        .where(and(eq(memberships.orgId, orgId), eq(memberships.role, 'owner')));
      expect(owners).toHaveLength(1);
      // The refused demotion wrote nothing to the audit log.
      const changes = await db
        .select()
        .from(auditEvents)
        .where(and(eq(auditEvents.orgId, orgId), eq(auditEvents.action, 'member.role_changed')));
      expect(changes).toHaveLength(1);
    }
  });
  it('lets only current owners change owners', async () =&gt; {
    const ada = await signUp('ada-third');
    const bob = await signUp('bob-third');
    const carol = await signUp('carol-third');
    // Ten organizations with three owners each. Ada removes Bob while Bob demotes Ada.
    const orgs = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; createOrganization(ada, \`Trio \${i}\`)));
    await db
      .insert(memberships)
      .values(orgs.flatMap((orgId) =&gt; [bob.id, carol.id].map((userId) =&gt; ({ orgId, userId, role: 'owner' as const }))));

    const results = await Promise.all(
      orgs.flatMap((orgId) =&gt; [
        ada.send('DELETE', \`/orgs/\${orgId}/members/\${bob.id}\`),
        bob.send('PATCH', \`/orgs/\${orgId}/members/\${ada.id}\`, { role: 'member' }),
      ]),
    );

    // Whichever ran second was no longer allowed to: Bob had been removed, or Ada demoted.
    for (const [i] of orgs.entries()) {
      const statuses = [results[2 * i].statusCode, results[2 * i + 1].statusCode];
      expect(statuses.filter((status) =&gt; status &lt; 300)).toHaveLength(1);
    }
  });
});</code></pre>
<ul>
<li><strong>10개의 시험은 두 가지 방법을 안으로 삼습니다.</strong> Acme의 URL을 통해, 가드가 밥을 멈춥니다. 자신의 조직의 URL을 통해, 감시는 그를에서하자, 뿐만 아니라 <code>WHERE</code> 절은 그를 사이에 서서 Acme의 프로젝트.</li>
<li><code>Logger</code>: 5개의 요청은 1개의 조직을 위한 1개의, 그리고 2개의 조직을 위한 10개의 개 개 개 개 개가 각각 하나씩 창조한 서비스를 계산하고, 각 조직의 프로젝트가 그 자신의 것을 체재하는 동안, 각 조직의 프로젝트에 의하여 생성하는 동안. <code>ProjectsService</code> 요청을 만들지 만 내구성이 없으며 요청 당 하나의 서비스로 실패합니다.</li>
<li>레이스 테스트는 한 번에 10 개의 레이스를 실행, 조직 당 두 개의 요청. 첫 번째, 두 주인이 아래로 단계; 테스트 다음 데이터베이스를 확인: 각에서 왼쪽 한 소유자, 그리고 일어난 하나의 토론에 대한 감사 항목. 두 번째에서, Ada는 Bob demotes Ada를 제거, 캐롤과 함께 세 번째 소유자, 그래서 배우의 역할의 재읽을 수 두 번째 요청을 중지.</li>
<li>추가 소유자 회원은 직접 삽입되어 한 문장에서 레이스를 설정합니다. 모든 테스트 체크는 API를 통해 이동합니다.</li>
</ul>
<p>자신의 데이터베이스를 작성, 테스트가 테이블을 압수하고, 그들을 실행하기 때문에. JWT 튜토리얼의 새로 고침 토큰 저장소 테스트는 여기에 변경되지 않고, 같은 데이터베이스의 모든 파일 truncate 테이블을 실행하므로 다른 후 하나를 실행하십시오. <a href="#/tutorials/rest-api-jwt-authentication#test-it">↗ refresh-token store test</a></p>
<pre data-lang="bash"><code>$ docker exec saas-db psql -U postgres -c "CREATE DATABASE saas_test"
$ TEST_DATABASE_URL=postgres://postgres:saas@localhost:5432/saas_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  11 passed (11)</code></pre>
<p><code>lock()</code>에서 <code>FOR UPDATE</code>을 제거하고, 두 인종 테스트가 실패했습니다. 두 소유자는 아래로 단계와 10 조직의 9 또는 10은 소유자가없는 것을 남깁니다. 잠금을 유지하지만 한 <code>lock()</code>의 대신 가드의 역할을 사용, 두 번째 테스트 실패 : 밥이 제거되고, Ada는 그 어쨌든 데모됩니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 특히 멀티텐트 백엔드를 위해: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>조직 ID 뒤에 모든 10ant 소유한 쿼리를 넣으십시오.</strong> 이 튜토리얼의 규칙은 id가 회원으로부터 보호가로드되거나, 경로 매개 변수에 대한 내장 된 튼튼한 프로바이더로부터 보호가 검사되고, 모든 진술의 <code>WHERE</code> 항목으로 이동합니다. 새로운 쿼리를 검토하고, 모든 새로운 리소스에 대한 10ant 테스트와 같은 테스트를 유지합니다.</li>
<li><strong>방어의 두 번째 줄로 보안을 고려하십시오.</strong> PostgreSQL은 <code>WHERE</code> 항목을 잊어 버린 쿼리에 다른 열의 행을 거부 할 수 있으며 <code>org_id</code>에 대한 정책이있어 트랜잭션 (<code>set_config('app.org_id', ..., true)</code>) 당 코드 세트를 설정하는 것을 읽습니다. Superusers는 그것을 우회하고, 그래서 테이블이 그것을 강제하지 않는 테이블의 소유자를, 그래서 애플리케이션은 그 자신의 역할로 연결. Row 보안 정책을 참조하십시오. <a href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html">↗ Row security policies</a></li>
<li><strong>회원 확인 후, 취소 당 수수료 제한.</strong> throttler의 가드는 글로벌이므로 <code>OrganizationGuard</code> 이전에 실행되며 인증 전에는 실행됩니다. URL의 <code>:orgId</code>가 키운 스로틀러 트래커는 누구나, 회원 또는 아니, 조직의 예산을 사용합니다. 회원이 알려지는 조직 당 조사: 가드 또는 서비스에, 모든 인스턴스에 의해 공유된 상점과 함께.</li>
<li><strong>실제 교통과 초대를 보내면, 그 때 아웃 박스를 통해 손실되지 않습니다.</strong> <code>LogMailTransport</code>은 로그에 초대 링크를 작성; 로그 발송하고 보관, 그래서 개발 전용입니다. 프로덕션에서 보내기를 참조하고 주문이 투입 된 후 보내. <a href="#/application/mail#send-in-production">↗ Send in production</a> <a href="#/application/mail#send-after-the-order-commits">↗ Send after the order commits</a></li>
<li>만료 된 초대를 삭제합니다. 받아 들일 수 있지만 테이블에 머물 수 있습니다. <a href="#/application/task-scheduling">@nestjs/schedule</a>의 일일 작업은 <code>expires_at</code>의 행을 삭제하는 것이 충분합니다.</li>
<li><strong>감사 로그 append-only를 유지하십시오.</strong> 앱 업데이트 및 삭제 취소 이벤트에 아무것도 없습니다. <code>INSERT</code>과 <code>SELECT</code>는 <code>audit_events</code>에서만 애플리케이션의 데이터베이스 역할을 부여하므로 버그 또는 도난 연결은 기록을 다시 작성할 수 없습니다.</li>
<li><strong>회원 거래를 단축하십시오.</strong> 그들은 그들이 커밋 때까지 조직의 잠금을 보유. 아무것도 그들에 게 기다리고 있지만 데이터베이스, 그리고 초대 메일은 커밋 후 진행; 그 방법을 유지.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 스팬의 추적, SQL 문이 포함되어 있는 모든 요청을 기록합니다. <strong>사용자</strong> 및 임계인이 영향을 미치는지 확인하려면 <code>getUserId</code> 옵션은 사용자 활동 (텔레메틱스가있는 Associating 사용자 참조)과 <code>TracerService</code>에 추가 된 요청의 스팬에 태그를 삽입하고 대시보드 (태그 및 사용자 정의 속성 참조)에서 조직 ID를 만듭니다. <a href="#/observability/sdk#associating-users-with-telemetry">↗ Associating users with telemetry</a> <a href="#/observability/sdk#tags-and-custom-attributes">↗ Tags and custom attributes</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>역할의 미세 권한, 기록 : 권한. <a href="#/security/authorization">↗ 인가</a></li>
<li>요청 외부의 retries와 함께 <a href="#/application/queues">큐</a>에서 초대를 보내 : <a href="#/application/mail">메일</a> 및 큐.</li>
<li>Google과 회원 가입하거나 회사의 Microsoft 디렉터리와 함께하십시오. <a href="#/security/authentication#add-sign-in-with-google">인증</a>.</li>
<li>생산에 있는 지속적 활동, 느린 경로 및 오류를 보십시오: <a href="#/observability/overview">Observability</a>.</li>
<li>동일한 기반에 전자 상거래 백엔드를 구축하십시오. 전자 상거래 백엔드는. <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend</a></li>
</ul>
`,
  en: `<p>Build a multi-tenant SaaS backend in Node.js with NestJS and PostgreSQL: organizations, roles, email invitations, and every query scoped to its tenant.</p>
<p>The application has organizations that users create and join, members with the roles owner, admin and member, and projects that belong to one organization and that nobody outside it can see. A multi-tenant backend is ordinary CRUD with one rule that must never break: a request only ever touches the data of its own tenant. This tutorial spends its time on that rule, and on the few places where getting it right takes more than a <code>WHERE</code> clause: invitations, role changes, and the last owner of an organization.</p>
<p>By the end, the API will:</p>
<ul>
<li>Take the organization from the route, as in <code>/orgs/:orgId/projects</code>, and check the caller's membership once per request, in a guard that answers 404 to anyone who isn't a member.</li>
<li>Put the organization's id in the <code>WHERE</code> clause of every query, so an id from another tenant finds nothing.</li>
<li>Invite people by email with <a href="#/application/mail"><code>@nestjs/mail</code></a>, through links that work once, and only for the address they were sent to.</li>
<li>Change roles and remove members with conditional statements, so an organization never loses its last owner, even when two owners step down at the same moment.</li>
<li>Record every change to an organization's members and invitations, and every deleted project, in an audit log, in the same transaction as the change.</li>
<li>Build the projects' service once per organization, in a durable DI sub-tree, with the organization's id fixed when it's created.</li>
<li>Prove the tenant boundary and the last-owner rule in tests against PostgreSQL.</li>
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
<td><a href="#/tutorials/multi-tenant-saas#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>POST /orgs</code>, <code>GET /orgs</code>, <code>GET /orgs/:orgId/audit-events</code></td>
<td><a href="#/tutorials/multi-tenant-saas#create-organizations">Create organizations</a></td>
</tr>
<tr>
<td><code>GET /orgs/:orgId/projects</code>, <code>POST /orgs/:orgId/projects</code>, <code>GET /orgs/:orgId/projects/:projectId</code>, <code>DELETE /orgs/:orgId/projects/:projectId</code></td>
<td><a href="#/tutorials/multi-tenant-saas#scope-every-query-to-the-organization">Scope every query to the organization</a></td>
</tr>
<tr>
<td><code>GET /orgs/:orgId/members</code>, <code>PATCH /orgs/:orgId/members/:userId</code>, <code>DELETE /orgs/:orgId/members/:userId</code></td>
<td><a href="#/tutorials/multi-tenant-saas#never-lose-the-last-owner">Never lose the last owner</a></td>
</tr>
<tr>
<td><code>POST /orgs/:orgId/invitations</code>, <code>POST /invitations/accept</code></td>
<td><a href="#/tutorials/multi-tenant-saas#invite-members-by-email">Invite members by email</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-multi-tenant-saas">nestjs/example-multi-tenant-saas</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <code>@nestjs/mail</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new saas-api --minimal
$ cd saas-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/mail @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/main.ts</code>, <code>drizzle.config.ts</code> and <code>vitest.config.e2e.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code> and <code>src/health/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out <code>src/notes/</code> and the JWT tutorial's <code>drizzle/</code> folder: this application's first migration comes from its own schema, in the next section. Rename the notes to the new application where they're named: the <code>realm</code> in <code>JwtAuth</code> and the title of the OpenAPI document in <code>main.ts</code>. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Start a PostgreSQL server with a database of the application's own:</p>
<pre data-lang="bash"><code>$ docker run -d --name saas-db -e POSTGRES_PASSWORD=saas -e POSTGRES_DB=saas -p 5432:5432 postgres:17</code></pre>
<p>Add its URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:saas@localhost:5432/saas
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>Invitation emails link to your frontend, so the configuration gains its address:</p>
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
  // Where the frontend lives: invitation links point there.
  APP_URL: z.url().default('http://localhost:5173'),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>The root module is the JWT tutorial's, with this tutorial's feature modules, the mail module, which <a href="#/tutorials/multi-tenant-saas#invite-members-by-email">Invite members by email</a> explains, and a strategy for durable providers, which <a href="#/tutorials/multi-tenant-saas#give-each-organization-its-own-di-sub-tree">Give each organization its own DI sub-tree</a> explains:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe, type OnModuleInit } from '@nestjs/common';
import { APP_GUARD, APP_PIPE, ContextIdFactory } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { LogMailTransport, MailModule } from '@nestjs/mail';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { InvitationsModule } from './invitations/invitations.module.js';
import { OrganizationsModule } from './organizations/organizations.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { OrganizationContextIdStrategy } from './tenancy/organization-context-id.strategy.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'saas-api',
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
          issuer: 'saas-api',
          audience: 'saas-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    MailModule.forRoot({
      // Development: logs each mail, its links included, instead of sending it.
      transport: new LogMailTransport(),
      from: 'SaaS API &lt;no-reply@example.com&gt;',
    }),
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
    OrganizationsModule,
    ProjectsModule,
    InvitationsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule implements OnModuleInit {
  onModuleInit() {
    // Before the first request: one DI sub-tree per organization, for durable providers.
    ContextIdFactory.apply(new OrganizationContextIdStrategy());
  }
}</code></pre>
<h2 id="design-the-schema">Design the schema</h2>
<p>The whole schema, in one file. The users and refresh tokens are the JWT tutorial's:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, primaryKey, text, timestamp, unique, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const organizations = pgTable('organizations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

// Who belongs to which organization, and as what.
export const memberships = pgTable(
  'memberships',
  {
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    role: text('role', { enum: ['owner', 'admin', 'member'] }).notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // What the guard looks up on every request.
    primaryKey({ columns: [table.orgId, table.userId] }),
    // "My organizations".
    index('memberships_user_id_idx').on(table.userId),
  ],
);

export const invitations = pgTable(
  'invitations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    email: text('email').notNull(),
    role: text('role', { enum: ['admin', 'member'] }).notNull(),
    // The SHA-256 of the token in the link: a copy of this table invites nobody.
    tokenHash: text('token_hash').notNull().unique(),
    invitedBy: uuid('invited_by')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    expiresAt: at('expires_at').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  // One open invitation per address and organization: inviting again replaces it.
  (table) =&gt; [unique('invitations_org_id_email_key').on(table.orgId, table.email)],
);

export const projects = pgTable(
  'projects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    description: text('description').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('projects_org_id_created_at_idx').on(table.orgId, table.createdAt)],
);

// Who changed what, written in the same transaction as the change.
export const auditEvents = pgTable(
  'audit_events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orgId: uuid('org_id')
      .notNull()
      .references(() =&gt; organizations.id, { onDelete: 'cascade' }),
    actorId: uuid('actor_id')
      .notNull()
      .references(() =&gt; users.id),
    action: text('action').notNull(),
    data: jsonb('data').$type&lt;Record&lt;string, unknown&gt;&gt;().notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('audit_events_org_id_created_at_idx').on(table.orgId, table.createdAt)],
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

export type Role = (typeof memberships.$inferSelect)['role'];
export type Project = typeof projects.$inferSelect;</code></pre>
<ul>
<li><strong>A membership is keyed by organization and user.</strong> The guard in the next section looks one up on every request, and that's a primary-key read. A user can't belong to an organization twice.</li>
<li><strong>Every table a tenant owns has an <code>org_id</code>, and its index starts with it.</strong> Every query of those tables filters on it, so every query can use the index.</li>
<li><strong>Invitations store a hash of their token</strong>, as the JWT tutorial's refresh tokens do. Someone who reads the table, or a backup of it, can't accept an invitation with what they find there.</li>
<li><strong>The audit log is a table like the others</strong>, written by the same transactions as the changes it records.</li>
<li><strong>Deleting an organization cascades</strong> to its memberships, projects, invitations and audit events. Nothing in this tutorial deletes one, but when you add it, nothing of the tenant is left behind.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=saas
$ npx drizzle-kit migrate</code></pre>
<h2 id="resolve-the-organization-from-the-route">Resolve the organization from the route</h2>
<p>Every route that belongs to an organization has its id in the path: <code>/orgs/:orgId/projects</code>, <code>/orgs/:orgId/members</code>. Before any of them runs, something has to answer two questions: is the signed-in user a member of that organization, and is their role enough for this route? A <a href="#/guards">guard</a> answers both, with one query, and leaves the answer on the request for the handler.</p>
<p>The membership's type, and two decorators to go with the guard. <code>@MinRole()</code> declares the lowest role a route accepts, as <a href="#/guards#setting-roles-per-handler">Setting roles per handler</a> describes, and <code>@CurrentMembership()</code> is a <a href="#/custom-decorators#param-decorators">param decorator</a> that injects what the guard loaded:</p>
<pre data-lang='typescript title="src/organizations/membership.ts"'><code>import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Role } from '../database/schema.js';

export type { Role };

/** The signed-in user's membership in the organization of the route. */
export interface Membership {
  orgId: string;
  userId: string;
  role: Role;
}

/** The lowest role a route accepts: \`@MinRole('admin')\` lets admins and owners in. */
export const MinRole = Reflector.createDecorator&lt;Role&gt;();

/** The membership that \`OrganizationGuard\` loaded for this request. */
export const CurrentMembership = createParamDecorator(
  (_data: unknown, context: ExecutionContext): Membership =&gt; context.switchToHttp().getRequest().membership,
);</code></pre>
<p>The guard looks up the membership for the route's <code>:orgId</code>, checks the role the route asks for, and leaves the membership on the request:</p>
<pre data-lang='typescript title="src/organizations/organization.guard"'><code>import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { z } from 'zod';
import { memberships } from '../database/schema.js';
import type { User } from '../users/user.js';
import { MinRole, type Membership, type Role } from './membership.js';

const rank: Record&lt;Role, number&gt; = { member: 1, admin: 2, owner: 3 };
const uuid = z.uuid();

/** Resolves \`:orgId\` to the signed-in user's membership, once per request. */
@Injectable()
export class OrganizationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    const request = context
      .switchToHttp()
      .getRequest&lt;{ params: { orgId?: string }; user: User; membership?: Membership }&gt;();
    const orgId = request.params.orgId;
    // Guards run before pipes, so the id isn't validated yet.
    if (!uuid.safeParse(orgId).success) {
      throw notFound();
    }
    const [membership] = await this.db
      .select({ orgId: memberships.orgId, userId: memberships.userId, role: memberships.role })
      .from(memberships)
      .where(and(eq(memberships.orgId, orgId!), eq(memberships.userId, request.user.id)));
    // Not a member: the organization might as well not exist.
    if (!membership) {
      throw notFound();
    }
    const required = this.reflector.getAllAndOverride(MinRole, [context.getHandler(), context.getClass()]) ?? 'member';
    if (rank[membership.role] &lt; rank[required]) {
      throw new ForbiddenException(\`Requires the \${required} role\`);
    }
    request.membership = membership;
    return true;
  }
}

const notFound = () =&gt; new NotFoundException('Organization not found');</code></pre>
<ul>
<li><strong>The guard runs after authentication.</strong> Nest runs global guards first, so by the time a controller's <code>@UseGuards()</code> runs, <code>@nestjs/authentication</code> has verified the token and set <code>request.user</code>.</li>
<li><strong>The id is validated in the guard.</strong> Guards run before pipes, so the <code>schema</code> option of <code>@Param()</code> hasn't checked <code>orgId</code> yet. Without the check, <code>/orgs/not-a-uuid/projects</code> would reach PostgreSQL, which rejects the string for a <code>uuid</code> column, and the client would get a 500.</li>
<li><strong>A non-member gets a 404</strong>, the same answer as an organization that doesn't exist, as for other users' notes in the JWT tutorial. A 403 would confirm that the id belongs to someone.</li>
<li><strong>A member whose role is too low gets a 403.</strong> They know the organization exists; the status tells them that their role, not their sign-in, is the problem.</li>
<li><strong><code>getAllAndOverride()</code> reads the method's <code>@MinRole()</code> first, then the class's.</strong> A controller can set a default for its routes, and a route can raise it. Without either, any member gets in.</li>
</ul>
<p>Each controller below applies the guard with <code>@UseGuards(OrganizationGuard)</code>. Nest instantiates it in the controller's module and injects its dependencies there, so it needs no provider entry.</p>
<blockquote>
<p><strong>Hint</strong> Why a guard, and not a policy of <a href="#/security/authorization"><code>@nestjs/authorization</code></a>? That package's global guard runs before a controller's guards, so a <code>@Can()</code> check couldn't use the membership this guard loads, and it denies with a 403 where a non-member should get a 404. Once permissions grow beyond a ladder of roles, call a policy from your services with the membership as an argument, as <a href="#/security/authorization#check-orders-record-by-record">Check orders record by record</a> does with an order.</p>
</blockquote>
<h2 id="create-organizations">Create organizations</h2>
<p>Changes to who belongs to an organization, and as what, go into its audit log, and so do deleted projects. Each entry is written by the change's own transaction: if the change rolls back, so does its entry, and every change that committed has one. A helper makes the rule visible at each call:</p>
<pre data-lang='typescript title="src/audit/audit.ts"'><code>import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { auditEvents } from '../database/schema.js';

export type AuditEntry = Pick&lt;typeof auditEvents.$inferInsert, 'orgId' | 'actorId' | 'action' | 'data'&gt;;

/** Records a change. Pass the change's transaction: the entry commits, or rolls back, with it. */
export async function audit(tx: Pick&lt;NodePgDatabase, 'insert'&gt;, entry: AuditEntry): Promise&lt;void&gt; {
  await tx.insert(auditEvents).values(entry);
}</code></pre>
<p>Creating an organization takes a name, and changing a member's role takes the new role:</p>
<pre data-lang='typescript title="src/organizations/organizations.schemas"'><code>import { z } from 'zod';

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(1).max(100),
});
export type CreateOrganizationDto = z.infer&lt;typeof createOrganizationSchema&gt;;

export const changeRoleSchema = z.object({
  role: z.enum(['owner', 'admin', 'member']),
});
export type ChangeRoleDto = z.infer&lt;typeof changeRoleSchema&gt;;</code></pre>
<p>The service creates organizations, lists the signed-in user's, and reads an organization's audit log:</p>
<pre data-lang='typescript title="src/organizations/organizations.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { asc, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import { auditEvents, memberships, organizations } from '../database/schema.js';

const columns = {
  id: organizations.id,
  name: organizations.name,
  createdAt: organizations.createdAt,
  role: memberships.role,
};

@Injectable()
export class OrganizationsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Creates an organization, with its creator as the first owner. */
  create(userId: string, name: string) {
    return this.db.transaction(async (tx) =&gt; {
      const [organization] = await tx.insert(organizations).values({ name }).returning();
      await tx.insert(memberships).values({ orgId: organization.id, userId, role: 'owner' });
      await audit(tx, { orgId: organization.id, actorId: userId, action: 'organization.created', data: { name } });
      return { ...organization, role: 'owner' as const };
    });
  }

  /** The organizations the user belongs to, with their role in each. */
  findMine(userId: string) {
    return this.db
      .select(columns)
      .from(memberships)
      .innerJoin(organizations, eq(organizations.id, memberships.orgId))
      .where(eq(memberships.userId, userId))
      .orderBy(asc(organizations.name));
  }

  auditLog(orgId: string) {
    return this.db
      .select()
      .from(auditEvents)
      .where(eq(auditEvents.orgId, orgId))
      .orderBy(desc(auditEvents.createdAt))
      .limit(100);
  }
}</code></pre>
<ul>
<li><strong>Creating an organization is one transaction</strong>: the organization, its first owner, and the audit entry. An organization without an owner can't be left behind by a failure halfway.</li>
<li><strong><code>GET /orgs</code> starts from the user's memberships</strong>, so it lists the organizations they belong to, and nothing else, without a guard.</li>
</ul>
<pre data-lang='typescript title="src/organizations/organizations.controller"'><code>import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { CurrentMembership, MinRole, type Membership } from './membership.js';
import { OrganizationGuard } from './organization.guard.js';
import { createOrganizationSchema, type CreateOrganizationDto } from './organizations.schemas.js';
import { OrganizationsService } from './organizations.service.js';

@Controller('orgs')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createOrganizationSchema }) dto: CreateOrganizationDto) {
    return this.organizationsService.create(userId, dto.name);
  }

  @Get()
  findMine(@CurrentUser('id') userId: string) {
    return this.organizationsService.findMine(userId);
  }

  @UseGuards(OrganizationGuard)
  @MinRole('admin')
  @Get(':orgId/audit-events')
  auditLog(@CurrentMembership() { orgId }: Membership) {
    return this.organizationsService.auditLog(orgId);
  }
}</code></pre>
<p><code>POST /orgs</code> and <code>GET /orgs</code> have no <code>:orgId</code>, so they don't take the guard: any signed-in user can create an organization. The audit log's route does, and it's for admins and owners.</p>
<h2 id="scope-every-query-to-the-organization">Scope every query to the organization</h2>
<p>Projects belong to an organization. A new project takes a name and an optional description:</p>
<pre data-lang='typescript title="src/projects/projects.schemas"'><code>import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().trim().min(1).max(200),
  description: z.string().max(5_000).default(''),
});
export type CreateProjectDto = z.infer&lt;typeof createProjectSchema&gt;;</code></pre>
<p>Every query in the service takes the organization's id, and puts it in the <code>WHERE</code> clause next to the project's id:</p>
<pre data-lang='typescript title="src/projects/projects.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import { projects, type Project } from '../database/schema.js';
import type { Membership } from '../organizations/membership.js';
import type { CreateProjectDto } from './projects.schemas.js';

@Injectable()
export class ProjectsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(orgId: string): Promise&lt;Project[]&gt; {
    return this.db
      .select()
      .from(projects)
      .where(eq(projects.orgId, orgId))
      .orderBy(desc(projects.createdAt), desc(projects.id))
      .limit(100);
  }

  async findOne(orgId: string, id: string): Promise&lt;Project&gt; {
    const [project] = await this.db.select().from(projects).where(this.inOrg(orgId, id));
    return project ?? notFound();
  }

  async create(orgId: string, dto: CreateProjectDto): Promise&lt;Project&gt; {
    const [project] = await this.db
      .insert(projects)
      .values({ ...dto, orgId })
      .returning();
    return project;
  }

  remove({ orgId, userId }: Membership, id: string): Promise&lt;void&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const [project] = await tx.delete(projects).where(this.inOrg(orgId, id)).returning();
      if (!project) {
        notFound();
      }
      await audit(tx, {
        orgId,
        actorId: userId,
        action: 'project.deleted',
        data: { projectId: id, name: project.name },
      });
    });
  }

  /** The project, if it belongs to the organization: another tenant's project is as missing as one that doesn't exist. */
  private inOrg(orgId: string, id: string) {
    return and(eq(projects.id, id), eq(projects.orgId, orgId));
  }
}

function notFound(): never {
  throw new NotFoundException('Project not found');
}</code></pre>
<p>The controller takes the organization's id from the membership the guard loaded:</p>
<pre data-lang='typescript title="src/projects/projects.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { CurrentMembership, MinRole, type Membership } from '../organizations/membership.js';
import { OrganizationGuard } from '../organizations/organization.guard.js';
import { createProjectSchema, type CreateProjectDto } from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

const projectId = { schema: z.uuid() };

// Every member reads and creates projects; only admins and owners delete them.
@UseGuards(OrganizationGuard)
@Controller('orgs/:orgId/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll(@CurrentMembership() { orgId }: Membership) {
    return this.projectsService.findAll(orgId);
  }

  @Get(':projectId')
  findOne(@CurrentMembership() { orgId }: Membership, @Param('projectId', projectId) id: string) {
    return this.projectsService.findOne(orgId, id);
  }

  @Post()
  create(@CurrentMembership() { orgId }: Membership, @Body({ schema: createProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(orgId, dto);
  }

  @MinRole('admin')
  @Delete(':projectId')
  @HttpCode(204)
  remove(@CurrentMembership() membership: Membership, @Param('projectId', projectId) id: string) {
    return this.projectsService.remove(membership, id);
  }
}</code></pre>
<p>Register the controller and the service in the projects module:</p>
<pre data-lang='typescript title="src/projects/projects.module"'><code>import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}</code></pre>
<p>The two checks protect different things, and each one needs the other:</p>
<ul>
<li><strong>The guard</strong> checks that the user belongs to the organization in the URL.</li>
<li><strong>The <code>WHERE</code> clause</strong> checks that the project belongs to that organization. Without it, a member of Acme could read Globex's project through <code>/orgs/&lt;Acme's id&gt;/projects/&lt;Globex's project id&gt;</code>: the guard would let them in, since they belong to Acme, and the query would find the project by its id alone.</li>
</ul>
<p>The organization id comes from the membership the guard loaded, not from the URL, so the handlers can't use an id the guard didn't check. The next section moves the id into the service itself. Another tenant's project is a 404, like one that doesn't exist. Deleting a project needs an admin, and writes an audit entry in the same transaction as the <code>DELETE</code>.</p>
<h2 id="give-each-organization-its-own-di-sub-tree">Give each organization its own DI sub-tree</h2>
<p><code>ProjectsService</code> is a singleton, and every one of its methods takes the organization's id. Nest can also build a provider for one organization, with the id fixed when it's created: a <a href="#/fundamentals/injection-scopes#durable-providers">durable provider</a>. A request-scoped provider is built again for every request. A durable one is built once per group of requests, here once per organization, and reused for the group's later requests. A <strong>context id strategy</strong> tells Nest which group a request belongs to:</p>
<pre data-lang='typescript title="src/tenancy/organization-context-id.strategy"'><code>import { ContextIdFactory, type ContextId, type ContextIdResolver, type ContextIdStrategy } from '@nestjs/core';
import { z } from 'zod';

/** What durable providers get as \`REQUEST\`: only what the strategy puts here. */
export interface OrganizationPayload {
  orgId: string | null;
}

const uuid = z.uuid();

/** One DI sub-tree per organization, for the requests of \`/orgs/:orgId/...\`. */
export class OrganizationContextIdStrategy implements ContextIdStrategy {
  // Least recently used first.
  private readonly trees = new Map&lt;string, { contextId: ContextId; payload: OrganizationPayload }&gt;();

  constructor(private readonly maxTrees = 1_000) {}

  attach(contextId: ContextId, request: { params?: { orgId?: string } }): ContextIdResolver {
    // Runs before every guard, authentication included: this is still the client's input.
    const orgId = request.params?.orgId?.toLowerCase();
    if (!orgId || !uuid.safeParse(orgId).success) {
      // No organization: this request's own sub-tree, durable providers included.
      return { resolve: () =&gt; contextId, payload: { orgId: null } };
    }
    let tree = this.trees.get(orgId);
    if (tree) {
      this.trees.delete(orgId); // set again below, as the most recently used
    } else {
      tree = { contextId: ContextIdFactory.create(), payload: { orgId } };
    }
    this.trees.set(orgId, tree);
    if (this.trees.size &gt; this.maxTrees) {
      // Forget the least recently used organization: its instances can be garbage-collected.
      this.trees.delete(this.trees.keys().next().value!);
    }
    const durable = tree.contextId;
    return { resolve: (info) =&gt; (info.isTreeDurable ? durable : contextId), payload: tree.payload };
  }
}</code></pre>
<ul>
<li><strong><code>attach()</code> reads <code>request.params.orgId</code>.</strong> On the Node adapter, the route's parameters are already set when it runs: logging <code>request.params</code> from <code>attach()</code> showed the <code>orgId</code> of every <code>/orgs/:orgId/projects</code> request.</li>
<li><strong>It runs before every guard, authentication included</strong>, so the id is still the client's input. Only a UUID gets a tree of its own. Anything else gets the request's own context id, so nothing durable is shared or kept for it.</li>
<li><strong>The number of trees is capped.</strong> The example in the chapter keeps a <code>Map</code> that grows with every new id, and anyone, signed in or not, can send made-up UUIDs. Past <code>maxTrees</code>, the strategy forgets the organization it used least recently. Nest keeps a provider's instances in a <code>WeakMap</code> keyed by the context id object (<code>InstanceWrapper</code> in <code>@nestjs/core</code>), so a forgotten organization's instances can be garbage-collected once its last request has finished. In a run with <code>--expose-gc</code> and a cap of two, the evicted organization's instance was collected, and its next request built a new one.</li>
<li><strong>The payload is what durable providers get as <code>REQUEST</code></strong>, and it holds only what the strategy puts there: the organization's id. The signed-in user isn't in it, and neither is anything else from the request.</li>
<li><strong>Only requests that reach a request-scoped controller call <code>attach()</code>.</strong> The routes under <code>/auth</code>, <code>/me</code> and <code>/orgs</code> (without an id) are served by singletons, and never do.</li>
</ul>
<p>Register the strategy once, before the first request. <code>AppModule</code> does it in <code>onModuleInit()</code>, so the end-to-end tests, which don't run <code>main.ts</code>, get it too:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe, type OnModuleInit } from '@nestjs/common';
import { APP_GUARD, APP_PIPE, ContextIdFactory } from '@nestjs/core';
import { OrganizationContextIdStrategy } from './tenancy/organization-context-id.strategy.js';
// ...

@Module({
  // ...
})
export class AppModule implements OnModuleInit {
  onModuleInit() {
    // Before the first request: one DI sub-tree per organization, for durable providers.
    ContextIdFactory.apply(new OrganizationContextIdStrategy());
  }
}</code></pre>
<p><code>ProjectsService</code> becomes durable. It injects <code>REQUEST</code>, takes the organization's id from it in its constructor, and adds it to every query itself:</p>
<pre data-lang='typescript title="src/projects/projects.service"'><code>import { Inject, Injectable, Logger, NotFoundException, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import { projects, type Project } from '../database/schema.js';
import type { OrganizationPayload } from '../tenancy/organization-context-id.strategy.js';
import type { CreateProjectDto } from './projects.schemas.js';

/** One instance per organization, built with its id: no caller can pass another one. */
@Injectable({ scope: Scope.REQUEST, durable: true })
export class ProjectsService {
  private readonly orgId: string;

  constructor(
    // The strategy's payload, not the HTTP request: this instance serves every request of the organization.
    @Inject(REQUEST) { orgId }: OrganizationPayload,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {
    // Not a valid organization id: built for this request alone, which the guard would refuse anyway.
    if (!orgId) {
      throw new NotFoundException('Organization not found');
    }
    this.orgId = orgId;
    new Logger(ProjectsService.name).log(\`Created for organization \${orgId}\`);
  }

  findAll(): Promise&lt;Project[]&gt; {
    return this.db
      .select()
      .from(projects)
      .where(eq(projects.orgId, this.orgId))
      .orderBy(desc(projects.createdAt), desc(projects.id))
      .limit(100);
  }

  async findOne(id: string): Promise&lt;Project&gt; {
    const [project] = await this.db.select().from(projects).where(this.inOrg(id));
    return project ?? notFound();
  }

  async create(dto: CreateProjectDto): Promise&lt;Project&gt; {
    const [project] = await this.db
      .insert(projects)
      .values({ ...dto, orgId: this.orgId })
      .returning();
    return project;
  }

  remove(actorId: string, id: string): Promise&lt;void&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const [project] = await tx.delete(projects).where(this.inOrg(id)).returning();
      if (!project) {
        notFound();
      }
      await audit(tx, {
        orgId: this.orgId,
        actorId,
        action: 'project.deleted',
        data: { projectId: id, name: project.name },
      });
    });
  }

  private inOrg(id: string) {
    return and(eq(projects.id, id), eq(projects.orgId, this.orgId));
  }
}

function notFound(): never {
  throw new NotFoundException('Project not found');
}</code></pre>
<p>Its methods no longer take the id, so the controller stops passing it:</p>
<pre data-lang='typescript title="src/projects/projects.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { z } from 'zod';
import { MinRole } from '../organizations/membership.js';
import { OrganizationGuard } from '../organizations/organization.guard.js';
import { createProjectSchema, type CreateProjectDto } from './projects.schemas.js';
import { ProjectsService } from './projects.service.js';

const projectId = { schema: z.uuid() };

// Durable too, through ProjectsService: one instance per organization.
// Every member reads and creates projects; only admins and owners delete them.
@UseGuards(OrganizationGuard)
@Controller('orgs/:orgId/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll() {
    return this.projectsService.findAll();
  }

  @Get(':projectId')
  findOne(@Param('projectId', projectId) id: string) {
    return this.projectsService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @MinRole('admin')
  @Delete(':projectId')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('projectId', projectId) id: string) {
    return this.projectsService.remove(userId, id);
  }
}</code></pre>
<p>Restart the application, and list the projects of two organizations six times, interleaved, as a member of both. The <code>BOB</code>, <code>ACME</code> and <code>GLOBEX</code> variables are set as in <a href="#/tutorials/multi-tenant-saas#try-it">Try it</a>:</p>
<pre data-lang="bash"><code>$ for org in $ACME $ACME $GLOBEX $ACME $GLOBEX $GLOBEX; do curl -s -o /dev/null -w '%{http_code} ' localhost:3000/orgs/$org/projects -H "$BOB"; done
200 200 200 200 200 200</code></pre>
<p>The application's log has one line per organization, from each service's constructor at the organization's first request:</p>
<pre data-lang="bash"><code>LOG [ProjectsService] Created for organization dcf74914-8aff-4ea0-938f-8054466e6e4b
LOG [ProjectsService] Created for organization a679e0ce-fb7c-449e-89d9-644c25f82783</code></pre>
<ul>
<li><strong>Durability bubbles up.</strong> <code>ProjectsController</code> depends on a durable provider and on nothing else that's request-scoped, so it's durable too: one instance per organization, built with the service at the organization's first request, as the hint in <a href="#/fundamentals/injection-scopes#durable-providers">Durable providers</a> describes. The other controllers and services stay singletons. A provider that injected a request-scoped provider that isn't durable would make everything that depends on it request-scoped, built for every request.</li>
<li><strong>What it costs.</strong> Every request to the projects routes now runs <code>attach()</code> and a <code>Map</code> lookup, and the first request of each organization builds its controller and service. A request-scoped service would build both for every request (see <a href="#/fundamentals/injection-scopes#performance">Performance</a>). This tutorial didn't measure the difference.</li>
<li><strong>The constructor runs before the guards.</strong> Nest builds a request-scoped controller and its dependencies before it runs any guard. For an id that isn't a UUID, the constructor throws the 404 the guard would answer. For a well-formed id of an organization that doesn't exist, or a request without a token, the tree is built, and the guards then refuse the request. The cap bounds how many such trees there are.</li>
<li><strong>The tree is a cache, not an authorization boundary.</strong> <code>OrganizationGuard</code> still decides whether the caller may use the organization, from the same route parameter the strategy reads. They must read the same one: with a strategy that put every organization in one tree, the tenant test at the end of this tutorial fails, because Bob reads Acme's project through Globex's URL, which his membership of Globex lets him use.</li>
<li><strong>Nothing that belongs to a user or a request goes into a durable provider.</strong> Every request of the organization shares the instance, so a field one request sets is what the next one reads, whoever sends it. Take the user as an argument, as <code>remove()</code> takes the actor's id from <code>@CurrentUser()</code>, which reads the request being handled even in a durable controller. In a request-scoped provider that isn't durable, <code>REQUEST</code> is the HTTP request itself, with the payload's fields assigned to it, but its constructor runs before the guards as well: <code>request.user</code> is still empty there, and set by the time a handler calls a method.</li>
</ul>
<p>With one database, passing the id, as in the previous section, keeps queries just as scoped, and every provider a singleton. A durable tree pays off when each organization needs an object of its own that's worth building once, such as a connection pool to the organization's own database, created in the same constructor.</p>
<h2 id="never-lose-the-last-owner">Never lose the last owner</h2>
<p>Owners and admins manage the members. The rules:</p>
<ul>
<li>Admins change the roles of members and admins, and remove them. Only owners make owners, and only owners change or remove an owner.</li>
<li>An organization always has at least one owner.</li>
</ul>
<p>The second rule is the hard one. The obvious version counts the owners, and demotes only if there are two or more. Two owners who step down at the same moment both count two owners, both demotions go ahead, and the organization has none. A conditional <code>UPDATE</code> with the count in its <code>WHERE</code> clause doesn't help either: the two statements update different rows, so neither waits for the other, and each one's count still sees two owners. A <a href="#/tutorials/multi-tenant-saas#test-it">test</a> at the end of this tutorial runs ten such races: without the lock below, nine or ten of the ten organizations ended up with no owner, in every run.</p>
<p>The fix is to take the organization's row lock before touching its memberships. Changes to one organization's memberships then run one at a time, and each one sees what the previous one committed:</p>
<pre data-lang='typescript title="src/organizations/members.service"'><code>import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, exists, ne, or, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { alias } from 'drizzle-orm/pg-core';
import { audit } from '../audit/audit.js';
import { memberships, organizations, users } from '../database/schema.js';
import type { Membership, Role } from './membership.js';

const others = alias(memberships, 'others');

@Injectable()
export class MembersService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(orgId: string) {
    return this.db
      .select({ userId: users.id, email: users.email, role: memberships.role, joinedAt: memberships.createdAt })
      .from(memberships)
      .innerJoin(users, eq(users.id, memberships.userId))
      .where(eq(memberships.orgId, orgId))
      .orderBy(asc(users.email));
  }

  changeRole(actor: Membership, userId: string, role: Role) {
    return this.db.transaction(async (tx) =&gt; {
      const manager = await this.lock(tx, actor);
      if (role === 'owner' &amp;&amp; manager.role !== 'owner') {
        throw new ForbiddenException('Only owners can make owners');
      }
      const [member] = await tx
        .update(memberships)
        .set({ role })
        .where(
          and(
            this.manageable(manager, userId),
            // Demoting an owner needs another owner to stay.
            role === 'owner' ? undefined : this.leavesAnOwner(tx),
          ),
        )
        .returning();
      if (!member) {
        return this.refuse(tx, manager, userId);
      }
      await audit(tx, {
        orgId: actor.orgId,
        actorId: actor.userId,
        action: 'member.role_changed',
        data: { userId, role },
      });
      return member;
    });
  }

  remove(actor: Membership, userId: string) {
    return this.db.transaction(async (tx) =&gt; {
      const manager = await this.lock(tx, actor);
      const [member] = await tx
        .delete(memberships)
        .where(and(this.manageable(manager, userId), this.leavesAnOwner(tx)))
        .returning();
      if (!member) {
        return this.refuse(tx, manager, userId);
      }
      await audit(tx, { orgId: actor.orgId, actorId: actor.userId, action: 'member.removed', data: { userId } });
    });
  }

  /**
   * Locks the organization's row until the transaction ends, so changes to its
   * memberships run one at a time, each seeing the one before it. Returns the
   * actor's membership as it is now: the guard read it before the lock.
   */
  private async lock(tx: Pick&lt;NodePgDatabase, 'select'&gt;, actor: Membership): Promise&lt;Membership&gt; {
    await tx
      .select({ id: organizations.id })
      .from(organizations)
      .where(eq(organizations.id, actor.orgId))
      .for('update');
    // A statement of its own, so it sees what committed while it waited for the lock.
    const [current] = await tx
      .select({ role: memberships.role })
      .from(memberships)
      .where(and(eq(memberships.orgId, actor.orgId), eq(memberships.userId, actor.userId)));
    if (!current) {
      throw new NotFoundException('Organization not found');
    }
    if (current.role === 'member') {
      throw new ForbiddenException('Requires the admin role');
    }
    return { ...actor, role: current.role };
  }

  /** The member's row, if the actor may change it: admins change admins and members, owners anyone. */
  private manageable(actor: Membership, userId: string) {
    return and(
      eq(memberships.orgId, actor.orgId),
      eq(memberships.userId, userId),
      actor.role === 'owner' ? undefined : ne(memberships.role, 'owner'),
    );
  }

  /** True unless the row is the organization's last owner. */
  private leavesAnOwner(tx: Pick&lt;NodePgDatabase, 'select'&gt;) {
    return or(
      ne(memberships.role, 'owner'),
      exists(
        tx
          .select({ one: sql\`1\` })
          .from(others)
          .where(
            and(eq(others.orgId, memberships.orgId), eq(others.role, 'owner'), ne(others.userId, memberships.userId)),
          ),
      ),
    );
  }

  /** Why a change matched no row: 404, 403 or 409. */
  private async refuse(tx: Pick&lt;NodePgDatabase, 'select'&gt;, actor: Membership, userId: string): Promise&lt;never&gt; {
    const [member] = await tx
      .select({ role: memberships.role })
      .from(memberships)
      .where(and(eq(memberships.orgId, actor.orgId), eq(memberships.userId, userId)));
    if (!member) {
      throw new NotFoundException('Member not found');
    }
    if (member.role === 'owner' &amp;&amp; actor.role !== 'owner') {
      throw new ForbiddenException('Only owners can change owners');
    }
    throw new ConflictException('An organization needs at least one owner');
  }
}</code></pre>
<ul>
<li><strong><code>lock()</code> runs first in every membership change.</strong> <code>SELECT ... FOR UPDATE</code> on the organization's row makes a second change of the same organization wait until the first one commits. Only membership changes take the lock, and only for their own organization: reads, project writes and other organizations don't wait.</li>
<li><strong>The actor's role is read again under the lock.</strong> The guard read it when the request started, and another change may have demoted or removed the actor since. With the guard's copy, in an organization with three owners, Ada could remove Bob while Bob demotes Ada, and both would succeed, though neither order of the two allows it. Under PostgreSQL's default isolation level, each statement sees the data committed before it started, so the read after the lock sees the change that held it. An actor who is no longer an admin or an owner gets a 403, and one who is no longer a member a 404.</li>
<li><strong>The rules about the target are in the statement's <code>WHERE</code> clause</strong>: its current role, and whether another owner remains. The <code>UPDATE</code> also starts after the lock is granted, so when two owners step down at once, the second one's subquery sees the first one's demotion, and the second demotion changes no row.</li>
<li><strong>No row changed: <code>refuse()</code> says why</strong>, reading under the same lock: 404 when the user isn't a member, 403 when an admin touched an owner, and 409 when the change would leave no owner.</li>
<li><strong>The audit entry is written only when a row changed</strong>, by the same transaction. A refused change records nothing, and if writing the entry fails, the change rolls back with it.</li>
</ul>
<pre data-lang='typescript title="src/organizations/members.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Patch, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { CurrentMembership, MinRole, type Membership } from './membership.js';
import { MembersService } from './members.service.js';
import { OrganizationGuard } from './organization.guard.js';
import { changeRoleSchema, type ChangeRoleDto } from './organizations.schemas.js';

const userId = { schema: z.uuid() };

@UseGuards(OrganizationGuard)
@Controller('orgs/:orgId/members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Get()
  findAll(@CurrentMembership() { orgId }: Membership) {
    return this.membersService.findAll(orgId);
  }

  @MinRole('admin')
  @Patch(':userId')
  changeRole(
    @CurrentMembership() actor: Membership,
    @Param('userId', userId) id: string,
    @Body({ schema: changeRoleSchema }) { role }: ChangeRoleDto,
  ) {
    return this.membersService.changeRole(actor, id, role);
  }

  @MinRole('admin')
  @Delete(':userId')
  @HttpCode(204)
  remove(@CurrentMembership() actor: Membership, @Param('userId', userId) id: string) {
    return this.membersService.remove(actor, id);
  }
}</code></pre>
<p>Register both controllers and both services in the organizations module:</p>
<pre data-lang='typescript title="src/organizations/organizations.module"'><code>import { Module } from '@nestjs/common';
import { MembersController } from './members.controller.js';
import { MembersService } from './members.service.js';
import { OrganizationsController } from './organizations.controller.js';
import { OrganizationsService } from './organizations.service.js';

@Module({
  controllers: [OrganizationsController, MembersController],
  providers: [OrganizationsService, MembersService],
})
export class OrganizationsModule {}</code></pre>
<h2 id="invite-members-by-email">Invite members by email</h2>
<p>An admin invites someone by their email address. The invitation mail holds a link with a token, and following it adds the signed-in user to the organization. <a href="#/application/mail"><code>@nestjs/mail</code></a> sends it. The root module registered <code>MailModule</code> with <code>LogMailTransport</code>, which logs every mail, links included, instead of sending it. In production, switch to SMTP or an email API, as <a href="#/application/mail#send-in-production">Send in production</a> shows; the module warns at startup when <code>NODE_ENV</code> is <code>production</code> and the transport is one for development.</p>
<p>A mail class renders the invitation. It's small enough to write inline with the <code>html</code> tagged template, which escapes every value it inserts, so an organization named <code>&lt;b&gt;Acme&lt;/b&gt;</code> arrives as text, not markup:</p>
<pre data-lang='typescript title="src/invitations/invitation.mail"'><code>import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';

export interface InvitationMailData {
  organization: string;
  invitedBy: string;
  url: string;
}

@Injectable()
export class InvitationMail implements Mailable&lt;InvitationMailData&gt; {
  render({ organization, invitedBy, url }: InvitationMailData) {
    return {
      subject: \`Join \${organization}\`,
      // \`html\` escapes every value: an organization named &lt;script&gt; stays text.
      html: html\`
        &lt;p&gt;\${invitedBy} invited you to join \${organization}.&lt;/p&gt;
        &lt;p&gt;&lt;a href="\${url}"&gt;Accept the invitation&lt;/a&gt;&lt;/p&gt;
        &lt;p&gt;The link works once, within 7 days.&lt;/p&gt;
      \`,
    };
  }
}</code></pre>
<p>An invitation names an address and a role, and accepting one takes the token from the link:</p>
<pre data-lang='typescript title="src/invitations/invitations.schemas"'><code>import { z } from 'zod';

export const createInvitationSchema = z.object({
  // Stored as users.email is, so the accepting user's address matches it.
  email: z.email().transform((email) =&gt; email.normalize('NFC').toLowerCase()),
  // Owners are made, not invited: see PATCH /orgs/:orgId/members/:userId.
  role: z.enum(['admin', 'member']).default('member'),
});
export type CreateInvitationDto = z.infer&lt;typeof createInvitationSchema&gt;;

export const acceptInvitationSchema = z.object({
  token: z.string().min(1).max(100),
});
export type AcceptInvitationDto = z.infer&lt;typeof acceptInvitationSchema&gt;;</code></pre>
<p>The service creates the invitation and sends the mail, and spends the token when someone accepts:</p>
<pre data-lang='typescript title="src/invitations/invitations.service"'><code>import { createHash, randomBytes } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Mailer } from '@nestjs/mail';
import { and, eq, gt } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { audit } from '../audit/audit.js';
import type { Env } from '../config.js';
import { invitations, memberships, organizations } from '../database/schema.js';
import type { Membership } from '../organizations/membership.js';
import type { User } from '../users/user.js';
import { InvitationMail } from './invitation.mail.js';
import type { CreateInvitationDto } from './invitations.schemas.js';

const TTL_MS = 7 * 24 * 60 * 60 * 1000;

const columns = {
  id: invitations.id,
  email: invitations.email,
  role: invitations.role,
  expiresAt: invitations.expiresAt,
  createdAt: invitations.createdAt,
};

const hash = (token: string) =&gt; createHash('sha256').update(token).digest('hex');

@Injectable()
export class InvitationsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly mailer: Mailer,
    private readonly config: ConfigService&lt;Env, true&gt;,
  ) {}

  async invite(actor: Membership, inviter: User, { email, role }: CreateInvitationDto) {
    const token = randomBytes(32).toString('base64url');
    const values = { role, tokenHash: hash(token), invitedBy: actor.userId, expiresAt: new Date(Date.now() + TTL_MS) };

    const { invitation, organization } = await this.db.transaction(async (tx) =&gt; {
      // Inviting the same address again replaces the token: the earlier link stops working.
      const [invitation] = await tx
        .insert(invitations)
        .values({ ...values, orgId: actor.orgId, email })
        .onConflictDoUpdate({
          target: [invitations.orgId, invitations.email],
          set: { ...values, createdAt: new Date() },
        })
        .returning(columns);
      const [organization] = await tx
        .select({ name: organizations.name })
        .from(organizations)
        .where(eq(organizations.id, actor.orgId));
      await audit(tx, { orgId: actor.orgId, actorId: actor.userId, action: 'invitation.sent', data: { email, role } });
      return { invitation, organization };
    });

    // After the commit, never inside the transaction: it would hold its connection
    // and locks for as long as the mail server takes to answer.
    const url = new URL('/invitations/accept', this.config.get('APP_URL', { infer: true }));
    url.searchParams.set('token', token);
    await this.mailer.send(InvitationMail, {
      to: email,
      data: { organization: organization.name, invitedBy: inviter.email, url: url.href },
    });
    return invitation;
  }

  /** Spends the token: the signed-in user joins the organization it was sent for. */
  accept(user: User, token: string) {
    return this.db.transaction(async (tx) =&gt; {
      // Taking the invitation is the first statement: of two requests with the same
      // token, one deletes the row and the other finds nothing.
      const [invitation] = await tx
        .delete(invitations)
        .where(
          and(
            eq(invitations.tokenHash, hash(token)),
            // Only for the address it was sent to, so a forwarded link is useless.
            eq(invitations.email, user.email),
            gt(invitations.expiresAt, new Date()),
          ),
        )
        .returning();
      if (!invitation) {
        throw new NotFoundException('Invitation not found or expired');
      }
      // Already a member: keep the role they have.
      const [joined] = await tx
        .insert(memberships)
        .values({ orgId: invitation.orgId, userId: user.id, role: invitation.role })
        .onConflictDoNothing()
        .returning();
      if (joined) {
        await audit(tx, {
          orgId: invitation.orgId,
          actorId: user.id,
          action: 'member.joined',
          data: { invitationId: invitation.id, role: invitation.role },
        });
      }
      const [membership] = await tx
        .select({ orgId: memberships.orgId, userId: memberships.userId, role: memberships.role })
        .from(memberships)
        .where(and(eq(memberships.orgId, invitation.orgId), eq(memberships.userId, user.id)));
      return membership;
    });
  }
}</code></pre>
<ul>
<li><strong>The token is 32 random bytes, and only its SHA-256 is stored.</strong> The token itself exists in the mail and nowhere else.</li>
<li><strong>Inviting the same address again replaces the invitation</strong>, with an upsert on the organization and the address. The earlier link stops working, since its hash is gone.</li>
<li><strong>The mail is sent after the transaction commits.</strong> Sending inside it would keep the transaction open, holding its connection and locks, for as long as the mail server takes to answer. If the send fails, the client gets an error and the invitation exists, so inviting again sends a fresh link. When a mail must never be lost, send it through the outbox instead, as <a href="#/application/mail#send-after-the-order-commits">Send after the order commits</a> shows.</li>
<li><strong>Accepting takes the invitation with <code>DELETE ... RETURNING</code>, as its first statement.</strong> Two requests with the same token can't both get the row: the second one waits for the first one's transaction, and then finds nothing. The token is spent exactly once, with nothing to mark as used.</li>
<li><strong>The invitation is only for the address it was sent to.</strong> The <code>DELETE</code> matches the signed-in user's email too, so a forwarded link doesn't let someone else join, and doesn't spend the invitation either. Expired invitations match nothing.</li>
<li><strong>Accepting when you're already a member keeps your role.</strong> <code>onConflictDoNothing()</code> leaves the existing membership as it is, rather than turning an owner into a member.</li>
</ul>
<p>Inviting takes an admin. Accepting takes any signed-in user, so its route is outside <code>/orgs/:orgId</code>:</p>
<pre data-lang='typescript title="src/invitations/invitations.controller"'><code>import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { CurrentMembership, MinRole, type Membership } from '../organizations/membership.js';
import { OrganizationGuard } from '../organizations/organization.guard.js';
import type { User } from '../users/user.js';
import {
  acceptInvitationSchema,
  createInvitationSchema,
  type AcceptInvitationDto,
  type CreateInvitationDto,
} from './invitations.schemas.js';
import { InvitationsService } from './invitations.service.js';

@Controller()
export class InvitationsController {
  constructor(private readonly invitationsService: InvitationsService) {}

  @UseGuards(OrganizationGuard)
  @MinRole('admin')
  @Post('orgs/:orgId/invitations')
  invite(
    @CurrentMembership() actor: Membership,
    @CurrentUser() user: User,
    @Body({ schema: createInvitationSchema }) dto: CreateInvitationDto,
  ) {
    return this.invitationsService.invite(actor, user, dto);
  }

  // No :orgId and no guard: the user isn't a member yet. The token says which organization.
  @Post('invitations/accept')
  @HttpCode(200)
  accept(@CurrentUser() user: User, @Body({ schema: acceptInvitationSchema }) { token }: AcceptInvitationDto) {
    return this.invitationsService.accept(user, token);
  }
}</code></pre>
<p>Register the controller, the service and the mail class in the invitations module:</p>
<pre data-lang='typescript title="src/invitations/invitations.module"'><code>import { Module } from '@nestjs/common';
import { InvitationMail } from './invitation.mail.js';
import { InvitationsController } from './invitations.controller.js';
import { InvitationsService } from './invitations.service.js';

@Module({
  controllers: [InvitationsController],
  providers: [InvitationsService, InvitationMail],
})
export class InvitationsModule {}</code></pre>
<p>The request body of <code>POST /orgs/:orgId/invitations</code> names an email, so the JWT tutorial's <code>account</code> throttler counts it, per invited address and IP address: an admin can invite one address five times in 15 minutes, which is also a fair limit on how much mail one inbox gets from you.</p>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Sign up Ada, Bob and Carol, as in the JWT tutorial, and keep their access tokens (shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ CAROL="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Ada creates Acme, and Bob creates Globex. Each one is the owner of the organization they created:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs -H "$ADA" --json '{"name":"Acme"}'
{"id":"1a01c225-98f1-405b-8603-91b4598b2862","name":"Acme","createdAt":"2026-11-19T22:02:34.959Z","role":"owner"}
$ curl localhost:3000/orgs -H "$BOB" --json '{"name":"Globex"}'
{"id":"3bde374d-da6b-496b-8ddc-5accb192b6ec","name":"Globex","createdAt":"2026-11-19T22:02:34.999Z","role":"owner"}
$ ACME=1a01c225-98f1-405b-8603-91b4598b2862
$ GLOBEX=3bde374d-da6b-496b-8ddc-5accb192b6ec</code></pre>
<p>Ada adds a project to Acme. For Bob, Acme doesn't exist, and from Globex's routes, neither does Acme's project:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs/$ACME/projects -H "$ADA" --json '{"name":"Website redesign"}'
{"id":"49b827a9-2fca-403b-bb6e-d31a461fa796","orgId":"1a01c225-98f1-405b-8603-91b4598b2862","name":"Website redesign","description":"","createdAt":"2026-11-19T22:02:35.036Z","updatedAt":"2026-11-19T22:02:35.036Z"}
$ PROJECT=49b827a9-2fca-403b-bb6e-d31a461fa796
$ curl -i localhost:3000/orgs/$ACME/projects -H "$BOB"
HTTP/1.1 404 Not Found
{"message":"Organization not found","error":"Not Found","statusCode":404}
$ curl localhost:3000/orgs/$GLOBEX/projects/$PROJECT -H "$BOB"
{"message":"Project not found","error":"Not Found","statusCode":404}
$ curl localhost:3000/orgs/not-a-uuid/projects -H "$BOB"
{"message":"Organization not found","error":"Not Found","statusCode":404}</code></pre>
<p>Ada invites Bob as an admin, and Carol as a member. The response doesn't contain the token; only the mail does:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs/$ACME/invitations -H "$ADA" --json '{"email":"bob@example.com","role":"admin"}'
{"id":"7645d709-4b9d-4165-b0d3-f0ebfdd46451","email":"bob@example.com","role":"admin","expiresAt":"2026-11-26T22:02:35.113Z","createdAt":"2026-11-19T22:02:35.114Z"}
$ curl localhost:3000/orgs/$ACME/invitations -H "$ADA" --json '{"email":"carol@example.com"}'
{"id":"ccf6b16b-419d-43ca-b4c0-ddf073b89ffe","email":"carol@example.com","role":"member","expiresAt":"2026-11-26T22:02:35.138Z","createdAt":"2026-11-19T22:02:35.139Z"}</code></pre>
<p>The application's log shows each mail, with its text part at the <code>debug</code> level:</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Join Acme" to bob@example.com
DEBUG [LogMailTransport] ada@example.com invited you to join Acme.

Accept the invitation (http://localhost:5173/invitations/accept?token=CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4)

The link works once, within 7 days.</code></pre>
<p>Carol can't use Bob's link. Bob can, once:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/invitations/accept -H "$CAROL" --json '{"token":"CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4"}'
{"message":"Invitation not found or expired","error":"Not Found","statusCode":404}
$ curl localhost:3000/invitations/accept -H "$BOB" --json '{"token":"CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4"}'
{"orgId":"1a01c225-98f1-405b-8603-91b4598b2862","userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f","role":"admin"}
$ curl localhost:3000/invitations/accept -H "$BOB" --json '{"token":"CqkmdRyycidnm9PMyB9nxIDoepD3rn0E-b7YctKK6u4"}'
{"message":"Invitation not found or expired","error":"Not Found","statusCode":404}
$ curl localhost:3000/orgs -H "$BOB"
[{"id":"1a01c225-98f1-405b-8603-91b4598b2862","name":"Acme","createdAt":"2026-11-19T22:02:34.959Z","role":"admin"},{"id":"3bde374d-da6b-496b-8ddc-5accb192b6ec","name":"Globex","createdAt":"2026-11-19T22:02:34.999Z","role":"owner"}]</code></pre>
<p>Carol accepts her invitation the same way. As a member, she sees the members, and can't invite anyone:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orgs/$ACME/members -H "$CAROL"
[{"userId":"e506ea03-5119-42d3-ad94-8c07e4a9f7c5","email":"ada@example.com","role":"owner","joinedAt":"2026-11-19T22:02:34.959Z"},{"userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f","email":"bob@example.com","role":"admin","joinedAt":"2026-11-19T22:02:36.215Z"},{"userId":"b25e382d-62c2-47c5-8f58-3680c6af6dc1","email":"carol@example.com","role":"member","joinedAt":"2026-11-19T22:02:36.266Z"}]
$ curl localhost:3000/orgs/$ACME/invitations -H "$CAROL" --json '{"email":"dave@example.com"}'
{"message":"Requires the admin role","error":"Forbidden","statusCode":403}
$ ADA_ID=e506ea03-5119-42d3-ad94-8c07e4a9f7c5
$ BOB_ID=da02b285-ec5c-419e-a6e4-9efaa8e3d87f
$ CAROL_ID=b25e382d-62c2-47c5-8f58-3680c6af6dc1</code></pre>
<p>Bob, an admin, can't make an owner or touch one. Ada, the only owner, can't step down until there's another:</p>
<pre data-lang="bash"><code>$ curl -X PATCH localhost:3000/orgs/$ACME/members/$CAROL_ID -H "$BOB" --json '{"role":"owner"}'
{"message":"Only owners can make owners","error":"Forbidden","statusCode":403}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$ADA_ID -H "$BOB" --json '{"role":"member"}'
{"message":"Only owners can change owners","error":"Forbidden","statusCode":403}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$ADA_ID -H "$ADA" --json '{"role":"admin"}'
{"message":"An organization needs at least one owner","error":"Conflict","statusCode":409}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$BOB_ID -H "$ADA" --json '{"role":"owner"}'
{"orgId":"1a01c225-98f1-405b-8603-91b4598b2862","userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f","role":"owner","createdAt":"2026-11-19T22:02:36.215Z"}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$ADA_ID -H "$ADA" --json '{"role":"admin"}'
{"orgId":"1a01c225-98f1-405b-8603-91b4598b2862","userId":"e506ea03-5119-42d3-ad94-8c07e4a9f7c5","role":"admin","createdAt":"2026-11-19T22:02:34.959Z"}
$ curl -X PATCH localhost:3000/orgs/$ACME/members/$BOB_ID -H "$BOB" --json '{"role":"admin"}'
{"message":"An organization needs at least one owner","error":"Conflict","statusCode":409}</code></pre>
<p>Bob, now the owner, removes Carol, and Ada, an admin, deletes the project (both answer <code>204 No Content</code>). The audit log has every change, newest first, and nothing for the requests that were refused:</p>
<pre data-lang="bash"><code>$ curl -X DELETE localhost:3000/orgs/$ACME/members/$CAROL_ID -H "$BOB"
$ curl -X DELETE localhost:3000/orgs/$ACME/projects/$PROJECT -H "$ADA"
$ curl -s localhost:3000/orgs/$ACME/audit-events -H "$BOB" | jq -c '.[] | {action, data}'
{"action":"project.deleted","data":{"name":"Website redesign","projectId":"49b827a9-2fca-403b-bb6e-d31a461fa796"}}
{"action":"member.removed","data":{"userId":"b25e382d-62c2-47c5-8f58-3680c6af6dc1"}}
{"action":"member.role_changed","data":{"role":"admin","userId":"e506ea03-5119-42d3-ad94-8c07e4a9f7c5"}}
{"action":"member.role_changed","data":{"role":"owner","userId":"da02b285-ec5c-419e-a6e4-9efaa8e3d87f"}}
{"action":"member.joined","data":{"role":"member","invitationId":"ccf6b16b-419d-43ca-b4c0-ddf073b89ffe"}}
{"action":"member.joined","data":{"role":"admin","invitationId":"7645d709-4b9d-4165-b0d3-f0ebfdd46451"}}
{"action":"invitation.sent","data":{"role":"member","email":"carol@example.com"}}
{"action":"invitation.sent","data":{"role":"admin","email":"bob@example.com"}}
{"action":"organization.created","data":{"name":"Acme"}}</code></pre>
<p>Each entry also has its <code>id</code>, the <code>orgId</code>, the <code>actorId</code> of who made the change, and <code>createdAt</code>.</p>
<h2 id="test-it">Test it</h2>
<p>The guarantees that matter here are about tenants and races: a member of one organization gets nothing of another's, an invitation is spent once, and two owners can't step down into an organization with no owner. An in-process database such as PGlite has a single connection, where requests never truly race, so these tests run against a real PostgreSQL server, through a connection pool, with <code>app.inject()</code> sending requests that run at the same time. The mail transport is replaced by <code>InMemoryMailTransport</code>, which keeps the mails it receives, so the test can follow the link in the invitation (see <a href="#/application/mail#testing">Testing</a> in the mail chapter):</p>
<pre data-lang='typescript title="test/organizations.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { Logger } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { and, eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { auditEvents, memberships } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so concurrent requests really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('SaaS API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  const mailbox = new InMemoryMailTransport();
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, organizations, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      // Keeps the mails, so the test can follow the invitation link.
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, and returns their id and a function that sends requests as them. */
  async function signUp(name: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email: \`\${name}@example.com\`, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user gets one of their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    const headers = { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    const me = await app.inject({ method: 'GET', url: '/me', headers });
    const send = (method: 'GET' | 'POST' | 'PATCH' | 'DELETE', url: string, payload?: object) =&gt;
      app.inject({ method, url, headers, payload });
    return { id: me.json&lt;{ id: string }&gt;().id, send };
  }

  async function createOrganization(owner: Awaited&lt;ReturnType&lt;typeof signUp&gt;&gt;, name: string) {
    const res = await owner.send('POST', '/orgs', { name });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string }&gt;().id;
  }

  it("keeps each organization's data to its members", async () =&gt; {
    const ada = await signUp('ada');
    const bob = await signUp('bob');
    const acme = await createOrganization(ada, 'Acme');
    const globex = await createOrganization(bob, 'Globex');
    const project = (await ada.send('POST', \`/orgs/\${acme}/projects\`, { name: 'Roadmap' })).json&lt;{ id: string }&gt;();

    // Through Acme's routes: Bob isn't a member, so Acme doesn't exist for him.
    for (const path of ['/members', '/projects', \`/projects/\${project.id}\`, '/audit-events']) {
      expect((await bob.send('GET', \`/orgs/\${acme}\${path}\`)).statusCode).toBe(404);
    }
    // Through his own organization's routes: the WHERE clause doesn't find Acme's project.
    expect((await bob.send('GET', \`/orgs/\${globex}/projects/\${project.id}\`)).statusCode).toBe(404);
    expect((await bob.send('DELETE', \`/orgs/\${globex}/projects/\${project.id}\`)).statusCode).toBe(404);
    expect((await bob.send('GET', '/orgs/not-a-uuid/projects')).statusCode).toBe(404);

    expect((await ada.send('GET', \`/orgs/\${acme}/projects/\${project.id}\`)).json()).toMatchObject({ name: 'Roadmap' });
  });

  /** The organizations a ProjectsService was created for, while \`run\` ran. */
  async function projectsServicesCreated(run: () =&gt; Promise&lt;unknown&gt;) {
    const log = vi.spyOn(Logger.prototype, 'log');
    try {
      await run();
      return log.mock.calls.map(([message]) =&gt; String(message)).filter((m) =&gt; m.startsWith('Created for organization'));
    } finally {
      log.mockRestore();
    }
  }

  it('builds one ProjectsService per organization, and reuses it', async () =&gt; {
    const ada = await signUp('ada-durable');
    const initech = await createOrganization(ada, 'Initech');

    const created = await projectsServicesCreated(() =&gt;
      Promise.all(Array.from({ length: 5 }, () =&gt; ada.send('GET', \`/orgs/\${initech}/projects\`))),
    );

    expect(created).toEqual([\`Created for organization \${initech}\`]);
  });

  it("never serves one organization's requests from another's instance", async () =&gt; {
    const ada = await signUp('ada-two-orgs');
    const [hooli, piedPiper] = await Promise.all([
      createOrganization(ada, 'Hooli'),
      createOrganization(ada, 'Pied Piper'),
    ]);

    // Interleaved, at the same time: five projects in each organization.
    const created = await projectsServicesCreated(() =&gt;
      Promise.all(
        Array.from({ length: 10 }, (_, i) =&gt;
          ada.send('POST', \`/orgs/\${i % 2 ? piedPiper : hooli}/projects\`, { name: \`Project \${i}\` }),
        ),
      ),
    );

    expect(created.sort()).toEqual([hooli, piedPiper].sort().map((id) =&gt; \`Created for organization \${id}\`));
    for (const orgId of [hooli, piedPiper]) {
      const list = (await ada.send('GET', \`/orgs/\${orgId}/projects\`)).json&lt;{ orgId: string }[]&gt;();
      expect(list).toHaveLength(5);
      expect(list.every((project) =&gt; project.orgId === orgId)).toBe(true);
    }
  });

  it('invites by email, with a link that works once, for its recipient only', async () =&gt; {
    const ada = await signUp('ada-inviter');
    const carol = await signUp('carol');
    const dave = await signUp('dave');
    const acme = await createOrganization(ada, 'Acme');

    expect((await ada.send('POST', \`/orgs/\${acme}/invitations\`, { email: 'carol@example.com' })).statusCode).toBe(201);
    const mail = mailbox.assertSent({ to: 'carol@example.com', subject: 'Join Acme' });
    const token = mail.link('/invitations/accept').searchParams.get('token');

    // Someone the link was forwarded to can't use it.
    expect((await dave.send('POST', '/invitations/accept', { token })).statusCode).toBe(404);
    // Accepted twice at once: one request spends the token.
    const results = await Promise.all([1, 2].map(() =&gt; carol.send('POST', '/invitations/accept', { token })));
    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([200, 404]);

    expect((await carol.send('GET', \`/orgs/\${acme}/projects\`)).statusCode).toBe(200);
    // A member doesn't invite, delete projects or change roles.
    expect((await carol.send('POST', \`/orgs/\${acme}/invitations\`, { email: 'eve@example.com' })).statusCode).toBe(403);
    expect((await carol.send('PATCH', \`/orgs/\${acme}/members/\${carol.id}\`, { role: 'admin' })).statusCode).toBe(403);
  });

  it('never leaves an organization without an owner', async () =&gt; {
    const ada = await signUp('ada-owner');
    const bob = await signUp('bob-owner');
    // Ten organizations, each with two owners who step down at the same moment.
    const orgs = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; createOrganization(ada, \`Org \${i}\`)));
    await db.insert(memberships).values(orgs.map((orgId) =&gt; ({ orgId, userId: bob.id, role: 'owner' as const })));

    const results = await Promise.all(
      orgs.flatMap((orgId) =&gt; [
        ada.send('PATCH', \`/orgs/\${orgId}/members/\${ada.id}\`, { role: 'admin' }),
        bob.send('PATCH', \`/orgs/\${orgId}/members/\${bob.id}\`, { role: 'admin' }),
      ]),
    );

    for (const [i, orgId] of orgs.entries()) {
      expect([results[2 * i].statusCode, results[2 * i + 1].statusCode].sort()).toEqual([200, 409]);
      const owners = await db
        .select()
        .from(memberships)
        .where(and(eq(memberships.orgId, orgId), eq(memberships.role, 'owner')));
      expect(owners).toHaveLength(1);
      // The refused demotion wrote nothing to the audit log.
      const changes = await db
        .select()
        .from(auditEvents)
        .where(and(eq(auditEvents.orgId, orgId), eq(auditEvents.action, 'member.role_changed')));
      expect(changes).toHaveLength(1);
    }
  });
  it('lets only current owners change owners', async () =&gt; {
    const ada = await signUp('ada-third');
    const bob = await signUp('bob-third');
    const carol = await signUp('carol-third');
    // Ten organizations with three owners each. Ada removes Bob while Bob demotes Ada.
    const orgs = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; createOrganization(ada, \`Trio \${i}\`)));
    await db
      .insert(memberships)
      .values(orgs.flatMap((orgId) =&gt; [bob.id, carol.id].map((userId) =&gt; ({ orgId, userId, role: 'owner' as const }))));

    const results = await Promise.all(
      orgs.flatMap((orgId) =&gt; [
        ada.send('DELETE', \`/orgs/\${orgId}/members/\${bob.id}\`),
        bob.send('PATCH', \`/orgs/\${orgId}/members/\${ada.id}\`, { role: 'member' }),
      ]),
    );

    // Whichever ran second was no longer allowed to: Bob had been removed, or Ada demoted.
    for (const [i] of orgs.entries()) {
      const statuses = [results[2 * i].statusCode, results[2 * i + 1].statusCode];
      expect(statuses.filter((status) =&gt; status &lt; 300)).toHaveLength(1);
    }
  });
});</code></pre>
<ul>
<li><strong>The tenant test tries both ways in.</strong> Through Acme's URLs, the guard stops Bob. Through his own organization's URLs, the guard lets him in, and only the <code>WHERE</code> clause stands between him and Acme's project.</li>
<li><strong>The durable-provider tests count the services that were created</strong>, by spying on <code>Logger</code>: five requests for one organization create one, and ten interleaved requests for two organizations create one for each, while each organization's projects stay its own. Make <code>ProjectsService</code> request-scoped but not durable, and both fail, with one service per request.</li>
<li><strong>The race tests run ten races at once</strong>, two requests per organization. In the first, both owners step down; the test then checks the database: one owner left in each, and one audit entry for the one demotion that happened. In the second, Ada removes Bob while Bob demotes Ada, with Carol as a third owner, so only the re-read of the actor's role can stop the second request.</li>
<li><strong>The extra owner memberships are inserted directly</strong>, to set the races up in one statement. Everything the tests check goes through the API.</li>
</ul>
<p>Create a database of their own, since the tests truncate the tables, and run them. The JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#test-it">refresh-token store test</a> applies here unchanged, and both files truncate tables of the same database, so run them one after the other:</p>
<pre data-lang="bash"><code>$ docker exec saas-db psql -U postgres -c "CREATE DATABASE saas_test"
$ TEST_DATABASE_URL=postgres://postgres:saas@localhost:5432/saas_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  11 passed (11)</code></pre>
<p>Remove <code>FOR UPDATE</code> from <code>lock()</code>, and both race tests fail: both owners step down, and nine or ten of the ten organizations are left with no owner. Keep the lock but use the guard's role instead of the one <code>lock()</code> reads, and the second test fails: Bob is removed, and Ada is demoted by him anyway.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For a multi-tenant backend in particular:</p>
<ul>
<li><strong>Put every tenant-owned query behind the organization id.</strong> The rule in this tutorial is that the id comes from the membership the guard loaded, or from a durable provider built for the route parameter the guard checked, and goes into the <code>WHERE</code> clause of every statement. Review new queries for it, and keep a test like the tenant test above for every new resource.</li>
<li><strong>Consider row-level security as a second line of defense.</strong> PostgreSQL can refuse rows of other tenants even to a query that forgot its <code>WHERE</code> clause, with a policy on <code>org_id</code> that reads a setting your code sets per transaction (<code>set_config('app.org_id', ..., true)</code>). Superusers bypass it, and so does the owner of a table unless the table forces it, so the application then connects as a role of its own. See <a href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html">Row security policies</a>.</li>
<li><strong>Rate-limit per tenant after the membership check, not before.</strong> The throttler's guard is global, so it runs before <code>OrganizationGuard</code>, and before authentication. A throttler tracker keyed by the <code>:orgId</code> of the URL would let anyone, member or not, use up an organization's budget. Count per organization where the membership is known: in the guard, or in a service, with a store shared by all instances.</li>
<li><strong>Send invitations with a real transport, and through the outbox when they must not be lost.</strong> <code>LogMailTransport</code> writes the invitation links into the logs; logs are shipped and kept, so it's for development only. See <a href="#/application/mail#send-in-production">Send in production</a> and <a href="#/application/mail#send-after-the-order-commits">Send after the order commits</a>.</li>
<li><strong>Delete expired invitations.</strong> Accepting ignores them, but they stay in the table. A daily job with <a href="#/application/task-scheduling"><code>@nestjs/schedule</code></a> that deletes rows past <code>expires_at</code> is enough.</li>
<li><strong>Keep the audit log append-only.</strong> Nothing in the application updates or deletes audit events. Grant the application's database role <code>INSERT</code> and <code>SELECT</code> on <code>audit_events</code> only, so a bug or a stolen connection can't rewrite history either.</li>
<li><strong>Keep membership transactions short.</strong> They hold the organization's lock until they commit. Nothing in them waits on anything but the database, and the invitation mail goes out after the commit; keep it that way.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then records every request with a trace of its spans, SQL statements included. To see which users and tenants are affected, its <code>getUserId</code> option populates the <strong>Users</strong> view with per-user activity (see <a href="#/observability/sdk#associating-users-with-telemetry">Associating users with telemetry</a>), and a tag on the request's span, added with <code>TracerService</code>, makes the organization id visible in the dashboard (see <a href="#/observability/sdk#tags-and-custom-attributes">Tags and custom attributes</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Give roles finer permissions, record by record: <a href="#/security/authorization">Authorization</a>.</li>
<li>Send the invitation from a queue, with retries, outside the request: <a href="#/application/mail">Mail</a> and <a href="#/application/queues">Queues</a>.</li>
<li>Let members sign in with Google, or with their company's Microsoft directory: <a href="#/security/authentication#add-sign-in-with-google">Authentication</a>.</li>
<li>See per-tenant activity, slow routes and errors in production: <a href="#/observability/overview">Observability</a>.</li>
<li>Build an e-commerce backend on the same foundation: <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend</a>.</li>
</ul>
`
})
