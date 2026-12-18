registerDocument("/tutorials/rest-api-jwt-authentication", {
  ko: `<p>Node.js 및 TypeScript에서 JWT 인증과 함께 생산 읽기 REST API를 빌드하고, NestJS 및 PostgreSQL을 사용하여 하나의 파일에서 배포 가능한 앱에 이르기까지.</p>
<p>API는 개인 노트를 저장합니다. 사용자는 이메일과 암호로 가입하고 짧은 라이브 JWT 액세스 토큰을 얻을 수 있으며 회전 새로 고침 토큰을 읽고 자신의 노트 만 작성합니다. 각 건물 블록은이 문서에 자신의 장을 가지고; 이 튜토리얼은 실제 프로젝트가 필요한 주문에서 함께 넣어, 당신이 세부 사항을 원할 때마다 장에 대한 링크.</p>
<p>결국, API는:</p>
<ul>
<li><a href="https://zod.dev/">Zod</a> schemas와 모든 요청 신체, 쿼리 문자열 및 경로 매개 변수를 검증, 또한 핸들러를 입력.</li>
<li><a href="#/security/authentication">@nestjs/authentication</a>과 함께 사용자를 서명하십시오 : 암호는 암호화, HS256 액세스 토큰으로 해시되며 모든 사용에서 회전하고 재사용 할 때 가족을 재개하는 토큰을 새로 고침합니다.</li>
<li>사용자가 유지하고, 노트 및 드리블을 통해 PostgreSQL에서 토큰을 새로 고침합니다. <a href="#/data/drizzle">↗ Drizzle</a></li>
<li>설정이 누락되거나 변형될 때 시작을 참조하십시오.</li>
<li>암호를 추측할 수 있는 방법을 제한하십시오.</li>
<li>모든 응답을 가진 보안 헤더를 보내고, 당신이 목록에서 브라우저 요청을 수락합니다.</li>
<li>OpenAPI 문서에서 Swagger UI를 설명합니다.</li>
<li>응답 의 실감과 읽음 검사, 그리고 <code>SIGTERM</code>에 청결하게 폐쇄.</li>
<li>JSON으로 로그를 생성하여 비밀번호와 토큰을 마친 상태에서 작성합니다.</li>
<li>데이터베이스 서버 없이 end-to-end 테스트를 실행합니다.</li>
</ul>
<p>이들은 끝점이며, 각 것을 추가하는 섹션은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>(주)제이</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET /notes</code>, <code>GET /notes/:id</code>, <code>POST /notes</code>, <code>PATCH /notes/:id</code>, <code>DELETE /notes/:id</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#start-with-one-file">하나의 파일로 시작</a></td>
</tr>
<tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">JWTs와 함께 로그인 사용자</a></td>
</tr>
<tr>
<td><code>GET /docs</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#describe-the-api-with-openapi">OpenAPI와 API</a></td>
</tr>
<tr>
<td><code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#add-health-checks">상태 검사를 추가합니다.</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-rest-api-jwt-authentication로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-rest-api-jwt-authentication">↗ nestjs/example-rest-api-jwt-authentication</a></p>
</blockquote>
<p>Node.js 22 이상, 그리고 PostgreSQL 서버가 두 번째 섹션을 위함으로 해야 합니다.</p>
<h2 id="start-with-one-file">하나의 파일로 시작</h2>
<p><a href="#/cli/overview">Nest CLI</a>를 사용하여 프로젝트를 만듭니다. <code>--minimal</code>은 코드가 단일 파일인 <code>src/main.ts</code>(One-file project 참조)인 애플리케이션을 생성합니다. <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, 그리고 그 파일로 와이어를 설치합니다. 애플리케이션의 자체 파일이 유지됩니다. <a href="#/cli/usages#one-file-projects">↗ One-file projects</a></p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-api --minimal
$ cd notes-api</code></pre>
<p><code>node:http</code>에 Nest를 직접 실행하는 노드 어댑터를 설치하고 3, Zod의 가장 빠른입니다. CLI가 설치되지 않는 Express 어댑터는 더 이상 필요하지 않습니다. <a href="#/http/performance#node-adapter">↗ Node 어댑터</a></p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-node zod
$ npm uninstall @nestjs/platform-express @types/express</code></pre>
<p>API의 첫 번째 버전으로 <code>src/main.ts</code>을 대체합니다. 그것은 지금 메모리에 노트를 유지:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { randomUUID } from 'node:crypto';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Injectable,
  NotFoundException,
  Param,
  Patch,
  Post,
  StandardSchemaValidationPipe,
} from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { createObserveModule } from '@nestjs/observe';
import { NodeAdapter } from '@nestjs/platform-node';
import { z } from 'zod';

const { ObserveModule, ObserveInstrument } = createObserveModule();

const title = z.string().trim().min(1).max(200);
const body = z.string().max(10_000);

const createNoteSchema = z.object({ title, body: body.default('') });
type CreateNoteDto = z.infer&lt;typeof createNoteSchema&gt;;

// Every field optional, none nullable: a null title is a 400.
const updateNoteSchema = z.object({ title, body }).partial();
type UpdateNoteDto = z.infer&lt;typeof updateNoteSchema&gt;;

interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
class NotesService {
  private readonly notes = new Map&lt;string, Note&gt;();

  findAll(): Note[] {
    return [...this.notes.values()];
  }

  findOne(id: string): Note {
    const note = this.notes.get(id);
    if (!note) {
      throw new NotFoundException();
    }
    return note;
  }

  create(dto: CreateNoteDto): Note {
    const now = new Date();
    const note: Note = { id: randomUUID(), ...dto, createdAt: now, updatedAt: now };
    this.notes.set(note.id, note);
    return note;
  }

  update(id: string, dto: UpdateNoteDto): Note {
    const note = this.findOne(id);
    Object.assign(note, dto, { updatedAt: new Date() });
    return note;
  }

  remove(id: string): void {
    if (!this.notes.delete(id)) {
      throw new NotFoundException();
    }
  }
}

const noteId = { schema: z.uuid() };

@Controller('notes')
class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  findAll() {
    return this.notesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', noteId) id: string) {
    return this.notesService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
    return this.notesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', noteId) id: string, @Body({ schema: updateNoteSchema }) dto: UpdateNoteDto) {
    return this.notesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', noteId) id: string) {
    this.notesService.remove(id);
  }
}

const app = await NestFactory.create(
  {
    imports: [
      ObserveModule.forRoot({
        // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
        appKey: process.env.OBSERVE_APP_KEY ?? '',
        appSecret: process.env.OBSERVE_APP_SECRET ?? '',
        serviceId: 'notes-api',
      }),
    ],
    controllers: [NotesController],
    providers: [NotesService],
  },
  new NodeAdapter(),
  { instrument: ObserveInstrument },
);
app.useGlobalPipes(new StandardSchemaValidationPipe());
await app.listen(process.env.PORT ?? 3000);</code></pre>
<ul>
<li>모듈 클래스가 없습니다. <code>NestFactory.create()</code>은 루트 모듈의 메타데이터를 직접 가져갑니다 (Metadata에서 루트 모듈 참조). 클래스는 다음 섹션에서 다시 온다, 애플리케이션이 가져올 자체의 모듈을 가지고. 어댑터를 사용하면 응용 옵션, <code>instrument</code> 중, 세 번째 인가져오기니다. <a href="#/modules#root-module-from-metadata">↗ 메타데이터로 루트 모듈 구성하기</a></li>
<li><code>StandardSchemaValidationPipe</code>은 Zod 또는 다른 표준 Schema 라이브러리와 <code>schema</code>를 선언하고 핸들러에 <code>schema</code>의 출력을 전달하므로 <code>body</code> 기본값은 빈 문자열과 <code>title</code>가 트리메드 도착합니다. 각 <code>schema</code>의 인퍼레이드 타입은 파라미터의 타입이므로 DTO 클래스가 동기화되지 않습니다. <a href="#/application/validation#schema-based-validation">Schema 기반 검증</a>을 참조하십시오. <a href="https://standardschema.dev/">↗ Standard Schema</a></li>
<li><code>updateNoteSchema</code>은 <code>createNoteSchema.partial()</code>와 같은 필드 스키마에서 내장되어 있습니다. Zod는 <code>partial()</code> 내부에 기본적으로 적용되므로 메모를 변경하는 <code>PATCH</code>는 빈 문자열로 몸을 재설정합니다.</li>
<li>선택 필드는 <code>null</code>이 아닙니다. <code>null</code> 제목의 <code>PATCH</code>은 데이터베이스의 <code>NOT NULL</code> 제약을 500으로 도달하는 것보다 400을 얻게됩니다.</li>
</ul>
<p>애플리케이션을 시작하고 다른 터미널 (<code>--json</code>, 컬 7.82 이상에서 시도하면 JSON 몸으로 <code>POST</code>를 보냅니다) :</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>참고를 작성한 다음 유효성 검사를 실패한 몇 가지 요청을 시도하십시오.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/notes --json '{"title":"Buy milk"}'
{"id":"d90a31d3-2df2-447d-8d5e-c2b2e241a8eb","title":"Buy milk","body":"","createdAt":"2026-11-19T19:42:46.765Z","updatedAt":"2026-11-19T19:42:46.765Z"}
$ curl localhost:3000/notes --json '{"title":""}'
{"message":["title: Too small: expected string to have &gt;=1 characters"],"error":"Bad Request","statusCode":400}
$ curl -X PATCH localhost:3000/notes/d90a31d3-2df2-447d-8d5e-c2b2e241a8eb --json '{"title":null}'
{"message":["title: Invalid input: expected string, received null"],"error":"Bad Request","statusCode":400}
$ curl localhost:3000/notes/not-a-uuid
{"message":["Invalid UUID"],"error":"Bad Request","statusCode":400}</code></pre>
<h2 id="store-notes-in-postgresql">PostgreSQL의 Store 노트</h2>
<p>노트는 모든 재시작에 손실됩니다. <a href="#/data/drizzle">@nestjs/drizzle</a>을 통해 PostgreSQL로 이동하고 <a href="#/application/configuration">@nestjs/config</a>를 사용하여 환경의 데이터베이스의 URL을 읽습니다.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/config @nestjs/drizzle drizzle-orm@rc pg
$ npm i --save-dev drizzle-kit@rc @types/pg</code></pre>
<p>로컬 데이터베이스의 경우, 컨테이너는 충분합니다.</p>
<pre data-lang="bash"><code>$ docker run -d --name notes-db -e POSTGRES_PASSWORD=notes -e POSTGRES_DB=notes -p 5432:5432 postgres:17</code></pre>
<p>프로젝트의 루트 디렉터리에 <code>.env</code> 파일에 URL을 추가합니다. <code>ConfigModule</code>는 시작시 파일을로드하고 <code>drizzle-kit</code>는 다음과 같이 읽습니다.</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:notes@localhost:5432/notes</code></pre>
<p>파일이 오래되고, 그래서 이것은 몇 가지 구조를주는 좋은 순간입니다. 각 부분은 <code>src/</code>의 밑에 그것의 자신의 파일에 이동하고, 루트 단위는 지금 다른 단위를 가져오기하기 때문에, 종류가 다시 됩니다:</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">database</div>
<div class="children">
<div class="item">schema.ts</div>
</div>
<div class="item">notes</div>
<div class="children">
<div class="item">notes.controller.ts</div>
<div class="item">notes.module.ts</div>
<div class="item">notes.schemas.ts</div>
<div class="item">notes.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">config.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<p>구성은 Zod schema 너무. <code>ConfigModule</code>는 시작에 대한 환경을 검증하고, schema 반환 값을 제공합니다, 그래서 <code>PORT</code>는 번호입니다:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>표, Drizzle의 스키마 언어:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const notes = pgTable('notes', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
  updatedAt: at('updated_at').notNull().defaultNow(),
});

export type Note = typeof notes.$inferSelect;</code></pre>
<p>스키마는 자신의 파일로 이동. 목록은 이제 페이지 크기와 오프셋을 가지고, 캡과, 그래서 요청은 전체 테이블을 읽지 않습니다 :</p>
<pre data-lang='typescript title="src/notes/notes.schemas"'><code>import { z } from 'zod';

const title = z.string().trim().min(1).max(200);
const body = z.string().max(10_000);

export const createNoteSchema = z.object({ title, body: body.default('') });
export type CreateNoteDto = z.infer&lt;typeof createNoteSchema&gt;;

// Every field optional, none nullable: a null title is a 400.
// Not createNoteSchema.partial(): the default would reset \`body\` on every update.
export const updateNoteSchema = z.object({ title, body }).partial();
export type UpdateNoteDto = z.infer&lt;typeof updateNoteSchema&gt;;

export const listNotesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListNotesQuery = z.infer&lt;typeof listNotesQuerySchema&gt;;</code></pre>
<p>서비스 쿼리 데이터베이스, 이는 <code>@InjectDrizzle()</code> 주입:</p>
<pre data-lang='typescript title="src/notes/notes.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { notes, type Note } from '../database/schema.js';
import type { CreateNoteDto, ListNotesQuery, UpdateNoteDto } from './notes.schemas.js';

@Injectable()
export class NotesService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll({ limit, offset }: ListNotesQuery): Promise&lt;Note[]&gt; {
    return this.db
      .select()
      .from(notes)
      .orderBy(desc(notes.createdAt), desc(notes.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(id: string): Promise&lt;Note&gt; {
    const [note] = await this.db.select().from(notes).where(eq(notes.id, id));
    return note ?? notFound();
  }

  async create(dto: CreateNoteDto): Promise&lt;Note&gt; {
    const [note] = await this.db.insert(notes).values(dto).returning();
    return note;
  }

  async update(id: string, dto: UpdateNoteDto): Promise&lt;Note&gt; {
    // One statement, no read before the write: a concurrent DELETE can't be undone.
    const [note] = await this.db
      .update(notes)
      .set({ ...dto, updatedAt: new Date() })
      .where(eq(notes.id, id))
      .returning();
    return note ?? notFound();
  }

  async remove(id: string): Promise&lt;void&gt; {
    const deleted = await this.db.delete(notes).where(eq(notes.id, id)).returning({ id: notes.id });
    if (deleted.length === 0) {
      notFound();
    }
  }
}

function notFound(): never {
  throw new NotFoundException('Note not found');
}</code></pre>
<p><code>update()</code>과 <code>remove()</code>는 메모가 어떤 문이 바뀌는지 알아냅니다. 행을 먼저 읽고 저장하는 서비스는 두 사이에 간격을 가지고, 다른 요청이 메모를 삭제할 수 있습니다; 저장은 그 후에 그것을 다시 작성합니다.</p>
<pre data-lang='typescript title="src/notes/notes.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import {
  createNoteSchema,
  listNotesQuerySchema,
  updateNoteSchema,
  type CreateNoteDto,
  type ListNotesQuery,
  type UpdateNoteDto,
} from './notes.schemas.js';
import { NotesService } from './notes.service.js';

const noteId = { schema: z.uuid() };

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  findAll(@Query({ schema: listNotesQuerySchema }) query: ListNotesQuery) {
    return this.notesService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', noteId) id: string) {
    return this.notesService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
    return this.notesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', noteId) id: string, @Body({ schema: updateNoteSchema }) dto: UpdateNoteDto) {
    return this.notesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', noteId) id: string) {
    return this.notesService.remove(id);
  }
}</code></pre>
<p>노트 모듈은 컨트롤러와 서비스를 등록합니다.</p>
<pre data-lang='typescript title="src/notes/notes.module"'><code>import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';

@Module({
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}</code></pre>
<p>루트 모듈은 구성, 데이터베이스 및 검증 파이프를 등록합니다. <code>DrizzleModule.forRootAsync()</code>은 <code>ConfigService</code>에서 URL을 읽었으며 <code>pg</code> 풀을 열고 애플리케이션이 종료 될 때 닫습니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { envSchema, type Env } from './config.js';
import { NotesModule } from './notes/notes.module.js';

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
    NotesModule,
  ],
  providers: [{ provide: APP_PIPE, useClass: StandardSchemaValidationPipe }],
})
export class AppModule {}</code></pre>
<ul>
<li><code>ObserveModule</code>은 <code>imports</code>에서 먼저, SDK의 빠른 시작으로: 모듈은 역순으로 종료, 그래서 그것은 지속 중지, 다른 사람이 기록 된 것을 보낼 (잠금 해제 참조). <code>createObserveModule()</code>는 <code>ObserveInstrument</code>로 돌려 줄이며 <code>main.ts</code>는 Nest로 전달합니다. <a href="#/observability/sdk#quick-start">↗ SDK's quick start</a> <a href="#/observability/sdk#shutdown">↗ Shutdown</a></li>
<li><strong>키 쌍은 프로젝트를 연결 할 때까지 빈.</strong> SDK가 아무 것도 보내지 않고, 시작에서 이렇게 말합니다. npx @nestjs/observe 링크는 <code>OBSERVE_APP_KEY</code>와 OBSERVE _APP_SECRET를 <code>.env</code>로 작성하고, <code>--env-file .env</code>를 <code>start</code> 스크립트에 쓰기 때문에 <code>AppModule</code>가 가져올 전에 환경에서는, SDK가 그(것)들을 읽을 때, <code>ConfigModule</code>는 그(것)들에 대한 파일이 늦게 로드합니다. (자기서) 빈 값은 환경으로 돌아갑니다. 위주인은 새로운 글을 작성합니다. (환경에서 키 쌍을 읽으십시오). <a href="#/observability/sdk#linking-from-the-terminal">↗ 터미널에서 연결하기</a> <a href="#/observability/sdk#reading-the-key-pair-from-the-environment">↗ Reading the key pair from the environment</a></li>
</ul>
<p>파이프는 <code>main.ts</code>에서 <code>APP_PIPE</code> 프로바이더로 이동했습니다. 그것은 여전히 모든 경로에 적용, 그리고 그것은 <code>AppModule</code>의 지금 부분, 그래서이 튜토리얼의 끝에 최종 테스트는 <code>main.ts</code> 설정 반복하지 않고도, 그것을 얻을. <code>main.ts</code>는 루트 모듈에서 <code>ObserveInstrument</code>를 가져와 응용 옵션에서 패스합니다.</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
});
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p><code>enableShutdownHooks()</code>은 <code>SIGTERM</code>에 가까운 애플리케이션을 만듭니다. 컨테이너 플랫폼이 모든 배포에 전송되는지 여부 : HTTP 서버는 연결을 허용하고 풀이 닫힙니다. 그것 없이, 과정 다만 끝.</p>
<p>프로젝트의 루트 디렉터리에 <code>drizzle.config.ts</code>을 추가하십시오.</p>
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
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=notes
$ npx drizzle-kit migrate</code></pre>
<p>애플리케이션을 재시작합니다. 이제 다시 시작을 살아, 구성 오류가 요청을 봉사하기 전에 애플리케이션을 중지:</p>
<pre data-lang="bash"><code>$ DATABASE_URL=not-a-url npm run start
ERROR [ExceptionHandler] Error: Config validation error: DATABASE_URL: Invalid URL</code></pre>
<h2 id="sign-users-in-with-jwts">JWTs와 함께 로그인 사용자</h2>
<p>누구나 읽고 변경할 수 있습니다. 다음, 사용자는 토큰에 가입하고, 자신의 노트 만 볼 수 있습니다. <a href="#/security/authentication">@nestjs/authentication</a>은 보안 감지 부품입니다. 암호, 서명 및 검증 토큰을 보유하고, 토큰을 회전합니다. 또한 글로벌 가드를 등록하므로 모든 경로는 서명된 사용자를 필요로 합니다.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authentication</code></pre>
<p><code>.env</code>에 서명 비밀을 추가합니다. 적어도 32 바이트가 있어야합니다.</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>구성 schema는 그것을 요구합니다:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // Signs the access tokens: at least 32 bytes.
  JWT_SECRET: z.string().min(32),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>3개의 테이블은 스키마에 가입합니다: 사용자는, 패키지의 새로 고침 토큰을 위한 <code>refresh_tokens</code> 테이블, 그리고 각 주에 소유자:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const notes = pgTable(
  'notes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('notes_owner_id_created_at_idx').on(table.ownerId, table.createdAt)],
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

export type Note = typeof notes.$inferSelect;</code></pre>
<p>마이그레이션을 생성하고 적용하십시오. <code>owner_id</code>은 요구되며 이전 섹션에서 생성 된 노트는 소유자가 없으며 테이블을 먼저 비우기 (개발) :</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -d notes -c "TRUNCATE notes"
$ npx drizzle-kit generate --name=users
$ npx drizzle-kit migrate</code></pre>
<h3 id="users">사용자</h3>
<p>패키지는 사용자 테이블을 읽지 않았습니다. 사용자의 코드를 요청하고 코드를 결정하면 사용자가 무엇인지 결정합니다.</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export interface User {
  id: string;
  email: string;
  createdAt: Date;
}</code></pre>
<p>저장소는 암호 해시를 볼 수있는 유일한 코드입니다. 반환은 <code>User</code>이 아닌 모든 것을 반환하므로 사용자가 경로에서 반환되거나 해시를 누출하지 않고 로그 할 수 있습니다.</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../database/schema.js';
import type { User } from './user.js';

const columns = { id: users.id, email: users.email, createdAt: users.createdAt };

/** Only \`User\` objects leave this class: password hashes stay inside. */
@Injectable()
export class UsersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** The new user, or \`null\` when the email is taken. */
  async create(email: string, passwordHash: string): Promise&lt;User | null&gt; {
    // One statement: two sign-ups with the same email can't both succeed.
    const [user] = await this.db
      .insert(users)
      .values({ email: normalize(email), passwordHash })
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

  async updatePasswordHash(id: string, passwordHash: string): Promise&lt;void&gt; {
    await this.db.update(users).set({ passwordHash }).where(eq(users.id, id));
  }
}

const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();</code></pre>
<p><code>GET /me</code>은 서명된 사용자를 반환합니다. <code>@CurrentUser()</code>는 요청을 위해 로드된 인증이 사용자를 주입합니다.</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from './user.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>사용자 모듈은 컨트롤러와 저장소를 등록하고 인증 코드에 대한 저장소를 내보내기:</p>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { MeController } from './me.controller.js';
import { UsersRepository } from './users.repository.js';

@Module({
  controllers: [MeController],
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>한 번에 사용자 유형의 패키지를 말해 <code>@CurrentUser('id')</code>은 <code>User</code>의 유일한 키만 허용한다.</p>
<pre data-lang='typescript title="src/auth/auth-types.ts"'><code>import type { User } from '../users/user.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
  }
}</code></pre>
<h3 id="passwords-and-tokens">암호와 토큰</h3>
<p><code>PasswordHasher</code>은 <code>node:crypto</code>에서 암호화 된 암호를 해시합니다. 매개 변수 OWASP는 libuv 스레드 풀에 추천합니다. 서비스에는 컨트롤러가 필요합니다.</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, password: string): Promise&lt;User&gt; {
    const user = await this.usersRepository.create(email, await this.passwordHasher.hash(password));
    if (!user) {
      throw new ConflictException('Email already registered');
    }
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
<p><code>verify()</code>은 항상 <code>passwordHasher.verify()</code>를 호출합니다. 그런 사용자도 없을 때. 알 수없는 이메일에 대한 초기 반품은 잘못된 암호를 위해 몇 밀리 초에 답변하고, 누구는 이메일이 계정이있는 응답 시간에 알려 줄 수 있습니다.</p>
<p>자격 증명 프로바이더는 사용자에 요청을 켭니다. <code>JwtBearerProvider</code>은 <code>Authorization</code> 헤더를 읽고, 토큰의 서명, <code>exp</code>, <code>iss</code> 및 <code>aud</code>를 확인하고 사용자를로드하는 <code>validate()</code>에 대한 확인 된 주장을 전달합니다.</p>
<pre data-lang='typescript title="src/auth/jwt-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the \`accessToken\` options.
    super({ realm: 'notes' });
    registry.registerProvider(this);
  }

  // Called once the signature, \`exp\`, \`iss\` and \`aud\` checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<p>로그인 경로의 요청 기관:</p>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(12).max(128),
});
export type SignUpDto = z.infer&lt;typeof signUpSchema&gt;;

// No minimum here: a password set under an older rule still signs in.
export const signInSchema = z.object({
  email: z.email(),
  password: z.string().max(128),
});
export type SignInDto = z.infer&lt;typeof signInSchema&gt;;

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});
export type RefreshTokenDto = z.infer&lt;typeof refreshTokenSchema&gt;;</code></pre>
<p><code>TokenService</code>을 가진 컨트롤러 문제 토큰:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import {
  refreshTokenSchema,
  signInSchema,
  signUpSchema,
  type RefreshTokenDto,
  type SignInDto,
  type SignUpDto,
} from './auth.schemas.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  @Post('sign-up')
  async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
    const user = await this.credentialsService.register(body.email, body.password);
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  @Post('token')
  @HttpCode(200)
  async token(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  // An unknown, expired or reused refresh token gets a 401.
  @Post('token/refresh')
  @HttpCode(200)
  refresh(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
    return this.tokenService.refresh(body.refreshToken);
  }

  // Signs this device out. Unknown tokens get the same answer, as in RFC 7009.
  @Post('token/revoke')
  @HttpCode(204)
  async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
    await this.tokenService.revoke(body.refreshToken);
  }
}</code></pre>
<ul>
<li><code>@Public()</code> 클래스의 클래스는 이러한 네 가지 경로에 대한 인증을 건너 뛰고 있습니다. 애플리케이션의 다른 루트는 유효한 액세스 토큰이 필요합니다.</li>
<li><code>POST</code> 경로는 기본적으로 <code>201 Created</code>에 응답합니다. 기존 계정의 발행 토큰은 아무것도 생성하므로 <code>token</code> 및 <code>refresh</code> 세트 <code>@HttpCode(200)</code>를 생성합니다.</li>
<li><code>issue()</code>는 다음 단계의 <code>accessToken</code> 옵션과 서명 한 액세스 토큰을 반환, 새로 고침 토큰 및 <code>expiresIn</code>, 액세스 토큰의 수명 초. <code>refresh()</code>는 새로 고침 토큰을 보내고 새로운 액세스 토큰으로의 성공을 거두었습니다. 토큰이 다시 제공되면 두 당사자가 30 일, 클라이언트를 보유하므로 패키지는 전체 가족을 다시 불러 낼 필요가 있습니다. <a href="#/security/authentication#issue-tokens-to-the-mobile-app">모바일 앱에 Issue 토큰</a>을 참조하십시오.</li>
</ul>
<h3 id="store-the-refresh-tokens">새로 고침 토큰을 저장합니다.</h3>
<p>새로 고침 토큰은 상태이며, 패키지는 등록한 상점을 통해 상태를 유지합니다. 하나가 없다면, 다시 시작을 잃고 인스턴스 사이에 공유하지 않고 <code>NODE_ENV</code> 세트에서 <code>production</code>로 설정하면 그 방법을 시작할 수 없습니다. 저장소는 <code>RefreshTokenStore</code>를 Drizzle과 구현하며, 생성자로부터 자체를 등록합니다.</p>
<pre data-lang='typescript title="src/auth/drizzle-refresh-token.store"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationStorage, type RefreshTokenRecord, type RefreshTokenStore } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, inArray, isNull, lte, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { refreshTokens } from '../database/schema.js';

/** Refresh tokens in PostgreSQL, shared by every instance of the API. */
@Injectable()
export class DrizzleRefreshTokenStore implements RefreshTokenStore {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ refreshTokens: this });
  }

  async getRefreshToken(id: string): Promise&lt;RefreshTokenRecord | undefined&gt; {
    const [row] = await this.db.select().from(refreshTokens).where(eq(refreshTokens.id, id));
    if (!row) {
      return undefined;
    }
    const { revoked: _, usedAt, claims, ...token } = row;
    return { ...token, usedAt: usedAt ?? undefined, claims: claims ?? undefined };
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise&lt;void&gt; {
    await this.db.insert(refreshTokens).values(record);
    // Families past their absolute lifetime can go.
    // Locked in id order, like the revocations: otherwise revoking an expired family, which
    // this deletes, can deadlock with it.
    const expired = this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(lte(refreshTokens.familyExpiresAt, record.createdAt))
      .orderBy(refreshTokens.id)
      .for('update');
    await this.db.delete(refreshTokens).where(inArray(refreshTokens.id, expired));
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise&lt;boolean&gt; {
    // Conditional: of two refreshes with the same token, one updates the row.
    const updated = await this.db
      .update(refreshTokens)
      .set({ usedAt: at })
      .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.usedAt)))
      .returning({ id: refreshTokens.id });
    return updated.length === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.familyId, familyId));
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise&lt;boolean&gt; {
    const revoked = await this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(and(eq(refreshTokens.familyId, familyId), eq(refreshTokens.revoked, true)))
      .limit(1);
    return revoked.length &gt; 0;
  }

  async revokeUserRefreshTokens(userId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.userId, userId));
  }

  /**
   * Locks the rows in id order before updating them. Parallel refreshes of a reused token each
   * revoke the family, and two multi-row UPDATEs that lock the same rows in different orders
   * deadlock: the loser would answer with a 500 instead of a 401.
   */
  private async revokeRefreshTokens(rows: SQL): Promise&lt;void&gt; {
    const locked = this.db.select({ id: refreshTokens.id }).from(refreshTokens).where(rows).orderBy(refreshTokens.id).for('update');
    await this.db.update(refreshTokens).set({ revoked: true }).where(inArray(refreshTokens.id, locked));
  }
}</code></pre>
<p><code>markRefreshTokenUsed()</code>은 가장 중요 한 방법입니다. 그것은 하나의 조건 <code>UPDATE</code>, 그래서 갈비와 클라이언트가 같은 순간에 동일한 토큰으로 상쾌하게, 정확히 그들 중 하나 승리, 그리고 다른 하나는 시도 가족을 회귀. 행을 읽는 상점, <code>usedAt</code>을 검사하고, 두 를 통해 하자. <a href="#/security/authentication#the-store-contract">상점 계약</a>은 모든 방법의 규칙을 나열하고,이 튜토리얼의 끝에서 테스트는 그들을 확인합니다. <a href="#/tutorials/rest-api-jwt-authentication#test-it">↗ tests</a></p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [JwtAuth, CredentialsService, DrizzleRefreshTokenStore],
})
export class AuthModule {}</code></pre>
<h3 id="register-the-module">모듈을 등록합니다.</h3>
<p><code>AuthenticationModule</code>을 루트 모듈에 등록하여 액세스 토큰의 키, 발행인, 청중 및 평생을 사용하여 토큰의 수명을 새로 고침하십시오.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
// ...

@Module({
  imports: [
    ObserveModule.forRoot({
      // ...
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      // ...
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
    UsersModule,
    AuthModule,
    NotesModule,
  ],
  providers: [{ provide: APP_PIPE, useClass: StandardSchemaValidationPipe }],
})
export class AppModule {}</code></pre>
<p>키로 비밀을 갖는 토큰은 HS256과 서명됩니다. 액세스 토큰은 15 분, 새로 고침 토큰 30 일, 대부분의 90 일에서 새로 고침 토큰의 가족이지만 종종 회전합니다. 평생은 <code>'15m'</code>과 같은 밀리 초 또는 문자열입니다. <code>@nestjs/jwt</code>와는 달리 일반 번호는 초가 아닙니다.</p>
<h3 id="notes-belong-to-their-owner">메모가 소유자에게 속합니다.</h3>
<p>모든 메모 쿼리는 이제 소유자가 포함되어 있습니다. 서비스는 사용자의 ID를 첫 번째 인수로 걸립니다.</p>
<pre data-lang='typescript title="src/notes/notes.service"'><code>import { and, desc, eq } from 'drizzle-orm';
// ...

@Injectable()
export class NotesService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(ownerId: string, { limit, offset }: ListNotesQuery): Promise&lt;Note[]&gt; {
    return this.db
      .select()
      .from(notes)
      .where(eq(notes.ownerId, ownerId))
      .orderBy(desc(notes.createdAt), desc(notes.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(ownerId: string, id: string): Promise&lt;Note&gt; {
    const [note] = await this.db.select().from(notes).where(this.owned(ownerId, id));
    return note ?? notFound();
  }

  async create(ownerId: string, dto: CreateNoteDto): Promise&lt;Note&gt; {
    const [note] = await this.db
      .insert(notes)
      .values({ ...dto, ownerId })
      .returning();
    return note;
  }

  async update(ownerId: string, id: string, dto: UpdateNoteDto): Promise&lt;Note&gt; {
    // One conditional statement: no read-then-write window, and another
    // user's note is as missing as one that doesn't exist.
    const [note] = await this.db
      .update(notes)
      .set({ ...dto, updatedAt: new Date() })
      .where(this.owned(ownerId, id))
      .returning();
    return note ?? notFound();
  }

  async remove(ownerId: string, id: string): Promise&lt;void&gt; {
    const deleted = await this.db.delete(notes).where(this.owned(ownerId, id)).returning({ id: notes.id });
    if (deleted.length === 0) {
      notFound();
    }
  }

  private owned(ownerId: string, id: string) {
    return and(eq(notes.id, id), eq(notes.ownerId, ownerId));
  }
}</code></pre>
<p>소유자는 읽음 후에 검사하는 대신 각 문 <code>WHERE</code> 항목의 일부이므로 체크와 쓰기 사이에 창문을 잊지 않고도 아무것도 없습니다. 다른 사람이 404를 얻는 것은, 존재하지 않는 주와 동일한 대답, 어떤 사람이 사용중인지 말하지 않는.</p>
<p>컨트롤러는 <code>@CurrentUser('id')</code>과 서명된 사용자 ID를 전달합니다.</p>
<pre data-lang='typescript title="src/notes/notes.controller"'><code>import { CurrentUser } from '@nestjs/authentication';
// ...

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  findAll(@CurrentUser('id') userId: string, @Query({ schema: listNotesQuerySchema }) query: ListNotesQuery) {
    return this.notesService.findAll(userId, query);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', noteId) id: string) {
    return this.notesService.findOne(userId, id);
  }

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
    return this.notesService.create(userId, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser('id') userId: string,
    @Param('id', noteId) id: string,
    @Body({ schema: updateNoteSchema }) dto: UpdateNoteDto,
  ) {
    return this.notesService.update(userId, id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('id', noteId) id: string) {
    return this.notesService.remove(userId, id);
  }
}</code></pre>
<p>애플리케이션을 재시작합니다. 시작시, 모듈은 프로바이더 체인을 로그하고 새로 고침 토큰이 살고있는 곳을 기록합니다.</p>
<pre data-lang="bash"><code>LOG [AuthenticationModule] AuthenticationRegistry: providers JwtAuth
LOG [AuthenticationModule] AuthenticationStorage: DrizzleRefreshTokenStore (refreshTokens)</code></pre>
<p>토큰없이 요청은 API가 받아 들여지는 것을 말한다 401를 얻습니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/notes
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="notes"
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>로그인. 응답은 토큰을 운반 (이내와 아래):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"6fUCXRhy1e5O-3wb...","expiresIn":900}</code></pre>
<p>노트에 대한 액세스 토큰을 사용합니다.</p>
<pre data-lang="bash"><code>$ TOKEN=eyJhbGciOiJIUzI1NiIs...
$ curl localhost:3000/notes -H "Authorization: Bearer $TOKEN" --json '{"title":"Ship the guide"}'
{"id":"30694f2b-551c-40ab-b0ed-f789acd6381b","ownerId":"43bec047-ad99-4c34-b3e7-3f415127213d","title":"Ship the guide","body":"","createdAt":"2026-11-19T19:57:21.213Z","updatedAt":"2026-11-19T19:57:21.213Z"}
$ curl localhost:3000/me -H "Authorization: Bearer $TOKEN"
{"id":"43bec047-ad99-4c34-b3e7-3f415127213d","email":"ada@example.com","createdAt":"2026-11-19T19:57:21.095Z"}</code></pre>
<p>Ada의 메모에 404을 얻고 빈 목록이 두 번째 사용자. 액세스 토큰이 만료되면 클라이언트는 새로운 토큰을 거래합니다. 동일한 새로 고침 토큰을 사용하여 두 번 가족을 재개, 심지어 성공자가 작동 중지합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/token/refresh --json '{"refreshToken":"6fUCXRhy1e5O-3wb..."}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"6CnPc_hiBJUwDubp...","expiresIn":900}
$ curl localhost:3000/auth/token/refresh --json '{"refreshToken":"6fUCXRhy1e5O-3wb..."}'
{"message":"Refresh token reused","error":"Unauthorized","statusCode":401}
$ curl localhost:3000/auth/token/refresh --json '{"refreshToken":"6CnPc_hiBJUwDubp..."}'
{"message":"Refresh token invalid","error":"Unauthorized","statusCode":401}</code></pre>
<p>탬퍼 또는 만료 된 액세스 토큰은 RFC 6750과 같이 클라이언트에게 왜 말한 401을 가져옵니다.</p>
<pre data-lang="bash"><code>WWW-Authenticate: Bearer realm="notes", error="invalid_token", error_description="invalid signature"</code></pre>
<h2 id="rate-limit-sign-in">Rate-limit sign-in</h2>
<p>서버 답변으로 패스워드를 시도하는 스크립트를 중지하지 않습니다. <a href="#/security/rate-limiting">@nestjs/throttler</a> 제한 요청 속도:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/throttler</code></pre>
<p>IP 주소 당 한도는 서명 인에 너무 조악합니다. 한 사무실이나 캐리어 주소 뒤에 사용자는 그것을 공유합니다. 인증 챕터로 두 개의 throttler 정의를 사용합니다. <code>default</code>은 모든 경로에 IP 주소 당 계산, 그리고 <code>account</code>는 이메일 당 계산 및 요청 신체는 <code>account</code>를 이름: <a href="#/security/rate-limiting#multiple-throttler-definitions">↗ throttler definitions</a> <a href="#/security/authentication#rate-limit-sign-in">↗ authentication chapter</a></p>
<pre data-lang='typescript title="src/auth/account-email.ts"'><code>/** The address the request body names, trimmed, lowercased and in Unicode NFC, or \`''\`. */
export function accountEmail(req: { body?: { email?: unknown } }): string {
  const email = req.body?.email;
  return typeof email === 'string' ? email.trim().normalize('NFC').toLowerCase() : '';
}</code></pre>
<p>루트 모듈의 정의를 모두 등록, <code>ThrottlerGuard</code>과 글로벌 가드:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { accountEmail } from './auth/account-email.js';
// ...

@Module({
  imports: [
    // ...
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
    NotesModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<p>throttler의 가드는 루트 모듈에 등록되어 있으므로 인증 가드 전에 실행되며, 제한에 대한 추측 된 토큰 수를 요청합니다. 로그인 경로가 꽉 찼습니다.</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { SkipThrottle, Throttle, hours, minutes } from '@nestjs/throttler';
// ...

@SkipThrottle({ account: true })
@Throttle({ default: { limit: 10, ttl: hours(1) } })
@Post('sign-up')
// ...

@Throttle({
  default: { limit: 30, ttl: minutes(15) },
  account: { limit: 5, ttl: minutes(15) },
})
@Post('token')
// ...</code></pre>
<p>로그인하여 새 주소를 매번 이름을 입력하므로 <code>account</code> 제한을 건너 IP 주소로 제한됩니다. 한 <code>account</code>에 대한 다섯 가지 잘못된 암호가 발생하면 여섯 번째 시도는 429을 얻고 다른 계정은 여전히 같은 주소에서 서명 할 수 있습니다.</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/token --json '{"email":"dave@example.com","password":"guess 6"}'
HTTP/1.1 429 Too Many Requests
Retry-After-account: 900
{"statusCode":429,"message":"ThrottlerException: Too Many Requests"}</code></pre>
<blockquote>
<p><strong>Hint</strong> throttler는 기본적으로 메모리에 카운트하므로 모든 인스턴스는 자체에 계산합니다. 1개 이상의 인스턴스를 사용하면 Redis와 같은 공유 저장소를 사용합니다. 로드밸런서 뒤에, <code>trustProxy</code> 옵션을 <code>NodeAdapter</code> (NO 어댑터 옵션 참조)로 전달하므로 추적기는 프록시보다는 클라이언트의 주소를 참조합니다. <a href="#/security/rate-limiting#storages">↗ storage</a> <a href="#/http/performance#node-adapter-options">↗ Node adapter options</a></p>
</blockquote>
<h2 id="set-security-headers-and-cors">보안 헤더와 CORS를 설정한다.</h2>
<p>두 가지 설정은 브라우저 호출에 API의 가장자리에 속합니다. 보안 헤더는 브라우저가 페이지를 프레임에 혼란과 같은 보호를 켜거나 응답의 내용 유형을 추측하는 것을 말합니다. CORS는 웹 사이트 스크립트가 방문자의 브라우저에서 API를 호출하고 답변을 읽을 수 있다고 결정합니다.</p>
<p><code>app.useSecurityHeaders()</code>, v12.1 이후 Nest로 내장 된 헤더 헬멧을 보내, 기본적으로, 패키지가 필요하지 않습니다 (<a href="#/security/helmet">보안 헤더</a> 참조). 애플리케이션을 만들기 후에 그것을 바로 호출, 그래서 그 헤더는 모든 응답에, 포함 된 오류. CORS는 구성에서 기원을 취합니다. <a href="https://helmetjs.github.io/">↗ Helmet</a></p>
<pre data-lang='typescript title="src/main.ts"'><code>// ...

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
});
app.useSecurityHeaders();
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p>원래는 URL 목록으로 변환하는 comma-separated 변수이며, URL이 아닌 경우 시작시 재출산됩니다.</p>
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
<p><code>.env</code>의 웹 앱의 기원을 나열하십시오.</p>
<pre data-lang="bash"><code>CORS_ORIGINS=https://app.example.com</code></pre>
<ul>
<li><code>origin</code>은 기본적으로 허용되지 않습니다. <code>origin</code>없이 호출 된 <code>enableCors()</code>는 <code>Access-Control-Allow-Origin: *</code>로 모든 웹 사이트를 답변하므로 서명 된 사용자 방문이 브라우저에서 API를 호출하고 답변을 읽을 수 있습니다 (<a href="#/security/cors#default-allowed-origins">기본 허용 된 기원</a> 참조). 빈 목록으로, 웹 사이트가 할 수 없습니다. <code>curl</code>, 모바일 앱 및 기타 서버는 CORS가 브라우저에 의해 시행되기 때문에 영향을받지 않습니다.</li>
<li><code>credentials</code> 옵션이 없습니다. 웹 앱이 <code>Authorization</code> 헤더 자체에 전송되는 Bearer 토큰과 API 인증. 쿠키 및 <code>credentials: true</code>가 함께 진행되는 것은 포함되지 않습니다.</li>
<li><strong>Swagger UI가 작동을 유지한다.</strong> 그것은 애플리케이션에서 스크립트와 스타일 시트를로드, 기본 <code>Content-Security-Policy</code> 허용. 어디에서나 일반 HTTP를 통해 제공하지만 <code>localhost</code>, 비록, 그것의 자산은 HTTPS로 업그레이드되고로드 실패; <a href="#/security/helmet#swagger-ui-and-graphql-ides">Swagger UI와 GraphQL IDE</a>를 참조하십시오.</li>
</ul>
<p>모든 응답은 이제 헤더를 운반 (몇몇몇 여기에 부적합):</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/health/live
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
Referrer-Policy: no-referrer
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
...</code></pre>
<p>브라우저는 <code>Authorization</code> 헤더를 가진 크로스 리긴 <code>PATCH</code> 전에 요청합니다. 목록인 기원은 다음과 같은 답을 얻습니다.</p>
<pre data-lang="bash"><code>$ curl -i -X OPTIONS localhost:3000/notes -H "Origin: https://app.example.com" -H "Access-Control-Request-Method: PATCH" -H "Access-Control-Request-Headers: authorization,content-type"
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Vary: Origin, Access-Control-Request-Headers
Access-Control-Allow-Methods: GET,HEAD,PUT,PATCH,POST,DELETE
Access-Control-Allow-Headers: authorization,content-type</code></pre>
<p>다른 기원은 <code>Access-Control-Allow-Origin</code> 헤더가 없으므로 브라우저는 요청을 보낼 것을 거부합니다.</p>
<pre data-lang="bash"><code>$ curl -i -X OPTIONS localhost:3000/notes -H "Origin: https://evil.example" -H "Access-Control-Request-Method: PATCH" -H "Access-Control-Request-Headers: authorization"
HTTP/1.1 204 No Content
Vary: Origin, Access-Control-Request-Headers
Access-Control-Allow-Methods: GET,HEAD,PUT,PATCH,POST,DELETE
Access-Control-Allow-Headers: authorization</code></pre>
<h2 id="describe-the-api-with-openapi">OpenAPI와 API</h2>
<p><a href="#/openapi/introduction">@nestjs/swagger</a>은 컨트롤러에서 OpenAPI 문서를 생성합니다. Zod 4.2 이상 JSON Schema 자체를 노출, 그래서 요청 기관 및 쿼리 매개 변수는 설정할 아무것도와 함께, 유효한 동일한 스키마에서 온다 (표준 스키마 참조): <a href="#/openapi/introduction#standard-schema-zod-valibot">↗ Standard Schema</a></p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/swagger</code></pre>
<p>문서 작성 및 <code>main.ts</code>에서 Swagger UI를 제공합니다. <code>addSecurityRequirements('bearer')</code>는 API가 어떻게 동작하는지 곰기 토큰을 필요로 하는 모든 작업이 선언합니다. 인증 가드는 글로벌이며, <code>@Public()</code>가 뚜렷하게 표시된 경로만 건너갑니다.</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// ...

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
});
app.useSecurityHeaders();
// ...

const document = new DocumentBuilder()
  .setTitle('Notes API')
  .setVersion('1.0')
  .addBearerAuth()
  .addSecurityRequirements('bearer')
  .build();
SwaggerModule.setup('docs', app, () =&gt; SwaggerModule.createDocument(app, document));</code></pre>
<p>Swagger는 <code>@Public()</code>에 대해 알고 있지 않습니다. 그래서 공공 노선을 표시하십시오. 빈 요구 사항이있는 <code>@ApiSecurity()</code>는 OpenAPI를 작동이 인증이 필요없고 Swagger UI는 다음과 같은 자물쇠를 보여줍니다.</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { ApiSecurity } from '@nestjs/swagger';
// ...

@Public()
@ApiSecurity({})
@Controller('auth')
export class AuthController {
  // ...
}</code></pre>
<p>Swagger UI는 <code>http://localhost:3000/docs</code>, <code>http://localhost:3000/docs-json</code> 문서에 있습니다. 저자의 밑에 토큰을 입력하고 Swagger UI는 1개를 필요로 하는 각 요구로 그것을 보냅니다. <code>POST /notes</code> 몸은 Zod 스키마가, 변환됩니다:</p>
<pre data-lang="json"><code>{
  "type": "object",
  "properties": {
    "title": { "type": "string", "minLength": 1, "maxLength": 200 },
    "body": { "default": "", "type": "string", "maxLength": 10000 }
  },
  "required": ["title"]
}</code></pre>
<h2 id="add-health-checks">상태 검사를 추가합니다.</h2>
<p>컨테이너 플랫폼은 두 가지 질문을합니다 : 프로세스가 살아 있으며 지금 요청을 제공 할 수 있습니다. <a href="#/reliability/terminus">@nestjs/terminus</a> 답변 모두 :</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/terminus</code></pre>
<p>Terminus는 Drizzle에 대한 표시가 없습니다. 그래서 readiness 체크는 사용자 정의 표시기를 통해 쿼리를 실행합니다. <a href="#/reliability/terminus#custom-health-indicator">↗ custom indicator</a></p>
<pre data-lang='typescript title="src/health/database.health"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { HealthIndicatorService } from '@nestjs/terminus';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class DatabaseHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(async () =&gt; {
        await this.db.execute(sql\`select 1\`);
      })
      .withTimeout('1s');
  }
}</code></pre>
<p>컨트롤러는 두 개의 체크, 공공 및 외부 속도 제한을 노출:</p>
<pre data-lang='typescript title="src/health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { ApiSecurity } from '@nestjs/swagger';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';
import { SkipThrottle } from '@nestjs/throttler';
import { DatabaseHealthIndicator } from './database.health.js';

@Public()
@ApiSecurity({})
@SkipThrottle()
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly database: DatabaseHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.database.isHealthy('database')]);
  }
}</code></pre>
<p>건강 모듈은 Terminus를 가져오기하고 지표를 제공합니다.</p>
<pre data-lang='typescript title="src/health/health.module"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health.js';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [DatabaseHealthIndicator],
})
export class HealthModule {}</code></pre>
<p><code>HealthModule</code>을 <code>AppModule</code>의 가져오기에 추가합니다. 체크는 공개되고, 비율 제한을 건너 뛰기 때문에 플랫폼은 매 몇 초마다 호출합니다. liveness check는 데이터베이스를 볼 수 없습니다. 재시작이 수리되지 않았습니다. 데이터베이스가 응답 중지되면, readiness 체크는 1초 시간 내에 실패하며, 플랫폼은 다시 전달할 때까지 인스턴스로 트래픽을 전송합니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/health/ready
{"status":"ok","info":{"database":{"responseTime":2,"status":"up"}},"error":{},"details":{"database":{"responseTime":2,"status":"up"}}}
$ docker pause notes-db
$ curl -i localhost:3000/health/ready
HTTP/1.1 503 Service Unavailable
{"status":"error","info":{},"error":{"database":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}},"details":{"database":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}}}
$ docker unpause notes-db</code></pre>
<h2 id="log-in-json">JSON에 로그</h2>
<p>개발에서 Nest의 logger는 읽기 쉬운 라인을 작성합니다. 프로덕션에서 플랫폼은 프로세스가 stdout에 쓰기를 수집하고, 로그 검색은 모든 라인이 JSON 객체가 레벨, 컨텍스트 또는 어떤 필드에 의해 필터 할 수 있을 때 훨씬 더 유용합니다. Nest's <code>ConsoleLogger</code>은 JSON 자체를 작성합니다. (Jack logging 참조): <a href="#/application/logger#json-logging">↗ JSON logging</a></p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
// ...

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
app.useSecurityHeaders();
// ...</code></pre>
<ul>
<li>logger는 <code>ConfigModule</code> 이전에 생성되어 <code>.env</code>를 읽습니다. 따라서 <code>NODE_ENV</code>를 프로세스 환경에서 읽습니다. 이는 플랫폼이 생산에 설정되는 곳입니다.</li>
<li><code>redact</code>은 안전망입니다. 이 이름 중 하나가 있는 속성은 로그인 객체에 나타나는 반면, 어떤 깊이와 어떤 문자의 경우, 그 값은 <code>"[REDACTED]"</code>로 작성됩니다. 누군가가 전체 요청 신체 또는 헤더를 기록하고, 암호 및 토큰은 로그에서 유지. 그것은 객체를 다루지 않습니다 : 메시지 자체는 그것이 인쇄되므로 비밀을 끊지 마십시오 (<a href="#/application/logger#redacting-sensitive-values">Redacting 민감한 값</a>을 참조하십시오).</li>
</ul>
<p>로그인할 가치가 있습니다: 실패한 로그인, 구조화된 파라m로 주소와 메시지가 아닙니다:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { Body, Controller, HttpCode, Logger, Post, UnauthorizedException } from '@nestjs/common';
// ...

export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  // ...
  async token(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      this.logger.warn('Sign-in failed', { email: body.email });
      throw new UnauthorizedException('Invalid email or password');
    }
    // ...
  }
}</code></pre>
<p>개발의 잘못된 암호:</p>
<pre data-lang="bash"><code>WARN [AuthController] Sign-in failed { email: 'ada@example.com' }</code></pre>
<p><code>NODE_ENV=production</code>과 같은 생산:</p>
<pre data-lang="json"><code>{"level":"warn","pid":19998,"timestamp":1795163181664,"message":"Sign-in failed","context":"AuthController","params":{"email":"ada@example.com"}}</code></pre>
<p>로그인 검색은 이제 주소 당 실패한 서명을 계산할 수 있습니다. 이는 속도 제한에도 불구하고 한 계정에서 누군가 추측하는 방법을 알 수 있습니다. <a href="#/observability/overview">NestJS Observe</a>가 설치되어 있는 각 라인은 요청의 추적 ID를 운반합니다. (제작에서 로깅 참조). <a href="#/application/logger#logging-in-production">↗ Logging in production</a></p>
<h2 id="test-it">테스트</h2>
<p>종료 테스트는 실제 <code>AppModule</code>을 두 가지 변경으로 부팅합니다. 데이터베이스는 <a href="https://pglite.dev">PGlite</a>, PostgreSQL은 WebAssembly에 컴파일되어 실제 마이그레이션이 적용되므로 테스트는 서버가 필요하지 않습니다. <code>PasswordHasher</code>는 기본 1이 목적에 따라 수백 밀리 초와 128 MiB의 메모리를 가지고 있기 때문에 저렴 한 암호화 비용을 사용합니다. 테스트는 표준 Nest 프로젝트의 가장 빠른 설정을 사용하며, Node 어댑터가 제공하는 <code>app.inject()</code>와 요청을 보내므로, 듣는 서버가 필요하지 않습니다.</p>
<pre data-lang="bash"><code>$ npm i --save-dev @nestjs/testing vitest vite @electric-sql/pglite</code></pre>
<p>테스트 구성은 애플리케이션을 제공합니다. 그것은 시작에서 검증 된 환경을:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
    },
  },
});</code></pre>
<p>테스트는 토큰없이 요청을 커버, 소유자 만보고 메모, 새로 고침 작업을 수행 :</p>
<pre data-lang='typescript title="test/notes.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { AppModule } from '../src/app.module.js';

describe('Notes API (e2e)', () =&gt; {
  const pglite = new PGlite(); // PostgreSQL in-process: no server to start
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    const db = drizzle({ client: pglite });
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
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

  afterAll(async () =&gt; {
    await app.close();
    await pglite.close();
  });

  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
    });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ accessToken: string; refreshToken: string }&gt;();
  }

  it('rejects requests without a token', async () =&gt; {
    const res = await app.inject({ method: 'GET', url: '/notes' });
    expect(res.statusCode).toBe(401);
  });

  it('creates, updates and lists notes for their owner only', async () =&gt; {
    const ada = await signUp('ada@example.com');
    const bob = await signUp('bob@example.com');
    const asAda = { authorization: \`Bearer \${ada.accessToken}\` };
    const asBob = { authorization: \`Bearer \${bob.accessToken}\` };

    const created = await app.inject({
      method: 'POST',
      url: '/notes',
      headers: asAda,
      payload: { title: 'Buy milk', body: '2 litres' },
    });
    expect(created.statusCode).toBe(201);
    const { id } = created.json&lt;{ id: string }&gt;();

    const nulled = await app.inject({ method: 'PATCH', url: \`/notes/\${id}\`, headers: asAda, payload: { title: null } });
    expect(nulled.statusCode).toBe(400);

    const renamed = await app.inject({ method: 'PATCH', url: \`/notes/\${id}\`, headers: asAda, payload: { title: 'Buy oat milk' } });
    expect(renamed.json()).toMatchObject({ title: 'Buy oat milk', body: '2 litres' });

    const stolen = await app.inject({ method: 'GET', url: \`/notes/\${id}\`, headers: asBob });
    expect(stolen.statusCode).toBe(404);
    const bobsList = await app.inject({ method: 'GET', url: '/notes', headers: asBob });
    expect(bobsList.json()).toEqual([]);
  });

  it('rotates refresh tokens and revokes the family on reuse', async () =&gt; {
    const { refreshToken } = await signUp('carol@example.com');
    const refresh = (token: string) =&gt;
      app.inject({ method: 'POST', url: '/auth/token/refresh', payload: { refreshToken: token } });

    const first = await refresh(refreshToken);
    expect(first.statusCode).toBe(200);
    const successor = first.json&lt;{ refreshToken: string }&gt;().refreshToken;

    expect((await refresh(refreshToken)).statusCode).toBe(401); // reused: the family is revoked
    expect((await refresh(successor)).statusCode).toBe(401);
  });
});</code></pre>
<p>PGlite는 단일 연결이있어 두 가지 요청은 절대로 경주하지 않습니다. 새로 만들기 저장소의 보증은 경주에 관한 것입니다., 그래서 실제 PostgreSQL 서버에서 저장 자체를 테스트, 연결 풀, 경우 <code>@nestjs/authentication/testing</code> 제공. <code>concurrent: true</code>는 병렬을 1 개의 토큰으로 새로 고침하여 읽고 쓰기가 실패합니다.</p>
<pre data-lang='typescript title="test/refresh-token.store.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { DrizzleRefreshTokenStore } from '../src/auth/drizzle-refresh-token.store.js';

// A real PostgreSQL with a pool, where parallel calls really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('DrizzleRefreshTokenStore', () =&gt; {
  const pool = new Pool({ connectionString: url });
  const db = drizzle({ client: pool });

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  });
  afterAll(() =&gt; pool.end());

  /** The store on an empty table, registered nowhere: the suite builds its own registry. */
  async function emptyStore() {
    await pool.query('TRUNCATE refresh_tokens');
    return { refreshTokens: new DrizzleRefreshTokenStore(db, new AuthenticationStorage()) };
  }

  for (const c of authenticationStoreContract(emptyStore, { contracts: ['refreshTokens'], concurrent: true })) {
    it(c.name, c.run);
  }
});</code></pre>
<p><code>package.json</code>에 스크립트를 추가하고, 자신의 데이터베이스에 대해 실행 (점포 테스트는 테이블을 truncates):</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>테스트 데이터베이스를 한 번 만들고, 두 파일을 실행:</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -c "CREATE DATABASE notes_test"
$ TEST_DATABASE_URL=postgres://postgres:notes@localhost:5432/notes_test npm run test:e2e

 Test Files  2 passed (2)
      Tests  8 passed (8)</code></pre>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><code>NODE_ENV</code>을 <code>production</code>로 설정하십시오. 인증 모듈은 한 프로세스의 메모리에 토큰을 유지하지 않고 저장을 사용하지 않는 기능을 사용하여 시작을 거부합니다.</li>
<li>플랫폼의 비밀 저장소에 <code>JWT_SECRET</code>을 유지, 실행 시간에 주입, 이미지 또는 헌신 <code>.env</code> 파일에. 어떤 사용자가 토큰을 서명 할 수 있는 사람은 누구.</li>
<li><code>drizzle-kit migrate</code>을 릴리스 단계로 실행, 새 버전 시작 전에, 시작의 모든 인스턴스에서.</li>
<li><code>CORS_ORIGINS</code>을 웹 앱의 기원으로 설정하면, 계획 (<code>https://</code>)과 경로가 없습니다. 브라우저가 API를 호출하지 않으면 빈 상태로 남겨두십시오.</li>
<li>JSON 로그를 플랫폼의 로그 드라이버와 함께 수집, 오히려 프로세스에서 파일을 작성하는 것보다.</li>
<li>throttler에 대한 공유 저장소를 사용하면 한 가지 이상의 인스턴스를 실행하고 <code>trustProxy</code>을 <code>NodeAdapter</code>로 전달합니다.</li>
<li><strong>scrypt에 대한 서버 크기.</strong> 기본 비용의 각 해시에는 128 MiB를 사용하며, libuv 스레드 풀에 (4개의 스레드를 설정하지 않는 경우 <code>UV_THREADPOOL_SIZE</code>)을 사용합니다. 로그인 파열은 서로 뒤에 큐; throttler 그들을 경계.</li>
<li>상태 검사에서 플랫폼의 조사를 포인트: <code>/health/live</code>의 생동감, <code>/health/ready</code>의 읽음. Shutdown Hooks는 on이므로 배포의 <code>SIGTERM</code>는 서버와 풀을 프로세스 종료하기 전에 닫습니다.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 지연 및 실패율과 경로 당 요청을 기록하며 SQL 쿼리와 각 것을 추적하고 결함으로 분류되지 않은 오류가 새 것이 나타납니다 (실험 모니터링 참조). Shutdown Hooks는 위에, 그래서 SDK는 배포의 <code>SIGTERM</code>에 마지막 배치를 보냅니다. <a href="#/observability/error-monitoring">↗ 오류 모니터링</a></li>
<li>암호 재설정 또는 도난 방지 장치가 종료되는 것을 결정하십시오. <code>TokenService.revokeAll()</code>는 사용자가 새로 고침 토큰을 수정하고 15 분 이내에 이미 발급 된 액세스 토큰을 공개합니다.</li>
</ul>
<p>인증 챕터의 체크리스트는 API가 웹 앱, 이메일 검증 또는 두 요인 인증을 위한 세션을 추가할 때 나머지를 다룹니다. <a href="#/security/authentication#production-checklist">↗ authentication chapter's checklist</a></p>
<h2 id="whats-next">다음의 설명입니다.</h2>
<p>API는 대부분의 생산 APIs 필요성을 가지고 있으며 각 챕터에서 각 씩 성장할 수 있습니다.</p>
<ul>
<li>사용자의 비밀번호를 재설정하고 이메일 주소를 확인: <a href="#/security/authentication#verify-email-addresses">인증</a>.</li>
<li>기록 당 검사된 권한과 함께 메모를 공유: 권한. <a href="#/security/authorization">↗ 인가</a></li>
<li>이<a href="#/application/mail">메일</a>, 또는 배경에서 작업을 실행: 메일 및 <a href="#/application/queues">큐</a>.</li>
<li>프로덕션에서 무엇을, 요청으로 요청: <a href="#/observability/overview">Observability</a>.</li>
<li>동일한 기반 구축: 전자 상거래 백엔드, 멀티텐트 SaaS 백엔드, 프로젝트 관리 API, <a href="#/tutorials/realtime-chat">실시간 채팅 백엔드</a>, <a href="#/tutorials/booking-system">예약 시스템</a>, 이메일 및 배경 작업, <a href="#/tutorials/file-uploads">파일 업로드 서비스</a>, 또는 <a href="#/tutorials/ai-chat-backend">AI 채팅 백엔드</a>. <a href="#/tutorials/ecommerce-backend">↗ e-commerce backend</a> <a href="#/tutorials/multi-tenant-saas">↗ multi-tenant SaaS backend</a> <a href="#/tutorials/project-management-api">↗ project-management API</a> <a href="#/tutorials/background-jobs">↗ emails and background jobs</a></li>
</ul>
`,
  en: `<p>Build a production-ready REST API with JWT authentication in Node.js and TypeScript with NestJS and PostgreSQL, from one file to a deployable app.</p>
<p>The API stores personal notes. Users sign up with an email and a password, get a short-lived JWT access token and a rotating refresh token, and read and write only their own notes. Each building block has its own chapter in this documentation; this tutorial puts them together in the order a real project needs them, and links to the chapter whenever you want the details.</p>
<p>By the end, the API will:</p>
<ul>
<li>Validate every request body, query string and route parameter with <a href="https://zod.dev/">Zod</a> schemas, which also type the handlers.</li>
<li>Sign users in with <a href="#/security/authentication"><code>@nestjs/authentication</code></a>: passwords hashed with scrypt, HS256 access tokens, and refresh tokens that rotate on every use and revoke their whole family when one is reused.</li>
<li>Keep users, notes and refresh tokens in PostgreSQL, through <a href="#/data/drizzle">Drizzle</a>.</li>
<li>Refuse to start when its configuration is missing or malformed.</li>
<li>Limit how fast anyone can guess passwords.</li>
<li>Send security headers with every response, and accept browser requests only from the origins you list.</li>
<li>Describe itself in an OpenAPI document, with Swagger UI.</li>
<li>Answer liveness and readiness checks, and shut down cleanly on <code>SIGTERM</code>.</li>
<li>Write its logs as JSON in production, with passwords and tokens masked.</li>
<li>Run end-to-end tests without a database server.</li>
</ul>
<p>These are the endpoints, and the section that adds each one:</p>
<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Section</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET /notes</code>, <code>GET /notes/:id</code>, <code>POST /notes</code>, <code>PATCH /notes/:id</code>, <code>DELETE /notes/:id</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#start-with-one-file">Start with one file</a></td>
</tr>
<tr>
<td><code>POST /auth/sign-up</code>, <code>POST /auth/token</code>, <code>POST /auth/token/refresh</code>, <code>POST /auth/token/revoke</code>, <code>GET /me</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">Sign users in with JWTs</a></td>
</tr>
<tr>
<td><code>GET /docs</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#describe-the-api-with-openapi">Describe the API with OpenAPI</a></td>
</tr>
<tr>
<td><code>GET /health/live</code>, <code>GET /health/ready</code></td>
<td><a href="#/tutorials/rest-api-jwt-authentication#add-health-checks">Add health checks</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-rest-api-jwt-authentication">nestjs/example-rest-api-jwt-authentication</a>, with its tests and a CI workflow.</p>
</blockquote>
<p>You need Node.js 22 or later, and a PostgreSQL server for the second section onwards.</p>
<h2 id="start-with-one-file">Start with one file</h2>
<p>Create the project with the <a href="#/cli/overview">Nest CLI</a>. <code>--minimal</code> generates an application whose code is a single file, <code>src/main.ts</code> (see <a href="#/cli/usages#one-file-projects">One-file projects</a>). It also installs the <a href="#/observability/sdk">NestJS Observe SDK</a>, <code>@nestjs/observe</code>, and wires it into that file; the application's own files keep it:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new notes-api --minimal
$ cd notes-api</code></pre>
<p>Install the <a href="#/http/performance#node-adapter">Node adapter</a>, which runs Nest directly on <code>node:http</code> and is the fastest of the three, and Zod. The Express adapter that the CLI installed is no longer needed:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/platform-node zod
$ npm uninstall @nestjs/platform-express @types/express</code></pre>
<p>Replace <code>src/main.ts</code> with the first version of the API. It keeps notes in memory for now:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { randomUUID } from 'node:crypto';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Injectable,
  NotFoundException,
  Param,
  Patch,
  Post,
  StandardSchemaValidationPipe,
} from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { createObserveModule } from '@nestjs/observe';
import { NodeAdapter } from '@nestjs/platform-node';
import { z } from 'zod';

const { ObserveModule, ObserveInstrument } = createObserveModule();

const title = z.string().trim().min(1).max(200);
const body = z.string().max(10_000);

const createNoteSchema = z.object({ title, body: body.default('') });
type CreateNoteDto = z.infer&lt;typeof createNoteSchema&gt;;

// Every field optional, none nullable: a null title is a 400.
const updateNoteSchema = z.object({ title, body }).partial();
type UpdateNoteDto = z.infer&lt;typeof updateNoteSchema&gt;;

interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
class NotesService {
  private readonly notes = new Map&lt;string, Note&gt;();

  findAll(): Note[] {
    return [...this.notes.values()];
  }

  findOne(id: string): Note {
    const note = this.notes.get(id);
    if (!note) {
      throw new NotFoundException();
    }
    return note;
  }

  create(dto: CreateNoteDto): Note {
    const now = new Date();
    const note: Note = { id: randomUUID(), ...dto, createdAt: now, updatedAt: now };
    this.notes.set(note.id, note);
    return note;
  }

  update(id: string, dto: UpdateNoteDto): Note {
    const note = this.findOne(id);
    Object.assign(note, dto, { updatedAt: new Date() });
    return note;
  }

  remove(id: string): void {
    if (!this.notes.delete(id)) {
      throw new NotFoundException();
    }
  }
}

const noteId = { schema: z.uuid() };

@Controller('notes')
class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  findAll() {
    return this.notesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', noteId) id: string) {
    return this.notesService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
    return this.notesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', noteId) id: string, @Body({ schema: updateNoteSchema }) dto: UpdateNoteDto) {
    return this.notesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', noteId) id: string) {
    this.notesService.remove(id);
  }
}

const app = await NestFactory.create(
  {
    imports: [
      ObserveModule.forRoot({
        // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
        appKey: process.env.OBSERVE_APP_KEY ?? '',
        appSecret: process.env.OBSERVE_APP_SECRET ?? '',
        serviceId: 'notes-api',
      }),
    ],
    controllers: [NotesController],
    providers: [NotesService],
  },
  new NodeAdapter(),
  { instrument: ObserveInstrument },
);
app.useGlobalPipes(new StandardSchemaValidationPipe());
await app.listen(process.env.PORT ?? 3000);</code></pre>
<ul>
<li>There's no module class: <code>NestFactory.create()</code> takes the root module's metadata directly (see <a href="#/modules#root-module-from-metadata">Root module from metadata</a>). The class comes back in the next section, when the application has modules of its own to import. With an adapter, the application options, <code>instrument</code> among them, are the third argument.</li>
<li><code>StandardSchemaValidationPipe</code> validates every parameter that declares a <code>schema</code>, with Zod or any other <a href="https://standardschema.dev/">Standard Schema</a> library, and passes the schema's output to the handler, so <code>body</code> defaults to an empty string and <code>title</code> arrives trimmed. Each schema's inferred type is the parameter's type, so there are no DTO classes to keep in sync. See <a href="#/application/validation#schema-based-validation">Schema-based validation</a>.</li>
<li><code>updateNoteSchema</code> is built from the same field schemas, not with <code>createNoteSchema.partial()</code>. Zod still applies a default inside <code>partial()</code>, so a <code>PATCH</code> that only renames a note would reset its body to the empty string.</li>
<li>Optional fields aren't nullable. A <code>PATCH</code> with a <code>null</code> title gets a 400, rather than reaching the database's <code>NOT NULL</code> constraint as a 500.</li>
</ul>
<p>Start the application, and try it from another terminal (<code>--json</code>, curl 7.82 or later, sends a <code>POST</code> with a JSON body):</p>
<pre data-lang="bash"><code>$ npm run start:dev</code></pre>
<p>Create a note, then try a few requests that fail validation:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/notes --json '{"title":"Buy milk"}'
{"id":"d90a31d3-2df2-447d-8d5e-c2b2e241a8eb","title":"Buy milk","body":"","createdAt":"2026-11-19T19:42:46.765Z","updatedAt":"2026-11-19T19:42:46.765Z"}
$ curl localhost:3000/notes --json '{"title":""}'
{"message":["title: Too small: expected string to have &gt;=1 characters"],"error":"Bad Request","statusCode":400}
$ curl -X PATCH localhost:3000/notes/d90a31d3-2df2-447d-8d5e-c2b2e241a8eb --json '{"title":null}'
{"message":["title: Invalid input: expected string, received null"],"error":"Bad Request","statusCode":400}
$ curl localhost:3000/notes/not-a-uuid
{"message":["Invalid UUID"],"error":"Bad Request","statusCode":400}</code></pre>
<h2 id="store-notes-in-postgresql">Store notes in PostgreSQL</h2>
<p>The notes are lost on every restart. Move them to PostgreSQL, through <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a>, and read the database's URL from the environment with <a href="#/application/configuration"><code>@nestjs/config</code></a>:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/config @nestjs/drizzle drizzle-orm@rc pg
$ npm i --save-dev drizzle-kit@rc @types/pg</code></pre>
<p>For a local database, a container is enough:</p>
<pre data-lang="bash"><code>$ docker run -d --name notes-db -e POSTGRES_PASSWORD=notes -e POSTGRES_DB=notes -p 5432:5432 postgres:17</code></pre>
<p>Add its URL to a <code>.env</code> file in the project's root directory. <code>ConfigModule</code> loads the file at startup, and <code>drizzle-kit</code> reads it too:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:notes@localhost:5432/notes</code></pre>
<p>The file is getting long, so this is a good moment to give it some structure. Each part moves to a file of its own under <code>src/</code>, and the root module becomes a class again, because it now imports other modules:</p>
<div class="file-tree">
<div class="item">src</div>
<div class="children">
<div class="item">database</div>
<div class="children">
<div class="item">schema.ts</div>
</div>
<div class="item">notes</div>
<div class="children">
<div class="item">notes.controller.ts</div>
<div class="item">notes.module.ts</div>
<div class="item">notes.schemas.ts</div>
<div class="item">notes.service.ts</div>
</div>
<div class="item">app.module.ts</div>
<div class="item">config.ts</div>
<div class="item">main.ts</div>
</div>
</div>
<p>The configuration is a Zod schema too. <code>ConfigModule</code> validates the environment against it at startup, and serves the values the schema returns, so <code>PORT</code> is a number:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>The table, in Drizzle's schema language:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const notes = pgTable('notes', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
  updatedAt: at('updated_at').notNull().defaultNow(),
});

export type Note = typeof notes.$inferSelect;</code></pre>
<p>The schemas move to their own file. The list now takes a page size and an offset, with a cap, so no request reads the whole table:</p>
<pre data-lang='typescript title="src/notes/notes.schemas"'><code>import { z } from 'zod';

const title = z.string().trim().min(1).max(200);
const body = z.string().max(10_000);

export const createNoteSchema = z.object({ title, body: body.default('') });
export type CreateNoteDto = z.infer&lt;typeof createNoteSchema&gt;;

// Every field optional, none nullable: a null title is a 400.
// Not createNoteSchema.partial(): the default would reset \`body\` on every update.
export const updateNoteSchema = z.object({ title, body }).partial();
export type UpdateNoteDto = z.infer&lt;typeof updateNoteSchema&gt;;

export const listNotesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListNotesQuery = z.infer&lt;typeof listNotesQuerySchema&gt;;</code></pre>
<p>The service queries the database, which <code>@InjectDrizzle()</code> injects:</p>
<pre data-lang='typescript title="src/notes/notes.service"'><code>import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { desc, eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { notes, type Note } from '../database/schema.js';
import type { CreateNoteDto, ListNotesQuery, UpdateNoteDto } from './notes.schemas.js';

@Injectable()
export class NotesService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll({ limit, offset }: ListNotesQuery): Promise&lt;Note[]&gt; {
    return this.db
      .select()
      .from(notes)
      .orderBy(desc(notes.createdAt), desc(notes.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(id: string): Promise&lt;Note&gt; {
    const [note] = await this.db.select().from(notes).where(eq(notes.id, id));
    return note ?? notFound();
  }

  async create(dto: CreateNoteDto): Promise&lt;Note&gt; {
    const [note] = await this.db.insert(notes).values(dto).returning();
    return note;
  }

  async update(id: string, dto: UpdateNoteDto): Promise&lt;Note&gt; {
    // One statement, no read before the write: a concurrent DELETE can't be undone.
    const [note] = await this.db
      .update(notes)
      .set({ ...dto, updatedAt: new Date() })
      .where(eq(notes.id, id))
      .returning();
    return note ?? notFound();
  }

  async remove(id: string): Promise&lt;void&gt; {
    const deleted = await this.db.delete(notes).where(eq(notes.id, id)).returning({ id: notes.id });
    if (deleted.length === 0) {
      notFound();
    }
  }
}

function notFound(): never {
  throw new NotFoundException('Note not found');
}</code></pre>
<p><code>update()</code> and <code>remove()</code> find out whether the note exists from what the statement changed. A service that reads the row first and then saves it has a gap between the two, where another request can delete the note; the save would then write it back.</p>
<pre data-lang='typescript title="src/notes/notes.controller"'><code>import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import {
  createNoteSchema,
  listNotesQuerySchema,
  updateNoteSchema,
  type CreateNoteDto,
  type ListNotesQuery,
  type UpdateNoteDto,
} from './notes.schemas.js';
import { NotesService } from './notes.service.js';

const noteId = { schema: z.uuid() };

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  findAll(@Query({ schema: listNotesQuerySchema }) query: ListNotesQuery) {
    return this.notesService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', noteId) id: string) {
    return this.notesService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
    return this.notesService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', noteId) id: string, @Body({ schema: updateNoteSchema }) dto: UpdateNoteDto) {
    return this.notesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', noteId) id: string) {
    return this.notesService.remove(id);
  }
}</code></pre>
<p>The notes module registers the controller and the service:</p>
<pre data-lang='typescript title="src/notes/notes.module"'><code>import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';

@Module({
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}</code></pre>
<p>The root module registers the configuration, the database and the validation pipe. <code>DrizzleModule.forRootAsync()</code> reads the URL from <code>ConfigService</code>, opens a <code>pg</code> pool, and closes it when the application shuts down:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { envSchema, type Env } from './config.js';
import { NotesModule } from './notes/notes.module.js';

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
    NotesModule,
  ],
  providers: [{ provide: APP_PIPE, useClass: StandardSchemaValidationPipe }],
})
export class AppModule {}</code></pre>
<ul>
<li><strong><code>ObserveModule</code> comes first</strong> in <code>imports</code>, as the <a href="#/observability/sdk#quick-start">SDK's quick start</a> does: modules shut down in reverse order, so it stops last, and sends what the others recorded (see <a href="#/observability/sdk#shutdown">Shutdown</a>). <code>createObserveModule()</code> returns it with <code>ObserveInstrument</code>, which <code>main.ts</code> passes to Nest.</li>
<li><strong>The key pair is empty until you link the project.</strong> Without one, the SDK sends nothing, and says so at startup. <code>npx @nestjs/observe link</code> writes <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> into <code>.env</code>, and adds <code>--env-file .env</code> to the <code>start</code> scripts, so they're in the environment before <code>AppModule</code> is imported, when the SDK reads them: <code>ConfigModule</code> loads the file too late for that (see <a href="#/observability/sdk#linking-from-the-terminal">Linking from the terminal</a>). An empty value falls back to the environment, as the placeholders <code>nest new</code> writes do (see <a href="#/observability/sdk#reading-the-key-pair-from-the-environment">Reading the key pair from the environment</a>).</li>
</ul>
<p>The pipe moved from <code>main.ts</code> to an <code>APP_PIPE</code> provider. It still applies to every route, and it's now part of <code>AppModule</code>, so the end-to-end tests at the end of this tutorial get it too, without repeating the <code>main.ts</code> setup. <code>main.ts</code> imports <code>ObserveInstrument</code> from the root module, and passes it in the application options:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config.js';

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
});
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p><code>enableShutdownHooks()</code> makes the application close on <code>SIGTERM</code>, which is what a container platform sends on every deploy: the HTTP server stops accepting connections and the pool is closed. Without it, the process just ends.</p>
<p>Add a <code>drizzle.config.ts</code> to the project's root directory:</p>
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
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=notes
$ npx drizzle-kit migrate</code></pre>
<p>Restart the application. Notes now survive a restart, and a configuration error stops the application before it serves a request:</p>
<pre data-lang="bash"><code>$ DATABASE_URL=not-a-url npm run start
ERROR [ExceptionHandler] Error: Config validation error: DATABASE_URL: Invalid URL</code></pre>
<h2 id="sign-users-in-with-jwts">Sign users in with JWTs</h2>
<p>Anyone can read and change every note. Next, users sign up, sign in for tokens, and see only their own notes. <a href="#/security/authentication"><code>@nestjs/authentication</code></a> does the security-sensitive parts: hashing passwords, signing and verifying tokens, and rotating refresh tokens. It also registers a global guard, so every route requires a signed-in user unless you mark it public:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/authentication</code></pre>
<p>Add a signing secret to <code>.env</code>. It must be at least 32 bytes:</p>
<pre data-lang="bash"><code># Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>The configuration schema requires it:</p>
<pre data-lang='typescript title="src/config.ts"'><code>import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  // Signs the access tokens: at least 32 bytes.
  JWT_SECRET: z.string().min(32),
});

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>Three tables join the schema: the users, a <code>refresh_tokens</code> table for the package's refresh tokens, and an owner on every note:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { boolean, index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: at('created_at').notNull().defaultNow(),
});

export const notes = pgTable(
  'notes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    body: text('body').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
    updatedAt: at('updated_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('notes_owner_id_created_at_idx').on(table.ownerId, table.createdAt)],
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

export type Note = typeof notes.$inferSelect;</code></pre>
<p>Generate the migration and apply it. <code>owner_id</code> is required, and the notes you created in the previous section have no owner, so empty the table first (in development):</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -d notes -c "TRUNCATE notes"
$ npx drizzle-kit generate --name=users
$ npx drizzle-kit migrate</code></pre>
<h3 id="users">Users</h3>
<p>The package never reads your users table. It asks your code for a user, and your code decides what a user is:</p>
<pre data-lang='typescript title="src/users/user.ts"'><code>export interface User {
  id: string;
  email: string;
  createdAt: Date;
}</code></pre>
<p>The repository is the only code that sees password hashes. Everything it returns is a <code>User</code> without one, so a user can be returned from a route or logged without leaking the hash:</p>
<pre data-lang='typescript title="src/users/users.repository"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users } from '../database/schema.js';
import type { User } from './user.js';

const columns = { id: users.id, email: users.email, createdAt: users.createdAt };

/** Only \`User\` objects leave this class: password hashes stay inside. */
@Injectable()
export class UsersRepository {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  /** The new user, or \`null\` when the email is taken. */
  async create(email: string, passwordHash: string): Promise&lt;User | null&gt; {
    // One statement: two sign-ups with the same email can't both succeed.
    const [user] = await this.db
      .insert(users)
      .values({ email: normalize(email), passwordHash })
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

  async updatePasswordHash(id: string, passwordHash: string): Promise&lt;void&gt; {
    await this.db.update(users).set({ passwordHash }).where(eq(users.id, id));
  }
}

const normalize = (email: string) =&gt; email.trim().normalize('NFC').toLowerCase();</code></pre>
<p><code>GET /me</code> returns the signed-in user. <code>@CurrentUser()</code> injects the user that the authentication guard loaded for the request:</p>
<pre data-lang='typescript title="src/users/me.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from './user.js';

@Controller('me')
export class MeController {
  @Get()
  me(@CurrentUser() user: User) {
    return user;
  }
}</code></pre>
<p>The users module registers the controller and the repository, and exports the repository for the authentication code:</p>
<pre data-lang='typescript title="src/users/users.module"'><code>import { Module } from '@nestjs/common';
import { MeController } from './me.controller.js';
import { UsersRepository } from './users.repository.js';

@Module({
  controllers: [MeController],
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}</code></pre>
<p>Tell the package your user type once, and <code>@CurrentUser('id')</code> accepts only keys of <code>User</code>:</p>
<pre data-lang='typescript title="src/auth/auth-types.ts"'><code>import type { User } from '../users/user.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
  }
}</code></pre>
<h3 id="passwords-and-tokens">Passwords and tokens</h3>
<p><code>PasswordHasher</code> hashes passwords with scrypt from <code>node:crypto</code>, at the parameters OWASP recommends, on the libuv thread pool. A service wraps the two things the controller needs:</p>
<pre data-lang='typescript title="src/auth/credentials.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(email: string, password: string): Promise&lt;User&gt; {
    const user = await this.usersRepository.create(email, await this.passwordHasher.hash(password));
    if (!user) {
      throw new ConflictException('Email already registered');
    }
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
<p><code>verify()</code> always calls <code>passwordHasher.verify()</code>, even when there's no such user. Returning early for an unknown email would answer it in a few milliseconds, against a few hundred for a wrong password, and anyone could tell from the response time which emails have accounts.</p>
<p>A <strong>credential provider</strong> turns a request into a user. <code>JwtBearerProvider</code> reads the <code>Authorization</code> header, checks the token's signature, <code>exp</code>, <code>iss</code> and <code>aud</code>, and passes the verified claims to your <code>validate()</code>, which loads the user:</p>
<pre data-lang='typescript title="src/auth/jwt-auth.provider"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { User } from '../users/user.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider&lt;User&gt; {
  constructor(
    private readonly usersRepository: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the \`accessToken\` options.
    super({ realm: 'notes' });
    registry.registerProvider(this);
  }

  // Called once the signature, \`exp\`, \`iss\` and \`aud\` checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.usersRepository.findById(sub) : null;
  }
}</code></pre>
<p>The request bodies of the sign-in routes:</p>
<pre data-lang='typescript title="src/auth/auth.schemas"'><code>import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(12).max(128),
});
export type SignUpDto = z.infer&lt;typeof signUpSchema&gt;;

// No minimum here: a password set under an older rule still signs in.
export const signInSchema = z.object({
  email: z.email(),
  password: z.string().max(128),
});
export type SignInDto = z.infer&lt;typeof signInSchema&gt;;

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});
export type RefreshTokenDto = z.infer&lt;typeof refreshTokenSchema&gt;;</code></pre>
<p>The controller issues tokens with <code>TokenService</code>:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import {
  refreshTokenSchema,
  signInSchema,
  signUpSchema,
  type RefreshTokenDto,
  type SignInDto,
  type SignUpDto,
} from './auth.schemas.js';
import { CredentialsService } from './credentials.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  @Post('sign-up')
  async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
    const user = await this.credentialsService.register(body.email, body.password);
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  @Post('token')
  @HttpCode(200)
  async token(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokenService.issue(user.id, { method: 'password', claims: { amr: ['pwd'] } });
  }

  // An unknown, expired or reused refresh token gets a 401.
  @Post('token/refresh')
  @HttpCode(200)
  refresh(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
    return this.tokenService.refresh(body.refreshToken);
  }

  // Signs this device out. Unknown tokens get the same answer, as in RFC 7009.
  @Post('token/revoke')
  @HttpCode(204)
  async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
    await this.tokenService.revoke(body.refreshToken);
  }
}</code></pre>
<ul>
<li><code>@Public()</code> on the class skips authentication for these four routes. Every other route of the application requires a valid access token.</li>
<li><code>POST</code> routes answer <code>201 Created</code> by default. Issuing tokens for an existing account creates nothing, so <code>token</code> and <code>refresh</code> set <code>@HttpCode(200)</code>.</li>
<li><code>issue()</code> returns an access token, signed with the <code>accessToken</code> options of the next step, a refresh token, and <code>expiresIn</code>, the access token's lifetime in seconds. <code>refresh()</code> spends a refresh token and returns its successor with a new access token. If a spent refresh token comes back, two parties hold it, a thief and the client, so the package revokes the whole family and both have to sign in again. See <a href="#/security/authentication#issue-tokens-to-the-mobile-app">Issue tokens to the mobile app</a>.</li>
</ul>
<h3 id="store-the-refresh-tokens">Store the refresh tokens</h3>
<p>Refresh tokens are state, and the package keeps state through stores that you register. Without one, it keeps them in memory, which loses them on restart and doesn't share them between instances, and with <code>NODE_ENV</code> set to <code>production</code> it refuses to start that way. The store implements <code>RefreshTokenStore</code> with Drizzle, and registers itself from its constructor:</p>
<pre data-lang='typescript title="src/auth/drizzle-refresh-token.store"'><code>import { Injectable } from '@nestjs/common';
import { AuthenticationStorage, type RefreshTokenRecord, type RefreshTokenStore } from '@nestjs/authentication';
import { InjectDrizzle } from '@nestjs/drizzle';
import { and, eq, inArray, isNull, lte, type SQL } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { refreshTokens } from '../database/schema.js';

/** Refresh tokens in PostgreSQL, shared by every instance of the API. */
@Injectable()
export class DrizzleRefreshTokenStore implements RefreshTokenStore {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({ refreshTokens: this });
  }

  async getRefreshToken(id: string): Promise&lt;RefreshTokenRecord | undefined&gt; {
    const [row] = await this.db.select().from(refreshTokens).where(eq(refreshTokens.id, id));
    if (!row) {
      return undefined;
    }
    const { revoked: _, usedAt, claims, ...token } = row;
    return { ...token, usedAt: usedAt ?? undefined, claims: claims ?? undefined };
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise&lt;void&gt; {
    await this.db.insert(refreshTokens).values(record);
    // Families past their absolute lifetime can go.
    // Locked in id order, like the revocations: otherwise revoking an expired family, which
    // this deletes, can deadlock with it.
    const expired = this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(lte(refreshTokens.familyExpiresAt, record.createdAt))
      .orderBy(refreshTokens.id)
      .for('update');
    await this.db.delete(refreshTokens).where(inArray(refreshTokens.id, expired));
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise&lt;boolean&gt; {
    // Conditional: of two refreshes with the same token, one updates the row.
    const updated = await this.db
      .update(refreshTokens)
      .set({ usedAt: at })
      .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.usedAt)))
      .returning({ id: refreshTokens.id });
    return updated.length === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.familyId, familyId));
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise&lt;boolean&gt; {
    const revoked = await this.db
      .select({ id: refreshTokens.id })
      .from(refreshTokens)
      .where(and(eq(refreshTokens.familyId, familyId), eq(refreshTokens.revoked, true)))
      .limit(1);
    return revoked.length &gt; 0;
  }

  async revokeUserRefreshTokens(userId: string): Promise&lt;void&gt; {
    await this.revokeRefreshTokens(eq(refreshTokens.userId, userId));
  }

  /**
   * Locks the rows in id order before updating them. Parallel refreshes of a reused token each
   * revoke the family, and two multi-row UPDATEs that lock the same rows in different orders
   * deadlock: the loser would answer with a 500 instead of a 401.
   */
  private async revokeRefreshTokens(rows: SQL): Promise&lt;void&gt; {
    const locked = this.db.select({ id: refreshTokens.id }).from(refreshTokens).where(rows).orderBy(refreshTokens.id).for('update');
    await this.db.update(refreshTokens).set({ revoked: true }).where(inArray(refreshTokens.id, locked));
  }
}</code></pre>
<p><code>markRefreshTokenUsed()</code> is the method that matters most. It's one conditional <code>UPDATE</code>, so when a thief and the client refresh with the same token at the same moment, exactly one of them wins, and the other one's attempt revokes the family. A store that read the row, checked <code>usedAt</code> and then wrote it would let both through. <a href="#/security/authentication#the-store-contract">The store contract</a> lists the rule for every method, and the <a href="#/tutorials/rest-api-jwt-authentication#test-it">tests</a> at the end of this tutorial check them.</p>
<pre data-lang='typescript title="src/auth/auth.module"'><code>import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { DrizzleRefreshTokenStore } from './drizzle-refresh-token.store.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [JwtAuth, CredentialsService, DrizzleRefreshTokenStore],
})
export class AuthModule {}</code></pre>
<h3 id="register-the-module">Register the module</h3>
<p>Register <code>AuthenticationModule</code> in the root module, with the access tokens' key, issuer, audience and lifetime, and the refresh tokens' lifetimes:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
// ...

@Module({
  imports: [
    ObserveModule.forRoot({
      // ...
    }),
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    DrizzleModule.forRootAsync({
      // ...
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
    UsersModule,
    AuthModule,
    NotesModule,
  ],
  providers: [{ provide: APP_PIPE, useClass: StandardSchemaValidationPipe }],
})
export class AppModule {}</code></pre>
<p>With a secret as the key, tokens are signed with HS256. An access token lives 15 minutes, a refresh token 30 days, and a family of refresh tokens at most 90 days, however often it rotates. Lifetimes are milliseconds or strings such as <code>'15m'</code>; unlike <code>@nestjs/jwt</code>, a plain number isn't seconds.</p>
<h3 id="notes-belong-to-their-owner">Notes belong to their owner</h3>
<p>Every note query now includes the owner. The service takes the user's id as its first argument:</p>
<pre data-lang='typescript title="src/notes/notes.service"'><code>import { and, desc, eq } from 'drizzle-orm';
// ...

@Injectable()
export class NotesService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase) {}

  findAll(ownerId: string, { limit, offset }: ListNotesQuery): Promise&lt;Note[]&gt; {
    return this.db
      .select()
      .from(notes)
      .where(eq(notes.ownerId, ownerId))
      .orderBy(desc(notes.createdAt), desc(notes.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(ownerId: string, id: string): Promise&lt;Note&gt; {
    const [note] = await this.db.select().from(notes).where(this.owned(ownerId, id));
    return note ?? notFound();
  }

  async create(ownerId: string, dto: CreateNoteDto): Promise&lt;Note&gt; {
    const [note] = await this.db
      .insert(notes)
      .values({ ...dto, ownerId })
      .returning();
    return note;
  }

  async update(ownerId: string, id: string, dto: UpdateNoteDto): Promise&lt;Note&gt; {
    // One conditional statement: no read-then-write window, and another
    // user's note is as missing as one that doesn't exist.
    const [note] = await this.db
      .update(notes)
      .set({ ...dto, updatedAt: new Date() })
      .where(this.owned(ownerId, id))
      .returning();
    return note ?? notFound();
  }

  async remove(ownerId: string, id: string): Promise&lt;void&gt; {
    const deleted = await this.db.delete(notes).where(this.owned(ownerId, id)).returning({ id: notes.id });
    if (deleted.length === 0) {
      notFound();
    }
  }

  private owned(ownerId: string, id: string) {
    return and(eq(notes.id, id), eq(notes.ownerId, ownerId));
  }
}</code></pre>
<p>The owner is part of each statement's <code>WHERE</code> clause rather than checked after a read, so there's nothing to forget and no window between a check and a write. Someone else's note gets a 404, the same answer as a note that doesn't exist, which doesn't tell anyone which ids are in use.</p>
<p>The controller passes the signed-in user's id, with <code>@CurrentUser('id')</code>:</p>
<pre data-lang='typescript title="src/notes/notes.controller"'><code>import { CurrentUser } from '@nestjs/authentication';
// ...

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  findAll(@CurrentUser('id') userId: string, @Query({ schema: listNotesQuerySchema }) query: ListNotesQuery) {
    return this.notesService.findAll(userId, query);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', noteId) id: string) {
    return this.notesService.findOne(userId, id);
  }

  @Post()
  create(@CurrentUser('id') userId: string, @Body({ schema: createNoteSchema }) dto: CreateNoteDto) {
    return this.notesService.create(userId, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser('id') userId: string,
    @Param('id', noteId) id: string,
    @Body({ schema: updateNoteSchema }) dto: UpdateNoteDto,
  ) {
    return this.notesService.update(userId, id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('id', noteId) id: string) {
    return this.notesService.remove(userId, id);
  }
}</code></pre>
<p>Restart the application. At startup, the module logs the provider chain and where the refresh tokens live:</p>
<pre data-lang="bash"><code>LOG [AuthenticationModule] AuthenticationRegistry: providers JwtAuth
LOG [AuthenticationModule] AuthenticationStorage: DrizzleRefreshTokenStore (refreshTokens)</code></pre>
<p>Requests without a token get a 401 that says what the API accepts:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/notes
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="notes"
{"message":"Unauthorized","statusCode":401,"errorCode":"missing_credentials"}</code></pre>
<p>Sign up. The response carries the tokens (shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"6fUCXRhy1e5O-3wb...","expiresIn":900}</code></pre>
<p>Use the access token for the notes:</p>
<pre data-lang="bash"><code>$ TOKEN=eyJhbGciOiJIUzI1NiIs...
$ curl localhost:3000/notes -H "Authorization: Bearer $TOKEN" --json '{"title":"Ship the guide"}'
{"id":"30694f2b-551c-40ab-b0ed-f789acd6381b","ownerId":"43bec047-ad99-4c34-b3e7-3f415127213d","title":"Ship the guide","body":"","createdAt":"2026-11-19T19:57:21.213Z","updatedAt":"2026-11-19T19:57:21.213Z"}
$ curl localhost:3000/me -H "Authorization: Bearer $TOKEN"
{"id":"43bec047-ad99-4c34-b3e7-3f415127213d","email":"ada@example.com","createdAt":"2026-11-19T19:57:21.095Z"}</code></pre>
<p>A second user who signs up gets a 404 for Ada's note, and an empty list. When the access token expires, the client trades the refresh token for new ones. Using the same refresh token twice revokes its family, so even the successor stops working:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/token/refresh --json '{"refreshToken":"6fUCXRhy1e5O-3wb..."}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"6CnPc_hiBJUwDubp...","expiresIn":900}
$ curl localhost:3000/auth/token/refresh --json '{"refreshToken":"6fUCXRhy1e5O-3wb..."}'
{"message":"Refresh token reused","error":"Unauthorized","statusCode":401}
$ curl localhost:3000/auth/token/refresh --json '{"refreshToken":"6CnPc_hiBJUwDubp..."}'
{"message":"Refresh token invalid","error":"Unauthorized","statusCode":401}</code></pre>
<p>A tampered or expired access token gets a 401 that tells the client why, as RFC 6750 describes:</p>
<pre data-lang="bash"><code>WWW-Authenticate: Bearer realm="notes", error="invalid_token", error_description="invalid signature"</code></pre>
<h2 id="rate-limit-sign-in">Rate-limit sign-in</h2>
<p>Nothing stops a script from trying passwords as fast as the server answers. <a href="#/security/rate-limiting"><code>@nestjs/throttler</code></a> limits request rates:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/throttler</code></pre>
<p>A limit per IP address alone is too coarse for sign-in: users behind one office or carrier address share it. Use two <a href="#/security/rate-limiting#multiple-throttler-definitions">throttler definitions</a>, as the <a href="#/security/authentication#rate-limit-sign-in">authentication chapter</a> does. <code>default</code> counts per IP address on every route, and <code>account</code> counts per email and IP address wherever the request body names an account:</p>
<pre data-lang='typescript title="src/auth/account-email.ts"'><code>/** The address the request body names, trimmed, lowercased and in Unicode NFC, or \`''\`. */
export function accountEmail(req: { body?: { email?: unknown } }): string {
  const email = req.body?.email;
  return typeof email === 'string' ? email.trim().normalize('NFC').toLowerCase() : '';
}</code></pre>
<p>Register both definitions in the root module, with <code>ThrottlerGuard</code> as a global guard:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { accountEmail } from './auth/account-email.js';
// ...

@Module({
  imports: [
    // ...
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
    NotesModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<p>The throttler's guard is registered in the root module, so it runs before the authentication guard, and requests with guessed tokens count against the limit too. Tighten the sign-in routes:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { SkipThrottle, Throttle, hours, minutes } from '@nestjs/throttler';
// ...

@SkipThrottle({ account: true })
@Throttle({ default: { limit: 10, ttl: hours(1) } })
@Post('sign-up')
// ...

@Throttle({
  default: { limit: 30, ttl: minutes(15) },
  account: { limit: 5, ttl: minutes(15) },
})
@Post('token')
// ...</code></pre>
<p>Sign-up names a new address each time, so it skips the <code>account</code> limit and is limited per IP address instead. After five wrong passwords for one account, the sixth attempt gets a 429, while other accounts can still sign in from the same address:</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/auth/token --json '{"email":"dave@example.com","password":"guess 6"}'
HTTP/1.1 429 Too Many Requests
Retry-After-account: 900
{"statusCode":429,"message":"ThrottlerException: Too Many Requests"}</code></pre>
<blockquote>
<p><strong>Hint</strong> The throttler counts in memory by default, so every instance counts on its own. With more than one instance, use shared <a href="#/security/rate-limiting#storages">storage</a> such as Redis. Behind a load balancer, pass the <code>trustProxy</code> option to <code>NodeAdapter</code> (see <a href="#/http/performance#node-adapter-options">Node adapter options</a>), so the tracker sees the client's address rather than the proxy's.</p>
</blockquote>
<h2 id="set-security-headers-and-cors">Set security headers and CORS</h2>
<p>Two more settings belong at the edge of any API that browsers call. Security headers tell browsers to turn on protections such as refusing to frame the page, or to guess a response's content type. CORS decides which websites' scripts may call the API from a visitor's browser and read the answers.</p>
<p><code>app.useSecurityHeaders()</code>, built into Nest since v12.1, sends the headers <a href="https://helmetjs.github.io/">Helmet</a> would, with its defaults, and needs no package (see <a href="#/security/helmet">Security headers</a>). Call it right after creating the application, so its headers are on every response, errors included. CORS takes the origins from the configuration:</p>
<pre data-lang='typescript title="src/main.ts"'><code>// ...

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
});
app.useSecurityHeaders();
app.enableShutdownHooks();

const config = app.get&lt;ConfigService&lt;Env, true&gt;&gt;(ConfigService);
app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

await app.listen(config.get('PORT', { infer: true }));</code></pre>
<p>The origins are a comma-separated variable, which the configuration schema turns into a list of URLs, and rejects at startup if one isn't a URL:</p>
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
<p>List your web app's origins in <code>.env</code>:</p>
<pre data-lang="bash"><code>CORS_ORIGINS=https://app.example.com</code></pre>
<ul>
<li><strong>No origin is allowed by default.</strong> Called without an <code>origin</code>, <code>enableCors()</code> answers every website with <code>Access-Control-Allow-Origin: *</code>, so any page a signed-in user visits could call the API from their browser and read the answers (see <a href="#/security/cors#default-allowed-origins">Default allowed origins</a>). With an empty list, no website can; <code>curl</code>, mobile apps and other servers aren't affected, since CORS is enforced by browsers.</li>
<li><strong>No <code>credentials</code> option.</strong> The API authenticates with a bearer token, which the web app sends in the <code>Authorization</code> header itself. Cookies, and the <code>credentials: true</code> that goes with them, aren't involved.</li>
<li><strong>Swagger UI keeps working.</strong> It loads its scripts and stylesheets from the application, which the default <code>Content-Security-Policy</code> allows. Served over plain HTTP from anywhere but <code>localhost</code>, though, its assets are upgraded to HTTPS and fail to load; see <a href="#/security/helmet#swagger-ui-and-graphql-ides">Swagger UI and GraphQL IDEs</a>.</li>
</ul>
<p>Every response now carries the headers (some omitted here):</p>
<pre data-lang="bash"><code>$ curl -i localhost:3000/health/live
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
Referrer-Policy: no-referrer
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
...</code></pre>
<p>A browser asks before a cross-origin <code>PATCH</code> with an <code>Authorization</code> header. The listed origin gets its answer:</p>
<pre data-lang="bash"><code>$ curl -i -X OPTIONS localhost:3000/notes -H "Origin: https://app.example.com" -H "Access-Control-Request-Method: PATCH" -H "Access-Control-Request-Headers: authorization,content-type"
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Vary: Origin, Access-Control-Request-Headers
Access-Control-Allow-Methods: GET,HEAD,PUT,PATCH,POST,DELETE
Access-Control-Allow-Headers: authorization,content-type</code></pre>
<p>Any other origin gets no <code>Access-Control-Allow-Origin</code> header, so its browser refuses to send the request:</p>
<pre data-lang="bash"><code>$ curl -i -X OPTIONS localhost:3000/notes -H "Origin: https://evil.example" -H "Access-Control-Request-Method: PATCH" -H "Access-Control-Request-Headers: authorization"
HTTP/1.1 204 No Content
Vary: Origin, Access-Control-Request-Headers
Access-Control-Allow-Methods: GET,HEAD,PUT,PATCH,POST,DELETE
Access-Control-Allow-Headers: authorization</code></pre>
<h2 id="describe-the-api-with-openapi">Describe the API with OpenAPI</h2>
<p><a href="#/openapi/introduction"><code>@nestjs/swagger</code></a> generates an OpenAPI document from the controllers. Zod 4.2 and later exposes JSON Schema itself, so the request bodies and query parameters come from the same schemas that validate them, with nothing to configure (see <a href="#/openapi/introduction#standard-schema-zod-valibot">Standard Schema</a>):</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/swagger</code></pre>
<p>Build the document and serve Swagger UI from <code>main.ts</code>. <code>addSecurityRequirements('bearer')</code> declares that every operation needs the bearer token, which is how the API behaves: the authentication guard is global, and only the routes marked <code>@Public()</code> skip it:</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// ...

const app = await NestFactory.create&lt;NestNodeApplication&gt;(AppModule, new NodeAdapter(), {
  instrument: ObserveInstrument,
});
app.useSecurityHeaders();
// ...

const document = new DocumentBuilder()
  .setTitle('Notes API')
  .setVersion('1.0')
  .addBearerAuth()
  .addSecurityRequirements('bearer')
  .build();
SwaggerModule.setup('docs', app, () =&gt; SwaggerModule.createDocument(app, document));</code></pre>
<p>Swagger doesn't know about <code>@Public()</code>, so mark the public routes for it too. <code>@ApiSecurity()</code> with an empty requirement tells OpenAPI that an operation needs no authentication, and Swagger UI shows no lock next to it:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { ApiSecurity } from '@nestjs/swagger';
// ...

@Public()
@ApiSecurity({})
@Controller('auth')
export class AuthController {
  // ...
}</code></pre>
<p>Swagger UI is at <code>http://localhost:3000/docs</code>, and the document at <code>http://localhost:3000/docs-json</code>. Enter a token under <strong>Authorize</strong>, and Swagger UI sends it with every request that needs one. The <code>POST /notes</code> body there is the Zod schema, converted:</p>
<pre data-lang="json"><code>{
  "type": "object",
  "properties": {
    "title": { "type": "string", "minLength": 1, "maxLength": 200 },
    "body": { "default": "", "type": "string", "maxLength": 10000 }
  },
  "required": ["title"]
}</code></pre>
<h2 id="add-health-checks">Add health checks</h2>
<p>A container platform asks two questions: is the process alive, and can it serve requests right now. <a href="#/reliability/terminus"><code>@nestjs/terminus</code></a> answers both:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/terminus</code></pre>
<p>Terminus has no indicator for Drizzle, so the readiness check runs a query through a <a href="#/reliability/terminus#custom-health-indicator">custom indicator</a>:</p>
<pre data-lang='typescript title="src/health/database.health"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { HealthIndicatorService } from '@nestjs/terminus';
import { sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class DatabaseHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    @InjectDrizzle() private readonly db: NodePgDatabase,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(async () =&gt; {
        await this.db.execute(sql\`select 1\`);
      })
      .withTimeout('1s');
  }
}</code></pre>
<p>The controller exposes the two checks, public and outside the rate limit:</p>
<pre data-lang='typescript title="src/health/health.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { ApiSecurity } from '@nestjs/swagger';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';
import { SkipThrottle } from '@nestjs/throttler';
import { DatabaseHealthIndicator } from './database.health.js';

@Public()
@ApiSecurity({})
@SkipThrottle()
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly database: DatabaseHealthIndicator,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.health.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.health.check([() =&gt; this.database.isHealthy('database')]);
  }
}</code></pre>
<p>The health module imports Terminus and provides the indicator:</p>
<pre data-lang='typescript title="src/health/health.module"'><code>import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health.js';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [DatabaseHealthIndicator],
})
export class HealthModule {}</code></pre>
<p>Add <code>HealthModule</code> to the imports of <code>AppModule</code>. The checks are public, and skip the rate limit, since the platform calls them every few seconds. The liveness check doesn't look at the database: a restart wouldn't repair it. When the database stops answering, the readiness check fails within its one-second timeout, and the platform stops sending traffic to the instance until it passes again:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/health/ready
{"status":"ok","info":{"database":{"responseTime":2,"status":"up"}},"error":{},"details":{"database":{"responseTime":2,"status":"up"}}}
$ docker pause notes-db
$ curl -i localhost:3000/health/ready
HTTP/1.1 503 Service Unavailable
{"status":"error","info":{},"error":{"database":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}},"details":{"database":{"message":"timeout of 1000ms exceeded","responseTime":1001,"status":"down"}}}
$ docker unpause notes-db</code></pre>
<h2 id="log-in-json">Log in JSON</h2>
<p>In development, Nest's logger writes readable lines. In production, the platform collects what the process writes to stdout, and a log search is far more useful when every line is a JSON object it can filter by level, context or any field. Nest's <code>ConsoleLogger</code> writes JSON itself (see <a href="#/application/logger#json-logging">JSON logging</a>):</p>
<pre data-lang='typescript title="src/main.ts"'><code>import { ConsoleLogger } from '@nestjs/common';
// ...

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
app.useSecurityHeaders();
// ...</code></pre>
<ul>
<li><strong>The logger is created before <code>ConfigModule</code> reads <code>.env</code></strong>, so it reads <code>NODE_ENV</code> from the process environment, which is where your platform sets it in production.</li>
<li><strong><code>redact</code> is a safety net.</strong> Wherever a property with one of these names appears in a logged object, at any depth and in any letter case, its value is written as <code>"[REDACTED]"</code>. The day someone logs a whole request body or the headers while debugging, the password and the tokens stay out of the logs. It covers objects, not strings: the message itself is printed as it is, so never interpolate a secret into it (see <a href="#/application/logger#redacting-sensitive-values">Redacting sensitive values</a>).</li>
</ul>
<p>A log line worth having: a failed sign-in, with the address as a structured param, not in the message:</p>
<pre data-lang='typescript title="src/auth/auth.controller"'><code>import { Body, Controller, HttpCode, Logger, Post, UnauthorizedException } from '@nestjs/common';
// ...

export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  // ...
  async token(@Body({ schema: signInSchema }) body: SignInDto) {
    const user = await this.credentialsService.verify(body.email, body.password);
    if (!user) {
      this.logger.warn('Sign-in failed', { email: body.email });
      throw new UnauthorizedException('Invalid email or password');
    }
    // ...
  }
}</code></pre>
<p>A wrong password in development:</p>
<pre data-lang="bash"><code>WARN [AuthController] Sign-in failed { email: 'ada@example.com' }</code></pre>
<p>The same in production, with <code>NODE_ENV=production</code>:</p>
<pre data-lang="json"><code>{"level":"warn","pid":19998,"timestamp":1795163181664,"message":"Sign-in failed","context":"AuthController","params":{"email":"ada@example.com"}}</code></pre>
<p>A log search can now count failed sign-ins per address, which is how you notice someone guessing at one account despite the rate limit. With <a href="#/observability/overview">NestJS Observe</a> installed, each line written during a request also carries that request's trace id (see <a href="#/application/logger#logging-in-production">Logging in production</a>).</p>
<h2 id="test-it">Test it</h2>
<p>End-to-end tests boot the real <code>AppModule</code> with two changes. The database is <a href="https://pglite.dev">PGlite</a>, PostgreSQL compiled to WebAssembly, with the real migrations applied, so the tests need no server. And <code>PasswordHasher</code> uses a cheaper scrypt cost, since the default one takes a few hundred milliseconds and 128 MiB of memory per hash, on purpose. The tests use the Vitest setup of a standard Nest project, and send requests with <code>app.inject()</code>, which the Node adapter provides, so they don't need a listening server either:</p>
<pre data-lang="bash"><code>$ npm i --save-dev @nestjs/testing vitest vite @electric-sql/pglite</code></pre>
<p>The test configuration gives the application the environment it validates at startup:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
    },
  },
});</code></pre>
<p>The tests cover a request without a token, notes that only their owner sees, and refresh-token rotation:</p>
<pre data-lang='typescript title="test/notes.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { Test } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { AppModule } from '../src/app.module.js';

describe('Notes API (e2e)', () =&gt; {
  const pglite = new PGlite(); // PostgreSQL in-process: no server to start
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    const db = drizzle({ client: pglite });
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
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

  afterAll(async () =&gt; {
    await app.close();
    await pglite.close();
  });

  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
    });
    expect(res.statusCode).toBe(201);
    return res.json&lt;{ accessToken: string; refreshToken: string }&gt;();
  }

  it('rejects requests without a token', async () =&gt; {
    const res = await app.inject({ method: 'GET', url: '/notes' });
    expect(res.statusCode).toBe(401);
  });

  it('creates, updates and lists notes for their owner only', async () =&gt; {
    const ada = await signUp('ada@example.com');
    const bob = await signUp('bob@example.com');
    const asAda = { authorization: \`Bearer \${ada.accessToken}\` };
    const asBob = { authorization: \`Bearer \${bob.accessToken}\` };

    const created = await app.inject({
      method: 'POST',
      url: '/notes',
      headers: asAda,
      payload: { title: 'Buy milk', body: '2 litres' },
    });
    expect(created.statusCode).toBe(201);
    const { id } = created.json&lt;{ id: string }&gt;();

    const nulled = await app.inject({ method: 'PATCH', url: \`/notes/\${id}\`, headers: asAda, payload: { title: null } });
    expect(nulled.statusCode).toBe(400);

    const renamed = await app.inject({ method: 'PATCH', url: \`/notes/\${id}\`, headers: asAda, payload: { title: 'Buy oat milk' } });
    expect(renamed.json()).toMatchObject({ title: 'Buy oat milk', body: '2 litres' });

    const stolen = await app.inject({ method: 'GET', url: \`/notes/\${id}\`, headers: asBob });
    expect(stolen.statusCode).toBe(404);
    const bobsList = await app.inject({ method: 'GET', url: '/notes', headers: asBob });
    expect(bobsList.json()).toEqual([]);
  });

  it('rotates refresh tokens and revokes the family on reuse', async () =&gt; {
    const { refreshToken } = await signUp('carol@example.com');
    const refresh = (token: string) =&gt;
      app.inject({ method: 'POST', url: '/auth/token/refresh', payload: { refreshToken: token } });

    const first = await refresh(refreshToken);
    expect(first.statusCode).toBe(200);
    const successor = first.json&lt;{ refreshToken: string }&gt;().refreshToken;

    expect((await refresh(refreshToken)).statusCode).toBe(401); // reused: the family is revoked
    expect((await refresh(successor)).statusCode).toBe(401);
  });
});</code></pre>
<p>PGlite has a single connection, so two requests never truly race there. The refresh-token store's guarantees are about races, so test the store itself on a real PostgreSQL server, with a connection pool, against the cases <code>@nestjs/authentication/testing</code> provides. <code>concurrent: true</code> adds parallel refreshes of one token, which a store that reads and then writes fails:</p>
<pre data-lang='typescript title="test/refresh-token.store.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { AuthenticationStorage } from '@nestjs/authentication';
import { authenticationStoreContract } from '@nestjs/authentication/testing';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { DrizzleRefreshTokenStore } from '../src/auth/drizzle-refresh-token.store.js';

// A real PostgreSQL with a pool, where parallel calls really race.
const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)('DrizzleRefreshTokenStore', () =&gt; {
  const pool = new Pool({ connectionString: url });
  const db = drizzle({ client: pool });

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  });
  afterAll(() =&gt; pool.end());

  /** The store on an empty table, registered nowhere: the suite builds its own registry. */
  async function emptyStore() {
    await pool.query('TRUNCATE refresh_tokens');
    return { refreshTokens: new DrizzleRefreshTokenStore(db, new AuthenticationStorage()) };
  }

  for (const c of authenticationStoreContract(emptyStore, { contracts: ['refreshTokens'], concurrent: true })) {
    it(c.name, c.run);
  }
});</code></pre>
<p>Add a script to <code>package.json</code>, and run both against a database of their own (the store test truncates its table):</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Create the test database once, then run both files:</p>
<pre data-lang="bash"><code>$ docker exec notes-db psql -U postgres -c "CREATE DATABASE notes_test"
$ TEST_DATABASE_URL=postgres://postgres:notes@localhost:5432/notes_test npm run test:e2e

 Test Files  2 passed (2)
      Tests  8 passed (8)</code></pre>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Set <code>NODE_ENV</code> to <code>production</code>.</strong> The authentication module then refuses to start while a feature it uses has no store, instead of keeping tokens in one process's memory.</li>
<li><strong>Keep <code>JWT_SECRET</code> in your platform's secret store</strong>, injected at runtime, not in an image or a committed <code>.env</code> file. Anyone who has it can sign tokens for any user.</li>
<li><strong>Run <code>drizzle-kit migrate</code> as a release step</strong>, before the new version starts, not from every instance at startup.</li>
<li><strong>Set <code>CORS_ORIGINS</code> to your web app's origins</strong>, with their scheme (<code>https://</code>) and no path. Leave it empty if no browser calls the API.</li>
<li><strong>Collect the JSON logs from stdout</strong> with your platform's log driver, rather than writing files from the process.</li>
<li><strong>Use shared storage for the throttler</strong> once you run more than one instance, and pass <code>trustProxy</code> to <code>NodeAdapter</code> behind a load balancer.</li>
<li><strong>Size the servers for scrypt.</strong> Each hash at the default cost uses 128 MiB, on the libuv thread pool (four threads unless you set <code>UV_THREADPOOL_SIZE</code>). Sign-in bursts queue behind each other; the throttler bounds them.</li>
<li><strong>Point the platform's probes at the health checks</strong>: liveness at <code>/health/live</code>, readiness at <code>/health/ready</code>. Shutdown hooks are on, so a deploy's <code>SIGTERM</code> closes the server and the pool before the process exits.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then records requests per route with their latency and failure rate, a trace of each one with its SQL queries, and unhandled errors grouped into defects, with an email when a new one appears (see <a href="#/observability/error-monitoring">Error monitoring</a>). Shutdown hooks are on, so the SDK sends its last batch on a deploy's <code>SIGTERM</code>.</li>
<li><strong>Decide what a password reset or a stolen device ends.</strong> <code>TokenService.revokeAll()</code> revokes every refresh token of a user, and access tokens that were already issued expire within 15 minutes.</li>
</ul>
<p>The <a href="#/security/authentication#production-checklist">authentication chapter's checklist</a> covers the rest, for when the API adds sessions for a web app, email verification or two-factor authentication.</p>
<h2 id="whats-next">What's next</h2>
<p>The API has the parts most production APIs need, and each one can grow from its chapter:</p>
<ul>
<li>Let users reset a forgotten password and verify their email address: <a href="#/security/authentication#verify-email-addresses">Authentication</a>.</li>
<li>Share notes, with permissions checked per record: <a href="#/security/authorization">Authorization</a>.</li>
<li>Send email, or run work in the background: <a href="#/application/mail">Mail</a> and <a href="#/application/queues">Queues</a>.</li>
<li>See what it does in production, request by request: <a href="#/observability/overview">Observability</a>.</li>
<li>Build on the same foundation: an <a href="#/tutorials/ecommerce-backend">e-commerce backend</a>, a <a href="#/tutorials/multi-tenant-saas">multi-tenant SaaS backend</a>, a <a href="#/tutorials/project-management-api">project-management API</a>, a <a href="#/tutorials/realtime-chat">real-time chat backend</a>, a <a href="#/tutorials/booking-system">booking system</a>, <a href="#/tutorials/background-jobs">emails and background jobs</a>, a <a href="#/tutorials/file-uploads">file upload service</a>, or an <a href="#/tutorials/ai-chat-backend">AI chat backend</a>.</li>
</ul>
`
})
