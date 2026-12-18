registerDocument("/recipes/supabase", {
  ko: `<p>Supabase는 Postgres 데이터베이스, 로그인, 파일 저장 및 브라우저가 백엔드없이 많은 것을 다루고있는 API를 직접 호출 할 수 있도록 애플리케이션을 제공합니다. 그것이 나타날 일은 비밀, 재참 또는 시계가 필요한 작업입니다. Stripe webhooks, 예정된 작업, 큐, 관리자 API. Nest는 Supabase 옆에 작동하며, 동일한 데이터베이스와 같은 사용자를 위해 사용됩니다.</p>
<table>
<thead>
<tr>
<th>Supabase에서 스테이</th>
<th>Nest에서 Goes</th>
</tr>
</thead>
<tbody><tr>
<td>Sign-up, Sign-in 및 password 재설정</td>
<td>누가 전화하고, 그들은 할 수 있는 것</td>
</tr>
<tr>
<td>Postgres, 그 마이그레이션 및 행 레벨 보안</td>
<td>사업 규칙, 많은 테이블을 경간하는 쿼리</td>
</tr>
<tr>
<td>Browser reads and write that row level security coverss</td>
<td>비밀이 필요한 것: 지불, 이메일, 기타 API</td>
</tr>
<tr>
<td>스토리지 및 실시간</td>
<td>Stripe webhooks, 예약된 작업, 큐 및 관리자 API</td>
</tr>
</tbody></table>
<p>브라우저는 Supabase를 직접 호출하여 행 레벨 보안 커버, 그리고 나머지에 대한 동일한 액세스 토큰과 Nest를 호출합니다.</p>
<p>짧은 기능 또는 두가 모두 필요한 경우 <a href="https://supabase.com/docs/guides/functions">Edge Functions</a>는 서버가 실행되지 않고 충분할 수 있습니다. CPU 시간 및 기간에 제한이 있으며, 큐의 노동자를 실행하는 곳이 없으므로 Nest는 코드를 공유하는 작업, 큐 또는 많은 루트가 있으면 잘 맞습니다. <a href="https://supabase.com/docs/guides/functions/limits">↗ limits on CPU time and duration</a></p>
<p>이 조리법은 로컬 Supabase 스택에 이러한 애플리케이션을 구축, 그래서 당신은 당신이 읽을 때 각 단계를 실행할 수 있습니다. <a href="#/recipes/supabase#the-finished-module">완성 된 모듈</a>은 조각이 함께 유선하는 방법을 보여줍니다.</p>
<h2 id="create-the-projects">프로젝트를 만듭니다.</h2>
<p>로컬 스택은 Docker를 필요로 합니다.</p>
<pre data-lang="bash"><code>$ npx @nestjs/cli new my-api
$ cd my-api
$ npx supabase init
$ npx supabase start</code></pre>
<p><code>npx supabase status -o env</code>은 스택의 URL과 키를 인쇄합니다. <code>API_URL</code>, <code>PUBLISHABLE_KEY</code>, <code>SECRET_KEY</code> 및 <code>DB_URL</code>를 <code>.env</code>에 넣어, 이 레시피는 다음과 같이 읽습니다.</p>
<pre data-lang="bash"><code>SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres</code></pre>
<blockquote>
<p>경고 비밀 키는 열 수준의 보안을 우회합니다. 그것은 서버에만 속하며 브라우저 또는 모바일 앱으로 배송 할 수 없습니다.</p>
</blockquote>
<blockquote>
<p>호스팅 된 프로젝트는 대시보드에 동일한 키가 있습니다. Supabase는 2026 년 말에 <code>anon</code> 및 <code>service_role</code> 키를 이전하므로이 두 가지를 사용합니다. <a href="https://supabase.com/docs/guides/api/api-keys">↗ deprecating</a></p>
</blockquote>
<p><a href="#/application/configuration">@nestjs/config</a>를 가진 짐 <code>.env</code>:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/config</code></pre>
<pre data-lang="typescript"><code>@Module({
  imports: [ConfigModule.forRoot()],
})
export class AppModule {}</code></pre>
<p><code>imports</code>에서 먼저 유지, 모듈로 <code>process.env</code>를 선언 한 후 추가됩니다. 다른 파일에서 선언 된 모듈은 이전을 읽습니다. 파일이 가져올 때 <code>forRootAsync()</code>를 사용하여 등록하십시오.</p>
<h2 id="define-a-table">테이블을 정의합니다.</h2>
<p>Supabase의 마이그레이션에 의거한 여신:</p>
<pre data-lang="bash"><code>$ npx supabase migration new notes</code></pre>
<p>이 파일에서 테이블을 작성하면 <code>supabase/migrations</code> 아래에 생성되며 사용자가 자신의 행에만 도달 할 수 있는 정책이 있습니다. <code>auth.uid()</code>는 사용자의 요청의 액세스 토큰이 속합니다.</p>
<pre data-lang="sql"><code>create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  body text not null
);

alter table public.notes enable row level security;

create policy "Users manage their own notes" on public.notes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);</code></pre>
<p>로컬 데이터베이스에 적용:</p>
<pre data-lang="bash"><code>$ npx supabase db reset</code></pre>
<blockquote>
<p>경고 Supabase의 API는 <code>public</code> 스키마에서 출판 가능한 키로 모든 사람에게 테이블을 제공합니다. 그리고 그 키는 브라우저 코드에 있습니다. 모든 테이블에 열 레벨 보안을 활성화하면 Nest를 포함한 모든 것을 만들 수 있습니다. 그것은 활성화 및 정책없이, 열쇠는 아무것도 읽습니다.</p>
</blockquote>
<h2 id="verify-supabase-tokens">Verify Supabase 토큰</h2>
<p>Supabase Auth는 각 서명한 사용자를 위한 접근 토큰을 표시하고, 그것을 확인하는 공중 열쇠를 발행합니다. <a href="#/security/authentication">@nestjs/authentication</a>은 다른 발행자로부터 토큰을 확인할 수 있으므로 Nest는 Supabase에서 비밀을 필요로 하지 않습니다.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authentication</code></pre>
<pre data-lang='typescript title="supabase/supabase-auth.ts"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';

export interface SupabaseUser {
  id: string;
  email?: string;
  role?: string;
}

@Injectable()
export class SupabaseAuth extends JwtBearerProvider&lt;SupabaseUser&gt; {
  constructor(registry: AuthenticationRegistry) {
    super({
      jwks: \`\${process.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json\`,
      issuer: \`\${process.env.SUPABASE_URL}/auth/v1\`,
      audience: 'authenticated',
    });
    registry.registerProvider(this);
  }

  validate(claims: JwtClaims) {
    if (!claims.sub) {
      return null;
    }
    const { email, app_metadata } = claims as JwtClaims &amp; {
      email?: string;
      app_metadata?: { role?: string };
    };
    return { id: claims.sub, email, role: app_metadata?.role };
  }
}</code></pre>
<p>서버가 변경할 수 있는 <code>app_metadata</code>에서 역할이 제공됩니다. 서명된 사용자는 <code>supabase.auth.updateUser()</code>로 <code>user_metadata</code>를 변경할 수 있으므로 결정이 결코 없습니다.</p>
<p>모듈 및 프로바이더 등록:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [AuthenticationModule.forRoot({})],
  providers: [SupabaseAuth],
})
export class AppModule {}</code></pre>
<p>모듈은 글로벌 가드를 등록하므로 모든 경로는 유효 토큰없이 <code>401 Unauthorized</code>을 답변합니다. 잘못된 서명, 또 다른 발행자 또는 청중 또는 만료 된 것을 포함하여. <code>@Public()</code>로 열리는 경로 표시, <code>@CurrentUser()</code>로 사용자를 읽으십시오:</p>
<pre data-lang='typescript title="me/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { SupabaseUser } from '../supabase/supabase-auth.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: SupabaseUser) {
    return user;
  }
}</code></pre>
<blockquote>
<p>이 프로젝트는 여전히 레거시 JWT 비밀 표지판 토큰에 속하고 키가 게시되지 않습니다. <code>jwks</code> 대신 <code>key: process.env.SUPABASE_JWT_SECRET</code>을 통과하면 키에 서명 할 수 있습니다. <a href="https://supabase.com/docs/guides/auth/signing-keys">↗ migrate to signing keys</a></p>
</blockquote>
<h2 id="call-nest-from-the-browser">브라우저에서 콜 Nest</h2>
<p>브라우저는 Supabase가 그것을 준 액세스 토큰을 보냅니다. <code>getSession()</code>는 만료 된 경우 토큰을 새로 고침합니다.</p>
<pre data-lang="typescript"><code>const { data: { session } } = await supabase.auth.getSession();

const response = await fetch(\`\${API_URL}/me\`, {
  headers: { Authorization: \`Bearer \${session.access_token}\` },
});</code></pre>
<p>브라우저가 다른 기원에 Nest를 호출하면 애플리케이션이 시작될 때 그 기원을 허용한다. <a href="#/security/cors">↗ allow that origin</a></p>
<pre data-lang='typescript title="main.ts"'><code>app.enableCors({ origin: process.env.WEB_ORIGIN });</code></pre>
<h2 id="query-as-the-user-or-as-the-server">사용자로서 Query를, 또는 서버로</h2>
<p><code>@supabase/supabase-js</code>은 데이터베이스의 REST API를 위한 클라이언트입니다. schema에서 유형 생성, 그래서 테이블에 쿼리 또는 존재하지 않는 열은 컴파일에 실패, 그리고 각 마이그레이션 후이 다시 실행:</p>
<pre data-lang="bash"><code>$ npm i --save @supabase/supabase-js
$ npx supabase gen types typescript --local &gt; src/supabase/database.types.ts</code></pre>
<p>서버의 경우 1 클라이언트를 만들고, 사용자의 요청에 따라 하나. 클라이언트는 데이터베이스 연결을 보유, 그래서 싼:</p>
<pre data-lang='typescript title="supabase/supabase.service"'><code>import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types.js';

const options = { auth: { persistSession: false, autoRefreshToken: false } };

@Injectable()
export class SupabaseService {
  /** Bypasses row level security. Only for what the server does on its own. */
  readonly admin = createClient&lt;Database&gt;(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    options,
  );

  /** Queries as the user who sent the token, so row level security applies. */
  forUser(token: string) {
    return createClient&lt;Database&gt;(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
      ...options,
      accessToken: async () =&gt; token,
    });
  }
}</code></pre>
<p>작은 데코레이터는 이미 검증 된 토큰을 읽습니다.</p>
<pre data-lang='typescript title="supabase/access-token.decorator"'><code>import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

export const AccessToken = createParamDecorator((_: unknown, context: ExecutionContext) =&gt; {
  const { authorization } = context.switchToHttp().getRequest().headers;
  return authorization?.replace(/^Bearer /i, '');
});</code></pre>
<p>Prefer <code>forUser()</code> 는 사용자가 작동하는 경로입니다. 귀하의 정책은 적용을 유지, 그래서 필터를 잊어 버린 쿼리는 여전히 사용자의 행만 반환, 다른 사람을 위한 삽입은 거부:</p>
<pre data-lang='typescript title="notes/notes.controller"'><code>import { Body, Controller, Get, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { AccessToken } from '../supabase/access-token.decorator.js';
import type { SupabaseUser } from '../supabase/supabase-auth.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Controller('notes')
export class NotesController {
  constructor(private readonly supabase: SupabaseService) {}

  @Get()
  async findAll(@AccessToken() token: string) {
    const { data, error } = await this.supabase.forUser(token).from('notes').select('body');
    if (error) {
      throw error;
    }
    return data;
  }

  @Post()
  async create(
    @AccessToken() token: string,
    @CurrentUser() user: SupabaseUser,
    @Body('body') body: string,
  ) {
    const { error } = await this.supabase.forUser(token).from('notes').insert({ user_id: user.id, body });
    if (error) {
      throw error;
    }
  }
}</code></pre>
<p><code>admin</code>을 사용하여 서버가 자신의 대신에 수행 할 때, 사용자가 참여하지 않는, 작업 또는 웹훅.</p>
<h2 id="query-postgres-directly">Query Postgres를 직접</h2>
<p>REST API가 표현할 수 없는 트랜잭션과 쿼리를 위해 <a href="#/data/drizzle">@nestjs/drizzle</a> 또는 다른 데이터베이스 통합을 가진 데이터베이스에 연결하십시오. 아래 웹훅과 작업은이 연결도 사용합니다. <a href="#/data/overview">↗ database integration</a></p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/drizzle drizzle-orm pg</code></pre>
<pre data-lang="typescript"><code>DrizzleModule.forRoot({ drizzle, connection: process.env.DATABASE_URL! }),</code></pre>
<p>로컬, <code>DATABASE_URL</code> 스택의 <code>DB_URL</code>입니다. 호스팅 프로젝트에서 Nest는 지속 가능한 백엔드이므로 직접 연결 문자열 또는 호스트가 IPv4를 가지고 있는 경우 세션 모드에서 공유 풀러를 사용합니다. 풀러의 거래 모드는 준비된 진술을 지원하지 않으며, BullMQ의 PostgreSQL 백엔드가 사용하는 <code>LISTEN</code>도 지원하지 않습니다. <a href="https://supabase.com/docs/guides/database/connecting-to-postgres">↗ direct connection string</a></p>
<p>Supabase의 마이그레이션은 진실의 소스를 유지, 그래서 드리 즐 스코마는 단지 테이블을 설명한다:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import { pgTable, text, uuid } from 'drizzle-orm/pg-core';

export const notes = pgTable('notes', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  body: text('body').notNull(),
});</code></pre>
<blockquote>
<p>경고 줄 수준 안전은 이 쿼리를 보호하지 않습니다. <code>postgres</code> 역할은 그것을 우회합니다, 그래서 필터가 각 사용자의 행을 반환하지 않는 쿼리, 각 쿼리는 소유자 자체를 확인해야 합니다.</p>
</blockquote>
<p>직접 쿼리에 대한 정책을 유지하기 위해, <code>authenticated</code> 역할로 트랜잭션에서 실행, <code>auth.uid()</code>는 읽는 주장과:</p>
<pre data-lang='typescript title="database/row-level-security.ts"'><code>import { Injectable } from '@nestjs/common';
import type { JwtClaims } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

type Transaction = Parameters&lt;Parameters&lt;NodePgDatabase['transaction']&gt;[0]&gt;[0];

@Injectable()
export class RowLevelSecurity {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  asUser&lt;T&gt;(claims: JwtClaims, work: (tx: Transaction) =&gt; Promise&lt;T&gt;): Promise&lt;T&gt; {
    return this.db.transaction(async (tx) =&gt; {
      await tx.execute(sql\`
        select set_config('request.jwt.claims', \${JSON.stringify(claims)}, true),
               set_config('role', 'authenticated', true)
      \`);
      return work(tx);
    });
  }
}</code></pre>
<p>두 설정은 트랜잭션과 끝, 그래서 그들은 그 연결에 다음 쿼리에 도달하지. 다음은 <code>@CurrentSession()</code>과 함께 각 방법 측입니다.</p>
<pre data-lang='typescript title="notes/notes.repository"'><code>import { Injectable } from '@nestjs/common';
import type { JwtClaims } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { RowLevelSecurity } from '../database/row-level-security.js';
import { notes } from '../database/schema.js';
import type { SupabaseUser } from '../supabase/supabase-auth.js';

@Injectable()
export class NotesRepository {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly rls: RowLevelSecurity,
  ) {}

  /** Checks the owner itself. */
  findAll(user: SupabaseUser) {
    return this.db.select({ body: notes.body }).from(notes).where(eq(notes.userId, user.id));
  }

  /** Leaves the owner to the table's policy. */
  findAllAsUser(claims: JwtClaims) {
    return this.rls.asUser(claims, (tx) =&gt; tx.select({ body: notes.body }).from(notes));
  }
}</code></pre>
<h2 id="protect-an-admin-api">admin API를 보호합니다.</h2>
<p>admin API는 브라우저가 비밀 키를 필요로 할 때 자체가 수행 할 수 없습니다. <code>app_metadata</code>의 사용자 역할 유지, <code>SupabaseAuth</code> 이미 읽고, 서버에서 설정:</p>
<pre data-lang="typescript"><code>await supabase.admin.auth.admin.updateUserById(userId, {
  app_metadata: { role: 'admin' },
});</code></pre>
<p>이 역할은 사용자의 다음 토큰에 있습니다. 이미 토큰이 기본적으로 1 시간 이내에 갱신될 때, 이미 서명했습니다.</p>
<p><a href="#/security/authorization">@nestjs/authorization</a>로 확인:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authorization</code></pre>
<pre data-lang='typescript title="admin/admin.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { SupabaseUser } from '../supabase/supabase-auth.js';

@Policy()
export class AdminPolicy {
  manage(user: SupabaseUser | null) {
    return user?.role === 'admin';
  }
}</code></pre>
<pre data-lang='typescript title="admin/admin-users.controller"'><code>import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthorizationGuard, Can } from '@nestjs/authorization';
import { SupabaseService } from '../supabase/supabase.service.js';
import { AdminPolicy } from './admin.policy.js';

@UseGuards(AuthorizationGuard)
@Can(AdminPolicy, 'manage')
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly supabase: SupabaseService) {}

  @Get()
  async findAll() {
    const { data, error } = await this.supabase.admin.auth.admin.listUsers();
    if (error) {
      throw error;
    }
    return data.users.map(({ id, email }) =&gt; ({ id, email }));
  }
}</code></pre>
<p><code>AuthorizationModule.forRoot({ globalGuard: false })</code>, <code>AdminPolicy</code>, <code>providers</code> 모듈을 등록합니다. 글로벌 가드는 기본적으로 denies에 의해 <code>@Can()</code>가없는 모든 경로, 또한 위의 경로에 닫을 것입니다. 손님은 <code>401</code>, 역할 <code>403</code>없이 사용자를 가져옵니다.</p>
<h2 id="receive-stripe-webhooks">Stripe webhooks를 받습니다.</h2>
<p><a href="#/http/webhooks">@nestjs/webhooks</a>은 웹훅의 서명을 검증하고 처리 된 이벤트를 기억합니다. 데이터베이스에 있는 상태를 유지하고 <code>@nestjs/outbox</code>를 통해 자신의 스키마를 유지합니다. Supabase의 API는 그 스키마를 제공하지 않습니다. 그래서 그들은 개인을 유지 :</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/webhooks @nestjs/outbox</code></pre>
<p>서명은 Stripe가 전송된 정확한 바이트를 커버하므로 <code>rawBody</code>과 함께 애플리케이션을 만듭니다.</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule, { rawBody: true });</code></pre>
<p>모듈의 <code>receivers</code>에 보낸 사람 이름을 띠는 대쉬보드 또는 <code>stripe listen</code>에서 서명 비밀과 함께 이름을 지정합니다. 이 애플리케이션은 webhooks만 수신하므로 배경 노동자의 필요는 없습니다.</p>
<pre data-lang="typescript"><code>OutboxModule.forRoot({ relay: { enabled: false } }),
WebhooksModule.forRoot({
  worker: { enabled: false },
  receivers: {
    stripe: { scheme: 'stripe', secret: process.env.STRIPE_WEBHOOK_SECRET! },
  },
}),</code></pre>
<p><code>providers</code>의 두 매장을 등록하십시오. <code>migrate: true</code>는 개발에 맞는 스타트업에서 스키마를 만듭니다. (생산에 대한 <a href="#/recipes/supabase#deployment">배포</a> 참조) :</p>
<pre data-lang="typescript"><code>{
  provide: PostgresOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: NodePgDatabase, storage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromDrizzle(db), migrate: true }, storage),
},
{
  provide: PostgresWebhookStore,
  inject: [getDrizzleToken(), WebhooksStorage],
  useFactory: (db: NodePgDatabase, storage: WebhooksStorage) =&gt;
    new PostgresWebhookStore({ executor: fromDrizzle(db), migrate: true }, storage),
},</code></pre>
<p>웹훅 변경 사항이 무엇인지에 대한 테이블을 추가하십시오. 만 Nest가 그것을 읽고 정책없는 행 레벨 보안은 브라우저에서 유지합니다. 새 마이그레이션에 추가하십시오.</p>
<pre data-lang="sql"><code>create table public.subscriptions (
  stripe_customer text primary key,
  active boolean not null,
  expires_at timestamptz
);

alter table public.subscriptions enable row level security;</code></pre>
<pre data-lang='typescript title="database/schema.ts"'><code>import { boolean, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const subscriptions = pgTable('subscriptions', {
  stripeCustomer: text('stripe_customer').primaryKey(),
  active: boolean('active').notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
});</code></pre>
<p><code>@Public()</code>은 서명이 무엇인지 확인하고 잘못된 것을 <code>401</code>를 가져옵니다. <code>processInTransaction()</code>는 변경과 같은 거래에서 이벤트의 ID를 기록하므로 redelivery가 아무것도 변경하지 않습니다.</p>
<pre data-lang='typescript title="billing/stripe-webhooks.controller"'><code>import { Controller, HttpCode, Post } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { subscriptions } from '../database/schema.js';

interface StripeEvent {
  id: string;
  type: string;
  data: { object: { customer: string; status: string; cancel_at: number | null } };
}

@Public()
@Controller('webhooks/stripe')
export class StripeWebhooksController {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  @Post()
  @HttpCode(200)
  @VerifyWebhook('stripe')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;StripeEvent&gt;) {
    const { type, data } = webhook.payload;
    if (type !== 'customer.subscription.updated') {
      return;
    }
    const { customer, status, cancel_at } = data.object;
    const values = {
      active: status === 'active',
      expiresAt: cancel_at ? new Date(cancel_at * 1000) : null,
    };
    await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, async () =&gt; {
        await tx
          .insert(subscriptions)
          .values({ stripeCustomer: customer, ...values })
          .onConflictDoUpdate({ target: subscriptions.stripeCustomer, set: values });
      }),
    );
  }
}</code></pre>
<p>시도하려면, <code>STRIPE_WEBHOOK_SECRET</code>에 넣어 서명 비밀을 인쇄하는 줄무늬 CLI와 함께 애플리케이션에 전달 이벤트를 : <a href="https://docs.stripe.com/stripe-cli">↗ Stripe CLI</a></p>
<pre data-lang="bash"><code>$ stripe listen --forward-to localhost:3000/webhooks/stripe
$ stripe trigger customer.subscription.updated</code></pre>
<h2 id="run-scheduled-jobs">예정된 작업</h2>
<p>Nest에서 일을 실행하는 두 가지 방법이 있습니다. 모두 인스턴스의 수에 작업, 각 실행은 그들 중 하나에 발생합니다.</p>
<table>
<thead>
<tr>
<th></th>
<th><code>@nestjs/schedule</code>을 <code>@nestjs/locks</code>로</th>
<th>BullMQ</th>
</tr>
</thead>
<tbody><tr>
<td><strong>어디에서 실행하는 설명.</strong></td>
<td>임대를 보유하고있는 인스턴스에서</td>
<td>그것을 선택하는 노동자에</td>
</tr>
<tr>
<td><strong>실행이 실패하면</strong></td>
<td>다음 틱을 기다리고 있습니다.</td>
<td>뒷쪽과 함께 그것을 retries에</td>
</tr>
<tr>
<td><strong>각 인스턴스가 다운되면</strong></td>
<td>진드기를 놓습니다.</td>
<td>큐에 대한 작업이 기다립니다.</td>
</tr>
<tr>
<td><strong>Postgres에 추가하는 것</strong></td>
<td>하나의 테이블</td>
<td>자신의 스키마</td>
</tr>
<tr>
<td><strong>어떤 다른 것</strong></td>
<td>다른 것</td>
<td>코드, 우선 및 흐름에서 수행 작업</td>
</tr>
<tr>
<td><strong>그것을 선택합니다.</strong></td>
<td>다음 틱 캐치로 건너뛰는 안전 작업</td>
<td>잃지 않는 작업, 또는 긴 실행</td>
</tr>
</tbody></table>
<p>둘 다 동일한 부호를 부르는 수 있습니다:</p>
<pre data-lang='typescript title="billing/subscriptions.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, lt } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { subscriptions } from '../database/schema.js';

@Injectable()
export class SubscriptionsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Catches a subscription whose cancellation event never arrived. */
  async expireOverdue() {
    await this.db
      .update(subscriptions)
      .set({ active: false })
      .where(and(eq(subscriptions.active, true), lt(subscriptions.expiresAt, new Date())));
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <a href="https://supabase.com/docs/guides/cron">Supabase Cron</a>은 Postgres 내부 SQL을 계획하고, 아무 신청도 포함되지 않습니다. 그것은 오래된 줄을 삭제하는 것과 같은 SQL만 일하기를 위한 좋은 적합입니다.</p>
</blockquote>
<h3 id="with-nestjsschedule-and-nestjslocks"><code>@nestjs/schedule</code>과 <code>@nestjs/locks</code>로</h3>
<p><a href="#/application/task-scheduling">@nestjs/schedule</a>은 코드 옆에 애플리케이션 내에서 작업을 실행합니다. 그 자체에서, 그것은 모든 인스턴스에 작업을 실행. <a href="#/reliability/locks">@nestjs/locks</a>는 <code>@OnOneInstance()</code>을 추가합니다. 첫 번째 인스턴스는 임대를 취하고 모든 진드기를 실행합니다. 정지하면 다른 것이 끝나고 깨끗한 폐쇄 후 약 2 초 정도 걸리고 충돌 후 30 초 이내에 :</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/schedule @nestjs/locks</code></pre>
<pre data-lang='typescript title="billing/expire-subscriptions.job"'><code>import { Injectable } from '@nestjs/common';
import { OnOneInstance } from '@nestjs/locks';
import { Cron, CronExpression } from '@nestjs/schedule';
import { SubscriptionsService } from './subscriptions.service.js';

@Injectable()
export class ExpireSubscriptionsJob {
  constructor(private readonly subscriptions: SubscriptionsService) {}

  @Cron(CronExpression.EVERY_HOUR)
  @OnOneInstance({ key: 'subscriptions:expire' })
  async run() {
    await this.subscriptions.expireOverdue();
  }
}</code></pre>
<pre data-lang="typescript"><code>ScheduleModule.forRoot(),
LocksModule.forRoot(),</code></pre>
<p>임대는 모든 인스턴스 공유가 아닌, 프로덕션에서 애플리케이션은 기본 in-memory 저장소에서만 시작될 수 있습니다. 데이터베이스에 보관, 새로운 마이그레이션 테이블:</p>
<pre data-lang="sql"><code>create table public.locks (
  key text primary key,
  owner text,
  fencing_token bigint not null,
  expires_at timestamptz not null
);

alter table public.locks enable row level security;

create sequence public.locks_fencing_token_seq;</code></pre>
<p>그런 다음 드리 즐 테이블과 <code>DrizzleLockStore</code>을 복사하여 데이터베이스에 고정 잠금을 유지하고 <code>providers</code>에 저장을 추가합니다. <a href="#/reliability/locks#keep-locks-in-your-database">↗ Keep locks in your database</a></p>
<h3 id="with-bullmq">BullMQ와</h3>
<p><a href="#/application/queues">BullMQ</a>는 쿼리에서 작업을 유지, 와 retries 과 backoff. 그것은 일반적으로 Redis에서 실행, 또한 PostgreSQL 백엔드, 그래서 Supabase에 이미 가지고 데이터베이스를 사용할 수 있습니다:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/bullmq bullmq</code></pre>
<pre data-lang="typescript"><code>BullModule.forRoot({
  backendFactory: createPostgresBackend,
  connection: { connectionString: process.env.DATABASE_URL!, migrate: true },
}),
BullModule.registerQueue({ name: 'billing' }),</code></pre>
<p><code>migrate: true</code>은 Supabase의 API가 제공하지 않는 스타트업에서 <code>bullmq</code> 스키마를 만듭니다. 마이그레이션은 자문 잠금을 가지고 있으므로 몇 가지 인스턴스를 함께 시작하면 한 번 적용할 수 있습니다.</p>
<blockquote>
<p>Redis를 사용하려면 <code>ioredis</code>을 설치하고 <code>connection: { host, port }</code>로 그 옵션을 교체하십시오. 다른 변경 사항이 없습니다.</p>
</blockquote>
<p>작업 스케줄러는 각 진드기에 작업을 만듭니다. id는 1개의 일정을 만들지만, 많은 인스턴스는 다음과 같이 선언합니다.</p>
<pre data-lang='typescript title="billing/billing.scheduler"'><code>import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import type { Queue } from 'bullmq';

@Injectable()
export class BillingScheduler implements OnApplicationBootstrap {
  constructor(@InjectQueue('billing') private readonly billing: Queue) {}

  async onApplicationBootstrap() {
    await this.billing.upsertJobScheduler(
      'expire-subscriptions',
      { pattern: '0 * * * *' },
      {
        name: 'expire-subscriptions',
        opts: { attempts: 3, backoff: { type: 'exponential', delay: 1000 } },
      },
    );
  }
}</code></pre>
<p>프로세서는 실행, 어느 쪽이든 인스턴스는 무료:</p>
<pre data-lang='typescript title="billing/billing.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { SubscriptionsService } from './subscriptions.service.js';

@Processor('billing')
export class BillingProcessor extends WorkerHost {
  constructor(private readonly subscriptions: SubscriptionsService) {
    super();
  }

  async process(job: Job) {
    if (job.name === 'expire-subscriptions') {
      await this.subscriptions.expireOverdue();
    }
  }
}</code></pre>
<p>동일한 큐는 자신의 코드에서 작업을 걸립니다, 같은 경로는 이메일에 기다릴 수 없습니다. <code>@InjectQueue('billing')</code>과 함께 주입, 그리고 작업에 대한 케이스를 추가 프로세서:</p>
<pre data-lang="typescript"><code>await this.billing.add('send-invoice', { customer }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 1000 },
});</code></pre>
<h2 id="hand-out-file-uploads">파일 업로드를 손으로</h2>
<p>브라우저는 <code>storage.objects</code> 테이블에 대한 정책 아래에서 Supabase Storage에 직접 업로드 할 수 있습니다. 결정이 할당된 서버와 같은 할당량 또는 유료 플랜에 속할 때, 물통을 개인 유지하고 각 업로드를 네트 사인을 할 수 있습니다. 이동에 물통을 만듭니다:</p>
<pre data-lang="sql"><code>insert into storage.buckets (id, name, public) values ('uploads', 'uploads', false);</code></pre>
<pre data-lang='typescript title="uploads/uploads.controller"'><code>import { randomUUID } from 'node:crypto';
import { Controller, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { SupabaseUser } from '../supabase/supabase-auth.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Controller('uploads')
export class UploadsController {
  constructor(private readonly supabase: SupabaseService) {}

  @Post()
  async create(@CurrentUser() user: SupabaseUser) {
    const path = \`\${user.id}/\${randomUUID()}\`;
    const { data, error } = await this.supabase.admin.storage.from('uploads').createSignedUploadUrl(path);
    if (error) {
      throw error;
    }
    return { path: data.path, token: data.token };
  }
}</code></pre>
<p>브라우저는 Supabase로 바로 업로드하므로, 파일을 통해 전달하지 마십시오.</p>
<pre data-lang="typescript"><code>await supabase.storage.from('uploads').uploadToSignedUrl(path, token, file);</code></pre>
<p>파일을 다시 손으로, 관리자 클라이언트에 <code>createSignedUrl(path, 60)</code>는 60 초 동안 작동 하는 링크를 만든다.</p>
<h2 id="test-against-the-local-stack">로컬 스택에 대한 테스트 설명.</h2>
<p>최종 테스트는 실제 토큰과 실제 정책을 사용할 수 있으며 스택이 모두 제공하므로 실제 정책을 사용할 수 있습니다. <code>test/</code>에서 넣어 <code>npx supabase start</code> 및 <code>npx supabase db reset</code>를 실행하십시오.</p>
<pre data-lang='typescript title="notes.e2e-spec.ts"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { SupabaseService } from '../src/supabase/supabase.service.js';

describe('Notes', () =&gt; {
  let app: INestApplication;

  const signUp = async () =&gt; {
    const client = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await client.auth.signUp({
      email: \`\${randomUUID()}@example.test\`,
      password: randomUUID(),
    });
    if (error) {
      throw error;
    }
    return { id: data.user!.id, token: data.session!.access_token };
  };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('shows a user only their own notes', async () =&gt; {
    const [alice, bob] = [await signUp(), await signUp()];
    await app.get(SupabaseService).admin.from('notes').insert([
      { user_id: alice.id, body: 'from alice' },
      { user_id: bob.id, body: 'from bob' },
    ]);

    const { body } = await request(app.getHttpServer())
      .get('/notes')
      .set('Authorization', \`Bearer \${alice.token}\`)
      .expect(200);

    expect(body).toEqual([{ body: 'from alice' }]);
  });
});</code></pre>
<h2 id="move-an-edge-function-to-nest">Edge Function을 Nest로 이동합니다.</h2>
<p>대부분의 함수는 직접적인 역할을 하고, 동시에 하나씩 이동할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>Edge Function</th>
<th>Nest에</th>
</tr>
</thead>
<tbody><tr>
<td><code>Authorization</code> 헤더를 읽고 <code>supabase.auth.getUser()</code>를 호출합니다.</td>
<td><code>SupabaseAuth</code>과 <code>@CurrentUser()</code></td>
</tr>
<tr>
<td>콜러의 헤더로 만든 클라이언트</td>
<td><code>SupabaseService.forUser()</code></td>
</tr>
<tr>
<td>비밀 키로 만든 클라이언트</td>
<td><code>SupabaseService.admin</code></td>
</tr>
<tr>
<td>Verifying Stripe의 서명을 손으로</td>
<td><code>@VerifyWebhook('stripe')</code></td>
</tr>
<tr>
<td><code>pg_cron</code>이 HTTP에서 함수를 호출하는 것</td>
<td><code>@Cron()</code> 또는 BullMQ 작업 스케줄러</td>
</tr>
<tr>
<td><code>supabase secrets set</code></td>
<td>호스트의 환경 변수</td>
</tr>
<tr>
<td>브라우저에서 <code>supabase.functions.invoke('name')</code></td>
<td>액세스 토큰으로 <code>fetch()</code></td>
</tr>
</tbody></table>
<h2 id="the-finished-module">완성 된 모듈</h2>
<p>여기에 함께 유선 위의 모든 것이, 당신이 하나 유지 될 것입니다 작업 실행의 두 가지 방법:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { LocksModule } from '@nestjs/locks';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { ScheduleModule } from '@nestjs/schedule';
import { WebhooksModule, WebhooksStorage } from '@nestjs/webhooks';
import { fromDrizzle, PostgresWebhookStore } from '@nestjs/webhooks/postgres';
import { createPostgresBackend } from 'bullmq';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { AdminUsersController } from './admin/admin-users.controller.js';
import { AdminPolicy } from './admin/admin.policy.js';
import { BillingProcessor } from './billing/billing.processor.js';
import { BillingScheduler } from './billing/billing.scheduler.js';
import { ExpireSubscriptionsJob } from './billing/expire-subscriptions.job.js';
import { StripeWebhooksController } from './billing/stripe-webhooks.controller.js';
import { SubscriptionsService } from './billing/subscriptions.service.js';
import { DrizzleLockStore } from './database/drizzle-lock.store.js';
import { RowLevelSecurity } from './database/row-level-security.js';
import { MeController } from './me/me.controller.js';
import { NotesController } from './notes/notes.controller.js';
import { NotesRepository } from './notes/notes.repository.js';
import { SupabaseAuth } from './supabase/supabase-auth.js';
import { SupabaseService } from './supabase/supabase.service.js';
import { UploadsController } from './uploads/uploads.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot(), // first, as the lines below read process.env
    AuthenticationModule.forRoot({}),
    AuthorizationModule.forRoot({ globalGuard: false }),
    DrizzleModule.forRoot({ drizzle, connection: process.env.DATABASE_URL! }),
    OutboxModule.forRoot({ relay: { enabled: false } }),
    WebhooksModule.forRoot({
      worker: { enabled: false },
      receivers: {
        stripe: { scheme: 'stripe', secret: process.env.STRIPE_WEBHOOK_SECRET! },
      },
    }),
    // Jobs with @nestjs/schedule and @nestjs/locks
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    // Jobs with BullMQ
    BullModule.forRoot({
      backendFactory: createPostgresBackend,
      connection: { connectionString: process.env.DATABASE_URL!, migrate: true },
    }),
    BullModule.registerQueue({ name: 'billing' }),
  ],
  controllers: [
    MeController,
    NotesController,
    AdminUsersController,
    StripeWebhooksController,
    UploadsController,
  ],
  providers: [
    SupabaseAuth,
    SupabaseService,
    RowLevelSecurity,
    NotesRepository,
    AdminPolicy,
    SubscriptionsService,
    {
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, storage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db), migrate: true }, storage),
    },
    {
      provide: PostgresWebhookStore,
      inject: [getDrizzleToken(), WebhooksStorage],
      useFactory: (db: NodePgDatabase, storage: WebhooksStorage) =&gt;
        new PostgresWebhookStore({ executor: fromDrizzle(db), migrate: true }, storage),
    },
    // Jobs with @nestjs/schedule and @nestjs/locks
    ExpireSubscriptionsJob,
    DrizzleLockStore,
    // Jobs with BullMQ
    BillingScheduler,
    BillingProcessor,
  ],
})
export class AppModule {}</code></pre>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableCors({ origin: process.env.WEB_ORIGIN });
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>enableShutdownHooks()</code>은 실행 작업 완료를 허용하고 배포가 인스턴스를 중지 할 때 임대를 전달합니다.</p>
<h2 id="deployment">배포</h2>
<p>Nest는 Supabase에서 별도로 <a href="#/deployment">배포</a>합니다. Node.js (Deployment 참조)를 실행하는 것은 아무것도. 모든 쿼리가 그 거리를 교차로로로로 데이터베이스의 영역에 닫습니다.</p>
<p>호스팅 프로젝트에 마이그레이션을 적용:</p>
<pre data-lang="bash"><code>$ npx supabase link --project-ref your-project-ref
$ npx supabase db push</code></pre>
<p>호스트에 동일한 환경 변수를 설정하고, 호스팅 프로젝트의 값과 Query Postgres에서 연결 문자열을 직접 설정합니다. 각 인스턴스는 자체 연결을 열고, Drizzle과 BullMQ의 경우, 프로젝트의 연결 제한에 대해 계산합니다. <a href="#/recipes/supabase#query-postgres-directly">↗ Query Postgres directly</a> <a href="https://supabase.com/docs/guides/database/connection-management">↗ connection limit</a></p>
<p>webhook 저장소는 새 버전 부츠를 변경하지 않아야 합니다., 롤링 배포의 중간에. <code>migrate: true</code>을 두 개에서 제거하고 새 버전이 시작되기 전에 마이그레이션을 적용, <code>DATABASE_URL</code> 세트. BullMQ는 advisory lock에서 하나의 트랜잭션에서 실행할 수 있습니다.</p>
<pre data-lang="bash"><code>$ npx @nestjs/webhooks migrate
$ npx @nestjs/outbox migrate</code></pre>
`,
  en: `<p>Supabase gives an application a Postgres database, sign-in, file storage and an API that the browser can call directly, which covers a lot without a backend. What it leaves out is the work that needs a secret, a retry or a clock: Stripe webhooks, scheduled jobs, queues, an admin API. Nest takes on that work next to Supabase, on the same database and for the same users.</p>
<table>
<thead>
<tr>
<th>Stays in Supabase</th>
<th>Goes in Nest</th>
</tr>
</thead>
<tbody><tr>
<td>Sign-up, sign-in and password resets</td>
<td>Checking who is calling, and what they may do</td>
</tr>
<tr>
<td>Postgres, its migrations and row level security</td>
<td>Business rules, and queries that span many tables</td>
</tr>
<tr>
<td>Browser reads and writes that row level security covers</td>
<td>Anything that needs a secret: payments, email, other APIs</td>
</tr>
<tr>
<td>Storage and Realtime</td>
<td>Stripe webhooks, scheduled jobs, queues and an admin API</td>
</tr>
</tbody></table>
<p>The browser keeps calling Supabase directly for what row level security covers, and calls Nest with the same access token for the rest.</p>
<p>If a short function or two is all you need, <a href="https://supabase.com/docs/guides/functions">Edge Functions</a> may be enough, with no server to run. They have <a href="https://supabase.com/docs/guides/functions/limits">limits on CPU time and duration</a> and nowhere to run a queue's worker, so Nest fits better once you have jobs, queues or many routes that share code.</p>
<p>This recipe builds such an application on the local Supabase stack, so that you can run each step as you read. <a href="#/recipes/supabase#the-finished-module">The finished module</a> shows how the pieces are wired together.</p>
<h2 id="create-the-projects">Create the projects</h2>
<p>The local stack needs Docker.</p>
<pre data-lang="bash"><code>$ npx @nestjs/cli new my-api
$ cd my-api
$ npx supabase init
$ npx supabase start</code></pre>
<p><code>npx supabase status -o env</code> prints the stack's URLs and keys. Put <code>API_URL</code>, <code>PUBLISHABLE_KEY</code>, <code>SECRET_KEY</code> and <code>DB_URL</code> in <code>.env</code>, under the names this recipe reads:</p>
<pre data-lang="bash"><code>SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres</code></pre>
<blockquote>
<p><strong>Warning</strong> The secret key bypasses row level security. It belongs on the server only, and never in anything you ship to a browser or a mobile app.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> A hosted project has the same keys in its dashboard. Supabase is <a href="https://supabase.com/docs/guides/api/api-keys">deprecating</a> the older <code>anon</code> and <code>service_role</code> keys by the end of 2026, so use these two.</p>
</blockquote>
<p>Load <code>.env</code> with <a href="#/application/configuration"><code>@nestjs/config</code></a>:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/config</code></pre>
<pre data-lang="typescript"><code>@Module({
  imports: [ConfigModule.forRoot()],
})
export class AppModule {}</code></pre>
<p>Keep it first in <code>imports</code>, as the modules you'll add after it read <code>process.env</code> as they're declared. A module declared in another file reads it earlier, when the file is imported, so use <code>forRootAsync()</code> for what you register there.</p>
<h2 id="define-a-table">Define a table</h2>
<p>The schema stays in Supabase's migrations:</p>
<pre data-lang="bash"><code>$ npx supabase migration new notes</code></pre>
<p>Write the table in the file this creates under <code>supabase/migrations</code>, with a policy that lets users reach only their own rows. <code>auth.uid()</code> is the user the request's access token belongs to:</p>
<pre data-lang="sql"><code>create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  body text not null
);

alter table public.notes enable row level security;

create policy "Users manage their own notes" on public.notes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);</code></pre>
<p>Apply it to the local database:</p>
<pre data-lang="bash"><code>$ npx supabase db reset</code></pre>
<blockquote>
<p><strong>Warning</strong> Supabase's API serves the tables in the <code>public</code> schema to anyone with the publishable key, and that key is in your browser code. Enable row level security on every table you create there, including those only Nest uses. With it enabled and no policy, the key reads nothing.</p>
</blockquote>
<h2 id="verify-supabase-tokens">Verify Supabase tokens</h2>
<p>Supabase Auth signs an access token for each signed-in user, and publishes the public keys that verify it. <a href="#/security/authentication"><code>@nestjs/authentication</code></a> can verify tokens from another issuer, so Nest needs no secret from Supabase to know who is calling:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authentication</code></pre>
<pre data-lang='typescript title="supabase/supabase-auth.ts"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';

export interface SupabaseUser {
  id: string;
  email?: string;
  role?: string;
}

@Injectable()
export class SupabaseAuth extends JwtBearerProvider&lt;SupabaseUser&gt; {
  constructor(registry: AuthenticationRegistry) {
    super({
      jwks: \`\${process.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json\`,
      issuer: \`\${process.env.SUPABASE_URL}/auth/v1\`,
      audience: 'authenticated',
    });
    registry.registerProvider(this);
  }

  validate(claims: JwtClaims) {
    if (!claims.sub) {
      return null;
    }
    const { email, app_metadata } = claims as JwtClaims &amp; {
      email?: string;
      app_metadata?: { role?: string };
    };
    return { id: claims.sub, email, role: app_metadata?.role };
  }
}</code></pre>
<p>The role comes from <code>app_metadata</code>, which only your server can change. A signed-in user can change their own <code>user_metadata</code> with <code>supabase.auth.updateUser()</code>, so never base a decision on it.</p>
<p>Register the module and the provider:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [AuthenticationModule.forRoot({})],
  providers: [SupabaseAuth],
})
export class AppModule {}</code></pre>
<p>The module registers a global guard, so every route now answers <code>401 Unauthorized</code> without a valid token, including one with a bad signature, another issuer or audience, or an expired one. Mark a route that stays open with <code>@Public()</code>, and read the user with <code>@CurrentUser()</code>:</p>
<pre data-lang='typescript title="me/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { SupabaseUser } from '../supabase/supabase-auth.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: SupabaseUser) {
    return user;
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> A project still on the legacy JWT secret signs tokens with it and publishes no keys. Pass <code>key: process.env.SUPABASE_JWT_SECRET</code> instead of <code>jwks</code>, until you <a href="https://supabase.com/docs/guides/auth/signing-keys">migrate to signing keys</a>.</p>
</blockquote>
<h2 id="call-nest-from-the-browser">Call Nest from the browser</h2>
<p>The browser sends the access token that Supabase gave it. <code>getSession()</code> refreshes the token when it has expired:</p>
<pre data-lang="typescript"><code>const { data: { session } } = await supabase.auth.getSession();

const response = await fetch(\`\${API_URL}/me\`, {
  headers: { Authorization: \`Bearer \${session.access_token}\` },
});</code></pre>
<p>If the browser calls Nest on another origin, <a href="#/security/cors">allow that origin</a> when the application starts:</p>
<pre data-lang='typescript title="main.ts"'><code>app.enableCors({ origin: process.env.WEB_ORIGIN });</code></pre>
<h2 id="query-as-the-user-or-as-the-server">Query as the user, or as the server</h2>
<p><code>@supabase/supabase-js</code> is a client for your database's REST API. Generate types from your schema, so that a query on a table or a column that doesn't exist fails to compile, and run this again after each migration:</p>
<pre data-lang="bash"><code>$ npm i --save @supabase/supabase-js
$ npx supabase gen types typescript --local &gt; src/supabase/database.types.ts</code></pre>
<p>Create one client for the server, and one per request for the user. A client holds no database connection, so that's cheap:</p>
<pre data-lang='typescript title="supabase/supabase.service"'><code>import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types.js';

const options = { auth: { persistSession: false, autoRefreshToken: false } };

@Injectable()
export class SupabaseService {
  /** Bypasses row level security. Only for what the server does on its own. */
  readonly admin = createClient&lt;Database&gt;(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    options,
  );

  /** Queries as the user who sent the token, so row level security applies. */
  forUser(token: string) {
    return createClient&lt;Database&gt;(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
      ...options,
      accessToken: async () =&gt; token,
    });
  }
}</code></pre>
<p>A small decorator reads the token that the guard has already verified:</p>
<pre data-lang='typescript title="supabase/access-token.decorator"'><code>import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

export const AccessToken = createParamDecorator((_: unknown, context: ExecutionContext) =&gt; {
  const { authorization } = context.switchToHttp().getRequest().headers;
  return authorization?.replace(/^Bearer /i, '');
});</code></pre>
<p>Prefer <code>forUser()</code> in a route that acts for a user. Your policies keep applying, so a query that forgets a filter still returns only that user's rows, and an insert for someone else is refused:</p>
<pre data-lang='typescript title="notes/notes.controller"'><code>import { Body, Controller, Get, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { AccessToken } from '../supabase/access-token.decorator.js';
import type { SupabaseUser } from '../supabase/supabase-auth.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Controller('notes')
export class NotesController {
  constructor(private readonly supabase: SupabaseService) {}

  @Get()
  async findAll(@AccessToken() token: string) {
    const { data, error } = await this.supabase.forUser(token).from('notes').select('body');
    if (error) {
      throw error;
    }
    return data;
  }

  @Post()
  async create(
    @AccessToken() token: string,
    @CurrentUser() user: SupabaseUser,
    @Body('body') body: string,
  ) {
    const { error } = await this.supabase.forUser(token).from('notes').insert({ user_id: user.id, body });
    if (error) {
      throw error;
    }
  }
}</code></pre>
<p>Use <code>admin</code> for what the server does on its own behalf, where no user is involved, as in a job or a webhook.</p>
<h2 id="query-postgres-directly">Query Postgres directly</h2>
<p>For transactions and for queries that the REST API can't express, connect to the database with <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a> or another <a href="#/data/overview">database integration</a>. The webhooks and jobs below use this connection too:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/drizzle drizzle-orm pg</code></pre>
<pre data-lang="typescript"><code>DrizzleModule.forRoot({ drizzle, connection: process.env.DATABASE_URL! }),</code></pre>
<p>Locally, <code>DATABASE_URL</code> is the stack's <code>DB_URL</code>. On a hosted project, Nest is a persistent backend, so use the <a href="https://supabase.com/docs/guides/database/connecting-to-postgres">direct connection string</a>, or the shared pooler in session mode if your host only has IPv4. The pooler's transaction mode doesn't support prepared statements, nor the <code>LISTEN</code> that BullMQ's PostgreSQL backend uses.</p>
<p>Supabase's migrations stay the source of truth, so the Drizzle schema only describes the tables to query:</p>
<pre data-lang='typescript title="database/schema.ts"'><code>import { pgTable, text, uuid } from 'drizzle-orm/pg-core';

export const notes = pgTable('notes', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  body: text('body').notNull(),
});</code></pre>
<blockquote>
<p><strong>Warning</strong> Row level security doesn't protect these queries. The <code>postgres</code> role bypasses it, so a query with no filter returns every user's rows, and each query has to check the owner itself.</p>
</blockquote>
<p>To keep your policies on a direct query instead, run it in a transaction as the <code>authenticated</code> role, with the claims that <code>auth.uid()</code> reads:</p>
<pre data-lang='typescript title="database/row-level-security.ts"'><code>import { Injectable } from '@nestjs/common';
import type { JwtClaims } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

type Transaction = Parameters&lt;Parameters&lt;NodePgDatabase['transaction']&gt;[0]&gt;[0];

@Injectable()
export class RowLevelSecurity {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  asUser&lt;T&gt;(claims: JwtClaims, work: (tx: Transaction) =&gt; Promise&lt;T&gt;): Promise&lt;T&gt; {
    return this.db.transaction(async (tx) =&gt; {
      await tx.execute(sql\`
        select set_config('request.jwt.claims', \${JSON.stringify(claims)}, true),
               set_config('role', 'authenticated', true)
      \`);
      return work(tx);
    });
  }
}</code></pre>
<p>Both settings end with the transaction, so they never reach the next query on that connection. Here's each way side by side, with <code>@CurrentSession()</code> giving a route the verified claims:</p>
<pre data-lang='typescript title="notes/notes.repository"'><code>import { Injectable } from '@nestjs/common';
import type { JwtClaims } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { RowLevelSecurity } from '../database/row-level-security.js';
import { notes } from '../database/schema.js';
import type { SupabaseUser } from '../supabase/supabase-auth.js';

@Injectable()
export class NotesRepository {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly rls: RowLevelSecurity,
  ) {}

  /** Checks the owner itself. */
  findAll(user: SupabaseUser) {
    return this.db.select({ body: notes.body }).from(notes).where(eq(notes.userId, user.id));
  }

  /** Leaves the owner to the table's policy. */
  findAllAsUser(claims: JwtClaims) {
    return this.rls.asUser(claims, (tx) =&gt; tx.select({ body: notes.body }).from(notes));
  }
}</code></pre>
<h2 id="protect-an-admin-api">Protect an admin API</h2>
<p>An admin API is what the browser can't do itself, as it needs the secret key. Keep a user's role in <code>app_metadata</code>, which <code>SupabaseAuth</code> already reads, and set it from the server:</p>
<pre data-lang="typescript"><code>await supabase.admin.auth.admin.updateUserById(userId, {
  app_metadata: { role: 'admin' },
});</code></pre>
<p>The role is in the user's next token, so someone already signed in gets it when their token refreshes, within an hour by default.</p>
<p>Check it with <a href="#/security/authorization"><code>@nestjs/authorization</code></a>:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authorization</code></pre>
<pre data-lang='typescript title="admin/admin.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { SupabaseUser } from '../supabase/supabase-auth.js';

@Policy()
export class AdminPolicy {
  manage(user: SupabaseUser | null) {
    return user?.role === 'admin';
  }
}</code></pre>
<pre data-lang='typescript title="admin/admin-users.controller"'><code>import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthorizationGuard, Can } from '@nestjs/authorization';
import { SupabaseService } from '../supabase/supabase.service.js';
import { AdminPolicy } from './admin.policy.js';

@UseGuards(AuthorizationGuard)
@Can(AdminPolicy, 'manage')
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly supabase: SupabaseService) {}

  @Get()
  async findAll() {
    const { data, error } = await this.supabase.admin.auth.admin.listUsers();
    if (error) {
      throw error;
    }
    return data.users.map(({ id, email }) =&gt; ({ id, email }));
  }
}</code></pre>
<p>Register the module with <code>AuthorizationModule.forRoot({ globalGuard: false })</code>, and <code>AdminPolicy</code> in <code>providers</code>. Its global guard is on by default and denies every route that has no <code>@Can()</code>, which would also close the routes above. A guest gets <code>401</code>, a user without the role <code>403</code>.</p>
<h2 id="receive-stripe-webhooks">Receive Stripe webhooks</h2>
<p><a href="#/http/webhooks"><code>@nestjs/webhooks</code></a> verifies a webhook's signature and remembers which events it has processed. It keeps its state in your database, through <code>@nestjs/outbox</code>, in schemas of their own. Supabase's API doesn't serve those schemas, so they stay private:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/webhooks @nestjs/outbox</code></pre>
<p>The signature covers the exact bytes that Stripe sent, so create the application with <code>rawBody</code>:</p>
<pre data-lang='typescript title="main.ts"'><code>const app = await NestFactory.create(AppModule, { rawBody: true });</code></pre>
<p>Name the sender in the module's <code>receivers</code>, with the signing secret from the Stripe dashboard or from <code>stripe listen</code>. This application only receives webhooks, so it needs neither of the background workers:</p>
<pre data-lang="typescript"><code>OutboxModule.forRoot({ relay: { enabled: false } }),
WebhooksModule.forRoot({
  worker: { enabled: false },
  receivers: {
    stripe: { scheme: 'stripe', secret: process.env.STRIPE_WEBHOOK_SECRET! },
  },
}),</code></pre>
<p>Register the two stores in <code>providers</code>. <code>migrate: true</code> creates their schemas at startup, which suits development (see <a href="#/recipes/supabase#deployment">Deployment</a> for production):</p>
<pre data-lang="typescript"><code>{
  provide: PostgresOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: NodePgDatabase, storage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromDrizzle(db), migrate: true }, storage),
},
{
  provide: PostgresWebhookStore,
  inject: [getDrizzleToken(), WebhooksStorage],
  useFactory: (db: NodePgDatabase, storage: WebhooksStorage) =&gt;
    new PostgresWebhookStore({ executor: fromDrizzle(db), migrate: true }, storage),
},</code></pre>
<p>Add a table for what the webhook changes. Only Nest reads it, and the policy-less row level security keeps it from the browser. Add it to a new migration:</p>
<pre data-lang="sql"><code>create table public.subscriptions (
  stripe_customer text primary key,
  active boolean not null,
  expires_at timestamptz
);

alter table public.subscriptions enable row level security;</code></pre>
<pre data-lang='typescript title="database/schema.ts"'><code>import { boolean, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const subscriptions = pgTable('subscriptions', {
  stripeCustomer: text('stripe_customer').primaryKey(),
  active: boolean('active').notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
});</code></pre>
<p>The route is <code>@Public()</code>, as the signature is what authenticates it, and an invalid one gets <code>401</code>. <code>processInTransaction()</code> records the event's id in the same transaction as your change, so a redelivery changes nothing:</p>
<pre data-lang='typescript title="billing/stripe-webhooks.controller"'><code>import { Controller, HttpCode, Post } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { subscriptions } from '../database/schema.js';

interface StripeEvent {
  id: string;
  type: string;
  data: { object: { customer: string; status: string; cancel_at: number | null } };
}

@Public()
@Controller('webhooks/stripe')
export class StripeWebhooksController {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  @Post()
  @HttpCode(200)
  @VerifyWebhook('stripe')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;StripeEvent&gt;) {
    const { type, data } = webhook.payload;
    if (type !== 'customer.subscription.updated') {
      return;
    }
    const { customer, status, cancel_at } = data.object;
    const values = {
      active: status === 'active',
      expiresAt: cancel_at ? new Date(cancel_at * 1000) : null,
    };
    await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, async () =&gt; {
        await tx
          .insert(subscriptions)
          .values({ stripeCustomer: customer, ...values })
          .onConflictDoUpdate({ target: subscriptions.stripeCustomer, set: values });
      }),
    );
  }
}</code></pre>
<p>To try it, forward events to your application with the <a href="https://docs.stripe.com/stripe-cli">Stripe CLI</a>, which prints the signing secret to put in <code>STRIPE_WEBHOOK_SECRET</code>:</p>
<pre data-lang="bash"><code>$ stripe listen --forward-to localhost:3000/webhooks/stripe
$ stripe trigger customer.subscription.updated</code></pre>
<h2 id="run-scheduled-jobs">Run scheduled jobs</h2>
<p>There are two ways to run a job in Nest. Both work on any number of instances, and each run happens on one of them:</p>
<table>
<thead>
<tr>
<th></th>
<th><code>@nestjs/schedule</code> with <code>@nestjs/locks</code></th>
<th>BullMQ</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Where it runs</strong></td>
<td>In the instance that holds the lease</td>
<td>In a worker that picks it up</td>
</tr>
<tr>
<td><strong>If a run fails</strong></td>
<td>It waits for the next tick</td>
<td>It retries, with a backoff</td>
</tr>
<tr>
<td><strong>If every instance is down</strong></td>
<td>The tick is missed</td>
<td>The job waits in the queue</td>
</tr>
<tr>
<td><strong>What it adds to Postgres</strong></td>
<td>One table</td>
<td>A schema of its own</td>
</tr>
<tr>
<td><strong>What else it does</strong></td>
<td>Nothing else</td>
<td>Jobs enqueued from your code, priorities and flows</td>
</tr>
<tr>
<td><strong>Choose it for</strong></td>
<td>A job that's safe to skip, as the next tick catches up</td>
<td>A job that mustn't be lost, or runs for long</td>
</tr>
</tbody></table>
<p>Both can call the same code:</p>
<pre data-lang='typescript title="billing/subscriptions.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, lt } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { subscriptions } from '../database/schema.js';

@Injectable()
export class SubscriptionsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Catches a subscription whose cancellation event never arrived. */
  async expireOverdue() {
    await this.db
      .update(subscriptions)
      .set({ active: false })
      .where(and(eq(subscriptions.active, true), lt(subscriptions.expiresAt, new Date())));
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <a href="https://supabase.com/docs/guides/cron">Supabase Cron</a> schedules SQL inside Postgres, with no application involved. It's a good fit for a job that's only SQL, such as deleting old rows.</p>
</blockquote>
<h3 id="with-nestjsschedule-and-nestjslocks">With <code>@nestjs/schedule</code> and <code>@nestjs/locks</code></h3>
<p><a href="#/application/task-scheduling"><code>@nestjs/schedule</code></a> runs a job inside the application, next to the code it calls. On its own, it runs the job on every instance. <a href="#/reliability/locks"><code>@nestjs/locks</code></a> adds <code>@OnOneInstance()</code>: the first instance to fire takes a lease and runs every tick while it's up, and the others skip them. When it stops, another takes over, about a second after a clean shutdown and within 30 seconds after a crash:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/schedule @nestjs/locks</code></pre>
<pre data-lang='typescript title="billing/expire-subscriptions.job"'><code>import { Injectable } from '@nestjs/common';
import { OnOneInstance } from '@nestjs/locks';
import { Cron, CronExpression } from '@nestjs/schedule';
import { SubscriptionsService } from './subscriptions.service.js';

@Injectable()
export class ExpireSubscriptionsJob {
  constructor(private readonly subscriptions: SubscriptionsService) {}

  @Cron(CronExpression.EVERY_HOUR)
  @OnOneInstance({ key: 'subscriptions:expire' })
  async run() {
    await this.subscriptions.expireOverdue();
  }
}</code></pre>
<pre data-lang="typescript"><code>ScheduleModule.forRoot(),
LocksModule.forRoot(),</code></pre>
<p>The lease has to live somewhere that all instances share, and in production the application refuses to start with only the default in-memory store. Keep it in your database, with a table in a new migration:</p>
<pre data-lang="sql"><code>create table public.locks (
  key text primary key,
  owner text,
  fencing_token bigint not null,
  expires_at timestamptz not null
);

alter table public.locks enable row level security;

create sequence public.locks_fencing_token_seq;</code></pre>
<p>Then copy the Drizzle table and <code>DrizzleLockStore</code> from <a href="#/reliability/locks#keep-locks-in-your-database">Keep locks in your database</a>, and add the store to <code>providers</code>.</p>
<h3 id="with-bullmq">With BullMQ</h3>
<p><a href="#/application/queues">BullMQ</a> keeps jobs in a queue, with retries and a backoff. It usually runs on Redis, and it also has a PostgreSQL backend, so on Supabase it can use the database you already have:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/bullmq bullmq</code></pre>
<pre data-lang="typescript"><code>BullModule.forRoot({
  backendFactory: createPostgresBackend,
  connection: { connectionString: process.env.DATABASE_URL!, migrate: true },
}),
BullModule.registerQueue({ name: 'billing' }),</code></pre>
<p><code>migrate: true</code> creates the <code>bullmq</code> schema at startup, which Supabase's API doesn't serve. The migration takes an advisory lock, so several instances starting together apply it once.</p>
<blockquote>
<p><strong>Hint</strong> To use Redis, install <code>ioredis</code> and replace those options with <code>connection: { host, port }</code>. Nothing else changes.</p>
</blockquote>
<p>A job scheduler creates the job on each tick. The id makes it one schedule, however many instances declare it:</p>
<pre data-lang='typescript title="billing/billing.scheduler"'><code>import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import type { Queue } from 'bullmq';

@Injectable()
export class BillingScheduler implements OnApplicationBootstrap {
  constructor(@InjectQueue('billing') private readonly billing: Queue) {}

  async onApplicationBootstrap() {
    await this.billing.upsertJobScheduler(
      'expire-subscriptions',
      { pattern: '0 * * * *' },
      {
        name: 'expire-subscriptions',
        opts: { attempts: 3, backoff: { type: 'exponential', delay: 1000 } },
      },
    );
  }
}</code></pre>
<p>The processor runs it, on whichever instance is free:</p>
<pre data-lang='typescript title="billing/billing.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { SubscriptionsService } from './subscriptions.service.js';

@Processor('billing')
export class BillingProcessor extends WorkerHost {
  constructor(private readonly subscriptions: SubscriptionsService) {
    super();
  }

  async process(job: Job) {
    if (job.name === 'expire-subscriptions') {
      await this.subscriptions.expireOverdue();
    }
  }
}</code></pre>
<p>The same queue takes jobs from your own code, such as a route that shouldn't wait for an email. Inject it with <code>@InjectQueue('billing')</code>, and add a case for the job to the processor:</p>
<pre data-lang="typescript"><code>await this.billing.add('send-invoice', { customer }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 1000 },
});</code></pre>
<h2 id="hand-out-file-uploads">Hand out file uploads</h2>
<p>A browser can upload to Supabase Storage directly, under policies on the <code>storage.objects</code> table. When the decision belongs on the server, such as a quota or a paid plan, keep the bucket private and let Nest sign each upload. Create the bucket in a migration:</p>
<pre data-lang="sql"><code>insert into storage.buckets (id, name, public) values ('uploads', 'uploads', false);</code></pre>
<pre data-lang='typescript title="uploads/uploads.controller"'><code>import { randomUUID } from 'node:crypto';
import { Controller, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { SupabaseUser } from '../supabase/supabase-auth.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Controller('uploads')
export class UploadsController {
  constructor(private readonly supabase: SupabaseService) {}

  @Post()
  async create(@CurrentUser() user: SupabaseUser) {
    const path = \`\${user.id}/\${randomUUID()}\`;
    const { data, error } = await this.supabase.admin.storage.from('uploads').createSignedUploadUrl(path);
    if (error) {
      throw error;
    }
    return { path: data.path, token: data.token };
  }
}</code></pre>
<p>The browser then uploads straight to Supabase, so the file never passes through your application:</p>
<pre data-lang="typescript"><code>await supabase.storage.from('uploads').uploadToSignedUrl(path, token, file);</code></pre>
<p>To hand a file back, <code>createSignedUrl(path, 60)</code> on the admin client makes a link that works for 60 seconds.</p>
<h2 id="test-against-the-local-stack">Test against the local stack</h2>
<p>An end-to-end test can use real tokens and your real policies, as the stack gives you both. Put it in <code>test/</code>, and run <code>npx supabase start</code> and <code>npx supabase db reset</code> before it:</p>
<pre data-lang='typescript title="notes.e2e-spec.ts"'><code>import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { SupabaseService } from '../src/supabase/supabase.service.js';

describe('Notes', () =&gt; {
  let app: INestApplication;

  const signUp = async () =&gt; {
    const client = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await client.auth.signUp({
      email: \`\${randomUUID()}@example.test\`,
      password: randomUUID(),
    });
    if (error) {
      throw error;
    }
    return { id: data.user!.id, token: data.session!.access_token };
  };

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());

  it('shows a user only their own notes', async () =&gt; {
    const [alice, bob] = [await signUp(), await signUp()];
    await app.get(SupabaseService).admin.from('notes').insert([
      { user_id: alice.id, body: 'from alice' },
      { user_id: bob.id, body: 'from bob' },
    ]);

    const { body } = await request(app.getHttpServer())
      .get('/notes')
      .set('Authorization', \`Bearer \${alice.token}\`)
      .expect(200);

    expect(body).toEqual([{ body: 'from alice' }]);
  });
});</code></pre>
<h2 id="move-an-edge-function-to-nest">Move an Edge Function to Nest</h2>
<p>Most of a function has a direct counterpart, and you can move them one at a time, as both use the same tokens and database:</p>
<table>
<thead>
<tr>
<th>In an Edge Function</th>
<th>In Nest</th>
</tr>
</thead>
<tbody><tr>
<td>Reading the <code>Authorization</code> header and calling <code>supabase.auth.getUser()</code></td>
<td><code>SupabaseAuth</code> and <code>@CurrentUser()</code></td>
</tr>
<tr>
<td>A client created with the caller's header</td>
<td><code>SupabaseService.forUser()</code></td>
</tr>
<tr>
<td>A client created with the secret key</td>
<td><code>SupabaseService.admin</code></td>
</tr>
<tr>
<td>Verifying Stripe's signature by hand</td>
<td><code>@VerifyWebhook('stripe')</code></td>
</tr>
<tr>
<td><code>pg_cron</code> calling the function over HTTP</td>
<td><code>@Cron()</code>, or a BullMQ job scheduler</td>
</tr>
<tr>
<td><code>supabase secrets set</code></td>
<td>Your host's environment variables</td>
</tr>
<tr>
<td><code>supabase.functions.invoke('name')</code> in the browser</td>
<td><code>fetch()</code> with the access token</td>
</tr>
</tbody></table>
<h2 id="the-finished-module">The finished module</h2>
<p>Here's everything above wired together, with both ways of running a job, of which you'll keep one:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { LocksModule } from '@nestjs/locks';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { ScheduleModule } from '@nestjs/schedule';
import { WebhooksModule, WebhooksStorage } from '@nestjs/webhooks';
import { fromDrizzle, PostgresWebhookStore } from '@nestjs/webhooks/postgres';
import { createPostgresBackend } from 'bullmq';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { AdminUsersController } from './admin/admin-users.controller.js';
import { AdminPolicy } from './admin/admin.policy.js';
import { BillingProcessor } from './billing/billing.processor.js';
import { BillingScheduler } from './billing/billing.scheduler.js';
import { ExpireSubscriptionsJob } from './billing/expire-subscriptions.job.js';
import { StripeWebhooksController } from './billing/stripe-webhooks.controller.js';
import { SubscriptionsService } from './billing/subscriptions.service.js';
import { DrizzleLockStore } from './database/drizzle-lock.store.js';
import { RowLevelSecurity } from './database/row-level-security.js';
import { MeController } from './me/me.controller.js';
import { NotesController } from './notes/notes.controller.js';
import { NotesRepository } from './notes/notes.repository.js';
import { SupabaseAuth } from './supabase/supabase-auth.js';
import { SupabaseService } from './supabase/supabase.service.js';
import { UploadsController } from './uploads/uploads.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot(), // first, as the lines below read process.env
    AuthenticationModule.forRoot({}),
    AuthorizationModule.forRoot({ globalGuard: false }),
    DrizzleModule.forRoot({ drizzle, connection: process.env.DATABASE_URL! }),
    OutboxModule.forRoot({ relay: { enabled: false } }),
    WebhooksModule.forRoot({
      worker: { enabled: false },
      receivers: {
        stripe: { scheme: 'stripe', secret: process.env.STRIPE_WEBHOOK_SECRET! },
      },
    }),
    // Jobs with @nestjs/schedule and @nestjs/locks
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    // Jobs with BullMQ
    BullModule.forRoot({
      backendFactory: createPostgresBackend,
      connection: { connectionString: process.env.DATABASE_URL!, migrate: true },
    }),
    BullModule.registerQueue({ name: 'billing' }),
  ],
  controllers: [
    MeController,
    NotesController,
    AdminUsersController,
    StripeWebhooksController,
    UploadsController,
  ],
  providers: [
    SupabaseAuth,
    SupabaseService,
    RowLevelSecurity,
    NotesRepository,
    AdminPolicy,
    SubscriptionsService,
    {
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, storage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db), migrate: true }, storage),
    },
    {
      provide: PostgresWebhookStore,
      inject: [getDrizzleToken(), WebhooksStorage],
      useFactory: (db: NodePgDatabase, storage: WebhooksStorage) =&gt;
        new PostgresWebhookStore({ executor: fromDrizzle(db), migrate: true }, storage),
    },
    // Jobs with @nestjs/schedule and @nestjs/locks
    ExpireSubscriptionsJob,
    DrizzleLockStore,
    // Jobs with BullMQ
    BillingScheduler,
    BillingProcessor,
  ],
})
export class AppModule {}</code></pre>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableCors({ origin: process.env.WEB_ORIGIN });
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>enableShutdownHooks()</code> lets a running job finish and passes its lease on when a deploy stops an instance.</p>
<h2 id="deployment">Deployment</h2>
<p>Nest deploys separately from Supabase, on anything that runs Node.js (see <a href="#/deployment">Deployment</a>). Host it close to your database's region, as every query crosses that distance.</p>
<p>Apply your migrations to the hosted project:</p>
<pre data-lang="bash"><code>$ npx supabase link --project-ref your-project-ref
$ npx supabase db push</code></pre>
<p>Set the same environment variables on your host, with the hosted project's values and the connection string from <a href="#/recipes/supabase#query-postgres-directly">Query Postgres directly</a>. Each instance opens its own connections, for Drizzle and for BullMQ, so count them against your project's <a href="https://supabase.com/docs/guides/database/connection-management">connection limit</a>.</p>
<p>The webhook stores shouldn't change a schema while a new version boots, in the middle of a rolling deploy. Remove <code>migrate: true</code> from those two, and apply their migrations as a step before the new version starts, with <code>DATABASE_URL</code> set. BullMQ's can stay, as it runs in one transaction under an advisory lock:</p>
<pre data-lang="bash"><code>$ npx @nestjs/webhooks migrate
$ npx @nestjs/outbox migrate</code></pre>
`
})
