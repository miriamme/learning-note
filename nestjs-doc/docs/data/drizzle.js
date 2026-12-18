registerDocument("/data/drizzle", {
  ko: `<p>TypeORM에 대안으로, <code>@nestjs/drizzle</code> 패키지로 <a href="https://orm.drizzle.team/">Drizzle ORM</a>을 사용할 수 있습니다. Drizzle은 경량, TypeScript-first ORM입니다. SQL-like 쿼리 빌더와 일반 함수와 같은 쿼리를 작성하고 테이블을 선언합니다 (또는 배열된 읽기에 대한 관계 쿼리 API), 그리고 드리 즐거움은 스키마에서 모든 결과 유형. 일반 클래스, 데코레이터, 또는 코드 생성 단계가 없습니다.</p>
<p>시작하려면 필수 종속을 설치하십시오. 이 장은 <code>node-postgres</code> 드라이버와 <a href="https://www.postgresql.org/">PostgreSQL</a>을 사용하지만, Drizzle은 MySQL, SQLite 및 Microsoft SQL Server를 포함한 많은 다른 데이터베이스를 지원하며 네온, Turso 및 Cloudflare D1과 같은 서버가없는 데이터베이스를 지원합니다. 이 장의 단계는 모든 데이터베이스 Drizzle 지원과 동일합니다. 데이터베이스에 대한 드라이버를 설치하고 <code>drizzle()</code>를 <code>drizzle-orm/node-postgres</code> 대신 매칭 엔트리 포인트 (예 : <code>drizzle-orm/mysql2</code> 또는 <code>drizzle-orm/libsql</code>)에서 가져 오기. <a href="https://orm.drizzle.team/docs/connect-overview">↗ entry point</a></p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/drizzle drizzle-orm@rc pg
$ npm install --save-dev drizzle-kit@rc @types/pg</code></pre>
<blockquote>
<p><strong>Hint</strong> 이 장은 Drizzle ORM v1을 사용하고 있으며, 현재 <code>rc</code> 태그에 게재되었습니다. Drizzle 문서는 이 버전에 대한 작성되었습니다. <code>@nestjs/drizzle</code>는 또한 Drizzle v0.35 이상 지원합니다. v0.x와는 관계와 관계 쿼리는이 장에서 다르게 작동 (v1)에 업그레이드를 참조하십시오. <a href="https://orm.drizzle.team/docs/upgrade-v1">↗ Upgrading to v1</a></p>
</blockquote>
<h2 id="schema">Schema</h2>
<p>Drizzle을 사용하면 TypeScript의 데이터베이스 스키마를 작성합니다. <code>pgTable()</code>과 같은 기능을 가진 각 테이블을 선언하고 스키마 파일에서 내보내십시오. <code>users</code> 테이블을 정의합시다.</p>
<pre data-lang='typescript title="db/schema.ts"'><code>import { boolean, integer, pgTable, text } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  isActive: boolean('is_active').notNull().default(true),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;</code></pre>
<p><code>$inferSelect</code> 및 <code>$inferInsert</code>  헬퍼는 테이블 정의에서 행 유형을 파생하므로 스키마와 동기화 할 수 있는 별도의 모델 클래스가 없습니다. 사용 가능한 열 유형의 경우, 드리즐 문서에 Schema 선언을 참조하십시오. <a href="https://orm.drizzle.team/docs/sql-schema-declaration">↗ Schema declaration</a></p>
<h2 id="registering-the-database">데이터베이스 등록 설명.</h2>
<p>의존이 설치되면 스키마가 정의되어 <code>DrizzleModule</code>을 루트 <code>AppModule</code>로 가져갑니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';

@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: process.env.DATABASE_URL!,
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>drizzle</code> 옵션은 드라이버의 <code>drizzle()</code> 기능을 가지고 있습니다. <code>DrizzleModule</code>는 <code>connection</code>과 다른 Drizzle 옵션으로 각 애플리케이션 인스턴스를 한 번 호출합니다. 각 애플리케이션을 포함하여 각 e2e 테스트 생성, 따라서 그 애플리케이션이 종료 될 때 닫히는 자체 <code>connection</code> 풀을 얻을. 함수를 통과하기 때문에, 모든 드라이버 Drizzle은 동일한 방식으로 작동하며 TypeScript는 <code>connection</code>를 확인하고 그 드라이버의 <code>drizzle()</code> 서명에 대한 다른 옵션이 표시됩니다.</p>
<p><code>forRoot()</code> 방법은 다음과 같은 옵션을 지원합니다.</p>
<table>
<tr>
<td><code>drizzle</code></td>
<td>당신의 운전사, 예를들면의 <code>drizzle()</code> 기능, <code>drizzle-orm/node-postgres</code>에 의해 내보내기되는 1</td>
</tr>
<tr>
<td><code>connection</code></td>
<td>연결 문자열, 또는 드라이버의 연결 옵션 (예 : <code>pg</code> 풀 구성)</td>
</tr>
<tr>
<td><code>db</code></td>
<td><code>drizzle</code>과 <code>connection</code> 대신 사용한 데이터베이스 인스턴스(아래 참조)</td>
</tr>
<tr>
<td><code>autoCloseConnection</code></td>
<td><code>true</code>이면 데이터베이스의 클라이언트(<code>db.$client</code>)가 애플리케이션이 종료될 때 닫힙니다. (기본값: <code>true</code>)</td>
</tr>
</table>
<p><code>relations</code>, <code>logger</code>, <code>casing</code> 등 다른 옵션은 <code>drizzle()</code>로 전달됩니다.</p>
<blockquote>
<p>어떤 모듈의 옵션과 마찬가지로 <code>forRoot()</code> 옵션은 <code>AppModule</code> 파일이 가져올 때 평가됩니다. <code>process.env.DATABASE_URL</code>는 <code>--env-file=.env</code> 플래그를 사용하여 Node.js를 시작함으로써 그 시점에서 이미 설정되어야 합니다. <code>ConfigService</code>를 통해 연결 문자열을 읽으려면 <code>forRootAsync()</code>을 사용하여 "Async configuration"섹션에서 설명합니다.</p>
</blockquote>
<blockquote>
<p>클라이언트는 <code>app.close()</code>를 호출할 때 닫힙니다, 또는 프로세스가 종료된 후크가 활성화되면 종료 신호를 수신할 때. 풀 기반 클라이언트 (예 : 노드 포스트, <code>postgres.js</code>, <code>mysql2</code>)는 <code>end()</code>로 닫히고, 다른 사람 (예 : 더 나은 sqlite3, <code>libsql</code>, PGlite)가 닫히는 경우 (). Drizzle의 <a href="https://orm.drizzle.team/docs/read-replicas">withReplicas()</a> 함수로 만든 데이터베이스를 위해, 1 차 및 모든 복제 데이터베이스의 클라이언트는 닫히고 있습니다 (Drinzzle v0.44.6 이상; 이전 버전은 복제를 노출하지 않습니다, 그래서 1 차의 클라이언트는 닫힙니다). 몇몇 이름의 밑에 등록된 클라이언트는 한 번만 닫힙니다. <a href="#/fundamentals/lifecycle-events#application-shutdown">↗ shutdown hooks</a></p>
</blockquote>
<p>모듈이 등록되면 <code>@InjectDrizzle()</code> 데코레이터와 함께 프로젝트에서 데이터베이스를 어디에서나 삽입할 수 있습니다. 예를 들어:</p>
<pre data-lang='typescript title="app.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class AppService {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}
}</code></pre>
<pre data-lang='javascript title="app.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';

@Injectable()
@Dependencies(getDrizzleToken())
export class AppService {
  constructor(db) {
    this.db = db;
  }
}</code></pre>
<p>를 등록하려면 데이터베이스를 작성, 예를 들어, 루트가 드리 즐의 <code>withReplicas()</code> 기능으로 복제하는 것을 읽는 경로는 <code>db</code> 대신에 전달합니다. <code>forRootAsync()</code> 공장에서 생성하면 각 애플리케이션에 대해 한 번 실행됩니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { withReplicas } from 'drizzle-orm/pg-core';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({
        db: withReplicas(drizzle(process.env.DATABASE_URL!), [
          drizzle(process.env.REPLICA_DATABASE_URL!),
        ]),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p>경고 당신은 또한 <code>db</code> 인스턴스를 <code>forRoot()</code>, 예를 들어 통과 할 수 있습니다., 당신의 씨앗 스크립트가 가져 오기를 <code>db</code> 파일에 의해 1 내보내기. 그런 인스턴스는 일단 생성되어, 그 파일이 먼저 가져올 때. <code>AppModule</code>에서 생성된 모든 애플리케이션은 그것을 공유하고, 첫번째 애플리케이션은 각 테스트에 대한 새로운 애플리케이션을 만드는 e2e 테스트 스위트를 깰. 그 경우, <code>autoCloseConnection</code>을 <code>false</code>로 설정하고 클라이언트를 직접 닫습니다.</p>
</blockquote>
<h2 id="queries">Queries</h2>
<p>TypeORM 통합과 달리 Drizzle은 <code>forFeature()</code> 단계가 없습니다. Drizzle Table은 쿼리를 구축하는 곳 어디를 가져올 일반 객체이며 데이터베이스는 전 세계적으로 등록되어 있으므로 모든 프로바이더가 거부 할 수 있습니다. <code>UsersService</code>를 구현하자:</p>
<pre data-lang='typescript title="users.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users, type NewUser, type User } from '../db/schema.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  findAll(): Promise&lt;User[]&gt; {
    return this.db.select().from(users);
  }

  async findOne(id: number): Promise&lt;User | undefined&gt; {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async create(user: NewUser): Promise&lt;User&gt; {
    const [createdUser] = await this.db.insert(users).values(user).returning();
    return createdUser;
  }

  async remove(id: number): Promise&lt;void&gt; {
    await this.db.delete(users).where(eq(users.id, id));
  }
}</code></pre>
<pre data-lang='javascript title="users.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import { users } from '../db/schema.js';

@Injectable()
@Dependencies(getDrizzleToken())
export class UsersService {
  constructor(db) {
    this.db = db;
  }

  findAll() {
    return this.db.select().from(users);
  }

  async findOne(id) {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async create(user) {
    const [createdUser] = await this.db.insert(users).values(user).returning();
    return createdUser;
  }

  async remove(id) {
    await this.db.delete(users).where(eq(users.id, id));
  }
}</code></pre>
<p>Drizzle 쿼리가 기다리고있을 때 실행됩니다 (또는 <code>async</code> 함수에서 반환), 그리고 그 결과 유형은 열에서 선택됩니다. Drizzle 문서는 선택, 삽입, 업데이트, 그리고 세부 사항에 줄 삭제를 포함합니다. <a href="https://orm.drizzle.team/docs/select">↗ selecting</a> <a href="https://orm.drizzle.team/docs/insert">↗ inserting</a> <a href="https://orm.drizzle.team/docs/update">↗ updating</a> <a href="https://orm.drizzle.team/docs/delete">↗ deleting</a></p>
<h2 id="relations">관계 설명.</h2>
<p>관계는 일반 필드에 따라 두 개 이상의 테이블 사이의 관계, 일반적으로 1 차 및 외국 키. Drizzle의 관계 쿼리는 사진과 함께 사용자와 같은 배열 된 데이터를 태워서 손을 쓰고없이 참여합니다. <a href="https://orm.drizzle.team/docs/rqb-v2">↗ relational queries</a></p>
<p><code>userId</code> 열이 <code>users</code> 테이블을 참조하는 <code>photos</code> 테이블을 추가하자 :</p>
<pre data-lang='typescript title="db/schema.ts"'><code>export const photos = pgTable('photos', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  url: text().notNull(),
  userId: integer('user_id')
    .notNull()
    .references(() =&gt; users.id),
});</code></pre>
<p><code>defineRelations()</code> 함수와 함께 한 번에 전체 스키마에 대한 관계를 선언합니다. 예를 들어, 각 사용자는 많은 사진을 가질 수 있으며 각 사진은 하나의 사용자에 속합니다.</p>
<pre data-lang='typescript title="db/relations.ts"'><code>import { defineRelations } from 'drizzle-orm';
import * as schema from './schema.js';

export const relations = defineRelations(schema, (r) =&gt; ({
  users: {
    photos: r.many.photos(),
  },
  photos: {
    user: r.one.users({
      from: r.photos.userId,
      to: r.users.id,
    }),
  },
}));</code></pre>
<p>관계 쿼리에 <code>relations</code>를 사용할 수 있도록 <code>relations</code> 옵션으로 <code>drizzle()</code>에 전달하십시오.</p>
<pre data-lang="typescript"><code>DrizzleModule.forRoot({
  drizzle,
  connection: process.env.DATABASE_URL!,
  relations,
}),</code></pre>
<p>데이터베이스 유형은 이제 관계에 따라 달라집니다. 일단 선언하고 데이터베이스를 주입하는 곳을 재사용하십시오.</p>
<pre data-lang='typescript title="db/database.ts"'><code>import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { relations } from './relations.js';

export type Database = NodePgDatabase&lt;typeof relations&gt;;</code></pre>
<p>그 자리에서 <code>db.query</code> API는 완전히 입력됩니다.</p>
<pre data-lang='typescript title="users.service.ts"'><code>@Injectable()
export class UsersService {
  constructor(
    @InjectDrizzle()
    private readonly db: Database,
  ) {}

  findOneWithPhotos(id: number) {
    return this.db.query.users.findFirst({
      where: { id },
      with: { photos: true },
    });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> 관계는 관계 쿼리를 구동. 외국 키 제약은 테이블 정의에서 <code>references()</code>에서 온다. 더 알아보기 위해, Drizzle 문서에 대한 관계를 참조하십시오. <a href="https://orm.drizzle.team/docs/relations-v2">↗ Relations</a></p>
</blockquote>
<h2 id="drizzle-transactions">Drizzle Transactions</h2>
<p>데이터베이스 거래는 데이터베이스 관리 시스템이 다른 트랜잭션의 전체로 치료하는 작업의 단위입니다. 모든 변경 사항이 적용되거나 그 중 하나가 없습니다. 더 많은 것을 배우기 위해, Wikipedia의 데이터베이스 거래를 참조하십시오. <a href="https://en.wikipedia.org/wiki/Database_transaction">↗ Database transaction</a></p>
<p>Drizzle 거래를 시작하려면 주입 된 데이터베이스의 <code>transaction()</code> 메소드를 호출하십시오. 콜백은 데이터베이스와 동일한 쿼리 API를 노출하는 트랜잭션 객체 (<code>tx</code>)를받습니다. <a href="https://orm.drizzle.team/docs/transactions">↗ Drizzle transaction</a></p>
<pre data-lang="typescript"><code>async deactivate(id: number) {
  await this.db.transaction(async (tx) =&gt; {
    await tx.update(users).set({ isActive: false }).where(eq(users.id, id));
    await tx.delete(photos).where(eq(photos.userId, id));
  });
}</code></pre>
<p>콜백이 <code>tx.rollback()</code>을 던지고 호출하면 트랜잭션이 다시 굴리고 <code>transaction()</code>가 오류로 거부됩니다. 그렇지 않으면 거래가 투입되고 <code>transaction()</code>는 콜백이 반환된 값으로 해결합니다. 거래에 속한 쿼리는 <code>tx</code>를 통해 실행되어야하며, 주입된 데이터베이스를 통해 안됩니다.</p>
<blockquote>
<p><code>tx</code>을 통과하지 않고 하나의 트랜잭션에서 여러 프로바이더에서 코드를 실행하려면 <code>AsyncLocalStorage</code>로 트랜잭션을 propagate합니다. <a href="#/recipes/async-local-storage#nestjs-cls">nestjs-cls</a> 패키지는 이 기능을 수행하는 Drizzle 어댑터와 거래 플러그인을 제공합니다. <a href="https://papooch.github.io/nestjs-cls/plugins/available-plugins/transactional/drizzle-orm-adapter">↗ Drizzle adapter</a></p>
</blockquote>
<h2 id="custom-repositories">사용자 정의 저장소</h2>
<p>Drizzle에는 저장소 레이어가 없습니다. 주입된 데이터베이스와 테이블 정의에서 쿼리를 구축하십시오. 테이블에 대한 쿼리를 한 곳에서 유지하고, 단위 테스트를 사용하기 쉬운 클래스를 만들기 위해, 당신은 정기적으로 프로바이더로 저장소를 작성할 수 있습니다 :</p>
<pre data-lang='typescript title="users.repository.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { Database } from '../db/database.js';
import { users, type User } from '../db/schema.js';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: Database,
  ) {}

  findActive(): Promise&lt;User[]&gt; {
    return this.db.select().from(users).where(eq(users.isActive, true));
  }

  async deactivate(id: number): Promise&lt;void&gt; {
    await this.db.update(users).set({ isActive: false }).where(eq(users.id, id));
  }
}</code></pre>
<p><code>UsersRepository</code>을 <code>providers</code> 배열 <code>UsersModule</code>에 등록하고 데이터베이스 대신 <code>UsersService</code>로 주입합니다. 단위 테스트에서 <code>useValue</code>가 <code>findActive()</code>와 같은 서비스 통화를 구현하는 객체인 사용자 정의 프로바이더로 대체합니다. <a href="#/fundamentals/custom-providers">↗ custom provider</a></p>
<blockquote>
<p>경고 저장소 방법은 주입된 데이터베이스를 쿼리하고, 트랜잭션의 <code>tx</code>이 아닌. 연결 풀을 통해 거래가 <code>db.transaction()</code>와 다른 곳에서 시작되기 때문에 그 중 일부가 아닙니다. 거래에서 실행하려면 <code>tx</code>을 매개 변수로 받아 들여, <code>nestjs-cls</code>를 위와 같이 거래할 수 있습니다.</p>
</blockquote>
<h2 id="migrations">미그레이션</h2>
<p><a href="https://orm.drizzle.team/docs/migrations">Migrations</a> incrementally 데이터베이스 schema를 업데이트하여 애플리케이션의 데이터 모델과 동기화하여 기존 데이터를 보존하면서. 드리즐은 드리즐(Drinzzle)은 프로젝트의 루트 디렉터리에서 <code>drizzle.config.ts</code> 파일에서 설정하는 것을 읽는 전용 CLI, <a href="https://orm.drizzle.team/docs/kit-overview">Drizzle Kit</a>를 제공합니다.</p>
<pre data-lang='typescript title="drizzle.config.ts"'><code>import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>그 파일이 있는 경우 <code>npx drizzle-kit generate</code>은 스키마 변경에서 SQL 마이그레이션 파일을 생성하고 <code>npx drizzle-kit migrate</code>는 데이터베이스에 적용한다.</p>
<p>Drizzle Kit는 Nest 응용 밖에서 실행되므로 마이그레이션은 의존성 주입 또는 다른 Nest-specific 기능을 사용할 수 없습니다. Drizzle Kit는 <code>.env</code> 파일을 디렉터리에서로드하므로 <code>process.env.DATABASE_URL</code>는 <code>drizzle.config.ts</code>없이 <code>ConfigModule</code>에서 사용할 수 있습니다. 이미 환경에서 설정된 변수는 파일에 대한 우선순위가 걸립니다.</p>
<p>애플리케이션이 대신 시작될 때 보류 마이그레이션을 적용하려면 <code>forRootAsync()</code> 공장의 데이터베이스를 만들고 그곳에 적용하십시오. 공장은 <code>async</code> 일 수 있으며 Nest는 데이터베이스를 해결할 때까지 주입 할 수 없습니다.</p>
<pre data-lang="typescript"><code>import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

DrizzleModule.forRootAsync({
  useFactory: async () =&gt; {
    const db = drizzle(process.env.DATABASE_URL!, { relations });
    await migrate(db, { migrationsFolder: './drizzle' });
    return { db };
  },
}),</code></pre>
<blockquote>
<p>경고 몇 가지 인스턴스의 애플리케이션 시작 동시에, 그들 각각은 마이그레이션을 적용하는 것입니다. 그런 배포에서 <code>drizzle-kit migrate</code>을 별도의 단계로 실행합니다.</p>
</blockquote>
<h2 id="multiple-databases">여러 데이터베이스</h2>
<p>일부 프로젝트는 여러 데이터베이스 연결을 요구하고 <code>DrizzleModule</code>은이를 지원합니다. <code>DrizzleModule</code> 가져오기를 가진 각 데이터베이스를 등록합니다. 이 경우, 모든 데이터베이스는 하나가 이름을 가지고 있어야합니다.</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: process.env.DATABASE_URL!,
      relations,
    }),
    DrizzleModule.forRoot({
      name: 'analytics',
      drizzle,
      connection: process.env.ANALYTICS_DATABASE_URL!,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><code>name</code>없이 등록 된 데이터베이스가 <code>default</code>로 지정됩니다. <code>name</code>없이 여러 데이터베이스를 등록하지 마십시오. 또는 동일한 <code>name</code> : 그들은 하나의 주입 토큰을 공유하고, 그들 중 하나가 주입 될 것입니다.</p>
</blockquote>
<p>데이터베이스는 드라이버를 공유 할 필요가 없습니다 : <code>analytics</code>은 <code>drizzle-orm/better-sqlite3</code>에서 <code>drizzle()</code> 기능과 함께 열 수있는 SQLite 파일이있을 수 있습니다. 기본 하나 이외의 데이터베이스를 주입하려면 <code>@InjectDrizzle()</code> 데코레이터에 이름을 전달하십시오.</p>
<pre data-lang="typescript"><code>@Injectable()
export class ReportsService {
  constructor(
    @InjectDrizzle('analytics')
    private readonly analyticsDb: NodePgDatabase,
  ) {}
}</code></pre>
<p><code>getDrizzleToken()</code> 함수를 가진 공장 프로바이더로 어떤 데이타베이스를 주입할 수 있습니다, 주어진 이름과 데이터베이스의 주입 토큰을 돌려보내는:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: ReportsService,
      useFactory: (analyticsDb: NodePgDatabase) =&gt; {
        return new ReportsService(analyticsDb);
      },
      inject: [getDrizzleToken('analytics')],
    },
  ],
})
export class ReportsModule {}</code></pre>
<h2 id="testing">테스트</h2>
<p>애플리케이션을 테스트 할 때, 당신은 일반적으로 데이터베이스에 연결 방지하고, 테스트 스위트를 독립적으로 유지하고 빠른. 그러나, 클래스는 <code>@InjectDrizzle()</code>과 함께 주입 된 데이터베이스에 의존합니다. 이 문제를 해결하려면 사용자 정의 프로바이더를 사용하여, 모조로 데이터베이스를 대체하십시오. <code>getDrizzleToken()</code> 함수는 기본 데이터베이스의 주입 토큰을 반환합니다 (또는 당신이 패스하는 데이터베이스의): <a href="#/fundamentals/custom-providers">↗ custom provider</a></p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    UsersService,
    {
      provide: getDrizzleToken(),
      useValue: mockDb,
    },
  ],
})
export class UsersModule {}</code></pre>
<p>Nest는 이제 <code>@InjectDrizzle()</code> 데코레이터를 사용하여 클래스 요청 데이터베이스를 <code>mockDb</code> 객체를 주입합니다. Drizzle의 쿼리 빌더는 chainable (예 : <code>select().from().where()</code>)이므로, 모조는 코드 통화에 모든 방법을 구현해야 합니다. 간단한 쿼리를 넘어 무엇이든, 맞춤 저장소로 쿼리를 이동하고, 또는 실제 데이터베이스에 대한 이러한 테스트를 실행. <a href="#/data/drizzle#custom-repositories">↗ custom repositories</a></p>
<h2 id="async-configuration">비동기 설정</h2>
<p><code>DrizzleModule</code> 옵션이 비동기적으로 대신 <code>forRootAsync()</code> 방법을 사용합니다. 옵션을 제공하는 여러 가지 방법을 지원합니다.</p>
<p>1개의 접근은 공장 기능입니다. 공장은 다른 비동기 프로바이더 같이 행동합니다: 그것은 <code>async</code>일 수 있고, <code>inject</code>를 통해서 <code>inject</code> 의존도 할 수 있습니다. <code>forRoot()</code> (<code>name</code> 제외), <code>drizzle</code> 및 <code>connection</code> 또는 <code>db</code> 인스턴스와 같은 옵션을 반환합니다. <a href="#/fundamentals/async-providers">↗ asynchronous provider</a></p>
<pre data-lang="typescript"><code>DrizzleModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    drizzle,
    connection: configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
    relations,
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는 <code>useClass</code> 문법을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>DrizzleModule.forRootAsync({
  imports: [ConfigModule],
  useClass: DrizzleConfigService,
});</code></pre>
<p>이 건설으로 <code>DrizzleModule</code> <code>DrizzleConfigService</code>는 <code>imports</code> 모듈에서 의존성을 재해하고 <code>createDrizzleOptions()</code> 방법을 사용하여 옵션을 얻을 수 있습니다. <code>DrizzleConfigService</code> 따라서 <code>DrizzleOptionsFactory</code> 인터페이스를 구현해야 합니다:</p>
<pre data-lang="typescript"><code>@Injectable()
class DrizzleConfigService implements DrizzleOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createDrizzleOptions(): DrizzleModuleFactoryOptions {
    return {
      drizzle,
      connection: this.configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
      relations,
    };
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>createDrizzleOptions()</code>은 등록 된 데이터베이스의 이름을받습니다 (기본값에 대한 <code>undefined</code>), 그래서 단일 클래스는 여러 데이터베이스를 구성 할 수 있습니다.</p>
</blockquote>
<p><code>DrizzleModule</code> 내부 <code>DrizzleConfigService</code> 대신 다른 모듈에서 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>DrizzleModule.forRootAsync({
  imports: [DatabaseConfigModule],
  useExisting: DrizzleConfigService,
});</code></pre>
<p><code>useClass</code>과 같은 작동, 하나의 중요한 차이: <code>DrizzleModule</code>는 새로운 것을 만들기 대신 가져오기 모듈 (허, <code>DatabaseConfigModule</code>)에 의해 내보내기 <code>DrizzleConfigService</code> 인스턴스를 재사용.</p>
`,
  en: `<p>As an alternative to TypeORM, you can use <a href="https://orm.drizzle.team/">Drizzle ORM</a> with the <code>@nestjs/drizzle</code> package. Drizzle is a lightweight, TypeScript-first ORM. You declare tables with plain functions and write queries with a SQL-like query builder (or the relational query API for nested reads), and Drizzle infers every result type from the schema. There are no entity classes, decorators, or code generation steps.</p>
<p>To get started, install the required dependencies. This chapter uses <a href="https://www.postgresql.org/">PostgreSQL</a> with the <code>node-postgres</code> driver, but Drizzle supports many other databases, including MySQL, SQLite, and Microsoft SQL Server, as well as serverless databases such as Neon, Turso, and Cloudflare D1. The steps in this chapter are the same for every database Drizzle supports: install the driver for your database, and import <code>drizzle()</code> from the matching <a href="https://orm.drizzle.team/docs/connect-overview">entry point</a> (e.g., <code>drizzle-orm/mysql2</code> or <code>drizzle-orm/libsql</code>) instead of <code>drizzle-orm/node-postgres</code>.</p>
<pre data-lang="bash"><code>$ npm install --save @nestjs/drizzle drizzle-orm@rc pg
$ npm install --save-dev drizzle-kit@rc @types/pg</code></pre>
<blockquote>
<p><strong>Hint</strong> This chapter uses Drizzle ORM v1, currently published under the <code>rc</code> tag. The Drizzle documentation is written for this version. <code>@nestjs/drizzle</code> also supports Drizzle v0.35 and later. With v0.x, only relations and relational queries work differently from this chapter (see <a href="https://orm.drizzle.team/docs/upgrade-v1">Upgrading to v1</a>).</p>
</blockquote>
<h2 id="schema">Schema</h2>
<p>With Drizzle, you write the database schema in TypeScript. You declare each table with a function such as <code>pgTable()</code> and export it from a schema file. Let's define the <code>users</code> table:</p>
<pre data-lang='typescript title="db/schema.ts"'><code>import { boolean, integer, pgTable, text } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  isActive: boolean('is_active').notNull().default(true),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;</code></pre>
<p>The <code>$inferSelect</code> and <code>$inferInsert</code> helpers derive the row types from the table definition, so there's no separate model class to keep in sync with the schema. For the available column types, see <a href="https://orm.drizzle.team/docs/sql-schema-declaration">Schema declaration</a> in the Drizzle documentation.</p>
<h2 id="registering-the-database">Registering the database</h2>
<p>Once the dependencies are installed and the schema is defined, import the <code>DrizzleModule</code> into the root <code>AppModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';

@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: process.env.DATABASE_URL!,
    }),
  ],
})
export class AppModule {}</code></pre>
<p>The <code>drizzle</code> option takes the <code>drizzle()</code> function of your driver. <code>DrizzleModule</code> calls it with the <code>connection</code> and the other Drizzle options once for each application instance. Every application, including each one your e2e tests create, therefore gets its own connection pool, which is closed when that application shuts down. Because you pass the function, every driver Drizzle supports works the same way, and TypeScript checks <code>connection</code> and the other options against that driver's <code>drizzle()</code> signature.</p>
<p>The <code>forRoot()</code> method supports the following options:</p>
<table>
<tr>
<td><code>drizzle</code></td>
<td>The <code>drizzle()</code> function of your driver, e.g., the one exported by <code>drizzle-orm/node-postgres</code></td>
</tr>
<tr>
<td><code>connection</code></td>
<td>A connection string, or the driver's connection options (e.g., a <code>pg</code> pool configuration)</td>
</tr>
<tr>
<td><code>db</code></td>
<td>A database instance that you created, used instead of <code>drizzle</code> and <code>connection</code> (see below)</td>
</tr>
<tr>
<td><code>autoCloseConnection</code></td>
<td>If <code>true</code>, the database's client (<code>db.$client</code>) is closed when the application shuts down (default: <code>true</code>)</td>
</tr>
</table>
<p>Other options, such as <code>relations</code>, <code>logger</code>, or <code>casing</code>, are passed to <code>drizzle()</code> as well.</p>
<blockquote>
<p><strong>Hint</strong> Like the options of any module, the <code>forRoot()</code> options are evaluated when the <code>AppModule</code> file is imported, so <code>process.env.DATABASE_URL</code> must already be set at that point (e.g., by starting Node.js with the <code>--env-file=.env</code> flag). To read the connection string through <code>ConfigService</code> instead, use <code>forRootAsync()</code>, described in the "Async configuration" section below.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> The client is closed when you call <code>app.close()</code>, or when the process receives a termination signal if <a href="#/fundamentals/lifecycle-events#application-shutdown">shutdown hooks</a> are enabled. Pool-based clients (e.g., <code>node-postgres</code>, <code>postgres.js</code>, <code>mysql2</code>) are closed with <code>end()</code>, and others (e.g., <code>better-sqlite3</code>, <code>libsql</code>, PGlite) with <code>close()</code>. For a database created with Drizzle's <a href="https://orm.drizzle.team/docs/read-replicas"><code>withReplicas()</code></a> function, the clients of the primary and all replica databases are closed (with Drizzle v0.44.6 and later; earlier versions don't expose the replicas, so only the primary's client is closed). A client registered under several names is closed only once.</p>
</blockquote>
<p>Once the module is registered, you can inject the database anywhere in the project (without importing any modules) with the <code>@InjectDrizzle()</code> decorator. For example:</p>
<pre data-lang='typescript title="app.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class AppService {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}
}</code></pre>
<pre data-lang='javascript title="app.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';

@Injectable()
@Dependencies(getDrizzleToken())
export class AppService {
  constructor(db) {
    this.db = db;
  }
}</code></pre>
<p>To register a database that you create yourself, e.g., one that routes reads to replicas with Drizzle's <code>withReplicas()</code> function, pass it as <code>db</code> instead. Create it in a <code>forRootAsync()</code> factory, which runs once for each application:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { withReplicas } from 'drizzle-orm/pg-core';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({
        db: withReplicas(drizzle(process.env.DATABASE_URL!), [
          drizzle(process.env.REPLICA_DATABASE_URL!),
        ]),
      }),
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Warning</strong> You can also pass a <code>db</code> instance to <code>forRoot()</code>, e.g., one exported by a <code>db</code> file that your seed scripts import too. Such an instance is created once, when its file is first imported. Every application created from <code>AppModule</code> shares it, and the first application to shut down closes it, which breaks e2e test suites that create a new application for each test. In that case, set <code>autoCloseConnection</code> to <code>false</code> and close the client yourself.</p>
</blockquote>
<h2 id="queries">Queries</h2>
<p>Unlike the TypeORM integration, Drizzle has no <code>forFeature()</code> step. Drizzle tables are plain objects that you import wherever you build queries, and the database is registered globally, so any provider can inject it. Let's implement the <code>UsersService</code>:</p>
<pre data-lang='typescript title="users.service.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { users, type NewUser, type User } from '../db/schema.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  findAll(): Promise&lt;User[]&gt; {
    return this.db.select().from(users);
  }

  async findOne(id: number): Promise&lt;User | undefined&gt; {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async create(user: NewUser): Promise&lt;User&gt; {
    const [createdUser] = await this.db.insert(users).values(user).returning();
    return createdUser;
  }

  async remove(id: number): Promise&lt;void&gt; {
    await this.db.delete(users).where(eq(users.id, id));
  }
}</code></pre>
<pre data-lang='javascript title="users.service.js"'><code>import { Injectable, Dependencies } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import { users } from '../db/schema.js';

@Injectable()
@Dependencies(getDrizzleToken())
export class UsersService {
  constructor(db) {
    this.db = db;
  }

  findAll() {
    return this.db.select().from(users);
  }

  async findOne(id) {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async create(user) {
    const [createdUser] = await this.db.insert(users).values(user).returning();
    return createdUser;
  }

  async remove(id) {
    await this.db.delete(users).where(eq(users.id, id));
  }
}</code></pre>
<p>A Drizzle query runs when it's awaited (or returned from an <code>async</code> function), and its result type is inferred from the columns it selects. The Drizzle documentation covers <a href="https://orm.drizzle.team/docs/select">selecting</a>, <a href="https://orm.drizzle.team/docs/insert">inserting</a>, <a href="https://orm.drizzle.team/docs/update">updating</a>, and <a href="https://orm.drizzle.team/docs/delete">deleting</a> rows in detail.</p>
<h2 id="relations">Relations</h2>
<p>Relations are associations between two or more tables, based on common fields, usually primary and foreign keys. Drizzle's <a href="https://orm.drizzle.team/docs/rqb-v2">relational queries</a> use them to fetch nested data, such as users together with their photos, without writing joins by hand.</p>
<p>Let's add a <code>photos</code> table whose <code>userId</code> column references the <code>users</code> table:</p>
<pre data-lang='typescript title="db/schema.ts"'><code>export const photos = pgTable('photos', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  url: text().notNull(),
  userId: integer('user_id')
    .notNull()
    .references(() =&gt; users.id),
});</code></pre>
<p>You declare the relations for the whole schema at once, with the <code>defineRelations()</code> function. For example, each user can have many photos, and each photo belongs to one user:</p>
<pre data-lang='typescript title="db/relations.ts"'><code>import { defineRelations } from 'drizzle-orm';
import * as schema from './schema.js';

export const relations = defineRelations(schema, (r) =&gt; ({
  users: {
    photos: r.many.photos(),
  },
  photos: {
    user: r.one.users({
      from: r.photos.userId,
      to: r.users.id,
    }),
  },
}));</code></pre>
<p>To make the relations available to relational queries, pass them to <code>drizzle()</code> with the <code>relations</code> option:</p>
<pre data-lang="typescript"><code>DrizzleModule.forRoot({
  drizzle,
  connection: process.env.DATABASE_URL!,
  relations,
}),</code></pre>
<p>The database type now depends on the relations, so declare it once and reuse it wherever you inject the database:</p>
<pre data-lang='typescript title="db/database.ts"'><code>import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { relations } from './relations.js';

export type Database = NodePgDatabase&lt;typeof relations&gt;;</code></pre>
<p>With that in place, the <code>db.query</code> API is fully typed:</p>
<pre data-lang='typescript title="users.service.ts"'><code>@Injectable()
export class UsersService {
  constructor(
    @InjectDrizzle()
    private readonly db: Database,
  ) {}

  findOneWithPhotos(id: number) {
    return this.db.query.users.findFirst({
      where: { id },
      with: { photos: true },
    });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Relations only drive relational queries. Foreign key constraints come from <code>references()</code> in the table definition. To learn more, see <a href="https://orm.drizzle.team/docs/relations-v2">Relations</a> in the Drizzle documentation.</p>
</blockquote>
<h2 id="drizzle-transactions">Drizzle Transactions</h2>
<p>A database transaction is a unit of work that the database management system treats as a whole, independently of other transactions: either all of its changes are applied, or none of them are. To learn more, see <a href="https://en.wikipedia.org/wiki/Database_transaction">Database transaction</a> on Wikipedia.</p>
<p>To start a <a href="https://orm.drizzle.team/docs/transactions">Drizzle transaction</a>, call the <code>transaction()</code> method of the injected database. The callback receives a transaction object (<code>tx</code>) that exposes the same query API as the database:</p>
<pre data-lang="typescript"><code>async deactivate(id: number) {
  await this.db.transaction(async (tx) =&gt; {
    await tx.update(users).set({ isActive: false }).where(eq(users.id, id));
    await tx.delete(photos).where(eq(photos.userId, id));
  });
}</code></pre>
<p>If the callback throws or calls <code>tx.rollback()</code>, the transaction is rolled back and <code>transaction()</code> rejects with the error. Otherwise, the transaction is committed, and <code>transaction()</code> resolves with the value the callback returned. Queries that belong to the transaction must run through <code>tx</code>, not through the injected database.</p>
<blockquote>
<p><strong>Hint</strong> To run code from several providers in one transaction without passing <code>tx</code> around, propagate the transaction with <code>AsyncLocalStorage</code>. The <a href="#/recipes/async-local-storage#nestjs-cls"><code>nestjs-cls</code></a> package provides a transactional plugin with a <a href="https://papooch.github.io/nestjs-cls/plugins/available-plugins/transactional/drizzle-orm-adapter">Drizzle adapter</a> that does this.</p>
</blockquote>
<h2 id="custom-repositories">Custom repositories</h2>
<p>Drizzle has no repository layer: you build queries from the injected database and the table definitions. To keep the queries for a table in one place, and to make the classes that use them easy to unit test, you can write a repository yourself as a regular provider:</p>
<pre data-lang='typescript title="users.repository.ts"'><code>import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import type { Database } from '../db/database.js';
import { users, type User } from '../db/schema.js';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: Database,
  ) {}

  findActive(): Promise&lt;User[]&gt; {
    return this.db.select().from(users).where(eq(users.isActive, true));
  }

  async deactivate(id: number): Promise&lt;void&gt; {
    await this.db.update(users).set({ isActive: false }).where(eq(users.id, id));
  }
}</code></pre>
<p>Register <code>UsersRepository</code> in the <code>providers</code> array of <code>UsersModule</code>, and inject it into <code>UsersService</code> instead of the database. In unit tests, replace it with a <a href="#/fundamentals/custom-providers">custom provider</a> whose <code>useValue</code> is an object implementing the methods your service calls, such as <code>findActive()</code>.</p>
<blockquote>
<p><strong>Warning</strong> Repository methods query the injected database, not a transaction's <code>tx</code>. With a connection pool, they run on a different connection than a transaction started elsewhere with <code>db.transaction()</code>, so they aren't part of it. To run them in a transaction, accept <code>tx</code> as a parameter, or propagate the transaction with <code>nestjs-cls</code> as described above.</p>
</blockquote>
<h2 id="migrations">Migrations</h2>
<p><a href="https://orm.drizzle.team/docs/migrations">Migrations</a> incrementally update the database schema to keep it in sync with the application's data model, while preserving the existing data. To generate and run migrations, Drizzle provides a dedicated CLI, <a href="https://orm.drizzle.team/docs/kit-overview">Drizzle Kit</a>, which reads its settings from a <code>drizzle.config.ts</code> file in the root directory of your project:</p>
<pre data-lang='typescript title="drizzle.config.ts"'><code>import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});</code></pre>
<p>With that file in place, <code>npx drizzle-kit generate</code> creates SQL migration files from your schema changes, and <code>npx drizzle-kit migrate</code> applies them to the database.</p>
<p>Drizzle Kit runs outside your Nest application, so migrations can't use dependency injection or other Nest-specific features. Drizzle Kit loads the <code>.env</code> file from the directory you run it in, so <code>process.env.DATABASE_URL</code> is available in <code>drizzle.config.ts</code> without <code>ConfigModule</code>. Variables already set in the environment take precedence over the file.</p>
<p>To apply pending migrations when the application starts instead, create the database in a <code>forRootAsync()</code> factory and apply them there. The factory can be <code>async</code>, and Nest doesn't create the providers that inject the database until it resolves:</p>
<pre data-lang="typescript"><code>import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

DrizzleModule.forRootAsync({
  useFactory: async () =&gt; {
    const db = drizzle(process.env.DATABASE_URL!, { relations });
    await migrate(db, { migrationsFolder: './drizzle' });
    return { db };
  },
}),</code></pre>
<blockquote>
<p><strong>Warning</strong> When several instances of your application start at the same time, each of them tries to apply the migrations. In such deployments, run <code>drizzle-kit migrate</code> as a separate step of your release process instead.</p>
</blockquote>
<h2 id="multiple-databases">Multiple databases</h2>
<p>Some projects require multiple database connections, and the <code>DrizzleModule</code> supports this as well. Register each database with its own <code>DrizzleModule</code> import. In this case, every database except one must have a name:</p>
<pre data-lang="typescript"><code>@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: process.env.DATABASE_URL!,
      relations,
    }),
    DrizzleModule.forRoot({
      name: 'analytics',
      drizzle,
      connection: process.env.ANALYTICS_DATABASE_URL!,
    }),
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Notice</strong> A database registered without a <code>name</code> is named <code>default</code>. Don't register multiple databases without a name, or with the same name: they would share one injection token, and only one of them would be injected.</p>
</blockquote>
<p>The databases don't have to share a driver: <code>analytics</code> could just as well be a SQLite file opened with the <code>drizzle()</code> function from <code>drizzle-orm/better-sqlite3</code>. To inject a database other than the default one, pass its name to the <code>@InjectDrizzle()</code> decorator:</p>
<pre data-lang="typescript"><code>@Injectable()
export class ReportsService {
  constructor(
    @InjectDrizzle('analytics')
    private readonly analyticsDb: NodePgDatabase,
  ) {}
}</code></pre>
<p>You can also inject any database into a factory provider with the <code>getDrizzleToken()</code> function, which returns the injection token of the database with the given name:</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    {
      provide: ReportsService,
      useFactory: (analyticsDb: NodePgDatabase) =&gt; {
        return new ReportsService(analyticsDb);
      },
      inject: [getDrizzleToken('analytics')],
    },
  ],
})
export class ReportsModule {}</code></pre>
<h2 id="testing">Testing</h2>
<p>When unit testing an application, you usually want to avoid connecting to a database, to keep test suites independent and fast. However, your classes depend on the database injected with <code>@InjectDrizzle()</code>. To solve this, replace the database with a mock, using a <a href="#/fundamentals/custom-providers">custom provider</a>. The <code>getDrizzleToken()</code> function returns the injection token of the default database (or of the database whose name you pass):</p>
<pre data-lang="typescript"><code>@Module({
  providers: [
    UsersService,
    {
      provide: getDrizzleToken(),
      useValue: mockDb,
    },
  ],
})
export class UsersModule {}</code></pre>
<p>Nest now injects the <code>mockDb</code> object wherever a class requests the database with the <code>@InjectDrizzle()</code> decorator. Drizzle's query builder is chainable (e.g., <code>select().from().where()</code>), so a mock has to implement every method in the chain your code calls. For anything beyond simple queries, either move the queries into <a href="#/data/drizzle#custom-repositories">custom repositories</a> and mock those, or run these tests against a real database.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>To pass the <code>DrizzleModule</code> options asynchronously instead of statically, use the <code>forRootAsync()</code> method. It supports several ways to provide the options.</p>
<p>One approach is a factory function. The factory behaves like any other <a href="#/fundamentals/async-providers">asynchronous provider</a>: it can be <code>async</code>, and it can inject dependencies through <code>inject</code>. It returns the same options as <code>forRoot()</code> (except <code>name</code>), either <code>drizzle</code> and <code>connection</code> or a <code>db</code> instance:</p>
<pre data-lang="typescript"><code>DrizzleModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) =&gt; ({
    drizzle,
    connection: configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
    relations,
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can use the <code>useClass</code> syntax:</p>
<pre data-lang="typescript"><code>DrizzleModule.forRootAsync({
  imports: [ConfigModule],
  useClass: DrizzleConfigService,
});</code></pre>
<p>With this construction, <code>DrizzleModule</code> instantiates <code>DrizzleConfigService</code>, resolving its dependencies from the modules in <code>imports</code>, and calls its <code>createDrizzleOptions()</code> method to get the options. <code>DrizzleConfigService</code> must therefore implement the <code>DrizzleOptionsFactory</code> interface:</p>
<pre data-lang="typescript"><code>@Injectable()
class DrizzleConfigService implements DrizzleOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createDrizzleOptions(): DrizzleModuleFactoryOptions {
    return {
      drizzle,
      connection: this.configService.getOrThrow&lt;string&gt;('DATABASE_URL'),
      relations,
    };
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>createDrizzleOptions()</code> receives the name of the database being registered (<code>undefined</code> for the default one), so a single class can configure several databases.</p>
</blockquote>
<p>To reuse a provider from another module instead of instantiating <code>DrizzleConfigService</code> inside <code>DrizzleModule</code>, use the <code>useExisting</code> syntax:</p>
<pre data-lang="typescript"><code>DrizzleModule.forRootAsync({
  imports: [DatabaseConfigModule],
  useExisting: DrizzleConfigService,
});</code></pre>
<p>This works like <code>useClass</code>, with one critical difference: <code>DrizzleModule</code> reuses the <code>DrizzleConfigService</code> instance exported by an imported module (here, <code>DatabaseConfigModule</code>) instead of creating a new one.</p>
`
})
