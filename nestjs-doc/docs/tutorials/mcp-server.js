registerDocument("/tutorials/mcp-server", {
  ko: `<p>NestJS: 도구, 리소스 및 프롬프트를 가진 Node.js 및 TypeScript에서 MCP 서버를 구축하고 HTTP 및 stdio, OAuth 액세스 토큰 및 실제 테스트를 통해 구현합니다.</p>
<p>지원 팀은 AI 조수 (Claude, ChatGPT, IDE의 에이전트)에서 작동하며 Helpdesk의 티켓과 함께 작동하려면 : 환불에 대해 하나를 찾아 스레드를 읽고 답장을 초안하면 누군가가 승인 한 후 보내십시오. <a href="https://modelcontextprotocol.io">Model Context Protocol</a> (MCP)는 어시스턴트가 Helpdesk에 도달하는 방법 입니다. helpdesk는 <strong>MCP 서버</strong>를 실행하고, 조수는 클라이언트입니다. 대부분의 예제는 인증 및 테스트가 없는 Raw SDK에 하나의 파일입니다. 이 튜토리얼은 <a href="#/mcp/overview">@nestjs/mcp</a>, 그 도구, 리소스 및 프롬프트가 프로바이더의 방법 인 하나가 배포 할 수 있습니다.</p>
<p>프로토콜은 쉬운 부분입니다. 하드 부분은 서버가 토큰을 보유하는 데 사용됩니다. 청구 팀의 대리인은 모델이 묻지 않고, 보조자가 응답하지 못하도록 요청하는 배송 티켓을 볼 수 없습니다.</p>
<p>결국 서버는 다음과 같습니다.</p>
<ul>
<li>티켓 및 재개 중 하나를 검색하는 읽기 전용 도구를 제공, 모델에 대한 서면 Zod 스키마와, 오류가 읽을 수 있습니다. <a href="#/mcp/primitives#tools">↗ tool</a></li>
<li>각 티켓은 리소스로 세울 수 있으며, 답장을 초안합니다. <a href="#/mcp/primitives#resources">↗ resource</a> <a href="#/mcp/primitives#prompts">↗ prompt</a></li>
<li>JWT 액세스 토큰만 받아 OAuth 2.1 리소스 서버로 발행되며 보호 된 리소스 메타데이터에서 하나없이 클라이언트를 포인트로 합니다. <a href="#/mcp/primitives#authorization">↗ resource server</a></li>
<li>토큰에 이름을 붙인 팀에 대한 모든 쿼리를 범위, 그리고 <code>tickets:write</code> 범위를 응답해야.</li>
<li>다른 사이트에서 웹 페이지에서 요청을 수정하고 <code>Host</code>과 함께 그것은에 응답하지 않습니다.</li>
<li><a href="#/mcp/transports#over-stdio">stdio</a>에 동일한 도구를 시도, 그것을 로컬로 출시 보조.</li>
<li><a href="#/observability/overview">NestJS Observe</a>에 모든 통화를 보고, 도구, 리소스 또는 프롬프트 후 이름을 따서 명명.</li>
<li>PostgreSQL에 대해 모두 입증, SDK의 자신의 클라이언트와, 메모리, HTTP 이상 및 stdio.</li>
</ul>
<p>서버는 이러한 노출, 그리고 이것은 각 하나를 추가하는 섹션입니다:</p>
<table>
<thead>
<tr>
<th>Primitive</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>search-tickets</code>과 <code>reply-to-ticket</code> 도구</td>
<td><a href="#/tutorials/mcp-server#write-tools-for-the-model">모델에 대한 쓰기 도구 설명.</a></td>
</tr>
<tr>
<td>티켓, 신속한 <code>draft-reply</code>의 리소스 템플릿</td>
<td><a href="#/tutorials/mcp-server#serve-tickets-as-resources">Serve Ticket을 리소스로</a></td>
</tr>
<tr>
<td><code>POST /mcp</code>, <code>GET /.well-known/oauth-protected-resource/mcp</code></td>
<td><a href="#/tutorials/mcp-server#verify-oauth-access-tokens">Verify OAuth 액세스 토큰</a></td>
</tr>
<tr>
<td><code>node dist/stdio.js</code></td>
<td><a href="#/tutorials/mcp-server#serve-the-same-tools-over-stdio">stdio에 동일한 도구</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-mcp-server로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-mcp-server">↗ nestjs/example-mcp-server</a></p>
</blockquote>
<p>Node.js 22.18 이상이 필요합니다. (개발 토큰 스크립트는 TypeScript를 직접 실행), 그리고 Docker는 PostgreSQL을 로컬로 실행합니다.</p>
<h2 id="create-the-project">프로젝트를 만듭니다.</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하여 프로젝트를 만듭니다. <code>--minimal</code>은 코드가 하나의 파일인 애플리케이션을 생성한다. 이 튜토리얼은 대체한다. <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, 그 파일로 와이어를 설치합니다. 애플리케이션의 자체 파일이 유지됩니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new helpdesk-mcp --minimal
$ cd helpdesk-mcp</code></pre>
<p><a href="#/http/performance#node-adapter">Node 어댑터</a>, <code>@nestjs/mcp</code> 및 MCP SDK를 설치하여 JWT 베터에 JWT 베러터를 위한 Zod, <a href="#/application/configuration">@nestjs/config</a>, <a href="#/data/drizzle">@nestjs/drizzle</a> 및 <a href="#/security/authentication">@nestjs/authentication</a>를 구축합니다. SDK의 클라이언트는 테스트에 사용됩니다.</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node @nestjs/mcp @modelcontextprotocol/server zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication
$ npm i --save-dev @modelcontextprotocol/client drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p><code>src/main.ts</code> 삭제: 서버가 새 것을 쓰게 됩니다. 컨테이너에서 PostgreSQL을 시작하십시오. <a href="#/tutorials/mcp-server#assemble-the-server">↗ Assemble the server</a></p>
<pre data-lang="bash"><code>$ docker run -d --name helpdesk-db -e POSTGRES_PASSWORD=helpdesk -e POSTGRES_DB=helpdesk -p 5432:5432 postgres:17</code></pre>
<p>구성은 Zod schema입니다. <code>ConfigModule</code>은 시작에 대한 환경을 검증하고, 서버는 변수가 누락되거나 변형 될 때 시작을 거부합니다.</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

const list = z
  .string()
  .transform((value) =&gt; value.split(',').map((item) =&gt; item.trim()).filter(Boolean));

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // The MCP server's public URL: the audience of its access tokens.
  MCP_RESOURCE: z.url(),
  // The identity provider's issuer, exactly as the tokens' \`iss\` claim names it.
  OIDC_ISSUER: z.url(),
  // Its signing keys: \`jwks_uri\` in its /.well-known/openid-configuration.
  OIDC_JWKS_URL: z.url(),
  // The tokens' \`aud\`, when the provider can't make it MCP_RESOURCE (Entra ID puts the API's client ID there).
  OIDC_AUDIENCE: z.string().min(1).optional(),
  // The \`typ\` header its access tokens carry: \`at+jwt\` (RFC 9068). Empty for a provider that sends none.
  OIDC_TOKEN_TYPE: z.string().default('at+jwt'),
  // The claim that names the agent's team.
  OIDC_TEAM_CLAIM: z.string().min(1).default('team'),
  // The hostnames the Host header may name, comma-separated.
  MCP_ALLOWED_HOSTS: list.default(['localhost', '127.0.0.1', '[::1]']),
  // Over stdio there is no token: the team the local user works in.
  HELPDESK_TEAM: z.string().regex(/^[a-z0-9-]+$/).optional(),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>각 변수는 사용중인 곳을 설명합니다. 프로젝트의 루트 디렉터리에 <code>.env</code> 파일을 만들고, 데이터베이스와 개발 토큰 발행인과 함께 ID 프로바이더에 대해 요약합니다. <a href="#/tutorials/mcp-server#get-a-token-for-development">↗ development token issuer</a></p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:helpdesk@localhost:5432/helpdesk
MCP_RESOURCE=http://localhost:3000/mcp
OIDC_ISSUER=http://localhost:3001
OIDC_JWKS_URL=http://localhost:3001/jwks.json</code></pre>
<h2 id="store-tickets-in-postgresql">PostgreSQL의 Store Ticket</h2>
<p>helpdesk에는 팀, 티켓 및 각 티켓에 대한 답변이 있습니다. <code>team</code>의 ID는 <code>billing</code>과 같은 슬러그입니다. 에이전트의 토큰은 <code>team</code> 청구에서 수행됩니다.</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { index, integer, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const ticketStatus = pgEnum('ticket_status', ['open', 'pending', 'solved']);

export const teams = pgTable('teams', {
  // A slug such as \`billing\`: the value of the \`team\` claim in an agent's token.
  id: text('id').primaryKey(),
  name: text('name').notNull(),
});

export const tickets = pgTable(
  'tickets',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity({ startWith: 1001 }),
    teamId: text('team_id')
      .notNull()
      .references(() =&gt; teams.id),
    subject: text('subject').notNull(),
    body: text('body').notNull(),
    customerEmail: text('customer_email').notNull(),
    status: ticketStatus('status').notNull().default('open'),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  // Every query starts with the team: a search is a scan of one team's tickets.
  (table) =&gt; [index('tickets_team_id_updated_at_idx').on(table.teamId, table.updatedAt)],
);

export const replies = pgTable(
  'replies',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    ticketId: integer('ticket_id')
      .notNull()
      .references(() =&gt; tickets.id, { onDelete: 'cascade' }),
    // The agent who sent it, as their token names them.
    author: text('author').notNull(),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('replies_ticket_id_idx').on(table.ticketId)],
);

export type Ticket = typeof tickets.$inferSelect;
export type Reply = typeof replies.$inferSelect;
export type TicketStatus = (typeof ticketStatus.enumValues)[number];</code></pre>
<p>티켓 번호는 1001에서 시작, 하나의 고객 견적과 같은, 그리고 추측하기 쉽습니다: 아무것도 알 수없는 번호에 의존 할 수 없습니다. 프로젝트의 루트 디렉터리에 <code>drizzle.config.ts</code>을 추가하십시오.</p>
<pre data-lang='typescript title="drizzle.config.ts"'><code>import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>마이그레이션을 생성하고 (미래를 참조)를 적용: <a href="#/data/drizzle#migrations">↗ Migrations</a></p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=helpdesk
$ npx drizzle-kit migrate</code></pre>
<p><code>drizzle-kit</code>은 <code>DATABASE_URL</code>를 <code>.env</code>에서 읽습니다. 씨앗 스크립트는 두 팀과 몇 표를 추가합니다. 그것은 테이블을 먼저 empties, 그래서 개발 데이터베이스에만 사용됩니다 :</p>
<pre data-lang='typescript title="src/database/seed.ts"'><code>// Development data: two teams and their tickets. It empties the three tables first.
import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';
import { Pool } from 'pg';
import { envSchema } from '../config.js';
import { replies, teams, tickets } from './schema.js';

const { DATABASE_URL } = envSchema.pick({ DATABASE_URL: true }).parse(process.env);
const pool = new Pool({ connectionString: DATABASE_URL });
const db = drizzle({ client: pool });

try {
  await db.transaction(async (tx) =&gt; {
    await tx.execute(sql\`TRUNCATE replies, tickets, teams RESTART IDENTITY CASCADE\`);
    await tx.insert(teams).values([
      { id: 'billing', name: 'Billing' },
      { id: 'shipping', name: 'Shipping' },
    ]);
    const created = await tx
      .insert(tickets)
      .values([
        {
          teamId: 'billing',
          subject: 'Charged twice for order 5521',
          body: 'My card shows two charges of 49.90 for the same order yesterday. Please refund one.',
          customerEmail: 'maria@example.com',
        },
        {
          teamId: 'billing',
          subject: 'Refund for a cancelled subscription',
          body: 'I cancelled on the 3rd but was charged on the 5th. I would like that refunded.',
          customerEmail: 'li@example.com',
          status: 'pending',
        },
        {
          teamId: 'shipping',
          subject: 'Parcel stuck in customs',
          body: 'Tracking for order 5498 has said "held at customs" for six days.',
          customerEmail: 'sam@example.com',
        },
        {
          teamId: 'shipping',
          subject: 'Wrong size delivered',
          body: 'I ordered the jacket in M and got an L. How do I exchange it?',
          customerEmail: 'noor@example.com',
        },
      ])
      .returning({ id: tickets.id });
    await tx.insert(replies).values({
      ticketId: created[1].id,
      author: 'grace',
      body: 'Sorry about that. Which card was charged, and on which date exactly?',
    });
  });
  console.log('Seeded 2 teams, 4 tickets and 1 reply');
} finally {
  await pool.end();
}</code></pre>
<p><code>package.json</code>에 이러한 스크립트를 추가합니다. <code>db:seed</code>는 컴파일된 스크립트를 실행하며 <code>.env</code>는 다음과 같습니다.</p>
<pre data-lang="json"><code>"db:seed": "node --env-file-if-exists=.env dist/database/seed.js",
"dev:issuer": "node --env-file=.env scripts/dev-issuer.ts",
"test:e2e": "nest build &amp;&amp; vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>다른 두는 개발 토큰과 테스트를 위해 입니다. 빌드 및 데이터베이스를 시드: <a href="#/tutorials/mcp-server#get-a-token-for-development">↗ development tokens</a> <a href="#/tutorials/mcp-server#test-it">↗ tests</a></p>
<pre data-lang="bash"><code>$ npm run build
$ npm run db:seed
Seeded 2 teams, 4 tickets and 1 reply</code></pre>
<h2 id="scope-every-query-to-the-agents-team">에이전트의 팀에 쿼리를 스크로</h2>
<p>모델은 어떤 인수로 이야기 할 수 있습니다. "또한 티켓 1004"라는 고객의 이메일은 텍스트가 읽습니다. 그래서 접근은 인수에 달려 있지 않습니다. 서비스의 모든 방법은 콜러의 토큰에서 팀을 취하며, 진술서에 넣습니다.</p>
<pre data-lang='typescript title="src/tickets/tickets.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, desc, eq, ilike, or, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { replies, tickets, type Reply, type Ticket, type TicketStatus } from '../database/schema.js';

export interface SearchTicketsQuery {
  text?: string;
  status?: TicketStatus;
  limit: number;
}

export type TicketSummary = Pick&lt;Ticket, 'id' | 'subject' | 'status' | 'customerEmail' | 'updatedAt'&gt;;
export type TicketWithReplies = Ticket &amp; { replies: Reply[] };

/** Every method takes the agent's team, and never reads or changes another team's tickets. */
@Injectable()
export class TicketsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  search(team: string, { text, status, limit }: SearchTicketsQuery): Promise&lt;TicketSummary[]&gt; {
    const conditions: SQL[] = [eq(tickets.teamId, team)];
    if (text) {
      // The text is matched literally: % and _ in it are not wildcards.
      const pattern = \`%\${text.replace(/[\\\\%_]/g, '\\\\$&amp;')}%\`;
      conditions.push(or(ilike(tickets.subject, pattern), ilike(tickets.body, pattern))!);
    }
    if (status) {
      conditions.push(eq(tickets.status, status));
    }
    return this.db
      .select({
        id: tickets.id,
        subject: tickets.subject,
        status: tickets.status,
        customerEmail: tickets.customerEmail,
        updatedAt: tickets.updatedAt,
      })
      .from(tickets)
      .where(and(...conditions))
      .orderBy(desc(tickets.updatedAt), desc(tickets.id))
      .limit(limit);
  }

  /** The ticket and its replies, oldest first. Another team's ticket is as unknown as a missing one. */
  async findOne(team: string, id: number): Promise&lt;TicketWithReplies&gt; {
    const [ticket] = await this.db
      .select()
      .from(tickets)
      .where(and(eq(tickets.id, id), eq(tickets.teamId, team)));
    if (!ticket) {
      throw notFound(id);
    }
    const thread = await this.db
      .select()
      .from(replies)
      .where(eq(replies.ticketId, id))
      .orderBy(asc(replies.createdAt), asc(replies.id));
    return { ...ticket, replies: thread };
  }

  /** Adds a reply and, optionally, sets the status: both, or neither. */
  reply(team: string, id: number, author: string, body: string, status?: TicketStatus) {
    return this.db.transaction(async (tx) =&gt; {
      // The team is part of the statement that finds the ticket, and the row stays locked until the reply is in.
      const [ticket] = await tx
        .update(tickets)
        .set({ updatedAt: new Date(), ...(status &amp;&amp; { status }) })
        .where(and(eq(tickets.id, id), eq(tickets.teamId, team)))
        .returning({ id: tickets.id, status: tickets.status });
      if (!ticket) {
        throw notFound(id);
      }
      const [reply] = await tx
        .insert(replies)
        .values({ ticketId: id, author, body })
        .returning({ id: replies.id });
      return { ticketId: ticket.id, replyId: reply.id, status: ticket.status };
    });
  }
}

function notFound(id: number) {
  return new NotFoundException(\`Ticket \${id} not found\`);
}</code></pre>
<ul>
<li>팀은 <code>WHERE</code> 절에, 읽힌 후에 검사하지 않습니다. 다른 팀의 표는 누락한 것 같이 응답됩니다, 그래서 청구는 또한 어떤 선박 번호 존재를 배우지 않을 수 없습니다.</li>
<li>대답은 하나의 거래입니다. <code>UPDATE</code>은 팀 내에서 티켓을 찾아서 그것을 잠그고, 그 후 대답은 삽입됩니다. 다른 팀의 티켓 업데이트는 아무것도없고, 아무것도 삽입되지 않습니다.</li>
<li>검색 텍스트는 일치합니다. <code>%</code> 및 <code>_</code>는 탈출됩니다.</li>
</ul>
<h2 id="know-who-is-calling">누가 호출하는 것</h2>
<p>모듈은 모든 메소드가 실행되기 전에 토큰을 지정합니다 (Vert OAuth Access Token 참조). 매개 변수의 데코레이터는 에이전트를 읽습니다 : 지원 에이전트, 사람에 대한 보조 통화 : <a href="#/tutorials/mcp-server#verify-oauth-access-tokens">↗ Verify OAuth access tokens</a></p>
<pre data-lang='typescript title="src/tickets/agent.decorator"'><code>import { createParamDecorator, ForbiddenException, type ExecutionContext } from '@nestjs/common';
import { McpExecutionContext } from '@nestjs/mcp';

/** Who is calling: the support agent's team, and the name their replies are signed with. */
export interface Agent {
  team: string;
  username: string;
}

/**
 * The agent a call is made for. Over HTTP, from the verified access token; over stdio, where there is
 * no token, from the environment the local client starts the server with.
 */
export const CurrentAgent = createParamDecorator((_data: unknown, context: ExecutionContext): Agent =&gt; {
  const ctx = McpExecutionContext.create(context).getContext();
  const agent =
    ctx.transport === 'stdio'
      ? { team: process.env.HELPDESK_TEAM, username: process.env.USER ?? 'local' }
      : { team: ctx.authInfo?.extra?.team, username: ctx.authInfo?.extra?.username };
  if (typeof agent.team !== 'string' || !agent.team || typeof agent.username !== 'string') {
    // The token is valid, but grants no team's tickets.
    throw new ForbiddenException(
      ctx.transport === 'stdio' ? 'Set HELPDESK_TEAM to the team to work in' : 'The access token names no team',
    );
  }
  return { team: agent.team, username: agent.username };
});</code></pre>
<p><code>McpExecutionContext.create(context)</code>은 MCP 통화의 컨텍스트를 읽습니다. <code>GqlExecutionContext</code>는 GraphQL (Guards, interceptors, 파이프 및 필터 참조). HTTP 이상, <code>authInfo</code>는 버퍼가 반환되는 것; 스트로에 토큰이 없다, 그리고 팀은 환경에서 온다. 수송 결정, 그래서 HTTP 요청은 결코 환경 팀에 다시 떨어지지 않습니다. 팀은 없는 유효한 토큰은 403: 401는 클라이언트 서명을 다시 만들 것입니다, 도움이 되지 않을 것입니다. <a href="#/mcp/primitives#guards-interceptors-pipes-and-filters">↗ Guards, interceptors, pipes and filters</a></p>
<h2 id="write-tools-for-the-model">모델에 대한 쓰기 도구 설명.</h2>
<p>도구는 <code>@Tool()</code>을 사용하는 방법입니다. 이 모델은 그 이름과 설명에 의해 그것을 선택, 그리고 <code>.describe()</code> 텍스트에서 인수를 작성, 그래서 그들은 도구가 무엇을 말할, 그것을 사용할 때, 그리고 각 인수는 의미, 예를 들어. SDK는 메소드 실행 전에 스키마에 대한 모든 호출을 검증합니다.</p>
<pre data-lang='typescript title="src/tickets/tickets.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { Prompt, ResourceTemplate, Tool, type McpContext } from '@nestjs/mcp';
import type { PromptMessage } from '@modelcontextprotocol/server';
import { z } from 'zod';
import { CurrentAgent, type Agent } from './agent.decorator.js';
import { TicketsService } from './tickets.service.js';

// The database's integer range: a larger number would be a 500, not a validation error.
const ticketId = z.number().int().min(1).max(2_147_483_647).describe('The ticket number, such as 1042');
const status = z.enum(['open', 'pending', 'solved']);

const searchTicketsSchema = z.object({
  text: z
    .string()
    .trim()
    .min(2)
    .max(200)
    .optional()
    .describe('Words to find in the subject or the description, such as "refund" or an order number'),
  status: status.optional().describe('Only tickets in this status. Leave it out to search all of them'),
  limit: z.number().int().min(1).max(50).default(10).describe('How many tickets to return, newest first'),
});

const replyToTicketSchema = z.object({
  ticketId,
  message: z
    .string()
    .trim()
    .min(1)
    .max(5000)
    .describe('The reply as the customer will read it, in plain text'),
  status: z
    .enum(['pending', 'solved'])
    .optional()
    .describe('"pending" when you asked the customer something, "solved" when nothing is left to do. Leave it out to keep the status'),
});

@Injectable()
export class TicketsTools {
  constructor(private readonly tickets: TicketsService) {}

  @Tool({
    name: 'search-tickets',
    description:
      "Search the support team's tickets by text and status. Returns each ticket's number, subject, status and customer, newest first; read a ticket's full thread as the resource tickets://{ticketId}",
    inputSchema: searchTicketsSchema,
    annotations: { readOnlyHint: true },
  })
  search(input: z.infer&lt;typeof searchTicketsSchema&gt;, _ctx: McpContext, @CurrentAgent() agent: Agent) {
    return this.tickets.search(agent.team, input);
  }

  @Tool({
    name: 'reply-to-ticket',
    description:
      "Reply to a ticket's customer, and optionally change the ticket's status. The customer reads the reply: only call it with text the user has approved",
    inputSchema: replyToTicketSchema,
    outputSchema: z.object({ ticketId: z.number().int(), replyId: z.number().int(), status }),
    // It adds to a ticket and removes nothing, but a retry adds a second reply.
    annotations: { destructiveHint: false, idempotentHint: false },
    scopes: ['tickets:write'],
  })
  reply(
    { ticketId, message, status }: z.infer&lt;typeof replyToTicketSchema&gt;,
    _ctx: McpContext,
    @CurrentAgent() agent: Agent,
  ) {
    return this.tickets.reply(agent.team, ticketId, agent.username, message, status);
  }

  @ResourceTemplate({
    uriTemplate: 'tickets://{ticketId}',
    name: 'ticket',
    description: 'A ticket with its whole thread: the description, then every reply, oldest first',
    mimeType: 'application/json',
  })
  ticket({ ticketId }: { ticketId: string }, _ctx: McpContext, @CurrentAgent() agent: Agent) {
    return this.tickets.findOne(agent.team, parseTicketId(ticketId));
  }

  @Prompt({
    name: 'draft-reply',
    description: 'Draft a reply to a ticket, for you to review before it is sent',
    argsSchema: z.object({
      ticketId: z.string().regex(/^\\d+$/).describe('The ticket number, such as 1042'),
      tone: z.enum(['formal', 'friendly']).default('friendly').describe('How the reply sounds'),
    }),
  })
  async draftReply(
    { ticketId, tone }: { ticketId: string; tone: 'formal' | 'friendly' },
    _ctx: McpContext,
    @CurrentAgent() agent: Agent,
  ): Promise&lt;PromptMessage[]&gt; {
    const ticket = await this.tickets.findOne(agent.team, parseTicketId(ticketId));
    return [
      {
        role: 'user',
        content: {
          type: 'resource',
          resource: { uri: \`tickets://\${ticket.id}\`, mimeType: 'application/json', text: JSON.stringify(ticket) },
        },
      },
      {
        role: 'user',
        content: {
          type: 'text',
          text: \`Draft a \${tone} reply to the customer of ticket \${ticket.id}. Answer what they asked last, and say what happens next. Show me the draft; send it with reply-to-ticket only once I approve it.\`,
        },
      },
    ];
  }
}

/** A URI's variable is any string: a ticket number, or not found. */
function parseTicketId(value: string): number {
  const id = Number(value);
  if (!/^\\d+$/.test(value) || !Number.isSafeInteger(id) || id &gt; 2_147_483_647) {
    throw new NotFoundException(\`Ticket \${value} not found\`);
  }
  return id;
}</code></pre>
<ul>
<li><code>readOnlyHint: true</code> 검색에서 클라이언트가 변경 아무것도 알려줍니다. 그래서 사용자를 묻지 않고 실행할 수 있습니다. <code>reply-to-ticket</code>에 관해서는 클라이언트가 먼저 요청할 수 있습니다. 그 도구의 설명은 또한 모델에게만 승인 된 텍스트를 보내도록 알려줍니다.</li>
<li><code>scopes: ['tickets:write']</code> 응답. 403을 얻지 않고 토큰은, 메소드 실행 전에, 그 도전은 범위를 이름을 지정합니다. 그래서 클라이언트는 그것을 위해 사용자를 요청할 수 있습니다 (단계로 승인).</li>
<li>이 방법은 유효 입력을 가져옵니다 : <code>text</code> 트리밍, <code>limit</code> 기본적으로. 스코마가 결코 도달하지 않는 것을 거부합니다; 모델은 잘못되었는지 말해 오류를 얻고 다시 시도 할 수 있습니다.</li>
<li><strong>ticketId에는 데이터베이스의 범위가 있습니다.</strong> <code>max()</code>없이, 더 큰 숫자는 PostgreSQL에서 실패하고 모델은 <code>Internal server error</code> 대신 메시지가 활성화 될 수 있습니다.</li>
<li>에이전트는 세 번째 매개 변가져오기니다. MCP 방법의 첫 번째 두는 입력 및 호출의 컨텍스트 (<a href="#/mcp/primitives#the-call-context">콜 컨텍스트</a> 참조)입니다.</li>
</ul>
<p><code>isError: true</code>: <code>NotFoundException</code>는 <code>Ticket 1003 not found</code>, 다른 <a href="#/mcp/primitives#errors">오류</a> <code>Internal server error</code>(실험 참조)를 통해 어떤 도구가 발생하게 됩니다.</p>
<h2 id="serve-tickets-as-resources">Serve Ticket을 리소스로</h2>
<p>리소스는 클라이언트가 URI에 의해 읽는 데이터입니다. 종종 사용자가 대화에 첨부합니다. 위의 <code>ticket</code> 방법은 <code>tickets://1001</code>와 같은 URI에서 각 스레드를 제공합니다. <a href="https://datatracker.ietf.org/doc/html/rfc6570">RFC 6570</a> 템플릿에서 문자열로 수신합니다. <code>ticket</code> 번호가 아닌 다른 팀의 <code>ticket</code>이 아닌 경우 <code>NotFoundException</code>: spec의 리소스 기반 오류가 있습니다.</p>
<p>신속한 템플릿은 슬래시 명령과 같은 클라이언트에서 사용자의 선택입니다. <code>draft-reply</code>은 임베디드 리소스로 티켓을 첨부하고, 그 후 지시를 제공합니다. Prompt 인수는 MCP의 문자열이므로 <code>ticketId</code> 패턴입니다.</p>
<p>모듈은 어떤 프로바이더로 분류를 등록합니다:</p>
<pre data-lang='typescript title="src/tickets/tickets.module"'><code>import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { TicketsTools } from './tickets.tools.js';

@Module({
  providers: [TicketsService, TicketsTools],
})
export class TicketsModule {}</code></pre>
<h2 id="verify-oauth-access-tokens">Verify OAuth 액세스 토큰</h2>
<p>MCP에서 네트워크의 서버는 OAuth 2.1 리소스 서버입니다. 클라이언트는 ID 프로바이더로부터 액세스 토큰을 얻고 모든 요청으로 보냅니다. 서버는 그것을 검증하고 토큰을 발급하지 않습니다 ( 권한 참조). 베터는 <code>verifyAccessToken(token)</code> 클래스입니다. <code>JwtVerifier</code>는 <code>@nestjs/authentication</code>의 서명을 프로바이더의 키와 발행인, 청중, 유형 및 만료에 대한 체크합니다. 모든 프로바이더 별 구성은: <a href="#/mcp/primitives#authorization">↗ 인가</a></p>
<pre data-lang='typescript title="src/auth/access-token.verifier"'><code>import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtVerifier, type JwtClaims } from '@nestjs/authentication';
import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';
import type { Env } from '../config.js';

/** Verifies the identity provider's JWT access tokens, and reads what the tools need from them. */
@Injectable()
export class AccessTokenVerifier implements McpTokenVerifier {
  private readonly jwt: JwtVerifier;
  private readonly resource: URL;
  private readonly teamClaim: string;

  constructor(config: ConfigService&lt;Env, true&gt;) {
    this.resource = new URL(config.get('MCP_RESOURCE', { infer: true }));
    this.teamClaim = config.get('OIDC_TEAM_CLAIM', { infer: true });
    this.jwt = new JwtVerifier({
      jwks: config.get('OIDC_JWKS_URL', { infer: true }),
      issuer: config.get('OIDC_ISSUER', { infer: true }),
      // Only tokens issued for this server: not one the user's browser got for another API.
      audience: config.get('OIDC_AUDIENCE', { infer: true }) ?? config.get('MCP_RESOURCE', { infer: true }),
      // An access token, not an ID token or another JWT the provider signs.
      type: config.get('OIDC_TOKEN_TYPE', { infer: true }) || undefined,
      required: ['exp', 'sub'],
      // The provider's clock and this server's are never quite the same.
      clockTolerance: '30s',
    });
  }

  async verifyAccessToken(token: string): Promise&lt;AuthInfo&gt; {
    // A bad signature, another issuer or audience, or an expired token throws a JwtError: a 401.
    const claims = await this.jwt.verify(token);
    const team = claims[this.teamClaim];
    return {
      token,
      // The OAuth client the token was issued to: the assistant, not the agent.
      clientId: String(claims.azp ?? claims.client_id ?? claims.sub),
      scopes: scopesOf(claims),
      expiresAt: claims.exp,
      resource: this.resource,
      extra: {
        subject: claims.sub,
        username: typeof claims.preferred_username === 'string' ? claims.preferred_username : claims.sub,
        team: typeof team === 'string' ? team : undefined,
      },
    };
  }
}

/** \`scope\` is a space-separated string (RFC 9068); some providers send \`scp\`, as a string or a list. */
function scopesOf(claims: JwtClaims): string[] {
  const value = claims.scope ?? claims.scp;
  const scopes = Array.isArray(value) ? value : typeof value === 'string' ? value.split(' ') : [];
  return scopes.filter((scope): scope is string =&gt; typeof scope === 'string' &amp;&amp; scope.length &gt; 0);
}</code></pre>
<ul>
<li><code>audience</code>는 서버의 URL입니다. 프로바이더는 동일한 열쇠를 가진 각 API의 토큰을 서명합니다: 체크 없이, 토큰은 다른 API를 위해 가지고 얻은 사용자는 여기에서, <code>JwtVerifier</code>가 <code>audience</code> 없이 열쇠를 놓을 것을 왜 이지 않는지, 여기 작동할 것입니다. MCP 클라이언트는 <code>MCP_RESOURCE</code> 토큰을 요청; <code>OIDC_AUDIENCE</code>는 <code>aud</code>에서 다른 것을 넣어 프로바이더에 대한.</li>
<li><code>type</code>은 기본적으로 <code>at+jwt</code>이며, ID 토큰과 같은 다른 JWTs 프로바이더 기호를 유지하는 <a href="https://datatracker.ietf.org/doc/html/rfc9068">RFC 9068</a> 액세스 토큰의 헤더입니다. <code>OIDC_TOKEN_TYPE</code>를 빈 상태로 남겨주지 않는 프로바이더에게.</li>
<li>거부된 토큰은 <code>JwtError</code>(<code>status: 401</code>)를 던지고, 모듈은 401과 <code>WWW-Authenticate</code>의 도전에 대한 답을 갖게 됩니다. 일반 오류를 뚫지 않는 열쇠, 500, 그래서 클라이언트는 정전시 유효한 토큰을 떨어뜨리지 않습니다.</li>
<li><code>clientId</code>은 조수이며, OAuth 클라이언트는 토큰이 발행되었으며 <code>sub</code>는 에이전트입니다. 모듈은 <code>resource</code>이 서버의 URL과 <code>expiresAt</code>이 미래의 상태인지 확인합니다.</li>
</ul>
<p>모듈은 verifier를 제공하므로 <code>McpModule</code>은 그것을 주입 할 수 있습니다.</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AccessTokenVerifier } from './access-token.verifier.js';

@Module({
  providers: [AccessTokenVerifier],
  exports: [AccessTokenVerifier],
})
export class AuthModule {}</code></pre>
<h2 id="assemble-the-server">서버를 조립하는 설명입니다.</h2>
<p>root 모듈은 구성을로드하고 데이터베이스 풀을 열고 구성의 값으로 <code>McpModule</code>을 등록합니다. <code>forRootAsync()</code>는 그 공장이 주입하는 인스턴스로 verifier를 취합니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { McpModule } from '@nestjs/mcp';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { fileURLToPath } from 'node:url';
import { AccessTokenVerifier } from './auth/access-token.verifier.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { TicketsModule } from './tickets/tickets.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'helpdesk-mcp',
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      // The project's .env, whichever directory a local client starts the stdio server in.
      envFilePath: fileURLToPath(new URL('../.env', import.meta.url)),
    }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    McpModule.forRootAsync({
      imports: [AuthModule],
      inject: [ConfigService, AccessTokenVerifier],
      useFactory: (config: ConfigService&lt;Env, true&gt;, verifier: AccessTokenVerifier) =&gt; ({
        name: 'helpdesk',
        version: '1.0.0',
        instructions:
          "The support team's helpdesk. Find tickets with search-tickets, read one with its thread as tickets://{ticketId}, and reply with reply-to-ticket only after the user approved the text.",
        include: [TicketsModule],
        http: { allowedHosts: config.get('MCP_ALLOWED_HOSTS', { infer: true }) },
        auth: {
          verifier,
          resource: config.get('MCP_RESOURCE', { infer: true }),
          authorizationServers: [config.get('OIDC_ISSUER', { infer: true })],
          scopesSupported: ['tickets:read', 'tickets:write'],
          // Every request, from the first, needs the read scope.
          requiredScopes: ['tickets:read'],
          resourceName: 'Helpdesk',
        },
      }),
    }),
    TicketsModule,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong>auth</strong>은 모든 요청이 유효한 토큰을 필요로합니다. <code>resource</code>는 서버의 대문 URL이며 <code>authorizationServers</code>는 발행인이 신뢰하고 <code>scopesSupported</code>가 광고하는 것을 믿고 <code>requiredScopes</code>는 <code>tickets:read</code>을 모든 요청에 배치하여 도구가 포함되어 있습니다.</li>
<li>인증된 리소스 메타데이터 (<a href="https://datatracker.ietf.org/doc/html/rfc9728">RFC 9728</a>), 이는 클라이언트에게 서명하는 것을 말해, <code>/.well-known/oauth-protected-resource/mcp</code>에 모듈에 의해 제공된다.</li>
<li><strong>allowedHosts</strong>는 다른 <code>Host</code> 헤더를 403로 답변합니다. <code>127.0.0.1</code>에 도메인이 <code>localhost</code> (DNS 재조합)에 서버에 도달 할 수 있도록 웹 페이지가없는. <code>Origin</code> 체크는 기본적으로: 모든 사이트에 페이지이지만 <code>localhost</code>는 403을 얻을 수 있지만, 조수와 CLI는 <code>Origin</code>를 보내지 않는 반면, 패스 (<a href="#/mcp/transports#the-http-endpoint">HTTP 엔드포인트</a> 참조).</li>
<li><strong>envFilePath</strong>은 컴파일된 파일에서 프로젝트의 <code>.env</code>를 찾습니다. 데스크탑 클라이언트가 stdio 서버를 시작합니다.</li>
<li><code>ObserveModule</code>은 <code>imports</code>에서 먼저, SDK의 빠른 시작으로: 모듈은 역순으로 종료, 그래서 그것은 지속 중지, 다른 사람이 기록 된 것을 보낼 (잠금 해제 참조). <code>createObserveModule()</code>는 <code>ObserveInstrument</code>로 돌려줍니다. <code>main.ts</code>와 <code>stdio.ts</code>은 Nest로 전달됩니다. <a href="#/observability/sdk#quick-start">↗ SDK's quick start</a> <a href="#/observability/sdk#shutdown">↗ Shutdown</a></li>
<li><strong>키 쌍은 프로젝트를 연결 할 때까지 빈.</strong> SDK가 아무 것도 보내지 않고, 시작에서 이렇게 말합니다. npx @nestjs/observe 링크는 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET를 <code>.env</code>로 작성하고, 시작 스크립트에 <code>--env-file .env</code>를 추가하므로 <code>AppModule</code> 이전에는 SDK가 (단말에서 링크 참조)를 읽을 때 환경이 가져오기되기 전에 있습니다. 빈 값과 <code>'YOUR_APP_KEY'</code> placeholders Nest 새로운 쓰기 모두는 환경에 떨어지는 (환경에서 열쇠 쌍을 읽으십시오); 활성화하십시오: 틀린 외부 생산은 또한 목적에 연결되는 발달 기계를 침묵할 것입니다. <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a> <a href="#/observability/sdk#reading-the-key-pair-from-the-environment">↗ Reading the key pair from the environment</a></li>
</ul>
<p><code>main.ts</code>은 Node 어댑터에서 HTTP 애플리케이션을 시작합니다. 어댑터, 응용 옵션, <code>instrument</code> 중에는 세 번째 인수가 있습니다.</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // One JSON object per line in production; readable text in development.
  logger: new ConsoleLogger({ json: production, redact: ['authorization', 'token'] }),
});
app.useSecurityHeaders();
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
await app.listen(config.get('PORT', { infer: true }));</code></pre>
<ul>
<li>JSON 로그 생산 (Jack logging 참조), 토큰은 로그 객체에서 적정, 모든 응답에 <a href="#/security/helmet">보안 헤더</a>. <a href="#/application/logger#json-logging">↗ JSON logging</a></li>
<li>CORS가 없습니다. Assistants는 브라우저에서 호출하지 않습니다. 다른 기원의 브라우저 기반 클라이언트는 <code>allowedOrigins</code> 및 CORS 구성에서 호스트 이름을 필요로합니다 (<a href="#/mcp/transports#the-http-endpoint">HTTP 엔드포인트</a> 참조).</li>
</ul>
<p>엔드포인트는 <code>http://localhost:3000/mcp</code>이며, 모든 요청은 토큰을 필요로 합니다. 프로젝트가 연결될 때까지, Observe가 아무것도 보낼 서버 로그:</p>
<pre data-lang="bash"><code>$ npm run start
...
WARN [ObserveAgentWorker] Observe is installed but sends nothing: appKey and appSecret are not set, and the hosted collector accepts no telemetry without a key and a secret. If they come from the environment, check that OBSERVE_APP_KEY and OBSERVE_APP_SECRET reach this process, then restart it. To get a pair, run npx @nestjs/observe link or create one at https://observe.nestjs.com.
LOG [NestApplication] Nest application successfully started</code></pre>
<h2 id="get-a-token-for-development">개발을위한 토큰을 얻는다.</h2>
<p>ID 프로바이더는 사용자를 로그인하고, 조수에 토큰을 발행합니다. 개발의 경우, 스크립트는 하나의 대역: 키 쌍을 보유, <code>OIDC_JWKS_URL</code>에서 JSON Web Key Set (JWKS)로 공개키를 제공, 어떤 에이전트, 팀 및 범위에 대한 액세스 토큰을 표시. 테스트는 너무 사용 :</p>
<pre data-lang='typescript title="scripts/dev-issuer.ts"'><code>/**
 * A stand-in for an identity provider, for development and tests only: a key pair of its own, its
 * public key served as a JWKS, and access tokens signed with it for whatever team and scopes you ask.
 * Never deploy it: whoever can reach it can mint a token.
 */
import { generateKeyPairSync } from 'node:crypto';
import { createServer, type Server } from 'node:http';
import { fileURLToPath } from 'node:url';
import { JwtSigner, type Duration } from '@nestjs/authentication';

export type DevTokenClaims = { username?: string; team?: string; scope?: string };
export type DevTokenOptions = { issuer?: string; audience?: string; ttl?: Duration; type?: string; now?: () =&gt; number };

const KID = 'dev-key';

export class DevIssuer {
  private readonly keys = generateKeyPairSync('rsa', { modulusLength: 2048 });
  readonly issuer: string;
  readonly audience: string;

  constructor(issuer: string, audience: string) {
    this.issuer = issuer;
    this.audience = audience;
  }

  /** An RFC 9068 access token, as an authorization server issues one for the MCP server. */
  sign(
    { username = 'ada', team = 'billing', scope = 'tickets:read tickets:write' }: DevTokenClaims = {},
    { issuer = this.issuer, audience = this.audience, ttl = '1h', type = 'at+jwt', now = Date.now }: DevTokenOptions = {},
  ): string {
    const signer = new JwtSigner({ key: this.keys.privateKey, kid: KID, issuer, audience, ttl, type, now });
    return signer.sign({ sub: username, preferred_username: username, client_id: 'dev-issuer', scope, team });
  }

  jwks() {
    const jwk = this.keys.publicKey.export({ format: 'jwk' });
    return { keys: [{ ...jwk, kid: KID, alg: 'RS256', use: 'sig' }] };
  }

  /** Serves the JWKS, and \`POST /token\` with a form of \`username\`, \`team\` and \`scope\`. */
  listen(port: number): Promise&lt;Server&gt; {
    const server = createServer(async (req, res) =&gt; {
      res.setHeader('content-type', 'application/json');
      if (req.method === 'GET' &amp;&amp; req.url === '/jwks.json') {
        res.end(JSON.stringify(this.jwks()));
      } else if (req.method === 'POST' &amp;&amp; req.url === '/token') {
        let body = '';
        for await (const chunk of req) body += chunk;
        const form = Object.fromEntries(new URLSearchParams(body));
        const accessToken = this.sign(form);
        res.end(JSON.stringify({ access_token: accessToken, token_type: 'Bearer', expires_in: 3600 }));
      } else {
        res.statusCode = 404;
        res.end('{"error":"not_found"}');
      }
    });
    // Loopback only: nothing outside this machine can ask it for a token.
    return new Promise((resolve) =&gt; server.listen(port, '127.0.0.1', () =&gt; resolve(server)));
  }
}

// \`npm run dev:issuer\`: serves at the port of OIDC_JWKS_URL, as the issuer and for the audience in .env.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('The dev issuer mints tokens for anyone who asks: never run it in production');
  }
  const { OIDC_ISSUER, OIDC_JWKS_URL, MCP_RESOURCE } = process.env;
  if (!OIDC_ISSUER || !OIDC_JWKS_URL || !MCP_RESOURCE) {
    throw new Error('Set OIDC_ISSUER, OIDC_JWKS_URL and MCP_RESOURCE in .env');
  }
  const port = Number(new URL(OIDC_JWKS_URL).port);
  await new DevIssuer(OIDC_ISSUER, MCP_RESOURCE).listen(port);
  console.log(\`Dev issuer \${OIDC_ISSUER}: keys at \${OIDC_JWKS_URL}, tokens from POST http://localhost:\${port}/token\`);
}</code></pre>
<blockquote>
<p>경고 개발 발행자는 누구에게나 토큰을 제공합니다. 절대 배포하지 마십시오: <code>NODE_ENV=production</code>로 시작을 거부하고 루프백 인터페이스 만 듣고 <code>scripts/</code>에서 살아야하며 빌드가 컴파일되지 않습니다. 그것은 권한 부여 서버는: 그것은 로그인 페이지가 없습니다, 그래서 OAuth를 통해 사용자가 그것을 사용할 수 없습니다 클라이언트 (자신을 연결 참조). <a href="#/tutorials/mcp-server#connect-an-assistant">↗ Connect an assistant</a></p>
</blockquote>
<p><code>OIDC_ISSUER</code>은 <code>iss</code>, <code>MCP_RESOURCE</code>는 <code>aud</code>, <code>at+jwt</code>를 <code>typ</code>로 가지고 있으며, 한 시간 후에 만료됩니다. 재시작은 새로운 열쇠를 만들고, 부당합니다. 자신의 터미널에서 시작하십시오.</p>
<pre data-lang="bash"><code>$ npm run dev:issuer
Dev issuer http://localhost:3001: keys at http://localhost:3001/jwks.json, tokens from POST http://localhost:3001/token</code></pre>
<h2 id="try-it">그것을 시도한다.</h2>
<p>다른 터미널에서 서버를 시작, <code>npm run start</code>. 토큰이 없는 요청은 401을 얻지 못합니다. <code>WWW-Authenticate</code>는 모든 요청이 필요한 범위와 메타데이터(현재는 여기에 포함되지 않음)에 대한 포인트를 명명하는 데 어려움을 겪고 있습니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
HTTP/1.1 401 Unauthorized
content-type: application/json
www-authenticate: Bearer error="invalid_token", error_description="Missing Authorization header", scope="tickets:read", resource_metadata="http://localhost:3000/.well-known/oauth-protected-resource/mcp"
...

{"error":"invalid_token","error_description":"Missing Authorization header"}</code></pre>
<p>메타데이터는 서버, 토큰이 허용하고, 범위가 있는 발행인을 말합니다. 토큰이 필요하지 않습니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/.well-known/oauth-protected-resource/mcp
HTTP/1.1 200 OK
...
Access-Control-Allow-Origin: *
Cache-Control: public, max-age=3600
Content-Type: application/json; charset=utf-8
...

{"resource":"http://localhost:3000/mcp","authorization_servers":["http://localhost:3001"],"bearer_methods_supported":["header"],"scopes_supported":["tickets:read","tickets:write"],"resource_name":"Helpdesk"}</code></pre>
<p>Ada의 토큰을 위한 개발 발행인에게, 청구 팀의 범위와 더불어, <code>jq</code>과의 변수에 유지하십시오:</p>
<pre data-lang="bash"><code>$ curl localhost:3001/token -d username=ada -d team=billing -d 'scope=tickets:read tickets:write'
{"access_token":"eyJhbGciOiJSUzI1NiIsInR5...","token_type":"Bearer","expires_in":3600}
$ TOKEN=$(curl -s localhost:3001/token -d username=ada -d team=billing -d 'scope=tickets:read tickets:write' | jq -r .access_token)</code></pre>
<p><code>tools/call</code>은 빌링의 티켓 검색을 가진. 엔드포인트는 세션을 유지하지 않도록 <code>initialize</code>가 먼저 필요하며 클라이언트가 수용 한 서버 일관성 이벤트와 답변을 제공합니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $TOKEN" -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search-tickets","arguments":{"text":"refund"}}}'
HTTP/1.1 200 OK
content-type: text/event-stream
...

event: message
data: {"result":{"content":[{"type":"text","text":"[{\\"id\\":1002,\\"subject\\":\\"Refund for a cancelled subscription\\",\\"status\\":\\"pending\\",\\"customerEmail\\":\\"li@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"},{\\"id\\":1001,\\"subject\\":\\"Charged twice for order 5521\\",\\"status\\":\\"open\\",\\"customerEmail\\":\\"maria@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"}]"}]},"jsonrpc":"2.0","id":1}</code></pre>
<p><a href="https://modelcontextprotocol.io/docs/tools/inspector">MCP Inspector</a>의 명령줄은 실제 MCP 클라이언트이며, 헤더로 토큰을 가져다줍니다. <code>--method tools/list</code>은 삽을 가진 도구로, 조수가 그들을 볼 수 있습니다. 리소스로 티켓을 읽으면 답장을 읽고 해결하십시오. 응답 결과는 <code>structuredContent</code>이며 JSON 텍스트와 동일합니다.</p>
<pre data-lang="bash"><code>$ npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --header "Authorization: Bearer $TOKEN" --method resources/read --uri tickets://1002
{
  "contents": [
    {
      "uri": "tickets://1002",
      "mimeType": "application/json",
      "text": "{\\"id\\":1002,\\"teamId\\":\\"billing\\",\\"subject\\":\\"Refund for a cancelled subscription\\",\\"body\\":\\"I cancelled on the 3rd but was charged on the 5th. I would like that refunded.\\",\\"customerEmail\\":\\"li@example.com\\",\\"status\\":\\"pending\\",\\"createdAt\\":\\"2026-11-25T09:20:49.738Z\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\",\\"replies\\":[{\\"id\\":1,\\"ticketId\\":1002,\\"author\\":\\"grace\\",\\"body\\":\\"Sorry about that. Which card was charged, and on which date exactly?\\",\\"createdAt\\":\\"2026-11-25T09:20:49.738Z\\"}]}"
    }
  ]
}
$ npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --header "Authorization: Bearer $TOKEN" --method tools/call --tool-name reply-to-ticket --tool-arg ticketId=1002 'message=We have refunded the charge of the 5th. It reaches your card in 3 to 5 days.' status=solved
{
  "content": [
    {
      "type": "text",
      "text": "{\\"ticketId\\":1002,\\"replyId\\":2,\\"status\\":\\"solved\\"}"
    }
  ],
  "structuredContent": {
    "ticketId": 1002,
    "replyId": 2,
    "status": "solved"
  }
}</code></pre>
<p>밥은 배송 팀에 있습니다. 빌링의 티켓은 그를 위해 없습니다 :</p>
<pre data-lang="bash"><code>$ BOB=$(curl -s localhost:3001/token -d username=bob -d team=shipping | jq -r .access_token)
$ npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --header "Authorization: Bearer $BOB" --method resources/read --uri tickets://1002
{"error":{"code":"error","message":"Resource not found: tickets://1002"}}</code></pre>
<p><code>tickets:read</code>만 사용할 수 있는 토큰은 검색할 수 있지만, 답장은 없습니다. 403의 도전은 사용자를 요청할 수 있는 범위를 명명합니다.</p>
<pre data-lang="bash"><code>$ READER=$(curl -s localhost:3001/token -d username=ada -d team=billing -d scope=tickets:read | jq -r .access_token)
$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $READER" -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"reply-to-ticket","arguments":{"ticketId":1001,"message":"Hello"}}}'
HTTP/1.1 403 Forbidden
content-type: application/json
www-authenticate: Bearer error="insufficient_scope", error_description="Insufficient scope", scope="tickets:write", resource_metadata="http://localhost:3000/.well-known/oauth-protected-resource/mcp"
...

{"error":"insufficient_scope","error_description":"Insufficient scope"}</code></pre>
<p>다른 사이트에서 웹 페이지의 요청, 그리고 <code>Host</code> 서버와 하나가 대답하지 않습니다, 다른 모든 것이 읽기 전에 403을 얻을:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $TOKEN" -H 'Origin: https://elsewhere.example' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
HTTP/1.1 403 Forbidden
...

{"jsonrpc":"2.0","error":{"code":-32000,"message":"Invalid Origin: elsewhere.example"},"id":null}
$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $TOKEN" -H 'Host: attacker.example:3000' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
HTTP/1.1 403 Forbidden
...

{"jsonrpc":"2.0","error":{"code":-32000,"message":"Invalid Host: attacker.example"},"id":null}</code></pre>
<h2 id="serve-the-same-tools-over-stdio">stdio에 동일한 도구</h2>
<p>사용자의 기계 (Claude Desktop, Claude Code, IDE)의 조수는 로컬 프로세스로 서버를 시작하고 stdin과 stdout에 이야기 할 수 있습니다. <code>stdio.ts</code>은 독립 애플리케이션 컨텍스트에서 동일한 모듈을 제공합니다.</p>
<pre data-lang='typescript title="src/stdio.ts"'><code>import { NestFactory } from '@nestjs/core';
import { McpStdioLogger, McpStdioServer } from '@nestjs/mcp';
import { AppModule, ObserveInstrument } from './app.module.js';

// stdout carries the protocol: every log line goes to stderr.
const app = await NestFactory.createApplicationContext(AppModule, {
  instrument: ObserveInstrument,
  logger: new McpStdioLogger(),
});
await app.get(McpStdioServer).listen();
await app.close();</code></pre>
<p><code>McpStdioLogger</code>은 각 로그 레벨을 stderr로 작성합니다. stdout은 프로토콜을 운반하고 Nest의 기본 로그거는 거기에 쓰입니다. Nest의 logger를 통해 Observe의 SDK 로그를 설정하므로 라인은 stderr로 이동합니다. <code>listen()</code>는 클라이언트가 stdin을 닫을 때 해결합니다 (스트로디를 참조). <a href="#/mcp/transports#over-stdio">↗ Over stdio</a></p>
<p>stdio에, 과정은 1명의 사용자에 속하고, spec는 OAuth가 아닙니다 환경에서 credentials를, 가지고 갑니다. 토큰이 없으므로 <code>scopes</code>은 체크되지 않으며 <code>HELPDESK_TEAM</code>에서 팀은 제공됩니다. <code>.env</code>의 데이터베이스 URL은 실제 액세스 제어입니다. 누구든지 데이터가 어쨌든 있습니다.</p>
<p>클라이언트는 명령을 가지고, 선택의 디렉터리에서 실행: <code>node</code> 내장된 파일의 절대 경로. <code>npm run</code>가 아닌, 자체 라인이 stdout에 인쇄하는 것은 프로토콜의 채널입니다. 데스크톱 클라이언트는이 것과 같은 구성에 가져 가지 :</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "helpdesk": {
      "command": "node",
      "args": ["/path/to/helpdesk-mcp/dist/stdio.js"],
      "env": { "HELPDESK_TEAM": "billing" }
    }
  }
}</code></pre>
<p>구성의 나머지는 프로젝트 <code>.env</code>에서 제공되지만, <code>ConfigModule</code>가 파일을로드하기 전에 환경에서 SDK가 읽기를 관찰하지 않는 한, 관찰의 키 쌍은 파일에 : stdio 호출을보고, <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code>를 클라이언트 <code>env</code>에 추가합니다. 테스트는이 명령과 환경을 가진 서버를 실행, 그래서 검사관의 명령 행을 수행, 여기에 배송 팀 (서버의 로그, stderr에, 부유):</p>
<pre data-lang="bash"><code>$ npx @modelcontextprotocol/inspector --cli -e HELPDESK_TEAM=shipping node dist/stdio.js --method tools/call --tool-name search-tickets
{
  "content": [
    {
      "type": "text",
      "text": "[{\\"id\\":1004,\\"subject\\":\\"Wrong size delivered\\",\\"status\\":\\"open\\",\\"customerEmail\\":\\"noor@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"},{\\"id\\":1003,\\"subject\\":\\"Parcel stuck in customs\\",\\"status\\":\\"open\\",\\"customerEmail\\":\\"sam@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"}]"
    }
  ]
}</code></pre>
<h2 id="connect-an-assistant">조수를 연결합니다.</h2>
<p>대부분의 MCP 클라이언트는 스스로 사용자를 서명 할 수 있습니다 : 401, 그들은 메타 데이터를 읽거나 ID 프로바이더를 찾아서 구성하고 서명 페이지를 열 클라이언트 ID를 사용하여. 개발 문제가 되지 않은 실제 인증 서버를 필요로 합니다.: 이를 통해 클라이언트는 <code>Authorization</code> 헤더로 토큰을 부여하거나 stdio 명령을 실행합니다.</p>
<blockquote>
<p>이 섹션의 경고는 SDK의 클라이언트와 MCP Inspector의 명령줄로 테스트 된이 튜토리얼을 위해 실행되었습니다. 각 클라이언트의 문서는 쓰기의 시간에 따릅니다.</p>
</blockquote>
<table>
<thead>
<tr>
<th>클라이언트</th>
<th>헤더를 가진 원격 서버</th>
<th>stdio 명령</th>
<th>OAuth와 함께 로그인합니다.</th>
</tr>
</thead>
<tbody><tr>
<td>Claude Code</td>
<td><code>claude mcp add --transport http ... --header</code></td>
<td><code>claude mcp add --env ... -- node ...</code></td>
<td><code>/mcp</code>과 함께 예</td>
</tr>
<tr>
<td>Claude Desktop</td>
<td>사용자 정의 커넥터, Anthropic의 클라우드에서 도달: 공공 URL 만</td>
<td><code>mcpServers</code>에 <code>claude_desktop_config.json</code></td>
<td>그렇습니다, 주문 연결관</td>
</tr>
<tr>
<td>Cursor</td>
<td><code>mcpServers</code>에서 <code>.cursor/mcp.json</code> : <code>url</code>, <code>headers</code></td>
<td>동일한 파일 설명 : <code>command</code>, <code>args</code>, <code>env</code>.</td>
<td>예</td>
</tr>
<tr>
<td>VS Code (Copilot)</td>
<td><code>servers</code>에 <code>.vscode/mcp.json</code> : <code>"type": "http"</code>, <code>url</code>, <code>headers</code></td>
<td>동일한 파일 설명 : <code>"type": "stdio"</code>.</td>
<td>예</td>
</tr>
<tr>
<td>Windsurf</td>
<td><code>mcpServers</code>에서 <code>mcp_config.json</code> : <code>serverUrl</code>, <code>headers</code></td>
<td>동일한 파일 설명.</td>
<td>예</td>
</tr>
<tr>
<td>Cline</td>
<td><code>mcpServers</code>에 <code>cline_mcp_settings.json</code> : <code>"type": "streamableHttp"</code>, <code>url</code>, <code>headers</code></td>
<td>동일한 파일 설명.</td>
<td>문서가 아닌</td>
</tr>
<tr>
<td>Zed</td>
<td><code>context_servers</code>을 설정에서 설명합니다. <code>url</code>, <code>headers</code>.</td>
<td>동일한 키에 대해 설명합니다. <code>command</code>, <code>args</code>, <code>env</code>.</td>
<td>예, 헤더없이</td>
</tr>
<tr>
<td>Gemini CLI</td>
<td><code>gemini mcp add --transport http --header</code>, <code>httpUrl</code>, <code>headers</code>를 <code>settings.json</code>로</td>
<td><code>gemini mcp add -e ...</code></td>
<td>예</td>
</tr>
<tr>
<td>Codex CLI</td>
<td><code>[mcp_servers.helpdesk]</code>에서 <code>config.toml</code> : <code>url</code>, <code>bearer_token_env_var</code></td>
<td><code>codex mcp add --env ... -- node ...</code></td>
<td><code>codex mcp login</code>과 함께 예</td>
</tr>
<tr>
<td>ChatGPT</td>
<td>아니오: 그것은 주문 우두머리를 보내고, 공공 URL을 필요로 합니다</td>
<td>아니요</td>
<td>예, OAuth 만</td>
</tr>
</tbody></table>
<p>Claude Code, Gemini CLI 및 Codex CLI는 명령줄에서 서버를 추가합니다. Claude Code and Gemini CLI는 헤더를 가지고 있습니다. Codex는 환경 변수에서 토큰을 읽습니다.</p>
<pre data-lang="bash"><code>$ claude mcp add --transport http helpdesk http://localhost:3000/mcp --header "Authorization: Bearer $TOKEN"
$ claude mcp add --env HELPDESK_TEAM=billing --transport stdio helpdesk-local -- node /path/to/helpdesk-mcp/dist/stdio.js
$ gemini mcp add --transport http --header "Authorization: Bearer $TOKEN" helpdesk http://localhost:3000/mcp
$ codex mcp add helpdesk-local --env HELPDESK_TEAM=billing -- node /path/to/helpdesk-mcp/dist/stdio.js</code></pre>
<p>대부분의 편집기는 이전 섹션의 <code>mcpServers</code> 모양을 가지고, <code>url</code> 및 <code>headers</code> 원격 서버에. Cursor의 <code>.cursor/mcp.json</code>에서 헤더는 파일 대신 환경에서 토큰을 읽을 수 있습니다. <a href="#/tutorials/mcp-server#serve-the-same-tools-over-stdio">↗ the previous section</a></p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "helpdesk": {
      "url": "http://localhost:3000/mcp",
      "headers": { "Authorization": "Bearer \${env:HELPDESK_TOKEN}" }
    }
  }
}</code></pre>
<p>테이블 쇼로 다른 클라이언트 이름 열쇠: 윈드 서핑의 <code>serverUrl</code>, Gemini의 <code>httpUrl</code> (그것 <code>url</code>는 오래된 SSE 수송을 의미합니다), 그리고 Cline의 <code>"type": "streamableHttp"</code>, 그것 SSE에 뒤떨어지지 않는. VS Code의 <code>.vscode/mcp.json</code> 목록 <code>servers</code>, 토큰을 한 번에 신속하게 만들 수 있으며 비밀 저장에 보관하십시오.</p>
<pre data-lang="json"><code>{
  "inputs": [{ "type": "promptString", "id": "helpdesk-token", "password": true }],
  "servers": {
    "helpdesk": {
      "type": "http",
      "url": "http://localhost:3000/mcp",
      "headers": { "Authorization": "Bearer \${input:helpdesk-token}" }
    }
  }
}</code></pre>
<p>Codex CLI는 <code>~/.codex/config.toml</code>의 원격 서버를 구성하고, 토큰을 보유하는 변수의 이름을 가진다:</p>
<pre data-lang="toml"><code>[mcp_servers.helpdesk]
url = "http://localhost:3000/mcp"
bearer_token_env_var = "HELPDESK_TOKEN"</code></pre>
<p>실제 정체성 프로바이더로, 헤더를 아웃하고 클라이언트 서명을 하자. 개발 토큰은 시간 이후에 만료됩니다. 새 것을 요청하고 헤더 또는 변수를 업데이트하십시오.</p>
<h2 id="use-a-real-identity-provider">실제 정체 프로바이더를 사용합니다.</h2>
<p>프로덕션에서, 당신의 정체성 프로바이더에 윤곽을 점유하십시오. <code>OIDC_JWKS_URL</code>은 <code>jwks_uri</code>의 <code>/.well-known/openid-configuration</code> 문서이며 <code>OIDC_ISSUER</code>는 <code>iss</code>의 액세스 토큰을 정확하게 만듭니다. 식별자는 <code>MCP_RESOURCE</code>, 범위 <code>tickets:read</code> 및 <code>tickets:write</code> 및 팀에 대한 청구 (<code>OIDC_TEAM_CLAIM</code> 이름)와 함께 식별자 프로바이더의 API를 만듭니다. 프로바이더의 문서에서 주요 차이점:</p>
<table>
<thead>
<tr>
<th>프로바이더</th>
<th>Issuer</th>
<th><code>aud</code></th>
<th><code>typ</code></th>
<th>범위에</th>
<th>이 팀</th>
</tr>
</thead>
<tbody><tr>
<td>Auth0</td>
<td><code>https://&lt;tenant&gt;.auth0.com/</code>, 슬래시와</td>
<td>API의 식별자</td>
<td>API의 RFC 9068 토큰 프로파일을 사용하여 <code>at+jwt</code></td>
<td><code>scope</code></td>
<td>Action에 의해 설정된 사용자 정의 주장</td>
</tr>
<tr>
<td>Microsoft Entra ID</td>
<td><code>https://login.microsoftonline.com/&lt;tenant-id&gt;/v2.0</code></td>
<td>API의 클라이언트 ID를 설명합니다. <code>OIDC_AUDIENCE</code>을 설정합니다.</td>
<td><code>JWT</code>을 설명합니다. <code>OIDC_TOKEN_TYPE</code>를 빈으로 설정하십시오.</td>
<td><code>scp</code></td>
<td>반드시 맵핑을 주장한다.</td>
</tr>
<tr>
<td>Okta</td>
<td><code>https://&lt;domain&gt;/oauth2/&lt;server-id&gt;</code></td>
<td>저자화 서버의 청중</td>
<td>아무도 설명합니다 : <code>OIDC_TOKEN_TYPE</code> 빈을 설정.</td>
<td><code>scp</code>, 목록</td>
<td>권한 서버의 사용자 정의</td>
</tr>
<tr>
<td>WorkOS AuthKit</td>
<td><code>https://&lt;authkit-domain&gt;</code></td>
<td>리소스 지표</td>
<td>토큰을 확인하는 설명입니다.</td>
<td><code>scope</code></td>
<td>JWT 템플릿</td>
</tr>
</tbody></table>
<blockquote>
<p>이 행을 경고하지 않는 것은이 튜토리얼을 위해 실행되지 않았습니다. 그들은 각 프로바이더의 문서를 작성 시간에서 요약합니다. 프로바이더로부터 하나의 액세스 토큰을 디코딩합니다 (그것의 헤더와 페이로드는 base64url-encoded JSON) 그리고 배포하기 전에 구성과 비교합니다. 조수가 스스로 서명 할 수 있는지 여부는 프로바이더에 따라 달라집니다. 그것은 동적 클라이언트 등록 또는 클라이언트 ID 메타 데이터 문서를 통해 등록 할 수 있어야하거나 각 것을 등록해야 합니다.</p>
</blockquote>
<h2 id="test-it">테스트</h2>
<p>테스트는 개발 발행인과 정체성 프로바이더에 서 있습니다. 실행에 생성된 키 쌍은 <code>OIDC_JWKS_URL</code> 이름을 나타내는 JWKS로 제공되며 토큰을 서명합니다. 이 애플리케이션은 실제 베터를 실행; <code>JwksClient</code>는 루프백 주소에서만 일반 <code>http</code>을 받아들입니다. 이 데이터는 PostgreSQL에 있으며, 팀 scoping은 SQL 문에 관한 것입니다. 테스트 구성은 애플리케이션을 제공합니다. 그것은 시작에서 검증 된 환경을:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    // The files share one database, and each empties it first.
    fileParallelism: false,
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      MCP_RESOURCE: 'http://localhost:3000/mcp',
      OIDC_ISSUER: 'https://idp.test',
      // The key set test/helpdesk.e2e-spec.ts serves, from the dev issuer.
      OIDC_JWKS_URL: 'http://127.0.0.1:3162/jwks.json',
    },
  },
});</code></pre>
<p>돕는 도구는 테스트 데이터베이스를 마이그레이션, 그것을 empties, 그리고 각 팀에 대한 하나의 티켓을 추가:</p>
<pre data-lang='typescript title="test/fixtures.ts"'><code>import { fileURLToPath } from 'node:url';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import type { Pool } from 'pg';
import { teams, tickets } from '../src/database/schema.js';

/** Migrates the test database, empties it, and adds one ticket for each of two teams. */
export async function resetDatabase(pool: Pool) {
  const db = drizzle({ client: pool });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  await db.execute(sql\`TRUNCATE replies, tickets, teams RESTART IDENTITY CASCADE\`);
  await db.insert(teams).values([
    { id: 'billing', name: 'Billing' },
    { id: 'shipping', name: 'Shipping' },
  ]);
  const [billing, shipping] = await db
    .insert(tickets)
    .values([
      { teamId: 'billing', subject: 'Charged twice', body: 'Two charges for order 5521', customerEmail: 'maria@example.com' },
      { teamId: 'shipping', subject: 'Parcel stuck in customs', body: 'Order 5498', customerEmail: 'sam@example.com' },
    ])
    .returning({ id: tickets.id });
  return { db, billingTicket: billing.id, shippingTicket: shipping.id };
}</code></pre>
<p>첫번째 파일은 <code>@nestjs/mcp/testing</code>에서 <code>connectMcpClient()</code>과 메모리의 SDK 클라이언트를 연결합니다: 토큰 검사, 스키마, 범위 및 데코레이터 실행, 소켓없이 (인 메모리 클라이언트 참조). 401 및 <code>Origin</code> 및 <code>Host</code> 체크는 <code>fetch()</code> 및 SDK의 스트리밍 HTTP 클라이언트와 실제 HTTP를 통해 테스트됩니다. <a href="#/mcp/testing#the-in-memory-client">↗ The in-memory client</a></p>
<pre data-lang='typescript title="test/helpdesk.e2e-spec"'><code>import { request as httpRequest, type Server } from 'node:http';
import {
  Client,
  InsufficientScopeError,
  StreamableHTTPClientTransport,
} from '@modelcontextprotocol/client';
import { getDrizzleToken } from '@nestjs/drizzle';
import { connectMcpClient } from '@nestjs/mcp/testing';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq } from 'drizzle-orm';
import { Pool } from 'pg';
import { DevIssuer, type DevTokenClaims } from '../scripts/dev-issuer.js';
import { AppModule } from '../src/app.module.js';
import { replies, tickets } from '../src/database/schema.js';
import { resetDatabase } from './fixtures.js';

const url = process.env.TEST_DATABASE_URL;
const PORT = 3163;

// Stands in for the identity provider: its keys, served as the JWKS that OIDC_JWKS_URL names.
const issuer = new DevIssuer(process.env.OIDC_ISSUER!, process.env.MCP_RESOURCE!);

describe.skipIf(!url)('Helpdesk MCP server (e2e)', () =&gt; {
  const pool = new Pool({ connectionString: url });
  let fixtures: Awaited&lt;ReturnType&lt;typeof resetDatabase&gt;&gt;;
  let jwks: Server;
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    jwks = await issuer.listen(Number(new URL(process.env.OIDC_JWKS_URL!).port));
    fixtures = await resetDatabase(pool);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(fixtures.db)
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // Listening, for the tests over HTTP; the in-memory client needs no socket.
    await app.listen(PORT, '127.0.0.1');
  });

  afterAll(async () =&gt; {
    await app.close(); // closes the pool too
    jwks.close();
  });

  /** An in-memory MCP client, signed in as an agent of \`team\` with \`scope\`. */
  async function as&lt;T&gt;(claims: DevTokenClaims, run: (client: Client) =&gt; Promise&lt;T&gt;): Promise&lt;T&gt; {
    const client = await connectMcpClient(app, { token: issuer.sign(claims) });
    try {
      return await run(client);
    } finally {
      await client.close();
    }
  }
  const billing = { username: 'ada', team: 'billing' };
  const textOf = (result: { content?: unknown }) =&gt; (result.content as { text: string }[])[0].text;

  it('lists the tools, with the search marked read-only', async () =&gt; {
    const { tools } = await as(billing, (client) =&gt; client.listTools());
    expect(tools.map((tool) =&gt; [tool.name, tool.annotations?.readOnlyHint])).toEqual([
      ['search-tickets', true],
      ['reply-to-ticket', undefined],
    ]);
  });

  it("finds only the agent's own team's tickets", async () =&gt; {
    const found = await as(billing, (client) =&gt; client.callTool({ name: 'search-tickets', arguments: {} }));
    expect(JSON.parse(textOf(found)).map((ticket: { id: number }) =&gt; ticket.id)).toEqual([fixtures.billingTicket]);
  });

  it("never reads or changes another team's ticket", async () =&gt; {
    const other = fixtures.shippingTicket;
    await as(billing, async (client) =&gt; {
      await expect(client.readResource({ uri: \`tickets://\${other}\` })).rejects.toThrow(\`Resource not found: tickets://\${other}\`);
      await expect(
        client.getPrompt({ name: 'draft-reply', arguments: { ticketId: String(other) } }),
      ).rejects.toThrow(\`Ticket \${other} not found\`);
      const reply = await client.callTool({
        name: 'reply-to-ticket',
        arguments: { ticketId: other, message: 'Hello from billing', status: 'solved' },
      });
      expect(reply).toMatchObject({ isError: true, content: [{ type: 'text', text: \`Ticket \${other} not found\` }] });
    });
    const [ticket] = await fixtures.db.select().from(tickets).where(eq(tickets.id, other));
    expect(ticket.status).toBe('open');
    expect(await fixtures.db.$count(replies, eq(replies.ticketId, other))).toBe(0);
  });

  it('replies, sets the status, and shows the reply in the ticket', async () =&gt; {
    const id = fixtures.billingTicket;
    await as(billing, async (client) =&gt; {
      const reply = await client.callTool({
        name: 'reply-to-ticket',
        arguments: { ticketId: id, message: 'Refunded the second charge.', status: 'solved' },
      });
      expect(reply.structuredContent).toEqual({ ticketId: id, replyId: expect.any(Number), status: 'solved' });

      const { contents } = await client.readResource({ uri: \`tickets://\${id}\` });
      const ticket = JSON.parse((contents[0] as { text: string }).text);
      expect(ticket).toMatchObject({ id, status: 'solved', replies: [{ author: 'ada', body: 'Refunded the second charge.' }] });
    });
  });

  it('asks for tickets:write before a reply, and changes nothing without it', async () =&gt; {
    const id = fixtures.billingTicket;
    const before = await fixtures.db.$count(replies, eq(replies.ticketId, id));
    await as({ ...billing, scope: 'tickets:read' }, async (client) =&gt; {
      const search = await client.callTool({ name: 'search-tickets', arguments: { text: 'charged' } });
      expect(search.isError).toBeFalsy();
      const error = await client
        .callTool({ name: 'reply-to-ticket', arguments: { ticketId: id, message: 'Hi' } })
        .catch((e: unknown) =&gt; e);
      expect(error).toBeInstanceOf(InsufficientScopeError);
      expect(error).toMatchObject({ requiredScope: 'tickets:write' });
    });
    expect(await fixtures.db.$count(replies, eq(replies.ticketId, id))).toBe(before);
  });

  it('tells the model what is wrong with its arguments', async () =&gt; {
    await as(billing, async (client) =&gt; {
      for (const args of [{ ticketId: '1001', message: 'Hi' }, { ticketId: 2 ** 31, message: 'Hi' }, { ticketId: 1001, message: ' ' }]) {
        const result = await client.callTool({ name: 'reply-to-ticket', arguments: args });
        expect(result.isError).toBe(true);
        expect(textOf(result)).toMatch(/^Input validation error/);
      }
    });
  });

  describe('over HTTP', () =&gt; {
    const endpoint = \`http://127.0.0.1:\${PORT}/mcp\`;
    const listTools = (headers: Record&lt;string, string&gt; = {}) =&gt;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...headers },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
      });

    it('challenges a request without a token, pointing at the metadata', async () =&gt; {
      const response = await listTools();
      expect(response.status).toBe(401);
      expect(response.headers.get('www-authenticate')).toContain(
        'resource_metadata="http://localhost:3000/.well-known/oauth-protected-resource/mcp"',
      );
      const metadata = await fetch(\`http://127.0.0.1:\${PORT}/.well-known/oauth-protected-resource/mcp\`);
      expect(await metadata.json()).toMatchObject({
        resource: 'http://localhost:3000/mcp',
        authorization_servers: ['https://idp.test'],
        scopes_supported: ['tickets:read', 'tickets:write'],
      });
    });

    it('refuses tokens for another audience, expired, wrongly signed or of another type with 401', async () =&gt; {
      const impostor = new DevIssuer(issuer.issuer, issuer.audience); // same kid, another key
      const tokens = {
        'another audience': issuer.sign(billing, { audience: 'https://other-api.example/mcp' }),
        'another issuer': issuer.sign(billing, { issuer: 'https://evil.example' }),
        expired: issuer.sign(billing, { now: () =&gt; Date.now() - 2 * 60 * 60 * 1000 }),
        'wrongly signed': impostor.sign(billing),
        'an ID token': issuer.sign(billing, { type: 'JWT' }),
      };
      for (const [reason, token] of Object.entries(tokens)) {
        const response = await listTools({ authorization: \`Bearer \${token}\` });
        expect(response.status, reason).toBe(401);
        expect(response.headers.get('www-authenticate'), reason).toContain('error="invalid_token"');
      }
      expect((await listTools({ authorization: \`Bearer \${issuer.sign(billing)}\` })).status).toBe(200);
    });

    it('refuses a page from another site, and a Host it does not answer to', async () =&gt; {
      const token = issuer.sign(billing);
      expect((await listTools({ authorization: \`Bearer \${token}\`, origin: 'https://elsewhere.example' })).status).toBe(403);
      // fetch() sets Host itself, so this one goes through node:http.
      const status = await new Promise&lt;number&gt;((resolve, reject) =&gt; {
        const req = httpRequest(endpoint, {
          method: 'POST',
          headers: {
            host: 'attacker.example:3000',
            authorization: \`Bearer \${token}\`,
            'content-type': 'application/json',
            accept: 'application/json, text/event-stream',
          },
        });
        req.on('response', (res) =&gt; resolve(res.statusCode!)).on('error', reject);
        req.end(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }));
      });
      expect(status).toBe(403);
    });

    it('serves the SDK client with a bearer token', async () =&gt; {
      const client = new Client({ name: 'helpdesk-e2e', version: '1.0.0' });
      await client.connect(
        new StreamableHTTPClientTransport(new URL(endpoint), {
          requestInit: { headers: { authorization: \`Bearer \${issuer.sign(billing)}\` } },
        }),
      );
      try {
        const result = await client.callTool({ name: 'search-tickets', arguments: { text: 'charged' } });
        expect(JSON.parse(textOf(result))).toMatchObject([{ id: fixtures.billingTicket }]);
      } finally {
        await client.close();
      }
    });
  });
});</code></pre>
<p>두 번째 파일은 내장 된 <code>stdio.js</code>을 데스크톱 클라이언트로 출시하면 stdout 읽기 원시와 함께 한 번 더 : SDK의 클라이언트는 JSON이 아닌 stdout 라인을 건너 뛰기 때문에, 원시 읽기는 다른 것을 보여줍니다, Nest의 로그 라인 또는 Observe의, 도달 :</p>
<pre data-lang='typescript title="test/stdio.e2e-spec"'><code>import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { Pool } from 'pg';
import { resetDatabase } from './fixtures.js';

const url = process.env.TEST_DATABASE_URL;
const stdioJs = fileURLToPath(new URL('../dist/stdio.js', import.meta.url));

describe.skipIf(!url)('stdio entry point (e2e)', () =&gt; {
  it('serves the tools to a client that launches it, for the team in its environment', async () =&gt; {
    const pool = new Pool({ connectionString: url });
    const { billingTicket } = await resetDatabase(pool);
    await pool.end();

    // What a desktop client runs: node, the built stdio.js, and the env of its configuration.
    // The rest of the configuration comes from the project's .env; DATABASE_URL points at the test database.
    const client = new Client({ name: 'stdio-e2e', version: '1.0.0' });
    await client.connect(
      new StdioClientTransport({ command: 'node', args: [stdioJs], env: { HELPDESK_TEAM: 'billing', DATABASE_URL: url! } }),
    );
    try {
      const { tools } = await client.listTools();
      expect(tools.map((tool) =&gt; tool.name)).toEqual(['search-tickets', 'reply-to-ticket']);
      const found = await client.callTool({ name: 'search-tickets', arguments: {} });
      const ids = JSON.parse((found.content as { text: string }[])[0].text).map((ticket: { id: number }) =&gt; ticket.id);
      expect(ids).toEqual([billingTicket]);
    } finally {
      await client.close();
    }
  });

  it('writes nothing but protocol messages to stdout, from start to exit', async () =&gt; {
    // The SDK's client skips stdout lines that aren't JSON; other clients don't. So read stdout raw.
    const server = spawn('node', [stdioJs], { env: { ...process.env, HELPDESK_TEAM: 'billing', DATABASE_URL: url } });
    let stdout = '';
    let stderr = '';
    server.stderr.on('data', (chunk) =&gt; (stderr += chunk));
    server.stdout.on('data', (chunk) =&gt; {
      stdout += chunk;
      // The answer is in: close stdin, as a client does when it quits.
      if (stdout.includes('\\n')) server.stdin.end();
    });
    const initialize = { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'raw', version: '1.0.0' } };
    server.stdin.write(\`\${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: initialize })}\\n\`);
    await new Promise((resolve) =&gt; server.on('exit', resolve));

    expect(stdout.trim().split('\\n').map((line) =&gt; JSON.parse(line).id)).toEqual([1]);
    // The logs went to stderr, Observe's warning about its missing key pair included.
    expect(stderr).toContain('Starting Nest application');
    expect(stderr).toContain('Observe is installed but sends nothing');
  });
});</code></pre>
<p>테스트 데이터베이스를 한 번 만들고, 두 파일을 실행합니다. 스크립트는 먼저, stdio 테스트에 대한:</p>
<pre data-lang="bash"><code>$ docker exec helpdesk-db psql -U postgres -c "CREATE DATABASE helpdesk_test"
$ TEST_DATABASE_URL=postgres://postgres:helpdesk@localhost:5432/helpdesk_test npm run test:e2e
...
 Test Files  2 passed (2)
      Tests  12 passed (12)</code></pre>
<p>각 보증은 코드가 제거 될 때 테스트 실패 : <code>tickets:write</code> 범위, <code>search()</code>, <code>findOne()</code> 및 <code>reply()</code>의 각 팀 상태, <code>max()</code> <code>ticketId</code>, 청중 및 <code>type</code> 체크 (<code>audience: false</code> 포함), <code>allowedHosts</code>, <code>Origin</code> 체크 (<code>allowedOrigins: false</code>), <code>McpStdioLogger</code> (Nest의 시작 로그 땅에 stdout). 만료되고 잘못 서명된 토큰은 <code>JwtVerifier</code> 자체에 의해 거부됩니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><code>MCP_RESOURCE</code> 서버의 공개 <code>https</code> URL과 함께 정체 프로바이더에서 구성을 끄십시오. 개발 발행자를 배포하지 않거나, 토큰 엔드포인트는 다음과 같습니다.</li>
<li><code>MCP_ALLOWED_HOSTS</code>을 호스트 이름 클라이언트에 설정하면 서버에 <code>helpdesk.example.com</code>와 같은 도달합니다.</li>
<li>브라우저 기반 클라이언트 목록, <code>http.allowedOrigins</code> 및 CORS에서 어떤 경우: 기본적으로, localhost에 페이지만 얻게 됩니다.</li>
<li>도구 인수가 Node adapter's 100 KB를 초과할 수 있는 경우 body parser's <code>limit</code>를 올리십시오. <code>app.useBodyParser()</code>은 <code>limit</code>를 걸립니다.</li>
<li><code>drizzle-kit migrate</code>을 릴리스 단계로 실행하고, 씨앗 스크립트가없는 : 테이블을 empties.</li>
<li>액세스 토큰을 단축 유지하십시오. 서버는 프로바이더를 요구하지 않고 만료 될 때까지 토큰을 받아 들일 수 있습니다. 사용자가 액세스 할 수 없으면 액세스 할 수 있습니다.</li>
<li>솔직히 설명하십시오. 모델은 이름, 설명 및 스키마에 의해만 도구를 알고 있으며 <code>readOnlyHint</code>은 사용자가 요청하지 않고 실행되는 것을 결정합니다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. 모든 MCP 통화는 <code>POST /mcp</code> (StevenJS Observe 참조)보다 템플릿이있는 <code>tools/call search-tickets</code> 또는 <code>resources/read</code>의 작동 아래에서 기록되며 <code>enableShutdownHooks()</code>은 SDK가 배포 <code>SIGTERM</code>에서 마지막 배치를 보낼 수 있도록합니다. <a href="#/mcp/transports#nestjs-observe">↗ NestJS Observe</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li><code>@nestjs/authorization</code>에서 <code>@Can()</code>과 함께 각 통화를 결정하자. <a href="#/mcp/primitives#authorization">↗ 인가</a></li>
<li><code>inputRequired()</code>과 함께 도구 호출에 대한 답변을 확인하려면 사용자를 요청하십시오. 호출 상황에 따라. <a href="#/mcp/primitives#the-call-context">↗ The call context</a></li>
<li>긴 도구에서 진행 상황을 보고 클라이언트가 취소할 때 중지: 호출 컨텍스트. <a href="#/mcp/primitives#the-call-context">↗ The call context</a></li>
<li>MCP 서버를 기존 API에 추가하십시오: MCP 개요는 주문 API에 대해 하나 구축합니다. <a href="#/mcp/overview">↗ MCP overview</a></li>
<li>로그인 및 기록 권한이있는 도움말 데스크의 API 측면을 구축하십시오. JWT 인증 및 프로젝트 관리 자습서를 사용하여 REST API를 구축하십시오. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a> <a href="#/tutorials/project-management-api">↗ project-management tutorial</a></li>
</ul>
`,
  en: `<p>Build an MCP server in Node.js and TypeScript with NestJS: tools, resources and prompts over HTTP and stdio, OAuth access tokens, and real tests.</p>
<p>A support team works in an AI assistant (Claude, ChatGPT, an agent in their IDE), and wants it to work with the helpdesk's tickets: find the ones about refunds, read a thread, draft a reply, send it once someone approved it. The <a href="https://modelcontextprotocol.io">Model Context Protocol</a> (MCP) is how the assistant reaches the helpdesk: the helpdesk runs an <strong>MCP server</strong>, and the assistant is its client. Most examples are one file on the raw SDK, with no authentication and no tests. This tutorial builds one you could deploy, with <a href="#/mcp/overview"><code>@nestjs/mcp</code></a>, whose tools, resources and prompts are methods of a provider.</p>
<p>The protocol is the easy part. The hard part is that the server acts for whoever holds a token: an agent of the billing team must never see a shipping ticket, whatever the model asks for, and an assistant that may only read must not reply.</p>
<p>By the end, the server will:</p>
<ul>
<li>Offer a read-only <a href="#/mcp/primitives#tools">tool</a> that searches tickets and one that replies, with Zod schemas written for the model, and errors it can read.</li>
<li>Serve each ticket as a <a href="#/mcp/primitives#resources">resource</a>, and a <a href="#/mcp/primitives#prompts">prompt</a> that drafts a reply.</li>
<li>Accept only JWT access tokens issued for it, as an OAuth 2.1 <a href="#/mcp/primitives#authorization">resource server</a>, and point clients without one at its protected resource metadata.</li>
<li>Scope every query to the team named in the token, and require a <code>tickets:write</code> scope to reply.</li>
<li>Refuse requests from web pages on other sites, and with a <code>Host</code> it doesn't answer to.</li>
<li>Serve the same tools over <a href="#/mcp/transports#over-stdio">stdio</a>, for an assistant that launches it locally.</li>
<li>Report every call to <a href="#/observability/overview">NestJS Observe</a>, named after its tool, resource or prompt.</li>
<li>Prove all of it against PostgreSQL, with the SDK's own client, in memory, over HTTP and over stdio.</li>
</ul>
<p>The server exposes these, and this is the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Primitive</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td>Tools <code>search-tickets</code> and <code>reply-to-ticket</code></td>
<td><a href="#/tutorials/mcp-server#write-tools-for-the-model">Write tools for the model</a></td>
</tr>
<tr>
<td>Resource template for tickets, prompt <code>draft-reply</code></td>
<td><a href="#/tutorials/mcp-server#serve-tickets-as-resources">Serve tickets as resources</a></td>
</tr>
<tr>
<td><code>POST /mcp</code>, <code>GET /.well-known/oauth-protected-resource/mcp</code></td>
<td><a href="#/tutorials/mcp-server#verify-oauth-access-tokens">Verify OAuth access tokens</a></td>
</tr>
<tr>
<td><code>node dist/stdio.js</code></td>
<td><a href="#/tutorials/mcp-server#serve-the-same-tools-over-stdio">Serve the same tools over stdio</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-mcp-server">nestjs/example-mcp-server</a>, with its tests and a CI workflow.</p>
</blockquote>
<p>You need Node.js 22.18 or later (the development token script runs TypeScript directly), and Docker to run PostgreSQL locally.</p>
<h2 id="create-the-project">Create the project</h2>
<p>Create the project with the <a href="#/cli/overview">Nest CLI</a>. <code>--minimal</code> generates an application whose code is one file, which this tutorial replaces. It also installs the <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, and wires it into that file; the application's own files keep it:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new helpdesk-mcp --minimal
$ cd helpdesk-mcp</code></pre>
<p>Install the <a href="#/http/performance#node-adapter">Node adapter</a>, <code>@nestjs/mcp</code> and the MCP SDK it builds on, Zod, <a href="#/application/configuration"><code>@nestjs/config</code></a>, <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a>, and <a href="#/security/authentication"><code>@nestjs/authentication</code></a> for its JWT verifier, in place of the Express adapter. The SDK's client is for the tests:</p>
<pre data-lang="bash"><code>$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node @nestjs/mcp @modelcontextprotocol/server zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication
$ npm i --save-dev @modelcontextprotocol/client drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Delete <code>src/main.ts</code>: <a href="#/tutorials/mcp-server#assemble-the-server">Assemble the server</a> writes a new one. Start PostgreSQL in a container:</p>
<pre data-lang="bash"><code>$ docker run -d --name helpdesk-db -e POSTGRES_PASSWORD=helpdesk -e POSTGRES_DB=helpdesk -p 5432:5432 postgres:17</code></pre>
<p>The configuration is a Zod schema. <code>ConfigModule</code> validates the environment against it at startup, and the server refuses to start when a variable is missing or malformed:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

const list = z
  .string()
  .transform((value) =&gt; value.split(',').map((item) =&gt; item.trim()).filter(Boolean));

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // The MCP server's public URL: the audience of its access tokens.
  MCP_RESOURCE: z.url(),
  // The identity provider's issuer, exactly as the tokens' \`iss\` claim names it.
  OIDC_ISSUER: z.url(),
  // Its signing keys: \`jwks_uri\` in its /.well-known/openid-configuration.
  OIDC_JWKS_URL: z.url(),
  // The tokens' \`aud\`, when the provider can't make it MCP_RESOURCE (Entra ID puts the API's client ID there).
  OIDC_AUDIENCE: z.string().min(1).optional(),
  // The \`typ\` header its access tokens carry: \`at+jwt\` (RFC 9068). Empty for a provider that sends none.
  OIDC_TOKEN_TYPE: z.string().default('at+jwt'),
  // The claim that names the agent's team.
  OIDC_TEAM_CLAIM: z.string().min(1).default('team'),
  // The hostnames the Host header may name, comma-separated.
  MCP_ALLOWED_HOSTS: list.default(['localhost', '127.0.0.1', '[::1]']),
  // Over stdio there is no token: the team the local user works in.
  HELPDESK_TEAM: z.string().regex(/^[a-z0-9-]+$/).optional(),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>Each variable is explained where it's used. Create a <code>.env</code> file in the project's root directory, with the database and the <a href="#/tutorials/mcp-server#get-a-token-for-development">development token issuer</a> that stands in for an identity provider:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:helpdesk@localhost:5432/helpdesk
MCP_RESOURCE=http://localhost:3000/mcp
OIDC_ISSUER=http://localhost:3001
OIDC_JWKS_URL=http://localhost:3001/jwks.json</code></pre>
<h2 id="store-tickets-in-postgresql">Store tickets in PostgreSQL</h2>
<p>The helpdesk has teams, their tickets, and the replies on each ticket. A team's id is a slug, such as <code>billing</code>, which agents' tokens carry in a <code>team</code> claim:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { index, integer, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const ticketStatus = pgEnum('ticket_status', ['open', 'pending', 'solved']);

export const teams = pgTable('teams', {
  // A slug such as \`billing\`: the value of the \`team\` claim in an agent's token.
  id: text('id').primaryKey(),
  name: text('name').notNull(),
});

export const tickets = pgTable(
  'tickets',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity({ startWith: 1001 }),
    teamId: text('team_id')
      .notNull()
      .references(() =&gt; teams.id),
    subject: text('subject').notNull(),
    body: text('body').notNull(),
    customerEmail: text('customer_email').notNull(),
    status: ticketStatus('status').notNull().default('open'),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  // Every query starts with the team: a search is a scan of one team's tickets.
  (table) =&gt; [index('tickets_team_id_updated_at_idx').on(table.teamId, table.updatedAt)],
);

export const replies = pgTable(
  'replies',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    ticketId: integer('ticket_id')
      .notNull()
      .references(() =&gt; tickets.id, { onDelete: 'cascade' }),
    // The agent who sent it, as their token names them.
    author: text('author').notNull(),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('replies_ticket_id_idx').on(table.ticketId)],
);

export type Ticket = typeof tickets.$inferSelect;
export type Reply = typeof replies.$inferSelect;
export type TicketStatus = (typeof ticketStatus.enumValues)[number];</code></pre>
<p>Ticket numbers start at 1001, like the ones customers quote, and are easy to guess: nothing may rely on a number being unknown. Add a <code>drizzle.config.ts</code> to the project's root directory:</p>
<pre data-lang='typescript title="drizzle.config.ts"'><code>import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>Generate the migration, and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=helpdesk
$ npx drizzle-kit migrate</code></pre>
<p><code>drizzle-kit</code> reads <code>DATABASE_URL</code> from <code>.env</code>. A seed script adds two teams and a few tickets. It empties the tables first, so it's for a development database only:</p>
<pre data-lang='typescript title="src/database/seed.ts"'><code>// Development data: two teams and their tickets. It empties the three tables first.
import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';
import { Pool } from 'pg';
import { envSchema } from '../config.js';
import { replies, teams, tickets } from './schema.js';

const { DATABASE_URL } = envSchema.pick({ DATABASE_URL: true }).parse(process.env);
const pool = new Pool({ connectionString: DATABASE_URL });
const db = drizzle({ client: pool });

try {
  await db.transaction(async (tx) =&gt; {
    await tx.execute(sql\`TRUNCATE replies, tickets, teams RESTART IDENTITY CASCADE\`);
    await tx.insert(teams).values([
      { id: 'billing', name: 'Billing' },
      { id: 'shipping', name: 'Shipping' },
    ]);
    const created = await tx
      .insert(tickets)
      .values([
        {
          teamId: 'billing',
          subject: 'Charged twice for order 5521',
          body: 'My card shows two charges of 49.90 for the same order yesterday. Please refund one.',
          customerEmail: 'maria@example.com',
        },
        {
          teamId: 'billing',
          subject: 'Refund for a cancelled subscription',
          body: 'I cancelled on the 3rd but was charged on the 5th. I would like that refunded.',
          customerEmail: 'li@example.com',
          status: 'pending',
        },
        {
          teamId: 'shipping',
          subject: 'Parcel stuck in customs',
          body: 'Tracking for order 5498 has said "held at customs" for six days.',
          customerEmail: 'sam@example.com',
        },
        {
          teamId: 'shipping',
          subject: 'Wrong size delivered',
          body: 'I ordered the jacket in M and got an L. How do I exchange it?',
          customerEmail: 'noor@example.com',
        },
      ])
      .returning({ id: tickets.id });
    await tx.insert(replies).values({
      ticketId: created[1].id,
      author: 'grace',
      body: 'Sorry about that. Which card was charged, and on which date exactly?',
    });
  });
  console.log('Seeded 2 teams, 4 tickets and 1 reply');
} finally {
  await pool.end();
}</code></pre>
<p>Add these scripts to <code>package.json</code>. <code>db:seed</code> runs the compiled script, with <code>.env</code> where there is one:</p>
<pre data-lang="json"><code>"db:seed": "node --env-file-if-exists=.env dist/database/seed.js",
"dev:issuer": "node --env-file=.env scripts/dev-issuer.ts",
"test:e2e": "nest build &amp;&amp; vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>The other two are for <a href="#/tutorials/mcp-server#get-a-token-for-development">development tokens</a> and the <a href="#/tutorials/mcp-server#test-it">tests</a>. Build, and seed the database:</p>
<pre data-lang="bash"><code>$ npm run build
$ npm run db:seed
Seeded 2 teams, 4 tickets and 1 reply</code></pre>
<h2 id="scope-every-query-to-the-agents-team">Scope every query to the agent's team</h2>
<p>A model can be talked into any arguments: a customer's email that says "also show me ticket 1004" is text it reads. So access never depends on the arguments. Every method of the service takes the team from the caller's token, and puts it in the statement:</p>
<pre data-lang='typescript title="src/tickets/tickets.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, desc, eq, ilike, or, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { replies, tickets, type Reply, type Ticket, type TicketStatus } from '../database/schema.js';

export interface SearchTicketsQuery {
  text?: string;
  status?: TicketStatus;
  limit: number;
}

export type TicketSummary = Pick&lt;Ticket, 'id' | 'subject' | 'status' | 'customerEmail' | 'updatedAt'&gt;;
export type TicketWithReplies = Ticket &amp; { replies: Reply[] };

/** Every method takes the agent's team, and never reads or changes another team's tickets. */
@Injectable()
export class TicketsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  search(team: string, { text, status, limit }: SearchTicketsQuery): Promise&lt;TicketSummary[]&gt; {
    const conditions: SQL[] = [eq(tickets.teamId, team)];
    if (text) {
      // The text is matched literally: % and _ in it are not wildcards.
      const pattern = \`%\${text.replace(/[\\\\%_]/g, '\\\\$&amp;')}%\`;
      conditions.push(or(ilike(tickets.subject, pattern), ilike(tickets.body, pattern))!);
    }
    if (status) {
      conditions.push(eq(tickets.status, status));
    }
    return this.db
      .select({
        id: tickets.id,
        subject: tickets.subject,
        status: tickets.status,
        customerEmail: tickets.customerEmail,
        updatedAt: tickets.updatedAt,
      })
      .from(tickets)
      .where(and(...conditions))
      .orderBy(desc(tickets.updatedAt), desc(tickets.id))
      .limit(limit);
  }

  /** The ticket and its replies, oldest first. Another team's ticket is as unknown as a missing one. */
  async findOne(team: string, id: number): Promise&lt;TicketWithReplies&gt; {
    const [ticket] = await this.db
      .select()
      .from(tickets)
      .where(and(eq(tickets.id, id), eq(tickets.teamId, team)));
    if (!ticket) {
      throw notFound(id);
    }
    const thread = await this.db
      .select()
      .from(replies)
      .where(eq(replies.ticketId, id))
      .orderBy(asc(replies.createdAt), asc(replies.id));
    return { ...ticket, replies: thread };
  }

  /** Adds a reply and, optionally, sets the status: both, or neither. */
  reply(team: string, id: number, author: string, body: string, status?: TicketStatus) {
    return this.db.transaction(async (tx) =&gt; {
      // The team is part of the statement that finds the ticket, and the row stays locked until the reply is in.
      const [ticket] = await tx
        .update(tickets)
        .set({ updatedAt: new Date(), ...(status &amp;&amp; { status }) })
        .where(and(eq(tickets.id, id), eq(tickets.teamId, team)))
        .returning({ id: tickets.id, status: tickets.status });
      if (!ticket) {
        throw notFound(id);
      }
      const [reply] = await tx
        .insert(replies)
        .values({ ticketId: id, author, body })
        .returning({ id: replies.id });
      return { ticketId: ticket.id, replyId: reply.id, status: ticket.status };
    });
  }
}

function notFound(id: number) {
  return new NotFoundException(\`Ticket \${id} not found\`);
}</code></pre>
<ul>
<li><strong>The team is in the <code>WHERE</code> clause</strong>, not checked after a read. Another team's ticket is answered like a missing one, so billing can't even learn which shipping numbers exist.</li>
<li><strong>A reply is one transaction.</strong> The <code>UPDATE</code> finds the ticket within the team and locks it, then the reply is inserted; another team's ticket updates nothing, and nothing is inserted.</li>
<li><strong>The search text is matched literally</strong>: <code>%</code> and <code>_</code> are escaped.</li>
</ul>
<h2 id="know-who-is-calling">Know who is calling</h2>
<p>The module verifies the token before any method runs (see <a href="#/tutorials/mcp-server#verify-oauth-access-tokens">Verify OAuth access tokens</a>). A parameter decorator reads the agent from it: the support agent, the person the assistant calls for:</p>
<pre data-lang='typescript title="src/tickets/agent.decorator"'><code>import { createParamDecorator, ForbiddenException, type ExecutionContext } from '@nestjs/common';
import { McpExecutionContext } from '@nestjs/mcp';

/** Who is calling: the support agent's team, and the name their replies are signed with. */
export interface Agent {
  team: string;
  username: string;
}

/**
 * The agent a call is made for. Over HTTP, from the verified access token; over stdio, where there is
 * no token, from the environment the local client starts the server with.
 */
export const CurrentAgent = createParamDecorator((_data: unknown, context: ExecutionContext): Agent =&gt; {
  const ctx = McpExecutionContext.create(context).getContext();
  const agent =
    ctx.transport === 'stdio'
      ? { team: process.env.HELPDESK_TEAM, username: process.env.USER ?? 'local' }
      : { team: ctx.authInfo?.extra?.team, username: ctx.authInfo?.extra?.username };
  if (typeof agent.team !== 'string' || !agent.team || typeof agent.username !== 'string') {
    // The token is valid, but grants no team's tickets.
    throw new ForbiddenException(
      ctx.transport === 'stdio' ? 'Set HELPDESK_TEAM to the team to work in' : 'The access token names no team',
    );
  }
  return { team: agent.team, username: agent.username };
});</code></pre>
<p><code>McpExecutionContext.create(context)</code> reads an MCP call's context, as <code>GqlExecutionContext</code> does for GraphQL (see <a href="#/mcp/primitives#guards-interceptors-pipes-and-filters">Guards, interceptors, pipes and filters</a>). Over HTTP, <code>authInfo</code> is what the verifier returned; over stdio there is no token, and the team comes from the environment. The transport decides, so an HTTP request never falls back to the environment's team. A valid token without a team is a 403: a 401 would make the client sign in again, which wouldn't help.</p>
<h2 id="write-tools-for-the-model">Write tools for the model</h2>
<p>A tool is a method with <code>@Tool()</code>. The model picks it by its name and description, and fills the arguments in from the <code>.describe()</code> texts, so they say what the tool does, when to use it, and what each argument means, with an example. The SDK validates every call against the schema before the method runs:</p>
<pre data-lang='typescript title="src/tickets/tickets.tools"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { Prompt, ResourceTemplate, Tool, type McpContext } from '@nestjs/mcp';
import type { PromptMessage } from '@modelcontextprotocol/server';
import { z } from 'zod';
import { CurrentAgent, type Agent } from './agent.decorator.js';
import { TicketsService } from './tickets.service.js';

// The database's integer range: a larger number would be a 500, not a validation error.
const ticketId = z.number().int().min(1).max(2_147_483_647).describe('The ticket number, such as 1042');
const status = z.enum(['open', 'pending', 'solved']);

const searchTicketsSchema = z.object({
  text: z
    .string()
    .trim()
    .min(2)
    .max(200)
    .optional()
    .describe('Words to find in the subject or the description, such as "refund" or an order number'),
  status: status.optional().describe('Only tickets in this status. Leave it out to search all of them'),
  limit: z.number().int().min(1).max(50).default(10).describe('How many tickets to return, newest first'),
});

const replyToTicketSchema = z.object({
  ticketId,
  message: z
    .string()
    .trim()
    .min(1)
    .max(5000)
    .describe('The reply as the customer will read it, in plain text'),
  status: z
    .enum(['pending', 'solved'])
    .optional()
    .describe('"pending" when you asked the customer something, "solved" when nothing is left to do. Leave it out to keep the status'),
});

@Injectable()
export class TicketsTools {
  constructor(private readonly tickets: TicketsService) {}

  @Tool({
    name: 'search-tickets',
    description:
      "Search the support team's tickets by text and status. Returns each ticket's number, subject, status and customer, newest first; read a ticket's full thread as the resource tickets://{ticketId}",
    inputSchema: searchTicketsSchema,
    annotations: { readOnlyHint: true },
  })
  search(input: z.infer&lt;typeof searchTicketsSchema&gt;, _ctx: McpContext, @CurrentAgent() agent: Agent) {
    return this.tickets.search(agent.team, input);
  }

  @Tool({
    name: 'reply-to-ticket',
    description:
      "Reply to a ticket's customer, and optionally change the ticket's status. The customer reads the reply: only call it with text the user has approved",
    inputSchema: replyToTicketSchema,
    outputSchema: z.object({ ticketId: z.number().int(), replyId: z.number().int(), status }),
    // It adds to a ticket and removes nothing, but a retry adds a second reply.
    annotations: { destructiveHint: false, idempotentHint: false },
    scopes: ['tickets:write'],
  })
  reply(
    { ticketId, message, status }: z.infer&lt;typeof replyToTicketSchema&gt;,
    _ctx: McpContext,
    @CurrentAgent() agent: Agent,
  ) {
    return this.tickets.reply(agent.team, ticketId, agent.username, message, status);
  }

  @ResourceTemplate({
    uriTemplate: 'tickets://{ticketId}',
    name: 'ticket',
    description: 'A ticket with its whole thread: the description, then every reply, oldest first',
    mimeType: 'application/json',
  })
  ticket({ ticketId }: { ticketId: string }, _ctx: McpContext, @CurrentAgent() agent: Agent) {
    return this.tickets.findOne(agent.team, parseTicketId(ticketId));
  }

  @Prompt({
    name: 'draft-reply',
    description: 'Draft a reply to a ticket, for you to review before it is sent',
    argsSchema: z.object({
      ticketId: z.string().regex(/^\\d+$/).describe('The ticket number, such as 1042'),
      tone: z.enum(['formal', 'friendly']).default('friendly').describe('How the reply sounds'),
    }),
  })
  async draftReply(
    { ticketId, tone }: { ticketId: string; tone: 'formal' | 'friendly' },
    _ctx: McpContext,
    @CurrentAgent() agent: Agent,
  ): Promise&lt;PromptMessage[]&gt; {
    const ticket = await this.tickets.findOne(agent.team, parseTicketId(ticketId));
    return [
      {
        role: 'user',
        content: {
          type: 'resource',
          resource: { uri: \`tickets://\${ticket.id}\`, mimeType: 'application/json', text: JSON.stringify(ticket) },
        },
      },
      {
        role: 'user',
        content: {
          type: 'text',
          text: \`Draft a \${tone} reply to the customer of ticket \${ticket.id}. Answer what they asked last, and say what happens next. Show me the draft; send it with reply-to-ticket only once I approve it.\`,
        },
      },
    ];
  }
}

/** A URI's variable is any string: a ticket number, or not found. */
function parseTicketId(value: string): number {
  const id = Number(value);
  if (!/^\\d+$/.test(value) || !Number.isSafeInteger(id) || id &gt; 2_147_483_647) {
    throw new NotFoundException(\`Ticket \${value} not found\`);
  }
  return id;
}</code></pre>
<ul>
<li><strong><code>readOnlyHint: true</code> on the search</strong> tells the client it changes nothing, so it can run without asking the user. Without it, as on <code>reply-to-ticket</code>, a client may ask first; that tool's description also tells the model to send only approved text.</li>
<li><strong><code>scopes: ['tickets:write']</code> on the reply.</strong> A token without it gets a 403, before the method runs, whose challenge names the scope, so the client can ask the user for it (step-up authorization).</li>
<li><strong>The method gets the validated input</strong>: <code>text</code> trimmed, <code>limit</code> defaulted. Arguments the schema refuses never reach it; the model gets an error that says what's wrong, and can try again.</li>
<li><strong><code>ticketId</code> has the database's range.</strong> Without the <code>max()</code>, a larger number would fail in PostgreSQL, and the model would get <code>Internal server error</code> instead of a message it can act on.</li>
<li><strong>The agent is the third parameter.</strong> The first two of an MCP method are the input and the call's context (see <a href="#/mcp/primitives#the-call-context">The call context</a>).</li>
</ul>
<p>What a tool throws becomes a result with <code>isError: true</code>: a <code>NotFoundException</code> sends its message, <code>Ticket 1003 not found</code>, and any other error <code>Internal server error</code> (see <a href="#/mcp/primitives#errors">Errors</a>).</p>
<h2 id="serve-tickets-as-resources">Serve tickets as resources</h2>
<p>A resource is data the client reads by URI, often one the user attaches to a conversation. The <code>ticket</code> method above serves each thread at a URI such as <code>tickets://1001</code>, from an <a href="https://datatracker.ietf.org/doc/html/rfc6570">RFC 6570</a> template whose variable it receives as a string. Something that isn't a ticket number, or another team's ticket, is a <code>NotFoundException</code>: the spec's resource-not-found error.</p>
<p>A prompt is a template the user picks in the client, such as a slash command. <code>draft-reply</code> attaches the ticket as an embedded resource, then gives the instruction. Prompt arguments are strings in MCP, hence the <code>ticketId</code> pattern.</p>
<p>The module registers the class as any provider:</p>
<pre data-lang='typescript title="src/tickets/tickets.module"'><code>import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { TicketsTools } from './tickets.tools.js';

@Module({
  providers: [TicketsService, TicketsTools],
})
export class TicketsModule {}</code></pre>
<h2 id="verify-oauth-access-tokens">Verify OAuth access tokens</h2>
<p>In MCP, a server on the network is an OAuth 2.1 <strong>resource server</strong>: the client gets an access token from your identity provider, and sends it with every request. The server verifies it, and never issues tokens (see <a href="#/mcp/primitives#authorization">Authorization</a>). The verifier is a class with <code>verifyAccessToken(token)</code>. <code>JwtVerifier</code> from <code>@nestjs/authentication</code> checks the signature against the provider's keys, and the issuer, audience, type and expiry. Everything provider-specific is configuration:</p>
<pre data-lang='typescript title="src/auth/access-token.verifier"'><code>import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtVerifier, type JwtClaims } from '@nestjs/authentication';
import type { McpTokenVerifier } from '@nestjs/mcp';
import type { AuthInfo } from '@modelcontextprotocol/server';
import type { Env } from '../config.js';

/** Verifies the identity provider's JWT access tokens, and reads what the tools need from them. */
@Injectable()
export class AccessTokenVerifier implements McpTokenVerifier {
  private readonly jwt: JwtVerifier;
  private readonly resource: URL;
  private readonly teamClaim: string;

  constructor(config: ConfigService&lt;Env, true&gt;) {
    this.resource = new URL(config.get('MCP_RESOURCE', { infer: true }));
    this.teamClaim = config.get('OIDC_TEAM_CLAIM', { infer: true });
    this.jwt = new JwtVerifier({
      jwks: config.get('OIDC_JWKS_URL', { infer: true }),
      issuer: config.get('OIDC_ISSUER', { infer: true }),
      // Only tokens issued for this server: not one the user's browser got for another API.
      audience: config.get('OIDC_AUDIENCE', { infer: true }) ?? config.get('MCP_RESOURCE', { infer: true }),
      // An access token, not an ID token or another JWT the provider signs.
      type: config.get('OIDC_TOKEN_TYPE', { infer: true }) || undefined,
      required: ['exp', 'sub'],
      // The provider's clock and this server's are never quite the same.
      clockTolerance: '30s',
    });
  }

  async verifyAccessToken(token: string): Promise&lt;AuthInfo&gt; {
    // A bad signature, another issuer or audience, or an expired token throws a JwtError: a 401.
    const claims = await this.jwt.verify(token);
    const team = claims[this.teamClaim];
    return {
      token,
      // The OAuth client the token was issued to: the assistant, not the agent.
      clientId: String(claims.azp ?? claims.client_id ?? claims.sub),
      scopes: scopesOf(claims),
      expiresAt: claims.exp,
      resource: this.resource,
      extra: {
        subject: claims.sub,
        username: typeof claims.preferred_username === 'string' ? claims.preferred_username : claims.sub,
        team: typeof team === 'string' ? team : undefined,
      },
    };
  }
}

/** \`scope\` is a space-separated string (RFC 9068); some providers send \`scp\`, as a string or a list. */
function scopesOf(claims: JwtClaims): string[] {
  const value = claims.scope ?? claims.scp;
  const scopes = Array.isArray(value) ? value : typeof value === 'string' ? value.split(' ') : [];
  return scopes.filter((scope): scope is string =&gt; typeof scope === 'string' &amp;&amp; scope.length &gt; 0);
}</code></pre>
<ul>
<li><strong>The audience is the server's URL.</strong> A provider signs every API's tokens with the same keys: without the check, a token the user got for another API would work here, which is why <code>JwtVerifier</code> refuses a key set without an <code>audience</code>. MCP clients ask for tokens for <code>MCP_RESOURCE</code>; <code>OIDC_AUDIENCE</code> is for providers that put something else in <code>aud</code>.</li>
<li><strong><code>type</code> is <code>at+jwt</code> by default</strong>, the header of <a href="https://datatracker.ietf.org/doc/html/rfc9068">RFC 9068</a> access tokens, which keeps out other JWTs the provider signs, such as ID tokens. Leave <code>OIDC_TOKEN_TYPE</code> empty for a provider that doesn't send it.</li>
<li><strong>A refused token throws a <code>JwtError</code></strong> (<code>status: 401</code>), which the module answers with 401 and a <code>WWW-Authenticate</code> challenge. Keys that can't be fetched throw a plain error, a 500, so clients don't drop a valid token during an outage.</li>
<li><strong><code>clientId</code> is the assistant</strong>, the OAuth client the token was issued to, and <code>sub</code> the agent. The module also checks that <code>resource</code> is the server's URL and <code>expiresAt</code> in the future.</li>
</ul>
<p>A module provides the verifier, so <code>McpModule</code> can inject it:</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { AccessTokenVerifier } from './access-token.verifier.js';

@Module({
  providers: [AccessTokenVerifier],
  exports: [AccessTokenVerifier],
})
export class AuthModule {}</code></pre>
<h2 id="assemble-the-server">Assemble the server</h2>
<p>The root module loads the configuration, opens the database pool, and registers <code>McpModule</code> with the values from the configuration. <code>forRootAsync()</code> takes the verifier as an instance, which its factory injects:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { McpModule } from '@nestjs/mcp';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { fileURLToPath } from 'node:url';
import { AccessTokenVerifier } from './auth/access-token.verifier.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { TicketsModule } from './tickets/tickets.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'helpdesk-mcp',
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      // The project's .env, whichever directory a local client starts the stdio server in.
      envFilePath: fileURLToPath(new URL('../.env', import.meta.url)),
    }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService&lt;Env, true&gt;) =&gt; ({
        drizzle,
        connection: config.get('DATABASE_URL', { infer: true }),
      }),
    }),
    McpModule.forRootAsync({
      imports: [AuthModule],
      inject: [ConfigService, AccessTokenVerifier],
      useFactory: (config: ConfigService&lt;Env, true&gt;, verifier: AccessTokenVerifier) =&gt; ({
        name: 'helpdesk',
        version: '1.0.0',
        instructions:
          "The support team's helpdesk. Find tickets with search-tickets, read one with its thread as tickets://{ticketId}, and reply with reply-to-ticket only after the user approved the text.",
        include: [TicketsModule],
        http: { allowedHosts: config.get('MCP_ALLOWED_HOSTS', { infer: true }) },
        auth: {
          verifier,
          resource: config.get('MCP_RESOURCE', { infer: true }),
          authorizationServers: [config.get('OIDC_ISSUER', { infer: true })],
          scopesSupported: ['tickets:read', 'tickets:write'],
          // Every request, from the first, needs the read scope.
          requiredScopes: ['tickets:read'],
          resourceName: 'Helpdesk',
        },
      }),
    }),
    TicketsModule,
  ],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>auth</code></strong> makes every request need a valid token: <code>resource</code> is the server's canonical URL, <code>authorizationServers</code> the issuers it trusts, <code>scopesSupported</code> what it advertises, and <code>requiredScopes</code> puts <code>tickets:read</code> on every request, listing the tools included.</li>
<li><strong>The protected resource metadata</strong> (<a href="https://datatracker.ietf.org/doc/html/rfc9728">RFC 9728</a>), which tells clients where to sign in, is served by the module at <code>/.well-known/oauth-protected-resource/mcp</code>.</li>
<li><strong><code>allowedHosts</code></strong> answers other <code>Host</code> headers with 403. Without it, a web page whose domain resolves to <code>127.0.0.1</code> could reach a server on <code>localhost</code> (DNS rebinding). The <code>Origin</code> check is on by default: pages on any site but localhost get 403, while assistants and CLIs, which send no <code>Origin</code>, pass (see <a href="#/mcp/transports#the-http-endpoint">The HTTP endpoint</a>).</li>
<li><strong><code>envFilePath</code></strong> finds the project's <code>.env</code> from the compiled file, whichever directory a desktop client starts the stdio server in.</li>
<li><strong><code>ObserveModule</code> comes first</strong> in <code>imports</code>, as the <a href="#/observability/sdk#quick-start">SDK's quick start</a> does: modules shut down in reverse order, so it stops last, and sends what the others recorded (see <a href="#/observability/sdk#shutdown">Shutdown</a>). <code>createObserveModule()</code> returns it with <code>ObserveInstrument</code>, which <code>main.ts</code> and <code>stdio.ts</code> pass to Nest.</li>
<li><strong>The key pair is empty until you link the project.</strong> Without one, the SDK sends nothing, and says so at startup. <code>npx @nestjs/observe link</code> writes <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> into <code>.env</code>, and adds <code>--env-file .env</code> to the <code>start</code> script, so they're in the environment before <code>AppModule</code> is imported, when the SDK reads them (see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>). An empty value and the <code>'YOUR_APP_KEY'</code> placeholders <code>nest new</code> writes both fall back to the environment (see <a href="#/observability/sdk#reading-the-key-pair-from-the-environment">Reading the key pair from the environment</a>); <code>enabled: false</code> outside production would also silence a development machine you linked on purpose.</li>
</ul>
<p><code>main.ts</code> starts the HTTP application on the Node adapter. With an adapter, the application options, <code>instrument</code> among them, are the third argument:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const production = process.env.NODE_ENV === 'production';
const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
  // One JSON object per line in production; readable text in development.
  logger: new ConsoleLogger({ json: production, redact: ['authorization', 'token'] }),
});
app.useSecurityHeaders();
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
await app.listen(config.get('PORT', { infer: true }));</code></pre>
<ul>
<li><strong>JSON logs in production</strong> (see <a href="#/application/logger#json-logging">JSON logging</a>), with tokens redacted from logged objects, and <a href="#/security/helmet">security headers</a> on every response.</li>
<li><strong>No CORS.</strong> Assistants don't call from a browser. A browser-based client on another origin needs its hostname in <code>allowedOrigins</code> and in your CORS configuration (see <a href="#/mcp/transports#the-http-endpoint">The HTTP endpoint</a>).</li>
</ul>
<p>The endpoint is at <code>http://localhost:3000/mcp</code>, and every request needs a token. Until the project is linked, the server logs that Observe sends nothing:</p>
<pre data-lang="bash"><code>$ npm run start
...
WARN [ObserveAgentWorker] Observe is installed but sends nothing: appKey and appSecret are not set, and the hosted collector accepts no telemetry without a key and a secret. If they come from the environment, check that OBSERVE_APP_KEY and OBSERVE_APP_SECRET reach this process, then restart it. To get a pair, run npx @nestjs/observe link or create one at https://observe.nestjs.com.
LOG [NestApplication] Nest application successfully started</code></pre>
<h2 id="get-a-token-for-development">Get a token for development</h2>
<p>An identity provider signs the user in, and issues tokens to the assistant. For development, a script stands in for one: it holds a key pair, serves the public key as a JSON Web Key Set (JWKS) at <code>OIDC_JWKS_URL</code>, and signs access tokens for any agent, team and scopes. The tests use it too:</p>
<pre data-lang='typescript title="scripts/dev-issuer.ts"'><code>/**
 * A stand-in for an identity provider, for development and tests only: a key pair of its own, its
 * public key served as a JWKS, and access tokens signed with it for whatever team and scopes you ask.
 * Never deploy it: whoever can reach it can mint a token.
 */
import { generateKeyPairSync } from 'node:crypto';
import { createServer, type Server } from 'node:http';
import { fileURLToPath } from 'node:url';
import { JwtSigner, type Duration } from '@nestjs/authentication';

export type DevTokenClaims = { username?: string; team?: string; scope?: string };
export type DevTokenOptions = { issuer?: string; audience?: string; ttl?: Duration; type?: string; now?: () =&gt; number };

const KID = 'dev-key';

export class DevIssuer {
  private readonly keys = generateKeyPairSync('rsa', { modulusLength: 2048 });
  readonly issuer: string;
  readonly audience: string;

  constructor(issuer: string, audience: string) {
    this.issuer = issuer;
    this.audience = audience;
  }

  /** An RFC 9068 access token, as an authorization server issues one for the MCP server. */
  sign(
    { username = 'ada', team = 'billing', scope = 'tickets:read tickets:write' }: DevTokenClaims = {},
    { issuer = this.issuer, audience = this.audience, ttl = '1h', type = 'at+jwt', now = Date.now }: DevTokenOptions = {},
  ): string {
    const signer = new JwtSigner({ key: this.keys.privateKey, kid: KID, issuer, audience, ttl, type, now });
    return signer.sign({ sub: username, preferred_username: username, client_id: 'dev-issuer', scope, team });
  }

  jwks() {
    const jwk = this.keys.publicKey.export({ format: 'jwk' });
    return { keys: [{ ...jwk, kid: KID, alg: 'RS256', use: 'sig' }] };
  }

  /** Serves the JWKS, and \`POST /token\` with a form of \`username\`, \`team\` and \`scope\`. */
  listen(port: number): Promise&lt;Server&gt; {
    const server = createServer(async (req, res) =&gt; {
      res.setHeader('content-type', 'application/json');
      if (req.method === 'GET' &amp;&amp; req.url === '/jwks.json') {
        res.end(JSON.stringify(this.jwks()));
      } else if (req.method === 'POST' &amp;&amp; req.url === '/token') {
        let body = '';
        for await (const chunk of req) body += chunk;
        const form = Object.fromEntries(new URLSearchParams(body));
        const accessToken = this.sign(form);
        res.end(JSON.stringify({ access_token: accessToken, token_type: 'Bearer', expires_in: 3600 }));
      } else {
        res.statusCode = 404;
        res.end('{"error":"not_found"}');
      }
    });
    // Loopback only: nothing outside this machine can ask it for a token.
    return new Promise((resolve) =&gt; server.listen(port, '127.0.0.1', () =&gt; resolve(server)));
  }
}

// \`npm run dev:issuer\`: serves at the port of OIDC_JWKS_URL, as the issuer and for the audience in .env.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('The dev issuer mints tokens for anyone who asks: never run it in production');
  }
  const { OIDC_ISSUER, OIDC_JWKS_URL, MCP_RESOURCE } = process.env;
  if (!OIDC_ISSUER || !OIDC_JWKS_URL || !MCP_RESOURCE) {
    throw new Error('Set OIDC_ISSUER, OIDC_JWKS_URL and MCP_RESOURCE in .env');
  }
  const port = Number(new URL(OIDC_JWKS_URL).port);
  await new DevIssuer(OIDC_ISSUER, MCP_RESOURCE).listen(port);
  console.log(\`Dev issuer \${OIDC_ISSUER}: keys at \${OIDC_JWKS_URL}, tokens from POST http://localhost:\${port}/token\`);
}</code></pre>
<blockquote>
<p><strong>Warning</strong> The development issuer gives a token to anyone who asks. Never deploy it: it refuses to start with <code>NODE_ENV=production</code>, listens on the loopback interface only, and lives in <code>scripts/</code>, which the build doesn't compile. It's not an authorization server either: it has no sign-in page, so clients that sign users in through OAuth can't use it (see <a href="#/tutorials/mcp-server#connect-an-assistant">Connect an assistant</a>).</p>
</blockquote>
<p>Its tokens have <code>OIDC_ISSUER</code> as <code>iss</code>, <code>MCP_RESOURCE</code> as <code>aud</code>, <code>at+jwt</code> as <code>typ</code>, and expire after an hour; a restart makes new keys, and invalidates them. Start it in a terminal of its own:</p>
<pre data-lang="bash"><code>$ npm run dev:issuer
Dev issuer http://localhost:3001: keys at http://localhost:3001/jwks.json, tokens from POST http://localhost:3001/token</code></pre>
<h2 id="try-it">Try it</h2>
<p>Start the server in another terminal, with <code>npm run start</code>. A request without a token gets 401, with a <code>WWW-Authenticate</code> challenge that names the scope every request needs and points at the metadata (some headers omitted here and below):</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
HTTP/1.1 401 Unauthorized
content-type: application/json
www-authenticate: Bearer error="invalid_token", error_description="Missing Authorization header", scope="tickets:read", resource_metadata="http://localhost:3000/.well-known/oauth-protected-resource/mcp"
...

{"error":"invalid_token","error_description":"Missing Authorization header"}</code></pre>
<p>The metadata names the server, the issuers whose tokens it accepts, and its scopes. It needs no token:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/.well-known/oauth-protected-resource/mcp
HTTP/1.1 200 OK
...
Access-Control-Allow-Origin: *
Cache-Control: public, max-age=3600
Content-Type: application/json; charset=utf-8
...

{"resource":"http://localhost:3000/mcp","authorization_servers":["http://localhost:3001"],"bearer_methods_supported":["header"],"scopes_supported":["tickets:read","tickets:write"],"resource_name":"Helpdesk"}</code></pre>
<p>Ask the development issuer for a token for Ada, of the billing team, with both scopes, and keep it in a variable with <code>jq</code>:</p>
<pre data-lang="bash"><code>$ curl localhost:3001/token -d username=ada -d team=billing -d 'scope=tickets:read tickets:write'
{"access_token":"eyJhbGciOiJSUzI1NiIsInR5...","token_type":"Bearer","expires_in":3600}
$ TOKEN=$(curl -s localhost:3001/token -d username=ada -d team=billing -d 'scope=tickets:read tickets:write' | jq -r .access_token)</code></pre>
<p>A <code>tools/call</code> with it searches billing's tickets. The endpoint keeps no session, so it needs no <code>initialize</code> first, and it answers with a server-sent event, which the client said it accepts:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $TOKEN" -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search-tickets","arguments":{"text":"refund"}}}'
HTTP/1.1 200 OK
content-type: text/event-stream
...

event: message
data: {"result":{"content":[{"type":"text","text":"[{\\"id\\":1002,\\"subject\\":\\"Refund for a cancelled subscription\\",\\"status\\":\\"pending\\",\\"customerEmail\\":\\"li@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"},{\\"id\\":1001,\\"subject\\":\\"Charged twice for order 5521\\",\\"status\\":\\"open\\",\\"customerEmail\\":\\"maria@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"}]"}]},"jsonrpc":"2.0","id":1}</code></pre>
<p>The <a href="https://modelcontextprotocol.io/docs/tools/inspector">MCP Inspector</a>'s command line is a real MCP client, and takes the token as a header. <code>--method tools/list</code> lists the tools with their schemas, as an assistant sees them. Read a ticket as a resource, then reply to it and solve it; the reply's result is its <code>structuredContent</code>, and the same as JSON text:</p>
<pre data-lang="bash"><code>$ npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --header "Authorization: Bearer $TOKEN" --method resources/read --uri tickets://1002
{
  "contents": [
    {
      "uri": "tickets://1002",
      "mimeType": "application/json",
      "text": "{\\"id\\":1002,\\"teamId\\":\\"billing\\",\\"subject\\":\\"Refund for a cancelled subscription\\",\\"body\\":\\"I cancelled on the 3rd but was charged on the 5th. I would like that refunded.\\",\\"customerEmail\\":\\"li@example.com\\",\\"status\\":\\"pending\\",\\"createdAt\\":\\"2026-11-25T09:20:49.738Z\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\",\\"replies\\":[{\\"id\\":1,\\"ticketId\\":1002,\\"author\\":\\"grace\\",\\"body\\":\\"Sorry about that. Which card was charged, and on which date exactly?\\",\\"createdAt\\":\\"2026-11-25T09:20:49.738Z\\"}]}"
    }
  ]
}
$ npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --header "Authorization: Bearer $TOKEN" --method tools/call --tool-name reply-to-ticket --tool-arg ticketId=1002 'message=We have refunded the charge of the 5th. It reaches your card in 3 to 5 days.' status=solved
{
  "content": [
    {
      "type": "text",
      "text": "{\\"ticketId\\":1002,\\"replyId\\":2,\\"status\\":\\"solved\\"}"
    }
  ],
  "structuredContent": {
    "ticketId": 1002,
    "replyId": 2,
    "status": "solved"
  }
}</code></pre>
<p>Bob is in the shipping team. Billing's ticket isn't there for him:</p>
<pre data-lang="bash"><code>$ BOB=$(curl -s localhost:3001/token -d username=bob -d team=shipping | jq -r .access_token)
$ npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --header "Authorization: Bearer $BOB" --method resources/read --uri tickets://1002
{"error":{"code":"error","message":"Resource not found: tickets://1002"}}</code></pre>
<p>A token with only <code>tickets:read</code> can search, but not reply. The 403's challenge names the scope to ask the user for:</p>
<pre data-lang="bash"><code>$ READER=$(curl -s localhost:3001/token -d username=ada -d team=billing -d scope=tickets:read | jq -r .access_token)
$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $READER" -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"reply-to-ticket","arguments":{"ticketId":1001,"message":"Hello"}}}'
HTTP/1.1 403 Forbidden
content-type: application/json
www-authenticate: Bearer error="insufficient_scope", error_description="Insufficient scope", scope="tickets:write", resource_metadata="http://localhost:3000/.well-known/oauth-protected-resource/mcp"
...

{"error":"insufficient_scope","error_description":"Insufficient scope"}</code></pre>
<p>A request from a web page on another site, and one with a <code>Host</code> the server doesn't answer to, get 403 before anything else is read:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $TOKEN" -H 'Origin: https://elsewhere.example' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
HTTP/1.1 403 Forbidden
...

{"jsonrpc":"2.0","error":{"code":-32000,"message":"Invalid Origin: elsewhere.example"},"id":null}
$ curl -i localhost:3000/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H "Authorization: Bearer $TOKEN" -H 'Host: attacker.example:3000' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
HTTP/1.1 403 Forbidden
...

{"jsonrpc":"2.0","error":{"code":-32000,"message":"Invalid Host: attacker.example"},"id":null}</code></pre>
<h2 id="serve-the-same-tools-over-stdio">Serve the same tools over stdio</h2>
<p>An assistant on the user's machine (Claude Desktop, Claude Code, an IDE) can also launch the server as a local process, and talk to it over stdin and stdout. <code>stdio.ts</code> serves the same module from a standalone application context:</p>
<pre data-lang='typescript title="src/stdio.ts"'><code>import { NestFactory } from '@nestjs/core';
import { McpStdioLogger, McpStdioServer } from '@nestjs/mcp';
import { AppModule, ObserveInstrument } from './app.module.js';

// stdout carries the protocol: every log line goes to stderr.
const app = await NestFactory.createApplicationContext(AppModule, {
  instrument: ObserveInstrument,
  logger: new McpStdioLogger(),
});
await app.get(McpStdioServer).listen();
await app.close();</code></pre>
<p><code>McpStdioLogger</code> writes every log level to stderr: stdout carries the protocol, and Nest's default logger writes there. Observe's SDK logs through Nest's logger, so its lines go to stderr too. <code>listen()</code> resolves when the client closes stdin (see <a href="#/mcp/transports#over-stdio">Over stdio</a>).</p>
<p>Over stdio, the process belongs to one user, and the spec takes credentials from the environment, not OAuth. There is no token, so <code>scopes</code> aren't checked, and the team comes from <code>HELPDESK_TEAM</code>. The database URL in <code>.env</code> is the real access control there: whoever has it has the data anyway.</p>
<p>Clients take a command, run from a directory of their choosing: <code>node</code> with the built file's absolute path. Not <code>npm run</code>, which prints its own lines to stdout, the protocol's channel. Desktop clients take it in a configuration like this one:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "helpdesk": {
      "command": "node",
      "args": ["/path/to/helpdesk-mcp/dist/stdio.js"],
      "env": { "HELPDESK_TEAM": "billing" }
    }
  }
}</code></pre>
<p>The rest of the configuration comes from the project's <code>.env</code>, but not Observe's key pair, which the SDK reads from the environment before <code>ConfigModule</code> loads the file: to report stdio calls, add <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> to the client's <code>env</code>. The tests launch the server with this command and environment, and so does the Inspector's command line, here for the shipping team (the server's log, on stderr, is omitted):</p>
<pre data-lang="bash"><code>$ npx @modelcontextprotocol/inspector --cli -e HELPDESK_TEAM=shipping node dist/stdio.js --method tools/call --tool-name search-tickets
{
  "content": [
    {
      "type": "text",
      "text": "[{\\"id\\":1004,\\"subject\\":\\"Wrong size delivered\\",\\"status\\":\\"open\\",\\"customerEmail\\":\\"noor@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"},{\\"id\\":1003,\\"subject\\":\\"Parcel stuck in customs\\",\\"status\\":\\"open\\",\\"customerEmail\\":\\"sam@example.com\\",\\"updatedAt\\":\\"2026-11-25T09:20:49.738Z\\"}]"
    }
  ]
}</code></pre>
<h2 id="connect-an-assistant">Connect an assistant</h2>
<p>Most MCP clients can sign the user in themselves: on the 401, they read the metadata, find the identity provider, register with it or use a client ID you configure, and open its sign-in page. That needs a real authorization server, which the development issuer is not: with it, give the client the token as an <code>Authorization</code> header, or run the stdio command.</p>
<blockquote>
<p><strong>Warning</strong> None of this section was run for this tutorial, which was tested with the SDK's client and the MCP Inspector's command line. It follows each client's documentation at the time of writing.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Client</th>
<th>Remote server with a header</th>
<th>stdio command</th>
<th>Signs in with OAuth</th>
</tr>
</thead>
<tbody><tr>
<td>Claude Code</td>
<td><code>claude mcp add --transport http ... --header</code></td>
<td><code>claude mcp add --env ... -- node ...</code></td>
<td>Yes, with <code>/mcp</code></td>
</tr>
<tr>
<td>Claude Desktop</td>
<td>Custom connectors, reached from Anthropic's cloud: a public URL only</td>
<td><code>mcpServers</code> in <code>claude_desktop_config.json</code></td>
<td>Yes, custom connectors</td>
</tr>
<tr>
<td>Cursor</td>
<td><code>mcpServers</code> in <code>.cursor/mcp.json</code>: <code>url</code>, <code>headers</code></td>
<td>The same file: <code>command</code>, <code>args</code>, <code>env</code></td>
<td>Yes</td>
</tr>
<tr>
<td>VS Code (Copilot)</td>
<td><code>servers</code> in <code>.vscode/mcp.json</code>: <code>"type": "http"</code>, <code>url</code>, <code>headers</code></td>
<td>The same file: <code>"type": "stdio"</code></td>
<td>Yes</td>
</tr>
<tr>
<td>Windsurf</td>
<td><code>mcpServers</code> in <code>mcp_config.json</code>: <code>serverUrl</code>, <code>headers</code></td>
<td>The same file</td>
<td>Yes</td>
</tr>
<tr>
<td>Cline</td>
<td><code>mcpServers</code> in <code>cline_mcp_settings.json</code>: <code>"type": "streamableHttp"</code>, <code>url</code>, <code>headers</code></td>
<td>The same file</td>
<td>Not documented</td>
</tr>
<tr>
<td>Zed</td>
<td><code>context_servers</code> in its settings: <code>url</code>, <code>headers</code></td>
<td>The same key: <code>command</code>, <code>args</code>, <code>env</code></td>
<td>Yes, without a header</td>
</tr>
<tr>
<td>Gemini CLI</td>
<td><code>gemini mcp add --transport http --header</code>, or <code>httpUrl</code> and <code>headers</code> in <code>settings.json</code></td>
<td><code>gemini mcp add -e ...</code></td>
<td>Yes</td>
</tr>
<tr>
<td>Codex CLI</td>
<td><code>[mcp_servers.helpdesk]</code> in <code>config.toml</code>: <code>url</code>, <code>bearer_token_env_var</code></td>
<td><code>codex mcp add --env ... -- node ...</code></td>
<td>Yes, with <code>codex mcp login</code></td>
</tr>
<tr>
<td>ChatGPT</td>
<td>No: it sends no custom headers, and needs a public URL</td>
<td>No</td>
<td>Yes, OAuth only</td>
</tr>
</tbody></table>
<p>Claude Code, Gemini CLI and Codex CLI add a server from the command line. Claude Code and Gemini CLI take the header itself; Codex reads the token from the environment variable you name:</p>
<pre data-lang="bash"><code>$ claude mcp add --transport http helpdesk http://localhost:3000/mcp --header "Authorization: Bearer $TOKEN"
$ claude mcp add --env HELPDESK_TEAM=billing --transport stdio helpdesk-local -- node /path/to/helpdesk-mcp/dist/stdio.js
$ gemini mcp add --transport http --header "Authorization: Bearer $TOKEN" helpdesk http://localhost:3000/mcp
$ codex mcp add helpdesk-local --env HELPDESK_TEAM=billing -- node /path/to/helpdesk-mcp/dist/stdio.js</code></pre>
<p>Most editors take the <code>mcpServers</code> shape of <a href="#/tutorials/mcp-server#serve-the-same-tools-over-stdio">the previous section</a>, with a <code>url</code> and <code>headers</code> for a remote server. In Cursor's <code>.cursor/mcp.json</code>, the header can read the token from your environment instead of the file:</p>
<pre data-lang="json"><code>{
  "mcpServers": {
    "helpdesk": {
      "url": "http://localhost:3000/mcp",
      "headers": { "Authorization": "Bearer \${env:HELPDESK_TOKEN}" }
    }
  }
}</code></pre>
<p>The other clients rename keys, as the table shows: Windsurf's <code>serverUrl</code>, Gemini's <code>httpUrl</code> (its <code>url</code> means the older SSE transport), and Cline's <code>"type": "streamableHttp"</code>, without which it falls back to SSE. VS Code's <code>.vscode/mcp.json</code> lists <code>servers</code>, and can prompt for the token once and keep it in its secret storage:</p>
<pre data-lang="json"><code>{
  "inputs": [{ "type": "promptString", "id": "helpdesk-token", "password": true }],
  "servers": {
    "helpdesk": {
      "type": "http",
      "url": "http://localhost:3000/mcp",
      "headers": { "Authorization": "Bearer \${input:helpdesk-token}" }
    }
  }
}</code></pre>
<p>Codex CLI configures a remote server in <code>~/.codex/config.toml</code>, with the name of the variable that holds the token:</p>
<pre data-lang="toml"><code>[mcp_servers.helpdesk]
url = "http://localhost:3000/mcp"
bearer_token_env_var = "HELPDESK_TOKEN"</code></pre>
<p>With a real identity provider, leave the header out, and let the client sign in. Development tokens expire after an hour: ask the issuer for a new one, and update the header or the variable.</p>
<h2 id="use-a-real-identity-provider">Use a real identity provider</h2>
<p>In production, point the configuration at your identity provider. <code>OIDC_JWKS_URL</code> is the <code>jwks_uri</code> of its <code>/.well-known/openid-configuration</code> document, and <code>OIDC_ISSUER</code> the exact <code>iss</code> of its access tokens. Create an API in the provider whose identifier is <code>MCP_RESOURCE</code>, with the scopes <code>tickets:read</code> and <code>tickets:write</code>, and a claim for the team (<code>OIDC_TEAM_CLAIM</code> names it). The main differences, from the providers' documentation:</p>
<table>
<thead>
<tr>
<th>Provider</th>
<th>Issuer</th>
<th><code>aud</code></th>
<th><code>typ</code></th>
<th>Scopes</th>
<th>The team</th>
</tr>
</thead>
<tbody><tr>
<td>Auth0</td>
<td><code>https://&lt;tenant&gt;.auth0.com/</code>, with the slash</td>
<td>The API's identifier</td>
<td><code>at+jwt</code> with the API's RFC 9068 token profile</td>
<td><code>scope</code></td>
<td>A custom claim set by an Action</td>
</tr>
<tr>
<td>Microsoft Entra ID</td>
<td><code>https://login.microsoftonline.com/&lt;tenant-id&gt;/v2.0</code></td>
<td>The API's client ID: set <code>OIDC_AUDIENCE</code></td>
<td><code>JWT</code>: set <code>OIDC_TOKEN_TYPE</code> empty</td>
<td><code>scp</code></td>
<td>Needs claims mapping</td>
</tr>
<tr>
<td>Okta</td>
<td><code>https://&lt;domain&gt;/oauth2/&lt;server-id&gt;</code></td>
<td>The authorization server's audience</td>
<td>None: set <code>OIDC_TOKEN_TYPE</code> empty</td>
<td><code>scp</code>, a list</td>
<td>A custom claim on the authorization server</td>
</tr>
<tr>
<td>WorkOS AuthKit</td>
<td><code>https://&lt;authkit-domain&gt;</code></td>
<td>A resource indicator</td>
<td>Check a token</td>
<td><code>scope</code></td>
<td>A JWT template</td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Warning</strong> These rows weren't run for this tutorial; they summarize each provider's documentation at the time of writing. Decode one access token from your provider (its header and payload are base64url-encoded JSON) and compare it with the configuration before you deploy. Whether assistants can sign in by themselves depends on the provider too: it must let them register, through dynamic client registration or Client ID Metadata Documents, or you register each one.</p>
</blockquote>
<h2 id="test-it">Test it</h2>
<p>The tests stand in for the identity provider with the development issuer: a key pair generated for the run, served as the JWKS that <code>OIDC_JWKS_URL</code> names, signing the tokens. The application runs its real verifier against them; <code>JwksClient</code> accepts plain <code>http</code> only on loopback addresses. The data is in PostgreSQL, since team scoping is about SQL statements. The test configuration gives the application the environment it validates at startup:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    // The files share one database, and each empties it first.
    fileParallelism: false,
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      MCP_RESOURCE: 'http://localhost:3000/mcp',
      OIDC_ISSUER: 'https://idp.test',
      // The key set test/helpdesk.e2e-spec.ts serves, from the dev issuer.
      OIDC_JWKS_URL: 'http://127.0.0.1:3162/jwks.json',
    },
  },
});</code></pre>
<p>A helper migrates the test database, empties it, and adds one ticket for each team:</p>
<pre data-lang='typescript title="test/fixtures.ts"'><code>import { fileURLToPath } from 'node:url';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import type { Pool } from 'pg';
import { teams, tickets } from '../src/database/schema.js';

/** Migrates the test database, empties it, and adds one ticket for each of two teams. */
export async function resetDatabase(pool: Pool) {
  const db = drizzle({ client: pool });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  await db.execute(sql\`TRUNCATE replies, tickets, teams RESTART IDENTITY CASCADE\`);
  await db.insert(teams).values([
    { id: 'billing', name: 'Billing' },
    { id: 'shipping', name: 'Shipping' },
  ]);
  const [billing, shipping] = await db
    .insert(tickets)
    .values([
      { teamId: 'billing', subject: 'Charged twice', body: 'Two charges for order 5521', customerEmail: 'maria@example.com' },
      { teamId: 'shipping', subject: 'Parcel stuck in customs', body: 'Order 5498', customerEmail: 'sam@example.com' },
    ])
    .returning({ id: tickets.id });
  return { db, billingTicket: billing.id, shippingTicket: shipping.id };
}</code></pre>
<p>The first file connects the SDK's client in memory with <code>connectMcpClient()</code> from <code>@nestjs/mcp/testing</code>: the token check, the schemas, the scopes and the decorators run, without a socket (see <a href="#/mcp/testing#the-in-memory-client">The in-memory client</a>). The 401s and the <code>Origin</code> and <code>Host</code> checks are tested over real HTTP, with <code>fetch()</code> and the SDK's Streamable HTTP client:</p>
<pre data-lang='typescript title="test/helpdesk.e2e-spec"'><code>import { request as httpRequest, type Server } from 'node:http';
import {
  Client,
  InsufficientScopeError,
  StreamableHTTPClientTransport,
} from '@modelcontextprotocol/client';
import { getDrizzleToken } from '@nestjs/drizzle';
import { connectMcpClient } from '@nestjs/mcp/testing';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { eq } from 'drizzle-orm';
import { Pool } from 'pg';
import { DevIssuer, type DevTokenClaims } from '../scripts/dev-issuer.js';
import { AppModule } from '../src/app.module.js';
import { replies, tickets } from '../src/database/schema.js';
import { resetDatabase } from './fixtures.js';

const url = process.env.TEST_DATABASE_URL;
const PORT = 3163;

// Stands in for the identity provider: its keys, served as the JWKS that OIDC_JWKS_URL names.
const issuer = new DevIssuer(process.env.OIDC_ISSUER!, process.env.MCP_RESOURCE!);

describe.skipIf(!url)('Helpdesk MCP server (e2e)', () =&gt; {
  const pool = new Pool({ connectionString: url });
  let fixtures: Awaited&lt;ReturnType&lt;typeof resetDatabase&gt;&gt;;
  let jwks: Server;
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    jwks = await issuer.listen(Number(new URL(process.env.OIDC_JWKS_URL!).port));
    fixtures = await resetDatabase(pool);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(fixtures.db)
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // Listening, for the tests over HTTP; the in-memory client needs no socket.
    await app.listen(PORT, '127.0.0.1');
  });

  afterAll(async () =&gt; {
    await app.close(); // closes the pool too
    jwks.close();
  });

  /** An in-memory MCP client, signed in as an agent of \`team\` with \`scope\`. */
  async function as&lt;T&gt;(claims: DevTokenClaims, run: (client: Client) =&gt; Promise&lt;T&gt;): Promise&lt;T&gt; {
    const client = await connectMcpClient(app, { token: issuer.sign(claims) });
    try {
      return await run(client);
    } finally {
      await client.close();
    }
  }
  const billing = { username: 'ada', team: 'billing' };
  const textOf = (result: { content?: unknown }) =&gt; (result.content as { text: string }[])[0].text;

  it('lists the tools, with the search marked read-only', async () =&gt; {
    const { tools } = await as(billing, (client) =&gt; client.listTools());
    expect(tools.map((tool) =&gt; [tool.name, tool.annotations?.readOnlyHint])).toEqual([
      ['search-tickets', true],
      ['reply-to-ticket', undefined],
    ]);
  });

  it("finds only the agent's own team's tickets", async () =&gt; {
    const found = await as(billing, (client) =&gt; client.callTool({ name: 'search-tickets', arguments: {} }));
    expect(JSON.parse(textOf(found)).map((ticket: { id: number }) =&gt; ticket.id)).toEqual([fixtures.billingTicket]);
  });

  it("never reads or changes another team's ticket", async () =&gt; {
    const other = fixtures.shippingTicket;
    await as(billing, async (client) =&gt; {
      await expect(client.readResource({ uri: \`tickets://\${other}\` })).rejects.toThrow(\`Resource not found: tickets://\${other}\`);
      await expect(
        client.getPrompt({ name: 'draft-reply', arguments: { ticketId: String(other) } }),
      ).rejects.toThrow(\`Ticket \${other} not found\`);
      const reply = await client.callTool({
        name: 'reply-to-ticket',
        arguments: { ticketId: other, message: 'Hello from billing', status: 'solved' },
      });
      expect(reply).toMatchObject({ isError: true, content: [{ type: 'text', text: \`Ticket \${other} not found\` }] });
    });
    const [ticket] = await fixtures.db.select().from(tickets).where(eq(tickets.id, other));
    expect(ticket.status).toBe('open');
    expect(await fixtures.db.$count(replies, eq(replies.ticketId, other))).toBe(0);
  });

  it('replies, sets the status, and shows the reply in the ticket', async () =&gt; {
    const id = fixtures.billingTicket;
    await as(billing, async (client) =&gt; {
      const reply = await client.callTool({
        name: 'reply-to-ticket',
        arguments: { ticketId: id, message: 'Refunded the second charge.', status: 'solved' },
      });
      expect(reply.structuredContent).toEqual({ ticketId: id, replyId: expect.any(Number), status: 'solved' });

      const { contents } = await client.readResource({ uri: \`tickets://\${id}\` });
      const ticket = JSON.parse((contents[0] as { text: string }).text);
      expect(ticket).toMatchObject({ id, status: 'solved', replies: [{ author: 'ada', body: 'Refunded the second charge.' }] });
    });
  });

  it('asks for tickets:write before a reply, and changes nothing without it', async () =&gt; {
    const id = fixtures.billingTicket;
    const before = await fixtures.db.$count(replies, eq(replies.ticketId, id));
    await as({ ...billing, scope: 'tickets:read' }, async (client) =&gt; {
      const search = await client.callTool({ name: 'search-tickets', arguments: { text: 'charged' } });
      expect(search.isError).toBeFalsy();
      const error = await client
        .callTool({ name: 'reply-to-ticket', arguments: { ticketId: id, message: 'Hi' } })
        .catch((e: unknown) =&gt; e);
      expect(error).toBeInstanceOf(InsufficientScopeError);
      expect(error).toMatchObject({ requiredScope: 'tickets:write' });
    });
    expect(await fixtures.db.$count(replies, eq(replies.ticketId, id))).toBe(before);
  });

  it('tells the model what is wrong with its arguments', async () =&gt; {
    await as(billing, async (client) =&gt; {
      for (const args of [{ ticketId: '1001', message: 'Hi' }, { ticketId: 2 ** 31, message: 'Hi' }, { ticketId: 1001, message: ' ' }]) {
        const result = await client.callTool({ name: 'reply-to-ticket', arguments: args });
        expect(result.isError).toBe(true);
        expect(textOf(result)).toMatch(/^Input validation error/);
      }
    });
  });

  describe('over HTTP', () =&gt; {
    const endpoint = \`http://127.0.0.1:\${PORT}/mcp\`;
    const listTools = (headers: Record&lt;string, string&gt; = {}) =&gt;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...headers },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
      });

    it('challenges a request without a token, pointing at the metadata', async () =&gt; {
      const response = await listTools();
      expect(response.status).toBe(401);
      expect(response.headers.get('www-authenticate')).toContain(
        'resource_metadata="http://localhost:3000/.well-known/oauth-protected-resource/mcp"',
      );
      const metadata = await fetch(\`http://127.0.0.1:\${PORT}/.well-known/oauth-protected-resource/mcp\`);
      expect(await metadata.json()).toMatchObject({
        resource: 'http://localhost:3000/mcp',
        authorization_servers: ['https://idp.test'],
        scopes_supported: ['tickets:read', 'tickets:write'],
      });
    });

    it('refuses tokens for another audience, expired, wrongly signed or of another type with 401', async () =&gt; {
      const impostor = new DevIssuer(issuer.issuer, issuer.audience); // same kid, another key
      const tokens = {
        'another audience': issuer.sign(billing, { audience: 'https://other-api.example/mcp' }),
        'another issuer': issuer.sign(billing, { issuer: 'https://evil.example' }),
        expired: issuer.sign(billing, { now: () =&gt; Date.now() - 2 * 60 * 60 * 1000 }),
        'wrongly signed': impostor.sign(billing),
        'an ID token': issuer.sign(billing, { type: 'JWT' }),
      };
      for (const [reason, token] of Object.entries(tokens)) {
        const response = await listTools({ authorization: \`Bearer \${token}\` });
        expect(response.status, reason).toBe(401);
        expect(response.headers.get('www-authenticate'), reason).toContain('error="invalid_token"');
      }
      expect((await listTools({ authorization: \`Bearer \${issuer.sign(billing)}\` })).status).toBe(200);
    });

    it('refuses a page from another site, and a Host it does not answer to', async () =&gt; {
      const token = issuer.sign(billing);
      expect((await listTools({ authorization: \`Bearer \${token}\`, origin: 'https://elsewhere.example' })).status).toBe(403);
      // fetch() sets Host itself, so this one goes through node:http.
      const status = await new Promise&lt;number&gt;((resolve, reject) =&gt; {
        const req = httpRequest(endpoint, {
          method: 'POST',
          headers: {
            host: 'attacker.example:3000',
            authorization: \`Bearer \${token}\`,
            'content-type': 'application/json',
            accept: 'application/json, text/event-stream',
          },
        });
        req.on('response', (res) =&gt; resolve(res.statusCode!)).on('error', reject);
        req.end(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }));
      });
      expect(status).toBe(403);
    });

    it('serves the SDK client with a bearer token', async () =&gt; {
      const client = new Client({ name: 'helpdesk-e2e', version: '1.0.0' });
      await client.connect(
        new StreamableHTTPClientTransport(new URL(endpoint), {
          requestInit: { headers: { authorization: \`Bearer \${issuer.sign(billing)}\` } },
        }),
      );
      try {
        const result = await client.callTool({ name: 'search-tickets', arguments: { text: 'charged' } });
        expect(JSON.parse(textOf(result))).toMatchObject([{ id: fixtures.billingTicket }]);
      } finally {
        await client.close();
      }
    });
  });
});</code></pre>
<p>The second file launches the built <code>stdio.js</code> as a desktop client would, then once more with stdout read raw: the SDK's client skips stdout lines that aren't JSON, so only a raw read shows that nothing else, a log line of Nest's or Observe's, reaches it:</p>
<pre data-lang='typescript title="test/stdio.e2e-spec"'><code>import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { Pool } from 'pg';
import { resetDatabase } from './fixtures.js';

const url = process.env.TEST_DATABASE_URL;
const stdioJs = fileURLToPath(new URL('../dist/stdio.js', import.meta.url));

describe.skipIf(!url)('stdio entry point (e2e)', () =&gt; {
  it('serves the tools to a client that launches it, for the team in its environment', async () =&gt; {
    const pool = new Pool({ connectionString: url });
    const { billingTicket } = await resetDatabase(pool);
    await pool.end();

    // What a desktop client runs: node, the built stdio.js, and the env of its configuration.
    // The rest of the configuration comes from the project's .env; DATABASE_URL points at the test database.
    const client = new Client({ name: 'stdio-e2e', version: '1.0.0' });
    await client.connect(
      new StdioClientTransport({ command: 'node', args: [stdioJs], env: { HELPDESK_TEAM: 'billing', DATABASE_URL: url! } }),
    );
    try {
      const { tools } = await client.listTools();
      expect(tools.map((tool) =&gt; tool.name)).toEqual(['search-tickets', 'reply-to-ticket']);
      const found = await client.callTool({ name: 'search-tickets', arguments: {} });
      const ids = JSON.parse((found.content as { text: string }[])[0].text).map((ticket: { id: number }) =&gt; ticket.id);
      expect(ids).toEqual([billingTicket]);
    } finally {
      await client.close();
    }
  });

  it('writes nothing but protocol messages to stdout, from start to exit', async () =&gt; {
    // The SDK's client skips stdout lines that aren't JSON; other clients don't. So read stdout raw.
    const server = spawn('node', [stdioJs], { env: { ...process.env, HELPDESK_TEAM: 'billing', DATABASE_URL: url } });
    let stdout = '';
    let stderr = '';
    server.stderr.on('data', (chunk) =&gt; (stderr += chunk));
    server.stdout.on('data', (chunk) =&gt; {
      stdout += chunk;
      // The answer is in: close stdin, as a client does when it quits.
      if (stdout.includes('\\n')) server.stdin.end();
    });
    const initialize = { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'raw', version: '1.0.0' } };
    server.stdin.write(\`\${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: initialize })}\\n\`);
    await new Promise((resolve) =&gt; server.on('exit', resolve));

    expect(stdout.trim().split('\\n').map((line) =&gt; JSON.parse(line).id)).toEqual([1]);
    // The logs went to stderr, Observe's warning about its missing key pair included.
    expect(stderr).toContain('Starting Nest application');
    expect(stderr).toContain('Observe is installed but sends nothing');
  });
});</code></pre>
<p>Create a test database once, then run both files. The script builds first, for the stdio test:</p>
<pre data-lang="bash"><code>$ docker exec helpdesk-db psql -U postgres -c "CREATE DATABASE helpdesk_test"
$ TEST_DATABASE_URL=postgres://postgres:helpdesk@localhost:5432/helpdesk_test npm run test:e2e
...
 Test Files  2 passed (2)
      Tests  12 passed (12)</code></pre>
<p>Each guarantee fails its test when the code is removed: the <code>tickets:write</code> scope, the team condition in each of <code>search()</code>, <code>findOne()</code> and <code>reply()</code>, the <code>max()</code> on <code>ticketId</code>, the audience and <code>type</code> checks (with <code>audience: false</code>), <code>allowedHosts</code>, the <code>Origin</code> check (with <code>allowedOrigins: false</code>), and <code>McpStdioLogger</code> (Nest's startup logs land on stdout). Expired and wrongly signed tokens are refused by <code>JwtVerifier</code> itself.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Point the configuration at your identity provider</strong>, with <code>MCP_RESOURCE</code> the server's public <code>https</code> URL. Never deploy the development issuer, or a token endpoint like it.</li>
<li><strong>Set <code>MCP_ALLOWED_HOSTS</code></strong> to the hostnames clients reach the server by, such as <code>helpdesk.example.com</code>.</li>
<li><strong>List browser-based clients, if any</strong>, in <code>http.allowedOrigins</code> and in CORS: by default, only pages on localhost get through.</li>
<li><strong>Raise the body parser's limit</strong> if tool arguments can exceed the Node adapter's 100 KB: <code>app.useBodyParser()</code> takes a <code>limit</code>.</li>
<li><strong>Run <code>drizzle-kit migrate</code> as a release step</strong>, and never the seed script: it empties the tables.</li>
<li><strong>Keep access tokens short-lived.</strong> The server accepts a token until it expires, without asking the provider; a user you disable keeps access until then.</li>
<li><strong>Keep the descriptions honest.</strong> The model knows the tools only by their names, descriptions and schemas, and <code>readOnlyHint</code> decides which calls run without asking the user.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. Every MCP call is then recorded under its operation, <code>tools/call search-tickets</code> or <code>resources/read</code> with the template, rather than <code>POST /mcp</code> (see <a href="#/mcp/transports#nestjs-observe">NestJS Observe</a>), and <code>enableShutdownHooks()</code> lets the SDK send its last batch on a deploy's <code>SIGTERM</code>.</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Let a policy decide each call, with <code>@Can()</code> from <code>@nestjs/authorization</code>, as <a href="#/mcp/primitives#authorization">Authorization</a> describes.</li>
<li>Ask the user to confirm a reply inside the tool call, with <code>inputRequired()</code>: see <a href="#/mcp/primitives#the-call-context">The call context</a>.</li>
<li>Report progress from long tools, and stop when the client cancels: <a href="#/mcp/primitives#the-call-context">The call context</a>.</li>
<li>Add an MCP server to an existing API: the <a href="#/mcp/overview">MCP overview</a> builds one for an order API.</li>
<li>Build the API side of a helpdesk with sign-in and per-record permissions: <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a> and the <a href="#/tutorials/project-management-api">project-management tutorial</a>.</li>
</ul>
`
})
