registerDocument("/tutorials/booking-system", {
  ko: `<p>NestJS 및 PostgreSQL을 사용하여 Node.js의 예약 및 예약 시스템을 구축하여 무료 슬롯, 시간대 및 취소가 없는 무료 슬롯과 함께 예약하십시오.</p>
<p>이 시스템은 회의실과 같은 리소스를 가지고 있으며, 직원 관리, 매일 무료 슬롯 목록, 사용자가 만들 수 있으며 취소하는 예약은 한 가지 리소스를 두 개의 예약이 보장됩니다. 보증은 두 가지 요청이 모두 통과하는 인서트 전에 충돌을 볼 응용 코드에서 올 수 없습니다. PostgreSQL에서 온다 : 예외 제약은 두 개의 중복 예약의 두 번째를 거부하지만 도착, API는 <code>409 Conflict</code>로 refusal을 회전.</p>
<p>결국, API는:</p>
<ul>
<li>누구나 리소스와 무료 슬롯을 하루에 나열하고 직원은 <a href="#/security/authorization">@nestjs/authorization</a>과 함께 리소스를 만들고 편집합니다.</li>
<li>ISO 8601 문자열로 오프셋을 받아 UTC의 즉시 저장하고 UTC에서 반환합니다.</li>
<li>PostgreSQL exclusion constraint와 다른 것을 overlaps하는 예약을 거부, 어떤 애플리케이션이 수행하고, 409 대답.</li>
<li>사용자가 시작되기 전에 24 시간까지 예약 취소 할 수 있습니다., 한 조건 업데이트.</li>
<li>Prove, PostgreSQL에 대한 테스트에서, 그 10 사용자 하나 슬롯에 대한 경주 정확히 하나의 예약을 얻을.</li>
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
<td><a href="#/tutorials/booking-system#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>GET /resources</code>, <code>GET /resources/:id</code>, <code>POST /resources</code>, <code>PATCH /resources/:id</code></td>
<td><a href="#/tutorials/booking-system#let-staff-manage-resources">리소스를 관리 할 수 있습니다.</a></td>
</tr>
<tr>
<td><code>POST /bookings</code>, <code>GET /bookings</code>, <code>GET /bookings/:id</code></td>
<td><a href="#/tutorials/booking-system#book-without-double-bookings">두 배 예약없이 책</a></td>
</tr>
<tr>
<td><code>GET /resources/:id/availability</code></td>
<td><a href="#/tutorials/booking-system#list-the-free-slots-of-a-day">무료 슬롯을 하루 목록</a></td>
</tr>
<tr>
<td><code>POST /bookings/:id/cancel</code></td>
<td><a href="#/tutorials/booking-system#cancel-before-the-cutoff">cutoff 전에 취소합니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-booking-system로, 테스트 및 CI 워크플로우로 구성됩니다. <a href="https://github.com/nestjs/example-booking-system">↗ nestjs/example-booking-system</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트를 만들고, 이 튜토리얼을 사용하는 모든 것을 설치합니다. 이 JWT 튜토리얼의 패키지 플러스 <code>@nestjs/authorization</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new booking-api --minimal
$ cd booking-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/authorization @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> 및 <code>vitest.config.e2e.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code> 및 <code>src/health/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p><code>src/notes/</code> 및 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 :이 애플리케이션의 첫 번째 마이그레이션은 다음 섹션에서 자체 스키마에서 온다. <code>JwtAuth</code>의 <code>realm</code> 및 <code>main.ts</code>의 OpenAPI 문서의 제목을 지정하는 예약 시스템에 메모를 이름을 지정합니다. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>마지막으로, 데이터베이스의 URL과 <code>JWT_SECRET</code>을 <code>.env</code>로 추가, JWT 튜토리얼에서, 예약 시스템의 자체 데이터베이스와 함께:</p>
<pre data-lang="bash"><code>$ docker run -d --name booking-db -e POSTGRES_PASSWORD=booking -e POSTGRES_DB=booking -p 5432:5432 postgres:17</code></pre>
<p>그것의 URL은 <code>.env</code>에서, 서명 비밀 옆에:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:booking@localhost:5432/booking
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>같은 서명을 사용하는 직원과 사람들은 지금이 역할을합니다.</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
}</code></pre>
<p><code>UsersRepository</code>는 다른 열과 그것을 돌려줍니다.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
const columns = { id: users.id, email: users.email, role: users.role, createdAt: users.createdAt };</code></pre>
<p>이 역할은 액세스 토큰에 있지 않습니다. <code>JwtAuth.validate()</code>은 모든 요청에 사용자를로드하므로 직원에게 사용자를 홍보하거나, 다음 요청에 영향을줍니다.</p>
<h2 id="design-the-schema">스키마를 디자인합니다.</h2>
<p>전체 스키마, 하나의 파일. 사용자는 재생 토큰은 JWT 튜토리얼의, 역할 추가:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import { boolean, check, index, integer, jsonb, pgTable, text, time, timestamp, uuid } from 'drizzle-orm/pg-core';

// timestamptz: an instant, stored in UTC, whatever offset the client sent.
const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['customer', 'staff'] }).notNull().default('customer'),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const resources = pgTable(
  'resources',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    // The IANA time zone of the opening hours, such as Europe/Warsaw.
    timeZone: text('time_zone').notNull(),
    // Local times of day, in \`timeZone\`.
    opensAt: time('opens_at').notNull(),
    closesAt: time('closes_at').notNull(),
    // The length of the slots that availability lists.
    slotMinutes: integer('slot_minutes').notNull(),
    active: boolean('active').notNull().default(true),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [check('resources_opens_before_closes', sql\`\${table.opensAt} &lt; \${table.closesAt}\`)],
);

export const bookings = pgTable(
  'bookings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    resourceId: uuid('resource_id')
      .notNull()
      .references(() =&gt; resources.id),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    // The booking is the half-open range [startsAt, endsAt).
    startsAt: at('starts_at').notNull(),
    endsAt: at('ends_at').notNull(),
    status: text('status', { enum: ['confirmed', 'cancelled'] }).notNull().default('confirmed'),
    createdAt: at('created_at').notNull().defaultNow(),
    cancelledAt: at('cancelled_at'),
  },
  (table) =&gt; [
    check('bookings_ends_after_starts', sql\`\${table.endsAt} &gt; \${table.startsAt}\`),
    index('bookings_user_id_starts_at_idx').on(table.userId, table.startsAt),
    // The exclusion constraint that prevents double bookings is in a custom migration.
  ],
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

export type Resource = typeof resources.$inferSelect;
export type Booking = typeof bookings.$inferSelect;</code></pre>
<ul>
<li>시간은 <code>timestamptz</code> 열입니다. <code>timestamp with time zone</code>는 이름에도 불구하고, 시간이 지남에 따라 저장하지 않습니다. UTC에서 즉시 저장하고 고객이 전송한 모든 오프셋을 변환합니다. 일반 <code>timestamp</code>는 <code>10:00</code>를 어디에서나 저장하고, 다른 영역에서 두 개의 클라이언트는 그것을 통해 다른 인스턴트를 의미 할 것입니다.</li>
<li>예약은 <code>startsAt</code>에서 <code>endsAt</code>까지의 반 개방 범위입니다. 시작을 포함 하 고 그것의 끝을 제외 합니다. 10:00부터 11:00까지 예약하고 11:00에서 12:00까지 예약하지 않는 것은 백분들에게 무엇을 의미하는지입니다.</li>
<li><strong>자원은 현지 시간으로 영업 시간을 유지, 시간대와 함께 그들은.</strong> 바르샤바의 방은 매년 9시 00 분에 개장합니다. 겨울에는 <code>08:00 UTC</code>이며 여름에는 07:00 UTC입니다. <code>08:00 UTC</code>을 저장하면 1 년 반에 잘못됩니다.</li>
<li>취소된 예약은 테이블에 머물며 상태와 함께. 역사는 남아 있으며 다음 섹션에서 제약이 무시합니다.</li>
<li><code>ends_at</code>은 <code>starts_at</code> 이후에 있어야 합니다. PostgreSQL은 시작 전에 끝이 있는 범위를 거부하며, Zero 길이의 예약은 아무것도 지나치게 될 것입니다.</li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=booking
$ npx drizzle-kit migrate</code></pre>
<h2 id="make-double-bookings-impossible">두 배의 예약을 불가능하게</h2>
<p>두 배 예약을 방지하는 명백한 방법은 서비스에서: 새로운 것을 극복하는 자원의 확인된 예약을 보고, 거기 없는 경우에만 삽입하십시오. 두 개의 요청이 모두 함께 도착, 모두 아무것도 찾을, 두 삽입. 이 튜토리얼의 끝에서 테스트는 PostgreSQL에 대한 그런 요청을 실행 : 5 개의 실행 중 하나 슬롯의 5 개와 10 개의 예약 사이에 허용 된 버전.</p>
<p>PostgreSQL은 규칙 자체를 시행 할 수 있으며 예외 제약이 있습니다. 독특한 제약은 두 개의 행이 동등한 값이 없다는 것을 말한다. exclusion 제약은 모든 연산자에 그것을 일반화 : 자원의 두 행이 초과 할 수 없습니다. PostgreSQL은 모든 삽입 및 업데이트에 그것을 확인합니다. 코드가 동시 하나를 포함하여, 그리고 그것을 깨질 것이라고 진술을 실패합니다.</p>
<p>Drizzle의 스키마 언어에는 배설 변형이 없습니다. <code>drizzle-kit generate</code>은이 것을 생산할 수 없습니다. 손으로 작성, 사용자 정의 마이그레이션. <code>--custom</code>는 생성 된 것과 함께 주문하는 빈 이동을 만듭니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=no_double_bookings</code></pre>
<p>새로운 <code>drizzle/&lt;timestamp&gt;_no_double_bookings/migration.sql</code>의 내용을 다음과 같이 대체하십시오.</p>
<pre data-lang="sql"><code>-- btree_gist lets a GiST index compare uuid columns with =.
CREATE EXTENSION IF NOT EXISTS btree_gist;
--&gt; statement-breakpoint
-- No two confirmed bookings of one resource may overlap. tstzrange() builds
-- half-open ranges, [starts_at, ends_at), so back-to-back bookings don't.
ALTER TABLE bookings ADD CONSTRAINT bookings_no_overlap
  EXCLUDE USING gist (resource_id WITH =, tstzrange(starts_at, ends_at) WITH &amp;&amp;)
  WHERE (status = 'confirmed');</code></pre>
<ul>
<li><strong>resource_id WITH =, tstzrange(starts_at, ends_at) WITH &amp;&amp;</strong> 읽기 : 자원이 동등하고 그 시간 범위가 오버랩 (<code>&amp;&amp;</code>) 때 두 개의 행 충돌. 다른 리소스의 예약 결코 충돌하지.</li>
<li><strong>tstzrange(starts_at, ends_at)</strong>은 두 개의 열에서 범위를 구축하므로 테이블과 코드는 일반 타임스탬프와 함께 작동해야 합니다. 기본 경계는 <code>[)</code>, 반 개방 범위입니다. 백-에 백 예약이 허용됩니다.</li>
<li><strong>WHERE (status = 'confirmed')</strong>은 예약을 확인하기 위해 제약을 제한합니다. 취소 된 예약은 더 이상 슬롯을 보유하지 않으며 새로운 예약은 중복 될 수 있습니다.</li>
<li><strong>btree_gist</strong>은 변형이 GiST 지수에 의해 시행되고, GiST는 <code>uuid</code> 값을 <code>=</code>로 비교할 수 없습니다. PostgreSQL을 사용하여 확장 배. constraint의 인덱스는 나중에의 컴포넌트의 가용성 쿼리를 제공합니다.</li>
<li><code>statement-breakpoint</code> 댓글은 마이그레이션 <code>drizzle-kit</code> 생성에 따라 두 개의 문이 분리됩니다.</li>
</ul>
<p>그것을 적용하십시오. <code>drizzle-kit</code>는 사용자 정의 마이그레이션을 읽지 않습니다, 그래서 제약에 대해 모른다, 그리고 그것은 그것을 떨어뜨리고 마이그레이션을 생성하지 않을 것입니다:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit migrate
$ npx drizzle-kit generate
No schema changes, nothing to migrate</code></pre>
<h2 id="let-staff-manage-resources">리소스를 관리 할 수 있습니다.</h2>
<p><a href="#/security/authorization">@nestjs/authorization</a>은 정책으로 허가를 표현하고, "이 사용자는이 일을하는 방법"에 대답하는 클래스를 표현합니다. <code>AuthenticationModule</code> 이후 모듈을 등록하십시오. 글로벌 가드를 등록하고 인증 세트를 사용자의 요구를 충족시킵니다. 예약 시스템의 기능 모듈을 사용하면 루트 모듈은 다음과 같습니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { BookingsModule } from './bookings/bookings.module.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { ResourcesModule } from './resources/resources.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'booking-api',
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
          issuer: 'booking-api',
          audience: 'booking-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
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
    ResourcesModule,
    BookingsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<p>기본적으로 인증 가드 덴니: 경로는 <code>@Can()</code> 정책 체크, <code>@Can.Anyone()</code>에 전화할 수 있는 선언이 있는 경우만 실행됩니다. 인증이 진행되는 모든 콜러에 대한 @Can.ANYone()로 계산합니다. <code>/auth</code>와 <code>/health</code>의 JWT 튜토리얼의 경로는 이미 <code>@Public()</code>입니다. <code>GET /me</code>는 서명된 사용자에 대한 것입니다:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from './user.js';

@Can.Anyone()
@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>리소스 정책에는 하나의 능력이 있으며 관리합니다. 사용자 매개 변수는 <code>null</code>, 게스트를 허용하므로 가드는 어떤 경로에 호출 할 수 있습니다.</p>
<pre data-lang='typescript title="src/resources/resource.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class ResourcePolicy {
  // \`null\` is a guest.
  manage(user: User | null) {
    return user?.role === 'staff';
  }
}</code></pre>
<p>요청 schemas, 의 쿼리 문자열을 포함 하 여 가용성 경로 그 나중에 섹션 추가:</p>
<pre data-lang='typescript title="src/resources/resources.schemas"'><code>import { z } from 'zod';

const name = z.string().trim().min(1).max(200);
// Any IANA time zone the runtime knows, such as Europe/Warsaw.
const timeZone = z.string().refine(isTimeZone, 'Unknown time zone');
// A local time of day, HH:MM.
const timeOfDay = z.iso.time({ precision: -1 });
const slotMinutes = z.number().int().min(5).max(480);

export const createResourceSchema = z
  .object({ name, timeZone, opensAt: timeOfDay, closesAt: timeOfDay, slotMinutes })
  .refine((r) =&gt; r.opensAt &lt; r.closesAt, { message: 'Must be after opensAt', path: ['closesAt'] });
export type CreateResourceDto = z.infer&lt;typeof createResourceSchema&gt;;

// The time zone and opening hours stay as created: changing them would leave
// existing bookings outside the hours.
export const updateResourceSchema = z.object({ name, slotMinutes, active: z.boolean() }).partial();
export type UpdateResourceDto = z.infer&lt;typeof updateResourceSchema&gt;;

export const availabilityQuerySchema = z.object({
  // A day in the resource's time zone.
  date: z.iso.date(),
});
export type AvailabilityQuery = z.infer&lt;typeof availabilityQuerySchema&gt;;

function isTimeZone(value: string): boolean {
  // Names only: PostgreSQL reads an offset such as +01:00 the POSIX way, with the sign flipped.
  if (/^[+-]/.test(value)) {
    return false;
  }
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}</code></pre>
<p><code>isTimeZone()</code>은 IANA 이름, 별명 및 <code>UTC</code>를 수용하는 런타임 시간대 데이터베이스를 요청합니다. <code>Intl.supportedValuesOf('timeZone')</code>는 명백한 목록과 같이 보이지만, Canonical 이름만 붙고 <code>UTC</code>를 나타낸다. 런타임은 <code>+01:00</code>와 같은 오프셋을 받아, PostgreSQL의 <code>AT TIME ZONE</code>는 POSIX 오프셋, 동쪽 및 서쪽 스왑으로 읽습니다. <code>+01:00</code>로 만든 방은 오류없이 2 시간 떨어져 열릴 것입니다. 상쇄는 거부됩니다.</p>
<pre data-lang='typescript title="src/resources/resources.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { resources, type Resource } from '../database/schema.js';
import type { CreateResourceDto, UpdateResourceDto } from './resources.schemas.js';

@Injectable()
export class ResourcesService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(): Promise&lt;Resource[]&gt; {
    return this.db.select().from(resources).where(eq(resources.active, true)).orderBy(asc(resources.name)).limit(100);
  }

  async findOne(id: string): Promise&lt;Resource&gt; {
    const [resource] = await this.db
      .select()
      .from(resources)
      .where(and(eq(resources.id, id), eq(resources.active, true)));
    return resource ?? notFound();
  }

  async create(dto: CreateResourceDto): Promise&lt;Resource&gt; {
    const [resource] = await this.db.insert(resources).values(dto).returning();
    return resource;
  }

  async update(id: string, dto: UpdateResourceDto): Promise&lt;Resource&gt; {
    const [resource] = await this.db.update(resources).set(dto).where(eq(resources.id, id)).returning();
    return resource ?? notFound();
  }
}

function notFound(): never {
  throw new NotFoundException('Resource not found');
}</code></pre>
<p>예약은 삭제되지 않고도 해당 이용 약관을 변경합니다. 읽는 경로는 <code>@Public()</code>이며, 쓰기 경로는 핸들러가 실행하기 전에 정책을 확인합니다. 손님은 401을 얻고, 로그인을 요청하고, 403 직원을하지 않는 서명 된 사용자, 이는 도움이되지 않습니다 :</p>
<pre data-lang='typescript title="src/resources/resources.controller"'><code>import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { ApiSecurity } from '@nestjs/swagger';
import { z } from 'zod';
import { ResourcePolicy } from './resource.policy.js';
import {
  createResourceSchema,
  updateResourceSchema,
  type CreateResourceDto,
  type UpdateResourceDto,
} from './resources.schemas.js';
import { ResourcesService } from './resources.service.js';

const resourceId = { schema: z.uuid() };

@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @Public()
  @ApiSecurity({})
  @Get()
  findAll() {
    return this.resourcesService.findAll();
  }

  @Public()
  @ApiSecurity({})
  @Get(':id')
  findOne(@Param('id', resourceId) id: string) {
    return this.resourcesService.findOne(id);
  }

  @Can(ResourcePolicy, 'manage')
  @Post()
  create(@Body({ schema: createResourceSchema }) dto: CreateResourceDto) {
    return this.resourcesService.create(dto);
  }

  @Can(ResourcePolicy, 'manage')
  @Patch(':id')
  update(@Param('id', resourceId) id: string, @Body({ schema: updateResourceSchema }) dto: UpdateResourceDto) {
    return this.resourcesService.update(id, dto);
  }
}</code></pre>
<p>모듈의 프로바이더로 정책을 등록하십시오. 권한 모듈은 다음과 같습니다.</p>
<pre data-lang='typescript title="src/resources/resources.module"'><code>import { Module } from '@nestjs/common';
import { ResourcePolicy } from './resource.policy.js';
import { ResourcesController } from './resources.controller.js';
import { ResourcesService } from './resources.service.js';

@Module({
  controllers: [ResourcesController],
  providers: [ResourcesService, ResourcePolicy],
})
export class ResourcesModule {}</code></pre>
<p>Sign-up은 고객을 만듭니다. 데이터베이스의 첫 번째 직원 구성원을 홍보하십시오 (그때부터, 자신의 관리자 화면은 그것을 할 수 있습니다) :</p>
<pre data-lang="bash"><code>$ docker exec booking-db psql -U postgres -d booking -c "UPDATE users SET role = 'staff' WHERE email = 'sam@example.com'"</code></pre>
<h2 id="book-without-double-bookings">두 배 예약없이 책</h2>
<p>예약 요청은 리소스와 두 개의 인스턴트 이름을 지정합니다. 각 즉시는 UTC를 위한 오프셋, <code>Z</code>를 또는 <code>+01:00</code>와 같은 하나 나타야 합니다. <code>2026-12-01T10:00:00</code>와 같은 한 번에, 다른 순간을 의미, 그래서 그것은 400 오히려 추측보다:</p>
<pre data-lang='typescript title="src/bookings/bookings.schemas"'><code>import { z } from 'zod';

// An instant with an explicit offset, such as 2026-12-01T10:00:00+01:00 or ...Z.
// A local time without one ("10:00 where?") is a 400.
const instant = z.iso.datetime({ offset: true }).transform((value) =&gt; new Date(value));

export const createBookingSchema = z
  .object({ resourceId: z.uuid(), startsAt: instant, endsAt: instant })
  .refine((b) =&gt; b.endsAt &gt; b.startsAt, { message: 'Must be after startsAt', path: ['endsAt'] });
export type CreateBookingDto = z.infer&lt;typeof createBookingSchema&gt;;</code></pre>
<p>핸들러는 <code>Date</code> 객체, schema의 출력을받습니다. OpenAPI 문서는 <code>date-time</code> 형식의 입력, 문자열을 설명합니다.</p>
<p>삽입이 제약을 깰 때 PostgreSQL은 SQLSTATE <code>23P01</code>, <code>exclusion_violation</code> 및 constraint 이름을 실패합니다. Drizzle는 <code>DrizzleQueryError</code>의 드라이버 오류를 포장, 메시지가 실패한 쿼리이며 <code>DatabaseError</code> 드라이버를 <code>cause</code>로 유지 :</p>
<pre data-lang='typescript title="src/database/errors.ts"'><code>import { DrizzleQueryError } from 'drizzle-orm';
import { DatabaseError } from 'pg';

/** Whether a query failed because it would have violated the named exclusion constraint. */
export function isExclusionViolation(error: unknown, constraint: string): boolean {
  // Drizzle wraps the driver's error: the PostgreSQL error is its \`cause\`.
  const cause = error instanceof DrizzleQueryError ? error.cause : error;
  // 23P01 is exclusion_violation.
  return cause instanceof DatabaseError &amp;&amp; cause.code === '23P01' &amp;&amp; cause.constraint === constraint;
}</code></pre>
<p>서비스는 예약을 삽입하고, 그 1 오류를 409로 전환합니다.</p>
<pre data-lang='typescript title="src/bookings/bookings.service"'><code>import { ConflictException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, gt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { isExclusionViolation } from '../database/errors.js';
import { bookings, resources, type Booking } from '../database/schema.js';
import type { CreateBookingDto } from './bookings.schemas.js';

@Injectable()
export class BookingsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async create(userId: string, { resourceId, startsAt, endsAt }: CreateBookingDto): Promise&lt;Booking&gt; {
    // A time of day in the resource's time zone.
    const local = (instant: Date) =&gt; sql\`(\${instant}::timestamptz AT TIME ZONE \${resources.timeZone})\`;
    try {
      // One statement: inserts the booking only if the resource is active and the
      // booking fits its opening hours. The exclusion constraint does the rest.
      const [booking] = await this.db
        .insert(bookings)
        .select((qb) =&gt;
          qb
            .select({
              resourceId: resources.id,
              userId: sql\`\${userId}::uuid\`.as('user_id'),
              startsAt: sql\`\${startsAt}::timestamptz\`.as('starts_at'),
              endsAt: sql\`\${endsAt}::timestamptz\`.as('ends_at'),
            })
            .from(resources)
            .where(
              and(
                eq(resources.id, resourceId),
                eq(resources.active, true),
                sql\`\${startsAt}::timestamptz &gt; now()\`,
                sql\`\${local(startsAt)}::date = \${local(endsAt)}::date\`,
                sql\`\${local(startsAt)}::time &gt;= \${resources.opensAt}\`,
                sql\`\${local(endsAt)}::time &lt;= \${resources.closesAt}\`,
              ),
            )
            // Locks the resource's row: bookings of one resource take turns.
            .for('no key update'),
        )
        .returning();
      return booking ?? (await this.refuseBooking(resourceId));
    } catch (error) {
      if (isExclusionViolation(error, 'bookings_no_overlap')) {
        throw new ConflictException('The resource is already booked at that time');
      }
      throw error;
    }
  }

  findUpcoming(userId: string): Promise&lt;Booking[]&gt; {
    return this.db
      .select()
      .from(bookings)
      .where(and(eq(bookings.userId, userId), gt(bookings.endsAt, sql\`now()\`)))
      .orderBy(asc(bookings.startsAt))
      .limit(100);
  }

  async findOne(userId: string, id: string): Promise&lt;Booking&gt; {
    const [booking] = await this.db.select().from(bookings).where(this.owned(userId, id));
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  private owned(userId: string, id: string) {
    return and(eq(bookings.id, id), eq(bookings.userId, userId));
  }

  /** Why the insert added no row: 404 for an unknown resource, 422 for times that don't fit. */
  private async refuseBooking(resourceId: string): Promise&lt;never&gt; {
    const [resource] = await this.db
      .select({ id: resources.id })
      .from(resources)
      .where(and(eq(resources.id, resourceId), eq(resources.active, true)));
    if (!resource) {
      throw new NotFoundException('Resource not found');
    }
    throw new UnprocessableEntityException('A booking must start in the future, within the opening hours of one day');
  }
}</code></pre>
<ul>
<li><strong>코드에서 overlapping 예약을 위한 체크가 없습니다.</strong> 삽입은 제약에 커밋하거나 실패하며 <code>catch</code>은 클라이언트에게 슬롯을 가져 와서 다른 사람이 여전히 자유 할 수 있다고 말한 409로 실패합니다. 다른 모든 데이터베이스 오류는 500을 유지.</li>
<li>삽입은 자원의 행에서 <code>INSERT ... SELECT</code>입니다. 이 예약은 유효하고 예약이 미래에 시작되고 한 현지 일의 영업 시간을 적합 할 때만 예약을 삽입하므로 쓰기 전에 읽지 않은 것이 없습니다. <code>AT TIME ZONE</code>는 해당 날짜에 대한 오프셋 유효성을 가진 자원의 현지 시간에 각각 즉시 변환합니다, 그래서 시간은 여름과 겨울에서 동일합니다.</li>
<li><code>SELECT</code>은 리소스의 행 (<code>FOR NO KEY UPDATE</code>)를 잠금하므로 하나의 리소스의 예약이 회전됩니다. 다른 리소스의 예약은 서로 기다리지 않습니다. 제약은 혼자 데이터가 정확하지만, 한 번에 비행에 두 개의 삽입은 다른 사람의 체크를 기다리고, PostgreSQL은 죽은록 타임 아웃 후 해결, 기본적으로 하나 두 번째 <code>40P01</code>, <code>deadlock detected</code>과 그들 중 하나에 의해. 자물쇠없이, 그 일어난 4 의 100 실행 10 사용자 테스트, 500. 그와 함께, 두 번째 예약은 첫 번째를 위해 기다립니다, 그 다음 한 번에 제약에 실패. 자물쇠는 1개의 문에 개최됩니다.</li>
<li>삽입된 행은 404 또는 422를 의미합니다. <code>refuseBooking()</code>은 알 수없는 또는 비활성 리소스 (404)를 알려줍니다. (422, 유효한 요청은 서버가 수행 할 수 없습니다).</li>
</ul>
<p>모든 서명된 사용자는 예약 할 수 있으며, 자신의 예약만 볼 수 있습니다.</p>
<pre data-lang='typescript title="src/bookings/bookings.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { createBookingSchema, type CreateBookingDto } from './bookings.schemas.js';
import { BookingsService } from './bookings.service.js';

const bookingId = { schema: z.uuid() };

// Any signed-in user books, and sees only their own bookings.
@Can.Anyone()
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createBookingSchema }) dto: CreateBookingDto) {
    return this.bookingsService.create(userId, dto);
  }

  @Get()
  findUpcoming(@CurrentUser('id') userId: string) {
    return this.bookingsService.findUpcoming(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', bookingId) id: string) {
    return this.bookingsService.findOne(userId, id);
  }
}</code></pre>
<p>예약 모듈은 컨트롤러와 서비스를 등록합니다.</p>
<pre data-lang='typescript title="src/bookings/bookings.module"'><code>import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';

@Module({
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}</code></pre>
<h2 id="list-the-free-slots-of-a-day">무료 슬롯을 하루 목록</h2>
<p>예약 전에, 사용자는 무엇을 무료로 볼 것을 원합니다. 하루의 리소스 슬롯은 <code>slotMinutes</code> 조각으로 절단 된 오프닝 시간이며, 슬롯은 확인 된 예약이 끝나면 무료입니다. PostgreSQL은 하나의 쿼리에서 전체 목록을 컴파일합니다. <code>generate_series()</code>는 슬롯을 생산하고 <code>NOT EXISTS</code>는 constraint와 동일한 오버랩 테스트와 함께 예약을 오버랩하는 사람들을 떨어뜨립니다. <code>ResourcesService</code>에 대한 방법을 추가하십시오.</p>
<pre data-lang='typescript title="src/resources/resources.service"'><code>import { and, asc, eq, sql } from 'drizzle-orm';
import { bookings, resources, type Resource } from '../database/schema.js';
// ...

export interface Slot {
  startsAt: Date;
  endsAt: Date;
}

@Injectable()
export class ResourcesService {
  // ...

  /** The free slots of one day, in the resource's time zone, that haven't started yet. */
  async availability(id: string, date: string): Promise&lt;Slot[]&gt; {
    const { timeZone, opensAt, closesAt, slotMinutes } = await this.findOne(id);
    const length = sql\`make_interval(mins =&gt; \${slotMinutes})\`;
    // The day's opening and closing times, as instants. AT TIME ZONE applies the
    // offset that is valid on that date, so a day with a DST change is right too.
    const opens = sql\`(\${date}::date + \${opensAt}::time) AT TIME ZONE \${timeZone}\`;
    const closes = sql\`(\${date}::date + \${closesAt}::time) AT TIME ZONE \${timeZone}\`;
    const slot = sql\`slot\`;

    return this.db
      .select({
        startsAt: sql\`\${slot}\`.mapWith(bookings.startsAt),
        endsAt: sql\`\${slot} + \${length}\`.mapWith(bookings.endsAt),
      })
      .from(sql\`generate_series(\${opens}, \${closes} - \${length}, \${length}) AS slot\`)
      .where(
        and(
          sql\`\${slot} &gt; now()\`,
          // The same rule as the exclusion constraint: confirmed bookings, half-open ranges.
          sql\`NOT EXISTS (
            SELECT 1 FROM \${bookings}
            WHERE \${bookings.resourceId} = \${id}
              AND \${bookings.status} = 'confirmed'
              AND tstzrange(\${bookings.startsAt}, \${bookings.endsAt}) &amp;&amp; tstzrange(\${slot}, \${slot} + \${length})
          )\`,
        ),
      )
      .orderBy(slot);
  }
}</code></pre>
<ul>
<li><strong>하루는 자원의 시간대에 하루입니다.</strong> <code>2026-12-01</code> 플러스 <code>09:00</code>, <code>Europe/Warsaw</code>에서, 08:00 UTC; 7 월에 같은 표현은 UTC를 제공합니다. 하루에 시계가 변경되어, 시리즈가 여전히 오프닝에서 닫히는 시간으로 실행됩니다.</li>
<li><strong>mapWith(bookings.startsAt)</strong>는 계산된 열을 훔치는 방법 Drizzle는 <code>timestamptz</code> 열을 궤란합니다, 그래서 구멍은 <code>Date</code> 목표, API 반환과 같은 다른 시간입니다.</li>
<li><strong>쿼리는 constraint의 인덱스를 사용할 수 있습니다.</strong> 같은 리소스, 상태 및 범위 표현에 <code>bookings_no_overlap</code>, 그래서 PostgreSQL은 그 인덱스에서 예약을 볼 수 있습니다.</li>
<li><strong>무료 슬롯은 힌트, 예약이 아닙니다.</strong> 목록과 예약 사이에 다른 사람이 걸릴 수 있습니다, 그리고 예약은 409을 얻을. 즉, 작업 수행을 하는 제약; 클라이언트는 슬롯을 다시 나열.</li>
</ul>
<p>경로는 공개, 카탈로그의 나머지와 같은:</p>
<pre data-lang='typescript title="src/resources/resources.controller"'><code>import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
// ...
import {
  availabilityQuerySchema,
  createResourceSchema,
  updateResourceSchema,
  type AvailabilityQuery,
  type CreateResourceDto,
  type UpdateResourceDto,
} from './resources.schemas.js';
// ...

  @Public()
  @ApiSecurity({})
  @Get(':id/availability')
  async availability(
    @Param('id', resourceId) id: string,
    @Query({ schema: availabilityQuerySchema }) { date }: AvailabilityQuery,
  ) {
    return { date, slots: await this.resourcesService.availability(id, date) };
  }</code></pre>
<h2 id="cancel-before-the-cutoff">cutoff 전에 취소합니다.</h2>
<p>사용자는 시작되기 전에 24 시간까지 예약 취소 할 수 있습니다. 이 애플리케이션에서 모든 국가 변경과 마찬가지로 취소는 하나의 조건 <code>UPDATE</code>입니다 : 그것은 사용자에 속한 경우에만 예약을 변경하고 여전히 확인되고, 데이터베이스의 시계에 의해 측정 된 지금부터 24 시간 이상 시작. <code>BookingsService</code>에 추가:</p>
<pre data-lang='typescript title="src/bookings/bookings.service"'><code>// ...

/** How long before its start a booking can still be cancelled. */
const CANCELLATION_CUTOFF = '24 hours';

@Injectable()
export class BookingsService {
  // ...

  /** The owner cancels a confirmed booking, up to the cutoff before it starts. */
  async cancel(userId: string, id: string): Promise&lt;Booking&gt; {
    // Conditional, and on the database's clock: of two cancellations, or one at
    // the moment of the cutoff, the WHERE clause decides.
    const [booking] = await this.db
      .update(bookings)
      .set({ status: 'cancelled', cancelledAt: sql\`now()\` })
      .where(
        and(
          this.owned(userId, id),
          eq(bookings.status, 'confirmed'),
          sql\`\${bookings.startsAt} &gt; now() + \${CANCELLATION_CUTOFF}::interval\`,
        ),
      )
      .returning();
    return booking ?? (await this.refuseCancel(userId, id));
  }

  // ...

  /** Why the cancellation changed nothing: 404 if the booking isn't theirs, 409 otherwise. */
  private async refuseCancel(userId: string, id: string): Promise&lt;never&gt; {
    const { status } = await this.findOne(userId, id);
    if (status === 'cancelled') {
      throw new ConflictException('Booking is already cancelled');
    }
    throw new ConflictException(\`Bookings can't be cancelled less than \${CANCELLATION_CUTOFF} before they start\`);
  }
}</code></pre>
<p>예약을 읽은 후, 상태 확인 및 JavaScript에서 시작, 그 다음 체크와 쓰기 사이의 간격을 저장. <code>WHERE</code> 절은 체크입니다. 상태가 <code>cancelled</code>되면 더 이상 예약을 계산하지 않습니다. 따라서 슬롯은 동일한 즉시 다른 사람에게 무료입니다.</p>
<p>취소 변경 기존 예약, 그래서 그것은 200, 아니 201 답변:</p>
<pre data-lang='typescript title="src/bookings/bookings.controller"'><code>import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
// ...

  @Post(':id/cancel')
  @HttpCode(200)
  cancel(@CurrentUser('id') userId: string, @Param('id', bookingId) id: string) {
    return this.bookingsService.cancel(userId, id);
  }</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>아래 날짜는 이번 세션이 기록될 때 미래에 있었습니다. 오늘부터 시작된 날짜와 마지막 예시의 내일을 사용하십시오. 회원 가입 및 직원 회원 가입 및 위와 같이 직원 회원을 홍보합니다. 토큰은 프로모션 후 작업을 계속 유지하며, 역할은 각 요청에 대한 읽기 때문에 (이동 및 응답 기관은 여기와 아래 단축됩니다) :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ SAM="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>직원은 리소스를 추가합니다. 이 객실은 바르샤바에 있으며, 오전 9시 ~ 오후 5시 사이에 오픈합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/resources -H "$ADA" --json '{"name":"Room A","timeZone":"Europe/Warsaw","opensAt":"09:00","closesAt":"17:00","slotMinutes":60}'
{"message":"Forbidden","statusCode":403}
$ curl localhost:3000/resources -H "$SAM" --json '{"name":"Room A","timeZone":"Europe/Warsaw","opensAt":"09:00","closesAt":"17:00","slotMinutes":60}'
{"id":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","name":"Room A","timeZone":"Europe/Warsaw","opensAt":"09:00:00","closesAt":"17:00:00","slotMinutes":60,"active":true,"createdAt":"2026-11-19T22:06:06.275Z"}</code></pre>
<p>12월 1일은 바르샤바의 겨울날이며, UTC보다 1시간 앞서는 8개의 슬롯이 08:00에서 16:00 UTC로 운행됩니다.</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/resources/8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8/availability?date=2026-12-01"
{"date":"2026-12-01","slots":[{"startsAt":"2026-12-01T08:00:00.000Z","endsAt":"2026-12-01T09:00:00.000Z"},{"startsAt":"2026-12-01T09:00:00.000Z","endsAt":"2026-12-01T10:00:00.000Z"},...,{"startsAt":"2026-12-01T15:00:00.000Z","endsAt":"2026-12-01T16:00:00.000Z"}]}</code></pre>
<p>Ada 책 10:00에서 11:00 바르샤바 시간, 오프셋. 응답은 UTC에서 같은 즉시, 가지고:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/bookings -H "$ADA" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T10:00:00+01:00","endsAt":"2026-12-01T11:00:00+01:00"}'
{"id":"f30a70ac-eec9-4f60-920d-2bd86f603e31","resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","userId":"d0276247-b9ac-4830-a774-fdb5f452f03c","startsAt":"2026-12-01T09:00:00.000Z","endsAt":"2026-12-01T10:00:00.000Z","status":"confirmed","createdAt":"2026-11-19T22:06:46.343Z","cancelledAt":null}</code></pre>
<p>Sam은 30 분 정도 예약 할 수 없지만 Ada가 끝나는 곳을 시작하는 다음 시간을 예약 할 수 있습니다. 상쇄없이 시간은 400이며, 방이 422을 열기 전에 시작하는 예약은 다음과 같습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T09:30:00Z","endsAt":"2026-12-01T10:30:00Z"}'
{"message":"The resource is already booked at that time","error":"Conflict","statusCode":409}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T10:00:00Z","endsAt":"2026-12-01T11:00:00Z"}'
{"id":"db5a86fc-3015-4f22-8106-33b0f013dfce",...,"startsAt":"2026-12-01T10:00:00.000Z","endsAt":"2026-12-01T11:00:00.000Z","status":"confirmed",...}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T12:00:00","endsAt":"2026-12-01T13:00:00"}'
{"message":["startsAt: Invalid ISO datetime","endsAt: Invalid ISO datetime"],"error":"Bad Request","statusCode":400}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T07:00:00Z","endsAt":"2026-12-01T09:00:00Z"}'
{"message":"A booking must start in the future, within the opening hours of one day","error":"Unprocessable Entity","statusCode":422}</code></pre>
<p>두 개의 예약 시간은 무료 슬롯에서 사라집니다. 3 월 28, 2027, 일 폴란드는 시계를 앞으로 이동, 같은 객실은 07:00 UTC에서 열립니다 :</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/resources/8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8/availability?date=2026-12-01"
{"date":"2026-12-01","slots":[{"startsAt":"2026-12-01T08:00:00.000Z","endsAt":"2026-12-01T09:00:00.000Z"},{"startsAt":"2026-12-01T11:00:00.000Z","endsAt":"2026-12-01T12:00:00.000Z"},...]}
$ curl "localhost:3000/resources/8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8/availability?date=2027-03-28"
{"date":"2027-03-28","slots":[{"startsAt":"2027-03-28T07:00:00.000Z","endsAt":"2027-03-28T08:00:00.000Z"},...,{"startsAt":"2027-03-28T14:00:00.000Z","endsAt":"2027-03-28T15:00:00.000Z"}]}</code></pre>
<p>Ada는 그녀의 예약을 취소합니다. Sam은 존재하지 않는 예약에 관해서 404을 얻고 한 번만 취소 할 수 있습니다. 그 시간은 한 번에 다시 무료입니다.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/bookings/f30a70ac-eec9-4f60-920d-2bd86f603e31/cancel -H "$SAM"
{"message":"Booking not found","error":"Not Found","statusCode":404}
$ curl -X POST localhost:3000/bookings/f30a70ac-eec9-4f60-920d-2bd86f603e31/cancel -H "$ADA"
{"id":"f30a70ac-eec9-4f60-920d-2bd86f603e31",...,"status":"cancelled","createdAt":"2026-11-19T22:06:46.343Z","cancelledAt":"2026-11-19T22:07:12.645Z"}
$ curl -X POST localhost:3000/bookings/f30a70ac-eec9-4f60-920d-2bd86f603e31/cancel -H "$ADA"
{"message":"Booking is already cancelled","error":"Conflict","statusCode":409}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T09:30:00Z","endsAt":"2026-12-01T10:00:00Z"}'
{"id":"32d1c620-05b3-4239-82b5-e0b4cbf45b99",...,"startsAt":"2026-12-01T09:30:00.000Z","endsAt":"2026-12-01T10:00:00.000Z","status":"confirmed",...}</code></pre>
<p>내일 아침 예약은 곧 그로 인해 커트오프를 지나서:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/bookings -H "$ADA" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-11-20T10:00:00+01:00","endsAt":"2026-11-20T11:00:00+01:00"}'
{"id":"dc96c803-b64d-4c17-acf2-385b4c860a9c",...,"startsAt":"2026-11-20T09:00:00.000Z","endsAt":"2026-11-20T10:00:00.000Z","status":"confirmed",...}
$ curl -X POST localhost:3000/bookings/dc96c803-b64d-4c17-acf2-385b4c860a9c/cancel -H "$ADA"
{"message":"Bookings can't be cancelled less than 24 hours before they start","error":"Conflict","statusCode":409}</code></pre>
<h2 id="test-it">테스트</h2>
<p>PGlite와 같은 in-process 데이터베이스에 대해 문제가있는 보증은 단일 연결이있어, 요청은 절대로 경주하지 않습니다. 그래서이 테스트는 실제 PostgreSQL 서버에 대해 실행, 연결 풀을 통해, <code>app.inject()</code> 같은 시간에 실행 요청을 전송. 마이그레이션, 사용자 정의 포함, 데이터베이스 설정:</p>
<pre data-lang='typescript title="test/bookings.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { bookings, users } from '../src/database/schema.js';
import type { Role } from '../src/users/user.js';

// A real PostgreSQL with a pool, so concurrent bookings really race.
const url = process.env.TEST_DATABASE_URL;

// Three days from now, in UTC: in the future, and past the cancellation cutoff.
const day = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const at = (time: string) =&gt; \`\${day}T\${time}:00Z\`;

describe.skipIf(!url)('Booking API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, resources, bookings, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, and returns the headers that authenticate as them. */
  async function signUp(email: string, role: Role = 'customer') {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Each user signs up from an address of their own, as they would in
      // production: sign-up is rate-limited per IP address.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    await db.update(users).set({ role }).where(eq(users.email, email));
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  /** A room open 08:00 to 18:00 UTC, with one-hour slots. */
  async function createRoom() {
    const res = await app.inject({
      method: 'POST',
      url: '/resources',
      headers: await signUp(\`staff-\${crypto.randomUUID()}@example.com\`, 'staff'),
      payload: { name: 'Room', timeZone: 'UTC', opensAt: '08:00', closesAt: '18:00', slotMinutes: 60 },
    });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string }&gt;().id;
  }

  function book(headers: Record&lt;string, string&gt;, resourceId: string, startsAt: string, endsAt: string) {
    return app.inject({ method: 'POST', url: '/bookings', headers, payload: { resourceId, startsAt, endsAt } });
  }

  function cancel(headers: Record&lt;string, string&gt;, bookingId: string) {
    return app.inject({ method: 'POST', url: \`/bookings/\${bookingId}/cancel\`, headers });
  }

  it('lets only staff create resources', async () =&gt; {
    const payload = { name: 'Room', timeZone: 'UTC', opensAt: '08:00', closesAt: '18:00', slotMinutes: 60 };
    const customer = await signUp('customer@example.com');
    expect((await app.inject({ method: 'POST', url: '/resources', payload })).statusCode).toBe(401);
    expect((await app.inject({ method: 'POST', url: '/resources', headers: customer, payload })).statusCode).toBe(403);
  });

  it('books a slot exactly once when ten users race for it', async () =&gt; {
    const roomId = await createRoom();
    const racers = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; signUp(\`racer\${i}@example.com\`)));

    const results = await Promise.all(racers.map((headers) =&gt; book(headers, roomId, at('10:00'), at('11:00'))));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, ...Array(9).fill(409)]);
    const rows = await db.select().from(bookings).where(eq(bookings.resourceId, roomId));
    expect(rows).toHaveLength(1);
  });

  it('accepts back-to-back bookings, and refuses overlapping ones', async () =&gt; {
    const roomId = await createRoom();
    const headers = await signUp('back-to-back@example.com');

    expect((await book(headers, roomId, at('10:00'), at('11:00'))).statusCode).toBe(201);
    // Ends exactly when the next one starts: the ranges are half-open.
    expect((await book(headers, roomId, at('11:00'), at('12:00'))).statusCode).toBe(201);
    expect((await book(headers, roomId, at('09:00'), at('10:00'))).statusCode).toBe(201);
    // Any overlap, even one minute, is refused.
    expect((await book(headers, roomId, at('11:59'), at('13:00'))).statusCode).toBe(409);

    const availability = await app.inject({ method: 'GET', url: \`/resources/\${roomId}/availability?date=\${day}\` });
    const { slots } = availability.json&lt;{ slots: { startsAt: string }[] }&gt;();
    const starts = slots.map((slot) =&gt; slot.startsAt.slice(11, 16));
    expect(starts).toEqual(['08:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']);
  });

  it('frees the slot when a booking is cancelled', async () =&gt; {
    const roomId = await createRoom();
    const ada = await signUp('ada@example.com');
    const bob = await signUp('bob@example.com');
    const booking = (await book(ada, roomId, at('14:00'), at('15:00'))).json&lt;{ id: string }&gt;();

    // Someone else's booking is a 404, as if it didn't exist.
    expect((await cancel(bob, booking.id)).statusCode).toBe(404);
    expect((await cancel(ada, booking.id)).json()).toMatchObject({ status: 'cancelled' });
    expect((await cancel(ada, booking.id)).statusCode).toBe(409);

    // The cancelled booking still overlaps, but the constraint only counts confirmed ones.
    expect((await book(bob, roomId, at('14:30'), at('15:30'))).statusCode).toBe(201);
  });

  it('refuses to cancel a booking that starts within the cutoff', async () =&gt; {
    const roomId = await createRoom();
    const headers = await signUp('late@example.com');
    const [{ id: userId }] = await db.select({ id: users.id }).from(users).where(eq(users.email, 'late@example.com'));
    // Inserted directly: it starts in an hour, whatever the room's opening hours.
    const [booking] = await db
      .insert(bookings)
      .values({
        resourceId: roomId,
        userId,
        startsAt: new Date(Date.now() + 60 * 60 * 1000),
        endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
      })
      .returning();

    expect((await cancel(headers, booking.id)).statusCode).toBe(409);
    const [row] = await db.select().from(bookings).where(eq(bookings.id, booking.id));
    expect(row.status).toBe('confirmed');
  });
});</code></pre>
<ul>
<li>"표는 정확히 한 번"은 10 명의 사용자로부터 한 번에 동일한 시간의 10 예약을 보냅니다. 하나는 201와 9 개의 409을 얻고 테이블은 1 개의 예약을 보유하고 있습니다.</li>
<li>"백으로 돌아"책 10:00에서 11:00, 그 후 11:00에서 12:00 및 09:00에서 10:00, 과잉없이 만지고, 그 후 1 분에 지나가는 예약. 남아있는 무료 슬롯은 예약 왼쪽입니다.</li>
<li>"무료 슬롯"은 constraint의 <code>WHERE</code> 절 작품이 있음을 확인합니다. 한 번 예약이 취소되면, 한 번의 성공이 성공합니다.</li>
<li>"cutoff"와 함께, API가 테스트 실행의 시간에 따라 달라지는 것을 허용하고 취소 할 때, 테이블에 1 시간에서 시작되는 예약을 삽입하고.</li>
</ul>
<p>자신의 데이터베이스를 작성, 테스트가 테이블을 압수하고, 그들을 실행 이후:</p>
<pre data-lang="bash"><code>$ docker exec booking-db psql -U postgres -c "CREATE DATABASE booking_test"
$ TEST_DATABASE_URL=postgres://postgres:booking@localhost:5432/booking_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  10 passed (10)</code></pre>
<p>JWT 튜토리얼의 새로 고침 토큰 저장소 테스트도 실행됩니다. 두 테스트 파일이 동일한 데이터베이스의 테이블을 truncate, 그래서 <code>--no-file-parallelism</code>은 다른 후 하나를 실행합니다.</p>
<p>테스트 데이터베이스 (<code>ALTER TABLE bookings DROP CONSTRAINT bookings_no_overlap</code>)에서 제약을 떨어 뜨리고 테스트를 다시 실행하십시오. 모든 10 개의 레이싱 사용자는 201를 얻고, 백 투백 테스트의 과잉 예약이 허용됩니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용됩니다. 특정 예약에 대해서는: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>다른 어떤 것과 같이 주문 이동을 발송하십시오.</strong> <code>drizzle-kit migrate</code>은 출시 단계로서 주문에서 실행합니다. 첫 번째 문은 <code>btree_gist</code>를 만듭니다. 마이그레이션을 실행하는 역할은 데이터베이스에 확장을 만들 수 없습니다. 관리자가 한 번 만들 수 있습니다.</li>
<li>기존 테이블에 제약을 추가하기 전에 오버랩을 청소하십시오. <code>ALTER TABLE ... ADD CONSTRAINT</code>은 이미 오버랩을 확인한 경우, 2 개의 충돌 행을 남길 수 없습니다.</li>
<li><strong>UTC 종료시 시간을 종료합니다.</strong> <code>timestamptz</code> 저장, <code>Z</code>로 ISO 8601를 돌려, 디스플레이에 대한 현지 시간으로 변환, 클라이언트. IANA 이름으로 시간대를 유지하고, <code>+01:00</code>와 같은 고정 오프셋을 하지 않고, 반 년 동안 잘못.</li>
<li>409로만 변이의 위반만 지도합니다. 다른 모든 데이터베이스 오류는 결함이며 500을 유지해야하므로 하나로보고됩니다.</li>
<li><strong>자체 관찰 키 쌍을 생산하고 409이 있음을 알고 있습니다.</strong> 프로젝트의 API 키 페이지에 쌍을 만들고 플랫폼의 환경에서 <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code>로 설정하십시오. <code>start:prod</code>는 <code>.env</code>를로드하지 않습니다. <a href="#/observability/error-monitoring">NestJS Observe</a>는 오류 보기에 모든 실패 요청을 나열하지만,이 <code>ConflictException</code>와 같은 목적을 제외하고는 새로운 결함으로 계산되지 않으며 4xx 응답은 오류 비율에 대해 계산하지 않습니다. 많은 사용자가 409s로 표시하려고 바쁜 슬롯은 경고가 아니라. unmapped <code>23P01</code>, 또는 <code>40P01</code> deadlock는 500이고,.</li>
<li><strong>짐의 밑에 자물쇠를 보십시오.</strong> 한 가지 인기있는 리소스의 예약은 행에 서로를 기다립니다., 한 <code>INSERT</code>의 길이. 관찰은 모든 경로의 평균과 p95 대기 시간을 기록하므로 <code>POST /bookings</code>는 러쉬 아래에서 느리게 표시됩니다.</li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>사용자 지불 동안 슬롯을 붙일 : <code>held</code> 상태와 <code>expires_at</code> 예약. constraint의 <code>WHERE</code> 절은 <code>now()</code>와 비교할 수 없습니다. 인덱스가 사전적으로 동일한 답을 주기 때문에 만료된 홀드 블록이 표시될 때까지 슬롯을 차단합니다. 이 약관은 본 약관의 적용을 받습니다. 본 약관은 본 약관에 적용되지 않습니다. <a href="#/application/task-scheduling">↗ scheduled job</a></li>
<li>각 예약 전에 확인 및 알림을 보내, 요청 외부: <a href="#/application/mail">메일</a> 및 <a href="#/application/queues">큐</a>.</li>
<li>직원에게 자원의 모든 예약을보고 다른 정책과 함께 그들 모두를 취소하십시오. <a href="#/security/authorization">↗ policy</a></li>
<li>느린 예약과 SQL을 생산, 요청으로 참조: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`,
  en: `<p>Build a booking and reservation system in Node.js with NestJS and PostgreSQL that never double-books, with free slots, time zones and cancellations.</p>
<p>The system has resources such as meeting rooms, which staff manage, a list of each day's free slots, and bookings that users make and cancel, with a guarantee that no two bookings of one resource ever overlap. The guarantee doesn't come from application code that looks for a conflict before it inserts, which two requests arriving together both pass. It comes from PostgreSQL: an exclusion constraint refuses the second of two overlapping bookings however they arrive, and the API turns that refusal into a <code>409 Conflict</code>.</p>
<p>By the end, the API will:</p>
<ul>
<li>Let anyone list the resources and their free slots for a day, and only staff create and edit resources, with <a href="#/security/authorization"><code>@nestjs/authorization</code></a>.</li>
<li>Accept times as ISO 8601 strings with an offset, store them as instants in UTC, and return them in UTC.</li>
<li>Refuse a booking that overlaps another one with a PostgreSQL exclusion constraint, which holds whatever the application does, and answer 409.</li>
<li>Let users cancel a booking up to 24 hours before it starts, with one conditional update.</li>
<li>Prove, in a test against PostgreSQL, that ten users racing for one slot get exactly one booking.</li>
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
<td><a href="#/tutorials/booking-system#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>GET /resources</code>, <code>GET /resources/:id</code>, <code>POST /resources</code>, <code>PATCH /resources/:id</code></td>
<td><a href="#/tutorials/booking-system#let-staff-manage-resources">Let staff manage resources</a></td>
</tr>
<tr>
<td><code>POST /bookings</code>, <code>GET /bookings</code>, <code>GET /bookings/:id</code></td>
<td><a href="#/tutorials/booking-system#book-without-double-bookings">Book without double bookings</a></td>
</tr>
<tr>
<td><code>GET /resources/:id/availability</code></td>
<td><a href="#/tutorials/booking-system#list-the-free-slots-of-a-day">List the free slots of a day</a></td>
</tr>
<tr>
<td><code>POST /bookings/:id/cancel</code></td>
<td><a href="#/tutorials/booking-system#cancel-before-the-cutoff">Cancel before the cutoff</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-booking-system">nestjs/example-booking-system</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <code>@nestjs/authorization</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new booking-api --minimal
$ cd booking-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/authorization @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> and <code>vitest.config.e2e.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code> and <code>src/health/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out <code>src/notes/</code> and the JWT tutorial's <code>drizzle/</code> folder: this application's first migration comes from its own schema, in the next section. Rename the notes to the booking system where they're named: the <code>realm</code> in <code>JwtAuth</code> and the title of the OpenAPI document in <code>main.ts</code>. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Finally, add the database's URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial, with a database of the booking system's own:</p>
<pre data-lang="bash"><code>$ docker run -d --name booking-db -e POSTGRES_PASSWORD=booking -e POSTGRES_DB=booking -p 5432:5432 postgres:17</code></pre>
<p>Its URL goes in <code>.env</code>, next to the signing secret:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:booking@localhost:5432/booking
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>Staff and the people who book use the same sign-in, so a user now has a role:</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export type Role = 'customer' | 'staff';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
}</code></pre>
<p><code>UsersRepository</code> returns it with the other columns:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
const columns = { id: users.id, email: users.email, role: users.role, createdAt: users.createdAt };</code></pre>
<p>The role isn't in the access token. <code>JwtAuth.validate()</code> loads the user on every request, so promoting a user to staff, or demoting them, takes effect on their next request.</p>
<h2 id="design-the-schema">Design the schema</h2>
<p>The whole schema, in one file. The users and refresh tokens are the JWT tutorial's, with the role added:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import { boolean, check, index, integer, jsonb, pgTable, text, time, timestamp, uuid } from 'drizzle-orm/pg-core';

// timestamptz: an instant, stored in UTC, whatever offset the client sent.
const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['customer', 'staff'] }).notNull().default('customer'),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const resources = pgTable(
  'resources',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    // The IANA time zone of the opening hours, such as Europe/Warsaw.
    timeZone: text('time_zone').notNull(),
    // Local times of day, in \`timeZone\`.
    opensAt: time('opens_at').notNull(),
    closesAt: time('closes_at').notNull(),
    // The length of the slots that availability lists.
    slotMinutes: integer('slot_minutes').notNull(),
    active: boolean('active').notNull().default(true),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [check('resources_opens_before_closes', sql\`\${table.opensAt} &lt; \${table.closesAt}\`)],
);

export const bookings = pgTable(
  'bookings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    resourceId: uuid('resource_id')
      .notNull()
      .references(() =&gt; resources.id),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    // The booking is the half-open range [startsAt, endsAt).
    startsAt: at('starts_at').notNull(),
    endsAt: at('ends_at').notNull(),
    status: text('status', { enum: ['confirmed', 'cancelled'] }).notNull().default('confirmed'),
    createdAt: at('created_at').notNull().defaultNow(),
    cancelledAt: at('cancelled_at'),
  },
  (table) =&gt; [
    check('bookings_ends_after_starts', sql\`\${table.endsAt} &gt; \${table.startsAt}\`),
    index('bookings_user_id_starts_at_idx').on(table.userId, table.startsAt),
    // The exclusion constraint that prevents double bookings is in a custom migration.
  ],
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

export type Resource = typeof resources.$inferSelect;
export type Booking = typeof bookings.$inferSelect;</code></pre>
<ul>
<li><strong>Times are <code>timestamptz</code> columns.</strong> Despite its name, <code>timestamp with time zone</code> doesn't store a time zone: it stores an instant, in UTC, and converts whatever offset the client sent. A plain <code>timestamp</code> would store <code>10:00</code> without saying where, and two clients in different zones would mean different instants by it.</li>
<li><strong>A booking is the half-open range from <code>startsAt</code> to <code>endsAt</code></strong>: it includes its start and excludes its end. A booking from 10:00 to 11:00 and one from 11:00 to 12:00 don't overlap, which is what people mean by back to back.</li>
<li><strong>A resource keeps its opening hours as local times, with the time zone they're in.</strong> A room in Warsaw opens at 09:00 Warsaw time all year, which is 08:00 UTC in winter and 07:00 UTC in summer. Storing <code>08:00 UTC</code> would be wrong for half the year.</li>
<li><strong>Cancelled bookings stay in the table</strong>, with a status. The history remains, and the constraint in the next section ignores them.</li>
<li><strong><code>ends_at</code> must be after <code>starts_at</code>.</strong> PostgreSQL refuses a range whose end is before its start, and a booking of zero length would overlap nothing.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=booking
$ npx drizzle-kit migrate</code></pre>
<h2 id="make-double-bookings-impossible">Make double bookings impossible</h2>
<p>The obvious way to prevent double bookings is in the service: look for a confirmed booking of the resource that overlaps the new one, and insert only if there's none. Two requests for the same slot that arrive together both look, both find nothing, and both insert. A test at the end of this tutorial runs ten such requests against PostgreSQL: that version accepted between five and ten bookings of the one slot, in each of five runs.</p>
<p>PostgreSQL can enforce the rule itself, with an <strong>exclusion constraint</strong>. A unique constraint says that no two rows have equal values; an exclusion constraint generalizes it to any operator: no two rows of a resource may have overlapping time ranges. PostgreSQL checks it on every insert and update, whatever code sends them, including concurrent ones, and fails the statement that would break it.</p>
<p>Drizzle's schema language has no exclusion constraints, so <code>drizzle-kit generate</code> can't produce this one. Write it by hand, in a custom migration. <code>--custom</code> creates an empty migration that runs in order with the generated ones:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=no_double_bookings</code></pre>
<p>Replace the contents of the new <code>drizzle/&lt;timestamp&gt;_no_double_bookings/migration.sql</code> with:</p>
<pre data-lang="sql"><code>-- btree_gist lets a GiST index compare uuid columns with =.
CREATE EXTENSION IF NOT EXISTS btree_gist;
--&gt; statement-breakpoint
-- No two confirmed bookings of one resource may overlap. tstzrange() builds
-- half-open ranges, [starts_at, ends_at), so back-to-back bookings don't.
ALTER TABLE bookings ADD CONSTRAINT bookings_no_overlap
  EXCLUDE USING gist (resource_id WITH =, tstzrange(starts_at, ends_at) WITH &amp;&amp;)
  WHERE (status = 'confirmed');</code></pre>
<ul>
<li><strong><code>resource_id WITH =, tstzrange(starts_at, ends_at) WITH &amp;&amp;</code></strong> reads: two rows conflict when their resources are equal and their time ranges overlap (<code>&amp;&amp;</code>). Bookings of different resources never conflict.</li>
<li><strong><code>tstzrange(starts_at, ends_at)</code></strong> builds the range from the two columns, so the table and the code keep working with plain timestamps. Its default bounds are <code>[)</code>, the half-open range: back-to-back bookings are allowed.</li>
<li><strong><code>WHERE (status = 'confirmed')</code></strong> limits the constraint to confirmed bookings. A cancelled booking no longer holds its slot, and a new booking may overlap it.</li>
<li><strong><code>btree_gist</code></strong> is needed because the constraint is enforced by a GiST index, and GiST can't compare <code>uuid</code> values with <code>=</code> without it. The extension ships with PostgreSQL. The constraint's index also serves the availability query of a later section.</li>
<li><strong>The <code>statement-breakpoint</code> comment</strong> separates the two statements, as in the migrations <code>drizzle-kit</code> generates.</li>
</ul>
<p>Apply it. <code>drizzle-kit</code> doesn't read custom migrations, so it doesn't know about the constraint, and it won't generate a migration that drops it:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit migrate
$ npx drizzle-kit generate
No schema changes, nothing to migrate</code></pre>
<h2 id="let-staff-manage-resources">Let staff manage resources</h2>
<p><a href="#/security/authorization"><code>@nestjs/authorization</code></a> expresses permissions as <strong>policies</strong>, classes whose methods answer "may this user do this?". Register its module right after <code>AuthenticationModule</code>: both register a global guard, and authorization's needs the user that authentication sets. With the booking system's feature modules, the root module is:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { BookingsModule } from './bookings/bookings.module.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { ResourcesModule } from './resources/resources.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'booking-api',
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
          issuer: 'booking-api',
          audience: 'booking-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    // After AuthenticationModule: its guard reads the user that authentication sets.
    AuthorizationModule.forRoot(),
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
    ResourcesModule,
    BookingsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<p>The authorization guard <strong>denies by default</strong>: a route runs only if it declares who may call it, with <code>@Can()</code> for a policy check, <code>@Can.Anyone()</code> for any caller that authentication let through, or <code>@Public()</code>, which counts as <code>@Can.Anyone()</code>. The routes from the JWT tutorial under <code>/auth</code> and <code>/health</code> are <code>@Public()</code> already. <code>GET /me</code> is for any signed-in user:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { User } from './user.js';

@Can.Anyone()
@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>The resources' policy has one ability, managing them. The user parameter accepts <code>null</code>, a guest, so the guard can call it on any route:</p>
<pre data-lang='typescript title="src/resources/resource.policy"'><code>import { Policy } from '@nestjs/authorization';
import type { User } from '../users/user.js';

@Policy()
export class ResourcePolicy {
  // \`null\` is a guest.
  manage(user: User | null) {
    return user?.role === 'staff';
  }
}</code></pre>
<p>The request schemas, including the query string of the availability route that a later section adds:</p>
<pre data-lang='typescript title="src/resources/resources.schemas"'><code>import { z } from 'zod';

const name = z.string().trim().min(1).max(200);
// Any IANA time zone the runtime knows, such as Europe/Warsaw.
const timeZone = z.string().refine(isTimeZone, 'Unknown time zone');
// A local time of day, HH:MM.
const timeOfDay = z.iso.time({ precision: -1 });
const slotMinutes = z.number().int().min(5).max(480);

export const createResourceSchema = z
  .object({ name, timeZone, opensAt: timeOfDay, closesAt: timeOfDay, slotMinutes })
  .refine((r) =&gt; r.opensAt &lt; r.closesAt, { message: 'Must be after opensAt', path: ['closesAt'] });
export type CreateResourceDto = z.infer&lt;typeof createResourceSchema&gt;;

// The time zone and opening hours stay as created: changing them would leave
// existing bookings outside the hours.
export const updateResourceSchema = z.object({ name, slotMinutes, active: z.boolean() }).partial();
export type UpdateResourceDto = z.infer&lt;typeof updateResourceSchema&gt;;

export const availabilityQuerySchema = z.object({
  // A day in the resource's time zone.
  date: z.iso.date(),
});
export type AvailabilityQuery = z.infer&lt;typeof availabilityQuerySchema&gt;;

function isTimeZone(value: string): boolean {
  // Names only: PostgreSQL reads an offset such as +01:00 the POSIX way, with the sign flipped.
  if (/^[+-]/.test(value)) {
    return false;
  }
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}</code></pre>
<p><code>isTimeZone()</code> asks the runtime's time zone database, which accepts IANA names, their aliases and <code>UTC</code>. <code>Intl.supportedValuesOf('timeZone')</code> looks like the obvious list to check against, but it holds only canonical names, and leaves out <code>UTC</code>. The runtime also accepts an offset such as <code>+01:00</code>, which PostgreSQL's <code>AT TIME ZONE</code> reads as a POSIX offset, east and west swapped: a room created with <code>+01:00</code> would open two hours off, without an error, so offsets are refused.</p>
<pre data-lang='typescript title="src/resources/resources.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { resources, type Resource } from '../database/schema.js';
import type { CreateResourceDto, UpdateResourceDto } from './resources.schemas.js';

@Injectable()
export class ResourcesService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(): Promise&lt;Resource[]&gt; {
    return this.db.select().from(resources).where(eq(resources.active, true)).orderBy(asc(resources.name)).limit(100);
  }

  async findOne(id: string): Promise&lt;Resource&gt; {
    const [resource] = await this.db
      .select()
      .from(resources)
      .where(and(eq(resources.id, id), eq(resources.active, true)));
    return resource ?? notFound();
  }

  async create(dto: CreateResourceDto): Promise&lt;Resource&gt; {
    const [resource] = await this.db.insert(resources).values(dto).returning();
    return resource;
  }

  async update(id: string, dto: UpdateResourceDto): Promise&lt;Resource&gt; {
    const [resource] = await this.db.update(resources).set(dto).where(eq(resources.id, id)).returning();
    return resource ?? notFound();
  }
}

function notFound(): never {
  throw new NotFoundException('Resource not found');
}</code></pre>
<p>Resources are deactivated rather than deleted, since bookings refer to them. The read routes are <code>@Public()</code>, and the write routes check the policy before the handler runs. A guest gets a 401, which asks them to sign in, and a signed-in user who isn't staff a 403, which says signing in won't help:</p>
<pre data-lang='typescript title="src/resources/resources.controller"'><code>import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { ApiSecurity } from '@nestjs/swagger';
import { z } from 'zod';
import { ResourcePolicy } from './resource.policy.js';
import {
  createResourceSchema,
  updateResourceSchema,
  type CreateResourceDto,
  type UpdateResourceDto,
} from './resources.schemas.js';
import { ResourcesService } from './resources.service.js';

const resourceId = { schema: z.uuid() };

@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @Public()
  @ApiSecurity({})
  @Get()
  findAll() {
    return this.resourcesService.findAll();
  }

  @Public()
  @ApiSecurity({})
  @Get(':id')
  findOne(@Param('id', resourceId) id: string) {
    return this.resourcesService.findOne(id);
  }

  @Can(ResourcePolicy, 'manage')
  @Post()
  create(@Body({ schema: createResourceSchema }) dto: CreateResourceDto) {
    return this.resourcesService.create(dto);
  }

  @Can(ResourcePolicy, 'manage')
  @Patch(':id')
  update(@Param('id', resourceId) id: string, @Body({ schema: updateResourceSchema }) dto: UpdateResourceDto) {
    return this.resourcesService.update(id, dto);
  }
}</code></pre>
<p>Register the policy as a provider of its module; the authorization module finds it there:</p>
<pre data-lang='typescript title="src/resources/resources.module"'><code>import { Module } from '@nestjs/common';
import { ResourcePolicy } from './resource.policy.js';
import { ResourcesController } from './resources.controller.js';
import { ResourcesService } from './resources.service.js';

@Module({
  controllers: [ResourcesController],
  providers: [ResourcesService, ResourcePolicy],
})
export class ResourcesModule {}</code></pre>
<p>Sign-up creates customers. Promote the first staff member in the database (from then on, an admin screen of your own can do it):</p>
<pre data-lang="bash"><code>$ docker exec booking-db psql -U postgres -d booking -c "UPDATE users SET role = 'staff' WHERE email = 'sam@example.com'"</code></pre>
<h2 id="book-without-double-bookings">Book without double bookings</h2>
<p>A booking request names the resource and two instants. Each instant must carry an offset, <code>Z</code> for UTC or one such as <code>+01:00</code>. A time without one, such as <code>2026-12-01T10:00:00</code>, means a different instant in every time zone, so it's a 400 rather than a guess:</p>
<pre data-lang='typescript title="src/bookings/bookings.schemas"'><code>import { z } from 'zod';

// An instant with an explicit offset, such as 2026-12-01T10:00:00+01:00 or ...Z.
// A local time without one ("10:00 where?") is a 400.
const instant = z.iso.datetime({ offset: true }).transform((value) =&gt; new Date(value));

export const createBookingSchema = z
  .object({ resourceId: z.uuid(), startsAt: instant, endsAt: instant })
  .refine((b) =&gt; b.endsAt &gt; b.startsAt, { message: 'Must be after startsAt', path: ['endsAt'] });
export type CreateBookingDto = z.infer&lt;typeof createBookingSchema&gt;;</code></pre>
<p>The handler receives <code>Date</code> objects, the schema's output. The OpenAPI document describes the input, strings in the <code>date-time</code> format.</p>
<p>When an insert breaks the constraint, PostgreSQL fails it with SQLSTATE <code>23P01</code>, <code>exclusion_violation</code>, and names the constraint. Drizzle wraps the driver's error in a <code>DrizzleQueryError</code>, whose message is the failed query, and keeps the driver's <code>DatabaseError</code> as its <code>cause</code>:</p>
<pre data-lang='typescript title="src/database/errors.ts"'><code>import { DrizzleQueryError } from 'drizzle-orm';
import { DatabaseError } from 'pg';

/** Whether a query failed because it would have violated the named exclusion constraint. */
export function isExclusionViolation(error: unknown, constraint: string): boolean {
  // Drizzle wraps the driver's error: the PostgreSQL error is its \`cause\`.
  const cause = error instanceof DrizzleQueryError ? error.cause : error;
  // 23P01 is exclusion_violation.
  return cause instanceof DatabaseError &amp;&amp; cause.code === '23P01' &amp;&amp; cause.constraint === constraint;
}</code></pre>
<p>The service inserts the booking, and turns that one error into a 409:</p>
<pre data-lang='typescript title="src/bookings/bookings.service"'><code>import { ConflictException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, gt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { isExclusionViolation } from '../database/errors.js';
import { bookings, resources, type Booking } from '../database/schema.js';
import type { CreateBookingDto } from './bookings.schemas.js';

@Injectable()
export class BookingsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async create(userId: string, { resourceId, startsAt, endsAt }: CreateBookingDto): Promise&lt;Booking&gt; {
    // A time of day in the resource's time zone.
    const local = (instant: Date) =&gt; sql\`(\${instant}::timestamptz AT TIME ZONE \${resources.timeZone})\`;
    try {
      // One statement: inserts the booking only if the resource is active and the
      // booking fits its opening hours. The exclusion constraint does the rest.
      const [booking] = await this.db
        .insert(bookings)
        .select((qb) =&gt;
          qb
            .select({
              resourceId: resources.id,
              userId: sql\`\${userId}::uuid\`.as('user_id'),
              startsAt: sql\`\${startsAt}::timestamptz\`.as('starts_at'),
              endsAt: sql\`\${endsAt}::timestamptz\`.as('ends_at'),
            })
            .from(resources)
            .where(
              and(
                eq(resources.id, resourceId),
                eq(resources.active, true),
                sql\`\${startsAt}::timestamptz &gt; now()\`,
                sql\`\${local(startsAt)}::date = \${local(endsAt)}::date\`,
                sql\`\${local(startsAt)}::time &gt;= \${resources.opensAt}\`,
                sql\`\${local(endsAt)}::time &lt;= \${resources.closesAt}\`,
              ),
            )
            // Locks the resource's row: bookings of one resource take turns.
            .for('no key update'),
        )
        .returning();
      return booking ?? (await this.refuseBooking(resourceId));
    } catch (error) {
      if (isExclusionViolation(error, 'bookings_no_overlap')) {
        throw new ConflictException('The resource is already booked at that time');
      }
      throw error;
    }
  }

  findUpcoming(userId: string): Promise&lt;Booking[]&gt; {
    return this.db
      .select()
      .from(bookings)
      .where(and(eq(bookings.userId, userId), gt(bookings.endsAt, sql\`now()\`)))
      .orderBy(asc(bookings.startsAt))
      .limit(100);
  }

  async findOne(userId: string, id: string): Promise&lt;Booking&gt; {
    const [booking] = await this.db.select().from(bookings).where(this.owned(userId, id));
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  private owned(userId: string, id: string) {
    return and(eq(bookings.id, id), eq(bookings.userId, userId));
  }

  /** Why the insert added no row: 404 for an unknown resource, 422 for times that don't fit. */
  private async refuseBooking(resourceId: string): Promise&lt;never&gt; {
    const [resource] = await this.db
      .select({ id: resources.id })
      .from(resources)
      .where(and(eq(resources.id, resourceId), eq(resources.active, true)));
    if (!resource) {
      throw new NotFoundException('Resource not found');
    }
    throw new UnprocessableEntityException('A booking must start in the future, within the opening hours of one day');
  }
}</code></pre>
<ul>
<li><strong>There's no check for overlapping bookings in the code.</strong> The insert either commits or fails on the constraint, and the <code>catch</code> turns that failure into a 409, which tells the client the slot was taken and that another one may still be free. Any other database error stays a 500.</li>
<li><strong>The insert is an <code>INSERT ... SELECT</code> from the resource's row.</strong> It inserts a booking only when the resource is active and the booking starts in the future and fits the opening hours of one local day, so there's no read before the write. <code>AT TIME ZONE</code> converts each instant to the resource's local time with the offset valid on that date, so the hours mean the same in summer and winter.</li>
<li><strong>The <code>SELECT</code> locks the resource's row</strong> (<code>FOR NO KEY UPDATE</code>), so the bookings of one resource take turns; bookings of different resources don't wait for each other. The constraint alone keeps the data correct, but two inserts in flight at once can each wait for the other one's check, which PostgreSQL resolves after its deadlock timeout, one second by default, by aborting one of them with <code>40P01</code>, <code>deadlock detected</code>. Without the lock, that happened in 4 of 100 runs of the ten-user test, as a 500. With it, a second booking waits for the first to commit, then fails on the constraint at once. The lock is held for one statement.</li>
<li><strong>No row inserted means 404 or 422.</strong> <code>refuseBooking()</code> tells an unknown or inactive resource (404) from times that don't fit (422, a valid request the server can't carry out).</li>
</ul>
<p>Every signed-in user can book, and sees only their own bookings:</p>
<pre data-lang='typescript title="src/bookings/bookings.controller"'><code>import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { z } from 'zod';
import { createBookingSchema, type CreateBookingDto } from './bookings.schemas.js';
import { BookingsService } from './bookings.service.js';

const bookingId = { schema: z.uuid() };

// Any signed-in user books, and sees only their own bookings.
@Can.Anyone()
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createBookingSchema }) dto: CreateBookingDto) {
    return this.bookingsService.create(userId, dto);
  }

  @Get()
  findUpcoming(@CurrentUser('id') userId: string) {
    return this.bookingsService.findUpcoming(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', bookingId) id: string) {
    return this.bookingsService.findOne(userId, id);
  }
}</code></pre>
<p>The bookings module registers the controller and the service:</p>
<pre data-lang='typescript title="src/bookings/bookings.module"'><code>import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';

@Module({
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}</code></pre>
<h2 id="list-the-free-slots-of-a-day">List the free slots of a day</h2>
<p>Before booking, a user wants to see what's free. A resource's slots for a day are its opening hours cut into pieces of <code>slotMinutes</code>, and a slot is free when no confirmed booking overlaps it. PostgreSQL computes the whole list in one query: <code>generate_series()</code> produces the slots, and <code>NOT EXISTS</code> drops those that overlap a booking, with the same overlap test as the constraint. Add the method to <code>ResourcesService</code>:</p>
<pre data-lang='typescript title="src/resources/resources.service"'><code>import { and, asc, eq, sql } from 'drizzle-orm';
import { bookings, resources, type Resource } from '../database/schema.js';
// ...

export interface Slot {
  startsAt: Date;
  endsAt: Date;
}

@Injectable()
export class ResourcesService {
  // ...

  /** The free slots of one day, in the resource's time zone, that haven't started yet. */
  async availability(id: string, date: string): Promise&lt;Slot[]&gt; {
    const { timeZone, opensAt, closesAt, slotMinutes } = await this.findOne(id);
    const length = sql\`make_interval(mins =&gt; \${slotMinutes})\`;
    // The day's opening and closing times, as instants. AT TIME ZONE applies the
    // offset that is valid on that date, so a day with a DST change is right too.
    const opens = sql\`(\${date}::date + \${opensAt}::time) AT TIME ZONE \${timeZone}\`;
    const closes = sql\`(\${date}::date + \${closesAt}::time) AT TIME ZONE \${timeZone}\`;
    const slot = sql\`slot\`;

    return this.db
      .select({
        startsAt: sql\`\${slot}\`.mapWith(bookings.startsAt),
        endsAt: sql\`\${slot} + \${length}\`.mapWith(bookings.endsAt),
      })
      .from(sql\`generate_series(\${opens}, \${closes} - \${length}, \${length}) AS slot\`)
      .where(
        and(
          sql\`\${slot} &gt; now()\`,
          // The same rule as the exclusion constraint: confirmed bookings, half-open ranges.
          sql\`NOT EXISTS (
            SELECT 1 FROM \${bookings}
            WHERE \${bookings.resourceId} = \${id}
              AND \${bookings.status} = 'confirmed'
              AND tstzrange(\${bookings.startsAt}, \${bookings.endsAt}) &amp;&amp; tstzrange(\${slot}, \${slot} + \${length})
          )\`,
        ),
      )
      .orderBy(slot);
  }
}</code></pre>
<ul>
<li><strong>The day is a day in the resource's time zone.</strong> <code>2026-12-01</code> plus <code>09:00</code>, at <code>Europe/Warsaw</code>, is 08:00 UTC; in July, the same expression gives 07:00 UTC. On the day the clocks change, the series still runs from opening to closing time.</li>
<li><strong><code>mapWith(bookings.startsAt)</code></strong> decodes the computed columns the way Drizzle decodes a <code>timestamptz</code> column, so the slots are <code>Date</code> objects, like every other time the API returns.</li>
<li><strong>The query can use the constraint's index.</strong> It filters on the same resource, status and range expression as <code>bookings_no_overlap</code>, so PostgreSQL can look the bookings up in that index.</li>
<li><strong>A free slot is a hint, not a reservation.</strong> Between listing and booking, someone else can take it, and the booking then gets a 409. That's the constraint doing its job; the client lists the slots again.</li>
</ul>
<p>The route is public, like the rest of the catalog:</p>
<pre data-lang='typescript title="src/resources/resources.controller"'><code>import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
// ...
import {
  availabilityQuerySchema,
  createResourceSchema,
  updateResourceSchema,
  type AvailabilityQuery,
  type CreateResourceDto,
  type UpdateResourceDto,
} from './resources.schemas.js';
// ...

  @Public()
  @ApiSecurity({})
  @Get(':id/availability')
  async availability(
    @Param('id', resourceId) id: string,
    @Query({ schema: availabilityQuerySchema }) { date }: AvailabilityQuery,
  ) {
    return { date, slots: await this.resourcesService.availability(id, date) };
  }</code></pre>
<h2 id="cancel-before-the-cutoff">Cancel before the cutoff</h2>
<p>Users may cancel a booking up to 24 hours before it starts. Like every state change in this application, cancelling is one conditional <code>UPDATE</code>: it changes the booking only if it belongs to the user, is still confirmed, and starts more than 24 hours from now, measured by the database's clock. Add to <code>BookingsService</code>:</p>
<pre data-lang='typescript title="src/bookings/bookings.service"'><code>// ...

/** How long before its start a booking can still be cancelled. */
const CANCELLATION_CUTOFF = '24 hours';

@Injectable()
export class BookingsService {
  // ...

  /** The owner cancels a confirmed booking, up to the cutoff before it starts. */
  async cancel(userId: string, id: string): Promise&lt;Booking&gt; {
    // Conditional, and on the database's clock: of two cancellations, or one at
    // the moment of the cutoff, the WHERE clause decides.
    const [booking] = await this.db
      .update(bookings)
      .set({ status: 'cancelled', cancelledAt: sql\`now()\` })
      .where(
        and(
          this.owned(userId, id),
          eq(bookings.status, 'confirmed'),
          sql\`\${bookings.startsAt} &gt; now() + \${CANCELLATION_CUTOFF}::interval\`,
        ),
      )
      .returning();
    return booking ?? (await this.refuseCancel(userId, id));
  }

  // ...

  /** Why the cancellation changed nothing: 404 if the booking isn't theirs, 409 otherwise. */
  private async refuseCancel(userId: string, id: string): Promise&lt;never&gt; {
    const { status } = await this.findOne(userId, id);
    if (status === 'cancelled') {
      throw new ConflictException('Booking is already cancelled');
    }
    throw new ConflictException(\`Bookings can't be cancelled less than \${CANCELLATION_CUTOFF} before they start\`);
  }
}</code></pre>
<p>A service that read the booking, checked its status and start in JavaScript, and then saved it would have a gap between the check and the write. Here the <code>WHERE</code> clause is the check. Once the status is <code>cancelled</code>, the constraint no longer counts the booking, so its slot is free for someone else in the same instant.</p>
<p>Cancelling changes an existing booking, so it answers 200, not 201:</p>
<pre data-lang='typescript title="src/bookings/bookings.controller"'><code>import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
// ...

  @Post(':id/cancel')
  @HttpCode(200)
  cancel(@CurrentUser('id') userId: string, @Param('id', bookingId) id: string) {
    return this.bookingsService.cancel(userId, id);
  }</code></pre>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>The dates below were in the future when this session was recorded; use dates ahead of today, and tomorrow's for the last example. Sign up a user and a staff member, and promote the staff member as shown above. Their tokens keep working after the promotion, since the role is read on every request (tokens and response bodies are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ SAM="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Only staff add resources. This room is in Warsaw, open from 09:00 to 17:00 local time, in one-hour slots:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/resources -H "$ADA" --json '{"name":"Room A","timeZone":"Europe/Warsaw","opensAt":"09:00","closesAt":"17:00","slotMinutes":60}'
{"message":"Forbidden","statusCode":403}
$ curl localhost:3000/resources -H "$SAM" --json '{"name":"Room A","timeZone":"Europe/Warsaw","opensAt":"09:00","closesAt":"17:00","slotMinutes":60}'
{"id":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","name":"Room A","timeZone":"Europe/Warsaw","opensAt":"09:00:00","closesAt":"17:00:00","slotMinutes":60,"active":true,"createdAt":"2026-11-19T22:06:06.275Z"}</code></pre>
<p>December 1 is a winter day in Warsaw, one hour ahead of UTC, so the room's eight slots run from 08:00 to 16:00 UTC:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/resources/8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8/availability?date=2026-12-01"
{"date":"2026-12-01","slots":[{"startsAt":"2026-12-01T08:00:00.000Z","endsAt":"2026-12-01T09:00:00.000Z"},{"startsAt":"2026-12-01T09:00:00.000Z","endsAt":"2026-12-01T10:00:00.000Z"},...,{"startsAt":"2026-12-01T15:00:00.000Z","endsAt":"2026-12-01T16:00:00.000Z"}]}</code></pre>
<p>Ada books 10:00 to 11:00 Warsaw time, with the offset. The response has the same instant, in UTC:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/bookings -H "$ADA" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T10:00:00+01:00","endsAt":"2026-12-01T11:00:00+01:00"}'
{"id":"f30a70ac-eec9-4f60-920d-2bd86f603e31","resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","userId":"d0276247-b9ac-4830-a774-fdb5f452f03c","startsAt":"2026-12-01T09:00:00.000Z","endsAt":"2026-12-01T10:00:00.000Z","status":"confirmed","createdAt":"2026-11-19T22:06:46.343Z","cancelledAt":null}</code></pre>
<p>Sam can't book half an hour into it, but can book the next hour, which starts where Ada's ends. A time without an offset is a 400, and a booking that starts before the room opens a 422:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T09:30:00Z","endsAt":"2026-12-01T10:30:00Z"}'
{"message":"The resource is already booked at that time","error":"Conflict","statusCode":409}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T10:00:00Z","endsAt":"2026-12-01T11:00:00Z"}'
{"id":"db5a86fc-3015-4f22-8106-33b0f013dfce",...,"startsAt":"2026-12-01T10:00:00.000Z","endsAt":"2026-12-01T11:00:00.000Z","status":"confirmed",...}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T12:00:00","endsAt":"2026-12-01T13:00:00"}'
{"message":["startsAt: Invalid ISO datetime","endsAt: Invalid ISO datetime"],"error":"Bad Request","statusCode":400}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T07:00:00Z","endsAt":"2026-12-01T09:00:00Z"}'
{"message":"A booking must start in the future, within the opening hours of one day","error":"Unprocessable Entity","statusCode":422}</code></pre>
<p>The two booked hours are gone from the free slots. On March 28, 2027, the day Poland moves its clocks forward, the same room opens at 07:00 UTC:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/resources/8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8/availability?date=2026-12-01"
{"date":"2026-12-01","slots":[{"startsAt":"2026-12-01T08:00:00.000Z","endsAt":"2026-12-01T09:00:00.000Z"},{"startsAt":"2026-12-01T11:00:00.000Z","endsAt":"2026-12-01T12:00:00.000Z"},...]}
$ curl "localhost:3000/resources/8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8/availability?date=2027-03-28"
{"date":"2027-03-28","slots":[{"startsAt":"2027-03-28T07:00:00.000Z","endsAt":"2027-03-28T08:00:00.000Z"},...,{"startsAt":"2027-03-28T14:00:00.000Z","endsAt":"2027-03-28T15:00:00.000Z"}]}</code></pre>
<p>Ada cancels her booking. Sam gets a 404 for it, as for a booking that doesn't exist, and it can be cancelled only once. Its hour is free again at once:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/bookings/f30a70ac-eec9-4f60-920d-2bd86f603e31/cancel -H "$SAM"
{"message":"Booking not found","error":"Not Found","statusCode":404}
$ curl -X POST localhost:3000/bookings/f30a70ac-eec9-4f60-920d-2bd86f603e31/cancel -H "$ADA"
{"id":"f30a70ac-eec9-4f60-920d-2bd86f603e31",...,"status":"cancelled","createdAt":"2026-11-19T22:06:46.343Z","cancelledAt":"2026-11-19T22:07:12.645Z"}
$ curl -X POST localhost:3000/bookings/f30a70ac-eec9-4f60-920d-2bd86f603e31/cancel -H "$ADA"
{"message":"Booking is already cancelled","error":"Conflict","statusCode":409}
$ curl localhost:3000/bookings -H "$SAM" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-12-01T09:30:00Z","endsAt":"2026-12-01T10:00:00Z"}'
{"id":"32d1c620-05b3-4239-82b5-e0b4cbf45b99",...,"startsAt":"2026-12-01T09:30:00.000Z","endsAt":"2026-12-01T10:00:00.000Z","status":"confirmed",...}</code></pre>
<p>A booking for tomorrow morning is past the cutoff as soon as it's made:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/bookings -H "$ADA" --json '{"resourceId":"8bc932f4-1aa4-4ba1-a16d-0dca819ef5c8","startsAt":"2026-11-20T10:00:00+01:00","endsAt":"2026-11-20T11:00:00+01:00"}'
{"id":"dc96c803-b64d-4c17-acf2-385b4c860a9c",...,"startsAt":"2026-11-20T09:00:00.000Z","endsAt":"2026-11-20T10:00:00.000Z","status":"confirmed",...}
$ curl -X POST localhost:3000/bookings/dc96c803-b64d-4c17-acf2-385b4c860a9c/cancel -H "$ADA"
{"message":"Bookings can't be cancelled less than 24 hours before they start","error":"Conflict","statusCode":409}</code></pre>
<h2 id="test-it">Test it</h2>
<p>The guarantees that matter here are about concurrency, and an in-process database such as PGlite has a single connection, where requests never truly race. So these tests run against a real PostgreSQL server, through a connection pool, with <code>app.inject()</code> sending requests that run at the same time. The migrations, the custom one included, set up the database:</p>
<pre data-lang='typescript title="test/bookings.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { bookings, users } from '../src/database/schema.js';
import type { Role } from '../src/users/user.js';

// A real PostgreSQL with a pool, so concurrent bookings really race.
const url = process.env.TEST_DATABASE_URL;

// Three days from now, in UTC: in the future, and past the cancellation cutoff.
const day = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const at = (time: string) =&gt; \`\${day}T\${time}:00Z\`;

describe.skipIf(!url)('Booking API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, resources, bookings, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, and returns the headers that authenticate as them. */
  async function signUp(email: string, role: Role = 'customer') {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Each user signs up from an address of their own, as they would in
      // production: sign-up is rate-limited per IP address.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    await db.update(users).set({ role }).where(eq(users.email, email));
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  /** A room open 08:00 to 18:00 UTC, with one-hour slots. */
  async function createRoom() {
    const res = await app.inject({
      method: 'POST',
      url: '/resources',
      headers: await signUp(\`staff-\${crypto.randomUUID()}@example.com\`, 'staff'),
      payload: { name: 'Room', timeZone: 'UTC', opensAt: '08:00', closesAt: '18:00', slotMinutes: 60 },
    });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ id: string }&gt;().id;
  }

  function book(headers: Record&lt;string, string&gt;, resourceId: string, startsAt: string, endsAt: string) {
    return app.inject({ method: 'POST', url: '/bookings', headers, payload: { resourceId, startsAt, endsAt } });
  }

  function cancel(headers: Record&lt;string, string&gt;, bookingId: string) {
    return app.inject({ method: 'POST', url: \`/bookings/\${bookingId}/cancel\`, headers });
  }

  it('lets only staff create resources', async () =&gt; {
    const payload = { name: 'Room', timeZone: 'UTC', opensAt: '08:00', closesAt: '18:00', slotMinutes: 60 };
    const customer = await signUp('customer@example.com');
    expect((await app.inject({ method: 'POST', url: '/resources', payload })).statusCode).toBe(401);
    expect((await app.inject({ method: 'POST', url: '/resources', headers: customer, payload })).statusCode).toBe(403);
  });

  it('books a slot exactly once when ten users race for it', async () =&gt; {
    const roomId = await createRoom();
    const racers = await Promise.all(Array.from({ length: 10 }, (_, i) =&gt; signUp(\`racer\${i}@example.com\`)));

    const results = await Promise.all(racers.map((headers) =&gt; book(headers, roomId, at('10:00'), at('11:00'))));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, ...Array(9).fill(409)]);
    const rows = await db.select().from(bookings).where(eq(bookings.resourceId, roomId));
    expect(rows).toHaveLength(1);
  });

  it('accepts back-to-back bookings, and refuses overlapping ones', async () =&gt; {
    const roomId = await createRoom();
    const headers = await signUp('back-to-back@example.com');

    expect((await book(headers, roomId, at('10:00'), at('11:00'))).statusCode).toBe(201);
    // Ends exactly when the next one starts: the ranges are half-open.
    expect((await book(headers, roomId, at('11:00'), at('12:00'))).statusCode).toBe(201);
    expect((await book(headers, roomId, at('09:00'), at('10:00'))).statusCode).toBe(201);
    // Any overlap, even one minute, is refused.
    expect((await book(headers, roomId, at('11:59'), at('13:00'))).statusCode).toBe(409);

    const availability = await app.inject({ method: 'GET', url: \`/resources/\${roomId}/availability?date=\${day}\` });
    const { slots } = availability.json&lt;{ slots: { startsAt: string }[] }&gt;();
    const starts = slots.map((slot) =&gt; slot.startsAt.slice(11, 16));
    expect(starts).toEqual(['08:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']);
  });

  it('frees the slot when a booking is cancelled', async () =&gt; {
    const roomId = await createRoom();
    const ada = await signUp('ada@example.com');
    const bob = await signUp('bob@example.com');
    const booking = (await book(ada, roomId, at('14:00'), at('15:00'))).json&lt;{ id: string }&gt;();

    // Someone else's booking is a 404, as if it didn't exist.
    expect((await cancel(bob, booking.id)).statusCode).toBe(404);
    expect((await cancel(ada, booking.id)).json()).toMatchObject({ status: 'cancelled' });
    expect((await cancel(ada, booking.id)).statusCode).toBe(409);

    // The cancelled booking still overlaps, but the constraint only counts confirmed ones.
    expect((await book(bob, roomId, at('14:30'), at('15:30'))).statusCode).toBe(201);
  });

  it('refuses to cancel a booking that starts within the cutoff', async () =&gt; {
    const roomId = await createRoom();
    const headers = await signUp('late@example.com');
    const [{ id: userId }] = await db.select({ id: users.id }).from(users).where(eq(users.email, 'late@example.com'));
    // Inserted directly: it starts in an hour, whatever the room's opening hours.
    const [booking] = await db
      .insert(bookings)
      .values({
        resourceId: roomId,
        userId,
        startsAt: new Date(Date.now() + 60 * 60 * 1000),
        endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
      })
      .returning();

    expect((await cancel(headers, booking.id)).statusCode).toBe(409);
    const [row] = await db.select().from(bookings).where(eq(bookings.id, booking.id));
    expect(row.status).toBe('confirmed');
  });
});</code></pre>
<ul>
<li><strong>"books a slot exactly once"</strong> sends ten bookings of the same hour at once, from ten users. One gets a 201 and nine a 409, and the table holds one booking.</li>
<li><strong>"back-to-back"</strong> books 10:00 to 11:00, then 11:00 to 12:00 and 09:00 to 10:00, which touch it without overlapping, then a booking that overlaps by one minute. The free slots that remain are the ones the bookings left.</li>
<li><strong>"frees the slot"</strong> checks that the constraint's <code>WHERE</code> clause works: once a booking is cancelled, an overlapping one succeeds.</li>
<li><strong>"within the cutoff"</strong> inserts a booking that starts in an hour straight into the table, since whether the API accepts it would depend on the time of day the test runs, and fails to cancel it.</li>
</ul>
<p>Create a database of their own, since the tests truncate the tables, and run them:</p>
<pre data-lang="bash"><code>$ docker exec booking-db psql -U postgres -c "CREATE DATABASE booking_test"
$ TEST_DATABASE_URL=postgres://postgres:booking@localhost:5432/booking_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  10 passed (10)</code></pre>
<p>The JWT tutorial's refresh-token store test runs too. Both test files truncate tables of the same database, so <code>--no-file-parallelism</code> runs them one after the other.</p>
<p>Drop the constraint from the test database (<code>ALTER TABLE bookings DROP CONSTRAINT bookings_no_overlap</code>) and run the tests again: all ten racing users get a 201, and the back-to-back test's overlapping booking is accepted too.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For bookings in particular:</p>
<ul>
<li><strong>Ship the custom migration like any other.</strong> <code>drizzle-kit migrate</code> runs it in order, as a release step. Its first statement creates <code>btree_gist</code>; if the role that runs migrations may not create extensions on your database, have an administrator create it once.</li>
<li><strong>Clean up overlaps before adding the constraint to an existing table.</strong> <code>ALTER TABLE ... ADD CONSTRAINT</code> fails, naming the two conflicting rows, if any confirmed bookings already overlap.</li>
<li><strong>Keep times in UTC end to end.</strong> Store <code>timestamptz</code>, return ISO 8601 with <code>Z</code>, and convert to a local time only for display, in the client. Keep time zones as IANA names, never as fixed offsets such as <code>+01:00</code>, which are wrong for half the year.</li>
<li><strong>Map only your constraint's violation to a 409.</strong> Every other database error is a defect and should stay a 500, so it's reported as one.</li>
<li><strong>Give production its own Observe key pair, and know what a 409 means there.</strong> Create the pair on the project's <strong>API Keys</strong> page, and set it as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/error-monitoring">NestJS Observe</a> then lists every failed request in its Errors view, but an exception your code throws on purpose, such as this <code>ConflictException</code>, doesn't count as a new defect, and 4xx responses don't count against the error rate. A busy slot that many users try to book shows up as 409s, not as an alert. An unmapped <code>23P01</code>, or a <code>40P01</code> deadlock, is a 500, and does.</li>
<li><strong>Watch the lock under load.</strong> Bookings of one popular resource wait for each other on its row, for the length of one <code>INSERT</code>. Observe records the average and p95 latency of every route, so <code>POST /bookings</code> slowing down under a rush is visible.</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Hold a slot while the user pays: a booking with a <code>held</code> status and an <code>expires_at</code>. The constraint's <code>WHERE</code> clause can't compare with <code>now()</code>, since an index predicate must give the same answer every time, so an expired hold blocks its slot until a statement releases it. Release expired holds of the same resource in the booking's own statement or transaction, or from a <a href="#/application/task-scheduling">scheduled job</a>.</li>
<li>Send a confirmation and a reminder before each booking, outside the request: <a href="#/application/mail">Mail</a> and <a href="#/application/queues">Queues</a>.</li>
<li>Give staff a view of every booking of a resource, and let them cancel any of them, with another <a href="#/security/authorization">policy</a>.</li>
<li>See slow bookings and their SQL in production, request by request: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`
})
