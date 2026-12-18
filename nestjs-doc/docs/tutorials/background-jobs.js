registerDocument("/tutorials/background-jobs", {
  ko: `<p>NestJS 및 BullMQ로 Node.js에서 이메일 및 실행 배경 작업을 전송하십시오. 두 번 나가지 않는 이메일, 예약 된 작업 및 깨끗한 폐쇄.</p>
<p>JWT 튜토리얼의 메모 API에 이메일을 추가합니다. 로그인 후 환영 이메일 및 매일 변경되는 메모의 저녁 다이제스트는 BullMQ 큐에서 보내서 메일 서버의 요청이 대기되지 않도록 변경했습니다. 이메일 보내기는 한 통화입니다. 배경에서 전송, 안정적으로, 작업이 어디에 있는지: 작업은 데이터베이스와 큐 사이에서 손실되지 않아야, 두 번 전송하지 않는 작업을 두 번 실행해야, 하지만 많은 인스턴스 API가, 그리고 배포는 절반에서 전송을 잘라서는 안됩니다.</p>
<p>결국, API는:</p>
<ul>
<li><a href="#/application/mail">@nestjs/mail</a>로 메일 보내기: HTML을 렌더링하는 메일 클래스, 개발 콘솔에 작성 및 생산 SMTP를 통해 전송.</li>
<li>모든 이메일을 보내 <a href="#/application/queues">BullMQ</a> 큐, 와 함께 retries 과 exponential 백 오프, 그리고 완료 작업 제거 일정에 설정.</li>
<li>거래 아웃 박스와 함께 가입 거래에서 환영 이메일을 손으로, 그래서 충돌 또는 Redis 아웃리지를 잃을 수 없습니다, 그리고 가입은 Redis가 다운되었을 때 실패하지 않습니다. <a href="#/reliability/outbox">↗ transactional outbox</a></li>
<li>한 번씩 이메일을 보내면 작업이 두 번씩 실행될 때도 마찬가지입니다.</li>
<li><a href="#/application/task-scheduling">@nestjs/schedule</a>과 함께 저녁 다이제스트를 <a href="#/reliability/locks">@nestjs/locks</a>와 함께 한 인스턴스에서.</li>
<li>배포가 프로세스를 중지하고, 자신의 프로세스에서 노동자를 실행하면 비행에 이메일을 완료하십시오.</li>
<li>PostgreSQL과 Redis에 대한 테스트에서 모두 입증.</li>
</ul>
<p>그것은 JWT 인증과 REST API를 구축하는 API에서 시작, 사용자가 표시하고 Drizzle을 통해 PostgreSQL에서 메모를 유지. 이 튜토리얼은 그 부분을 다시 설명하지 않습니다. 그것은 끝점을 추가; 이들은 이메일이며, 각 하나를 추가하는 섹션입니다: <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></p>
<table>
<thead>
<tr>
<th>이메일</th>
<th>언제든 문장</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td>(주)</td>
<td><code>POST /auth/sign-up</code> 커밋</td>
<td><a href="#/tutorials/background-jobs#hand-the-welcome-email-to-the-queue">큐에 오신 것을 환영합니다 이메일</a></td>
</tr>
<tr>
<td>Digest</td>
<td>매일 저녁 18:00 UTC, 매일 변경되는 각 사용자에</td>
<td><a href="#/tutorials/background-jobs#send-the-digest-from-one-instance">하나의 인스턴스에서 digest를 보냅니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-background-jobs로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-background-jobs">↗ nestjs/example-background-jobs</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트를 만들고 JWT 튜토리얼 패키지를 설치하고, 5 개의이 튜토리얼 추가 : Nest 모듈과 Redis 클라이언트, 아웃 박스, 스케줄러 및 잠금을 사용하여 mailer, BullMQ :</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-api --minimal
$ cd notes-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save @nestjs/mail @nestjs/bullmq bullmq ioredis @nestjs/outbox @nestjs/schedule @nestjs/locks
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#test-it">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/main.ts</code>과 <code>drizzle.config.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code>, <code>src/notes/</code> 및 <code>src/health/</code> 및 <code>src/database/schema.ts</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>다음 단계가 스키마를 변경하고 PGlite의 애플리케이션을 실행하는 <code>test/notes.e2e-spec.ts</code>의 모든 마이그레이션을 생성하기 때문에 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 : 애플리케이션에 지금 Redis를 필요로하고이 튜토리얼의 끝에서 테스트는 두 서버에 대해 실행합니다. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>BullMQ는 <a href="https://redis.io">Redis</a>에서 작업을 유지. JWT 튜토리얼의 PostgreSQL 컨테이너 옆에 실행:</p>
<pre data-lang="bash"><code>$ docker run -d --name notes-redis -p 6379:6379 redis:7</code></pre>
<p><code>.env</code>, <code>DATABASE_URL</code> 및 <code>JWT_SECRET</code>에 대한 URL을 추가하십시오.</p>
<pre data-lang="bash"><code>REDIS_URL=redis://localhost:6379</code></pre>
<p>구성 스키마는 Redis URL과 메일 설정을 얻습니다. 누락 된 <code>SMTP_URL</code>은 처음 이메일이 실패하는 경우 시작시 애플리케이션을 중지합니다.</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z
  .object({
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
    // The queue's jobs and the locks. A database number in the path: redis://host:6379/1
    REDIS_URL: z.url(),
    // \`log\` writes each mail to the console instead of sending it.
    MAIL_TRANSPORT: z.enum(['log', 'smtp']).default('log'),
    SMTP_URL: z.url().optional(),
    MAIL_FROM: z.string().default('Notes &lt;notes@example.com&gt;'),
  })
  .refine((env) =&gt; env.MAIL_TRANSPORT !== 'smtp' || env.SMTP_URL, {
    message: 'SMTP_URL is required when MAIL_TRANSPORT is "smtp"',
    path: ['SMTP_URL'],
  });

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>한 테이블은 <code>notes</code> 후 스키마에 가입합니다. 각 행은 전자 메일을 보내고, 그 고유 한 것을 만드는 것에 의해 키워, 다음 섹션은 열을 설명합니다.</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// ...

// One row per email the workers send, keyed by what makes it unique:
// \`welcome-&lt;user id&gt;\`, or \`digest-&lt;user id&gt;-&lt;day&gt;\`.
export const sentEmails = pgTable('sent_emails', {
  key: text('key').primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() =&gt; users.id, { onDelete: 'cascade' }),
  // When a worker took the email on; another one may take it over 5 minutes later.
  claimedAt: at('claimed_at').notNull().defaultNow(),
  // Null until the mail server accepted it.
  sentAt: at('sent_at'),
});</code></pre>
<p>마이그레이션을 생성하고 JWT 튜토리얼에서 적용:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=notes
$ npx drizzle-kit migrate</code></pre>
<p>루트 모듈은이 튜토리얼을 추가하는 모든 것을 등록합니다. 각 부분은 다음과 같은 섹션에서 설명됩니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { BullModule } from '@nestjs/bullmq';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { LocksModule } from '@nestjs/locks';
import { MailModule } from '@nestjs/mail';
import { createObserveModule } from '@nestjs/observe';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { EmailsModule } from './emails/emails.module.js';
import { mailTransport } from './emails/mail-transport.js';
import { HealthModule } from './health/health.module.js';
import { NotesModule } from './notes/notes.module.js';
import { RedisLockStore } from './redis/redis-lock.store.js';
import { RedisModule } from './redis/redis.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'notes-api',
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
          issuer: 'notes-api',
          audience: 'notes-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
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
    MailModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        transport: mailTransport(config.get('MAIL_TRANSPORT', { infer: true }), config.get('SMTP_URL', { infer: true })),
        from: config.get('MAIL_FROM', { infer: true }),
      }),
    }),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        connection: { url: config.get('REDIS_URL', { infer: true }) },
      }),
    }),
    OutboxModule.forRoot(),
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    RedisModule,
    UsersModule,
    AuthModule,
    NotesModule,
    EmailsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    {
      // The outbox's messages, in the application's database, in a schema of their own (nest_outbox).
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    // The locks of @OnOneInstance(), in Redis.
    RedisLockStore,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>MailModule</code> 메일을 보냅니다 (이메일을 지키십시오). <a href="#/tutorials/background-jobs#write-the-emails">↗ Write the emails</a></li>
<li><code>BullModule.forRootAsync()</code>은 <code>REDIS_URL</code>에서 BullMQ로 Redis를 연결합니다. <code>redis://localhost:6379/1</code>와 같은 URL의 경로에 데이터베이스 번호는 서버에서 다른 모든 작업에서 작업을 유지합니다.</li>
<li><code>OutboxModule</code> 및 <code>PostgresOutboxStore</code>는 서명 업 거래에서 큐 (클루에 오신 것을 환영합니다 이메일)에 오신 것을 환영합니다. <a href="#/tutorials/background-jobs#hand-the-welcome-email-to-the-queue">↗ Hand the welcome email to the queue</a></li>
<li><code>ScheduleModule</code>, <code>LocksModule</code>, <code>RedisModule</code> 및 <code>RedisLockStore</code>는 하나의 인스턴스에서 digest를 실행합니다. (하나의 인스턴스에서 digest 를 종료). <a href="#/tutorials/background-jobs#send-the-digest-from-one-instance">↗ Send the digest from one instance</a></li>
</ul>
<h2 id="write-the-emails">이메일을 작성합니다.</h2>
<p><code>MailModule</code>은 전송을 취합니다. 메일이 애플리케이션을 나타낸지, 기본 보낸 사람입니다. 환경에서의 운송을 선택하므로, 같은 빌드는 어디에나 실행됩니다.</p>
<pre data-lang='typescript title="src/emails/mail-transport.ts"'><code>import { LogMailTransport, SmtpTransport, type MailTransport } from '@nestjs/mail';

/** \`log\` in development: every mail goes to the console. \`smtp\` in production. */
export function mailTransport(kind: 'log' | 'smtp', smtpUrl?: string): MailTransport {
  return kind === 'smtp'
    ? new SmtpTransport({ url: smtpUrl!, pool: true }) // smtp://user:password@smtp.example.com:587
    : new LogMailTransport();
}</code></pre>
<p><code>LogMailTransport</code>은 콘솔에 각 메일을 작성, 수신자 및 <code>log</code> 수준에서 제목과 <code>debug</code>에서 텍스트, 당신이 개발하는 동안 원하는 것을 아무것도 전송합니다. <code>SmtpTransport</code>는 SMTP 자체를 말하며 포트 587에 STARTTLS를 요구하며 <code>pool: true</code>와 연결이 재사용됩니다. <a href="#/application/mail#send-in-production">생산에 전송</a> 옵션과 HTTP 프로바이더의 운송 (재고, 우편, SendGrid, SES), 여기에 어떤 곳을 가지고.</p>
<p>이메일은 메일 클래스입니다. <code>render()</code>은 제목과 신체에 입력 된 데이터를 변환하는 프로바이더. 환영 이메일은 사용자를 가져옵니다.</p>
<pre data-lang='typescript title="src/emails/welcome.mail"'><code>import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';
import type { User } from '../users/user.js';

@Injectable()
export class WelcomeMail implements Mailable&lt;User&gt; {
  render(user: User) {
    return {
      subject: 'Welcome to Notes',
      // \`html\` escapes every value it inserts.
      html: html\`
        &lt;p&gt;Hi \${user.email},&lt;/p&gt;
        &lt;p&gt;your account is ready. On the days you change notes, we'll send you a digest of them in the evening.&lt;/p&gt;
      \`,
    };
  }
}</code></pre>
<p>digest는 그날을 변경한 노트의 일과 제목을 가져옵니다:</p>
<pre data-lang='typescript title="src/emails/digest.mail"'><code>import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';

export interface Digest {
  /** The UTC day, as YYYY-MM-DD. */
  day: string;
  titles: string[];
}

@Injectable()
export class DigestMail implements Mailable&lt;Digest&gt; {
  render({ day, titles }: Digest) {
    return {
      subject: \`Your notes on \${day}\`,
      // Titles are user input: \`html\` escapes them, so a title can't inject markup.
      html: html\`
        &lt;p&gt;You changed \${titles.length} \${titles.length === 1 ? 'note' : 'notes'} today:&lt;/p&gt;
        &lt;ul&gt;
          \${titles.map((title) =&gt; html\`&lt;li&gt;\${title}&lt;/li&gt;\`)}
        &lt;/ul&gt;
      \`,
    };
  }
}</code></pre>
<p><code>html</code> 태그 템플릿은 모든 값을 삽입하는 데 탈출하므로 <code>&lt;script&gt;</code>는 <code>&amp;lt;script&amp;gt;</code>로 메일에 도달하며, 목록 항목과 같은 배열 <code>html</code> 템플릿의 배열을 배치하여 삽입됩니다. mailer derives HTML에서 일반 텍스트 부분. Longer mails는 템플릿 파일 대신에 라이브 할 수 있으며, <code>FileTemplateEngine</code>가 매 메일 공유를 배치합니다. 주문 확인 메일을 작성하십시오. <a href="#/application/mail#write-the-order-confirmation-mail">↗ Write the order confirmation mail</a></p>
<h2 id="queue-the-emails">이메일 보내기</h2>
<p>메일 서버는 메시지, 때때로 초를 허용하는 밀리 초의 수백을 가지고 있으며 때로는 아래로 있습니다. 요청에 속한 것의 아무도. API는 대신 큐에 작업을 추가하고, 노동자는 배경에 이메일을 보내, 서버가 실패했을 때 재시행.</p>
<p>생산자는 작은 프로바이더입니다. 각 작업은 ids를, 이메일 주소가 아닌, 그래서 노동자는 그것을 실행할 때 사용자를 읽습니다, 항상 현재 주소로 보냅니다:</p>
<pre data-lang='typescript title="src/emails/email.jobs"'><code>import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import type { JobsOptions, Queue } from 'bullmq';

export const EMAILS_QUEUE = 'emails';

// What each kind of job carries: ids, not the user's email address, which may change before the job runs.
export interface WelcomeJob {
  userId: string;
}
export interface DigestJob {
  userId: string;
  /** The UTC day, as YYYY-MM-DD. */
  day: string;
}

/** What makes an email unique: its job id, its row in \`sent_emails\`, and its idempotency key. */
export const welcomeKey = (userId: string) =&gt; \`welcome-\${userId}\`;
export const digestKey = (userId: string, day: string) =&gt; \`digest-\${userId}-\${day}\`;

const jobOptions = {
  // 10 attempts, 2 s apart and doubling: the last one runs about 17 minutes after the first.
  attempts: 10,
  backoff: { type: 'exponential', delay: 2_000 },
  // Finished jobs stay for inspection, for a day if they completed and a week if they failed.
  // Without these, Redis keeps every job forever.
  removeOnComplete: { age: 24 * 3600, count: 10_000 },
  removeOnFail: { age: 7 * 24 * 3600 },
} satisfies JobsOptions;

@Injectable()
export class EmailJobs {
  constructor(@InjectQueue(EMAILS_QUEUE) private readonly queue: Queue) {}

  async welcome(userId: string): Promise&lt;void&gt; {
    const data: WelcomeJob = { userId };
    // A job whose id exists already isn't added again.
    await this.queue.add('welcome', data, { ...jobOptions, jobId: welcomeKey(userId) });
  }

  async digests(day: string, userIds: string[]): Promise&lt;void&gt; {
    await this.queue.addBulk(
      userIds.map((userId) =&gt; ({
        name: 'digest',
        data: { userId, day } satisfies DigestJob,
        opts: { ...jobOptions, jobId: digestKey(userId, day) },
      })),
    );
  }
}</code></pre>
<ul>
<li><code>attempts</code> 및 <code>backoff</code>. 작업자가 던질 때 실패하고 BullMQ는 <code>backoff</code> 이후 다시 실행합니다. 2 초, 그 후 4, 8 등, 10 <code>attempts</code> 약 17 분. 우편 프로바이더로부터 기대할 수 있는 정전에 크기. 마지막 시도 후 작업이 실패한 설정으로 이동합니다.</li>
<li><code>removeOnComplete</code> 및 <code>removeOnFail</code>. 기본적으로 BullMQ는 Redis에서 모든 완성된 일을 영원히 유지합니다. 여기에 완료 작업은 하루 후 이동 (또는 최근 10,000 개를 지나), 그리고 일주일 후 실패, 그들을보고 충분히 긴. 연령은 초입니다.</li>
<li><code>jobId</code>. 모든 이메일은 <code>welcome-&lt;user id&gt;</code>와 같은 열쇠가 있습니다. 작업의 ID로 사용, 그것은 같은 이메일 두 번 no-op을 추가하는 동시에 첫 번째 작업은 여전히 Redis. <code>removeOnComplete</code>가 제거되면 동일한 ID가 다시 추가 될 수 있으므로, 작업 ID는 혼자 이메일을 만들지 않습니다. <code>sent_emails</code> 테이블은 각 이메일을 한 번 보내면됩니다. BullMQ는 정수를 거부하고 <code>:</code>를 사용하여 대부분의 ids를 소모합니다. 따라서 dashes. <a href="#/tutorials/background-jobs#send-each-email-once">↗ Send each email once</a></li>
</ul>
<p>옵션은 큐의 기본과 같은 모든 <code>add()</code>에 전달되므로 해당 작업에 다음을 앉아 있습니다. 작업 옵션은 <code>delay</code> 및 <code>priority</code>와 같은 다른 사람들을 나열합니다. <a href="#/application/queues#job-options">↗ Job options</a></p>
<p>기능 모듈은 큐를 등록하고 다음 섹션의 프로바이더를 등록합니다.</p>
<pre data-lang='typescript title="src/emails/emails.module"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { UsersModule } from '../users/users.module.js';
import { DigestMail } from './digest.mail.js';
import { DigestRepository } from './digest.repository.js';
import { DigestScheduler } from './digest.scheduler.js';
import { EMAILS_QUEUE, EmailJobs } from './email.jobs.js';
import { EmailProcessor } from './email.processor.js';
import { SentEmailsRepository } from './sent-emails.repository.js';
import { WelcomeMail } from './welcome.mail.js';
import { WelcomeMailHandler } from './welcome-mail.handler.js';

@Module({
  imports: [BullModule.registerQueue({ name: EMAILS_QUEUE }), UsersModule],
  providers: [
    EmailJobs,
    // With MAIL_WORKER=off, this process adds jobs and leaves running them to others.
    ...(process.env.MAIL_WORKER === 'off' ? [] : [EmailProcessor]),
    WelcomeMail,
    DigestMail,
    DigestRepository,
    SentEmailsRepository,
    DigestScheduler,
    WelcomeMailHandler,
  ],
  exports: [EmailJobs],
})
export class EmailsModule {}</code></pre>
<h2 id="hand-the-welcome-email-to-the-queue">큐에 오신 것을 환영합니다 이메일</h2>
<p>로그인 사용자. 어디서든 환영 작업을 추가해야 하나요?</p>
<ul>
<li>데이터베이스 트랜잭션 내부, 그것이 커밋하기 전에: Redis는 트랜잭션의 일부가 아닙니다. 노동자는 커밋 전에 일을 할 수 있으며, 사용자를 찾을 수 없습니다. 또는 거래는 작업이 추가 된 후 다시 롤, 누군가가 존재하지 않는 계정에 대한 환영 이메일을 가져옵니다.</li>
<li>커밋 후: 항상 사용자를 찾습니다. 그러나 두 개의 글은 여전히 두 가지 시스템에 가서 아무것도 그들과 함께 tying. 커밋과 <code>queue.add()</code> 사이의 충돌 또는 배포는 이메일이 잃고 Redis가 다운되고, 서명 업은 생성 된 계정의 500과 실패하며 사용자는 다시 시도 할 수 있습니다.</li>
</ul>
<p>환영 이메일, 오류가 붙은 두 번째 옵션 및 로그는 충분할 수 있습니다. 작업이 잃지 않아야 할 때, 거래 아웃 박스를 사용합니다. <code>outbox.add()</code>은 동일한 데이터베이스의 테이블에 메시지를 쓰고, 사용자와 같은 거래에서, 그래서 둘 다 투입하거나 하지 않습니다. 릴레이는 핸들러에 대한 손을 투입한 메시지이며, 그 성공까지 백오프로 retries: <a href="#/reliability/outbox">↗ transactional outbox</a></p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import type { NodePgDatabase, NodePgTransaction } from 'drizzle-orm/node-postgres';
import type { UserSignedUp } from '../emails/welcome-mail.handler.js';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly outbox: Outbox&lt;NodePgTransaction&lt;{}&gt;&gt;,
  ) {}

  async register(email: string, password: string): Promise&lt;User&gt; {
    const passwordHash = await this.passwordHasher.hash(password);
    const user = await this.db.transaction(async (tx) =&gt; {
      const user = await this.usersRepository.create(email, passwordHash, tx);
      if (!user) {
        throw new ConflictException('Email already registered');
      }
      // Same transaction: the message commits with the user, or neither does.
      await this.outbox.add&lt;UserSignedUp&gt;(tx, { topic: 'user.signed-up', payload: { userId: user.id } });
      return user;
    });
    this.outbox.notify(); // hand it to the queue now, not at the next poll
    return user;
  }

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account, verify() checks a dummy hash, so the response
    // time doesn't reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found) {
      return null;
    }
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
    }
    return found.user;
  }
}</code></pre>
<p><code>UsersRepository.create()</code>은 거래가 진행되므로 삽입은 다음과 같습니다.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
  /** The new user, or \`null\` when the email is taken. Pass a transaction as \`db\` to insert in it. */
  async create(email: string, passwordHash: string, db: Pick&lt;NodePgDatabase, 'insert'&gt; = this.db): Promise&lt;User | null&gt; {
    // One statement: two sign-ups with the same email can't both succeed.
    const [user] = await db
      .insert(users)
      .values({ email: normalize(email), passwordHash })
      .onConflictDoNothing({ target: users.email })
      .returning(columns);
    return user ?? null;
  }</code></pre>
<p>핸들러가 커밋 후 실행되며, 작업 추가:</p>
<pre data-lang='typescript title="src/emails/welcome-mail.handler"'><code>import { Injectable } from '@nestjs/common';
import { OnOutboxMessage } from '@nestjs/outbox';
import { EmailJobs } from './email.jobs.js';

export interface UserSignedUp {
  userId: string;
}

@Injectable()
export class WelcomeMailHandler {
  constructor(private readonly emailJobs: EmailJobs) {}

  // Runs once the sign-up committed. If Redis is down, the outbox retries with backoff.
  @OnOutboxMessage('user.signed-up', { consumer: 'welcome-mail' })
  async queueWelcome({ userId }: UserSignedUp) {
    await this.emailJobs.welcome(userId);
  }
}</code></pre>
<ul>
<li><strong>아무것도 만들지 않습니다.</strong> <code>PostgresOutboxStore</code>, 루트 모듈에 등록, 자신의 스키마에 메시지를 유지, <code>nest_outbox</code>, 그것은 생성하고 시작 외부 생산에 마이그레이션. 프로덕션에서 <code>npx drizzle-kit migrate</code> 옆에 <code>npx @nestjs/outbox migrate</code>로 출시 단계로 마이그레이션을 적용하십시오 (당신의 데이터베이스에서 Keep 메시지를 참조하십시오). <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></li>
<li>트랜잭션을 통과, 데이터베이스가없는. <code>outbox.add()</code>은 데이터베이스 자체를 거부, 그의 쓰기는 자신의 자신에 커밋 할 것입니다.</li>
<li><strong>notify()</strong>은 커밋 후 릴레이를 오른쪽으로 움직입니다. 이 없이, 이 메시지는 다음 설문 조사에서 진행되며, 두 번째로 나중에는 됩니다.</li>
<li><strong>Redis down는 오류가 없습니다.</strong> <code>queue.add()</code>이 실패하거나 걸려있는 동안 릴레이는 실패하고 백오프로 다시 시도하는 각 시도를 계산합니다. 30 ~ 60 분 동안 20 배를 기본으로합니다. 가입은 이미 201에 응답했습니다. 절대 성공하지 않는 메시지는 outbox의 죽은 문자로 이동 (Retries와 dead-letter queue 참조). <a href="#/reliability/outbox#retries-and-the-dead-letter-queue">↗ Retries and the dead-letter queue</a></li>
<li><strong>Twice는 무해합니다.</strong> 릴레이는 적어도 한 번 전달하고 핸들러의 inbox (<code>consumer</code>)는 대부분의 반복을 건너 뛰습니다. 이미 존재하는 일을 추가하는 것을 통해 미끄러짐 한, BullMQ는 그것을 무시한다.</li>
</ul>
<h2 id="send-each-email-once">각 이메일을 한 번 보낼 것</h2>
<p>일하면 한 번 이상 실행할 수 있습니다. BullMQ는 실패한 일을, 비록 그것의 이메일이 실패의 앞에 이미 사라질 때, 그리고 그것의 노동자가 그것의 자물쇠를 새롭게 하는 때 일을, 충돌 또는 긴 사건 반복 더미 멈춘. 생산자는 두 번 동일한 이메일을 추가 할 수 있습니다 : 아웃 박스는 적어도 한 번 전달되며, 소화는 작업이 제거 된 후 다시 빚을 수 있습니다. 이 각각의 사용자는 두 번째 이메일으로 사용자에 도달하지 않아야 합니다.</p>
<p><code>sent_emails</code> 테이블은 각 이메일의 키에 의해 기록합니다. 노동자가 보낸 전에 한 조건부 성명과 이메일을 주장하고 한 번 메일 서버가 허용 한 번 전송 한 기록 :</p>
<pre data-lang='typescript title="src/emails/sent-emails.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, isNull, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { sentEmails } from '../database/schema.js';

export class EmailInProgressError extends Error {}

@Injectable()
export class SentEmailsRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /**
   * Runs \`send\` unless the email with this key was sent already. Of two workers that run the
   * same email at once, one sends it; the other throws EmailInProgressError, and its retry
   * finds it sent.
   */
  async sendOnce(key: string, userId: string, send: () =&gt; Promise&lt;unknown&gt;): Promise&lt;'sent' | 'already sent'&gt; {
    if (!(await this.claim(key, userId))) {
      const [row] = await this.db.select({ sentAt: sentEmails.sentAt }).from(sentEmails).where(eq(sentEmails.key, key));
      if (row?.sentAt) {
        return 'already sent';
      }
      throw new EmailInProgressError(\`Email \${key} is being sent by another worker\`);
    }
    try {
      await send();
    } catch (error) {
      // Give the claim back, so the job's retry can take it again.
      await this.db.delete(sentEmails).where(and(eq(sentEmails.key, key), isNull(sentEmails.sentAt)));
      throw error;
    }
    await this.db.update(sentEmails).set({ sentAt: sql\`now()\` }).where(eq(sentEmails.key, key));
    return 'sent';
  }

  /** One statement: inserts the claim, or takes over one that a crashed worker left behind. */
  private async claim(key: string, userId: string): Promise&lt;boolean&gt; {
    const claimed = await this.db
      .insert(sentEmails)
      .values({ key, userId })
      .onConflictDoUpdate({
        target: sentEmails.key,
        set: { claimedAt: sql\`now()\` },
        setWhere: sql\`\${sentEmails.sentAt} is null and \${sentEmails.claimedAt} &lt; now() - interval '5 minutes'\`,
      })
      .returning({ key: sentEmails.key });
    return claimed.length === 1;
  }
}</code></pre>
<ul>
<li><strong>이 주장은 하나의 진술입니다.</strong> <code>INSERT ... ON CONFLICT DO UPDATE ... WHERE</code>는 행을 삽입하거나 5 분 이내에 완료하지 않은 주장을 초과합니다. 같은 이메일에 대한 두 명의 근로자 중 PostgreSQL은 행을 삽입 할 수 있습니다. 다른 진술은 그 삽입을 위해 기다리는 다음 아무것도 변경합니다. <code>SELECT</code>는 <code>INSERT</code>가 두 차례로 연속적으로 확인하는 것을 확인합니다. 이 튜토리얼의 끝에서 테스트는 보여줍니다.</li>
<li><strong>잃어버린 것은 보내지 않습니다.</strong> 이메일이 전송되면 작업이 <code>already sent</code>로 완료됩니다. 전송되고있는 경우 작업이 던지고 BullMQ의 재스트, 몇 초 후, 전송을 찾습니다.</li>
<li><strong>실패한 후는 청구를 다시 제공합니다.</strong> 작업의 다음 시도는 다시 주장. 그 외에, 첫 번째 시도를 거부하는 메일 서버는 5 분 동안 모든 재발을 차단 주장을 떠날 것입니다.</li>
<li>거래가 전송 중 열리지 않습니다. 청구는 자체에 투입되므로, 메일 서버가 소요되는 한도에 대한 데이터베이스 연결 및 행 잠금이 없습니다.</li>
<li><strong>창문이 남아 있습니다.</strong> 메일 서버가 <code>UPDATE</code> 이전에 이메일을 허용 한 후 충돌하는 작업자는 <code>sent_at</code>없이 청구를 남깁니다. 5 분 후 재부는 다시 보내, 같은 <code>idempotencyKey</code> (아래), 그래서 중복은 같은 <code>Message-ID</code>를 운반, Gmail 및 다른 수신기가 그것을 떨어지는 데. Resend에, 열쇠는 idempotency 열쇠 프로바이더는 강제합니다. 그것은 이메일이 도착 한 즉시 닫습니다.</li>
</ul>
<p>노동자는 프로세서입니다 : <code>WorkerHost</code>을 확장하는 프로바이더, <code>process()</code> BullMQ는 각 작업에 대한 통화 (고객 참조) : <a href="#/application/queues#consumers">↗ Consumers</a></p>
<pre data-lang='typescript title="src/emails/email.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import { MailError, Mailer } from '@nestjs/mail';
import { UnrecoverableError, type Job } from 'bullmq';
import { UsersRepository } from '../users/users.repository.js';
import { DigestMail } from './digest.mail.js';
import { DigestRepository } from './digest.repository.js';
import { digestKey, EMAILS_QUEUE, welcomeKey, type DigestJob, type WelcomeJob } from './email.jobs.js';
import { SentEmailsRepository } from './sent-emails.repository.js';
import { WelcomeMail } from './welcome.mail.js';

const sendOptions = (key: string) =&gt; ({
  // BullMQ retries the job: one attempt per run.
  retry: false as const,
  // A resend of the same email keeps its Message-ID.
  idempotencyKey: key,
  // Well under the 5-minute claim, so no send outlives it.
  signal: AbortSignal.timeout(60_000),
});

// Up to 5 jobs at once, in each process that runs the worker.
@Processor(EMAILS_QUEUE, { concurrency: 5 })
export class EmailProcessor extends WorkerHost {
  constructor(
    private readonly mailer: Mailer,
    private readonly usersRepository: UsersRepository,
    private readonly digestRepository: DigestRepository,
    private readonly sentEmails: SentEmailsRepository,
  ) {
    super();
  }

  async process(job: Job): Promise&lt;string&gt; {
    try {
      switch (job.name) {
        case 'welcome':
          return await this.welcome(job.data);
        case 'digest':
          return await this.digest(job.data);
        default:
          throw new UnrecoverableError(\`Unknown job \${job.name}\`);
      }
    } catch (error) {
      // A refused address won't be accepted on the next attempt: fail the job now.
      if (error instanceof MailError &amp;&amp; error.permanent) {
        throw new UnrecoverableError(error.message);
      }
      throw error;
    }
  }

  private async welcome({ userId }: WelcomeJob) {
    const user = await this.usersRepository.findById(userId);
    if (!user) {
      return 'user deleted';
    }
    const key = welcomeKey(userId);
    return this.sentEmails.sendOnce(key, userId, () =&gt;
      this.mailer.send(WelcomeMail, { to: user.email, data: user, ...sendOptions(key) }),
    );
  }

  private async digest({ userId, day }: DigestJob) {
    const user = await this.usersRepository.findById(userId);
    const titles = await this.digestRepository.titlesOn(userId, day);
    if (!user || titles.length === 0) {
      return 'nothing to send';
    }
    const key = digestKey(userId, day);
    return this.sentEmails.sendOnce(key, userId, () =&gt;
      this.mailer.send(DigestMail, { to: user.email, data: { day, titles }, ...sendOptions(key) }),
    );
  }
}</code></pre>
<ul>
<li><code>retry: false</code>. 사서함은 기본값로 3배 실패합니다. BullMQ는 초 대신에, 이미 일을, 초과합니다; retries는 둘 다 층에 다 곱할 것입니다.</li>
<li><strong>idempotencyKey</strong>은 이메일의 열쇠입니다. 사서함은 <code>Message-ID</code> 헤더를 사용하여 동일한 이메일의 재사용이 동일하게 나릅니다.</li>
<li><strong>signal</strong>는 분 후에 보내며, 직업의 재원은 다시 시도합니다. 주장은 5 분 지속되므로 가장 긴 전송을 능가해야 합니다. SMTP 교환은 그렇지 않으면 메시지 데이터에 대해 5 분까지 걸릴 수 있으며 두 번째 노동자는 여전히 전송되는 동안 주장을 취할 것입니다.</li>
<li><strong>UnrecoverableError</strong>은 BullMQ의: 나머지 시도 없이 한번에 실패한 작업을 합니다. <code>permanent</code> 플래그가 설정된 메일 오류는 5xx SMTP 응답 (<code>550 User unknown</code>)과 같은 다음 시도에 성공하지 않습니다. 다른 모든 오류, 4xx 대답, 타임 아웃 또는 떨어졌다 연결, 백 오프로 다시 기여.</li>
<li><strong>concurrency: 5</strong>은 한 번에 다섯 개의 이메일을 보낼 수 있습니다. 노동자가 더 추가하는 각 프로세스.</li>
<li>사용자는 작업이 실행될 때 읽습니다. 사용자가 그 동안 삭제된 것은 아무것도 없고, 주소가 새것에 이메일을 얻게 된 것을 의미합니다.</li>
</ul>
<h2 id="send-the-digest-from-one-instance">하나의 인스턴스에서 digest를 보냅니다.</h2>
<p>매일 저녁 18:00 UTC, 매일 변경된 메모는 소화를받습니다. 두 개의 쿼리, 한 사람이 소화를 얻는 데 대한 내용 :</p>
<pre data-lang='typescript title="src/emails/digest.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, gte, lt } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { notes } from '../database/schema.js';

/** The UTC day of \`date\`, as YYYY-MM-DD. */
export const utcDay = (date: Date) =&gt; date.toISOString().slice(0, 10);

@Injectable()
export class DigestRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** The users who changed a note on \`day\`. */
  async authorsOn(day: string): Promise&lt;string[]&gt; {
    const rows = await this.db.selectDistinct({ ownerId: notes.ownerId }).from(notes).where(changedOn(day));
    return rows.map((row) =&gt; row.ownerId);
  }

  /** The titles of the notes a user changed on \`day\`, oldest first. */
  async titlesOn(userId: string, day: string): Promise&lt;string[]&gt; {
    const rows = await this.db
      .select({ title: notes.title })
      .from(notes)
      .where(and(eq(notes.ownerId, userId), changedOn(day)))
      .orderBy(asc(notes.updatedAt))
      .limit(50);
    return rows.map((row) =&gt; row.title);
  }
}

function changedOn(day: string) {
  const start = new Date(\`\${day}T00:00:00Z\`);
  const end = new Date(start.getTime() + 24 * 3600 * 1000);
  return and(gte(notes.updatedAt, start), lt(notes.updatedAt, end));
}</code></pre>
<p>예약된 작업은 사용자당 하나의 이메일 작업을 큐. Queuing은 빠르고, 각 다이제스트는 그 자체 저장소를 가지고: 하나의 주소 지연을 거부하는 메일 서버는 다른 제스트:</p>
<pre data-lang='typescript title="src/emails/digest.scheduler"'><code>import { Injectable, Logger } from '@nestjs/common';
import { OnOneInstance } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';
import { DigestRepository, utcDay } from './digest.repository.js';
import { EmailJobs } from './email.jobs.js';

@Injectable()
export class DigestScheduler {
  private readonly logger = new Logger(DigestScheduler.name);

  constructor(
    private readonly digestRepository: DigestRepository,
    private readonly emailJobs: EmailJobs,
  ) {}

  // Every evening at 18:00 UTC, on one instance of the application.
  @Cron(process.env.DIGEST_CRON ?? '0 18 * * *', { name: 'daily-digest', timeZone: 'UTC' })
  @OnOneInstance({ key: 'mail:daily-digest' })
  async enqueueDigests(): Promise&lt;number&gt; {
    const day = utcDay(new Date());
    const userIds = await this.digestRepository.authorsOn(day);
    // One job per user: a slow or failing send delays nobody else's digest.
    await this.emailJobs.digests(day, userIds);
    this.logger.log(\`Digests of \${day}: \${userIds.length} queued\`);
    return userIds.length;
  }
}</code></pre>
<p><code>@nestjs/schedule</code>은 모든 인스턴스에서 메소드를 실행합니다. 세 가지 인스턴스로, 세 가지는 노트를 쿼리하고 같은 작업을 쿼리합니다. 직업은 여분의 일을 no-ops 만들 것입니다, 그러나 일은 아직도 3배를 달릴 것입니다, 그리고 다른 서비스를 부르는 것과 같은 자연 열쇠 없이 무언가를 하는 일은, 3배 할 것입니다. <code>@OnOneInstance()</code>는 한 인스턴스에 메소드를 실행합니다. 스케줄러가 작업에 임대를 하게 되면, 모든 진드기를 실행하고, 다른 사람이 자신의 것을 건너뛰는 것을 갱신합니다. 소유자가 죽으면, 또 다른 인스턴스는 임대가 만료 된 후 첫 번째 틱에 걸립니다. 30 초 후. 각 작업을 한 인스턴스에서 런닝을 설명하고, 왜 틱스가 붙지 않는지 설명합니다. <a href="#/reliability/locks#run-each-job-on-one-instance">↗ Run each job on one instance</a></p>
<p>크론 표현은 <code>process.env.DIGEST_CRON</code>에서 나온다. 파일이 로드될 때, <code>ConfigModule</code> 이전에 <code>.env</code>를 읽습니다. 프로세스의 환경에서 설정, 시도 그것 섹션은, 저녁을 기다리지 않고 소화를 볼 수. <a href="#/tutorials/background-jobs#try-it">↗ Try it</a></p>
<p>예를 들어, 해당 지갑을 통해 임대를 보유하는 것에 동의합니다. <code>@nestjs/locks</code>는 계약, <code>LockStore</code>를 정의하고 같은 프로세스에서 호출기를 제외하고는 하나의 메모리에 잠금을 유지하십시오. <code>NODE_ENV</code>는 생산에 설정되어 그 방법을 시작할 수 없습니다. API는 Redis가 이미 가지고 있으므로 상점은 <a href="#/reliability/locks#the-store-on-redis">Redis의 상점</a>에서 하나이며, 자체 ioredis 클라이언트에서 :</p>
<pre data-lang='typescript title="src/redis/redis.module"'><code>import { Global, Inject, Module, type OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';
import type { Env } from '../config.js';

export const REDIS = Symbol('REDIS');

@Global()
@Module({
  providers: [
    {
      provide: REDIS,
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; new Redis(config.get('REDIS_URL', { infer: true })),
    },
  ],
  exports: [REDIS],
})
export class RedisModule implements OnApplicationShutdown {
  constructor(@Inject(REDIS) private readonly redis: Redis) {}

  // After onModuleDestroy(), where running jobs finish and hand their locks back.
  async onApplicationShutdown() {
    await this.redis.quit();
  }
}</code></pre>
<p>자물쇠 상점은 그 클라이언트에 <code>LockStore</code>를 실행합니다:</p>
<pre data-lang='typescript title="src/redis/redis-lock.store"'><code>import { Inject, Injectable } from '@nestjs/common';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import type { Redis } from 'ioredis';
import { REDIS } from './redis.module.js';

// Takes the lock if nobody holds it, expiring on Redis's clock, and draws a fencing token
// from a counter that never goes back. Returns the token, or 0.
const ACQUIRE = \`
if redis.call('SET', KEYS[1], ARGV[1], 'NX', 'PX', ARGV[2]) then
  return redis.call('INCR', KEYS[2])
end
return 0
\`;

// Renews the lock, if it is still ours.
const RENEW = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('PEXPIRE', KEYS[1], ARGV[2])
end
return 0
\`;

// Deletes the lock, if it is still ours.
const RELEASE = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
\`;

/** Where the fencing counter lives; no lock key can be named like it. */
const FENCING_COUNTER = 'locks:fencing-token';

@Injectable()
export class RedisLockStore implements LockStore {
  constructor(
    @Inject(REDIS) private readonly redis: Redis,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    const token = Number(await this.redis.eval(ACQUIRE, 2, this.key(key), FENCING_COUNTER, owner, ttl));
    return token &gt; 0 ? { acquired: true, fencingToken: token } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RENEW, 1, this.key(key), owner, ttl)) === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RELEASE, 1, this.key(key), owner)) === 1;
  }

  private key(key: string) {
    return \`locks:key:\${key}\`;
  }
}</code></pre>
<p>각 메소드는 Redis가 atomically를 실행하는 Lua 스크립트입니다. 같은 순간에 임대를 취득하려고 하는 모든 인스턴스의 하나가 가져옵니다. Redis Persistence와 <code>maxmemory-policy noeviction</code> : evicted lock은 분실 잠금이며, 검술 카운터는 결코 돌아 가야한다. <code>RedisLockStore</code>는 outbox의 저장소 옆에 루트 모듈에 등록됩니다.</p>
<h2 id="shut-down-without-losing-an-email">이메일을 잃지 않고 차단</h2>
<p>배포는 <code>SIGTERM</code>과 각 이전 인스턴스를 중지합니다. <code>main.ts</code> 이미 JWT 튜토리얼에서 <code>app.enableShutdownHooks()</code>를 호출하고,이 튜토리얼의 모든 부분은 Hooks를 사용하여 활성화합니다.</p>
<ol>
<li>첫 번째 단계에서 BullMQ의 근로자가 닫습니다. 그들은 새로운 작업을 수행하고 완료하기 위해 실행되는 작업을 기다립니다. digest의 임대가 돌아갑니다. 그래서 다른 인스턴스의 다음 진드기는 30 초를 기다리지 않고, outbox 릴레이는 출판하는 것을 완료합니다.</li>
<li>마지막으로, 큐는 Redis 연결을 닫고, 잠금 저장소의 클라이언트가 종료하고 데이터베이스 풀이 종료됩니다. 끝내는 일은 끝나기 전에 닫히는 것이 없습니다.</li>
</ol>
<p>플랫폼은 그 동안 기다립니다, 하지만 영원히: 쿠버네티스는 <code>SIGTERM</code> 이후 <code>SIGKILL</code> 30 초 (<code>terminationGracePeriodSeconds</code>)를 보냅니다. 당신의 가장 긴 일보다 더 긴 유지. 작업 중의 중간에 살린 프로세스는 아무것도 잃습니다. BullMQ는 작업의 잠금이 만료되고 다른 노동자에 다시 실행 (불MQ 문서에서 작업 참조), <code>sent_emails</code>가 사라질 수있는 이메일의 돌봐. <a href="https://docs.bullmq.io/guide/workers/stalled-jobs">↗ stalled jobs</a></p>
<h3 id="run-the-workers-in-a-process-of-their-own">자신의 프로세스에서 근로자를 실행</h3>
<p>지금까지 모든 것은 한 가지 프로세스에서 실행됩니다. API, 노동자, 릴레이 및 스케줄러. 좋은 시작입니다. 메일을 전송하면 CPU 요청에 대한 경쟁하거나, 두 개의 출발을 스케일링하고, 자신의 프로세스에서 근로자를 실행합니다. Application context는 HTTP 서버 없이 동일한 모듈을 실행합니다:</p>
<pre data-lang='typescript title="src/worker.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

// The same application without the HTTP server: it runs the email jobs, the outbox relay and the digest.
const app = await NestFactory.createApplicationContext(AppModule, { instrument: ObserveInstrument });
app.enableShutdownHooks();</code></pre>
<p><code>package.json</code>에 대한 스크립트를 추가:</p>
<pre data-lang="json"><code>"start:worker": "node dist/worker"</code></pre>
<p>그런 다음 <code>MAIL_WORKER=off</code>와 API 인스턴스를 시작합니다. 이메일서버에서 이메일서버를 나타낸다 (모듈 파일이 로드될 때 읽어보여서 <code>DIGEST_CRON</code>과 같이, 환경에서 설정), npm 실행 시작을 가진 노동자. API 인스턴스는 작업 추가, 작업 프로세스는 전송. 아웃 박스 릴레이와 digest 스케줄러는 프로세스 중 하나에서 실행할 수 있습니다. 릴레이는 PostgreSQL의 임대를 통해 작업을 공유하고, digest는 한 인스턴스에서 실행됩니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 구축하고 시작, 디제스트와 함께 10 초마다 저녁 (6 필드 표현은 초로 시작):</p>
<pre data-lang="bash"><code>$ npm run build
$ DIGEST_CRON='*/10 * * * * *' npm run start:prod</code></pre>
<p>시작시, outbox 및 자물쇠는 상점을 로그, 그리고 첫 번째 시작 outbox의 저장소는 스키마를 만듭니다 :</p>
<pre data-lang="bash"><code>LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
LOG [LocksModule] LocksStorage: RedisLockStore
LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>등록. 응답은 이메일이 전송되기 전에 다시 온다 (짧게 깨진):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}</code></pre>
<p>순간 나중에 노동자는 환영 이메일을 보내, 로그 전송 콘솔에 쓰기:</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Welcome to Notes" to ada@example.com
DEBUG [LogMailTransport] Hi ada@example.com,

your account is ready. On the days you change notes, we'll send you a digest of them in the evening.</code></pre>
<p>두 가지 노트를 추가, 제목에 마크 업으로 그들 중 하나:</p>
<pre data-lang="bash"><code>$ TOKEN=eyJhbGciOiJIUzI1NiIs...
$ curl localhost:3000/notes -H "Authorization: Bearer $TOKEN" --json '{"title":"Plan the trip"}'
$ curl localhost:3000/notes -H "Authorization: Bearer $TOKEN" --json '{"title":"Fix the &lt;script&gt; tag"}'</code></pre>
<p>다음 진드기에, 인스턴스는 digest의 임대 및 큐 Ada의 소화를 갖는다. 텍스트 부분은 Ada가 쓴 것과 같은 제목을 보여줍니다; HTML 부분에서, 그것은 탈출 :</p>
<pre data-lang="bash"><code>LOG [Locks] DigestScheduler.enqueueDigests runs on this instance (lease "mail:daily-digest:owner", fencing token 1)
LOG [DigestScheduler] Digests of 2026-11-19: 1 queued
LOG [LogMailTransport] "Your notes on 2026-11-19" to ada@example.com
DEBUG [LogMailTransport] You changed 2 notes today:

- Plan the trip
- Fix the &lt;script&gt; tag</code></pre>
<p>다른 터미널에서 두 번째 인스턴스를 시작합니다. 그 진드기는 건너 뛰기 때문에 첫 번째 인스턴스는 임대를 보유합니다.</p>
<pre data-lang="bash"><code>$ PORT=3001 DIGEST_CRON='*/10 * * * * *' npm run start:prod
DEBUG [Locks] Skipped DigestScheduler.enqueueDigests: it runs on another instance
DEBUG [Locks] Skipped DigestScheduler.enqueueDigests: it runs on another instance</code></pre>
<p>첫 번째 인스턴스는 Ada의 다이제스트를 10 초마다 유지하고, 두 번째 다이제스트가 나옵니다. 작업의 ID는 Redis에서 여전히, 그래서 BullMQ는 다시 추가하지 않습니다, 그리고 한 번 작업. 각 이메일은 한 번 보내졌다:</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -d notes -c "SELECT key, sent_at FROM sent_emails"
                          key                           |            sent_at
--------------------------------------------------------+-------------------------------
 welcome-43a07bfa-3964-429c-b940-1d592c4d0f6a           | 2026-11-19 22:15:13.292295+00
 digest-43a07bfa-3964-429c-b940-1d592c4d0f6a-2026-11-19 | 2026-11-19 22:15:20.026325+00</code></pre>
<p>마지막으로, Redis를 중지하고 다시 가입. Sign-up은 여전히 성공, 전에 빠른 :</p>
<pre data-lang="bash"><code>$ docker stop notes-redis
$ curl -s -o /dev/null -w '%{http_code} in %{time_total}s\\n' localhost:3000/auth/sign-up --json '{"email":"grace@example.com","password":"correct horse battery"}'
201 in 0.434314s</code></pre>
<p>아웃 박스는 큐에 메시지를 손으로 할 수 없습니다, 그리고 retries. digest의 진드기는 너무 실패, 잠금 저장이 대답하지 않고 건너 뛰지 않습니다; ioredis는 또한 거부 된 연결을 기록합니다. Redis를 다시 시작하고, 환영 이메일은 갑니다:</p>
<pre data-lang="bash"><code>WARN [OutboxRelay] Retrying user.signed-up 01a1f5e1-0d77-7110-8846-f7efc7ed9ad8 in 772ms (attempt 1 of 20 failed): OutboxPublishTimeoutError: Publish did not settle within 10000ms
ERROR [Scheduler] Error: DigestScheduler.enqueueDigests did not run: the lock store failed (RedisLockStore.acquire() for the lock "mail:daily-digest:owner" did not answer within 10000ms (storeTimeout))
$ docker start notes-redis
LOG [LogMailTransport] "Welcome to Notes" to grace@example.com</code></pre>
<h2 id="test-it">테스트</h2>
<p><a href="#/application/mail#testing">테스트</a>는 실제 PostgreSQL 서버에 대한 실제 애플리케이션을 실행, 풀을 통해, 두 같은 작업의 정말 경주 실행, 그리고 실제 Redis, 어디 BullMQ 작업 실행. <code>@nestjs/mail</code>의 <code>InMemoryMailTransport</code>은 모든 메일을 수신하고, 1을 발견하는 도움으로 <code>failNext()</code>는 다음을 보내 실패 (시험 참조)를 만듭니다. 작은 subclass는 다음 메일을 열 수 있습니다. 느린 메일 서버로.</p>
<p>테스트의 Redis 데이터베이스에서 애플리케이션을 강조하고 테스트 실행 중에 결코 갖지 않은 날짜에 digest의 일정을 이동, 테스트가 호출 이후 자체:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      // A Redis database of the tests' own: they empty it.
      REDIS_URL: process.env.TEST_REDIS_URL ?? 'redis://localhost:6379/15',
      // February 29th, 3 AM: the tests run the digest themselves.
      DIGEST_CRON: '0 3 29 2 *',
    },
  },
});</code></pre>
<p>테스트는 환영 이메일, 한 번에 3 번 실행 작업, retries 및 refusals, 두 개의 인스턴스에 digest, 및 종료를 확인합니다 :</p>
<pre data-lang='typescript title="test/emails.e2e-spec"'><code>import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getQueueToken } from '@nestjs/bullmq';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailSmtpError, MailTransport, type MailMessage } from '@nestjs/mail';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import type { Queue } from 'bullmq';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Redis } from 'ioredis';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { sentEmails, users } from '../src/database/schema.js';
import { DigestMail } from '../src/emails/digest.mail.js';
import { DigestScheduler } from '../src/emails/digest.scheduler.js';
import { EMAILS_QUEUE, EmailJobs, welcomeKey } from '../src/emails/email.jobs.js';
import { WelcomeMail } from '../src/emails/welcome.mail.js';

/** Keeps the mails, and can hold the next send open, as a slow mail server would. */
class Mailbox extends InMemoryMailTransport {
  private gate?: { started: () =&gt; void; released: Promise&lt;void&gt; };

  holdNext() {
    let started!: () =&gt; void;
    let release!: () =&gt; void;
    const sending = new Promise&lt;void&gt;((resolve) =&gt; (started = resolve));
    this.gate = { started, released: new Promise((resolve) =&gt; (release = resolve)) };
    return { sending, release };
  }

  override async send(message: MailMessage) {
    const gate = this.gate;
    this.gate = undefined;
    gate?.started();
    await gate?.released;
    return super.send(message);
  }
}

// A real PostgreSQL with a pool, so two runs of one job really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Emails (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  const mailbox = new Mailbox();
  let app: NestNodeApplication;
  let queue: Queue;

  /** An instance of the application, on a pool of its own. Several share the queue and the locks. */
  async function start() {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(drizzle({ client: new Pool({ connectionString: url }) }))
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    const instance = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await instance.init();
    return instance;
  }

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, refresh_tokens CASCADE\`);
    await db.execute(sql\`DROP SCHEMA IF EXISTS nest_outbox CASCADE\`); // the store creates it again
    // Jobs and locks left over from an earlier run would be processed at startup.
    const redis = new Redis(process.env.REDIS_URL!);
    await redis.flushdb();
    await redis.quit();
    app = await start();
    queue = app.get&lt;Queue&gt;(getQueueToken(EMAILS_QUEUE));
  });

  afterAll(() =&gt; db.$client.end());
  beforeEach(() =&gt; mailbox.clear());

  let clients = 0;

  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      remoteAddress: \`10.0.0.\${++clients}\`, // sign-up is rate-limited per IP address
    });
    expect(res.statusCode).toBe(201);
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  /** A user inserted directly, so no welcome job is queued for them. */
  async function createUser(email: string) {
    const [user] = await db.insert(users).values({ email, passwordHash: 'unused' }).returning();
    return user.id;
  }

  /** Waits for a job to finish, and returns it. */
  function finished(id: string) {
    return vi.waitUntil(
      async () =&gt; {
        const job = await queue.getJob(id);
        return job?.finishedOn ? job : undefined;
      },
      { timeout: 10_000 },
    );
  }

  it('sends a welcome email after sign-up, outside the request', async () =&gt; {
    await signUp('ada@example.com');

    const mail = await vi.waitUntil(() =&gt; mailbox.find({ to: 'ada@example.com', mail: WelcomeMail }));
    expect(mail.subject).toBe('Welcome to Notes');
  });

  it('sends one email, however many times its job runs at once', async () =&gt; {
    const userId = await createUser('bob@example.com');
    const { sending, release } = mailbox.holdNext(); // the first send takes a moment
    const options = { attempts: 3, backoff: { type: 'fixed', delay: 500 } };

    // Three copies of the job: a redelivery, or a job added again after the first was removed.
    const jobs = await Promise.all([1, 2, 3].map(() =&gt; queue.add('welcome', { userId }, options)));
    await sending;
    await sleep(200); // the other two copies run meanwhile
    release();
    const results = await Promise.all(jobs.map((job) =&gt; finished(job.id!)));

    expect(results.map((job) =&gt; job.returnvalue).sort()).toEqual(['already sent', 'already sent', 'sent']);
    expect(results.map((job) =&gt; job.attemptsMade).sort()).toEqual([1, 2, 2]); // the copies waited for the first
    expect(mailbox.filter({ to: 'bob@example.com' })).toHaveLength(1);
  });

  it('retries a send that failed', async () =&gt; {
    mailbox.failNext(new MailSmtpError('DATA', { code: 451, text: 'Try again later' }));
    const userId = await createUser('carol@example.com');

    await app.get(EmailJobs).welcome(userId);
    const job = await finished(welcomeKey(userId));

    expect(job.attemptsMade).toBe(2); // the second attempt, 2 seconds later, sent it
    mailbox.assertSent({ to: 'carol@example.com', mail: WelcomeMail });
  });

  it('fails a send that the mail server refuses, without retrying', async () =&gt; {
    mailbox.failNext(new MailSmtpError('RCPT TO', { code: 550, text: 'User unknown' }));
    const userId = await createUser('nobody@example.com');

    await app.get(EmailJobs).welcome(userId);
    const job = await finished(welcomeKey(userId));

    expect(await job.getState()).toBe('failed');
    expect(job.attemptsMade).toBe(1);
    const claims = await db.select().from(sentEmails).where(eq(sentEmails.userId, userId));
    expect(claims).toEqual([]); // released: sending it again later is possible
  });

  it('queues the digests on one instance, and escapes what users wrote', async () =&gt; {
    const dave = await signUp('dave@example.com');
    await app.inject({ method: 'POST', url: '/notes', headers: dave, payload: { title: 'Fix &lt;script&gt; tag' } });
    const other = await start();

    // Both instances' schedulers fire at the same moment.
    const runs = await Promise.all([app, other].map((instance) =&gt; instance.get(DigestScheduler).enqueueDigests()));
    await other.close();

    expect(runs.filter((run) =&gt; run !== undefined)).toEqual([1]); // the other instance skipped it
    const mail = await vi.waitUntil(() =&gt; mailbox.find({ to: 'dave@example.com', mail: DigestMail }));
    expect(mail.html).toContain('&lt;li&gt;Fix &amp;lt;script&amp;gt; tag&lt;/li&gt;');
  });

  it('finishes the email in flight before it shuts down', async () =&gt; {
    const { sending, release } = mailbox.holdNext();
    const userId = await createUser('erin@example.com');
    await app.get(EmailJobs).welcome(userId);
    await sending;

    let closed = false;
    const closing = app.close().then(() =&gt; (closed = true));
    await sleep(500);
    expect(closed).toBe(false); // waiting for the worker's job
    release();
    await closing;

    mailbox.assertSent({ to: 'erin@example.com' });
    const [claim] = await db.select().from(sentEmails).where(eq(sentEmails.userId, userId));
    expect(claim.sentAt).not.toBeNull();
  });
});</code></pre>
<ul>
<li><strong>직업 경주의 경찰.</strong> 첫 번째 사본의 전송은 열리고, 그래서 다른 두 실행 동안 비행 중: 그들은 주장을 발견, 첫 번째 시도 실패, 그들의 retries는 이메일이 전송. <code>attemptsMade</code>은 레이스가 일어났습니다.</li>
<li>재시험은 애플리케이션의 자신의 작업 옵션을 사용합니다. 451 응답은 일시적으로, 그래서 작업은 다시 2 초 백 오프 후 실행, 두 번째 시도는 이메일을 보냅니다.</li>
<li>두 개의 인스턴스, 하나의 다이제스트 실행. 두 개의 인스턴스의 스케줄러가 한 번에 화재, 그리고 단지 하나의 호출 실행; 다른 실행없이 해결.</li>
<li>Shutdown는 비행에서 일을 기다립니다, 그리고 이메일의 행은 <code>close()</code>가 해결하기 전에 전송됩니다.</li>
</ul>
<p>테스트 데이터베이스를 만들고, Redis 데이터베이스의 번호를 사용하여 테스트를 실행합니다. 두 테스트 파일은 동일한 데이터베이스를 사용하므로 다른 후 하나를 실행합니다.</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -c "CREATE DATABASE notes_test"
$ TEST_DATABASE_URL=postgres://postgres:notes@localhost:5432/notes_test TEST_REDIS_URL=redis://localhost:6379/1 npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  11 passed (11)</code></pre>
<p><code>sendOnce()</code>의 청구를 <code>SELECT</code>로 열과 <code>INSERT</code>의 경우, "하나의 이메일을 보내지만, 작업이 한 번에 실행됩니다" 실패 : 세 사본의 두는 이메일을 보내.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 이메일 및 특정 작업에 대한: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>실제 수송을 통해 전송.</strong> <code>MAIL_TRANSPORT=smtp</code> 및 <code>SMTP_URL</code>를 설정하거나 HTTP 프로바이더의 운송에 교환하십시오. <code>NODE_ENV=production</code>로, <code>LogMailTransport</code>가 메일을 전달하지 않는 스타트업에서 메일 모듈 warns. SPF, DKIM 및 DMARC를 구성하여 전송 도메인을 전송합니다. 메일 챕터의 체크리스트는 나머지를 다룹니다. <a href="#/application/mail#production-checklist">↗ mail chapter's checklist</a></li>
<li>Redis 지속과 <code>maxmemory-policy noeviction</code>을 제공합니다. 큐의 작업과 자물쇠가 거기에서 살고있다. evicted 작업은 결코 나가지 않는 이메일이며, evicted 자물쇠는 두 번째 인스턴스가 소화를 실행하도록합니다.</li>
<li><code>npx @nestjs/outbox migrate</code>, <code>npx drizzle-kit migrate</code> 옆에 배치에 아웃 박스의 마이그레이션을 적용하십시오. <code>NODE_ENV=production</code>로, 상점은 시작에 기인하지 않으며, 스키마가 뒤에있는 동안 시작을 거부합니다. <code>npx @nestjs/outbox status</code>는 CI에서 확인한다.</li>
<li>가장 긴 작업보다 더 우아한 기간을 유지, 그래서 배포 <code>SIGTERM</code>는 비행 마무리에 이메일을하자.</li>
<li><strong>실패한 설정과 죽은 문자를 볼 수 있습니다.</strong> 시도를 사용 한 작업은 BullMQ의 실패 설정에 일주일에, 그리고 메시지는 아웃 박스는 죽은 문자로 이동할 수 없었다. 모두에 경고.</li>
<li><strong>성장하는 것.</strong> <code>sent_emails</code>은 이메일당 행을 얻습니다. 아웃 박스의 inbox는 메시지 당 행을 얻습니다. 예약된 작업에서 오래된 행을 삭제하고, 더 많은 것을 redelivery 창 유지하십시오. 메모가 성장하면, digest의 쿼리에 대한 <code>notes.updated_at</code>를 색인합니다.</li>
<li><strong>프로바이더의 비율을 보내면 됩니다.</strong> BullMQ의 노동자는 비율 한계를 가지고 갈 수 있습니다 (불MQ 문서에서 제한 비율을 보십시오); <code>concurrency</code> 혼자 경계 평행한은, 초당 보내지 않습니다. <a href="https://docs.bullmq.io/guide/rate-limiting">↗ 요청 빈도 제한</a></li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code>는 API 및 작업자 프로세스의 환경에서 : <code>start:prod</code> 및 <code>start:worker</code>는 <code>.env</code>를로드하지 않습니다. <a href="#/observability/dashboard">NestJS Observe</a>는 이메일 작업을 기록하고 digest's cron은 작업으로 실행되며 대기 시간, 시도 번호 및 실패 이유와 기간에 따라, 작업 침묵 규칙 경고를 digest와 같은 이름을 붙일 때, 허용보다 더 이상보고되지 않습니다. <code>ObserveModule</code>는 <code>BullModule</code> 이전에 <code>imports</code>에 제공되므로 배포 <code>SIGTERM</code>에서 여전히 실행되는 작업은 너무 ( <a href="#/observability/sdk#shutdown">Shutdown</a> 참조)보고됩니다.</li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>이메일 주소와 암호 재설정, 메일이 튜토리얼 설정: <a href="#/security/authentication#verify-email-addresses">인증</a>.</li>
<li>각 사용자의 언어로 이메일을 번역: 고객의 언어로 전송. <a href="#/application/mail#send-it-in-the-customers-language">↗ Send it in the customer's language</a></li>
<li>Redis 대신 PostgreSQL에서 작업을 실행하십시오.: <a href="#/application/queues#pluggable-backends-postgresql">Pluggable backends</a>.</li>
<li>아웃 박스 보증을 알고, 그 릴레이 공유가 인스턴스 사이의 작동 방식 : 아웃 박스. <a href="#/reliability/outbox#delivery-guarantees">↗ Outbox</a></li>
<li>을 유지 긴 예정된 작업에서 overlapping 자체,그리고 담 그 쓰기: <a href="#/reliability/locks#dont-let-a-long-run-overlap-itself">분산 잠금</a>.</li>
</ul>
`,
  en: `<p>Send emails and run background jobs in Node.js with NestJS and BullMQ: retries, emails that never go out twice, scheduled jobs, and clean shutdown.</p>
<p>It adds email to the notes API of the JWT tutorial: a welcome email after sign-up, and an evening digest of the notes each user changed that day, sent from a BullMQ queue so that no request waits for a mail server. Sending an email is one call. Sending it from the background, reliably, is where the work is: the job must not be lost between the database and the queue, a job that runs twice must not send twice, a scheduled job must run once however many instances the API has, and a deploy must not cut a send in half.</p>
<p>By the end, the API will:</p>
<ul>
<li>Send mail with <a href="#/application/mail"><code>@nestjs/mail</code></a>: mail classes that render escaped HTML, written to the console in development and sent over SMTP in production.</li>
<li>Send every email from a <a href="#/application/queues">BullMQ</a> queue, with retries and exponential backoff, and finished jobs removed on a schedule you set.</li>
<li>Hand the welcome email from the sign-up transaction to the queue with the <a href="#/reliability/outbox">transactional outbox</a>, so a crash or a Redis outage can't lose it, and sign-up doesn't fail when Redis is down.</li>
<li>Send each email once, even when its job runs twice at the same moment.</li>
<li>Queue the evening digest with <a href="#/application/task-scheduling"><code>@nestjs/schedule</code></a>, on one instance of the application, with <a href="#/reliability/locks"><code>@nestjs/locks</code></a>.</li>
<li>Finish the email in flight when a deploy stops the process, and run the workers in a process of their own when you need to.</li>
<li>Prove all of it in tests against PostgreSQL and Redis.</li>
</ul>
<p>It starts from the API of <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a>, which signs users in and keeps their notes in PostgreSQL through Drizzle. This tutorial doesn't explain those parts again. It adds no endpoints; these are the emails, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Email</th>
<th>Sent when</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td>Welcome</td>
<td><code>POST /auth/sign-up</code> commits</td>
<td><a href="#/tutorials/background-jobs#hand-the-welcome-email-to-the-queue">Hand the welcome email to the queue</a></td>
</tr>
<tr>
<td>Digest</td>
<td>Every evening at 18:00 UTC, to each user who changed notes that day</td>
<td><a href="#/tutorials/background-jobs#send-the-digest-from-one-instance">Send the digest from one instance</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-background-jobs">nestjs/example-background-jobs</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install the JWT tutorial's packages, plus the five this tutorial adds: the mailer, BullMQ with its Nest module and its Redis client, the outbox, the scheduler and the locks:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-api --minimal
$ cd notes-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save @nestjs/mail @nestjs/bullmq bullmq ioredis @nestjs/outbox @nestjs/schedule @nestjs/locks
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#test-it">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/main.ts</code> and <code>drizzle.config.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code>, <code>src/notes/</code> and <code>src/health/</code>, and <code>src/database/schema.ts</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out the JWT tutorial's <code>drizzle/</code> folder, since the next steps change the schema and generate one migration for all of it, and <code>test/notes.e2e-spec.ts</code>, which runs the application on PGlite: from now on the application also needs Redis, and the tests at the end of this tutorial run it against both servers. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>BullMQ keeps its jobs in <a href="https://redis.io">Redis</a>. Run one next to the JWT tutorial's PostgreSQL container:</p>
<pre data-lang="bash"><code>$ docker run -d --name notes-redis -p 6379:6379 redis:7</code></pre>
<p>Add its URL to <code>.env</code>, next to <code>DATABASE_URL</code> and <code>JWT_SECRET</code>:</p>
<pre data-lang="bash"><code>REDIS_URL=redis://localhost:6379</code></pre>
<p>The configuration schema gains the Redis URL and the mail settings. A missing <code>SMTP_URL</code> stops the application at startup when it's needed, instead of failing the first email:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z
  .object({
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
    // The queue's jobs and the locks. A database number in the path: redis://host:6379/1
    REDIS_URL: z.url(),
    // \`log\` writes each mail to the console instead of sending it.
    MAIL_TRANSPORT: z.enum(['log', 'smtp']).default('log'),
    SMTP_URL: z.url().optional(),
    MAIL_FROM: z.string().default('Notes &lt;notes@example.com&gt;'),
  })
  .refine((env) =&gt; env.MAIL_TRANSPORT !== 'smtp' || env.SMTP_URL, {
    message: 'SMTP_URL is required when MAIL_TRANSPORT is "smtp"',
    path: ['SMTP_URL'],
  });

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>One table joins the schema, after <code>notes</code>. Each row is an email the workers send, keyed by what makes it unique, and the next sections explain its columns:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>// ...

// One row per email the workers send, keyed by what makes it unique:
// \`welcome-&lt;user id&gt;\`, or \`digest-&lt;user id&gt;-&lt;day&gt;\`.
export const sentEmails = pgTable('sent_emails', {
  key: text('key').primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() =&gt; users.id, { onDelete: 'cascade' }),
  // When a worker took the email on; another one may take it over 5 minutes later.
  claimedAt: at('claimed_at').notNull().defaultNow(),
  // Null until the mail server accepted it.
  sentAt: at('sent_at'),
});</code></pre>
<p>Generate the migration and apply it, as in the JWT tutorial:</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=notes
$ npx drizzle-kit migrate</code></pre>
<p>The root module registers everything this tutorial adds. Each part is explained in the section that uses it:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { BullModule } from '@nestjs/bullmq';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { LocksModule } from '@nestjs/locks';
import { MailModule } from '@nestjs/mail';
import { createObserveModule } from '@nestjs/observe';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { EmailsModule } from './emails/emails.module.js';
import { mailTransport } from './emails/mail-transport.js';
import { HealthModule } from './health/health.module.js';
import { NotesModule } from './notes/notes.module.js';
import { RedisLockStore } from './redis/redis-lock.store.js';
import { RedisModule } from './redis/redis.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'notes-api',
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
          issuer: 'notes-api',
          audience: 'notes-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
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
    MailModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        transport: mailTransport(config.get('MAIL_TRANSPORT', { infer: true }), config.get('SMTP_URL', { infer: true })),
        from: config.get('MAIL_FROM', { infer: true }),
      }),
    }),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        connection: { url: config.get('REDIS_URL', { infer: true }) },
      }),
    }),
    OutboxModule.forRoot(),
    ScheduleModule.forRoot(),
    LocksModule.forRoot(),
    RedisModule,
    UsersModule,
    AuthModule,
    NotesModule,
    EmailsModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    {
      // The outbox's messages, in the application's database, in a schema of their own (nest_outbox).
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: NodePgDatabase, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    // The locks of @OnOneInstance(), in Redis.
    RedisLockStore,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>MailModule</code> sends the mail (<a href="#/tutorials/background-jobs#write-the-emails">Write the emails</a>).</li>
<li><code>BullModule.forRootAsync()</code> connects BullMQ to Redis, from <code>REDIS_URL</code>. A database number in the URL's path, such as <code>redis://localhost:6379/1</code>, keeps the jobs apart from anything else on the server.</li>
<li><code>OutboxModule</code> and <code>PostgresOutboxStore</code> take the welcome email from the sign-up transaction to the queue (<a href="#/tutorials/background-jobs#hand-the-welcome-email-to-the-queue">Hand the welcome email to the queue</a>).</li>
<li><code>ScheduleModule</code>, <code>LocksModule</code>, <code>RedisModule</code> and <code>RedisLockStore</code> run the digest on one instance (<a href="#/tutorials/background-jobs#send-the-digest-from-one-instance">Send the digest from one instance</a>).</li>
</ul>
<h2 id="write-the-emails">Write the emails</h2>
<p><code>MailModule</code> takes a <strong>transport</strong>, which is how mail leaves the application, and a default sender. Pick the transport from the environment, so the same build runs everywhere:</p>
<pre data-lang='typescript title="src/emails/mail-transport.ts"'><code>import { LogMailTransport, SmtpTransport, type MailTransport } from '@nestjs/mail';

/** \`log\` in development: every mail goes to the console. \`smtp\` in production. */
export function mailTransport(kind: 'log' | 'smtp', smtpUrl?: string): MailTransport {
  return kind === 'smtp'
    ? new SmtpTransport({ url: smtpUrl!, pool: true }) // smtp://user:password@smtp.example.com:587
    : new LogMailTransport();
}</code></pre>
<p><code>LogMailTransport</code> writes each mail to the console, the recipients and the subject at <code>log</code> level and the text at <code>debug</code>, and sends nothing, which is what you want while you develop. <code>SmtpTransport</code> speaks SMTP itself, requires STARTTLS on port 587, and with <code>pool: true</code> reuses its connections. <a href="#/application/mail#send-in-production">Send in production</a> covers its options and the HTTP providers' transports (Resend, Postmark, SendGrid, SES), any of which takes its place here.</p>
<p>An email is a <strong>mail class</strong>: a provider whose <code>render()</code> turns typed data into a subject and a body. The welcome email gets the user:</p>
<pre data-lang='typescript title="src/emails/welcome.mail"'><code>import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';
import type { User } from '../users/user.js';

@Injectable()
export class WelcomeMail implements Mailable&lt;User&gt; {
  render(user: User) {
    return {
      subject: 'Welcome to Notes',
      // \`html\` escapes every value it inserts.
      html: html\`
        &lt;p&gt;Hi \${user.email},&lt;/p&gt;
        &lt;p&gt;your account is ready. On the days you change notes, we'll send you a digest of them in the evening.&lt;/p&gt;
      \`,
    };
  }
}</code></pre>
<p>The digest gets the day and the titles of the notes changed that day:</p>
<pre data-lang='typescript title="src/emails/digest.mail"'><code>import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';

export interface Digest {
  /** The UTC day, as YYYY-MM-DD. */
  day: string;
  titles: string[];
}

@Injectable()
export class DigestMail implements Mailable&lt;Digest&gt; {
  render({ day, titles }: Digest) {
    return {
      subject: \`Your notes on \${day}\`,
      // Titles are user input: \`html\` escapes them, so a title can't inject markup.
      html: html\`
        &lt;p&gt;You changed \${titles.length} \${titles.length === 1 ? 'note' : 'notes'} today:&lt;/p&gt;
        &lt;ul&gt;
          \${titles.map((title) =&gt; html\`&lt;li&gt;\${title}&lt;/li&gt;\`)}
        &lt;/ul&gt;
      \`,
    };
  }
}</code></pre>
<p>The <code>html</code> tagged template escapes every value it inserts, so a note titled <code>&lt;script&gt;</code> reaches the mail as <code>&amp;lt;script&amp;gt;</code>, and arrays of nested <code>html</code> templates, like the list items, are inserted as they are. The mailer derives the plain-text part from the HTML. Longer mails can live in template files instead, rendered by <code>FileTemplateEngine</code> in a layout every mail shares: see <a href="#/application/mail#write-the-order-confirmation-mail">Write the order confirmation mail</a>.</p>
<h2 id="queue-the-emails">Queue the emails</h2>
<p>A mail server takes hundreds of milliseconds to accept a message, sometimes seconds, and sometimes it's down. None of that belongs in a request. The API adds a <strong>job</strong> to a queue instead, and a <strong>worker</strong> sends the email in the background, retrying when the server fails.</p>
<p>The producer is a small provider. Each job carries ids, not the email address, so the worker reads the user when it runs, and always sends to the current address:</p>
<pre data-lang='typescript title="src/emails/email.jobs"'><code>import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import type { JobsOptions, Queue } from 'bullmq';

export const EMAILS_QUEUE = 'emails';

// What each kind of job carries: ids, not the user's email address, which may change before the job runs.
export interface WelcomeJob {
  userId: string;
}
export interface DigestJob {
  userId: string;
  /** The UTC day, as YYYY-MM-DD. */
  day: string;
}

/** What makes an email unique: its job id, its row in \`sent_emails\`, and its idempotency key. */
export const welcomeKey = (userId: string) =&gt; \`welcome-\${userId}\`;
export const digestKey = (userId: string, day: string) =&gt; \`digest-\${userId}-\${day}\`;

const jobOptions = {
  // 10 attempts, 2 s apart and doubling: the last one runs about 17 minutes after the first.
  attempts: 10,
  backoff: { type: 'exponential', delay: 2_000 },
  // Finished jobs stay for inspection, for a day if they completed and a week if they failed.
  // Without these, Redis keeps every job forever.
  removeOnComplete: { age: 24 * 3600, count: 10_000 },
  removeOnFail: { age: 7 * 24 * 3600 },
} satisfies JobsOptions;

@Injectable()
export class EmailJobs {
  constructor(@InjectQueue(EMAILS_QUEUE) private readonly queue: Queue) {}

  async welcome(userId: string): Promise&lt;void&gt; {
    const data: WelcomeJob = { userId };
    // A job whose id exists already isn't added again.
    await this.queue.add('welcome', data, { ...jobOptions, jobId: welcomeKey(userId) });
  }

  async digests(day: string, userIds: string[]): Promise&lt;void&gt; {
    await this.queue.addBulk(
      userIds.map((userId) =&gt; ({
        name: 'digest',
        data: { userId, day } satisfies DigestJob,
        opts: { ...jobOptions, jobId: digestKey(userId, day) },
      })),
    );
  }
}</code></pre>
<ul>
<li><strong><code>attempts</code> and <code>backoff</code>.</strong> A job fails when the worker throws, and BullMQ runs it again after the backoff: 2 seconds, then 4, 8 and so on, ten attempts over about 17 minutes. Size it to the outages you expect from your mail provider. After the last attempt the job moves to the failed set.</li>
<li><strong><code>removeOnComplete</code> and <code>removeOnFail</code>.</strong> By default BullMQ keeps every finished job in Redis, forever. Here completed jobs go after a day (or past the 10,000 most recent), and failed ones after a week, long enough to look at them. Ages are in seconds.</li>
<li><strong><code>jobId</code>.</strong> Every email has a key, such as <code>welcome-&lt;user id&gt;</code>. Used as the job's id, it makes adding the same email twice a no-op while the first job is still in Redis. Once <code>removeOnComplete</code> removed it, the same id can be added again, so the job id alone doesn't make an email unique: the <code>sent_emails</code> table does, in <a href="#/tutorials/background-jobs#send-each-email-once">Send each email once</a>. BullMQ refuses integer ids, and most ids with a <code>:</code> in them, hence the dashes.</li>
</ul>
<p>The options are passed on every <code>add()</code>, rather than as the queue's defaults, so they sit next to the jobs they apply to. <a href="#/application/queues#job-options">Job options</a> lists the others, such as <code>delay</code> and <code>priority</code>.</p>
<p>The feature module registers the queue, and the providers of the next sections:</p>
<pre data-lang='typescript title="src/emails/emails.module"'><code>import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { UsersModule } from '../users/users.module.js';
import { DigestMail } from './digest.mail.js';
import { DigestRepository } from './digest.repository.js';
import { DigestScheduler } from './digest.scheduler.js';
import { EMAILS_QUEUE, EmailJobs } from './email.jobs.js';
import { EmailProcessor } from './email.processor.js';
import { SentEmailsRepository } from './sent-emails.repository.js';
import { WelcomeMail } from './welcome.mail.js';
import { WelcomeMailHandler } from './welcome-mail.handler.js';

@Module({
  imports: [BullModule.registerQueue({ name: EMAILS_QUEUE }), UsersModule],
  providers: [
    EmailJobs,
    // With MAIL_WORKER=off, this process adds jobs and leaves running them to others.
    ...(process.env.MAIL_WORKER === 'off' ? [] : [EmailProcessor]),
    WelcomeMail,
    DigestMail,
    DigestRepository,
    SentEmailsRepository,
    DigestScheduler,
    WelcomeMailHandler,
  ],
  exports: [EmailJobs],
})
export class EmailsModule {}</code></pre>
<h2 id="hand-the-welcome-email-to-the-queue">Hand the welcome email to the queue</h2>
<p>Sign-up inserts the user. Where should it add the welcome job?</p>
<ul>
<li><strong>Inside the database transaction, before it commits:</strong> Redis isn't part of the transaction. The worker can pick the job up before the commit, and find no user. Or the transaction rolls back after the job was added, and someone gets a welcome email for an account that doesn't exist.</li>
<li><strong>After the commit:</strong> the job always finds the user. But the two writes still go to two systems with nothing tying them together. A crash or a deploy between the commit and <code>queue.add()</code> loses the email, and while Redis is down, sign-up fails with a 500 for an account that was created, and the user may try again.</li>
</ul>
<p>For a welcome email, the second option with the error caught and logged may be enough. When the job must not be lost, use the <a href="#/reliability/outbox">transactional outbox</a>. <code>outbox.add()</code> writes a message to a table of the same database, <strong>in the same transaction</strong> as the user, so both commit or neither does. A relay then hands committed messages to a handler, and retries it with backoff until it succeeds:</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import type { NodePgDatabase, NodePgTransaction } from 'drizzle-orm/node-postgres';
import type { UserSignedUp } from '../emails/welcome-mail.handler.js';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly outbox: Outbox&lt;NodePgTransaction&lt;{}&gt;&gt;,
  ) {}

  async register(email: string, password: string): Promise&lt;User&gt; {
    const passwordHash = await this.passwordHasher.hash(password);
    const user = await this.db.transaction(async (tx) =&gt; {
      const user = await this.usersRepository.create(email, passwordHash, tx);
      if (!user) {
        throw new ConflictException('Email already registered');
      }
      // Same transaction: the message commits with the user, or neither does.
      await this.outbox.add&lt;UserSignedUp&gt;(tx, { topic: 'user.signed-up', payload: { userId: user.id } });
      return user;
    });
    this.outbox.notify(); // hand it to the queue now, not at the next poll
    return user;
  }

  /** The user, or \`null\` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise&lt;User | null&gt; {
    const found = await this.usersRepository.findCredentials(email);
    // With no account, verify() checks a dummy hash, so the response
    // time doesn't reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found) {
      return null;
    }
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
    }
    return found.user;
  }
}</code></pre>
<p><code>UsersRepository.create()</code> takes the transaction, so the insert runs in it:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>// ...
  /** The new user, or \`null\` when the email is taken. Pass a transaction as \`db\` to insert in it. */
  async create(email: string, passwordHash: string, db: Pick&lt;NodePgDatabase, 'insert'&gt; = this.db): Promise&lt;User | null&gt; {
    // One statement: two sign-ups with the same email can't both succeed.
    const [user] = await db
      .insert(users)
      .values({ email: normalize(email), passwordHash })
      .onConflictDoNothing({ target: users.email })
      .returning(columns);
    return user ?? null;
  }</code></pre>
<p>The handler runs after the commit, and adds the job:</p>
<pre data-lang='typescript title="src/emails/welcome-mail.handler"'><code>import { Injectable } from '@nestjs/common';
import { OnOutboxMessage } from '@nestjs/outbox';
import { EmailJobs } from './email.jobs.js';

export interface UserSignedUp {
  userId: string;
}

@Injectable()
export class WelcomeMailHandler {
  constructor(private readonly emailJobs: EmailJobs) {}

  // Runs once the sign-up committed. If Redis is down, the outbox retries with backoff.
  @OnOutboxMessage('user.signed-up', { consumer: 'welcome-mail' })
  async queueWelcome({ userId }: UserSignedUp) {
    await this.emailJobs.welcome(userId);
  }
}</code></pre>
<ul>
<li><strong>Nothing to create.</strong> <code>PostgresOutboxStore</code>, registered in the root module, keeps its messages in a schema of its own, <code>nest_outbox</code>, which it creates and migrates at startup outside production. In production, apply its migrations as a release step with <code>npx @nestjs/outbox migrate</code>, next to <code>npx drizzle-kit migrate</code> (see <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a>).</li>
<li><strong>Pass the transaction, never the database.</strong> <code>outbox.add()</code> refuses the database itself, whose writes would commit on their own.</li>
<li><strong><code>notify()</code></strong> wakes the relay right after the commit. Without it, the message goes out at the next poll, a second later.</li>
<li><strong>Redis down is a delay, not an error.</strong> While <code>queue.add()</code> fails or hangs, the relay counts each attempt as failed and retries it with backoff, 20 times by default over 30 to 60 minutes. Sign-up has already answered 201. A message that never succeeds moves to the outbox's dead letters (see <a href="#/reliability/outbox#retries-and-the-dead-letter-queue">Retries and the dead-letter queue</a>).</li>
<li><strong>Twice is harmless.</strong> The relay delivers at least once, and the handler's inbox (<code>consumer</code>) skips most repeats. One that slips through adds a job whose id already exists, and BullMQ ignores it.</li>
</ul>
<h2 id="send-each-email-once">Send each email once</h2>
<p>A job can run more than once. BullMQ retries a job that failed, even when its email had already gone out before the failure, and runs a job again when its worker stopped renewing its lock, after a crash or a long event-loop stall. The producer can add the same email twice too: the outbox delivers at least once, and the digest could be queued again after its job was removed. Each of these must not reach the user as a second email.</p>
<p>The <code>sent_emails</code> table records each email by its key. Before a worker sends, it <strong>claims</strong> the email with one conditional statement, and records it as sent once the mail server accepted it:</p>
<pre data-lang='typescript title="src/emails/sent-emails.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, isNull, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { sentEmails } from '../database/schema.js';

export class EmailInProgressError extends Error {}

@Injectable()
export class SentEmailsRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /**
   * Runs \`send\` unless the email with this key was sent already. Of two workers that run the
   * same email at once, one sends it; the other throws EmailInProgressError, and its retry
   * finds it sent.
   */
  async sendOnce(key: string, userId: string, send: () =&gt; Promise&lt;unknown&gt;): Promise&lt;'sent' | 'already sent'&gt; {
    if (!(await this.claim(key, userId))) {
      const [row] = await this.db.select({ sentAt: sentEmails.sentAt }).from(sentEmails).where(eq(sentEmails.key, key));
      if (row?.sentAt) {
        return 'already sent';
      }
      throw new EmailInProgressError(\`Email \${key} is being sent by another worker\`);
    }
    try {
      await send();
    } catch (error) {
      // Give the claim back, so the job's retry can take it again.
      await this.db.delete(sentEmails).where(and(eq(sentEmails.key, key), isNull(sentEmails.sentAt)));
      throw error;
    }
    await this.db.update(sentEmails).set({ sentAt: sql\`now()\` }).where(eq(sentEmails.key, key));
    return 'sent';
  }

  /** One statement: inserts the claim, or takes over one that a crashed worker left behind. */
  private async claim(key: string, userId: string): Promise&lt;boolean&gt; {
    const claimed = await this.db
      .insert(sentEmails)
      .values({ key, userId })
      .onConflictDoUpdate({
        target: sentEmails.key,
        set: { claimedAt: sql\`now()\` },
        setWhere: sql\`\${sentEmails.sentAt} is null and \${sentEmails.claimedAt} &lt; now() - interval '5 minutes'\`,
      })
      .returning({ key: sentEmails.key });
    return claimed.length === 1;
  }
}</code></pre>
<ul>
<li><strong>The claim is one statement.</strong> <code>INSERT ... ON CONFLICT DO UPDATE ... WHERE</code> inserts the row, or takes over a claim that nobody finished within 5 minutes. Of two workers racing for the same email, PostgreSQL lets one of them insert the row; the other's statement waits for that insert to commit, then changes nothing. A <code>SELECT</code> to check for the row followed by an <code>INSERT</code> would let both through: the test at the end of this tutorial shows it.</li>
<li><strong>The loser doesn't send.</strong> If the email is marked sent, its job completes as <code>already sent</code>. If it's still being sent, the job throws, and BullMQ's retry, a few seconds later, finds it sent.</li>
<li><strong>A failed send gives the claim back.</strong> The job's next attempt claims it again. Without that, a mail server that refused the first attempt would leave a claim that blocks every retry for 5 minutes.</li>
<li><strong>No transaction is held open during the send.</strong> The claim commits on its own, so the send holds no database connection and no row lock for as long as the mail server takes.</li>
<li><strong>A window remains.</strong> A worker that crashes after the mail server accepted the email, before the <code>UPDATE</code>, leaves a claim without <code>sent_at</code>. Five minutes later a retry sends it again, with the same <code>idempotencyKey</code> (below), so the duplicate carries the same <code>Message-ID</code>, which Gmail and other receivers use to drop it. Over Resend, the key is an idempotency key the provider enforces. That's as close to exactly once as email gets.</li>
</ul>
<p>The worker is a <strong>processor</strong>: a provider that extends <code>WorkerHost</code>, whose <code>process()</code> BullMQ calls for each job (see <a href="#/application/queues#consumers">Consumers</a>):</p>
<pre data-lang='typescript title="src/emails/email.processor"'><code>import { Processor, WorkerHost } from '@nestjs/bullmq';
import { MailError, Mailer } from '@nestjs/mail';
import { UnrecoverableError, type Job } from 'bullmq';
import { UsersRepository } from '../users/users.repository.js';
import { DigestMail } from './digest.mail.js';
import { DigestRepository } from './digest.repository.js';
import { digestKey, EMAILS_QUEUE, welcomeKey, type DigestJob, type WelcomeJob } from './email.jobs.js';
import { SentEmailsRepository } from './sent-emails.repository.js';
import { WelcomeMail } from './welcome.mail.js';

const sendOptions = (key: string) =&gt; ({
  // BullMQ retries the job: one attempt per run.
  retry: false as const,
  // A resend of the same email keeps its Message-ID.
  idempotencyKey: key,
  // Well under the 5-minute claim, so no send outlives it.
  signal: AbortSignal.timeout(60_000),
});

// Up to 5 jobs at once, in each process that runs the worker.
@Processor(EMAILS_QUEUE, { concurrency: 5 })
export class EmailProcessor extends WorkerHost {
  constructor(
    private readonly mailer: Mailer,
    private readonly usersRepository: UsersRepository,
    private readonly digestRepository: DigestRepository,
    private readonly sentEmails: SentEmailsRepository,
  ) {
    super();
  }

  async process(job: Job): Promise&lt;string&gt; {
    try {
      switch (job.name) {
        case 'welcome':
          return await this.welcome(job.data);
        case 'digest':
          return await this.digest(job.data);
        default:
          throw new UnrecoverableError(\`Unknown job \${job.name}\`);
      }
    } catch (error) {
      // A refused address won't be accepted on the next attempt: fail the job now.
      if (error instanceof MailError &amp;&amp; error.permanent) {
        throw new UnrecoverableError(error.message);
      }
      throw error;
    }
  }

  private async welcome({ userId }: WelcomeJob) {
    const user = await this.usersRepository.findById(userId);
    if (!user) {
      return 'user deleted';
    }
    const key = welcomeKey(userId);
    return this.sentEmails.sendOnce(key, userId, () =&gt;
      this.mailer.send(WelcomeMail, { to: user.email, data: user, ...sendOptions(key) }),
    );
  }

  private async digest({ userId, day }: DigestJob) {
    const user = await this.usersRepository.findById(userId);
    const titles = await this.digestRepository.titlesOn(userId, day);
    if (!user || titles.length === 0) {
      return 'nothing to send';
    }
    const key = digestKey(userId, day);
    return this.sentEmails.sendOnce(key, userId, () =&gt;
      this.mailer.send(DigestMail, { to: user.email, data: { day, titles }, ...sendOptions(key) }),
    );
  }
}</code></pre>
<ul>
<li><strong><code>retry: false</code>.</strong> The mailer retries transient failures three times by default. BullMQ retries the job already, over minutes instead of seconds; retries at both layers would multiply.</li>
<li><strong><code>idempotencyKey</code></strong> is the email's key. The mailer derives the <code>Message-ID</code> header from it, so a resend of the same email carries the same one.</li>
<li><strong><code>signal</code></strong> aborts a send after a minute, and the job's retry tries again. The claim lasts 5 minutes, so it must outlive the longest send: an SMTP exchange can otherwise take up to 5 minutes for the message data alone, and a second worker would take the claim over while the first one is still sending.</li>
<li><strong><code>UnrecoverableError</code></strong> is BullMQ's: a job that throws it fails at once, without its remaining attempts. A mail error whose <code>permanent</code> flag is set, such as a 5xx SMTP reply (<code>550 User unknown</code>), won't succeed on the next attempt either. Every other error, a 4xx reply, a timeout or a dropped connection, is retried with the backoff.</li>
<li><strong><code>concurrency: 5</code></strong> lets one process send five emails at a time. Each process that runs the worker adds five more.</li>
<li><strong>The user is read when the job runs.</strong> A user deleted in the meantime gets nothing, and one who changed their address gets the email at the new one.</li>
</ul>
<h2 id="send-the-digest-from-one-instance">Send the digest from one instance</h2>
<p>Every evening at 18:00 UTC, each user who changed notes that day gets a digest of them. Two queries, one for who gets a digest and one for its content:</p>
<pre data-lang='typescript title="src/emails/digest.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, gte, lt } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { notes } from '../database/schema.js';

/** The UTC day of \`date\`, as YYYY-MM-DD. */
export const utcDay = (date: Date) =&gt; date.toISOString().slice(0, 10);

@Injectable()
export class DigestRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** The users who changed a note on \`day\`. */
  async authorsOn(day: string): Promise&lt;string[]&gt; {
    const rows = await this.db.selectDistinct({ ownerId: notes.ownerId }).from(notes).where(changedOn(day));
    return rows.map((row) =&gt; row.ownerId);
  }

  /** The titles of the notes a user changed on \`day\`, oldest first. */
  async titlesOn(userId: string, day: string): Promise&lt;string[]&gt; {
    const rows = await this.db
      .select({ title: notes.title })
      .from(notes)
      .where(and(eq(notes.ownerId, userId), changedOn(day)))
      .orderBy(asc(notes.updatedAt))
      .limit(50);
    return rows.map((row) =&gt; row.title);
  }
}

function changedOn(day: string) {
  const start = new Date(\`\${day}T00:00:00Z\`);
  const end = new Date(start.getTime() + 24 * 3600 * 1000);
  return and(gte(notes.updatedAt, start), lt(notes.updatedAt, end));
}</code></pre>
<p>A scheduled job queues one email job per user. Queuing is fast, and each digest then has its own retries: a mail server that refuses one address delays nobody else's digest:</p>
<pre data-lang='typescript title="src/emails/digest.scheduler"'><code>import { Injectable, Logger } from '@nestjs/common';
import { OnOneInstance } from '@nestjs/locks';
import { Cron } from '@nestjs/schedule';
import { DigestRepository, utcDay } from './digest.repository.js';
import { EmailJobs } from './email.jobs.js';

@Injectable()
export class DigestScheduler {
  private readonly logger = new Logger(DigestScheduler.name);

  constructor(
    private readonly digestRepository: DigestRepository,
    private readonly emailJobs: EmailJobs,
  ) {}

  // Every evening at 18:00 UTC, on one instance of the application.
  @Cron(process.env.DIGEST_CRON ?? '0 18 * * *', { name: 'daily-digest', timeZone: 'UTC' })
  @OnOneInstance({ key: 'mail:daily-digest' })
  async enqueueDigests(): Promise&lt;number&gt; {
    const day = utcDay(new Date());
    const userIds = await this.digestRepository.authorsOn(day);
    // One job per user: a slow or failing send delays nobody else's digest.
    await this.emailJobs.digests(day, userIds);
    this.logger.log(\`Digests of \${day}: \${userIds.length} queued\`);
    return userIds.length;
  }
}</code></pre>
<p><code>@nestjs/schedule</code> runs the method on every instance of the application. With three instances, three of them would query the notes and queue the same jobs. The job ids would make the extra jobs no-ops, but the work would still run three times, and a job that does something without a natural key, such as calling another service, would do it three times. <code>@OnOneInstance()</code> runs the method on one instance: the first one whose scheduler fires takes a lease on the job, renews it while it's up, and runs every tick, and the others skip theirs. If the owner dies, another instance takes over at its first tick after the lease expired, 30 seconds later. <a href="#/reliability/locks#run-each-job-on-one-instance">Run each job on one instance</a> explains the lease, and why ticks aren't caught up.</p>
<p>The cron expression comes from <code>process.env.DIGEST_CRON</code>, read when the file is loaded, which is before <code>ConfigModule</code> reads <code>.env</code>. Set it in the process's environment, as the <a href="#/tutorials/background-jobs#try-it">Try it</a> section does, to see a digest without waiting for the evening.</p>
<p>The instances agree on who holds the lease through a <strong>lock store</strong> they share. <code>@nestjs/locks</code> defines the contract, <code>LockStore</code>, and keeps the locks in memory until you register one, which only excludes callers in the same process: with <code>NODE_ENV</code> set to <code>production</code>, it refuses to start that way. The API has Redis already, so the store is the one from <a href="#/reliability/locks#the-store-on-redis">The store on Redis</a>, on its own ioredis client:</p>
<pre data-lang='typescript title="src/redis/redis.module"'><code>import { Global, Inject, Module, type OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';
import type { Env } from '../config.js';

export const REDIS = Symbol('REDIS');

@Global()
@Module({
  providers: [
    {
      provide: REDIS,
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; new Redis(config.get('REDIS_URL', { infer: true })),
    },
  ],
  exports: [REDIS],
})
export class RedisModule implements OnApplicationShutdown {
  constructor(@Inject(REDIS) private readonly redis: Redis) {}

  // After onModuleDestroy(), where running jobs finish and hand their locks back.
  async onApplicationShutdown() {
    await this.redis.quit();
  }
}</code></pre>
<p>The lock store implements <code>LockStore</code> on that client:</p>
<pre data-lang='typescript title="src/redis/redis-lock.store"'><code>import { Inject, Injectable } from '@nestjs/common';
import { LocksStorage, type LockAcquireResult, type LockStore } from '@nestjs/locks';
import type { Redis } from 'ioredis';
import { REDIS } from './redis.module.js';

// Takes the lock if nobody holds it, expiring on Redis's clock, and draws a fencing token
// from a counter that never goes back. Returns the token, or 0.
const ACQUIRE = \`
if redis.call('SET', KEYS[1], ARGV[1], 'NX', 'PX', ARGV[2]) then
  return redis.call('INCR', KEYS[2])
end
return 0
\`;

// Renews the lock, if it is still ours.
const RENEW = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('PEXPIRE', KEYS[1], ARGV[2])
end
return 0
\`;

// Deletes the lock, if it is still ours.
const RELEASE = \`
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
\`;

/** Where the fencing counter lives; no lock key can be named like it. */
const FENCING_COUNTER = 'locks:fencing-token';

@Injectable()
export class RedisLockStore implements LockStore {
  constructor(
    @Inject(REDIS) private readonly redis: Redis,
    storage: LocksStorage,
  ) {
    storage.registerSource(this);
  }

  async acquire(key: string, owner: string, ttl: number): Promise&lt;LockAcquireResult&gt; {
    const token = Number(await this.redis.eval(ACQUIRE, 2, this.key(key), FENCING_COUNTER, owner, ttl));
    return token &gt; 0 ? { acquired: true, fencingToken: token } : { acquired: false };
  }

  async renew(key: string, owner: string, ttl: number): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RENEW, 1, this.key(key), owner, ttl)) === 1;
  }

  async release(key: string, owner: string): Promise&lt;boolean&gt; {
    return (await this.redis.eval(RELEASE, 1, this.key(key), owner)) === 1;
  }

  private key(key: string) {
    return \`locks:key:\${key}\`;
  }
}</code></pre>
<p>Each method is one Lua script, which Redis runs atomically: of any number of instances that try to acquire the lease at the same moment, one gets it. Give that Redis persistence and <code>maxmemory-policy noeviction</code>: an evicted lock is a lost lock, and the fencing counter must never go back. <code>RedisLockStore</code> is registered in the root module, next to the outbox's store.</p>
<h2 id="shut-down-without-losing-an-email">Shut down without losing an email</h2>
<p>A deploy stops each old instance with <code>SIGTERM</code>. <code>main.ts</code> already calls <code>app.enableShutdownHooks()</code>, from the JWT tutorial, and every part of this tutorial uses the hooks it enables:</p>
<ol>
<li>In the first phase, BullMQ's workers close: they take no new jobs, and wait for the jobs they're running to finish. The digest's lease goes back, so another instance's next tick takes it without waiting 30 seconds, and the outbox relay finishes what it's publishing.</li>
<li>In the last phase, the queues close their Redis connections, the lock store's client quits, and the database pool ends. Nothing that a finishing job needs is closed before it finished.</li>
</ol>
<p>The platform waits for that, but not forever: Kubernetes sends <code>SIGKILL</code> 30 seconds after <code>SIGTERM</code> by default (<code>terminationGracePeriodSeconds</code>). Keep it longer than your longest job. A process killed in the middle of a job loses nothing: BullMQ notices that the job's lock expired, and runs it again on another worker (see <a href="https://docs.bullmq.io/guide/workers/stalled-jobs">stalled jobs</a> in the BullMQ documentation), where <code>sent_emails</code> takes care of the email that may have gone out.</p>
<h3 id="run-the-workers-in-a-process-of-their-own">Run the workers in a process of their own</h3>
<p>Everything so far runs in one process: the API, the workers, the relay and the scheduler. That's a good start. Once sending mail competes with requests for CPU, or you want to scale the two apart, run the workers in their own processes. The application context runs the same modules without the HTTP server:</p>
<pre data-lang='typescript title="src/worker.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

// The same application without the HTTP server: it runs the email jobs, the outbox relay and the digest.
const app = await NestFactory.createApplicationContext(AppModule, { instrument: ObserveInstrument });
app.enableShutdownHooks();</code></pre>
<p>Add a script for it to <code>package.json</code>:</p>
<pre data-lang="json"><code>"start:worker": "node dist/worker"</code></pre>
<p>Then start the API instances with <code>MAIL_WORKER=off</code>, which leaves <code>EmailProcessor</code> out of <code>EmailsModule</code> (it's read when the module file loads, like <code>DIGEST_CRON</code>, so set it in the environment), and the workers with <code>npm run start:worker</code>. The API instances add jobs, and the worker processes send them. The outbox relay and the digest scheduler can run in either kind of process: the relay shares its work through leases in PostgreSQL, and the digest runs on one instance wherever it is.</p>
<h2 id="try-it">Try it</h2>
<p>Build the application and start it, with the digest every ten seconds instead of every evening (a six-field expression starts with the seconds):</p>
<pre data-lang="bash"><code>$ npm run build
$ DIGEST_CRON='*/10 * * * * *' npm run start:prod</code></pre>
<p>At startup, the outbox and the locks log their stores, and on the first start the outbox's store creates its schema:</p>
<pre data-lang="bash"><code>LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
LOG [LocksModule] LocksStorage: RedisLockStore
LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>Sign up. The response comes back before any email is sent (tokens shortened):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}</code></pre>
<p>A moment later the worker sends the welcome email, which the log transport writes to the console:</p>
<pre data-lang="bash"><code>LOG [LogMailTransport] "Welcome to Notes" to ada@example.com
DEBUG [LogMailTransport] Hi ada@example.com,

your account is ready. On the days you change notes, we'll send you a digest of them in the evening.</code></pre>
<p>Add two notes, one of them with markup in its title:</p>
<pre data-lang="bash"><code>$ TOKEN=eyJhbGciOiJIUzI1NiIs...
$ curl localhost:3000/notes -H "Authorization: Bearer $TOKEN" --json '{"title":"Plan the trip"}'
$ curl localhost:3000/notes -H "Authorization: Bearer $TOKEN" --json '{"title":"Fix the &lt;script&gt; tag"}'</code></pre>
<p>At the next tick, the instance takes the digest's lease and queues Ada's digest. The text part shows the title as Ada wrote it; in the HTML part, it's escaped:</p>
<pre data-lang="bash"><code>LOG [Locks] DigestScheduler.enqueueDigests runs on this instance (lease "mail:daily-digest:owner", fencing token 1)
LOG [DigestScheduler] Digests of 2026-11-19: 1 queued
LOG [LogMailTransport] "Your notes on 2026-11-19" to ada@example.com
DEBUG [LogMailTransport] You changed 2 notes today:

- Plan the trip
- Fix the &lt;script&gt; tag</code></pre>
<p>Start a second instance from another terminal. Its ticks are skipped, since the first instance holds the lease:</p>
<pre data-lang="bash"><code>$ PORT=3001 DIGEST_CRON='*/10 * * * * *' npm run start:prod
DEBUG [Locks] Skipped DigestScheduler.enqueueDigests: it runs on another instance
DEBUG [Locks] Skipped DigestScheduler.enqueueDigests: it runs on another instance</code></pre>
<p>The first instance keeps queuing Ada's digest every ten seconds, and no second digest goes out: the job's id is still in Redis, so BullMQ doesn't add it again, and the job ran once. Each email was sent once:</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -d notes -c "SELECT key, sent_at FROM sent_emails"
                          key                           |            sent_at
--------------------------------------------------------+-------------------------------
 welcome-43a07bfa-3964-429c-b940-1d592c4d0f6a           | 2026-11-19 22:15:13.292295+00
 digest-43a07bfa-3964-429c-b940-1d592c4d0f6a-2026-11-19 | 2026-11-19 22:15:20.026325+00</code></pre>
<p>Finally, stop Redis and sign up again. Sign-up still succeeds, as fast as before:</p>
<pre data-lang="bash"><code>$ docker stop notes-redis
$ curl -s -o /dev/null -w '%{http_code} in %{time_total}s\\n' localhost:3000/auth/sign-up --json '{"email":"grace@example.com","password":"correct horse battery"}'
201 in 0.434314s</code></pre>
<p>The outbox can't hand the message to the queue, and retries. The digest's ticks fail too, since the lock store doesn't answer, and are skipped; ioredis also logs the refused connections. Start Redis again, and the welcome email goes out:</p>
<pre data-lang="bash"><code>WARN [OutboxRelay] Retrying user.signed-up 01a1f5e1-0d77-7110-8846-f7efc7ed9ad8 in 772ms (attempt 1 of 20 failed): OutboxPublishTimeoutError: Publish did not settle within 10000ms
ERROR [Scheduler] Error: DigestScheduler.enqueueDigests did not run: the lock store failed (RedisLockStore.acquire() for the lock "mail:daily-digest:owner" did not answer within 10000ms (storeTimeout))
$ docker start notes-redis
LOG [LogMailTransport] "Welcome to Notes" to grace@example.com</code></pre>
<h2 id="test-it">Test it</h2>
<p>The tests run the real application against a real PostgreSQL server, through a pool, where two runs of the same job really race, and a real Redis, where BullMQ runs the jobs. Only delivery is replaced: <code>InMemoryMailTransport</code> from <code>@nestjs/mail</code> keeps every mail it receives, with helpers that find one, and <code>failNext()</code> makes the next send fail (see <a href="#/application/mail#testing">Testing</a>). A small subclass can also hold the next send open, as a slow mail server would.</p>
<p>The Vitest configuration points the application at the tests' own Redis database, and moves the digest's schedule to a date that never comes during a test run, since the tests call it themselves:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      // A Redis database of the tests' own: they empty it.
      REDIS_URL: process.env.TEST_REDIS_URL ?? 'redis://localhost:6379/15',
      // February 29th, 3 AM: the tests run the digest themselves.
      DIGEST_CRON: '0 3 29 2 *',
    },
  },
});</code></pre>
<p>The tests check the welcome email, a job running three times at once, retries and refusals, the digest on two instances, and shutdown:</p>
<pre data-lang='typescript title="test/emails.e2e-spec"'><code>import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getQueueToken } from '@nestjs/bullmq';
import { getDrizzleToken } from '@nestjs/drizzle';
import { InMemoryMailTransport, MailSmtpError, MailTransport, type MailMessage } from '@nestjs/mail';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import type { Queue } from 'bullmq';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Redis } from 'ioredis';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { sentEmails, users } from '../src/database/schema.js';
import { DigestMail } from '../src/emails/digest.mail.js';
import { DigestScheduler } from '../src/emails/digest.scheduler.js';
import { EMAILS_QUEUE, EmailJobs, welcomeKey } from '../src/emails/email.jobs.js';
import { WelcomeMail } from '../src/emails/welcome.mail.js';

/** Keeps the mails, and can hold the next send open, as a slow mail server would. */
class Mailbox extends InMemoryMailTransport {
  private gate?: { started: () =&gt; void; released: Promise&lt;void&gt; };

  holdNext() {
    let started!: () =&gt; void;
    let release!: () =&gt; void;
    const sending = new Promise&lt;void&gt;((resolve) =&gt; (started = resolve));
    this.gate = { started, released: new Promise((resolve) =&gt; (release = resolve)) };
    return { sending, release };
  }

  override async send(message: MailMessage) {
    const gate = this.gate;
    this.gate = undefined;
    gate?.started();
    await gate?.released;
    return super.send(message);
  }
}

// A real PostgreSQL with a pool, so two runs of one job really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('Emails (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  const mailbox = new Mailbox();
  let app: NestNodeApplication;
  let queue: Queue;

  /** An instance of the application, on a pool of its own. Several share the queue and the locks. */
  async function start() {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(drizzle({ client: new Pool({ connectionString: url }) }))
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .overrideProvider(MailTransport)
      .useValue(mailbox)
      .compile();
    const instance = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await instance.init();
    return instance;
  }

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, refresh_tokens CASCADE\`);
    await db.execute(sql\`DROP SCHEMA IF EXISTS nest_outbox CASCADE\`); // the store creates it again
    // Jobs and locks left over from an earlier run would be processed at startup.
    const redis = new Redis(process.env.REDIS_URL!);
    await redis.flushdb();
    await redis.quit();
    app = await start();
    queue = app.get&lt;Queue&gt;(getQueueToken(EMAILS_QUEUE));
  });

  afterAll(() =&gt; db.$client.end());
  beforeEach(() =&gt; mailbox.clear());

  let clients = 0;

  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      remoteAddress: \`10.0.0.\${++clients}\`, // sign-up is rate-limited per IP address
    });
    expect(res.statusCode).toBe(201);
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  /** A user inserted directly, so no welcome job is queued for them. */
  async function createUser(email: string) {
    const [user] = await db.insert(users).values({ email, passwordHash: 'unused' }).returning();
    return user.id;
  }

  /** Waits for a job to finish, and returns it. */
  function finished(id: string) {
    return vi.waitUntil(
      async () =&gt; {
        const job = await queue.getJob(id);
        return job?.finishedOn ? job : undefined;
      },
      { timeout: 10_000 },
    );
  }

  it('sends a welcome email after sign-up, outside the request', async () =&gt; {
    await signUp('ada@example.com');

    const mail = await vi.waitUntil(() =&gt; mailbox.find({ to: 'ada@example.com', mail: WelcomeMail }));
    expect(mail.subject).toBe('Welcome to Notes');
  });

  it('sends one email, however many times its job runs at once', async () =&gt; {
    const userId = await createUser('bob@example.com');
    const { sending, release } = mailbox.holdNext(); // the first send takes a moment
    const options = { attempts: 3, backoff: { type: 'fixed', delay: 500 } };

    // Three copies of the job: a redelivery, or a job added again after the first was removed.
    const jobs = await Promise.all([1, 2, 3].map(() =&gt; queue.add('welcome', { userId }, options)));
    await sending;
    await sleep(200); // the other two copies run meanwhile
    release();
    const results = await Promise.all(jobs.map((job) =&gt; finished(job.id!)));

    expect(results.map((job) =&gt; job.returnvalue).sort()).toEqual(['already sent', 'already sent', 'sent']);
    expect(results.map((job) =&gt; job.attemptsMade).sort()).toEqual([1, 2, 2]); // the copies waited for the first
    expect(mailbox.filter({ to: 'bob@example.com' })).toHaveLength(1);
  });

  it('retries a send that failed', async () =&gt; {
    mailbox.failNext(new MailSmtpError('DATA', { code: 451, text: 'Try again later' }));
    const userId = await createUser('carol@example.com');

    await app.get(EmailJobs).welcome(userId);
    const job = await finished(welcomeKey(userId));

    expect(job.attemptsMade).toBe(2); // the second attempt, 2 seconds later, sent it
    mailbox.assertSent({ to: 'carol@example.com', mail: WelcomeMail });
  });

  it('fails a send that the mail server refuses, without retrying', async () =&gt; {
    mailbox.failNext(new MailSmtpError('RCPT TO', { code: 550, text: 'User unknown' }));
    const userId = await createUser('nobody@example.com');

    await app.get(EmailJobs).welcome(userId);
    const job = await finished(welcomeKey(userId));

    expect(await job.getState()).toBe('failed');
    expect(job.attemptsMade).toBe(1);
    const claims = await db.select().from(sentEmails).where(eq(sentEmails.userId, userId));
    expect(claims).toEqual([]); // released: sending it again later is possible
  });

  it('queues the digests on one instance, and escapes what users wrote', async () =&gt; {
    const dave = await signUp('dave@example.com');
    await app.inject({ method: 'POST', url: '/notes', headers: dave, payload: { title: 'Fix &lt;script&gt; tag' } });
    const other = await start();

    // Both instances' schedulers fire at the same moment.
    const runs = await Promise.all([app, other].map((instance) =&gt; instance.get(DigestScheduler).enqueueDigests()));
    await other.close();

    expect(runs.filter((run) =&gt; run !== undefined)).toEqual([1]); // the other instance skipped it
    const mail = await vi.waitUntil(() =&gt; mailbox.find({ to: 'dave@example.com', mail: DigestMail }));
    expect(mail.html).toContain('&lt;li&gt;Fix &amp;lt;script&amp;gt; tag&lt;/li&gt;');
  });

  it('finishes the email in flight before it shuts down', async () =&gt; {
    const { sending, release } = mailbox.holdNext();
    const userId = await createUser('erin@example.com');
    await app.get(EmailJobs).welcome(userId);
    await sending;

    let closed = false;
    const closing = app.close().then(() =&gt; (closed = true));
    await sleep(500);
    expect(closed).toBe(false); // waiting for the worker's job
    release();
    await closing;

    mailbox.assertSent({ to: 'erin@example.com' });
    const [claim] = await db.select().from(sentEmails).where(eq(sentEmails.userId, userId));
    expect(claim.sentAt).not.toBeNull();
  });
});</code></pre>
<ul>
<li><strong>Copies of a job race.</strong> The first copy's send is held open, so the other two run while it's in flight: they find the claim, fail their first attempt, and their retries find the email sent. <code>attemptsMade</code> shows the race happened.</li>
<li><strong>The retry test uses the application's own job options.</strong> The 451 reply is transient, so the job runs again after the 2-second backoff, and the second attempt sends the email.</li>
<li><strong>Two instances, one digest run.</strong> Both instances' schedulers fire at once, and only one of the calls runs; the other resolves without running.</li>
<li><strong>Shutdown waits for the job in flight</strong>, and the email's row is marked sent before <code>close()</code> resolves.</li>
</ul>
<p>Create the test database, and run the tests with a Redis database number of their own, since they empty it. Both test files use the same database, so they run one after the other:</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -c "CREATE DATABASE notes_test"
$ TEST_DATABASE_URL=postgres://postgres:notes@localhost:5432/notes_test TEST_REDIS_URL=redis://localhost:6379/1 npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  11 passed (11)</code></pre>
<p>Replace the claim in <code>sendOnce()</code> with a <code>SELECT</code> for the row and an <code>INSERT</code> after the send, and "sends one email, however many times its job runs at once" fails: two of the three copies send the email.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For the emails and the jobs in particular:</p>
<ul>
<li><strong>Send through a real transport.</strong> Set <code>MAIL_TRANSPORT=smtp</code> and <code>SMTP_URL</code>, or swap in an HTTP provider's transport. With <code>NODE_ENV=production</code>, the mail module warns at startup that <code>LogMailTransport</code> doesn't deliver mail. Configure SPF, DKIM and DMARC for the sending domain; the <a href="#/application/mail#production-checklist">mail chapter's checklist</a> covers the rest.</li>
<li><strong>Give Redis persistence and <code>maxmemory-policy noeviction</code>.</strong> The queue's jobs and the locks live there. An evicted job is an email that never goes out, and an evicted lock lets a second instance run the digest.</li>
<li><strong>Apply the outbox's migrations on deploy</strong>, with <code>npx @nestjs/outbox migrate</code>, next to <code>npx drizzle-kit migrate</code>. With <code>NODE_ENV=production</code>, the store doesn't migrate at startup, and refuses to start while its schema is behind. <code>npx @nestjs/outbox status</code> checks it in CI.</li>
<li><strong>Keep the grace period longer than the longest job</strong>, so a deploy's <code>SIGTERM</code> lets the email in flight finish.</li>
<li><strong>Watch the failed set and the dead letters.</strong> A job that used up its attempts stays in BullMQ's failed set for a week, and a message the outbox couldn't hand over moves to its dead letters. Alert on both.</li>
<li><strong>Prune what grows.</strong> <code>sent_emails</code> gains a row per email, and the outbox's inbox a row per message: delete old rows from a scheduled job, keeping more than any redelivery window. Once notes grow, index <code>notes.updated_at</code> for the digest's query.</li>
<li><strong>Send at the rate your provider allows.</strong> BullMQ's worker can take a rate limit (see <a href="https://docs.bullmq.io/guide/rate-limiting">Rate limiting</a> in the BullMQ documentation); <code>concurrency</code> alone bounds parallel sends, not sends per second.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the environment of the API and the worker processes: <code>start:prod</code> and <code>start:worker</code> don't load <code>.env</code>. <a href="#/observability/dashboard">NestJS Observe</a> then records the email jobs and the digest's cron runs as jobs, with their queue wait time, attempt number and failure reason next to their duration, and a <strong>job silence</strong> rule alerts when a named job, such as the digest, hasn't reported for longer than you allow. <code>ObserveModule</code> comes before <code>BullModule</code> in <code>imports</code>, so a job still running at a deploy's <code>SIGTERM</code> is reported too (see <a href="#/observability/sdk#shutdown">Shutdown</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Verify email addresses and reset passwords, with the mail this tutorial set up: <a href="#/security/authentication#verify-email-addresses">Authentication</a>.</li>
<li>Translate the emails into each user's language: <a href="#/application/mail#send-it-in-the-customers-language">Send it in the customer's language</a>.</li>
<li>Run jobs on PostgreSQL instead of Redis: <a href="#/application/queues#pluggable-backends-postgresql">Pluggable backends</a>.</li>
<li>Learn what the outbox guarantees, and how its relay shares work between instances: <a href="#/reliability/outbox#delivery-guarantees">Outbox</a>.</li>
<li>Keep a long scheduled job from overlapping itself, and fence its writes: <a href="#/reliability/locks#dont-let-a-long-run-overlap-itself">Distributed locks</a>.</li>
</ul>
`
})
