registerDocument("/data/prisma", {
  ko: `<p><a href="https://www.prisma.io">Prisma</a>는 Node.js 및 TypeScript의 오픈 소스 ORM입니다. SQL 쿼리 빌더 (<a href="https://knexjs.org/">knex.js</a>와 같은) 또는 다른 ORMs (<a href="https://typeorm.io/">TypeORM</a> 및 <a href="https://sequelize.org/">Sequelize</a>와 같은 다른 데이터베이스 액세스 도구를 작성하는 대안으로 사용할 수 있습니다. Prisma는 PostgreSQL, MySQL, SQL Server, SQLite, CockroachDB 및 MongoDB (지원 된 데이터베이스 참조)를 지원합니다. 이 장은 Prisma ORM 7을 사용, SQL 데이터베이스와 함께 작동; MongoDB 프로젝트는 Prisma OR M 6에 머물 지금. <a href="https://github.com/prisma/prisma">↗ open-source</a> <a href="https://www.prisma.io/docs/orm/reference/supported-databases">↗ supported databases</a></p>
<p>일반 JavaScript를 사용하여 Prisma를 사용할 수 있지만 TypeScript를 포함하며 TypeScript 생태계의 다른 ORMs의 보증을 넘어 유형의 안전 수준을 제공합니다. Prisma 및 TypeORM의 유형 안전 보증의 비교를 참조하십시오. <a href="https://www.prisma.io/docs/orm/more/comparisons/prisma-and-typeorm#type-safety">↗ comparison of the type safety guarantees of Prisma and TypeORM</a></p>
<p>Prisma에는 Nest-specific 패키지가 없습니다. 대신 Prisma schema에서 Type-safe client(Prisma Client)를 생성하고 프로바이더에 포장하고 데이터베이스 액세스를 필요로 하는 프로바이더를 주입합니다. 이 장은 데이터베이스 서버가 필요없는 <a href="https://sqlite.org/">SQLite</a> 데이터베이스와 통합되어 PostgreSQL, MySQL 및 SQL Server에 대한 차이를 노트합니다.</p>
<blockquote>
<p>Prisma가 어떻게 작동하는지 개요를 참고하려면 <a href="https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/prisma-postgres">Quickstart</a>를 따르거나 Prisma 문서에 <a href="https://www.prisma.io/docs/orm/overview/introduction/what-is-prisma">소개</a>를 읽으십시오. Prisma를 이미 데이터베이스를 가지고 있는 프로젝트에 추가하려면 Prisma를 기존 프로젝트에 추가하는 가이드를 따르십시오. TypeORM에서 마이그레이션하는 경우 TypeORM에서 Prisma로 마이그레이션을 읽습니다. <a href="https://www.prisma.io/docs">↗ Prisma documentation</a> <a href="https://www.prisma.io/docs/getting-started/setup-prisma/add-to-existing-project-typescript-postgres">↗ adding Prisma to an existing project</a> <a href="https://www.prisma.io/docs/guides/migrate-from-typeorm">↗ Migrating from TypeORM to Prisma</a></p>
</blockquote>
<h2 id="installation">설치</h2>
<p><a href="https://www.prisma.io/docs/orm/tools/prisma-cli">Prisma CLI</a> 및 <code>dotenv</code>을 개발 의존성으로 설치 한 다음 Prisma Client 및 데이터베이스 용 드라이버 어댑터를 설치하십시오. SQLite의 경우 <code>@prisma/adapter-better-sqlite3</code> 어댑터는 <code>better-sqlite3</code> 드라이버를 설치합니다.</p>
<pre data-lang="bash"><code>$ npm install prisma@7 dotenv --save-dev
$ npm install @prisma/client@7 @prisma/adapter-better-sqlite3</code></pre>
<blockquote>
<p>경고 Prisma ORM 7을 명시적으로 설치, 위와 같이. 쓰기의 시간에서, <code>latest</code>의 <code>prisma</code> 패키지의 Npm 포인트에 Prisma 8 사전 릴리스, 이는 다른 CLI는이 장에서 사용되는 <code>prisma migrate</code> 및 <code>prisma generate</code> 명령을 제공하지 않습니다. <code>prisma</code> 및 <code>@prisma/client</code>를 동일한 주요 버전으로 유지하십시오.</p>
</blockquote>
<details><summary>PostgreSQL, MySQL, SQL Server 또는 Azure SQL을 사용하는 경우 확장</summary>
<p><code>@prisma/adapter-better-sqlite3</code> 대신 데이터베이스에 어댑터를 설치하십시오. 각 어댑터 패키지에는 데이터베이스 드라이버가 포함되어 있습니다.</p>
<ul>
<li>PostgreSQL의 경우:</li>
</ul>
<pre data-lang="bash"><code>$ npm install @prisma/adapter-pg</code></pre>
<ul>
<li>MySQL (와 MariaDB)를 위해:</li>
</ul>
<pre data-lang="bash"><code>$ npm install @prisma/adapter-mariadb</code></pre>
<ul>
<li>SQL Server 및 Azure SQL의 경우:</li>
</ul>
<pre data-lang="bash"><code>$ npm install @prisma/adapter-mssql</code></pre>
</details>
<p>다음, <code>init</code> 명령을 사용하여 초기 Prisma 설정을 만듭니다. Prefix Prisma CLI 명령은 <code>npx</code>로 명령을 사용하여 프로젝트에 설치 된 버전을 실행합니다.</p>
<pre data-lang="bash"><code>$ npx prisma init --datasource-provider sqlite --output ../src/generated/prisma</code></pre>
<p>이 명령은 다음과 같은 파일을 만듭니다.</p>
<ul>
<li><code>prisma/schema.prisma</code>: 데이터 소스 프로바이더 및 Prisma 클라이언트 발전기를 포함하여 데이터베이스 스키마를 포함합니다</li>
<li><code>prisma7.config.ts</code>: 프로젝트 루트에서 생성된 Prisma 구성 파일. schema와 마이그레이션의 위치를 설정하고 <code>DATABASE_URL</code> 환경 변수에서 데이터베이스 연결 URL을 읽습니다. Prisma ORM은 7월 10일 이전 버전의 Prisma가 여전히 인식 한 <code>prisma.config.ts</code>을 출시했습니다.</li>
<li><code>.env</code>: <code>DATABASE_URL</code> 환경 변수의 데이터베이스 연결 URL을 저장하는 <a href="https://github.com/motdotla/dotenv">dotenv</a> 파일</li>
</ul>
<p><code>.env</code>과 <code>.gitignore</code> 파일에 생성된 클라이언트 디렉터리도 추가합니다.</p>
<h2 id="set-the-generator-output-path">발전기 출력 경로 설정</h2>
<p>Prisma Client는 <code>output</code>의 <code>generator</code> 블록의 디렉터리에 의해 생성되며 schema 파일과 관련이 있습니다. <code>--output</code> 옵션은 <code>src</code> 내부의 클라이언트를 배치하므로 애플리케이션의 나머지와 함께 컴파일됩니다. 옵션이 없다면 <code>prisma init</code>는 <code>src</code> 밖에있는 <code>../generated/prisma</code>에 경로를 설정합니다. Prisma schema에서 직접 경로 설정할 수 있습니다.</p>
<pre data-lang="groovy"><code>generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}</code></pre>
<p>생성된 클라이언트는 버전 통제에서 제외되기 때문에, 신선한 체크 아웃 또는 CI에서 신청을 건설하기 전에 <code>npx prisma generate</code>를 실행하십시오.</p>
<h2 id="configure-the-module-format">모듈 형식을 구성합니다.</h2>
<p>Prisma는 <code>tsconfig.json</code> 파일에서 생성 된 클라이언트의 모듈 형식을 삽입합니다. ES 모듈을 사용하는 NestJS 프로젝트 (새로운 프로젝트의 기본)는 ES 모듈 클라이언트를 얻으므로 추가 구성이 필요하지 않습니다.</p>
<p>프로젝트가 CommonJS를 사용하는 경우, <code>cjs</code> 발전기에서 <code>moduleFormat</code>을 설정하십시오.</p>
<pre data-lang="groovy"><code>generator client {
  provider     = "prisma-client"
  output       = "../src/generated/prisma"
  moduleFormat = "cjs"
}</code></pre>
<blockquote>
<p>생성된 ESM 클라이언트는 CommonJS에서 사용할 수 없는 <code>import.meta</code>에 의존합니다. Prisma ORM 7.10 이전에 릴리스는 <code>tsconfig.json</code>가 <code>module</code>를 <code>nodenext</code>로 설정할 때마다 ES <code>module</code>를 생성하므로 <code>moduleFormat</code>를 명시적으로 설정하여 의도적으로 재발하는 것보다.</p>
</blockquote>
<h2 id="set-the-database-connection">데이터베이스 연결을 설정한다.</h2>
<p><code>datasource</code> 블록은 <code>schema.prisma</code> 파일에서 사용 중인 데이터베이스를 정의합니다. <code>--datasource-provider sqlite</code> 옵션으로 <code>prisma init</code>는 <code>provider</code> 필드를 <code>sqlite</code> (기본값은 <code>postgresql</code>)로 설정합니다.</p>
<pre data-lang="groovy"><code>datasource db {
  provider = "sqlite"
}</code></pre>
<p>연결 URL 자체는 스키마의 일부가 아닙니다. Prisma 구성 파일은 <code>DATABASE_URL</code> 환경 변수에서 <code>prisma init</code> 세트를 <code>.env</code>로 읽습니다.</p>
<pre data-lang="bash"><code>DATABASE_URL="file:./dev.db"</code></pre>
<p>SQLite 데이터베이스는 일반 파일이므로 호스트와 포트 대신 로컬 파일에 연결 URL 포인트, 프로젝트 루트의 <code>dev.db</code>이 경우. Prisma는 첫 번째 마이그레이션을 실행할 때 파일을 만듭니다.</p>
<p>Prisma CLI는 Prisma 구성 파일의 상단에 <code>dotenv/config</code> 가져 오기를 통해 <code>.env</code>을로드합니다. NestJS 애플리케이션은 <code>.env</code>을 자동으로 로드하지 않습니다. <code>@nestjs/config</code> 패키지를 설치하고 <a href="#/application/configuration">ConfigModule</a>을 전세계적으로 <code>AppModule</code>에 등록하십시오. <code>PrismaService</code>는 <code>DATABASE_URL</code>을 <code>ConfigService</code>로 읽을 수 있습니다.</p>
<pre data-lang="bash"><code>$ npm install @nestjs/config</code></pre>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
})
export class AppModule {}</code></pre>
<details><summary>PostgreSQL, MySQL, SQL Server 또는 Azure SQL을 사용하는 경우 확장</summary>
<p>PostgreSQL, MySQL 및 SQL Server를 사용하여 데이터베이스 서버의 연결 URL 포인트. <code>provider</code>를 <code>prisma init</code>(e.g., <code>--datasource-provider postgresql</code>)에 매칭하거나 <code>datasource</code> 블록의 <code>provider</code> 필드를 변경하고 <code>.env</code>에서 <code>DATABASE_URL</code>를 설정하십시오. 필요한 형식의 URL 참조를 참조하십시오. <a href="https://www.prisma.io/docs/orm/reference/connection-urls">↗ connection URL reference</a></p>
<p><strong>PostgreSQL</strong></p>
<pre data-lang="groovy"><code>datasource db {
  provider = "postgresql"
}</code></pre>
<pre data-lang="bash"><code>DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA"</code></pre>
<p>데이터베이스 자격으로 상부를 대체하십시오. <code>SCHEMA</code> 위주자에게 제공하는 것을 확실하지 않다면, 기본값 <code>public</code>가 가장 가능성이 높습니다. 아직 PostgreSQL 서버가 없다면 <code>npx prisma dev</code>를 실행하여 터미널의 Local Prisma Postgres 데이터베이스를 시작합니다.</p>
<p><strong>MySQL</strong></p>
<pre data-lang="groovy"><code>datasource db {
  provider = "mysql"
}</code></pre>
<pre data-lang="bash"><code>DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"</code></pre>
<p>데이터베이스 자격으로 상부를 대체하십시오.</p>
<p><strong>Microsoft SQL Server / Azure SQL Server</strong></p>
<pre data-lang="groovy"><code>datasource db {
  provider = "sqlserver"
}</code></pre>
<pre data-lang="bash"><code>DATABASE_URL="sqlserver://HOST:PORT;database=DATABASE;user=USER;password=PASSWORD;encrypt=true"</code></pre>
<p>데이터베이스 자격 증명을 가진 상부 홀더를 대체하십시오. <code>encrypt</code> 옵션을 제공하는 것을 확실하지 않은 경우, 그것은 가장 가능성이 기본 값 <code>true</code>입니다.</p>
</details>
<h2 id="models-and-migrations">모델과 마이그레이션</h2>
<p><a href="https://www.prisma.io/docs/orm/prisma-migrate/getting-started">Prisma Migrate</a>는 Prisma schema의 선언 데이터 모델에서 SQL 마이그레이션 파일을 생성합니다. 이 마이그레이션 파일은 완전히 사용자 정의되므로, 데이터베이스의 추가 기능을 구성하거나 추가 명령(예를 들어, 묘기를 위해)을 포함할 수 있습니다.</p>
<p>두 가지 모델을 사용합니다. <code>schema.prisma</code> 파일에 추가하십시오.</p>
<pre data-lang="groovy"><code>model User {
  id    Int     @default(autoincrement()) @id
  email String  @unique
  name  String?
  posts Post[]
}

model Post {
  id        Int      @default(autoincrement()) @id
  title     String
  content   String?
  published Boolean? @default(false)
  author    User?    @relation(fields: [authorId], references: [id])
  authorId  Int?
}</code></pre>
<p>그런 다음 첫 번째 마이그레이션을 생성하고 데이터베이스에 대해 실행하십시오.</p>
<pre data-lang="bash"><code>$ npx prisma migrate dev --name init</code></pre>
<p><code>prisma migrate dev</code> 명령은 SQL 파일을 생성하고 데이터베이스에 대해 직접 실행합니다. 데이터베이스가 아직 존재하지 않기 때문에 <code>dev.db</code> 파일을 만듭니다. 마이그레이션 파일은 <code>prisma</code> 디렉터리에 생성됩니다.</p>
<pre data-lang="bash"><code>$ tree prisma
prisma
├── migrations
│   ├── 20201207100915_init
│   │   └── migration.sql
│   └── migration_lock.toml
└── schema.prisma</code></pre>
<details><summary>생성된 SQL 문보기 확장</summary>
<p>다음 표는 SQLite 데이터베이스에서 생성되었습니다.</p>
<pre data-lang="sql"><code>-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "name" TEXT
);

-- CreateTable
CREATE TABLE "Post" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "published" BOOLEAN DEFAULT false,
    "authorId" INTEGER,
    CONSTRAINT "Post_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");</code></pre>
</details>
<h2 id="generate-prisma-client">Prisma Client를 생성하는 설명입니다.</h2>
<p>Prisma Client는 Prisma schema에서 생성 된 유형 안전 데이터베이스 클라이언트입니다. 이 접근법은 Prisma Client가 모델에 맞게 맞춤화된 <a href="https://www.prisma.io/docs/orm/prisma-client/queries/crud">CRUD</a> 작업을 노출시킵니다. 클라이언트와 <code>generate</code> 명령을 사용하여 유형 생성:</p>
<pre data-lang="bash"><code>$ npx prisma generate</code></pre>
<p><code>prisma migrate dev</code>은 이 명령을 실행하지 않습니다. schema, rerun <code>prisma generate</code>를 변경하면 클라이언트와 동기화 유형이 유지됩니다.</p>
<p>생성된 <code>client.ts</code> 파일은 클라이언트의 항목 포인트입니다. <code>PrismaClient</code> 클래스를 내보내고 각 모델(예, <code>User</code>, <code>Post</code>)의 유형과 큐리(예, <code>Prisma.UserCreateInput</code>)의 입력 유형이 포함된 <code>Prisma</code> 네임스페이스를 내보냅니다. ESM 프로젝트의 다른 상대적 가져오기과 마찬가지로 <code>.js</code> 확장 (<code>./generated/prisma/client.js</code>)로 가져 오기.</p>
<h2 id="prismaservice">PrismaService</h2>
<p>NestJS 애플리케이션에서 Prisma Client를 프로바이더로 노출시킵니다. <code>PrismaClient</code>를 확장하는 <code>PrismaService</code> 클래스를 생성하므로 서비스에는 전체 Prisma Client API가 있으며 <code>PrismaClient</code> 생성기에 데이터베이스에 대한 드라이버 어댑터를 전달합니다. Prisma ORM 7은 드라이버 어댑터 (또는 Prisma Accelerate URL)을 클라이언트를 만들 필요가 있습니다.</p>
<p><code>src/prisma</code> 디렉터리에 <code>prisma.service.ts</code> 파일을 만듭니다.</p>
<pre data-lang="typescript"><code>import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(configService: ConfigService) {
    const adapter = new PrismaBetterSqlite3({
      url: configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
    });
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}</code></pre>
<p>생성자는 <code>super()</code>를 호출하기 전에 <code>ConfigService</code>를 통해 <code>DATABASE_URL</code>을 읽습니다. <code>getOrThrow()</code> 방법은 변수가 설정되지 않는 경우 오류를 발생하므로 누락된 연결 URL은 시작시 애플리케이션을 중지합니다. <code>onModuleInit()</code> 및 <code>onModuleDestroy()</code> 후크는 <a href="#/data/prisma#connection-lifecycle">연결 수명주기</a>에 설명 된 것과 같이 연결을 관리합니다.</p>
<blockquote>
<p><code>@nestjs/config</code>을 사용하지 않는 경우, <code>--env-file=.env</code> 플래그를 가진 Node.js를 시작하고 대신 생성자에서 <code>process.env.DATABASE_URL</code>를 읽습니다.</p>
</blockquote>
<details><summary>PostgreSQL, MySQL, SQL Server 또는 Azure SQL을 사용하는 경우 확장</summary>
<p>데이터베이스 (<code>PrismaPg</code>, <code>PrismaMariaDb</code>, <code>PrismaMssql</code>)에 대한 어댑터 클래스와 <code>PrismaBetterSqlite3</code>을 교체하고 연결 설정을 전달합니다. 이 어댑터의 각은 연결 문자열을 받아들입니다. 예를 들어, PostgreSQL과 함께:</p>
<pre data-lang="typescript"><code>import { PrismaPg } from '@prisma/adapter-pg';

// inside the PrismaService constructor
const adapter = new PrismaPg({
  connectionString: configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
});
super({ adapter });</code></pre>
</details>
<h2 id="connection-lifecycle">연결 수명주기</h2>
<p>Prisma Client는 lazily를 연결하여 첫 번째 쿼리를 보낼 때. <code>onModuleInit()</code> 후크 <code>$connect()</code>을 호출하면 애플리케이션 부트 스트랩에 연결되므로, 초기 요청에 비해 초기 연결이 실패합니다.</p>
<p><code>onModuleDestroy()</code> 후크의 <code>$disconnect()</code> 호출은 애플리케이션이 종료 될 때 연결을 닫습니다. 또한 드라이버 연결 (예를 들어 <code>PrismaPg</code>가 생성하는 연결 풀을 종료)를 닫는 드라이버 어댑터의 분해도합니다. <code>app.close()</code>를 호출 할 때 <code>onModuleDestroy()</code>를 호출합니다. 프로세스가 <code>SIGTERM</code>와 같은 종료 신호를 수신 할 때도 <code>main.ts</code> 파일에서 폐쇄 후크를 활성화 할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>Shutdown Hooks에 대해 자세히 알아 보려면 Application Shutdown을 참조하십시오. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ Application shutdown</a></p>
<blockquote>
<p><strong>Hint</strong> Prisma ORM 7은 <code>beforeExit</code> 이벤트 (<code>$on('beforeExit', ...)</code>)를 지원하지 않습니다. 이전 Prisma 통합은 애플리케이션을 닫는 데 사용됩니다. 대신 위의 Nest 라이프 사이클 후크를 사용하십시오.</p>
</blockquote>
<h2 id="prismamodule">PrismaModule</h2>
<p><code>PrismaService</code>을 전용 모듈에 등록하여 내보내기합니다. <code>prisma.module.ts</code> 파일을 서비스 옆으로 만듭니다.</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}</code></pre>
<p><code>PrismaModule</code>을 데이터베이스 액세스가 필요한 모든 모듈로 가져 오기. 프로바이더는 기본적으로 단일 톤이므로 모든 가져오기 모듈은 동일한 <code>PrismaService</code> 인스턴스와 연결을 공유합니다.</p>
<blockquote>
<p>모듈의 대부분 데이터베이스 액세스가 필요하면 <code>PrismaModule</code>을 <code>@Global()</code>로 장식하고 루트 모듈에서 한 번만 가져갈 수 있습니다. 무역 오프에 대한 <a href="#/modules#global-modules">글로벌 모듈</a>을 참조하십시오.</p>
</blockquote>
<h2 id="querying-from-services">서비스에서 쿼리</h2>
<p><code>PrismaModule</code>을 배치하여 <code>PrismaService</code>를 프로바이더로 주입하고 <code>this.prisma.user</code>와 같은 모델 특성을 통해 데이터베이스를 쿼리합니다. <code>UsersService</code>는 <code>User</code> 모델에 대한 CRUD 쿼리를 포장합니다.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma, User } from '../generated/prisma/client.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async user(where: Prisma.UserWhereUniqueInput): Promise&lt;User | null&gt; {
    return this.prisma.user.findUnique({ where });
  }

  async users(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.UserWhereUniqueInput;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput;
  }): Promise&lt;User[]&gt; {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.user.findMany({ skip, take, cursor, where, orderBy });
  }

  async createUser(data: Prisma.UserCreateInput): Promise&lt;User&gt; {
    return this.prisma.user.create({ data });
  }

  async updateUser(params: {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.UserUpdateInput;
  }): Promise&lt;User&gt; {
    const { where, data } = params;
    return this.prisma.user.update({ data, where });
  }

  async deleteUser(where: Prisma.UserWhereUniqueInput): Promise&lt;User&gt; {
    return this.prisma.user.delete({ where });
  }
}</code></pre>
<p>이 서비스는 매개 변수와 반환 값에 대한 생성 된 유형을 사용하므로 모델에 별도의 인터페이스를 작성할 필요가 없습니다. 실제 애플리케이션에서, 서비스는 또한 비즈니스 논리에 대한 장소입니다. 예를 들어, <code>UsersService</code>은 사용자의 암호를 업데이트하는 <code>updatePassword()</code> 메소드를 가질 수 있습니다.</p>
<p>컨트롤러는 다음 경로를 통해 서비스를 노출:</p>
<pre data-lang="typescript"><code>import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { User as UserModel } from '../generated/prisma/client.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(@Query('search') search?: string): Promise&lt;UserModel[]&gt; {
    return this.usersService.users({
      where: search
        ? {
            OR: [
              { name: { contains: search } },
              { email: { contains: search } },
            ],
          }
        : undefined,
      orderBy: { id: 'asc' },
    });
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise&lt;UserModel | null&gt; {
    return this.usersService.user({ id });
  }

  @Post()
  async create(
    @Body() userData: { name?: string; email: string },
  ): Promise&lt;UserModel&gt; {
    return this.usersService.createUser(userData);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise&lt;UserModel&gt; {
    return this.usersService.deleteUser({ id });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 생성 된 유형은 컴파일 시간에만 존재하므로 <a href="#/application/validation">Validation</a>Pipe은 요청의 페이로드를 유효하게 사용할 수 없습니다. 요청 몸을 검증하려면 DTO 클래스를 선언하며 유효성에 설명되어 있습니다.</p>
</blockquote>
<p>마지막으로, <code>PrismaModule</code>를 가져 <code>UsersModule</code>에 컨트롤러와 서비스를 등록하고 <code>UsersModule</code>을 <code>AppModule</code>로 가져 오기 :</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<h2 id="transactions">트랜잭션</h2>
<p>Prisma Client는 거래에서 쿼리를 실행하는 여러 가지 방법을 제공합니다 ( <a href="https://www.prisma.io/docs/orm/prisma-client/queries/transactions">Transactions and batch queries</a> 참조) :</p>
<ul>
<li><strong>Nested writes</strong>, 이는 단일 쿼리에 관련된 레코드와 함께 생성하거나 업데이트하는 것은, 자동으로 트랜잭션에서 실행합니다.</li>
<li>순차적 작업: <code>$transaction()</code>에 쿼리의 배열을 전달합니다. Prisma는 단일 트랜잭션에서 주문에서 실행되며 결과와 배열에 대한 해결을 수행합니다.</li>
<li>대화 형 거래 : <code>$transaction()</code>에 async 함수를 전달합니다. Prisma는 함수가 수정하고 다시 던질 때 트랜잭션을 커밋합니다.</li>
</ul>
<p>다음 방법은 <code>UsersService</code>의 마지막 두 가지 형태를 보여줍니다.</p>
<pre data-lang="typescript"><code>async publishedPosts(skip: number, take: number) {
  const [posts, total] = await this.prisma.$transaction([
    this.prisma.post.findMany({ where: { published: true }, skip, take }),
    this.prisma.post.count({ where: { published: true } }),
  ]);
  return { posts, total };
}

async deleteUserWithPosts(id: number): Promise&lt;User&gt; {
  return this.prisma.$transaction(async (tx) =&gt; {
    await tx.post.deleteMany({ where: { authorId: id } });
    return tx.user.delete({ where: { id } });
  });
}</code></pre>
<p>대화형 거래에서, Prisma가 함수에 전달하는 트랜잭션 클라이언트(<code>tx</code>)를 통해 각 쿼리를 보냅니다. <code>this.prisma</code>를 통해 전송되는 쿼리는 거래 밖에서 실행됩니다. <code>$transaction()</code>의 두 형태는 <code>maxWait</code>, <code>timeout</code> 및 <code>isolationLevel</code> 속성과 두 번째 인수로 옵션 객체를 허용합니다.</p>
<p><code>tx</code>을 통해 거래에 참여하는 모든 방법을 통해 다른 사람에게 서비스를 결합합니다. 대신 데코레이터와 거래 경계를 선언하려면 Prisma 어댑터 (@<a href="#/recipes/async-local-storage#nestjs-cls">nestjs-cls</a>/transactional-adapter-prisma)와 <code>nestjs-cls</code> 패키지의 거래 플러그인을 사용하십시오. 로컬 스토리지에서 활성 거래 클라이언트를 유지하고 <code>@Transactional()</code> 데코레이터와 주입 가능한 <code>TransactionHost</code>를 제공합니다. <a href="https://papooch.github.io/nestjs-cls/plugins/available-plugins/transactional/prisma-adapter">↗ Prisma adapter</a></p>
<h2 id="testing">테스트</h2>
<p><code>PrismaService</code>에 따라 프로바이더를 테스트 할 때, 당신은 일반적으로 데이터베이스 연결을 방지하고 싶습니다. <code>PrismaService</code>은 정규 클래스 프로바이더이므로 <code>useValue</code>과 같은 표준 사용자 정의 프로바이더 기술로 클래스 자체를 사용하여 조개를 교체 할 수 있습니다. <a href="#/fundamentals/custom-providers">↗ custom provider</a></p>
<pre data-lang="typescript"><code>import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from './users.service.js';

describe('UsersService', () =&gt; {
  let usersService: UsersService;
  const prismaMock = {
    user: {
      findUnique: vi.fn(),
    },
  };

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    usersService = moduleRef.get(UsersService);
  });

  it('returns a user by id', async () =&gt; {
    const user = { id: 1, email: 'alice@prisma.io', name: 'Alice' };
    prismaMock.user.findUnique.mockResolvedValue(user);

    expect(await usersService.user({ id: 1 })).toEqual(user);
    expect(prismaMock.user.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });
});</code></pre>
<p>조는 <code>PrismaService</code>을 완전히 대체하므로 <code>onModuleInit()</code> 후크가 실행되지 않으며 <a href="#/fundamentals/testing">테스트</a>는 데이터베이스 연결을 열지 않습니다. <code>PrismaModule</code>를 가져 오는 모듈을 테스트하면 <code>overrideProvider(PrismaService)</code>를 대신하여 프로바이더를 대체합니다. 더 많은 테스트 유틸리티에 대한 테스트보기.</p>
<h2 id="observability">관측 가능성 개요</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-prisma">NestJS Observe</a>, 공식 관찰 플랫폼, 그들은 운전 드라이버 어댑터를 통해 Prisma 쿼리를 기록합니다. PostgreSQL (<code>@prisma/adapter-pg</code>) 및 SQL Server (<code>@prisma/adapter-mssql</code>)에서 모든 문은 값이 제거 된 프로바이더 방법 아래 스팬이므로 대기하고 N + 1 루프가 반복 한 한 문으로 보여줍니다. MySQL과 MariaDB 어댑터 (<code>@prisma/adapter-mariadb</code>)와 SQLite 어댑터는 아직 기기가되지 않은 드라이버에서 실행됩니다. <a href="#/observability/sdk#database-queries-and-outbound-http">데이터베이스 쿼리 및 아웃 바운드 HTTP</a>를 참조하십시오.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<h2 id="example">예제</h2>
<p><a href="https://github.com/prisma/prisma-examples/tree/b53fad046a6d55f0090ddce9fd17ec3f9b95cab3/orm/nest">REST</a> 및 <a href="https://github.com/prisma/prisma-examples/tree/b53fad046a6d55f0090ddce9fd17ec3f9b95cab3/orm/nest-graphql">GraphQL</a>의 준비된 예 프로젝트는 <a href="https://github.com/prisma/prisma-examples/">prisma-examples</a> 저장소에서 사용할 수 있습니다. 더 많은 리소스를 위해, Prisma 웹 사이트에서 <a href="https://www.prisma.io/nestjs">NestJS &amp; Prisma</a>를 참조하십시오.</p>
`,
  en: `<p><a href="https://www.prisma.io">Prisma</a> is an <a href="https://github.com/prisma/prisma">open-source</a> ORM for Node.js and TypeScript. You can use it as an <strong>alternative</strong> to writing plain SQL or to other database access tools, such as SQL query builders (like <a href="https://knexjs.org/">knex.js</a>) or other ORMs (like <a href="https://typeorm.io/">TypeORM</a> and <a href="https://sequelize.org/">Sequelize</a>). Prisma supports PostgreSQL, MySQL, SQL Server, SQLite, CockroachDB, and MongoDB (see <a href="https://www.prisma.io/docs/orm/reference/supported-databases">supported databases</a>). This chapter uses Prisma ORM 7, which works with the SQL databases; MongoDB projects stay on Prisma ORM 6 for now.</p>
<p>While you can use Prisma with plain JavaScript, it embraces TypeScript and provides a level of type safety that goes beyond the guarantees of other ORMs in the TypeScript ecosystem. See the <a href="https://www.prisma.io/docs/orm/more/comparisons/prisma-and-typeorm#type-safety">comparison of the type safety guarantees of Prisma and TypeORM</a> for details.</p>
<p>Prisma has no Nest-specific package. Instead, you generate a type-safe client (Prisma Client) from your Prisma schema, wrap it in a provider, and inject that provider wherever you need database access. This chapter sets up that integration with a <a href="https://sqlite.org/">SQLite</a> database, which needs no database server, and notes the differences for PostgreSQL, MySQL, and SQL Server along the way.</p>
<blockquote>
<p><strong>Note</strong> For an overview of how Prisma works, follow the <a href="https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/prisma-postgres">Quickstart</a> or read the <a href="https://www.prisma.io/docs/orm/overview/introduction/what-is-prisma">Introduction</a> in the <a href="https://www.prisma.io/docs">Prisma documentation</a>. To add Prisma to a project that already has a database, follow the guide for <a href="https://www.prisma.io/docs/getting-started/setup-prisma/add-to-existing-project-typescript-postgres">adding Prisma to an existing project</a>. If you are migrating from TypeORM, read <a href="https://www.prisma.io/docs/guides/migrate-from-typeorm">Migrating from TypeORM to Prisma</a>.</p>
</blockquote>
<h2 id="installation">Installation</h2>
<p>Install the <a href="https://www.prisma.io/docs/orm/tools/prisma-cli">Prisma CLI</a> and <code>dotenv</code> as development dependencies, then install Prisma Client and the driver adapter for your database. For SQLite, the <code>@prisma/adapter-better-sqlite3</code> adapter also installs the <code>better-sqlite3</code> driver:</p>
<pre data-lang="bash"><code>$ npm install prisma@7 dotenv --save-dev
$ npm install @prisma/client@7 @prisma/adapter-better-sqlite3</code></pre>
<blockquote>
<p><strong>Warning</strong> Install Prisma ORM 7 explicitly, as shown above. At the time of writing, the <code>latest</code> tag of the <code>prisma</code> package on npm points to a Prisma 8 pre-release, which is a different CLI that doesn't provide the <code>prisma migrate</code> and <code>prisma generate</code> commands used in this chapter. Keep <code>prisma</code> and <code>@prisma/client</code> on the same major version.</p>
</blockquote>
<details><summary>Expand if you're using PostgreSQL, MySQL, SQL Server, or Azure SQL</summary>
<p>Install the adapter for your database instead of <code>@prisma/adapter-better-sqlite3</code>. Each adapter package includes its database driver.</p>
<ul>
<li>For PostgreSQL:</li>
</ul>
<pre data-lang="bash"><code>$ npm install @prisma/adapter-pg</code></pre>
<ul>
<li>For MySQL (and MariaDB):</li>
</ul>
<pre data-lang="bash"><code>$ npm install @prisma/adapter-mariadb</code></pre>
<ul>
<li>For SQL Server and Azure SQL:</li>
</ul>
<pre data-lang="bash"><code>$ npm install @prisma/adapter-mssql</code></pre>
</details>
<p>Next, create the initial Prisma setup with the <code>init</code> command. Prefix Prisma CLI commands with <code>npx</code> so that they run the version installed in your project:</p>
<pre data-lang="bash"><code>$ npx prisma init --datasource-provider sqlite --output ../src/generated/prisma</code></pre>
<p>This command creates the following files:</p>
<ul>
<li><code>prisma/schema.prisma</code>: Contains your database schema, including the data source provider and the Prisma Client generator</li>
<li><code>prisma7.config.ts</code>: The Prisma configuration file, created in the project root. It sets the location of the schema and migrations, and reads the database connection URL from the <code>DATABASE_URL</code> environment variable. Prisma ORM releases before 7.10 name this file <code>prisma.config.ts</code>, which Prisma still recognizes.</li>
<li><code>.env</code>: A <a href="https://github.com/motdotla/dotenv">dotenv</a> file that stores the database connection URL in the <code>DATABASE_URL</code> environment variable</li>
</ul>
<p>It also adds <code>.env</code> and the generated client directory to your <code>.gitignore</code> file.</p>
<h2 id="set-the-generator-output-path">Set the generator output path</h2>
<p>Prisma Client is generated into the directory set by the <code>output</code> field of the <code>generator</code> block, relative to the schema file. The <code>--output</code> option above places the client inside <code>src</code>, so that it's compiled along with the rest of your application. Without the option, <code>prisma init</code> sets the path to <code>../generated/prisma</code>, which is outside of <code>src</code>. You can also set the path directly in your Prisma schema:</p>
<pre data-lang="groovy"><code>generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}</code></pre>
<p>Because the generated client is excluded from version control, run <code>npx prisma generate</code> before you build the application in a fresh checkout or in CI.</p>
<h2 id="configure-the-module-format">Configure the module format</h2>
<p>Prisma infers the module format of the generated client from your <code>tsconfig.json</code> file. A NestJS project that uses ES modules (the default for new projects) gets an ES module client, so it needs no extra configuration.</p>
<p>If your project uses CommonJS, set <code>moduleFormat</code> in the generator to <code>cjs</code>:</p>
<pre data-lang="groovy"><code>generator client {
  provider     = "prisma-client"
  output       = "../src/generated/prisma"
  moduleFormat = "cjs"
}</code></pre>
<blockquote>
<p><strong>Note</strong> The generated ESM client relies on <code>import.meta</code>, which isn't available in CommonJS. Releases before Prisma ORM 7.10 generate an ES module whenever <code>tsconfig.json</code> sets <code>module</code> to <code>nodenext</code>, even in a CommonJS project, so set <code>moduleFormat</code> explicitly rather than relying on the inference.</p>
</blockquote>
<h2 id="set-the-database-connection">Set the database connection</h2>
<p>The <code>datasource</code> block in your <code>schema.prisma</code> file defines which database you use. With the <code>--datasource-provider sqlite</code> option, <code>prisma init</code> sets its <code>provider</code> field to <code>sqlite</code> (the default is <code>postgresql</code>):</p>
<pre data-lang="groovy"><code>datasource db {
  provider = "sqlite"
}</code></pre>
<p>The connection URL itself isn't part of the schema: the Prisma configuration file reads it from the <code>DATABASE_URL</code> environment variable, which <code>prisma init</code> sets in <code>.env</code>:</p>
<pre data-lang="bash"><code>DATABASE_URL="file:./dev.db"</code></pre>
<p>A SQLite database is a plain file, so instead of a <em>host</em> and <em>port</em>, the connection URL points to a local file, in this case <code>dev.db</code> in the project root. Prisma creates the file when you run the first migration.</p>
<p>The Prisma CLI loads <code>.env</code> through the <code>dotenv/config</code> import at the top of the Prisma configuration file. Your NestJS application doesn't load <code>.env</code> automatically, though. Install the <code>@nestjs/config</code> package and register the <a href="#/application/configuration"><code>ConfigModule</code></a> globally in your <code>AppModule</code>, so that <code>PrismaService</code> can read <code>DATABASE_URL</code> through <code>ConfigService</code>:</p>
<pre data-lang="bash"><code>$ npm install @nestjs/config</code></pre>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
})
export class AppModule {}</code></pre>
<details><summary>Expand if you're using PostgreSQL, MySQL, SQL Server, or Azure SQL</summary>
<p>With PostgreSQL, MySQL, and SQL Server, the connection URL points to the <em>database server</em>. Pass the matching provider to <code>prisma init</code> (e.g., <code>--datasource-provider postgresql</code>), or change the <code>provider</code> field of the <code>datasource</code> block, and set <code>DATABASE_URL</code> in <code>.env</code>. See the <a href="https://www.prisma.io/docs/orm/reference/connection-urls">connection URL reference</a> for the required format.</p>
<p><strong>PostgreSQL</strong></p>
<pre data-lang="groovy"><code>datasource db {
  provider = "postgresql"
}</code></pre>
<pre data-lang="bash"><code>DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA"</code></pre>
<p>Replace the uppercase placeholders with your database credentials. If you're unsure what to provide for the <code>SCHEMA</code> placeholder, it's most likely the default value <code>public</code>. If you don't have a PostgreSQL server yet, run <code>npx prisma dev</code> to start a local Prisma Postgres database in your terminal.</p>
<p><strong>MySQL</strong></p>
<pre data-lang="groovy"><code>datasource db {
  provider = "mysql"
}</code></pre>
<pre data-lang="bash"><code>DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"</code></pre>
<p>Replace the uppercase placeholders with your database credentials.</p>
<p><strong>Microsoft SQL Server / Azure SQL Server</strong></p>
<pre data-lang="groovy"><code>datasource db {
  provider = "sqlserver"
}</code></pre>
<pre data-lang="bash"><code>DATABASE_URL="sqlserver://HOST:PORT;database=DATABASE;user=USER;password=PASSWORD;encrypt=true"</code></pre>
<p>Replace the uppercase placeholders with your database credentials. If you're unsure what to provide for the <code>encrypt</code> option, it's most likely the default value <code>true</code>.</p>
</details>
<h2 id="models-and-migrations">Models and migrations</h2>
<p><a href="https://www.prisma.io/docs/orm/prisma-migrate/getting-started">Prisma Migrate</a> generates SQL migration files from the declarative data model in your Prisma schema. These migration files are fully customizable, so you can configure additional features of the underlying database or include additional commands (e.g., for seeding).</p>
<p>This chapter uses two models. Add them to your <code>schema.prisma</code> file:</p>
<pre data-lang="groovy"><code>model User {
  id    Int     @default(autoincrement()) @id
  email String  @unique
  name  String?
  posts Post[]
}

model Post {
  id        Int      @default(autoincrement()) @id
  title     String
  content   String?
  published Boolean? @default(false)
  author    User?    @relation(fields: [authorId], references: [id])
  authorId  Int?
}</code></pre>
<p>Then generate the first migration and run it against the database:</p>
<pre data-lang="bash"><code>$ npx prisma migrate dev --name init</code></pre>
<p>The <code>prisma migrate dev</code> command generates SQL files and runs them against the database directly. Because the database doesn't exist yet, it also creates the <code>dev.db</code> file. The migration files are created in the <code>prisma</code> directory:</p>
<pre data-lang="bash"><code>$ tree prisma
prisma
├── migrations
│   ├── 20201207100915_init
│   │   └── migration.sql
│   └── migration_lock.toml
└── schema.prisma</code></pre>
<details><summary>Expand to view the generated SQL statements</summary>
<p>The following tables were created in your SQLite database:</p>
<pre data-lang="sql"><code>-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "name" TEXT
);

-- CreateTable
CREATE TABLE "Post" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "published" BOOLEAN DEFAULT false,
    "authorId" INTEGER,
    CONSTRAINT "Post_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");</code></pre>
</details>
<h2 id="generate-prisma-client">Generate Prisma Client</h2>
<p>Prisma Client is a type-safe database client that's <em>generated</em> from your Prisma schema. This approach lets Prisma Client expose <a href="https://www.prisma.io/docs/orm/prisma-client/queries/crud">CRUD</a> operations that are <em>tailored</em> specifically to your models. Generate the client and its types with the <code>generate</code> command:</p>
<pre data-lang="bash"><code>$ npx prisma generate</code></pre>
<p><code>prisma migrate dev</code> doesn't run this command for you. Whenever you change your schema, rerun <code>prisma generate</code> to keep the client and its types in sync.</p>
<p>The generated <code>client.ts</code> file is the entry point of the client. It exports the <code>PrismaClient</code> class, a type for each model (e.g., <code>User</code> and <code>Post</code>), and the <code>Prisma</code> namespace, which contains the input types for queries (e.g., <code>Prisma.UserCreateInput</code>). Like any other relative import in an ESM project, import it with a <code>.js</code> extension (<code>./generated/prisma/client.js</code>).</p>
<h2 id="prismaservice">PrismaService</h2>
<p>In a NestJS application, you expose Prisma Client through a provider. Create a <code>PrismaService</code> class that extends <code>PrismaClient</code>, so that the service has the full Prisma Client API, and pass the driver adapter for your database to the <code>PrismaClient</code> constructor. Prisma ORM 7 requires a driver adapter (or a Prisma Accelerate URL) to create a client.</p>
<p>Create a <code>prisma.service.ts</code> file in the <code>src/prisma</code> directory:</p>
<pre data-lang="typescript"><code>import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(configService: ConfigService) {
    const adapter = new PrismaBetterSqlite3({
      url: configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
    });
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}</code></pre>
<p>The constructor reads <code>DATABASE_URL</code> through <code>ConfigService</code> before it calls <code>super()</code>. The <code>getOrThrow()</code> method throws an error if the variable isn't set, so a missing connection URL stops the application at startup. The <code>onModuleInit()</code> and <code>onModuleDestroy()</code> hooks manage the connection, as described in <a href="#/data/prisma#connection-lifecycle">Connection lifecycle</a>.</p>
<blockquote>
<p><strong>Hint</strong> If you don't use <code>@nestjs/config</code>, start Node.js with the <code>--env-file=.env</code> flag and read <code>process.env.DATABASE_URL</code> in the constructor instead.</p>
</blockquote>
<details><summary>Expand if you're using PostgreSQL, MySQL, SQL Server, or Azure SQL</summary>
<p>Replace <code>PrismaBetterSqlite3</code> with the adapter class for your database (<code>PrismaPg</code>, <code>PrismaMariaDb</code>, or <code>PrismaMssql</code>), and pass it the connection settings its driver expects. Each of these adapters also accepts a connection string. For example, with PostgreSQL:</p>
<pre data-lang="typescript"><code>import { PrismaPg } from '@prisma/adapter-pg';

// inside the PrismaService constructor
const adapter = new PrismaPg({
  connectionString: configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
});
super({ adapter });</code></pre>
</details>
<h2 id="connection-lifecycle">Connection lifecycle</h2>
<p>Prisma Client connects lazily, when it sends the first query. Calling <code>$connect()</code> in the <code>onModuleInit()</code> hook connects during application bootstrap instead, so a misconfigured connection fails at startup rather than on the first request.</p>
<p>Calling <code>$disconnect()</code> in the <code>onModuleDestroy()</code> hook closes the connection when the application shuts down. It also disposes of the driver adapter, which closes the underlying driver connection (for example, it ends the connection pool that <code>PrismaPg</code> creates). Nest calls <code>onModuleDestroy()</code> when you call <code>app.close()</code>. To also call it when the process receives a termination signal, such as <code>SIGTERM</code>, enable shutdown hooks in your <code>main.ts</code> file:</p>
<pre data-lang="typescript"><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>See <a href="#/fundamentals/lifecycle-events#application-shutdown">Application shutdown</a> to learn more about shutdown hooks.</p>
<blockquote>
<p><strong>Hint</strong> Prisma ORM 7 doesn't support the <code>beforeExit</code> event (<code>$on('beforeExit', ...)</code>) that older Prisma integrations used to close the application. Use the Nest lifecycle hooks shown above instead.</p>
</blockquote>
<h2 id="prismamodule">PrismaModule</h2>
<p>Register <code>PrismaService</code> in a dedicated module that exports it. Create a <code>prisma.module.ts</code> file next to the service:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}</code></pre>
<p>Import <code>PrismaModule</code> into every module that needs database access. Providers are singletons by default, so all importing modules share the same <code>PrismaService</code> instance and its connection.</p>
<blockquote>
<p><strong>Hint</strong> If most of your modules need database access, you can decorate <code>PrismaModule</code> with <code>@Global()</code> and import it only once, in your root module. See <a href="#/modules#global-modules">Global modules</a> for the trade-offs.</p>
</blockquote>
<h2 id="querying-from-services">Querying from services</h2>
<p>With <code>PrismaModule</code> in place, inject <code>PrismaService</code> into your providers and query the database through its model properties, such as <code>this.prisma.user</code>. The following <code>UsersService</code> wraps the CRUD queries for the <code>User</code> model:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma, User } from '../generated/prisma/client.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async user(where: Prisma.UserWhereUniqueInput): Promise&lt;User | null&gt; {
    return this.prisma.user.findUnique({ where });
  }

  async users(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.UserWhereUniqueInput;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput;
  }): Promise&lt;User[]&gt; {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.user.findMany({ skip, take, cursor, where, orderBy });
  }

  async createUser(data: Prisma.UserCreateInput): Promise&lt;User&gt; {
    return this.prisma.user.create({ data });
  }

  async updateUser(params: {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.UserUpdateInput;
  }): Promise&lt;User&gt; {
    const { where, data } = params;
    return this.prisma.user.update({ data, where });
  }

  async deleteUser(where: Prisma.UserWhereUniqueInput): Promise&lt;User&gt; {
    return this.prisma.user.delete({ where });
  }
}</code></pre>
<p>The service uses the generated types for its parameters and return values, so you don't need to write separate interfaces for your models. In a real-world application, the service is also the place for your business logic. For example, a <code>UsersService</code> could have an <code>updatePassword()</code> method responsible for updating a user's password.</p>
<p>A controller then exposes the service through route handlers:</p>
<pre data-lang="typescript"><code>import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { User as UserModel } from '../generated/prisma/client.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(@Query('search') search?: string): Promise&lt;UserModel[]&gt; {
    return this.usersService.users({
      where: search
        ? {
            OR: [
              { name: { contains: search } },
              { email: { contains: search } },
            ],
          }
        : undefined,
      orderBy: { id: 'asc' },
    });
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise&lt;UserModel | null&gt; {
    return this.usersService.user({ id });
  }

  @Post()
  async create(
    @Body() userData: { name?: string; email: string },
  ): Promise&lt;UserModel&gt; {
    return this.usersService.createUser(userData);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise&lt;UserModel&gt; {
    return this.usersService.deleteUser({ id });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The generated types exist only at compile time, so the <code>ValidationPipe</code> can't use them to validate request payloads. To validate a request body, declare a DTO class, as described in <a href="#/application/validation">Validation</a>.</p>
</blockquote>
<p>Finally, register the controller and the service in a <code>UsersModule</code> that imports <code>PrismaModule</code>, and import <code>UsersModule</code> into your <code>AppModule</code>:</p>
<pre data-lang="typescript"><code>import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}</code></pre>
<h2 id="transactions">Transactions</h2>
<p>Prisma Client offers several ways to run queries in a transaction (see <a href="https://www.prisma.io/docs/orm/prisma-client/queries/transactions">Transactions and batch queries</a>):</p>
<ul>
<li><strong>Nested writes</strong>, which create or update a record together with related records in a single query, run in a transaction automatically.</li>
<li><strong>Sequential operations</strong>: pass an array of queries to <code>$transaction()</code>. Prisma runs them in order, in a single transaction, and resolves to an array with their results.</li>
<li><strong>Interactive transactions</strong>: pass an async function to <code>$transaction()</code>. Prisma commits the transaction when the function resolves and rolls it back when it throws.</li>
</ul>
<p>The following methods show the last two forms in the <code>UsersService</code>:</p>
<pre data-lang="typescript"><code>async publishedPosts(skip: number, take: number) {
  const [posts, total] = await this.prisma.$transaction([
    this.prisma.post.findMany({ where: { published: true }, skip, take }),
    this.prisma.post.count({ where: { published: true } }),
  ]);
  return { posts, total };
}

async deleteUserWithPosts(id: number): Promise&lt;User&gt; {
  return this.prisma.$transaction(async (tx) =&gt; {
    await tx.post.deleteMany({ where: { authorId: id } });
    return tx.user.delete({ where: { id } });
  });
}</code></pre>
<p>Inside an interactive transaction, send every query through the transaction client (<code>tx</code>) that Prisma passes to the function. Queries sent through <code>this.prisma</code> run outside the transaction. Both forms of <code>$transaction()</code> accept an options object as the second argument, with the <code>maxWait</code>, <code>timeout</code>, and <code>isolationLevel</code> properties.</p>
<p>Passing <code>tx</code> through every method that takes part in a transaction couples your services to one another. To declare transaction boundaries with a decorator instead, use the transactional plugin of the <a href="#/recipes/async-local-storage#nestjs-cls"><code>nestjs-cls</code></a> package with its <a href="https://papooch.github.io/nestjs-cls/plugins/available-plugins/transactional/prisma-adapter">Prisma adapter</a> (<code>@nestjs-cls/transactional-adapter-prisma</code>). It keeps the active transaction client in async local storage and provides a <code>@Transactional()</code> decorator and an injectable <code>TransactionHost</code>.</p>
<h2 id="testing">Testing</h2>
<p>When you unit test a provider that depends on <code>PrismaService</code>, you usually want to avoid a database connection. Because <code>PrismaService</code> is a regular class provider, you can replace it with a mock using the class itself as the injection token and any of the standard <a href="#/fundamentals/custom-providers">custom provider</a> techniques, such as <code>useValue</code>:</p>
<pre data-lang="typescript"><code>import { Test } from '@nestjs/testing';
import { vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from './users.service.js';

describe('UsersService', () =&gt; {
  let usersService: UsersService;
  const prismaMock = {
    user: {
      findUnique: vi.fn(),
    },
  };

  beforeEach(async () =&gt; {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    usersService = moduleRef.get(UsersService);
  });

  it('returns a user by id', async () =&gt; {
    const user = { id: 1, email: 'alice@prisma.io', name: 'Alice' };
    prismaMock.user.findUnique.mockResolvedValue(user);

    expect(await usersService.user({ id: 1 })).toEqual(user);
    expect(prismaMock.user.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });
});</code></pre>
<p>The mock replaces <code>PrismaService</code> entirely, so its <code>onModuleInit()</code> hook doesn't run and the test never opens a database connection. When you test a module that imports <code>PrismaModule</code>, replace the provider with <code>overrideProvider(PrismaService)</code> instead. See <a href="#/fundamentals/testing">Testing</a> for more testing utilities.</p>
<h2 id="observability">Observability</h2>
<p><a href="https://www.observe.nestjs.com/?ref=docs-prisma" title="NestJS Observe">NestJS Observe</a>, our official observability platform, records Prisma queries through the driver adapter they run on. On PostgreSQL (<code>@prisma/adapter-pg</code>) and SQL Server (<code>@prisma/adapter-mssql</code>), every statement is a span under the provider method that ran it, with its values removed, so a slow request shows which query it was waiting on and an N+1 loop shows up as one statement repeated. The MySQL and MariaDB adapter (<code>@prisma/adapter-mariadb</code>) and the SQLite adapter run on drivers that aren't instrumented yet. See <a href="#/observability/sdk#database-queries-and-outbound-http">Database queries and outbound HTTP</a>.</p>
<figure><img alt="A query opened in the waterfall" loading="lazy" src="https://www.observe.nestjs.com/docs/telemetry/sql.webp"/></figure>
<h2 id="example">Example</h2>
<p>Ready-to-run example projects for <a href="https://github.com/prisma/prisma-examples/tree/b53fad046a6d55f0090ddce9fd17ec3f9b95cab3/orm/nest">REST</a> and <a href="https://github.com/prisma/prisma-examples/tree/b53fad046a6d55f0090ddce9fd17ec3f9b95cab3/orm/nest-graphql">GraphQL</a> are available in the <a href="https://github.com/prisma/prisma-examples/"><code>prisma-examples</code></a> repository. For more resources, see <a href="https://www.prisma.io/nestjs">NestJS &amp; Prisma</a> on the Prisma website.</p>
`
})
