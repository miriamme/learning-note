registerDocument("/reliability/outbox", {
  ko: `<p><code>@nestjs/outbox</code> 이벤트 및 메시지가 안정적으로 게시됩니다. 각 하나는 데이터를 동일한 데이터베이스 트랜잭션에서 저장되며, retries로 릴레이됩니다.</p>
<p>고객이 고양이 식품 및 공급을위한 온라인 상점에서 주문을 할 때 주문 API는 주문 저장하고 <code>OrderPlaced</code> 이벤트로 발표합니다. 3 가지는 그 이벤트에 반응합니다. 확인 이메일이 나옵니다. 주식은 예약되고 별도의 분석 서비스 레코드 판매입니다.</p>
<p>주문 및 게시를 저장하는 것은 두 가지 다른 시스템에 쓰기, 그리고 모두 거래의 경간:</p>
<ul>
<li><strong>저장, 그 후 게시.</strong> 프로세스 충돌 또는 브로커가 두 사이에 내려지면, 주문은 존재하지만 <code>OrderPlaced</code>은 손실됩니다. 고객은 이메일이 아니며, 주식은 예약되지 않으며, 분석은 제외됩니다.</li>
<li>게시, 그 후 저장. 삽입이 실패하면 고객은 존재하지 않는 주문에 대해 감사한다.</li>
<li>오류에 게시를 재시동합니다. 성공적인 전송 후 타임 아웃은 실패처럼 보입니다. 재시동은 다시 보내며 고객은 두 개의 이메일을 얻습니다.</li>
</ul>
<p>이것은 이중 글쓰기 문제입니다. <code>ClientProxy.emit()</code>, <code>EventEmitter2</code> 및 CQRS <code>EventBus</code>는 메모리에서 모든 출판물이므로 모두 가지고 있습니다.</p>
<p>거래 아웃 박스는 이벤트를 행으로 바꾸어줍니다. <code>Outbox.add()</code>은 순서대로 동일한 데이터베이스 트랜잭션에서 아웃 박스 테이블에 메시지를 삽입하므로 둘 다 커밋하거나하지 않습니다. 릴레이는 그런 다음 링크를 게시합니다. 그것은 백 오프 실패와 죽은 letter 테이블에 성공하지 않는 메시지를 이동. 소비자는 두 번 메시지를 볼 수 있다고 말하며, 각 소비자는 메시지가 처리되고 반복을 건너 뛰는 메시지의 <strong>inbox</strong>를 유지합니다.</p>
<p>이 튜토리얼에서는 저장소의 주문 API에 outbox를 추가할 수 있습니다. PostgreSQL에서 Drizzle을 가진:</p>
<ul>
<li><code>POST /orders</code>은 주문과 그 메시지가 하나의 거래에서 저장합니다.</li>
<li>2개의 in-process Handlers는 확인 이메일 및 예비 품목을 보냅니다.</li>
<li>별도의 분석 microservice, 자신의 데이터베이스와 함께, TCP에 대한 주문 이벤트를 수신, 각 주문에 대한 순서.</li>
<li>실패는 재조합되고, 작은 관리자 API 목록, 재조합 및 도둑질 죽은 편지.</li>
<li>API의 여러 인스턴스는 안전하게 작업을 공유합니다.</li>
</ul>
<h2 id="prerequisites">사전 준비</h2>
<ul>
<li>PostgreSQL, <code>pg</code> 드라이버에 <a href="https://orm.drizzle.team">Drizzle ORM</a>과 함께 <a href="#/data/drizzle">@nestjs/drizzle</a>를 통해 등록. 아웃박스의 메시지가 행에 투입되므로, 데이터베이스에서 라이브를 하고, 데이터베이스 서버에서 애플리케이션의 인스턴스를 능가합니다. TypeORM, Prisma 또는 MySQL을 사용하나요? 애플리케이션이 무엇을 위해 자습서를 따르십시오 : 데이터베이스의 메시지를 유지하면 각 상점을 보여줍니다. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></li>
<li><code>@nestjs/microservices</code>, 분석 마이크로서비스에 게시된 분석 서비스에 TCP 링크. <a href="#/reliability/outbox#publish-to-the-analytics-microservice">↗ Publish to the analytics microservice</a></li>
</ul>
<p>패키지 설치:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/outbox</code></pre>
<p>예를 들어, 온라인 상점의 주문 API는 제품 및 주문이 두 테이블의 두 테이블에 보관하고 나중에 읽고 쓰기를합니다. 예를 들어의 데이터는 아웃 박스가 필요하지 않습니다. 아웃 박스의 테이블은 데이터베이스 쇼에서 메시지를 유지하면서 저장에 속합니다. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></p>
<p><code>products</code>은 카탈로그이며 주문의 재고가 <code>in_stock</code>에서 <code>reserved</code>로 이동합니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>타입</th>
<th>메모</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>text</code></td>
<td><code>salmon-kibble-2kg</code>과 같은 기본 키</td>
</tr>
<tr>
<td><code>name</code></td>
<td><code>text</code></td>
<td><code>Salmon kibble, 2 kg</code>과 같은 디스플레이 이름</td>
</tr>
<tr>
<td><code>price</code></td>
<td><code>integer</code></td>
<td>센트에서</td>
</tr>
<tr>
<td><code>in_stock</code></td>
<td><code>integer</code></td>
<td>주문할 수 있는 단위</td>
</tr>
<tr>
<td><code>reserved</code></td>
<td><code>integer</code></td>
<td>배치 된 주문에 대한 단위. <code>0</code>에 기본값</td>
</tr>
</tbody></table>
<p><code>orders</code>는 <code>orders</code>을 <code>POST /orders</code> 저장합니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>타입</th>
<th>메모</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>text</code></td>
<td>1 차 키</td>
</tr>
<tr>
<td><code>user_id</code></td>
<td><code>text</code></td>
<td>주문을 배치 한 고객 설명.</td>
</tr>
<tr>
<td><code>items</code></td>
<td><code>jsonb</code></td>
<td>JSON 배열로 순서의 선: 각 선의 <code>productId</code>, <code>quantity</code> 및 단위 <code>price</code> (센트에서)</td>
</tr>
<tr>
<td><code>total</code></td>
<td><code>integer</code></td>
<td>센트에서</td>
</tr>
<tr>
<td><code>status</code></td>
<td><code>text</code></td>
<td><code>placed</code> 또는 <code>cancelled</code></td>
</tr>
</tbody></table>
<p>테이블에 있는 란은 nullable 입니다.</p>
<p>카탈로그에는 두 개의 제품이 있습니다. <code>salmon-kibble-2kg</code>, 재고 10 %, <code>clumping-litter-10l</code>, 1599 %에서 재고가 1 %입니다.</p>
<h2 id="keep-messages-in-your-database">데이터베이스에서 메시지를 유지.</h2>
<p>아웃 박스에 대한 생성은 아무것도 없다 : 테이블, 엔티티티 또는 Prisma 모델. 저장을 등록하고, 상점은 자체 스키마, <code>nest_outbox</code> 및 마이그레이션을 만듭니다. 개발 및 테스트에서 시작 및 <code>npx @nestjs/outbox migrate</code>, 또는 <code>migrationSql()</code>를 사용하여 프로덕션에서 자체 마이그레이션.</p>
<p>아웃박스는 자신의 테이블과 동일한 데이터베이스에 있는 그 죽은 문자와 소비자의 inboxes를 유지하므로, 행을 갖춰야 합니다. 저장을 등록하려면 아웃 박스가 메모리에 보관하십시오. 첫 번째 실행에 벌금이지만 다시 시작은 아직 출판되지 않은 모든 메시지를 잃습니다. 두 개의 인스턴스는 공유하지 않으며 트랜잭션에 아무런 영향을 미치지 않습니다.</p>
<blockquote>
<p><code>NODE_ENV=production</code>과 <code>allowInMemoryStorage: true</code>를 설정하지 않는 매장 등록, 시작 실패, 경고.</p>
</blockquote>
<p>PostgreSQL에서 패키지의 저장소를 등록, <code>PostgresOutboxStore</code> <code>@nestjs/outbox/postgres</code>에서. 데이터베이스 클라이언트를 통해 SQL을 실행하면 이미 애플리케이션을 가지고 있으므로 트랜잭션에 참여할 수 있으며 자체의 스키마에 테이블을 유지합니다. <code>OutboxModule</code> 옆에 루트 모듈에서 한 번 등록 된 일반 프로바이더입니다. 모두 응용 넓고 모든 모듈에서 <code>outbox.add()</code>가 그것을 통해 이동합니다. 루트 모듈은 Drizzle 데이터베이스와 <code>OutboxStorage</code> 레지스트리를 주입하는 공장으로 만듭니다. 저장소는 다음과 같습니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>{
  // Messages and inbox records in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
},</code></pre>
<p><code>fromDrizzle(db)</code>은 저장소의 실행자입니다. 저장의 문장을 통해 저장의 문장을 실행합니다. Drizzle Database, 어느 드라이버는 <code>pg</code> 또는 PGlite와 같은 사용. <code>fromPg(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> 및 <code>fromKysely(db)</code>은 노드 포스트 풀, TypeORM, Prisma 및 Kysely와 동일합니다. 시작시, 모듈 로그 <code>OutboxStorage: PostgresOutboxStore</code>.</p>
<p><code>schema</code>를. 가게는 <code>schema</code>의 테이블을 소유, <code>nest_outbox</code> (<code>schema</code> 옵션 이름은 또 다른) 유지합니다. MySQL에서는 스키마가 없는 경우, <code>schema</code>의 이름과 연결 데이터베이스의 테이블이 있습니다. <code>nest_outbox_messages</code> 등.</p>
<table>
<thead>
<tr>
<th>테이블</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>nest_outbox.messages</code></td>
<td><code>add()</code>의 각 메시지는 출판되거나 사망할 때까지, 시도 및 임대</td>
</tr>
<tr>
<td><code>nest_outbox.dead_letters</code></td>
<td>실패한 메시지, 이유와 모든 시도의 오류</td>
</tr>
<tr>
<td><code>nest_outbox.inbox</code></td>
<td>각 소비자의 메시지에 대한 ids는 처리했습니다</td>
</tr>
<tr>
<td><code>nest_outbox.migrations</code></td>
<td>매장의 스키마의 버전</td>
</tr>
</tbody></table>
<p>그들은 상점에 속합니다. 마이그레이션은 만들지 않습니다. ORM의 스키마는 선언하지 않으며 자신의 테이블은 그들과 충돌 할 수 없습니다. <code>public</code> 스키마의 drizzle-kit 및 Prisma Migrate 작업은 그렇지 않으면 말하지 않고 TypeORM의 엔티티티의 테이블에 대해 <code>nest_outbox</code>를 혼자 놓습니다.</p>
<p><strong>Migrations.</strong> 패키지는 버전의 마이그레이션으로 스키마를 발송하고, 상점은 그 자체를 적용합니다. <code>migrate</code> 옵션으로, 그것은 애플리케이션이 시작될 때 하나가 여전히 스코마가하지 않았다, 릴레이 실행 전에, 고문 잠금을 보유 한 거래에서: 함께 시작 하는 여러 인스턴스의, 하나 마이그레이션, 다른 사람은 아무것도 할 왼쪽을 발견. <code>migrate</code>는 <code>NODE_ENV=production</code>를 제외한 <code>true</code>로 기본값입니다. 개발 및 테스트에서 상점은 첫 번째 시작에 스키마를 만들고, 마이그레이션은 자신의 테이블을 만들 만, 여기에 <code>products</code> 및 <code>orders</code>.</p>
<p>프로덕션에서, 애플리케이션의 새로운 버전이 시작되기 전에 마이그레이션을 적용, 당신은 자신의 적용으로, 그래서 그 인스턴스는 스키마를 변경하지 않는 경우: 롤링 배포의 중간에, 그것은 바쁜 테이블을 잠금을 해제, 그리고 최소 - 개인 데이터베이스 사용자는 어쨌든 할 수 없습니다. 패키지의 명령줄은 <code>npx drizzle-kit migrate</code> 옆에 배치 단계에서 수행됩니다. <code>DATABASE_URL</code>, 또는 <code>--url</code>에서 데이터베이스를 읽고 <code>pg</code>가 설치되어야합니다.</p>
<pre data-lang="bash"><code>$ npx @nestjs/outbox status
Schema "nest_outbox" is at version 0; this version of @nestjs/outbox needs version 1.
$ npx @nestjs/outbox migrate
Migrated schema "nest_outbox" to version 1 (applied 1).</code></pre>
<p><code>status</code> 출구 1 의 스키마가 뒤에있는 동안, 이는 CI에 대한 체크를한다. 대신 자신의 마이그레이션 도구를 사용하여 마이그레이션을 적용하려면 <code>npx @nestjs/outbox sql</code>에서 SQL을 가져 오거나 <code>PostgresOutboxStore.migrationSql()</code>에서 코드 : 각 마이그레이션의 문, 단락 당 하나, 버전 기록하는 책의. TypeORM과 Drizzle의 migrators로 한 거래에서 실행하십시오. TypeORM을 사용하면 자신의 마이그레이션이 아니라, 그 다음에 한 번에 그것은 당신의 필수품을 생성합니다.</p>
<pre data-lang='typescript title="typeorm/migrations/1790801276314-OutboxStore.ts"'><code>import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class OutboxStore1790801276314 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
    await queryRunner.query(PostgresOutboxStore.migrationSql());
  }

  // The store's migrations only ever add tables, columns and indexes: it has no down migrations.
  async down(): Promise&lt;void&gt; {}
}</code></pre>
<p>drizzle-kit을 사용하면 사용자 정의 마이그레이션을 만들고, SQL을 작성하고, <code>--&gt; statement-breakpoint</code> 라인의 문장 사이의: Drizzle의 migrator는 PGlite가 필요합니다. 코드에서 <code>migrationSql()</code> <code>statementBreakpoints: true</code>는 동일하게 반환합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=outbox
$ npx @nestjs/outbox sql --statement-breakpoints &gt; drizzle/20261103120000_outbox/migration.sql</code></pre>
<p>MySQL에서 <code>MySqlOutboxStore.migrationStatements()</code>은 문자열당 하나의 문들을 반환하고, TypeORM 마이그레이션은 호출당 하나씩 실행합니다.</p>
<pre data-lang='typescript title="typeorm/mysql-migrations/1790801276314-OutboxStore.ts"'><code>for (const statement of MySqlOutboxStore.migrationStatements()) {
  await queryRunner.query(statement);
}</code></pre>
<p><code>migrate</code>을 끄고, 스키마가 <code>OutboxSchemaError</code>로 시작을 실패한 가게는 이 세 가지 방법을 이름을 붙이고, 스키마가 재시작하지 않고도 알 수 있는 동일한 방법을 호출합니다. Migrations는 테이블, 열 및 인덱스를 추가합니다. 롤링 배포 중에 이전 버전의 애플리케이션은 마이그레이션 된 스키마에서 실행 유지. 더 다운 마이그레이션이 없습니다.</p>
<p><strong>Transactions.</strong> <code>outbox.add()</code>은 거래가 진행되며, 주문과 그 메시지를 하나의 거래 쇼에서 저장하므로 핸들러의 <code>processInTransaction()</code>를 사용합니다. Drizzle을 사용하면 <code>tx</code>는 <code>db.transaction()</code>가 콜백을 핸디로 만듭니다. 상점은 그 거래에 대한 진술을 실행하므로, 그 글과 함께 커밋하거나 롤백을 해보십시오. 데이터베이스 자체를 거부, 그의 진술은 자신의 명령을 할 것입니다, <code>OutboxTransactionRequiredError</code>와 함께 그 패스를하는 것을 말한다. 다른 실행자와 함께 <code>BEGIN</code> (풀이 아닌), TypeORM <code>EntityManager</code> <code>dataSource.transaction()</code>, Prisma의 대화 형 거래 클라이언트 또는 Kysely 거래에서 노드 포스트 클라이언트를 전달합니다. <a href="#/reliability/outbox#save-the-order-and-its-messages-in-one-transaction">↗ Save the order and its messages in one transaction</a></p>
<p><strong>Isolation.</strong> 저장소의 자체 거래 (선물, 죽은 letter 이동, 재큐어) READ COMMITTED, PostgreSQL의 기본 고립 수준에 의존합니다. 시작시 저장 체크 데이터베이스의 <code>default_transaction_isolation</code>, 그리고 더 엄격하게 실패합니다. 당신의 레벨에서 실행할 수 있습니다. <code>add()</code>는 트랜잭션에 키 당 잠금을 가져다 주므로 동일한 키가 회전으로 메시지를 추가하는 트랜잭션을 키의 메시지가 트랜잭션 커밋을 주문하는 데 숫자가됩니다. REPEATABLE READ 또는 SERIALIZABLE에서 <code>processInTransaction()</code>에 경주하는 두 개의 배송은 중복으로 건너 뛰는 대신 직렬화 오류로 두 번째로 실패 할 수 있습니다. 핸들러가 실패하고 릴레이의 재부는 기록을 찾을 수 있습니다.</p>
<p>TypeORM. <code>TypeOrmModule</code>은 루트 모듈에서 <code>DrizzleModule</code>의 위치를 차지하며 <code>DataSource</code>에서 저장이 실행되며 <code>fromTypeOrm()</code>를 통해 제공됩니다.</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>{
  // Messages and inbox records in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [DataSource, OutboxStorage],
  useFactory: (dataSource: DataSource, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromTypeOrm(dataSource) }, outboxStorage),
},</code></pre>
<p>튜토리얼이 Drizzle의 <code>tx</code>을 <code>outbox.add()</code>로 전달하면 <code>EntityManager</code>를 <code>dataSource.transaction()</code> 손으로 전달하고, 아웃 박스를 입력합니다. 저장은 <code>dataSource.manager</code>를 거부, 그의 쓰기는 자신의 것에 커밋 할 것이다. TypeORM을 사용한 주문 서비스입니다.</p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>@Injectable()
export class OrdersService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly outbox: Outbox&lt;EntityManager&gt;,
  ) {}

  async placeOrder({ userId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
    if (!items?.length) {
      throw new BadRequestException('An order needs at least one item');
    }

    const order = await this.dataSource.transaction(async (manager) =&gt; {
      // ... price the items through manager (an unknown product throws) and build the order
      await manager.insert(OrderEntity, order);

      // The transaction's EntityManager: the message commits or rolls back with the order.
      await this.outbox.add(manager, { topic: 'order.placed', payload: order });
      return order;
    });

    this.outbox.notify(); // publish now instead of at the next poll
    return order;
  }
}</code></pre>
<p><strong>Prisma로.</strong> <code>PrismaService</code>를 공장에서 <code>fromPrisma()</code>로 전달하고 <code>outbox.add()</code>에 <code>prisma.$transaction()</code>가 콜백을 핸드하는 거래 클라이언트를 전달합니다. 대화형 형태는 전달하는 것만 있다: 배열 모양, prisma.$transaction (query1, query2]), <code>outbox.add()</code>를 포함할 수 없다. 이 가게는 클라이언트 자체를 거부, 그 진술은 자신의 것에 커밋 할 것입니다. 자체 거래는 연결 10 초까지 대기하고 Prisma의 기본보다 1 분까지 실행합니다. fromPrisma ()의 두 번째 인수는 <code>maxWait</code> 및 <code>timeout</code>과 함께 변경됩니다.</p>
<p><strong>MySQL을 사용하여.</strong> MySQL 8.4 LTS 및 9.x 및 MariaDB 11.4.7 및 나중에 11.8.2 이상, <code>@nestjs/outbox/mysql</code>에는 <code>MySqlOutboxStore</code>가 있습니다. 저장 및 그 실행자를 가져다: 프로바이더는 동일, 그래서 옵션과 실행자의 이름입니다. 이것은 MySQL의 순서 API, <code>mysql2</code> 드라이버에 Drizzle:</p>
<pre data-lang='typescript title="mysql/app.module"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, MySqlOutboxStore } from '@nestjs/outbox/mysql';
import { drizzle } from 'drizzle-orm/mysql2';
import { NotificationsModule } from '../notifications/notifications.module.js';
import type { Database } from './drizzle.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // A mysql2 pool on DATABASE_URL (mysql://...), whose path names the database
      useFactory: () =&gt; ({ drizzle, connection: { uri: process.env.DATABASE_URL! } }),
    }),
    OutboxModule.forRoot({ relay: { pollInterval: '1s' } }),
    NotificationsModule,
  ],
  providers: [
    {
      // Messages and inbox records in your database, in tables of their own (nest_outbox_*)
      provide: MySqlOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new MySqlOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    OrdersService,
  ],
})
export class AppModule {}</code></pre>
<p><code>fromMysql2(pool)</code>, <code>fromTypeOrm(dataSource)</code>는 <code>mysql</code> 또는 <code>mariadb</code>, <code>fromPrisma(prisma)</code>를 <code>@prisma/adapter-mariadb</code> 드라이버 어댑터 ( MySQL을 제공하는 것), <code>fromKysely(db)</code> 다른 클라이언트를 제공합니다. PostgreSQL과는 다릅니다.</p>
<ul>
<li>테이블, <code>schema</code>이 아닌. MySQL 데이터베이스에는 스키마가 없습니다. 그래서 저장은 연결의 데이터베이스에 테이블을 유지하고, URL의 경로 이름 중 하나이며, <code>schema</code> 옵션은 접두사입니다. <code>nest_outbox_messages</code>, <code>nest_outbox_dead_letters</code> 및 <code>nest_outbox_inbox</code>, <code>nest_outbox_migrations</code> 및 <code>nest_outbox_locks</code>. 40자까지, 문자, 숫자 및 밑줄이 더 낮은 문자를 가지고 있습니다. 데이터베이스가 없는 연결은 시작을 실패합니다.</li>
<li><strong>경계 열쇠.</strong> Ids, 주제, 키 및 소비자 이름은 바이트에 대한 바이트와 비교되는 대부분의 255 문자의 열을 색인합니다. <code>order-1</code> 및 <code>Order-1</code>는 두 개의 키입니다. <code>RangeError</code>의 더 이상, 어떤 진술 전에 <code>add()</code>에 의해, 그리고 핸들러를 실행하기 전에 inbox에 의해.</li>
<li><strong>당신의 고립 수준.</strong> 거래는 REPEATABLE READ, MySQL의 기본값 또는 READ COMMITTED에서 실행될 수 있습니다. <code>processInTransaction()</code>에 다른 경주하는 배달은 대기, 그 후 수평으로 거짓으로 핸들러를 건너.</li>
<li><strong>Deadlocks는 거래에 도달합니다.</strong> <code>add()</code>는 거래의 키 당 행을 잠금, 키 공유, 즉 상점이 시작할 때 생성되는 16,384 중 하나 : 행을 공유하는 두 개의 키의 생산자는, 하나의 키의 생산자로, 거의 관련 생산자를 느리게합니다. MySQL은 트랜잭션(error 1213)에 있는 deadlock을 깰 때 전체 트랜잭션을 다시 롤하고, 저장소는 다시 작업을 실행할 수 없습니다: 오류는 클라이언트의 오류로 코드를 도달하므로 다시 트랜잭션을 실행합니다. 그 자리에서 두 가지는 여전히 하나가 발생할 수 있습니다 : <code>processInTransaction()</code>에 경주하는 하나의 메시지의 3 배달, 첫 번째 롤 다시, 그리고 다른 주문에서 동일한 잠금을 가지고 당신의 거래. 상점의 자체 거래는 deadlock에 의해 재채식합니다.</li>
<li><strong>거래가 되지 않는 미량.</strong> MySQL은 자체에 각 DDL 문이 투입되므로 <code>migrate</code> 및 <code>npx @nestjs/outbox migrate --url mysql://...</code>는 잠금에서 한 번에 문이 적용되며, 반도가 중단 된 실행이 중단됩니다. 자신의 도구는 위의 마이그레이션의 TypeORM 마이그레이션과 같은 통화 당 하나의 문이 전송되어야하며 drizzle-kit 사용자 정의 마이그레이션은 <code>npx @nestjs/outbox sql --dialect mysql --statement-breakpoints</code>을 가지고 있으며 MySQL migrator는 Breakpoint 당 하나의 문이 보냅니다.</li>
<li><strong>MariaDB.</strong> 명령행은 MariaDB를 <code>mysql://</code> URL을 통해 도달합니다. MariaDB 11.6.2에서 <code>innodb_snapshot_isolation</code>는 기본적으로 <code>add()</code>가 REPEATABLE READ 거래에서 오류 1020로 실패할 수 있으므로 다른 거래가 스냅샷을 썼던 키가 잠겨져서 트랜잭션을 다시 실행하거나 오류 1213로 실행할 수 있습니다. MariaDB는 최대 32 레벨의 JSON을 배열하므로, 페이로드는 최대 30 레벨에서 배열 할 수 있으며, 딥은 <code>add()</code> 오류 4040을 사용하여 실패합니다.</li>
</ul>
<h2 id="register-the-outbox">outbox를 등록합니다.</h2>
<p><code>OutboxModule</code>을 루트 모듈에 등록, 다음 <code>DrizzleModule</code>, 이는 Drizzle 데이터베이스를 등록, 그리고 저장에서 Keep 메시지에서 데이터베이스. 이 모듈은 다음 단계로 나뉩니다. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ClientProxyTransport, OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { OutboxAdminModule } from './outbox-admin/outbox-admin.module.js';

export const ANALYTICS_SERVICE = 'ANALYTICS_SERVICE';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // A pg pool on DATABASE_URL, closed in onApplicationShutdown(), after the relay drained.
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    OutboxModule.forRootAsync({
      imports: [
        ClientsModule.registerAsync([
          {
            name: ANALYTICS_SERVICE,
            useFactory: () =&gt; ({
              transport: Transport.TCP,
              options: {
                host: process.env.ANALYTICS_HOST ?? '127.0.0.1',
                port: Number(process.env.ANALYTICS_PORT ?? 4001),
              },
            }),
          },
        ]),
      ],
      transports: { analytics: ClientProxyTransport(ANALYTICS_SERVICE) },
      useFactory: () =&gt; ({
        // Each message goes to exactly one transport; \`local\` runs @OnOutboxMessage() handlers.
        route: (message) =&gt; (message.topic.startsWith('analytics.') ? 'analytics' : 'local'),
        relay: {
          enabled: process.env.OUTBOX_RELAY !== 'off',
          pollInterval: '1s',
          lease: '30s',
          publishTimeout: '10s',
        },
        retry: {
          attempts: 10,
          backoff: { delay: '1s', maxDelay: '1m' },
        },
      }),
    }),
    OrdersModule,
    NotificationsModule,
    InventoryModule,
    OutboxAdminModule,
  ],
  providers: [
    {
      // Messages and inbox records in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>ClientProxyTransport(ANALYTICS_SERVICE)</code>는 아웃박스모듈 내부의 인스턴트아이테스 클래스이므로, 클래스가 이동하는 <code>useFactory</code> 옆에 앉습니다. 이 공장은 애플리케이션이 시작되고 옵션의 나머지를 반환 할 때 실행됩니다 :</p>
<ul>
<li><code>transports</code> 및 <code>route</code> : 각 메시지가 게시되는 곳. <code>local</code> 운송은 이 과정에서 <code>@OnOutboxMessage()</code> 핸들러를 내장하고 실행합니다 (<a href="#/reliability/outbox#handle-orderplaced-in-process">Handle order.placed in-process</a>). <code>ClientProxyTransport(ANALYTICS_SERVICE)</code>는 <code>ClientsModule</code>가 그 이름 아래 등록하는 TCP 클라이언트를 통해 배포합니다. 이는 <code>imports</code> (분석 마이크로서비스로 게시 됨)에 있는 모듈이 왜입니다. <code>route</code>는 메시지 당 정확히 하나의 운송을 선택합니다. <a href="#/reliability/outbox#publish-to-the-analytics-microservice">↗ Publish to the analytics microservice</a></li>
<li>릴레이: 배경 발행인. 모든 <code>pollInterval</code>을 polls, 임대에 대한 주장을 임대, 그리고 게시 후 단일 게시에 제공Timeout. <code>OUTBOX_RELAY=off</code> 설정은 API-only 인스턴스에서 해제됩니다. (여기 <a href="#/reliability/outbox#run-several-instances">여러 인스턴스를 실행합니다.</a>).</li>
<li><code>retry</code>: 10 시도, exponential 백 오프와 함께 1 초에 시작 하 고 1 분 (참고 및 죽은 드레서 큐)에 캡핑. <a href="#/reliability/outbox#retries-and-the-dead-letter-queue">↗ Retries and the dead-letter queue</a></li>
</ul>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서 검증 스키마 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드하므로 누락 된 <code>DATABASE_URL</code>는 시작시 애플리케이션을 중지하고 <code>ConfigService</code>의 값을 공장에 읽습니다.</p>
</blockquote>
<p><code>'30s'</code> 및 <code>'1m'</code>와 같은 지속 시간은 밀리 초 또는 문자열입니다. <code>OutboxModule</code>는 글로벌: <code>Outbox</code>, <code>OutboxStorage</code>, <code>OutboxRelay</code>, <code>OutboxEvents</code>, <code>OutboxDeadLetters</code> 및 <code>OutboxInbox</code>는 애플리케이션에 어디에서든지 주입 할 수 있습니다.</p>
<h2 id="save-the-order-and-its-messages-in-one-transaction">주문 및 그 메시지 저장 한 거래</h2>
<p>이것은 순서 모형입니다:</p>
<pre data-lang='typescript title="orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
  /** Unit price in cents, copied from the catalog when the order is placed. */
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  /** In cents. */
  total: number;
  status: 'placed' | 'cancelled';
}

export class PlaceOrderDto {
  userId: string;
  items: { productId: string; quantity: number }[];
}</code></pre>
<p><code>OrdersService.placeOrder()</code>은 Drizzle 거래, 가격을 열고, 아이템을 삽입하고, 주문을 삽입하고, 같은 <code>tx</code>를 통해 모든 메시지를 추가합니다.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import type { Database, Transaction } from '../database/drizzle.js';
import { orders, products } from '../database/schema.js';
import type { Order, PlaceOrderDto } from './order.js';

@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly outbox: Outbox&lt;Transaction&gt;,
  ) {}

  async placeOrder({ userId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
    if (!items?.length) {
      throw new BadRequestException('An order needs at least one item');
    }

    const order = await this.db.transaction(async (tx) =&gt; {
      // ... price the items through tx (an unknown product throws) and build the order
      await tx.insert(orders).values(order);

      // Drizzle's tx: the messages commit or roll back with the order.
      await this.outbox.add(tx, [
        { topic: 'order.placed', payload: order },
        { topic: 'analytics.order.placed', key: order.id, payload: order },
      ]);
      return order;
    });

    this.outbox.notify(); // publish now instead of at the next poll
    return order;
  }
}</code></pre>
<p><code>outbox.add()</code>은 트랜잭션 핸들을 먼저 가지고, 그 메시지 또는 메시지의 배열. Drizzle을 통해 핸들은 <code>tx</code> 그 <code>db.transaction()</code>가 콜백을 전달하는 <code>Outbox&lt;Transaction&gt;</code>는 아웃 박스를 제공합니다. 저장은 <code>tx</code>를 통해 그(것)들을 삽입합니다, 그래서 메시지는 순서로, 또는 그것을 가진 뒤를 붙입니다. 저장은 비동기, 그래서 다른 질문 같이 <code>add()</code>를 기다립니다. 거래에 참여하는 패키지의 모든 API는 첫 번째 인수로 핸들을 걸립니다.</p>
<p>몇 가지 세부 사항:</p>
<ul>
<li><strong>대상별 한 메시지.</strong> 각 메시지는 정확히 하나의 수송으로 이동합니다. 동일한 이벤트는 처리 처리 핸들러와 분석 서비스에 간다, 그래서 서비스는 두 개의 메시지, <code>order.placed</code> 및 <code>analytics.order.placed</code>를 추가, 같은 거래.</li>
<li>Payloads는 스냅샷입니다. <code>add()</code>은 즉시 페이로드를 직렬화하므로 <code>order</code> 객체의 변경은 공개되지 않습니다.</li>
<li><strong>Ids.</strong> 모든 메시지는 시간 주문 UUIDv7 <code>id</code>을 가져옵니다. 소비자는 그것에 의해 deduplicate.</li>
<li><code>notify()</code>. 거래 내에서 아무것도 게시되지 않습니다. 커밋 후, <code>notify()</code>은 릴레이를 깨웁니다. 이없이, 메시지는 다음 설문 조사에서 진행되며, <code>pollInterval</code> 이상.</li>
</ul>
<p>거래 안에서 모든 것을 던지는 경우, 주문 및 메시지가 함께 롤을 다시, 릴레이는 결코 그들을 볼 수 없습니다. 그 결과 알 수없는 제품, 실패한 삽입 및 <code>add()</code> 이후 실패한 모든 것을 포함합니다. <a href="#/reliability/outbox#testing">테스트</a> 섹션은 메시지가 작성된 후 트랜잭션을 실패하여 증명합니다.</p>
<p>트랜잭션을 통과하지 않는 데이터베이스: <code>outbox.add(this.db, message)</code>는 자동 시작 모드에서 메시지를 작성할 것입니다. 정확히 이중이 제거됩니다. 저장은 <code>OutboxTransactionRequiredError</code>로 그것을 거부, 그래서 <code>add()</code> 자체는 전혀 핸들을 얻을 때.</p>
<p>HTTP에 서비스를 노출:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { PlaceOrderDto } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  place(@Body() dto: PlaceOrderDto) {
    return this.ordersService.placeOrder(dto);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  cancel(@Param('id') id: string) {
    return this.ordersService.cancelOrder(id);
  }
}</code></pre>
<h2 id="handle-orderplaced-in-process">핸들 order.placed in-process</h2>
<p>확인 이메일은 <code>order.placed</code>에 대한 핸들러입니다. 메일러는 이메일 프로바이더의 SDK에 대한 스탠드 인입니다.</p>
<pre data-lang='typescript title="notifications/mailer.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import type { Order } from '../orders/order.js';

/** Stand-in for your email provider's SDK. */
@Injectable()
export class MailerService {
  private readonly logger = new Logger(MailerService.name);

  async sendOrderConfirmation(order: Order): Promise&lt;void&gt; {
    this.logger.log(\`Order confirmation for \${order.id} sent to \${order.userId}\`);
  }
}</code></pre>
<pre data-lang='typescript title="notifications/order-emails.handler"'><code>import { Injectable } from '@nestjs/common';
import { OnOutboxMessage } from '@nestjs/outbox';
import type { Order } from '../orders/order.js';
import { MailerService } from './mailer.service.js';

@Injectable()
export class OrderEmailsHandler {
  constructor(private readonly mailerService: MailerService) {}

  // The consumer's inbox skips messages it has already handled.
  @OnOutboxMessage('order.placed', { consumer: 'order-confirmation-email' })
  async sendConfirmation(order: Order) {
    await this.mailerService.sendOrderConfirmation(order);
  }
}</code></pre>
<p><code>@OnOutboxMessage()</code> 핸들러는 프로바이더에 발견되어 <code>MailerService</code> 및 <code>OrderEmailsHandler</code>를 <code>NotificationsModule</code> 프로바이더로 등록합니다. 그들은 단일 톤이어야한다 : 요청-경쟁 프로바이더에 대한 핸들러가 시작에 실패. 핸들러는 페이로드를 얻고, 주문, 두 번째 인수로 컨텍스트를 얻게 됩니다. 컨텍스트 <code>message</code>는 <code>message</code>의 <code>id</code>, <code>topic</code>, <code>key</code> 및 <code>headers</code>을 보유하고 있습니다.</p>
<p>모든 핸들러는 <code>consumer</code>에 의해 명명 된 inbox를 가지고 있습니다. 핸들러를 호출하기 전에, <code>order-confirmation-email</code> <code>consumer</code>이 이미이 메시지를 처리했는지 여부 로컬 운송 검사. 핸들러가 성공한 후, id를 기록합니다. <code>consumer</code>은 필수이며, 안정된 상태로 유지해야 합니다. 새로운 이름은 모든 과거 메시지가 새로운 모습입니다.</p>
<p>inbox에는 갭이 있습니다. 이메일이 전송된 후 프로세스가 죽을 경우, id가 기록되기 전에, 이메일은 redelivery에 다시 보내집니다. 이메일에 허용됩니다. 그것은 재고 예약에 대해하지 않습니다, 같은 데이터베이스에 inbox. 예약 핸들러는 자신의 거래 안에서 id를 기록하여 틈새를 닫습니다.</p>
<pre data-lang='typescript title="inventory/stock-reservation.handler"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { NonRetryableMessageError, OnOutboxMessage, type OutboxHandlerContext } from '@nestjs/outbox';
import { and, eq, gte, sql } from 'drizzle-orm';
import type { Database, Transaction } from '../database/drizzle.js';
import { products } from '../database/schema.js';
import type { Order } from '../orders/order.js';

@Injectable()
export class StockReservationHandler {
  private readonly logger = new Logger(StockReservationHandler.name);

  constructor(@InjectDrizzle() private readonly db: Database) {}

  @OnOutboxMessage('order.placed', { consumer: 'stock-reservation' })
  async reserve(order: Order, ctx: OutboxHandlerContext&lt;Transaction&gt;) {
    await this.db.transaction(async (tx) =&gt; {
      // Records the message id through tx, then runs the callback only if this consumer
      // hasn't processed it yet. Await it: the record commits with the reservation.
      await ctx.processInTransaction(tx, async () =&gt; {
        for (const { productId, quantity } of order.items) {
          const reserved = await tx
            .update(products)
            .set({ inStock: sql\`\${products.inStock} - \${quantity}\`, reserved: sql\`\${products.reserved} + \${quantity}\` })
            .where(and(eq(products.id, productId), gte(products.inStock, quantity)))
            .returning({ id: products.id });
          if (reserved.length === 0) {
            // Retrying won't create stock: dead-letter it now and let a human decide.
            throw new NonRetryableMessageError(\`Not enough stock for "\${productId}" (order \${order.id})\`);
          }
        }
        this.logger.log(\`Reserved stock for order \${order.id}\`);
      });
    });
  }
}</code></pre>
<p><code>ctx.processInTransaction(tx, work)</code>는 핸들러의 트랜잭션을 통해 입력된 inbox 레코드를 삽입하고, 이 소비자가 아직 메시지를 처리하지 않은 경우에 <code>work</code>를 호출합니다. 그렇지 않으면 <code>work</code>를 건너 <code>duplicate</code> 플래그가 <code>true</code> 인 결과를 반환합니다. 기록과 주식 업데이트는 함께 진행하므로 예약은 한 번 정확히 발생합니다. redelivery는 기록과 핸들러를 건너 뛰고 <code>work</code>가 뚫고 롤백을 두 번 다시 구합니다. 거래의 콜백 내부에 Await, 그래서 기록은 <code>COMMIT</code> 전에 작성; <code>duplicate</code> 체크는 호출 내부에 발생, 그래서 누락 <code>await</code> 그것을 통과 할 수 없습니다. <code>InventoryModule</code>에서 핸들러를 등록하십시오.</p>
<table>
<thead>
<tr>
<th>Handler</th>
<th>Behavior</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td>기본값</td>
<td>inbox가 id가 있는 경우 핸들러를 건너 뛸 수 있습니다. 핸들러가 성공한 후 id를 기록합니다.</td>
<td>프로세스가 핸들러 마무리와 레코드 사이에 죽을 경우, 또는 다른 인스턴스는 동시에 동일한 메시지를 전달합니다.</td>
</tr>
<tr>
<td><code>ctx.processInTransaction(tx, work)</code> 통화</td>
<td>핸들러의 자체 거래에 대한 ID를 기록, 그 글과</td>
<td>똑같은 데이터베이스에 쓰기를 위해 정확히 한 번</td>
</tr>
<tr>
<td><code>inbox: false</code></td>
<td>모든 납품은 핸들러를 실행합니다.</td>
<td>적어도 한 번</td>
</tr>
</tbody></table>
<p>핸들러 모두 각 <code>order.placed</code> 메시지에 대해 동시 실행. 그 중 하나가 실패하면, 게시는 실패하고 전체 메시지는 재발합니다. 재부에, 이미 성공한 각 핸들러는 inbox에 의해 건너 뛰고 있습니다.</p>
<p>릴레이는 핸들러 출판시간 아웃 (10 초 여기에)를 제공합니다. 그들이 더 이상 걸릴 경우, 시도는 실패하고 상황에 대한 신호 낙관으로 계산 : <code>ctx.signal</code>을 호출하는 데 핸들러가, 같은 fetch의 신호 옵션 (), 그래서 그들은 너무 중지합니다. 실행을 유지하고, 재발이 같은 프로세스에 도달하면, inbox는 두 번째 시간을 handler 대신 실행하는 것을 기다릴 수 있습니다.</p>
<h2 id="publish-to-the-analytics-microservice">분석 microservice에 게시 된 설명.</h2>
<p>API 측은 이미 타전됩니다. <code>AppModule</code>에서 <code>ClientProxyTransport(ANALYTICS_SERVICE)</code>는 <code>ClientProxy</code>를 통해 <code>ClientsModule</code>가 이름을 등록하고 <code>route</code>는 모든 <code>analytics.*</code> <code>topic</code>을 전송합니다. <code>client.emit(topic, envelope)</code>을 전송하면, 같은 호출은 아웃 박스없이 만들 수 있습니다. 봉투에는 <code>id</code>, <code>topic</code>, <code>key</code>, <code>headers</code>, <code>createdAt</code> 및 <code>payload</code>이 있습니다.</p>
<p>주문 취소는 동일한 순서에 대한 두 번째 분석 이벤트를 생산합니다. <code>OrdersService</code>에 <code>cancelOrder()</code> 방법을 추가하고 <code>NotFoundException</code> 및 <code>ConflictException</code>를 <code>@nestjs/common</code>에서 가져 오기 :</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async cancelOrder(id: string): Promise&lt;Order&gt; {
  const order = await this.db.transaction(async (tx) =&gt; {
    const [row] = await tx.select().from(orders).where(eq(orders.id, id)).for('update');
    if (!row) {
      throw new NotFoundException(\`Order \${id} not found\`);
    }
    if (row.status !== 'placed') {
      throw new ConflictException(\`Order \${id} is \${row.status}\`);
    }

    await tx.update(orders).set({ status: 'cancelled' }).where(eq(orders.id, id));
    const order: Order = { ...row, status: 'cancelled' };
    await this.outbox.add(tx, { topic: 'analytics.order.cancelled', key: order.id, payload: order });
    return order;
  });

  this.outbox.notify();
  return order;
}</code></pre>
<p>순서 관제사는 이미 <code>POST /orders/:id/cancel</code>를 그것에 노선합니다. <code>SELECT ... FOR UPDATE</code>는 순서의 줄을 잠그고, 동일한 순서의 2개의 취소는 회전을 가지고 가고, 두번째 사람은 <code>cancelled</code>와 대답 <code>409</code>를 봅니다. 두 분석 메시지는 <code>key</code>로 주문 ID를 사용합니다. <code>key</code>를 공유하는 메시지는 한 번에 게시되어, 거래가 진행되는 순서로. <code>analytics.order.placed</code>는 재조합되고 있지만 <code>analytics.order.cancelled</code>은 그 뒤에 기다리고 있으므로 분석은 취소 전에 취소 할 수 없습니다. 다른 키와 메시지는 흐르는 유지. <code>key</code>는 지난 후반까지만 기다리지만, 한 번 메시지가 죽은 채취 (다음 섹션 참조), 그 뒤에 메시지가 나타납니다.</p>
<p>처리 핸들러의 <code>order.placed</code> 메시지는 목적에 열쇠가 없습니다. 키는 모든 메시지에 의해 공유됩니다. 즉, 어떤 주제나 수송. 이메일 메시지가 주문 ID를 사용했다면 메일 아웃리지는 해당 주문에 대한 분석 이벤트를 다시 개최 할 것입니다.</p>
<p>분석 서비스는 별도의 Nest 애플리케이션입니다, 어떤 서비스처럼 데이터가 소유합니다: 자체의 PostgreSQL 데이터베이스, 자체 스키마 및 마이그레이션. API의 테이블을 읽지 못했습니다. 그것은 자신의 테이블에 각 순서 사건을 기록합니다, 다시 예를들면 자료:</p>
<p><code>order_events</code>은 주문 이벤트 당 한 행을 가지고 있으며, 수익은 <code>amount</code> 열의 합입니다.</p>
<table>
<thead>
<tr>
<th>(주)</th>
<th>타입</th>
<th>메모</th>
</tr>
</thead>
<tbody><tr>
<td><code>seq</code></td>
<td><code>bigint</code>, 생성 된 정체성</td>
<td>도착 순서에서 1 차 열쇠</td>
</tr>
<tr>
<td><code>order_id</code></td>
<td><code>text</code></td>
<td>인덱스</td>
</tr>
<tr>
<td><code>event</code></td>
<td><code>text</code></td>
<td><code>placed</code> 또는 <code>cancelled</code></td>
</tr>
<tr>
<td><code>amount</code></td>
<td><code>integer</code></td>
<td>수익의 변화, 퍼센트: 주문의 총 때 배치, 그것이 취소 될 때</td>
</tr>
<tr>
<td><code>recorded_at</code></td>
<td><code>timestamptz</code></td>
<td><code>now()</code>에 기본값</td>
</tr>
</tbody></table>
<p>자체의 애플리케이션은 자체 루트 모듈, <code>AppModule</code>, 즉 <code>OutboxModule</code> 및 저장을 한 번 등록하는 주문 API의이. 서비스만 소모하므로 릴레이가 꺼져 있고, 저장은 서비스 자체 데이터베이스에서 실행됩니다. <code>OutboxInbox</code>는 <code>order_events</code> 옆에 있는 서비스 inbox를 유지하므로 이벤트와 함께 처리 된 기록이 있습니다. 메시지의 저장 테이블은 빈, 그리고 릴레이를 해제, 아무것도 그들을 오염:</p>
<pre data-lang='typescript title="analytics-service/app.module"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import { AnalyticsController } from './analytics.controller.js';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { OrderStatsService } from './order-stats.service.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // This service's own database, not the order API's.
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    // Consumer only: no relay runs.
    OutboxModule.forRoot({ relay: { enabled: false } }),
  ],
  controllers: [AnalyticsController],
  providers: [
    {
      // This service's inbox, in its own database (the store's tables for messages stay empty)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    OrderStatsService,
  ],
})
export class AppModule {}</code></pre>
<p><code>OrderStatsService</code>은 이벤트를 기록하고 수익을 돌려줍니다. 그것은 거래와 <code>inbox.processInTransaction(tx, 'analytics', messageId, work)</code> 호출을 엽니 다: inbox 기록과 <code>order_events</code> 행은 함께 커밋, 그래서 redelivered 이벤트 변경 아무것도, 심지어 서비스 충돌 반도:</p>
<pre data-lang='typescript title="analytics-service/order-stats.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { OutboxInbox } from '@nestjs/outbox';
import type { Database, Transaction } from './database/drizzle.js';
import { orderEvents } from './database/schema.js';

/** The fields of the order API's \`Order\` that this service reads. */
export interface OrderSnapshot {
  id: string;
  total: number;
}

export type OrderEvent = 'placed' | 'cancelled';

@Injectable()
export class OrderStatsService {
  private readonly logger = new Logger(OrderStatsService.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly outboxInbox: OutboxInbox,
  ) {}

  /**
   * Records an order event once per message id. The inbox record and the event commit in
   * one transaction, so a redelivered message changes nothing. \`false\` for a duplicate.
   */
  async record(messageId: string, event: OrderEvent, order: OrderSnapshot): Promise&lt;boolean&gt; {
    const outcome = await this.db.transaction(async (tx) =&gt;
      // Records the message id through tx, then runs the callback only if it is new here.
      this.outboxInbox.processInTransaction(tx, 'analytics', messageId, async () =&gt; {
        const amount = event === 'placed' ? order.total : -order.total;
        await tx.insert(orderEvents).values({ orderId: order.id, event, amount });
        return this.revenue(tx);
      }),
    );
    if (outcome.duplicate) {
      return false;
    }
    this.logger.log(\`Order \${order.id} \${event}, revenue is now \${outcome.result}\`);
    return true;
  }

  /** Total revenue in cents. */
  async revenue(db: Database | Transaction = this.db): Promise&lt;number&gt; {
    // ... the sum of amount in order_events, read through db
  }

  // ...
}</code></pre>
<pre data-lang='typescript title="analytics-service/analytics.controller"'><code>import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import type { OutboxEnvelope } from '@nestjs/outbox';
import { OrderStatsService, type OrderEvent, type OrderSnapshot } from './order-stats.service.js';

@Controller()
export class AnalyticsController {
  private readonly logger = new Logger(AnalyticsController.name);
  /** The last event handled for each key: one order's events run one at a time. */
  private readonly queues = new Map&lt;string, Promise&lt;void&gt;&gt;();

  constructor(private readonly orderStatsService: OrderStatsService) {}

  @EventPattern('analytics.order.placed')
  onPlaced(@Payload() envelope: OutboxEnvelope&lt;OrderSnapshot&gt;) {
    return this.apply('placed', envelope);
  }

  @EventPattern('analytics.order.cancelled')
  onCancelled(@Payload() envelope: OutboxEnvelope&lt;OrderSnapshot&gt;) {
    return this.apply('cancelled', envelope);
  }

  private apply(event: OrderEvent, envelope: OutboxEnvelope&lt;OrderSnapshot&gt;) {
    // Events arrive in the order the relay published them, but handlers are asynchronous:
    // without a queue, a cancellation could commit before the placement it follows.
    return this.inOrder(envelope.key ?? envelope.id, async () =&gt; {
      // The envelope id is the outbox message id: stable across redeliveries.
      const recorded = await this.orderStatsService.record(envelope.id, event, envelope.payload);
      if (!recorded) {
        this.logger.warn(\`Skipped duplicate \${envelope.topic} \${envelope.id}\`);
      }
    });
  }

  private inOrder(key: string, work: () =&gt; Promise&lt;void&gt;): Promise&lt;void&gt; {
    const next = (this.queues.get(key) ?? Promise.resolve()).then(work, work);
    this.queues.set(key, next);
    const forget = () =&gt; {
      if (this.queues.get(key) === next) {
        this.queues.delete(key);
      }
    };
    next.then(forget, forget);
    return next;
  }
}</code></pre>
<p>주문의 이벤트는 릴레이가 발표되었지만 핸들러는 비동기적 인 것입니다. 두 사람이 한 번에 실행할 수 있으며, 취소는 배치 전에 커밋 할 수 있습니다. 컨트롤러는 한 가지 키의 이벤트를 한 번에 실행, 도착 순서, 그리고 평행에 다른 주문.</p>
<pre data-lang='typescript title="analytics-service/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: Number(process.env.PORT ?? 4001) },
  });
  app.enableShutdownHooks();
  await app.listen();
}
await bootstrap();</code></pre>
<p><code>inbox.processInTransaction()</code>은 <code>@OnOutboxMessage()</code> 핸들러가 <code>ctx.processInTransaction()</code>로 얻는 점은 다음과 같습니다. 소비자의 부작용이 이메일과 같은 데이터베이스 밖에있을 때, 대신 <code>inbox.process(consumer, id, work)</code>를 사용합니다. 소비자가이 ID를 본 경우 <code>work</code>를 건너 뛰고 <code>work</code>가 성공한 후 기록합니다.</p>
<blockquote>
<p>TCP에 경고, "published"는 바이트가 주문 API를 왼쪽으로 의미합니다. 분석 서비스가 이벤트를 수신 한 후 충돌하면, 그 전에 이벤트가 손실됩니다. 잃을 수없는 이벤트, 브로커가 영수증을 인정하는 운송을 사용 : 게시자가있는 Kafka, RabbitMQ는 확인하거나 NATS JetStream을 확인합니다. <code>ClientProxyTransport</code>은 <code>toPacket</code> 옵션으로, 그 수송 기록에 메시지를 매핑하고, 자체 키와 헤더를 사용합니다.</p>
</blockquote>
<h2 id="retries-and-the-dead-letter-queue">Retries와 dead-letter 큐</h2>
<p>게시가 실패할 때 핸들러가 threw이기 때문에 TCP 연결이 거부되었거나, 출판은 <code>publishTimeout</code>보다 더 길어졌다. 릴레이는 메시지가 재개되었습니다.</p>
<ul>
<li>각 재시동은 더 이상 기다립니다: 1 s, 2 s, 4 s 등, <code>maxDelay</code> (1 분 여기에)에 넣었습니다. 각 대기는 반과 전체 값 사이에 무작위로 설정되므로, 반은 잠그기에 도착하지 않습니다.</li>
<li>각 실패는 경고로 기록됩니다, 시도 번호와 다음 것의 앞에 대기.</li>
<li><code>retry.attempts</code> 실패 (10 여기에) 후, 메시지는 <code>exhausted</code> 이유와 모든 시도의 오류와 죽은 letter 테이블에 이동합니다.</li>
<li><code>NonRetryableMessageError</code>는 retries를 건너 뛰습니다. 메시지는 거부 한 한 번에 죽은 자입니다. 그래서 옵션 <code>retry.retryIf(error, attempt, message)</code> 함수가 <code>false</code>를 반환하는 오류가 있습니다. 여러 핸들러가 실패할 때, 메시지는 그들 threw <code>NonRetryableMessageError</code>의 모든 경우에만 거부됩니다. 그렇지 않으면, 성공한 핸들러가 건너 뛰고 있으며, 영구적 인 실패만 한 번 거부됩니다.</li>
<li><code>@OnOutboxMessage()</code> 핸들러가 검색되지 않은 항목은, 죽은 - lettered. 롤링 배포 중에, 오래된 인스턴스의 릴레이는 새로운 버전 핸들만 주제를 볼 수 있습니다.</li>
<li>죽은 lettered 메시지는 더 이상 키가 다시 유지되지 않습니다 : 그 키가없는 나중에 메시지가 출판됩니다. 당신이 그것을 사용하지 않을 것이라는 점을 <code>retry</code> 크기.</li>
</ul>
<p>재고 핸들러는 충분히 주식이 없을 때 <code>NonRetryableMessageError</code>를 던집니다. Retrying은 주식을 만들지 않습니다. 그래서 메시지는 죽은 렛터 테이블에 직진합니다. 사람이 무엇을 결정할 수 있습니다.</p>
<p><code>OutboxDeadLetters</code> 목록, 검사, 수표 및 도둑질 죽은 편지. 패키지는 HTTP 경로를 마운트하지 않습니다, 그래서 자신의 감시 뒤에 노출. 동일한 컨트롤러는 <code>OutboxMetrics</code> 서비스에서 아웃 박스의 통계를 다음 섹션에 내장합니다.</p>
<pre data-lang='typescript title="outbox-admin/outbox-admin.controller"'><code>import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { OutboxDeadLetters } from '@nestjs/outbox';
import { AdminGuard } from './admin.guard.js';
import { OutboxMetrics } from './outbox-metrics.service.js';

@Controller('admin/outbox')
@UseGuards(AdminGuard)
export class OutboxAdminController {
  constructor(
    private readonly outboxDeadLetters: OutboxDeadLetters,
    private readonly outboxMetrics: OutboxMetrics,
  ) {}

  @Get('dead-letters')
  list(@Query('topic') topic?: string) {
    return this.outboxDeadLetters.list({ topic });
  }

  @Post('dead-letters/:id/requeue')
  @HttpCode(HttpStatus.OK)
  async requeue(@Param('id') id: string) {
    return { requeued: await this.outboxDeadLetters.requeue(id) };
  }

  @Delete('dead-letters/:id')
  async purge(@Param('id') id: string) {
    return { purged: await this.outboxDeadLetters.purge(id) };
  }

  @Get('stats')
  stats() {
    return this.outboxMetrics.snapshot();
  }
}</code></pre>
<pre data-lang='typescript title="outbox-admin/admin.guard"'><code>import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { createHash, timingSafeEqual } from 'node:crypto';

type HttpRequest = { headers: Record&lt;string, string | string[] | undefined&gt; };

/** Placeholder: protect these routes with your application's real authorization. */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest&lt;HttpRequest&gt;();
    const token = process.env.ADMIN_TOKEN;
    const given = request.headers['x-admin-token'];
    return !!token &amp;&amp; typeof given === 'string' &amp;&amp; sameSecret(given, token);
  }
}

/** Compares in constant time, so response times don't give the token away. */
function sameSecret(given: string, expected: string): boolean {
  const digest = (value: string) =&gt; createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>AdminGuard</code>은 위주자입니다. Dead Letter는 전체 페이로드, 고객 데이터 포함을 포함하므로 애플리케이션의 실제 승인으로이 경로를 보호합니다. <a href="#/security/authorization">↗ authorization</a></p>
</blockquote>
<p><code>requeue()</code>은 신선한 재량 예산과 같은 ID로 아웃 박스에 죽은 편지를 이동합니다. 이미 처리 된 소비자는 자신의 inbox를 통해 건너 뛰고 있습니다. 그래서 당신이 재주, 재고 주문의 수신 후 두 번째 확인 이메일을 보내지 않고 주식을 예약. <code>requeue()</code> 및 <code>purge()</code>는 또한 ids의 배열을 받아 들일 수 있습니다, 또는 <code>topic</code>, <code>key</code> 또는 <code>failedBefore</code>에 의해 필터. 빈 필터를 거부; <code>all: true</code>을 통과하여 모든 죽은 문자를 대상으로합니다.</p>
<h2 id="run-several-instances">여러 인스턴스를 실행합니다.</h2>
<p>순서 API의 모든 인스턴스는 동일한 테이블에 대한 릴레이를 실행, 어떤 호스트의 수. 데이터베이스는 누가 무엇을 얻는 결정:</p>
<ul>
<li><strong>Claims.</strong> 릴레이는 <code>lease</code> (30 s)에 <code>lease</code>을 작성하여 메시지의 배치를 주장하며, 해당 청구에 대한 임의 토큰이 있습니다. 클레임은 상점의 주장 자물쇠에서 회전, <code>SKIP LOCKED</code>는 연속으로 통과 다른 릴레이는 쓰기, 그래서 두 개의 릴레이는 같은 메시지를 얻을 수 없습니다. 그들은 병렬에 배치를 게시.</li>
<li><strong>Fencing.</strong> 나중에 메시지 (출판, 재조정, 죽은-자중)에 대한 모든 글은 임대 토큰을 제시해야하므로 임대가 끝난 릴레이의 작업을 과도하게 쓸 수 없습니다.</li>
<li><strong>인스턴스를 통해 주문.</strong> 키의 메시지는 거래가 진행되는 순서로 이동하여, 어느 쪽이 추가됨: <code>add()</code>은 동일한 키가 턴을 추가하는 트랜잭션을 만듭니다. keyed 메시지를 단축할 수 있는 거래를 계속하세요.</li>
<li><strong>Exactly-once 예약.</strong> 두 가지 배송은 같은 시간에 실행되는 동일한 메시지, 다른 인스턴스에서, inbox의 기본 키에 충족: 두 번째는 첫 번째 거래에 대한 대기, 다음 handler를 건너 뛰는 경우 그것을 약속.</li>
<li><strong>Crashes.</strong> 예를 들어 임대를 유지하면서 죽으면, 해당 메시지는 다른 인스턴스에 의해 한 번의 임대가 만료됩니다. 게시 후 사망했지만 녹음하기 전에 메시지가 두 번째로 출판되고 소비자의 inboxes는 중복을 떨어 뜨립니다. 아무것도는 인스턴스와 손실되지 않습니다. 아무것도 그것에 살고 있기 때문에 : 메시지는 데이터베이스에서 행입니다.</li>
<li>임대 예산. 릴레이는 <code>lease</code>의 <code>publishTimeout</code> (10 s) 미만으로 게시를 시작하지 않았습니다. 대신 배치의 나머지를 해제합니다. <code>publishTimeout</code>을 <code>lease</code> 아래에서 잘 유지하십시오.</li>
<li>시계. Leases는 릴레이의 시계를, 그래서 <code>lease</code> 안에 NTP, 잘 동기화된 주인의 시계를 지킵니다.</li>
<li><strong>API 전용 인스턴스.</strong> <code>OUTBOX_RELAY=off</code>로 인스턴스를 시작해서 메시지가 생성되지 않고 생성합니다. <code>notify()</code>는 메시지가 추가된 인스턴스의 릴레이만 깨어나며, 릴레이 인스턴스는 한 <code>pollInterval</code> 내에서 메시지를 전달합니다.</li>
<li><strong>릴레이 전용 노동자.</strong> 역도 작동합니다. worker는 <code>NestFactory.createApplicationContext(AppModule)</code>과 HTTP 서버가 API 인스턴스가 추가되는 것을 게시하지 않았습니다. 릴레이의 poll 타이머는 폐쇄 후크가 그것을 멈추기까지 살아가는 과정을 유지합니다.</li>
</ul>
<p>Graceful 폐쇄 필요 폐쇄 걸이:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // On SIGTERM the relay stops claiming, finishes in-flight publishes and releases its leases.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p><code>SIGTERM</code>에서 릴레이는 주장하고 가장 <code>publishTimeout</code>에서 각을 위해 in-flight 출판을 기다리고 있습니다. 그런 다음 메시지에 임대를 해제하면 청구되었지만 시작되지 않았습니다. 그래서 다른 인스턴스는 임대를 기다리는 대신 한 번에 가져갈 수 있습니다. <code>onModuleDestroy()</code>에서 <code>ClientsModule</code> 이전에는 <code>onApplicationShutdown()</code>에서 TCP 클라이언트를 닫습니다.</p>
<p>아웃 박스를 보시려면 <code>OutboxEvents</code>을 구독하고 <code>relay.stats()</code>를 읽으십시오.</p>
<pre data-lang='typescript title="outbox-admin/outbox-metrics.service"'><code>import { Injectable, type OnModuleInit } from '@nestjs/common';
import { OutboxEvents, OutboxRelay } from '@nestjs/outbox';

@Injectable()
export class OutboxMetrics implements OnModuleInit {
  readonly counters = { published: 0, retried: 0, deadLettered: 0, leaseLost: 0 };
  /** Time from add() to a successful publish, for the latest message. */
  lastPublishLagMs = 0;

  constructor(
    private readonly outboxEvents: OutboxEvents,
    private readonly outboxRelay: OutboxRelay,
  ) {}

  onModuleInit() {
    this.outboxEvents.events$.subscribe((event) =&gt; {
      switch (event.type) {
        case 'published':
          this.counters.published++;
          this.lastPublishLagMs = Date.now() - event.message.createdAt;
          break;
        case 'retry-scheduled':
          this.counters.retried++;
          break;
        case 'dead-lettered':
          this.counters.deadLettered++;
          break;
        case 'lease-lost':
          this.counters.leaseLost++;
          break;
      }
    });
  }

  async snapshot() {
    // pending, ready, leased, deadLetters, lagMs (how long the longest-waiting message has waited)...
    const stats = await this.outboxRelay.stats();
    return { ...stats, ...this.counters, lastPublishLagMs: this.lastPublishLagMs };
  }
}</code></pre>
<p><code>relay.stats()</code>는 <code>lagMs</code>를보고, 가장 긴 메시지를 보내는 방법은 기다렸다. 다운스트림이 다운된 동안 성장하며, <code>deadLetters</code>와 함께 경고할 수 있는 번호를 만들어 줍니다. <code>delay</code>로 예정된 메시지는 발생될 때까지 계산하지 않습니다. <code>published</code> 이벤트는 메시지를 전달하므로 <code>Date.now() - message.createdAt</code>는 최종 게시 지연입니다. <code>OutboxEvents</code>는 4 개의 이벤트를 <code>switch</code> 카운트를 방출합니다. <code>lease-lost</code>는 또 다른 릴레이가 메시지가 발생하면서이 한 번 게시 된 것을 의미하므로 메시지는 두 번 소비자에게 도달 할 수 있습니다. <code>OutboxAdminController</code>, <code>AdminGuard</code> 및 <code>OutboxMetrics</code>를 <code>OutboxAdminModule</code>에 등록하십시오.</p>
<p>각 이벤트는 <a href="https://nodejs.org/api/diagnostics_channel.html">node:diagnostics_channel</a> 채널, <code>nestjs:outbox:published</code> 등에서 발행됩니다. Tracing 및 메트릭 라이브러리는 어떤 Nest 코드없이 사람들을 구독 할 수 있으며, 프로세스의 모든 Nest 애플리케이션을 볼 수 있습니다.</p>
<p>가입자 내부의 오류를 배치합니다. RxJS와 <code>diagnostics_channel</code> 둘 다 구독자의 오류를 uncaught 예외로 재화합니다. 이는 프로세스를 중지합니다. 릴레이는 이미 그 후에 메시지의 outcome를 저장했습니다, 그래서 메시지 자체는 안전합니다.</p>
<p>예를 들어 애플리케이션은 PostgreSQL 서버의 이 섹션을 실행합니다. 두 개의 릴레이는 20 주문, 세 개의 인스턴스 (API-only 중 하나)를 공유하고 12 주문을 한 번 게시하고 주문의 이벤트를 주문한 후 동일한 키에 다른 인스턴스의 잠금을 기다리는 거래, 임대를 들고있는 경우, 우아한 폐쇄.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p><code>analytics</code> 서비스용 주문 API 및 <code>analytics</code>용 <code>store</code> 두 개의 데이터베이스를 만들고 각 서비스 자체 마이그레이션을 적용합니다. 주문 API의 테이블과 제품을 <a href="#/reliability/outbox#prerequisites">Prerequisites</a>에서 만들고 <code>analytics</code> 서비스의 <code>order_events</code>를 만듭니다.</p>
<p><code>analytics</code>에서 <code>analytics</code> 서비스 (TCP 포트 4001)를 시작하고, API의 환경에서 <code>ADMIN_TOKEN=s3cret</code>와 <code>store</code>에서 주문 API (포트 3000)를 시작합니다. <code>store</code>를 등록하고 <code>store</code>는 첫 번째 시작에 스키마를 만듭니다.</p>
<pre data-lang="bash"><code>[Nest] 52654  - 09/30/2026, 6:45:43 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 52654  - 09/30/2026, 6:45:43 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.
[Nest] 52743  - 09/30/2026, 6:45:59 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 52743  - 09/30/2026, 6:46:00 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>주문하기:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":2}]}'
{"id":"07fafff6-9892-4298-aeef-dc2c3d5d6bf5","userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":2,"price":2499}],"total":4998,"status":"placed"}</code></pre>
<p>API의 로그는 두 개의 in-process 핸들러를 보여줍니다.</p>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:46:07 PM     LOG [MailerService] Order confirmation for 07fafff6-9892-4298-aeef-dc2c3d5d6bf5 sent to user-42
[Nest] 52743  - 09/30/2026, 6:46:07 PM     LOG [StockReservationHandler] Reserved stock for order 07fafff6-9892-4298-aeef-dc2c3d5d6bf5</code></pre>
<p>분석 서비스 로그는 TCP 소비자를 보여줍니다.</p>
<pre data-lang="bash"><code>[Nest] 52654  - 09/30/2026, 6:46:07 PM     LOG [OrderStatsService] Order 07fafff6-9892-4298-aeef-dc2c3d5d6bf5 placed, revenue is now 4998</code></pre>
<p>알 수없는 제품에 대한 주문은 트랜잭션 내부의 유효성을 실패합니다. 응답은 <code>400</code>이며, 아무것도 아웃 박스에 도달하지 않습니다.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-42","items":[{"productId":"catnip-mouse","quantity":1}]}'
{"message":"Unknown product \\"catnip-mouse\\"","error":"Bad Request","statusCode":400}</code></pre>
<p>지금 순서 2개의 부대는 주식에 있는 1개가 있는 쓰레기를 덩어리 (<code>clumping-litter-10l</code>)의, 자루에 넣습니다. API는 재고가 비동기적으로 예약되기 때문에 순서를 받아들입니다. 확인 이메일이 나옵니다. 예약은 첫 번째 시도에서 치명적입니다.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-7","items":[{"productId":"clumping-litter-10l","quantity":2}]}'
{"id":"bf4b8bb3-fd47-4c03-9650-ee991cce3dbe","userId":"user-7","items":[{"productId":"clumping-litter-10l","quantity":2,"price":1599}],"total":3198,"status":"placed"}</code></pre>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:46:15 PM     LOG [MailerService] Order confirmation for bf4b8bb3-fd47-4c03-9650-ee991cce3dbe sent to user-7
[Nest] 52743  - 09/30/2026, 6:46:15 PM    WARN [OutboxRelay] Dead-lettered order.placed 01a0f335-aae8-7027-b795-ca9dab21e44d after 1 attempt(s) (rejected): NonRetryableMessageError: Not enough stock for "clumping-litter-10l" (order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe)</code></pre>
<p>죽은 letter 큐를 검사합니다. <code>x-admin-token</code> 헤더없이, 가드 답변 <code>403</code> :</p>
<pre data-lang="bash"><code>$ curl localhost:3000/admin/outbox/dead-letters -H 'x-admin-token: s3cret'</code></pre>
<pre data-lang="json"><code>[
  {
    "id": "01a0f335-aae8-7027-b795-ca9dab21e44d",
    "topic": "order.placed",
    "payload": {
      "id": "bf4b8bb3-fd47-4c03-9650-ee991cce3dbe",
      "items": [{ "price": 1599, "quantity": 2, "productId": "clumping-litter-10l" }],
      "total": 3198,
      "status": "placed",
      "userId": "user-7"
    },
    "headers": {},
    "key": null,
    "createdAt": 1790786775784,
    "attempts": 1,
    "lastError": "NonRetryableMessageError: Not enough stock for \\"clumping-litter-10l\\" (order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe)",
    "history": [
      {
        "at": 1790786775809,
        "error": "NonRetryableMessageError: Not enough stock for \\"clumping-litter-10l\\" (order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe)",
        "attempt": 1,
        "transport": "local"
      }
    ],
    "reason": "rejected",
    "failedAt": 1790786775809
  }
]</code></pre>
<p>페이로드는 <code>jsonb</code>로 저장되어 자신의 키 주문을 유지하므로 추가 된 것보다 다른 주문의 열쇠로 돌아 왔습니다.</p>
<p>재주, 그 다음 메시지가 다시 제출:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/store -c "UPDATE products SET in_stock = in_stock + 5 WHERE id = 'clumping-litter-10l'"
UPDATE 1
$ curl -X POST localhost:3000/admin/outbox/dead-letters/01a0f335-aae8-7027-b795-ca9dab21e44d/requeue \\
    -H 'x-admin-token: s3cret'
{"requeued":1}</code></pre>
<p>예약은 진행합니다. 이메일 핸들러의 inbox는 이미이 메시지 ID를 가지고 있으므로 두 번째 이메일이 전송되지 않습니다.</p>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:46:24 PM     LOG [StockReservationHandler] Reserved stock for order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe</code></pre>
<p>마지막으로 <code>Ctrl+C</code>과 분석 서비스를 중지 한 다음 주문하고 취소하십시오.</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"id":"908139a7-2bab-4dd8-988a-bdde8c087074","userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":1,"price":2499}],"total":2499,"status":"placed"}
$ curl -X POST localhost:3000/orders/908139a7-2bab-4dd8-988a-bdde8c087074/cancel
{"id":"908139a7-2bab-4dd8-988a-bdde8c087074","userId":"user-42","items":[{"price":2499,"quantity":1,"productId":"salmon-kibble-2kg"}],"total":2499,"status":"cancelled"}
$ curl localhost:3000/admin/outbox/stats -H 'x-admin-token: s3cret'
{"pending":2,"ready":0,"leased":0,"deadLetters":0,"oldestDueAt":1790786821554,"lagMs":3351,"inFlight":0,"published":5,"retried":3,"deadLettered":1,"leaseLost":0,"lastPublishLagMs":62}</code></pre>
<p>두 분석 메시지는 종료됩니다. <code>lagMs</code>은 정전이 지속되고 <code>retried</code>는 실패한 시도를 조사합니다. <code>ready</code>는 0: 배치는 다음 재시를 기다리고 있으며, 취소는 시작하지만, 그 뒤에는 열쇠를 공유하기 때문에. API는 각 실패한 시도를 기록합니다:</p>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:47:01 PM    WARN [OutboxRelay] Retrying analytics.order.placed 01a0f336-5db2-72ad-80c8-17c07908dfa1 in 546ms (attempt 1 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4001
[Nest] 52743  - 09/30/2026, 6:47:02 PM    WARN [OutboxRelay] Retrying analytics.order.placed 01a0f336-5db2-72ad-80c8-17c07908dfa1 in 1617ms (attempt 2 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4001
[Nest] 52743  - 09/30/2026, 6:47:04 PM    WARN [OutboxRelay] Retrying analytics.order.placed 01a0f336-5db2-72ad-80c8-17c07908dfa1 in 2084ms (attempt 3 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4001</code></pre>
<p>분석 서비스를 다시 시작하십시오. 다음 재시에서는 릴레이가 배치를 게시 한 다음 취소. 수익은 그 기억에없는 서비스 데이터베이스에 살고 있기 때문에, 어디에서까지 선택 :</p>
<pre data-lang="bash"><code>[Nest] 53368  - 09/30/2026, 6:47:29 PM     LOG [OrderStatsService] Order 908139a7-2bab-4dd8-988a-bdde8c087074 placed, revenue is now 10695
[Nest] 53368  - 09/30/2026, 6:47:29 PM     LOG [OrderStatsService] Order 908139a7-2bab-4dd8-988a-bdde8c087074 cancelled, revenue is now 8196</code></pre>
<h2 id="testing">테스트</h2>
<p>e2e 테스트에서 PostgreSQL을 <a href="https://pglite.dev">PGlite</a> 및 실제 마이그레이션으로 실행하고, poll 루프를 꺼리고, 릴레이를 직접 구동합니다. <code>relay.runOnce()</code>는 1개의 배치를 주장하고, 배치가 행해질 때 해결합니다:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { PGlite } from '@electric-sql/pglite';
import { getDrizzleToken } from '@nestjs/drizzle';
import { Outbox, OutboxRelay } from '@nestjs/outbox';
import { Test, type TestingModule } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import { of } from 'rxjs';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_SERVICE, AppModule } from '../src/app.module.js';
import { MailerService } from '../src/notifications/mailer.service.js';
import { OrdersService } from '../src/orders/orders.service.js';

describe('OrdersService (outbox)', () =&gt; {
  const client = new PGlite(); // PostgreSQL, in-process
  const db = drizzle({ client });
  const mailer = { sendOrderConfirmation: vi.fn() };
  const analytics = { emit: vi.fn(() =&gt; of(undefined)) };
  let moduleRef: TestingModule;
  let orders: OrdersService;
  let relay: OutboxRelay;

  beforeAll(async () =&gt; {
    // Your migrations: the order tables. The outbox's store creates its schema in init().
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    process.env.OUTBOX_RELAY = 'off'; // no poll loop: the test drives the relay
    moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db) // the outbox's store runs on it too
      .overrideProvider(MailerService)
      .useValue(mailer)
      .overrideProvider(ANALYTICS_SERVICE)
      .useValue(analytics)
      .compile();
    await moduleRef.init();
    orders = moduleRef.get(OrdersService);
    relay = moduleRef.get(OutboxRelay);
  });

  afterAll(async () =&gt; {
    await moduleRef.close();
    await client.close();
  });

  it('publishes order events only after the order commits', async () =&gt; {
    const order = await orders.placeOrder({ userId: 'user-42', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });
    expect(mailer.sendOrderConfirmation).not.toHaveBeenCalled();

    await relay.runOnce(); // claim and publish one batch

    expect(mailer.sendOrderConfirmation).toHaveBeenCalledWith(order);
    expect(analytics.emit).toHaveBeenCalledWith(
      'analytics.order.placed',
      expect.objectContaining({ key: order.id, payload: order }),
    );
    expect(await relay.stats()).toMatchObject({ pending: 0, deadLetters: 0 });
  });

  it('publishes nothing when the transaction rolls back', async () =&gt; {
    const outbox = moduleRef.get(Outbox);
    const add = outbox.add.bind(outbox);
    vi.spyOn(outbox, 'add').mockImplementationOnce(async (tx, messages) =&gt; {
      await add(tx, messages); // the messages are written...
      throw new Error('Connection terminated unexpectedly'); // ...then the transaction fails
    });

    await expect(
      orders.placeOrder({ userId: 'user-42', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] }),
    ).rejects.toThrow('Connection terminated unexpectedly');

    expect(await relay.stats()).toMatchObject({ pending: 0 });
    expect(await relay.runOnce()).toMatchObject({ claimed: 0 });
  });
});</code></pre>
<ul>
<li>아웃 박스, 그 상점, 마이그레이션 및 처리 파견은 실제적입니다. 사서함 및 분석 클라이언트는 짚입니다.</li>
<li>데이터베이스 <code>DrizzleModule</code> 등록을 무시하면 토큰 <code>getDrizzleToken()</code>가 PGlite로 돌아갑니다. 상점의 공장은 동일한 토큰을 주입하므로 주문 및 아웃 박스는 데이터베이스를 공유하며 생산의 풀을 공유하고 저장은 모듈이 초기화 될 때 스키마를 만듭니다. 모듈은 여전히 <code>pg</code> 풀을 열 수 있으며 결코 연결하지 않습니다.</li>
<li>롤백 테스트는 <code>outbox.add()</code>이 메시지를 작성하고 트랜잭션을 실패합니다. 주문과 그 메시지는 함께 사라지고 <code>runOnce()</code>는 주장하지 않습니다.</li>
<li>배전 및 임대 만료와 같은 시간에 따라되는 행동은 <code>Date.now()</code>을 <code>vi.spyOn(Date, 'now')</code>로 이동합니다. 릴레이는 그 자체와 상점을 위해 시간, 그리고 진짜 타이머가 소켓과 HTTP를 위해 실행을 유지.</li>
<li>PGlite는 단일 연결이 있으므로 거래가 한 번에 실행됩니다. PostgreSQL 서버에 대한 인스턴스 사이의 인종을 테스트, 예를 들어 여러 인스턴스에 대한 같은 주요 버전. <a href="#/reliability/outbox#run-several-instances">↗ several instances</a></li>
<li>테스트에서 아웃 박스를 유지하려면 저장소를 교체하십시오 : <code>overrideProvider(PostgresOutboxStore).useValue(new InMemoryOutboxStore())</code>. 일반 인스턴스는 자체를 등록하지 않습니다. 그래서 아웃 박스는 내부 메모리 저장소로 돌아갑니다. 그리고 상점의 스키마가 생성되지 않습니다. 그것은 당신의 드리 즐거움 거래에 가입 할 수 없습니다, 비록: 롤링 백 메시지는 여전히 출판, 그리고 상점은 당신의 거래를 얻을 첫 번째 시간을 경고 로그.</li>
</ul>
<h2 id="delivery-guarantees">납품 보증</h2>
<p>전체 보증은 적어도 한 번, 소비자 inboxes가 중복을 흡수.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Outcome</th>
</tr>
</thead>
<tbody><tr>
<td>주문 거래 롤을 다시</td>
<td>메시지가 존재하지 않고 결코 출판되지 않습니다.</td>
</tr>
<tr>
<td>주문 거래가 커밋합니다.</td>
<td>결국, 또는 그 오류 역사와 죽음의</td>
</tr>
<tr>
<td>주장 후 릴레이 다이</td>
<td>다른 인스턴스에 의해 게시되면 임대가 만료됩니다.</td>
</tr>
<tr>
<td>녹음하기 전에, 출판 후 릴레이 다이</td>
<td>두 번 게시. Inboxes는 중복을 떨어뜨립니다</td>
</tr>
<tr>
<td>출판 또는 핸들러가 실패합니다.</td>
<td>백오프로, 그 후 죽은 (<code>exhausted</code>)</td>
</tr>
<tr>
<td>출판 또는 핸들러의 <code>publishTimeout</code></td>
<td>실패한 시도로 계산, <code>ctx.signal</code> 낙관. 실행을 유지하는 무시하는 핸들러; 동일한 프로세스의 재스트는 그것을 기다립니다</td>
</tr>
<tr>
<td><code>NonRetryableMessageError</code>, 또는 <code>retryIf</code> 반환 <code>false</code></td>
<td>한 번에 Dead-lettered를 설명합니다 (<code>rejected</code>).</td>
</tr>
<tr>
<td><code>key</code>을 공유하는 메시지가</td>
<td>그들은 추가 된 순서에 게시. 재시찰 메시지는 키의 나머지를 기록</td>
</tr>
<tr>
<td>메시지가 죽은 자로</td>
<td>그 열쇠는 막히지 않습니다, 그래서 그 열쇠가 그것을 가지고 나중에 메시지</td>
</tr>
<tr>
<td>TCP, Redis 또는 핵심 NATS 수송</td>
<td>"Published"는 프로세스를 왼쪽으로 의미합니다. 그 메시지가 잃은 후 소비자 충돌</td>
</tr>
</tbody></table>
<p>키 내에서 주문은 저장이 메시지가 번호가 표시된 순서이며, id는 인스턴스의 시계와 시계와 다릅니다. PostgreSQL은 트랜잭션을 동시에 실행하므로 저장소는 같은 키가 회전으로 메시지를 추가하는 트랜잭션을 만들고, 숫자는 다음과 같은 명령을 실행합니다 (당신의 데이터베이스에서 메시지를 유지하십시오). <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>데이터베이스에 저장을 등록, 데이터베이스 서버: <code>PostgresOutboxStore</code>, <code>MySqlOutboxStore</code>, 또는 하나 (점수 계약). 인스턴스 자체에 아웃 박스를 유지하지 마십시오. 메모리 또는 디스크에서 SQLite와 같은 파일 데이터베이스에서 : 작업이 교체 될 때 컨테이너의 파일 시스템가 멀리 이동, 그리고 게시하지 않은 모든 메시지가 그것으로 간다. 생산 가드은 상점없이 시작을 거부합니다. <code>allowInMemoryStorage</code> 만 설정하면 메시지가 잃을 수 있습니다. <a href="#/reliability/outbox#the-store-contract">↗ The store contract</a></li>
<li>새로운 버전이 시작되기 전에 상점의 마이그레이션을 적용, <code>npx @nestjs/outbox migrate</code> 또는 마이그레이션 도구, 그리고 <code>npx @nestjs/outbox status</code>와 CI에서 확인. <code>NODE_ENV=production</code>로, 상점은 시작에 기인하지 않습니다 : 대신 실패 한 스키마.</li>
<li>PostgreSQL에서 READ COMMITTED의 데이터베이스의 기본 격리 수준을 유지하고, 기본값: 저장소는 시작에서 더 엄격한 것을 거부합니다.</li>
<li><code>lagMs</code> 및 <code>deadLetters</code>에서 <code>relay.stats()</code>, <code>dead-lettered</code> 이벤트에서 <code>OutboxEvents</code> 또는 <code>nestjs:outbox:dead-lettered</code> 진단 채널에서 경고.</li>
<li><code>retry</code>을 얼마나 긴 다운스트림까지 내려갈 수 있습니다. 패키지 기본은 20 시도, 총 30 ~ 60 분. 이 튜토리얼의 10 시도는 1 분에 캡핑을 2 ~ 4 분 후에, 그리고 그 후에 중요한 나중에 메시지는 죽은 lettered 것을 가지고.</li>
<li><code>consumer</code> 이름을 안정 유지하십시오. Inbox 항목은 그에 의해 키워져 있으므로 <code>consumer</code>은 새로운 모든 과거 메시지를 볼 수 있습니다.</li>
<li>Prune inboxes. 아무것도 당신을 위해 <code>OutboxInbox.prune()</code>을 호출하지 않습니다. 예를 들어 <code>inbox.prune('30d')</code>에서 실행, 어떤 redelivery보다 더 이상 창, requeues 포함. <a href="#/application/task-scheduling#declarative-cron-jobs">↗ cron job</a></li>
<li>핸들러가 <code>publishTimeout</code>보다 짧은 유지하고 <code>ctx.signal</code>를 호출하여 그들이 만듭니다. 느린 핸들러는 실패한 시도로 계산합니다. 임대는 확장되지 않습니다.</li>
<li><code>app.enableShutdownHooks()</code>을 호출하므로, 수신된 메시지 대신 릴레이를 배수합니다. <code>DrizzleModule</code>는 <code>onApplicationShutdown()</code>에서 그 후에 풀을 종료합니다.</li>
<li>죽은 경로를 보호. 그들은 전체 페이로드를 노출.</li>
<li>버전의 페이로드. 이전 릴리스에 의해 추가 된 메시지는 배포 후 여전히 전달 될 수 있습니다.</li>
<li>각 명령한 스트림을 자신의 키로 제공, 다른 운송에 대한 메시지 사이에 키를 공유하지 않습니다.</li>
<li><code>outbox.add()</code>을 짧은 호출하는 거래를 유지. per-key lock은 같은 키가 턴을 갖는 트랜잭션을 만듭니다. Prisma의 대화 형 거래 시간은 기본적으로 5 초 후에 ( 클라이언트에 <code>transactionOptions</code>, 또는 전화 당).</li>
<li>MySQL에서 <code>outbox.add()</code>을 다시 호출하는 트랜잭션을 실행하면 deadlock (error 1213) : MySQL은 다시 돌아옵니다.</li>
<li>귀하의 요청과 릴레이 모두에 대한 연결 풀을 크기: 각 청구는 하나의 짧은 거래에 대한 연결을 보유.</li>
<li><code>concurrent: true</code>과 CI가 함께 계약한 스위트를 사용하여 자체 저장소에, 풀에, 데이터베이스 엔진과 주요 버전에 대해 프로덕션에서 실행합니다.</li>
</ul>
<h2 id="the-store-contract">상점 계약</h2>
<p><code>PostgresOutboxStore</code> 및 <code>MySqlOutboxStore</code>는 패키지의 두 개의 저장 인터페이스를 구현합니다. <code>OutboxStore</code>는 메시지와 죽은 문자, <code>OutboxInboxStore</code>는 소비자의 inboxes. 다른 데이터베이스에 대해, 자신의 프로바이더에서 그들을 구현. 각 인터페이스의 JSDoc은 그것이해야 할 것을 말한다, 그리고 각 규칙이 방지하는.</p>
<p><strong>Registration.</strong> 저장소는 <code>registerSource()</code>을 주입 가능한 <code>OutboxStorage</code>에 호출하는 정규 싱글턴 프로바이더로, 계약에 대한 그것은 구현, 이름: <code>messages</code> 및 <code>inbox</code>. <code>inbox</code> 매장을 혼자 등록할 수 있는 서비스입니다. 레지스트리는 한 번에 모양을 체크합니다 (모든 방법은 기능입니다), <code>replace: true</code>를 통과하지 않는 두 번째 등록을 거부, <code>OutboxModule</code> 초기화 될 때 잠금, 사용 저장소를 기록. 까다로운 모듈의 프로바이더, 또는 수명주기 후크가 너무 늦게 등록하고 던지기에 등록합니다.</p>
<p>등록된 것은 아무것도, outbox는 그것의 in-memory 상점에 달하고, 시작에서 이렇게 말합니다:</p>
<pre data-lang="bash"><code>[Nest] 19039  - 09/23/2026, 11:28:45 AM     LOG [OutboxModule] OutboxStorage: InMemoryOutboxStore (the default: state is lost on restart and not shared between instances)</code></pre>
<p>즉, 분실된-에-restart 단축키보다 더 많습니다. in-memory 저장소는 거래에 가입할 수 없습니다. 한 번에 <code>add()</code>을 적용하고 트랜잭션 핸들을 받게됩니다. 이 실행에서, 순서의 거래는 메시지가 추가되고 실패, 확인 이메일은 어쨌든 갔다:</p>
<pre data-lang="bash"><code>[Nest] 19039  - 09/23/2026, 11:28:45 AM    WARN [OutboxModule] InMemoryOutboxStore.add() received your transaction handle, and can't join it: the write applies at once, so a rolled-back transaction won't undo it. Register a store for your database with OutboxStorage.registerSource(). (Logged once.)
[Nest] 19039  - 09/23/2026, 11:28:46 AM     LOG [MailerService] Order confirmation for 7435d418-5d9a-48a0-b186-6cfd2e34b9f4 sent to user-7</code></pre>
<p><code>NODE_ENV=production</code>과 동일한 애플리케이션은 시작되지 않습니다 :</p>
<pre data-lang="bash"><code>Error: OutboxStorage: no store is registered for \`messages\` (OutboxStore) and \`inbox\` (OutboxInboxStore), and NODE_ENV is "production": in memory, messages and inbox records would be lost on restart and not shared between instances. Register a store on your database: PostgresOutboxStore (@nestjs/outbox/postgres), MySqlOutboxStore (@nestjs/outbox/mysql), or your own OutboxStore and OutboxInboxStore in a provider that injects OutboxStorage and calls \`storage.registerSource({ messages: this, inbox: this })\` in its constructor. Or set \`allowInMemoryStorage: true\` in the OutboxModule options to run in memory anyway.</code></pre>
<p>모듈의 옵션의 <code>allowInMemoryStorage: true</code>은 해당 상태를 잃을 수있는 단일 인스턴스를 위해 deliberate 방법입니다.</p>
<p><strong>Atomicity.</strong> 제작사, 릴레이 및 배송은 상점을 통해 서로 경주합니다. <code>add()</code>은 거래 커밋을 주문하는 핵심 메시지가 반드시 필요하며 <code>claim()</code>는 두 개의 릴레이로 메시지를 빌릴 수 없으며, 그 키의 이전 메시지가 실행되지 않아 릴레이의 나중에는 리스너가 보유하고, 하나의 메시지의 두 개의 배송은 <code>recordInbox()</code>에 충족해야 합니다. 따라서 변경된 모든 방법은 상태의 한 상태의 문, 또는 오른쪽 잠금으로 하나의 트랜잭션, 쓰기에 따라 다시 읽지 않습니다. <code>add()</code> 및 <code>recordInbox()</code>는 거래 객체를 untouched : 그들은 그것을 통해 작성해야하며 <code>OutboxTransactionRequiredError</code>과 데이터베이스 자체와 같은 아무도하지 않습니다.</p>
<p><code>@nestjs/outbox/testing</code>의 스위트로 <strong>테스트</strong>합니다. <code>outboxStoreContract()</code> 및 <code>outboxInboxStoreContract()</code>는 테스트 실행자에 대한 테스트 케이스로 계약을 반환합니다. 각 케이스는 <code>name</code> 및 <code>run()</code> 기능으로 실패를 던졌습니다. 튜토리얼의 테스트는 <code>PostgresOutboxStore</code>에 대한 드리 즐거움을 통해 실행, 당신은 당신의 것에 대해, 의 저장을 취소 테이블에 반환 기능, 당신의 거래 중 하나를 열 수있는 방법, <code>notATransaction</code>, 저장을 처리해야 거부 :</p>
<pre data-lang='typescript title="test/drizzle-outbox.store.e2e-spec"'><code>/** A store on emptied tables, built the way Nest builds it: with the database and a registry. */
async function freshStore(db: Database): Promise&lt;OutboxStoreHarness&lt;Transaction&gt; &amp; { store: PostgresOutboxStore }&gt; {
  await db.execute(sql\`TRUNCATE nest_outbox.messages, nest_outbox.dead_letters, nest_outbox.inbox RESTART IDENTITY\`);
  return {
    store: new PostgresOutboxStore({ executor: fromDrizzle(db) }, new OutboxStorage()),
    transaction: (work) =&gt; db.transaction(work),
    notATransaction: db,
  };
}

describe('PostgresOutboxStore through fromDrizzle on PGlite: the store contract', () =&gt; {
  // ...
  // The concurrency cases run too; with one connection, PGlite runs them one transaction at a time.
  for (const c of outboxStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
    it(c.name, c.run);
  }
  describe('the inbox contract', () =&gt; {
    for (const c of outboxInboxStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
      it(c.name, c.run);
    }
  });
});</code></pre>
<p><code>concurrent: true</code>은 네이티브 저장소가 실패합니다. 거래 오버랩, 릴레이가 측면에 의해 주장, 생산자와 릴레이 경주, 스탈 릴레이의 쓰기 경주, 하나의 메시지의 두 개의 배달을 경주하는 열쇠의 제작자. PGlite에서 그들은 한 번에 하나의 트랜잭션을 전달하므로, 서버에서 풀로 실행할 수 있도록, 트랜잭션이 데이터베이스 엔진과 주요 버전에서 실제로 오버랩을 실제로 오버랩으로 실행합니다. 튜토리얼은 클라이언트의 각을 통해 두 개의 스위트를 실행: PGlite에 드리기 및 PostgreSQL, TypeORM 및 Prisma PostgreSQL에, 그리고 MySQL에 드리기, <code>MySqlOutboxStore</code>에 대한. 패키지의 자체 테스트는 Drizzle, TypeORM 및 Prisma와 함께 손으로 쓴 상점에 대해 실행하여 인터페이스에 대한 저장이 전달되는 증거로 작동합니다.</p>
<p>다른 패키지의 상점은 다른 곳에서 살 수 있습니다. idempotency store는 Redis에 적합합니다. 아웃 박스의 저장소는, 그 메시지가 당신의 행에 투입해야하기 때문에 데이터베이스에 있습니다.</p>
<h2 id="using-bullmq-on-postgres-instead">대신 Postgres에서 BullMQ를 사용하는 것</h2>
<p>BullMQ 6에는 PostgreSQL 백엔드가있어 작업 테이블이 아웃 박스가 될 수 있는지 묻는 것이 공정합니다. 패키지의 연구 BullMQ 6.3.x (그 출판 코드, 라이브 실행되지 않음) 라고: 오늘.</p>
<ul>
<li><code>Queue.add()</code>은 항상 BullMQ의 자체 연결 풀에서 실행되며, autocommit 모드에서는. 백엔드 인터페이스는 연결이나 거래 유형이 없으므로 <code>add()</code>는 주문에 삽입하는 거래에 참여할 수 없습니다.</li>
<li>수은 자체는 하나의 SQL 기능, <code>bullmq.add_job(...)</code>입니다. 자신의 거래에 전화를하면 원자가 될 것입니다. 그러나 함수는 내부이며, BullMQ의 스키마 마이그레이션과의 서명 변경 및 Postgres의 글로벌 NOTIFY 잠금을 커밋으로 호출 할 모든 트랜잭션이 있습니다.</li>
<li><code>@nestjs/bullmq</code> 12.0.0은 단일 큐에 대한 Postgres 백엔드를 선택할 수 없습니다. 유일한 방법은 BullMQ의 프로세스 전체 <code>setDefaultBackendFactory()</code>입니다.</li>
</ul>
<p>필요한 것은 커서 공급 클라이언트 (그래서 작업은 순서로 커밋)에서 <code>add()</code>을 실행하는 상류 옵션이며 <code>@nestjs/bullmq</code>의 백엔드 옵션을 사용합니다. 둘 다로, 작업대는 outbox이고, BullMQ의 노동자는 주장, retries를 제공하고 간에 있는 릴레이도 놓이지 않는 실패합니다. 그 후, 이 아웃 박스를 사용 하 여 <code>queue.add(topic, payload)</code>를 호출 <code>OutboxTransport</code>에서 BullMQ에 게시 <code>jobId</code> 아웃 박스 메시지 <code>id</code>, 그래서 다시 게시 된 메시지는 여전히 존재 하는 동안 무시.</p>
<h2 id="example">예제</h2>
<p>작업 예는 37-outbox 샘플에서 사용할 수 있습니다. PostgreSQL의 순서 API는 Drizzle, 그것의 in-process 핸들러, 자체 데이터베이스를 가진 분석 마이크로서비스, 죽은 letter admin API 및 테스트. <a href="https://github.com/nestjs/nest/tree/master/sample/37-outbox">↗ 37-outbox sample</a></p>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>OutboxModule.forRoot()</code>은 이러한 옵션을 가지고 있습니다. <code>forRootAsync()</code>는 <code>transports</code> 클래스, <code>imports</code> 및 <code>isGlobal</code>를 최고 수준으로 유지하며 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> (<code>OutboxOptionsFactory</code>를 구현하는 클래스)에서 나머지는 아웃 박스에 등록합니다. 옵션 토큰은 <code>OUTBOX_MODULE_OPTIONS</code>입니다. 저장소는 옵션이 아닙니다. 데이터베이스에 메시지를 보관하기 때문에 프로바이더로 등록하십시오. 지속 시간은 밀리 초, 또는 <code>'30s'</code> 및 <code>'1m'</code>와 같은 문자열입니다. <a href="#/reliability/outbox#register-the-outbox">↗ Register the outbox</a> <a href="#/reliability/outbox#keep-messages-in-your-database">↗ Keep messages in your database</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>transports</code></td>
<td>아무도</td>
<td><code>OutboxTransport</code> 클래스 또는 인스턴스 이름을 지정합니다. <code>local</code>, <code>@OnOutboxMessage()</code> 핸들러는 내장되어 있으며 예약</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>아무도</td>
<td>수송 클래스를 내보내기하는 모듈</td>
</tr>
<tr>
<td><code>route</code></td>
<td>유일한 목적지</td>
<td><code>(message) =&gt; name</code>: 한 전송 메시지가 간다. 핸들러와 수송에 필요한, 또는 여러 운송</td>
</tr>
<tr>
<td><code>relay.enabled</code></td>
<td><code>true</code></td>
<td><code>false</code> 인스턴스에서 생산하거나 소비하는 것</td>
</tr>
<tr>
<td><code>relay.pollInterval</code></td>
<td><code>'1s'</code></td>
<td>idle이 될 때 polls 사이의 대기</td>
</tr>
<tr>
<td><code>relay.batchSize</code></td>
<td><code>100</code></td>
<td>주장 당 메시지</td>
</tr>
<tr>
<td><code>relay.lease</code></td>
<td><code>'30s'</code></td>
<td>얼마나 긴 주장은 독점</td>
</tr>
<tr>
<td><code>relay.concurrency</code></td>
<td><code>10</code></td>
<td>일괄 처리 내에서 병렬로 출판 된 중요한 그룹</td>
</tr>
<tr>
<td><code>relay.publishTimeout</code></td>
<td><code>lease</code>의 3 번째</td>
<td>느린 출판은 실패한 시도로 계산되며 <code>signal</code> aborts</td>
</tr>
<tr>
<td><code>retry.attempts</code></td>
<td><code>20</code></td>
<td>첫 번째를 포함한 총 시도는 메시지가 죽은 자로. <code>retry: 5</code>는 5 시도를 의미합니다; <code>retry: false</code>, 단일 시도</td>
</tr>
<tr>
<td><code>retry.backoff</code></td>
<td><code>'1s'</code>의 도버링을 <code>'5m'</code>, 동등 지터에</td>
<td><code>delay</code>, <code>factor</code>, <code>maxDelay</code> 및 <code>jitter</code> (<code>'equal'</code>, <code>'full'</code> 또는 <code>'none'</code>)를 가진 객체 또는 함수 <code>(attempt, error, message) =&gt; duration</code></td>
</tr>
<tr>
<td><code>retry.retryIf</code></td>
<td>모든 오류</td>
<td><code>(error, attempt, message) =&gt; boolean</code> : <code>false</code> 죽은 편지를 한 번에</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td><code>NODE_ENV=production</code> 및 등록 된 상점과 함께, 시작 실패; <code>true</code>는 어쨌든 in-memory 저장소에 실행</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>모듈을 전 세계적으로 등록합니다.</td>
</tr>
</tbody></table>
<h3 id="stores">상점</h3>
<p><code>new PostgresOutboxStore(options, outboxStorage)</code>, <code>@nestjs/outbox/postgres</code>, <code>new MySqlOutboxStore(options, outboxStorage)</code>, <code>@nestjs/outbox/mysql</code>에서, 이러한 옵션을 가져다. <code>outboxStorage</code>없이, 상점은 아무데도 등록하지 않고, 스크립트 또는 테스트를 맞습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>executor</code></td>
<td>필수 여부</td>
<td>저장이 데이터베이스에 도달하는 방법: 아래의 실행 중 하나, 같은 항목 점에서 저장소. 다른 방언의 컴파일하지 않습니다</td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_outbox'</code></td>
<td>PostgreSQL에서, 첫 번째 마이그레이션은 다음과 같은 문자, 숫자 및 밑줄을 생성하는 테이블의 스키마는, 숫자로 시작하지 않고, 대부분의 63 문자. MySQL에서 연결 데이터베이스의 테이블의 접두사 : 더 낮은 케이스 문자, 손가락 및 밑줄, 손가락으로 시작하지 않고, 대부분의 40 문자</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>을 제외한 <code>NODE_ENV=production</code></td>
<td>애플리케이션이 시작될 때 보류 마이그레이션을 적용합니다. <code>false</code>로 시작은 <code>OutboxSchemaError</code>로 실패합니다. 스키마가 뒤에 있습니다.</td>
</tr>
</tbody></table>
<p>각 executor는 데이터베이스 클라이언트를 취하며 <code>outbox.add()</code> 및 <code>processInTransaction()</code>가 있는 거래 객체의 자체 종류가 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>Executor</th>
<th>Takes</th>
<th>Transaction 객체</th>
</tr>
</thead>
<tbody><tr>
<td><code>fromDrizzle(db)</code></td>
<td>드리 노즐 데이터베이스 : PostgreSQL에서 드라이버가 어느 곳에서나; MySQL, <code>mysql2</code></td>
<td><code>tx</code>이 <code>db.transaction()</code>가 콜백을 핸디하는 것</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td><code>postgres</code>, <code>mysql</code> 또는 <code>mariadb</code>의 <code>DataSource</code></td>
<td><code>EntityManager</code>는 <code>dataSource.transaction()</code>가 콜백을 핸드, <code>QueryRunner</code>를 <code>startTransaction()</code> 후</td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>Prisma 클라이언트, <code>@prisma/adapter-pg</code>, 또는 MySQL의 <code>@prisma/adapter-mariadb</code>와 같은 드라이버 어댑터를 통해. <code>maxWait</code> (기본 <code>'10s'</code>) 및 <code>timeout</code> (기본 <code>'1m'</code>) 저장의 자체 거래를 제한</td>
<td><code>prisma.$transaction()</code>의 거래 클라이언트는 콜백을 핸즈</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>PostgreSQL 또는 MySQL 방언을 가진 <code>Kysely</code> 인스턴스</td>
<td><code>db.transaction().execute()</code>의 손이 콜백을 핸즈하는 거래</td>
</tr>
<tr>
<td><code>fromPg(pool)</code></td>
<td>PostgreSQL: 노드 포스트 <code>Pool</code> 또는 연결된 <code>Client</code></td>
<td><code>pool.connect()</code> 이후 <code>BEGIN</code>에서 클라이언트</td>
</tr>
<tr>
<td><code>fromMysql2(pool)</code></td>
<td>MySQL을 설명합니다: <code>mysql2/promise</code> 풀, 또는 연결.</td>
<td><code>pool.getConnection()</code> 이후 <code>beginTransaction()</code>와 같은 연결</td>
</tr>
</tbody></table>
<p><code>migrate()</code>의 저장 방법은 한 번에 한 번에 축거 마이그레이션을 적용, <code>migrate</code> 옵션이 말한다, 그리고 적용 된 버전으로 해결. 정적 <code>migrationSql()</code>는 SQL을 반환하고, 책가방과 <code>MySqlOutboxStore.migrationStatements()</code>는 동일한 문들을 반환합니다. 문자열당 하나. <code>schema</code>를 가져, 버전 <code>to</code>는 <code>from</code> (기본 <code>0</code>, 새로운 데이터베이스) 및 <code>to</code> (기본 : 패키지 필요)를 이동, <code>migrationSql()</code>는 <code>statementBreakpoints</code>을 너무 걸립니다. PostgreSQL의 버전 <code>0</code>에서 SQL은 데이터베이스에 CREATE 특권을 필요로 <code>CREATE SCHEMA IF NOT EXISTS</code>로 시작합니다. 누군가가 <code>schema</code>를 생성하면 그대로 남깁니다. 정적 <code>schemaVersion</code>은 패키지의 요구 사항입니다.</p>
<p>명령행, <code>npx @nestjs/outbox</code>, <code>--url</code>(기본 <code>DATABASE_URL</code>) 및 <code>--schema</code>(기본 <code>nest_outbox</code>)가 필요합니다. <code>mysql://</code> URL은 <code>MySqlOutboxStore</code>의 마이그레이션을 선택하며 <code>mysql2</code>을 설치해야 합니다.</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>무엇을 의미한다.</th>
</tr>
</thead>
<tbody><tr>
<td><code>migrate</code></td>
<td><code>migrate: true</code>이 시작될 때, 축출 마이그레이션을 적용</td>
</tr>
<tr>
<td><code>status</code></td>
<td>스키마의 버전과 패키지의 필요와 출구를 1 스코프 뒤에 인쇄</td>
</tr>
<tr>
<td><code>sql</code></td>
<td><code>migrationSql()</code>의 SQL을 <code>--from</code>에서 <code>--to</code>로 인쇄합니다. 데이터베이스가없는 PostgreSQL의 또는 <code>--dialect mysql</code>로 MySQL의. <code>--statement-breakpoints</code>는 drizzle-kit 사용자 정의 마이그레이션에 대한 진술을 분리합니다.</td>
</tr>
</tbody></table>
<p>MySQL에서는 MySQL은 MySQL의 8.4 LTS 또는 9.x 또는 MariaDB 11.4.7 이상, 또는 11.8.2 이상, 엄격한 <code>sql_mode</code>, MySQL의 기본: lax <code>sql_mode</code> 또는 이전 MariaDB를 필요로 하며, 시작을 실패합니다.</p>
<h3 id="messages-and-handlers">메시지와 핸들러</h3>
<p><code>outbox.add(tx, message)</code>로 전달된 메시지(주문 및 그 메시지가 하나에 저장됨)은 이 필드를 가지고 있습니다. <a href="#/reliability/outbox#save-the-order-and-its-messages-in-one-transaction">↗ Save the order and its messages in one transaction</a></p>
<table>
<thead>
<tr>
<th>필드</th>
<th>필수 여부</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>topic</code></td>
<td>예</td>
<td><code>route</code>과 핸들러 일치</td>
</tr>
<tr>
<td><code>payload</code></td>
<td>예</td>
<td><code>add()</code>이 실행될 때 JSON으로 직렬화됩니다.</td>
</tr>
<tr>
<td><code>key</code></td>
<td>아니요</td>
<td>주문 키: 공유 하는 메시지는 한 번에 게시, 순서 순서에서</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>아니요</td>
<td>String headers를 설명하고, 수송에 전달합니다.</td>
</tr>
<tr>
<td><code>id</code></td>
<td>아니요</td>
<td>자신의 고유 ID. 기본값은 UUIDv7입니다. 소비자는 그것을 통해 deduplicate</td>
</tr>
<tr>
<td><code>delay</code> 또는 <code>availableAt</code></td>
<td>아니요</td>
<td>지금부터 이보다 더 일찍 쌓아 올리지, 또는 시간에이 지점보다. 둘 다</td>
</tr>
</tbody></table>
<ul>
<li><code>@OnOutboxMessage(topic, options)</code>는 <code>consumer</code> (필수 : 핸들러의 <code>inbox</code>)와 <code>inbox</code> (기본 <code>true</code>; <code>false</code>는 모든 납품을 실행)의 이름을 걸립니다. 핸들 주문. 배치 처리 <a href="#/reliability/outbox#handle-orderplaced-in-process">↗ Handle order.placed in-process</a></li>
<li>핸들러의 컨텍스트는 <code>message</code>, <code>consumer</code>, <code>attempt</code>, <code>signal</code> 및 <code>processInTransaction(tx, work)</code>를 가지고 있습니다.</li>
<li><code>ClientProxyTransport(token, options)</code>는 <code>id</code>, <code>topic</code>, <code>key</code>, <code>headers</code>, <code>createdAt</code> 및 <code>payload</code> (<code>OutboxEnvelope</code>)의 봉투로 <code>topic</code>를 방출합니다. <code>toPacket(message, envelope)</code> 옵션은 <code>pattern</code> 및 <code>data</code>을 반환합니다. 분석 마이크로서비스로 게시 됨 <a href="#/reliability/outbox#publish-to-the-analytics-microservice">↗ Publish to the analytics microservice</a></li>
</ul>
<h3 id="services">서비스</h3>
<table>
<thead>
<tr>
<th>서비스 설명.</th>
<th>메서드</th>
</tr>
</thead>
<tbody><tr>
<td><code>Outbox</code></td>
<td><code>add(tx, messages)</code>, <code>notify()</code></td>
</tr>
<tr>
<td><code>OutboxRelay</code></td>
<td><code>stats()</code>: <code>pending</code>, <code>ready</code>, <code>leased</code>, <code>deadLetters</code>, <code>oldestDueAt</code>, <code>lagMs</code>, <code>inFlight</code>. <code>runOnce()</code>: <code>claimed</code>, <code>published</code>, <code>retried</code>, <code>deadLettered</code>, <code>released</code>, <code>leaseLost</code>. 또한 <code>notify()</code>, <code>start()</code> 및 <code>stop()</code></td>
</tr>
<tr>
<td><code>OutboxDeadLetters</code></td>
<td><code>list(query)</code> (<code>topic</code>, <code>key</code>, <code>limit</code>, <code>offset</code>; 최신 첫 번째), <code>get(id)</code>, <code>requeue(target)</code>, <code>purge(target)</code>. 대상은 <code>ids</code>의 id, 배열 또는 <code>ids</code>, <code>topic</code>, <code>key</code>의 <code>failedBefore</code> 또는 <code>all: true</code>에 의해 필터입니다. Retries와 죽은 letter 큐 <a href="#/reliability/outbox#retries-and-the-dead-letter-queue">↗ Retries and the dead-letter queue</a></td>
</tr>
<tr>
<td><code>OutboxInbox</code></td>
<td><code>process(consumer, id, work)</code>, <code>processInTransaction(tx, consumer, id, work)</code>, <code>prune(olderThan)</code>. <code>process</code> 방법은 <code>duplicate</code>, <code>result</code>를 <code>work</code> 랜을 해결합니다.</td>
</tr>
</tbody></table>
<h3 id="events">이벤트</h3>
<p><code>OutboxEvents.events$</code>는 각 이벤트를 방출하고 <code>node:diagnostics_channel</code> 채널에 게시합니다. 모든 탑재량에는 <code>type</code> 및 <code>message</code>가 있습니다. <a href="#/reliability/outbox#run-several-instances">여러 인스턴스를 실행합니다.</a> 가입자 내부의 충돌: RxJS와 <code>diagnostics_channel</code> 둘 다 구독자의 오류를 부정적 예외로 재발견.</p>
<table>
<thead>
<tr>
<th>이벤트</th>
<th>(주)</th>
<th>다른 필드</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>published</code></td>
<td><code>nestjs:outbox:published</code></td>
<td><code>transport</code>, <code>durationMs</code></td>
<td>메시지가 허용된 운송</td>
</tr>
<tr>
<td><code>retry-scheduled</code></td>
<td><code>nestjs:outbox:retry-scheduled</code></td>
<td><code>transport</code>, <code>error</code>, <code>attempt</code>, <code>delayMs</code></td>
<td>게시 실패를 설명하고 다시 시도 할 것입니다.</td>
</tr>
<tr>
<td><code>dead-lettered</code></td>
<td><code>nestjs:outbox:dead-lettered</code></td>
<td><code>transport</code>, <code>error</code>, <code>attempt</code>, <code>reason</code></td>
<td>메시지는 죽은 문자로 이동. 그것에 경고</td>
</tr>
<tr>
<td><code>lease-lost</code></td>
<td><code>nestjs:outbox:lease-lost</code></td>
<td>아무도</td>
<td>또 다른 릴레이는 중간 출판에 메시지를 걸었다, 그래서 두 번 게시 될 수있다</td>
</tr>
</tbody></table>
<p>죽은 편지의 <code>reason</code>는 <code>exhausted</code> (retries ran out) 또는 <code>rejected</code> (<code>NonRetryableMessageError</code> 또는 <code>retryIf</code> 반환 <code>false</code>)입니다.</p>
<h3 id="errors">오류</h3>
<p>아무도 HTTP 상태를 나타낸다. <code>OutboxError</code>은 패키지가 던지는 4의 기본 클래스이다.</p>
<table>
<thead>
<tr>
<th>오류</th>
<th>때 제기</th>
</tr>
</thead>
<tbody><tr>
<td><code>OutboxTransactionRequiredError</code></td>
<td><code>add()</code> 또는 <code>processInTransaction()</code>는 거래 핸들이 없거나, 저장은 거래가 아닌 핸들을 거부</td>
</tr>
<tr>
<td><code>OutboxPublishTimeoutError</code></td>
<td><code>relay.publishTimeout</code> (<code>timeoutMs</code>)를 공개했습니다. 실패한 시도로 계산</td>
</tr>
<tr>
<td><code>OutboxNoHandlerError</code></td>
<td>이 과정에서 <code>topic</code>에 대한 <code>@OnOutboxMessage()</code> 핸들러 없음 (<code>topic</code>). Retried</td>
</tr>
<tr>
<td><code>OutboxSchemaError</code></td>
<td><code>migrate</code>이 꺼져 있거나 실패한 경우 <code>cause</code>가 시작될 때까지 <code>schema</code>가 패키지의 마이그레이션 뒤에 있습니다. <code>schema</code>, <code>version</code> 및 <code>requiredVersion</code>로. <code>@nestjs/outbox/postgres</code> 및 <code>@nestjs/outbox/mysql</code>에서</td>
</tr>
<tr>
<td><code>NonRetryableMessageError</code></td>
<td>핸들러에서 던져 또는 재발송없이 메시지를 치우기</td>
</tr>
</tbody></table>
`,
  en: `<p><code>@nestjs/outbox</code> publishes events and messages reliably: each one is saved in the same database transaction as your data, then relayed with retries.</p>
<p>When a customer places an order at an online store for cat food and supplies, the order API saves the order and announces it with an <code>OrderPlaced</code> event. Three things react to that event: a confirmation email goes out, stock is reserved, and a separate analytics service records the sale.</p>
<p>Saving the order and publishing the event are two writes to two different systems, and no transaction spans both:</p>
<ul>
<li><strong>Save, then publish.</strong> If the process crashes or the broker is down between the two, the order exists but <code>OrderPlaced</code> is lost. The customer gets no email, the stock isn't reserved, and analytics undercounts.</li>
<li><strong>Publish, then save.</strong> If the insert fails, the customer is thanked for an order that doesn't exist.</li>
<li><strong>Retry the publish on error.</strong> A timeout after a successful send looks like a failure, so the retry sends it again and the customer gets two emails.</li>
</ul>
<p>This is the dual-write problem. <code>ClientProxy.emit()</code>, <code>EventEmitter2</code> and the CQRS <code>EventBus</code> all publish from memory, so they all have it.</p>
<p>A transactional outbox removes it by turning the event into a row. <code>Outbox.add()</code> inserts the message into an outbox table in <strong>the same database transaction as the order</strong>, so both commit or neither does. A relay then publishes committed messages. It retries failures with backoff and moves messages that never succeed to a dead-letter table. Retries mean a consumer can see a message twice, so each consumer keeps an <strong>inbox</strong> of the message ids it has processed and skips repeats.</p>
<p>In this tutorial, you'll add the outbox to the store's order API, on PostgreSQL with Drizzle:</p>
<ul>
<li><code>POST /orders</code> saves the order and its messages in one transaction.</li>
<li>Two in-process handlers send the confirmation email and reserve stock.</li>
<li>A separate analytics microservice, with a database of its own, receives order events over TCP, in order for each order.</li>
<li>Failures are retried, and a small admin API lists, requeues and purges dead letters.</li>
<li>Several instances of the API share the work safely.</li>
</ul>
<h2 id="prerequisites">Prerequisites</h2>
<ul>
<li>PostgreSQL, with <a href="https://orm.drizzle.team">Drizzle ORM</a> on the <code>pg</code> driver, registered through <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a>. The outbox's messages commit with your rows, so they live in the database your orders live in, on a database server that outlives any instance of the application. Using TypeORM, Prisma or MySQL? Follow the tutorial for what the application does: <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a> shows the store with each of them.</li>
<li><code>@nestjs/microservices</code>, for the TCP link to the analytics service in <a href="#/reliability/outbox#publish-to-the-analytics-microservice">Publish to the analytics microservice</a>.</li>
</ul>
<p>Install the package:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/outbox</code></pre>
<p>The example application, the online store's order API, keeps its products and orders in two tables of its own, which the later sections read and write. They're the example's data, not something the outbox needs: the outbox's tables belong to its store, which creates them, as <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a> shows.</p>
<p><code>products</code> is the catalog, and reserving stock for an order moves units from its <code>in_stock</code> to its <code>reserved</code>:</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Type</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>text</code></td>
<td>Primary key, such as <code>salmon-kibble-2kg</code></td>
</tr>
<tr>
<td><code>name</code></td>
<td><code>text</code></td>
<td>The display name, such as <code>Salmon kibble, 2 kg</code></td>
</tr>
<tr>
<td><code>price</code></td>
<td><code>integer</code></td>
<td>In cents</td>
</tr>
<tr>
<td><code>in_stock</code></td>
<td><code>integer</code></td>
<td>The units available to order</td>
</tr>
<tr>
<td><code>reserved</code></td>
<td><code>integer</code></td>
<td>The units held for placed orders. Defaults to <code>0</code></td>
</tr>
</tbody></table>
<p><code>orders</code> holds the orders that <code>POST /orders</code> saves:</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Type</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>text</code></td>
<td>Primary key</td>
</tr>
<tr>
<td><code>user_id</code></td>
<td><code>text</code></td>
<td>The customer who placed the order</td>
</tr>
<tr>
<td><code>items</code></td>
<td><code>jsonb</code></td>
<td>The order's lines, as a JSON array: each line's <code>productId</code>, <code>quantity</code> and unit <code>price</code> (in cents)</td>
</tr>
<tr>
<td><code>total</code></td>
<td><code>integer</code></td>
<td>In cents</td>
</tr>
<tr>
<td><code>status</code></td>
<td><code>text</code></td>
<td><code>placed</code> or <code>cancelled</code></td>
</tr>
</tbody></table>
<p>No column in either table is nullable.</p>
<p>The catalog has two products: <code>salmon-kibble-2kg</code>, at 2499 cents with 10 in stock, and <code>clumping-litter-10l</code>, at 1599 cents with one in stock.</p>
<h2 id="keep-messages-in-your-database">Keep messages in your database</h2>
<p>There's nothing to create for the outbox: no tables, entities or Prisma models. Register its store, and the store creates its own schema, <code>nest_outbox</code>, and migrates it: at startup in development and in tests, and in production with <code>npx @nestjs/outbox migrate</code>, or with <code>migrationSql()</code> in your own migrations.</p>
<p>The outbox keeps its messages, its dead letters and the consumers' inboxes in the same database as your own tables, because they must commit with your rows. Until you register a store for them, the outbox keeps them in memory: fine for a first run, but a restart loses every message that wasn't published yet, two instances don't share them, and nothing joins your transactions.</p>
<blockquote>
<p><strong>Warning</strong> With <code>NODE_ENV=production</code> and no store registered, startup fails, unless you set <code>allowInMemoryStorage: true</code>.</p>
</blockquote>
<p>On PostgreSQL, register the package's store, <code>PostgresOutboxStore</code> from <code>@nestjs/outbox/postgres</code>. It runs its SQL through the database client your application already has, so it can join your transactions, and it keeps its tables in a schema of its own. It's an ordinary provider, registered once, in the root module, next to <code>OutboxModule</code>: both are application-wide, and every <code>outbox.add()</code> in any module goes through it. The root module creates it with a factory that injects the Drizzle database and the <code>OutboxStorage</code> registry, which the store registers itself with:</p>
<pre data-lang='typescript title="app.module.ts"'><code>{
  // Messages and inbox records in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
},</code></pre>
<p><code>fromDrizzle(db)</code> is the store's <strong>executor</strong>: it runs the store's statements through your Drizzle database, whichever driver it uses, such as <code>pg</code> or PGlite. <code>fromPg(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> and <code>fromKysely(db)</code> do the same for a node-postgres pool, TypeORM, Prisma and Kysely. At startup, the module logs <code>OutboxStorage: PostgresOutboxStore</code>.</p>
<p><strong>The schema.</strong> The store keeps its tables in a schema of its own, <code>nest_outbox</code> (the <code>schema</code> option names another). On MySQL, which has no schemas, they're tables of the connection's database, with the schema's name as their prefix: <code>nest_outbox_messages</code> and so on.</p>
<table>
<thead>
<tr>
<th>Table</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>nest_outbox.messages</code></td>
<td>Each message from <code>add()</code> until it's published or dead-lettered, with its attempts and lease</td>
</tr>
<tr>
<td><code>nest_outbox.dead_letters</code></td>
<td>The messages that failed, with the reason and the error of every attempt</td>
</tr>
<tr>
<td><code>nest_outbox.inbox</code></td>
<td>The ids of the messages each consumer has processed</td>
</tr>
<tr>
<td><code>nest_outbox.migrations</code></td>
<td>The versions of the store's schema applied</td>
</tr>
</tbody></table>
<p>They belong to the store: your migrations don't create them, your ORM's schema doesn't declare them, and your own tables can't collide with them. drizzle-kit and Prisma Migrate work on the <code>public</code> schema unless told otherwise, and TypeORM on its entities' tables, so their tools leave <code>nest_outbox</code> alone.</p>
<p><strong>Migrations.</strong> The package ships the schema as versioned migrations, and the store applies them itself. With the <code>migrate</code> option, it applies the ones the schema hasn't had yet when the application starts, before the relay runs, in one transaction that holds an advisory lock: of several instances that start together, one migrates, and the others find nothing left to do. <code>migrate</code> defaults to <code>true</code>, except with <code>NODE_ENV=production</code>. So in development and in tests, the store creates its schema on the first start, and your migrations only create your own tables, here <code>products</code> and <code>orders</code>.</p>
<p>In production, apply the migrations before the new version of your application starts, as you apply your own, so that no instance changes the schema while it boots: in the middle of a rolling deploy, that would lock busy tables, and a least-privilege database user can't do it anyway. The package's command line does it from your deploy step, next to <code>npx drizzle-kit migrate</code>. It reads the database from <code>DATABASE_URL</code>, or from <code>--url</code>, and needs <code>pg</code> installed:</p>
<pre data-lang="bash"><code>$ npx @nestjs/outbox status
Schema "nest_outbox" is at version 0; this version of @nestjs/outbox needs version 1.
$ npx @nestjs/outbox migrate
Migrated schema "nest_outbox" to version 1 (applied 1).</code></pre>
<p><code>status</code> exits with 1 while the schema is behind, which makes it a check for CI. To apply the migrations with your own migration tool instead, take their SQL from <code>npx @nestjs/outbox sql</code>, or from <code>PostgresOutboxStore.migrationSql()</code> in code: the statements of every migration, one per paragraph, with the bookkeeping that records the version. Run them in one transaction, as TypeORM's and Drizzle's migrators do. With TypeORM, that's a migration of your own, next to the ones it generates for your entities:</p>
<pre data-lang='typescript title="typeorm/migrations/1790801276314-OutboxStore.ts"'><code>import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class OutboxStore1790801276314 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
    await queryRunner.query(PostgresOutboxStore.migrationSql());
  }

  // The store's migrations only ever add tables, columns and indexes: it has no down migrations.
  async down(): Promise&lt;void&gt; {}
}</code></pre>
<p>With drizzle-kit, create a custom migration, and fill the file it creates with the SQL, a <code>--&gt; statement-breakpoint</code> line between the statements: Drizzle's migrator then runs them one at a time, which PGlite requires. In code, <code>migrationSql()</code> with <code>statementBreakpoints: true</code> returns the same.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=outbox
$ npx @nestjs/outbox sql --statement-breakpoints &gt; drizzle/20261103120000_outbox/migration.sql</code></pre>
<p>On MySQL, <code>MySqlOutboxStore.migrationStatements()</code> returns the statements one per string, and a TypeORM migration runs them one per call:</p>
<pre data-lang='typescript title="typeorm/mysql-migrations/1790801276314-OutboxStore.ts"'><code>for (const statement of MySqlOutboxStore.migrationStatements()) {
  await queryRunner.query(statement);
}</code></pre>
<p>With <code>migrate</code> off, a store whose schema is behind fails the startup with an <code>OutboxSchemaError</code> that names these three ways, and fails every call the same way until the schema catches up, which it notices without a restart. Migrations only ever add tables, columns and indexes, so during a rolling deploy, the previous version of your application keeps running on the migrated schema. There are no down migrations.</p>
<p><strong>Transactions.</strong> <code>outbox.add()</code> takes your transaction, as <a href="#/reliability/outbox#save-the-order-and-its-messages-in-one-transaction">Save the order and its messages in one transaction</a> shows, and so does a handler's <code>processInTransaction()</code>: with Drizzle, the <code>tx</code> that <code>db.transaction()</code> hands its callback. The store runs its statements on that transaction, so they commit or roll back with your writes. It refuses the database itself, whose statements would commit on their own, with an <code>OutboxTransactionRequiredError</code> that says what to pass. With the other executors, pass a node-postgres client after <code>BEGIN</code> (not the pool), TypeORM's <code>EntityManager</code> from <code>dataSource.transaction()</code>, Prisma's interactive transaction client, or a Kysely transaction.</p>
<p><strong>Isolation.</strong> The store's own transactions (claims, dead-letter moves, requeues) rely on READ COMMITTED, PostgreSQL's default isolation level: at startup, the store checks the database's <code>default_transaction_isolation</code>, and fails if it's stricter. Yours may run at any level. <code>add()</code> first takes a lock per key on your transaction, so transactions that add messages with the same key take turns, and a key's messages are numbered in the order their transactions commit. Under REPEATABLE READ or SERIALIZABLE, two deliveries of one message that race to <code>processInTransaction()</code> can fail the second with a serialization error instead of skipping it as a duplicate: its handler fails, and the relay's retry finds the record.</p>
<p><strong>With TypeORM.</strong> <code>TypeOrmModule</code> takes the place of <code>DrizzleModule</code> in the root module, and the store runs on the <code>DataSource</code> it provides, through <code>fromTypeOrm()</code>:</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>{
  // Messages and inbox records in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [DataSource, OutboxStorage],
  useFactory: (dataSource: DataSource, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromTypeOrm(dataSource) }, outboxStorage),
},</code></pre>
<p>Where the tutorial passes Drizzle's <code>tx</code> to <code>outbox.add()</code>, pass the <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, and type the outbox with it. The store refuses <code>dataSource.manager</code>, whose writes would commit on their own. This is the order service with TypeORM:</p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>@Injectable()
export class OrdersService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly outbox: Outbox&lt;EntityManager&gt;,
  ) {}

  async placeOrder({ userId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
    if (!items?.length) {
      throw new BadRequestException('An order needs at least one item');
    }

    const order = await this.dataSource.transaction(async (manager) =&gt; {
      // ... price the items through manager (an unknown product throws) and build the order
      await manager.insert(OrderEntity, order);

      // The transaction's EntityManager: the message commits or rolls back with the order.
      await this.outbox.add(manager, { topic: 'order.placed', payload: order });
      return order;
    });

    this.outbox.notify(); // publish now instead of at the next poll
    return order;
  }
}</code></pre>
<p><strong>With Prisma.</strong> Pass your <code>PrismaService</code> to <code>fromPrisma()</code> in the factory, and to <code>outbox.add()</code> the transaction client that <code>prisma.$transaction()</code> hands its callback. Only that interactive form has one to pass: the array form, <code>prisma.$transaction([query1, query2])</code>, can't include an <code>outbox.add()</code>. The store refuses the client itself, whose statements would commit on their own. Its own transactions wait up to 10 seconds for a connection and run for up to a minute, longer than Prisma's defaults: the second argument of <code>fromPrisma()</code> changes that, with <code>maxWait</code> and <code>timeout</code>.</p>
<p><strong>With MySQL.</strong> For MySQL 8.4 LTS and 9.x, and MariaDB 11.4.7 and later or 11.8.2 and later, <code>@nestjs/outbox/mysql</code> has <code>MySqlOutboxStore</code>. Import the store and its executor from there: the provider is the same, and so are the options and the executors' names. This is the order API on MySQL, with Drizzle on the <code>mysql2</code> driver:</p>
<pre data-lang='typescript title="mysql/app.module"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, MySqlOutboxStore } from '@nestjs/outbox/mysql';
import { drizzle } from 'drizzle-orm/mysql2';
import { NotificationsModule } from '../notifications/notifications.module.js';
import type { Database } from './drizzle.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // A mysql2 pool on DATABASE_URL (mysql://...), whose path names the database
      useFactory: () =&gt; ({ drizzle, connection: { uri: process.env.DATABASE_URL! } }),
    }),
    OutboxModule.forRoot({ relay: { pollInterval: '1s' } }),
    NotificationsModule,
  ],
  providers: [
    {
      // Messages and inbox records in your database, in tables of their own (nest_outbox_*)
      provide: MySqlOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new MySqlOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    OrdersService,
  ],
})
export class AppModule {}</code></pre>
<p><code>fromMysql2(pool)</code>, <code>fromTypeOrm(dataSource)</code> for a data source of type <code>mysql</code> or <code>mariadb</code>, <code>fromPrisma(prisma)</code> with the <code>@prisma/adapter-mariadb</code> driver adapter (the one that serves MySQL), and <code>fromKysely(db)</code> serve the other clients. What differs from PostgreSQL:</p>
<ul>
<li><strong>Tables, not a schema.</strong> A MySQL database has no schemas, so the store keeps its tables in the connection's database, the one the URL's path names, and the <code>schema</code> option is their prefix: <code>nest_outbox_messages</code>, <code>nest_outbox_dead_letters</code> and <code>nest_outbox_inbox</code>, next to <code>nest_outbox_migrations</code> and <code>nest_outbox_locks</code>. It takes lowercase letters, digits and underscores, up to 40 characters. A connection without a database fails the startup.</li>
<li><strong>Bounded keys.</strong> Ids, topics, keys and consumer names are indexed columns of at most 255 characters, compared byte for byte: <code>order-1</code> and <code>Order-1</code> are two keys. A longer one is refused with a <code>RangeError</code>, before any statement: by <code>add()</code>, and by the inbox before it runs a handler.</li>
<li><strong>Your isolation level.</strong> Your transactions may run at REPEATABLE READ, MySQL's default, or at READ COMMITTED. A delivery that races another to <code>processInTransaction()</code> waits for it, then skips the handler as a duplicate, at either level.</li>
<li><strong>Deadlocks reach your transaction.</strong> <code>add()</code> locks a row per key in your transaction, one of 16,384 that the keys share, which the store creates when it starts: producers of two keys that share a row take turns, as producers of one key do, which slows an unrelated producer only rarely. When MySQL breaks a deadlock in your transaction (error 1213), it rolls the whole transaction back, and the store can't run your work again: the error reaches your code as your client's error, so run the transaction again. With those rows in place, two things can still cause one: three deliveries of one message that race to <code>processInTransaction()</code> while the first rolls back, and transactions of yours that take the same locks in different orders. The store's own transactions retry on deadlock by themselves.</li>
<li><strong>Migrations that aren't transactional.</strong> MySQL commits each DDL statement on its own, so <code>migrate</code> and <code>npx @nestjs/outbox migrate --url mysql://...</code> apply the statements one at a time under a lock, and a run that stopped halfway resumes where it stopped. Your own tool must send one statement per call too, as the TypeORM migration in <strong>Migrations</strong> above does, and a drizzle-kit custom migration takes <code>npx @nestjs/outbox sql --dialect mysql --statement-breakpoints</code>, since its MySQL migrator sends one statement per breakpoint.</li>
<li><strong>MariaDB.</strong> The command line reaches MariaDB through a <code>mysql://</code> URL. From MariaDB 11.6.2, whose <code>innodb_snapshot_isolation</code> is on by default, <code>add()</code> in a REPEATABLE READ transaction can fail with error 1020 when it locks a key that another transaction wrote after your transaction took its snapshot: run the transaction again, as for error 1213, or run it at READ COMMITTED. MariaDB nests JSON at most 32 levels deep, so a payload can nest at most 30 levels there, and a deeper one fails <code>add()</code> with error 4040.</li>
</ul>
<h2 id="register-the-outbox">Register the outbox</h2>
<p>Register <code>OutboxModule</code> in the root module, next to <code>DrizzleModule</code>, which registers the Drizzle database, and with the store from <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a>. The feature modules it imports are built in the next steps:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ClientProxyTransport, OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { OutboxAdminModule } from './outbox-admin/outbox-admin.module.js';

export const ANALYTICS_SERVICE = 'ANALYTICS_SERVICE';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // A pg pool on DATABASE_URL, closed in onApplicationShutdown(), after the relay drained.
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    OutboxModule.forRootAsync({
      imports: [
        ClientsModule.registerAsync([
          {
            name: ANALYTICS_SERVICE,
            useFactory: () =&gt; ({
              transport: Transport.TCP,
              options: {
                host: process.env.ANALYTICS_HOST ?? '127.0.0.1',
                port: Number(process.env.ANALYTICS_PORT ?? 4001),
              },
            }),
          },
        ]),
      ],
      transports: { analytics: ClientProxyTransport(ANALYTICS_SERVICE) },
      useFactory: () =&gt; ({
        // Each message goes to exactly one transport; \`local\` runs @OnOutboxMessage() handlers.
        route: (message) =&gt; (message.topic.startsWith('analytics.') ? 'analytics' : 'local'),
        relay: {
          enabled: process.env.OUTBOX_RELAY !== 'off',
          pollInterval: '1s',
          lease: '30s',
          publishTimeout: '10s',
        },
        retry: {
          attempts: 10,
          backoff: { delay: '1s', maxDelay: '1m' },
        },
      }),
    }),
    OrdersModule,
    NotificationsModule,
    InventoryModule,
    OutboxAdminModule,
  ],
  providers: [
    {
      // Messages and inbox records in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>ClientProxyTransport(ANALYTICS_SERVICE)</code> is a class that Nest instantiates inside <code>OutboxModule</code>, so <code>transports</code> sits next to <code>useFactory</code>, where classes go. The factory runs when the application starts and returns the rest of the options:</p>
<ul>
<li><code>transports</code> and <code>route</code>: where each message is published. The <code>local</code> transport is built in and runs <code>@OnOutboxMessage()</code> handlers in this process (<a href="#/reliability/outbox#handle-orderplaced-in-process">Handle order.placed in-process</a>). <code>ClientProxyTransport(ANALYTICS_SERVICE)</code> publishes through the TCP client that <code>ClientsModule</code> registers under that name, which is why that module is in <code>imports</code> (<a href="#/reliability/outbox#publish-to-the-analytics-microservice">Publish to the analytics microservice</a>). <code>route</code> picks exactly one transport per message.</li>
<li><code>relay</code>: the background publisher. It polls every <code>pollInterval</code>, leases what it claims for <code>lease</code>, and gives up on a single publish after <code>publishTimeout</code>. Setting <code>OUTBOX_RELAY=off</code> turns it off in API-only instances (<a href="#/reliability/outbox#run-several-instances">Run several instances</a>).</li>
<li><code>retry</code>: 10 attempts, with exponential backoff that starts at 1 second and is capped at 1 minute (<a href="#/reliability/outbox#retries-and-the-dead-letter-queue">Retries and the dead-letter queue</a>).</li>
</ul>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing <code>DATABASE_URL</code> stops the application at startup, and read the values from <code>ConfigService</code> in the factories.</p>
</blockquote>
<p>Durations are milliseconds or strings such as <code>'30s'</code> and <code>'1m'</code>. <code>OutboxModule</code> is global: <code>Outbox</code>, <code>OutboxStorage</code>, <code>OutboxRelay</code>, <code>OutboxEvents</code>, <code>OutboxDeadLetters</code> and <code>OutboxInbox</code> can be injected anywhere in the application.</p>
<h2 id="save-the-order-and-its-messages-in-one-transaction">Save the order and its messages in one transaction</h2>
<p>This is the order model:</p>
<pre data-lang='typescript title="orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
  /** Unit price in cents, copied from the catalog when the order is placed. */
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  /** In cents. */
  total: number;
  status: 'placed' | 'cancelled';
}

export class PlaceOrderDto {
  userId: string;
  items: { productId: string; quantity: number }[];
}</code></pre>
<p><code>OrdersService.placeOrder()</code> opens a Drizzle transaction, prices the items, inserts the order and adds the messages, all through the same <code>tx</code>:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { Outbox } from '@nestjs/outbox';
import type { Database, Transaction } from '../database/drizzle.js';
import { orders, products } from '../database/schema.js';
import type { Order, PlaceOrderDto } from './order.js';

@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly outbox: Outbox&lt;Transaction&gt;,
  ) {}

  async placeOrder({ userId, items }: PlaceOrderDto): Promise&lt;Order&gt; {
    if (!items?.length) {
      throw new BadRequestException('An order needs at least one item');
    }

    const order = await this.db.transaction(async (tx) =&gt; {
      // ... price the items through tx (an unknown product throws) and build the order
      await tx.insert(orders).values(order);

      // Drizzle's tx: the messages commit or roll back with the order.
      await this.outbox.add(tx, [
        { topic: 'order.placed', payload: order },
        { topic: 'analytics.order.placed', key: order.id, payload: order },
      ]);
      return order;
    });

    this.outbox.notify(); // publish now instead of at the next poll
    return order;
  }
}</code></pre>
<p><code>outbox.add()</code> takes the transaction handle first, then the message or an array of messages. With Drizzle, the handle is the <code>tx</code> that <code>db.transaction()</code> passes its callback, whose type the service gives the outbox: <code>Outbox&lt;Transaction&gt;</code>. The store inserts them through that <code>tx</code>, so the messages commit with the order, or roll back with it. The store is asynchronous, so await <code>add()</code> like any other query. Every API in the package that joins your transaction takes the handle as its first argument.</p>
<p>A few details:</p>
<ul>
<li><strong>One message per destination.</strong> Each message goes to exactly one transport. The same event goes to the in-process handlers and to the analytics service, so the service adds two messages, <code>order.placed</code> and <code>analytics.order.placed</code>, in the same transaction.</li>
<li><strong>Payloads are snapshots.</strong> <code>add()</code> serializes the payload right away, so later changes to the <code>order</code> object aren't published.</li>
<li><strong>Ids.</strong> Every message gets a time-ordered UUIDv7 <code>id</code>. Consumers deduplicate by it.</li>
<li><strong><code>notify()</code>.</strong> Nothing is published inside the transaction. After the commit, <code>notify()</code> wakes the relay. Without it, the message goes out at the next poll, up to <code>pollInterval</code> later.</li>
</ul>
<p>If anything throws inside the transaction, the order and its messages roll back together, and the relay never sees them. That includes an unknown product, a failed insert, and anything that fails after <code>add()</code>. The <a href="#/reliability/outbox#testing">Testing</a> section proves it by failing the transaction after the messages were written.</p>
<p>Pass the transaction, never the database: <code>outbox.add(this.db, message)</code> would write the message on its own, in autocommit mode, which is exactly the dual write you're removing. The store refuses it with <code>OutboxTransactionRequiredError</code>, and so does <code>add()</code> itself when it gets no handle at all.</p>
<p>Expose the service over HTTP:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { PlaceOrderDto } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  place(@Body() dto: PlaceOrderDto) {
    return this.ordersService.placeOrder(dto);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  cancel(@Param('id') id: string) {
    return this.ordersService.cancelOrder(id);
  }
}</code></pre>
<h2 id="handle-orderplaced-in-process">Handle order.placed in-process</h2>
<p>The confirmation email is a handler for <code>order.placed</code>. The mailer is a stand-in for your email provider's SDK:</p>
<pre data-lang='typescript title="notifications/mailer.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import type { Order } from '../orders/order.js';

/** Stand-in for your email provider's SDK. */
@Injectable()
export class MailerService {
  private readonly logger = new Logger(MailerService.name);

  async sendOrderConfirmation(order: Order): Promise&lt;void&gt; {
    this.logger.log(\`Order confirmation for \${order.id} sent to \${order.userId}\`);
  }
}</code></pre>
<pre data-lang='typescript title="notifications/order-emails.handler"'><code>import { Injectable } from '@nestjs/common';
import { OnOutboxMessage } from '@nestjs/outbox';
import type { Order } from '../orders/order.js';
import { MailerService } from './mailer.service.js';

@Injectable()
export class OrderEmailsHandler {
  constructor(private readonly mailerService: MailerService) {}

  // The consumer's inbox skips messages it has already handled.
  @OnOutboxMessage('order.placed', { consumer: 'order-confirmation-email' })
  async sendConfirmation(order: Order) {
    await this.mailerService.sendOrderConfirmation(order);
  }
}</code></pre>
<p><code>@OnOutboxMessage()</code> handlers are discovered on providers, so register <code>MailerService</code> and <code>OrderEmailsHandler</code> as providers of a <code>NotificationsModule</code>. They must be singletons: a handler on a request-scoped provider fails at startup. The handler gets the payload, here the order, and a context as its second argument. The context's <code>message</code> holds the message's <code>id</code>, <code>topic</code>, <code>key</code> and <code>headers</code>.</p>
<p>Every handler has an inbox, named by <code>consumer</code>. Before calling the handler, the local transport checks whether the <code>order-confirmation-email</code> consumer has already processed this message id. After the handler succeeds, it records the id. <code>consumer</code> is required, and it must stay stable: a new name makes every past message look new.</p>
<p>The inbox has a gap: if the process dies after the email is sent but before the id is recorded, the email is sent again on redelivery. That's acceptable for an email. It isn't for a stock reservation, which lives in the same database as the inbox. The reservation handler closes the gap by recording the id inside its own transaction:</p>
<pre data-lang='typescript title="inventory/stock-reservation.handler"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { NonRetryableMessageError, OnOutboxMessage, type OutboxHandlerContext } from '@nestjs/outbox';
import { and, eq, gte, sql } from 'drizzle-orm';
import type { Database, Transaction } from '../database/drizzle.js';
import { products } from '../database/schema.js';
import type { Order } from '../orders/order.js';

@Injectable()
export class StockReservationHandler {
  private readonly logger = new Logger(StockReservationHandler.name);

  constructor(@InjectDrizzle() private readonly db: Database) {}

  @OnOutboxMessage('order.placed', { consumer: 'stock-reservation' })
  async reserve(order: Order, ctx: OutboxHandlerContext&lt;Transaction&gt;) {
    await this.db.transaction(async (tx) =&gt; {
      // Records the message id through tx, then runs the callback only if this consumer
      // hasn't processed it yet. Await it: the record commits with the reservation.
      await ctx.processInTransaction(tx, async () =&gt; {
        for (const { productId, quantity } of order.items) {
          const reserved = await tx
            .update(products)
            .set({ inStock: sql\`\${products.inStock} - \${quantity}\`, reserved: sql\`\${products.reserved} + \${quantity}\` })
            .where(and(eq(products.id, productId), gte(products.inStock, quantity)))
            .returning({ id: products.id });
          if (reserved.length === 0) {
            // Retrying won't create stock: dead-letter it now and let a human decide.
            throw new NonRetryableMessageError(\`Not enough stock for "\${productId}" (order \${order.id})\`);
          }
        }
        this.logger.log(\`Reserved stock for order \${order.id}\`);
      });
    });
  }
}</code></pre>
<p><code>ctx.processInTransaction(tx, work)</code> inserts the inbox record through the handler's transaction, then calls <code>work</code> only if this consumer hasn't processed the message yet. Otherwise it skips <code>work</code> and returns a result whose <code>duplicate</code> flag is <code>true</code>. The record and the stock update commit together, so the reservation happens exactly once: a redelivery finds the record and skips the handler, and if <code>work</code> throws, both roll back and the retry starts clean. Await it inside the transaction's callback, so the record is written before <code>COMMIT</code>; the duplicate check happens inside the call, so a missing <code>await</code> can't make it pass. Register the handler in an <code>InventoryModule</code>.</p>
<table>
<thead>
<tr>
<th>Handler</th>
<th>Behavior</th>
<th>Guarantee</th>
</tr>
</thead>
<tbody><tr>
<td>Default</td>
<td>Skips the handler if its inbox has the id, records the id after the handler succeeds</td>
<td>Once, unless the process dies between the handler finishing and the record, or another instance delivers the same message at the same time</td>
</tr>
<tr>
<td>Calls <code>ctx.processInTransaction(tx, work)</code></td>
<td>Records the id in the handler's own transaction, with its writes</td>
<td>Exactly once for writes to the same database</td>
</tr>
<tr>
<td><code>inbox: false</code></td>
<td>Every delivery runs the handler</td>
<td>At least once</td>
</tr>
</tbody></table>
<p>Both handlers run concurrently for each <code>order.placed</code> message. If one of them fails, the publish fails and the whole message is retried. On the retry, each handler that already succeeded is skipped by its inbox.</p>
<p>The relay gives the handlers <code>publishTimeout</code> (10 seconds here). If they take longer, the attempt counts as failed and the context's <code>signal</code> aborts: pass <code>ctx.signal</code> to the calls a handler makes, such as the <code>signal</code> option of <code>fetch()</code>, so they stop too. A handler that ignores it keeps running, and if the retry reaches the same process while it does, the inbox waits for it instead of running the handler a second time.</p>
<h2 id="publish-to-the-analytics-microservice">Publish to the analytics microservice</h2>
<p>The API side is already wired. In <code>AppModule</code>, <code>ClientProxyTransport(ANALYTICS_SERVICE)</code> publishes through the <code>ClientProxy</code> that <code>ClientsModule</code> registered under that name, and <code>route</code> sends every <code>analytics.*</code> topic to it. The transport calls <code>client.emit(topic, envelope)</code>, the same call you'd make without an outbox. The envelope has the message's <code>id</code>, <code>topic</code>, <code>key</code>, <code>headers</code>, <code>createdAt</code> and <code>payload</code>.</p>
<p>Cancelling an order produces a second analytics event for the same order. Add a <code>cancelOrder()</code> method to <code>OrdersService</code>, and import <code>NotFoundException</code> and <code>ConflictException</code> from <code>@nestjs/common</code>:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>async cancelOrder(id: string): Promise&lt;Order&gt; {
  const order = await this.db.transaction(async (tx) =&gt; {
    const [row] = await tx.select().from(orders).where(eq(orders.id, id)).for('update');
    if (!row) {
      throw new NotFoundException(\`Order \${id} not found\`);
    }
    if (row.status !== 'placed') {
      throw new ConflictException(\`Order \${id} is \${row.status}\`);
    }

    await tx.update(orders).set({ status: 'cancelled' }).where(eq(orders.id, id));
    const order: Order = { ...row, status: 'cancelled' };
    await this.outbox.add(tx, { topic: 'analytics.order.cancelled', key: order.id, payload: order });
    return order;
  });

  this.outbox.notify();
  return order;
}</code></pre>
<p>The orders controller already routes <code>POST /orders/:id/cancel</code> to it. The <code>SELECT ... FOR UPDATE</code> locks the order's row, so two cancellations of the same order take turns, and the second one sees <code>cancelled</code> and answers <code>409</code>. Both analytics messages use the order id as their <code>key</code>. Messages that share a key are published one at a time, in the order their transactions committed. While <code>analytics.order.placed</code> is being retried, <code>analytics.order.cancelled</code> waits behind it, so analytics doesn't see a cancellation before the order it cancels. Messages with other keys keep flowing. A key waits only as long as the retries last, though: once a message is dead-lettered (see the next section), the messages behind it go out.</p>
<p>The <code>order.placed</code> message for the in-process handlers has no key, on purpose. A key is shared by every message that carries it, whatever the topic or transport. If the email message used the order id as well, a mail outage would hold back the analytics events for that order.</p>
<p>The analytics service is a separate Nest application, and like any service it owns its data: a PostgreSQL database of its own, with its own schema and migrations. It never reads the order API's tables. It records each order event in a table of its own, again the example's data:</p>
<p><code>order_events</code> has one row per order event, and the revenue is the sum of its <code>amount</code> column:</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Type</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>seq</code></td>
<td><code>bigint</code>, generated identity</td>
<td>Primary key, in arrival order</td>
</tr>
<tr>
<td><code>order_id</code></td>
<td><code>text</code></td>
<td>Indexed</td>
</tr>
<tr>
<td><code>event</code></td>
<td><code>text</code></td>
<td><code>placed</code> or <code>cancelled</code></td>
</tr>
<tr>
<td><code>amount</code></td>
<td><code>integer</code></td>
<td>The change to revenue, in cents: the order's total when it's placed, minus it when it's cancelled</td>
</tr>
<tr>
<td><code>recorded_at</code></td>
<td><code>timestamptz</code></td>
<td>Defaults to <code>now()</code></td>
</tr>
</tbody></table>
<p>Being an application of its own, it has its own root module, <code>AppModule</code>, which registers <code>OutboxModule</code> and the store once, as the order API's does. The service only consumes, so the relay is turned off, and the store runs on the service's own database. <code>OutboxInbox</code> keeps the service's inbox there, next to <code>order_events</code>, so an event and the record that it was processed commit together. The store's tables for messages stay empty, and with the relay off, nothing polls them:</p>
<pre data-lang='typescript title="analytics-service/app.module"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { fromDrizzle, PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import { AnalyticsController } from './analytics.controller.js';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { OrderStatsService } from './order-stats.service.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // This service's own database, not the order API's.
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    // Consumer only: no relay runs.
    OutboxModule.forRoot({ relay: { enabled: false } }),
  ],
  controllers: [AnalyticsController],
  providers: [
    {
      // This service's inbox, in its own database (the store's tables for messages stay empty)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    OrderStatsService,
  ],
})
export class AppModule {}</code></pre>
<p><code>OrderStatsService</code> records an event and returns the revenue so far. It opens a transaction and calls <code>inbox.processInTransaction(tx, 'analytics', messageId, work)</code>: the inbox record and the <code>order_events</code> row commit together, so a redelivered event changes nothing, even if the service crashes halfway:</p>
<pre data-lang='typescript title="analytics-service/order-stats.service"'><code>import { Injectable, Logger } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { OutboxInbox } from '@nestjs/outbox';
import type { Database, Transaction } from './database/drizzle.js';
import { orderEvents } from './database/schema.js';

/** The fields of the order API's \`Order\` that this service reads. */
export interface OrderSnapshot {
  id: string;
  total: number;
}

export type OrderEvent = 'placed' | 'cancelled';

@Injectable()
export class OrderStatsService {
  private readonly logger = new Logger(OrderStatsService.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly outboxInbox: OutboxInbox,
  ) {}

  /**
   * Records an order event once per message id. The inbox record and the event commit in
   * one transaction, so a redelivered message changes nothing. \`false\` for a duplicate.
   */
  async record(messageId: string, event: OrderEvent, order: OrderSnapshot): Promise&lt;boolean&gt; {
    const outcome = await this.db.transaction(async (tx) =&gt;
      // Records the message id through tx, then runs the callback only if it is new here.
      this.outboxInbox.processInTransaction(tx, 'analytics', messageId, async () =&gt; {
        const amount = event === 'placed' ? order.total : -order.total;
        await tx.insert(orderEvents).values({ orderId: order.id, event, amount });
        return this.revenue(tx);
      }),
    );
    if (outcome.duplicate) {
      return false;
    }
    this.logger.log(\`Order \${order.id} \${event}, revenue is now \${outcome.result}\`);
    return true;
  }

  /** Total revenue in cents. */
  async revenue(db: Database | Transaction = this.db): Promise&lt;number&gt; {
    // ... the sum of amount in order_events, read through db
  }

  // ...
}</code></pre>
<pre data-lang='typescript title="analytics-service/analytics.controller"'><code>import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import type { OutboxEnvelope } from '@nestjs/outbox';
import { OrderStatsService, type OrderEvent, type OrderSnapshot } from './order-stats.service.js';

@Controller()
export class AnalyticsController {
  private readonly logger = new Logger(AnalyticsController.name);
  /** The last event handled for each key: one order's events run one at a time. */
  private readonly queues = new Map&lt;string, Promise&lt;void&gt;&gt;();

  constructor(private readonly orderStatsService: OrderStatsService) {}

  @EventPattern('analytics.order.placed')
  onPlaced(@Payload() envelope: OutboxEnvelope&lt;OrderSnapshot&gt;) {
    return this.apply('placed', envelope);
  }

  @EventPattern('analytics.order.cancelled')
  onCancelled(@Payload() envelope: OutboxEnvelope&lt;OrderSnapshot&gt;) {
    return this.apply('cancelled', envelope);
  }

  private apply(event: OrderEvent, envelope: OutboxEnvelope&lt;OrderSnapshot&gt;) {
    // Events arrive in the order the relay published them, but handlers are asynchronous:
    // without a queue, a cancellation could commit before the placement it follows.
    return this.inOrder(envelope.key ?? envelope.id, async () =&gt; {
      // The envelope id is the outbox message id: stable across redeliveries.
      const recorded = await this.orderStatsService.record(envelope.id, event, envelope.payload);
      if (!recorded) {
        this.logger.warn(\`Skipped duplicate \${envelope.topic} \${envelope.id}\`);
      }
    });
  }

  private inOrder(key: string, work: () =&gt; Promise&lt;void&gt;): Promise&lt;void&gt; {
    const next = (this.queues.get(key) ?? Promise.resolve()).then(work, work);
    this.queues.set(key, next);
    const forget = () =&gt; {
      if (this.queues.get(key) === next) {
        this.queues.delete(key);
      }
    };
    next.then(forget, forget);
    return next;
  }
}</code></pre>
<p>The events for an order arrive in the order the relay published them, but the handlers are asynchronous: two of them can run at once, and a cancellation could commit before the placement it follows. The controller runs one key's events one at a time, in arrival order, and different orders in parallel.</p>
<pre data-lang='typescript title="analytics-service/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice&lt;MicroserviceOptions&gt;(AppModule, {
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: Number(process.env.PORT ?? 4001) },
  });
  app.enableShutdownHooks();
  await app.listen();
}
await bootstrap();</code></pre>
<p><code>inbox.processInTransaction()</code> is what an <code>@OnOutboxMessage()</code> handler gets with <code>ctx.processInTransaction()</code>: exactly once for writes to the consumer's own database. When a consumer's side effect is outside its database, such as an email, use <code>inbox.process(consumer, id, work)</code> instead: it skips <code>work</code> if the consumer has seen this id, and records it after <code>work</code> succeeds.</p>
<blockquote>
<p><strong>Warning</strong> Over TCP, "published" only means the bytes left the order API. If the analytics service crashes after receiving an event but before processing it, the event is lost. For events you can't lose, use a transport whose broker acknowledges receipt: Kafka, RabbitMQ with publisher confirms, or NATS JetStream. <code>ClientProxyTransport</code> accepts a <code>toPacket</code> option that maps a message to that transport's record, with its own key and headers.</p>
</blockquote>
<h2 id="retries-and-the-dead-letter-queue">Retries and the dead-letter queue</h2>
<p>When a publish fails, because a handler threw, the TCP connection was refused, or the publish took longer than <code>publishTimeout</code>, the relay reschedules the message:</p>
<ul>
<li>Each retry waits longer: 1 s, 2 s, 4 s and so on, capped at <code>maxDelay</code> (1 minute here). Each wait is randomized between half and the full value, so retries don't arrive in lockstep.</li>
<li>Each failure is logged as a warning, with the attempt number and the wait before the next one.</li>
<li>After <code>retry.attempts</code> failures (10 here), the message moves to the dead-letter table with the reason <code>exhausted</code> and the error of every attempt.</li>
<li>A <code>NonRetryableMessageError</code> skips the retries. The message is dead-lettered at once with the reason <code>rejected</code>. So is any error for which the optional <code>retry.retryIf(error, attempt, message)</code> function returns <code>false</code>. When several handlers fail, the message is rejected only if all of them threw <code>NonRetryableMessageError</code>. Otherwise it's retried, the handlers that succeeded are skipped, and it's rejected once only the permanent failures remain.</li>
<li>A topic with no <code>@OnOutboxMessage()</code> handler is retried, not dead-lettered. During a rolling deploy, an old instance's relay can see a topic that only the new version handles.</li>
<li>A dead-lettered message no longer holds back its key: the later messages with that key are published without it. Size <code>retry</code> so that the outages you expect don't use it up.</li>
</ul>
<p>The stock handler throws <code>NonRetryableMessageError</code> when there isn't enough stock. Retrying won't create stock, so the message goes straight to the dead-letter table, where a person can decide what to do.</p>
<p><code>OutboxDeadLetters</code> lists, inspects, requeues and purges dead letters. The package doesn't mount any HTTP routes, so expose it behind your own guard. The same controller serves the outbox's stats, from the <code>OutboxMetrics</code> service built in the next section:</p>
<pre data-lang='typescript title="outbox-admin/outbox-admin.controller"'><code>import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { OutboxDeadLetters } from '@nestjs/outbox';
import { AdminGuard } from './admin.guard.js';
import { OutboxMetrics } from './outbox-metrics.service.js';

@Controller('admin/outbox')
@UseGuards(AdminGuard)
export class OutboxAdminController {
  constructor(
    private readonly outboxDeadLetters: OutboxDeadLetters,
    private readonly outboxMetrics: OutboxMetrics,
  ) {}

  @Get('dead-letters')
  list(@Query('topic') topic?: string) {
    return this.outboxDeadLetters.list({ topic });
  }

  @Post('dead-letters/:id/requeue')
  @HttpCode(HttpStatus.OK)
  async requeue(@Param('id') id: string) {
    return { requeued: await this.outboxDeadLetters.requeue(id) };
  }

  @Delete('dead-letters/:id')
  async purge(@Param('id') id: string) {
    return { purged: await this.outboxDeadLetters.purge(id) };
  }

  @Get('stats')
  stats() {
    return this.outboxMetrics.snapshot();
  }
}</code></pre>
<pre data-lang='typescript title="outbox-admin/admin.guard"'><code>import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { createHash, timingSafeEqual } from 'node:crypto';

type HttpRequest = { headers: Record&lt;string, string | string[] | undefined&gt; };

/** Placeholder: protect these routes with your application's real authorization. */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest&lt;HttpRequest&gt;();
    const token = process.env.ADMIN_TOKEN;
    const given = request.headers['x-admin-token'];
    return !!token &amp;&amp; typeof given === 'string' &amp;&amp; sameSecret(given, token);
  }
}

/** Compares in constant time, so response times don't give the token away. */
function sameSecret(given: string, expected: string): boolean {
  const digest = (value: string) =&gt; createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>AdminGuard</code> is a placeholder. Dead letters contain full payloads, customer data included, so protect these routes with your application's real <a href="#/security/authorization">authorization</a>.</p>
</blockquote>
<p><code>requeue()</code> moves a dead letter back to the outbox with a fresh retry budget and <strong>the same id</strong>. Consumers that already processed it skip it through their inbox. So after you restock, requeueing the out-of-stock order reserves the stock without sending a second confirmation email. <code>requeue()</code> and <code>purge()</code> also accept an array of ids, or a filter by <code>topic</code>, <code>key</code> or <code>failedBefore</code>. They refuse an empty filter; pass <code>all: true</code> to target every dead letter.</p>
<h2 id="run-several-instances">Run several instances</h2>
<p>Every instance of the order API runs its relay against the same tables, on any number of hosts. The database decides who gets what:</p>
<ul>
<li><strong>Claims.</strong> A relay claims a batch of messages by writing a lease on them for <code>lease</code> (30 s), with a random token for that claim. Claims take turns under the store's claim lock, and <code>SKIP LOCKED</code> passes over rows another relay is writing, so two relays never get the same message. They publish their batches in parallel.</li>
<li><strong>Fencing.</strong> Every later write for a message (published, rescheduled, dead-lettered) must present the lease token, so a relay that stalled past its lease can't overwrite the work of the relay that took over.</li>
<li><strong>Order across instances.</strong> A key's messages go out in the order their transactions committed, whichever instance added them: <code>add()</code> makes the transactions adding the same key take turns. Keep transactions that add keyed messages short.</li>
<li><strong>Exactly-once reservations.</strong> Two deliveries of the same message that run at the same time, on different instances, meet at the inbox's primary key: the second waits for the first transaction, then skips the handler if it committed.</li>
<li><strong>Crashes.</strong> If an instance dies while holding a lease, its messages are published by another instance once the lease expires. If it died after publishing but before recording that, the message is published a second time, and the consumers' inboxes drop the duplicate. Nothing is lost with the instance, because nothing lives on it: the messages are rows in the database.</li>
<li><strong>Lease budget.</strong> A relay never starts a publish with less than <code>publishTimeout</code> (10 s) of lease left. It releases the rest of the batch instead. Keep <code>publishTimeout</code> well below <code>lease</code>.</li>
<li><strong>Clocks.</strong> Leases use the relay's clock, so keep the hosts' clocks synchronized with NTP, well within <code>lease</code>.</li>
<li><strong>API-only instances.</strong> Start an instance with <code>OUTBOX_RELAY=off</code> to make it produce messages without publishing them. <code>notify()</code> wakes only the relay of the instance that added the message, so a relay instance picks the messages up within one <code>pollInterval</code>.</li>
<li><strong>Relay-only workers.</strong> The reverse also works: a worker started with <code>NestFactory.createApplicationContext(AppModule)</code> and no HTTP server publishes what the API instances add. The relay's poll timer keeps that process alive until a shutdown hook stops it.</li>
</ul>
<p>Graceful shutdown needs shutdown hooks:</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // On SIGTERM the relay stops claiming, finishes in-flight publishes and releases its leases.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>On <code>SIGTERM</code>, the relay stops claiming and waits for in-flight publishes to finish, each for at most <code>publishTimeout</code>. It then releases the leases on messages it claimed but hasn't started, so another instance can take them at once instead of waiting out the lease. This happens in <code>onModuleDestroy()</code>, before <code>ClientsModule</code> closes the TCP client in <code>onApplicationShutdown()</code>.</p>
<p>To watch the outbox, subscribe to <code>OutboxEvents</code> and read <code>relay.stats()</code>:</p>
<pre data-lang='typescript title="outbox-admin/outbox-metrics.service"'><code>import { Injectable, type OnModuleInit } from '@nestjs/common';
import { OutboxEvents, OutboxRelay } from '@nestjs/outbox';

@Injectable()
export class OutboxMetrics implements OnModuleInit {
  readonly counters = { published: 0, retried: 0, deadLettered: 0, leaseLost: 0 };
  /** Time from add() to a successful publish, for the latest message. */
  lastPublishLagMs = 0;

  constructor(
    private readonly outboxEvents: OutboxEvents,
    private readonly outboxRelay: OutboxRelay,
  ) {}

  onModuleInit() {
    this.outboxEvents.events$.subscribe((event) =&gt; {
      switch (event.type) {
        case 'published':
          this.counters.published++;
          this.lastPublishLagMs = Date.now() - event.message.createdAt;
          break;
        case 'retry-scheduled':
          this.counters.retried++;
          break;
        case 'dead-lettered':
          this.counters.deadLettered++;
          break;
        case 'lease-lost':
          this.counters.leaseLost++;
          break;
      }
    });
  }

  async snapshot() {
    // pending, ready, leased, deadLetters, lagMs (how long the longest-waiting message has waited)...
    const stats = await this.outboxRelay.stats();
    return { ...stats, ...this.counters, lastPublishLagMs: this.lastPublishLagMs };
  }
}</code></pre>
<p><code>relay.stats()</code> reports <code>lagMs</code>, how long the longest-waiting message has waited. It grows while a downstream is down, which makes it the number to alert on, along with <code>deadLetters</code>. A message scheduled with <code>delay</code> doesn't count until it is due. The <code>published</code> event carries the message, so <code>Date.now() - message.createdAt</code> is the end-to-end publish lag. <code>OutboxEvents</code> emits the four events the <code>switch</code> counts. <code>lease-lost</code> means another relay took a message over while this one was publishing it, so that message may reach its consumers twice. Register <code>OutboxAdminController</code>, <code>AdminGuard</code> and <code>OutboxMetrics</code> in an <code>OutboxAdminModule</code>.</p>
<p>Each event is also published on a <a href="https://nodejs.org/api/diagnostics_channel.html"><code>node:diagnostics_channel</code></a> channel, <code>nestjs:outbox:published</code> and so on. Tracing and metrics libraries can subscribe to those without any Nest code, and they see every Nest application in the process.</p>
<p>Catch errors inside your subscribers. RxJS and <code>diagnostics_channel</code> both rethrow a subscriber's error as an uncaught exception, which stops the process. The relay has already saved the message's outcome by then, so the message itself is safe.</p>
<p>The example application runs this section against a PostgreSQL server: two relays sharing 20 orders, three instances (one of them API-only) placing and cancelling 12 orders with every message published once and each order's events in order, a transaction that waits for another instance's lock on the same key, an instance that crashes holding a lease, and a graceful shutdown.</p>
<h2 id="try-it">Try it</h2>
<p>Create the two databases, <code>store</code> for the order API and <code>analytics</code> for the analytics service, and apply each service's own migrations: the order API's create its tables and products from <a href="#/reliability/outbox#prerequisites">Prerequisites</a>, and the analytics service's create <code>order_events</code>.</p>
<p>Start the analytics service (TCP port 4001) on <code>analytics</code>, and the order API (port 3000) on <code>store</code>, with <code>ADMIN_TOKEN=s3cret</code> in the API's environment. Each logs the store it registered, and the store creates its schema on the first start:</p>
<pre data-lang="bash"><code>[Nest] 52654  - 09/30/2026, 6:45:43 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 52654  - 09/30/2026, 6:45:43 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.
[Nest] 52743  - 09/30/2026, 6:45:59 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 52743  - 09/30/2026, 6:46:00 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.</code></pre>
<p>Place an order:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":2}]}'
{"id":"07fafff6-9892-4298-aeef-dc2c3d5d6bf5","userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":2,"price":2499}],"total":4998,"status":"placed"}</code></pre>
<p>The API's log shows the two in-process handlers:</p>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:46:07 PM     LOG [MailerService] Order confirmation for 07fafff6-9892-4298-aeef-dc2c3d5d6bf5 sent to user-42
[Nest] 52743  - 09/30/2026, 6:46:07 PM     LOG [StockReservationHandler] Reserved stock for order 07fafff6-9892-4298-aeef-dc2c3d5d6bf5</code></pre>
<p>And the analytics service's log shows the TCP consumer:</p>
<pre data-lang="bash"><code>[Nest] 52654  - 09/30/2026, 6:46:07 PM     LOG [OrderStatsService] Order 07fafff6-9892-4298-aeef-dc2c3d5d6bf5 placed, revenue is now 4998</code></pre>
<p>An order for an unknown product fails validation inside the transaction. The response is a <code>400</code>, and nothing reaches the outbox:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-42","items":[{"productId":"catnip-mouse","quantity":1}]}'
{"message":"Unknown product \\"catnip-mouse\\"","error":"Bad Request","statusCode":400}</code></pre>
<p>Now order two bags of clumping litter (<code>clumping-litter-10l</code>), which has one in stock. The API accepts the order, because stock is reserved asynchronously. The confirmation email goes out, and the reservation is dead-lettered on its first attempt:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-7","items":[{"productId":"clumping-litter-10l","quantity":2}]}'
{"id":"bf4b8bb3-fd47-4c03-9650-ee991cce3dbe","userId":"user-7","items":[{"productId":"clumping-litter-10l","quantity":2,"price":1599}],"total":3198,"status":"placed"}</code></pre>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:46:15 PM     LOG [MailerService] Order confirmation for bf4b8bb3-fd47-4c03-9650-ee991cce3dbe sent to user-7
[Nest] 52743  - 09/30/2026, 6:46:15 PM    WARN [OutboxRelay] Dead-lettered order.placed 01a0f335-aae8-7027-b795-ca9dab21e44d after 1 attempt(s) (rejected): NonRetryableMessageError: Not enough stock for "clumping-litter-10l" (order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe)</code></pre>
<p>Inspect the dead-letter queue. Without the <code>x-admin-token</code> header, the guard answers <code>403</code>:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/admin/outbox/dead-letters -H 'x-admin-token: s3cret'</code></pre>
<pre data-lang="json"><code>[
  {
    "id": "01a0f335-aae8-7027-b795-ca9dab21e44d",
    "topic": "order.placed",
    "payload": {
      "id": "bf4b8bb3-fd47-4c03-9650-ee991cce3dbe",
      "items": [{ "price": 1599, "quantity": 2, "productId": "clumping-litter-10l" }],
      "total": 3198,
      "status": "placed",
      "userId": "user-7"
    },
    "headers": {},
    "key": null,
    "createdAt": 1790786775784,
    "attempts": 1,
    "lastError": "NonRetryableMessageError: Not enough stock for \\"clumping-litter-10l\\" (order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe)",
    "history": [
      {
        "at": 1790786775809,
        "error": "NonRetryableMessageError: Not enough stock for \\"clumping-litter-10l\\" (order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe)",
        "attempt": 1,
        "transport": "local"
      }
    ],
    "reason": "rejected",
    "failedAt": 1790786775809
  }
]</code></pre>
<p>The payload is stored as <code>jsonb</code>, which keeps its own key order, so it comes back with its keys in a different order than they were added.</p>
<p>Restock, then requeue the message by its id:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/store -c "UPDATE products SET in_stock = in_stock + 5 WHERE id = 'clumping-litter-10l'"
UPDATE 1
$ curl -X POST localhost:3000/admin/outbox/dead-letters/01a0f335-aae8-7027-b795-ca9dab21e44d/requeue \\
    -H 'x-admin-token: s3cret'
{"requeued":1}</code></pre>
<p>The reservation goes through. The email handler's inbox already has this message id, so no second email is sent:</p>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:46:24 PM     LOG [StockReservationHandler] Reserved stock for order bf4b8bb3-fd47-4c03-9650-ee991cce3dbe</code></pre>
<p>Finally, stop the analytics service with <code>Ctrl+C</code>, then place an order and cancel it:</p>
<pre data-lang="bash"><code>$ curl -X POST localhost:3000/orders \\
    -H 'Content-Type: application/json' \\
    -d '{"userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"id":"908139a7-2bab-4dd8-988a-bdde8c087074","userId":"user-42","items":[{"productId":"salmon-kibble-2kg","quantity":1,"price":2499}],"total":2499,"status":"placed"}
$ curl -X POST localhost:3000/orders/908139a7-2bab-4dd8-988a-bdde8c087074/cancel
{"id":"908139a7-2bab-4dd8-988a-bdde8c087074","userId":"user-42","items":[{"price":2499,"quantity":1,"productId":"salmon-kibble-2kg"}],"total":2499,"status":"cancelled"}
$ curl localhost:3000/admin/outbox/stats -H 'x-admin-token: s3cret'
{"pending":2,"ready":0,"leased":0,"deadLetters":0,"oldestDueAt":1790786821554,"lagMs":3351,"inFlight":0,"published":5,"retried":3,"deadLettered":1,"leaseLost":0,"lastPublishLagMs":62}</code></pre>
<p>Both analytics messages are pending. <code>lagMs</code> grows while the outage lasts, and <code>retried</code> counts the failed attempts. <code>ready</code> is 0: the placement is waiting for its next retry, and the cancellation is due but waits behind it, because they share a key. The API logs each failed attempt:</p>
<pre data-lang="bash"><code>[Nest] 52743  - 09/30/2026, 6:47:01 PM    WARN [OutboxRelay] Retrying analytics.order.placed 01a0f336-5db2-72ad-80c8-17c07908dfa1 in 546ms (attempt 1 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4001
[Nest] 52743  - 09/30/2026, 6:47:02 PM    WARN [OutboxRelay] Retrying analytics.order.placed 01a0f336-5db2-72ad-80c8-17c07908dfa1 in 1617ms (attempt 2 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4001
[Nest] 52743  - 09/30/2026, 6:47:04 PM    WARN [OutboxRelay] Retrying analytics.order.placed 01a0f336-5db2-72ad-80c8-17c07908dfa1 in 2084ms (attempt 3 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4001</code></pre>
<p>Start the analytics service again. At its next retry, the relay publishes the placement, then the cancellation. The revenue picks up where it was, because it lives in the service's database, not in its memory:</p>
<pre data-lang="bash"><code>[Nest] 53368  - 09/30/2026, 6:47:29 PM     LOG [OrderStatsService] Order 908139a7-2bab-4dd8-988a-bdde8c087074 placed, revenue is now 10695
[Nest] 53368  - 09/30/2026, 6:47:29 PM     LOG [OrderStatsService] Order 908139a7-2bab-4dd8-988a-bdde8c087074 cancelled, revenue is now 8196</code></pre>
<h2 id="testing">Testing</h2>
<p>In an e2e test, run PostgreSQL in-process with <a href="https://pglite.dev">PGlite</a> and your real migrations, turn the poll loop off, and drive the relay yourself. <code>relay.runOnce()</code> claims and processes one batch, and resolves when the batch is done:</p>
<pre data-lang='typescript title="test/orders.e2e-spec"'><code>import { PGlite } from '@electric-sql/pglite';
import { getDrizzleToken } from '@nestjs/drizzle';
import { Outbox, OutboxRelay } from '@nestjs/outbox';
import { Test, type TestingModule } from '@nestjs/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import { of } from 'rxjs';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_SERVICE, AppModule } from '../src/app.module.js';
import { MailerService } from '../src/notifications/mailer.service.js';
import { OrdersService } from '../src/orders/orders.service.js';

describe('OrdersService (outbox)', () =&gt; {
  const client = new PGlite(); // PostgreSQL, in-process
  const db = drizzle({ client });
  const mailer = { sendOrderConfirmation: vi.fn() };
  const analytics = { emit: vi.fn(() =&gt; of(undefined)) };
  let moduleRef: TestingModule;
  let orders: OrdersService;
  let relay: OutboxRelay;

  beforeAll(async () =&gt; {
    // Your migrations: the order tables. The outbox's store creates its schema in init().
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    process.env.OUTBOX_RELAY = 'off'; // no poll loop: the test drives the relay
    moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db) // the outbox's store runs on it too
      .overrideProvider(MailerService)
      .useValue(mailer)
      .overrideProvider(ANALYTICS_SERVICE)
      .useValue(analytics)
      .compile();
    await moduleRef.init();
    orders = moduleRef.get(OrdersService);
    relay = moduleRef.get(OutboxRelay);
  });

  afterAll(async () =&gt; {
    await moduleRef.close();
    await client.close();
  });

  it('publishes order events only after the order commits', async () =&gt; {
    const order = await orders.placeOrder({ userId: 'user-42', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });
    expect(mailer.sendOrderConfirmation).not.toHaveBeenCalled();

    await relay.runOnce(); // claim and publish one batch

    expect(mailer.sendOrderConfirmation).toHaveBeenCalledWith(order);
    expect(analytics.emit).toHaveBeenCalledWith(
      'analytics.order.placed',
      expect.objectContaining({ key: order.id, payload: order }),
    );
    expect(await relay.stats()).toMatchObject({ pending: 0, deadLetters: 0 });
  });

  it('publishes nothing when the transaction rolls back', async () =&gt; {
    const outbox = moduleRef.get(Outbox);
    const add = outbox.add.bind(outbox);
    vi.spyOn(outbox, 'add').mockImplementationOnce(async (tx, messages) =&gt; {
      await add(tx, messages); // the messages are written...
      throw new Error('Connection terminated unexpectedly'); // ...then the transaction fails
    });

    await expect(
      orders.placeOrder({ userId: 'user-42', items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] }),
    ).rejects.toThrow('Connection terminated unexpectedly');

    expect(await relay.stats()).toMatchObject({ pending: 0 });
    expect(await relay.runOnce()).toMatchObject({ claimed: 0 });
  });
});</code></pre>
<ul>
<li>The outbox, its store, the migrations and the in-process dispatch are real. Only the mailer and the analytics client are stubbed.</li>
<li>Override the database <code>DrizzleModule</code> registers, whose token <code>getDrizzleToken()</code> returns, with the PGlite one. The store's factory injects the same token, so the orders and the outbox share the database, as they share the pool in production, and the store creates its schema there when the module initializes. The module still opens its <code>pg</code> pool, which never connects.</li>
<li>The rollback test lets <code>outbox.add()</code> write the messages, then fails the transaction. The order and its messages disappear together, and <code>runOnce()</code> finds nothing to claim.</li>
<li>For behavior that depends on time, such as backoff and lease expiry, move <code>Date.now()</code> forward with <code>vi.spyOn(Date, 'now')</code>. The relay takes the time from it, for itself and for the store, and real timers keep running for sockets and HTTP.</li>
<li>PGlite has a single connection, so it runs transactions one at a time. Test races between instances against a PostgreSQL server, the same major version as production, as the example does for <a href="#/reliability/outbox#run-several-instances">several instances</a>.</li>
<li>To keep the outbox out of a test, replace the store: <code>overrideProvider(PostgresOutboxStore).useValue(new InMemoryOutboxStore())</code>. A plain instance doesn't register itself, so the outbox falls back to its in-memory store, and the store's schema isn't created. It can't join your Drizzle transactions, though: a rolled-back message is still published, and the store logs a warning the first time it gets your transaction.</li>
</ul>
<h2 id="delivery-guarantees">Delivery guarantees</h2>
<p>The overall guarantee is <strong>at least once</strong>, with consumer inboxes absorbing the duplicates.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Outcome</th>
</tr>
</thead>
<tbody><tr>
<td>The order transaction rolls back</td>
<td>The message never existed and is never published</td>
</tr>
<tr>
<td>The order transaction commits</td>
<td>Published eventually, or dead-lettered with its error history</td>
</tr>
<tr>
<td>A relay dies after claiming</td>
<td>Published by another instance once its lease expires</td>
</tr>
<tr>
<td>A relay dies after publishing, before recording it</td>
<td>Published twice. Inboxes drop the duplicate</td>
</tr>
<tr>
<td>A publish or handler fails</td>
<td>Retried with backoff, then dead-lettered (<code>exhausted</code>)</td>
</tr>
<tr>
<td>A publish or handler outlives <code>publishTimeout</code></td>
<td>Counted as a failed attempt, and <code>ctx.signal</code> aborts. A handler that ignores it keeps running; a retry in the same process waits for it</td>
</tr>
<tr>
<td><code>NonRetryableMessageError</code>, or <code>retryIf</code> returns <code>false</code></td>
<td>Dead-lettered at once (<code>rejected</code>)</td>
</tr>
<tr>
<td>Messages share a <code>key</code></td>
<td>Published in the order they were added. A retrying message holds back the rest of its key</td>
</tr>
<tr>
<td>A message is dead-lettered</td>
<td>Its key is unblocked, so later messages with that key overtake it</td>
</tr>
<tr>
<td>TCP, Redis or core NATS transport</td>
<td>"Published" means the write left the process. A consumer crash after that loses the message</td>
</tr>
</tbody></table>
<p>Order within a key is the order in which the store numbered the messages, not their ids: an id comes from its instance's clock, and clocks differ. PostgreSQL runs transactions concurrently, so the store makes the transactions that add messages with the same key take turns, and the numbering follows commit order (see <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a>).</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li>Register a store on your application's database, on a database server: <code>PostgresOutboxStore</code>, <code>MySqlOutboxStore</code>, or one of your own (<a href="#/reliability/outbox#the-store-contract">The store contract</a>). Never keep the outbox on the instance itself, in memory or in a file database such as SQLite on its disk: a container's filesystem goes away when the task is replaced, and every message that hadn't been published goes with it. The production guard refuses to start without a store; set <code>allowInMemoryStorage</code> only for a process whose messages you can afford to lose.</li>
<li>Apply the store's migrations before a new version starts, with <code>npx @nestjs/outbox migrate</code> or your migration tool, and check them in CI with <code>npx @nestjs/outbox status</code>. With <code>NODE_ENV=production</code>, the store doesn't migrate at startup: a schema that's behind fails it instead.</li>
<li>On PostgreSQL, keep the database's default isolation level at READ COMMITTED, the default: the store refuses a stricter one at startup.</li>
<li>Alert on <code>lagMs</code> and <code>deadLetters</code> from <code>relay.stats()</code>, and on <code>dead-lettered</code> events, from <code>OutboxEvents</code> or the <code>nestjs:outbox:dead-lettered</code> diagnostics channel.</li>
<li>Size <code>retry</code> to how long your downstreams can be down. The package default is 20 attempts, about 30 to 60 minutes in total. This tutorial's 10 attempts capped at 1 minute give up after 2 to 4 minutes, and then a key's later messages overtake the dead-lettered one.</li>
<li>Keep <code>consumer</code> names stable. Inbox entries are keyed by them, so a renamed consumer sees every past message as new.</li>
<li>Prune inboxes. Nothing calls <code>OutboxInbox.prune()</code> for you. Run it from a <a href="#/application/task-scheduling#declarative-cron-jobs">cron job</a>, for example <code>inbox.prune('30d')</code>, with a window longer than any redelivery, requeues included.</li>
<li>Keep handlers shorter than <code>publishTimeout</code>, and pass <code>ctx.signal</code> to the calls they make. A slower handler counts as a failed attempt; leases aren't extended.</li>
<li>Call <code>app.enableShutdownHooks()</code>, so deploys drain the relay instead of leaving messages leased. <code>DrizzleModule</code> ends the pool after that, in <code>onApplicationShutdown()</code>.</li>
<li>Protect the dead-letter routes. They expose full payloads.</li>
<li>Version payloads. A message added by the previous release can still be delivered after a deploy.</li>
<li>Give each ordered stream its own key, and don't share a key between messages for different transports.</li>
<li>Keep transactions that call <code>outbox.add()</code> short. The per-key lock makes transactions adding messages with the same key take turns. Prisma's interactive transactions time out after 5 seconds by default (<code>transactionOptions</code> on the client, or per call).</li>
<li>On MySQL, run a transaction that calls <code>outbox.add()</code> again when it fails with a deadlock (error 1213): MySQL rolled all of it back.</li>
<li>Size the connection pool for both your requests and the relay: each claim holds a connection for one short transaction.</li>
<li>Run the contract suites with <code>concurrent: true</code> in CI against a store of your own, on a pool, against the database engine and major version you run in production.</li>
</ul>
<h2 id="the-store-contract">The store contract</h2>
<p><code>PostgresOutboxStore</code> and <code>MySqlOutboxStore</code> implement the package's two storage interfaces: <code>OutboxStore</code> for the messages and dead letters, and <code>OutboxInboxStore</code> for the consumers' inboxes. For another database, implement them in a provider of your own. The JSDoc of each method on those interfaces says what it must do, and which race each rule prevents.</p>
<p><strong>Registration.</strong> The store is an ordinary singleton provider that calls <code>registerSource()</code> on the injectable <code>OutboxStorage</code> in its constructor, for the contracts it implements, by name: <code>messages</code> and <code>inbox</code>. A service that only consumes may register an inbox store alone. The registry checks the shape at once (every method is a function), refuses a second registration unless it passes <code>replace: true</code>, and locks when <code>OutboxModule</code> initializes, logging the store in use. A request-scoped provider, a provider in a lazy-loaded module, or a lifecycle hook registers too late, and throws.</p>
<p>With nothing registered, the outbox runs on its in-memory store, and says so at startup:</p>
<pre data-lang="bash"><code>[Nest] 19039  - 09/23/2026, 11:28:45 AM     LOG [OutboxModule] OutboxStorage: InMemoryOutboxStore (the default: state is lost on restart and not shared between instances)</code></pre>
<p>That is more than a lost-on-restart shortcut. An in-memory store can't join your transaction, so it applies <code>add()</code> at once, and warns the first time it receives a transaction handle. In this run, the order's transaction added its message and then failed, and the confirmation email went out anyway:</p>
<pre data-lang="bash"><code>[Nest] 19039  - 09/23/2026, 11:28:45 AM    WARN [OutboxModule] InMemoryOutboxStore.add() received your transaction handle, and can't join it: the write applies at once, so a rolled-back transaction won't undo it. Register a store for your database with OutboxStorage.registerSource(). (Logged once.)
[Nest] 19039  - 09/23/2026, 11:28:46 AM     LOG [MailerService] Order confirmation for 7435d418-5d9a-48a0-b186-6cfd2e34b9f4 sent to user-7</code></pre>
<p>With <code>NODE_ENV=production</code>, the same application doesn't start:</p>
<pre data-lang="bash"><code>Error: OutboxStorage: no store is registered for \`messages\` (OutboxStore) and \`inbox\` (OutboxInboxStore), and NODE_ENV is "production": in memory, messages and inbox records would be lost on restart and not shared between instances. Register a store on your database: PostgresOutboxStore (@nestjs/outbox/postgres), MySqlOutboxStore (@nestjs/outbox/mysql), or your own OutboxStore and OutboxInboxStore in a provider that injects OutboxStorage and calls \`storage.registerSource({ messages: this, inbox: this })\` in its constructor. Or set \`allowInMemoryStorage: true\` in the OutboxModule options to run in memory anyway.</code></pre>
<p><code>allowInMemoryStorage: true</code> in the module's options is the deliberate way out, for a single instance that may lose its state.</p>
<p><strong>Atomicity.</strong> Producers, relays and deliveries race each other through the store. <code>add()</code> must number a key's messages in the order their transactions commit, <code>claim()</code> must never lease a message to two relays or run ahead of an older message of its key, a relay's later writes must apply only while its lease holds, and two deliveries of one message must meet at <code>recordInbox()</code>. So every method that changes state is one conditional statement, or one transaction with the right lock, never a read followed by a write. <code>add()</code> and <code>recordInbox()</code> receive your transaction object untouched: they must write through it, and refuse anything that isn't one, such as the database itself, with <code>OutboxTransactionRequiredError</code>.</p>
<p><strong>Test it</strong> with the suites from <code>@nestjs/outbox/testing</code>. <code>outboxStoreContract()</code> and <code>outboxInboxStoreContract()</code> return the contracts as test cases for any test runner: each case is a <code>name</code> and a <code>run()</code> function that throws on failure. The tutorial's tests run them against <code>PostgresOutboxStore</code> through Drizzle, as you would against yours, with a function that returns the store on emptied tables, a way to open one of your transactions, and <code>notATransaction</code>, a handle the store must refuse:</p>
<pre data-lang='typescript title="test/drizzle-outbox.store.e2e-spec"'><code>/** A store on emptied tables, built the way Nest builds it: with the database and a registry. */
async function freshStore(db: Database): Promise&lt;OutboxStoreHarness&lt;Transaction&gt; &amp; { store: PostgresOutboxStore }&gt; {
  await db.execute(sql\`TRUNCATE nest_outbox.messages, nest_outbox.dead_letters, nest_outbox.inbox RESTART IDENTITY\`);
  return {
    store: new PostgresOutboxStore({ executor: fromDrizzle(db) }, new OutboxStorage()),
    transaction: (work) =&gt; db.transaction(work),
    notATransaction: db,
  };
}

describe('PostgresOutboxStore through fromDrizzle on PGlite: the store contract', () =&gt; {
  // ...
  // The concurrency cases run too; with one connection, PGlite runs them one transaction at a time.
  for (const c of outboxStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
    it(c.name, c.run);
  }
  describe('the inbox contract', () =&gt; {
    for (const c of outboxInboxStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
      it(c.name, c.run);
    }
  });
});</code></pre>
<p><code>concurrent: true</code> adds the races a naive store fails: producers of a key whose transactions overlap, relays claiming side by side, producers and relays racing, a stale relay's writes racing a takeover, and two deliveries of one message. On PGlite they pass one transaction at a time, so run them against a server with a pool too, where the transactions really overlap, on the database engine and major version you run in production. The tutorial runs both suites through each of its clients: Drizzle on PGlite and on PostgreSQL, TypeORM and Prisma on PostgreSQL, and Drizzle on MySQL, against <code>MySqlOutboxStore</code>. The package's own tests run them against stores written by hand with Drizzle, TypeORM and Prisma too, as the proof that a store written against the interfaces passes them.</p>
<p>Other packages' stores can live elsewhere: the idempotency store fits Redis. The outbox's store can't, because its messages must commit with your rows, in your database.</p>
<h2 id="using-bullmq-on-postgres-instead">Using BullMQ on Postgres instead</h2>
<p>BullMQ 6 has a PostgreSQL backend, so it's fair to ask whether its job table could be the outbox. The package's research into BullMQ 6.3.x (from reading its published code, not a live run) says: not today.</p>
<ul>
<li><code>Queue.add()</code> always runs on BullMQ's own connection pool, in autocommit mode. The backend interface deliberately exposes no connection or transaction type, so an <code>add()</code> can't join the transaction that inserts your order.</li>
<li>The enqueue itself is one SQL function, <code>bullmq.add_job(...)</code>. Calling it on your own transaction would be atomic, but the function is internal, its signature changes with BullMQ's schema migrations, and every transaction that calls it would take Postgres's global NOTIFY lock at commit.</li>
<li><code>@nestjs/bullmq</code> 12.0.0 can't select the Postgres backend for a single queue. The only way is BullMQ's process-wide <code>setDefaultBackendFactory()</code>.</li>
</ul>
<p>What's needed is an upstream option to run <code>add()</code> on a caller-supplied client (so the job commits with the order), plus a backend option in <code>@nestjs/bullmq</code>. With both, the job table would be the outbox, and BullMQ's workers would provide the claims, retries and failed set with no relay in between. Until then, use this outbox and publish to BullMQ from an <code>OutboxTransport</code> that calls <code>queue.add(topic, payload)</code> with the outbox message <code>id</code> as the <code>jobId</code>, so a republished message is ignored while the job still exists.</p>
<h2 id="example">Example</h2>
<p>A working example is available in the <a href="https://github.com/nestjs/nest/tree/master/sample/37-outbox">37-outbox sample</a>: the order API on PostgreSQL with Drizzle, its in-process handlers, the analytics microservice with a database of its own, the dead-letter admin API, and the tests.</p>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>OutboxModule.forRoot()</code> takes these options. <code>forRootAsync()</code> takes <code>transports</code> classes, <code>imports</code> and <code>isGlobal</code> at its top level, and the rest from <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code> (a class implementing <code>OutboxOptionsFactory</code>), as in <a href="#/reliability/outbox#register-the-outbox">Register the outbox</a>. The options token is <code>OUTBOX_MODULE_OPTIONS</code>. The store isn't an option: register it as a provider, as in <a href="#/reliability/outbox#keep-messages-in-your-database">Keep messages in your database</a>. Durations are milliseconds, or strings such as <code>'30s'</code> and <code>'1m'</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>transports</code></td>
<td>None</td>
<td>Named <code>OutboxTransport</code> classes or instances. <code>local</code>, the <code>@OnOutboxMessage()</code> handlers, is built in and reserved</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>None</td>
<td>Modules whose exports the transport classes inject</td>
</tr>
<tr>
<td><code>route</code></td>
<td>The only destination</td>
<td><code>(message) =&gt; name</code>: the one transport a message goes to. Required with handlers and transports, or several transports</td>
</tr>
<tr>
<td><code>relay.enabled</code></td>
<td><code>true</code></td>
<td><code>false</code> in instances that only produce or only consume</td>
</tr>
<tr>
<td><code>relay.pollInterval</code></td>
<td><code>'1s'</code></td>
<td>The wait between polls when idle</td>
</tr>
<tr>
<td><code>relay.batchSize</code></td>
<td><code>100</code></td>
<td>Messages per claim</td>
</tr>
<tr>
<td><code>relay.lease</code></td>
<td><code>'30s'</code></td>
<td>How long a claim is exclusive</td>
</tr>
<tr>
<td><code>relay.concurrency</code></td>
<td><code>10</code></td>
<td>Key groups published in parallel within a batch</td>
</tr>
<tr>
<td><code>relay.publishTimeout</code></td>
<td>A third of <code>lease</code></td>
<td>A slower publish counts as a failed attempt, and its <code>signal</code> aborts</td>
</tr>
<tr>
<td><code>retry.attempts</code></td>
<td><code>20</code></td>
<td>Total attempts, including the first, before the message is dead-lettered. <code>retry: 5</code> means 5 attempts; <code>retry: false</code>, a single attempt</td>
</tr>
<tr>
<td><code>retry.backoff</code></td>
<td><code>'1s'</code> doubling up to <code>'5m'</code>, equal jitter</td>
<td>An object with <code>delay</code>, <code>factor</code>, <code>maxDelay</code> and <code>jitter</code> (<code>'equal'</code>, <code>'full'</code> or <code>'none'</code>), or a function <code>(attempt, error, message) =&gt; duration</code></td>
</tr>
<tr>
<td><code>retry.retryIf</code></td>
<td>Every error</td>
<td><code>(error, attempt, message) =&gt; boolean</code>: <code>false</code> dead-letters the message at once</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td>With <code>NODE_ENV=production</code> and no registered store, startup fails; <code>true</code> runs on the in-memory store anyway</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Registers the module globally</td>
</tr>
</tbody></table>
<h3 id="stores">Stores</h3>
<p><code>new PostgresOutboxStore(options, outboxStorage)</code>, from <code>@nestjs/outbox/postgres</code>, and <code>new MySqlOutboxStore(options, outboxStorage)</code>, from <code>@nestjs/outbox/mysql</code>, take these options. Without <code>outboxStorage</code>, the store registers nowhere, which suits a script or a test.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>executor</code></td>
<td>Required</td>
<td>How the store reaches the database: one of the executors below, from the same entry point as the store. The other dialect's doesn't compile</td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_outbox'</code></td>
<td>On PostgreSQL, the schema of its tables, which its first migration creates: letters, digits and underscores, not starting with a digit, at most 63 characters. On MySQL, the prefix of its tables in the connection's database: lowercase letters, digits and underscores, not starting with a digit, at most 40 characters</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>, except with <code>NODE_ENV=production</code></td>
<td>Apply the pending migrations when the application starts. With <code>false</code>, startup fails with an <code>OutboxSchemaError</code> while the schema is behind</td>
</tr>
</tbody></table>
<p>Each executor takes your database client, and its own kind of transaction object, which <code>outbox.add()</code> and <code>processInTransaction()</code> then take:</p>
<table>
<thead>
<tr>
<th>Executor</th>
<th>Takes</th>
<th>Transaction object</th>
</tr>
</thead>
<tbody><tr>
<td><code>fromDrizzle(db)</code></td>
<td>A Drizzle database: on PostgreSQL, whichever its driver; on MySQL, <code>mysql2</code></td>
<td>The <code>tx</code> that <code>db.transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td>A <code>DataSource</code> of type <code>postgres</code>, <code>mysql</code> or <code>mariadb</code></td>
<td>The <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, or a <code>QueryRunner</code> after <code>startTransaction()</code></td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>A Prisma client, through a driver adapter such as <code>@prisma/adapter-pg</code>, or <code>@prisma/adapter-mariadb</code> for MySQL. <code>maxWait</code> (default <code>'10s'</code>) and <code>timeout</code> (default <code>'1m'</code>) limit the store's own transactions</td>
<td>The transaction client that <code>prisma.$transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>A <code>Kysely</code> instance with a PostgreSQL or MySQL dialect</td>
<td>The transaction that <code>db.transaction().execute()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromPg(pool)</code></td>
<td>PostgreSQL: a node-postgres <code>Pool</code>, or a connected <code>Client</code></td>
<td>A client, such as one from <code>pool.connect()</code>, after <code>BEGIN</code></td>
</tr>
<tr>
<td><code>fromMysql2(pool)</code></td>
<td>MySQL: a <code>mysql2/promise</code> pool, or a connection</td>
<td>A connection, such as one from <code>pool.getConnection()</code>, after <code>beginTransaction()</code></td>
</tr>
</tbody></table>
<p>The store's <code>migrate()</code> method applies the pending migrations at once, whatever the <code>migrate</code> option says, and resolves with the versions it applied. The static <code>migrationSql()</code> returns their SQL, with the bookkeeping, and <code>MySqlOutboxStore.migrationStatements()</code> returns the same statements, one per string. They take the <code>schema</code>, the versions to go <code>from</code> (default <code>0</code>, a new database) and <code>to</code> (default: the one the package needs), and <code>migrationSql()</code> takes <code>statementBreakpoints</code> too. From version 0 on PostgreSQL, the SQL starts with <code>CREATE SCHEMA IF NOT EXISTS</code>, which needs the CREATE privilege on the database: leave it out if someone created the schema for you. The static <code>schemaVersion</code> is the version the package needs.</p>
<p>The command line, <code>npx @nestjs/outbox</code>, takes <code>--url</code> (default <code>DATABASE_URL</code>) and <code>--schema</code> (default <code>nest_outbox</code>). A <code>mysql://</code> URL picks <code>MySqlOutboxStore</code>'s migrations, and needs <code>mysql2</code> installed:</p>
<table>
<thead>
<tr>
<th>Command</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>migrate</code></td>
<td>Applies the pending migrations, as <code>migrate: true</code> does at startup</td>
</tr>
<tr>
<td><code>status</code></td>
<td>Prints the schema's version and the one the package needs, and exits with 1 while the schema is behind</td>
</tr>
<tr>
<td><code>sql</code></td>
<td>Prints the SQL of <code>migrationSql()</code>, from <code>--from</code> to <code>--to</code>, without a database: PostgreSQL's, or MySQL's with <code>--dialect mysql</code>. <code>--statement-breakpoints</code> separates the statements for a drizzle-kit custom migration</td>
</tr>
</tbody></table>
<p>On MySQL, the store needs MySQL 8.4 LTS or 9.x, or MariaDB 11.4.7 and later, or 11.8.2 and later, with a strict <code>sql_mode</code>, MySQL's default: a lax <code>sql_mode</code>, or an earlier MariaDB, fails the startup.</p>
<h3 id="messages-and-handlers">Messages and handlers</h3>
<p>A message passed to <code>outbox.add(tx, message)</code> (<a href="#/reliability/outbox#save-the-order-and-its-messages-in-one-transaction">Save the order and its messages in one transaction</a>) has these fields:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Required</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>topic</code></td>
<td>Yes</td>
<td>What <code>route</code> and the handlers match on</td>
</tr>
<tr>
<td><code>payload</code></td>
<td>Yes</td>
<td>Serialized to JSON when <code>add()</code> runs</td>
</tr>
<tr>
<td><code>key</code></td>
<td>No</td>
<td>The ordering key: messages that share it are published one at a time, in commit order</td>
</tr>
<tr>
<td><code>headers</code></td>
<td>No</td>
<td>String headers, passed to transports</td>
</tr>
<tr>
<td><code>id</code></td>
<td>No</td>
<td>Your own unique id. The default is a UUIDv7; consumers deduplicate by it</td>
</tr>
<tr>
<td><code>delay</code> or <code>availableAt</code></td>
<td>No</td>
<td>Publish no earlier than this long from now, or than this point in time. Not both</td>
</tr>
</tbody></table>
<ul>
<li><code>@OnOutboxMessage(topic, options)</code> takes <code>consumer</code> (required: the name of the handler's inbox) and <code>inbox</code> (default <code>true</code>; <code>false</code> runs every delivery). <a href="#/reliability/outbox#handle-orderplaced-in-process">Handle order.placed in-process</a></li>
<li>A handler's context has <code>message</code>, <code>consumer</code>, <code>attempt</code>, <code>signal</code> and <code>processInTransaction(tx, work)</code>.</li>
<li><code>ClientProxyTransport(token, options)</code> emits the topic with an envelope of <code>id</code>, <code>topic</code>, <code>key</code>, <code>headers</code>, <code>createdAt</code> and <code>payload</code> (<code>OutboxEnvelope</code>). Its <code>toPacket(message, envelope)</code> option returns your own <code>pattern</code> and <code>data</code>. <a href="#/reliability/outbox#publish-to-the-analytics-microservice">Publish to the analytics microservice</a></li>
</ul>
<h3 id="services">Services</h3>
<table>
<thead>
<tr>
<th>Service</th>
<th>Methods</th>
</tr>
</thead>
<tbody><tr>
<td><code>Outbox</code></td>
<td><code>add(tx, messages)</code>, <code>notify()</code></td>
</tr>
<tr>
<td><code>OutboxRelay</code></td>
<td><code>stats()</code>: <code>pending</code>, <code>ready</code>, <code>leased</code>, <code>deadLetters</code>, <code>oldestDueAt</code>, <code>lagMs</code>, <code>inFlight</code>. <code>runOnce()</code>: <code>claimed</code>, <code>published</code>, <code>retried</code>, <code>deadLettered</code>, <code>released</code>, <code>leaseLost</code>. Also <code>notify()</code>, <code>start()</code> and <code>stop()</code></td>
</tr>
<tr>
<td><code>OutboxDeadLetters</code></td>
<td><code>list(query)</code> (by <code>topic</code>, <code>key</code>, <code>limit</code>, <code>offset</code>; newest first), <code>get(id)</code>, <code>requeue(target)</code>, <code>purge(target)</code>. A target is an id, an array of ids, or a filter by <code>ids</code>, <code>topic</code>, <code>key</code>, <code>failedBefore</code>, or <code>all: true</code>. <a href="#/reliability/outbox#retries-and-the-dead-letter-queue">Retries and the dead-letter queue</a></td>
</tr>
<tr>
<td><code>OutboxInbox</code></td>
<td><code>process(consumer, id, work)</code>, <code>processInTransaction(tx, consumer, id, work)</code>, <code>prune(olderThan)</code>. Both <code>process</code> methods resolve <code>duplicate</code>, and <code>result</code> when <code>work</code> ran</td>
</tr>
</tbody></table>
<h3 id="events">Events</h3>
<p><code>OutboxEvents.events$</code> emits each event, and publishes it on its <code>node:diagnostics_channel</code> channel. Every payload has <code>type</code> and the <code>message</code>. <a href="#/reliability/outbox#run-several-instances">Run several instances</a> counts them. Catch errors inside your subscribers: RxJS and <code>diagnostics_channel</code> both rethrow a subscriber's error as an uncaught exception.</p>
<table>
<thead>
<tr>
<th>Event</th>
<th>Channel</th>
<th>Other fields</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>published</code></td>
<td><code>nestjs:outbox:published</code></td>
<td><code>transport</code>, <code>durationMs</code></td>
<td>A transport accepted the message</td>
</tr>
<tr>
<td><code>retry-scheduled</code></td>
<td><code>nestjs:outbox:retry-scheduled</code></td>
<td><code>transport</code>, <code>error</code>, <code>attempt</code>, <code>delayMs</code></td>
<td>A publish failed and will be retried</td>
</tr>
<tr>
<td><code>dead-lettered</code></td>
<td><code>nestjs:outbox:dead-lettered</code></td>
<td><code>transport</code>, <code>error</code>, <code>attempt</code>, <code>reason</code></td>
<td>The message moved to the dead letters. Alert on it</td>
</tr>
<tr>
<td><code>lease-lost</code></td>
<td><code>nestjs:outbox:lease-lost</code></td>
<td>None</td>
<td>Another relay took the message over mid-publish, so it may be published twice</td>
</tr>
</tbody></table>
<p>A dead letter's <code>reason</code> is <code>exhausted</code> (the retries ran out) or <code>rejected</code> (a <code>NonRetryableMessageError</code>, or <code>retryIf</code> returned <code>false</code>).</p>
<h3 id="errors">Errors</h3>
<p>None of them carries an HTTP status. <code>OutboxError</code> is the base class of the four that the package throws.</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>Raised when</th>
</tr>
</thead>
<tbody><tr>
<td><code>OutboxTransactionRequiredError</code></td>
<td><code>add()</code> or <code>processInTransaction()</code> got no transaction handle, or a store refused a handle that isn't a transaction</td>
</tr>
<tr>
<td><code>OutboxPublishTimeoutError</code></td>
<td>A publish outlived <code>relay.publishTimeout</code> (<code>timeoutMs</code>). Counted as a failed attempt</td>
</tr>
<tr>
<td><code>OutboxNoHandlerError</code></td>
<td>No <code>@OnOutboxMessage()</code> handler for the topic in this process (<code>topic</code>). Retried</td>
</tr>
<tr>
<td><code>OutboxSchemaError</code></td>
<td>The store's schema is behind the package's migrations while <code>migrate</code> is off, or applying them failed (<code>cause</code>): startup and every call fail until it's fixed. With the <code>schema</code>, its <code>version</code> and the <code>requiredVersion</code>. From <code>@nestjs/outbox/postgres</code> and <code>@nestjs/outbox/mysql</code></td>
</tr>
<tr>
<td><code>NonRetryableMessageError</code></td>
<td>You throw it from a handler or transport to dead-letter the message without retrying</td>
</tr>
</tbody></table>
`
})
