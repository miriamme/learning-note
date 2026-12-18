registerDocument("/tutorials/file-uploads", {
  ko: `<p>NestJS를 가진 Node.js에서 파일 업로드 서비스를 구축하십시오: 유형과 크기 체크, S3 저장, per-user quotas 및 만료 다운로드 링크로 업로드 된 스트림.</p>
<p>사용자는 이미지 및 PDF 문서를 업로드하고 API를 통해 다운로드하거나 5 분 후에 만료되는 링크로 삭제하고, 각각은 저장 할당량 내에서 사용자를 삭제합니다. 파일 업로드는 하나의 코드의 라인과 같은 것, 그리고 무엇의 대부분은 잘못의 주위에 발생: PNG로 주장하는 파일은 HTML 페이지, 기억에 열린 2 GB 업로드, 두 가지 모두는 마지막 무료 메가 바이트에 적합, 그리고 아무것도 포인트 아무것도 디스크에 바이트 왼쪽. 이 튜토리얼은 각 기능을 다룹니다. 노트북 폴더와 S3에 동일한 코드.</p>
<p>결국, API는:</p>
<ul>
<li>각 업로드는 <a href="#/application/file-storage">@nestjs/storage</a>로 저장되어, 첫 바이트에서 입력을 확인한 후 크기로 계산하는 동안 메모리에 버퍼링되어 임시 파일로 작성된 것은 없습니다.</li>
<li>개발 및 S3, R2 또는 MinIO에서 로컬 폴더에 파일을 유지하여 구성만으로도 작업을 수행하십시오.</li>
<li>PostgreSQL의 각 파일을 기록, 그 소유자 만 볼 수 있습니다.</li>
<li>한가지 조건 <code>UPDATE</code>로 모든 사용자를 저장 할당량에 저장하므로 동시에 실행할 수 없습니다.</li>
<li>오른쪽 <code>Content-Type</code> 및 <code>Content-Disposition</code>로 다운로드하고 5 분 후에 만료되는 서명 된 링크가 있습니다.</li>
<li>파일의 행을 바이트 앞에 삭제하므로, 행은 누락된 파일에 절대 점을 절대로 하지 않습니다.</li>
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
<td><a href="#/tutorials/file-uploads#start-from-the-jwt-api">JWT API에서 시작합니다.</a></td>
</tr>
<tr>
<td><code>POST /files</code>, <code>GET /files</code>, <code>GET /files/:id</code></td>
<td><a href="#/tutorials/file-uploads#accept-uploads">다운로드를 수락합니다.</a></td>
</tr>
<tr>
<td><code>GET /me/storage</code></td>
<td><a href="#/tutorials/file-uploads#stay-within-the-quota">할당량 내에서 숙박</a></td>
</tr>
<tr>
<td><code>GET /files/:id/content</code>, <code>GET /files/:id/link</code>, <code>GET /downloads</code></td>
<td><a href="#/tutorials/file-uploads#download-files">다운로드 파일</a></td>
</tr>
<tr>
<td><code>DELETE /files/:id</code></td>
<td><a href="#/tutorials/file-uploads#delete-files">삭제된 파일들</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> 완료된 애플리케이션은 GitHub에서 Nestjs/example-file-uploads로, 테스트 및 CI 워크플로우로 사용됩니다. <a href="https://github.com/nestjs/example-file-uploads">↗ nestjs/example-file-uploads</a></p>
</blockquote>
<h2 id="start-from-the-jwt-api">JWT API에서 시작합니다.</h2>
<p>프로젝트를 만들고, 이 튜토리얼을 사용하는 모든 것을 설치합니다. 이 JWT 튜토리얼의 패키지 플러스 <code>@nestjs/storage</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new files-api --minimal
$ cd files-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/storage @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>그런 다음 완료된 JWT 튜토리얼에서이 파일을 가져와야합니다. <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">↗ finished JWT tutorial</a></p>
<ul>
<li><code>src/main.ts</code>과 <code>drizzle.config.ts</code></li>
<li><code>src/auth/</code>, <code>src/users/</code> 및 <code>src/health/</code>의 모든 것</li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p><code>src/notes/</code> 및 JWT 튜토리얼 <code>drizzle/</code> 폴더를 남겨 :이 애플리케이션의 첫 번째 마이그레이션은 다음 섹션에서 자체 스키마에서 온다. <code>JwtAuth</code> (<code>'files'</code>)의 <code>realm</code> 및 <code>main.ts</code>의 OpenAPI 문서의 제목을 이름을 지정하는 파일에 메모를 이름을 붙여 넣으십시오. <code>src/config.ts</code>, <code>src/app.module.ts</code> 및 <code>vitest.config.e2e.ts</code> 변경이 튜토리얼에서, 아래 전체에서 표시됩니다. <code>package.json</code>에 테스트 스크립트를 추가:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>마지막으로, 데이터베이스의 URL과 <code>JWT_SECRET</code>을 <code>.env</code>로 추가, JWT 튜토리얼에서, 애플리케이션의 데이터베이스와 함께:</p>
<pre data-lang="bash"><code>$ docker run -d --name files-db -e POSTGRES_PASSWORD=files -e POSTGRES_DB=files -p 5432:5432 postgres:17</code></pre>
<p>그것의 URL은 <code>.env</code>에서, 서명 비밀 옆에:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:files@localhost:5432/files
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>이 애플리케이션은 <code>@nestjs/platform-node</code>의 업로드 인터셉터를 통해 multer를 사용하므로 설치 할 다른 것은 없습니다. <code>@types/multer</code>가 필요 없습니다. 업로드된 파일의 유형은 <code>@nestjs/storage</code>에서 제공됩니다.</p>
<h2 id="design-the-schema">스키마를 디자인합니다.</h2>
<p>전체 스키마, 하나의 파일. 새로 고침 토큰은 JWT 튜토리얼의. 사용자는 두 개의 열을 얻을, 테이블은 파일을 기록:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import { bigint, boolean, check, index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });
// Byte counts: a 32-bit integer stops at 2 GiB.
const bytes = (name: string) =&gt; bigint(name, { mode: 'number' });

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    // What the user's files take up, and how much they may store: 100 MiB unless changed.
    storageUsed: bytes('storage_used').notNull().default(0),
    storageQuota: bytes('storage_quota')
      .notNull()
      .default(100 * 1024 * 1024),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [check('users_storage_used_not_negative', sql\`\${table.storageUsed} &gt;= 0\`)],
);

export const files = pgTable(
  'files',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    // Where the bytes are on the disk. The server picks it, never the client.
    key: text('key').notNull().unique(),
    // The client's file name, for downloads only.
    name: text('name').notNull(),
    // Detected from the bytes, not taken from the client.
    contentType: text('content_type').notNull(),
    size: bytes('size').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('files_owner_id_created_at_idx').on(table.ownerId, table.createdAt)],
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

export type StoredFile = typeof files.$inferSelect;</code></pre>
<ul>
<li><strong>바이트는 디스크에 살고있다; 행은 말한다.</strong> <code>key</code>은 디스크에 파일이 있는 곳에 있으며, 오른쪽 <code>owner_id</code>로 행을 통과하지 않고도 도달하지 않습니다. 클라이언트는 <code>key</code>을 볼 수 없습니다.</li>
<li>바이트 수는 <code>bigint</code>입니다. PostgreSQL <code>integer</code>는 1개의 사용자의 파일이 쉽게 통과하는 2 GiB에서 중지합니다. <code>mode: 'number'</code>는 JavaScript 번호로, 8 PiB까지 정확한 반환합니다.</li>
<li>할당량은 열이 아닌 일정하지 않습니다. 더 큰 계획의 사용자는 더 큰 숫자를 얻고, 테스트는 작은 것을 설정합니다.</li>
<li><code>storage_used</code>은 0 이하로 이동할 수 없습니다. 서비스는 결코 삼아지지 않지만 향후 변경이 두 번 파일을 빼면 PostgreSQL은 부정적인 사용을 저장하는 대신 쓰기를 거부합니다.</li>
<li><code>content_type</code>은 바이트가 무엇인지, 업로드에 대한 감지. 클라이언트의 주장은 전혀 저장되지 않습니다.</li>
</ul>
<p>마이그레이션을 생성하고 적용 (<a href="#/data/drizzle#migrations">미그레이션</a> 참조):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=files
$ npx drizzle-kit migrate</code></pre>
<h2 id="configure-the-storage">저장을 구성합니다.</h2>
<p><a href="#/application/file-storage">@nestjs/storage</a>는 <code>files</code>을 디스크에 저장하여, 그 중 하나에 대한 API를 사용하여 <code>put()</code>, <code>get()</code>, <code>delete()</code>, <code>signedUrl()</code> 및 나머지를 유지합니다. 이 애플리케이션은 하나의 디스크, <code>files</code>. 개발에서 폴더입니다. 프로덕션에서 컨테이너가 모든 배포에 파일 시스템을 잃기 때문에, API의 인스턴스는 하나를 공유하지 않습니다.</p>
<p>구성은 말한다, 그리고 각 요구 사항을 검증. 로컬 디스크는 자신의 다운로드 링크 표시, 그래서 그것은 서명 키 필요; S3 디스크는 물통을 필요로:</p>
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
    // Where clients reach the API: local download links point here.
    APP_URL: z.url().default('http://localhost:3000'),
    // 'local' in development, 's3' in production (AWS S3, Cloudflare R2, MinIO...).
    STORAGE_DRIVER: z.enum(['local', 's3']).default('local'),
    STORAGE_ROOT: z.string().default('storage'),
    // Signs the local disk's download links: at least 32 characters.
    STORAGE_SIGNING_KEY: z.string().min(32).optional(),
    S3_BUCKET: z.string().min(1).optional(),
    S3_REGION: z.string().min(1).optional(),
    // For S3-compatible stores only; AWS S3 needs none.
    S3_ENDPOINT: z.url().optional(),
    S3_FORCE_PATH_STYLE: z.stringbool().default(false),
  })
  .refine((env) =&gt; env.STORAGE_DRIVER !== 'local' || env.STORAGE_SIGNING_KEY, {
    path: ['STORAGE_SIGNING_KEY'],
    message: 'Required when STORAGE_DRIVER is local',
  })
  .refine((env) =&gt; env.STORAGE_DRIVER !== 's3' || env.S3_BUCKET, {
    path: ['S3_BUCKET'],
    message: 'Required when STORAGE_DRIVER is s3',
  });

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p><code>.env</code>에 열쇠를 추가하십시오:</p>
<pre data-lang="bash"><code># Generate with: openssl rand -hex 32
STORAGE_SIGNING_KEY=</code></pre>
<p>공장은 구성에서 디스크를 구축:</p>
<pre data-lang='typescript title="src/storage/storage.config"'><code>import type { ConfigService } from '@nestjs/config';
import { LocalDisk, S3Disk, type StorageModuleOptions } from '@nestjs/storage';
import type { Env } from '../config.js';

/** One private disk, \`files\`: a local folder in development, a bucket in production. */
export function createStorageOptions(config: ConfigService&lt;Env, true&gt;): StorageModuleOptions {
  if (config.get('STORAGE_DRIVER', { infer: true }) === 's3') {
    return {
      disks: {
        // Credentials come from AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY.
        files: new S3Disk({
          bucket: config.get('S3_BUCKET', { infer: true })!,
          region: config.get('S3_REGION', { infer: true }),
          endpoint: config.get('S3_ENDPOINT', { infer: true }),
          forcePathStyle: config.get('S3_FORCE_PATH_STYLE', { infer: true }),
        }),
      },
    };
  }
  return {
    disks: {
      files: new LocalDisk({
        root: config.get('STORAGE_ROOT', { infer: true }),
        // A folder can't sign URLs the way S3 does: the app signs them, and serves them at /downloads.
        signedUrls: {
          baseUrl: \`\${config.get('APP_URL', { infer: true })}/downloads\`,
          keys: [config.get('STORAGE_SIGNING_KEY', { infer: true })!],
        },
      }),
    },
  };
}</code></pre>
<ul>
<li>로컬 디스크는 <code>STORAGE_ROOT</code>, <code>storage/</code>의 프로젝트 디렉터리에 저장하고, 시작시 생성한다. <code>.gitignore</code>에 추가한다.</li>
<li>폴더는 S3가 수행하는 방법을 미리 할당 할 수 없습니다. <code>signedUrls</code>과 같은 로컬 디스크는 <code>baseUrl</code> 아래 HMAC-SHA256과 자체 링크가 표시됩니다. 애플리케이션은 <code>/downloads</code>에서 제공되며 <a href="#/tutorials/file-uploads#download-files">다운로드 파일</a>.</li>
<li>S3 디스크는 AWS S3, Cloudflare R2 및 MinIO의 동일한 클래스입니다. S3를 생산 세트에서 사용하십시오. <a href="#/tutorials/file-uploads#use-s3-in-production">↗ Use S3 in production</a></li>
</ul>
<p>공장과 루트 모듈에서 <code>StorageModule</code>을 등록하십시오. 그것은 글로벌이므로 모든 프로바이더는 디스크를 주입 할 수 있습니다. 다음 섹션의 파일 모듈을 사용하여 루트 모듈은 다음과 같습니다.</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { StorageModule } from '@nestjs/storage';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { FilesModule } from './files/files.module.js';
import { HealthModule } from './health/health.module.js';
import { createStorageOptions } from './storage/storage.config.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'files-api',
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
          issuer: 'files-api',
          audience: 'files-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createStorageOptions,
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
    FilesModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<h2 id="accept-uploads">다운로드를 수락합니다.</h2>
<p>사용자는 JPEG, PNG, WebP 및 GIF 이미지 및 PDF 문서를 업로드 할 수 있습니다.</p>
<pre data-lang='typescript title="src/files/file-rules.ts"'><code>/** What users may upload: images and PDF documents, recognized by their bytes. */
export const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'];
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MiB</code></pre>
<p>업로드 경로는 <code>FileInterceptor()</code>를 사용하여 Nest에서 업로드 할 수 있습니다. Node 어댑터에서 <code>@nestjs/platform-node</code> (<a href="#/http/performance#other-packages">다른 패키지</a> 참조)에서 제공됩니다. 특정 저장 옵션은 다음과 같습니다. <code>uploadToDisk()</code>는 메모리 (multer's default) 또는 임시 폴더 대신 디스크에 파일을 Streams하는 multer 저장 엔진입니다. 컨트롤러는이 튜토리얼의 모든 경로가 있습니다. 다음 섹션은 <code>findOne()</code> 이후 하나를 설명합니다.</p>
<pre data-lang='typescript title="src/files/files.controller"'><code>import { randomUUID } from 'node:crypto';
import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { FileInterceptor, type NodeRequest, type NodeResponse } from '@nestjs/platform-node';
import { uploadToDisk, type StoredUpload } from '@nestjs/storage';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { z } from 'zod';
import type { User } from '../users/user.js';
import { FILE_TYPES, MAX_FILE_SIZE } from './file-rules.js';
import { listFilesQuerySchema, type ListFilesQuery } from './files.schemas.js';
import { FilesService } from './files.service.js';

const fileId = { schema: z.uuid() };

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      // Streams the file onto the disk as it arrives, after checking its first bytes.
      storage: uploadToDisk({
        contentTypes: FILE_TYPES,
        // The authentication guard has run: the key starts with the owner's id.
        key: (file, req: { user: User }) =&gt; \`\${req.user.id}/\${randomUUID()}\${file.extension}\`,
      }),
      limits: { fileSize: MAX_FILE_SIZE, files: 1 },
      // File names in UTF-8, as browsers send them, rather than multer's default latin1.
      defParamCharset: 'utf8',
    }),
  )
  upload(@CurrentUser('id') userId: string, @UploadedFile() file: StoredUpload | undefined) {
    if (!file) {
      throw new BadRequestException('Attach the file as the "file" field');
    }
    return this.filesService.create(userId, file);
  }

  @Get()
  findAll(@CurrentUser('id') userId: string, @Query({ schema: listFilesQuerySchema }) query: ListFilesQuery) {
    return this.filesService.findAll(userId, query);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', fileId) id: string) {
    return this.filesService.findOne(userId, id);
  }

  @Get(':id/content')
  content(
    @CurrentUser('id') userId: string,
    @Param('id', fileId) id: string,
    @Req() req: NodeRequest,
    @Res({ passthrough: true }) res: NodeResponse,
  ) {
    return this.filesService.content(userId, id, req, res);
  }

  @Get(':id/link')
  link(@CurrentUser('id') userId: string, @Param('id', fileId) id: string) {
    return this.filesService.link(userId, id);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('id', fileId) id: string) {
    return this.filesService.remove(userId, id);
  }
}</code></pre>
<p><code>upload()</code> 실행시 파일이 디스크에 있으며, 이 체크는 전달되었습니다.</p>
<ul>
<li>가드 랜은 먼저. 유효한 토큰이 몸의 바이트 전에 401을 얻지 않고 요청은 읽습니다. <code>req.user</code>은 <code>key()</code>가 주인의 ID로 시작하는 열쇠를 구축 할 때 설정됩니다.</li>
<li><strong>유형은 바이트가 무엇인지, 클라이언트가 말한다.</strong> 브라우저는 파일 이름에서 추측하는 유형을 보내고, 스크립트는 아무것도 보냅니다. <code>uploadToDisk()</code>은 파일의 첫 바이트를 읽고, 서명에서 그것의 유형을 검출하고, 바이트를 쓰기 전에 <code>FILE_TYPES</code>에 <code>415 Unsupported Media Type</code>에 아무 것도 거절합니다. <code>image/png</code>로 전송된 텍스트 파일은 거부되며 <code>.png</code>로 이름이 변경된 PDF는 PDF로 저장됩니다.</li>
<li>크기는 파일 스트림으로 계산됩니다. multer는 <code>limits.fileSize</code>에서 읽는 중지를 중지하고 <code>uploadToDisk()</code>는 그것이 받은 것을 유지하는 것을 거부합니다. 클라이언트는 <code>413 Payload Too Large</code>를 <a href="#/http/file-upload#file-size-limit">파일 크기 제한</a> 설명으로 가져 오고, 아무것도 저장되지 않습니다. <code>files: 1</code>는 <code>400 Too many files</code>와 동일한 요청에 두 번째 파일을 거부하고 첫 번째 것은 하나가 유지되지 않습니다.</li>
<li>키는 서버의입니다. 소유자의 ID, 무작위 UUID 및 탐지 유형의 확장. 클라이언트의 파일 이름은 경로의 일부가되지 않습니다.</li>
</ul>
<p><code>ParseFilePipe</code> 및 그 검증자는 파일 업로드 챕터가 설명되어, 인터셉터가 끝난 후, 스트림 파일이 이미 저장되고 <code>FileTypeValidator</code>는 메모리에 파일이 필요합니다. <code>uploadToDisk()</code>로 엔진은 두 가지 검사를 수행합니다. <code>@UploadedFile()</code>는 <code>StoredUpload</code> : <code>key</code>, <code>size</code> 및 <code>contentType</code>, multer의 <code>originalname</code> 및 <code>mimetype</code>, 클라이언트의 주장과 함께 검출 된 유형을 반환합니다. <a href="#/http/file-upload#file-validation">↗ file upload chapter</a></p>
<p><code>defParamCharset: 'utf8'</code>은 독일 송장 이름과 같은 ASCII를 일반하지 않는 이름에 대한 문제입니다. 브라우저와 컬은 UTF-8 파일 이름을 보내고, multer는 라틴-1로 기본적으로 디코딩합니다. 그래서 각 비 ASCII 문자는 두 개의 잘못된 것으로 저장됩니다.</p>
<h2 id="stay-within-the-quota">할당량 내에서 숙박</h2>
<p>파일이 저장됩니다; 녹음은 서비스 작업이며, 따라서 할당량입니다. 명백한 버전은 사용자의 사용법을 읽고, 새로운 파일이 적합하고, 새로운 사용법을 쓰기를 검사합니다. 두 가지 모두 같은 사용법을 읽는 두 가지 업로드, 모두 체크를 통과, 모두 기록됩니다. 이 튜토리얼의 끝에서 테스트는 10,000 바이트의 할당량에 대해 한 번에 5 3,000 바이트 업로드를 보냅니다. 그 버전은 모든 실행에서 5 가지를 모두 허용했습니다.</p>
<p>아래에서 체크인하고 할당량을 한 문장으로 가져가십시오.</p>
<pre data-lang='typescript title="src/files/files.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { StorageDisk, type StoredUpload } from '@nestjs/storage';
import { and, desc, eq, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { files, users } from '../database/schema.js';
import type { ListFilesQuery } from './files.schemas.js';

// What the API returns: everything but the storage key.
const columns = {
  id: files.id,
  name: files.name,
  contentType: files.contentType,
  size: files.size,
  createdAt: files.createdAt,
};

@Injectable()
export class FilesService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    // The default disk: the only one, \`files\`.
    private readonly disk: StorageDisk,
  ) {}

  /** Records an upload that \`uploadToDisk()\` has already stored, if it fits in the owner's quota. */
  async create(ownerId: string, upload: StoredUpload) {
    try {
      return await this.db.transaction(async (tx) =&gt; {
        // Checks and takes the quota in one statement: two uploads can't both fit in the last free bytes.
        const [owner] = await tx
          .update(users)
          .set({ storageUsed: sql\`\${users.storageUsed} + \${upload.size}\` })
          .where(and(eq(users.id, ownerId), sql\`\${users.storageUsed} + \${upload.size} &lt;= \${users.storageQuota}\`))
          .returning({ id: users.id });
        if (!owner) {
          throw new ConflictException('Storage quota exceeded');
        }
        const [file] = await tx
          .insert(files)
          .values({
            ownerId,
            key: upload.key,
            name: displayName(upload.originalname),
            // Detected from the bytes: \`upload.mimetype\` is only what the client claimed.
            contentType: upload.contentType,
            size: upload.size,
          })
          .returning(columns);
        return file;
      });
    } catch (error) {
      // The bytes are stored already: don't leave them behind for a file that doesn't exist.
      await this.disk.delete(upload.key);
      throw error;
    }
  }

  findAll(ownerId: string, { limit, offset }: ListFilesQuery) {
    return this.db
      .select(columns)
      .from(files)
      .where(eq(files.ownerId, ownerId))
      .orderBy(desc(files.createdAt), desc(files.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(ownerId: string, id: string) {
    const [file] = await this.db.select(columns).from(files).where(this.owned(ownerId, id));
    return file ?? notFound();
  }

  async usage(ownerId: string) {
    const [usage] = await this.db
      .select({ used: users.storageUsed, quota: users.storageQuota })
      .from(users)
      .where(eq(users.id, ownerId));
    return usage;
  }

  // content(), link() and remove() follow in the next sections.

  private owned(ownerId: string, id: string) {
    return and(eq(files.id, id), eq(files.ownerId, ownerId));
  }
}

function notFound(): never {
  throw new NotFoundException('File not found');
}

/** The client's file name, without control characters, at most 255 characters. */
function displayName(originalname: string): string {
  const name = originalname.replace(/[\\x00-\\x1f\\x7f]/g, '').trim();
  return name.slice(0, 255) || 'file';
}</code></pre>
<ul>
<li><code>UPDATE</code>은 할당량 내에서 정상 숙박만 파일 크기에 추가합니다. PostgreSQL은 업데이트하는 동안 사용자의 행을 잠금하므로, 두 번째 업로드의 <code>UPDATE</code>는 첫 번째 거래가 완료 될 때까지 기다립니다. 그런 다음 사용이 왼쪽을 참조하십시오. 파일이 적합하지 않을 때, 문은 행을 변경하고 아무것도 반환하지 않고, 서비스 던지기.</li>
<li>행과 사용은 함께 변경됩니다. 삽입은 <code>tx</code>을 통해 동일한 거래에서 실행되므로 오류 삽입은 할당량을 다시 제공합니다. <a href="#/data/drizzle#drizzle-transactions">↗ transaction</a></li>
<li><strong>삭제된 업로드의 바이트가 삭제됩니다.</strong> <code>uploadToDisk()</code>은 핸들러 랜 앞에 저장했습니다. 나중에 잘못되면 할당량 또는 데이터베이스 오류가 발생하면 <code>catch</code>가 제거되므로 거부된 업로드는 할당량이 없는 공간도 사용하지 않습니다.</li>
<li><strong>할당량은 409, 413이 아닌 것입니다.</strong> <code>413</code>은 이 파일이 허용되기 때문에 너무 크다고 클라이언트에게 알려줍니다. <code>409 Conflict</code>는 요청이 괜찮은지 말해주지만 계정의 상태는 다음과 같이 거부합니다. 일부 파일을 삭제하고 동일한 업로드가 성공합니다.</li>
<li>크기와 유형은 저장된 것과 같이 올려집니다: <code>upload.size</code>는 바이트가 쓴, <code>upload.contentType</code> 검출한 유형입니다.</li>
</ul>
<p>목록은 페이지 크기와 오프셋을 가지고, 노트는 JWT 튜토리얼에서했다 :</p>
<pre data-lang='typescript title="src/files/files.schemas"'><code>import { z } from 'zod';

export const listFilesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListFilesQuery = z.infer&lt;typeof listFilesQuerySchema&gt;;</code></pre>
<p>이용이 업로드되기 전에 경고 할 수 있는 클라이언트는 거부됩니다 :</p>
<pre data-lang='typescript title="src/files/storage-usage.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { FilesService } from './files.service.js';

@Controller('me/storage')
export class StorageUsageController {
  constructor(private readonly filesService: FilesService) {}

  // Bytes used and allowed, so a client can warn before an upload is refused.
  @Get()
  usage(@CurrentUser('id') userId: string) {
    return this.filesService.usage(userId);
  }
}</code></pre>
<h2 id="download-files">다운로드 파일</h2>
<p>다운로드 서비스를 통해 이동, 이는 그것의 ID 및 그것의 소유자에 의해 파일을 찾을, 그래서 다른 사람의 파일은 404, 존재하지 않는 파일과 같은 대답이다. 위에 파일을 손으로 두 가지 방법이 있습니다.</p>
<pre data-lang='typescript title="src/files/files.service"'><code>import type { NodeRequest, NodeResponse } from '@nestjs/platform-node';
import { serveFile, StorageDisk, type StoredUpload } from '@nestjs/storage';
// ...

  /** Streams the file as the response, with its type, length and name. */
  async content(ownerId: string, id: string, req: NodeRequest, res: NodeResponse) {
    const { key, name } = await this.stored(ownerId, id);
    return serveFile(this.disk, key, { req, res, filename: name });
  }

  /** A link that downloads the file without a token, for the next five minutes. */
  async link(ownerId: string, id: string) {
    const { key, name } = await this.stored(ownerId, id);
    const url = await this.disk.signedUrl(key, { expiresIn: '5m', filename: name });
    return { url, expiresIn: 300 };
  }
  // ...

  private async stored(ownerId: string, id: string) {
    const [file] = await this.db
      .select({ key: files.key, name: files.name })
      .from(files)
      .where(this.owned(ownerId, id));
    return file ?? notFound();
  }
  // ...
}</code></pre>
<ul>
<li><code>content()</code>는 API를 통해 파일을 스트림합니다. <code>serveFile()</code>는 디스크의 스트림의 <code>StreamableFile</code>를 반환하므로 <code>Content-Type</code> ( 감지 형), <code>Content-Length</code>, <code>Content-Disposition: attachment</code> 파일 이름, <code>ETag</code>, <code>Cache-Control: private</code>, 공유 캐시가 하나의 사용자의 파일 및 <code>X-Content-Type-Options: nosniff</code>를 유지하지 않도록 브라우저는 절대 입력을 두 번째로 추측하지 않습니다. <code>Range</code> 요청을 <code>206</code>로 답변합니다. 다운로드 이력서를 해보자. 자세한 내용은 파일 저장을 참조하고 <code>StreamableFile</code> 자체에 대한 <a href="#/http/file-upload#response-headers">응답 헤더</a>를 참조하십시오. <a href="#/application/file-storage#upload-product-photos">↗ 파일 저장소</a></li>
<li><code>link()</code>는 서명한 URL을 반환합니다. 이는 다음 5 분 동안 토큰없이 파일을 다운로드합니다. 웹 페이지는 <code>Authorization</code> 헤더를 보내지 않고 S3로 다운로드가 API를 통과하지 않는 링크 또는 <code>&lt;img&gt;</code> 태그에 넣어 할 수 있습니다. 링크가 만료될 때까지 사용할 수 있는 사람은 누구나, 수정할 수 없습니다, 그래서 그것을 짧게 유지. 링크가 발행될 때 소유자가 체크됩니다. 링크 자체는 체크가 필요하지 않습니다.</li>
<li>원래 이름은 클라이언트의, 제어 문자없이 와서 저장. 다운로드 이름으로만 보내지게 됩니다: <code>serveFile()</code>는 <code>Content-Disposition</code>에서 ASCII fallback, <code>filename*</code>로 나머지를 넣었습니다.</li>
</ul>
<p>S3와 함께, 물통에 서명한 링크 포인트, 그 자체를 검증합니다. 로컬 디스크로, 그들은 애플리케이션에 포인트, 이는 그들이 파일을 할당하고 제공하는 경로가 필요합니다:</p>
<pre data-lang='typescript title="src/files/downloads.controller"'><code>import { Controller, Get, Req, Res } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import type { NodeRequest, NodeResponse } from '@nestjs/platform-node';
import { serveSignedUrl, StorageDisk } from '@nestjs/storage';
import { ApiSecurity } from '@nestjs/swagger';

/**
 * Serves the local disk's signed links. They carry their own permission, so the route is
 * public. With S3, the links point at the bucket, and this route answers 404.
 */
@Public()
@ApiSecurity({})
@Controller('downloads')
export class DownloadsController {
  constructor(private readonly disk: StorageDisk) {}

  @Get()
  download(@Req() req: NodeRequest, @Res({ passthrough: true }) res: NodeResponse) {
    return serveSignedUrl(this.disk, { req, res });
  }
}</code></pre>
<p>경로는 <code>@Public()</code>: 인증 가드는 그렇지 않으면 토큰을 요청하고 링크의 서명은 권한입니다. <code>serveSignedUrl()</code>는 서명과 만료를 확인하고 <code>403</code>를 수정하거나 만료된 링크에 대한 답변을 확인합니다.</p>
<pre data-lang='typescript title="src/files/files.module"'><code>import { Module } from '@nestjs/common';
import { DownloadsController } from './downloads.controller.js';
import { FilesController } from './files.controller.js';
import { FilesService } from './files.service.js';
import { StorageUsageController } from './storage-usage.controller.js';

@Module({
  controllers: [FilesController, StorageUsageController, DownloadsController],
  providers: [FilesService],
})
export class FilesModule {}</code></pre>
<h2 id="delete-files">삭제된 파일들</h2>
<p>파일은 행이며, 두 가지 시스템에서 트랜잭션을 공유 할 수 없습니다. 그들 중 하나는 처음이고, 두 가지 사이에 충돌이 뒤에 있습니다.</p>
<ul>
<li>바이트는 먼저 행을 뺀 다음 행을 갖습니다. 이때는 바이트가 사라지는 행을 떨어뜨립니다. 이 사용자는 목록에서 파일을 볼 수 있으며 다운로드가 실패합니다.</li>
<li>행은 먼저 바이트 : 충돌은 행 포인트가없는 바이트를 나타낸다. 사용자는 잘못하지 않습니다. 비용은 저장입니다.</li>
</ul>
<p>그래서 행은 먼저 간다 :</p>
<pre data-lang='typescript title="src/files/files.service"'><code>import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
// ...

@Injectable()
export class FilesService {
  private readonly logger = new Logger(FilesService.name);

  // ...

  async remove(ownerId: string, id: string): Promise&lt;void&gt; {
    // The row first, and the quota with it, in one transaction.
    const { key } = await this.db.transaction(async (tx) =&gt; {
      const [deleted] = await tx
        .delete(files)
        .where(this.owned(ownerId, id))
        .returning({ key: files.key, size: files.size });
      if (!deleted) {
        notFound();
      }
      await tx
        .update(users)
        .set({ storageUsed: sql\`\${users.storageUsed} - \${deleted.size}\` })
        .where(eq(users.id, ownerId));
      return deleted;
    });
    // Then the bytes. If this fails, they're an orphan, which the cleanup job removes;
    // the file is gone for the user either way.
    try {
      await this.disk.delete(key);
    } catch (error) {
      this.logger.warn(\`Could not delete \${key}: \${String(error)}\`);
    }
  }
  // ...
}</code></pre>
<p>한 거래에서 행과 사용 변화, 바이트는 일단 그것을 투입 한 번 삭제됩니다. 동일한 파일에 대한 두 <code>DELETE</code> 요청은 두 번 공간을 무료로하지 않습니다 : 두 번째는 <code>DELETE</code>은 행에 첫 번째 거래의 잠금을 기다립니다, 다음 아무것도 발견, 그리고 답변 404. 바이트를 삭제하면 요청이 여전히 성공합니다. 파일이 사용자를 위해 사라지기 때문에 바이트가 나올 것입니다.</p>
<p>Orphans는 3 개 장소에서 왔습니다. 업로드 및 녹음 사이에 중지하는 프로세스는 바이트의 실패 삭제 및 삭제 된 사용자 인 <code>key</code>의 <code>ON DELETE CASCADE</code>을 줄이지만 바이트를 줄이지 못합니다. 정리 작업은 제거. 하루에 한 번, <code>listAll()</code>로 디스크를 나열합니다. 각 파일 <code>key</code> 및 <code>lastModified</code>를 반환하면 배치의 <code>files</code> 테이블에서 키가 높고 <code>files</code>를 행하지 않고 1 시간 이상 삭제합니다. 나이는 저장되지만 아직 기록되지 않은 업로드에서 멀리 유지. <a href="#/application/task-scheduling">@nestjs/schedule</a>로 실행, <a href="#/reliability/locks#run-each-job-on-one-instance">@nestjs/locks</a>로 한 번에 한 인스턴스에. 사용자가 계정을 삭제할 때, 키는 id로 시작되므로 <code>listAll()</code>는 <code>prefix</code>이 <code>files</code>를 즉시 찾습니다.</p>
<h2 id="use-s3-in-production">S3을 생산하는 데</h2>
<p>프로덕션에서 디스크는 물통입니다. 환경 변화만: 모든 서비스, 관제사 및 서명한 연결은 작동을 지킵니다. <code>S3Disk</code>은 표준 <code>AWS_ACCESS_KEY_ID</code> 및 <code>AWS_SECRET_ACCESS_KEY</code> 변수에서 자격 증명을 읽습니다. AWS S3를 위해:</p>
<pre data-lang="bash"><code>STORAGE_DRIVER=s3
S3_BUCKET=files-api-production
S3_REGION=eu-central-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=</code></pre>
<p>S3- 호환 저장소의 경우 <code>S3_ENDPOINT</code>: <code>https://&lt;account id&gt;.r2.cloudflarestorage.com</code> with <code>S3_REGION=auto</code> for Cloudflare R2, 또는 <code>S3_FORCE_PATH_STYLE=true</code>를 가진 MinIO 서버의 URL을 추가합니다. 누락된 설정은 시작시 애플리케이션을 중지합니다. 업로드를 허용하기 전에:</p>
<pre data-lang="bash"><code>$ STORAGE_DRIVER=s3 npm run start
ERROR [ExceptionHandler] Error: Config validation error: S3_BUCKET: Required when STORAGE_DRIVER is s3
$ STORAGE_DRIVER=s3 S3_BUCKET=files-api-production npm run start
ERROR [ExceptionHandler] TypeError: S3Disk needs credentials: pass \`credentials: { accessKeyId, secretAccessKey }\` (or a function returning them), or set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY</code></pre>
<p>S3 디스크로 <code>GET /files/:id/link</code>은 300초 후에 만료되는 버킷에 할당된 URL을 반환하고 다운로드의 이름을 운반하고, 애플리케이션의 <code>/downloads</code> 경로 답변 404 (<code>localhost:9000</code>, 버킷 <code>files-dev</code>, 경로 스타일에 저장하는 데) :</p>
<pre data-lang="json"><code>{"url":"http://localhost:9000/files-dev/d4614e84-dc0c-4539-a0af-3c7131b2a11a/dae1b7a8-0e79-429e-9c69-e572cdf20174.png?response-content-disposition=attachment%3B%20filename%3D%22avatar2.png%22&amp;X-Amz-Algorithm=AWS4-HMAC-SHA256&amp;X-Amz-Credential=...&amp;X-Amz-Date=20261119T224101Z&amp;X-Amz-Expires=300&amp;X-Amz-SignedHeaders=host&amp;X-Amz-Signature=0323f9039100...","expiresIn":300}</code></pre>
<p>버킷이 도달 할 수없는 경우, 업로드는 500 실패하고 아무것도 기록됩니다.</p>
<p>S3에 스트림을 업로드 폴더에 할: 파일 최대 8 MiB 하나의 요청에 올라갑니다, 그리고 더 긴 하나, 또는 길이가 앞에 알려진 스트림, 어느 것이 실패하면, 어떤 실패, 그래서 실패 업로드는 파일을되지 않습니다. <code>S3Disk</code>은 <code>fetch</code> 이상의 S3에 대해 이야기하며 <code>node:crypto</code>에서 Signature Version 4와 함께 설치하기 위해 AWS SDK가 없습니다. retries, timeouts 및 기타 서비스에 대한 생산에 S3 또는 R2를 사용하십시오. <a href="#/application/file-storage#use-s3-or-r2-in-production">↗ Use S3 or R2 in production</a></p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>애플리케이션을 시작:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>로그인 및 액세스 토큰 유지 (tokens 및 긴 값은 여기와 아래 단축됩니다) :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>이미지 업로드, 디렉터리에서 <code>avatar.png</code> (과 사본, <code>avatar2.png</code>), 작은 PDF로 이름 <code>Rechnung März "Q1".pdf</code>, 메모.txt 및 11 MiB 비디오.png. 이미지로 선언된 텍스트 파일은 거부되며, 10 MiB 이상의 파일이며 저장되지 않습니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files -H "$ADA" -F file=@avatar.png
{"id":"e48f0fb4-2033-43e3-82d7-0070d56aac80","name":"avatar.png","contentType":"image/png","size":80,"createdAt":"2026-11-19T22:32:19.415Z"}
$ curl localhost:3000/files -H "$ADA" -F 'file=@notes.txt;type=image/png'
{"message":"File type not allowed. Allowed types: image/jpeg, image/png, image/webp, image/gif, application/pdf","error":"Unsupported Media Type","statusCode":415}
$ curl localhost:3000/files -H "$ADA" -F file=@video.png
{"message":"File too large","error":"Payload Too Large","statusCode":413}</code></pre>
<p>PDF를 일반 ASCII가 아닌 이름으로 업로드하고, 파일을 목록, 최신판:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files -H "$ADA" -F 'file=@Rechnung März "Q1".pdf'
{"id":"c45d329d-3130-47b6-bf1e-07b5a5d4cb50","name":"Rechnung März \\"Q1\\".pdf","contentType":"application/pdf","size":30,"createdAt":"2026-11-19T22:32:19.517Z"}
$ curl localhost:3000/files -H "$ADA"
[{"id":"c45d329d-3130-47b6-bf1e-07b5a5d4cb50","name":"Rechnung März \\"Q1\\".pdf",...},{"id":"e48f0fb4-2033-43e3-82d7-0070d56aac80","name":"avatar.png",...}]</code></pre>
<p>API를 통해 이미지를 다운로드하고 헤더를 살펴봅니다. PDF의 이름은 ASCII fallback을 얻고, <code>filename*</code>의 정확한 이름을 얻고 있습니다. 범위 요청은 <code>206</code>를 가져옵니다.</p>
<pre data-lang="bash"><code>$ curl -sD - -o avatar-copy.png localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/content -H "$ADA" | grep -iE '^(HTTP|content-|cache-control|x-content|etag)'
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
ETag: "50-660a8b34ff823"
Cache-Control: private
Content-Type: image/png
Content-Disposition: attachment; filename="avatar.png"
Content-Length: 80
$ curl -sD - -o /dev/null localhost:3000/files/c45d329d-3130-47b6-bf1e-07b5a5d4cb50/content -H "$ADA" | grep -i content-disposition
Content-Disposition: attachment; filename="Rechnung M_rz _Q1_.pdf"; filename*=UTF-8''Rechnung%20M%C3%A4rz%20%22Q1%22.pdf
$ curl -s -o /dev/null -w '%{http_code}\\n' -r 0-7 localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/content -H "$ADA"
206</code></pre>
<p>서명한 링크를 가져 와서 토큰없이 파일을 다운로드하십시오. 변경 된 링크는 거부됩니다.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/link -H "$ADA"
{"url":"http://localhost:3000/downloads?key=d4614e84-dc0c-4539-a0af-3c7131b2a11a%2F8758a3d5-f18a-4cc2-a65c-970825c0de30.png&amp;expires=1795127846&amp;disposition=attachment%3B+filename%3D%22avatar.png%22&amp;signature=PgRNmG5AH1hf...","expiresIn":300}
$ LINK="http://localhost:3000/downloads?key=...&amp;signature=PgRNmG5AH1hf..."
$ curl -sD - -o /dev/null "$LINK" | grep -iE '^(HTTP|content-)'
HTTP/1.1 200 OK
Content-Type: image/png
Content-Disposition: attachment; filename="avatar.png"
Content-Length: 80
$ curl "\${LINK/avatar/secret}"
{"message":"Invalid signed URL","error":"Forbidden","statusCode":403}</code></pre>
<p><code>BOB</code>의 토큰과 함께 두 번째 사용자 인 Ada의 파일에 404을 가져 가라. 그들은 그것을 요구하고, 콘텐츠 또는 링크 :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/link -H "$BOB"
{"message":"File not found","error":"Not Found","statusCode":404}</code></pre>
<p>Ada를 할당하십시오 200 바이트의 할당량을, 채우십시오. 파일을 삭제하면 공간 뒤를 제공하지만 다른 80 바이트에 충분하지 않습니다.</p>
<pre data-lang="bash"><code>$ docker exec files-db psql -U postgres -d files -c "UPDATE users SET storage_quota = 200 WHERE email = 'ada@example.com'"
$ curl localhost:3000/files -H "$ADA" -F file=@avatar2.png
{"id":"19b1b81b-7513-4dd2-b116-c1f556deb190","name":"avatar2.png","contentType":"image/png","size":80,"createdAt":"2026-11-19T22:32:36.780Z"}
$ curl localhost:3000/me/storage -H "$ADA"
{"used":190,"quota":200}
$ curl -i -X DELETE localhost:3000/files/c45d329d-3130-47b6-bf1e-07b5a5d4cb50 -H "$ADA"
HTTP/1.1 204 No Content
$ curl localhost:3000/me/storage -H "$ADA"
{"used":160,"quota":200}
$ curl localhost:3000/files -H "$ADA" -F file=@avatar2.png
{"message":"Storage quota exceeded","error":"Conflict","statusCode":409}</code></pre>
<p>파일은 <code>storage/</code>, 사용자 당 하나의 폴더에 있습니다. 키 아래에 선택된 서버. 거부 된 업로드는 뒤에 아무것도 남아:</p>
<pre data-lang="bash"><code>$ find storage -type f
storage/d4614e84-dc0c-4539-a0af-3c7131b2a11a/dae1b7a8-0e79-429e-9c69-e572cdf20174.png
storage/d4614e84-dc0c-4539-a0af-3c7131b2a11a/8758a3d5-f18a-4cc2-a65c-970825c0de30.png</code></pre>
<h2 id="test-it">테스트</h2>
<p>PGlite와 같은 in-process 데이터베이스에 대해 문제가있는 보증은 단일 연결이있어, 요청은 절대로 경주하지 않습니다. 그래서 <a href="#/application/file-storage#testing">테스트</a>는 실제 PostgreSQL 서버에 대해 실행, 연결 풀을 통해, 전자 상거래 튜토리얼에서. 파일은 <code>InMemoryDisk</code>로 이동, 다른 디스크와 같은 행동하고 테스트가 저장되는 것을 볼 수 있도록 <code>keys()</code>. <code>STORAGE_MODULE_OPTIONS</code>를 덮는 것은 공장이 돌려보내는 것을 대체합니다 (시험을 보십시오). 구성은 여전히 서명 키가 필요하므로 테스트 환경에 하나를 추가하십시오. <a href="#/tutorials/ecommerce-backend#test-it">↗ e-commerce tutorial</a></p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      STORAGE_SIGNING_KEY: 'test-only-signing-key-0123456789abcdef',
    },
  },
});</code></pre>
<p><code>app.inject()</code>는 요청체를 지정한대로 보내므로, 이 테스트는 플랫폼 <code>FormData</code>를 사용하여 멀티 파트 바디를 구축하여 요청을 인코딩하고 경계를 선택합니다.</p>
<pre data-lang='typescript title="test/files.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { InMemoryDisk, STORAGE_MODULE_OPTIONS } from '@nestjs/storage';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { files, users } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so concurrent uploads really race.
const url = process.env.TEST_DATABASE_URL;

/** A file that starts like a PNG, padded to \`size\` bytes. */
const png = (size: number) =&gt;
  Buffer.concat([Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex'), Buffer.alloc(size - 16)]);

/** A multipart/form-data body, built by the platform's FormData. */
async function form(content: Buffer, filename: string, type = 'application/octet-stream') {
  const body = new FormData();
  body.append('file', new Blob([content], { type }), filename);
  const req = new Request('http://localhost/', { method: 'POST', body });
  return {
    payload: Buffer.from(await req.arrayBuffer()),
    headers: { 'content-type': req.headers.get('content-type')! },
  };
}

describe.skipIf(!url)('Files API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  const disk = new InMemoryDisk({
    signedUrls: { baseUrl: 'http://localhost:3000/downloads', keys: ['test-only-signing-key-0123456789abcdef'] },
  });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      // The files go to memory: the test checks what the disk holds with keys().
      .overrideProvider(STORAGE_MODULE_OPTIONS)
      .useValue({ disks: { files: disk } })
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too
  beforeEach(() =&gt; disk.clear());

  let clients = 0;

  /** Signs a user up, and returns the headers that authenticate as them. */
  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user gets an address of their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  async function upload(headers: Record&lt;string, string&gt;, content: Buffer, filename: string, type?: string) {
    const body = await form(content, filename, type);
    return app.inject({ method: 'POST', url: '/files', headers: { ...headers, ...body.headers }, payload: body.payload });
  }

  it('uploads a file and streams it back with its type and name', async () =&gt; {
    const ada = await signUp('ada@example.com');
    const content = png(2048);

    const created = await upload(ada, content, 'avatar.png', 'image/png');
    expect(created.statusCode).toBe(201);
    const file = created.json&lt;{ id: string }&gt;();
    expect(file).toMatchObject({ name: 'avatar.png', contentType: 'image/png', size: 2048 });

    const download = await app.inject({ method: 'GET', url: \`/files/\${file.id}/content\`, headers: ada });
    expect(download.statusCode).toBe(200);
    expect(download.headers['content-type']).toBe('image/png');
    expect(download.headers['content-disposition']).toBe('attachment; filename="avatar.png"');
    expect(download.rawPayload).toEqual(content);
  });

  it('refuses a file of the wrong type, or too large, and stores nothing', async () =&gt; {
    const ada = await signUp('ada-refused@example.com');

    // A text file that claims to be an image: the bytes decide.
    const text = await upload(ada, Buffer.from('&lt;script&gt;alert(1)&lt;/script&gt;'), 'cat.png', 'image/png');
    expect(text.statusCode).toBe(415);
    const big = await upload(ada, png(10 * 1024 * 1024 + 1), 'big.png', 'image/png');
    expect(big.statusCode).toBe(413);

    expect(disk.keys()).toEqual([]);
    const usage = await app.inject({ method: 'GET', url: '/me/storage', headers: ada });
    expect(usage.json()).toMatchObject({ used: 0 });
  });

  it('never lets concurrent uploads exceed the quota', async () =&gt; {
    const ada = await signUp('ada-quota@example.com');
    await db.update(users).set({ storageQuota: 10_000 }).where(eq(users.email, 'ada-quota@example.com'));

    // Five uploads of 3,000 bytes at once, against 10,000 bytes of quota: three fit.
    const results = await Promise.all(Array.from({ length: 5 }, (_, i) =&gt; upload(ada, png(3_000), \`\${i}.png\`)));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, 201, 201, 409, 409]);
    const usage = await app.inject({ method: 'GET', url: '/me/storage', headers: ada });
    expect(usage.json()).toEqual({ used: 9_000, quota: 10_000 });
    // The refused uploads' bytes were deleted again.
    expect(disk.keys()).toHaveLength(3);
  });

  it("answers 404 for someone else's file", async () =&gt; {
    const ada = await signUp('ada-owner@example.com');
    const bob = await signUp('bob@example.com');
    const { id } = (await upload(ada, png(100), 'avatar.png')).json&lt;{ id: string }&gt;();

    for (const path of [\`/files/\${id}\`, \`/files/\${id}/content\`, \`/files/\${id}/link\`]) {
      expect((await app.inject({ method: 'GET', url: path, headers: bob })).statusCode).toBe(404);
    }
    expect((await app.inject({ method: 'DELETE', url: \`/files/\${id}\`, headers: bob })).statusCode).toBe(404);
    expect(disk.keys()).toHaveLength(1);
  });

  it('downloads through a signed link, which works without a token', async () =&gt; {
    const ada = await signUp('ada-link@example.com');
    const { id } = (await upload(ada, png(100), 'avatar.png')).json&lt;{ id: string }&gt;();

    const { url: link } = (await app.inject({ method: 'GET', url: \`/files/\${id}/link\`, headers: ada })).json&lt;{ url: string }&gt;();
    const { pathname, search } = new URL(link);
    const download = await app.inject({ method: 'GET', url: pathname + search });
    expect(download.statusCode).toBe(200);
    expect(download.rawPayload).toEqual(png(100));

    const tampered = await app.inject({ method: 'GET', url: pathname + search.replace('avatar', 'secret') });
    expect(tampered.statusCode).toBe(403);
  });

  it('deletes the row, then the bytes, once even when asked twice at once', async () =&gt; {
    const ada = await signUp('ada-delete@example.com');
    const { id } = (await upload(ada, png(500), 'avatar.png')).json&lt;{ id: string }&gt;();

    const results = await Promise.all([1, 2].map(() =&gt; app.inject({ method: 'DELETE', url: \`/files/\${id}\`, headers: ada })));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([204, 404]);
    const usage = await app.inject({ method: 'GET', url: '/me/storage', headers: ada });
    expect(usage.json()).toMatchObject({ used: 0 });
    expect(disk.keys()).toEqual([]);
    expect(await db.select().from(files).where(eq(files.id, id))).toEqual([]);
  });
});</code></pre>
<p>테스트에 대한 데이터베이스를 작성, 그들은 테이블을 압착하고 다른 후 테스트 파일을 실행하기 때문에:</p>
<pre data-lang="bash"><code>$ docker exec files-db psql -U postgres -c "CREATE DATABASE files_test"
$ TEST_DATABASE_URL=postgres://postgres:files@localhost:5432/files_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  11 passed (11)</code></pre>
<p>두 번째 파일은 JWT 튜토리얼의 새로 고침 토큰 저장소 테스트, 변경되지 않습니다. 두 같은 데이터베이스의 truncate 테이블, 따라서 <code>--no-file-parallelism</code>. <a href="#/tutorials/rest-api-jwt-authentication#test-it">↗ refresh-token store test</a></p>
<p>읽힌 <code>create()</code>의 쿼타 <code>UPDATE</code>을 대체, 자바 스크립트 및 쓰기에 체크, 그리고 "이것이 동시 업로드는 할당량을 초과" 실패: 모든 5 업로드는 201를 얻을.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<p>JWT 튜토리얼의 체크리스트에 모두 적용. 특정 파일에 대한: <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">↗ checklist</a></p>
<ul>
<li><code>STORAGE_DRIVER</code>을 <code>s3</code>로 설정하십시오. 컨테이너의 디스크에 파일이 다음 배포에서 사라지고 다른 인스턴스는 읽을 수 없습니다. 저장 모듈은 <code>NODE_ENV=production</code>를 가진 로컬 디스크를 찾을 때 시작시 경고를 기록합니다.</li>
<li><strong>물통을 개인 유지하십시오.</strong> 모든 다운로드는 API 또는 서명된 링크를 통해 이동, 그래서 물통은 전혀 공공 액세스가 필요하지 않습니다. <code>s3:GetObject</code>, <code>s3:PutObject</code>, <code>s3:DeleteObject</code> 및 <code>s3:ListBucket</code>를 적용하고 다른 것에 부여하십시오. <code>s3:ListBucket</code>없이, S3는 <code>404</code> 대신 <code>403</code>를 가진 누락 된 파일에 대한 요청을 답변합니다.</li>
<li><strong>Abort incomplete 멀티 파트 업로드.</strong> 하루가 끝난 후 버킷의 수명주기 규칙은 뒤에 충돌 한 업로드를 제거합니다. cleanup 작업은 파일을 완료하는 orphans를 제거합니다.</li>
<li><strong>큰 파일에 대한 요청 타임 아웃을 제기.</strong> Node 어댑터는 Node의 기본 <code>requestTimeout</code>을 300초(서버 타임아웃 참조)로 유지한다. 10 MiB 업로드는 느린 모바일 연결에 적합하며 1GB는 불가능할 수 있다. API 앞에 프록시는 보통 자체의 신체 크기 제한이 있습니다. <a href="#/http/performance#server-timeouts">↗ Server timeouts</a></li>
<li>API의 원래 인라인으로 업로드하지 마십시오. <code>serveFile()</code>은 인라인으로 요청하지 않고 첨부 파일을 보내고, 스크립트를 실행할 수 없는 유형만을 위해 <code>nosniff</code>를 보냅니다. 그 방법을 유지하십시오: 업로드 된 HTML 또는 SVG 파일, 인라인 표시, 사이트 쿠키와 함께 실행.</li>
<li><strong>링크를 계속 .</strong> 5 분은 페이지가 바로 사용 링크를 위해 많이 있습니다. 개발 및 CI의 로컬 디스크에 대한 비밀의 서명 키를 유지하고 <code>keys</code>에서 새로운 키를 먼저 넣어 회전.</li>
<li>프로젝트의 <strong>API Keys</strong> 페이지에서 자체 관찰 키 쌍을 생산하십시오. <code>OBSERVE_APP_KEY</code> 및 <code>OBSERVE_APP_SECRET</code> 플랫폼의 환경 : <code>start:prod</code>는 <code>.env</code>을로드하지 않습니다. <a href="#/observability/overview">NestJS Observe</a>는 SQL 문 옆에 있는 스팬 아래에 자리한 <code>fetch</code> 통화를 기록합니다. (데이터베이스 쿼리 및 아웃바운드 HTTP 참조). <code>S3Disk</code>는 <code>fetch</code>를 사용하므로 S3 또는 PostgreSQL에서 대기 중인지 느리게 업로드가 표시됩니다. <a href="#/observability/sdk#database-queries-and-outbound-http">↗ Database queries and outbound HTTP</a></li>
</ul>
<p>파일 저장 장의 체크리스트는 CDN 뒤에 공공 파일을 커버하고, 자신의 KMS 키와 암호화, 브라우저에서 업로드를위한 CORS. <a href="#/application/file-storage#production-checklist">↗ file storage chapter's checklist</a></p>
<h2 id="whats-next">다음의 설명입니다.</h2>
<ul>
<li>클라이언트가 버킷에 바로 큰 파일을 업로드하자, 서명된 업로드 URL과, 그리고 그 후 기록: 모바일 앱에서 저장에 바로 업로드. <a href="#/application/file-storage#upload-straight-to-storage-from-the-mobile-app">↗ Upload straight to storage from the mobile app</a></li>
<li>서명 없이 CSV 파일 및 기타 형식을 수락: CSV 및 기타 텍스트 형식을 허용. <a href="#/application/file-storage#accept-csv-and-other-text-formats">↗ Accept CSV and other text formats</a></li>
<li>일정에 orphan cleanup을 실행, 한 인스턴스에: <a href="#/application/task-scheduling">작업 스케줄링</a> 및 <a href="#/reliability/locks">분산 잠금</a>.</li>
<li>파일에 의해 검사된 권한과 함께 사용자간에 파일을 공유: 권한. <a href="#/security/authorization">↗ 인가</a></li>
<li>느린 업로드를 참조하십시오., 요청시: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`,
  en: `<p>Build a file upload service in Node.js with NestJS: streamed uploads with type and size checks, S3 storage, per-user quotas and expiring download links.</p>
<p>Users upload images and PDF documents, download them through the API or through links that expire after five minutes, and delete them, each user within a storage quota of their own. Uploading a file looks like one line of code, and most of what goes wrong happens around it: a file that claims to be a PNG and is an HTML page, a 2 GB upload held in memory, two uploads that both fit in the last free megabyte, and bytes left on the disk that nothing points to. This tutorial handles each of these, with the same code on a laptop folder and on S3.</p>
<p>By the end, the API will:</p>
<ul>
<li>Stream each upload straight onto storage with <a href="#/application/file-storage"><code>@nestjs/storage</code></a>, after checking its type from its first bytes and while counting its size, so nothing is buffered in memory or written to a temporary file.</li>
<li>Keep the files in a local folder in development and in S3, R2 or MinIO in production, with configuration alone.</li>
<li>Record each file in PostgreSQL, where only its owner can see it.</li>
<li>Hold every user to a storage quota with one conditional <code>UPDATE</code>, so uploads that run at the same time can't exceed it.</li>
<li>Stream downloads with the right <code>Content-Type</code> and <code>Content-Disposition</code>, and hand out signed links that expire after five minutes.</li>
<li>Delete a file's row before its bytes, so a row never points at a missing file.</li>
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
<td><a href="#/tutorials/file-uploads#start-from-the-jwt-api">Start from the JWT API</a></td>
</tr>
<tr>
<td><code>POST /files</code>, <code>GET /files</code>, <code>GET /files/:id</code></td>
<td><a href="#/tutorials/file-uploads#accept-uploads">Accept uploads</a></td>
</tr>
<tr>
<td><code>GET /me/storage</code></td>
<td><a href="#/tutorials/file-uploads#stay-within-the-quota">Stay within the quota</a></td>
</tr>
<tr>
<td><code>GET /files/:id/content</code>, <code>GET /files/:id/link</code>, <code>GET /downloads</code></td>
<td><a href="#/tutorials/file-uploads#download-files">Download files</a></td>
</tr>
<tr>
<td><code>DELETE /files/:id</code></td>
<td><a href="#/tutorials/file-uploads#delete-files">Delete files</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Hint</strong> The finished application is on GitHub as <a href="https://github.com/nestjs/example-file-uploads">nestjs/example-file-uploads</a>, with its tests and a CI workflow.</p>
</blockquote>
<h2 id="start-from-the-jwt-api">Start from the JWT API</h2>
<p>Create the project, and install everything this tutorial uses. These are the JWT tutorial's packages plus <code>@nestjs/storage</code>:</p>
<pre data-lang="bash"><code>$ npm i -g @nestjs/cli
$ nest new files-api --minimal
$ cd files-api
$ npm uninstall @nestjs/platform-express @types/express
$ npm i --save @nestjs/platform-node zod @nestjs/config @nestjs/drizzle drizzle-orm@rc pg @nestjs/authentication @nestjs/storage @nestjs/throttler @nestjs/swagger @nestjs/terminus
$ npm i --save-dev drizzle-kit@rc @types/pg @nestjs/testing vitest vite</code></pre>
<p>Then take these files from the <a href="#/tutorials/rest-api-jwt-authentication#sign-users-in-with-jwts">finished JWT tutorial</a>, as they are:</p>
<ul>
<li><code>src/main.ts</code> and <code>drizzle.config.ts</code></li>
<li>everything under <code>src/auth/</code>, <code>src/users/</code> and <code>src/health/</code></li>
<li><code>test/refresh-token.store.e2e-spec.ts</code></li>
</ul>
<p>Leave out <code>src/notes/</code> and the JWT tutorial's <code>drizzle/</code> folder: this application's first migration comes from its own schema, in the next section. Rename the notes to the files where they're named: the <code>realm</code> in <code>JwtAuth</code> (<code>'files'</code>) and the title of the OpenAPI document in <code>main.ts</code>. <code>src/config.ts</code>, <code>src/app.module.ts</code> and <code>vitest.config.e2e.ts</code> change in this tutorial, and are shown in full below. Add the test script to <code>package.json</code>:</p>
<pre data-lang="json"><code>"test:e2e": "vitest run --config ./vitest.config.e2e.ts"</code></pre>
<p>Finally, add the database's URL and a <code>JWT_SECRET</code> to <code>.env</code>, as in the JWT tutorial, with a database of the application's own:</p>
<pre data-lang="bash"><code>$ docker run -d --name files-db -e POSTGRES_PASSWORD=files -e POSTGRES_DB=files -p 5432:5432 postgres:17</code></pre>
<p>Its URL goes in <code>.env</code>, next to the signing secret:</p>
<pre data-lang="bash"><code>DATABASE_URL=postgres://postgres:files@localhost:5432/files
# Generate with: openssl rand -base64 32
JWT_SECRET=</code></pre>
<p>The application uses multer through the upload interceptors of <code>@nestjs/platform-node</code>, which depends on it, so there's nothing else to install. It doesn't need <code>@types/multer</code> either: the uploaded file's type comes from <code>@nestjs/storage</code>.</p>
<h2 id="design-the-schema">Design the schema</h2>
<p>The whole schema, in one file. The refresh tokens are the JWT tutorial's. The users gain two columns, and a table records the files:</p>
<pre data-lang='typescript title="src/database/schema.ts"'><code>import { sql } from 'drizzle-orm';
import { bigint, boolean, check, index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

const at = (name: string) =&gt; timestamp(name, { withTimezone: true, mode: 'date' });
// Byte counts: a 32-bit integer stops at 2 GiB.
const bytes = (name: string) =&gt; bigint(name, { mode: 'number' });

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    // What the user's files take up, and how much they may store: 100 MiB unless changed.
    storageUsed: bytes('storage_used').notNull().default(0),
    storageQuota: bytes('storage_quota')
      .notNull()
      .default(100 * 1024 * 1024),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [check('users_storage_used_not_negative', sql\`\${table.storageUsed} &gt;= 0\`)],
);

export const files = pgTable(
  'files',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() =&gt; users.id, { onDelete: 'cascade' }),
    // Where the bytes are on the disk. The server picks it, never the client.
    key: text('key').notNull().unique(),
    // The client's file name, for downloads only.
    name: text('name').notNull(),
    // Detected from the bytes, not taken from the client.
    contentType: text('content_type').notNull(),
    size: bytes('size').notNull(),
    createdAt: at('created_at').notNull().defaultNow(),
  },
  (table) =&gt; [index('files_owner_id_created_at_idx').on(table.ownerId, table.createdAt)],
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

export type StoredFile = typeof files.$inferSelect;</code></pre>
<ul>
<li><strong>The bytes live on the disk; the row says whose they are.</strong> <code>key</code> is where the file is on the disk, and nothing reaches it without going through a row with the right <code>owner_id</code>. Clients never see the key.</li>
<li><strong>Byte counts are <code>bigint</code>.</strong> A PostgreSQL <code>integer</code> stops at 2 GiB, which one user's files pass easily. <code>mode: 'number'</code> returns them as JavaScript numbers, exact up to 8 PiB.</li>
<li><strong>The quota is a column, not a constant.</strong> A user on a bigger plan gets a bigger number, and the tests set a small one.</li>
<li><strong><code>storage_used</code> can't go below zero.</strong> The service never tries, but if a future change subtracts a file twice, PostgreSQL refuses the write instead of storing a negative usage.</li>
<li><strong><code>content_type</code> is what the bytes are</strong>, detected on upload. The client's claim isn't stored at all.</li>
</ul>
<p>Generate the migration and apply it (see <a href="#/data/drizzle#migrations">Migrations</a>):</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --name=files
$ npx drizzle-kit migrate</code></pre>
<h2 id="configure-the-storage">Configure the storage</h2>
<p><a href="#/application/file-storage"><code>@nestjs/storage</code></a> keeps files on named <strong>disks</strong>, with one API for all of them: <code>put()</code>, <code>get()</code>, <code>delete()</code>, <code>signedUrl()</code> and the rest. This application has one disk, <code>files</code>. In development it's a folder; in production it's a bucket, because containers lose their file system on every deploy, and the instances of an API don't share one.</p>
<p>The configuration says which, and validates what each needs. A local disk signs its own download links, so it needs a signing key; an S3 disk needs a bucket:</p>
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
    // Where clients reach the API: local download links point here.
    APP_URL: z.url().default('http://localhost:3000'),
    // 'local' in development, 's3' in production (AWS S3, Cloudflare R2, MinIO...).
    STORAGE_DRIVER: z.enum(['local', 's3']).default('local'),
    STORAGE_ROOT: z.string().default('storage'),
    // Signs the local disk's download links: at least 32 characters.
    STORAGE_SIGNING_KEY: z.string().min(32).optional(),
    S3_BUCKET: z.string().min(1).optional(),
    S3_REGION: z.string().min(1).optional(),
    // For S3-compatible stores only; AWS S3 needs none.
    S3_ENDPOINT: z.url().optional(),
    S3_FORCE_PATH_STYLE: z.stringbool().default(false),
  })
  .refine((env) =&gt; env.STORAGE_DRIVER !== 'local' || env.STORAGE_SIGNING_KEY, {
    path: ['STORAGE_SIGNING_KEY'],
    message: 'Required when STORAGE_DRIVER is local',
  })
  .refine((env) =&gt; env.STORAGE_DRIVER !== 's3' || env.S3_BUCKET, {
    path: ['S3_BUCKET'],
    message: 'Required when STORAGE_DRIVER is s3',
  });

export type Env = z.infer&lt;typeof envSchema&gt;;</code></pre>
<p>Add the key to <code>.env</code>:</p>
<pre data-lang="bash"><code># Generate with: openssl rand -hex 32
STORAGE_SIGNING_KEY=</code></pre>
<p>A factory builds the disk from the configuration:</p>
<pre data-lang='typescript title="src/storage/storage.config"'><code>import type { ConfigService } from '@nestjs/config';
import { LocalDisk, S3Disk, type StorageModuleOptions } from '@nestjs/storage';
import type { Env } from '../config.js';

/** One private disk, \`files\`: a local folder in development, a bucket in production. */
export function createStorageOptions(config: ConfigService&lt;Env, true&gt;): StorageModuleOptions {
  if (config.get('STORAGE_DRIVER', { infer: true }) === 's3') {
    return {
      disks: {
        // Credentials come from AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY.
        files: new S3Disk({
          bucket: config.get('S3_BUCKET', { infer: true })!,
          region: config.get('S3_REGION', { infer: true }),
          endpoint: config.get('S3_ENDPOINT', { infer: true }),
          forcePathStyle: config.get('S3_FORCE_PATH_STYLE', { infer: true }),
        }),
      },
    };
  }
  return {
    disks: {
      files: new LocalDisk({
        root: config.get('STORAGE_ROOT', { infer: true }),
        // A folder can't sign URLs the way S3 does: the app signs them, and serves them at /downloads.
        signedUrls: {
          baseUrl: \`\${config.get('APP_URL', { infer: true })}/downloads\`,
          keys: [config.get('STORAGE_SIGNING_KEY', { infer: true })!],
        },
      }),
    },
  };
}</code></pre>
<ul>
<li><strong>The local disk keeps files under <code>STORAGE_ROOT</code></strong>, <code>storage/</code> in the project's directory, and creates it at startup. Add it to <code>.gitignore</code>.</li>
<li><strong>A folder can't presign URLs the way S3 does</strong>, so with <code>signedUrls</code>, the local disk signs its own links with HMAC-SHA256, under <code>baseUrl</code>. The application serves them at <code>/downloads</code>, in <a href="#/tutorials/file-uploads#download-files">Download files</a>.</li>
<li><strong>The S3 disk is the same class for AWS S3, Cloudflare R2 and MinIO.</strong> <a href="#/tutorials/file-uploads#use-s3-in-production">Use S3 in production</a> sets it up.</li>
</ul>
<p>Register <code>StorageModule</code> in the root module, with the factory. It's global, so any provider can inject the disk. With the files module of the next sections, the root module is:</p>
<pre data-lang='typescript title="src/app.module"'><code>import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { StorageModule } from '@nestjs/storage';
import { ThrottlerGuard, ThrottlerModule, minutes, normalizeIp } from '@nestjs/throttler';
import { drizzle } from 'drizzle-orm/node-postgres';
import { accountEmail } from './auth/account-email.js';
import { AuthModule } from './auth/auth.module.js';
import { envSchema, type Env } from './config.js';
import { FilesModule } from './files/files.module.js';
import { HealthModule } from './health/health.module.js';
import { createStorageOptions } from './storage/storage.config.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // First, so it shuts down last and still sends what the other modules did.
    ObserveModule.forRoot({
      // Empty until \`npx @nestjs/observe link\` writes the key pair into .env: the SDK then sends nothing.
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'files-api',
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
          issuer: 'files-api',
          audience: 'files-api',
          ttl: '15m',
        },
        refreshToken: { ttl: '30d', absoluteTtl: '90d' },
      }),
    }),
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createStorageOptions,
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
    FilesModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}</code></pre>
<h2 id="accept-uploads">Accept uploads</h2>
<p>Users may upload JPEG, PNG, WebP and GIF images and PDF documents, of up to 10 MiB each:</p>
<pre data-lang='typescript title="src/files/file-rules.ts"'><code>/** What users may upload: images and PDF documents, recognized by their bytes. */
export const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'];
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MiB</code></pre>
<p>The upload route uses <code>FileInterceptor()</code>, as any upload in Nest does. On the Node adapter, it comes from <code>@nestjs/platform-node</code> (see <a href="#/http/performance#other-packages">Other packages</a>). What's particular is its <code>storage</code> option: <code>uploadToDisk()</code> is a multer storage engine that streams the file onto the disk as it arrives, instead of into memory (multer's default) or a temporary folder. The controller has every route of this tutorial; the next sections explain the ones after <code>findOne()</code>:</p>
<pre data-lang='typescript title="src/files/files.controller"'><code>import { randomUUID } from 'node:crypto';
import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { FileInterceptor, type NodeRequest, type NodeResponse } from '@nestjs/platform-node';
import { uploadToDisk, type StoredUpload } from '@nestjs/storage';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { z } from 'zod';
import type { User } from '../users/user.js';
import { FILE_TYPES, MAX_FILE_SIZE } from './file-rules.js';
import { listFilesQuerySchema, type ListFilesQuery } from './files.schemas.js';
import { FilesService } from './files.service.js';

const fileId = { schema: z.uuid() };

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      // Streams the file onto the disk as it arrives, after checking its first bytes.
      storage: uploadToDisk({
        contentTypes: FILE_TYPES,
        // The authentication guard has run: the key starts with the owner's id.
        key: (file, req: { user: User }) =&gt; \`\${req.user.id}/\${randomUUID()}\${file.extension}\`,
      }),
      limits: { fileSize: MAX_FILE_SIZE, files: 1 },
      // File names in UTF-8, as browsers send them, rather than multer's default latin1.
      defParamCharset: 'utf8',
    }),
  )
  upload(@CurrentUser('id') userId: string, @UploadedFile() file: StoredUpload | undefined) {
    if (!file) {
      throw new BadRequestException('Attach the file as the "file" field');
    }
    return this.filesService.create(userId, file);
  }

  @Get()
  findAll(@CurrentUser('id') userId: string, @Query({ schema: listFilesQuerySchema }) query: ListFilesQuery) {
    return this.filesService.findAll(userId, query);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id', fileId) id: string) {
    return this.filesService.findOne(userId, id);
  }

  @Get(':id/content')
  content(
    @CurrentUser('id') userId: string,
    @Param('id', fileId) id: string,
    @Req() req: NodeRequest,
    @Res({ passthrough: true }) res: NodeResponse,
  ) {
    return this.filesService.content(userId, id, req, res);
  }

  @Get(':id/link')
  link(@CurrentUser('id') userId: string, @Param('id', fileId) id: string) {
    return this.filesService.link(userId, id);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser('id') userId: string, @Param('id', fileId) id: string) {
    return this.filesService.remove(userId, id);
  }
}</code></pre>
<p>By the time <code>upload()</code> runs, the file is on the disk, and these checks have passed:</p>
<ul>
<li><strong>The guards ran first.</strong> A request without a valid token gets a 401 before a byte of the body is read, so <code>req.user</code> is set when <code>key()</code> builds the key, which starts with the owner's id.</li>
<li><strong>The type is what the bytes are, not what the client says.</strong> A browser sends the type it guesses from the file name, and a script sends anything. <code>uploadToDisk()</code> reads the file's first bytes, detects its type from their signature, and refuses anything not in <code>FILE_TYPES</code> with a <code>415 Unsupported Media Type</code> before writing a byte. So a text file sent as <code>image/png</code> is refused, and a PDF renamed to <code>.png</code> is stored as a PDF.</li>
<li><strong>The size is counted as the file streams.</strong> multer stops reading at <code>limits.fileSize</code>, and <code>uploadToDisk()</code> refuses to keep what it received: the client gets a <code>413 Payload Too Large</code>, as <a href="#/http/file-upload#file-size-limit">File size limit</a> describes, and nothing is stored. <code>files: 1</code> refuses a second file in the same request with a <code>400 Too many files</code>, and the first one isn't kept either.</li>
<li><strong>The key is the server's.</strong> The owner's id, a random UUID, and the extension of the detected type. The client's file name never becomes part of a path.</li>
</ul>
<p><code>ParseFilePipe</code> and its validators, which the <a href="#/http/file-upload#file-validation">file upload chapter</a> describes, run after the interceptor, when a streamed file is already stored, and <code>FileTypeValidator</code> needs the file in memory. With <code>uploadToDisk()</code>, the engine does both checks. <code>@UploadedFile()</code> then returns a <code>StoredUpload</code>: <code>key</code>, <code>size</code> and <code>contentType</code>, the detected type, with multer's <code>originalname</code> and <code>mimetype</code>, the client's claims.</p>
<p><code>defParamCharset: 'utf8'</code> matters for names that aren't plain ASCII, such as a German invoice name with an umlaut. Browsers and curl send file names in UTF-8, and multer decodes them as Latin-1 by default, so each non-ASCII character would be stored as two wrong ones.</p>
<h2 id="stay-within-the-quota">Stay within the quota</h2>
<p>The file is stored; recording it is the service's job, and so is the quota. The obvious version reads the user's usage, checks that the new file fits, and writes the new usage. Two uploads that arrive together both read the same usage, both pass the check, and both are recorded. A test at the end of this tutorial sends five 3,000-byte uploads at once against a quota of 10,000 bytes: that version accepted all five in every run.</p>
<p>The service below checks and takes the quota in one statement:</p>
<pre data-lang='typescript title="src/files/files.service"'><code>import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { StorageDisk, type StoredUpload } from '@nestjs/storage';
import { and, desc, eq, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { files, users } from '../database/schema.js';
import type { ListFilesQuery } from './files.schemas.js';

// What the API returns: everything but the storage key.
const columns = {
  id: files.id,
  name: files.name,
  contentType: files.contentType,
  size: files.size,
  createdAt: files.createdAt,
};

@Injectable()
export class FilesService {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    // The default disk: the only one, \`files\`.
    private readonly disk: StorageDisk,
  ) {}

  /** Records an upload that \`uploadToDisk()\` has already stored, if it fits in the owner's quota. */
  async create(ownerId: string, upload: StoredUpload) {
    try {
      return await this.db.transaction(async (tx) =&gt; {
        // Checks and takes the quota in one statement: two uploads can't both fit in the last free bytes.
        const [owner] = await tx
          .update(users)
          .set({ storageUsed: sql\`\${users.storageUsed} + \${upload.size}\` })
          .where(and(eq(users.id, ownerId), sql\`\${users.storageUsed} + \${upload.size} &lt;= \${users.storageQuota}\`))
          .returning({ id: users.id });
        if (!owner) {
          throw new ConflictException('Storage quota exceeded');
        }
        const [file] = await tx
          .insert(files)
          .values({
            ownerId,
            key: upload.key,
            name: displayName(upload.originalname),
            // Detected from the bytes: \`upload.mimetype\` is only what the client claimed.
            contentType: upload.contentType,
            size: upload.size,
          })
          .returning(columns);
        return file;
      });
    } catch (error) {
      // The bytes are stored already: don't leave them behind for a file that doesn't exist.
      await this.disk.delete(upload.key);
      throw error;
    }
  }

  findAll(ownerId: string, { limit, offset }: ListFilesQuery) {
    return this.db
      .select(columns)
      .from(files)
      .where(eq(files.ownerId, ownerId))
      .orderBy(desc(files.createdAt), desc(files.id))
      .limit(limit)
      .offset(offset);
  }

  async findOne(ownerId: string, id: string) {
    const [file] = await this.db.select(columns).from(files).where(this.owned(ownerId, id));
    return file ?? notFound();
  }

  async usage(ownerId: string) {
    const [usage] = await this.db
      .select({ used: users.storageUsed, quota: users.storageQuota })
      .from(users)
      .where(eq(users.id, ownerId));
    return usage;
  }

  // content(), link() and remove() follow in the next sections.

  private owned(ownerId: string, id: string) {
    return and(eq(files.id, id), eq(files.ownerId, ownerId));
  }
}

function notFound(): never {
  throw new NotFoundException('File not found');
}

/** The client's file name, without control characters, at most 255 characters. */
function displayName(originalname: string): string {
  const name = originalname.replace(/[\\x00-\\x1f\\x7f]/g, '').trim();
  return name.slice(0, 255) || 'file';
}</code></pre>
<ul>
<li><strong>The <code>UPDATE</code> adds the file's size only where the sum stays within the quota.</strong> PostgreSQL locks the user's row while it updates it, so a second upload's <code>UPDATE</code> waits for the first transaction to finish, then sees the usage it left. When the file doesn't fit, the statement changes no row and returns nothing, and the service throws.</li>
<li><strong>The row and the usage change together.</strong> The insert runs in the same <a href="#/data/drizzle#drizzle-transactions">transaction</a>, through <code>tx</code>, so a failed insert gives the quota back.</li>
<li><strong>A refused upload's bytes are deleted.</strong> <code>uploadToDisk()</code> stored them before the handler ran. Whatever goes wrong afterwards, a quota or a database error, the <code>catch</code> removes them, so a refused upload doesn't use space that no quota counts.</li>
<li><strong>The quota answer is a 409, not a 413.</strong> A <code>413</code> tells the client that this file is too large to be accepted, ever. A <code>409 Conflict</code> tells it that the request is fine but the account's state refuses it: delete some files, and the same upload succeeds.</li>
<li><strong>The size and type come from the upload</strong>, as stored: <code>upload.size</code> is the bytes written, and <code>upload.contentType</code> the detected type.</li>
</ul>
<p>The list takes a page size and an offset, as the notes did in the JWT tutorial:</p>
<pre data-lang='typescript title="src/files/files.schemas"'><code>import { z } from 'zod';

export const listFilesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListFilesQuery = z.infer&lt;typeof listFilesQuerySchema&gt;;</code></pre>
<p>A client that knows the usage can warn before an upload is refused:</p>
<pre data-lang='typescript title="src/files/storage-usage.controller"'><code>import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { FilesService } from './files.service.js';

@Controller('me/storage')
export class StorageUsageController {
  constructor(private readonly filesService: FilesService) {}

  // Bytes used and allowed, so a client can warn before an upload is refused.
  @Get()
  usage(@CurrentUser('id') userId: string) {
    return this.filesService.usage(userId);
  }
}</code></pre>
<h2 id="download-files">Download files</h2>
<p>Downloads go through the service, which finds the file by its id and its owner, so someone else's file is a 404, the same answer as a file that doesn't exist. There are two ways to hand the file over:</p>
<pre data-lang='typescript title="src/files/files.service"'><code>import type { NodeRequest, NodeResponse } from '@nestjs/platform-node';
import { serveFile, StorageDisk, type StoredUpload } from '@nestjs/storage';
// ...

  /** Streams the file as the response, with its type, length and name. */
  async content(ownerId: string, id: string, req: NodeRequest, res: NodeResponse) {
    const { key, name } = await this.stored(ownerId, id);
    return serveFile(this.disk, key, { req, res, filename: name });
  }

  /** A link that downloads the file without a token, for the next five minutes. */
  async link(ownerId: string, id: string) {
    const { key, name } = await this.stored(ownerId, id);
    const url = await this.disk.signedUrl(key, { expiresIn: '5m', filename: name });
    return { url, expiresIn: 300 };
  }
  // ...

  private async stored(ownerId: string, id: string) {
    const [file] = await this.db
      .select({ key: files.key, name: files.name })
      .from(files)
      .where(this.owned(ownerId, id));
    return file ?? notFound();
  }
  // ...
}</code></pre>
<ul>
<li><strong><code>content()</code> streams the file through the API.</strong> <code>serveFile()</code> returns a <code>StreamableFile</code> of the disk's stream, so the file never sits in memory whole, with <code>Content-Type</code> (the detected type), <code>Content-Length</code>, <code>Content-Disposition: attachment</code> with the file's original name, <code>ETag</code>, <code>Cache-Control: private</code>, so no shared cache keeps one user's file, and <code>X-Content-Type-Options: nosniff</code>, so the browser never second-guesses the type. It answers <code>Range</code> requests with <code>206</code>, which lets a download resume. See <a href="#/application/file-storage#upload-product-photos">File storage</a> for the details, and <a href="#/http/file-upload#response-headers">Response headers</a> for <code>StreamableFile</code> itself.</li>
<li><strong><code>link()</code> returns a signed URL</strong>, which downloads the file without a token for the next five minutes. A web page can put it in a link or an <code>&lt;img&gt;</code> tag, which can't send an <code>Authorization</code> header, and with S3 the download doesn't pass through the API at all. Anyone who holds the link can use it until it expires, and it can't be revoked, so keep it short-lived. The owner is checked when the link is issued; the link itself needs no check.</li>
<li><strong>The original name is the client's</strong>, stored as it came, without control characters. It's only ever sent back as the download's name: <code>serveFile()</code> puts it in <code>Content-Disposition</code> with an ASCII fallback, and <code>filename*</code> for the rest.</li>
</ul>
<p>With S3, the signed links point at the bucket, which verifies them itself. With the local disk, they point at the application, which needs a route that verifies them and serves the file:</p>
<pre data-lang='typescript title="src/files/downloads.controller"'><code>import { Controller, Get, Req, Res } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import type { NodeRequest, NodeResponse } from '@nestjs/platform-node';
import { serveSignedUrl, StorageDisk } from '@nestjs/storage';
import { ApiSecurity } from '@nestjs/swagger';

/**
 * Serves the local disk's signed links. They carry their own permission, so the route is
 * public. With S3, the links point at the bucket, and this route answers 404.
 */
@Public()
@ApiSecurity({})
@Controller('downloads')
export class DownloadsController {
  constructor(private readonly disk: StorageDisk) {}

  @Get()
  download(@Req() req: NodeRequest, @Res({ passthrough: true }) res: NodeResponse) {
    return serveSignedUrl(this.disk, { req, res });
  }
}</code></pre>
<p>The route is <code>@Public()</code>: the authentication guard would otherwise ask for a token, and the link's signature is the permission. <code>serveSignedUrl()</code> checks the signature and the expiry, and answers <code>403</code> for a link that was changed or has expired.</p>
<pre data-lang='typescript title="src/files/files.module"'><code>import { Module } from '@nestjs/common';
import { DownloadsController } from './downloads.controller.js';
import { FilesController } from './files.controller.js';
import { FilesService } from './files.service.js';
import { StorageUsageController } from './storage-usage.controller.js';

@Module({
  controllers: [FilesController, StorageUsageController, DownloadsController],
  providers: [FilesService],
})
export class FilesModule {}</code></pre>
<h2 id="delete-files">Delete files</h2>
<p>A file is a row and some bytes, in two systems that can't share a transaction. One of them goes first, and whichever it is, a crash between the two leaves something behind:</p>
<ul>
<li><strong>Bytes first, then the row:</strong> a crash leaves a row whose bytes are gone. The user sees the file in their list, and its download fails.</li>
<li><strong>The row first, then the bytes:</strong> a crash leaves bytes that no row points to, an <strong>orphan</strong>. The user sees nothing wrong; the cost is storage.</li>
</ul>
<p>So the row goes first:</p>
<pre data-lang='typescript title="src/files/files.service"'><code>import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
// ...

@Injectable()
export class FilesService {
  private readonly logger = new Logger(FilesService.name);

  // ...

  async remove(ownerId: string, id: string): Promise&lt;void&gt; {
    // The row first, and the quota with it, in one transaction.
    const { key } = await this.db.transaction(async (tx) =&gt; {
      const [deleted] = await tx
        .delete(files)
        .where(this.owned(ownerId, id))
        .returning({ key: files.key, size: files.size });
      if (!deleted) {
        notFound();
      }
      await tx
        .update(users)
        .set({ storageUsed: sql\`\${users.storageUsed} - \${deleted.size}\` })
        .where(eq(users.id, ownerId));
      return deleted;
    });
    // Then the bytes. If this fails, they're an orphan, which the cleanup job removes;
    // the file is gone for the user either way.
    try {
      await this.disk.delete(key);
    } catch (error) {
      this.logger.warn(\`Could not delete \${key}: \${String(error)}\`);
    }
  }
  // ...
}</code></pre>
<p>The row and the usage change in one transaction, and the bytes are deleted once it has committed. Two <code>DELETE</code> requests for the same file don't free its space twice: the second one's <code>DELETE</code> waits for the first transaction's lock on the row, then finds nothing, and answers 404. If deleting the bytes fails, the request still succeeds, since the file is gone for the user, and the bytes become an orphan.</p>
<p>Orphans come from three places: a process that stops between storing an upload and recording it, a failed delete of the bytes, and a deleted user, whose rows the foreign key's <code>ON DELETE CASCADE</code> removes but whose bytes it can't. A cleanup job removes them. Once a day, it lists the disk with <code>listAll()</code>, which returns each file's <code>key</code> and <code>lastModified</code>, looks the keys up in the <code>files</code> table in batches, and deletes the files that have no row and are more than an hour old. The age keeps it away from uploads that are stored but not recorded yet. Run it with <a href="#/application/task-scheduling"><code>@nestjs/schedule</code></a>, on one instance at a time with <a href="#/reliability/locks#run-each-job-on-one-instance"><code>@nestjs/locks</code></a>. When a user deletes their account, the keys start with their id, so <code>listAll()</code> with that <code>prefix</code> finds their files right away.</p>
<h2 id="use-s3-in-production">Use S3 in production</h2>
<p>In production, the disk is a bucket. Only the environment changes: every service, controller and signed link keeps working. <code>S3Disk</code> reads its credentials from the standard <code>AWS_ACCESS_KEY_ID</code> and <code>AWS_SECRET_ACCESS_KEY</code> variables. For AWS S3:</p>
<pre data-lang="bash"><code>STORAGE_DRIVER=s3
S3_BUCKET=files-api-production
S3_REGION=eu-central-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=</code></pre>
<p>For an S3-compatible store, add <code>S3_ENDPOINT</code>: <code>https://&lt;account id&gt;.r2.cloudflarestorage.com</code> with <code>S3_REGION=auto</code> for Cloudflare R2, or a MinIO server's URL with <code>S3_FORCE_PATH_STYLE=true</code>. A missing setting stops the application at startup, before it accepts an upload:</p>
<pre data-lang="bash"><code>$ STORAGE_DRIVER=s3 npm run start
ERROR [ExceptionHandler] Error: Config validation error: S3_BUCKET: Required when STORAGE_DRIVER is s3
$ STORAGE_DRIVER=s3 S3_BUCKET=files-api-production npm run start
ERROR [ExceptionHandler] TypeError: S3Disk needs credentials: pass \`credentials: { accessKeyId, secretAccessKey }\` (or a function returning them), or set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY</code></pre>
<p>With the S3 disk, <code>GET /files/:id/link</code> returns a presigned URL to the bucket, which expires after 300 seconds and carries the download's name, and the application's <code>/downloads</code> route answers 404 (here for a store at <code>localhost:9000</code>, bucket <code>files-dev</code>, path-style):</p>
<pre data-lang="json"><code>{"url":"http://localhost:9000/files-dev/d4614e84-dc0c-4539-a0af-3c7131b2a11a/dae1b7a8-0e79-429e-9c69-e572cdf20174.png?response-content-disposition=attachment%3B%20filename%3D%22avatar2.png%22&amp;X-Amz-Algorithm=AWS4-HMAC-SHA256&amp;X-Amz-Credential=...&amp;X-Amz-Date=20261119T224101Z&amp;X-Amz-Expires=300&amp;X-Amz-SignedHeaders=host&amp;X-Amz-Signature=0323f9039100...","expiresIn":300}</code></pre>
<p>When the bucket can't be reached, an upload fails with a 500, and nothing is recorded.</p>
<p>Uploads stream to S3 as they do to the folder: a file up to 8 MiB goes up in one request, and a longer one, or a stream whose length isn't known up front, as a multipart upload, which is aborted if anything fails, so a failed upload never becomes a file. <code>S3Disk</code> talks to S3 over <code>fetch</code>, with Signature Version 4 from <code>node:crypto</code>, so there's no AWS SDK to install. See <a href="#/application/file-storage#use-s3-or-r2-in-production">Use S3 or R2 in production</a> for retries, timeouts and the other services.</p>
<h2 id="try-it">Try it</h2>
<p>Start the application:</p>
<pre data-lang="bash"><code>$ npm run start</code></pre>
<p>Sign up, and keep the access token (tokens and long values are shortened here and below):</p>
<pre data-lang="bash"><code>$ curl localhost:3000/auth/sign-up --json '{"email":"ada@example.com","password":"correct horse battery"}'
{"accessToken":"eyJhbGciOiJIUzI1NiIs...","refreshToken":"...","expiresIn":900}
$ ADA="Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."</code></pre>
<p>Upload an image, from a directory with an <code>avatar.png</code> (and a copy, <code>avatar2.png</code>), a small PDF named <code>Rechnung März "Q1".pdf</code>, a <code>notes.txt</code> and an 11 MiB <code>video.png</code>. The text file declared as an image is refused, and so is the file over 10 MiB, and neither is stored:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files -H "$ADA" -F file=@avatar.png
{"id":"e48f0fb4-2033-43e3-82d7-0070d56aac80","name":"avatar.png","contentType":"image/png","size":80,"createdAt":"2026-11-19T22:32:19.415Z"}
$ curl localhost:3000/files -H "$ADA" -F 'file=@notes.txt;type=image/png'
{"message":"File type not allowed. Allowed types: image/jpeg, image/png, image/webp, image/gif, application/pdf","error":"Unsupported Media Type","statusCode":415}
$ curl localhost:3000/files -H "$ADA" -F file=@video.png
{"message":"File too large","error":"Payload Too Large","statusCode":413}</code></pre>
<p>Upload a PDF with a name that isn't plain ASCII, and list the files, newest first:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files -H "$ADA" -F 'file=@Rechnung März "Q1".pdf'
{"id":"c45d329d-3130-47b6-bf1e-07b5a5d4cb50","name":"Rechnung März \\"Q1\\".pdf","contentType":"application/pdf","size":30,"createdAt":"2026-11-19T22:32:19.517Z"}
$ curl localhost:3000/files -H "$ADA"
[{"id":"c45d329d-3130-47b6-bf1e-07b5a5d4cb50","name":"Rechnung März \\"Q1\\".pdf",...},{"id":"e48f0fb4-2033-43e3-82d7-0070d56aac80","name":"avatar.png",...}]</code></pre>
<p>Download the image through the API, and look at the headers. The PDF's name gets an ASCII fallback, and the exact name in <code>filename*</code>. A range request gets a <code>206</code>:</p>
<pre data-lang="bash"><code>$ curl -sD - -o avatar-copy.png localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/content -H "$ADA" | grep -iE '^(HTTP|content-|cache-control|x-content|etag)'
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
ETag: "50-660a8b34ff823"
Cache-Control: private
Content-Type: image/png
Content-Disposition: attachment; filename="avatar.png"
Content-Length: 80
$ curl -sD - -o /dev/null localhost:3000/files/c45d329d-3130-47b6-bf1e-07b5a5d4cb50/content -H "$ADA" | grep -i content-disposition
Content-Disposition: attachment; filename="Rechnung M_rz _Q1_.pdf"; filename*=UTF-8''Rechnung%20M%C3%A4rz%20%22Q1%22.pdf
$ curl -s -o /dev/null -w '%{http_code}\\n' -r 0-7 localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/content -H "$ADA"
206</code></pre>
<p>Get a signed link, and download the file with it, without a token. A changed link is refused:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/link -H "$ADA"
{"url":"http://localhost:3000/downloads?key=d4614e84-dc0c-4539-a0af-3c7131b2a11a%2F8758a3d5-f18a-4cc2-a65c-970825c0de30.png&amp;expires=1795127846&amp;disposition=attachment%3B+filename%3D%22avatar.png%22&amp;signature=PgRNmG5AH1hf...","expiresIn":300}
$ LINK="http://localhost:3000/downloads?key=...&amp;signature=PgRNmG5AH1hf..."
$ curl -sD - -o /dev/null "$LINK" | grep -iE '^(HTTP|content-)'
HTTP/1.1 200 OK
Content-Type: image/png
Content-Disposition: attachment; filename="avatar.png"
Content-Length: 80
$ curl "\${LINK/avatar/secret}"
{"message":"Invalid signed URL","error":"Forbidden","statusCode":403}</code></pre>
<p>A second user who signs up, with their token in <code>BOB</code>, gets a 404 for Ada's file, whether they ask for it, its content or a link:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/files/e48f0fb4-2033-43e3-82d7-0070d56aac80/link -H "$BOB"
{"message":"File not found","error":"Not Found","statusCode":404}</code></pre>
<p>Give Ada a quota of 200 bytes, and fill it. Deleting a file gives its space back, but not enough for another 80 bytes:</p>
<pre data-lang="bash"><code>$ docker exec files-db psql -U postgres -d files -c "UPDATE users SET storage_quota = 200 WHERE email = 'ada@example.com'"
$ curl localhost:3000/files -H "$ADA" -F file=@avatar2.png
{"id":"19b1b81b-7513-4dd2-b116-c1f556deb190","name":"avatar2.png","contentType":"image/png","size":80,"createdAt":"2026-11-19T22:32:36.780Z"}
$ curl localhost:3000/me/storage -H "$ADA"
{"used":190,"quota":200}
$ curl -i -X DELETE localhost:3000/files/c45d329d-3130-47b6-bf1e-07b5a5d4cb50 -H "$ADA"
HTTP/1.1 204 No Content
$ curl localhost:3000/me/storage -H "$ADA"
{"used":160,"quota":200}
$ curl localhost:3000/files -H "$ADA" -F file=@avatar2.png
{"message":"Storage quota exceeded","error":"Conflict","statusCode":409}</code></pre>
<p>The files are in <code>storage/</code>, one folder per user, under the keys the server chose. The refused uploads left nothing behind:</p>
<pre data-lang="bash"><code>$ find storage -type f
storage/d4614e84-dc0c-4539-a0af-3c7131b2a11a/dae1b7a8-0e79-429e-9c69-e572cdf20174.png
storage/d4614e84-dc0c-4539-a0af-3c7131b2a11a/8758a3d5-f18a-4cc2-a65c-970825c0de30.png</code></pre>
<h2 id="test-it">Test it</h2>
<p>The guarantees that matter here are about concurrency, and an in-process database such as PGlite has a single connection, where requests never truly race. So the tests run against a real PostgreSQL server, through a connection pool, as in the <a href="#/tutorials/ecommerce-backend#test-it">e-commerce tutorial</a>. The files go to an <code>InMemoryDisk</code>, which behaves like the other disks and lets the test see what's stored, with <code>keys()</code>. Overriding <code>STORAGE_MODULE_OPTIONS</code> replaces what the factory would have returned (see <a href="#/application/file-storage#testing">Testing</a>). The configuration still needs a signing key, so add one to the test environment:</p>
<pre data-lang='typescript title="vitest.config.e2e.ts"'><code>import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgres://unused-in-tests',
      JWT_SECRET: 'test-only-jwt-secret-of-at-least-32-bytes',
      STORAGE_SIGNING_KEY: 'test-only-signing-key-0123456789abcdef',
    },
  },
});</code></pre>
<p><code>app.inject()</code> sends a request body as it is given, so the test builds its multipart bodies with the platform's <code>FormData</code>, through a <code>Request</code>, which encodes it and picks the boundary:</p>
<pre data-lang='typescript title="test/files.e2e-spec"'><code>import { fileURLToPath } from 'node:url';
import { PasswordHasher } from '@nestjs/authentication';
import { getDrizzleToken } from '@nestjs/drizzle';
import { NodeAdapter, type NestNodeApplication } from '@nestjs/platform-node';
import { InMemoryDisk, STORAGE_MODULE_OPTIONS } from '@nestjs/storage';
import { Test } from '@nestjs/testing';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { AppModule } from '../src/app.module.js';
import { files, users } from '../src/database/schema.js';

// A real PostgreSQL with a pool, so concurrent uploads really race.
const url = process.env.TEST_DATABASE_URL;

/** A file that starts like a PNG, padded to \`size\` bytes. */
const png = (size: number) =&gt;
  Buffer.concat([Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex'), Buffer.alloc(size - 16)]);

/** A multipart/form-data body, built by the platform's FormData. */
async function form(content: Buffer, filename: string, type = 'application/octet-stream') {
  const body = new FormData();
  body.append('file', new Blob([content], { type }), filename);
  const req = new Request('http://localhost/', { method: 'POST', body });
  return {
    payload: Buffer.from(await req.arrayBuffer()),
    headers: { 'content-type': req.headers.get('content-type')! },
  };
}

describe.skipIf(!url)('Files API (e2e)', () =&gt; {
  const db = drizzle({ client: new Pool({ connectionString: url, max: 20 }) });
  const disk = new InMemoryDisk({
    signedUrls: { baseUrl: 'http://localhost:3000/downloads', keys: ['test-only-signing-key-0123456789abcdef'] },
  });
  let app: NestNodeApplication;

  beforeAll(async () =&gt; {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    await db.execute(sql\`TRUNCATE users, refresh_tokens CASCADE\`);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db)
      // scrypt at the default cost takes 128 MiB and a few hundred ms per hash.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      // The files go to memory: the test checks what the disk holds with keys().
      .overrideProvider(STORAGE_MODULE_OPTIONS)
      .useValue({ disks: { files: disk } })
      .compile();
    app = moduleRef.createNestApplication&lt;NestNodeApplication&gt;(new NodeAdapter());
    await app.init();
  });

  afterAll(() =&gt; app.close()); // closes the pool too
  beforeEach(() =&gt; disk.clear());

  let clients = 0;

  /** Signs a user up, and returns the headers that authenticate as them. */
  async function signUp(email: string) {
    const res = await app.inject({
      method: 'POST',
      url: '/auth/sign-up',
      payload: { email, password: 'correct horse battery' },
      // Sign-up is rate-limited per IP address: each user gets an address of their own.
      remoteAddress: \`10.0.0.\${++clients}\`,
    });
    return { authorization: \`Bearer \${res.json&lt;{ accessToken: string }&gt;().accessToken}\` };
  }

  async function upload(headers: Record&lt;string, string&gt;, content: Buffer, filename: string, type?: string) {
    const body = await form(content, filename, type);
    return app.inject({ method: 'POST', url: '/files', headers: { ...headers, ...body.headers }, payload: body.payload });
  }

  it('uploads a file and streams it back with its type and name', async () =&gt; {
    const ada = await signUp('ada@example.com');
    const content = png(2048);

    const created = await upload(ada, content, 'avatar.png', 'image/png');
    expect(created.statusCode).toBe(201);
    const file = created.json&lt;{ id: string }&gt;();
    expect(file).toMatchObject({ name: 'avatar.png', contentType: 'image/png', size: 2048 });

    const download = await app.inject({ method: 'GET', url: \`/files/\${file.id}/content\`, headers: ada });
    expect(download.statusCode).toBe(200);
    expect(download.headers['content-type']).toBe('image/png');
    expect(download.headers['content-disposition']).toBe('attachment; filename="avatar.png"');
    expect(download.rawPayload).toEqual(content);
  });

  it('refuses a file of the wrong type, or too large, and stores nothing', async () =&gt; {
    const ada = await signUp('ada-refused@example.com');

    // A text file that claims to be an image: the bytes decide.
    const text = await upload(ada, Buffer.from('&lt;script&gt;alert(1)&lt;/script&gt;'), 'cat.png', 'image/png');
    expect(text.statusCode).toBe(415);
    const big = await upload(ada, png(10 * 1024 * 1024 + 1), 'big.png', 'image/png');
    expect(big.statusCode).toBe(413);

    expect(disk.keys()).toEqual([]);
    const usage = await app.inject({ method: 'GET', url: '/me/storage', headers: ada });
    expect(usage.json()).toMatchObject({ used: 0 });
  });

  it('never lets concurrent uploads exceed the quota', async () =&gt; {
    const ada = await signUp('ada-quota@example.com');
    await db.update(users).set({ storageQuota: 10_000 }).where(eq(users.email, 'ada-quota@example.com'));

    // Five uploads of 3,000 bytes at once, against 10,000 bytes of quota: three fit.
    const results = await Promise.all(Array.from({ length: 5 }, (_, i) =&gt; upload(ada, png(3_000), \`\${i}.png\`)));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([201, 201, 201, 409, 409]);
    const usage = await app.inject({ method: 'GET', url: '/me/storage', headers: ada });
    expect(usage.json()).toEqual({ used: 9_000, quota: 10_000 });
    // The refused uploads' bytes were deleted again.
    expect(disk.keys()).toHaveLength(3);
  });

  it("answers 404 for someone else's file", async () =&gt; {
    const ada = await signUp('ada-owner@example.com');
    const bob = await signUp('bob@example.com');
    const { id } = (await upload(ada, png(100), 'avatar.png')).json&lt;{ id: string }&gt;();

    for (const path of [\`/files/\${id}\`, \`/files/\${id}/content\`, \`/files/\${id}/link\`]) {
      expect((await app.inject({ method: 'GET', url: path, headers: bob })).statusCode).toBe(404);
    }
    expect((await app.inject({ method: 'DELETE', url: \`/files/\${id}\`, headers: bob })).statusCode).toBe(404);
    expect(disk.keys()).toHaveLength(1);
  });

  it('downloads through a signed link, which works without a token', async () =&gt; {
    const ada = await signUp('ada-link@example.com');
    const { id } = (await upload(ada, png(100), 'avatar.png')).json&lt;{ id: string }&gt;();

    const { url: link } = (await app.inject({ method: 'GET', url: \`/files/\${id}/link\`, headers: ada })).json&lt;{ url: string }&gt;();
    const { pathname, search } = new URL(link);
    const download = await app.inject({ method: 'GET', url: pathname + search });
    expect(download.statusCode).toBe(200);
    expect(download.rawPayload).toEqual(png(100));

    const tampered = await app.inject({ method: 'GET', url: pathname + search.replace('avatar', 'secret') });
    expect(tampered.statusCode).toBe(403);
  });

  it('deletes the row, then the bytes, once even when asked twice at once', async () =&gt; {
    const ada = await signUp('ada-delete@example.com');
    const { id } = (await upload(ada, png(500), 'avatar.png')).json&lt;{ id: string }&gt;();

    const results = await Promise.all([1, 2].map(() =&gt; app.inject({ method: 'DELETE', url: \`/files/\${id}\`, headers: ada })));

    expect(results.map((res) =&gt; res.statusCode).sort()).toEqual([204, 404]);
    const usage = await app.inject({ method: 'GET', url: '/me/storage', headers: ada });
    expect(usage.json()).toMatchObject({ used: 0 });
    expect(disk.keys()).toEqual([]);
    expect(await db.select().from(files).where(eq(files.id, id))).toEqual([]);
  });
});</code></pre>
<p>Create a database for the tests, since they truncate the tables, and run both test files one after the other:</p>
<pre data-lang="bash"><code>$ docker exec files-db psql -U postgres -c "CREATE DATABASE files_test"
$ TEST_DATABASE_URL=postgres://postgres:files@localhost:5432/files_test npm run test:e2e -- --no-file-parallelism

 Test Files  2 passed (2)
      Tests  11 passed (11)</code></pre>
<p>The second file is the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#test-it">refresh-token store test</a>, unchanged. Both truncate tables of the same database, hence <code>--no-file-parallelism</code>.</p>
<p>Replace the quota <code>UPDATE</code> in <code>create()</code> with a read, a check in JavaScript and a write, and "never lets concurrent uploads exceed the quota" fails: all five uploads get a 201.</p>
<h2 id="production-checklist">Production checklist</h2>
<p>Everything in the JWT tutorial's <a href="#/tutorials/rest-api-jwt-authentication#production-checklist">checklist</a> applies. For the files in particular:</p>
<ul>
<li><strong>Set <code>STORAGE_DRIVER</code> to <code>s3</code>.</strong> Files on a container's disk are gone at the next deploy, and the other instances can't read them. The storage module logs a warning at startup when it finds a local disk with <code>NODE_ENV=production</code>.</li>
<li><strong>Keep the bucket private.</strong> Every download goes through the API or a signed link, so the bucket needs no public access at all. Grant the application <code>s3:GetObject</code>, <code>s3:PutObject</code>, <code>s3:DeleteObject</code> and <code>s3:ListBucket</code> on it, and nothing else. Without <code>s3:ListBucket</code>, S3 answers a request for a missing file with <code>403</code> instead of <code>404</code>.</li>
<li><strong>Abort incomplete multipart uploads.</strong> A lifecycle rule on the bucket that aborts them after a day removes the parts a crashed upload left behind. The cleanup job removes the orphans that are complete files.</li>
<li><strong>Raise the request timeout for large files.</strong> The Node adapter keeps Node's default <code>requestTimeout</code> of 300 seconds (see <a href="#/http/performance#server-timeouts">Server timeouts</a>): a 10 MiB upload on a slow mobile connection fits, a 1 GB one may not. A proxy in front of the API usually has a body size limit of its own, too.</li>
<li><strong>Never serve uploads from your API's origin inline.</strong> <code>serveFile()</code> sends <code>attachment</code> unless you ask for <code>inline</code>, and then only for types that can't run script, with <code>nosniff</code>. Keep it that way: an uploaded HTML or SVG file, shown inline, runs with your site's cookies.</li>
<li><strong>Keep links short-lived.</strong> Five minutes is plenty for a link that a page uses right away. For the local disk in development and CI, keep the signing key in a secret, and rotate it by putting the new key first in <code>keys</code>.</li>
<li><strong>Give production its own Observe key pair</strong>, from the project's <strong>API Keys</strong> page, as <code>OBSERVE_APP_KEY</code> and <code>OBSERVE_APP_SECRET</code> in the platform's environment: <code>start:prod</code> doesn't load <code>.env</code>. <a href="#/observability/overview">NestJS Observe</a> then records outbound <code>fetch</code> calls as spans, nested under the method that made them, next to the SQL statements (see <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>). <code>S3Disk</code> uses <code>fetch</code>, so a slow upload shows whether it waited on S3 or on PostgreSQL.</li>
</ul>
<p>The <a href="#/application/file-storage#production-checklist">file storage chapter's checklist</a> covers public files behind a CDN, encryption with your own KMS key, and CORS for uploads from a browser.</p>
<h2 id="whats-next">What's next</h2>
<ul>
<li>Let clients upload large files straight to the bucket, with a signed upload URL, and record them afterwards: <a href="#/application/file-storage#upload-straight-to-storage-from-the-mobile-app">Upload straight to storage from the mobile app</a>.</li>
<li>Accept CSV files and other formats without a signature: <a href="#/application/file-storage#accept-csv-and-other-text-formats">Accept CSV and other text formats</a>.</li>
<li>Run the orphan cleanup on a schedule, on one instance: <a href="#/application/task-scheduling">Task scheduling</a> and <a href="#/reliability/locks">Distributed locks</a>.</li>
<li>Share files between users, with permissions checked per file: <a href="#/security/authorization">Authorization</a>.</li>
<li>See slow uploads in production, request by request: <a href="#/observability/overview">Observability</a>.</li>
</ul>
`
})
