registerDocument("/tutorials/realtime-chat", {
  ko: `<p>NestJS 및 Socket.IO와 Node.js에서 실시간 채팅 백엔드를 빌드하십시오. WebSockets, 객실, PostgreSQL의 메시지 역사, 그리고 존재.</p>
<p>채팅은 회원과 함께, WebSockets에 도착한 메시지가 있으며 PostgreSQL에 저장되며 REST를 통해 클라이언트 페이지의 역사, 존재 및 타이핑 표시 지표가 있습니다. 대화 백엔드는 가장자리에서 일어나는 것을 요청할 때까지 간단합니다. 탭이 여전히 열려있는 방을 남긴 사용자, 메시지 방송 및 재시작에 손실 된, 연결의 중간에 만료되는 토큰, 두 번째로 천 메시지를 보내는 클라이언트. 이 튜토리얼은 그 시간에 소비합니다.</p>
<p>결국, API는:</p>
<ul>
<li>소켓.IO 연결을 REST 경로와 같은 액세스 토큰과 서명하고 토큰이 만료될 때 각 연결을 닫습니다. <a href="https://socket.io/">↗ Socket.IO</a></li>
<li>그것은 방송하기 전에 PostgreSQL의 모든 메시지를 저장하고, 보낸 사람이 같은 진술에 방의 구성원이 모든 메시지에 저장합니다.</li>
<li>클라이언트가 Zod schema와 함께 보내는 모든 메시지와 클라이언트가 클라이언트가 작동 할 수 있는 상태 코드와 refusals에 응답합니다.</li>
<li>REST의 방의 역사, 키셋의 질과 함께 페이지.</li>
<li>방이 열리고있는 쇼, 누가 오타.</li>
<li>각 사용자가 메시지를 보내는 방법 제한.</li>
<li>실제 Socket.IO 클라이언트와 함께 종료된 테스트에서 모든 것을 테스트하여 청취 서버에 대해 테스트합니다.</li>
</ul>
<p>그것은 JWT 인증과 REST API를 구축하는 API에서 시작, 이는 액세스 및 재생 토큰으로 사용자를 표시, Zod와 함께 요청을 검증, 그리고 드리 즐 즈를 통해 PostgreSQL에 데이터를 유지. 이 튜토리얼은 그 부분을 다시 설명하지 않습니다. <a href="#/tutorials/rest-api-jwt-authentication">↗ Build a REST API with JWT authentication</a></p>
<p>이들은 엔드포인트와 WebSocket 이벤트이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint 또는 이벤트</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/realtime-chat#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>POST /rooms</code>, <code>GET /rooms</code>, <code>POST /rooms/:id/members</code>, <code>DELETE /rooms/:id/members/me</code>, <code>GET /rooms/:id/messages</code></td>
<td><a href="#/tutorials/realtime-chat#expose-rooms-and-history-over-rest">REST의 Expose 객실과 역사</a></td>
</tr>
<tr>
<td><code>join</code>, <code>leave</code>, <code>message</code> 및 <code>typing</code> 이벤트, 클라이언트에 의해 전송; <code>message</code>, <code>presence</code>, <code>typing</code> 및 <code>exception</code> 이벤트, 서버로 전송</td>
<td><a href="#/tutorials/realtime-chat#add-the-websocket-gateway">WebSocket Gateway를 추가합니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-realtime-chat로 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-realtime-chat">↗ nestjs/example-realtime-chat</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트를 만들고, 이 튜토리얼을 사용하는 모든 것을 설치하십시오. 이 튜토리얼은 소켓.IO 플랫폼과 <code>socket.io-client</code>와 함께 JWT 튜토리얼 패키지와 테스트에 대한 <a href="#/websockets/gateways">@nestjs/websockets</a>입니다.</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new chat-api --minimal
$ cd chat-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus @nestjs/websockets @nestjs/platform-socket.io socket.io
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite @electric-sql/pglite socket.io-client</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> 및 <code>vitest.config.e2e.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code> 및 <code>src/health/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p><code>src/notes/</code> 및 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 :이 애플리케이션의 첫 번째 마이그레이션은 다음 섹션에서 자체 스키마에서 온다. <code>JwtAuth</code> (<code>'chat'</code>)의 <code>realm</code> 및 <code>main.ts</code>의 OpenAPI 문서의 제목을 이름을 붙인 채팅에 메모를 이름을 붙여 넣으십시오. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>마지막으로, 데이터베이스의 URL과 <code>JWT_SECRET</code>을 <code>.env</code>로 추가, JWT 튜토리얼에서, 채팅의 자신의 데이터베이스와 함께:</p>
<pre data-lang="bash"><code>$ docker run -d --name chat-db -e POSTGRES_PASSWORD=chat -e POSTGRES_DB=chat -p 5432:5432 postgres:17</code></pre>
<p>그것의 URL은 <code>.env</code>에서, 서명 비밀 옆에:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:chat@localhost:5432/chat
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<h2 id="design-the-schema">스키마를 디자인합니다.</h2>
<p>전체 스키마, 하나의 파일. 사용자는 재생 토큰은 JWT 튜토리얼의:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { bigint, boolean, index, jsonb, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const rooms = pgTable('rooms', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const roomMembers = pgTable(
  'room_members',
  {
    roomId: uuid('room_id')
      .notNull()
      .references(() =&gt; rooms.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    joinedAt: at('joined_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // Leads with the room: "is this user a member of this room?" is one index lookup.
    primaryKey({ columns: [table.roomId, table.userId] }),
    // For "the rooms of this user".
    index('room_members_user_id_idx').on(table.userId),
  ],
);

export const messages = pgTable(
  'messages',
  {
    // From a sequence, not a UUID: ids grow with time, so "before id X" is a page of history.
    id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
    roomId: uuid('room_id')
      .notNull()
      .references(() =&gt; rooms.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  // Serves the history query: one room's messages, newest first, from any id.
  (table) =&gt; [index('messages_room_id_id_idx').on(table.roomId, table.id)],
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

export type Room = typeof rooms.$inferSelect;
export type Message = typeof messages.$inferSelect;</code></pre>
<ul>
<li><strong>객실의 회원은 테이블이며, 객실과 사용자의 키가 넓습니다.</strong> 모든 메시지는 그것을 확인, 그래서 체크는 1 차 열쇠에 한 번의 모습, 방과 함께 리드. 두 번째 인덱스는 "이 사용자의 객실"을 제공합니다.</li>
<li>메시지 에이즈는 순서, 아니 <code>gen_random_uuid()</code>. 그들은 메시지가 저장되므로 "id 120의 앞에 메시지"는 잘 정의 된 페이지이며, ID로 분류는 데이터베이스가 저장 된 순서로 분류됩니다. UUIDs는 그 길을 분류하지 않습니다.</li>
<li><code>(room_id, id)</code>은 함께 색인을 붙입니다. 역사 쿼리는 주어진 id에서 한 방의 메시지를 읽습니다. 즉, 그 인덱스의 스캔이지만, 긴 방의 역사가 성장합니다.</li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=chat
$ npx drizzle-kit migrate</code></pre>
<h2 id="manage-rooms-and-members">객실과 회원을 관리합니다.</h2>
<p>모든 클라이언트를 위한 스키마는 REST에, 소켓에 보냅니다:</p>
<pre data-lang='typescript title="src/chat/chat.schemas"'><code>import { z } from 'zod';

// Over REST

export const createRoomSchema = z.object({
  name: z.string().trim().min(1).max(100),
});
export type CreateRoomDto = z.infer&lt;typeof createRoomSchema&gt;;

export const addMemberSchema = z.object({
  email: z.email(),
});
export type AddMemberDto = z.infer&lt;typeof addMemberSchema&gt;;

export const historyQuerySchema = z.object({
  // The oldest message id the client has; omit it for the newest page.
  before: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});
export type HistoryQuery = z.infer&lt;typeof historyQuerySchema&gt;;

// Over the socket

export const roomRefSchema = z.object({
  roomId: z.uuid(),
});
export type RoomRef = z.infer&lt;typeof roomRefSchema&gt;;

export const sendMessageSchema = z.object({
  roomId: z.uuid(),
  body: z.string().trim().min(1).max(4_000),
});
export type SendMessageDto = z.infer&lt;typeof sendMessageSchema&gt;;</code></pre>
<p>방의 모든 구성원은 이메일에 의해 다른 사용자를 추가 할 수 있으며, 어떤 회원이 떠날 수 있습니다. 서비스는 JWT 튜토리얼의 노트 서비스로, 최초의 인수로 서명된 사용자 ID를 갖게 됩니다:</p>
<pre data-lang='typescript title="src/chat/rooms.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { roomMembers, rooms, users, type Room } from '../database/schema.js';

@Injectable()
export class RoomsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Creates a room with its creator as the first member. */
  create(userId: string, name: string): Promise&lt;Room&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const [room] = await tx.insert(rooms).values({ name }).returning();
      await tx.insert(roomMembers).values({ roomId: room.id, userId });
      return room;
    });
  }

  findMine(userId: string): Promise&lt;Room[]&gt; {
    return this.db
      .select({ id: rooms.id, name: rooms.name, createdAt: rooms.createdAt })
      .from(rooms)
      .innerJoin(roomMembers, eq(roomMembers.roomId, rooms.id))
      .where(eq(roomMembers.userId, userId))
      .orderBy(asc(rooms.name), asc(rooms.id));
  }

  /** A member adds another user, by email. Adding a member twice changes nothing. */
  async addMember(userId: string, roomId: string, email: string): Promise&lt;void&gt; {
    // One statement: the caller must be a member, and the user must exist.
    const added = await this.db
      .insert(roomMembers)
      .select((qb) =&gt;
        qb
          .select({ roomId: roomMembers.roomId, userId: users.id })
          .from(roomMembers)
          .innerJoin(users, eq(users.email, normalize(email)))
          .where(this.membership(userId, roomId)),
      )
      .onConflictDoNothing()
      .returning({ userId: roomMembers.userId });
    if (added.length === 0) {
      // Not added: find out why, for the status code.
      await this.assertMember(userId, roomId);
      const [user] = await this.db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, normalize(email)));
      if (!user) {
        throw new NotFoundException('User not found');
      }
      // Otherwise, they were a member already.
    }
  }

  async leave(userId: string, roomId: string): Promise&lt;void&gt; {
    const left = await this.db
      .delete(roomMembers)
      .where(this.membership(userId, roomId))
      .returning({ userId: roomMembers.userId });
    if (left.length === 0) {
      notFound();
    }
  }

  /** 404 unless the user is a member: other people's rooms are as missing as rooms that don't exist. */
  async assertMember(userId: string, roomId: string): Promise&lt;void&gt; {
    const [member] = await this.db
      .select({ one: sql\`1\` })
      .from(roomMembers)
      .where(this.membership(userId, roomId));
    if (!member) {
      notFound();
    }
  }

  private membership(userId: string, roomId: string) {
    return and(eq(roomMembers.roomId, roomId), eq(roomMembers.userId, userId));
  }
}

function notFound(): never {
  throw new NotFoundException('Room not found');
}

const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();</code></pre>
<ul>
<li>회원 추가는 <code>INSERT ... SELECT</code>입니다. 이 행은 콜러의 회원으로, 사용자와 함께 이메일 이름. 콜러가 회원이 아니거나 그러한 사용자가 없을 때 <code>SELECT</code>는 아무것도 발견하지 않고 삽입되지 않습니다. 그래서 체크와 글 사이에 아무 순간도 변경할 수 있습니다. <code>ON CONFLICT DO NOTHING</code>는 500보다는 아무도없는 사람을 두 번 추가합니다.</li>
<li><strong>실패한 삽입은 두 번째 보기를 지불합니다.</strong> 아무 것도 삽입되지 않을 때, <code>addMember()</code> 쿼리는 다시 상태 코드를 선택: 404 방에 대한 콜러는 존재하지 않습니다, 404 알 수없는 이메일에 대한, 그리고 204 사용자가 이미 회원이었다 때.</li>
<li>다른 사람의 방은 404이며, 존재하지 않는 방과 같은 대답은, 그래서 방은 누출하지 않습니다.</li>
<li>Leaving은 <code>WHERE</code> 절에 회원과 <code>DELETE</code>이며 그 결과는 회원이 끝날 때인지 알려줍니다.</li>
</ul>
<h2 id="store-and-page-through-messages">메시지를 통해 상점과 페이지에</h2>
<p>메시지는 자신의 서비스를 통해 이동. 회원을 확인, 저장은 동일한 진술입니다:</p>
<pre data-lang='typescript title="src/chat/messages.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq, lt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { messages, roomMembers, type Message } from '../database/schema.js';
import type { HistoryQuery } from './chat.schemas.js';
import { RoomsService } from './rooms.service.js';

export interface MessagePage {
  /** Newest first. */
  messages: Message[];
  /** Pass as \`before\` for the next, older page; \`null\` on the oldest page. */
  nextBefore: number | null;
}

@Injectable()
export class MessagesService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly roomsService: RoomsService,
  ) {}

  /** Stores a message, if its author is a member of the room. */
  async post(authorId: string, roomId: string, body: string): Promise&lt;Message&gt; {
    // The membership row is the source of the insert: a non-member's message,
    // or one sent the moment its author left, inserts nothing.
    const [message] = await this.db
      .insert(messages)
      .select((qb) =&gt;
        qb
          .select({ roomId: roomMembers.roomId, authorId: roomMembers.userId, body: sql&lt;string&gt;\`\${body}\`.as('body') })
          .from(roomMembers)
          .where(and(eq(roomMembers.roomId, roomId), eq(roomMembers.userId, authorId))),
      )
      .returning();
    if (!message) {
      throw new NotFoundException('Room not found');
    }
    return message;
  }

  /** A page of a room's history, older than \`before\`. */
  async history(userId: string, roomId: string, { before, limit }: HistoryQuery): Promise&lt;MessagePage&gt; {
    await this.roomsService.assertMember(userId, roomId);
    const rows = await this.db
      .select()
      .from(messages)
      .where(and(eq(messages.roomId, roomId), before ? lt(messages.id, before) : undefined))
      .orderBy(desc(messages.id))
      // One more than asked for: whether it comes back says if there's an older page.
      .limit(limit + 1);
    const page = rows.slice(0, limit);
    return { messages: page, nextBefore: rows.length &gt; limit ? page[page.length - 1].id : null };
  }
}</code></pre>
<ul>
<li><strong>회원 행은 삽입의 근원입니다.</strong> <code>INSERT INTO messages ... SELECT ... FROM room_members WHERE room_id = $1 AND user_id = $2</code>는 회원을 위한 한 줄을 삽입하고 다른 사람에 대한 아무도 삽입합니다. <code>DELETE</code> 커밋 전의 메시지가 있는 동안 방을 떠난 사용자는 아무런 문제가 없거나, 그 순간을 지나서 stale이 없는 체크가 없습니다.</li>
<li><strong>역사는 keyset 페이지입니다.</strong> <code>WHERE room_id = $1 AND id &lt; $before ORDER BY id DESC LIMIT n</code>은 가장 오래된 메시지에서 클라이언트가 있고 <code>(room_id, id)</code> 인덱스를 걸어 봅니다. <code>OFFSET</code>는 모든 새 메시지가 먼저 읽고 던지고 사용자 스크롤을 다시 한 번씩 한 번씩 메시지가 이동합니다.</li>
<li>페이지보다 한 줄 더 많은 것을 요청합니다. 그 행이 이전 페이지가 있다면 다시 말하든 <code>nextBefore</code>은 빈 쪽에 가리키는 대신 마지막 페이지에 <code>null</code>입니다.</li>
<li>읽는 역사는 회원을 먼저, 별도의 쿼리로 확인합니다. 그것은 읽습니다: 아무것도 undone일 수 있는 체크와 쿼리 사이에 쓰여지 않습니다.</li>
</ul>
<h2 id="add-the-websocket-gateway">WebSocket Gateway를 추가합니다.</h2>
<p>게이트웨이는 클라이언트가 소켓을 통해 전송합니다. 이 튜토리얼은 <code>@nestjs/platform-socket.io</code>을 통해 Socket.IO를 사용하므로 <code>ws</code> 라이브러리보다는 다음과 같습니다. <a href="#/websockets/gateways">↗ gateway</a></p>
<ul>
<li><strong>액세스 토큰은 핸즈케에서 간다.</strong> 브라우저는 WebSocket 연결에 <code>Authorization</code> 헤더를 설정할 수 없습니다. Socket.IO 클라이언트는 대신 <code>auth</code>의 핸즈크의 페이로드에서 토큰을 보냅니다. <code>JwtBearerProvider</code>는 그곳에서 그것을 읽습니다. 따라서 게이트웨이는 동일한 토큰과 REST 노선과 동일한 <code>JwtAuth</code> 프로바이더와 함께 사용자를 서명합니다.</li>
<li>이 객실은 내장되어 있습니다. Socket.IO는 회의실당 소켓 세트를 유지하고, 채팅 룸이 필요한 것을 하나의 방송합니다.</li>
<li>Acknowledgments는 내장되어 있습니다. 메시지를 보내는 클라이언트는 해당 메시지에 서버의 답변을 얻고, 여기에 저장 된 메시지가 있습니다.</li>
<li>어댑터를 확장하여 하나의 인스턴스가 설명하는 것처럼 더 많은 것을 실행합니다. <a href="#/tutorials/realtime-chat#run-more-than-one-instance">↗ Run more than one instance</a></li>
</ul>
<p><code>@nestjs/platform-socket.io</code>이 설치되어 있는 Nest는 <code>/socket.io/</code>의 HTTP 서버 포트에서 Socket.IO를 제공합니다. Node 어댑터도 없습니다. <code>main.ts</code>의 변경 사항이 없습니다.</p>
<p>룸 오픈은 소켓 당 메모리에 보관되어 두 개의 탭이 오프라인으로 열리면 두 개의 탭이 두 개의 탭을 사용하여 사용자가 두 번째를 닫습니다.</p>
<pre data-lang='typescript title="src/chat/presence.service"'><code>import { Injectable } from '@nestjs/common';

/** Who has each room open, on this instance: room id, then socket id, then user id. */
@Injectable()
export class PresenceService {
  private readonly rooms = new Map&lt;string, Map&lt;string, string&gt;&gt;();

  /** Whether this is the user's first socket in the room. */
  add(roomId: string, socketId: string, userId: string): boolean {
    const sockets = this.rooms.get(roomId) ?? new Map&lt;string, string&gt;();
    this.rooms.set(roomId, sockets);
    const first = !this.has(sockets, userId);
    sockets.set(socketId, userId);
    return first;
  }

  /** Removes one socket. Returns its user if that was their last socket in the room. */
  remove(roomId: string, socketId: string): string | undefined {
    const sockets = this.rooms.get(roomId);
    const userId = sockets?.get(socketId);
    if (!sockets || !userId) {
      return undefined;
    }
    sockets.delete(socketId);
    this.prune(roomId, sockets);
    return this.has(sockets, userId) ? undefined : userId;
  }

  /** Removes every socket of a user. Returns whether they had one. */
  removeUser(roomId: string, userId: string): boolean {
    const sockets = this.rooms.get(roomId);
    if (!sockets || !this.has(sockets, userId)) {
      return false;
    }
    for (const [socketId, user] of sockets) {
      if (user === userId) {
        sockets.delete(socketId);
      }
    }
    this.prune(roomId, sockets);
    return true;
  }

  online(roomId: string): string[] {
    return [...new Set(this.rooms.get(roomId)?.values())];
  }

  private has(sockets: Map&lt;string, string&gt;, userId: string): boolean {
    return [...sockets.values()].includes(userId);
  }

  private prune(roomId: string, sockets: Map&lt;string, string&gt;) {
    if (sockets.size === 0) {
      this.rooms.delete(roomId);
    }
  }
}</code></pre>
<p>게이트웨이:</p>
<pre data-lang='typescript title="src/chat/chat.gateway"'><code>import { UseFilters } from '@nestjs/common';
import { CurrentUser, WsAuthenticator, type JwtClaims } from '@nestjs/authentication';
import { Throttle, seconds } from '@nestjs/throttler';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  type OnGatewayConnection,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import type { User } from '../users/user.js';
import { ChatExceptionFilter } from './chat-exception.filter.js';
import { roomRefSchema, sendMessageSchema, type RoomRef, type SendMessageDto } from './chat.schemas.js';
import { MessagesService } from './messages.service.js';
import { PresenceService } from './presence.service.js';
import { RoomsService } from './rooms.service.js';

/** The socket.io room of a chat room: its open sockets, which receive its messages. */
const roomChannel = (roomId: string) =&gt; \`room:\${roomId}\`;
/** Every socket of one user, on every instance. */
const userChannel = (userId: string) =&gt; \`user:\${userId}\`;

@UseFilters(new ChatExceptionFilter())
@WebSocketGateway()
export class ChatGateway implements OnGatewayConnection {
  @WebSocketServer()
  private readonly server: Server;

  constructor(
    private readonly wsAuthenticator: WsAuthenticator,
    private readonly roomsService: RoomsService,
    private readonly messagesService: MessagesService,
    private readonly presence: PresenceService,
  ) {}

  async handleConnection(client: Socket) {
    // Registered first: socket.io empties \`client.rooms\` before "disconnect".
    client.on('disconnecting', () =&gt; this.closeRooms(client));
    // Closes the connection (and returns null) unless the handshake carries a valid access token.
    const auth = await this.wsAuthenticator.authenticateConnection(client);
    if (!auth) {
      return;
    }
    const { id } = auth.user as User;
    client.data.userId = id;
    await client.join(userChannel(id));
    // A connection lasts as long as its access token. The client then
    // reconnects with a fresh one, as it would send one with a request.
    const { exp } = auth.session as JwtClaims;
    if (exp) {
      const expiry = setTimeout(() =&gt; client.disconnect(true), exp * 1000 - Date.now());
      client.on('disconnect', () =&gt; clearTimeout(expiry));
    }
  }

  /** Opens a room: the socket receives its messages, typing and presence. */
  @SubscribeMessage('join')
  async join(
    @CurrentUser('id') userId: string,
    @ConnectedSocket() client: Socket,
    @MessageBody({ schema: roomRefSchema }) { roomId }: RoomRef,
  ) {
    await this.roomsService.assertMember(userId, roomId);
    await client.join(roomChannel(roomId));
    if (this.presence.add(roomId, client.id, userId)) {
      client.to(roomChannel(roomId)).emit('presence', { roomId, userId, online: true });
    }
    return { roomId, online: this.presence.online(roomId) };
  }

  /** Closes a room on this socket. The user stays a member. */
  @SubscribeMessage('leave')
  async leave(@ConnectedSocket() client: Socket, @MessageBody({ schema: roomRefSchema }) { roomId }: RoomRef) {
    await client.leave(roomChannel(roomId));
    this.wentAway(roomId, this.presence.remove(roomId, client.id));
    return { roomId };
  }

  @Throttle({ default: { limit: 10, ttl: seconds(10) } })
  @SubscribeMessage('message')
  async message(
    @CurrentUser('id') userId: string,
    @ConnectedSocket() client: Socket,
    @MessageBody({ schema: sendMessageSchema }) { roomId, body }: SendMessageDto,
  ) {
    // Stored first, then broadcast: nobody sees a message that a restart could lose.
    const message = await this.messagesService.post(userId, roomId, body);
    client.to(roomChannel(roomId)).emit('message', message);
    // The acknowledgment: the sender learns the message's id.
    return message;
  }

  @SubscribeMessage('typing')
  typing(
    @CurrentUser('id') userId: string,
    @ConnectedSocket() client: Socket,
    @MessageBody({ schema: roomRefSchema }) { roomId }: RoomRef,
  ) {
    // Only from a socket that opened the room, which checked the membership.
    if (client.rooms.has(roomChannel(roomId))) {
      client.to(roomChannel(roomId)).emit('typing', { roomId, userId });
    }
  }

  /** After a user leaves a room over REST: their open sockets stop receiving it. */
  removeFromRoom(roomId: string, userId: string) {
    this.server.in(userChannel(userId)).socketsLeave(roomChannel(roomId));
    if (this.presence.removeUser(roomId, userId)) {
      this.wentAway(roomId, userId);
    }
  }

  private closeRooms(client: Socket) {
    for (const channel of client.rooms) {
      if (channel.startsWith('room:')) {
        const roomId = channel.slice('room:'.length);
        this.wentAway(roomId, this.presence.remove(roomId, client.id));
      }
    }
  }

  private wentAway(roomId: string, userId: string | undefined) {
    if (userId) {
      this.server.to(roomChannel(roomId)).emit('presence', { roomId, userId, online: false });
    }
  }
}</code></pre>
<ul>
<li>핸즈케는 <code>WsAuthenticator</code>로 정통됩니다. Nest는 <code>handleConnection()</code>에 가드가 없습니다. <code>authenticateConnection()</code>는 가드와 동일한 자격 프로바이더를 실행하고 유효 액세스 토큰없이 소켓을 분리합니다. <a href="#/security/authentication#graphql-and-websockets">GraphQL 및 WebSockets</a>를 참조하십시오. 클라이언트는 <code>connect</code> 이벤트를보고, <code>disconnect</code> 이유 <code>io server disconnect</code>.</li>
<li><strong>모든 메시지는 다시 인증됩니다.</strong> 글로벌 인증 가드는 각 경로에 따라 각 <code>@SubscribeMessage()</code> 핸들러를 실행하고 <code>@CurrentUser('id')</code>는 해당 메시지의 사용자를 읽습니다. Nest는 <code>handleConnection()</code>을 기다리지 않습니다. 소켓의 메시지를 처리하기 전에, 그래서 핸디케이는 자체에 문을하지 않습니다. 가드가 있습니다.</li>
<li><strong>연결은 액세스 토큰으로 지속됩니다.</strong> 토큰은 한 번 점검되었으며, 핸드케크에서 소켓은 일 동안 열릴 수 있습니다. 타이머는 토큰 <code>exp</code> 패스를 할 때 연결되며, 신선한 토큰과 클라이언트가 다시 연결됩니다. 이 없이, 토큰이 만료된 소켓은 모든 메시지에 401을 얻을 수 있으며, 이로 인해 방의 메시지를 수신하는 것을 계속합니다. <a href="#/tutorials/realtime-chat#try-it">↗ Try it</a></li>
<li>회원은 가입하지 않고 모든 메시지에 체크되어 있습니다. 소켓이 방의 채널을 입력하기 전에 체크를 가입하면 회원은 방의 메시지를받습니다. 그러나 클라이언트는 어떤 방 ID에 메시지를 보낼 수 있습니다, 그것이 가입하거나하지 여부, 그래서 게시물() 메시지 저장 성명에서 다시 확인.</li>
<li><strong>메시지는 저장됩니다, 그 후에 방송.</strong> 프로세스가 두 사이 죽으면 메시지가 역사에 있습니다. 모든 클라이언트가 다시 연결될 때 찾을 수 있습니다. 다른 순서는 재시작이 잃을 수 있는 메시지를 보여주는 방을 보여줍니다.</li>
<li><strong>sender 는 acknowledgment를 얻고 있습니다. 다른 모든 사람들이 방송을 얻습니다.</strong> <code>client.to(channel)</code>은 보낸 사람의 다른 탭을 포함하여 방에 있는 각 소켓에 도달합니다. 둘 다 동일한 메시지를, 그것의 ID와 함께 나릅니다.</li>
<li><strong>타이핑은 보관되지 않습니다.</strong> 태핑 이벤트는 몇 초 후 가치가 있습니다. 그래서 데이터베이스에 도달하지 못합니다. 회의실에 합류한 소켓에서만 릴레이되어 회원 확인을 통과했습니다.</li>
<li><strong>REST가 방에서 사용자 소켓을 면제합니다.</strong> 각 소켓은 연결에 사용자의 수로에 가입하므로 <code>removeFromRoom()</code>은 사용자의 소켓과 어댑터를 모두 도달할 수 있으며, 모든 인스턴스에 어댑터가 있습니다.</li>
</ul>
<p>Nest's WebSocket <a href="#/websockets/exception-filters">예외 필터</a>는 클라이언트에게 <code>WsException</code>의 메시지를 보냅니다. 다른 사람은 "내부 서버 오류"로 클라이언트에 도달합니다. <code>NotFoundException</code>는 REST 경로에 대한 서비스 던지고 검증 파이프의 <code>BadRequestException</code>. 인증 가드의 401과 같은 객체를 운반하는 <code>WsException</code>은 <code>cause</code>가 응답하는 메시지가없는 것을 말합니다. Gateway의 필터는 동일한 모양을 모두 refusal합니다 (예를 들어 필터 참조):</p>
<pre data-lang='typescript title="src/chat/chat-exception.filter"'><code>import { type ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import { BaseWsExceptionFilter, WsException } from '@nestjs/websockets';

/**
 * Sends each refusal to the client as an "exception" event with its status code, its message,
 * and the event and payload it refuses, so the client can tell which message failed.
 */
@Catch(HttpException, WsException)
export class ChatExceptionFilter extends BaseWsExceptionFilter {
  catch(exception: HttpException | WsException, host: ArgumentsHost) {
    const ws = host.switchToWs();
    const cause = { pattern: ws.getPattern(), data: ws.getData() };
    super.catch(new WsException({ status: 'error', ...bodyOf(exception), cause }), host);
  }
}

function bodyOf(exception: HttpException | WsException): object {
  if (exception instanceof WsException) {
    const error = exception.getError();
    return typeof error === 'string' ? { message: error } : error;
  }
  // The services' exceptions, and the validation pipe's, which the client
  // would otherwise get as "Internal server error".
  const response = exception.getResponse();
  return typeof response === 'string' ? { statusCode: exception.getStatus(), message: response } : response;
}</code></pre>
<p>JWT 튜토리얼의 글로벌 <code>StandardSchemaValidationPipe</code>은 <code>schema</code>에 대해 <code>@MessageBody()</code>를 유효성 검사하므로 <code>@Body()</code>를 유효성 검사로 검증된 메시지는 핸들러에 도달하지 않습니다. 거부된 메시지는 acknowledgment가 없습니다. 클라이언트는 <code>exception</code> 이벤트를 대신 수신, <code>cause</code> 이벤트 이름을 지정하고 그것을 거부합니다:</p>
<pre data-lang="json"><code>{
  "status": "error",
  "message": ["body: Too small: expected string to have &gt;=1 characters"],
  "error": "Bad Request",
  "statusCode": 400,
  "cause": { "pattern": "message", "data": { "roomId": "5122632a-7885-4d6a-a7b8-8f03f54a4a98", "body": "   " } }
}</code></pre>
<h2 id="expose-rooms-and-history-over-rest">REST의 Expose 객실과 역사</h2>
<p>방 만들기, 회원 추가 및 역사를 읽고 일반 요청, 그리고 REST에 머물: 그들은 개방 연결이 필요 없으며, 그들은 JWT 튜토리얼의 검증, 속도 제한 및 OpenAPI 문서를 유지.</p>
<pre data-lang='typescript title="src/chat/rooms.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { z } from 'zod';
import { ChatGateway } from './chat.gateway.js';
import {
  addMemberSchema,
  createRoomSchema,
  historyQuerySchema,
  type AddMemberDto,
  type CreateRoomDto,
  type HistoryQuery,
} from './chat.schemas.js';
import { MessagesService } from './messages.service.js';
import { RoomsService } from './rooms.service.js';

const roomId = { schema: z.uuid() };

@Controller('rooms')
export class RoomsController {
  constructor(
    private readonly roomsService: RoomsService,
    private readonly messagesService: MessagesService,
    private readonly chatGateway: ChatGateway,
  ) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createRoomSchema }) { name }: CreateRoomDto) {
    return this.roomsService.create(userId, name);
  }

  @Get()
  findMine(@CurrentUser('id') userId: string) {
    return this.roomsService.findMine(userId);
  }

  @Post(':id/members')
  @HttpCode(204)
  addMember(
    @CurrentUser('id') userId: string,
    @Param('id', roomId) id: string,
    @Body({ schema: addMemberSchema }) { email }: AddMemberDto,
  ) {
    return this.roomsService.addMember(userId, id, email);
  }

  @Delete(':id/members/me')
  @HttpCode(204)
  async leave(@CurrentUser('id') userId: string, @Param('id', roomId) id: string) {
    await this.roomsService.leave(userId, id);
    this.chatGateway.removeFromRoom(id, userId);
  }

  @Get(':id/messages')
  history(
    @CurrentUser('id') userId: string,
    @Param('id', roomId) id: string,
    @Query({ schema: historyQuerySchema }) query: HistoryQuery,
  ) {
    return this.messagesService.history(userId, id, query);
  }
}</code></pre>
<p><code>POST /rooms/:id/members</code> 및 <code>DELETE /rooms/:id/members/me</code> 대답 <code>204 No Content</code> : 클라이언트는 이미 변경 사항을 알고 있습니다. 문턱을 호출, 그래서 사용자의 개방 소켓은 한 번에 방을 수신 중지, 그들은 다음 다시 연결 할 때.</p>
<pre data-lang='typescript title="src/chat/chat.module"'><code>import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway.js';
import { MessagesService } from './messages.service.js';
import { PresenceService } from './presence.service.js';
import { RoomsController } from './rooms.controller.js';
import { RoomsService } from './rooms.service.js';

@Module({
  controllers: [RoomsController],
  providers: [ChatGateway, RoomsService, MessagesService, PresenceService],
})
export class ChatModule {}</code></pre>
<h2 id="rate-limit-messages">Rate-limit 메시지</h2>
<p>JWT 튜토리얼의 글로벌 <code>ThrottlerGuard</code>은 게이트웨이 메시지에 대해 실행하고 <code>default</code> throttler를 사용합니다. WebSocket을 통해 "request"는 <code>ip</code>가없는 소켓입니다. 따라서 모든 클라이언트의 메시지는 하나의 카운터를 공유 할 것입니다. 아무도 아무도 모르는 사용자는 모두 차단 할 것입니다. <code>default</code> throttler를 사용하여 사용자 당 게이트웨이 메시지를 계산하는 추적기를 제공합니다. <a href="#/security/rate-limiting#websockets">WebSockets</a> 섹션의 속도 제한은 가드의 하위 클래스와 함께합니다. <code>getTracker</code> 옵션은 <code>ExecutionContext</code>를 너무 (<a href="#/security/rate-limiting#configuration">설정</a> 참조) 수신하고, 한 가지없이 수행됩니다.</p>
<pre data-lang='typescript title="src/chat/throttler-tracker.ts"'><code>import type { ExecutionContext } from '@nestjs/common';
import { normalizeIp } from '@nestjs/throttler';

/**
 * What the throttler counts by. Over WebSockets, \`req\` is the socket, which has no \`ip\`:
 * without this, every client's messages would share one counter.
 */
export function tracker(req: Record&lt;string, any&gt;, context: ExecutionContext): string {
  if (context.getType() === 'ws') {
    // The user that the handshake signed in, or the address until it has.
    return req.data.userId ?? normalizeIp(req.handshake.address);
  }
  return normalizeIp(req.ip);
}</code></pre>
<p><code>client.data.userId</code>은 <code>handleConnection()</code>에서 설정되며, 한 번의 핸드레이크가 정통됩니다. 이 추적기로, 모든 게이트웨이 이벤트는 사용자 당 분 당 <code>default</code> 제한에 대해 100을 계산합니다. <code>join</code>, <code>leave</code> 및 <code>typing</code> 포함. <code>message</code>은 자체의 꽉 한계를 가지고 있으며, 10 초마다 핸들러 <code>@Throttle()</code>에서 매 10 초마다 핸들링합니다. 11 <code>message</code>은 <code>exception</code> 이벤트를 상태 코드 429로 가져옵니다. 필터가 throttler의 <code>message</code>로 전달됩니다.</p>
<p>채팅 모듈과 추적기와 함께 루트 모듈:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { ChatModule } from './chat/chat.module.js';
import { tracker } from './chat/throttler-tracker.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'chat-api',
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
          issuer: 'chat-api',
          audience: 'chat-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    ThrottlerModule.forRoot([
      // Per IP address on every route, and per user on the chat gateway.
      { name: 'default', ttl: minutes(1), limit: 100, getTracker: tracker },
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
    ChatModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<h2 id="run-more-than-one-instance">하나의 인스턴스보다 더 많은 것</h2>
<p>위의 모든 것은 한 가지 인스턴스에서 실행됩니다. 로드밸런서 뒤에 여러 가지에서 세 가지는 프로세스 당이며, 충분합니다.</p>
<ul>
<li><strong>Broadcasts.</strong> <code>client.to(channel).emit()</code>은 이 인스턴스에 연결되는 소켓에 도달합니다. Redis 어댑터는 인스턴스 사이에 방송 및 <code>socketsLeave()</code>를 공유하므로 <code>removeFromRoom()</code>는 연결되는 사용자의 소켓에 도달합니다. 그 장으로, Redis는 혼자 충분하지 않습니다: Socket.IO 클라이언트는 HTTP를 사용하여 시작 long-polling, 그 요청은 모두 동일한 인스턴스에 도달해야 합니다. load balancer에서 sticky sessions를 사용하거나 <code>transports: ['websocket']</code>과 연결하면 이 튜토리얼의 클라이언트가됩니다. <a href="#/websockets/adapter#extend-socketio">↗ Redis adapter</a></li>
<li><strong>Presence.</strong> <code>PresenceService</code>은 자체 인스턴스의 소켓을 알고 있습니다. 인스턴스를 통해 온라인을 표시하려면 Redis에서 동일한지도를 유지하므로 충돌한 인스턴스 소켓이 사라지거나, Redis 어댑터가 지원되는 소켓.IO의 <code>fetchSockets()</code>로 모든 인스턴스를 요청하십시오.</li>
<li><strong>비율 제한.</strong> 메모리의 throttler 카운트, 그래서 각 인스턴스는 자신의 계산. Redis와 같은 공유 저장을 사용. <a href="#/security/rate-limiting#storages">↗ storage</a></li>
</ul>
<p>메시지 자체는 아무것도 필요: 그들은 PostgreSQL에, 그리고 모든 인스턴스는 동일한 역사를 읽습니다.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>Socket.IO는 WebSocket을 통해 자체 프로토콜을 말하므로 컬은 방에 가입 할 수 없습니다. <code>scripts/</code>의 작은 클라이언트는 할 수 있습니다. 액세스 토큰과 연결하여 방에 가입하고 서버가 보내는 것을 인쇄하고 메시지를 입력하는 각 라인을 보냅니다.</p>
<pre data-lang='typescript title="scripts/chat.ts"'><code>// A terminal client for trying the chat: TOKEN=&lt;access token&gt; node scripts/chat.ts &lt;room id&gt;
import { createInterface } from 'node:readline';
import { io } from 'socket.io-client';

const roomId = process.argv[2];
const socket = io(process.env.CHAT_URL ?? 'http://localhost:3000', {
  // The access token, which JwtBearerProvider reads from the handshake.
  auth: { token: process.env.TOKEN },
  // Straight to a WebSocket, without long-polling first.
  transports: ['websocket'],
});

const print = (event: string) =&gt; (data: unknown) =&gt; console.log(event, JSON.stringify(data));

socket.on('connect', () =&gt; {
  // Rooms are opened per connection: open it again after every reconnect.
  socket.emit('join', { roomId }, print('joined'));
});
socket.on('message', print('message'));
socket.on('presence', print('presence'));
socket.on('typing', print('typing'));
socket.on('exception', print('exception'));
socket.on('disconnect', print('disconnect'));

// Each line is a message.
for await (const body of createInterface({ input: process.stdin })) {
  socket.emit('typing', { roomId });
  try {
    print('sent')(await socket.timeout(5000).emitWithAck('message', { roomId, body }));
  } catch {
    // Refused: the "exception" event says why.
  }
}
socket.close();</code></pre>
<p>Node.js 22.18 이후 이처럼 TypeScript 파일을 직접 실행합니다. 애플리케이션을 시작하십시오.</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Ada와 Bob, 그리고 Eve를 등록하여 방에 넣지 않습니다. Ada는 방을 만들고 밥 (토큰, 아이 및 타임 스탬프를 여기에 단축하고 아래)를 추가합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"hpJMLcGsMXSATrZ2...","expiresIn":900}
$ ADA=eyJhbGciOiJIUzI1NiIs...
$ BOB=eyJhbGciOiJIUzI1NiIs...
$ EVE=eyJhbGciOiJIUzI1NiIs...
$ curl localhost:3000/rooms -H "Authorization: Bearer $ADA" --json '{"name":"general"}'
{"id":"5122632a-7885-4d6a-a7b8-8f03f54a4a98","name":"general","createdAt":"2026-11-19T22:08:55.613Z"}
$ ROOM=5122632a-7885-4d6a-a7b8-8f03f54a4a98
$ curl -i localhost:3000/rooms/$ROOM/members -H "Authorization: Bearer $ADA" --json '{"email":"bob@example.com"}'
HTTP/1.1 204 No Content
$ curl localhost:3000/rooms -H "Authorization: Bearer $BOB"
[{"id":"5122632a-7885-4d6a-a7b8-8f03f54a4a98","name":"general","createdAt":"2026-11-19T22:08:55.613Z"}]</code></pre>
<p>두 번째 터미널에서 Bob은 방을 엽니다. 처음에는 Ada가 너무 열리고 Bob이 답변하지 않은 메시지 (이벤트 이름이없는 라인은 각각 유형이 무엇인지)를 입력했습니다.</p>
<p>밥의 맨끝:</p>
<pre data-lang="bash"><code>$ TOKEN=$BOB node scripts/chat.ts $ROOM
joined {"roomId":"5122632a-...","online":["7154be3b-..."]}
presence {"roomId":"5122632a-...","userId":"092e1b0b-...","online":true}
typing {"roomId":"5122632a-...","userId":"092e1b0b-..."}
message {"id":1,"roomId":"5122632a-...","authorId":"092e1b0b-...","body":"Hi Bob","createdAt":"2026-11-19T22:08:58.259Z"}
Hi Ada
sent {"id":2,"roomId":"5122632a-...","authorId":"7154be3b-...","body":"Hi Ada","createdAt":"2026-11-19T22:08:59.252Z"}</code></pre>
<p>Ada의 맨끝:</p>
<pre data-lang="bash"><code>$ TOKEN=$ADA node scripts/chat.ts $ROOM
joined {"roomId":"5122632a-...","online":["7154be3b-...","092e1b0b-..."]}
Hi Bob
sent {"id":1,"roomId":"5122632a-...","authorId":"092e1b0b-...","body":"Hi Bob","createdAt":"2026-11-19T22:08:58.259Z"}
typing {"roomId":"5122632a-...","userId":"7154be3b-..."}
message {"id":2,"roomId":"5122632a-...","authorId":"7154be3b-...","body":"Hi Ada","createdAt":"2026-11-19T22:08:59.252Z"}</code></pre>
<p>각 메시지는 같은 객체로 다른 측면에 도달하면 sender는 acknowledgment, id 포함.</p>
<p>이브는 회원이 아닙니다. 그녀는 토큰이 유효하기 때문에 연결 할 수 있지만, 룸이나 게시물을 열 수 없습니다.</p>
<pre data-lang="bash"><code>$ TOKEN=$EVE node scripts/chat.ts $ROOM
exception {"status":"error","message":"Room not found","error":"Not Found","statusCode":404,"cause":{"pattern":"join","data":{"roomId":"5122632a-..."}}}
Let me in
exception {"status":"error","message":"Room not found","error":"Not Found","statusCode":404,"cause":{"pattern":"message","data":{"roomId":"5122632a-...","body":"Let me in"}}}</code></pre>
<p>역사, 페이지 당 하나의 메시지, 최신 첫째. <code>nextBefore</code>는 다음 페이지의 <code>before</code>, 마지막에 <code>null</code>입니다:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/rooms/$ROOM/messages?limit=1" -H "Authorization: Bearer $ADA"
{"messages":[{"id":2,"roomId":"5122632a-...","authorId":"7154be3b-...","body":"Hi Ada","createdAt":"2026-11-19T22:08:59.252Z"}],"nextBefore":2}
$ curl "localhost:3000/rooms/$ROOM/messages?limit=1&amp;before=2" -H "Authorization: Bearer $ADA"
{"messages":[{"id":1,"roomId":"5122632a-...","authorId":"092e1b0b-...","body":"Hi Bob","createdAt":"2026-11-19T22:08:58.259Z"}],"nextBefore":null}
$ curl "localhost:3000/rooms/$ROOM/messages?limit=1" -H "Authorization: Bearer $EVE"
{"message":"Room not found","error":"Not Found","statusCode":404}</code></pre>
<p>밥은 여전히 실행중인 REST에 방을 나타냅니다. Ada의 클라이언트는 그 이동을보고 밥의 다음 메시지는 메시지가 동일한 <code>INSERT ... SELECT</code>에 의해 거부됩니다.</p>
<pre data-lang="bash"><code>$ curl -i -X DELETE localhost:3000/rooms/$ROOM/members/me -H "Authorization: Bearer $BOB"
HTTP/1.1 204 No Content</code></pre>
<p>Ada의 맨끝에서:</p>
<pre data-lang="bash"><code>presence {"roomId":"5122632a-...","userId":"7154be3b-...","online":false}</code></pre>
<p>밥에서:</p>
<pre data-lang="bash"><code>Still here?
exception {"status":"error","message":"Room not found","error":"Not Found","statusCode":404,"cause":{"pattern":"message","data":{"roomId":"5122632a-...","body":"Still here?"}}}</code></pre>
<p>실제 클라이언트는 또한 연결의 끝을 취급합니다: 접근 토큰이 만료될 때, 서버는 소켓을 차단하고, 클라이언트는 REST에 토큰을 새로 고침하고 다시 연결합니다. 기능으로 <code>auth</code>을 사용하면 Socket.IO는 모든 연결 시도 전에 토큰을 요청합니다.</p>
<pre data-lang="typescript"><code>const socket = io('https://chat.example.com', {
  // Called before every connection attempt, so a reconnect sends the current token.
  auth: (send) =&gt; send({ token: accessToken }),
  transports: ['websocket'],
});

socket.on('disconnect', async (reason) =&gt; {
  // The server ends the connection when its access token expires.
  if (reason === 'io server disconnect') {
    await refreshTokens(); // POST /auth/token/refresh, which sets accessToken
    socket.connect();
  }
});</code></pre>
<p><code>connect</code> 핸들러는 다시 연결 후 실행되며, 방을 다시 엽니다. 연결 당 회의실은 연결 당 연결되지 않습니다. 메시지는 그들의 아이보다 다른 순서에 도착 할 수 있습니다, 그래서 클라이언트는 id에 의해 분류, 그리고 이미 거기에 한 번 방울, 역사와 함께 태워 메시지와 같은 그 다음 라이브를 받았다.</p>
<h2 id="test-it">테스트</h2>
<p>테스트는 <code>app.listen(0)</code>을 가진 무료 포트에 실제 애플리케이션을 시작하고 브라우저로 <code>socket.io-client</code>와 연결됩니다. 데이터베이스는 JWT 튜토리얼 테스트에서 PGlite입니다. 채팅 보증은 단일 문서에서 제공되므로 동시 거래가 어떻게 끊어지므로 단일 연결 테스트가 충실합니다.</p>
<pre data-lang='typescript title="test/chat.e2e-spec"'><code>import { createHmac } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { io, type Socket } from 'socket.io-client';
import { AppModule, ObserveInstrument } from '../src/app.module.js';

describe('Chat (e2e)', () =&gt; {
  const pglite = new PGlite(); // PostgreSQL in-process: no server to start
  let app: NestNodeApplication;
  let url: string;
  const sockets: Socket[] = [];

  beforeAll(async () =&gt; {
    const db = drizzle({ client: pglite });
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    // Instrumented as in main.ts, so NestJS Observe sees the gateway's handlers.
    const moduleRef = await Test.createTestingModule(
      { imports: [AppModule] },
      { instrument: ObserveInstrument },
    )
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // A real server on a free port: the sockets connect to it like any client.
    await app.listen(0);
    url = await app.getUrl();
  });

  afterEach(() =&gt; {
    for (const socket of sockets.splice(0)) {
      socket.disconnect();
    }
  });

  afterAll(async () =&gt; {
    await app.close();
    await pglite.close();
  });

  let clients = 0;

  /** Signs a user up, and returns their id, the headers of their requests, and their access token. */
  async function signUp(name: string) {
    const signedUp = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email: \`\${name}@example.com\`, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user signs up from their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    const { accessToken } = signedUp.json&lt;{ accessToken: string }&gt;();
    const headers = { authorization: \`Bearer \${accessToken}\` };
    const { id } = (await app.inject({ method: 'GET', url: '/me', headers })).json&lt;{ id: string }&gt;();
    return { id, headers, accessToken };
  }

  /** A room with its creator and the other users as members. */
  async function createRoom(creator: Awaited&lt;ReturnType&lt;typeof signUp&gt;&gt;, ...members: string[]) {
    const res = await app.inject({
      method: 'POST',
      url: '/rooms',
      headers: creator.headers,
      payload: { name: 'general' },
    });
    const { id } = res.json&lt;{ id: string }&gt;();
    for (const name of members) {
      const added = await app.inject({
        method: 'POST',
        url: \`/rooms/\${id}/members\`,
        headers: creator.headers,
        payload: { email: \`\${name}@example.com\` },
      });
      expect(added.statusCode).toBe(204);
    }
    return id;
  }

  /** An access token like the API's own, that expires within two seconds. */
  function shortLivedToken(sub: string) {
    const now = Math.floor(Date.now() / 1000);
    const encode = (part: object) =&gt; Buffer.from(JSON.stringify(part)).toString('base64url');
    const claims = { sub, iss: 'chat-api', aud: 'chat-api', iat: now, exp: now + 2 };
    const unsigned = \`\${encode({ alg: 'HS256', typ: 'JWT' })}.\${encode(claims)}\`;
    return \`\${unsigned}.\${createHmac('sha256', process.env.JWT_SECRET!).update(unsigned).digest('base64url')}\`;
  }

  /** A socket.io client, as a browser would open it, with the access token in the handshake. */
  function open(token: string): Socket {
    const socket = io(url, { auth: { token }, transports: ['websocket'] });
    sockets.push(socket);
    return socket;
  }

  function connect(token: string): Promise&lt;Socket&gt; {
    const socket = open(token);
    return new Promise((resolve) =&gt; socket.on('connect', () =&gt; resolve(socket)));
  }

  /** The next \`event\` the socket receives. */
  function next&lt;T = any&gt;(socket: Socket, event: string): Promise&lt;T&gt; {
    return new Promise((resolve) =&gt; socket.once(event, resolve));
  }

  /** Sends a message and waits for the server's acknowledgment. */
  function send(socket: Socket, event: string, data: unknown) {
    return socket.timeout(2000).emitWithAck(event, data);
  }

  it('disconnects a client without a valid access token', async () =&gt; {
    const socket = open('not-a-token');
    expect(await next(socket, 'disconnect')).toBe('io server disconnect');
  });

  it('stores a message, then delivers it to the room', async () =&gt; {
    const ada = await signUp('ada');
    const bob = await signUp('bob');
    const roomId = await createRoom(ada, 'bob');
    const adaSocket = await connect(ada.accessToken);
    const bobSocket = await connect(bob.accessToken);
    await send(adaSocket, 'join', { roomId });
    const joined = await send(bobSocket, 'join', { roomId });
    expect(joined.online.sort()).toEqual([ada.id, bob.id].sort());

    const received = next(bobSocket, 'message');
    const ack = await send(adaSocket, 'message', { roomId, body: 'Hi Bob' });

    expect(await received).toEqual(ack);
    expect(ack).toMatchObject({ roomId, authorId: ada.id, body: 'Hi Bob' });
    const history = await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\`, headers: bob.headers });
    expect(history.json().messages).toEqual([ack]);
  });

  it("refuses a non-member's message, and stores nothing", async () =&gt; {
    const carol = await signUp('carol');
    const eve = await signUp('eve');
    const roomId = await createRoom(carol);
    const eveSocket = await connect(eve.accessToken);

    const refused = next(eveSocket, 'exception');
    eveSocket.emit('message', { roomId, body: 'Let me in' });

    expect(await refused).toEqual({
      status: 'error',
      statusCode: 404,
      message: 'Room not found',
      error: 'Not Found',
      cause: { pattern: 'message', data: { roomId, body: 'Let me in' } },
    });
    const history = await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\`, headers: carol.headers });
    expect(history.json().messages).toEqual([]);
    expect(
      (await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\`, headers: eve.headers })).statusCode,
    ).toBe(404);
  });

  it('checks the membership on every message, not only on join', async () =&gt; {
    const dan = await signUp('dan');
    const fay = await signUp('fay');
    const roomId = await createRoom(dan, 'fay');
    const danSocket = await connect(dan.accessToken);
    const faySocket = await connect(fay.accessToken);
    await send(danSocket, 'join', { roomId });
    const cameOnline = next(danSocket, 'presence');
    await send(faySocket, 'join', { roomId });
    expect(await cameOnline).toEqual({ roomId, userId: fay.id, online: true });

    const wentOffline = next(danSocket, 'presence');
    const left = await app.inject({ method: 'DELETE', url: \`/rooms/\${roomId}/members/me\`, headers: fay.headers });
    expect(left.statusCode).toBe(204);
    expect(await wentOffline).toEqual({ roomId, userId: fay.id, online: false });

    // Fay's socket is still connected, and still names the room.
    const refused = next(faySocket, 'exception');
    faySocket.emit('message', { roomId, body: 'Still here?' });
    expect(await refused).toMatchObject({ statusCode: 404 });

    // And it no longer receives the room's messages.
    const delivered: unknown[] = [];
    faySocket.on('message', (message) =&gt; delivered.push(message));
    await send(danSocket, 'message', { roomId, body: 'Bye Fay' });
    await send(faySocket, 'leave', { roomId }); // a round trip on Fay's connection
    expect(delivered).toEqual([]);
  });

  it('disconnects a client when its access token expires', async () =&gt; {
    const kim = await signUp('kim');
    const socket = open(shortLivedToken(kim.id));

    await next(socket, 'connect');
    expect(await next(socket, 'disconnect')).toBe('io server disconnect');
  });

  it('validates messages with the Zod schema', async () =&gt; {
    const gus = await signUp('gus');
    const roomId = await createRoom(gus);
    const socket = await connect(gus.accessToken);

    const refused = next(socket, 'exception');
    socket.emit('message', { roomId, body: '   ' });

    expect(await refused).toMatchObject({
      statusCode: 400,
      message: ['body: Too small: expected string to have &gt;=1 characters'],
    });
  });

  it('pages through the history, newest first', async () =&gt; {
    const hal = await signUp('hal');
    const roomId = await createRoom(hal);
    const socket = await connect(hal.accessToken);
    const sent: number[] = [];
    for (const body of ['one', 'two', 'three', 'four', 'five']) {
      sent.push((await send(socket, 'message', { roomId, body })).id);
    }

    const ids: number[] = [];
    let before: number | null | undefined;
    do {
      const query = before ? \`?limit=2&amp;before=\${before}\` : '?limit=2';
      const page = await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\${query}\`, headers: hal.headers });
      const { messages, nextBefore } = page.json&lt;{ messages: { id: number }[]; nextBefore: number | null }&gt;();
      ids.push(...messages.map((message) =&gt; message.id));
      before = nextBefore;
    } while (before);

    expect(ids).toEqual(sent.reverse());
  });

  it('limits how fast each user sends messages', async () =&gt; {
    const ivy = await signUp('ivy');
    const jon = await signUp('jon');
    const roomId = await createRoom(ivy, 'jon');
    const ivySocket = await connect(ivy.accessToken);
    const jonSocket = await connect(jon.accessToken);

    const refused = next(ivySocket, 'exception');
    for (let i = 1; i &lt;= 11; i++) {
      ivySocket.emit('message', { roomId, body: \`Message \${i}\` });
    }

    expect(await refused).toMatchObject({ statusCode: 429 });
    // Another user's messages are counted separately.
    expect(await send(jonSocket, 'message', { roomId, body: 'Hello' })).toMatchObject({ body: 'Hello' });
  });
});</code></pre>
<ul>
<li><code>createTestingModule()</code>는 <code>instrument</code> 옵션 (<code>@nestjs/testing</code> 12.6.3 이상)을 <code>NestFactory.create()</code>로 <code>main.ts</code>로 사용합니다. 이 없이, Gateway의 핸들러는 un<code>instrument</code>ed를 실행하고 NestJS Observe는 각 이벤트에 대한 오류를 추적할 수 없습니다.</li>
<li><code>open()</code>은 연결하기 전에 소켓을 반환하므로 처음 테스트는 시작에서 <code>disconnect</code>를 들어갑니다. 소켓은 <code>connect</code> 실행에서 <code>await</code>가 실행된 후 코드 앞에 <code>disconnect</code>를 가져올 수 있습니다.</li>
<li><code>send()</code>은 acknowledgment에 타임 아웃을 설정합니다. 거부 된 메시지는 1을받지 않고, 타임 아웃없이, 한 번의 실패 대신 한 테스트가 중단됩니다.</li>
<li><code>shortLivedToken()</code>는 토큰을 API의 <code>accessToken</code> 옵션이 (HS256, <code>chat-api</code> 발행자 및 청중, 테스트 <code>JWT_SECRET</code>)를 의미하며, 이는 Handhake의 2 초 이내에 만료됩니다.</li>
</ul>
<p>JWT 튜토리얼의 새로 고침 토큰 저장소 테스트와 함께 실행, 자신의 데이터베이스에 대한:</p>
<pre data-lang="bash"><code>$ docker exec chat-db psql -U postgres -c "CREATE DATABASE chat_test"
$ TEST_DATABASE_URL=postgres://postgres:chat@localhost:5432/chat_test npm run test:e2e

 Test Files  2 passed (2)
      Tests  13 passed (13)</code></pre>
<p><code>INSERT ... SELECT</code> 대신 일반 <code>insert(messages).values()</code>과 함께 메시지를 저장하고, 두 가지 테스트가 실패합니다. 비회원의 메시지가 저장되고 방송되므로 사용자가 왼쪽으로 메시지를 보냅니다. throttler의 추적기를 제거하고, 속도 제한 테스트는 실패합니다 : Jon의 첫 번째 메시지는 거부되므로 Ivy가 카운터를 사용했기 때문입니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 채팅을 위해 특정: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><strong>필요한 몇 가지 인스턴스를 계획하십시오.</strong> Redis 어댑터, 공유된 존재 및 공유된 throttler 스토리지, 에서 실행 하나 이상의 인스턴스, 하기 쉬운 추가 하기 전에 두 번째 인스턴스 보다 후. <a href="#/tutorials/realtime-chat#run-more-than-one-instance">↗ Run more than one instance</a></li>
<li><strong>배포에 대한 모든 클라이언트를 다시 연결 할 수 있습니다.</strong> Shutdown Hooks는 위에, 그래서 배포의 <code>SIGTERM</code>는 애플리케이션과 개방 연결을 닫습니다. 클라이언트는 <code>transport close</code>, <code>io server disconnect</code>, 그리고 Socket.IO가 자체에 연결하지 않고 여전히 실행중인 인스턴스에 해당합니다. Handhakes의 파열을 위한 인스턴스를 크기로 합니다.</li>
<li><strong>금지되거나 삭제된 사용자의 연결을 직접 종료합니다.</strong> 가드가 다음 메시지를 거부하지만, 개방형 소켓은 액세스 토큰이 만료 될 때까지 객실 수령을 유지하고, 15 분 후에. 사용자의 채널에 소켓을 분리, <code>removeFromRoom()</code> 방에서 그들을 비난.</li>
<li><strong>어떤 클라이언트가 보낼 수 있는지 경계.</strong> Zod 스키마는 4,000자에 메시지를 캡, 스로틀러는 속도를 캡. <code>IoAdapter</code>은 또한 한 클라이언트의 많은 메시지가 한 번에 처리되는 방법을 <a href="#/websockets/adapter#limits">제한</a>합니다 (제한 내용은 참조).</li>
<li><strong>웹 앱의 긴 오염을 사용하는 경우의 기원을 허용하십시오.</strong> WebSocket 연결은 CORS에 적용되지 않지만, Socket.IO의 긴 오염 요청은 다음과 같습니다. 웹 앱의 원래 <code>@WebSocketGateway()</code>로 전달하지 않는 경우 웹 앱의 옵션이 전달됩니다. ['websocket'].</li>
<li><strong>그 인덱스에 대한 역사 쿼리를 유지.</strong> <code>messages_room_id_id_idx</code>은 모든 페이지를 제공합니다. 저자 또는 검색과 같은 다른 모든 필터의 역사, 자신의 인덱스를 필요로, 또는 검색 엔진.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 <code>@SubscribeMessage()</code>에 의해 처리된 각 메시지가 <code>ws</code> 프로토콜을 요청하여 게이트웨이 클래스와 패턴의 작동 ID와 <code>ChatGateway:message</code>과 같은 패턴을 보여줍니다. 연결 및 단선은보고되지 않습니다 (WebSocket Gateway 참조). <a href="#/observability/sdk#websocket-gateways">↗ WebSocket gateways</a></li>
</ul>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>이<a href="#/application/mail">메일</a>이나 푸시로 연결되지 않은 회원에게는, 요청 밖에서: Mail and <a href="#/application/queues">Queues</a>.</li>
<li>객실 소유자 및 모더레이터를 제공, 숙박 당 체크 아웃 권한: 권한. <a href="#/security/authorization">↗ 인가</a></li>
<li>인스턴스 간의 방송 공유: <a href="#/websockets/adapter#extend-socketio">어댑터</a>.</li>
<li>역사 페이지를 느리게 보고, 생산에 대한 메시지를 거부: <a href="#/observability/overview">Observability</a>.</li>
<li>동일한 기반에 전자 상거래 백엔드를 구축하십시오. 전자 상거래 백엔드는. <a href="#/tutorials/ecommerce-backend">↗ Build an e-commerce backend</a></li>
</ul>
`,
  en: `<p>Build a real-time chat backend in Node.js with NestJS and Socket.IO: authenticated WebSockets, rooms, message history in PostgreSQL, and presence.</p>
<p>The chat has rooms with members, messages that arrive live over WebSockets and are stored in PostgreSQL, a history that clients page through over REST, and presence and typing indicators. A chat backend looks simple until you ask what happens at the edges: a user who leaves a room with a tab still open, a message broadcast and then lost on a restart, a token that expires in the middle of a connection, a client that sends a thousand messages a second. This tutorial spends its time on those.</p>
<p>By the end, the API will:</p>
<ul>
<li>Accept <a href="https://socket.io/">Socket.IO</a> connections signed in with the same access tokens as the REST routes, and close each connection when its token expires.</li>
<li>Store every message in PostgreSQL before broadcasting it, and check that the sender is a member of the room in the same statement that stores it, on every message.</li>
<li>Validate every message a client sends with a Zod schema, and answer refusals with a status code the client can act on.</li>
<li>Serve a room's history over REST, a page at a time, with keyset pagination.</li>
<li>Show who has a room open, and who is typing.</li>
<li>Limit how fast each user sends messages.</li>
<li>Prove all of it in end-to-end tests with real Socket.IO clients, against a listening server.</li>
</ul>
<p>It starts from the API of <a href="#/tutorials/rest-api-jwt-authentication">Build a REST API with JWT authentication</a>, which signs users in with access and refresh tokens, validates requests with Zod, and keeps its data in PostgreSQL through Drizzle. This tutorial doesn't explain those parts again.</p>
<p>These are the endpoints and WebSocket events, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint or event</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code>, <code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/realtime-chat#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>POST /rooms</code>, <code>GET /rooms</code>, <code>POST /rooms/:id/members</code>, <code>DELETE /rooms/:id/members/me</code>, <code>GET /rooms/:id/messages</code></td>
<td><a href="#/tutorials/realtime-chat#expose-rooms-and-history-over-rest">Expose rooms and history over REST</a></td>
</tr>
<tr>
<td><code>join</code>, <code>leave</code>, <code>message</code> and <code>typing</code> events, sent by clients; <code>message</code>, <code>presence</code>, <code>typing</code> and <code>exception</code> events, sent by the server</td>
<td><a href="#/tutorials/realtime-chat#add-the-websocket-gateway">Add the WebSocket gateway</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-realtime-chat">nestjs/example-realtime-chat</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <a href="#/websockets/gateways"><code>@nestjs/websockets</code></a> with its Socket.IO platform, and <code>socket.io-client</code> for the tests:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new chat-api --minimal
$ cd chat-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/throttler @nestjs/swagger @nestjs/terminus @nestjs/websockets @nestjs/platform-socket.io socket.io
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite @electric-sql/pglite socket.io-client</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/config.ts</code>, <code>src/main.ts</code>, <code>drizzle.config.ts</code> and <code>vitest.config.e2e.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code> and <code>src/health/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out <code>src/notes/</code> and the JWT tutorial's <code>drizzle/</code> folder: this application's first migration comes from its own schema, in the next section. Rename the notes to the chat where they're named: the <code>realm</code> in <code>JwtAuth</code> (<code>'chat'</code>) and the title of the OpenAPI document in <code>main.ts</code>. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Finally, add the database's URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial, with a database of the chat's own:</p>
<pre data-lang="bash"><code>$ docker run -d --name chat-db -e POSTGRES_PASSWORD=chat -e POSTGRES_DB=chat -p 5432:5432 postgres:17</code></pre>
<p>Its URL goes in <code>.env</code>, next to the signing secret:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:chat@localhost:5432/chat
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<h2 id="design-the-schema">Design the schema</h2>
<p>The whole schema, in one file. The users and refresh tokens are the JWT tutorial's:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { bigint, boolean, index, jsonb, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const rooms = pgTable('rooms', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const roomMembers = pgTable(
  'room_members',
  {
    roomId: uuid('room_id')
      .notNull()
      .references(() =&gt; rooms.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    joinedAt: at('joined_at').notNull().defaultNow(),
  },
  (table) =&gt; [
    // Leads with the room: "is this user a member of this room?" is one index lookup.
    primaryKey({ columns: [table.roomId, table.userId] }),
    // For "the rooms of this user".
    index('room_members_user_id_idx').on(table.userId),
  ],
);

export const messages = pgTable(
  'messages',
  {
    // From a sequence, not a UUID: ids grow with time, so "before id X" is a page of history.
    id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
    roomId: uuid('room_id')
      .notNull()
      .references(() =&gt; rooms.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  // Serves the history query: one room's messages, newest first, from any id.
  (table) =&gt; [index('messages_room_id_id_idx').on(table.roomId, table.id)],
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

export type Room = typeof rooms.$inferSelect;
export type Message = typeof messages.$inferSelect;</code></pre>
<ul>
<li><strong>A room's members are a table, keyed by room and user.</strong> Every message checks it, so the check is one lookup on the primary key, which leads with the room. The second index serves "the rooms of this user".</li>
<li><strong>Message ids come from a sequence</strong>, not <code>gen_random_uuid()</code>. They grow as messages are stored, so "the messages before id 120" is a well-defined page, and sorting by id is sorting by the order the database stored them in. UUIDs don't sort that way.</li>
<li><strong><code>(room_id, id)</code> is indexed together.</strong> The history query reads one room's messages from a given id downwards, which is a scan of that index, however long the room's history grows.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=chat
$ npx drizzle-kit migrate</code></pre>
<h2 id="manage-rooms-and-members">Manage rooms and members</h2>
<p>The schemas for everything clients send, over REST and over the socket:</p>
<pre data-lang='typescript title="src/chat/chat.schemas"'><code>import { z } from 'zod';

// Over REST

export const createRoomSchema = z.object({
  name: z.string().trim().min(1).max(100),
});
export type CreateRoomDto = z.infer&lt;typeof createRoomSchema&gt;;

export const addMemberSchema = z.object({
  email: z.email(),
});
export type AddMemberDto = z.infer&lt;typeof addMemberSchema&gt;;

export const historyQuerySchema = z.object({
  // The oldest message id the client has; omit it for the newest page.
  before: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});
export type HistoryQuery = z.infer&lt;typeof historyQuerySchema&gt;;

// Over the socket

export const roomRefSchema = z.object({
  roomId: z.uuid(),
});
export type RoomRef = z.infer&lt;typeof roomRefSchema&gt;;

export const sendMessageSchema = z.object({
  roomId: z.uuid(),
  body: z.string().trim().min(1).max(4_000),
});
export type SendMessageDto = z.infer&lt;typeof sendMessageSchema&gt;;</code></pre>
<p>Any member of a room can add another user to it by email, and any member can leave. The service takes the signed-in user's id as its first argument, as the JWT tutorial's notes service does:</p>
<pre data-lang='typescript title="src/chat/rooms.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, asc, eq, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { roomMembers, rooms, users, type Room } from '../database/schema.js';

@Injectable()
export class RoomsService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** Creates a room with its creator as the first member. */
  create(userId: string, name: string): Promise&lt;Room&gt; {
    return this.db.transaction(async (tx) =&gt; {
      const [room] = await tx.insert(rooms).values({ name }).returning();
      await tx.insert(roomMembers).values({ roomId: room.id, userId });
      return room;
    });
  }

  findMine(userId: string): Promise&lt;Room[]&gt; {
    return this.db
      .select({ id: rooms.id, name: rooms.name, createdAt: rooms.createdAt })
      .from(rooms)
      .innerJoin(roomMembers, eq(roomMembers.roomId, rooms.id))
      .where(eq(roomMembers.userId, userId))
      .orderBy(asc(rooms.name), asc(rooms.id));
  }

  /** A member adds another user, by email. Adding a member twice changes nothing. */
  async addMember(userId: string, roomId: string, email: string): Promise&lt;void&gt; {
    // One statement: the caller must be a member, and the user must exist.
    const added = await this.db
      .insert(roomMembers)
      .select((qb) =&gt;
        qb
          .select({ roomId: roomMembers.roomId, userId: users.id })
          .from(roomMembers)
          .innerJoin(users, eq(users.email, normalize(email)))
          .where(this.membership(userId, roomId)),
      )
      .onConflictDoNothing()
      .returning({ userId: roomMembers.userId });
    if (added.length === 0) {
      // Not added: find out why, for the status code.
      await this.assertMember(userId, roomId);
      const [user] = await this.db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, normalize(email)));
      if (!user) {
        throw new NotFoundException('User not found');
      }
      // Otherwise, they were a member already.
    }
  }

  async leave(userId: string, roomId: string): Promise&lt;void&gt; {
    const left = await this.db
      .delete(roomMembers)
      .where(this.membership(userId, roomId))
      .returning({ userId: roomMembers.userId });
    if (left.length === 0) {
      notFound();
    }
  }

  /** 404 unless the user is a member: other people's rooms are as missing as rooms that don't exist. */
  async assertMember(userId: string, roomId: string): Promise&lt;void&gt; {
    const [member] = await this.db
      .select({ one: sql\`1\` })
      .from(roomMembers)
      .where(this.membership(userId, roomId));
    if (!member) {
      notFound();
    }
  }

  private membership(userId: string, roomId: string) {
    return and(eq(roomMembers.roomId, roomId), eq(roomMembers.userId, userId));
  }
}

function notFound(): never {
  throw new NotFoundException('Room not found');
}

const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();</code></pre>
<ul>
<li><strong>Adding a member is one <code>INSERT ... SELECT</code>.</strong> The rows it inserts come from the caller's own membership, joined with the user the email names. When the caller isn't a member, or there's no such user, the <code>SELECT</code> finds nothing and nothing is inserted, so there's no moment between a check and the write when the answer could change. <code>ON CONFLICT DO NOTHING</code> makes adding someone twice a no-op rather than a 500.</li>
<li><strong>Only a failed insert pays for a second look.</strong> When nothing was inserted, <code>addMember()</code> queries again to choose the status code: 404 for a room the caller isn't in, 404 for an unknown email, and 204 when the user was a member already.</li>
<li><strong>Someone else's room is a 404</strong>, the same answer as a room that doesn't exist, so room ids don't leak.</li>
<li><strong>Leaving is a <code>DELETE</code> with the membership in its <code>WHERE</code> clause</strong>, and its result says whether there was a membership to end.</li>
</ul>
<h2 id="store-and-page-through-messages">Store and page through messages</h2>
<p>Messages go through their own service. Posting checks the membership, and storing it is the same statement:</p>
<pre data-lang='typescript title="src/chat/messages.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, desc, eq, lt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { messages, roomMembers, type Message } from '../database/schema.js';
import type { HistoryQuery } from './chat.schemas.js';
import { RoomsService } from './rooms.service.js';

export interface MessagePage {
  /** Newest first. */
  messages: Message[];
  /** Pass as \`before\` for the next, older page; \`null\` on the oldest page. */
  nextBefore: number | null;
}

@Injectable()
export class MessagesService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly roomsService: RoomsService,
  ) {}

  /** Stores a message, if its author is a member of the room. */
  async post(authorId: string, roomId: string, body: string): Promise&lt;Message&gt; {
    // The membership row is the source of the insert: a non-member's message,
    // or one sent the moment its author left, inserts nothing.
    const [message] = await this.db
      .insert(messages)
      .select((qb) =&gt;
        qb
          .select({ roomId: roomMembers.roomId, authorId: roomMembers.userId, body: sql&lt;string&gt;\`\${body}\`.as('body') })
          .from(roomMembers)
          .where(and(eq(roomMembers.roomId, roomId), eq(roomMembers.userId, authorId))),
      )
      .returning();
    if (!message) {
      throw new NotFoundException('Room not found');
    }
    return message;
  }

  /** A page of a room's history, older than \`before\`. */
  async history(userId: string, roomId: string, { before, limit }: HistoryQuery): Promise&lt;MessagePage&gt; {
    await this.roomsService.assertMember(userId, roomId);
    const rows = await this.db
      .select()
      .from(messages)
      .where(and(eq(messages.roomId, roomId), before ? lt(messages.id, before) : undefined))
      .orderBy(desc(messages.id))
      // One more than asked for: whether it comes back says if there's an older page.
      .limit(limit + 1);
    const page = rows.slice(0, limit);
    return { messages: page, nextBefore: rows.length &gt; limit ? page[page.length - 1].id : null };
  }
}</code></pre>
<ul>
<li><strong>The membership row is the source of the insert.</strong> <code>INSERT INTO messages ... SELECT ... FROM room_members WHERE room_id = $1 AND user_id = $2</code> inserts one row for a member and none for anyone else. A user who leaves the room while their message is on its way either posts before the <code>DELETE</code> commits or inserts nothing: there's no check that passed a moment ago and is stale now.</li>
<li><strong>The history is a keyset page.</strong> <code>WHERE room_id = $1 AND id &lt; $before ORDER BY id DESC LIMIT n</code> starts from the oldest message the client has, and walks the <code>(room_id, id)</code> index from there. An <code>OFFSET</code> would read and throw away every newer message first, and shift by one each time someone posts while a user scrolls back.</li>
<li><strong>It asks for one row more than the page.</strong> Whether that row comes back says if there's an older page, so <code>nextBefore</code> is <code>null</code> on the last page instead of pointing at an empty one.</li>
<li><strong>Reading the history checks the membership first</strong>, as a separate query. It's a read: nothing is written between the check and the query that could be undone.</li>
</ul>
<h2 id="add-the-websocket-gateway">Add the WebSocket gateway</h2>
<p>A <a href="#/websockets/gateways">gateway</a> handles the messages clients send over the socket. This tutorial uses Socket.IO, through <code>@nestjs/platform-socket.io</code>, rather than the <code>ws</code> library:</p>
<ul>
<li><strong>The access token goes in the handshake.</strong> Browsers can't set an <code>Authorization</code> header on a WebSocket connection. A Socket.IO client sends the token in the <code>auth</code> payload of its handshake instead, and <code>JwtBearerProvider</code> reads it from there, so the gateway signs users in with the same tokens and the same <code>JwtAuth</code> provider as the REST routes.</li>
<li><strong>Rooms are built in.</strong> Socket.IO keeps a set of sockets per room, and broadcasts to one, which is what a chat room needs.</li>
<li><strong>Acknowledgments are built in.</strong> A client that sends a message gets the server's answer to that message, here the stored message with its id.</li>
<li><strong>It scales out with an adapter</strong>, as <a href="#/tutorials/realtime-chat#run-more-than-one-instance">Run more than one instance</a> describes.</li>
</ul>
<p>With <code>@nestjs/platform-socket.io</code> installed, Nest serves Socket.IO on the HTTP server's port, under <code>/socket.io/</code>, with the Node adapter too. Nothing changes in <code>main.ts</code>.</p>
<p>Who has a room open is kept in memory, per socket, so that a user with two tabs open goes offline when they close the second one:</p>
<pre data-lang='typescript title="src/chat/presence.service"'><code>import { Injectable } from '@nestjs/common';

/** Who has each room open, on this instance: room id, then socket id, then user id. */
@Injectable()
export class PresenceService {
  private readonly rooms = new Map&lt;string, Map&lt;string, string&gt;&gt;();

  /** Whether this is the user's first socket in the room. */
  add(roomId: string, socketId: string, userId: string): boolean {
    const sockets = this.rooms.get(roomId) ?? new Map&lt;string, string&gt;();
    this.rooms.set(roomId, sockets);
    const first = !this.has(sockets, userId);
    sockets.set(socketId, userId);
    return first;
  }

  /** Removes one socket. Returns its user if that was their last socket in the room. */
  remove(roomId: string, socketId: string): string | undefined {
    const sockets = this.rooms.get(roomId);
    const userId = sockets?.get(socketId);
    if (!sockets || !userId) {
      return undefined;
    }
    sockets.delete(socketId);
    this.prune(roomId, sockets);
    return this.has(sockets, userId) ? undefined : userId;
  }

  /** Removes every socket of a user. Returns whether they had one. */
  removeUser(roomId: string, userId: string): boolean {
    const sockets = this.rooms.get(roomId);
    if (!sockets || !this.has(sockets, userId)) {
      return false;
    }
    for (const [socketId, user] of sockets) {
      if (user === userId) {
        sockets.delete(socketId);
      }
    }
    this.prune(roomId, sockets);
    return true;
  }

  online(roomId: string): string[] {
    return [...new Set(this.rooms.get(roomId)?.values())];
  }

  private has(sockets: Map&lt;string, string&gt;, userId: string): boolean {
    return [...sockets.values()].includes(userId);
  }

  private prune(roomId: string, sockets: Map&lt;string, string&gt;) {
    if (sockets.size === 0) {
      this.rooms.delete(roomId);
    }
  }
}</code></pre>
<p>The gateway:</p>
<pre data-lang='typescript title="src/chat/chat.gateway"'><code>import { UseFilters } from '@nestjs/common';
import { CurrentUser, WsAuthenticator, type JwtClaims } from '@nestjs/authentication';
import { Throttle, seconds } from '@nestjs/throttler';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  type OnGatewayConnection,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import type { User } from '../users/user.js';
import { ChatExceptionFilter } from './chat-exception.filter.js';
import { roomRefSchema, sendMessageSchema, type RoomRef, type SendMessageDto } from './chat.schemas.js';
import { MessagesService } from './messages.service.js';
import { PresenceService } from './presence.service.js';
import { RoomsService } from './rooms.service.js';

/** The socket.io room of a chat room: its open sockets, which receive its messages. */
const roomChannel = (roomId: string) =&gt; \`room:\${roomId}\`;
/** Every socket of one user, on every instance. */
const userChannel = (userId: string) =&gt; \`user:\${userId}\`;

@UseFilters(new ChatExceptionFilter())
@WebSocketGateway()
export class ChatGateway implements OnGatewayConnection {
  @WebSocketServer()
  private readonly server: Server;

  constructor(
    private readonly wsAuthenticator: WsAuthenticator,
    private readonly roomsService: RoomsService,
    private readonly messagesService: MessagesService,
    private readonly presence: PresenceService,
  ) {}

  async handleConnection(client: Socket) {
    // Registered first: socket.io empties \`client.rooms\` before "disconnect".
    client.on('disconnecting', () =&gt; this.closeRooms(client));
    // Closes the connection (and returns null) unless the handshake carries a valid access token.
    const auth = await this.wsAuthenticator.authenticateConnection(client);
    if (!auth) {
      return;
    }
    const { id } = auth.user as User;
    client.data.userId = id;
    await client.join(userChannel(id));
    // A connection lasts as long as its access token. The client then
    // reconnects with a fresh one, as it would send one with a request.
    const { exp } = auth.session as JwtClaims;
    if (exp) {
      const expiry = setTimeout(() =&gt; client.disconnect(true), exp * 1000 - Date.now());
      client.on('disconnect', () =&gt; clearTimeout(expiry));
    }
  }

  /** Opens a room: the socket receives its messages, typing and presence. */
  @SubscribeMessage('join')
  async join(
    @CurrentUser('id') userId: string,
    @ConnectedSocket() client: Socket,
    @MessageBody({ schema: roomRefSchema }) { roomId }: RoomRef,
  ) {
    await this.roomsService.assertMember(userId, roomId);
    await client.join(roomChannel(roomId));
    if (this.presence.add(roomId, client.id, userId)) {
      client.to(roomChannel(roomId)).emit('presence', { roomId, userId, online: true });
    }
    return { roomId, online: this.presence.online(roomId) };
  }

  /** Closes a room on this socket. The user stays a member. */
  @SubscribeMessage('leave')
  async leave(@ConnectedSocket() client: Socket, @MessageBody({ schema: roomRefSchema }) { roomId }: RoomRef) {
    await client.leave(roomChannel(roomId));
    this.wentAway(roomId, this.presence.remove(roomId, client.id));
    return { roomId };
  }

  @Throttle({ default: { limit: 10, ttl: seconds(10) } })
  @SubscribeMessage('message')
  async message(
    @CurrentUser('id') userId: string,
    @ConnectedSocket() client: Socket,
    @MessageBody({ schema: sendMessageSchema }) { roomId, body }: SendMessageDto,
  ) {
    // Stored first, then broadcast: nobody sees a message that a restart could lose.
    const message = await this.messagesService.post(userId, roomId, body);
    client.to(roomChannel(roomId)).emit('message', message);
    // The acknowledgment: the sender learns the message's id.
    return message;
  }

  @SubscribeMessage('typing')
  typing(
    @CurrentUser('id') userId: string,
    @ConnectedSocket() client: Socket,
    @MessageBody({ schema: roomRefSchema }) { roomId }: RoomRef,
  ) {
    // Only from a socket that opened the room, which checked the membership.
    if (client.rooms.has(roomChannel(roomId))) {
      client.to(roomChannel(roomId)).emit('typing', { roomId, userId });
    }
  }

  /** After a user leaves a room over REST: their open sockets stop receiving it. */
  removeFromRoom(roomId: string, userId: string) {
    this.server.in(userChannel(userId)).socketsLeave(roomChannel(roomId));
    if (this.presence.removeUser(roomId, userId)) {
      this.wentAway(roomId, userId);
    }
  }

  private closeRooms(client: Socket) {
    for (const channel of client.rooms) {
      if (channel.startsWith('room:')) {
        const roomId = channel.slice('room:'.length);
        this.wentAway(roomId, this.presence.remove(roomId, client.id));
      }
    }
  }

  private wentAway(roomId: string, userId: string | undefined) {
    if (userId) {
      this.server.to(roomChannel(roomId)).emit('presence', { roomId, userId, online: false });
    }
  }
}</code></pre>
<ul>
<li><strong>The handshake is authenticated with <code>WsAuthenticator</code>.</strong> Nest runs no guards on <code>handleConnection()</code>. <code>authenticateConnection()</code> runs the same credential providers as the guard, and disconnects a socket without a valid access token. See <a href="#/security/authentication#graphql-and-websockets">GraphQL and WebSockets</a>. The client sees its <code>connect</code> event, then a <code>disconnect</code> with the reason <code>io server disconnect</code>.</li>
<li><strong>Every message is authenticated again.</strong> The global authentication guard runs for each <code>@SubscribeMessage()</code> handler, as for each route, and <code>@CurrentUser('id')</code> reads the user of that message. Nest doesn't wait for <code>handleConnection()</code> before it handles a socket's messages, so the handshake isn't a gate on its own: the guard is.</li>
<li><strong>A connection lasts as long as its access token.</strong> The token was checked once, at the handshake, and a socket can stay open for days. A timer disconnects it when the token's <code>exp</code> passes, and the client reconnects with a fresh token, as <a href="#/tutorials/realtime-chat#try-it">Try it</a> shows. Without it, a socket whose token expired would get a 401 for every message it sends, and keep receiving the room's messages for as long as it stays open.</li>
<li><strong>The membership is checked on every message, not only on <code>join</code>.</strong> <code>join</code> checks it before the socket enters the room's channel, so only members receive a room's messages. But a client can send a <code>message</code> to any room id, whether it joined or not, so <code>post()</code> checks again, in the statement that stores the message.</li>
<li><strong>Messages are stored first, then broadcast.</strong> If the process dies between the two, the message is in the history, where every client finds it when it reconnects. The other order would show the room a message that a restart could lose.</li>
<li><strong>The sender gets the acknowledgment; everyone else gets the broadcast.</strong> <code>client.to(channel)</code> reaches every socket in the room except the sender's, including the sender's other tabs. Both carry the same message, with its id.</li>
<li><strong>Typing is relayed, not stored.</strong> A typing event is worth nothing a few seconds later, so it never reaches the database. It's relayed only from a socket that joined the room, which passed the membership check.</li>
<li><strong>Leaving over REST empties the user's sockets out of the room.</strong> Each socket joins a channel of its user at connection, so <code>removeFromRoom()</code> can reach all of a user's sockets, and with an adapter, on every instance.</li>
</ul>
<p>Nest's WebSocket exception filter sends a client the message of a <code>WsException</code> only. Anything else reaches the client as "Internal server error": the <code>NotFoundException</code> that the services throw for the REST routes, and the validation pipe's <code>BadRequestException</code>. A <code>WsException</code> that carries an object, such as the authentication guard's 401, is sent without the <code>cause</code> that says which message it answers. The gateway's filter gives every refusal the same shape (see <a href="#/websockets/exception-filters">Exception filters</a>):</p>
<pre data-lang='typescript title="src/chat/chat-exception.filter"'><code>import { type ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import { BaseWsExceptionFilter, WsException } from '@nestjs/websockets';

/**
 * Sends each refusal to the client as an "exception" event with its status code, its message,
 * and the event and payload it refuses, so the client can tell which message failed.
 */
@Catch(HttpException, WsException)
export class ChatExceptionFilter extends BaseWsExceptionFilter {
  catch(exception: HttpException | WsException, host: ArgumentsHost) {
    const ws = host.switchToWs();
    const cause = { pattern: ws.getPattern(), data: ws.getData() };
    super.catch(new WsException({ status: 'error', ...bodyOf(exception), cause }), host);
  }
}

function bodyOf(exception: HttpException | WsException): object {
  if (exception instanceof WsException) {
    const error = exception.getError();
    return typeof error === 'string' ? { message: error } : error;
  }
  // The services' exceptions, and the validation pipe's, which the client
  // would otherwise get as "Internal server error".
  const response = exception.getResponse();
  return typeof response === 'string' ? { statusCode: exception.getStatus(), message: response } : response;
}</code></pre>
<p>The global <code>StandardSchemaValidationPipe</code> from the JWT tutorial validates <code>@MessageBody()</code> against its <code>schema</code>, as it validates <code>@Body()</code>, so a malformed message never reaches a handler. A refused message gets no acknowledgment. The client receives an <code>exception</code> event instead, whose <code>cause</code> names the event and payload it refuses:</p>
<pre data-lang="json"><code>{
  "status": "error",
  "message": ["body: Too small: expected string to have &gt;=1 characters"],
  "error": "Bad Request",
  "statusCode": 400,
  "cause": { "pattern": "message", "data": { "roomId": "5122632a-7885-4d6a-a7b8-8f03f54a4a98", "body": "   " } }
}</code></pre>
<h2 id="expose-rooms-and-history-over-rest">Expose rooms and history over REST</h2>
<p>Creating rooms, adding members and reading the history are ordinary requests, and stay on REST: they need no open connection, and they keep the JWT tutorial's validation, rate limits and OpenAPI document.</p>
<pre data-lang='typescript title="src/chat/rooms.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { z } from 'zod';
import { ChatGateway } from './chat.gateway.js';
import {
  addMemberSchema,
  createRoomSchema,
  historyQuerySchema,
  type AddMemberDto,
  type CreateRoomDto,
  type HistoryQuery,
} from './chat.schemas.js';
import { MessagesService } from './messages.service.js';
import { RoomsService } from './rooms.service.js';

const roomId = { schema: z.uuid() };

@Controller('rooms')
export class RoomsController {
  constructor(
    private readonly roomsService: RoomsService,
    private readonly messagesService: MessagesService,
    private readonly chatGateway: ChatGateway,
  ) {}

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createRoomSchema }) { name }: CreateRoomDto) {
    return this.roomsService.create(userId, name);
  }

  @Get()
  findMine(@CurrentUser('id') userId: string) {
    return this.roomsService.findMine(userId);
  }

  @Post(':id/members')
  @HttpCode(204)
  addMember(
    @CurrentUser('id') userId: string,
    @Param('id', roomId) id: string,
    @Body({ schema: addMemberSchema }) { email }: AddMemberDto,
  ) {
    return this.roomsService.addMember(userId, id, email);
  }

  @Delete(':id/members/me')
  @HttpCode(204)
  async leave(@CurrentUser('id') userId: string, @Param('id', roomId) id: string) {
    await this.roomsService.leave(userId, id);
    this.chatGateway.removeFromRoom(id, userId);
  }

  @Get(':id/messages')
  history(
    @CurrentUser('id') userId: string,
    @Param('id', roomId) id: string,
    @Query({ schema: historyQuerySchema }) query: HistoryQuery,
  ) {
    return this.messagesService.history(userId, id, query);
  }
}</code></pre>
<p><code>POST /rooms/:id/members</code> and <code>DELETE /rooms/:id/members/me</code> answer <code>204 No Content</code>: the client already knows what changed. Leaving calls the gateway, so the user's open sockets stop receiving the room at once, not when they next reconnect.</p>
<pre data-lang='typescript title="src/chat/chat.module"'><code>import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway.js';
import { MessagesService } from './messages.service.js';
import { PresenceService } from './presence.service.js';
import { RoomsController } from './rooms.controller.js';
import { RoomsService } from './rooms.service.js';

@Module({
  controllers: [RoomsController],
  providers: [ChatGateway, RoomsService, MessagesService, PresenceService],
})
export class ChatModule {}</code></pre>
<h2 id="rate-limit-messages">Rate-limit messages</h2>
<p>The JWT tutorial's global <code>ThrottlerGuard</code> runs for gateway messages too, and so does its <code>default</code> throttler. Over a WebSocket, the "request" it counts by is the socket, which has no <code>ip</code>, so every client's messages would share one counter: one noisy user would block everyone. Give the <code>default</code> throttler a tracker that counts gateway messages per user. The rate-limiting chapter's <a href="#/security/rate-limiting#websockets">WebSockets</a> section does this with a subclass of the guard; the <code>getTracker</code> option, which receives the <code>ExecutionContext</code> too (see <a href="#/security/rate-limiting#configuration">Configuration</a>), does it without one:</p>
<pre data-lang='typescript title="src/chat/throttler-tracker.ts"'><code>import type { ExecutionContext } from '@nestjs/common';
import { normalizeIp } from '@nestjs/throttler';

/**
 * What the throttler counts by. Over WebSockets, \`req\` is the socket, which has no \`ip\`:
 * without this, every client's messages would share one counter.
 */
export function tracker(req: Record&lt;string, any&gt;, context: ExecutionContext): string {
  if (context.getType() === 'ws') {
    // The user that the handshake signed in, or the address until it has.
    return req.data.userId ?? normalizeIp(req.handshake.address);
  }
  return normalizeIp(req.ip);
}</code></pre>
<p><code>client.data.userId</code> is set in <code>handleConnection()</code>, once the handshake is authenticated. With this tracker, every gateway event counts against the <code>default</code> limit of 100 per minute, per user: <code>join</code>, <code>leave</code> and <code>typing</code> included. <code>message</code> has a tighter limit of its own, 10 every 10 seconds, from the <code>@Throttle()</code> on its handler. The 11th message gets an <code>exception</code> event with the status code 429, which the filter passes on with the throttler's message.</p>
<p>The root module, with the chat module and the tracker:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { ChatModule } from './chat/chat.module.js';
import { tracker } from './chat/throttler-tracker.js';
import { envSchema, type Env } from './config.js';
import { HealthModule } from './health/health.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'chat-api',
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
          issuer: 'chat-api',
          audience: 'chat-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    ThrottlerModule.forRoot([
      // Per IP address on every route, and per user on the chat gateway.
      { name: 'default', ttl: minutes(1), limit: 100, getTracker: tracker },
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
    ChatModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<h2 id="run-more-than-one-instance">Run more than one instance</h2>
<p>Everything above runs on one instance. On several behind a load balancer, three things are per process and stop being enough:</p>
<ul>
<li><strong>Broadcasts.</strong> <code>client.to(channel).emit()</code> reaches the sockets connected to this instance only. A <a href="#/websockets/adapter#extend-socketio">Redis adapter</a> shares broadcasts and <code>socketsLeave()</code> between the instances, so <code>removeFromRoom()</code> reaches a user's sockets wherever they are connected. As that chapter warns, Redis alone isn't enough: Socket.IO clients start with HTTP long-polling, whose requests must all reach the same instance. Either use sticky sessions at the load balancer, or connect with <code>transports: ['websocket']</code>, as this tutorial's clients do.</li>
<li><strong>Presence.</strong> <code>PresenceService</code> knows the sockets of its own instance. To show who's online across instances, keep the same map in Redis, with an expiry per instance so that a crashed instance's sockets disappear, or ask every instance with Socket.IO's <code>fetchSockets()</code>, which the Redis adapter supports.</li>
<li><strong>Rate limits.</strong> The throttler counts in memory, so each instance counts on its own. Use shared <a href="#/security/rate-limiting#storages">storage</a> such as Redis.</li>
</ul>
<p>The messages themselves need nothing: they are in PostgreSQL, and every instance reads the same history.</p>
<h2 id="try-it">Try it</h2>
<p>Socket.IO speaks its own protocol over the WebSocket, so curl can't join a room. A small client in <code>scripts/</code> can. It connects with an access token, joins a room, prints what the server sends, and sends each line you type as a message:</p>
<pre data-lang='typescript title="scripts/chat.ts"'><code>// A terminal client for trying the chat: TOKEN=&lt;access token&gt; node scripts/chat.ts &lt;room id&gt;
import { createInterface } from 'node:readline';
import { io } from 'socket.io-client';

const roomId = process.argv[2];
const socket = io(process.env.CHAT_URL ?? 'http://localhost:3000', {
  // The access token, which JwtBearerProvider reads from the handshake.
  auth: { token: process.env.TOKEN },
  // Straight to a WebSocket, without long-polling first.
  transports: ['websocket'],
});

const print = (event: string) =&gt; (data: unknown) =&gt; console.log(event, JSON.stringify(data));

socket.on('connect', () =&gt; {
  // Rooms are opened per connection: open it again after every reconnect.
  socket.emit('join', { roomId }, print('joined'));
});
socket.on('message', print('message'));
socket.on('presence', print('presence'));
socket.on('typing', print('typing'));
socket.on('exception', print('exception'));
socket.on('disconnect', print('disconnect'));

// Each line is a message.
for await (const body of createInterface({ input: process.stdin })) {
  socket.emit('typing', { roomId });
  try {
    print('sent')(await socket.timeout(5000).emitWithAck('message', { roomId, body }));
  } catch {
    // Refused: the "exception" event says why.
  }
}
socket.close();</code></pre>
<p>Node.js 22.18 and later run a TypeScript file like this one directly. Start the application:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Sign up Ada and Bob, and Eve, who won't be in the room. Ada creates a room and adds Bob (tokens, ids and timestamps are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"hpJMLcGsMXSATrZ2...","expiresIn":900}
$ ADA=eyJhbGciOiJIUzI1NiIs...
$ BOB=eyJhbGciOiJIUzI1NiIs...
$ EVE=eyJhbGciOiJIUzI1NiIs...
$ curl localhost:3000/rooms -H "Authorization: Bearer $ADA" --json '{"name":"general"}'
{"id":"5122632a-7885-4d6a-a7b8-8f03f54a4a98","name":"general","createdAt":"2026-11-19T22:08:55.613Z"}
$ ROOM=5122632a-7885-4d6a-a7b8-8f03f54a4a98
$ curl -i localhost:3000/rooms/$ROOM/members -H "Authorization: Bearer $ADA" --json '{"email":"bob@example.com"}'
HTTP/1.1 204 No Content
$ curl localhost:3000/rooms -H "Authorization: Bearer $BOB"
[{"id":"5122632a-7885-4d6a-a7b8-8f03f54a4a98","name":"general","createdAt":"2026-11-19T22:08:55.613Z"}]</code></pre>
<p>In a second terminal, Bob opens the room. In the first, Ada opens it too, and types a message, which Bob answers (the lines without an event name are what each of them typed):</p>
<p>Bob's terminal:</p>
<pre data-lang="bash"><code>$ TOKEN=$BOB node scripts/chat.ts $ROOM
joined {"roomId":"5122632a-...","online":["7154be3b-..."]}
presence {"roomId":"5122632a-...","userId":"092e1b0b-...","online":true}
typing {"roomId":"5122632a-...","userId":"092e1b0b-..."}
message {"id":1,"roomId":"5122632a-...","authorId":"092e1b0b-...","body":"Hi Bob","createdAt":"2026-11-19T22:08:58.259Z"}
Hi Ada
sent {"id":2,"roomId":"5122632a-...","authorId":"7154be3b-...","body":"Hi Ada","createdAt":"2026-11-19T22:08:59.252Z"}</code></pre>
<p>Ada's terminal:</p>
<pre data-lang="bash"><code>$ TOKEN=$ADA node scripts/chat.ts $ROOM
joined {"roomId":"5122632a-...","online":["7154be3b-...","092e1b0b-..."]}
Hi Bob
sent {"id":1,"roomId":"5122632a-...","authorId":"092e1b0b-...","body":"Hi Bob","createdAt":"2026-11-19T22:08:58.259Z"}
typing {"roomId":"5122632a-...","userId":"7154be3b-..."}
message {"id":2,"roomId":"5122632a-...","authorId":"7154be3b-...","body":"Hi Ada","createdAt":"2026-11-19T22:08:59.252Z"}</code></pre>
<p>Each message reaches the other side as the same object its sender got in the acknowledgment, id included.</p>
<p>Eve isn't a member. She can connect, since her token is valid, but she can't open the room or post to it:</p>
<pre data-lang="bash"><code>$ TOKEN=$EVE node scripts/chat.ts $ROOM
exception {"status":"error","message":"Room not found","error":"Not Found","statusCode":404,"cause":{"pattern":"join","data":{"roomId":"5122632a-..."}}}
Let me in
exception {"status":"error","message":"Room not found","error":"Not Found","statusCode":404,"cause":{"pattern":"message","data":{"roomId":"5122632a-...","body":"Let me in"}}}</code></pre>
<p>The history, one message per page, newest first. <code>nextBefore</code> is the <code>before</code> of the next page, and <code>null</code> on the last:</p>
<pre data-lang="bash"><code>$ curl "localhost:3000/rooms/$ROOM/messages?limit=1" -H "Authorization: Bearer $ADA"
{"messages":[{"id":2,"roomId":"5122632a-...","authorId":"7154be3b-...","body":"Hi Ada","createdAt":"2026-11-19T22:08:59.252Z"}],"nextBefore":2}
$ curl "localhost:3000/rooms/$ROOM/messages?limit=1&amp;before=2" -H "Authorization: Bearer $ADA"
{"messages":[{"id":1,"roomId":"5122632a-...","authorId":"092e1b0b-...","body":"Hi Bob","createdAt":"2026-11-19T22:08:58.259Z"}],"nextBefore":null}
$ curl "localhost:3000/rooms/$ROOM/messages?limit=1" -H "Authorization: Bearer $EVE"
{"message":"Room not found","error":"Not Found","statusCode":404}</code></pre>
<p>Bob leaves the room over REST, with his client still running. Ada's client sees him go, and Bob's next message is refused, by the same <code>INSERT ... SELECT</code> that stores messages:</p>
<pre data-lang="bash"><code>$ curl -i -X DELETE localhost:3000/rooms/$ROOM/members/me -H "Authorization: Bearer $BOB"
HTTP/1.1 204 No Content</code></pre>
<p>In Ada's terminal:</p>
<pre data-lang="bash"><code>presence {"roomId":"5122632a-...","userId":"7154be3b-...","online":false}</code></pre>
<p>In Bob's:</p>
<pre data-lang="bash"><code>Still here?
exception {"status":"error","message":"Room not found","error":"Not Found","statusCode":404,"cause":{"pattern":"message","data":{"roomId":"5122632a-...","body":"Still here?"}}}</code></pre>
<p>A real client also handles the end of a connection: when the access token expires, the server disconnects the socket, and the client refreshes the token over REST and connects again. With <code>auth</code> as a function, Socket.IO asks for the token before every connection attempt:</p>
<pre data-lang="typescript"><code>const socket = io('https://chat.example.com', {
  // Called before every connection attempt, so a reconnect sends the current token.
  auth: (send) =&gt; send({ token: accessToken }),
  transports: ['websocket'],
});

socket.on('disconnect', async (reason) =&gt; {
  // The server ends the connection when its access token expires.
  if (reason === 'io server disconnect') {
    await refreshTokens(); // POST /auth/token/refresh, which sets accessToken
    socket.connect();
  }
});</code></pre>
<p>The <code>connect</code> handler runs again after the reconnect, and opens the rooms again: a room is joined per connection, not per user. Messages can arrive in a different order than their ids, so a client shows them sorted by id, and drops one it already has, such as a message it fetched with the history and then received live.</p>
<h2 id="test-it">Test it</h2>
<p>The tests start the real application on a free port with <code>app.listen(0)</code>, and connect to it with <code>socket.io-client</code>, as a browser would. The database is PGlite, as in the JWT tutorial's tests: what the chat guarantees comes from single statements, not from how concurrent transactions interleave, so a single connection tests it faithfully.</p>
<pre data-lang='typescript title="test/chat.e2e-spec"'><code>import { createHmac } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { io, type Socket } from 'socket.io-client';
import { AppModule, ObserveInstrument } from '../src/app.module.js';

describe('Chat (e2e)', () =&gt; {
  const pglite = new PGlite(); // PostgreSQL in-process: no server to start
  let app: NestNodeApplication;
  let url: string;
  const sockets: Socket[] = [];

  beforeAll(async () =&gt; {
    const db = drizzle({ client: pglite });
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    // Instrumented as in main.ts, so NestJS Observe sees the gateway's handlers.
    const moduleRef = await Test.createTestingModule(
      { imports: [AppModule] },
      { instrument: ObserveInstrument },
    )
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    // A real server on a free port: the sockets connect to it like any client.
    await app.listen(0);
    url = await app.getUrl();
  });

  afterEach(() =&gt; {
    for (const socket of sockets.splice(0)) {
      socket.disconnect();
    }
  });

  afterAll(async () =&gt; {
    await app.close();
    await pglite.close();
  });

  let clients = 0;

  /** Signs a user up, and returns their id, the headers of their requests, and their access token. */
  async function signUp(name: string) {
    const signedUp = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email: \`\${name}@example.com\`, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user signs up from their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    const { accessToken } = signedUp.json&lt;{ accessToken: string }&gt;();
    const headers = { authorization: \`Bearer \${accessToken}\` };
    const { id } = (await app.inject({ method: 'GET', url: '/me', headers })).json&lt;{ id: string }&gt;();
    return { id, headers, accessToken };
  }

  /** A room with its creator and the other users as members. */
  async function createRoom(creator: Awaited&lt;ReturnType&lt;typeof signUp&gt;&gt;, ...members: string[]) {
    const res = await app.inject({
      method: 'POST',
      url: '/rooms',
      headers: creator.headers,
      payload: { name: 'general' },
    });
    const { id } = res.json&lt;{ id: string }&gt;();
    for (const name of members) {
      const added = await app.inject({
        method: 'POST',
        url: \`/rooms/\${id}/members\`,
        headers: creator.headers,
        payload: { email: \`\${name}@example.com\` },
      });
      expect(added.statusCode).toBe(204);
    }
    return id;
  }

  /** An access token like the API's own, that expires within two seconds. */
  function shortLivedToken(sub: string) {
    const now = Math.floor(Date.now() / 1000);
    const encode = (part: object) =&gt; Buffer.from(JSON.stringify(part)).toString('base64url');
    const claims = { sub, iss: 'chat-api', aud: 'chat-api', iat: now, exp: now + 2 };
    const unsigned = \`\${encode({ alg: 'HS256', typ: 'JWT' })}.\${encode(claims)}\`;
    return \`\${unsigned}.\${createHmac('sha256', process.env.JWT_SECRET!).update(unsigned).digest('base64url')}\`;
  }

  /** A socket.io client, as a browser would open it, with the access token in the handshake. */
  function open(token: string): Socket {
    const socket = io(url, { auth: { token }, transports: ['websocket'] });
    sockets.push(socket);
    return socket;
  }

  function connect(token: string): Promise&lt;Socket&gt; {
    const socket = open(token);
    return new Promise((resolve) =&gt; socket.on('connect', () =&gt; resolve(socket)));
  }

  /** The next \`event\` the socket receives. */
  function next&lt;T = any&gt;(socket: Socket, event: string): Promise&lt;T&gt; {
    return new Promise((resolve) =&gt; socket.once(event, resolve));
  }

  /** Sends a message and waits for the server's acknowledgment. */
  function send(socket: Socket, event: string, data: unknown) {
    return socket.timeout(2000).emitWithAck(event, data);
  }

  it('disconnects a client without a valid access token', async () =&gt; {
    const socket = open('not-a-token');
    expect(await next(socket, 'disconnect')).toBe('io server disconnect');
  });

  it('stores a message, then delivers it to the room', async () =&gt; {
    const ada = await signUp('ada');
    const bob = await signUp('bob');
    const roomId = await createRoom(ada, 'bob');
    const adaSocket = await connect(ada.accessToken);
    const bobSocket = await connect(bob.accessToken);
    await send(adaSocket, 'join', { roomId });
    const joined = await send(bobSocket, 'join', { roomId });
    expect(joined.online.sort()).toEqual([ada.id, bob.id].sort());

    const received = next(bobSocket, 'message');
    const ack = await send(adaSocket, 'message', { roomId, body: 'Hi Bob' });

    expect(await received).toEqual(ack);
    expect(ack).toMatchObject({ roomId, authorId: ada.id, body: 'Hi Bob' });
    const history = await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\`, headers: bob.headers });
    expect(history.json().messages).toEqual([ack]);
  });

  it("refuses a non-member's message, and stores nothing", async () =&gt; {
    const carol = await signUp('carol');
    const eve = await signUp('eve');
    const roomId = await createRoom(carol);
    const eveSocket = await connect(eve.accessToken);

    const refused = next(eveSocket, 'exception');
    eveSocket.emit('message', { roomId, body: 'Let me in' });

    expect(await refused).toEqual({
      status: 'error',
      statusCode: 404,
      message: 'Room not found',
      error: 'Not Found',
      cause: { pattern: 'message', data: { roomId, body: 'Let me in' } },
    });
    const history = await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\`, headers: carol.headers });
    expect(history.json().messages).toEqual([]);
    expect(
      (await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\`, headers: eve.headers })).statusCode,
    ).toBe(404);
  });

  it('checks the membership on every message, not only on join', async () =&gt; {
    const dan = await signUp('dan');
    const fay = await signUp('fay');
    const roomId = await createRoom(dan, 'fay');
    const danSocket = await connect(dan.accessToken);
    const faySocket = await connect(fay.accessToken);
    await send(danSocket, 'join', { roomId });
    const cameOnline = next(danSocket, 'presence');
    await send(faySocket, 'join', { roomId });
    expect(await cameOnline).toEqual({ roomId, userId: fay.id, online: true });

    const wentOffline = next(danSocket, 'presence');
    const left = await app.inject({ method: 'DELETE', url: \`/rooms/\${roomId}/members/me\`, headers: fay.headers });
    expect(left.statusCode).toBe(204);
    expect(await wentOffline).toEqual({ roomId, userId: fay.id, online: false });

    // Fay's socket is still connected, and still names the room.
    const refused = next(faySocket, 'exception');
    faySocket.emit('message', { roomId, body: 'Still here?' });
    expect(await refused).toMatchObject({ statusCode: 404 });

    // And it no longer receives the room's messages.
    const delivered: unknown[] = [];
    faySocket.on('message', (message) =&gt; delivered.push(message));
    await send(danSocket, 'message', { roomId, body: 'Bye Fay' });
    await send(faySocket, 'leave', { roomId }); // a round trip on Fay's connection
    expect(delivered).toEqual([]);
  });

  it('disconnects a client when its access token expires', async () =&gt; {
    const kim = await signUp('kim');
    const socket = open(shortLivedToken(kim.id));

    await next(socket, 'connect');
    expect(await next(socket, 'disconnect')).toBe('io server disconnect');
  });

  it('validates messages with the Zod schema', async () =&gt; {
    const gus = await signUp('gus');
    const roomId = await createRoom(gus);
    const socket = await connect(gus.accessToken);

    const refused = next(socket, 'exception');
    socket.emit('message', { roomId, body: '   ' });

    expect(await refused).toMatchObject({
      statusCode: 400,
      message: ['body: Too small: expected string to have &gt;=1 characters'],
    });
  });

  it('pages through the history, newest first', async () =&gt; {
    const hal = await signUp('hal');
    const roomId = await createRoom(hal);
    const socket = await connect(hal.accessToken);
    const sent: number[] = [];
    for (const body of ['one', 'two', 'three', 'four', 'five']) {
      sent.push((await send(socket, 'message', { roomId, body })).id);
    }

    const ids: number[] = [];
    let before: number | null | undefined;
    do {
      const query = before ? \`?limit=2&amp;before=\${before}\` : '?limit=2';
      const page = await app.inject({ method: 'GET', url: \`/rooms/\${roomId}/messages\${query}\`, headers: hal.headers });
      const { messages, nextBefore } = page.json&lt;{ messages: { id: number }[]; nextBefore: number | null }&gt;();
      ids.push(...messages.map((message) =&gt; message.id));
      before = nextBefore;
    } while (before);

    expect(ids).toEqual(sent.reverse());
  });

  it('limits how fast each user sends messages', async () =&gt; {
    const ivy = await signUp('ivy');
    const jon = await signUp('jon');
    const roomId = await createRoom(ivy, 'jon');
    const ivySocket = await connect(ivy.accessToken);
    const jonSocket = await connect(jon.accessToken);

    const refused = next(ivySocket, 'exception');
    for (let i = 1; i &lt;= 11; i++) {
      ivySocket.emit('message', { roomId, body: \`Message \${i}\` });
    }

    expect(await refused).toMatchObject({ statusCode: 429 });
    // Another user's messages are counted separately.
    expect(await send(jonSocket, 'message', { roomId, body: 'Hello' })).toMatchObject({ body: 'Hello' });
  });
});</code></pre>
<ul>
<li><code>createTestingModule()</code> takes the <code>instrument</code> option (in <code>@nestjs/testing</code> 12.6.3 and later), as <code>NestFactory.create()</code> does in <code>main.ts</code>. Without it, the gateway's handlers run uninstrumented, and NestJS Observe logs an error for each event that it can't trace.</li>
<li><code>open()</code> returns the socket before it connects, so the first test listens for <code>disconnect</code> from the start. A socket the server refuses can get its <code>disconnect</code> before the code after an <code>await</code> on <code>connect</code> runs.</li>
<li><code>send()</code> sets a timeout on the acknowledgment. A refused message never gets one, so without a timeout, a test that expects one would hang instead of failing.</li>
<li><code>shortLivedToken()</code> signs a token the way the API's <code>accessToken</code> options do (HS256, the <code>chat-api</code> issuer and audience, the test's <code>JWT_SECRET</code>), which expires within two seconds of the handshake.</li>
</ul>
<p>Run them with the JWT tutorial's refresh-token store test, against a database of their own:</p>
<pre data-lang="bash"><code>$ docker exec chat-db psql -U postgres -c "CREATE DATABASE chat_test"
$ TEST_DATABASE_URL=postgres://postgres:chat@localhost:5432/chat_test npm run test:e2e

 Test Files  2 passed (2)
      Tests  13 passed (13)</code></pre>
<p>Store the message with a plain <code>insert(messages).values()</code> instead of the <code>INSERT ... SELECT</code>, and two tests fail: the non-member's message is stored and broadcast, and so is the message of the user who left. Remove the throttler's tracker, and the rate-limit test fails: Jon's first message is refused, because Ivy used up the counter they share.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For the chat in particular:</p>
<ul>
<li><strong>Plan for several instances before you need them.</strong> The Redis adapter, shared presence and shared throttler storage, from <a href="#/tutorials/realtime-chat#run-more-than-one-instance">Run more than one instance</a>, are easier to add before the second instance than after.</li>
<li><strong>Expect every client to reconnect on deploy.</strong> Shutdown hooks are on, so a deploy's <code>SIGTERM</code> closes the open connections with the application. Clients see <code>transport close</code>, not <code>io server disconnect</code>, and Socket.IO reconnects them on its own, to an instance that's still running, where they open their rooms again. Size the instances for that burst of handshakes.</li>
<li><strong>End a banned or deleted user's connections yourself.</strong> The guard refuses their next message, but an open socket keeps receiving its rooms until its access token expires, up to 15 minutes later. Disconnect the sockets in the user's channel, the way <code>removeFromRoom()</code> empties them out of a room.</li>
<li><strong>Bound what one client can send.</strong> The Zod schema caps a message at 4,000 characters, and the throttler caps the rate. The <code>IoAdapter</code> also limits how many messages of one client are handled at once (see <a href="#/websockets/adapter#limits">Limits</a>).</li>
<li><strong>Allow the web app's origin if it uses long-polling.</strong> WebSocket connections aren't subject to CORS, but Socket.IO's long-polling requests are: pass a <code>cors</code> option with your web app's origin to <code>@WebSocketGateway()</code> if clients don't connect with <code>transports: ['websocket']</code>.</li>
<li><strong>Keep the history query on its index.</strong> <code>messages_room_id_id_idx</code> serves every page. A history that filters on anything else, such as an author or a search, needs an index of its own, or a search engine.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then reports each message handled by <code>@SubscribeMessage()</code> as a request with the <code>ws</code> protocol, under an operation id of the gateway class and the pattern, such as <code>ChatGateway:message</code>. Connections and disconnections aren't reported (see <a href="#/observability/sdk#websocket-gateways">WebSocket gateways</a>).</li>
</ul>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Notify members who aren't connected, by email or push, outside the request: <a href="#/application/mail">Mail</a> and <a href="#/application/queues">Queues</a>.</li>
<li>Give rooms owners and moderators, with permissions checked per room: <a href="#/security/authorization">Authorization</a>.</li>
<li>Share broadcasts between instances: <a href="#/websockets/adapter#extend-socketio">Adapters</a>.</li>
<li>See slow history pages and refused messages in production: <a href="#/observability/overview">Observability</a>.</li>
<li>Build an e-commerce backend on the same foundation: <a href="#/tutorials/ecommerce-backend">Build an e-commerce backend</a>.</li>
</ul>
`
})
