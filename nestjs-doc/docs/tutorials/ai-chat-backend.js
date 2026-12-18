registerDocument("/tutorials/ai-chat-backend", {
  ko: `<p>NestJS: 도구로 Node.js에서 AI chatbot을 백업합니다. 사용자가 자신의 데이터를 읽는 도구, 브라우저에 스트림 된 답변 및 저장된 대화.</p>
<p>보조는 메모 API를 통해 작동합니다. 서명 된 사용자는 메모에 대해 물어, 모델은 사용자가 실행하는 도구로 나타납니다, 그리고 모델이 그것을 쓴 것처럼 브라우저에 응답 스트림. 모델은 몇 줄이 걸립니다. 이 작업은 전화의 서라운드에 있습니다. 모델은 다른 사용자의 메모를 읽지 않아야합니다. 중간 앨런스를 닫는 브라우저는 유료 통화를 중지해야 합니다. 모델에 전송 된 역사는 예산 내에서 유지되어야하며 두 번 클릭 된 전송은 두 가지 답변을 시작할 수 없습니다. 이 튜토리얼은 그 부분에 시간을 보냅니다.</p>
<p>결국, API는:</p>
<ul>
<li><a href="#/ai/overview">@nestjs/ai</a>을 통해 한 번 구성 된 모델을 호출 : 타임 아웃, 리트리, 각 모델 통화의 출력 토큰에 캡, 각 응답에 대한 토큰 예산.</li>
<li>서명된 사용자로 실행되는 노트에 모델 세 도구를 제공 하 고 다른 메모에 도달 하지 수 없습니다.</li>
<li>서버가 읽는 <code>useChat()</code>가 읽는 AI SDK의 UI 메시지 스트림 프로토콜에서 각 응답을 스트리밍하고 브라우저가 나올 때 모델 통화를 할당합니다.</li>
<li>PostgreSQL에서 대화를 유지하고 대화 당 한 번에 한 메시지에 응답하고 예산에 맞는 최신 역사를 전달합니다.</li>
<li>각 사용자마다 여러 메시지가 전송되는지 제한합니다.</li>
<li>최종 테스트 및 개발 서버를 실행하여 프로바이더 대신 가짜 모델과 함께 API 키를 필요로하지 않습니다.</li>
</ul>
<p>그것은 JWT 인증과 REST API를 구축하는 API에서 시작, 이는 액세스 및 재생 토큰으로 사용자를 표시, Zod와 함께 요청을 검증, 그리고 드리 즐을 통해 PostgreSQL에 노트를 유지. 이 튜토리얼은 그 부분을 다시 설명하지 않습니다. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></p>
<p>이들은 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /notes</code>, <code>GET /notes/:id</code>, <code>POST /notes</code>, <code>PATCH /notes/:id</code>, <code>DELETE /notes/:id</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/ai-chat-backend#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>POST /conversations</code>, <code>GET /conversations</code>, <code>GET /conversations/:id</code>, <code>DELETE /conversations/:id</code></td>
<td><a href="#/tutorials/ai-chat-backend#store-conversations">상점 대화</a></td>
</tr>
<tr>
<td><code>POST /conversations/:id/messages</code></td>
<td><a href="#/tutorials/ai-chat-backend#stream-the-answer">답을 스트림합니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-ai-chat-backend로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-ai-chat-backend">↗ nestjs/example-ai-chat-backend</a></p>
</blockquote>
<p>Node.js 22 이상 및 PostgreSQL 서버가 필요합니다. 실제 답변을 위해 모델 프로바이더의 API 키가 필요합니다. 이 튜토리얼은 AI 장이되는 것과 같이 Anthropic의를 사용합니다. 이 페이지의 모든 모델 답변은 <code>FakeModel</code>, <code>@nestjs/ai/testing</code>의 스크립트 모델 : 실제 모델은 다른 텍스트를 작성하고, 도구가 호출하는 자체를 결정하지만 도구, 스트림, 역사 및 한계는 같은 코드를 실행합니다. <a href="#/ai/overview">↗ AI chapter</a></p>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트 만들기, 이 튜토리얼 사용의 모든 것을 설치. 이 JWT 튜토리얼 패키지 플러스 <code>@nestjs/ai</code>, <code>@nestjs/resilience</code>, 그 정책 모델은 켜져있는, <a href="https://ai-sdk.dev">AI SDK</a> (<code>ai</code>), 그리고 Anthropic 프로바이더:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-assistant --minimal
$ cd notes-assistant
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus @nestjs/ai @nestjs/resilience ai @ai-sdk/anthropic
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/main.ts</code>, <code>src/database/schema.ts</code> 및 <code>drizzle.config.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code>, <code>src/health/</code> 및 <code>src/notes/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>JWT 튜토리얼의 <code>drizzle/</code> 폴더를 남겨주세요. 이 애플리케이션의 첫 번째 마이그레이션은 PGlite에서 실행되는 자체 스키마 및 <code>test/notes.e2e-spec.ts</code>에서 온다. 이 튜토리얼의 테스트는 PostgreSQL 서버가 필요합니다. <code>src/config.ts</code>, <code>src/app.module.ts</code> 및 <code>vitest.config.e2e.ts</code>는 아래에서 표시됩니다. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>데이터베이스를 시작하고, JWT 튜토리얼에서 <code>.env</code>에 URL과 <code>JWT_SECRET</code>을 추가합니다. API 키가 없다면 다음 섹션에서 설명 된 <code>AI_MODEL=fake</code>를 설정하십시오.</p>
<pre data-lang="bash"><code>$ docker run -d --name assistant-db -e POSTGRES_PASSWORD=assistant -e POSTGRES_DB=assistant -p 5432:5432 postgres:17</code></pre>
<p>그것의 URL은 <code>.env</code>에서, 서명 비밀과 모형 조정에 갑니다:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:assistant@localhost:5432/assistant
# Generate with: openssl rand -base64 32
JWT_SECRET=
# Either your Anthropic API key...
# ANTHROPIC_API_KEY=
# ...or the scripted model, which needs none (development only).
AI_MODEL=fake</code></pre>
<h2 id="configure-the-model">모델을 구성합니다.</h2>
<p><code>@nestjs/ai</code>은 이름에 의해 <a href="#/ai/models">모델</a> 등록, <code>AiService</code>를 통해 모든 호출은 타임 아웃, retries 및 모듈의 한계 (모델 참조). 한 번 모델을 구성, 환경에서. 구성 schema는 세 변수를 얻습니다.</p>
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
    // An Anthropic model id, or \`fake\` for a scripted model that needs no API key.
    AI_MODEL: z.string().min(1).default('claude-opus-5-5'),
    ANTHROPIC_API_KEY: z.string().min(1).optional(),
    // The most output tokens of one model call: an answer makes up to \`maxSteps\` of them.
    AI_MAX_OUTPUT_TOKENS: z.coerce.number().int().min(1).max(8_000).default(1_000),
  })
  .superRefine((env, ctx) =&gt; {
    if (env.AI_MODEL === 'fake' &amp;&amp; env.NODE_ENV === 'production') {
      ctx.addIssue({ code: 'custom', path: ['AI_MODEL'], message: 'The fake model is for development and tests' });
    }
    if (env.AI_MODEL !== 'fake' &amp;&amp; !env.ANTHROPIC_API_KEY) {
      ctx.addIssue({ code: 'custom', path: ['ANTHROPIC_API_KEY'], message: \`Required for the model \${env.AI_MODEL}\` });
    }
  });

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<ul>
<li><code>AI_MODEL</code>은 Anthropic, <code>claude-opus-5-5</code>에서 모델의 ID로 다른 설정하지 않습니다. <code>fake</code>는 개발 및 테스트를위한 스크립트 모델, 및 스키마가 생산에 거부합니다.</li>
<li><code>ANTHROPIC_API_KEY</code>은 다른 모델에 필요한, 그래서 누락 된 키는 처음 질문보다 오히려 시작에 애플리케이션을 중지.</li>
<li><code>AI_MAX_OUTPUT_TOKENS</code> 캡 각 모델 호출의 출력. 대답은 대부분의 5에서 (<code>maxSteps</code> 아래), 그래서 그것은 대부분의 5 번에 쓰기.</li>
</ul>
<p>루트 모듈은 <code>ConfigService</code>에서 공장에 모델을 구축, Async 구성 설명. 모듈이 튜토리얼을 추가, 그것은: <a href="#/ai/overview#async-configuration">↗ 비동기 설정</a></p>
<pre data-lang='typescript title="src/app.module"'><code>import { createAnthropic } from '@ai-sdk/anthropic';
import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { AiModule } from '@nestjs/ai';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, hours, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { ChatModule } from './chat/chat.module.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { NotesModule } from './notes/notes.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'notes-assistant',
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
    AiModule.forRootAsync({
      isGlobal: true,
      inject: [ConfigService],
      useFactory: async (config: ConfigService&lt;Env, true&gt;) =&gt; {
        const modelId = config.get('AI_MODEL', { infer: true });
        const model =
          modelId === 'fake'
            ? // Loaded only when configured: production never imports the testing entry point.
              (await import('./chat/fake-model.js')).createFakeModel()
            : createAnthropic({ apiKey: config.get('ANTHROPIC_API_KEY', { infer: true }) })(modelId);
        return {
          models: {
            default: { model, maxOutputTokens: config.get('AI_MAX_OUTPUT_TOKENS', { infer: true }) },
          },
          defaults: {
            timeout: '30s',
            retry: { attempts: 3 },
            // Model calls per answer: the tools' results each take one more.
            maxSteps: 5,
            // Input and output tokens over all the model calls of one answer.
            budget: { maxTokens: 60_000 },
          },
        };
      },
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
      // Per user, on the chat route: counted by ChatThrottlerGuard, once the user is known.
      {
        name: 'chat',
        ttl: hours(1),
        limit: 30,
        skipIf: (context) =&gt; !context.switchToHttp().getRequest().user,
        getTracker: (req) =&gt; req.user.id,
      },
    ]),
    UsersModule,
    AuthModule,
    NotesModule,
    ChatModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>isGlobal: true</code>는 채팅 모듈을 <code>AiService</code> 주입합니다.</li>
<li><code>maxOutputTokens</code> <code>default</code> 모델의 정의는 모든 모델 호출로 전송됩니다. 모델 호출은 <code>'length'</code>의 끝 이유와 함께 그것을 중지, 거기에 도달합니다.</li>
<li><code>defaults</code>은 모든 통화에 적용됩니다. 시도는 30 초 걸릴 수 있습니다, 스트림 된 대답은 첫 번째 펑크까지 시간입니다. 프로바이더가 재시동할 수 있는, 408, 409, 429 및 5xx 응답 및 실패한 연결은, 뒤로 (<a href="#/ai/models#retries-timeouts-and-fallback">Retries, timeouts 및 fallback</a>를 보십시오)와 더불어 3개의 시도를 얻습니다. <code>maxSteps</code> 캡은 하나의 대답의 모델 통화 : 각 라운드의 도구 결과 모델은 더 많은 것을 읽습니다. <code>budget</code>는 다음 모델 호출 전에 답변을 중지합니다. 모델 통화는 60,000 토큰, 입력 및 출력을 사용했습니다. 각 모델 호출 전에 검사되므로 마지막 사람이 약간의 답변을 취할 수 있습니다 (사용, 비용 및 예산 참조). <a href="#/ai/models#usage-cost-and-budgets">↗ Usage, cost and budgets</a></li>
<li><code>fake</code> 모델은 <code>AI_MODEL</code>이 <code>fake</code> 인 경우만 가져오기되므로 생산 공정은 <code>@nestjs/ai/testing</code>를로드하지 않습니다.</li>
<li>throttler의 <code>chat</code> 정의는 <a href="#/tutorials/ai-chat-backend#limit-each-user">각 사용자의 제한</a>에 설명되며 <code>ChatModule</code>는 이전 섹션에서 설명합니다.</li>
</ul>
<p>요청을 하기 전에 애플리케이션을 중지 할 수 없는 구성:</p>
<pre data-lang="bash"><code>$ NODE_ENV=production AI_MODEL=fake npm run start
ERROR [ExceptionHandler] Error: Config validation error: AI_MODEL: The fake model is for development and tests
$ AI_MODEL=claude-opus-5-5 npm run start
ERROR [ExceptionHandler] Error: Config validation error: ANTHROPIC_API_KEY: Required for the model claude-opus-5-5</code></pre>
<h3 id="develop-without-an-api-key">API 키 없이 개발</h3>
<p><code>FakeModel</code>은 각 통화를 스크립트와 연결하고 통화를 기록합니다 ( <a href="#/ai/testing#the-fake-model">가짜 모델</a>을 참조). AI SDK에 실제 언어 모델이므로, 애플리케이션이 제공업체와 같이 실행됩니다. 모델의 도구 호출은 서명된 사용자로서 실제 도구를 실행하고, 단어 크기의 펑크에 응답 스트림을 실행합니다. 이 질문의 마지막 단어에 대한 메모를 검색하고, 다음이 발견 된 메모를 명명 :</p>
<pre data-lang='typescript title="src/chat/fake-model.ts"'><code>import { FakeModel } from '@nestjs/ai/testing';

/**
 * A scripted model, for development without an API key: it searches the notes for the last word
 * of the question, with the real search-notes tool, then streams the titles it found.
 */
export function createFakeModel() {
  return new FakeModel((call) =&gt; {
    if (call.toolResults.length === 0) {
      const words = call.lastUserMessage?.match(/[\\p{L}\\p{N}]+/gu) ?? ['note'];
      return { toolCalls: [{ name: 'search-notes', input: { query: words[words.length - 1] } }] };
    }
    const found = call.toolResults[0].output;
    if (!Array.isArray(found)) {
      return \`The search failed: \${String(found)}\`;
    }
    const titles = found.map((note: { title: string }) =&gt; \`"\${note.title}"\`).join(', ');
    const text = found.length === 0 ? 'None of your notes mention that.' : \`Your notes mention it in \${titles}.\`;
    return { text, chunkDelay: 40 };
  });
}</code></pre>
<p>개발 서버, frontend 및 테스트는 API 키가 필요하며 아무것도 비용이 들지 않습니다.</p>
<h2 id="store-conversations">상점 대화</h2>
<p>브라우저는 AI 장의 채팅 루트로 각 메시지와 전체 대화를 보낼 수 있습니다. 클라이언트는 그 후에 모델을 읽는 것을 결정할 것입니다, 공구 결과 포함해, 그(것)들을 만들 수 있었습니다. 서버는 각 대화를 유지하고 클라이언트는 새로운 메시지를 보냅니다. <a href="#/ai/agents#streaming-to-the-browser">↗ chat route</a></p>
<p>두 테이블은 JWT 튜토리얼의 스키마에 가입, 이는 <code>bigint</code> 및 <code>integer</code> 가져 오기에:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import type { ModelMessage } from 'ai';
import { bigint, boolean, index, integer, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
// ...

export const conversations = pgTable(
  'conversations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    // Set while an answer is being written: one answer at a time per conversation.
    answeringUntil: at('answering_until'),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('conversations_owner_id_updated_at_idx').on(table.ownerId, table.updatedAt)],
);

export const messages = pgTable(
  'messages',
  {
    // Increasing, so the messages of a turn keep the order they were inserted in.
    id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
    conversationId: uuid('conversation_id')
      .notNull()
      .references(() =&gt; conversations.id, { onDelete: 'cascade' }),
    // A message as the model reads it: the user's text, the model's answer and tool calls, or the tools' results.
    content: jsonb('content').$type&lt;ModelMessage&gt;().notNull(),
    // An estimate of its size in tokens, which the history is trimmed by.
    tokens: integer('tokens').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('messages_conversation_id_id_idx').on(table.conversationId, table.id)],
);

// ...

export type Note = typeof notes.$inferSelect;
export type Conversation = typeof conversations.$inferSelect;</code></pre>
<ul>
<li>메시지는 모델로 저장됩니다. AI SDK <code>ModelMessage</code>, <code>jsonb</code>. 즉 사용자의 질문, 모델의 답변 및 도구 호출, 도구의 결과, 그래서 역사를 다시 읽기는 기록입니다.</li>
<li><code>id</code>은 정체성 열입니다. 차례의 메시지는 하나의 문에 삽입되므로 <code>created_at</code>를 공유합니다. 그들의 <code>id</code>s는 순서로 유지됩니다.</li>
<li><code>tokens</code>은 각 메시지의 크기, 토큰 당 약 4 문자의 추정이며, 역사의 예산이 업을 추가합니다. 정확한 조사는 프로바이더의, 및 모형에 의하여 다릅니다입니다; 다름을 위한 예산 잎 방.</li>
<li><code>answering_until</code>은 응답이 기록된 동안 설정되므로 대화가 한 번에 한 메시지가 응답합니다.</li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=chat
$ npx drizzle-kit migrate</code></pre>
<p>요청 기관:</p>
<pre data-lang='typescript title="src/chat/chat.schemas"'><code>import { z } from 'zod';

export const createConversationSchema = z.object({
  title: z.string().trim().min(1).max(200).default('New conversation'),
});
export type CreateConversationDto = z.infer&lt;typeof createConversationSchema&gt;;

export const sendMessageSchema = z.object({
  text: z.string().trim().min(1).max(4_000),
});
export type SendMessageDto = z.infer&lt;typeof sendMessageSchema&gt;;</code></pre>
<p><code>ConversationsService</code>은 대화를 읽고, 항상 <code>NotesService</code>가 노트를 위해 다음과 같이 진술에 소유자와 함께 쓰기 :</p>
<pre data-lang='typescript title="src/chat/conversations.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { ModelMessage } from 'ai';
import { and, asc, desc, eq, isNull, lt, or, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { conversations, messages, type Conversation } from '../database/schema.js';

/** The most an answer may take, tools included: then its call is aborted, and the conversation freed. */
export const ANSWER_TIMEOUT_MS = 120_000;
/** A claim outlives its answer, so only a process that died mid-answer leaves one behind. */
const CLAIM_SECONDS = ANSWER_TIMEOUT_MS / 1000 + 30;
/** The history sent to the model, at most, in estimated tokens. */
const HISTORY_BUDGET = 8_000;

/** About four characters per token, for English text and JSON: an estimate, not the model's count. */
const estimateTokens = (message: ModelMessage) =&gt; Math.ceil(JSON.stringify(message.content).length / 4);

@Injectable()
export class ConversationsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async create(ownerId: string, title: string): Promise&lt;Conversation&gt; {
    const [conversation] = await this.db.insert(conversations).values({ ownerId, title }).returning();
    return conversation;
  }

  findAll(ownerId: string): Promise&lt;Conversation[]&gt; {
    return this.db
      .select()
      .from(conversations)
      .where(eq(conversations.ownerId, ownerId))
      .orderBy(desc(conversations.updatedAt))
      .limit(100);
  }

  async findOne(ownerId: string, id: string) {
    const [conversation] = await this.db.select().from(conversations).where(this.owned(ownerId, id));
    if (!conversation) {
      notFound();
    }
    const rows = await this.db
      .select({ content: messages.content, createdAt: messages.createdAt })
      .from(messages)
      .where(eq(messages.conversationId, id))
      .orderBy(asc(messages.id));
    return { ...conversation, messages: rows.map(({ content, createdAt }) =&gt; ({ ...content, createdAt })) };
  }

  async remove(ownerId: string, id: string): Promise&lt;void&gt; {
    const deleted = await this.db
      .delete(conversations)
      .where(this.owned(ownerId, id))
      .returning({ id: conversations.id });
    if (deleted.length === 0) {
      notFound();
    }
  }

  /** Marks the conversation as answering, or throws: 404 if it isn't the owner's, 409 while another answer runs. */
  async claim(ownerId: string, id: string): Promise&lt;void&gt; {
    // One conditional statement: of two messages sent at once, one claims the conversation.
    const claimed = await this.db
      .update(conversations)
      .set({ answeringUntil: sql\`now() + make_interval(secs =&gt; \${CLAIM_SECONDS})\` })
      .where(
        and(
          this.owned(ownerId, id),
          // A claim past its time was left by a process that died mid-answer.
          or(isNull(conversations.answeringUntil), lt(conversations.answeringUntil, sql\`now()\`)),
        ),
      )
      .returning({ id: conversations.id });
    if (claimed.length === 0) {
      const [exists] = await this.db.select({ id: conversations.id }).from(conversations).where(this.owned(ownerId, id));
      if (!exists) {
        notFound();
      }
      throw new ConflictException('The assistant is still answering in this conversation');
    }
  }

  /** The latest messages that fit the budget, starting at a question of the user. */
  async history(id: string): Promise&lt;ModelMessage[]&gt; {
    const rows = await this.db
      .select({ content: messages.content, tokens: messages.tokens })
      .from(messages)
      .where(eq(messages.conversationId, id))
      .orderBy(desc(messages.id))
      .limit(200);
    const kept: ModelMessage[] = [];
    let total = 0;
    for (const { content, tokens } of rows) {
      if (total + tokens &gt; HISTORY_BUDGET) {
        break;
      }
      total += tokens;
      kept.push(content);
    }
    // Cut at a user message: a tool result whose tool call was trimmed away is refused by providers.
    while (kept.length &gt; 0 &amp;&amp; kept[kept.length - 1].role !== 'user') {
      kept.pop();
    }
    return kept.reverse();
  }

  /** Saves a whole turn, the question and everything the call added, and frees the conversation. */
  async saveTurn(id: string, turn: ModelMessage[]): Promise&lt;void&gt; {
    await this.db.transaction(async (tx) =&gt; {
      // One statement for the turn: its messages are stored together, in order, or not at all.
      await tx
        .insert(messages)
        .values(turn.map((content) =&gt; ({ conversationId: id, content, tokens: estimateTokens(content) })));
      await tx
        .update(conversations)
        .set({ answeringUntil: null, updatedAt: new Date() })
        .where(eq(conversations.id, id));
    });
  }

  /** Frees the conversation after an answer that failed or was cancelled. Nothing of the turn is kept. */
  async release(id: string): Promise&lt;void&gt; {
    await this.db.update(conversations).set({ answeringUntil: null }).where(eq(conversations.id, id));
  }

  private owned(ownerId: string, id: string) {
    return and(eq(conversations.id, id), eq(conversations.ownerId, ownerId));
  }
}

function notFound(): never {
  throw new NotFoundException('Conversation not found');
}</code></pre>
<ul>
<li><code>claim()</code>는 1개의 조건 <code>UPDATE</code>입니다. 두 번 클릭된 전송, 또는 두 번째 탭, 같은 순간에 하나의 대화에 두 메시지. 둘 다 동일한 역사를 읽을 것입니다, 둘 다 급여받는 모형 전화를 시작할 것입니다, 그리고 두번째 대답은 첫번째에 관하여 알지도 않을 것입니다. PostgreSQL은 업데이트하면서 행을 잠그고, 같은 순간에 두 개의 주장의 두 가지 주장, 첫 번째는 <code>answering_until</code> 세트를 발견, 아무것도 변경, 그리고 답변 409. 대답은 <code>ANSWER_TIMEOUT_MS</code> 이후 낙관되며, 다음 섹션으로, 주장은 30 초 이상 지속되므로 시간이 중반사 사망 한 과정에 의해 왼쪽을 쳤으며, 계속 복용됩니다. 테스트는 한 번에 10 개의 메시지를 보냅니다. 행을 읽는 주장은 JavaScript에서 확인 한 다음 각 실행에서 5 또는 6을 통해 그 것을 썼습니다. <a href="#/tutorials/ai-chat-backend#test-it">↗ test</a></li>
<li><code>history()</code>은 예산이 보류 될 때까지 최신 메시지에서 다시 걸어, 그 다음 역사가 문제로 시작 될 때까지 가장 오래된 끝에서 삭제. 도구의 결과로 시작된 역사, 그 도구는 예산을 차단 호출, 프로바이더에 의해 거부.</li>
<li><code>saveTurn()</code>은 한 개의 문으로 전체 차례를 삽입하고 같은 거래에서 대화를 해방합니다. 턴은 완전히 저장되거나 전혀 없습니다. 따라서 역사는 그 답변없이 질문을 던지거나 그 결과없이 도구 호출합니다.</li>
</ul>
<h2 id="give-the-model-tools">모델 도구를 제공합니다.</h2>
<p>에이전트 함수는 모델이 호출될 수 있는 프로바이더 중 하나인 방법이며, 인수가 작성됩니다. (Tool 참조). 조수는 <code>NotesService</code> 이상 3을 얻고, 먼저 검색해야: <a href="#/ai/tools">↗ 도구</a></p>
<pre data-lang='typescript title="src/notes/notes.service"'><code>import { and, desc, eq, ilike, or } from 'drizzle-orm';
// ...

@Injectable()
export class NotesService {
  // ...

  /** The owner's notes whose title or body contains \`query\`, newest first. */
  search(ownerId: string, query: string, limit = 10): Promise&lt;Note[]&gt; {
    const pattern = \`%\${escapeLike(query)}%\`;
    return this.db
      .select()
      .from(notes)
      .where(and(eq(notes.ownerId, ownerId), or(ilike(notes.title, pattern), ilike(notes.body, pattern))))
      .orderBy(desc(notes.updatedAt), desc(notes.id))
      .limit(limit);
  }

  // ...
}

// ...

/** \`%\` and \`_\` in the search are literal characters, not wildcards. */
const escapeLike = (value: string) =&gt; value.replace(/[\\\\%_]/g, (char) =&gt; \`\\\\\${char}\`);</code></pre>
<p>모델은 이름과 설명에 의해 도구를 선택, 그리고 <code>.describe()</code> 텍스트의 인수에 작성:</p>
<pre data-lang='typescript title="src/notes/notes.tools"'><code>import { Injectable } from '@nestjs/common';
import { AgentFunction, type AgentFunctionContext } from '@nestjs/ai';
import { CurrentUser } from '@nestjs/authentication';
import { SkipThrottle } from '@nestjs/throttler';
import { z } from 'zod';
import type { Note } from '../database/schema.js';
import { createNoteSchema, type CreateNoteDto } from './notes.schemas.js';
import { NotesService } from './notes.service.js';

/** What the model reads about a note: no owner, no internal columns. */
const view = ({ id, title, body, updatedAt }: Note) =&gt; ({ id, title, body, updatedAt });

// Global guards run on agent function calls too, and the throttler's would count
// every call of every user as one client: the chat route is limited instead.
@SkipThrottle({ default: true, account: true, chat: true })
@Injectable()
export class NotesTools {
  constructor(private readonly notesService: NotesService) {}

  @AgentFunction({
    name: 'search-notes',
    description: "Search the user's notes for a word or phrase, in titles and bodies. Returns up to 10, newest first.",
    inputSchema: z.object({
      query: z.string().trim().min(1).max(100).describe('A word or phrase to look for, such as "dentist"'),
    }),
  })
  async search({ query }: { query: string }, _ctx: AgentFunctionContext, @CurrentUser('id') userId: string) {
    const found = await this.notesService.search(userId, query);
    return found.map(view);
  }

  @AgentFunction({
    name: 'read-note',
    description: "Read one of the user's notes in full, by its id.",
    inputSchema: z.object({ noteId: z.uuid().describe('The id of a note, from search-notes') }),
  })
  async read({ noteId }: { noteId: string }, _ctx: AgentFunctionContext, @CurrentUser('id') userId: string) {
    // Someone else's note is "Note not found", as on GET /notes/:id.
    return view(await this.notesService.findOne(userId, noteId));
  }

  @AgentFunction({
    name: 'create-note',
    description: 'Save a new note for the user, when they ask you to remember or write something down.',
    inputSchema: createNoteSchema,
  })
  async create(dto: CreateNoteDto, _ctx: AgentFunctionContext, @CurrentUser('id') userId: string) {
    return view(await this.notesService.create(userId, dto));
  }
}</code></pre>
<p>메모 모듈에 도구 등록, 다음 서비스에 호출:</p>
<pre data-lang='typescript title="src/notes/notes.module"'><code>import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';
import { NotesTools } from './notes.tools.js';

@Module({
  controllers: [NotesController],
  providers: [NotesService, NotesTools],
})
export class NotesModule {}</code></pre>
<ul>
<li><strong>소유자는 모델에서 결코 온다.</strong> 입력 스키마는 사용자 ID가 없습니다. <code>@CurrentUser('id')</code>은 요청을 위해 인증 가드가 로드된 사용자를 읽습니다. ( @nestjs/authentication 및 @nestjs /authorization 참조), <code>NotesService</code>는 경로에 따라 각 문 <code>WHERE</code> 절에 넣어. 어떤 모델 패스를 id, 그것은 사용자의 자신의 노트에만 도달: 누군가의 메모는 <code>Note not found</code>, 이는 모델은 도구의 오류로 읽습니다. 텍스트가 모델을 말하는 것은 도구로 호출 할 수 있지만 여전히 동일한 사용자와 같은 기능을 할 수 있습니다. <a href="#/ai/tools#with-nestjsauthentication-and-nestjsauthorization">↗ With @nestjs/authentication and @nestjs/authorization</a></li>
<li><strong>Global guard는 에이전트 함수 호출에 실행합니다.</strong> 즉, 인증이 어떻게 달성하는지, 그리고 그 클래스가 세 개의 스로틀러 정의를 건너는 이유입니다. 글로벌 <code>ThrottlerGuard</code>은 도구 통화가 없어지는 HTTP 요청을 읽고, 모든 사용자의 모든 도구 통화를 하나의 클라이언트로 계산합니다. 그 후, 100 도구가 분에 전화 한 후, 모든 사용자의 맞은편, 모든 도구는 <code>ThrottlerException: Too Many Requests</code>로 실패. 채팅 경로는 대신 사용자 당 제한됩니다.</li>
<li>모델은 JSON으로 메서드가 반환되는 것을 읽습니다. <code>view()</code>은 모델이 사용되지 않은 소유자의 ID를 나타낸다.</li>
<li><code>create-note</code>는 루트의 스키마를 재사용합니다. Arguments는 결코 방법을 도달하지 않습니다. 모델은 잘못되었는지 말해 다시 시도 할 수 있습니다.</li>
</ul>
<p><code>AiModule</code>은 <code>NotesTools</code>를 <code>NotesModule</code> 프로바이더로 등록하여 애플리케이션의 모든 모듈의 에이전트 기능을 찾습니다.</p>
<h2 id="stream-the-answer">답을 스트림합니다.</h2>
<p><code>ChatService</code>은 대화를 주장하고 모델을 역사와 새로운 질문을 보내고 스트림으로 답을 반환합니다.</p>
<pre data-lang='typescript title="src/chat/chat.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { AiModelError, AiService } from '@nestjs/ai';
import type { ModelMessage } from 'ai';
import { NotesTools } from '../notes/notes.tools.js';
import { ANSWER_TIMEOUT_MS, ConversationsService } from './conversations.service.js';

const instructions =
  "You are the assistant of a notes app. Answer from the user's notes: search them before you answer " +
  'a question about them, and say so when nothing matches. Save a note only when the user asks you to. ' +
  'Keep answers short.';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    private readonly ai: AiService,
    private readonly conversationsService: ConversationsService,
  ) {}

  /** Streams the answer to \`text\` as the AI SDK's UI message stream, and saves the turn once it's complete. */
  async answer(userId: string, conversationId: string, text: string, request: unknown): Promise&lt;Response&gt; {
    await this.conversationsService.claim(userId, conversationId);
    try {
      return await this.stream(conversationId, text, request);
    } catch (error) {
      await this.conversationsService.release(conversationId);
      throw error;
    }
  }

  private async stream(conversationId: string, text: string, request: unknown): Promise&lt;Response&gt; {
    const question: ModelMessage = { role: 'user', content: text };
    const history = await this.conversationsService.history(conversationId);
    const answer = this.ai.streamText({
      label: 'chat',
      instructions,
      messages: [...history, question],
      tools: [NotesTools],
      // The agent functions run as the user who sent the request.
      caller: { request },
      abortSignal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
    });

    // When the call ends, the whole turn is saved; when it fails or is cancelled, none of it is.
    const settled = answer.responseMessages
      .then(
        (added) =&gt; this.conversationsService.saveTurn(conversationId, [question, ...added]),
        () =&gt; this.conversationsService.release(conversationId),
      )
      .catch((error: unknown) =&gt; this.logger.error(\`Could not save the turn of \${conversationId}\`, error));

    const response = answer.toUIMessageStreamResponse({
      errorText: (error) =&gt;
        error instanceof AiModelError ? 'The assistant is unavailable. Try again in a minute.' : 'Something went wrong.',
    });
    // The stream ends once the turn is saved, so the client's next message finds it in the history.
    const body = response.body!.pipeThrough(new TransformStream({ flush: () =&gt; settled }));
    return new Response(body, response);
  }
}</code></pre>
<ul>
<li><code>streamText()</code>은 한 번에 호출을 시작하고 반환합니다. <code>tools</code>는 <code>NotesTools</code>의 모델 모든 에이전트 기능을 제공하며 <code>caller</code>는 에이전트 함수가 사용자를 어떻게 알 수 있는지 요청을 전달합니다.</li>
<li><code>abortSignal</code>은 <code>ANSWER_TIMEOUT_MS</code>보다 더 긴 작동을 끝냅니다. 그 결과, 그보다 더 안전한 청구를 만드는 것이 무엇인지입니다.</li>
<li><code>toUIMessageStreamResponse()</code>은 AI SDK의 UI 메시지 스트림 프로토콜에서 서버 일관성 이벤트의 웹 표준 <code>Response</code>로 응답을 반환하며, 헤더 <code>x-accel-buffering: no</code>와 함께 nginx를 버퍼하지 않습니다. 15 초 후에 펑크없이, 도구가 작동하면서 <code>: keep-alive</code> 댓글을 보내므로 프록시가 idle과 연결이 닫지 않습니다.</li>
<li>호출이 종료되면, 턴은 <code>responseMessages</code>에서 저장됩니다. 실패하거나 취소되면 대화가 자유롭고, 차례의 아무것도 유지됩니다. 브라우저는 여전히 질문을 보여 주며 다시 보낼 수 있습니다.</li>
<li><strong>스트림은 한 번 수행됩니다.</strong> <code>TransformStream</code>의 <code>flush()</code>는 회전이 저장 될 때까지 스트림의 끝을 보유합니다. 이 없으면, 스트림은 곧 모델의 마무리로 끝나고, 저장하기 전에 순간, 그리고 다음 메시지를 즉시 보낼 클라이언트는 409, 또는 마지막 회전없이 역사를 얻을 수 있습니다.</li>
</ul>
<p>핸들러는 <code>Response</code>을 반환하고 Nest는 모델이 (오름 응답 참조)를 작성하는 것과 같이 보냅니다. 브라우저가 꺼지면 Nest는 응답의 몸을 취소합니다. <code>pipeThrough()</code>를 <code>streamText()</code> 스트림으로 이동하고 모델 통화와 <code>signal</code>를 실행하는 모든 에이전트 기능으로 제거하면 아무도 읽을 수없는 답변에 대한 지불이 없습니다 (클라이언트 차단 참조). <a href="#/http/streaming-responses">↗ 응답 스트리밍</a> <a href="#/http/streaming-responses#client-disconnection">↗ Client disconnection</a></p>
<p>응답의 상태, 200, 스트림이 시작될 때, 그래서 스트림에 브라우저에 도달하지 않는 모델 호출: <code>error</code> 펑크, 텍스트 <code>errorText</code>가 제공. <code>AiModelError</code>는 프로바이더가 다운되기 때문에 모든 시도가 실패하거나, 과거의 재량에 따라 유지되거나 API 키를 거부하므로 사용자는 다시 시도하도록 요청됩니다. 다른 <code>error</code>, 그 예산을 보냈다 대답과 같은, 서버에 대해 아무것도하지 않는 메시지를 가져옵니다. AI 장의 <code>pipeUIMessageStreamToResponse()</code>는 대신 첫 번째 펑크를 기다립니다. 예외 필터는 <code>error</code> 상태와 초기 실패에 응답 할 수 있지만, 최종 전에 턴을 저장하지 않는 응답 자체를 종료합니다.</p>
<p>컨트롤러:</p>
<pre data-lang='typescript title="src/chat/chat.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, Req, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { NodeRequest } from '@nestjs/platform-node';
import { z } from 'zod';
import { ChatThrottlerGuard } from './chat-throttler.guard.js';
import {
  createConversationSchema,
  sendMessageSchema,
  type CreateConversationDto,
  type SendMessageDto,
} from './chat.schemas.js';
import { ChatService } from './chat.service.js';
import { ConversationsService } from './conversations.service.js';

const conversationId = { schema: z.uuid() };

@Controller('conversations')
export class ChatController {
  constructor(
    private readonly conversationsService: ConversationsService,
    private readonly chatService: ChatService,
  ) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createConversationSchema }) dto: CreateConversationDto) {
    return this.conversationsService.create(userId, dto.title);
  }

  @Get()
  findAll(@CurrentUser('id') userId: string) {
    return this.conversationsService.findAll(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', conversationId) id: string) {
    return this.conversationsService.findOne(userId, id);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('id', conversationId) id: string) {
    return this.conversationsService.remove(userId, id);
  }

  // Answers with a stream of server-sent events, which Nest sends as the model writes them.
  @Post(':id/messages')
  @UseGuards(ChatThrottlerGuard)
  send(
    @CurrentUser('id') userId: string,
    @Param('id', conversationId) id: string,
    @Body({ schema: sendMessageSchema }) { text }: SendMessageDto,
    @Req() request: NodeRequest,
  ) {
    return this.chatService.answer(userId, id, text, request);
  }
}</code></pre>
<p>채팅 모듈은 컨트롤러를 등록하고 대화를 유지하고 에이전트를 실행하는 서비스:</p>
<pre data-lang='typescript title="src/chat/chat.module"'><code>import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller.js';
import { ChatService } from './chat.service.js';
import { ConversationsService } from './conversations.service.js';

@Module({
  controllers: [ChatController],
  providers: [ConversationsService, ChatService],
})
export class ChatModule {}</code></pre>
<blockquote>
<p>핸들러의 <code>Response</code>을 <code>@nestjs/core</code> 12.4.0 이상으로 반환합니다. 그 상태는 항상 <code>Response</code>의 자체이므로 <code>POST</code> 경로는 201보다 200을 응답하며 <code>@HttpCode()</code>는 그 효과가 없습니다.</p>
</blockquote>
<h3 id="in-the-browser">브라우저에서</h3>
<p><code>useChat()</code> 에서 <code>@ai-sdk/react</code> 이 스트림을 읽는 것과 같이 AI 장 (브라우저로 스트리밍 참조). 기본적으로 전체 대화를 게시합니다. 이 서버는 대화를 유지하므로 <code>useChat()</code>을 전송하여 새 메시지의 텍스트를 혼자 보냅니다. <a href="#/ai/agents#streaming-to-the-browser">↗ Streaming to the browser</a></p>
<pre data-lang="typescript"><code>import { DefaultChatTransport } from 'ai';

const transport = new DefaultChatTransport({
  api: \`/conversations/\${conversationId}/messages\`,
  headers: { Authorization: \`Bearer \${accessToken}\` },
  // The server keeps the history: send the new message's text alone.
  prepareSendMessagesRequest: ({ messages }) =&gt; ({
    body: {
      text: messages
        .at(-1)!
        .parts.filter((part) =&gt; part.type === 'text')
        .map((part) =&gt; part.text)
        .join(''),
    },
  }),
});</code></pre>
<p>답변은 한 메시지로 도착하며, 그 부품은 텍스트를 잡고 도구 검색 노트 부품으로 도구 호출을 호출하며 입력 및 출력을 출력합니다. 과거 대화를 보여주기 위해, <code>GET /conversations/:id</code>에서 읽으십시오.</p>
<h2 id="limit-each-user">각 사용자의 제한</h2>
<p>각 메시지 비용 모델 통화, 그래서 제한 얼마나 많은 각 사용자 전송. IP 주소 당 한도, 서명 경로에 한 것과 같은, 사무실의 주소 뒤에 모든 사람 중 하나를 공유하고, 단일 사용자 지출을하자. <code>chat</code> throttler 정의는 사용자 당 <code>AppModule</code> 카운트, 30 메시지는 사용자의 id를 추적기로 사용합니다. <a href="#/security/rate-limiting#multiple-throttler-definitions">↗ throttler definition</a></p>
<p>Global <code>ThrottlerGuard</code>은 검증된 토큰을 사용하여 요청을 계산할 수 있는 인증 가드 전에 실행되지만, 실행할 때 사용자가 아직 알려지지 않습니다. 그래서 <code>chat</code>를 건너 뛰고, <code>skipIf</code>는 사용자를 찾을 수 없으며 <code>chat</code> 경로에 대한 가드가 인증 후 계산됩니다.</p>
<pre data-lang='typescript title="src/chat/chat-throttler.guard"'><code>import { Injectable } from '@nestjs/common';
import { ThrottlerGuard, type ThrottlerRequest } from '@nestjs/throttler';

/**
 * Counts the \`chat\` limit per signed-in user. Bound to the chat route, it runs after the global
 * guards, authentication's included, so the user is known; the global throttler guard skips
 * \`chat\` (it runs before authentication), and this one counts nothing else.
 */
@Injectable()
export class ChatThrottlerGuard extends ThrottlerGuard {
  protected async handleRequest(requestProps: ThrottlerRequest): Promise&lt;boolean&gt; {
    return requestProps.throttler.name === 'chat' ? super.handleRequest(requestProps) : true;
  }
}</code></pre>
<p><code>@UseGuards(ChatThrottlerGuard)</code>는 글로벌 가드 후 노선이 실행됩니다. 가드는 세계 가드가 이미 다른 정의를 계산했기 때문에 <code>chat</code> 만 계산합니다. 1 시간 내에 31st 메시지는 <code>Retry-After-chat</code> 헤더가 사용자가 다시 보낼 때까지 초 수이며 다른 사용자가 영향을받지 못합니다.</p>
<p>캡과 예산으로,이 한 사용자가 한 시간에서 지출 할 수 있는 것을 경계 : 30 답변, 대부분의 1,000 출력 토큰에서 가장 다섯 가지 모델 통화의 각, 그리고 아무도 한 번 모델 통화를 시작하지 않는 한 60,000 토큰을 사용했습니다.</p>
<blockquote>
<p><strong>Hint</strong> 기본적으로 메모리의 throttler 카운트, 그래서 API의 각 인스턴스는 30 메시지가 자신의 시간. 하나 이상의 인스턴스와 함께, 공유 저장을 사용합니다. <a href="#/security/rate-limiting#storages">↗ storage</a></p>
</blockquote>
<h2 id="try-it">그것을 시도한다.</h2>
<p><code>.env</code>에서 <code>AI_MODEL=fake</code>과 함께 애플리케이션을 시작합니다. 아래 답변은 가짜 모델의이며 도구 통화는 하나의 스크립트입니다. 다른 모든 것은 애플리케이션입니다.</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>등록 및 몇 가지 메모 (토큰 및 응답 기관은 여기와 아래 단축됩니다)를 작성:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Buy milk","body":"Oat milk, 2 litres"}'
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Dentist on Tuesday","body":"9:00, and ask about the milk teeth"}'
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Book club","body":"Finish chapter 3"}'</code></pre>
<p>대화를 시작, 그리고 요청. <code>-N</code>는 컬의 버퍼링을 해제하므로, 서버가 전송한 것처럼 이벤트가 나타납니다. 도구 호출, 도구가 반환된 것, 그 다음 대답, 한 번에 단어:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/conversations -H "$ADA" --json '{"title":"Errands"}'
{"id":"a399d467-1c20-4927-9361-365e90dee98a","ownerId":"861e2960-fd51-4e00-aa97-6fa35d805417","title":"Errands","answeringUntil":null,"createdAt":"2026-11-19T22:14:15.991Z","updatedAt":"2026-11-19T22:14:15.991Z"}
$ curl -N -i localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$ADA" --json '{"text":"What did I write about milk?"}'
HTTP/1.1 200 OK
X-RateLimit-Limit-chat: 30
X-RateLimit-Remaining-chat: 29
content-type: text/event-stream; charset=utf-8
x-accel-buffering: no
x-vercel-ai-ui-message-stream: v1

data: {"type":"start"}

data: {"type":"start-step"}

data: {"type":"tool-input-available","toolCallId":"call-1","toolName":"search-notes","input":{"query":"milk"}}

data: {"type":"tool-output-available","toolCallId":"call-1","output":[{"id":"def5fe96-8183-4db4-aa7e-e37a6a95dcc0","title":"Dentist on Tuesday","body":"9:00, and ask about the milk teeth","updatedAt":"2026-11-19T22:14:15.960Z"},{"id":"9e1ac526-c3b4-46b1-8941-fef441506ddc","title":"Buy milk","body":"Oat milk, 2 litres","updatedAt":"2026-11-19T22:14:15.942Z"}]}

data: {"type":"finish-step"}

data: {"type":"start-step"}

data: {"type":"text-start","id":"text-0"}

data: {"type":"text-delta","id":"text-0","delta":"Your "}

data: {"type":"text-delta","id":"text-0","delta":"notes "}

data: {"type":"text-delta","id":"text-0","delta":"mention "}

...

data: {"type":"text-delta","id":"text-0","delta":"milk\\"."}

data: {"type":"text-end","id":"text-0"}

data: {"type":"finish-step"}

data: {"type":"finish","finishReason":"stop"}

data: [DONE]</code></pre>
<p>검색은 우유를 언급하는 두 가지 메모를 찾았습니다. 제목이나 몸에서, 그리고 3 번째를 왼쪽. 두 개의 메시지는 같은 순간에 하나의 대화로 보내, 여기에 두 개의 컬 명령이 함께 시작, 하나의 답변과 하나의 409을 얻을:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$ADA" --json '{"text":"And the book club?"}'
{"message":"The assistant is still answering in this conversation","error":"Conflict","statusCode":409}</code></pre>
<p>각 응답 메시지는 차례로 저장됩니다. 질문, 도구 통화, 도구의 결과 및 대답, 순서:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a -H "$ADA"
{"id":"a399d467-...","title":"Errands","answeringUntil":null,...,"messages":[{"role":"user","content":"What did I write about milk?","createdAt":"2026-11-19T22:14:16.753Z"},{"role":"assistant","content":[{"type":"tool-call","input":{"query":"milk"},"toolName":"search-notes","toolCallId":"call-1"}],...},{"role":"tool","content":[{"type":"tool-result","output":{"type":"json","value":[...]},"toolName":"search-notes","toolCallId":"call-1"}],...},{"role":"assistant","content":[{"text":"Your notes mention it in \\"Dentist on Tuesday\\", \\"Buy milk\\".","type":"text"}],...},{"role":"user","content":"And the book club?",...},...]}</code></pre>
<p>또 다른 사용자는 Ada의 대화에 대해 404을 얻고, 읽고 그것을 보내도록합니다.</p>
<pre data-lang="bash"><code>$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$BOB" --json '{"text":"Hi"}'
{"message":"Conversation not found","error":"Not Found","statusCode":404}</code></pre>
<p>30 시간 안에 메시지가 끝난 후, Ada의 다음 하나는 429을 가져옵니다. 대화를 삭제하는 것은 메시지 삭제:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$ADA" --json '{"text":"One more about milk?"}'
HTTP/1.1 429 Too Many Requests
Retry-After-chat: 3600
{"statusCode":429,"message":"ThrottlerException: Too Many Requests"}
$ curl -X DELETE localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a -H "$ADA"
$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a -H "$ADA"
{"message":"Conversation not found","error":"Not Found","statusCode":404}</code></pre>
<h2 id="test-it">테스트</h2>
<p>최종 테스트는 실제 <code>AppModule</code>을 부팅, <code>FakeModel</code>가 구성 된 모델의 장소에. <code>overrideModels()</code> <code>@nestjs/ai/testing</code>에서 이름을 바꾸고 정의의 나머지를 유지하십시오. <code>maxOutputTokens</code>, timeouts 및 retries (최종 테스트에서 오버레이닝 모델을 참조하십시오). 에이전트 기능은 실제 실행, 그들의 가드와 함께, 연결 풀을 통해 실제 PostgreSQL 서버에서, 두 대화의 정말 경주 주장. 그리고 애플리케이션은 포트에 들린다, 테스트가 그들이 스트림으로 답변을 읽기 때문에, <code>app.inject()</code>을 끊고, 한 번에 전체 응답을 다시 한 번에 손을 다시, 할 수 없습니다. <a href="#/ai/testing#overriding-models-in-end-to-end-tests">↗ Overriding models in end-to-end tests</a></p>
<p>테스트 구성은 <code>AI_MODEL</code>에서 <code>fake</code>로 설정하므로 테스트는 API 키가 필요하지 않습니다.</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      // The tests put fake models in place of this one: no API key needed.
      AI_MODEL: 'fake',
    },
  },
});</code></pre>
<p>테스트 기호 사용자, 스크립트 가짜 모델의 답변, 도구, 스트림, abort, 역사 예산 및 한계를 확인:</p>
<pre data-lang='typescript title="test/chat.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { FakeModel, overrideModels, providerError } from '@nestjs/ai/testing';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { conversations } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so two messages sent at once really race.
const url = process.env.TEST_DATABASE_URL;

type Chunk = { type: string; [key: string]: any };

describe.skipIf(!url)('Chat API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 10 }) });
  const model = new FakeModel();
  let app: NestNodeApplication;
  let baseUrl: string;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, refresh_tokens CASCADE\`);
    const moduleRef = await overrideModels(Test.createTestingModule({ imports: [AppModule] }), { default: model })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // A real server: the tests read the answer chunk by chunk, and hang up mid-answer.
    await app.listen(0);
    baseUrl = await app.getUrl();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, with a note, and returns the headers that authenticate as them. */
  async function signUp(email: string, note = { title: 'Buy milk', body: 'Oat milk, 2 litres' }) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user signs up from their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    const headers = { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    const created = await app.inject({ method: 'POST', url: '/notes', headers, payload: note });
    return { headers, noteId: created.json&lt;{ id: string }&gt;().id };
  }

  async function startConversation(headers: Record&lt;string, string&gt;) {
    const res = await app.inject({ method: 'POST', url: '/conversations', headers, payload: {} });
    return res.json&lt;{ id: string }&gt;().id;
  }

  function send(headers: Record&lt;string, string&gt;, conversationId: string, text: string, signal?: AbortSignal) {
    return fetch(\`\${baseUrl}/conversations/\${conversationId}/messages\`, {
      method: 'POST',
      headers: { ...headers, 'content-type': 'application/json' },
      body: JSON.stringify({ text }),
      signal,
    });
  }

  /** The server-sent events of a response, as UI message chunks, read as they arrive. */
  async function* events(response: Response): AsyncGenerator&lt;Chunk&gt; {
    const decoder = new TextDecoder();
    let buffer = '';
    for await (const bytes of response.body!) {
      buffer += decoder.decode(bytes, { stream: true });
      let end: number;
      while ((end = buffer.indexOf('\\n\\n')) !== -1) {
        const event = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        if (event.startsWith('data: {')) {
          yield JSON.parse(event.slice('data: '.length));
        }
      }
    }
  }

  async function readAll(response: Response) {
    const chunks: Chunk[] = [];
    for await (const chunk of events(response)) {
      chunks.push(chunk);
    }
    return chunks;
  }

  const textOf = (chunks: Chunk[]) =&gt;
    chunks
      .filter((chunk) =&gt; chunk.type === 'text-delta')
      .map((chunk) =&gt; chunk.delta)
      .join('');

  it("answers from the user's own notes, and saves the turn", async () =&gt; {
    const ada = await signUp('ada@example.com');
    await signUp('bob@example.com', { title: 'Milk for the cat', body: "Bob's note" });
    const conversationId = await startConversation(ada.headers);
    model.reply({ toolCalls: [{ name: 'search-notes', input: { query: 'milk' } }] }, (call) =&gt; {
      const notes = call.toolResults[0].output as Array&lt;{ title: string }&gt;;
      return \`You have \${notes.length} note: \${notes[0].title}.\`;
    });

    const response = await send(ada.headers, conversationId, 'What did I write about milk?');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/event-stream');
    const chunks = await readAll(response);

    // Bob's note matches too, and the tool never saw it.
    const output = chunks.find((chunk) =&gt; chunk.type === 'tool-output-available')?.output;
    expect(output).toEqual([expect.objectContaining({ title: 'Buy milk' })]);
    expect(textOf(chunks)).toBe('You have 1 note: Buy milk.');
    expect(model.lastCall?.options.maxOutputTokens).toBe(1000);

    // The stream ended once the turn was saved: a message sent right away gets the history.
    model.reply('Anything else?');
    const next = await send(ada.headers, conversationId, 'Thanks!');
    expect(next.status).toBe(200);
    await readAll(next);
    expect(model.lastCall?.options.prompt.map((message) =&gt; message.role)).toEqual([
      'system',
      'user',
      'assistant',
      'tool',
      'assistant',
      'user',
    ]);
  });

  it('runs the tools as the signed-in user only', async () =&gt; {
    const carol = await signUp('carol@example.com');
    const dave = await signUp('dave@example.com', { title: "Dave's diary", body: 'Private' });
    const conversationId = await startConversation(carol.headers);
    model.reply(
      { toolCalls: [{ name: 'read-note', input: { noteId: dave.noteId } }] },
      { toolCalls: [{ name: 'create-note', input: { title: 'Call mum' } }] },
      'Saved.',
    );

    await readAll(await send(carol.headers, conversationId, \`Read note \${dave.noteId}, then remind me to call mum\`));

    // Dave's note is as missing as one that doesn't exist.
    expect(model.calls.at(-2)?.toolResults).toEqual([
      expect.objectContaining({ toolName: 'read-note', output: 'Note not found' }),
    ]);
    const notes = await app.inject({ method: 'GET', url: '/notes', headers: carol.headers });
    expect(notes.json().map((note: { title: string }) =&gt; note.title)).toEqual(['Call mum', 'Buy milk']);
  });

  it('streams the answer as the model writes it', async () =&gt; {
    const { headers } = await signUp('erin@example.com');
    const conversationId = await startConversation(headers);
    model.reply({ text: 'One two three four five', chunkDelay: 100 });

    const arrivals: number[] = [];
    for await (const chunk of events(await send(headers, conversationId, 'Count to five'))) {
      if (chunk.type === 'text-delta') {
        arrivals.push(performance.now());
      }
    }

    expect(arrivals).toHaveLength(5);
    // Each word arrived on its own, about 100 ms after the one before.
    expect(arrivals[4] - arrivals[0]).toBeGreaterThan(300);
  });

  it('aborts the model call when the client goes away', async () =&gt; {
    const { headers } = await signUp('frank@example.com');
    const conversationId = await startConversation(headers);
    model.reply({ text: 'A long answer that nobody reads to its end', chunkDelay: 200 });
    const client = new AbortController();

    const response = await send(headers, conversationId, 'Tell me a long story', client.signal);
    for await (const chunk of events(response)) {
      if (chunk.type === 'text-delta') {
        break;
      }
    }
    client.abort(); // the browser tab closes
    await vi.waitFor(() =&gt; expect(model.lastCall?.options.abortSignal?.aborted).toBe(true));

    // Nothing of the turn was kept, and the conversation takes the next message.
    await vi.waitFor(async () =&gt; {
      const saved = await app.inject({ method: 'GET', url: \`/conversations/\${conversationId}\`, headers });
      expect(saved.json()).toMatchObject({ answeringUntil: null, messages: [] });
    });
    model.reply('Here is a shorter one.');
    const next = await send(headers, conversationId, 'A shorter one, then');
    expect(textOf(await readAll(next))).toBe('Here is a shorter one.');
  });

  it('answers one message at a time per conversation', async () =&gt; {
    const { headers } = await signUp('grace@example.com');
    const conversationId = await startConversation(headers);
    // One answer: only one of the messages reaches the model.
    model.reply({ text: 'First', delay: 200 });

    // Open the pool's connections first, so no request waits for one: they all race.
    await Promise.all(Array.from({ length: 10 }, () =&gt; db.execute(sql\`select pg_sleep(0.05)\`)));
    const responses = await Promise.all(
      Array.from({ length: 10 }, () =&gt;
        app.inject({ method: 'POST', url: \`/conversations/\${conversationId}/messages\`, headers, payload: { text: 'Hi' } }),
      ),
    );

    expect(responses.map((res) =&gt; res.statusCode).sort()).toEqual([200, ...Array(9).fill(409)]);

    // A claim left behind by a process that died, past its time, is taken over.
    await db
      .update(conversations)
      .set({ answeringUntil: new Date(Date.now() - 1_000) })
      .where(eq(conversations.id, conversationId));
    model.reply('Back.');
    expect(textOf(await readAll(await send(headers, conversationId, 'Still there?')))).toBe('Back.');
  });

  it('sends the model the latest history that fits the budget, from a question', async () =&gt; {
    // Every search returns this note: about 2,500 tokens per turn.
    const { headers } = await signUp('heidi@example.com', { title: 'Long', body: 'x'.repeat(10_000) });
    const conversationId = await startConversation(headers);
    for (let turn = 1; turn &lt;= 4; turn++) {
      model.reply({ toolCalls: [{ name: 'search-notes', input: { query: 'long' } }] }, 'Found it.');
      await readAll(await send(headers, conversationId, \`Question \${turn}\`));
    }
    model.reply('Done.');

    await readAll(await send(headers, conversationId, 'Question 5'));

    const prompt = model.lastCall!.options.prompt;
    // The first turn didn't fit, and the history starts at a question, never at a tool result.
    expect(prompt[1].role).toBe('user');
    const questions = prompt.filter((message) =&gt; message.role === 'user').map((message) =&gt; message.content);
    expect(JSON.stringify(questions)).not.toContain('Question 1');
    expect(JSON.stringify(questions)).toContain('Question 2');
  });

  it('retries an overloaded provider, and tells the user when it fails', async () =&gt; {
    const { headers } = await signUp('ivan@example.com');
    const conversationId = await startConversation(headers);
    const unavailable = { type: 'error', errorText: 'The assistant is unavailable. Try again in a minute.' };
    // Overloaded, then answers: retried.
    model.reply(providerError(529), 'Back again.');
    expect(textOf(await readAll(await send(headers, conversationId, 'Hello?')))).toBe('Back again.');

    // A revoked API key: not retried, and the stream says so.
    model.reply(providerError(401, { message: 'Invalid API key' }));
    const refused = await send(headers, conversationId, 'Are you there?');
    expect(refused.status).toBe(200);
    expect(await readAll(refused)).toContainEqual(unavailable);

    // A stream that breaks after its first words ends with the same error.
    model.reply({ text: 'Your notes say', streamError: providerError(500) });
    const broken = await readAll(await send(headers, conversationId, 'What do my notes say?'));
    expect(textOf(broken)).toBe('Your notes say');
    expect(broken.at(-1)).toEqual(unavailable);

    // Only the answered turn was kept.
    const saved = await app.inject({ method: 'GET', url: \`/conversations/\${conversationId}\`, headers });
    expect(saved.json()).toMatchObject({ answeringUntil: null });
    expect(saved.json().messages).toHaveLength(2);
  });

  it('limits how many messages each user sends', async () =&gt; {
    const { headers } = await signUp('ken@example.com');
    const conversationId = await startConversation(headers);
    model.reply(...Array.from({ length: 30 }, () =&gt; 'OK.'));
    for (let i = 0; i &lt; 30; i++) {
      await readAll(await send(headers, conversationId, \`Message \${i}\`));
    }

    const limited = await send(headers, conversationId, 'One more');
    expect(limited.status).toBe(429);
    expect(limited.headers.get('retry-after-chat')).toBeTruthy();

    // Another user isn't limited by Ken's messages.
    const other = await signUp('lena@example.com');
    model.reply('Hi Lena.');
    expect((await send(other.headers, await startConversation(other.headers), 'Hi')).status).toBe(200);
  });
});</code></pre>
<ul>
<li><code>FakeModel</code>은 <code>reply()</code>와 각 테스트 요구 사항을 쿼리 할 수 있는 모든 테스트에 대해 제공합니다. 답을 남긴 테스트는 다음 테스트에 익숙하지 않은 손을 남긴다. 그래서 레이스 테스트는 하나의 대답을 큐 웁니다. 10 메시지 중 하나만이 모델에 도달합니다.</li>
<li><strong>레이스 테스트는 풀의 연결을 먼저 엽니다.</strong> 그렇지 않으면 첫 번째 요청은 풀이 열리고, 다른 사람들이 새로운 것을 기다릴 때, 그들은 도착하기 전에 대화를 주장합니다. 그 후, 그 사망 한 과정으로 청구를 다시 한 번, 다음 메시지가 계속됩니다.</li>
<li><code>model.lastCall</code>은 모델이 전송 된 것 : <code>options.prompt</code>는 역사와 질문이며 프로바이더가 그들에게 얻을 것, <code>options.maxOutputTokens</code> 캡. 도구의 실패는 다음 호출의 <code>toolResults</code>, 모델이 그것을 읽는 것처럼.</li>
<li><code>providerError()</code>은 HTTP 상태에 대한 프로바이더 패키지가 던져집니다 (<a href="#/ai/testing#retries-timeouts-and-fallback">Retries, timeouts 및 fallback</a> 참조). 401는 재조합되지 않으며, 529는 두 번째로의 백오프가 끝나기 때문에 테스트가 그 길게 기다립니다.</li>
</ul>
<p>자신의 데이터베이스에 대해 실행, 다른 후 하나의 파일, 모두 truncate 테이블 이후:</p>
<pre data-lang="bash"><code>$ docker exec assistant-db psql -U postgres -c "CREATE DATABASE assistant_test"
$ TEST_DATABASE_URL=postgres://postgres:assistant@localhost:5432/assistant_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  13 passed (13)</code></pre>
<p><code>claim()</code>의 조건 <code>UPDATE</code>을 읽으려면 JavaScript와 쓰기에 체크하고 대화 당 한 번에 "문서에 한 메시지가 실패합니다. 10 메시지의 5 또는 6은 주장을 과거에 얻습니다. <code>preventCancel: true</code>를 <code>pipeThrough()</code>로 전달하므로, 래퍼에서 취소 중지, "고객이 꺼질 때 모델 통화를 정렬" 실패 : 모델 통화는 결코 낙관되지 않습니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 특히 조수에 대한: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li>플랫폼의 비밀 저장소에 <code>ANTHROPIC_API_KEY</code>을 유지, 실행 시간에 주입, 그리고 <code>NODE_ENV</code>를 <code>production</code> 설정, 가짜 모델을 거부.</li>
<li><strong>스트림을 통해.</strong> API 앞에 프록시 또는 로드밸런서는 <code>text/event-stream</code> 응답을 전달해야 하며, 응답이 길어지는 만큼 연결이 열려 있어야 합니다. <code>x-accel-buffering</code> 헤더는 nginx를 커버하고, 15 초 이상의 유지 보수적 인 의견 커버 요원 타임 아웃을 다룹니다. 채팅 경로에 <a href="#/http/compression">압축</a> 미들웨어를 넣지 마십시오: 버퍼.</li>
<li>throttler의 저장을 한 번 이상 실행하면 하나 이상의 인스턴스를 실행하거나 각 사용자가 30 메시지가 한 시간마다 허용됩니다.</li>
<li>각 사용자 지출에 대한 미터. 모델에게 <code>pricing</code>을 제공하고, 통화 <code>onUsage</code> (사용, 비용 및 예산 참조)과 사용자 당 각 통화의 사용 이벤트를 기록합니다. <a href="#/ai/models#usage-cost-and-budgets">↗ Usage, cost and budgets</a></li>
<li><strong>긴 대화가 살아가는 방법을 결정합니다.</strong> 반환된 도구가 무엇인지, 그래서 삭제 된 메모는 삭제 될 때까지 그것을 읽는 대화에서 유지. 보존 기간을 과거에 대화를 삭제하고 사용자 요청시.</li>
<li><strong>사용자가 어떤 방향으로 할 수 있는 도구 유지.</strong> 사용자 또는 어디에서나 과거에 기록된 메모에 텍스트는 모델에 도달하고 스티어링 할 수 있습니다. 도구는 사용자로서 실행되므로 최악의 사용자가 할 수 있는 것은 할 수 있습니다. 데이터를 파괴하는 도구를 떠나거나, 튼튼한 에이전트가 수행 한 사람의 승인을 기다립니다. <a href="#/ai/agents#durable-agent-runs">↗ Durable agent runs</a></li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 요청의 추적에서 모델 프로바이더에게 모든 통화를 기록하고 모델, 입력, 출력 및 캐시 된 토큰과 스트림을 첫 번째 이벤트로합니다. 신속한 및 답변은 Observe (<a href="#/observability/sdk#model-calls">모델 통화</a> 참조)로 보내지 않습니다. 생산 규칙은 많은 모델이 요청을 호출하는 방법을 경계 할 수 있습니다. <a href="#/observability/production-rules">↗ production rule</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>그들이 의미하는 것에 의해 노트를 찾아, 그들의 말에 의해: <a href="#/ai/embeddings">Embeddings</a>.</li>
<li>MCP 클라이언트와 같은 데스크탑 조수: MCP 클라이언트를 너무 봉사. <a href="#/ai/tools#serving-mcp-clients-too">↗ Serving MCP clients too</a></li>
<li>에이전트가 재시작을 통해 사람의 승인을 기다립니다. <a href="#/ai/agents#durable-agent-runs">튼튼한 에이전트가 실행됩니다.</a></li>
<li>자체에 시험 대리인 기능, 및 구조상 산출: 시험. <a href="#/ai/testing">↗ 테스트</a></li>
<li>생산에 각 요청의 모델 통화를 참조하십시오 : <a href="#/observability/overview">Observability</a>.</li>
</ul>
`,
  en: `<p>Build an AI chatbot backend in Node.js with NestJS: tools that read only the user's own data, answers streamed to the browser, and saved conversations.</p>
<p>The assistant works over a notes API: a signed-in user asks about their notes, the model looks them up with tools that run as that user, and the answer streams to the browser as the model writes it. Calling a model takes a few lines. The work is in what surrounds the call: the model must never read another user's notes, a browser that closes mid-answer must stop the paid call, the history sent to the model must stay within a budget, and a double-clicked send must not start two answers. This tutorial spends its time on those parts.</p>
<p>By the end, the API will:</p>
<ul>
<li>Call a model configured once, from the environment, through <a href="#/ai/overview"><code>@nestjs/ai</code></a>: with timeouts, retries, a cap on the output tokens of each model call, and a token budget for each answer.</li>
<li>Give the model three tools over the notes, which run as the signed-in user and can't reach anyone else's notes.</li>
<li>Stream each answer as server-sent events, in the AI SDK's UI message stream protocol that <code>useChat()</code> reads, and abort the model call when the browser goes away.</li>
<li>Keep conversations in PostgreSQL, answer one message at a time per conversation, and send the model the latest history that fits a budget.</li>
<li>Limit how many messages each user sends per hour.</li>
<li>Run its end-to-end tests, and a development server, with a fake model instead of a provider, so neither needs an API key.</li>
</ul>
<p>It starts from the API of <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a>, which signs users in with access and refresh tokens, validates requests with Zod, and keeps notes in PostgreSQL through Drizzle. This tutorial doesn't explain those parts again.</p>
<p>These are the endpoints, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /notes</code>, <code>GET /notes/:id</code>, <code>POST /notes</code>, <code>PATCH /notes/:id</code>, <code>DELETE /notes/:id</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/ai-chat-backend#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>POST /conversations</code>, <code>GET /conversations</code>, <code>GET /conversations/:id</code>, <code>DELETE /conversations/:id</code></td>
<td><a href="#/tutorials/ai-chat-backend#store-conversations">Store conversations</a></td>
</tr>
<tr>
<td><code>POST /conversations/:id/messages</code></td>
<td><a href="#/tutorials/ai-chat-backend#stream-the-answer">Stream the answer</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-ai-chat-backend">nestjs/example-ai-chat-backend</a>, with its tests and a CI workflow.</p>
</blockquote>
<p>You need Node.js 22 or later and a PostgreSQL server. For real answers you also need an API key of a model provider; this tutorial uses Anthropic's, as the <a href="#/ai/overview">AI chapter</a> does. Every model answer on this page comes from <code>FakeModel</code>, the scripted model of <code>@nestjs/ai/testing</code>: a real model writes different text, and decides for itself which tools to call, but the tools, the stream, the history and the limits around them run the same code.</p>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <code>@nestjs/ai</code>, <code>@nestjs/resilience</code>, whose policies model calls run on, the <a href="https://ai-sdk.dev">AI SDK</a> (<code>ai</code>), and its Anthropic provider:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-assistant --minimal
$ cd notes-assistant
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus @nestjs/ai @nestjs/resilience ai @ai-sdk/anthropic
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/main.ts</code>, <code>src/database/schema.ts</code> and <code>drizzle.config.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code>, <code>src/health/</code> and <code>src/notes/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out the JWT tutorial's <code>drizzle/</code> folder, since this application's first migration comes from its own schema, and <code>test/notes.e2e-spec.ts</code>, which runs on PGlite: this tutorial's tests need a PostgreSQL server. <code>src/config.ts</code>, <code>src/app.module.ts</code> and <code>vitest.config.e2e.ts</code> are shown in full below. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Start a database, and add its URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial. Without an API key, set <code>AI_MODEL=fake</code>, described in the next section:</p>
<pre data-lang="bash"><code>$ docker run -d --name assistant-db -e POSTGRES_PASSWORD=assistant -e POSTGRES_DB=assistant -p 5432:5432 postgres:17</code></pre>
<p>Its URL goes in <code>.env</code>, with the signing secret and the model setting:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:assistant@localhost:5432/assistant
# Generate with: openssl rand -base64 32
JWT_SECRET=
# Either your Anthropic API key...
# ANTHROPIC_API_KEY=
# ...or the scripted model, which needs none (development only).
AI_MODEL=fake</code></pre>
<h2 id="configure-the-model">Configure the model</h2>
<p><code>@nestjs/ai</code> registers models by name, and every call through <code>AiService</code> runs under the timeouts, retries and limits of its model and of the module (see <a href="#/ai/models">Models</a>). Configure the model once, from the environment. The configuration schema gains three variables:</p>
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
    // An Anthropic model id, or \`fake\` for a scripted model that needs no API key.
    AI_MODEL: z.string().min(1).default('claude-opus-5-5'),
    ANTHROPIC_API_KEY: z.string().min(1).optional(),
    // The most output tokens of one model call: an answer makes up to \`maxSteps\` of them.
    AI_MAX_OUTPUT_TOKENS: z.coerce.number().int().min(1).max(8_000).default(1_000),
  })
  .superRefine((env, ctx) =&gt; {
    if (env.AI_MODEL === 'fake' &amp;&amp; env.NODE_ENV === 'production') {
      ctx.addIssue({ code: 'custom', path: ['AI_MODEL'], message: 'The fake model is for development and tests' });
    }
    if (env.AI_MODEL !== 'fake' &amp;&amp; !env.ANTHROPIC_API_KEY) {
      ctx.addIssue({ code: 'custom', path: ['ANTHROPIC_API_KEY'], message: \`Required for the model \${env.AI_MODEL}\` });
    }
  });

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<ul>
<li><code>AI_MODEL</code> is the model's id at Anthropic, <code>claude-opus-5-5</code> unless you set another. <code>fake</code> selects a scripted model, for development and tests, and the schema refuses it in production.</li>
<li><code>ANTHROPIC_API_KEY</code> is required for any other model, so a missing key stops the application at startup rather than at the first question.</li>
<li><code>AI_MAX_OUTPUT_TOKENS</code> caps the output of each model call. An answer makes at most five of them (<code>maxSteps</code> below), so it writes at most five times that.</li>
</ul>
<p>The root module builds the model in a factory, from <code>ConfigService</code>, as <a href="#/ai/overview#async-configuration">Async configuration</a> describes. With the modules this tutorial adds, it is:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { createAnthropic } from '@ai-sdk/anthropic';
import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { AiModule } from '@nestjs/ai';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, hours, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { ChatModule } from './chat/chat.module.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { NotesModule } from './notes/notes.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'notes-assistant',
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
    AiModule.forRootAsync({
      isGlobal: true,
      inject: [ConfigService],
      useFactory: async (config: ConfigService&lt;Env, true&gt;) =&gt; {
        const modelId = config.get('AI_MODEL', { infer: true });
        const model =
          modelId === 'fake'
            ? // Loaded only when configured: production never imports the testing entry point.
              (await import('./chat/fake-model.js')).createFakeModel()
            : createAnthropic({ apiKey: config.get('ANTHROPIC_API_KEY', { infer: true }) })(modelId);
        return {
          models: {
            default: { model, maxOutputTokens: config.get('AI_MAX_OUTPUT_TOKENS', { infer: true }) },
          },
          defaults: {
            timeout: '30s',
            retry: { attempts: 3 },
            // Model calls per answer: the tools' results each take one more.
            maxSteps: 5,
            // Input and output tokens over all the model calls of one answer.
            budget: { maxTokens: 60_000 },
          },
        };
      },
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
      // Per user, on the chat route: counted by ChatThrottlerGuard, once the user is known.
      {
        name: 'chat',
        ttl: hours(1),
        limit: 30,
        skipIf: (context) =&gt; !context.switchToHttp().getRequest().user,
        getTracker: (req) =&gt; req.user.id,
      },
    ]),
    UsersModule,
    AuthModule,
    NotesModule,
    ChatModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><code>isGlobal: true</code> lets the chat module inject <code>AiService</code>.</li>
<li><code>maxOutputTokens</code> in the <code>default</code> model's definition is sent with every model call to it. A model call that reaches it stops there, with the finish reason <code>'length'</code>.</li>
<li><code>defaults</code> apply to every call. An attempt may take 30 seconds, which for a streamed answer is the time until its first chunk. What the provider marks retryable, 408, 409, 429 and 5xx responses and failed connections, gets three attempts, with backoff (see <a href="#/ai/models#retries-timeouts-and-fallback">Retries, timeouts and fallback</a>). <code>maxSteps</code> caps the model calls of one answer: each round of tool results the model reads takes one more. <code>budget</code> stops an answer before its next model call once its model calls have used 60,000 tokens, input and output. It's checked before each model call, so the last one can take an answer a little over (see <a href="#/ai/models#usage-cost-and-budgets">Usage, cost and budgets</a>).</li>
<li>The fake model is imported only when <code>AI_MODEL</code> is <code>fake</code>, so a production process never loads <code>@nestjs/ai/testing</code>.</li>
<li>The throttler's <code>chat</code> definition is explained in <a href="#/tutorials/ai-chat-backend#limit-each-user">Limit each user</a>, and <code>ChatModule</code> in the sections before it.</li>
</ul>
<p>A configuration that can't work stops the application before it serves a request:</p>
<pre data-lang="bash"><code>$ NODE_ENV=production AI_MODEL=fake npm run start
ERROR [ExceptionHandler] Error: Config validation error: AI_MODEL: The fake model is for development and tests
$ AI_MODEL=claude-opus-5-5 npm run start
ERROR [ExceptionHandler] Error: Config validation error: ANTHROPIC_API_KEY: Required for the model claude-opus-5-5</code></pre>
<h3 id="develop-without-an-api-key">Develop without an API key</h3>
<p><code>FakeModel</code> answers each call with what you script, and records the calls it receives (see <a href="#/ai/testing#the-fake-model">The fake model</a>). It's a real language model to the AI SDK, so with it the application runs as it does with a provider: the model's tool calls run the real tools, as the signed-in user, and its answer streams in word-sized chunks. This one searches the notes for the last word of the question, then names the notes it found:</p>
<pre data-lang='typescript title="src/chat/fake-model.ts"'><code>import { FakeModel } from '@nestjs/ai/testing';

/**
 * A scripted model, for development without an API key: it searches the notes for the last word
 * of the question, with the real search-notes tool, then streams the titles it found.
 */
export function createFakeModel() {
  return new FakeModel((call) =&gt; {
    if (call.toolResults.length === 0) {
      const words = call.lastUserMessage?.match(/[\\p{L}\\p{N}]+/gu) ?? ['note'];
      return { toolCalls: [{ name: 'search-notes', input: { query: words[words.length - 1] } }] };
    }
    const found = call.toolResults[0].output;
    if (!Array.isArray(found)) {
      return \`The search failed: \${String(found)}\`;
    }
    const titles = found.map((note: { title: string }) =&gt; \`"\${note.title}"\`).join(', ');
    const text = found.length === 0 ? 'None of your notes mention that.' : \`Your notes mention it in \${titles}.\`;
    return { text, chunkDelay: 40 };
  });
}</code></pre>
<p>The development server, the frontend and the tests then need no API key, and cost nothing.</p>
<h2 id="store-conversations">Store conversations</h2>
<p>The browser could send the whole conversation with each message, as the AI chapter's <a href="#/ai/agents#streaming-to-the-browser">chat route</a> does. The client would then decide what the model reads, tool results included, and could make them up. Here the server keeps each conversation, and the client sends only its new message.</p>
<p>Two tables join the JWT tutorial's schema, which needs <code>bigint</code> and <code>integer</code> in its imports:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import type { ModelMessage } from 'ai';
import { bigint, boolean, index, integer, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
// ...

export const conversations = pgTable(
  'conversations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    // Set while an answer is being written: one answer at a time per conversation.
    answeringUntil: at('answering_until'),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('conversations_owner_id_updated_at_idx').on(table.ownerId, table.updatedAt)],
);

export const messages = pgTable(
  'messages',
  {
    // Increasing, so the messages of a turn keep the order they were inserted in.
    id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
    conversationId: uuid('conversation_id')
      .notNull()
      .references(() =&gt; conversations.id, { onDelete: 'cascade' }),
    // A message as the model reads it: the user's text, the model's answer and tool calls, or the tools' results.
    content: jsonb('content').$type&lt;ModelMessage&gt;().notNull(),
    // An estimate of its size in tokens, which the history is trimmed by.
    tokens: integer('tokens').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('messages_conversation_id_id_idx').on(table.conversationId, table.id)],
);

// ...

export type Note = typeof notes.$inferSelect;
export type Conversation = typeof conversations.$inferSelect;</code></pre>
<ul>
<li><strong>A message is stored as the model reads it</strong>: an AI SDK <code>ModelMessage</code>, in <code>jsonb</code>. That's the user's question, the model's answers and tool calls, and the tools' results, so sending the history is reading the rows back.</li>
<li><strong>The <code>id</code> is an identity column.</strong> The messages of a turn are inserted by one statement, so they share their <code>created_at</code>; their ids keep them in order.</li>
<li><strong><code>tokens</code> is an estimate of each message's size</strong>, about four characters per token, which the history's budget adds up. The exact count is the provider's, and differs by model; the budget leaves room for the difference.</li>
<li><strong><code>answering_until</code> is set while an answer is written</strong>, so that a conversation answers one message at a time.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=chat
$ npx drizzle-kit migrate</code></pre>
<p>The request bodies:</p>
<pre data-lang='typescript title="src/chat/chat.schemas"'><code>import { z } from 'zod';

export const createConversationSchema = z.object({
  title: z.string().trim().min(1).max(200).default('New conversation'),
});
export type CreateConversationDto = z.infer&lt;typeof createConversationSchema&gt;;

export const sendMessageSchema = z.object({
  text: z.string().trim().min(1).max(4_000),
});
export type SendMessageDto = z.infer&lt;typeof sendMessageSchema&gt;;</code></pre>
<p><code>ConversationsService</code> reads and writes conversations, always with their owner in the statement, as <code>NotesService</code> does for notes:</p>
<pre data-lang='typescript title="src/chat/conversations.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { ModelMessage } from 'ai';
import { and, asc, desc, eq, isNull, lt, or, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { conversations, messages, type Conversation } from '../database/schema.js';

/** The most an answer may take, tools included: then its call is aborted, and the conversation freed. */
export const ANSWER_TIMEOUT_MS = 120_000;
/** A claim outlives its answer, so only a process that died mid-answer leaves one behind. */
const CLAIM_SECONDS = ANSWER_TIMEOUT_MS / 1000 + 30;
/** The history sent to the model, at most, in estimated tokens. */
const HISTORY_BUDGET = 8_000;

/** About four characters per token, for English text and JSON: an estimate, not the model's count. */
const estimateTokens = (message: ModelMessage) =&gt; Math.ceil(JSON.stringify(message.content).length / 4);

@Injectable()
export class ConversationsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  async create(ownerId: string, title: string): Promise&lt;Conversation&gt; {
    const [conversation] = await this.db.insert(conversations).values({ ownerId, title }).returning();
    return conversation;
  }

  findAll(ownerId: string): Promise&lt;Conversation[]&gt; {
    return this.db
      .select()
      .from(conversations)
      .where(eq(conversations.ownerId, ownerId))
      .orderBy(desc(conversations.updatedAt))
      .limit(100);
  }

  async findOne(ownerId: string, id: string) {
    const [conversation] = await this.db.select().from(conversations).where(this.owned(ownerId, id));
    if (!conversation) {
      notFound();
    }
    const rows = await this.db
      .select({ content: messages.content, createdAt: messages.createdAt })
      .from(messages)
      .where(eq(messages.conversationId, id))
      .orderBy(asc(messages.id));
    return { ...conversation, messages: rows.map(({ content, createdAt }) =&gt; ({ ...content, createdAt })) };
  }

  async remove(ownerId: string, id: string): Promise&lt;void&gt; {
    const deleted = await this.db
      .delete(conversations)
      .where(this.owned(ownerId, id))
      .returning({ id: conversations.id });
    if (deleted.length === 0) {
      notFound();
    }
  }

  /** Marks the conversation as answering, or throws: 404 if it isn't the owner's, 409 while another answer runs. */
  async claim(ownerId: string, id: string): Promise&lt;void&gt; {
    // One conditional statement: of two messages sent at once, one claims the conversation.
    const claimed = await this.db
      .update(conversations)
      .set({ answeringUntil: sql\`now() + make_interval(secs =&gt; \${CLAIM_SECONDS})\` })
      .where(
        and(
          this.owned(ownerId, id),
          // A claim past its time was left by a process that died mid-answer.
          or(isNull(conversations.answeringUntil), lt(conversations.answeringUntil, sql\`now()\`)),
        ),
      )
      .returning({ id: conversations.id });
    if (claimed.length === 0) {
      const [exists] = await this.db.select({ id: conversations.id }).from(conversations).where(this.owned(ownerId, id));
      if (!exists) {
        notFound();
      }
      throw new ConflictException('The assistant is still answering in this conversation');
    }
  }

  /** The latest messages that fit the budget, starting at a question of the user. */
  async history(id: string): Promise&lt;ModelMessage[]&gt; {
    const rows = await this.db
      .select({ content: messages.content, tokens: messages.tokens })
      .from(messages)
      .where(eq(messages.conversationId, id))
      .orderBy(desc(messages.id))
      .limit(200);
    const kept: ModelMessage[] = [];
    let total = 0;
    for (const { content, tokens } of rows) {
      if (total + tokens &gt; HISTORY_BUDGET) {
        break;
      }
      total += tokens;
      kept.push(content);
    }
    // Cut at a user message: a tool result whose tool call was trimmed away is refused by providers.
    while (kept.length &gt; 0 &amp;&amp; kept[kept.length - 1].role !== 'user') {
      kept.pop();
    }
    return kept.reverse();
  }

  /** Saves a whole turn, the question and everything the call added, and frees the conversation. */
  async saveTurn(id: string, turn: ModelMessage[]): Promise&lt;void&gt; {
    await this.db.transaction(async (tx) =&gt; {
      // One statement for the turn: its messages are stored together, in order, or not at all.
      await tx
        .insert(messages)
        .values(turn.map((content) =&gt; ({ conversationId: id, content, tokens: estimateTokens(content) })));
      await tx
        .update(conversations)
        .set({ answeringUntil: null, updatedAt: new Date() })
        .where(eq(conversations.id, id));
    });
  }

  /** Frees the conversation after an answer that failed or was cancelled. Nothing of the turn is kept. */
  async release(id: string): Promise&lt;void&gt; {
    await this.db.update(conversations).set({ answeringUntil: null }).where(eq(conversations.id, id));
  }

  private owned(ownerId: string, id: string) {
    return and(eq(conversations.id, id), eq(conversations.ownerId, ownerId));
  }
}

function notFound(): never {
  throw new NotFoundException('Conversation not found');
}</code></pre>
<ul>
<li><strong><code>claim()</code> is one conditional <code>UPDATE</code>.</strong> A double-clicked send, or a second tab, posts two messages to one conversation at the same moment. Both would read the same history, both would start a paid model call, and the second answer wouldn't know about the first. PostgreSQL locks the row while it updates it, so of two claims at the same moment, the second waits for the first, then finds <code>answering_until</code> set, changes nothing, and answers 409. An answer is aborted after <code>ANSWER_TIMEOUT_MS</code>, as the next section shows, and a claim lasts 30 seconds longer, so one past its time was left by a process that died mid-answer, and is taken over. A <a href="#/tutorials/ai-chat-backend#test-it">test</a> sends ten messages at once; a claim that reads the row, checks it in JavaScript and then writes it let five or six of them through in every run.</li>
<li><strong><code>history()</code> walks back from the newest message</strong> until the budget is spent, then drops messages from the oldest end until the history starts with a question. A history that started with a tool's result, whose tool call the budget cut off, is refused by providers.</li>
<li><strong><code>saveTurn()</code> inserts the whole turn with one statement</strong>, and frees the conversation in the same transaction. A turn is saved complete or not at all, so the history never holds a question without its answer, or a tool call without its result.</li>
</ul>
<h2 id="give-the-model-tools">Give the model tools</h2>
<p>An agent function is a method of one of your providers that the model may call, with arguments it fills in (see <a href="#/ai/tools">Tools</a>). The assistant gets three, over <code>NotesService</code>, which needs a search for the first:</p>
<pre data-lang='typescript title="src/notes/notes.service"'><code>import { and, desc, eq, ilike, or } from 'drizzle-orm';
// ...

@Injectable()
export class NotesService {
  // ...

  /** The owner's notes whose title or body contains \`query\`, newest first. */
  search(ownerId: string, query: string, limit = 10): Promise&lt;Note[]&gt; {
    const pattern = \`%\${escapeLike(query)}%\`;
    return this.db
      .select()
      .from(notes)
      .where(and(eq(notes.ownerId, ownerId), or(ilike(notes.title, pattern), ilike(notes.body, pattern))))
      .orderBy(desc(notes.updatedAt), desc(notes.id))
      .limit(limit);
  }

  // ...
}

// ...

/** \`%\` and \`_\` in the search are literal characters, not wildcards. */
const escapeLike = (value: string) =&gt; value.replace(/[\\\\%_]/g, (char) =&gt; \`\\\\\${char}\`);</code></pre>
<p>The model picks a tool by its name and description, and fills in the arguments from their <code>.describe()</code> texts:</p>
<pre data-lang='typescript title="src/notes/notes.tools"'><code>import { Injectable } from '@nestjs/common';
import { AgentFunction, type AgentFunctionContext } from '@nestjs/ai';
import { CurrentUser } from '@nestjs/authentication';
import { SkipThrottle } from '@nestjs/throttler';
import { z } from 'zod';
import type { Note } from '../database/schema.js';
import { createNoteSchema, type CreateNoteDto } from './notes.schemas.js';
import { NotesService } from './notes.service.js';

/** What the model reads about a note: no owner, no internal columns. */
const view = ({ id, title, body, updatedAt }: Note) =&gt; ({ id, title, body, updatedAt });

// Global guards run on agent function calls too, and the throttler's would count
// every call of every user as one client: the chat route is limited instead.
@SkipThrottle({ default: true, account: true, chat: true })
@Injectable()
export class NotesTools {
  constructor(private readonly notesService: NotesService) {}

  @AgentFunction({
    name: 'search-notes',
    description: "Search the user's notes for a word or phrase, in titles and bodies. Returns up to 10, newest first.",
    inputSchema: z.object({
      query: z.string().trim().min(1).max(100).describe('A word or phrase to look for, such as "dentist"'),
    }),
  })
  async search({ query }: { query: string }, _ctx: AgentFunctionContext, @CurrentUser('id') userId: string) {
    const found = await this.notesService.search(userId, query);
    return found.map(view);
  }

  @AgentFunction({
    name: 'read-note',
    description: "Read one of the user's notes in full, by its id.",
    inputSchema: z.object({ noteId: z.uuid().describe('The id of a note, from search-notes') }),
  })
  async read({ noteId }: { noteId: string }, _ctx: AgentFunctionContext, @CurrentUser('id') userId: string) {
    // Someone else's note is "Note not found", as on GET /notes/:id.
    return view(await this.notesService.findOne(userId, noteId));
  }

  @AgentFunction({
    name: 'create-note',
    description: 'Save a new note for the user, when they ask you to remember or write something down.',
    inputSchema: createNoteSchema,
  })
  async create(dto: CreateNoteDto, _ctx: AgentFunctionContext, @CurrentUser('id') userId: string) {
    return view(await this.notesService.create(userId, dto));
  }
}</code></pre>
<p>Register the tools in the notes module, next to the service they call:</p>
<pre data-lang='typescript title="src/notes/notes.module"'><code>import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';
import { NotesTools } from './notes.tools.js';

@Module({
  controllers: [NotesController],
  providers: [NotesService, NotesTools],
})
export class NotesModule {}</code></pre>
<ul>
<li><strong>The owner never comes from the model.</strong> No input schema has a user id. <code>@CurrentUser('id')</code> reads the user that the authentication guard loaded for the request the call runs in (see <a href="#/ai/tools#with-nestjsauthentication-and-nestjsauthorization">With @nestjs/authentication and @nestjs/authorization</a>), and <code>NotesService</code> puts it in the <code>WHERE</code> clause of each statement, as for the routes. Whatever id the model passes, it reaches only the user's own notes: someone else's note is <code>Note not found</code>, which the model reads as the tool's error. A note whose text tells the model to do something can make it call a tool, but still only as the same user.</li>
<li><strong>Global guards run on agent function calls too.</strong> That's how authentication reaches them, and it's also why the class skips all three throttler definitions: the global <code>ThrottlerGuard</code> reads an HTTP request that a tool call doesn't have, and counts every tool call of every user as one client. Without it, after 100 tool calls in a minute, across all users, every tool fails with <code>ThrottlerException: Too Many Requests</code>. The chat route is limited per user instead.</li>
<li><strong>The model reads what the methods return</strong>, as JSON. <code>view()</code> leaves out the owner's id, which the model has no use for.</li>
<li><strong><code>create-note</code> reuses the route's schema.</strong> Arguments it refuses never reach the method: the model is told what's wrong, and can try again.</li>
</ul>
<p><code>AiModule</code> finds the agent functions of every module of the application, so registering <code>NotesTools</code> as a provider of <code>NotesModule</code> is all it takes.</p>
<h2 id="stream-the-answer">Stream the answer</h2>
<p><code>ChatService</code> claims the conversation, sends the model the history and the new question, and returns the answer as a stream:</p>
<pre data-lang='typescript title="src/chat/chat.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { AiModelError, AiService } from '@nestjs/ai';
import type { ModelMessage } from 'ai';
import { NotesTools } from '../notes/notes.tools.js';
import { ANSWER_TIMEOUT_MS, ConversationsService } from './conversations.service.js';

const instructions =
  "You are the assistant of a notes app. Answer from the user's notes: search them before you answer " +
  'a question about them, and say so when nothing matches. Save a note only when the user asks you to. ' +
  'Keep answers short.';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    private readonly ai: AiService,
    private readonly conversationsService: ConversationsService,
  ) {}

  /** Streams the answer to \`text\` as the AI SDK's UI message stream, and saves the turn once it's complete. */
  async answer(userId: string, conversationId: string, text: string, request: unknown): Promise&lt;Response&gt; {
    await this.conversationsService.claim(userId, conversationId);
    try {
      return await this.stream(conversationId, text, request);
    } catch (error) {
      await this.conversationsService.release(conversationId);
      throw error;
    }
  }

  private async stream(conversationId: string, text: string, request: unknown): Promise&lt;Response&gt; {
    const question: ModelMessage = { role: 'user', content: text };
    const history = await this.conversationsService.history(conversationId);
    const answer = this.ai.streamText({
      label: 'chat',
      instructions,
      messages: [...history, question],
      tools: [NotesTools],
      // The agent functions run as the user who sent the request.
      caller: { request },
      abortSignal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
    });

    // When the call ends, the whole turn is saved; when it fails or is cancelled, none of it is.
    const settled = answer.responseMessages
      .then(
        (added) =&gt; this.conversationsService.saveTurn(conversationId, [question, ...added]),
        () =&gt; this.conversationsService.release(conversationId),
      )
      .catch((error: unknown) =&gt; this.logger.error(\`Could not save the turn of \${conversationId}\`, error));

    const response = answer.toUIMessageStreamResponse({
      errorText: (error) =&gt;
        error instanceof AiModelError ? 'The assistant is unavailable. Try again in a minute.' : 'Something went wrong.',
    });
    // The stream ends once the turn is saved, so the client's next message finds it in the history.
    const body = response.body!.pipeThrough(new TransformStream({ flush: () =&gt; settled }));
    return new Response(body, response);
  }
}</code></pre>
<ul>
<li><strong><code>streamText()</code> starts the call and returns at once.</strong> <code>tools</code> offers the model every agent function of <code>NotesTools</code>, and <code>caller</code> passes the request, which is how the agent functions know the user.</li>
<li><strong><code>abortSignal</code> ends an answer that runs longer than <code>ANSWER_TIMEOUT_MS</code></strong>, tools included. That's what makes a claim older than it safe to take over.</li>
<li><strong><code>toUIMessageStreamResponse()</code> returns the answer as a web-standard <code>Response</code></strong> of server-sent events, in the AI SDK's UI message stream protocol, with the header <code>x-accel-buffering: no</code>, which tells nginx not to buffer it. After 15 seconds without a chunk, as while a tool works, it sends a <code>: keep-alive</code> comment, so that proxies don't close the connection as idle.</li>
<li><strong>When the call ends, the turn is saved</strong>, from <code>responseMessages</code>. When it fails, or is cancelled, the conversation is freed, and nothing of the turn is kept: the browser still shows the question, and can send it again.</li>
<li><strong>The stream ends once that's done.</strong> The <code>TransformStream</code>'s <code>flush()</code> holds the end of the stream until the turn is saved. Without it, the stream ends as soon as the model finishes, a moment before the save, and a client that sends its next message right away can get a 409, or a history without the last turn.</li>
</ul>
<p>The handler returns the <code>Response</code>, and Nest sends it as the model writes it (see <a href="#/http/streaming-responses">Streaming responses</a>). When the browser goes away, Nest cancels the response's body. The cancellation travels through <code>pipeThrough()</code> to the stream of <code>streamText()</code>, and cancelling that aborts the model call and the <code>signal</code> of any agent function running, so no one pays for an answer nobody reads (see <a href="#/http/streaming-responses#client-disconnection">Client disconnection</a>).</p>
<p>The response's status, 200, goes out when the stream starts, so a model call that fails reaches the browser in the stream: an <code>error</code> chunk, with the text <code>errorText</code> gives it. An <code>AiModelError</code> means every attempt failed, because the provider is down, stays overloaded past the retries, or refuses the API key, so the user is asked to try again. Any other error, such as an answer that has spent its budget, gets a message that says nothing about the server. The AI chapter's <code>pipeUIMessageStreamToResponse()</code> waits for the first chunk instead, so that exception filters can answer an early failure with an error status, but it ends the response itself, which leaves no place to save the turn before the end.</p>
<p>The controller:</p>
<pre data-lang='typescript title="src/chat/chat.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, Req, UseGuards } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { NodeRequest } from '@nestjs/platform-node';
import { z } from 'zod';
import { ChatThrottlerGuard } from './chat-throttler.guard.js';
import {
  createConversationSchema,
  sendMessageSchema,
  type CreateConversationDto,
  type SendMessageDto,
} from './chat.schemas.js';
import { ChatService } from './chat.service.js';
import { ConversationsService } from './conversations.service.js';

const conversationId = { schema: z.uuid() };

@Controller('conversations')
export class ChatController {
  constructor(
    private readonly conversationsService: ConversationsService,
    private readonly chatService: ChatService,
  ) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createConversationSchema }) dto: CreateConversationDto) {
    return this.conversationsService.create(userId, dto.title);
  }

  @Get()
  findAll(@CurrentUser('id') userId: string) {
    return this.conversationsService.findAll(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', conversationId) id: string) {
    return this.conversationsService.findOne(userId, id);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('id', conversationId) id: string) {
    return this.conversationsService.remove(userId, id);
  }

  // Answers with a stream of server-sent events, which Nest sends as the model writes them.
  @Post(':id/messages')
  @UseGuards(ChatThrottlerGuard)
  send(
    @CurrentUser('id') userId: string,
    @Param('id', conversationId) id: string,
    @Body({ schema: sendMessageSchema }) { text }: SendMessageDto,
    @Req() request: NodeRequest,
  ) {
    return this.chatService.answer(userId, id, text, request);
  }
}</code></pre>
<p>The chat module registers the controller, and the services that keep conversations and run the agent:</p>
<pre data-lang='typescript title="src/chat/chat.module"'><code>import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller.js';
import { ChatService } from './chat.service.js';
import { ConversationsService } from './conversations.service.js';

@Module({
  controllers: [ChatController],
  providers: [ConversationsService, ChatService],
})
export class ChatModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> Returning a <code>Response</code> from a handler needs <code>@nestjs/core</code> 12.4.0 or later. Its status is always the <code>Response</code>'s own, so the <code>POST</code> route answers 200 rather than 201, and <code>@HttpCode()</code> has no effect on it.</p>
</blockquote>
<h3 id="in-the-browser">In the browser</h3>
<p><code>useChat()</code> from <code>@ai-sdk/react</code> reads this stream as it reads the AI chapter's (see <a href="#/ai/agents#streaming-to-the-browser">Streaming to the browser</a>). By default it posts the whole conversation. This server keeps the conversation, so give <code>useChat()</code> a transport that sends the new message's text alone:</p>
<pre data-lang="typescript"><code>import { DefaultChatTransport } from 'ai';

const transport = new DefaultChatTransport({
  api: \`/conversations/\${conversationId}/messages\`,
  headers: { Authorization: \`Bearer \${accessToken}\` },
  // The server keeps the history: send the new message's text alone.
  prepareSendMessagesRequest: ({ messages }) =&gt; ({
    body: {
      text: messages
        .at(-1)!
        .parts.filter((part) =&gt; part.type === 'text')
        .map((part) =&gt; part.text)
        .join(''),
    },
  }),
});</code></pre>
<p>The answer arrives as one message, whose <code>parts</code> hold its text, and its tool calls as <code>tool-search-notes</code> parts, with their <code>input</code> and <code>output</code>. To show a past conversation, read it from <code>GET /conversations/:id</code>.</p>
<h2 id="limit-each-user">Limit each user</h2>
<p>Every message costs model calls, so limit how many each user sends. A limit per IP address, like the one on the sign-in routes, would share one allowance among everyone behind an office's address, and let a single user spend it. The <code>chat</code> <a href="#/security/rate-limiting#multiple-throttler-definitions">throttler definition</a> in <code>AppModule</code> counts per user, 30 messages an hour, with the user's id as its tracker.</p>
<p>The global <code>ThrottlerGuard</code> runs before the authentication guard, which is what lets it count requests with guessed tokens, but it means the user isn't known yet when it runs. So it skips <code>chat</code>, whose <code>skipIf</code> finds no user, and a guard bound to the chat route counts it, after authentication:</p>
<pre data-lang='typescript title="src/chat/chat-throttler.guard"'><code>import { Injectable } from '@nestjs/common';
import { ThrottlerGuard, type ThrottlerRequest } from '@nestjs/throttler';

/**
 * Counts the \`chat\` limit per signed-in user. Bound to the chat route, it runs after the global
 * guards, authentication's included, so the user is known; the global throttler guard skips
 * \`chat\` (it runs before authentication), and this one counts nothing else.
 */
@Injectable()
export class ChatThrottlerGuard extends ThrottlerGuard {
  protected async handleRequest(requestProps: ThrottlerRequest): Promise&lt;boolean&gt; {
    return requestProps.throttler.name === 'chat' ? super.handleRequest(requestProps) : true;
  }
}</code></pre>
<p><code>@UseGuards(ChatThrottlerGuard)</code> on the route runs after the global guards. The guard counts only <code>chat</code>, since the global guard has counted the other definitions already. The 31st message within an hour gets a 429, whose <code>Retry-After-chat</code> header is the number of seconds until the user may send again, and other users aren't affected.</p>
<p>With the cap and the budget, this bounds what one user can spend in an hour: 30 answers, each of at most five model calls of at most 1,000 output tokens, and none starting a model call once it has used 60,000 tokens.</p>
<blockquote>
<p><strong>Hint</strong> The throttler counts in memory by default, so each instance of the API allows 30 messages an hour of its own. With more than one instance, use shared <a href="#/security/rate-limiting#storages">storage</a>.</p>
</blockquote>
<h2 id="try-it">Try it</h2>
<p>Start the application, with <code>AI_MODEL=fake</code> in <code>.env</code>. The answers below are the fake model's, and the tool calls are the ones it scripts; everything else is the application's:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Sign up, and write a few notes (tokens and response bodies are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Buy milk","body":"Oat milk, 2 litres"}'
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Dentist on Tuesday","body":"9:00, and ask about the milk teeth"}'
$ curl localhost:3000/notes -H "$ADA" --json '{"title":"Book club","body":"Finish chapter 3"}'</code></pre>
<p>Start a conversation, and ask. <code>-N</code> turns off curl's buffering, so the events appear as the server sends them: the tool call, what the tool returned, then the answer, a word at a time:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/conversations -H "$ADA" --json '{"title":"Errands"}'
{"id":"a399d467-1c20-4927-9361-365e90dee98a","ownerId":"861e2960-fd51-4e00-aa97-6fa35d805417","title":"Errands","answeringUntil":null,"createdAt":"2026-11-19T22:14:15.991Z","updatedAt":"2026-11-19T22:14:15.991Z"}
$ curl -N -i localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$ADA" --json '{"text":"What did I write about milk?"}'
HTTP/1.1 200 OK
X-RateLimit-Limit-chat: 30
X-RateLimit-Remaining-chat: 29
content-type: text/event-stream; charset=utf-8
x-accel-buffering: no
x-vercel-ai-ui-message-stream: v1

data: {"type":"start"}

data: {"type":"start-step"}

data: {"type":"tool-input-available","toolCallId":"call-1","toolName":"search-notes","input":{"query":"milk"}}

data: {"type":"tool-output-available","toolCallId":"call-1","output":[{"id":"def5fe96-8183-4db4-aa7e-e37a6a95dcc0","title":"Dentist on Tuesday","body":"9:00, and ask about the milk teeth","updatedAt":"2026-11-19T22:14:15.960Z"},{"id":"9e1ac526-c3b4-46b1-8941-fef441506ddc","title":"Buy milk","body":"Oat milk, 2 litres","updatedAt":"2026-11-19T22:14:15.942Z"}]}

data: {"type":"finish-step"}

data: {"type":"start-step"}

data: {"type":"text-start","id":"text-0"}

data: {"type":"text-delta","id":"text-0","delta":"Your "}

data: {"type":"text-delta","id":"text-0","delta":"notes "}

data: {"type":"text-delta","id":"text-0","delta":"mention "}

...

data: {"type":"text-delta","id":"text-0","delta":"milk\\"."}

data: {"type":"text-end","id":"text-0"}

data: {"type":"finish-step"}

data: {"type":"finish","finishReason":"stop"}

data: [DONE]</code></pre>
<p>The search found the two notes that mention milk, in a title or a body, and left the third out. Two messages sent to one conversation at the same moment, here from two curl commands started together, get one answer and one 409:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$ADA" --json '{"text":"And the book club?"}'
{"message":"The assistant is still answering in this conversation","error":"Conflict","statusCode":409}</code></pre>
<p>Each answered message is saved as a turn: the question, the tool call, the tool's result and the answer, in order:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a -H "$ADA"
{"id":"a399d467-...","title":"Errands","answeringUntil":null,...,"messages":[{"role":"user","content":"What did I write about milk?","createdAt":"2026-11-19T22:14:16.753Z"},{"role":"assistant","content":[{"type":"tool-call","input":{"query":"milk"},"toolName":"search-notes","toolCallId":"call-1"}],...},{"role":"tool","content":[{"type":"tool-result","output":{"type":"json","value":[...]},"toolName":"search-notes","toolCallId":"call-1"}],...},{"role":"assistant","content":[{"text":"Your notes mention it in \\"Dentist on Tuesday\\", \\"Buy milk\\".","type":"text"}],...},{"role":"user","content":"And the book club?",...},...]}</code></pre>
<p>Another user gets a 404 for Ada's conversation, for reading it and for sending to it:</p>
<pre data-lang="bash"><code>$ BOB="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$BOB" --json '{"text":"Hi"}'
{"message":"Conversation not found","error":"Not Found","statusCode":404}</code></pre>
<p>After 30 messages in an hour, Ada's next one gets a 429. Deleting the conversation deletes its messages:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a/messages -H "$ADA" --json '{"text":"One more about milk?"}'
HTTP/1.1 429 Too Many Requests
Retry-After-chat: 3600
{"statusCode":429,"message":"ThrottlerException: Too Many Requests"}
$ curl -X DELETE localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a -H "$ADA"
$ curl localhost:3000/conversations/a399d467-1c20-4927-9361-365e90dee98a -H "$ADA"
{"message":"Conversation not found","error":"Not Found","statusCode":404}</code></pre>
<h2 id="test-it">Test it</h2>
<p>The end-to-end tests boot the real <code>AppModule</code>, with a <code>FakeModel</code> in place of the configured model. <code>overrideModels()</code> from <code>@nestjs/ai/testing</code> replaces it by name, and keeps the rest of its definition: <code>maxOutputTokens</code>, timeouts and retries (see <a href="#/ai/testing#overriding-models-in-end-to-end-tests">Overriding models in end-to-end tests</a>). The agent functions run for real, with their guards, on a real PostgreSQL server through a connection pool, where two claims of a conversation really race. And the application listens on a port, because the tests read answers as they stream, and hang up mid-answer, which <code>app.inject()</code>, which hands back the whole response at once, can't do.</p>
<p>The test configuration sets <code>AI_MODEL</code> to <code>fake</code>, so the tests need no API key either:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      // The tests put fake models in place of this one: no API key needed.
      AI_MODEL: 'fake',
    },
  },
});</code></pre>
<p>The tests sign users up, script the fake model's answers, and check the tools, the stream, the abort, the history budget and the limits:</p>
<pre data-lang='typescript title="test/chat.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { FakeModel, overrideModels, providerError } from '@nestjs/ai/testing';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { conversations } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so two messages sent at once really race.
const url = process.env.TEST_DATABASE_URL;

type Chunk = { type: string; [key: string]: any };

describe.skipIf(!url)('Chat API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 10 }) });
  const model = new FakeModel();
  let app: NestNodeApplication;
  let baseUrl: string;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, refresh_tokens CASCADE\`);
    const moduleRef = await overrideModels(Test.createTestingModule({ imports: [AppModule] }), { default: model })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // A real server: the tests read the answer chunk by chunk, and hang up mid-answer.
    await app.listen(0);
    baseUrl = await app.getUrl();
  });

  afterAll(() =&gt; app.close()); // closes the pool too

  let clients = 0;

  /** Signs a user up, with a note, and returns the headers that authenticate as them. */
  async function signUp(email: string, note = { title: 'Buy milk', body: 'Oat milk, 2 litres' }) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user signs up from their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    const headers = { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
    const created = await app.inject({ method: 'POST', url: '/notes', headers, payload: note });
    return { headers, noteId: created.json&lt;{ id: string }&gt;().id };
  }

  async function startConversation(headers: Record&lt;string, string&gt;) {
    const res = await app.inject({ method: 'POST', url: '/conversations', headers, payload: {} });
    return res.json&lt;{ id: string }&gt;().id;
  }

  function send(headers: Record&lt;string, string&gt;, conversationId: string, text: string, signal?: AbortSignal) {
    return fetch(\`\${baseUrl}/conversations/\${conversationId}/messages\`, {
      method: 'POST',
      headers: { ...headers, 'content-type': 'application/json' },
      body: JSON.stringify({ text }),
      signal,
    });
  }

  /** The server-sent events of a response, as UI message chunks, read as they arrive. */
  async function* events(response: Response): AsyncGenerator&lt;Chunk&gt; {
    const decoder = new TextDecoder();
    let buffer = '';
    for await (const bytes of response.body!) {
      buffer += decoder.decode(bytes, { stream: true });
      let end: number;
      while ((end = buffer.indexOf('\\n\\n')) !== -1) {
        const event = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        if (event.startsWith('data: {')) {
          yield JSON.parse(event.slice('data: '.length));
        }
      }
    }
  }

  async function readAll(response: Response) {
    const chunks: Chunk[] = [];
    for await (const chunk of events(response)) {
      chunks.push(chunk);
    }
    return chunks;
  }

  const textOf = (chunks: Chunk[]) =&gt;
    chunks
      .filter((chunk) =&gt; chunk.type === 'text-delta')
      .map((chunk) =&gt; chunk.delta)
      .join('');

  it("answers from the user's own notes, and saves the turn", async () =&gt; {
    const ada = await signUp('ada@example.com');
    await signUp('bob@example.com', { title: 'Milk for the cat', body: "Bob's note" });
    const conversationId = await startConversation(ada.headers);
    model.reply({ toolCalls: [{ name: 'search-notes', input: { query: 'milk' } }] }, (call) =&gt; {
      const notes = call.toolResults[0].output as Array&lt;{ title: string }&gt;;
      return \`You have \${notes.length} note: \${notes[0].title}.\`;
    });

    const response = await send(ada.headers, conversationId, 'What did I write about milk?');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/event-stream');
    const chunks = await readAll(response);

    // Bob's note matches too, and the tool never saw it.
    const output = chunks.find((chunk) =&gt; chunk.type === 'tool-output-available')?.output;
    expect(output).toEqual([expect.objectContaining({ title: 'Buy milk' })]);
    expect(textOf(chunks)).toBe('You have 1 note: Buy milk.');
    expect(model.lastCall?.options.maxOutputTokens).toBe(1000);

    // The stream ended once the turn was saved: a message sent right away gets the history.
    model.reply('Anything else?');
    const next = await send(ada.headers, conversationId, 'Thanks!');
    expect(next.status).toBe(200);
    await readAll(next);
    expect(model.lastCall?.options.prompt.map((message) =&gt; message.role)).toEqual([
      'system',
      'user',
      'assistant',
      'tool',
      'assistant',
      'user',
    ]);
  });

  it('runs the tools as the signed-in user only', async () =&gt; {
    const carol = await signUp('carol@example.com');
    const dave = await signUp('dave@example.com', { title: "Dave's diary", body: 'Private' });
    const conversationId = await startConversation(carol.headers);
    model.reply(
      { toolCalls: [{ name: 'read-note', input: { noteId: dave.noteId } }] },
      { toolCalls: [{ name: 'create-note', input: { title: 'Call mum' } }] },
      'Saved.',
    );

    await readAll(await send(carol.headers, conversationId, \`Read note \${dave.noteId}, then remind me to call mum\`));

    // Dave's note is as missing as one that doesn't exist.
    expect(model.calls.at(-2)?.toolResults).toEqual([
      expect.objectContaining({ toolName: 'read-note', output: 'Note not found' }),
    ]);
    const notes = await app.inject({ method: 'GET', url: '/notes', headers: carol.headers });
    expect(notes.json().map((note: { title: string }) =&gt; note.title)).toEqual(['Call mum', 'Buy milk']);
  });

  it('streams the answer as the model writes it', async () =&gt; {
    const { headers } = await signUp('erin@example.com');
    const conversationId = await startConversation(headers);
    model.reply({ text: 'One two three four five', chunkDelay: 100 });

    const arrivals: number[] = [];
    for await (const chunk of events(await send(headers, conversationId, 'Count to five'))) {
      if (chunk.type === 'text-delta') {
        arrivals.push(performance.now());
      }
    }

    expect(arrivals).toHaveLength(5);
    // Each word arrived on its own, about 100 ms after the one before.
    expect(arrivals[4] - arrivals[0]).toBeGreaterThan(300);
  });

  it('aborts the model call when the client goes away', async () =&gt; {
    const { headers } = await signUp('frank@example.com');
    const conversationId = await startConversation(headers);
    model.reply({ text: 'A long answer that nobody reads to its end', chunkDelay: 200 });
    const client = new AbortController();

    const response = await send(headers, conversationId, 'Tell me a long story', client.signal);
    for await (const chunk of events(response)) {
      if (chunk.type === 'text-delta') {
        break;
      }
    }
    client.abort(); // the browser tab closes
    await vi.waitFor(() =&gt; expect(model.lastCall?.options.abortSignal?.aborted).toBe(true));

    // Nothing of the turn was kept, and the conversation takes the next message.
    await vi.waitFor(async () =&gt; {
      const saved = await app.inject({ method: 'GET', url: \`/conversations/\${conversationId}\`, headers });
      expect(saved.json()).toMatchObject({ answeringUntil: null, messages: [] });
    });
    model.reply('Here is a shorter one.');
    const next = await send(headers, conversationId, 'A shorter one, then');
    expect(textOf(await readAll(next))).toBe('Here is a shorter one.');
  });

  it('answers one message at a time per conversation', async () =&gt; {
    const { headers } = await signUp('grace@example.com');
    const conversationId = await startConversation(headers);
    // One answer: only one of the messages reaches the model.
    model.reply({ text: 'First', delay: 200 });

    // Open the pool's connections first, so no request waits for one: they all race.
    await Promise.all(Array.from({ length: 10 }, () =&gt; db.execute(sql\`select pg_sleep(0.05)\`)));
    const responses = await Promise.all(
      Array.from({ length: 10 }, () =&gt;
        app.inject({ method: 'POST', url: \`/conversations/\${conversationId}/messages\`, headers, payload: { text: 'Hi' } }),
      ),
    );

    expect(responses.map((res) =&gt; res.statusCode).sort()).toEqual([200, ...Array(9).fill(409)]);

    // A claim left behind by a process that died, past its time, is taken over.
    await db
      .update(conversations)
      .set({ answeringUntil: new Date(Date.now() - 1_000) })
      .where(eq(conversations.id, conversationId));
    model.reply('Back.');
    expect(textOf(await readAll(await send(headers, conversationId, 'Still there?')))).toBe('Back.');
  });

  it('sends the model the latest history that fits the budget, from a question', async () =&gt; {
    // Every search returns this note: about 2,500 tokens per turn.
    const { headers } = await signUp('heidi@example.com', { title: 'Long', body: 'x'.repeat(10_000) });
    const conversationId = await startConversation(headers);
    for (let turn = 1; turn &lt;= 4; turn++) {
      model.reply({ toolCalls: [{ name: 'search-notes', input: { query: 'long' } }] }, 'Found it.');
      await readAll(await send(headers, conversationId, \`Question \${turn}\`));
    }
    model.reply('Done.');

    await readAll(await send(headers, conversationId, 'Question 5'));

    const prompt = model.lastCall!.options.prompt;
    // The first turn didn't fit, and the history starts at a question, never at a tool result.
    expect(prompt[1].role).toBe('user');
    const questions = prompt.filter((message) =&gt; message.role === 'user').map((message) =&gt; message.content);
    expect(JSON.stringify(questions)).not.toContain('Question 1');
    expect(JSON.stringify(questions)).toContain('Question 2');
  });

  it('retries an overloaded provider, and tells the user when it fails', async () =&gt; {
    const { headers } = await signUp('ivan@example.com');
    const conversationId = await startConversation(headers);
    const unavailable = { type: 'error', errorText: 'The assistant is unavailable. Try again in a minute.' };
    // Overloaded, then answers: retried.
    model.reply(providerError(529), 'Back again.');
    expect(textOf(await readAll(await send(headers, conversationId, 'Hello?')))).toBe('Back again.');

    // A revoked API key: not retried, and the stream says so.
    model.reply(providerError(401, { message: 'Invalid API key' }));
    const refused = await send(headers, conversationId, 'Are you there?');
    expect(refused.status).toBe(200);
    expect(await readAll(refused)).toContainEqual(unavailable);

    // A stream that breaks after its first words ends with the same error.
    model.reply({ text: 'Your notes say', streamError: providerError(500) });
    const broken = await readAll(await send(headers, conversationId, 'What do my notes say?'));
    expect(textOf(broken)).toBe('Your notes say');
    expect(broken.at(-1)).toEqual(unavailable);

    // Only the answered turn was kept.
    const saved = await app.inject({ method: 'GET', url: \`/conversations/\${conversationId}\`, headers });
    expect(saved.json()).toMatchObject({ answeringUntil: null });
    expect(saved.json().messages).toHaveLength(2);
  });

  it('limits how many messages each user sends', async () =&gt; {
    const { headers } = await signUp('ken@example.com');
    const conversationId = await startConversation(headers);
    model.reply(...Array.from({ length: 30 }, () =&gt; 'OK.'));
    for (let i = 0; i &lt; 30; i++) {
      await readAll(await send(headers, conversationId, \`Message \${i}\`));
    }

    const limited = await send(headers, conversationId, 'One more');
    expect(limited.status).toBe(429);
    expect(limited.headers.get('retry-after-chat')).toBeTruthy();

    // Another user isn't limited by Ken's messages.
    const other = await signUp('lena@example.com');
    model.reply('Hi Lena.');
    expect((await send(other.headers, await startConversation(other.headers), 'Hi')).status).toBe(200);
  });
});</code></pre>
<ul>
<li><strong>One <code>FakeModel</code> serves every test</strong>, which queues the answers each test needs with <code>reply()</code>. A test that leaves an answer unused hands it to the next test, so the race test queues one answer: only one of its ten messages reaches the model.</li>
<li><strong>The race test opens the pool's connections first.</strong> Otherwise the first request gets the connection the pool has open, while the others wait for new ones, and it claims the conversation before they arrive. It then backdates the claim, as a process that died would leave it, and the next message takes it over.</li>
<li><strong><code>model.lastCall</code> is what the model was sent</strong>: <code>options.prompt</code> is the history and the question, as the provider would get them, and <code>options.maxOutputTokens</code> the cap. A tool's failure is in the next call's <code>toolResults</code>, as the model reads it.</li>
<li><strong><code>providerError()</code> is the error a provider package throws</strong> for an HTTP status (see <a href="#/ai/testing#retries-timeouts-and-fallback">Retries, timeouts and fallback</a>). The 401 isn't retried, and the 529 is, after a backoff of up to a second, so the test waits that long.</li>
</ul>
<p>Run them against a database of their own, one file after the other, since both truncate tables:</p>
<pre data-lang="bash"><code>$ docker exec assistant-db psql -U postgres -c "CREATE DATABASE assistant_test"
$ TEST_DATABASE_URL=postgres://postgres:assistant@localhost:5432/assistant_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  13 passed (13)</code></pre>
<p>Replace the conditional <code>UPDATE</code> in <code>claim()</code> with a read, a check in JavaScript and a write, and "answers one message at a time per conversation" fails: five or six of the ten messages get past the claim. Pass <code>preventCancel: true</code> to <code>pipeThrough()</code>, so the cancellation stops at the wrapper, and "aborts the model call when the client goes away" fails: the model call is never aborted.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For the assistant in particular:</p>
<ul>
<li><strong>Keep <code>ANTHROPIC_API_KEY</code> in your platform's secret store</strong>, injected at runtime, and set <code>NODE_ENV</code> to <code>production</code>, which refuses the fake model.</li>
<li><strong>Let the stream through.</strong> A proxy or load balancer in front of the API must pass <code>text/event-stream</code> responses on as they come, and keep a connection open for as long as an answer takes. The <code>x-accel-buffering</code> header covers nginx, and the keep-alive comments cover idle timeouts of 15 seconds or more. Don't put the <a href="#/http/compression">compression</a> middleware on the chat route: it buffers.</li>
<li><strong>Share the throttler's storage</strong> once you run more than one instance, or each one allows every user 30 messages an hour.</li>
<li><strong>Meter what each user spends.</strong> Give the model its <code>pricing</code>, and record the usage events of each call per user, with the call's <code>onUsage</code> (see <a href="#/ai/models#usage-cost-and-budgets">Usage, cost and budgets</a>).</li>
<li><strong>Decide how long conversations live.</strong> A turn keeps what its tools returned, so a deleted note stays in the conversations that read it, until they're deleted too. Delete conversations past a retention period, and when a user asks.</li>
<li><strong>Keep the tools to what the user may do anyway.</strong> Text in a note, written by the user or pasted from anywhere, reaches the model and can steer it. The tools run as the user, so the worst it can do is what the user could do. Leave out tools that destroy data, or make them wait for a person's approval, as <a href="#/ai/agents#durable-agent-runs">Durable agent runs</a> do.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then records every call to a model provider on its outbound span in the request's trace, with the model, the input, output and cached tokens, and for a stream the time to its first event; prompts and answers are never sent to Observe (see <a href="#/observability/sdk#model-calls">Model calls</a>). A <a href="#/observability/production-rules">production rule</a> can bound how many model calls a request makes.</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Find notes by what they mean, not only by their words: <a href="#/ai/embeddings">Embeddings</a>.</li>
<li>Serve the same tools to MCP clients, such as a desktop assistant: <a href="#/ai/tools#serving-mcp-clients-too">Serving MCP clients too</a>.</li>
<li>Let an agent wait for a person's approval, across restarts: <a href="#/ai/agents#durable-agent-runs">Durable agent runs</a>.</li>
<li>Test agent functions on their own, and structured output: <a href="#/ai/testing">Testing</a>.</li>
<li>See the model calls of each request in production: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`
})
