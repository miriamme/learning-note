registerDocument("/http/webhooks", {
  ko: `<p><code>@nestjs/webhooks</code>은 거래 커밋 후 파트너에게 서명, 웹훅을 재조립하고, 웹훅을 검증하여 원시체에 수신합니다.</p>
<blockquote>
<p>완전한 상점에서 결제 프로바이더의 webhooks에 대한 <strong>Hint</strong>, Node.js에서 webhooks로 결제를 수행하십시오. <a href="#/tutorials/payments-webhooks">↗ Accept payments with webhooks in Node.js</a></p>
</blockquote>
<p>고양이 식품 및 공급을위한 온라인 상점은 고양이 대피소 및 리셀러에게 판매하여 대량으로 구매하고 API를 통해 판매합니다. Northside Pet Supplies, 리셀러, 주문 장소 및 그것을 선박 할 때 알고 싶어, 오염없이 취소 될 때 : 그것의 창고 시스템에 webhook. 상점은 webhooks를 너무받습니다. 지불 프로바이더는 지불을 보고, 캐리어는 선적을보고. 두 방향은 간단하고 두 가지 모두 같은 방법으로 잘못 이동:</p>
<ul>
<li><strong>Sending.</strong> 순서 투입 후에 <code>fetch()</code>는 과정이 간 죽을 때 잃고, 그 후에 뒤를 구르는 거래를 위해 보내집니다. 재try는 파트너에게 알리지 않고 동일한 이벤트를 두 번 보냅니다. 모든 파트너는 집에서 서명을 위한 자체의 정선기를 작성합니다. 한 시간 동안 내려가는 파트너는 망치로 져, 죽은 엔드 포인트는 결코 꺼지지 않고 아무도 "그것을 보내지 않는 데?"에 응답 할 수 없습니다. 그리고 URL 파트너 유형은 서버 측 요청을 금지하는 대기 발생: <code>https://169.254.169.254/</code>는 구름 자격 증명과 답변.</li>
<li><strong>Receiving.</strong> 서명은 몸에 틀에 넣고 일련되고 다시 일련됩니다 (그것의 선 공간은 그것을 끊고, 탬퍼 몸은 통행할 수 있습니다), 일정한 시간에 대신 <code>===</code>와 비교해, 타임탬프 창 없이, 그리고 적색한 사건은 핸들러 두번 뛰습니다: 순서는 두번 지불했습니다, 또는 두번 발송했습니다.</li>
</ul>
<p><code>@nestjs/webhooks</code>은 구성하는 두 가지 방향을 만듭니다. 아웃고 웹훅은 아웃 박스를 통해 여행 : <code>webhooks.dispatch()</code>는 주문과 동일한 거래에서 메시지를 추가하고 파트너의 엔드 포인트에 밖으로 작업자 팬을 커밋 한 후, 각 요청을 서명합니다 표준 웹훅은 약 2 일 동안 백오프와 함께 전달, 모든 시도의 로그를 유지하고 요청에 다시 재생합니다. 들어오는 webhooks는 원체의 서명을 확인하고 redeliveries를 건너는 <code>@VerifyWebhook()</code>의 한 데코레이터입니다. <a href="#/reliability/outbox">↗ outbox</a> <a href="https://www.standardwebhooks.com">↗ Standard Webhooks</a></p>
<p>이 튜토리얼에서는, 저장소의 주문 API에 webhooks를 추가할 수 있습니다. PostgreSQL에서 Drizzle을 가진:</p>
<ul>
<li>파트너는 <code>order.shipped</code> 및 <code>order.cancelled</code>를 API로 구독하고, 한 번의 비밀을 볼 수 있습니다.</li>
<li>API는 커밋 후 웹훅을 보내고, 서명하고 파트너가 다운되는 동안 그들을 retries합니다.</li>
<li>파트너는 배달 로그를 읽고, 재플레이에 요청합니다.</li>
<li>API는 결제 프로바이더의 결제 웹훅 (Standard Webhooks) 및 캐리어의 배송 웹훅 (Stripe's 계획)을 수신하고 원료 몸에 확인 한 즉시 처리됩니다.</li>
<li>비밀은 틈없이 회전, 상점의 네트워크 내부의 점은 거부되는 URL.</li>
</ul>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/webhooks</code></pre>
<p>튜토리얼은 PostgreSQL에서 실행되며, <a href="https://orm.drizzle.team">Drizzle ORM</a>과 <a href="#/data/drizzle">@nestjs/drizzle</a>을 통해 <code>pg</code> 드라이버: 엔드포인트와 전달 로그는 데이터베이스에서 라이브로 라이브로, 데이터베이스 서버에서 애플리케이션의 모든 인스턴스를 능가합니다. TypeORM, 또는 MySQL을 사용하나요? 튜토리얼을 따르고, "TypeORM"과 " MySQL"을 사용하여 변경 사항에 대한 데이터베이스에 웹훅을 유지하십시오. <a href="#/http/webhooks#keep-webhooks-in-your-database">↗ Keep webhooks in your database</a></p>
<p>아웃고링 웹훅은 아웃 박스 메시지이며 수신 된 사람은 아웃 박스의 인 박스와 분리되어 있으므로 애플리케이션은 아웃 박스도 (<code>@nestjs/outbox</code>, 설치 및 아웃 박스 튜토리얼에서 설정)를 실행합니다. <a href="#/reliability/outbox">↗ the outbox tutorial</a></p>
<p>예를 들어, 온라인 상점의 주문 API는 카탈로그를 유지하고, 그 호출 파트너, 그리고 그 자체의 세 테이블에 자신의 명령, 나중에 섹션을 읽고 쓰기. 그들은 예를 들어의 데이터, 뭔가 webhooks 필요: webhooks'와 outbox의 테이블은 그들의 상점에 속한다, 생성으로, 당신의 데이터베이스 쇼에 webhooks를 유지. <a href="#/http/webhooks#keep-webhooks-in-your-database">↗ Keep webhooks in your database</a></p>
<p><code>products</code> 카탈로그입니다:</p>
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
</tbody></table>
<p><code>partners</code>은 API를 통해 대량으로 구매하는 고양이 대피소 및 리셀러를 보유하며, 웹훅을받습니다.</p>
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
<td><code>northside</code>과 같은 기본 키</td>
</tr>
<tr>
<td><code>name</code></td>
<td><code>text</code></td>
<td><code>Northside Pet Supplies</code>과 같은 디스플레이 이름</td>
</tr>
<tr>
<td><code>api_key_hash</code></td>
<td><code>text</code></td>
<td>파트너의 API 키의 SHA-256, hex. Unique</td>
</tr>
</tbody></table>
<p><code>orders</code>는 <code>status</code>가 <code>placed</code>에서 <code>paid</code> 및 <code>shipped</code>로 이동하거나 <code>cancelled</code>로 <code>orders</code> 파트너를 보유하고 있습니다.</p>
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
<td><code>partner_id</code></td>
<td><code>text</code></td>
<td><code>partners.id</code> 참조</td>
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
<td><code>placed</code>, <code>paid</code>, <code>shipped</code> 또는 <code>cancelled</code></td>
</tr>
<tr>
<td><code>payment_id</code></td>
<td><code>text</code></td>
<td>Nullable 설명합니다. 주문이 지불되면 설정.</td>
</tr>
<tr>
<td><code>tracking_number</code></td>
<td><code>text</code></td>
<td>Nullable 설명합니다. 주문이 발송될 때 설정됩니다.</td>
</tr>
</tbody></table>
<p>다른 열은 null이 아닙니다.</p>
<p>카탈로그에는 2499 센트 및 <code>clumping-litter-10l</code>에서 2 개의 제품, <code>salmon-kibble-2kg</code>이 있으며, 두 개의 파트너는 API 키 (파트너에서 실제 하나)를 샘플합니다.</p>
<table>
<thead>
<tr>
<th>파트너</th>
<th><code>id</code></th>
<th>API 키</th>
</tr>
</thead>
<tbody><tr>
<td>Northside Pet Supplies, 리셀러</td>
<td><code>northside</code></td>
<td><code>partner_northside_7c1d2e</code></td>
</tr>
<tr>
<td>Riverside Cat Shelter</td>
<td><code>riverside</code></td>
<td><code>partner_riverside_91ab44</code></td>
</tr>
</tbody></table>
<h2 id="keep-webhooks-in-your-database">데이터베이스에서 webhooks를 유지.</h2>
<p>webhooks를 만들거나, 아웃박스를 위해 아무 것도 없습니다. 테이블, 엔티티티티 또는 Prisma 모델도 없습니다. 두 개의 상점을 등록하고 각각 자체 스키마, <code>nest_webhooks</code> 및 <code>nest_outbox</code>를 생성하고 마이그레이션합니다. 개발 및 테스트의 시작과 <code>npx @nestjs/webhooks migrate</code> 및 <code>npx @nestjs/outbox migrate</code>로 생산하거나 자신의 마이그레이션에서 <code>migrationSql()</code>를 사용합니다.</p>
<p>패키지는 비밀과 함께 엔드포인트를 유지, 메시지는 파견, 그들의 배달 및 상점에서 모든 시도의 로그, 그것은 두 계약, <code>WebhookEndpointStore</code> 및 <code>WebhookDeliveryStore</code>을 통해 읽는. 모듈은 메모리에 보관할 때까지: 첫 번째 실행에 대한 벌금, 그러나 재시작은 모든 종료 배달을 잃고, 두 개의 인스턴스는 공유하지 않습니다.</p>
<blockquote>
<p><code>NODE_ENV=production</code>과 <code>allowInMemoryStorage: true</code>를 설정하지 않는 매장 등록, 시작 실패, 경고.</p>
</blockquote>
<p>PostgreSQL에서 패키지의 저장소를 등록, <code>@nestjs/webhooks/postgres</code>에서 <code>PostgresWebhookStore</code>. 아웃 박스는 트랜잭션에서 웹훅을 전송하고 수신 한 번에 탈취 한 inbox의 경우, 메시지에 대해, 아웃 박스 튜토리얼에서 <code>@nestjs/outbox/postgres</code>에서 <code>PostgresOutboxStore</code>를 호출합니다. 데이터베이스 클라이언트를 통해 SQL을 실행하면 이미 애플리케이션을 가지고 있으며, 자신의 스키마에 테이블을 보관합니다. <code>WebhooksModule</code> 및 <code>OutboxModule</code> 옆에 루트 모듈에서 한 번 등록 된 일반 프로바이더입니다. 모든 4는 응용 분야입니다. <code>AppModule</code>는 Drizzle 데이터베이스와 그 패키지의 저장 레지스트리를 주입하는 공장으로 각각을 만듭니다. <a href="#/reliability/outbox#keep-messages-in-your-database">↗ the outbox tutorial</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>{
  // Outbox messages and the inbox, in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
},
{
  // Endpoints, deliveries and their log, in your database, in a schema of their own (nest_webhooks)
  provide: PostgresWebhookStore,
  inject: [getDrizzleToken(), WebhooksStorage],
  useFactory: (db: Database, webhooksStorage: WebhooksStorage) =&gt;
    new PostgresWebhookStore({ executor: fromDrizzle(db) }, webhooksStorage),
},</code></pre>
<p><code>fromDrizzle(db)</code>은 상점의 실행자입니다: 그것은 <code>pg</code> 또는 PGlite와 같은 그것을 사용하는 운전사가 있는 당신의 Drizzle 데이타베이스를 통해서 그들의 진술을 실행합니다. <code>fromPg(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> 및 <code>fromKysely(db)</code>은 노드 포스트 풀, TypeORM, Prisma 및 Kysely와 동일합니다. <code>@nestjs/webhooks/postgres</code> 및 <code>@nestjs/outbox/postgres</code> 모두 내보내기, 그래서 <code>AppModule</code>는 <code>fromDrizzle</code>을 한 번, 두 상점 모두. 시작시 각 모듈은 저장을 사용합니다.</p>
<p><code>schema</code>를. webhook 저장소는 <code>schema</code>의 테이블을 소유, <code>nest_webhooks</code> (<code>schema</code> 옵션 이름은 다른) 유지합니다. MySQL에서는 스키마가 없는 경우, <code>schema</code>의 이름과 연결 데이터베이스의 테이블이 있습니다. <code>nest_webhooks_endpoints</code> 등.</p>
<table>
<thead>
<tr>
<th>테이블</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>nest_webhooks.endpoints</code></td>
<td>파트너의 종점: URL, 이벤트 유형, 종, 비밀</td>
</tr>
<tr>
<td><code>nest_webhooks.messages</code></td>
<td>byte의 byte, 파견 된 것</td>
</tr>
<tr>
<td><code>nest_webhooks.deliveries</code></td>
<td>메시지 및 엔드포인트 당 하나, 그 상태, 시도 및 임대</td>
</tr>
<tr>
<td><code>nest_webhooks.delivery_attempts</code></td>
<td>로그: 모든 시도, 상태 코드와, 응답 및 얼마나 오래 걸렸다</td>
</tr>
<tr>
<td><code>nest_webhooks.migrations</code></td>
<td>매장의 스키마의 버전</td>
</tr>
</tbody></table>
<p>아웃박스의 저장소는 <code>nest_outbox</code> (<code>nest_outbox_messages</code> 등, MySQL)의 메시지, 죽은 문자 및 inbox를 아웃박스 튜토리얼에서 유지합니다. 그들은 상점에 속합니다. 마이그레이션은 만들지 않으며, 자신의 테이블은 그들과 충돌 할 수 없습니다. 패키지에 대한 몇 가지 선택 : <a href="#/reliability/outbox#keep-messages-in-your-database">↗ the outbox tutorial</a></p>
<ul>
<li>endpoint의 비밀은 JSON 배열, 최신의 첫 번째입니다. 교체 중, 오래된 비밀은 expiry와 함께 오버랩에 머물. <code>encryption</code> 구성 (등록 모듈 참조), 저장 된 것은 밀봉 된 것. <a href="#/http/webhooks#register-the-modules">↗ Register the modules</a></li>
<li>메시지의 <code>body</code>은 <code>text</code>, <code>jsonb</code>입니다. 서명하고 전송 된 정확한 JSON이며 <code>jsonb</code>는 다시 포맷 할 것입니다. 요청을 저장하고 서명은 더 이상 재생을 확인할 수 없습니다.</li>
<li>배달은 메시지와 엔드포인트에 따라 독특합니다. 배달을 생성하는 팬 아웃은 커밋 후 실행됩니다. 아웃 박스 내부는 두 번 실행할 수 있습니다. 독특한 키는 두 번째 런트 인서트를 아무것도 만듭니다.</li>
<li>배송에서 최종점으로 외국의 열쇠가 없습니다. 삭제 된 엔드포인트의 로그가 유지됩니다. 조건은 배송으로 이동합니다.</li>
<li>epoch milliseconds (<code>bigint</code>)는 패키지의 시계에서 데이터베이스가 절대로 없습니다.</li>
</ul>
<p><strong>Migrations.</strong> 패키지는 버전의 마이그레이션으로 스키마를 발송하고, 상점은 그들 스스로를 적용합니다. <code>migrate</code> 옵션으로, 각은 릴레이 및 노동자 실행 전에 시작에 아직 없었던 스키마가 하나씩 적용되며, 고문 잠금을 보유하는 하나의 거래에서: 함께 시작되는 여러 가지 인스턴스의, 하나의 마이그레이션, 다른 사람은 아무것도 할 수 없습니다. <code>migrate</code>는 <code>NODE_ENV=production</code>를 제외한 <code>true</code>로 기본값입니다. 개발 및 테스트에서 상점은 첫 번째 시작에 스키마를 만들고, 마이그레이션은 자신의 테이블을 만듭니다.</p>
<p>프로덕션에서 애플리케이션의 새로운 버전이 시작되기 전에 마이그레이션을 적용하므로, 예를 들어 스키마를 변경하지 않는 경우, 회전 배치의 중간에, 그것은 바쁜 테이블을 잠금을 해제하고, 최소 - 개인 데이터베이스 사용자는 어쨌든 할 수 없습니다. 패키지의 명령줄은 <code>npx drizzle-kit migrate</code> 옆에 배치 단계에서 수행됩니다. <code>DATABASE_URL</code>, 또는 <code>--url</code>에서 데이터베이스를 읽고 <code>pg</code>가 설치해야 합니다.</p>
<pre data-lang="bash"><code>$ npx @nestjs/webhooks status
Schema "nest_webhooks" is at version 0; this version of @nestjs/webhooks needs version 1.
$ npx @nestjs/webhooks migrate
Migrated schema "nest_webhooks" to version 1 (applied 1).
$ npx @nestjs/outbox migrate
Migrated schema "nest_outbox" to version 1 (applied 1).</code></pre>
<p><code>status</code> 출구 1 의 스키마가 뒤에있는 동안, 이는 CI에 대한 체크를한다. 대신 자신의 마이그레이션 도구를 사용하여 마이그레이션을 적용하려면 <code>npx @nestjs/webhooks sql</code> 및 <code>npx @nestjs/outbox sql</code>에서 SQL을 가져 오거나 <code>PostgresWebhookStore.migrationSql()</code> 및 <code>PostgresOutboxStore.migrationSql()</code> 코드에서 : 모든 마이그레이션의 문, 버전 기록하는 책 유지. TypeORM과 Drizzle의 migrators로 한 거래에서 각각 실행하십시오. TypeORM을 사용하면 자신의 마이그레이션이 아니라, 그 다음에 한 번에 그것은 당신의 필수품을 생성합니다.</p>
<pre data-lang='typescript title="typeorm/migrations/1790801311590-WebhookStores.ts"'><code>import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { PostgresWebhookStore } from '@nestjs/webhooks/postgres';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class WebhookStores1790801311590 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
    await queryRunner.query(PostgresOutboxStore.migrationSql());
    await queryRunner.query(PostgresWebhookStore.migrationSql());
  }

  async down(): Promise&lt;void&gt; {
    throw new Error('The webhook and outbox stores have no down migrations.');
  }
}</code></pre>
<p>drizzle-kit을 사용하면 저장소 당 사용자 정의 마이그레이션을 만들고, 각각의 파일을 SQL로 작성하고, 문장 사이의 <code>--&gt; statement-breakpoint</code> 라인 : Drizzle의 migrator는 PGlite가 필요합니다. 코드에서 <code>migrationSql()</code> <code>statementBreakpoints: true</code>는 동일하게 반환합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=outbox
$ npx @nestjs/outbox sql --statement-breakpoints &gt; drizzle/20261103120000_outbox/migration.sql
$ npx drizzle-kit generate --custom --name=webhooks
$ npx @nestjs/webhooks sql --statement-breakpoints &gt; drizzle/20261103120100_webhooks/migration.sql</code></pre>
<p>MySQL에서, 상점의 <code>migrationStatements()</code>는 문자열 당 하나의 문에 반환, TypeORM 마이그레이션은 호출 당 하나씩 실행:</p>
<pre data-lang='typescript title="typeorm/mysql-migrations/1790801311590-WebhookStores.ts"'><code>for (const statement of [...MySqlOutboxStore.migrationStatements(), ...MySqlWebhookStore.migrationStatements()]) {
  await queryRunner.query(statement);
}</code></pre>
<p><code>migrate</code>을 끄는 가게는 스키마가 <code>WebhookSchemaError</code> (아웃박스의 저장, <code>OutboxSchemaError</code>)로 시작을 실패한 후, 이 세 가지 방법을 이름을 붙이고, 스키마가 재시작하지 않고도 알 수 있는 동일한 방법을 호출합니다. 롤링 배포 중에 애플리케이션의 이전 버전은 새로운 하나의 마이그레이션을하는 스키마에서 실행 유지. 더 다운 마이그레이션이 없습니다.</p>
<p><strong>Transactions.</strong> webhook 저장소의 방법이 거래가 걸립니다. <code>webhooks.dispatch(tx, ...)</code>은 아웃 박스의 저장소를 통해 거래의 아웃 박스에 메시지를 추가하고 <code>webhook.processInTransaction(tx, ...)</code>는 아웃 박스의 인 박스에 들어오는 webhook을 기록합니다. 커밋 후 팬 아웃, 노동자 및 다른 모든 상점의 자체 연결에서 실행합니다. Drizzle을 통해 <code>tx</code>는 <code>db.transaction()</code>가 콜백을 다음 섹션으로 표시합니다. 아웃박스의 저장소는 데이터베이스 자체를 거부하며, 그 진술은 <code>OutboxTransactionRequiredError</code>와 함께 전달하는 것을 말한다. 다른 실행자와 함께 <code>BEGIN</code> (풀이 아닌), TypeORM <code>EntityManager</code> <code>dataSource.transaction()</code>, Prisma의 대화 형 거래 클라이언트 또는 Kysely 거래에서 노드 포스트 클라이언트를 전달합니다.</p>
<p><strong>Isolation.</strong> READ COMMITTED, PostgreSQL의 기본 격리 수준에 의존하는 상점은 다음과 같습니다. 각 다른 종의 종들은 연속화 오류로 실패할 수 있는 엄격한 수준 아래에서. 시작시, 각 데이터베이스의 <code>default_transaction_isolation</code>을 확인하고, 엄격하게 경우 실패합니다. 자신의 거래는 어떤 수준에서 실행할 수 있습니다. REPEATABLE READ 또는 SERIALIZABLE에서 <code>processInTransaction()</code>가 트랜잭션에서 처리하는 들어오는 웹훅의 사본 인 경우, 첫 번째 것을 권고하는 것을 경주하는 것은 중복으로 건너 뛰는 대신 PostgreSQL의 serialization 오류가 실패합니다. 보낸 사람은 오류가 발생하며, 재부트가 기록 된 웹훅을 찾습니다.</p>
<p>TypeORM. <code>TypeOrmModule</code>은 <code>AppModule</code>의 <code>DrizzleModule</code>의 자리를 차지하며 <code>DataSource</code>의 두 매장은 <code>fromTypeOrm()</code>를 통해 제공합니다.</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>{
  // Outbox messages and the inbox, in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [DataSource, OutboxStorage],
  useFactory: (dataSource: DataSource, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromTypeOrm(dataSource) }, outboxStorage),
},
{
  // Endpoints, deliveries and their log, in your database, in a schema of their own (nest_webhooks)
  provide: PostgresWebhookStore,
  inject: [DataSource, WebhooksStorage],
  useFactory: (dataSource: DataSource, webhooksStorage: WebhooksStorage) =&gt;
    new PostgresWebhookStore({ executor: fromTypeOrm(dataSource) }, webhooksStorage),
},</code></pre>
<p>튜토리얼이 Drizzle의 <code>tx</code>를 <code>dispatch()</code> 및 <code>processInTransaction()</code>로 전달하면 <code>EntityManager</code>를 <code>dataSource.transaction()</code>가 콜백을 핸디하고 <code>Webhooks&lt;EntityManager&gt;</code>을 주입합니다. 아웃박스의 저장은 <code>dataSource.manager</code>을 거부하며, 그 쓰기는 스스로를 갖게 됩니다. 이것은 순서 service's <code>cancelOrder()</code>, 보낸 order.shipped 및 order.cancelled 이후 커밋, TypeORM: <a href="#/http/webhooks#send-ordershipped-and-ordercancelled-after-the-commit">↗ Send order.shipped and order.cancelled after the commit</a></p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>const order = await this.dataSource.transaction(async (manager) =&gt; {
  const row = await manager.findOne(OrderEntity, { where: { id, partnerId: partner.id }, lock: { mode: 'pessimistic_write' } });
  if (!row) {
    throw new NotFoundException(\`Order \${id} not found\`);
  }
  if (row.status === 'shipped' || row.status === 'cancelled') {
    throw new ConflictException(\`Order \${id} is \${row.status}\`);
  }
  await manager.update(OrderEntity, id, { status: 'cancelled' });

  // The transaction's EntityManager: the webhook is sent only if the cancellation commits.
  const data: OrderCancelled = { orderId: id, reason };
  await this.webhooks.dispatch(manager, { type: 'order.cancelled', tenant: row.partnerId, data });
  return { ...row, status: 'cancelled' as const };
});</code></pre>
<p><code>migration:generate</code>은 데이터베이스와 상관없이 여러분의 유입과 그 외의 유입을 갖게 됩니다.</p>
<p>MySQL. MySQL 8.4 또는 9.x에서 저장 저장 및 <code>@nestjs/outbox/mysql</code> 및 <code>@nestjs/webhooks/mysql</code>에서 실행자를 대신 가져 오기. 프로바이더는 <code>MySqlOutboxStore</code> 및 <code>MySqlWebhookStore</code>과 동일하며, <code>drizzle-orm/mysql2</code>의 Drizzle 데이터베이스에 있습니다.</p>
<pre data-lang='typescript title="mysql/app.module"'><code>import { MySqlOutboxStore } from '@nestjs/outbox/mysql';
import { fromDrizzle, MySqlWebhookStore } from '@nestjs/webhooks/mysql';
import { drizzle } from 'drizzle-orm/mysql2';
// ...
DrizzleModule.forRootAsync({
  // Drizzle on MySQL: a mysql2 pool on DATABASE_URL (mysql://), whose database holds the stores' tables too
  useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
}),
// ...
{
  // Outbox messages and the inbox, in your database, in tables of their own (nest_outbox_*)
  provide: MySqlOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
    new MySqlOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
},
{
  // Endpoints, deliveries and their log, in your database, in tables of their own (nest_webhooks_*)
  provide: MySqlWebhookStore,
  inject: [getDrizzleToken(), WebhooksStorage],
  useFactory: (db: Database, webhooksStorage: WebhooksStorage) =&gt;
    new MySqlWebhookStore({ executor: fromDrizzle(db) }, webhooksStorage),
},</code></pre>
<p>다른 클라이언트와 함께, executor는 <code>mysql2/promise</code> 풀을 위한 <code>mysql</code>2 (풀), fromTypeOrm (dataSource)를 위한 mysq l, fromPrisma (prisma)의 <code>DataSource</code>를 위한 <code>@prisma/adapter-mariadb</code>, 또는 fromKysely (db)를 통해 Prisma를 위한 mysQlDialect. PostgreSQL과는 다른 점은:</p>
<ul>
<li>테이블, <code>schema</code>이 아닌. MySQL은 데이터베이스 내에서 스키마가 없습니다. 따라서 상점은 연결의 데이터베이스에서 테이블을 유지하고 URL의 경로에서, 다음으로, <code>schema</code>는 접두사가됩니다. <code>nest_webhooks_endpoints</code>, <code>nest_webhooks_deliveries</code> 등, 아웃 박스에 <code>nest_outbox_messages</code>. 그것은 대부분의 40 문자에서 더 낮은 문자, 숫자 및 밑줄을 가지고 있습니다.</li>
<li><strong>당신의 거래.</strong> <code>dispatch()</code> 및 <code>processInTransaction()</code> 작업 REPEATABLE READ, MySQL의 기본값은 READ COMMITTED: 구성할 수 없습니다., 저장은 데이터베이스의 기본값을 확인하지 않습니다. MySQL은 트랜잭션(error 1213)에 있는 deadlock을 깰 때 전체 트랜잭션을 다시 롤하고 클라이언트의 오류가 코드를 도달합니다. 트랜잭션을 다시 실행합니다. 상점은 자신의 거래를 다시 실행. <code>processInTransaction()</code>로 한 웹훅의 사본이 한 번에 도착하면 첫 번째 거래 목록이 다시 시작됩니다. 보낸 사람은 오류를 얻고 재스트가 진행됩니다.</li>
<li><strong>열쇠는 경계됩니다.</strong> Ids 및 <code>tenant</code>s는 색인이 붙은 열입니다: 대부분의 255 특성, 패키지의 자신의 ids 및 <code>tenant</code> 체재에 그것의 한계가 있는 <code>tenant</code>를 위해 256. 수신 webhook의 ID는 대부분의 255 문자의 inbox의 키로 이동하고, verifier는 핸들러가 실행하기 전에 401과 함께 모든 데이터베이스에 더 긴 ID를 거부합니다.</li>
<li><strong>Migrations는 하나의 거래가 아닙니다.</strong> MySQL은 각 DDL 문에 각각 투입하므로 <code>migrate</code>은 잠금 (<code>GET_LOCK()</code>)에서 한 번에 문에 적용하고, 문에 다시 실패한 실행을 적용합니다. 자신의 도구는 위의 <strong>Migrations</strong>의 TypeORM 마이그레이션으로도 호출 당 하나의 문이 전송되어야합니다. 명령행은 <code>mysql://</code> URL을 가지고 있으며, <code>sql --dialect mysql</code>는 MySQL의 SQL을 인쇄합니다. MySQL migrator가 Breakpoint 당 하나의 문장을 보내기 때문에 drizzle-kit 맞춤 마이그레이션을 위해 <code>--statement-breakpoints</code>를 추가합니다.</li>
<li>서버. 상점은 시작시 확인, MariaDB를 거부, 데이터베이스없이 연결, 그리고 엄격한 (MySQL의 기본은) <code>sql_mode</code>. <code>NO_BACKSLASH_ESCAPES</code>를 너무 유지.</li>
</ul>
<p>다른 데이터베이스에 대해, 자신의 상점을 작성: 저장 계약은 그것이해야 하는 것을 말한다. <a href="#/http/webhooks#the-store-contract">↗ The store contract</a></p>
<h2 id="register-the-modules">모듈을 등록합니다.</h2>
<p><code>OutboxModule</code> 및 <code>WebhooksModule</code>를 <code>DrizzleModule</code> 옆에 루트 모듈에 등록하면, Drizzle 데이터베이스를 <code>providers</code>에 저장합니다. 기능 모듈은 다음 섹션에서 내장됩니다.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { WebhooksModule, WebhooksStorage } from '@nestjs/webhooks';
import { fromDrizzle, PostgresWebhookStore } from '@nestjs/webhooks/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { OrdersModule } from './orders/orders.module.js';
import { PartnerWebhooksModule } from './partner-webhooks/partner-webhooks.module.js';

@Module({
  imports: [
    // A pg pool on DATABASE_URL, closed in onApplicationShutdown(), after the relay and the
    // worker drained. The services inject it with @InjectDrizzle(), the stores' factories too.
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    // Outgoing webhooks travel through the outbox: dispatched in the order's transaction,
    // handed to the webhooks worker after the commit.
    OutboxModule.forRootAsync({
      useFactory: () =&gt; ({
        relay: { enabled: process.env.OUTBOX_RELAY !== 'off', pollInterval: '1s' },
      }),
    }),
    WebhooksModule.forRootAsync({
      useFactory: () =&gt; ({
        // The types partners may subscribe to; dispatch() refuses any other.
        eventTypes: ['order.shipped', 'order.cancelled'],
        // Ten attempts: 5s, 20s, 80s, ... capped at a day, about two days in all.
        retry: { attempts: 10, backoff: { delay: '5s', factor: 4, maxDelay: '1d' } },
        // An endpoint that fails every attempt for five days is switched off.
        disableEndpointAfter: '5d',
        delivery: {
          timeout: '15s',
          // Development only: deliver over http:// and to this machine. Without it, only
          // public https:// endpoints are accepted.
          allowHttp: process.env.WEBHOOKS_ALLOW_LOCAL === '1',
          allowPrivateNetworks: process.env.WEBHOOKS_ALLOW_LOCAL === '1',
        },
        worker: { enabled: process.env.WEBHOOKS_WORKER !== 'off', pollInterval: '1s' },
        // Endpoint secrets at rest: the first key encrypts, every key decrypts.
        encryption: process.env.WEBHOOKS_ENCRYPTION_KEYS
          ? { keys: process.env.WEBHOOKS_ENCRYPTION_KEYS.split(',').map((key) =&gt; key.trim()) }
          : undefined,
      }),
    }),
    OrdersModule,
    PartnerWebhooksModule,
  ],
  providers: [
    {
      // Outbox messages and the inbox, in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    {
      // Endpoints, deliveries and their log, in your database, in a schema of their own (nest_webhooks)
      provide: PostgresWebhookStore,
      inject: [getDrizzleToken(), WebhooksStorage],
      useFactory: (db: Database, webhooksStorage: WebhooksStorage) =&gt;
        new PostgresWebhookStore({ executor: fromDrizzle(db) }, webhooksStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>WebhooksModule</code>은 아웃 박스가 필요합니다. <code>dispatch()</code>는 <code>Outbox.add()</code>이며, 프로바이더에 대한 헌신적인 메시지를 전달하는 팬 아웃은 아웃 박스 핸들러입니다. <code>OutboxModule</code>없이, 시작은 실패하고 말한다. outbox의 <code>relay</code> 손은 팬 아웃에 메시지를 투입하고, 매 초마다 오염, <code>OUTBOX_RELAY=off</code>는 꺼집니다. 옵션의 나머지는 애플리케이션이 시작될 때 해결했습니다.</p>
<ul>
<li><code>eventTypes</code>: 이 애플리케이션은 메시지 유형이 전송. <code>dispatch()</code>는 다른 것을 거부, 그래서 메시지에서 알려진 유형과 함께 하나에 가입하는 엔드 포인트를.</li>
<li><code>retry</code>: 구문과 공유된 구문, HTTP 클라이언트와 탄력. 10 시도, 그리고 5 초에서 시작 백 오프, 네 폴을 성장하고, 지터와 함께 하루에 캡핑된다 : 표준 Webhooks 사양은 추천, "<code>retry</code> 일정은 여러 일 동안.</li>
<li><code>disableEndpointAfter</code>: 단 하나 성공 없이 5 일 동안 모든 시도를 실패한 엔드포인트는 꺼지고, 그 소유자는 (참고, 납품 기록 및 재생을 보십시오) 말됩니다. <a href="#/http/webhooks#retries-the-delivery-log-and-replay">↗ Retries, the delivery log and replay</a></li>
<li><code>delivery</code>: 하나의 시도에는 DNS, 연결, TLS, 요청 및 응답을위한 15 초가 있습니다. <code>allowHttp</code> 및 <code>allowPrivateNetworks</code>는 기본적으로 꺼집니다. public <code>https://</code> 엔드포인트만 허용됩니다. <code>WEBHOOKS_ALLOW_LOCAL=1</code>는 개발에서 그들을 돌리고 파트너의 수신기가이 기계에서 실행됩니다. Cloud metadata 주소는 차단된 상태입니다.</li>
<li><code>worker</code>: 배경 전달자, 과정 당 하나. <code>WEBHOOKS_WORKER=off</code>는 API를 제공하는 인스턴스에서 해제합니다.</li>
<li><code>encryption</code>: 나머지에 밀봉된 엔드포인트 비밀은 가족의 모양과 더불어: 첫번째 열쇠 암호로 고쳐쓰고, 각 열쇠 암호로 고쳐줍니다. <code>WEBHOOKS_ENCRYPTION_KEYS</code>에서 선택.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서 검증 스키마 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드하므로 누락 된 변수는 처음 요청보다 시작되는 애플리케이션을 중지하고 <code>ConfigService</code> (<code>inject: [ConfigService]</code> 공장에서)의 값을 읽습니다.</p>
</blockquote>
<p><code>'15s'</code> 및 <code>'5d'</code>와 같은 멈춘 횟수는 밀리초 또는 문자열입니다. 두 모듈은 글로벌: <code>Webhooks</code>, <code>WebhookEndpoints</code>, <code>WebhookDeliveries</code>, <code>WebhooksEvents</code> 및 <code>WebhooksStorage</code>는 어디에서든지 주입될 수 있습니다. <code>main.ts</code>는 파트너 API의 DTO (다음 섹션 참조)에 대한 검증 파이프를 바인딩하고, 폐쇄 후크를 활성화하므로 배포는 릴레이를 허용하고 작업자는 자신의 인화 작업을 완료합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // The partner API's DTOs; whitelist: properties without a decorator are dropped.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  // On SIGTERM the outbox relay and the webhook worker finish what they started.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>시작에서 두 모듈 모두 저장을 사용, 그리고 첫 번째 시작에, 상점은 생성 된 스키마를 기록 :</p>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] WebhooksStorage: PostgresWebhookStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] PostgresWebhookStore: migrated schema "nest_webhooks" to version 1.</code></pre>
<h2 id="let-partners-subscribe">파트너 구독</h2>
<p>Shelters 및 리셀러는 API 키와 파트너 API를 호출합니다. 예를 들어 두 파트너 인 Northside Pet Supplies (Reseller) 및 Riverside Cat Shelter는 <a href="#/http/webhooks#installation">설치</a>에서 샘플 키가 있습니다. <code>PartnerGuard</code>은 키의 해시를 봅니다. 요청에 파트너를 설정하고 <code>@CurrentPartner()</code>는 다음과 같이 읽습니다.</p>
<pre data-lang='typescript title="partners/partner.guard"'><code>import {
  createParamDecorator,
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import { createHash } from 'node:crypto';
import type { Database } from '../database/drizzle.js';
import { partners } from '../database/schema.js';

export interface Partner {
  id: string;
  name: string;
}

/** Authenticates a partner by its API key: \`Authorization: Bearer &lt;key&gt;\`. */
@Injectable()
export class PartnerGuard implements CanActivate {
  constructor(@InjectDrizzle() private readonly db: Database) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    const request = context.switchToHttp().getRequest&lt;{ headers: Record&lt;string, string&gt;; partner?: Partner }&gt;();
    const key = /^Bearer (\\S+)$/.exec(request.headers.authorization ?? '')?.[1];
    if (!key) {
      throw new UnauthorizedException();
    }
    const hash = createHash('sha256').update(key).digest('hex');
    const [partner] = await this.db
      .select({ id: partners.id, name: partners.name })
      .from(partners)
      .where(eq(partners.apiKeyHash, hash));
    if (!partner) {
      throw new UnauthorizedException();
    }
    request.partner = partner;
    return true;
  }
}

/** The partner \`PartnerGuard\` authenticated. */
export const CurrentPartner = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =&gt; context.switchToHttp().getRequest&lt;{ partner: Partner }&gt;().partner,
);</code></pre>
<p>구독은 URL, 이벤트 유형 수신, 설명입니다. 업데이트는 변경 사항 만 보냅니다. DTO는 모양을 확인하고 URL과 패키지에 유형을두고, 그것이 받아들일 것을 알고. 요청 기관은 이미 애플리케이션에 유효하다: 이 페이지의 모든 DTO는 <code>class-validator</code> 데코레이터와 Zod 스키마 클래스로 두 번 온다, 그래서 당신이 가지고있는 스타일을 선택하고 다른 목록 건너 뛰기:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.dto"'><code>import { IsArray, IsBoolean, IsOptional, IsString } from 'class-validator';

/** Body of \`POST /partner/webhook-endpoints\`. The package checks the URL and the types themselves. */
export class CreateEndpointDto {
  @IsString()
  url: string;

  /** \`order.shipped\`, \`order.cancelled\`, or \`*\` for both. */
  @IsArray()
  @IsString({ each: true })
  eventTypes: string[];

  @IsOptional()
  @IsString()
  description?: string;
}

/** Body of \`PATCH /partner/webhook-endpoints/:id\`: only what is sent changes. */
export class UpdateEndpointDto {
  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  eventTypes?: string[];

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}</code></pre>
<p>Zod schemas와 같은 규칙은, 그 inferred 유형은 클래스를 대체합니다. Nest 12.1는 Zod, Valibot 또는 ArkType에서 표준 Schema 객체를 검증합니다. <code>StandardSchemaValidationPipe</code>을 통해 : <a href="https://standardschema.dev/">↗ Standard Schema</a></p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.schemas"'><code>import { z } from 'zod';

/** Body of \`POST /partner/webhook-endpoints\`. The package checks the URL and the types themselves. */
export const createEndpointSchema = z.object({
  url: z.string(),
  /** \`order.shipped\`, \`order.cancelled\`, or \`*\` for both. */
  eventTypes: z.array(z.string()),
  description: z.string().optional(),
});
export type CreateEndpointDto = z.infer&lt;typeof createEndpointSchema&gt;;

/** Body of \`PATCH /partner/webhook-endpoints/:id\`: only what is sent changes. */
export const updateEndpointSchema = z.object({
  url: z.string().optional(),
  eventTypes: z.array(z.string()).optional(),
  description: z.string().nullable().optional(),
  enabled: z.boolean().optional(),
});
export type UpdateEndpointDto = z.infer&lt;typeof updateEndpointSchema&gt;;</code></pre>
<p>구독 API는 <code>WebhookEndpoints</code> 이상의 컨트롤러입니다. 모든 통화는 파트너의 ID를 10일자로 전달합니다. 엔드포인트는 그 10일을 위해 열거되고, 다른 파트너의 엔드포인트 ID가 존재하지 않은 경우 다음과 같이 동작합니다.</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.controller"'><code>import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { WebhookEndpoints } from '@nestjs/webhooks';
import { CurrentPartner, PartnerGuard, type Partner } from '../partners/partner.guard.js';
import { CreateEndpointDto, UpdateEndpointDto } from './webhook-endpoints.dto.js';

/** A partner's subscriptions. Every call is scoped to the partner: another partner's endpoint is a 404. */
@Controller('partner/webhook-endpoints')
@UseGuards(PartnerGuard)
export class WebhookEndpointsController {
  constructor(private readonly webhookEndpoints: WebhookEndpoints) {}

  /** Returns the endpoint and its secret. The secret is shown this once. */
  @Post()
  create(@CurrentPartner() partner: Partner, @Body() dto: CreateEndpointDto) {
    return this.webhookEndpoints.create({
      url: dto.url,
      eventTypes: dto.eventTypes,
      description: dto.description ?? null,
      tenant: partner.id,
    });
  }

  @Get()
  list(@CurrentPartner() partner: Partner) {
    return this.webhookEndpoints.list({ tenant: partner.id });
  }

  @Get(':id')
  async get(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    const endpoint = await this.webhookEndpoints.get(id, { tenant: partner.id });
    if (!endpoint) {
      throw new NotFoundException(\`Webhook endpoint \${id} not found\`);
    }
    return endpoint;
  }

  @Patch(':id')
  update(@CurrentPartner() partner: Partner, @Param('id') id: string, @Body() dto: UpdateEndpointDto) {
    return this.webhookEndpoints.update(id, dto, { tenant: partner.id });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    await this.webhookEndpoints.delete(id, { tenant: partner.id });
  }

  /** A new secret. The old one keeps signing for 24 hours, so the partner can switch without a gap. */
  @Post(':id/rotate-secret')
  @HttpCode(HttpStatus.OK)
  async rotateSecret(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    return { secret: await this.webhookEndpoints.rotateSecret(id, { tenant: partner.id }) };
  }
}</code></pre>
<p>Zod 스키마와 함께, 몸 매개 변수는 클래스 대신 스키마를 선언:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.controller"'><code>import { createEndpointSchema, updateEndpointSchema, type CreateEndpointDto, type UpdateEndpointDto } from './webhook-endpoints.schemas.js';
// ...
@Post()
create(@CurrentPartner() partner: Partner, @Body({ schema: createEndpointSchema }) dto: CreateEndpointDto) {
  // ...
}

@Patch(':id')
update(@CurrentPartner() partner: Partner, @Param('id') id: string, @Body({ schema: updateEndpointSchema }) dto: UpdateEndpointDto) {
  // ...
}</code></pre>
<blockquote>
<p><strong>Hint</strong> DTOs는 유효성 관에 의해서만 시행됩니다: <code>ValidationPipe</code>을 세계적으로 묶고, <code>main.ts</code>에 있는 <code>useGlobalPipes()</code>를 기록하기 위하여 단위는 (모자 없는 <code>whitelist</code> 하락 재산), 또는 <code>APP_PIPE</code> 프로바이더로 묶습니다. Zod 스키마와 함께 <code>StandardSchemaValidationPipe</code>를 대신하는 동일한 방법을 바인딩합니다. 애플리케이션은 하나 또는 다른 사람을 사용합니다. <a href="#/application/validation">유효성 검사</a>는 각 옵션이 있습니다. <a href="#/http/webhooks#register-the-modules">↗ Register the modules</a></p>
</blockquote>
<p><code>create()</code>은 <code>secret</code>, 32 임베디드 바이트의 표준 Webhooks <code>whsec_…</code>, 여기에 생성 된 엔드 포인트를 반환합니다. 이 API는 한번 보여줍니다: <code>list()</code>와 <code>get()</code>는 포함하지 않고, 그것을 잃는 파트너가 회전합니다. 패키지는 <code>secret</code>를 유지, <code>encryption</code>가 설정되면 밀봉, 그것은 표시가 있기 때문에, <code>getSecret()</code>는 현재 하나 다시 읽기, 당신의 API가 하나 제안하는 경우 신선한 서명에서 "재발"버튼을 위해. Endpoints는 Svix 또는 다른 Standard Webhooks sender에서 옮겼습니다. 마이그레이션 스크립트는 <code>secret</code>의 <code>create()</code>로 파트너의 기존 <code>whsec_…</code>를 전달하므로 파트너의 검증자는 작동을 유지하고 <code>rotateSecret()</code>은 <code>secret</code>를 동일한 방식으로 유지합니다. 패키지는 파트너가 제출하고 400 상태와 <code>InvalidWebhookEndpointError</code>를 던지는 것을 확인합니다. <code>https://</code> (또는 <code>http://</code> <code>allowHttp</code>)가 아닌 URL, 자격 증명을 운반하거나 호스트가 <code>https://169.254.169.254/latest/meta-data/</code> 또는 <code>https://localhost/</code>와 같은 차단 된 주소입니다. <code>eventTypes</code>에없는 이벤트 유형. 파트너의 실수는 400 년대로 돌아와서 다른 파트너의 ids로 404, 한 필터를 통해:</p>
<pre data-lang='typescript title="partner-webhooks/webhooks-error.filter"'><code>import { Catch, HttpException, type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { WebhooksError } from '@nestjs/webhooks';

/**
 * The package's errors carry an HTTP status (400 for an endpoint it refuses, 404 for another
 * partner's endpoint or delivery); this answers with it and the error's message.
 */
@Catch(WebhooksError)
export class WebhooksErrorFilter extends BaseExceptionFilter {
  override catch(error: WebhooksError, host: ArgumentsHost) {
    const status = (error as { status?: number }).status;
    super.catch(status ? new HttpException(error.message, status, { cause: error }) : error, host);
  }
}</code></pre>
<pre data-lang='typescript title="partner-webhooks/partner-webhooks.module"'><code>import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { WebhookDeliveriesController } from './webhook-deliveries.controller.js';
import { WebhookEndpointsController } from './webhook-endpoints.controller.js';
import { WebhooksErrorFilter } from './webhooks-error.filter.js';

@Module({
  controllers: [WebhookEndpointsController, WebhookDeliveriesController],
  // Turns the package's errors (a refused URL, another partner's endpoint) into 4xx responses.
  providers: [{ provide: APP_FILTER, useClass: WebhooksErrorFilter }],
})
export class PartnerWebhooksModule {}</code></pre>
<p>이 모듈에 추가된 배달 로그 컨트롤러는 파트너에게 다른 반을 제공합니다. 최종 지점으로 전송된 것은 무엇입니까. <a href="#/http/webhooks#retries-the-delivery-log-and-replay">↗ later</a></p>
<h2 id="send-ordershipped-and-ordercancelled-after-the-commit">순서.shipped를 보내고 순서.Cancelled는 후에 투입합니다</h2>
<p><code>Webhooks.dispatch()</code>은 <code>Outbox.add()</code>와 같은 트랜잭션 핸들을 먼저 가지고 있습니다. Drizzle과 <code>tx</code>는 <code>db.transaction()</code>가 <code>Webhooks&lt;Transaction&gt;</code>를 제공하는 콜백을 전달합니다. 주문 업데이트 및 동일한 <code>tx</code>에 <code>order.cancelled</code> 파견; 배송 (운송 업체 트리거, 캐리어의 줄무늬 같은 webhooks 수신) <code>order.shipped</code>을 업데이트 및 파견. <code>tenant</code>은 주문에 배치 된 파트너이므로 파트너의 엔드 포인트가 수신 한 유일한 파트너입니다. <a href="#/http/webhooks#receive-the-carriers-stripe-like-webhooks">↗ Receive the carrier's Stripe-like webhooks</a></p>
<pre data-lang='typescript title="orders/orders.service"'><code>@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly webhooks: Webhooks&lt;Transaction&gt;,
  ) {}

  // ...

  /** Cancels an order that hasn't shipped, and tells the partner in the same transaction. */
  async cancelOrder(partner: Partner, id: string, reason: string): Promise&lt;Order&gt; {
    const order = await this.db.transaction(async (tx) =&gt; {
      const [row] = await tx
        .select()
        .from(orders)
        .where(and(eq(orders.id, id), eq(orders.partnerId, partner.id)))
        .for('update');
      if (!row) {
        throw new NotFoundException(\`Order \${id} not found\`);
      }
      if (row.status === 'shipped' || row.status === 'cancelled') {
        throw new ConflictException(\`Order \${id} is \${row.status}\`);
      }
      await tx.update(orders).set({ status: 'cancelled' }).where(eq(orders.id, id));

      // Drizzle's tx: the webhook is sent only if the cancellation commits, and only to the
      // partner's own endpoints (the tenant).
      const data: OrderCancelled = { orderId: id, reason };
      await this.webhooks.dispatch(tx, { type: 'order.cancelled', tenant: row.partnerId, data });
      return { ...row, status: 'cancelled' as const };
    });

    this.webhooks.notify(); // deliver now instead of at the next poll
    return order;
  }

  // ...

  /** The carrier picked the order up: marks it shipped and tells the partner, in one transaction (the carrier's webhook). */
  async markShipped(tx: Transaction, orderId: string, trackingNumber: string): Promise&lt;Order&gt; {
    const [row] = await tx.select().from(orders).where(eq(orders.id, orderId)).for('update');
    if (!row) {
      throw new NotFoundException(\`Order \${orderId} not found\`);
    }
    if (row.status !== 'paid') {
      throw new ConflictException(\`Order \${orderId} is \${row.status}, not paid\`);
    }
    await tx.update(orders).set({ status: 'shipped', trackingNumber }).where(eq(orders.id, orderId));

    const data: OrderShipped = { orderId, trackingNumber };
    await this.webhooks.dispatch(tx, { type: 'order.shipped', tenant: row.partnerId, data });
    return { ...row, status: 'shipped', trackingNumber };
  }
}</code></pre>
<p>거래에 어떤 일이 나타날 수 없습니다. 다시 롤하면 메시지가 존재하지 않습니다. 이 커밋이 되면 아웃박스 릴레이가 메시지를 전달합니다. (<code>notify()</code>은 다음 설문 조사 대신 수행해야 합니다) 그리고 패키지 팬 아웃에 손을 잡고, 이는 유형에 가입한 테넌트의 활성화된 엔드포인트 당 하나의 납품을 만듭니다. 노동자는 그 후에 표시하고 각을 보냅니다. 이것은 북한의 서버가 수신하는 것, 같은 <code>webhook-id</code>와 <code>dispatch()</code>에 serialized 정확한 몸과 납품의 각 시도에:</p>
<pre data-lang="http"><code>POST /store/webhooks HTTP/1.1
content-type: application/json
user-agent: NestJS-Webhooks/1.0
webhook-id: msg_01a0f33b898e7341950339801ec3319a
webhook-timestamp: 1790787160
webhook-signature: v1,&lt;base64 HMAC-SHA256 of "msg_01a0f33b898e7341950339801ec3319a.1790787160.{the body}"&gt;

{"type":"order.shipped","timestamp":"2026-09-30T16:52:40.462Z","data":{"orderId":"1067d04c-0617-44ac-9a29-67297867329e","trackingNumber":"TRK-4471-0001"}}</code></pre>
<p>서명은 엔드포인트의 비밀과 키가 되므로 파트너는 모든 Standard Webhooks 라이브러리로 확인할 수 있습니다. 또는이 패키지 : Northside의 수신기는 자체의 Nest 애플리케이션입니다, 자신의 루트 모듈과, 그뿐만 아니라 <code>outgoing: false</code>, <code>@VerifyWebhook('store')</code> 경로에. <code>STORE_WEBHOOK_SECRET</code>는 하루에 두 개의 비밀을 가진 상점의 교체 표시 때문에 comma-separated 목록을, 가지고 갑니다: <a href="#/http/webhooks#rotate-secrets">↗ rotation</a></p>
<pre data-lang='typescript title="partner-service/app.module"'><code>import { Module } from '@nestjs/common';
import { OutboxModule } from '@nestjs/outbox';
import { WebhooksModule } from '@nestjs/webhooks';
import { StoreWebhooksController } from './store-webhooks.controller.js';

/**
 * Northside's side: a service that only receives. \`outgoing: false\` leaves out the
 * endpoints, deliveries and worker. The outbox's inbox deduplicates redeliveries by
 * webhook-id; in memory here, on the partner's own database in production (the outbox's
 * store, as in the outbox tutorial's analytics service).
 */
@Module({
  imports: [
    OutboxModule.forRoot({ relay: { enabled: false } }),
    WebhooksModule.forRootAsync({
      outgoing: false,
      useFactory: () =&gt; {
        const secrets = process.env.STORE_WEBHOOK_SECRET;
        if (!secrets) {
          throw new Error('Set STORE_WEBHOOK_SECRET to the secret the store gave this endpoint');
        }
        return {
          receivers: {
            // Every listed secret is tried: keep the old one next to the new one while the store rotates.
            store: { scheme: 'standard', secret: secrets.split(',') },
          },
        };
      },
    }),
  ],
  controllers: [StoreWebhooksController],
})
export class AppModule {}</code></pre>
<pre data-lang='typescript title="partner-service/store-webhooks.controller"'><code>import { Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';

/** What the store sends: the Standard Webhooks payload, \`type\`, \`timestamp\` and \`data\`. */
export type StoreEvent =
  | { type: 'order.shipped'; timestamp: string; data: { orderId: string; trackingNumber: string } }
  | { type: 'order.cancelled'; timestamp: string; data: { orderId: string; reason: string } };

@Controller('store')
export class StoreWebhooksController {
  private readonly logger = new Logger(StoreWebhooksController.name);

  @Post('webhooks')
  @HttpCode(HttpStatus.NO_CONTENT)
  @VerifyWebhook('store')
  receive(@IncomingWebhook() webhook: IncomingWebhook&lt;StoreEvent&gt;) {
    const event = webhook.payload;
    if (event.type === 'order.shipped') {
      this.logger.log(\`Order \${event.data.orderId} shipped, tracking \${event.data.trackingNumber} (\${webhook.id})\`);
    } else {
      this.logger.log(\`Order \${event.data.orderId} cancelled: \${event.data.reason} (\${webhook.id})\`);
    }
  }
}</code></pre>
<pre data-lang='typescript title="partner-service/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // rawBody: the signature is checked on the bytes the store signed, not on a re-serialized body.
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 4100);
}
await bootstrap();</code></pre>
<p>파트너의 <code>OutboxModule</code>은 <code>@VerifyWebhook()</code>가 장착 된 inbox를 제공합니다. 그것은 여기에 메모리에서 실행; 실제 파트너는 아웃 박스 튜토리얼에서 수행, 분석 서비스 아웃 박스 튜토리얼에서 <code>PostgresOutboxStore</code> 아웃 박스의 저장소를 등록. <a href="#/reliability/outbox#publish-to-the-analytics-microservice">↗ the outbox tutorial</a></p>
<h2 id="retries-the-delivery-log-and-replay">Retries, 배달 로그 및 재생</h2>
<p>파트너의 2xx는 성공입니다. 다른 사람은 <code>failed</code> 시도입니다 : 5xx, 4xx, 3xx (직접은 결코 뒤로), 시간 초과, 거부 된 연결. 백오프 후 노동자의 재향 군인, 초에 <code>Retry-After</code> 헤더를 명예 또는 HTTP 날짜 (백오프의 모자까지, 일; 다른 값은 무시됩니다), 그리고 429, 502, 503 또는 504의 일시 중지가 될 때까지, 헤더없이 5 초: 그것의 다른 배달 시도없이 대기, 그래서 호흡기에 대한 파트너는 배치 당 하나, 다른 파트너가 이동하는 동안, 한 번에 하나, 한 번에 한 번 얻을. 세 가지 답변은 일찍 배달 종료 : 410 Gone, 또한 엔드 포인트 (<code>gone</code>)를 비활성화; 목적지는 운송 거부 (환불 검사, DNS 변경 때문에, 다시 실행); <code>retry.retryIf</code>는 아무 말도하지 않습니다. 마지막 시도 후, 배달은 <code>failed</code> 이유 <code>exhausted</code>입니다.</p>
<p><code>disableEndpointAfter</code>의 모든 시도를 실패하는 엔드 포인트는 <code>failing</code> 이유와 비활성화되며 <code>WebhooksEvents</code>는 <code>endpoint-disabled</code>를 방출합니다. 파트너에게 알려줍니다. 어떤 시점에서 성공은 시계를 재설정합니다. 사용 가능한 엔드포인트, 노동자 또는 파트너 (<code>enabled: false</code> 구독 <code>update()</code>)에 의해 여부, 사용 가능한 동안 어떤 파견에 대한 아무런 배달도 얻을: 팬 아웃은 그것을 건너 뛰고, 아무것도 나중에 그를 만들. 재플레이는 존재하지 않습니다. 재판매가 발생하기 때문에 최종점이 비활성화되었을 때 배송은 어떤 존재가 있습니까? 그들은 자신의 차례가 와서 다시 활성화 한 후 <code>endpoint-disabled</code> 이유와 실패하면 파트너는 다시 그에 대해 요청할 수 있습니다. 실패한 배달은. 재해 복구 실패를 잊어, 그리고 엔드 포인트는 그 다음에서 파견 된 것을받습니다.</p>
<p>모든 시도는 기록된다: 상태 코드, 기간, 응답 몸의 첫 번째 4 KB, 오류. 파트너는 자체 로그를 읽고, 배송을 요청하여 다시 보내거나, 1 또는 모든 실패는 정전이 시작된 이래로. 대량 재량은 끝점과 정전의 시작을, 선택 둘 다 가지고 갑니다:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.dto"'><code>import { IsISO8601, IsOptional, IsString } from 'class-validator';

/** Body of \`POST /partner/webhook-deliveries/retry\`: every failed delivery since an outage began. */
export class RetryDeliveriesDto {
  /** One endpoint's, or every endpoint's. */
  @IsOptional()
  @IsString()
  endpointId?: string;

  /** Deliveries created at or after this time (ISO 8601): the start of the outage. */
  @IsOptional()
  @IsISO8601()
  since?: string;
}</code></pre>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.schemas"'><code>import { z } from 'zod';

/** Body of \`POST /partner/webhook-deliveries/retry\`: every failed delivery since an outage began. */
export const retryDeliveriesSchema = z.object({
  /** One endpoint's, or every endpoint's. */
  endpointId: z.string().optional(),
  /** Deliveries created at or after this time (ISO 8601): the start of the outage. */
  since: z.iso.datetime().optional(),
});
export type RetryDeliveriesDto = z.infer&lt;typeof retryDeliveriesSchema&gt;;</code></pre>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.controller"'><code>import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { WebhookDeliveries, type WebhookDeliveryStatus } from '@nestjs/webhooks';
import { CurrentPartner, PartnerGuard, type Partner } from '../partners/partner.guard.js';
import { RetryDeliveriesDto } from './webhook-deliveries.dto.js';

/** A partner's delivery log: what was sent, how each attempt went, and a way to ask for it again. */
@Controller('partner/webhook-deliveries')
@UseGuards(PartnerGuard)
export class WebhookDeliveriesController {
  constructor(private readonly webhookDeliveries: WebhookDeliveries) {}

  /** Newest first. */
  @Get()
  list(
    @CurrentPartner() partner: Partner,
    @Query('endpointId') endpointId?: string,
    @Query('status') status?: WebhookDeliveryStatus,
    @Query('type') type?: string,
  ) {
    return this.webhookDeliveries.list({ tenant: partner.id, endpointId, status, type });
  }

  /** The delivery, the message that was sent, and every attempt: status code, duration, the start of the response. */
  @Get(':id')
  async get(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    const delivery = await this.webhookDeliveries.get(id, { tenant: partner.id });
    if (!delivery) {
      throw new NotFoundException(\`Webhook delivery \${id} not found\`);
    }
    return delivery;
  }

  /** Sends one delivery again, now, with the same webhook-id: a replay of a lost webhook, or a retry of a failed one. */
  @Post(':id/retry')
  @HttpCode(HttpStatus.OK)
  async retry(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    return { retried: await this.webhookDeliveries.retry(id, { tenant: partner.id }) };
  }

  /** Retries every failed delivery, of one endpoint or all, since an outage began. */
  @Post('retry')
  @HttpCode(HttpStatus.OK)
  async retryFailed(@CurrentPartner() partner: Partner, @Body() dto: RetryDeliveriesDto) {
    const since = dto.since === undefined ? undefined : new Date(dto.since);
    const retried = await this.webhookDeliveries.retry(
      { endpointId: dto.endpointId, status: 'failed', since },
      { tenant: partner.id },
    );
    return { retried };
  }
}</code></pre>
<p>Zod 스키마와 함께:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.controller"'><code>import { retryDeliveriesSchema, type RetryDeliveriesDto } from './webhook-deliveries.schemas.js';
// ...
@Post('retry')
@HttpCode(HttpStatus.OK)
async retryFailed(@CurrentPartner() partner: Partner, @Body({ schema: retryDeliveriesSchema }) dto: RetryDeliveriesDto) {
  // ...
}</code></pre>
<p>재스트는 새로운 라운드를 시작합니다 : <code>attempts</code> 다시 0, 지금 보내, 같은 <code>webhook-id</code>와 같은 몸. 이전 라운드의 로그는 유지. id가 동일하기 때문에, inbox가 핸들러를 실행하지 않고 2xx를 대답하는 파트너이므로 replay는 전달 된 webhook을 위해 안전합니다. Northside는 자신의 데이터베이스를 잃고 처리되지 않은 것을 다시 마지막 시간에 요청할 수 있으며, 처리되지 않은 것을 얻습니다.</p>
<p>연산자는 10 종족없이 <code>WebhookDeliveries</code>을 통해 동일하게 얻을 : <code>stats()</code> (대출, due, 임대 및 실패 수, <code>lagMs</code>, 얼마나 가장 과다한 배달이 대기, 경고하는 번호), <code>retry()</code> 10 종족, <code>prune('30d')</code>, 당신은 아무것도 전화하지. <code>WebhooksEvents.events$</code>는 <code>delivered</code>, <code>retry-scheduled</code>, <code>delivery-failed</code>, <code>endpoint-disabled</code> 및 <code>destination-blocked</code>을 <code>nestjs:webhooks:&lt;event&gt;</code>이라는 <code>node:diagnostics_channel</code> 채널에 각각 방출합니다.</p>
<h2 id="receive-the-payment-providers-webhooks">결제 프로바이더의 webhooks를 받습니다.</h2>
<p>결제 프로바이더는 Standard Webhooks 요청으로 결제가 진행된 저장소를 말합니다. 프로바이더가 서명한 것처럼 몸이 정확하게 필요로 하는 것을 검증하기 때문에, 신청은 <code>rawBody: true</code>로 창조됩니다. Express와 Fastify에서 작동:</p>
<pre data-lang='typescript title="main.ts"'><code>import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // rawBody: incoming webhooks are verified on the bytes that were signed, not on a re-serialized body.
  const app = await NestFactory.create(AppModule, { rawBody: true });
  // The partner API's DTOs; whitelist: properties without a decorator are dropped.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  // On SIGTERM the outbox relay and the webhook worker finish what they started.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>보낸 사람의 이름은 <code>receivers</code> 모듈로 이동, 경로가 사용할 것입니다. 지불 프로바이더의 비밀은 하나의 대시보드에서 보여줍니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>// The senders whose webhooks this API accepts, by the name @VerifyWebhook() uses.
receivers: {
  // The payment provider follows Standard Webhooks: webhook-id, webhook-timestamp, webhook-signature.
  payments: { scheme: 'standard', secret: process.env.PAYMENTS_WEBHOOK_SECRET! },
  // The carrier copied Stripe's scheme under its own header: Carrier-Signature: t=...,v1=...
  carrier: { scheme: 'stripe', header: 'Carrier-Signature', secret: process.env.CARRIER_WEBHOOK_SECRET! },
},</code></pre>
<p><code>@VerifyWebhook('payments')</code> 는 핸들러가 실행되기 전에 요청을 지정하고 <code>@IncomingWebhook()</code> 는 확인된 것을 제공합니다: webhook, 서명된 타임스탬프, 서명된 바이트에서 계산된 페이로드, ProcessInTransaction():</p>
<pre data-lang='typescript title="provider-webhooks/payment-provider-webhooks.controller"'><code>import { Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';
import type { Database } from '../database/drizzle.js';
import { OrdersService } from '../orders/orders.service.js';

/** The payment provider's payload: the Standard Webhooks shape, \`type\`, \`timestamp\` and \`data\`. */
export interface PaymentProviderEvent {
  type: 'payment.succeeded' | 'payment.failed';
  timestamp: string;
  data: { paymentId: string; orderId: string; amount: number };
}

@Controller('webhooks/payments')
export class PaymentProviderWebhooksController {
  private readonly logger = new Logger(PaymentProviderWebhooksController.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly ordersService: OrdersService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @VerifyWebhook('payments')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;PaymentProviderEvent&gt;) {
    const { type, data } = webhook.payload;
    if (type !== 'payment.succeeded') {
      this.logger.log(\`Ignoring \${type} for order \${data.orderId}\`);
      return;
    }
    // Exactly once: the webhook's id is recorded in the same transaction as the order's new
    // status, so a redelivery, even one racing this request on another instance, changes nothing.
    const result = await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, () =&gt; this.ordersService.markPaid(tx, data.orderId, data.paymentId, data.amount)),
    );
    if (!result.duplicate) {
      this.logger.log(\`Order \${data.orderId} paid: \${data.paymentId}, \${data.amount} cents\`);
    }
  }
}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>/** The payment provider confirmed the payment. Runs inside the receiver's transaction. */
async markPaid(tx: Transaction, orderId: string, paymentId: string, amount: number): Promise&lt;Order&gt; {
  const [row] = await tx.select().from(orders).where(eq(orders.id, orderId)).for('update');
  if (!row) {
    throw new NotFoundException(\`Order \${orderId} not found\`);
  }
  if (row.status !== 'placed') {
    throw new ConflictException(\`Order \${orderId} is \${row.status}\`);
  }
  if (amount !== row.total) {
    throw new ConflictException(\`Payment \${paymentId} is for \${amount}, and order \${orderId} totals \${row.total}\`);
  }
  await tx.update(orders).set({ status: 'paid', paymentId }).where(eq(orders.id, orderId));
  return { ...row, status: 'paid', paymentId };
}</code></pre>
<pre data-lang='typescript title="provider-webhooks/provider-webhooks.module"'><code>import { Module } from '@nestjs/common';
import { OrdersModule } from '../orders/orders.module.js';
import { CarrierWebhooksController } from './carrier-webhooks.controller.js';
import { PaymentProviderWebhooksController } from './payment-provider-webhooks.controller.js';

/** The webhooks the store receives: the payment provider's payments and the carrier's shipments. */
@Module({
  imports: [OrdersModule],
  controllers: [PaymentProviderWebhooksController, CarrierWebhooksController],
})
export class ProviderWebhooksModule {}</code></pre>
<p>주문에서 데코레이터 검사는 무엇입니까 : 세 <code>webhook-</code> 헤더는 대부분의 255 문자의 <code>webhook-id</code>와 함께 존재하고 잘 형성되어 코드 포인트로 계산됩니다. <code>webhook-signature</code>의 <code>v1,</code> 서명은 구성 된 비밀 중 하나와 <code>id.timestamp.body</code>의 HMAC (수정 시간에 비교; 여러 비밀은 지불 프로바이더가 회전하면서 나열 될 수 있습니다); 서명 된 타임스탬프는 현재 5 분 이내에 있으며 방향 중 하나 인 JSON입니다. 실패한 요청은 일반적인 메시지로 401을 가져옵니다. 이 이유는 보낸 사람에 결코 간다; 그것은 <code>verification-failed</code> 이벤트에 간다, 수신기의 이름. JSON이 없는 서명된 몸은 꾸미기 전에 프레임워크의 몸 파서에서 400을 얻지 못하므로 이벤트가 방출되지 않습니다. 몸 파서의 크기 제한 (100 kB on Express and 1 MiB on Fastify by default)에 대한 동일한 보유 : 그것은 413 Before a decorator run, and no event isted. 지불 프로바이더가 더 큰 몸을 보내는 경우에, 익지않는 몸에서 기술되는 것과 같이 <code>useBodyParser()</code>에 한계를 올리십시오. <a href="#/faq/raw-body#body-parser-size-limit">↗ 원본 요청 본문</a></p>
<p>그런 다음 deduplication을 옵니다. 지불 프로바이더는 2xx를 얻기까지, 그래서 핸들러가 성공한 후에 timeout는 동일한 <code>webhook-id</code>를 다시 보냅니다. 수신기는 ids의 inbox를 유지 (아웃 박스의 inbox, 소비자 <code>webhooks:payments</code>) : 알려진 ID는 핸들러를 실행하지 않고 빈 200에 응답하고, id는 핸들러가 성공한 후만 기록됩니다, 그래서 threw는 지불 프로바이더의 재량에 다시 실행되는 핸들러. 한 번에 함께 도착하는 두 개의 사본은 핸들러를 실행합니다. 같은 순간에 두 개의 인스턴스는 다음 단락이 무엇인지 모두 실행 할 수 있습니다.</p>
<p><code>markPaid()</code>은 돈 관련 상태를 이동하므로 컨트롤러는 <code>processInTransaction()</code>로 한 단계 더 간다. webhook의 ID는 주문의 트랜잭션을 통해 기록되며 <code>markPaid()</code>은 새로운 경우에만 실행됩니다. 기록과 새로운 상태는 함께 커밋합니다. 핸들러와 inbox 쓰기 사이의 충돌 후 redelivery, 또는 다른 인스턴스에이 요청을 경주 한, id를 찾아 아무것도 변경; 그것은 <code>duplicate</code> 세트로 해결, 컨트롤러가 한 번만 로그인하는 데 사용. 그리고 <code>markPaid()</code>가 던져지면 잘못된 금액에 대한 지불, 말, 거래 롤 다시, 기록과 함께, 보낸 사람 409을 얻고, 그 재스트는 한 번 주문이 고정되면 또 다른 기회를 얻습니다.</p>
<p>개발의 경우, 작은 스크립트는 <code>@nestjs/webhooks/testing</code>에서 <code>signWebhook()</code>과 함께 지불 프로바이더 (및, 다음 섹션에서, 캐리어)를 요청하는 방법을 표시한다 :</p>
<pre data-lang='typescript title="scripts/send-webhook.ts"'><code>/**
 * Sends the signed request the payment provider or the carrier would send, for trying the API by hand:
 *
 *   npx tsx scripts/send-webhook.ts payments payment.succeeded '{"paymentId":"pay_1","orderId":"...","amount":4998}'
 *   npx tsx scripts/send-webhook.ts carrier shipment.shipped '{"orderId":"...","trackingNumber":"TRK-0001"}'
 *
 * Signs with PAYMENTS_WEBHOOK_SECRET or CARRIER_WEBHOOK_SECRET, the secrets the API was
 * started with, and posts to API_URL (default http://localhost:3000). WEBHOOK_ID sends a
 * redelivery with a given id; TAMPER=1 changes a byte of the body after signing it.
 */
import { signWebhook } from '@nestjs/webhooks/testing';
import { randomUUID } from 'node:crypto';

const [sender, type, json = '{}'] = process.argv.slice(2);
if (sender !== 'payments' &amp;&amp; sender !== 'carrier') {
  console.error('usage: send-webhook.ts &lt;payments|carrier&gt; &lt;type&gt; &lt;data as JSON&gt;');
  process.exit(2);
}
const data: unknown = JSON.parse(json);
const id = process.env.WEBHOOK_ID;

function secret(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(\`Set \${name}\`);
  }
  return value;
}

const signed =
  sender === 'payments'
    ? signWebhook({
        scheme: 'standard',
        secret: secret('PAYMENTS_WEBHOOK_SECRET'),
        id,
        payload: { type, timestamp: new Date().toISOString(), data },
      })
    : signWebhook({
        scheme: 'stripe',
        header: 'Carrier-Signature',
        secret: secret('CARRIER_WEBHOOK_SECRET'),
        payload: { id: id ?? \`evt_\${randomUUID().replaceAll('-', '')}\`, type, data },
      });

const body = process.env.TAMPER ? \`\${signed.body.slice(0, -1)} }\` : signed.body;
const response = await fetch(\`\${process.env.API_URL ?? 'http://localhost:3000'}/webhooks/\${sender}\`, {
  method: 'POST',
  headers: signed.headers,
  body,
});
console.log(\`\${response.status} \${await response.text()}\`);</code></pre>
<h2 id="receive-the-carriers-stripe-like-webhooks">항공사의 Stripe-like webhooks 수신</h2>
<p>캐리어는 줄무늬의 계획을 복사 : <code>Carrier-Signature: t=…,v1=…</code> <code>header</code>, <code>t.body</code>의 HMAC-SHA256은 비밀의 텍스트와 키 입력하고, 페이로드 내부의 이벤트의 ID. <code>receivers</code> 옵션의 수신기는 다음과 같습니다 : <code>scheme: 'stripe'</code> <code>header</code> 이름. Stripe의 자신의 webhooks는 <code>header</code>없이 동일한 수신기입니다. GitHub의, 그리고 자신의 계획과 보낸 사람, <a href="#/http/webhooks#other-senders">다른 senders</a>. <a href="#/http/webhooks#receive-the-payment-providers-webhooks">↗ receivers option</a></p>
<p>핸들러는 흥미로운 부분입니다. 주문 배송 및 파트너가 한 거래에서 발생한다고 말하면 주문의 새로운 상태, 파트너의 <code>order.shipped</code> 메시지 (아웃 박스를 통해) 및이 webhook의 inbox 기록은 함께 커밋하거나, 그 중 아무도는 다음과 같습니다.</p>
<pre data-lang='typescript title="provider-webhooks/carrier-webhooks.controller"'><code>import { Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { IncomingWebhook, VerifyWebhook, Webhooks } from '@nestjs/webhooks';
import type { Database } from '../database/drizzle.js';
import { OrdersService } from '../orders/orders.service.js';

/** The carrier's payload, Stripe-like: the event's \`id\` is in the body, which is what the signature covers. */
export interface CarrierEvent {
  id: string;
  type: 'shipment.shipped' | 'shipment.delivered';
  data: { orderId: string; trackingNumber: string };
}

@Controller('webhooks/carrier')
export class CarrierWebhooksController {
  private readonly logger = new Logger(CarrierWebhooksController.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly ordersService: OrdersService,
    private readonly webhooks: Webhooks,
  ) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @VerifyWebhook('carrier')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;CarrierEvent&gt;) {
    const { type, data } = webhook.payload;
    if (type !== 'shipment.shipped') {
      this.logger.log(\`Ignoring \${type} for order \${data.orderId}\`);
      return;
    }
    // One transaction: the order's status, the partner's order.shipped webhook (through the
    // outbox) and this webhook's inbox record commit together, or not at all.
    const result = await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, () =&gt; this.ordersService.markShipped(tx, data.orderId, data.trackingNumber)),
    );
    if (result.duplicate) {
      return;
    }
    this.webhooks.notify(); // deliver order.shipped now instead of at the next poll
    this.logger.log(\`Order \${data.orderId} shipped, tracking \${data.trackingNumber}\`);
  }
}</code></pre>
<p><code>markShipped()</code>는 순서.shipped와 order.cancelled에서 순서 순서입니다 투입 후에 방법 입니다. deduplication <code>id</code>는 서명한 탑재량에서 이벤트의 <code>id</code>, 헤더가 아닌, 그 때문에 스트립의 계획 표시가 무엇인지. 아직 지급되지 않은 주문의 <code>shipment.shipped</code> 이벤트는 409로 거부되며, 아무것도 기록되지 않습니다. 캐리어가 도착한 후, 동일한 이벤트 <code>id</code>가 처리됩니다. <a href="#/http/webhooks#send-ordershipped-and-ordercancelled-after-the-commit">↗ Send order.shipped and order.cancelled after the commit</a></p>
<h2 id="other-senders">다른 senders</h2>
<p>GitHub의 webhooks는 <code>scheme: 'github'</code>: <code>X-Hub-Signature-256</code>, 비밀 텍스트로 키 입력된 몸의 HMAC-SHA256을 가지고 있습니다. GitHub의 <code>application/json</code>에 Hook의 <strong>Content type</strong>을 설정한다. 기본적으로 <code>application/x-www-form-urlencoded</code>는 형식 필드로 페이로드를 보내고, 몸이 JSON이 아닌 400으로 모든 배송을 수신한다.</p>
<blockquote>
<p>GitHub의 경고는 타임스탬프와 ID가 없습니다. 캡처 된 요청은 영원히 검증하고 <code>X-GitHub-Delivery</code> 헤더에 기본적으로 deduplication 키가 서명되지 않습니다. 이 헤더가 다시 핸들러를 실행하는 새로운 값으로 다시 동일한 요청이 재생됩니다.</p>
</blockquote>
<p>대신 서명된 몸에 deduplication를 키, 수신기의 ID 옵션. 페이로드는 서명 된 바이트에서 파싱됩니다. 그래서 다시 플레이는 원래와 동일한 ID를 가지고 있으며, inbox는 그것을 건너 뛰고 있습니다.</p>
<pre data-lang="typescript"><code>receivers: {
  github: {
    scheme: 'github',
    secret: process.env.GITHUB_WEBHOOK_SECRET!,
    // The signed body, not the unsigned X-GitHub-Delivery header: a replayed request has a known id.
    id: (payload) =&gt; createHash('sha256').update(JSON.stringify(payload)).digest('hex'),
  },
},</code></pre>
<p>inbox는 <code>OutboxInbox.prune()</code>이 제거 될 때까지 id를 기억하므로 GitHub의 창을 위해 긴 재생이 잡는 방법도 있습니다. 긴 유지. 그 후 다시, 요청은 검증하고 실행; GitHub의 web<code>hooks</code>를 허용하는 주소에서 단지 출판 (<code>hooks</code> in <code>https://api.github.com/meta</code>) 좁은 사람에 게 보낼 수 있습니다.</p>
<p>자체의 계획과 보내는 것은 <code>WebhookSignatureScheme</code>을 확장하는 클래스입니다. 상점은 또한 시장으로 판매합니다. 즉, URL을 표시하면 신체에 따라 게시물을 표시하고 신체의 이벤트 ID를 넣어합니다.</p>
<pre data-lang='typescript title="provider-webhooks/marketplace.scheme"'><code>import { WebhookSignatureScheme, type WebhookSignatureCheck, type WebhookSignedRequest } from '@nestjs/webhooks';
import { createHmac } from 'node:crypto';

/**
 * The marketplace's scheme: \`X-Marketplace-Signature\` is the base64 HMAC-SHA256 of the URL it
 * posts to followed by the body, keyed with the secret's text, and the event's id is in the body.
 * A scheme sees the request's headers and raw body, so the URL comes in through the constructor:
 * the one registered in the marketplace's dashboard.
 */
export class MarketplaceScheme extends WebhookSignatureScheme {
  constructor(private readonly url: string) {
    super();
  }

  verify({ headers, rawBody }: WebhookSignedRequest, keys: readonly Buffer[]): WebhookSignatureCheck {
    const signature = headers['x-marketplace-signature'];
    if (signature === undefined) {
      return { valid: false, reason: 'missing-header', detail: 'no x-marketplace-signature header' };
    }
    if (typeof signature !== 'string') {
      return { valid: false, reason: 'malformed-header', detail: 'x-marketplace-signature is repeated' };
    }

    const candidates = [Buffer.from(signature, 'base64')];
    for (const key of keys) {
      const expected = createHmac('sha256', key).update(this.url).update(rawBody).digest();
      // In constant time, never with ===.
      if (WebhookSignatureScheme.matches(expected, candidates)) {
        return { valid: true };
      }
    }
    return { valid: false, reason: 'invalid-signature', detail: 'no signature matches a configured secret' };
  }

  /** The deduplication id: the event's, from the signed body. */
  override idFromPayload(payload: unknown): string | undefined {
    const id = (payload as { eventId?: unknown } | null)?.eventId;
    return typeof id === 'string' ? id : undefined;
  }
}</code></pre>
<ul>
<li><code>verify(request, keys)</code>은 요청의 <code>headers</code> (lower-case name)과 <code>rawBody</code>를 수신하고 구성 된 비밀 당 하나의 키로 가져옵니다. 이 <code>valid: true</code>를 반환, 보낸 사람의 <code>id</code> 때 헤더가 하나와 서명 <code>timestamp</code>를 epoch 초에 서명하는 경우 (수신 <code>tolerance</code> 다음 적용), 또는 <code>valid: false</code> <code>reason</code> <code>verification-failed</code> 이벤트와 <code>detail</code>. 그것은 동기로 실행, 몸 전에 JSON으로 파고.</li>
<li><code>WebhookSignatureScheme.matches(expected, candidates)</code>은 일정한 시간에 비교합니다. <code>===</code>와 서명을 결코 비교하지 마십시오.</li>
<li><code>idFromPayload(payload, headers)</code>은 헤드러가 파삭한 몸에서 하나가 운반되지 않을 때 deduplication <code>id</code>를 제공합니다. 내장 된 줄무늬 계획은 이벤트 <code>id</code>와 함께합니다. <code>id</code>는 255자 이상, 어느 쪽에서, <code>malformed-header</code>로 거부됩니다.</li>
<li><code>key(secret)</code>은 키 <code>verify()</code>에 각 구성 된 비밀을 한 번, 시작에서, 즉, 악성 비밀이 애플리케이션을 중지합니다. 기본은 비밀의 텍스트를 가지고 주위 백스페이스와 빈 하나 또는 하나를 거부합니다. 인코딩된 비밀을 위해 <code>standard</code> 계획이 <code>whsec_…</code>에 사용됩니다.</li>
</ul>
<p>수신자는 인스턴스를 걸립니다.</p>
<pre data-lang="typescript"><code>receivers: {
  marketplace: {
    scheme: new MarketplaceScheme('https://api.store.example.com/webhooks/marketplace'),
    secret: process.env.MARKETPLACE_WEBHOOK_SECRET!,
  },
},</code></pre>
<h2 id="rotate-secrets">Rotate 비밀</h2>
<p>비밀 유출, 또는 파트너의 정책은 1 년 충분하다. <code>POST /partner/webhook-endpoints/:id/rotate-secret</code> (참여 파트너 가입)는 새로운 비밀을 반환하고, 오래된 것은 <code>secretRotationOverlap</code>, 24 시간 동안 다음 서명 유지 : 모든 배달은 두 <code>v1,</code> 서명을 운반하고, 표준 Webhooks 버퍼는 어떤 경기든지 허용한다. 파트너는 목록에 새로운 비밀을 추가, 배포, 이전을 제거, 자신의 일정에. 오버랩 후, 새로운 비밀 징후 만. <code>rotateSecret()</code> 와 <code>overlap: 0</code> 은퇴 한 한 번에, 새싹 비밀. <a href="#/http/webhooks#let-partners-subscribe">↗ Let partners subscribe</a></p>
<p><code>WEBHOOKS_ENCRYPTION_KEYS</code>을 설정하여 나머지에 비밀을 밀봉, 각 키에 대한 <code>openssl rand -base64 32</code>, 최신 첫 번째. 이전에 생성 된 엔드 포인트 (비밀은 일반 텍스트) 그리고 다음 교체에 밀봉.</p>
<h2 id="try-it">그것을 시도한다.</h2>
<p>데이터베이스를 만들고 마이그레이션을 적용하여 주문 API의 테이블과 행을 <a href="#/http/webhooks#installation">설치</a>합니다.</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/postgres -c 'CREATE DATABASE store'</code></pre>
<p>비밀을 내보내기 지불 프로바이더와 캐리어 공유 저장소 (여기에서 발명),이 기계에 전달을 허용하고 포트 3000에 API를 시작합니다 :</p>
<pre data-lang="bash"><code>$ export PAYMENTS_WEBHOOK_SECRET=whsec_$(openssl rand -base64 32)
$ export CARRIER_WEBHOOK_SECRET=carrier_test_$(openssl rand -hex 6)
$ export WEBHOOKS_ALLOW_LOCAL=1</code></pre>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] WebhooksStorage: PostgresWebhookStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] PostgresWebhookStore: migrated schema "nest_webhooks" to version 1.
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [NestApplication] Nest application successfully started +2ms</code></pre>
<p>마이그레이션은 API의 테이블을 생성하고, 그들의 스키마를 저장합니다. Northside는 API 키와 함께, 수신기에서 두 이벤트 모두 포트 4100에 실행됩니다. 응답은 비밀을, 이 번 운반합니다:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-endpoints \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"url":"http://127.0.0.1:4100/store/webhooks","eventTypes":["order.shipped","order.cancelled"],"description":"Warehouse system"}'
{"id":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","url":"http://127.0.0.1:4100/store/webhooks","eventTypes":["order.shipped","order.cancelled"],"description":"Warehouse system","enabled":true,"disabledReason":null,"failingSince":null,"createdAt":1790787156450,"updatedAt":1790787156450,"secret":"whsec_yKaIEKkc0ZpOWofM8Fx1Wc5yxdffKSsP1jolLCynqug="}
$ curl -s localhost:3000/partner/webhook-endpoints -H 'Authorization: Bearer partner_northside_7c1d2e'
[{"id":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","url":"http://127.0.0.1:4100/store/webhooks","eventTypes":["order.shipped","order.cancelled"],"description":"Warehouse system","enabled":true,"disabledReason":null,"failingSince":null,"createdAt":1790787156450,"updatedAt":1790787156450}]</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>--json</code>는 컬 7.82 또는 나중에 필요로 합니다.</p>
</blockquote>
<p>클라우드 메타데이터 서비스의 URL은 저장하기 전에 거부되며, 해당 이벤트 유형은 API가 전송되지 않습니다. 리버사이드 카 셸터, 다른 파트너, 북측의 엔드포인트에 대한 404을 얻을:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-endpoints \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"url":"https://169.254.169.254/latest/meta-data/","eventTypes":["*"]}'
{"statusCode":400,"message":"Invalid webhook URL: 169.254.169.254 is link-local (cloud metadata)"}
$ curl -s -X POST localhost:3000/partner/webhook-endpoints \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"url":"https://hooks.northside.example.com/store","eventTypes":["order.paid"]}'
{"statusCode":400,"message":"Unknown message type \\"order.paid\\". Known: order.shipped, order.cancelled"}
$ curl -s -o /dev/null -w '%{http_code}' localhost:3000/partner/webhook-endpoints/ep_01a0f33b79e27154b8fd089a10f3e48e \\
    -H 'Authorization: Bearer partner_riverside_91ab44'
404</code></pre>
<p>Northside의 수신기를 시작, <code>partner-service/main.ts</code>, 포트 4100, 비밀 그것은 그것의 환경에 주어진:</p>
<pre data-lang="bash"><code>STORE_WEBHOOK_SECRET=whsec_yKaIEKkc0ZpOWofM8Fx1Wc5yxdffKSsP1jolLCynqug=</code></pre>
<p>이제 주문하고 지불 프로바이더가 지불하고 캐리어 선박을하자. 스크립트는 요청을 보내드립니다, 위의 비밀과 함께:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":2}]}'
{"id":"1067d04c-0617-44ac-9a29-67297867329e","partnerId":"northside","items":[{"productId":"salmon-kibble-2kg","quantity":2,"price":2499}],"total":4998,"status":"placed","paymentId":null,"trackingNumber":null}
$ npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_8f21c","orderId":"1067d04c-0617-44ac-9a29-67297867329e","amount":4998}'
200
$ npx tsx scripts/send-webhook.ts carrier shipment.shipped \\
    '{"orderId":"1067d04c-0617-44ac-9a29-67297867329e","trackingNumber":"TRK-4471-0001"}'
200
$ curl -s localhost:3000/orders/1067d04c-0617-44ac-9a29-67297867329e -H 'Authorization: Bearer partner_northside_7c1d2e'
{"id":"1067d04c-0617-44ac-9a29-67297867329e","partnerId":"northside","items":[{"price":2499,"quantity":2,"productId":"salmon-kibble-2kg"}],"total":4998,"status":"shipped","paymentId":"pay_8f21c","trackingNumber":"TRK-4471-0001"}</code></pre>
<p>API의 로그는 처리 된 웹훅을 모두 보여줍니다, 북한의 로그는 캐리어의 <code>webhook-id</code>와 함께 <code>order.shipped</code> 도착 권리를 보여줍니다 :</p>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:39 PM     LOG [PaymentProviderWebhooksController] Order 1067d04c-0617-44ac-9a29-67297867329e paid: pay_8f21c, 4998 cents
[Nest] 55905  - 09/30/2026, 6:52:40 PM     LOG [CarrierWebhooksController] Order 1067d04c-0617-44ac-9a29-67297867329e shipped, tracking TRK-4471-0001</code></pre>
<pre data-lang="bash"><code>[Nest] 56040  - 09/30/2026, 6:52:40 PM     LOG [StoreWebhooksController] Order 1067d04c-0617-44ac-9a29-67297867329e shipped, tracking TRK-4471-0001 (msg_01a0f33b898e7341950339801ec3319a)</code></pre>
<p>Northside의 배달 로그에는 배달이 있으며 세부 사항에는 메시지와 하나의 시도가 있으며 파트너의 상태 코드와 얼마나 오래 걸렸다.</p>
<pre data-lang="bash"><code>$ curl -s localhost:3000/partner/webhook-deliveries -H 'Authorization: Bearer partner_northside_7c1d2e'
[{"id":"dlv_01a0f33b89ac720aa76e2c3da97f3c14","messageId":"msg_01a0f33b898e7341950339801ec3319a","endpointId":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","type":"order.shipped","status":"succeeded","attempts":1,"nextAttemptAt":null,"lastAttemptAt":1790787160533,"lastStatusCode":204,"lastError":null,"failureReason":null,"createdAt":1790787160462,"completedAt":1790787160544}]
$ curl -s localhost:3000/partner/webhook-deliveries/dlv_01a0f33b89ac720aa76e2c3da97f3c14 -H 'Authorization: Bearer partner_northside_7c1d2e'</code></pre>
<pre data-lang="json"><code>{
  "id": "dlv_01a0f33b89ac720aa76e2c3da97f3c14",
  "messageId": "msg_01a0f33b898e7341950339801ec3319a",
  "endpointId": "ep_01a0f33b79e27154b8fd089a10f3e48e",
  "tenant": "northside",
  "type": "order.shipped",
  "status": "succeeded",
  "attempts": 1,
  "nextAttemptAt": null,
  "lastAttemptAt": 1790787160533,
  "lastStatusCode": 204,
  "lastError": null,
  "failureReason": null,
  "createdAt": 1790787160462,
  "completedAt": 1790787160544,
  "message": {
    "id": "msg_01a0f33b898e7341950339801ec3319a",
    "type": "order.shipped",
    "tenant": "northside",
    "body": "{\\"type\\":\\"order.shipped\\",\\"timestamp\\":\\"2026-09-30T16:52:40.462Z\\",\\"data\\":{\\"orderId\\":\\"1067d04c-0617-44ac-9a29-67297867329e\\",\\"trackingNumber\\":\\"TRK-4471-0001\\"}}",
    "createdAt": 1790787160462
  },
  "history": [
    { "deliveryId": "dlv_01a0f33b89ac720aa76e2c3da97f3c14", "attempt": 1, "at": 1790787160533, "durationMs": 11, "statusCode": 204, "response": "", "error": null }
  ]
}</code></pre>
<p><code>Ctrl+C</code>을 가진 Northside의 수신기를 멈추고, 그 후에 순서를 두고 그것을 취소하십시오. 납품은 연결하지 못합니다, API는 다음 시도 전에 대기를 기록하고, 파트너의 로그는 그것의 오류로 배송을 보여줍니다:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"clumping-litter-10l","quantity":1}]}'
{"id":"d6a36832-6b83-40f6-960b-0c6aa905ae18","partnerId":"northside","items":[{"productId":"clumping-litter-10l","quantity":1,"price":1599}],"total":1599,"status":"placed","paymentId":null,"trackingNumber":null}
$ curl -s -X POST localhost:3000/orders/d6a36832-6b83-40f6-960b-0c6aa905ae18/cancel \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"reason":"out of stock"}'
{"id":"d6a36832-6b83-40f6-960b-0c6aa905ae18","partnerId":"northside","items":[{"price":1599,"quantity":1,"productId":"clumping-litter-10l"}],"total":1599,"status":"cancelled","paymentId":null,"trackingNumber":null}
$ curl -s 'localhost:3000/partner/webhook-deliveries?status=pending' -H 'Authorization: Bearer partner_northside_7c1d2e'
[{"id":"dlv_01a0f33b8f51724da606406a85418fab","messageId":"msg_01a0f33b8f367090b44d3de36eed8f13","endpointId":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","type":"order.cancelled","status":"pending","attempts":1,"nextAttemptAt":1790787164580,"lastAttemptAt":1790787161969,"lastStatusCode":null,"lastError":"Error: connect ECONNREFUSED 127.0.0.1:4100","failureReason":null,"createdAt":1790787161910,"completedAt":null}]</code></pre>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:42 PM    WARN [WebhookWorker] Retrying webhook delivery dlv_01a0f33b8f51724da606406a85418fab (order.cancelled) in 2609ms (attempt 1 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4100</code></pre>
<p>다시 수신기를 시작합니다. 재try가 진행되고, 로그는 두 시도를 유지:</p>
<pre data-lang="bash"><code>[Nest] 56304  - 09/30/2026, 6:52:45 PM     LOG [StoreWebhooksController] Order d6a36832-6b83-40f6-960b-0c6aa905ae18 cancelled: out of stock (msg_01a0f33b8f367090b44d3de36eed8f13)</code></pre>
<pre data-lang="bash"><code>$ curl -s localhost:3000/partner/webhook-deliveries/dlv_01a0f33b8f51724da606406a85418fab -H 'Authorization: Bearer partner_northside_7c1d2e'</code></pre>
<pre data-lang="json"><code>{
  "id": "dlv_01a0f33b8f51724da606406a85418fab",
  "type": "order.cancelled",
  "status": "succeeded",
  "attempts": 2,
  "lastStatusCode": 204,
  "history": [
    { "attempt": 1, "at": 1790787161969, "durationMs": 2, "statusCode": null, "response": null, "error": "Error: connect ECONNREFUSED 127.0.0.1:4100" },
    { "attempt": 2, "at": 1790787165060, "durationMs": 11, "statusCode": 204, "response": "", "error": null }
  ]
}</code></pre>
<p>Northside는 그 배달을 다시 요청합니다. 동일한 <code>webhook-id</code>로 전송되며, 수신기의 inbox는 핸들러를 실행하지 않고 204의 답변을 인식하고 있습니다 (그 로그에서 새로운 것을하지), 그리고 배달 로그는 새로운 라운드를 보여줍니다.</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-deliveries/dlv_01a0f33b8f51724da606406a85418fab/retry \\
    -H 'Authorization: Bearer partner_northside_7c1d2e'
{"retried":1}
$ curl -s localhost:3000/partner/webhook-deliveries/dlv_01a0f33b8f51724da606406a85418fab -H 'Authorization: Bearer partner_northside_7c1d2e'</code></pre>
<pre data-lang="json"><code>{
  "status": "succeeded",
  "attempts": 1,
  "history": [
    { "attempt": 1, "at": 1790787161969, "statusCode": null, "error": "Error: connect ECONNREFUSED 127.0.0.1:4100" },
    { "attempt": 2, "at": 1790787165060, "statusCode": 204, "error": null },
    { "attempt": 1, "at": 1790787166185, "statusCode": 204, "error": null }
  ]
}</code></pre>
<p>이제 지불 프로바이더의 측. 동일한 <code>webhook-id</code> (잃어버린 200, 그래서 프로바이더는 다시 한 번) 응답하지만 다시 처리되지 않습니다 : API는 한 지불을 로그. 타악한 몸과 잘못된 비밀은 거절되지 않습니다.</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"id":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","partnerId":"northside","items":[{"productId":"salmon-kibble-2kg","quantity":1,"price":2499}],"total":2499,"status":"placed","paymentId":null,"trackingNumber":null}
$ WEBHOOK_ID=msg_2c9e4f1a npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
200
$ WEBHOOK_ID=msg_2c9e4f1a npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
200
$ TAMPER=1 npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
401 {"message":"Webhook signature verification failed","error":"Unauthorized","statusCode":401}
$ PAYMENTS_WEBHOOK_SECRET=whsec_$(openssl rand -base64 32) npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
401 {"message":"Webhook signature verification failed","error":"Unauthorized","statusCode":401}</code></pre>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:48 PM     LOG [PaymentProviderWebhooksController] Order d7dbe1ab-c408-4688-9e9e-2925ed2025a3 paid: pay_9d0a2, 2499 cents</code></pre>
<p>마지막으로, endpoint의 비밀을 회전. 수신기는 여전히 오래된 것과 함께 실행되며, 다음 납품은 어쨌든 검증됩니다. 그것은 두 서명을 운반합니다. 그런 다음 첫 번째로 나열된 새로운 비밀과 오래된 한 가지를 다시 시작 파트너가 배포 할 것, 장소 및 다른 주문을 취소 : 그 배달은 너무 검증 :</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-endpoints/ep_01a0f33b79e27154b8fd089a10f3e48e/rotate-secret \\
    -H 'Authorization: Bearer partner_northside_7c1d2e'
{"secret":"whsec_BUPv/LlKhv9qDH7udP3gsGPquuj4WaopeP8fxyouWOk="}
$ curl -s -X POST localhost:3000/orders/d7dbe1ab-c408-4688-9e9e-2925ed2025a3/cancel \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"reason":"customer changed their mind"}'
{"id":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","partnerId":"northside","items":[{"price":2499,"quantity":1,"productId":"salmon-kibble-2kg"}],"total":2499,"status":"cancelled","paymentId":"pay_9d0a2","trackingNumber":null}</code></pre>
<pre data-lang="bash"><code>[Nest] 56304  - 09/30/2026, 6:52:50 PM     LOG [StoreWebhooksController] Order d7dbe1ab-c408-4688-9e9e-2925ed2025a3 cancelled: customer changed their mind (msg_01a0f33bb022712e8e440b7adef8208f)</code></pre>
<pre data-lang="bash"><code>STORE_WEBHOOK_SECRET=whsec_BUPv/LlKhv9qDH7udP3gsGPquuj4WaopeP8fxyouWOk=,whsec_yKaIEKkc0ZpOWofM8Fx1Wc5yxdffKSsP1jolLCynqug=</code></pre>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"clumping-litter-10l","quantity":2}]}'
{"id":"d203fd6f-7396-489b-9d20-775cd8a6ca4e","partnerId":"northside","items":[{"productId":"clumping-litter-10l","quantity":2,"price":1599}],"total":3198,"status":"placed","paymentId":null,"trackingNumber":null}
$ curl -s -X POST localhost:3000/orders/d203fd6f-7396-489b-9d20-775cd8a6ca4e/cancel \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"reason":"ordered twice"}'
{"id":"d203fd6f-7396-489b-9d20-775cd8a6ca4e","partnerId":"northside","items":[{"price":1599,"quantity":2,"productId":"clumping-litter-10l"}],"total":3198,"status":"cancelled","paymentId":null,"trackingNumber":null}</code></pre>
<pre data-lang="bash"><code>[Nest] 56624  - 09/30/2026, 6:52:52 PM     LOG [StoreWebhooksController] Order d203fd6f-7396-489b-9d20-775cd8a6ca4e cancelled: ordered twice (msg_01a0f33bb8ad7249a0fa069361100c49)</code></pre>
<p>배송은 데이터베이스에서 행합니다., 매장의 스키마에서:</p>
<pre data-lang="bash"><code>$ psql "$DATABASE_URL" -c "SELECT type, status, attempts, last_status_code FROM nest_webhooks.deliveries ORDER BY created_at"
      type       |  status   | attempts | last_status_code
-----------------+-----------+----------+------------------
 order.shipped   | succeeded |        1 |              204
 order.cancelled | succeeded |        1 |              204
 order.cancelled | succeeded |        1 |              204
 order.cancelled | succeeded |        1 |              204
(4 rows)</code></pre>
<h2 id="testing">테스트</h2>
<p>e2e 테스트에서 PostgreSQL을 <a href="https://pglite.dev">PGlite</a> 및 실제 마이그레이션으로 실행하고 릴레이를 켜고 작업자를 꺼리고 요청을 기록하고 <code>signWebhook()</code>과 함께 프로바이더의 요청을 표시하는 것과 함께 수송을 대체합니다. 데이터베이스 <code>DrizzleModule</code> 등록 (<code>getDrizzleToken()</code>는 PGlite에서 토큰을 반환)을 무시합니다. 상점은 따라, 공장이 그것을 주입하기 때문에 애플리케이션이 시작될 때 거기에 스키마를 만듭니다.</p>
<pre data-lang='typescript title="test/webhooks.e2e-spec"'><code>import { PGlite } from '@electric-sql/pglite';
import type { INestApplication } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';
import { OutboxRelay } from '@nestjs/outbox';
import { Test } from '@nestjs/testing';
import { InMemoryWebhookTransport, WebhookEndpoints, WebhookTransport, WebhookWorker } from '@nestjs/webhooks';
import { signWebhook } from '@nestjs/webhooks/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import * as schema from '../src/database/schema.js';
import { OrdersService } from '../src/orders/orders.service.js';

const PAYMENTS_SECRET = \`whsec_\${Buffer.alloc(32, 1).toString('base64')}\`;
const CARRIER_SECRET = 'carrier_test_secret';

describe('Order webhooks', () =&gt; {
  const client = new PGlite(); // PostgreSQL, in-process
  const db = drizzle({ client });
  const transport = new InMemoryWebhookTransport(); // records requests instead of sending them
  const partner = { id: 'northside', name: 'Northside Pet Supplies' };
  let app: INestApplication;
  let relay: OutboxRelay;
  let worker: WebhookWorker;
  let endpoint: { id: string; secret: string };

  beforeAll(async () =&gt; {
    // The real migrations: the order tables. The stores create their schemas when the app starts.
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    process.env.PAYMENTS_WEBHOOK_SECRET = PAYMENTS_SECRET;
    process.env.CARRIER_WEBHOOK_SECRET = CARRIER_SECRET;
    process.env.OUTBOX_RELAY = 'off'; // no poll loops: the test drives the relay and the worker
    process.env.WEBHOOKS_WORKER = 'off';
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db) // the stores' factories inject it too
      .overrideProvider(WebhookTransport)
      .useValue(transport)
      .compile();
    app = moduleRef.createNestApplication({ rawBody: true });
    await app.init();
    relay = app.get(OutboxRelay);
    worker = app.get(WebhookWorker);
    endpoint = await app.get(WebhookEndpoints).create({ url: 'https://hooks.northside.example.com/store', eventTypes: ['*'], tenant: partner.id });
  });

  afterAll(async () =&gt; {
    await app.close();
    await client.close();
  });

  /** Publishes committed messages (the fan-out), then runs one worker batch. */
  const deliver = async () =&gt; {
    await relay.runOnce();
    return worker.runOnce();
  };
  const shipment = (orderId: string, id = 'evt_1') =&gt;
    signWebhook({
      scheme: 'stripe',
      header: 'Carrier-Signature',
      secret: CARRIER_SECRET,
      payload: { id, type: 'shipment.shipped', data: { orderId, trackingNumber: 'TRK-1' } },
    });

  it("sends order.shipped to the partner once the carrier's webhook commits", async () =&gt; {
    const order = await app.get(OrdersService).placeOrder(partner, { items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });
    const paid = signWebhook({
      scheme: 'standard',
      secret: PAYMENTS_SECRET,
      payload: { type: 'payment.succeeded', data: { paymentId: 'pay_1', orderId: order.id, amount: order.total } },
    });
    await request(app.getHttpServer()).post('/webhooks/payments').set(paid.headers).send(paid.body).expect(200);
    const shipped = shipment(order.id);
    await request(app.getHttpServer()).post('/webhooks/carrier').set(shipped.headers).send(shipped.body).expect(200);
    expect(transport.sent).toEqual([]); // nothing until the outbox relays the commit

    expect(await deliver()).toMatchObject({ delivered: 1 });

    const sent = transport.single({ type: 'order.shipped', endpointId: endpoint.id });
    expect(sent.data).toEqual({ orderId: order.id, trackingNumber: 'TRK-1' });
    expect(sent.isSignedWith(endpoint.secret)).toBe(true);
  });

  it('processes a redelivered shipment webhook once', async () =&gt; {
    const [order] = await db.select().from(schema.orders);
    const shipped = shipment(order!.id);
    await request(app.getHttpServer()).post('/webhooks/carrier').set(shipped.headers).send(shipped.body).expect(200, '');
    expect(await deliver()).toMatchObject({ claimed: 0 });
    expect(transport.sent).toHaveLength(1);
  });

  it('refuses a webhook whose body was altered', async () =&gt; {
    const shipped = shipment('order-x', 'evt_2');
    await request(app.getHttpServer())
      .post('/webhooks/carrier')
      .set(shipped.headers)
      .send(shipped.body.replace('TRK-1', 'TRK-2'))
      .expect(401);
    expect(await deliver()).toMatchObject({ claimed: 0 });
  });
});</code></pre>
<ul>
<li>아웃 박스, 두 상점, 이주, 팬 아웃, 서명 및 검증은 실제입니다. 네트워크는 대체됩니다: <code>InMemoryWebhookTransport</code> 응답 200 및 모든 요청을 유지, <code>respondWith(503)</code> 또는 기능은 아래로, 느린 또는 픽업 파트너를 시뮬레이션합니다.</li>
<li><code>deliver()</code>은 커밋 후 전체 파이프라인입니다. <code>relay.runOnce()</code>는 최상의 메시지를 게시합니다. (팬 아웃은 배달을 만듭니다), <code>worker.runOnce()</code>는 하나의 배치를 주장하고 그것을 보냅니다.</li>
<li><code>SentWebhook.isSignedWith(secret)</code>은 엔드포인트의 비밀과 <code>v1</code> 서명을 검증하고 <code>data</code>는 신체 <code>data</code>이므로 파트너가 확인되고 읽을 수있는 테스트 asserts를 확인합니다.</li>
<li><code>signWebhook()</code>은 몸과 머리가 지불 프로바이더, 줄무늬 또는 GitHub를 보낼 것입니다. redelivery를 위해 <code>id</code>를 재사용하고, <code>timestamp</code>를 이동하여 공차를 테스트하고, 타당성 요청을 위해 신체의 바이트를 변경합니다.</li>
<li>backoff, 임대 및 교체 오버랩과 같은 시간에 따라되는 행동은 <code>vi.spyOn(Date, 'now')</code>로 <code>Date.now()</code>을 이동합니다. 노동자와 상점은 그것에서 시간을 가지고 가고, 진짜 타이머는 소켓을 위해 달리는 것을 지킵니다.</li>
<li>예의 <code>tutorial.e2e-spec.ts</code>은 PGlite에서 실제 HTTP를 통해이 페이지의 각 섹션을 실행하고 PostgreSQL 서버에서: API는 기본 수송을 통해 파트너의 수신기에 전달, 아웃age, 재생, 적색 및 회전. <code>zod.e2e-spec.ts</code>는 DTO와 <code>StandardSchemaValidationPipe</code>의 Zod 변형과 동일한 애플리케이션을 부츠. 저장소 테스트는 PGlite, PostgreSQL 및 MySQL의 Drizzle을 통해 상점을 실행하고 PostgreSQL의 TypeORM을 통해: 계약 스위트, 주문과 롤을 다시 투입하고, 생산의 스키마를 롤.</li>
</ul>
<p>테스트 설정에 대한 더 많은 <a href="#/fundamentals/testing#end-to-end-testing">End-to-end 테스트</a>를 참조하십시오.</p>
<h2 id="delivery-guarantees">납품 보증</h2>
<p>아웃고딩 webhooks는 적어도 한 번 전달됩니다. <code>webhook-id</code>의 수신기 deduplicates.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Outcome</th>
</tr>
</thead>
<tbody><tr>
<td>주문의 거래 목록이 다시</td>
<td>메시지가 존재하지 않고 아무것도 전송되지 않습니다.</td>
</tr>
<tr>
<td>주문의 거래가 커밋</td>
<td>10만 달러의 구독 종료에 대한 하나의 배달, 결국 전달 또는 실패의 시도 로그</td>
</tr>
<tr>
<td>outbox는 메시지를 redelivers (팬 아웃 후 충돌)</td>
<td>팬 아웃은 idempotent입니다 : 메시지 및 엔드 포인트 당 하나의 배달</td>
</tr>
<tr>
<td>endpoint는 메시지가 끝난 후 생성되었거나 비활성화되었습니다.</td>
<td>그것을받지 않고 다시 재생하지 않습니다.</td>
</tr>
<tr>
<td>주장 후 노동자 죽는다.</td>
<td>임대가 만료되면 다른 노동자에 의해 전송 (<code>worker.lease</code>, 1 분)</td>
</tr>
<tr>
<td>노동자는 보내기 후에 죽고, 기록하기 전에</td>
<td>두 번, 동일한 <code>webhook-id</code>과 함께, 한 번의 임대가 만료됩니다</td>
</tr>
<tr>
<td>2명의 노동자, 동일한 납품</td>
<td>청구는 임대에 독점적이며, 나중에 쓰기는 그것에 의해 담겨 있습니다.</td>
</tr>
<tr>
<td>파트너 답변 2xx</td>
<td>제품정보</td>
</tr>
<tr>
<td>다른 모든 것을 설명합니다, 또는 아무것도.</td>
<td>backoff, <code>Retry-After</code> 명예로 재발; 429, 502, 503 및 504는 endpoint를 감행합니다</td>
</tr>
<tr>
<td>410 Gone을 대답합니다.</td>
<td>실패 (<code>rejected</code>), 그리고 종료점은 비활성화 (<code>gone</code>)</td>
</tr>
<tr>
<td><code>disableEndpointAfter</code>에 대한 모든 시도가 실패합니다.</td>
<td>종료점이 비활성화됩니다 (<code>failing</code>), 한 번.</td>
</tr>
<tr>
<td>파트너가 재플레이에 대해 묻습니다.</td>
<td>같은 <code>webhook-id</code>과 새로운 라운드, 그래서 그것의 inbox는 그것을 건너</td>
</tr>
</tbody></table>
<p>배달은 주문이 없습니다. 노동자는 한 엔드 포인트의 배송을 한 번에 보내고, 대부분의 과다한 첫 번째, 그러나 실패한 시도는 나중에 메시지가 나가는 동안, 몇몇 노동자는 한 번에 동일한 엔드 포인트로 보내, 재플레이는 이전 메시지를 지금 보냅니다. 1개의 순서의 2개의 갱신은 순서에 있는 협동자를 도달할 수 있습니다. 수신기는 중복으로 할 수 있습니다. 신체 <code>timestamp</code>은 메시지가 파견 된 경우 (<code>webhook-timestamp</code>이 서명되었을 때), 그래서 핸들러는 이미 보유하는 상태보다 이전 이벤트를 무시할 수 있습니다, 또는 신호를 처리하고 API에서 현재 상태를 읽는.</p>
<p>웹훅이 웹훅이 웹 후크 ID 및 수신기 당 한 번 실행 (커버와 인 박스 쓰기 사이에 충돌 한 후) 기본 인 박스와 함께 일반적인 경우, 또는 두 개의 사본 레이스 두 경우), 그리고 <code>processInTransaction()</code>은 정확히 한 번 작동.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li>애플리케이션의 데이터베이스에서 엔드포인트와 배송을 유지하십시오. 데이터베이스 서버: <code>PostgresWebhookStore</code>, 또는 <code>MySqlWebhookStore</code> 등록 및 아웃박스의 저장소에 다음을 (당신의 데이터베이스에서 Keep webhooks). 생산 가드은 메모리에서 시작을 거부합니다. <code>allowInMemoryStorage</code>는 당신이 잃을 수 있도록 배송을 종료하는 프로세스입니다. <a href="#/http/webhooks#keep-webhooks-in-your-database">↗ Keep webhooks in your database</a></li>
<li>새로운 버전이 시작되기 전에 두 개의 상점의 마이그레이션을 적용, <code>npx @nestjs/webhooks migrate</code> 및 <code>npx @nestjs/outbox migrate</code> 또는 마이그레이션 도구와 함께, 그리고 <code>status</code>와 CI에서 확인. <code>NODE_ENV=production</code>로, 상점은 시작에 기인하지 않습니다 : 대신 실패 한 스키마.</li>
<li>PostgreSQL에서 READ COMMITTED의 데이터베이스의 기본 격리를 유지하십시오. 상점은 엄격한 것을 거부합니다. MySQL에서 MySQL이 죽은록을 끊을 때 다시 트랜잭션을 실행하십시오 (error 1213) : 그것은 다시 구출, 메시지가 그것을 파견하고 웹훅이 기록됩니다.</li>
<li><code>delivery.allowHttp</code> 및 <code>delivery.allowPrivateNetworks</code>를 끄십시오. 파트너의 URL은 위탁되지 않은 입력이며, 수송은 스스로를 해결하고 주소가 확인되었습니다. <code>allowedAddresses</code>를 사용하여 하나의 개인 범위를 정말 전달하고 <code>destination-blocked</code> 이벤트에 알림 : 귀하의 메타 데이터 서비스에 웹훅을 지적하는 고객은보기 가치가 있습니다.</li>
<li>몇 가지 인스턴스 (<code>WEBHOOKS_WORKER</code>)에서 worker를 실행하면 API pod가 아닌 각 청구는 짧은 거래이며, 임대는 동일한 배송을 두 번 전송하는 것을 유지합니다.</li>
<li><code>lagMs</code> 및 <code>failed</code>에 대한 경고 <code>deliveries.stats()</code>, 그리고 <code>endpoint-disabled</code> : 파트너에게, 이메일에 의해, 그들의 엔드 포인트가 꺼지고 왜.</li>
<li>payloads를 번역하십시오. 파트너는 수년간의 핸들러를 유지하고, <code>retry()</code>는 파견 된대로 몸을 다시 보냅니다. 타입의 <code>data</code>에 필드를 추가, 이름을 변경하거나 하나를 제거하지 마십시오. 끊기 변화에 대한 새로운 유형, <code>order.shipped.v2</code> <code>eventTypes</code>, 그리고 같은 거래 (<code>dispatch()</code>는 배열을 가지고) 파트너가 가입을 이동하면서 <code>*</code>에 가입 한 엔드 포인트는 모두 가져옵니다. 그런 다음 오래된 유형을 파견합니다. 이전 메시지의 재생은 여전히 로그가 끊어질 때까지 오래된 모양을 수행.</li>
<li>파트너에게 전달 로그와 재생을 제공합니다. 그것은 "당신은 그것을 보내?"그 전에 그들은 티켓을 열 수 있습니다.</li>
<li>은밀한 유출을 하지 않고 <code>overlap: 0</code>을 갖지 않고 <code>WEBHOOKS_ENCRYPTION_KEYS</code>로 흘러나갑니다. 비밀 관리자에서 키를 유지하십시오.</li>
<li>로그를 푸네. 크론 작업에서 <code>deliveries.prune('30d')</code>; 아무것도 당신을 위해 그것을 계획. <a href="#/application/task-scheduling#declarative-cron-jobs">↗ cron job</a></li>
<li>수신 웹훅을 위해 <code>rawBody: true</code>을 유지하고, 환경의 수신기의 비밀을 유지합니다. 프로바이더가 회전하면서 오래된 새로운 비밀을 나열합니다.</li>
<li>프로바이더 핸들러를 유지하고 자신의 권리 (거래 내부 상태 확인)에 idempotent, 심지어 <code>processInTransaction()</code> : inbox는 redelivery에 대한 보호, 프로바이더에 대한 확인은 두 가지 다른 이벤트를 전달하는 사실을.</li>
<li><code>OutboxInbox.prune()</code>을 창에 넣으면 프로바이더의 리트리 일정보다 더 길게 됩니다. (삼일 동안 스트리 리트리 리트리, GitHub는 전혀 재량하지 않습니다). GitHub의 경우, 이 창은 또한 얼마나 재생된 요청이 붙잡고, 신체 (기타 senders)에 키가 곱한 복제가 있습니다. <a href="#/http/webhooks#other-senders">↗ Other senders</a></li>
<li><code>app.enableShutdownHooks()</code>을 호출하므로 배포가 비행 완료 및 나머지를 해제 할 수 있습니다.</li>
<li>자신의 상점에 대한, CI에서 <code>concurrent: true</code>과 계약 스위트를 실행, 당신이 프로덕션에서 실행 데이터베이스 버전에 대한.</li>
</ul>
<h2 id="the-store-contract">상점 계약</h2>
<p><code>PostgresWebhookStore</code> 및 <code>MySqlWebhookStore</code>는 패키지 계약, <code>WebhookEndpointStore</code> 및 <code>WebhookDeliveryStore</code>의 두 가지를 구현합니다. 다른 데이터베이스에 대해, 자신의 프로바이더에서 그들을 구현. 두 개의 인터페이스에서 각 방법의 JSDoc은 규칙을 주며, 그것을 방지합니다.</p>
<p><strong>Registration.</strong> 저장소는 <code>registerSource()</code>을 주입 가능한 <code>WebhooksStorage</code>에 호출하는 정규 싱글턴 프로바이더로, 계약의 이름을 바꾸는 것은 구현합니다: <code>endpoints</code>, <code>deliveries</code>, 또는 하나의 클래스에서 모두. 레지스트리는 한 번에 모양을 체크하고 <code>replace: true</code>를 통과하지 않고 두 번째 등록을 거부하고 <code>WebhooksModule</code> 초기화 될 때 잠금을 해제하고 사용중인 저장소를 기록합니다. 등록하지 않고 모듈은 <code>InMemoryWebhookStore</code>을 사용하여 <code>endpoints</code> 및 재시작시 <code>deliveries</code>를 잃고 인스턴스간에 공유할 수 없습니다. <code>NODE_ENV=production</code>로, <code>allowInMemoryStorage: true</code>가 그에 동의하지 않는 대신 시작이 실패합니다.</p>
<p><strong>거래 핸들 없음.</strong> 아웃 박스의 <code>add()</code>과는 달리, 여기서 거래가 진행되지 않습니다. 아웃 박스는 거래에서 메시지를 전달하고, webhook 저장소는 자체 연결에 실행됩니다.</p>
<p><strong>이 방법.</strong> 표시된 원자는 한 상태 진술 또는 행 잠금으로 하나의 트랜잭션이며, 쓰기에 따라 읽지 않은 적이 없습니다. 그들은 계약 스위트 레이스입니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>무엇을 의미한다.</th>
<th>원자</th>
</tr>
</thead>
<tbody><tr>
<td><code>createEndpoint</code>, <code>getEndpoint</code>, <code>listEndpoints</code>, <code>updateEndpoint</code>, <code>deleteEndpoint</code></td>
<td>엔드포인트의 수명주기; <code>list</code> 최신, 임계인</td>
<td>아니요</td>
</tr>
<tr>
<td><code>findSubscribedEndpoints(tenant, type)</code></td>
<td>이 열렬한의 활성화된 엔드포인트는 유형 (또는 <code>*</code>)에 가입했습니다: fan-out의 쿼리</td>
<td>아니, 하지만 스위트 체크는 다른 tenant의 반환하지 않습니다</td>
</tr>
<tr>
<td><code>addEndpointSecret(id, secret, expireOthersAt, now)</code></td>
<td>교체: 새로운 비밀은, 다른 사람 expiring</td>
<td>예: 행이 잠겨있어 두 개의 회전이 땅을 모두 회전</td>
</tr>
<tr>
<td><code>recordEndpointFailure(id, failure)</code></td>
<td>첫 번째 실패에 <code>failingSince</code>을 설정; 한 번 종료점을 비활성화하면 충분히 긴 실패, 한 번 이렇게 말한다</td>
<td>예를 설명합니다 : 행이 잠겨 있습니다.</td>
</tr>
<tr>
<td><code>recordEndpointSuccess(id)</code></td>
<td>Clears <code>failingSince</code></td>
<td>아니요</td>
</tr>
<tr>
<td><code>createDeliveries(message, deliveries)</code></td>
<td>팬 아웃 : <code>(messageId, endpointId)</code>이 존재하지 않는 한, 각 배달이 존재하지 않는 한 메시지</td>
<td>예: 쌍에 독특한 열쇠는 PostgreSQL의 <code>ON CONFLICT DO NOTHING</code>과 같은</td>
</tr>
<tr>
<td><code>claimDeliveries(request)</code></td>
<td>Leases due delivery, 대부분의 overdue는, 그들의 메시지로</td>
<td>예 : <code>FOR UPDATE SKIP LOCKED</code>, 그 다음 임대</td>
</tr>
<tr>
<td><code>recordDeliveryAttempt(id, owner, update)</code></td>
<td><code>owner</code>이 여전히 임대를 보유하고 있다면, 시도의 결과 및 로그 행</td>
<td>예를 설명합니다 : 임대 소유자에 의해 담긴.</td>
</tr>
<tr>
<td><code>releaseDeliveries(ids, owner, nextAttemptAt)</code></td>
<td>임대를 다시 설명합니다, 물었을 때 연기.</td>
<td>예를 설명합니다: 담그는.</td>
</tr>
<tr>
<td><code>getDelivery</code>, <code>getMessage</code>, <code>listDeliveries</code>, <code>listDeliveryAttempts</code>, <code>deliveryStats</code></td>
<td>읽기; <code>list</code> 최신, 10 년, 엔드 포인트, 메시지, 상태 및 유형에 의해</td>
<td>아니요</td>
</tr>
<tr>
<td><code>retryDeliveries(filter, now)</code></td>
<td>임대되지 않는 일치를위한 새로운 라운드</td>
<td>예를 설명합니다 : <code>WHERE</code>의 임대와 함께 <code>UPDATE</code>.</td>
</tr>
<tr>
<td><code>pruneDeliveries(before)</code></td>
<td><code>before</code>, 로그, 메시지가 전달되지 않고 오래 된 배달</td>
<td>아무 것도 설명하지만, 결코 우연한 배달.</td>
</tr>
</tbody></table>
<p><code>webhookEndpointStoreContract()</code> 및 <code>webhookDeliveryStoreContract()</code>로 <code>@nestjs/webhooks/testing</code>로 <strong>테스트</strong>합니다. 각 케이스는 당신이 통과하는 기능에서 빈 테이블에 상점을 가져옵니다. 튜토리얼 테스트는 <code>PostgresWebhookStore</code>에 대한 두 스위트를 실행하여 Drizzle을 통해, 당신은 당신의 것에 대해 할 것:</p>
<pre data-lang='typescript title="test/drizzle-webhook.store.e2e-spec"'><code>/** A store on emptied tables, built the way Nest builds it: with the database and a registry. */
async function freshStore(db: Database) {
  await db.execute(sql.raw(\`TRUNCATE \${STORE_TABLES.join(', ')} RESTART IDENTITY\`));
  return { store: new PostgresWebhookStore({ executor: fromDrizzle(db) }, new WebhooksStorage()) };
}

// ...

// The concurrency cases run too; with one connection, PGlite runs them one statement at a time.
describe('the endpoint contract', () =&gt; {
  for (const c of webhookEndpointStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
    it(c.name, c.run);
  }
});
describe('the delivery contract', () =&gt; {
  for (const c of webhookDeliveryStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
    it(c.name, c.run);
  }
});</code></pre>
<p><code>concurrent: true</code>로, 한쪽 끝점에 스위트 레이스 교체 및 실패, 노동자는 측에 의해 측 주장, 한 메시지의 팬 아웃, 테이크 오버에 대한 stale 노동자, 그리고 주장에 대한 재시. PGlite에서, 한 연결과 함께, 그들은 직렬화됩니다: 서버에서 실행, 여러 연결의 풀을 통해, 오른쪽 잠금없이 저장이 실패. 패키지의 자체 테스트는 손으로 쓴 드리 즐 움푹 가게에 대한 스위트를 실행, 인터페이스에 대한 기록 된 상점이 그들을 통과하는 증거로.</p>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>WebhooksModule.forRoot()</code>는 이러한 옵션을 가지고 있습니다. <code>forRootAsync()</code>는 <code>outgoing</code>, <code>transport</code>(class), <code>imports</code> 및 <code>isGlobal</code>을 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> 옆에, 그리고 공장은 나머지를 반환합니다. 모듈을 등록하십시오. <a href="#/http/webhooks#register-the-modules">↗ Register the modules</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>eventTypes</code></td>
<td>어떤 유형</td>
<td>이 애플리케이션은 메시지 형식을 보냅니다. <code>dispatch()</code> 및 새로운 엔드 포인트는이 (endpoints는 <code>*</code>)를 수락합니다.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>10 시도</td>
<td><code>attempts</code> (첫 번째 포함), <code>backoff</code> 및 <code>retryIf(error, attempt, delivery)</code>. 번호 세트 <code>attempts</code>, <code>false</code> 단일 시도를 의미.</td>
</tr>
<tr>
<td><code>retry.backoff</code></td>
<td>자주 묻는 질문</td>
<td><code>delay</code> (<code>'5s'</code>), <code>factor</code> (4), <code>maxDelay</code> (<code>'1d'</code>, <code>Retry-After</code> 용 캡), <code>jitter</code> : <code>'equal'</code>, <code>'full'</code> 또는 <code>'none'</code> (<code>'equal'</code>). 또는 시도의 기능, 오류 및 배송 기간을 반환합니다.</td>
</tr>
<tr>
<td><code>disableEndpointAfter</code></td>
<td><code>'5d'</code></td>
<td>성공없이이 긴 모든 시도를 실패 한 엔드 포인트를 비활성화합니다. <code>false</code>은 결코 1을 비활성화하지 않습니다.</td>
</tr>
<tr>
<td><code>secretRotationOverlap</code></td>
<td><code>'24h'</code></td>
<td>얼마나 회전 아웃 비밀은 새로운 것 옆에 서명 유지.</td>
</tr>
<tr>
<td><code>delivery.timeout</code></td>
<td><code>'15s'</code></td>
<td>하나의 시도 : DNS, 연결, TLS, 요청 및 응답. <code>worker.lease</code>보다 짧은.</td>
</tr>
<tr>
<td><code>delivery.allowHttp</code></td>
<td><code>false</code></td>
<td><code>http://</code> 엔드포인트 URL을 허용한다. 개발의 경우.</td>
</tr>
<tr>
<td><code>delivery.allowPrivateNetworks</code></td>
<td><code>false</code></td>
<td>루프백, 개인, 공유-주소 및 고유의 지역 범위에 전달합니다. 개발. 링크-지역 및 클라우드 메타데이터 주소는 차단됩니다.</td>
</tr>
<tr>
<td><code>delivery.allowedAddresses</code></td>
<td>아무도</td>
<td>CIDR는 <code>10.20.0.0/16</code>과 같은 범위로 차단되어 있지만 전달되었습니다.</td>
</tr>
<tr>
<td><code>delivery.maxResponseSize</code></td>
<td>4096</td>
<td>응답 몸의 바이트가 읽고 로그에 보관.</td>
</tr>
<tr>
<td><code>delivery.userAgent</code></td>
<td><code>NestJS-Webhooks/1.0</code></td>
<td><code>User-Agent</code> 헤더.</td>
</tr>
<tr>
<td><code>worker.enabled</code></td>
<td><code>true</code></td>
<td>이 프로세스에서 전달합니다. <code>false</code> 인스턴스에서만 파견됩니다.</td>
</tr>
<tr>
<td><code>worker.pollInterval</code></td>
<td><code>'1s'</code></td>
<td>한 번에 설문 조사를 진행할 때 기다리십시오. <code>notify()</code> 설문 조사.</td>
</tr>
<tr>
<td><code>worker.batchSize</code></td>
<td>50</td>
<td>설문 조사에 따른 책임</td>
</tr>
<tr>
<td><code>worker.concurrency</code></td>
<td>10</td>
<td>병렬로 전달되는 엔드포인트. 한 엔드포인트의 배송은 한 번에 이동합니다.</td>
</tr>
<tr>
<td><code>worker.lease</code></td>
<td><code>'1m'</code></td>
<td>얼마나 주장은 독점적입니다. <code>delivery.timeout</code>보다 더 긴.</td>
</tr>
<tr>
<td><code>encryption</code></td>
<td>꺼져</td>
<td>나머지에 대한 엔드 포인트 비밀을 밀봉합니다. <code>keys</code>은 32 바이트 버퍼 또는 적어도 32 문자의 문자열을 나열하고, 최신 첫 번째 키 암호, 모든 키 암호 해독.</td>
</tr>
<tr>
<td><code>receivers</code></td>
<td>아무도</td>
<td>이 애플리케이션이 허용하는 senders, 이름 <code>@VerifyWebhook()</code> 사용 (다음 테이블 참조).</td>
</tr>
<tr>
<td><code>transport</code></td>
<td><code>HttpWebhookTransport</code></td>
<td><code>WebhookTransport</code> 클래스는 최상위 또는 async 공장에서 인스턴스입니다.</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td>등록된 상점 없이 생산 신청 시작을 하십시오.</td>
</tr>
<tr>
<td><code>outgoing</code></td>
<td><code>true</code></td>
<td>최고 수준의 만. <code>false</code> 웹훅 만 수신하는 서비스 : 엔드 포인트, 배달, 노동자 또는 상점.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>아무도</td>
<td>최고 수준의 만. 운반 클래스를 내보내기하는 모듈.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>최고 수준의 만. 모듈을 전 세계적으로 등록합니다.</td>
</tr>
</tbody></table>
<p><code>'15s'</code>, <code>'24h'</code> 또는 <code>'5d'</code>와 같은 밀리 초 또는 문자열입니다. 옵션의 주입 토큰은 <code>WEBHOOKS_MODULE_OPTIONS</code>입니다.</p>
<p><code>receivers</code>의 각 항목은 이러한 옵션을 가져다 (결제 프로바이더의 웹훅을 수신하고 캐리어의 줄무늬 같은 webhooks를 수신) : <a href="#/http/webhooks#receive-the-payment-providers-webhooks">↗ Receive the payment provider's webhooks</a> <a href="#/http/webhooks#receive-the-carriers-stripe-like-webhooks">↗ Receive the carrier's Stripe-like webhooks</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>Applies</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>scheme</code></td>
<td>모두</td>
<td>*필수</td>
<td><code>'standard'</code>, <code>'stripe'</code>, <code>'github'</code>, 또는 클래스 확장 <code>WebhookSignatureScheme</code>의 인스턴스</td>
</tr>
<tr>
<td><code>secret</code></td>
<td>모두</td>
<td>*필수</td>
<td>한 비밀, 또는 a array 보낸 사람 회전. 모든 것은 시도.</td>
</tr>
<tr>
<td><code>tolerance</code></td>
<td><code>standard</code>, <code>stripe</code>, 관례</td>
<td><code>'5m'</code></td>
<td>서명된 타임스탬프 사이 가장 큰 허용된 거리와 이제는, 어느 방향으로</td>
</tr>
<tr>
<td><code>header</code></td>
<td><code>stripe</code></td>
<td><code>'stripe-signature'</code></td>
<td>시그니처 헤더, 스트리의 계획 복사</td>
</tr>
<tr>
<td><code>id</code></td>
<td><code>stripe</code>, <code>github</code></td>
<td>payload의 <code>id</code>; <code>X-GitHub-Delivery</code> 헤더, 서명되지 않는 (<a href="#/http/webhooks#other-senders">다른 senders</a> 참조)</td>
<td>페이로드의 기능 및 가장 255 문자의 deduplication id를 반환 헤더</td>
</tr>
<tr>
<td><code>dedupe</code></td>
<td>모두</td>
<td><code>true</code></td>
<td>webhook id를 이미 처리 한이 수신기를 건너</td>
</tr>
<tr>
<td><code>consumer</code></td>
<td>모두</td>
<td><code>webhooks:&lt;name&gt;</code></td>
<td>inbox 소비자 이름. 안정적으로 유지하십시오. 대부분의 255 문자에서 기본 포함 된: 더 긴 하나는 <code>TypeError</code>과 함께 시작을 실패</td>
</tr>
</tbody></table>
<h3 id="postgresql-and-mysql-stores">PostgreSQL과 MySQL 저장소</h3>
<p><code>new PostgresWebhookStore(options, webhooksStorage)</code>, <code>@nestjs/webhooks/postgres</code> 및 <code>new MySqlWebhookStore(options, webhooksStorage)</code>에서 <code>@nestjs/webhooks/mysql</code>에서 이러한 옵션을 가져 가라. 아웃 박스의 <code>PostgresOutboxStore</code> 및 <code>MySqlOutboxStore</code>는 <code>'nest_outbox'</code>과 기본 <code>schema</code>로 동일하게 가져갑니다.</p>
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
<td>저장소가 데이터베이스에 도달하는 방법: <code>fromDrizzle(db)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma, options)</code>, <code>fromKysely(db)</code>, and <code>fromPg(pool)</code> ...에 PostgreSQL 또는 <code>fromMysql2(pool)</code> MySQL에서 저장의 자체 서브 경로로 가져 오기: 다른 방언의 실행은 컴파일하지 않습니다.</td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_webhooks'</code></td>
<td>PostgreSQL에서, 첫 번째 마이그레이션은 다음과 같은 문자, 숫자 및 밑줄을 생성하는 테이블의 스키마는, 숫자로 시작하지 않고, 대부분의 63 문자. MySQL에서 연결 데이터베이스 (<code>nest_webhooks_endpoints</code>...)의 테이블의 접두사 : 대부분의 40 문자에서 숫자로 시작하지 않는 하위 케이스 문자, 손가락 및 밑줄,</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>을 제외한 <code>NODE_ENV=production</code></td>
<td>애플리케이션이 시작될 때 보류 마이그레이션을 적용합니다. <code>false</code>을 사용하면 schema가 뒤에있는 동안 <code>WebhookSchemaError</code>로 시작이 실패합니다.</td>
</tr>
</tbody></table>
<p>각 executor는 데이터베이스 클라이언트를 취하며 <code>dispatch()</code> 및 <code>processInTransaction()</code>가 있는 거래 객체의 자체 종류가 다음과 같습니다.</p>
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
<td>Drizzle 데이터베이스 : PostgreSQL에서 드라이버가 어느 곳에서나; MySQL, <code>drizzle-orm/mysql2</code>의</td>
<td><code>tx</code>이 <code>db.transaction()</code>가 콜백을 핸디하는 것</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td><code>postgres</code> 또는 <code>mysql</code> 유형의 <code>DataSource</code></td>
<td><code>EntityManager</code>는 <code>dataSource.transaction()</code>가 콜백을 핸드, <code>QueryRunner</code>를 <code>startTransaction()</code> 후</td>
</tr>
<tr>
<td><code>fromPg(pool)</code></td>
<td>PostgreSQL에서 노드 포스트 Gres <code>Pool</code></td>
<td><code>pool.connect()</code>에서 클라이언트, <code>BEGIN</code> 후</td>
</tr>
<tr>
<td><code>fromMysql2(pool)</code></td>
<td>MySQL에서 <code>mysql2/promise</code> 풀</td>
<td><code>pool.getConnection()</code>의 연결, <code>beginTransaction()</code> 후</td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>Prisma 클라이언트, <code>@prisma/adapter-pg</code>, 또는 MySQL의 <code>@prisma/adapter-mariadb</code>와 같은 드라이버 어댑터를 통해. <code>maxWait</code> (기본 <code>'10s'</code>) 및 <code>timeout</code> (기본 <code>'1m'</code>)는 상점 자체 거래를 제한</td>
<td><code>prisma.$transaction()</code>의 거래 클라이언트는 콜백을 핸즈</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>PostgreSQL 또는 MySQL 방언을 가진 <code>Kysely</code> 인스턴스</td>
<td><code>db.transaction().execute()</code>의 손이 콜백을 핸즈하는 거래</td>
</tr>
</tbody></table>
<p><code>migrate()</code>의 저장 방법은 한 번에 <code>migrations</code>을 종료하고 <code>migrate</code> 옵션이 말한다면, 적용된 버전으로 해결됩니다. <code>PostgresWebhookStore.migrationSql()</code> 및 <code>MySqlWebhookStore.migrationSql()</code>는 SQL을 반환하며, 책가방. 그들의 옵션은 <code>schema</code>, 버전 <code>to</code> 이동 <code>from</code> (기본 <code>0</code>, 새로운 데이터베이스) 및 <code>to</code> (기본: 하나의 패키지 필요), <code>statementBreakpoints</code>, 이는 문 사이 drizzle-kit의 <code>--&gt; statement-breakpoint</code>을 넣어. PostgreSQL에서 <code>from</code> 버전 <code>0</code>은 SQL은 <code>CREATE SCHEMA IF NOT EXISTS</code>로 시작되며 데이터베이스에 CREATE 특권을 필요로 합니다. 누군가가 <code>schema</code>를 생성하면 그대로 나옵니다. <code>MySqlWebhookStore.migrationStatements()</code>는 MySQL의 문 하나씩 문자열 당 반환, <code>to</code>은 순서대로 실행, 각각 한 번. <code>schemaVersion</code>은 패키지의 요구 사항입니다. <code>schema</code>의 자체 버전은 <code>migrations</code> 테이블에 가장 높은 적용.</p>
<p>명령행, <code>npx @nestjs/webhooks</code>, <code>--url</code> (기본 <code>DATABASE_URL</code>)를 가지고, 그 계획은 저장을 선택합니다: <code>postgres://</code> 또는 <code>postgresql://</code> <code>PostgresWebhookStore</code>의 스키마, <code>mysql://</code> <code>MySqlWebhookStore</code>의 테이블. <code>--schema</code>도 (기본 <code>nest_webhooks</code>)가 필요합니다. <code>npx @nestjs/outbox</code>은 아웃 박스의 상점과 동일합니다.</p>
<table>
<thead>
<tr>
<th>이름 *</th>
<th>무엇을 의미한다.</th>
</tr>
</thead>
<tbody><tr>
<td><code>migrate</code></td>
<td><code>migrate: true</code>이 시작될 때, 축출 마이그레이션을 적용한다. <code>pg</code> 또는 <code>mysql2</code>가 설치되어야 한다.</td>
</tr>
<tr>
<td><code>status</code></td>
<td>스키마의 버전과 패키지의 필요와 출구를 1 스코프 뒤에 인쇄</td>
</tr>
<tr>
<td><code>sql</code></td>
<td><code>migrationSql()</code>의 SQL을 <code>--from</code>에서 <code>--to</code>로 출력합니다. 데이터베이스가없는 PostgreSQL의 또는 <code>--dialect mysql</code>로 MySQL의 값을 지정합니다. <code>--statement-breakpoints</code>는 drizzle-kit의 문에 분리합니다.</td>
</tr>
</tbody></table>
<h3 id="services-and-decorators">서비스 및 데코레이터</h3>
<ul>
<li><code>Webhooks</code>: 파견(tx, 메시지)는 타입, 데이터, 테넌트 및 옵션 ID와 함께 하나의 메시지 또는 배열을 취하며, JSON-serializable 또는 잘못된 ID가 아닌 알 수없는 유형의 <code>TypeError</code>를 던집니다. <code>notify()</code>는 이제 릴레이를 실행합니다.</li>
<li><code>WebhookEndpoints</code>: <code>create(input)</code>, <code>list(query)</code>, <code>get(id, scope)</code>, <code>update(id, changes, scope)</code>, <code>delete(id, scope)</code>, <code>getSecret(id, scope)</code> 및 <code>rotateSecret(id, options)</code>, <code>options</code>는 <code>tenant</code>, <code>overlap</code> 및 <code>secret</code>를 가지고 있습니다. <code>create()</code>은 <code>secret</code>를 사용하므로 기존 <code>whsec_…</code>는 생성 된 것 대신 사용됩니다. 파트너 가입을 참조하십시오. <a href="#/http/webhooks#let-partners-subscribe">↗ Let partners subscribe</a></li>
<li><code>WebhookDeliveries</code>: <code>list(query)</code>, <code>get(id, scope)</code>, <code>retry(idOrFilter, scope)</code>, <code>stats()</code> 및 <code>prune(olderThan)</code>. <a href="#/http/webhooks#retries-the-delivery-log-and-replay">Retries, 배달 로그 및 재생</a>을 참조하십시오.</li>
<li><code>WebhookWorker</code>: 전달자가 시작되면 application boots가 <code>worker.enabled</code>가 <code>false</code>가 아닌 경우 시작하십시오. <code>start()</code>; <code>stop()</code>, 이는 주장을 중지하고, 비행 시도를 기다리며 시작하지 않는 것을 해제합니다. 실행; <code>notify()</code>, 다음 틱 대신에 polls; <code>runOnce()</code>, 이는 하나의 배치를 주장하고, 청구, 전달, 재 배포, 실패, 실패 및 손실 (), 그것은 많은 리스너와 같은 리스너를 중단합니다. ().</li>
<li><code>WEBHOOKS_OUTBOX_TOPIC</code>: 메시지가 <code>'nestjs.webhooks.message'</code>, 패키지의 <code>@OnOutboxMessage()</code> 핸들러에 전달되는 아웃 박스 항목, 팬 아웃. <code>route</code>가 <code>local</code>에 이 항목을 보냅니다.</li>
<li><code>WebhookVerifier</code>: <code>verify(receiver, request)</code>는 <code>headers</code> 및 <code>rawBody</code>에서 큐에 저장된 것과 같은 HTTP 노선에 도착하지 않은 요청을 확인합니다.</li>
<li><code>@VerifyWebhook(receiver)</code>는 방법 또는 관제사에, verify 그리고 deduplicates를, 삭제합니다. <code>@IncomingWebhook()</code>는 확인한 webhook를 주입합니다: <code>receiver</code>, <code>id</code>, <code>timestamp</code>, <code>payload</code>, <code>rawBody</code> 및 <code>processInTransaction()</code>. <code>@WebhookPayload()</code>는 혼자 <code>payload</code>를 주입하고, <code>@Body()</code> 같이 관을 가지고 갑니다.</li>
</ul>
<h3 id="transports">전송 방식</h3>
<p>노동자는 <code>WebhookTransport</code> 프로바이더를 통해 보냅니다. <code>HttpWebhookTransport</code>는 <code>delivery</code> 옵션에서 기본으로 구성되며 <code>node:http</code> 및 <code>node:https</code>에 대한 시도 당 하나의 <code>POST</code>, 호스트가 한 번 해결하고 모든 주소는 확인 된 주소로 고정 된 소켓이 결코 뒤로 리디렉션되지 않습니다. 환경에서 프록시가 없습니다. 그것의 constructor는 <code>delivery</code>가 하지 않는 두 가지 옵션을 가지고:</p>
<ul>
<li><code>ca</code>: 인증서 당국은 Node의 자체에 대한 신뢰를 바탕으로, 개인 CA의 엔드포인트를 위해. Node의 신뢰 저장소에 추가되어 있으므로, 공개 엔드포인트가 확인을 유지한다.</li>
<li><code>lookup</code>: 각 <code>address</code>에 호스트 이름을 해결하고, 각 <code>address</code> 및 <code>family</code> (4 또는 6), 시스템의 해결자 자리에서. <code>address</code>는 여전히 체크되어 연결이 처음에 간다.</li>
</ul>
<p>이를 위해 <code>transport</code>과 같은 <code>allowHttp</code>, <code>allowPrivateNetworks</code> 및 <code>allowedAddresses</code>과 <code>delivery</code>로 인스턴스를 전달합니다. <code>delivery</code>는 여전히 URL <code>WebhookEndpoints</code>이 허용하는 것을 결정하며 <code>transport</code>이 연결되는 것을 결정합니다.</p>
<pre data-lang="typescript"><code>WebhooksModule.forRoot({
  delivery: { allowedAddresses: ['10.20.0.0/16'] },
  transport: new HttpWebhookTransport({
    allowedAddresses: ['10.20.0.0/16'],
    ca: readFileSync('/etc/ssl/partners-ca.pem'),
  }),
}),</code></pre>
<p><code>transport</code>은 <code>WebhookTransport</code>을 확장하고 <code>send(request, options)</code>를 구현합니다. <code>options</code>는 <code>attempt</code>의 <code>signal</code> 및 <code>attempt</code> 번호를 가지고 있습니다. 요청은 <code>url</code>, 서명 <code>headers</code> 및 <code>body</code> 및 그 엔드포인트, 배달 및 메시지의 아이를 운반합니다. 응답의 <code>statusCode</code>, <code>headers</code> 및 <code>body</code>의 시작으로 해결, 어떤 상태든지, 그리고 단지 아무 응답도 없을 때 던집니다; <code>signal</code> 낙관이, <code>delivery.timeout</code> 후에 때 정지. <code>NonRetryableWebhookError</code> 및 <code>WebhookDestinationBlockedError</code>는 재try없이 배달을 실패; 다른 오류가 재발합니다. <code>forRoot()</code> 또는 <code>forRootAsync()</code>의 최상위에서 <code>transport</code> 클래스를 통과하면, Nest는 <code>imports</code> 모듈을 주입하거나 인스턴스를 즉시 생성합니다. 그것은 어떤 것과도 SSRF 가드를 대체합니다 : 연기 화면과 같은 하나의 시행하는 전자 proxy를 통해 전송하는 이유는 하나; <code>HttpWebhookTransport</code>을 감싸는 것은 경비를 유지합니다.</p>
<p><a href="#/http/webhooks#testing">테스트</a>의 경우, <code>InMemoryWebhookTransport</code>는 대신 전송, 네트워크 또는 주소 체크없이 (테스트 참조) :</p>
<ul>
<li><code>sent</code>: 모든 요청, 가장 오래된 첫 번째, 센트 웹훅. <code>clear()</code>는 그것을 비난.</li>
<li><code>respondWith(answer)</code>: 지금부터의 엔드포인트 답변이 어떻게 되나까지 200. 상태 (<code>503</code>), 응답 (<code>statusCode</code>, <code>headers</code>와 같은 <code>retry-after</code>, <code>body</code>), 또는 요청의 기능 및 응답을 시뮬레이션하는 시도 번호.</li>
<li><code>filter(query)</code> 및 <code>single(query)</code> : <code>type</code>, <code>url</code> (문자 또는 <code>RegExp</code>), <code>endpointId</code> 및 <code>messageId</code> 또는 <code>SentWebhook</code>의 기능과 일치하는 요청. <code>single()</code>는 정확히 하나의 일치하지 않는 한, 정확히 전송 된 것을 나열합니다.</li>
</ul>
<p><code>SentWebhook</code>은 요청, 라운드 내에서 시도 번호, <code>sentAt</code>, 요청의 URL, 유형, <code>messageId</code>, <code>endpointId</code>, <code>deliveryId</code>, 헤더 및 바디, 데이터 (체의 데이터, 파싱), 그리고 endpoint의 비밀에 대한 <code>v1</code> 서명을 확인하는, 호출됩니다.</p>
<h3 id="events">이벤트</h3>
<p><code>WebhooksEvents.events$</code>는 각 사건을 방출하고, 각각은 진단 수로 <code>nestjs:webhooks:&lt;type&gt;</code>에 간행됩니다.</p>
<table>
<thead>
<tr>
<th>타입</th>
<th>Payload 유형</th>
<th><code>type</code> 옆에 필드</th>
</tr>
</thead>
<tbody><tr>
<td><code>delivered</code></td>
<td><code>WebhooksDeliveredEvent</code></td>
<td><code>delivery</code>, <code>statusCode</code>, <code>attempt</code>, <code>durationMs</code></td>
</tr>
<tr>
<td><code>retry-scheduled</code></td>
<td><code>WebhooksRetryScheduledEvent</code></td>
<td><code>delivery</code>, <code>error</code>, <code>statusCode</code> (응답 없이 <code>null</code>), <code>attempt</code>, <code>delayMs</code></td>
</tr>
<tr>
<td><code>delivery-failed</code></td>
<td><code>WebhooksDeliveryFailedEvent</code></td>
<td><code>delivery</code>, <code>error</code>, <code>statusCode</code>, <code>attempt</code>, <code>reason</code></td>
</tr>
<tr>
<td><code>endpoint-disabled</code></td>
<td><code>WebhooksEndpointDisabledEvent</code></td>
<td><code>endpointId</code>, <code>tenant</code>, <code>reason</code> (<code>'failing'</code> 또는 <code>'gone'</code>)</td>
</tr>
<tr>
<td><code>destination-blocked</code></td>
<td><code>WebhooksDestinationBlockedEvent</code></td>
<td><code>endpointId</code>, <code>tenant</code>, <code>reason</code>, <code>address</code></td>
</tr>
<tr>
<td><code>verification-failed</code></td>
<td><code>WebhooksVerificationFailedEvent</code></td>
<td><code>receiver</code>, <code>reason</code></td>
</tr>
</tbody></table>
<p>실패한 납품의 <code>reason</code>는 <code>exhausted</code>, <code>rejected</code> (410 Gone, 막힌 목적지, <code>NonRetryableWebhookError</code> 또는 <code>retryIf</code>), <code>endpoint-disabled</code> 또는 <code>endpoint-deleted</code>입니다. 검증 실패의 <code>reason</code>는 <code>missing-header</code>, <code>malformed-header</code> (웹훅 ID보다 더 긴 255 문자), <code>invalid-signature</code>, <code>timestamp-out-of-tolerance</code> 또는 <code>invalid-payload</code>입니다. <code>WebhooksEvent</code>은 모든 페이로드 유형의 조합입니다.</p>
<h3 id="errors">오류</h3>
<p><code>NonRetryableWebhookError</code>을 제외한 모든 오류는 <code>WebhooksError</code>를 확장합니다. <code>status</code>를 사용하는 것은 파트너 API의 예외 필터를 의미하며 파트너 가입을 하자. <a href="#/http/webhooks#let-partners-subscribe">↗ Let partners subscribe</a></p>
<table>
<thead>
<tr>
<th>오류</th>
<th>상태</th>
<th>때의 훔쳐</th>
</tr>
</thead>
<tbody><tr>
<td><code>InvalidWebhookEndpointError</code></td>
<td>400</td>
<td>엔드포인트의 URL, 이벤트 유형 또는 비밀은 거부됩니다. <code>field</code> 이름은 어느 쪽이든.</td>
</tr>
<tr>
<td><code>WebhookEndpointNotFoundError</code></td>
<td>404</td>
<td>endpoint는 존재하지 않습니다. 또는 다른 tenant에 속합니다.</td>
</tr>
<tr>
<td><code>WebhookDeliveryNotFoundError</code></td>
<td>404</td>
<td>배송은 존재하지 않습니다, 또는 다른 임의의로 속</td>
</tr>
<tr>
<td><code>WebhookVerificationError</code></td>
<td><code>invalid-payload</code>의 401 또는 400</td>
<td><code>WebhookVerifier.verify()</code>은 요청을 거부합니다. <code>receiver</code> 및 <code>reason</code>가 있습니다.</td>
</tr>
<tr>
<td><code>WebhookDestinationBlockedError</code></td>
<td>아무도</td>
<td>endpoint의 URL은, 또는 해결, 차단 된 주소. 배달은 재try없이 실패.</td>
</tr>
<tr>
<td><code>WebhookResponseError</code></td>
<td>아무도</td>
<td>엔드포인트는 2xx 밖에 응답했습니다. <code>statusCode</code>, <code>retryAfterMs</code>가 <code>Retry-After</code> 헤더에서 있습니다.</td>
</tr>
<tr>
<td><code>WebhookDeliveryTimeoutError</code></td>
<td>아무도</td>
<td><code>delivery.timeout</code> 내의 응답이 없습니다.</td>
</tr>
<tr>
<td><code>NonRetryableWebhookError</code></td>
<td>아무도</td>
<td>맞춤 운송은 재발송없이 배달을 실패</td>
</tr>
<tr>
<td><code>WebhookSchemaError</code></td>
<td>아무도</td>
<td><code>migrate</code>이 꺼져 있거나 실패한 경우 <code>cause</code>가 시작될 때까지 <code>schema</code>가 패키지의 마이그레이션 뒤에 있습니다. <code>schema</code>, <code>version</code>, <code>requiredVersion</code>가 있습니다. <code>@nestjs/webhooks/postgres</code> 및 <code>@nestjs/webhooks/mysql</code>에서</td>
</tr>
</tbody></table>
<p><code>@VerifyWebhook()</code>은 401 (JPN이 아닌 서명 된 신체에 400)와 일반적인 메시지가없는 거부 된 요청을 답변하고 <code>verification-failed</code> 이벤트에 대한 이유가 있습니다. 몸이 제대로 유지되지 않은 요청은 JSON 또는 양식이 아닌 경우 415을 얻지 못하고, 500은 누락된 <code>rawBody: true</code>를 그렇지 않으면 로그합니다.</p>
`,
  en: `<p><code>@nestjs/webhooks</code> sends signed, retried webhooks to your partners after the transaction commits, and verifies the webhooks you receive on their raw body.</p>
<blockquote>
<p><strong>Hint</strong> For a payment provider's webhooks in a complete shop, follow <a href="#/tutorials/payments-webhooks">Accept payments with webhooks in Node.js</a>.</p>
</blockquote>
<p>An online store for cat food and supplies sells to cat shelters and resellers that buy in bulk, through its API. Northside Pet Supplies, a reseller, places an order and wants to know when it ships and when it's cancelled, without polling: a webhook to its warehouse system. The store receives webhooks too: the payment provider reports payments, and the carrier reports shipments. Both directions look simple, and both go wrong in the same ways:</p>
<ul>
<li><strong>Sending.</strong> A <code>fetch()</code> after the order commits is lost when the process dies in between, and sent for a transaction that then rolls back. A retry sends the same event twice without telling the partner so. Every partner writes its own verifier for a homemade signature. A partner that is down for an hour is hammered, a dead endpoint is never turned off, and nobody can answer "did you send it?". And the URL the partner typed is a server-side request forgery waiting to happen: <code>https://169.254.169.254/</code> answers with the cloud credentials.</li>
<li><strong>Receiving.</strong> The signature is checked on a body the framework parsed and serialized again (a stray space breaks it, and a tampered body can pass), compared with <code>===</code> instead of in constant time, with no timestamp window, and a redelivered event runs the handler twice: an order marked paid twice, or shipped twice.</li>
</ul>
<p><code>@nestjs/webhooks</code> makes both directions one thing to configure. Outgoing webhooks travel through the <a href="#/reliability/outbox">outbox</a>: <code>webhooks.dispatch()</code> adds the message in the same transaction as the order, and after the commit a worker fans it out to the partner's endpoints, signs each request the way <a href="https://www.standardwebhooks.com">Standard Webhooks</a> specifies, retries with backoff for about two days, keeps a log of every attempt, and replays on request. Incoming webhooks are one decorator, <code>@VerifyWebhook()</code>, which checks the signature on the raw body and skips redeliveries.</p>
<p>In this tutorial, you'll add webhooks to the store's order API, on PostgreSQL with Drizzle:</p>
<ul>
<li>Partners subscribe to <code>order.shipped</code> and <code>order.cancelled</code> through the API, and see their secret once.</li>
<li>The API sends the webhooks after the commit, signed, and retries them while a partner is down.</li>
<li>Partners read their delivery log, and ask for a replay.</li>
<li>The API receives the payment provider's payment webhooks (Standard Webhooks) and the carrier's shipment webhooks (Stripe's scheme), verified on the raw body and processed exactly once.</li>
<li>Secrets rotate without a gap, and a URL that points inside the store's network is refused.</li>
</ul>
<h2 id="installation">Installation</h2>
<p>To get started, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/webhooks</code></pre>
<p>The tutorial runs on PostgreSQL, through <a href="https://orm.drizzle.team">Drizzle ORM</a> and <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a> with the <code>pg</code> driver: the endpoints and the delivery log live in the database the orders live in, on a database server that outlives any instance of the application. Using TypeORM, or MySQL? Follow the tutorial, and see "With TypeORM" and "With MySQL" in <a href="#/http/webhooks#keep-webhooks-in-your-database">Keep webhooks in your database</a> for what changes.</p>
<p>Outgoing webhooks are outbox messages, and incoming ones are deduplicated with the outbox's inbox, so the application runs the outbox too (<code>@nestjs/outbox</code>, installed and set up in <a href="#/reliability/outbox">the outbox tutorial</a>).</p>
<p>The example application, the online store's order API, keeps its catalog, the partners that call it, and their orders in three tables of its own, which the later sections read and write. They're the example's data, not something webhooks need: the webhooks' and the outbox's tables belong to their stores, which create them, as <a href="#/http/webhooks#keep-webhooks-in-your-database">Keep webhooks in your database</a> shows.</p>
<p><code>products</code> is the catalog:</p>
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
</tbody></table>
<p><code>partners</code> holds the cat shelters and resellers that buy in bulk over the API, and receive its webhooks:</p>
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
<td>Primary key, such as <code>northside</code></td>
</tr>
<tr>
<td><code>name</code></td>
<td><code>text</code></td>
<td>The display name, such as <code>Northside Pet Supplies</code></td>
</tr>
<tr>
<td><code>api_key_hash</code></td>
<td><code>text</code></td>
<td>The SHA-256 of the partner's API key, in hex. Unique</td>
</tr>
</tbody></table>
<p><code>orders</code> holds the partners' orders, whose <code>status</code> goes from <code>placed</code> to <code>paid</code> and <code>shipped</code>, or to <code>cancelled</code>:</p>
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
<td><code>partner_id</code></td>
<td><code>text</code></td>
<td>References <code>partners.id</code></td>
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
<td><code>placed</code>, <code>paid</code>, <code>shipped</code> or <code>cancelled</code></td>
</tr>
<tr>
<td><code>payment_id</code></td>
<td><code>text</code></td>
<td>Nullable: set when the order is paid</td>
</tr>
<tr>
<td><code>tracking_number</code></td>
<td><code>text</code></td>
<td>Nullable: set when the order is shipped</td>
</tr>
</tbody></table>
<p>The other columns aren't nullable.</p>
<p>The catalog has two products, <code>salmon-kibble-2kg</code> at 2499 cents and <code>clumping-litter-10l</code> at 1599 cents, and the two partners have sample API keys (issue real ones from your partner onboarding):</p>
<table>
<thead>
<tr>
<th>Partner</th>
<th><code>id</code></th>
<th>API key</th>
</tr>
</thead>
<tbody><tr>
<td>Northside Pet Supplies, a reseller</td>
<td><code>northside</code></td>
<td><code>partner_northside_7c1d2e</code></td>
</tr>
<tr>
<td>Riverside Cat Shelter</td>
<td><code>riverside</code></td>
<td><code>partner_riverside_91ab44</code></td>
</tr>
</tbody></table>
<h2 id="keep-webhooks-in-your-database">Keep webhooks in your database</h2>
<p>There's nothing to create for webhooks, or for the outbox they travel through: no tables, entities or Prisma models. Register their two stores, and each creates its own schema, <code>nest_webhooks</code> and <code>nest_outbox</code>, and migrates it: at startup in development and in tests, and in production with <code>npx @nestjs/webhooks migrate</code> and <code>npx @nestjs/outbox migrate</code>, or with their <code>migrationSql()</code> in your own migrations.</p>
<p>The package keeps the endpoints, with their secrets, the messages it dispatched, their deliveries and the log of every attempt in a <strong>store</strong>, which it reads through two contracts, <code>WebhookEndpointStore</code> and <code>WebhookDeliveryStore</code>. Until you register one, the module keeps them in memory: fine for a first run, but a restart loses every pending delivery, and two instances don't share them.</p>
<blockquote>
<p><strong>Warning</strong> With <code>NODE_ENV=production</code> and no store registered, startup fails, unless you set <code>allowInMemoryStorage: true</code>.</p>
</blockquote>
<p>On PostgreSQL, register the package's store, <code>PostgresWebhookStore</code> from <code>@nestjs/webhooks/postgres</code>. The outbox needs one too, for the messages that carry dispatched webhooks out of your transaction and for the inbox that deduplicates incoming ones: <code>PostgresOutboxStore</code> from <code>@nestjs/outbox/postgres</code>, as in <a href="#/reliability/outbox#keep-messages-in-your-database">the outbox tutorial</a>. Both run their SQL through the database client your application already has, and keep their tables in schemas of their own. They're ordinary providers, registered once, in the root module, next to <code>WebhooksModule</code> and <code>OutboxModule</code>: all four are application-wide. <code>AppModule</code> creates each with a factory that injects the Drizzle database and its package's storage registry, which the store registers itself with:</p>
<pre data-lang='typescript title="app.module.ts"'><code>{
  // Outbox messages and the inbox, in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
},
{
  // Endpoints, deliveries and their log, in your database, in a schema of their own (nest_webhooks)
  provide: PostgresWebhookStore,
  inject: [getDrizzleToken(), WebhooksStorage],
  useFactory: (db: Database, webhooksStorage: WebhooksStorage) =&gt;
    new PostgresWebhookStore({ executor: fromDrizzle(db) }, webhooksStorage),
},</code></pre>
<p><code>fromDrizzle(db)</code> is the stores' <strong>executor</strong>: it runs their statements through your Drizzle database, whichever driver it uses, such as <code>pg</code> or PGlite. <code>fromPg(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> and <code>fromKysely(db)</code> do the same for a node-postgres pool, TypeORM, Prisma and Kysely. <code>@nestjs/webhooks/postgres</code> and <code>@nestjs/outbox/postgres</code> both export them, so <code>AppModule</code> imports <code>fromDrizzle</code> once, for both stores. At startup, each module logs the store it uses.</p>
<p><strong>The schema.</strong> The webhook store keeps its tables in a schema of its own, <code>nest_webhooks</code> (the <code>schema</code> option names another). On MySQL, which has no schemas, they're tables of the connection's database, with the schema's name as their prefix: <code>nest_webhooks_endpoints</code> and so on.</p>
<table>
<thead>
<tr>
<th>Table</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>nest_webhooks.endpoints</code></td>
<td>The partners' endpoints: URL, event types, tenant, and secrets</td>
</tr>
<tr>
<td><code>nest_webhooks.messages</code></td>
<td>What was dispatched, byte for byte</td>
</tr>
<tr>
<td><code>nest_webhooks.deliveries</code></td>
<td>One per message and endpoint, with its status, attempts and lease</td>
</tr>
<tr>
<td><code>nest_webhooks.delivery_attempts</code></td>
<td>The log: every attempt, with the status code, the response and how long it took</td>
</tr>
<tr>
<td><code>nest_webhooks.migrations</code></td>
<td>The versions of the store's schema applied</td>
</tr>
</tbody></table>
<p>The outbox's store keeps its messages, dead letters and inbox in <code>nest_outbox</code> (<code>nest_outbox_messages</code> and so on, on MySQL), as in <a href="#/reliability/outbox#keep-messages-in-your-database">the outbox tutorial</a>. They belong to the stores: your migrations don't create them, and your own tables can't collide with them. A few choices in there matter to the package:</p>
<ul>
<li>An endpoint's secrets are a JSON array, newest first: during a rotation, the old secret stays for the overlap, with an expiry. With <code>encryption</code> configured (see <a href="#/http/webhooks#register-the-modules">Register the modules</a>), what is stored is sealed.</li>
<li>A message's <code>body</code> is <code>text</code>, not <code>jsonb</code>. It is the exact JSON that was signed and sent, and <code>jsonb</code> would reformat it: a partner storing the request and its signature could no longer verify a replay.</li>
<li>A delivery is unique per message and endpoint. The fan-out that creates deliveries runs after the commit, inside the outbox, so it can run twice; the unique key makes the second run insert nothing.</li>
<li>No foreign key from a delivery to its endpoint: a deleted endpoint's log stays. Attempts go with their delivery.</li>
<li>Times are epoch milliseconds (<code>bigint</code>), from the package's clock, never the database's.</li>
</ul>
<p><strong>Migrations.</strong> The packages ship their schemas as versioned migrations, and the stores apply them themselves. With the <code>migrate</code> option, each applies the ones its schema hasn't had yet at startup, before the relay and the worker run, in one transaction that holds an advisory lock: of several instances that start together, one migrates, and the others find nothing left to do. <code>migrate</code> defaults to <code>true</code>, except with <code>NODE_ENV=production</code>. So in development and in tests, the stores create their schemas on the first start, and your migrations only create your own tables.</p>
<p>In production, apply the migrations before the new version of your application starts, as you apply your own, so that no instance changes a schema while it boots: in the middle of a rolling deploy, that would lock busy tables, and a least-privilege database user can't do it anyway. The packages' command lines do it from your deploy step, next to <code>npx drizzle-kit migrate</code>. They read the database from <code>DATABASE_URL</code>, or from <code>--url</code>, and need <code>pg</code> installed:</p>
<pre data-lang="bash"><code>$ npx @nestjs/webhooks status
Schema "nest_webhooks" is at version 0; this version of @nestjs/webhooks needs version 1.
$ npx @nestjs/webhooks migrate
Migrated schema "nest_webhooks" to version 1 (applied 1).
$ npx @nestjs/outbox migrate
Migrated schema "nest_outbox" to version 1 (applied 1).</code></pre>
<p><code>status</code> exits with 1 while the schema is behind, which makes it a check for CI. To apply the migrations with your own migration tool instead, take their SQL from <code>npx @nestjs/webhooks sql</code> and <code>npx @nestjs/outbox sql</code>, or from <code>PostgresWebhookStore.migrationSql()</code> and <code>PostgresOutboxStore.migrationSql()</code> in code: the statements of every migration, with the bookkeeping that records the version. Run each in one transaction, as TypeORM's and Drizzle's migrators do. With TypeORM, that's a migration of your own, next to the ones it generates for your entities:</p>
<pre data-lang='typescript title="typeorm/migrations/1790801311590-WebhookStores.ts"'><code>import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { PostgresWebhookStore } from '@nestjs/webhooks/postgres';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class WebhookStores1790801311590 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
    await queryRunner.query(PostgresOutboxStore.migrationSql());
    await queryRunner.query(PostgresWebhookStore.migrationSql());
  }

  async down(): Promise&lt;void&gt; {
    throw new Error('The webhook and outbox stores have no down migrations.');
  }
}</code></pre>
<p>With drizzle-kit, create a custom migration per store, and fill the file each creates with its SQL, a <code>--&gt; statement-breakpoint</code> line between the statements: Drizzle's migrator then runs them one at a time, which PGlite requires. In code, <code>migrationSql()</code> with <code>statementBreakpoints: true</code> returns the same.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=outbox
$ npx @nestjs/outbox sql --statement-breakpoints &gt; drizzle/20261103120000_outbox/migration.sql
$ npx drizzle-kit generate --custom --name=webhooks
$ npx @nestjs/webhooks sql --statement-breakpoints &gt; drizzle/20261103120100_webhooks/migration.sql</code></pre>
<p>On MySQL, the stores' <code>migrationStatements()</code> return the statements one per string, and a TypeORM migration runs them one per call:</p>
<pre data-lang='typescript title="typeorm/mysql-migrations/1790801311590-WebhookStores.ts"'><code>for (const statement of [...MySqlOutboxStore.migrationStatements(), ...MySqlWebhookStore.migrationStatements()]) {
  await queryRunner.query(statement);
}</code></pre>
<p>With <code>migrate</code> off, a store whose schema is behind fails the startup with a <code>WebhookSchemaError</code> (the outbox's store, with an <code>OutboxSchemaError</code>) that names these three ways, and fails every call the same way until the schema catches up, which it notices without a restart. During a rolling deploy, the previous version of your application keeps running on a schema that the new one migrated. There are no down migrations.</p>
<p><strong>Transactions.</strong> No method of the webhook store takes your transaction. <code>webhooks.dispatch(tx, ...)</code> adds the message to the outbox in your transaction, through the outbox's store, and <code>webhook.processInTransaction(tx, ...)</code> records an incoming webhook in the outbox's inbox the same way; the fan-out after the commit, the worker and everything else run on the stores' own connections. With Drizzle, <code>tx</code> is what <code>db.transaction()</code> hands its callback, as the next sections show. The outbox's store refuses the database itself, whose statements would commit on their own, with an <code>OutboxTransactionRequiredError</code> that says what to pass. With the other executors, pass a node-postgres client after <code>BEGIN</code> (not the pool), TypeORM's <code>EntityManager</code> from <code>dataSource.transaction()</code>, Prisma's interactive transaction client, or a Kysely transaction.</p>
<p><strong>Isolation.</strong> The stores rely on READ COMMITTED, PostgreSQL's default isolation level: their statements race each other, and under a stricter level they would fail with serialization errors. At startup, each checks the database's <code>default_transaction_isolation</code>, and fails if it's stricter. Your own transactions may run at any level. Under REPEATABLE READ or SERIALIZABLE, though, a copy of an incoming webhook that <code>processInTransaction()</code> handles in your transaction, racing the first one's commit, fails with PostgreSQL's serialization error instead of being skipped as a duplicate: the sender gets an error, and its retry finds the webhook recorded.</p>
<p><strong>With TypeORM.</strong> <code>TypeOrmModule</code> takes the place of <code>DrizzleModule</code> in <code>AppModule</code>, and both stores run on the <code>DataSource</code> it provides, through <code>fromTypeOrm()</code>:</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>{
  // Outbox messages and the inbox, in your database, in a schema of their own (nest_outbox)
  provide: PostgresOutboxStore,
  inject: [DataSource, OutboxStorage],
  useFactory: (dataSource: DataSource, outboxStorage: OutboxStorage) =&gt;
    new PostgresOutboxStore({ executor: fromTypeOrm(dataSource) }, outboxStorage),
},
{
  // Endpoints, deliveries and their log, in your database, in a schema of their own (nest_webhooks)
  provide: PostgresWebhookStore,
  inject: [DataSource, WebhooksStorage],
  useFactory: (dataSource: DataSource, webhooksStorage: WebhooksStorage) =&gt;
    new PostgresWebhookStore({ executor: fromTypeOrm(dataSource) }, webhooksStorage),
},</code></pre>
<p>Where the tutorial passes Drizzle's <code>tx</code> to <code>dispatch()</code> and <code>processInTransaction()</code>, pass the <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, and inject <code>Webhooks&lt;EntityManager&gt;</code>. The outbox's store refuses <code>dataSource.manager</code>, whose writes would commit on their own. This is the order service's <code>cancelOrder()</code>, from <a href="#/http/webhooks#send-ordershipped-and-ordercancelled-after-the-commit">Send order.shipped and order.cancelled after the commit</a>, with TypeORM:</p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>const order = await this.dataSource.transaction(async (manager) =&gt; {
  const row = await manager.findOne(OrderEntity, { where: { id, partnerId: partner.id }, lock: { mode: 'pessimistic_write' } });
  if (!row) {
    throw new NotFoundException(\`Order \${id} not found\`);
  }
  if (row.status === 'shipped' || row.status === 'cancelled') {
    throw new ConflictException(\`Order \${id} is \${row.status}\`);
  }
  await manager.update(OrderEntity, id, { status: 'cancelled' });

  // The transaction's EntityManager: the webhook is sent only if the cancellation commits.
  const data: OrderCancelled = { orderId: id, reason };
  await this.webhooks.dispatch(manager, { type: 'order.cancelled', tenant: row.partnerId, data });
  return { ...row, status: 'cancelled' as const };
});</code></pre>
<p>Your entities and their migrations stay as they are: <code>migration:generate</code> compares only your entities with the database, and leaves the stores' schemas alone.</p>
<p><strong>With MySQL.</strong> On MySQL 8.4 or 9.x, import the stores and the executor from <code>@nestjs/outbox/mysql</code> and <code>@nestjs/webhooks/mysql</code> instead. The providers are the same, with <code>MySqlOutboxStore</code> and <code>MySqlWebhookStore</code>, on a Drizzle database of <code>drizzle-orm/mysql2</code>:</p>
<pre data-lang='typescript title="mysql/app.module"'><code>import { MySqlOutboxStore } from '@nestjs/outbox/mysql';
import { fromDrizzle, MySqlWebhookStore } from '@nestjs/webhooks/mysql';
import { drizzle } from 'drizzle-orm/mysql2';
// ...
DrizzleModule.forRootAsync({
  // Drizzle on MySQL: a mysql2 pool on DATABASE_URL (mysql://), whose database holds the stores' tables too
  useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL! }),
}),
// ...
{
  // Outbox messages and the inbox, in your database, in tables of their own (nest_outbox_*)
  provide: MySqlOutboxStore,
  inject: [getDrizzleToken(), OutboxStorage],
  useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
    new MySqlOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
},
{
  // Endpoints, deliveries and their log, in your database, in tables of their own (nest_webhooks_*)
  provide: MySqlWebhookStore,
  inject: [getDrizzleToken(), WebhooksStorage],
  useFactory: (db: Database, webhooksStorage: WebhooksStorage) =&gt;
    new MySqlWebhookStore({ executor: fromDrizzle(db) }, webhooksStorage),
},</code></pre>
<p>With the other clients, the executor is <code>fromMysql2(pool)</code> for a <code>mysql2/promise</code> pool, <code>fromTypeOrm(dataSource)</code> for a <code>DataSource</code> of type <code>mysql</code>, <code>fromPrisma(prisma)</code> for Prisma through <code>@prisma/adapter-mariadb</code>, or <code>fromKysely(db)</code> for Kysely's <code>MysqlDialect</code>. What differs from PostgreSQL:</p>
<ul>
<li><strong>Tables, not a schema.</strong> MySQL has no schemas inside a database, so the stores keep their tables in the connection's database, the one in the URL's path, next to yours, and <code>schema</code> becomes their prefix: <code>nest_webhooks_endpoints</code>, <code>nest_webhooks_deliveries</code> and so on, and <code>nest_outbox_messages</code> for the outbox. It takes lowercase letters, digits and underscores, at most 40 characters.</li>
<li><strong>Your transactions.</strong> <code>dispatch()</code> and <code>processInTransaction()</code> work at REPEATABLE READ, MySQL's default, as at READ COMMITTED: there's nothing to configure, and the stores don't check the database's default. When MySQL breaks a deadlock in your transaction (error 1213), it rolls the whole transaction back, and the client's error reaches your code: run the transaction again. The stores run their own transactions again themselves. With <code>processInTransaction()</code>, that can happen when copies of one webhook arrive at once and the first one's transaction rolls back: the sender gets an error, and its retry goes through.</li>
<li><strong>Keys are bounded.</strong> Ids and tenants are indexed columns: at most 255 characters, 256 for a tenant, which the package's own ids and its limit on <code>tenant</code> stay within. An incoming webhook's id goes into the inbox's key, of at most 255 characters too, and the verifier refuses a longer id on every database, with a 401, before the handler runs.</li>
<li><strong>Migrations aren't one transaction.</strong> MySQL commits each DDL statement on its own, so <code>migrate</code> applies the statements one at a time, under a lock (<code>GET_LOCK()</code>), and a run that failed resumes at the statement it stopped at. Your own tool must send one statement per call too, as the TypeORM migration in <strong>Migrations</strong> above does. The command lines take a <code>mysql://</code> URL, and <code>sql --dialect mysql</code> prints MySQL's SQL: add <code>--statement-breakpoints</code> for a drizzle-kit custom migration, since its MySQL migrator sends one statement per breakpoint.</li>
<li><strong>The server.</strong> The stores check it at startup, and refuse MariaDB, a connection without a database, and a <code>sql_mode</code> that isn't strict (MySQL's default is). Keep <code>NO_BACKSLASH_ESCAPES</code> out of it too.</li>
</ul>
<p>For another database, write a store of your own: <a href="#/http/webhooks#the-store-contract">The store contract</a> says what it must do.</p>
<h2 id="register-the-modules">Register the modules</h2>
<p>Register <code>OutboxModule</code> and <code>WebhooksModule</code> in the root module, next to <code>DrizzleModule</code>, which registers the Drizzle database, with both stores in its <code>providers</code>. The feature modules are built in the next sections:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { OutboxModule, OutboxStorage } from '@nestjs/outbox';
import { PostgresOutboxStore } from '@nestjs/outbox/postgres';
import { WebhooksModule, WebhooksStorage } from '@nestjs/webhooks';
import { fromDrizzle, PostgresWebhookStore } from '@nestjs/webhooks/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { OrdersModule } from './orders/orders.module.js';
import { PartnerWebhooksModule } from './partner-webhooks/partner-webhooks.module.js';

@Module({
  imports: [
    // A pg pool on DATABASE_URL, closed in onApplicationShutdown(), after the relay and the
    // worker drained. The services inject it with @InjectDrizzle(), the stores' factories too.
    DrizzleModule.forRootAsync({
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    // Outgoing webhooks travel through the outbox: dispatched in the order's transaction,
    // handed to the webhooks worker after the commit.
    OutboxModule.forRootAsync({
      useFactory: () =&gt; ({
        relay: { enabled: process.env.OUTBOX_RELAY !== 'off', pollInterval: '1s' },
      }),
    }),
    WebhooksModule.forRootAsync({
      useFactory: () =&gt; ({
        // The types partners may subscribe to; dispatch() refuses any other.
        eventTypes: ['order.shipped', 'order.cancelled'],
        // Ten attempts: 5s, 20s, 80s, ... capped at a day, about two days in all.
        retry: { attempts: 10, backoff: { delay: '5s', factor: 4, maxDelay: '1d' } },
        // An endpoint that fails every attempt for five days is switched off.
        disableEndpointAfter: '5d',
        delivery: {
          timeout: '15s',
          // Development only: deliver over http:// and to this machine. Without it, only
          // public https:// endpoints are accepted.
          allowHttp: process.env.WEBHOOKS_ALLOW_LOCAL === '1',
          allowPrivateNetworks: process.env.WEBHOOKS_ALLOW_LOCAL === '1',
        },
        worker: { enabled: process.env.WEBHOOKS_WORKER !== 'off', pollInterval: '1s' },
        // Endpoint secrets at rest: the first key encrypts, every key decrypts.
        encryption: process.env.WEBHOOKS_ENCRYPTION_KEYS
          ? { keys: process.env.WEBHOOKS_ENCRYPTION_KEYS.split(',').map((key) =&gt; key.trim()) }
          : undefined,
      }),
    }),
    OrdersModule,
    PartnerWebhooksModule,
  ],
  providers: [
    {
      // Outbox messages and the inbox, in your database, in a schema of their own (nest_outbox)
      provide: PostgresOutboxStore,
      inject: [getDrizzleToken(), OutboxStorage],
      useFactory: (db: Database, outboxStorage: OutboxStorage) =&gt;
        new PostgresOutboxStore({ executor: fromDrizzle(db) }, outboxStorage),
    },
    {
      // Endpoints, deliveries and their log, in your database, in a schema of their own (nest_webhooks)
      provide: PostgresWebhookStore,
      inject: [getDrizzleToken(), WebhooksStorage],
      useFactory: (db: Database, webhooksStorage: WebhooksStorage) =&gt;
        new PostgresWebhookStore({ executor: fromDrizzle(db) }, webhooksStorage),
    },
  ],
})
export class AppModule {}</code></pre>
<p><code>WebhooksModule</code> needs the outbox: <code>dispatch()</code> is an <code>Outbox.add()</code>, and the fan-out that turns a committed message into deliveries is an outbox handler. Without <code>OutboxModule</code>, startup fails and says so. The outbox's <code>relay</code> hands committed messages to the fan-out, polling every second, and <code>OUTBOX_RELAY=off</code> turns it off. The rest of the options, resolved when the application starts:</p>
<ul>
<li><code>eventTypes</code>: the message types this application sends. <code>dispatch()</code> refuses any other, and so does an endpoint that tries to subscribe to one, with the known types in the message.</li>
<li><code>retry</code>: the vocabulary shared with the outbox, the HTTP client and resilience. Ten attempts, and a backoff that starts at 5 seconds, grows fourfold and is capped at a day, with jitter: what the Standard Webhooks spec recommends, "a retry schedule spanning multiple days".</li>
<li><code>disableEndpointAfter</code>: an endpoint that has failed every attempt for five days without a single success is switched off, and its owner is told (see <a href="#/http/webhooks#retries-the-delivery-log-and-replay">Retries, the delivery log and replay</a>).</li>
<li><code>delivery</code>: one attempt has 15 seconds for DNS, the connection, TLS, the request and the response. <code>allowHttp</code> and <code>allowPrivateNetworks</code> are off by default: only public <code>https://</code> endpoints are accepted. <code>WEBHOOKS_ALLOW_LOCAL=1</code> turns them on in development, where the partner's receiver runs on this machine. Cloud metadata addresses stay blocked even then.</li>
<li><code>worker</code>: the background deliverer, one per process. <code>WEBHOOKS_WORKER=off</code> turns it off in instances that only serve the API.</li>
<li><code>encryption</code>: endpoint secrets sealed at rest, with the family's shape: the first key encrypts, every key decrypts. Optional, from <code>WEBHOOKS_ENCRYPTION_KEYS</code>.</li>
</ul>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing variable stops the application at startup rather than at the first request, and read the values from <code>ConfigService</code> (<code>inject: [ConfigService]</code> in the factories).</p>
</blockquote>
<p>Durations are milliseconds or strings such as <code>'15s'</code> and <code>'5d'</code>. Both modules are global: <code>Webhooks</code>, <code>WebhookEndpoints</code>, <code>WebhookDeliveries</code>, <code>WebhooksEvents</code> and <code>WebhooksStorage</code> can be injected anywhere. <code>main.ts</code> binds the validation pipe for the partner API's DTOs (see the next section), and enables the shutdown hooks, so a deploy lets the relay and the worker finish their in-flight work:</p>
<pre data-lang='typescript title="main.ts"'><code>import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // The partner API's DTOs; whitelist: properties without a decorator are dropped.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  // On SIGTERM the outbox relay and the webhook worker finish what they started.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>At startup, both modules log the store they use, and on the first start, the stores log the schemas they created:</p>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] WebhooksStorage: PostgresWebhookStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] PostgresWebhookStore: migrated schema "nest_webhooks" to version 1.</code></pre>
<h2 id="let-partners-subscribe">Let partners subscribe</h2>
<p>Shelters and resellers call the partner API with an API key: the example's two partners, Northside Pet Supplies (a reseller) and Riverside Cat Shelter, have the sample keys in <a href="#/http/webhooks#installation">Installation</a>. <code>PartnerGuard</code> looks the key's hash up and sets the partner on the request, and <code>@CurrentPartner()</code> reads it:</p>
<pre data-lang='typescript title="partners/partner.guard"'><code>import {
  createParamDecorator,
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import { createHash } from 'node:crypto';
import type { Database } from '../database/drizzle.js';
import { partners } from '../database/schema.js';

export interface Partner {
  id: string;
  name: string;
}

/** Authenticates a partner by its API key: \`Authorization: Bearer &lt;key&gt;\`. */
@Injectable()
export class PartnerGuard implements CanActivate {
  constructor(@InjectDrizzle() private readonly db: Database) {}

  async canActivate(context: ExecutionContext): Promise&lt;boolean&gt; {
    const request = context.switchToHttp().getRequest&lt;{ headers: Record&lt;string, string&gt;; partner?: Partner }&gt;();
    const key = /^Bearer (\\S+)$/.exec(request.headers.authorization ?? '')?.[1];
    if (!key) {
      throw new UnauthorizedException();
    }
    const hash = createHash('sha256').update(key).digest('hex');
    const [partner] = await this.db
      .select({ id: partners.id, name: partners.name })
      .from(partners)
      .where(eq(partners.apiKeyHash, hash));
    if (!partner) {
      throw new UnauthorizedException();
    }
    request.partner = partner;
    return true;
  }
}

/** The partner \`PartnerGuard\` authenticated. */
export const CurrentPartner = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =&gt; context.switchToHttp().getRequest&lt;{ partner: Partner }&gt;().partner,
);</code></pre>
<p>A subscription is a URL, the event types to receive, and a description; an update sends only what changes. The DTOs check the shape, and leave the URL and the types to the package, which knows what it accepts. Request bodies are validated with whatever the application already uses: every DTO on this page comes twice, as a class with <code>class-validator</code> decorators and as a Zod schema, so pick the style you have and skip the other listing:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.dto"'><code>import { IsArray, IsBoolean, IsOptional, IsString } from 'class-validator';

/** Body of \`POST /partner/webhook-endpoints\`. The package checks the URL and the types themselves. */
export class CreateEndpointDto {
  @IsString()
  url: string;

  /** \`order.shipped\`, \`order.cancelled\`, or \`*\` for both. */
  @IsArray()
  @IsString({ each: true })
  eventTypes: string[];

  @IsOptional()
  @IsString()
  description?: string;
}

/** Body of \`PATCH /partner/webhook-endpoints/:id\`: only what is sent changes. */
export class UpdateEndpointDto {
  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  eventTypes?: string[];

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}</code></pre>
<p>The same rules as Zod schemas, whose inferred types replace the classes. Nest 12.1 validates any <a href="https://standardschema.dev/">Standard Schema</a> object, from Zod, Valibot or ArkType, through <code>StandardSchemaValidationPipe</code>:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.schemas"'><code>import { z } from 'zod';

/** Body of \`POST /partner/webhook-endpoints\`. The package checks the URL and the types themselves. */
export const createEndpointSchema = z.object({
  url: z.string(),
  /** \`order.shipped\`, \`order.cancelled\`, or \`*\` for both. */
  eventTypes: z.array(z.string()),
  description: z.string().optional(),
});
export type CreateEndpointDto = z.infer&lt;typeof createEndpointSchema&gt;;

/** Body of \`PATCH /partner/webhook-endpoints/:id\`: only what is sent changes. */
export const updateEndpointSchema = z.object({
  url: z.string().optional(),
  eventTypes: z.array(z.string()).optional(),
  description: z.string().nullable().optional(),
  enabled: z.boolean().optional(),
});
export type UpdateEndpointDto = z.infer&lt;typeof updateEndpointSchema&gt;;</code></pre>
<p>The subscription API is a controller over <code>WebhookEndpoints</code>. Every call passes the partner's id as the <strong>tenant</strong>: an endpoint is created for that tenant, listed for that tenant, and another partner's endpoint id behaves as if it didn't exist:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.controller"'><code>import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { WebhookEndpoints } from '@nestjs/webhooks';
import { CurrentPartner, PartnerGuard, type Partner } from '../partners/partner.guard.js';
import { CreateEndpointDto, UpdateEndpointDto } from './webhook-endpoints.dto.js';

/** A partner's subscriptions. Every call is scoped to the partner: another partner's endpoint is a 404. */
@Controller('partner/webhook-endpoints')
@UseGuards(PartnerGuard)
export class WebhookEndpointsController {
  constructor(private readonly webhookEndpoints: WebhookEndpoints) {}

  /** Returns the endpoint and its secret. The secret is shown this once. */
  @Post()
  create(@CurrentPartner() partner: Partner, @Body() dto: CreateEndpointDto) {
    return this.webhookEndpoints.create({
      url: dto.url,
      eventTypes: dto.eventTypes,
      description: dto.description ?? null,
      tenant: partner.id,
    });
  }

  @Get()
  list(@CurrentPartner() partner: Partner) {
    return this.webhookEndpoints.list({ tenant: partner.id });
  }

  @Get(':id')
  async get(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    const endpoint = await this.webhookEndpoints.get(id, { tenant: partner.id });
    if (!endpoint) {
      throw new NotFoundException(\`Webhook endpoint \${id} not found\`);
    }
    return endpoint;
  }

  @Patch(':id')
  update(@CurrentPartner() partner: Partner, @Param('id') id: string, @Body() dto: UpdateEndpointDto) {
    return this.webhookEndpoints.update(id, dto, { tenant: partner.id });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    await this.webhookEndpoints.delete(id, { tenant: partner.id });
  }

  /** A new secret. The old one keeps signing for 24 hours, so the partner can switch without a gap. */
  @Post(':id/rotate-secret')
  @HttpCode(HttpStatus.OK)
  async rotateSecret(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    return { secret: await this.webhookEndpoints.rotateSecret(id, { tenant: partner.id }) };
  }
}</code></pre>
<p>With the Zod schemas, the body parameters declare their schema instead of a class:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-endpoints.controller"'><code>import { createEndpointSchema, updateEndpointSchema, type CreateEndpointDto, type UpdateEndpointDto } from './webhook-endpoints.schemas.js';
// ...
@Post()
create(@CurrentPartner() partner: Partner, @Body({ schema: createEndpointSchema }) dto: CreateEndpointDto) {
  // ...
}

@Patch(':id')
update(@CurrentPartner() partner: Partner, @Param('id') id: string, @Body({ schema: updateEndpointSchema }) dto: UpdateEndpointDto) {
  // ...
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The DTOs are enforced only by a validation pipe: bind <code>ValidationPipe</code> globally, with <code>useGlobalPipes()</code> in <code>main.ts</code> as <a href="#/http/webhooks#register-the-modules">Register the modules</a> does (<code>whitelist</code> drops properties without a decorator), or as an <code>APP_PIPE</code> provider. With the Zod schemas, bind <code>StandardSchemaValidationPipe</code> the same way instead: an application uses one or the other. The <a href="#/application/validation">validation</a> page has the options of each.</p>
</blockquote>
<p><code>create()</code> returns the endpoint with its <code>secret</code>, a Standard Webhooks <code>whsec_…</code> of 32 random bytes, generated here. This API shows it this once: <code>list()</code> and <code>get()</code> never include it, and a partner that lost it rotates. The package keeps the secret, sealed when <code>encryption</code> is set, because it signs with it, and <code>getSecret()</code> reads the current one back, for a "reveal" button behind a fresh sign-in if your API offers one. Endpoints moved from Svix or another Standard Webhooks sender keep their secrets: a migration script passes the partner's existing <code>whsec_…</code> as the <code>secret</code> of <code>create()</code>, so the partner's verifier keeps working, and <code>rotateSecret()</code> takes a given <code>secret</code> the same way. The package checks what the partner submits and throws an <code>InvalidWebhookEndpointError</code> with a 400 status: a URL that isn't <code>https://</code> (or <code>http://</code> with <code>allowHttp</code>), that carries credentials, or whose host is a blocked address, such as <code>https://169.254.169.254/latest/meta-data/</code> or <code>https://localhost/</code>; an event type that isn't in <code>eventTypes</code>. A partner's mistakes come back as 400s, and another partner's ids as 404s, through one filter:</p>
<pre data-lang='typescript title="partner-webhooks/webhooks-error.filter"'><code>import { Catch, HttpException, type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { WebhooksError } from '@nestjs/webhooks';

/**
 * The package's errors carry an HTTP status (400 for an endpoint it refuses, 404 for another
 * partner's endpoint or delivery); this answers with it and the error's message.
 */
@Catch(WebhooksError)
export class WebhooksErrorFilter extends BaseExceptionFilter {
  override catch(error: WebhooksError, host: ArgumentsHost) {
    const status = (error as { status?: number }).status;
    super.catch(status ? new HttpException(error.message, status, { cause: error }) : error, host);
  }
}</code></pre>
<pre data-lang='typescript title="partner-webhooks/partner-webhooks.module"'><code>import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { WebhookDeliveriesController } from './webhook-deliveries.controller.js';
import { WebhookEndpointsController } from './webhook-endpoints.controller.js';
import { WebhooksErrorFilter } from './webhooks-error.filter.js';

@Module({
  controllers: [WebhookEndpointsController, WebhookDeliveriesController],
  // Turns the package's errors (a refused URL, another partner's endpoint) into 4xx responses.
  providers: [{ provide: APP_FILTER, useClass: WebhooksErrorFilter }],
})
export class PartnerWebhooksModule {}</code></pre>
<p>The delivery log's controller, added to this module <a href="#/http/webhooks#retries-the-delivery-log-and-replay">later</a>, gives the partner the other half: what was sent to their endpoints.</p>
<h2 id="send-ordershipped-and-ordercancelled-after-the-commit">Send order.shipped and order.cancelled after the commit</h2>
<p><code>Webhooks.dispatch()</code> takes your transaction handle first, like <code>Outbox.add()</code>: with Drizzle, the <code>tx</code> that <code>db.transaction()</code> passes its callback, whose type the service gives <code>Webhooks&lt;Transaction&gt;</code>. Cancelling an order updates it and dispatches <code>order.cancelled</code> on the same <code>tx</code>; shipping it (which the carrier triggers, in <a href="#/http/webhooks#receive-the-carriers-stripe-like-webhooks">Receive the carrier's Stripe-like webhooks</a>) updates it and dispatches <code>order.shipped</code>. <code>tenant</code> is the partner that placed the order, so only that partner's endpoints receive it:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly webhooks: Webhooks&lt;Transaction&gt;,
  ) {}

  // ...

  /** Cancels an order that hasn't shipped, and tells the partner in the same transaction. */
  async cancelOrder(partner: Partner, id: string, reason: string): Promise&lt;Order&gt; {
    const order = await this.db.transaction(async (tx) =&gt; {
      const [row] = await tx
        .select()
        .from(orders)
        .where(and(eq(orders.id, id), eq(orders.partnerId, partner.id)))
        .for('update');
      if (!row) {
        throw new NotFoundException(\`Order \${id} not found\`);
      }
      if (row.status === 'shipped' || row.status === 'cancelled') {
        throw new ConflictException(\`Order \${id} is \${row.status}\`);
      }
      await tx.update(orders).set({ status: 'cancelled' }).where(eq(orders.id, id));

      // Drizzle's tx: the webhook is sent only if the cancellation commits, and only to the
      // partner's own endpoints (the tenant).
      const data: OrderCancelled = { orderId: id, reason };
      await this.webhooks.dispatch(tx, { type: 'order.cancelled', tenant: row.partnerId, data });
      return { ...row, status: 'cancelled' as const };
    });

    this.webhooks.notify(); // deliver now instead of at the next poll
    return order;
  }

  // ...

  /** The carrier picked the order up: marks it shipped and tells the partner, in one transaction (the carrier's webhook). */
  async markShipped(tx: Transaction, orderId: string, trackingNumber: string): Promise&lt;Order&gt; {
    const [row] = await tx.select().from(orders).where(eq(orders.id, orderId)).for('update');
    if (!row) {
      throw new NotFoundException(\`Order \${orderId} not found\`);
    }
    if (row.status !== 'paid') {
      throw new ConflictException(\`Order \${orderId} is \${row.status}, not paid\`);
    }
    await tx.update(orders).set({ status: 'shipped', trackingNumber }).where(eq(orders.id, orderId));

    const data: OrderShipped = { orderId, trackingNumber };
    await this.webhooks.dispatch(tx, { type: 'order.shipped', tenant: row.partnerId, data });
    return { ...row, status: 'shipped', trackingNumber };
  }
}</code></pre>
<p>Nothing leaves the process inside the transaction. If it rolls back, the message never existed. If it commits, the outbox relay picks the message up (<code>notify()</code> asks it to do so now instead of at its next poll) and hands it to the package's fan-out, which creates one delivery per enabled endpoint of the tenant that subscribed to the type. The worker then signs and sends each. This is what Northside's server receives, on every attempt of the delivery, with the same <code>webhook-id</code> and the exact body that was serialized at <code>dispatch()</code>:</p>
<pre data-lang="http"><code>POST /store/webhooks HTTP/1.1
content-type: application/json
user-agent: NestJS-Webhooks/1.0
webhook-id: msg_01a0f33b898e7341950339801ec3319a
webhook-timestamp: 1790787160
webhook-signature: v1,&lt;base64 HMAC-SHA256 of "msg_01a0f33b898e7341950339801ec3319a.1790787160.{the body}"&gt;

{"type":"order.shipped","timestamp":"2026-09-30T16:52:40.462Z","data":{"orderId":"1067d04c-0617-44ac-9a29-67297867329e","trackingNumber":"TRK-4471-0001"}}</code></pre>
<p>The signature is keyed with the endpoint's secret, so the partner can verify it with any Standard Webhooks library. Or with this package: Northside's receiver is a Nest application of its own, with its own root module, that only receives, with <code>outgoing: false</code>, and <code>@VerifyWebhook('store')</code> on its route. <code>STORE_WEBHOOK_SECRET</code> takes a comma-separated list, because the store's <a href="#/http/webhooks#rotate-secrets">rotation</a> signs with two secrets for a day:</p>
<pre data-lang='typescript title="partner-service/app.module"'><code>import { Module } from '@nestjs/common';
import { OutboxModule } from '@nestjs/outbox';
import { WebhooksModule } from '@nestjs/webhooks';
import { StoreWebhooksController } from './store-webhooks.controller.js';

/**
 * Northside's side: a service that only receives. \`outgoing: false\` leaves out the
 * endpoints, deliveries and worker. The outbox's inbox deduplicates redeliveries by
 * webhook-id; in memory here, on the partner's own database in production (the outbox's
 * store, as in the outbox tutorial's analytics service).
 */
@Module({
  imports: [
    OutboxModule.forRoot({ relay: { enabled: false } }),
    WebhooksModule.forRootAsync({
      outgoing: false,
      useFactory: () =&gt; {
        const secrets = process.env.STORE_WEBHOOK_SECRET;
        if (!secrets) {
          throw new Error('Set STORE_WEBHOOK_SECRET to the secret the store gave this endpoint');
        }
        return {
          receivers: {
            // Every listed secret is tried: keep the old one next to the new one while the store rotates.
            store: { scheme: 'standard', secret: secrets.split(',') },
          },
        };
      },
    }),
  ],
  controllers: [StoreWebhooksController],
})
export class AppModule {}</code></pre>
<pre data-lang='typescript title="partner-service/store-webhooks.controller"'><code>import { Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';

/** What the store sends: the Standard Webhooks payload, \`type\`, \`timestamp\` and \`data\`. */
export type StoreEvent =
  | { type: 'order.shipped'; timestamp: string; data: { orderId: string; trackingNumber: string } }
  | { type: 'order.cancelled'; timestamp: string; data: { orderId: string; reason: string } };

@Controller('store')
export class StoreWebhooksController {
  private readonly logger = new Logger(StoreWebhooksController.name);

  @Post('webhooks')
  @HttpCode(HttpStatus.NO_CONTENT)
  @VerifyWebhook('store')
  receive(@IncomingWebhook() webhook: IncomingWebhook&lt;StoreEvent&gt;) {
    const event = webhook.payload;
    if (event.type === 'order.shipped') {
      this.logger.log(\`Order \${event.data.orderId} shipped, tracking \${event.data.trackingNumber} (\${webhook.id})\`);
    } else {
      this.logger.log(\`Order \${event.data.orderId} cancelled: \${event.data.reason} (\${webhook.id})\`);
    }
  }
}</code></pre>
<pre data-lang='typescript title="partner-service/main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // rawBody: the signature is checked on the bytes the store signed, not on a re-serialized body.
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 4100);
}
await bootstrap();</code></pre>
<p>The partner's <code>OutboxModule</code> provides the inbox that <code>@VerifyWebhook()</code> deduplicates with. It runs in memory here; a real partner registers the outbox's store on its own database, <code>PostgresOutboxStore</code> on PostgreSQL, as the analytics service does in <a href="#/reliability/outbox#publish-to-the-analytics-microservice">the outbox tutorial</a>.</p>
<h2 id="retries-the-delivery-log-and-replay">Retries, the delivery log and replay</h2>
<p>A 2xx from the partner is a success. Anything else is a failed attempt: a 5xx, a 4xx, a 3xx (redirects are never followed), a timeout, a refused connection. The worker retries after the backoff, honors a <code>Retry-After</code> header in seconds or as an HTTP date (up to the backoff's cap, a day; any other value is ignored), and on a 429, 502, 503 or 504 pauses that endpoint until then, five seconds without a header: its other deliveries wait without an attempt, so a partner asking for a breather gets one probe, not one per batch, while the other partners' deliveries go on. Three answers end a delivery early: a 410 Gone, which also disables the endpoint (<code>gone</code>); a destination the transport refuses (the subscription checks, run again at every send, because DNS changes); and <code>retry.retryIf</code> saying no. After the last attempt, the delivery is <code>failed</code> with the reason <code>exhausted</code>.</p>
<p>An endpoint that fails every attempt for <code>disableEndpointAfter</code> is disabled with the reason <code>failing</code>, and <code>WebhooksEvents</code> emits <code>endpoint-disabled</code>: tell the partner. A success at any point resets the clock. A disabled endpoint, whether by the worker or by the partner (<code>enabled: false</code> in the subscription <code>update()</code>), gets no delivery for anything dispatched while it stays disabled: the fan-out skips it, and nothing creates those deliveries later. A replay doesn't either, because it re-sends deliveries that exist. What does exist are the deliveries that were pending when the endpoint was disabled: they fail with the reason <code>endpoint-disabled</code> when their turn comes, and after re-enabling, the partner can ask for those again, as the failed deliveries they are. Re-enabling forgets the failures, and the endpoint receives what is dispatched from then on.</p>
<p>Every attempt is logged: the status code, the duration, the first 4 KB of the response body, the error. The partner reads its own log, and asks for a delivery to be sent again, one or every failed one since an outage began. The bulk retry takes an endpoint and the start of the outage, both optional:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.dto"'><code>import { IsISO8601, IsOptional, IsString } from 'class-validator';

/** Body of \`POST /partner/webhook-deliveries/retry\`: every failed delivery since an outage began. */
export class RetryDeliveriesDto {
  /** One endpoint's, or every endpoint's. */
  @IsOptional()
  @IsString()
  endpointId?: string;

  /** Deliveries created at or after this time (ISO 8601): the start of the outage. */
  @IsOptional()
  @IsISO8601()
  since?: string;
}</code></pre>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.schemas"'><code>import { z } from 'zod';

/** Body of \`POST /partner/webhook-deliveries/retry\`: every failed delivery since an outage began. */
export const retryDeliveriesSchema = z.object({
  /** One endpoint's, or every endpoint's. */
  endpointId: z.string().optional(),
  /** Deliveries created at or after this time (ISO 8601): the start of the outage. */
  since: z.iso.datetime().optional(),
});
export type RetryDeliveriesDto = z.infer&lt;typeof retryDeliveriesSchema&gt;;</code></pre>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.controller"'><code>import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { WebhookDeliveries, type WebhookDeliveryStatus } from '@nestjs/webhooks';
import { CurrentPartner, PartnerGuard, type Partner } from '../partners/partner.guard.js';
import { RetryDeliveriesDto } from './webhook-deliveries.dto.js';

/** A partner's delivery log: what was sent, how each attempt went, and a way to ask for it again. */
@Controller('partner/webhook-deliveries')
@UseGuards(PartnerGuard)
export class WebhookDeliveriesController {
  constructor(private readonly webhookDeliveries: WebhookDeliveries) {}

  /** Newest first. */
  @Get()
  list(
    @CurrentPartner() partner: Partner,
    @Query('endpointId') endpointId?: string,
    @Query('status') status?: WebhookDeliveryStatus,
    @Query('type') type?: string,
  ) {
    return this.webhookDeliveries.list({ tenant: partner.id, endpointId, status, type });
  }

  /** The delivery, the message that was sent, and every attempt: status code, duration, the start of the response. */
  @Get(':id')
  async get(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    const delivery = await this.webhookDeliveries.get(id, { tenant: partner.id });
    if (!delivery) {
      throw new NotFoundException(\`Webhook delivery \${id} not found\`);
    }
    return delivery;
  }

  /** Sends one delivery again, now, with the same webhook-id: a replay of a lost webhook, or a retry of a failed one. */
  @Post(':id/retry')
  @HttpCode(HttpStatus.OK)
  async retry(@CurrentPartner() partner: Partner, @Param('id') id: string) {
    return { retried: await this.webhookDeliveries.retry(id, { tenant: partner.id }) };
  }

  /** Retries every failed delivery, of one endpoint or all, since an outage began. */
  @Post('retry')
  @HttpCode(HttpStatus.OK)
  async retryFailed(@CurrentPartner() partner: Partner, @Body() dto: RetryDeliveriesDto) {
    const since = dto.since === undefined ? undefined : new Date(dto.since);
    const retried = await this.webhookDeliveries.retry(
      { endpointId: dto.endpointId, status: 'failed', since },
      { tenant: partner.id },
    );
    return { retried };
  }
}</code></pre>
<p>With the Zod schema:</p>
<pre data-lang='typescript title="partner-webhooks/webhook-deliveries.controller"'><code>import { retryDeliveriesSchema, type RetryDeliveriesDto } from './webhook-deliveries.schemas.js';
// ...
@Post('retry')
@HttpCode(HttpStatus.OK)
async retryFailed(@CurrentPartner() partner: Partner, @Body({ schema: retryDeliveriesSchema }) dto: RetryDeliveriesDto) {
  // ...
}</code></pre>
<p>A retry starts a new round: <code>attempts</code> back to 0, sent now, with the same <code>webhook-id</code> and the same body. The log of the earlier rounds stays. Because the id is the same, a partner whose inbox kept it answers 2xx without running its handler, so a replay is safe for a delivered webhook too: Northside can ask for the last hour again after losing its own database, and get only what it hasn't processed.</p>
<p>Operators get the same through <code>WebhookDeliveries</code> without a tenant: <code>stats()</code> (pending, due, leased and failed counts, and <code>lagMs</code>, how long the most overdue delivery has waited, the number to alert on), <code>retry()</code> across tenants, and <code>prune('30d')</code>, which nothing calls for you. <code>WebhooksEvents.events$</code> emits <code>delivered</code>, <code>retry-scheduled</code>, <code>delivery-failed</code>, <code>endpoint-disabled</code> and <code>destination-blocked</code>, each also on a <code>node:diagnostics_channel</code> channel named <code>nestjs:webhooks:&lt;event&gt;</code>.</p>
<h2 id="receive-the-payment-providers-webhooks">Receive the payment provider's webhooks</h2>
<p>The payment provider tells the store that a payment went through with a Standard Webhooks request. Verifying it needs the body exactly as the provider signed it, so the application is created with <code>rawBody: true</code>. That works on Express and on Fastify:</p>
<pre data-lang='typescript title="main.ts"'><code>import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // rawBody: incoming webhooks are verified on the bytes that were signed, not on a re-serialized body.
  const app = await NestFactory.create(AppModule, { rawBody: true });
  // The partner API's DTOs; whitelist: properties without a decorator are dropped.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  // On SIGTERM the outbox relay and the webhook worker finish what they started.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<p>The sender goes into the module's <code>receivers</code>, by the name the route will use. The payment provider's secret is the one it shows in its dashboard:</p>
<pre data-lang='typescript title="app.module.ts"'><code>// The senders whose webhooks this API accepts, by the name @VerifyWebhook() uses.
receivers: {
  // The payment provider follows Standard Webhooks: webhook-id, webhook-timestamp, webhook-signature.
  payments: { scheme: 'standard', secret: process.env.PAYMENTS_WEBHOOK_SECRET! },
  // The carrier copied Stripe's scheme under its own header: Carrier-Signature: t=...,v1=...
  carrier: { scheme: 'stripe', header: 'Carrier-Signature', secret: process.env.CARRIER_WEBHOOK_SECRET! },
},</code></pre>
<p><code>@VerifyWebhook('payments')</code> on the route verifies the request before the handler runs, and <code>@IncomingWebhook()</code> gives what was verified: the sender's <code>id</code> for the webhook, the signed <code>timestamp</code>, the <code>payload</code> parsed from the signed bytes, and <code>processInTransaction()</code>:</p>
<pre data-lang='typescript title="provider-webhooks/payment-provider-webhooks.controller"'><code>import { Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { IncomingWebhook, VerifyWebhook } from '@nestjs/webhooks';
import type { Database } from '../database/drizzle.js';
import { OrdersService } from '../orders/orders.service.js';

/** The payment provider's payload: the Standard Webhooks shape, \`type\`, \`timestamp\` and \`data\`. */
export interface PaymentProviderEvent {
  type: 'payment.succeeded' | 'payment.failed';
  timestamp: string;
  data: { paymentId: string; orderId: string; amount: number };
}

@Controller('webhooks/payments')
export class PaymentProviderWebhooksController {
  private readonly logger = new Logger(PaymentProviderWebhooksController.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly ordersService: OrdersService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @VerifyWebhook('payments')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;PaymentProviderEvent&gt;) {
    const { type, data } = webhook.payload;
    if (type !== 'payment.succeeded') {
      this.logger.log(\`Ignoring \${type} for order \${data.orderId}\`);
      return;
    }
    // Exactly once: the webhook's id is recorded in the same transaction as the order's new
    // status, so a redelivery, even one racing this request on another instance, changes nothing.
    const result = await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, () =&gt; this.ordersService.markPaid(tx, data.orderId, data.paymentId, data.amount)),
    );
    if (!result.duplicate) {
      this.logger.log(\`Order \${data.orderId} paid: \${data.paymentId}, \${data.amount} cents\`);
    }
  }
}</code></pre>
<pre data-lang='typescript title="orders/orders.service"'><code>/** The payment provider confirmed the payment. Runs inside the receiver's transaction. */
async markPaid(tx: Transaction, orderId: string, paymentId: string, amount: number): Promise&lt;Order&gt; {
  const [row] = await tx.select().from(orders).where(eq(orders.id, orderId)).for('update');
  if (!row) {
    throw new NotFoundException(\`Order \${orderId} not found\`);
  }
  if (row.status !== 'placed') {
    throw new ConflictException(\`Order \${orderId} is \${row.status}\`);
  }
  if (amount !== row.total) {
    throw new ConflictException(\`Payment \${paymentId} is for \${amount}, and order \${orderId} totals \${row.total}\`);
  }
  await tx.update(orders).set({ status: 'paid', paymentId }).where(eq(orders.id, orderId));
  return { ...row, status: 'paid', paymentId };
}</code></pre>
<pre data-lang='typescript title="provider-webhooks/provider-webhooks.module"'><code>import { Module } from '@nestjs/common';
import { OrdersModule } from '../orders/orders.module.js';
import { CarrierWebhooksController } from './carrier-webhooks.controller.js';
import { PaymentProviderWebhooksController } from './payment-provider-webhooks.controller.js';

/** The webhooks the store receives: the payment provider's payments and the carrier's shipments. */
@Module({
  imports: [OrdersModule],
  controllers: [PaymentProviderWebhooksController, CarrierWebhooksController],
})
export class ProviderWebhooksModule {}</code></pre>
<p>What the decorator checks, in order: the three <code>webhook-</code> headers are present and well formed, with a <code>webhook-id</code> of at most 255 characters, counted in code points; one <code>v1,</code> signature in <code>webhook-signature</code> matches the HMAC of <code>id.timestamp.body</code> with one of the configured secrets (compared in constant time; several secrets can be listed while the payment provider rotates); the signed timestamp is within 5 minutes of now, in either direction; the body is JSON. A request that fails gets a 401 with a generic message. The reason never goes to the sender; it goes to the <code>verification-failed</code> event, with the receiver's name. A signed body that isn't JSON gets a 400 from the framework's body parser before the decorator sees it, so no event is emitted for it. The same holds for a body over the body parser's size limit (100 kB on Express and 1 MiB on Fastify by default): it gets a 413 before the decorator runs, and no event is emitted. If the payment provider sends larger bodies, raise the limit with <code>useBodyParser()</code>, as described in <a href="#/faq/raw-body#body-parser-size-limit">Raw body</a>.</p>
<p>Then comes deduplication. The payment provider retries until it gets a 2xx, so a timeout after the handler succeeded makes it send the same <code>webhook-id</code> again. The receiver keeps an inbox of the ids it processed (the outbox's inbox, consumer <code>webhooks:payments</code>): a known id is answered with an empty 200 without running the handler, and an id is recorded only after the handler succeeded, so a handler that threw is run again on the payment provider's retry. Two copies arriving together at one instance run the handler once; two instances receiving them at the same moment could both run it, which is what the next paragraph is for.</p>
<p><code>markPaid()</code> moves money-related state, so the controller goes one step further with <code>processInTransaction()</code>: the webhook's id is recorded <em>through the order's transaction</em>, and <code>markPaid()</code> runs only if it is new. The record and the new status commit together. A redelivery after a crash between the handler and the inbox write, or one racing this request on another instance, finds the id and changes nothing; it resolves with <code>duplicate</code> set, which the controller uses to log only once. And when <code>markPaid()</code> throws, a payment for the wrong amount, say, the transaction rolls back, the record with it, the sender gets the 409, and its retry gets another chance once the order is fixed.</p>
<p>For development, a small script signs a request the way the payment provider (and, in the next section, the carrier) would, with <code>signWebhook()</code> from <code>@nestjs/webhooks/testing</code>:</p>
<pre data-lang='typescript title="scripts/send-webhook.ts"'><code>/**
 * Sends the signed request the payment provider or the carrier would send, for trying the API by hand:
 *
 *   npx tsx scripts/send-webhook.ts payments payment.succeeded '{"paymentId":"pay_1","orderId":"...","amount":4998}'
 *   npx tsx scripts/send-webhook.ts carrier shipment.shipped '{"orderId":"...","trackingNumber":"TRK-0001"}'
 *
 * Signs with PAYMENTS_WEBHOOK_SECRET or CARRIER_WEBHOOK_SECRET, the secrets the API was
 * started with, and posts to API_URL (default http://localhost:3000). WEBHOOK_ID sends a
 * redelivery with a given id; TAMPER=1 changes a byte of the body after signing it.
 */
import { signWebhook } from '@nestjs/webhooks/testing';
import { randomUUID } from 'node:crypto';

const [sender, type, json = '{}'] = process.argv.slice(2);
if (sender !== 'payments' &amp;&amp; sender !== 'carrier') {
  console.error('usage: send-webhook.ts &lt;payments|carrier&gt; &lt;type&gt; &lt;data as JSON&gt;');
  process.exit(2);
}
const data: unknown = JSON.parse(json);
const id = process.env.WEBHOOK_ID;

function secret(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(\`Set \${name}\`);
  }
  return value;
}

const signed =
  sender === 'payments'
    ? signWebhook({
        scheme: 'standard',
        secret: secret('PAYMENTS_WEBHOOK_SECRET'),
        id,
        payload: { type, timestamp: new Date().toISOString(), data },
      })
    : signWebhook({
        scheme: 'stripe',
        header: 'Carrier-Signature',
        secret: secret('CARRIER_WEBHOOK_SECRET'),
        payload: { id: id ?? \`evt_\${randomUUID().replaceAll('-', '')}\`, type, data },
      });

const body = process.env.TAMPER ? \`\${signed.body.slice(0, -1)} }\` : signed.body;
const response = await fetch(\`\${process.env.API_URL ?? 'http://localhost:3000'}/webhooks/\${sender}\`, {
  method: 'POST',
  headers: signed.headers,
  body,
});
console.log(\`\${response.status} \${await response.text()}\`);</code></pre>
<h2 id="receive-the-carriers-stripe-like-webhooks">Receive the carrier's Stripe-like webhooks</h2>
<p>The carrier copied Stripe's scheme: a <code>Carrier-Signature: t=…,v1=…</code> header, the hex HMAC-SHA256 of <code>t.body</code> keyed with the secret's text, and the event's id inside the payload. The receiver in the <a href="#/http/webhooks#receive-the-payment-providers-webhooks"><code>receivers</code> option</a> says so: <code>scheme: 'stripe'</code> with the <code>header</code> name. Stripe's own webhooks are the same receiver without <code>header</code>. GitHub's, and senders with a scheme of their own, are in <a href="#/http/webhooks#other-senders">Other senders</a>.</p>
<p>The handler is the interesting part. Marking the order shipped and telling the partner happen in one transaction: the order's new status, the partner's <code>order.shipped</code> message (through the outbox) and this webhook's inbox record commit together, or none of them does:</p>
<pre data-lang='typescript title="provider-webhooks/carrier-webhooks.controller"'><code>import { Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { IncomingWebhook, VerifyWebhook, Webhooks } from '@nestjs/webhooks';
import type { Database } from '../database/drizzle.js';
import { OrdersService } from '../orders/orders.service.js';

/** The carrier's payload, Stripe-like: the event's \`id\` is in the body, which is what the signature covers. */
export interface CarrierEvent {
  id: string;
  type: 'shipment.shipped' | 'shipment.delivered';
  data: { orderId: string; trackingNumber: string };
}

@Controller('webhooks/carrier')
export class CarrierWebhooksController {
  private readonly logger = new Logger(CarrierWebhooksController.name);

  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly ordersService: OrdersService,
    private readonly webhooks: Webhooks,
  ) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @VerifyWebhook('carrier')
  async receive(@IncomingWebhook() webhook: IncomingWebhook&lt;CarrierEvent&gt;) {
    const { type, data } = webhook.payload;
    if (type !== 'shipment.shipped') {
      this.logger.log(\`Ignoring \${type} for order \${data.orderId}\`);
      return;
    }
    // One transaction: the order's status, the partner's order.shipped webhook (through the
    // outbox) and this webhook's inbox record commit together, or not at all.
    const result = await this.db.transaction(async (tx) =&gt;
      webhook.processInTransaction(tx, () =&gt; this.ordersService.markShipped(tx, data.orderId, data.trackingNumber)),
    );
    if (result.duplicate) {
      return;
    }
    this.webhooks.notify(); // deliver order.shipped now instead of at the next poll
    this.logger.log(\`Order \${data.orderId} shipped, tracking \${data.trackingNumber}\`);
  }
}</code></pre>
<p><code>markShipped()</code> is the method from <a href="#/http/webhooks#send-ordershipped-and-ordercancelled-after-the-commit">Send order.shipped and order.cancelled after the commit</a>. The deduplication id is the event's <code>id</code> from the signed payload, not a header, because that is what Stripe's scheme signs. A <code>shipment.shipped</code> event for an order that isn't paid yet is refused with a 409, and nothing is recorded: when the carrier retries it after the payment arrived, the same event id is processed.</p>
<h2 id="other-senders">Other senders</h2>
<p>GitHub's webhooks take <code>scheme: 'github'</code>: <code>X-Hub-Signature-256</code>, the hex HMAC-SHA256 of the body keyed with the secret's text. Set the hook's <strong>Content type</strong> to <code>application/json</code> in GitHub: its default, <code>application/x-www-form-urlencoded</code>, sends the payload as a form field, and the receiver answers every delivery with a 400 because the body isn't JSON.</p>
<blockquote>
<p><strong>Warning</strong> GitHub signs neither a timestamp nor an id. A captured request verifies forever, and deduplication keys by default on the <code>X-GitHub-Delivery</code> header, which isn't signed: the same request replayed with a new value in that header runs the handler again.</p>
</blockquote>
<p>Key the deduplication on the signed body instead, with the receiver's <code>id</code> option. The payload is parsed from the bytes that were signed, so a replay has the same id as the original, and the inbox skips it:</p>
<pre data-lang="typescript"><code>receivers: {
  github: {
    scheme: 'github',
    secret: process.env.GITHUB_WEBHOOK_SECRET!,
    // The signed body, not the unsigned X-GitHub-Delivery header: a replayed request has a known id.
    id: (payload) =&gt; createHash('sha256').update(JSON.stringify(payload)).digest('hex'),
  },
},</code></pre>
<p>The inbox remembers an id until <code>OutboxInbox.prune()</code> removes it, so for GitHub its window is also how long a replay is caught: keep it long. Replayed after that, a request verifies and runs; accepting GitHub's webhooks only from the addresses it publishes (<code>hooks</code> in <code>https://api.github.com/meta</code>) narrows who can send one.</p>
<p>A sender with a scheme of its own is a class extending <code>WebhookSignatureScheme</code>. Say the store also sells through a marketplace, which signs the URL it posts to followed by the body, and puts the event's id in the body:</p>
<pre data-lang='typescript title="provider-webhooks/marketplace.scheme"'><code>import { WebhookSignatureScheme, type WebhookSignatureCheck, type WebhookSignedRequest } from '@nestjs/webhooks';
import { createHmac } from 'node:crypto';

/**
 * The marketplace's scheme: \`X-Marketplace-Signature\` is the base64 HMAC-SHA256 of the URL it
 * posts to followed by the body, keyed with the secret's text, and the event's id is in the body.
 * A scheme sees the request's headers and raw body, so the URL comes in through the constructor:
 * the one registered in the marketplace's dashboard.
 */
export class MarketplaceScheme extends WebhookSignatureScheme {
  constructor(private readonly url: string) {
    super();
  }

  verify({ headers, rawBody }: WebhookSignedRequest, keys: readonly Buffer[]): WebhookSignatureCheck {
    const signature = headers['x-marketplace-signature'];
    if (signature === undefined) {
      return { valid: false, reason: 'missing-header', detail: 'no x-marketplace-signature header' };
    }
    if (typeof signature !== 'string') {
      return { valid: false, reason: 'malformed-header', detail: 'x-marketplace-signature is repeated' };
    }

    const candidates = [Buffer.from(signature, 'base64')];
    for (const key of keys) {
      const expected = createHmac('sha256', key).update(this.url).update(rawBody).digest();
      // In constant time, never with ===.
      if (WebhookSignatureScheme.matches(expected, candidates)) {
        return { valid: true };
      }
    }
    return { valid: false, reason: 'invalid-signature', detail: 'no signature matches a configured secret' };
  }

  /** The deduplication id: the event's, from the signed body. */
  override idFromPayload(payload: unknown): string | undefined {
    const id = (payload as { eventId?: unknown } | null)?.eventId;
    return typeof id === 'string' ? id : undefined;
  }
}</code></pre>
<ul>
<li><code>verify(request, keys)</code> gets the request's <code>headers</code> (lower-case names) and its <code>rawBody</code>, as received, and one key per configured secret. It returns <code>valid: true</code>, with the sender's <code>id</code> when a header carries one and the signed <code>timestamp</code> in epoch seconds when the scheme signs one (the receiver's <code>tolerance</code> then applies), or <code>valid: false</code> with a <code>reason</code> for the <code>verification-failed</code> event and a <code>detail</code>. It runs synchronously, before the body is parsed as JSON.</li>
<li><code>WebhookSignatureScheme.matches(expected, candidates)</code> compares in constant time. Never compare signatures with <code>===</code>.</li>
<li><code>idFromPayload(payload, headers)</code> gives the deduplication id when no header carries one, from the parsed body, as the built-in Stripe scheme does with the event's <code>id</code>. An id longer than 255 characters, from either, is refused with <code>malformed-header</code>.</li>
<li><code>key(secret)</code> turns each configured secret into the key <code>verify()</code> receives, once, at startup, where a malformed secret stops the application. The default takes the secret's text and refuses an empty one or one with surrounding whitespace. Override it for an encoded secret, as the <code>standard</code> scheme does for <code>whsec_…</code>.</li>
</ul>
<p>The receiver takes an instance:</p>
<pre data-lang="typescript"><code>receivers: {
  marketplace: {
    scheme: new MarketplaceScheme('https://api.store.example.com/webhooks/marketplace'),
    secret: process.env.MARKETPLACE_WEBHOOK_SECRET!,
  },
},</code></pre>
<h2 id="rotate-secrets">Rotate secrets</h2>
<p>A secret leaks, or a partner's policy says a year is enough. <code>POST /partner/webhook-endpoints/:id/rotate-secret</code> (see <a href="#/http/webhooks#let-partners-subscribe">Let partners subscribe</a>) returns a new secret, and the old one keeps signing next to it for <code>secretRotationOverlap</code>, 24 hours: every delivery carries two <code>v1,</code> signatures, and a Standard Webhooks verifier accepts any one that matches. The partner adds the new secret to its list, deploys, removes the old one, on its own schedule. After the overlap, only the new secret signs. <code>rotateSecret()</code> with <code>overlap: 0</code> retires the old one at once, for a leaked secret.</p>
<p>Set <code>WEBHOOKS_ENCRYPTION_KEYS</code> to seal the secrets at rest, <code>openssl rand -base64 32</code> for each key, newest first. Endpoints created before are still read (their secrets are plaintext) and sealed at their next rotation.</p>
<h2 id="try-it">Try it</h2>
<p>Create the database, and apply your migrations to it, which create the order API's tables and rows from <a href="#/http/webhooks#installation">Installation</a>:</p>
<pre data-lang="bash"><code>$ psql postgres://localhost:5432/postgres -c 'CREATE DATABASE store'</code></pre>
<p>Export the secrets the payment provider and the carrier share with the store (invented here), allow deliveries to this machine, and start the API on port 3000:</p>
<pre data-lang="bash"><code>$ export PAYMENTS_WEBHOOK_SECRET=whsec_$(openssl rand -base64 32)
$ export CARRIER_WEBHOOK_SECRET=carrier_test_$(openssl rand -hex 6)
$ export WEBHOOKS_ALLOW_LOCAL=1</code></pre>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] OutboxStorage: PostgresOutboxStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] WebhooksStorage: PostgresWebhookStore
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [OutboxModule] PostgresOutboxStore: migrated schema "nest_outbox" to version 1.
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [WebhooksModule] PostgresWebhookStore: migrated schema "nest_webhooks" to version 1.
[Nest] 55905  - 09/30/2026, 6:52:36 PM     LOG [NestApplication] Nest application successfully started +2ms</code></pre>
<p>Your migrations created the order API's tables, and the stores their schemas, next to them. Northside subscribes, with its API key, to both events at a receiver it will run on port 4100. The response carries the secret, this once:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-endpoints \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"url":"http://127.0.0.1:4100/store/webhooks","eventTypes":["order.shipped","order.cancelled"],"description":"Warehouse system"}'
{"id":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","url":"http://127.0.0.1:4100/store/webhooks","eventTypes":["order.shipped","order.cancelled"],"description":"Warehouse system","enabled":true,"disabledReason":null,"failingSince":null,"createdAt":1790787156450,"updatedAt":1790787156450,"secret":"whsec_yKaIEKkc0ZpOWofM8Fx1Wc5yxdffKSsP1jolLCynqug="}
$ curl -s localhost:3000/partner/webhook-endpoints -H 'Authorization: Bearer partner_northside_7c1d2e'
[{"id":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","url":"http://127.0.0.1:4100/store/webhooks","eventTypes":["order.shipped","order.cancelled"],"description":"Warehouse system","enabled":true,"disabledReason":null,"failingSince":null,"createdAt":1790787156450,"updatedAt":1790787156450}]</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>--json</code> needs curl 7.82 or later.</p>
</blockquote>
<p>The URL of a cloud metadata service is refused before anything is stored, and so is an event type the API doesn't send. Riverside Cat Shelter, the other partner, gets a 404 for Northside's endpoint:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-endpoints \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"url":"https://169.254.169.254/latest/meta-data/","eventTypes":["*"]}'
{"statusCode":400,"message":"Invalid webhook URL: 169.254.169.254 is link-local (cloud metadata)"}
$ curl -s -X POST localhost:3000/partner/webhook-endpoints \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"url":"https://hooks.northside.example.com/store","eventTypes":["order.paid"]}'
{"statusCode":400,"message":"Unknown message type \\"order.paid\\". Known: order.shipped, order.cancelled"}
$ curl -s -o /dev/null -w '%{http_code}' localhost:3000/partner/webhook-endpoints/ep_01a0f33b79e27154b8fd089a10f3e48e \\
    -H 'Authorization: Bearer partner_riverside_91ab44'
404</code></pre>
<p>Start Northside's receiver, <code>partner-service/main.ts</code>, on port 4100, with the secret it was given in its environment:</p>
<pre data-lang="bash"><code>STORE_WEBHOOK_SECRET=whsec_yKaIEKkc0ZpOWofM8Fx1Wc5yxdffKSsP1jolLCynqug=</code></pre>
<p>Now place an order, and let the payment provider pay for it and the carrier ship it. The script signs the requests they would send, with the secrets exported above:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":2}]}'
{"id":"1067d04c-0617-44ac-9a29-67297867329e","partnerId":"northside","items":[{"productId":"salmon-kibble-2kg","quantity":2,"price":2499}],"total":4998,"status":"placed","paymentId":null,"trackingNumber":null}
$ npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_8f21c","orderId":"1067d04c-0617-44ac-9a29-67297867329e","amount":4998}'
200
$ npx tsx scripts/send-webhook.ts carrier shipment.shipped \\
    '{"orderId":"1067d04c-0617-44ac-9a29-67297867329e","trackingNumber":"TRK-4471-0001"}'
200
$ curl -s localhost:3000/orders/1067d04c-0617-44ac-9a29-67297867329e -H 'Authorization: Bearer partner_northside_7c1d2e'
{"id":"1067d04c-0617-44ac-9a29-67297867329e","partnerId":"northside","items":[{"price":2499,"quantity":2,"productId":"salmon-kibble-2kg"}],"total":4998,"status":"shipped","paymentId":"pay_8f21c","trackingNumber":"TRK-4471-0001"}</code></pre>
<p>The API's log shows both webhooks processed, and Northside's log shows <code>order.shipped</code> arriving right after the carrier's, with its <code>webhook-id</code>:</p>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:39 PM     LOG [PaymentProviderWebhooksController] Order 1067d04c-0617-44ac-9a29-67297867329e paid: pay_8f21c, 4998 cents
[Nest] 55905  - 09/30/2026, 6:52:40 PM     LOG [CarrierWebhooksController] Order 1067d04c-0617-44ac-9a29-67297867329e shipped, tracking TRK-4471-0001</code></pre>
<pre data-lang="bash"><code>[Nest] 56040  - 09/30/2026, 6:52:40 PM     LOG [StoreWebhooksController] Order 1067d04c-0617-44ac-9a29-67297867329e shipped, tracking TRK-4471-0001 (msg_01a0f33b898e7341950339801ec3319a)</code></pre>
<p>Northside's delivery log has the delivery, and its details have the message and the one attempt, with the partner's status code and how long it took:</p>
<pre data-lang="bash"><code>$ curl -s localhost:3000/partner/webhook-deliveries -H 'Authorization: Bearer partner_northside_7c1d2e'
[{"id":"dlv_01a0f33b89ac720aa76e2c3da97f3c14","messageId":"msg_01a0f33b898e7341950339801ec3319a","endpointId":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","type":"order.shipped","status":"succeeded","attempts":1,"nextAttemptAt":null,"lastAttemptAt":1790787160533,"lastStatusCode":204,"lastError":null,"failureReason":null,"createdAt":1790787160462,"completedAt":1790787160544}]
$ curl -s localhost:3000/partner/webhook-deliveries/dlv_01a0f33b89ac720aa76e2c3da97f3c14 -H 'Authorization: Bearer partner_northside_7c1d2e'</code></pre>
<pre data-lang="json"><code>{
  "id": "dlv_01a0f33b89ac720aa76e2c3da97f3c14",
  "messageId": "msg_01a0f33b898e7341950339801ec3319a",
  "endpointId": "ep_01a0f33b79e27154b8fd089a10f3e48e",
  "tenant": "northside",
  "type": "order.shipped",
  "status": "succeeded",
  "attempts": 1,
  "nextAttemptAt": null,
  "lastAttemptAt": 1790787160533,
  "lastStatusCode": 204,
  "lastError": null,
  "failureReason": null,
  "createdAt": 1790787160462,
  "completedAt": 1790787160544,
  "message": {
    "id": "msg_01a0f33b898e7341950339801ec3319a",
    "type": "order.shipped",
    "tenant": "northside",
    "body": "{\\"type\\":\\"order.shipped\\",\\"timestamp\\":\\"2026-09-30T16:52:40.462Z\\",\\"data\\":{\\"orderId\\":\\"1067d04c-0617-44ac-9a29-67297867329e\\",\\"trackingNumber\\":\\"TRK-4471-0001\\"}}",
    "createdAt": 1790787160462
  },
  "history": [
    { "deliveryId": "dlv_01a0f33b89ac720aa76e2c3da97f3c14", "attempt": 1, "at": 1790787160533, "durationMs": 11, "statusCode": 204, "response": "", "error": null }
  ]
}</code></pre>
<p>Stop Northside's receiver with <code>Ctrl+C</code>, then place an order and cancel it. The delivery fails to connect, the API logs the wait before the next attempt, and the partner's log shows the delivery pending with its error:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"clumping-litter-10l","quantity":1}]}'
{"id":"d6a36832-6b83-40f6-960b-0c6aa905ae18","partnerId":"northside","items":[{"productId":"clumping-litter-10l","quantity":1,"price":1599}],"total":1599,"status":"placed","paymentId":null,"trackingNumber":null}
$ curl -s -X POST localhost:3000/orders/d6a36832-6b83-40f6-960b-0c6aa905ae18/cancel \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"reason":"out of stock"}'
{"id":"d6a36832-6b83-40f6-960b-0c6aa905ae18","partnerId":"northside","items":[{"price":1599,"quantity":1,"productId":"clumping-litter-10l"}],"total":1599,"status":"cancelled","paymentId":null,"trackingNumber":null}
$ curl -s 'localhost:3000/partner/webhook-deliveries?status=pending' -H 'Authorization: Bearer partner_northside_7c1d2e'
[{"id":"dlv_01a0f33b8f51724da606406a85418fab","messageId":"msg_01a0f33b8f367090b44d3de36eed8f13","endpointId":"ep_01a0f33b79e27154b8fd089a10f3e48e","tenant":"northside","type":"order.cancelled","status":"pending","attempts":1,"nextAttemptAt":1790787164580,"lastAttemptAt":1790787161969,"lastStatusCode":null,"lastError":"Error: connect ECONNREFUSED 127.0.0.1:4100","failureReason":null,"createdAt":1790787161910,"completedAt":null}]</code></pre>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:42 PM    WARN [WebhookWorker] Retrying webhook delivery dlv_01a0f33b8f51724da606406a85418fab (order.cancelled) in 2609ms (attempt 1 of 10 failed): Error: connect ECONNREFUSED 127.0.0.1:4100</code></pre>
<p>Start the receiver again. The retry goes through, and the log keeps both attempts:</p>
<pre data-lang="bash"><code>[Nest] 56304  - 09/30/2026, 6:52:45 PM     LOG [StoreWebhooksController] Order d6a36832-6b83-40f6-960b-0c6aa905ae18 cancelled: out of stock (msg_01a0f33b8f367090b44d3de36eed8f13)</code></pre>
<pre data-lang="bash"><code>$ curl -s localhost:3000/partner/webhook-deliveries/dlv_01a0f33b8f51724da606406a85418fab -H 'Authorization: Bearer partner_northside_7c1d2e'</code></pre>
<pre data-lang="json"><code>{
  "id": "dlv_01a0f33b8f51724da606406a85418fab",
  "type": "order.cancelled",
  "status": "succeeded",
  "attempts": 2,
  "lastStatusCode": 204,
  "history": [
    { "attempt": 1, "at": 1790787161969, "durationMs": 2, "statusCode": null, "response": null, "error": "Error: connect ECONNREFUSED 127.0.0.1:4100" },
    { "attempt": 2, "at": 1790787165060, "durationMs": 11, "statusCode": 204, "response": "", "error": null }
  ]
}</code></pre>
<p>Northside asks for that delivery again. It is sent with the same <code>webhook-id</code>, the receiver's inbox recognizes it and answers 204 without running the handler (nothing new in its log), and the delivery log shows a new round:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-deliveries/dlv_01a0f33b8f51724da606406a85418fab/retry \\
    -H 'Authorization: Bearer partner_northside_7c1d2e'
{"retried":1}
$ curl -s localhost:3000/partner/webhook-deliveries/dlv_01a0f33b8f51724da606406a85418fab -H 'Authorization: Bearer partner_northside_7c1d2e'</code></pre>
<pre data-lang="json"><code>{
  "status": "succeeded",
  "attempts": 1,
  "history": [
    { "attempt": 1, "at": 1790787161969, "statusCode": null, "error": "Error: connect ECONNREFUSED 127.0.0.1:4100" },
    { "attempt": 2, "at": 1790787165060, "statusCode": 204, "error": null },
    { "attempt": 1, "at": 1790787166185, "statusCode": 204, "error": null }
  ]
}</code></pre>
<p>Now the payment provider's side. A redelivery with the same <code>webhook-id</code> (a lost 200, so the provider retried) is answered but not processed again: the API logs one payment. A tampered body and a wrong secret are refused, without a reason:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"salmon-kibble-2kg","quantity":1}]}'
{"id":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","partnerId":"northside","items":[{"productId":"salmon-kibble-2kg","quantity":1,"price":2499}],"total":2499,"status":"placed","paymentId":null,"trackingNumber":null}
$ WEBHOOK_ID=msg_2c9e4f1a npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
200
$ WEBHOOK_ID=msg_2c9e4f1a npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
200
$ TAMPER=1 npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
401 {"message":"Webhook signature verification failed","error":"Unauthorized","statusCode":401}
$ PAYMENTS_WEBHOOK_SECRET=whsec_$(openssl rand -base64 32) npx tsx scripts/send-webhook.ts payments payment.succeeded \\
    '{"paymentId":"pay_9d0a2","orderId":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","amount":2499}'
401 {"message":"Webhook signature verification failed","error":"Unauthorized","statusCode":401}</code></pre>
<pre data-lang="bash"><code>[Nest] 55905  - 09/30/2026, 6:52:48 PM     LOG [PaymentProviderWebhooksController] Order d7dbe1ab-c408-4688-9e9e-2925ed2025a3 paid: pay_9d0a2, 2499 cents</code></pre>
<p>Finally, rotate the endpoint's secret. The receiver still runs with the old one, and the next delivery verifies anyway: it carries both signatures. Then restart the receiver with the new secret listed first and the old one behind it, as a partner would deploy it, and place and cancel another order: that delivery verifies too:</p>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/partner/webhook-endpoints/ep_01a0f33b79e27154b8fd089a10f3e48e/rotate-secret \\
    -H 'Authorization: Bearer partner_northside_7c1d2e'
{"secret":"whsec_BUPv/LlKhv9qDH7udP3gsGPquuj4WaopeP8fxyouWOk="}
$ curl -s -X POST localhost:3000/orders/d7dbe1ab-c408-4688-9e9e-2925ed2025a3/cancel \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"reason":"customer changed their mind"}'
{"id":"d7dbe1ab-c408-4688-9e9e-2925ed2025a3","partnerId":"northside","items":[{"price":2499,"quantity":1,"productId":"salmon-kibble-2kg"}],"total":2499,"status":"cancelled","paymentId":"pay_9d0a2","trackingNumber":null}</code></pre>
<pre data-lang="bash"><code>[Nest] 56304  - 09/30/2026, 6:52:50 PM     LOG [StoreWebhooksController] Order d7dbe1ab-c408-4688-9e9e-2925ed2025a3 cancelled: customer changed their mind (msg_01a0f33bb022712e8e440b7adef8208f)</code></pre>
<pre data-lang="bash"><code>STORE_WEBHOOK_SECRET=whsec_BUPv/LlKhv9qDH7udP3gsGPquuj4WaopeP8fxyouWOk=,whsec_yKaIEKkc0ZpOWofM8Fx1Wc5yxdffKSsP1jolLCynqug=</code></pre>
<pre data-lang="bash"><code>$ curl -s -X POST localhost:3000/orders \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"items":[{"productId":"clumping-litter-10l","quantity":2}]}'
{"id":"d203fd6f-7396-489b-9d20-775cd8a6ca4e","partnerId":"northside","items":[{"productId":"clumping-litter-10l","quantity":2,"price":1599}],"total":3198,"status":"placed","paymentId":null,"trackingNumber":null}
$ curl -s -X POST localhost:3000/orders/d203fd6f-7396-489b-9d20-775cd8a6ca4e/cancel \\
    -H 'Authorization: Bearer partner_northside_7c1d2e' \\
    --json '{"reason":"ordered twice"}'
{"id":"d203fd6f-7396-489b-9d20-775cd8a6ca4e","partnerId":"northside","items":[{"price":1599,"quantity":2,"productId":"clumping-litter-10l"}],"total":3198,"status":"cancelled","paymentId":null,"trackingNumber":null}</code></pre>
<pre data-lang="bash"><code>[Nest] 56624  - 09/30/2026, 6:52:52 PM     LOG [StoreWebhooksController] Order d203fd6f-7396-489b-9d20-775cd8a6ca4e cancelled: ordered twice (msg_01a0f33bb8ad7249a0fa069361100c49)</code></pre>
<p>The deliveries are rows in your database, in the store's schema:</p>
<pre data-lang="bash"><code>$ psql "$DATABASE_URL" -c "SELECT type, status, attempts, last_status_code FROM nest_webhooks.deliveries ORDER BY created_at"
      type       |  status   | attempts | last_status_code
-----------------+-----------+----------+------------------
 order.shipped   | succeeded |        1 |              204
 order.cancelled | succeeded |        1 |              204
 order.cancelled | succeeded |        1 |              204
 order.cancelled | succeeded |        1 |              204
(4 rows)</code></pre>
<h2 id="testing">Testing</h2>
<p>In an e2e test, run PostgreSQL in-process with <a href="https://pglite.dev">PGlite</a> and your real migrations, turn the relay and the worker off, replace the transport with the one that records requests, and sign the providers' requests with <code>signWebhook()</code>. Override the database <code>DrizzleModule</code> registers (<code>getDrizzleToken()</code> returns its token) with one on PGlite: the stores follow, because their factories inject it, and create their schemas there when the application starts:</p>
<pre data-lang='typescript title="test/webhooks.e2e-spec"'><code>import { PGlite } from '@electric-sql/pglite';
import type { INestApplication } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';
import { OutboxRelay } from '@nestjs/outbox';
import { Test } from '@nestjs/testing';
import { InMemoryWebhookTransport, WebhookEndpoints, WebhookTransport, WebhookWorker } from '@nestjs/webhooks';
import { signWebhook } from '@nestjs/webhooks/testing';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import * as schema from '../src/database/schema.js';
import { OrdersService } from '../src/orders/orders.service.js';

const PAYMENTS_SECRET = \`whsec_\${Buffer.alloc(32, 1).toString('base64')}\`;
const CARRIER_SECRET = 'carrier_test_secret';

describe('Order webhooks', () =&gt; {
  const client = new PGlite(); // PostgreSQL, in-process
  const db = drizzle({ client });
  const transport = new InMemoryWebhookTransport(); // records requests instead of sending them
  const partner = { id: 'northside', name: 'Northside Pet Supplies' };
  let app: INestApplication;
  let relay: OutboxRelay;
  let worker: WebhookWorker;
  let endpoint: { id: string; secret: string };

  beforeAll(async () =&gt; {
    // The real migrations: the order tables. The stores create their schemas when the app starts.
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
    process.env.PAYMENTS_WEBHOOK_SECRET = PAYMENTS_SECRET;
    process.env.CARRIER_WEBHOOK_SECRET = CARRIER_SECRET;
    process.env.OUTBOX_RELAY = 'off'; // no poll loops: the test drives the relay and the worker
    process.env.WEBHOOKS_WORKER = 'off';
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getDrizzleToken())
      .useValue(db) // the stores' factories inject it too
      .overrideProvider(WebhookTransport)
      .useValue(transport)
      .compile();
    app = moduleRef.createNestApplication({ rawBody: true });
    await app.init();
    relay = app.get(OutboxRelay);
    worker = app.get(WebhookWorker);
    endpoint = await app.get(WebhookEndpoints).create({ url: 'https://hooks.northside.example.com/store', eventTypes: ['*'], tenant: partner.id });
  });

  afterAll(async () =&gt; {
    await app.close();
    await client.close();
  });

  /** Publishes committed messages (the fan-out), then runs one worker batch. */
  const deliver = async () =&gt; {
    await relay.runOnce();
    return worker.runOnce();
  };
  const shipment = (orderId: string, id = 'evt_1') =&gt;
    signWebhook({
      scheme: 'stripe',
      header: 'Carrier-Signature',
      secret: CARRIER_SECRET,
      payload: { id, type: 'shipment.shipped', data: { orderId, trackingNumber: 'TRK-1' } },
    });

  it("sends order.shipped to the partner once the carrier's webhook commits", async () =&gt; {
    const order = await app.get(OrdersService).placeOrder(partner, { items: [{ productId: 'salmon-kibble-2kg', quantity: 1 }] });
    const paid = signWebhook({
      scheme: 'standard',
      secret: PAYMENTS_SECRET,
      payload: { type: 'payment.succeeded', data: { paymentId: 'pay_1', orderId: order.id, amount: order.total } },
    });
    await request(app.getHttpServer()).post('/webhooks/payments').set(paid.headers).send(paid.body).expect(200);
    const shipped = shipment(order.id);
    await request(app.getHttpServer()).post('/webhooks/carrier').set(shipped.headers).send(shipped.body).expect(200);
    expect(transport.sent).toEqual([]); // nothing until the outbox relays the commit

    expect(await deliver()).toMatchObject({ delivered: 1 });

    const sent = transport.single({ type: 'order.shipped', endpointId: endpoint.id });
    expect(sent.data).toEqual({ orderId: order.id, trackingNumber: 'TRK-1' });
    expect(sent.isSignedWith(endpoint.secret)).toBe(true);
  });

  it('processes a redelivered shipment webhook once', async () =&gt; {
    const [order] = await db.select().from(schema.orders);
    const shipped = shipment(order!.id);
    await request(app.getHttpServer()).post('/webhooks/carrier').set(shipped.headers).send(shipped.body).expect(200, '');
    expect(await deliver()).toMatchObject({ claimed: 0 });
    expect(transport.sent).toHaveLength(1);
  });

  it('refuses a webhook whose body was altered', async () =&gt; {
    const shipped = shipment('order-x', 'evt_2');
    await request(app.getHttpServer())
      .post('/webhooks/carrier')
      .set(shipped.headers)
      .send(shipped.body.replace('TRK-1', 'TRK-2'))
      .expect(401);
    expect(await deliver()).toMatchObject({ claimed: 0 });
  });
});</code></pre>
<ul>
<li>The outbox, both stores, the migrations, the fan-out, the signing and the verification are real. Only the network is replaced: <code>InMemoryWebhookTransport</code> answers 200 and keeps every request, and <code>respondWith(503)</code> or a function simulates a partner that is down, slow or picky.</li>
<li><code>deliver()</code> is the whole pipeline after the commit: <code>relay.runOnce()</code> publishes the committed messages (the fan-out creates the deliveries), <code>worker.runOnce()</code> claims one batch and sends it.</li>
<li><code>SentWebhook.isSignedWith(secret)</code> verifies the <code>v1</code> signature with an endpoint's secret, and <code>data</code> is the body's <code>data</code>, so a test asserts on what the partner would have verified and read.</li>
<li><code>signWebhook()</code> produces the body and headers the payment provider, Stripe or GitHub would send. Reuse its <code>id</code> for a redelivery, move <code>timestamp</code> to test the tolerance, change a byte of the body for a tampered request.</li>
<li>For behavior that depends on time, such as backoff, leases and the rotation overlap, move <code>Date.now()</code> forward with <code>vi.spyOn(Date, 'now')</code>. The worker and the stores take the time from it, and real timers keep running for sockets.</li>
<li>The example's <code>tutorial.e2e-spec.ts</code> runs every section of this page over real HTTP, on PGlite and on a PostgreSQL server: the API delivers to the partner's receiver through the default transport, with the outage, the replay, the redeliveries and the rotation. Its <code>zod.e2e-spec.ts</code> boots the same app with the Zod variants of the DTOs and <code>StandardSchemaValidationPipe</code>. Its store tests run the stores through Drizzle on PGlite, PostgreSQL and MySQL, and through TypeORM on PostgreSQL: the contract suites, a dispatch that commits and rolls back with the order, and the schemas in production.</li>
</ul>
<p>See <a href="#/fundamentals/testing#end-to-end-testing">End-to-end testing</a> for more about the testing setup.</p>
<h2 id="delivery-guarantees">Delivery guarantees</h2>
<p>Outgoing webhooks are delivered <strong>at least once</strong>; the receiver deduplicates by <code>webhook-id</code>.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Outcome</th>
</tr>
</thead>
<tbody><tr>
<td>The order's transaction rolls back</td>
<td>The message never existed and nothing is sent</td>
</tr>
<tr>
<td>The order's transaction commits</td>
<td>One delivery per subscribed endpoint of the tenant, eventually delivered or failed with its attempt log</td>
</tr>
<tr>
<td>The outbox redelivers the message (a relay crashed after the fan-out)</td>
<td>The fan-out is idempotent: one delivery per message and endpoint</td>
</tr>
<tr>
<td>The endpoint was created after the message, or is disabled</td>
<td>It doesn't receive it, and a replay doesn't bring it back</td>
</tr>
<tr>
<td>A worker dies after claiming</td>
<td>Sent by another worker once the lease expires (<code>worker.lease</code>, 1 minute)</td>
</tr>
<tr>
<td>A worker dies after sending, before recording</td>
<td><strong>Sent twice</strong>, with the same <code>webhook-id</code>, once the lease expires</td>
</tr>
<tr>
<td>Two workers, same delivery</td>
<td>A claim is exclusive for the lease, and every later write is fenced by it</td>
</tr>
<tr>
<td>The partner answers 2xx</td>
<td>Delivered</td>
</tr>
<tr>
<td>It answers anything else, or nothing</td>
<td>Retried with backoff, <code>Retry-After</code> honored; 429, 502, 503 and 504 pace the endpoint</td>
</tr>
<tr>
<td>It answers 410 Gone</td>
<td>Failed (<code>rejected</code>), and the endpoint is disabled (<code>gone</code>)</td>
</tr>
<tr>
<td>Every attempt fails for <code>disableEndpointAfter</code></td>
<td>The endpoint is disabled (<code>failing</code>), once</td>
</tr>
<tr>
<td>A partner asks for a replay</td>
<td>A new round with the same <code>webhook-id</code>, so its inbox skips it</td>
</tr>
</tbody></table>
<p>Deliveries have <strong>no order</strong>. A worker sends one endpoint's deliveries one at a time, most overdue first, but a failed attempt waits out its backoff while later messages go out, several workers send to the same endpoint at once, and a replay sends an old message now. Two updates of one order can reach the partner in either order. Receivers cope as they do with duplicates: the body's <code>timestamp</code> is when the message was dispatched (<code>webhook-timestamp</code> is when this attempt was signed), so a handler can ignore an event older than the state it already holds, or treat the webhook as a signal and read the current state from the API.</p>
<p>Incoming webhooks run their handler <strong>once per webhook id and receiver in the common case</strong> with the default inbox (again after a crash between the handler and the inbox write, or when two copies race on two instances), and their <code>processInTransaction()</code> work <strong>exactly once</strong>.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li>Keep the endpoints and the deliveries in your application's database, on a database server: register <code>PostgresWebhookStore</code>, or <code>MySqlWebhookStore</code>, and the outbox's store next to it (<a href="#/http/webhooks#keep-webhooks-in-your-database">Keep webhooks in your database</a>). The production guard refuses to start in memory; <code>allowInMemoryStorage</code> is for a process whose pending deliveries you can afford to lose.</li>
<li>Apply both stores' migrations before a new version starts, with <code>npx @nestjs/webhooks migrate</code> and <code>npx @nestjs/outbox migrate</code> or your migration tool, and check them in CI with <code>status</code>. With <code>NODE_ENV=production</code>, the stores don't migrate at startup: a schema that's behind fails it instead.</li>
<li>On PostgreSQL, keep the database's default isolation at READ COMMITTED: the stores refuse a stricter one. On MySQL, run a transaction again when MySQL breaks a deadlock in it (error 1213): it rolled back, with the messages it dispatched and the webhooks it recorded.</li>
<li>Leave <code>delivery.allowHttp</code> and <code>delivery.allowPrivateNetworks</code> off. A partner's URL is untrusted input, and the transport resolves it itself and pins the address it checked. Use <code>allowedAddresses</code> for the one private range you really deliver to, and alert on <code>destination-blocked</code> events: a customer pointing a webhook at your metadata service is worth a look.</li>
<li>Run the worker in a few instances (<code>WEBHOOKS_WORKER</code>), not in every API pod: each claim is a short transaction, and the leases keep them from sending the same delivery twice.</li>
<li>Alert on <code>lagMs</code> and <code>failed</code> from <code>deliveries.stats()</code>, and on <code>endpoint-disabled</code>: tell the partner, by email, that their endpoint was switched off and why.</li>
<li>Version the payloads. A partner keeps its handler for years, and <code>retry()</code> re-sends the body as it was dispatched. Add fields to a type's <code>data</code>, never rename or remove one. For a breaking change, add a new type, <code>order.shipped.v2</code> in <code>eventTypes</code>, and dispatch both in the same transaction (<code>dispatch()</code> takes an array) while partners move their subscriptions over; an endpoint subscribed to <code>*</code> gets both. Then stop dispatching the old type. Replays of older messages still carry the old shape until the log is pruned.</li>
<li>Give partners the delivery log and the replay. It answers "did you send it?" before they open a ticket.</li>
<li>Rotate secrets with the overlap, never with <code>overlap: 0</code> unless a secret leaked, and seal them at rest with <code>WEBHOOKS_ENCRYPTION_KEYS</code>. Keep the keys in a secret manager.</li>
<li>Prune the log. <code>deliveries.prune('30d')</code> from a <a href="#/application/task-scheduling#declarative-cron-jobs">cron job</a>; nothing schedules it for you.</li>
<li>For incoming webhooks, keep <code>rawBody: true</code>, and keep the receivers' secrets in the environment. List the old and the new secret while a provider rotates.</li>
<li>Keep provider handlers short and idempotent in their own right (a status check inside the transaction), even with <code>processInTransaction()</code>: the inbox protects against a redelivery, the check against a provider that sends two different events for one fact.</li>
<li>Prune the inbox with <code>OutboxInbox.prune()</code> on a window longer than any provider's retry schedule (Stripe retries for three days, GitHub doesn't retry at all). For GitHub, that window is also how long a replayed request is caught, with the deduplication keyed on the body (<a href="#/http/webhooks#other-senders">Other senders</a>).</li>
<li>Call <code>app.enableShutdownHooks()</code>, so a deploy lets attempts in flight finish and releases the rest.</li>
<li>For a store of your own, run the contract suites with <code>concurrent: true</code> in CI, against the database version you run in production.</li>
</ul>
<h2 id="the-store-contract">The store contract</h2>
<p><code>PostgresWebhookStore</code> and <code>MySqlWebhookStore</code> implement both of the package's contracts, <code>WebhookEndpointStore</code> and <code>WebhookDeliveryStore</code>. For another database, implement them in a provider of your own. The JSDoc of each method in the two interfaces states its rule, and the race it prevents.</p>
<p><strong>Registration.</strong> The store is an ordinary singleton provider that calls <code>registerSource()</code> on the injectable <code>WebhooksStorage</code> in its constructor, naming the contracts it implements: <code>endpoints</code>, <code>deliveries</code>, or both from one class. The registry checks the shape at once, refuses a second registration unless it passes <code>replace: true</code>, and locks when <code>WebhooksModule</code> initializes, logging the store in use. With nothing registered, the module uses <code>InMemoryWebhookStore</code>, which loses the endpoints and the pending deliveries on restart and can't share them between instances. With <code>NODE_ENV=production</code>, startup fails instead, unless <code>allowInMemoryStorage: true</code> accepts that.</p>
<p><strong>No transaction handle.</strong> Unlike the outbox's <code>add()</code>, no method here takes your transaction: the outbox carries the message out of your transaction, and the webhook store runs on its own connections.</p>
<p><strong>The methods.</strong> The ones marked atomic are one conditional statement or one transaction with a row lock, never a read followed by a write; they are the ones the contract suites race.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>What it does</th>
<th>Atomic</th>
</tr>
</thead>
<tbody><tr>
<td><code>createEndpoint</code>, <code>getEndpoint</code>, <code>listEndpoints</code>, <code>updateEndpoint</code>, <code>deleteEndpoint</code></td>
<td>An endpoint's lifecycle; <code>list</code> newest first, by tenant</td>
<td>No</td>
</tr>
<tr>
<td><code>findSubscribedEndpoints(tenant, type)</code></td>
<td>The enabled endpoints of exactly this tenant subscribed to the type (or <code>*</code>): the fan-out's query</td>
<td>No, but the suite checks it never returns another tenant's</td>
</tr>
<tr>
<td><code>addEndpointSecret(id, secret, expireOthersAt, now)</code></td>
<td>The rotation: the new secret first, the others expiring</td>
<td>Yes: the row is locked, so two rotations both land</td>
</tr>
<tr>
<td><code>recordEndpointFailure(id, failure)</code></td>
<td>Sets <code>failingSince</code> on the first failure; disables the endpoint once it has been failing long enough, and says so once</td>
<td>Yes: the row is locked</td>
</tr>
<tr>
<td><code>recordEndpointSuccess(id)</code></td>
<td>Clears <code>failingSince</code></td>
<td>No</td>
</tr>
<tr>
<td><code>createDeliveries(message, deliveries)</code></td>
<td>The fan-out: the message unless it exists, each delivery unless its <code>(messageId, endpointId)</code> exists</td>
<td>Yes: a unique key on the pair, such as PostgreSQL's <code>ON CONFLICT DO NOTHING</code> on it</td>
</tr>
<tr>
<td><code>claimDeliveries(request)</code></td>
<td>Leases due deliveries, most overdue first, with their message</td>
<td>Yes: <code>FOR UPDATE SKIP LOCKED</code>, then the lease</td>
</tr>
<tr>
<td><code>recordDeliveryAttempt(id, owner, update)</code></td>
<td>The attempt's outcome and log row, if <code>owner</code> still holds the lease</td>
<td>Yes: fenced by the lease owner</td>
</tr>
<tr>
<td><code>releaseDeliveries(ids, owner, nextAttemptAt)</code></td>
<td>Gives leases back, postponing when asked</td>
<td>Yes: fenced</td>
</tr>
<tr>
<td><code>getDelivery</code>, <code>getMessage</code>, <code>listDeliveries</code>, <code>listDeliveryAttempts</code>, <code>deliveryStats</code></td>
<td>Reads; <code>list</code> newest first, by tenant, endpoint, message, status and type</td>
<td>No</td>
</tr>
<tr>
<td><code>retryDeliveries(filter, now)</code></td>
<td>A new round for the matches that aren't leased</td>
<td>Yes: one <code>UPDATE</code> with the lease in its <code>WHERE</code></td>
</tr>
<tr>
<td><code>pruneDeliveries(before)</code></td>
<td>Finished deliveries older than <code>before</code>, their logs, and the messages left without deliveries</td>
<td>No, but never a pending delivery</td>
</tr>
</tbody></table>
<p><strong>Test it</strong> with <code>webhookEndpointStoreContract()</code> and <code>webhookDeliveryStoreContract()</code> from <code>@nestjs/webhooks/testing</code>. Each case gets a store on empty tables from the function you pass. The tutorial's tests run both suites against <code>PostgresWebhookStore</code> through Drizzle, as you would against yours:</p>
<pre data-lang='typescript title="test/drizzle-webhook.store.e2e-spec"'><code>/** A store on emptied tables, built the way Nest builds it: with the database and a registry. */
async function freshStore(db: Database) {
  await db.execute(sql.raw(\`TRUNCATE \${STORE_TABLES.join(', ')} RESTART IDENTITY\`));
  return { store: new PostgresWebhookStore({ executor: fromDrizzle(db) }, new WebhooksStorage()) };
}

// ...

// The concurrency cases run too; with one connection, PGlite runs them one statement at a time.
describe('the endpoint contract', () =&gt; {
  for (const c of webhookEndpointStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
    it(c.name, c.run);
  }
});
describe('the delivery contract', () =&gt; {
  for (const c of webhookDeliveryStoreContract(() =&gt; freshStore(db), { concurrent: true })) {
    it(c.name, c.run);
  }
});</code></pre>
<p>With <code>concurrent: true</code>, the suites race rotations and failures on one endpoint, workers claiming side by side, fan-outs of one message, a stale worker against a takeover, and a retry against a claim. On PGlite, with one connection, they pass serialized: run them on a server too, through a pool of several connections, where a store without the right locks fails them. The package's own tests run the suites against a hand-written Drizzle store, as the proof that a store written against the interfaces passes them.</p>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>WebhooksModule.forRoot()</code> takes these options. <code>forRootAsync()</code> takes <code>outgoing</code>, <code>transport</code> (as a class), <code>imports</code> and <code>isGlobal</code> at the top level, next to <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code>, and the factory returns the rest. See <a href="#/http/webhooks#register-the-modules">Register the modules</a>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>eventTypes</code></td>
<td>any type</td>
<td>The message types this application sends. <code>dispatch()</code> and new endpoints accept only these (endpoints also accept <code>*</code>).</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>10 attempts</td>
<td><code>attempts</code> (including the first), <code>backoff</code> and <code>retryIf(error, attempt, delivery)</code>. A number sets <code>attempts</code>, and <code>false</code> means a single attempt.</td>
</tr>
<tr>
<td><code>retry.backoff</code></td>
<td>see description</td>
<td><code>delay</code> (<code>'5s'</code>), <code>factor</code> (4), <code>maxDelay</code> (<code>'1d'</code>, also the cap for <code>Retry-After</code>), <code>jitter</code>: <code>'equal'</code>, <code>'full'</code> or <code>'none'</code> (<code>'equal'</code>). Or a function of the attempt, the error and the delivery that returns a duration.</td>
</tr>
<tr>
<td><code>disableEndpointAfter</code></td>
<td><code>'5d'</code></td>
<td>Disables an endpoint that has failed every attempt for this long without a success. <code>false</code> never disables one.</td>
</tr>
<tr>
<td><code>secretRotationOverlap</code></td>
<td><code>'24h'</code></td>
<td>How long a rotated-out secret keeps signing next to the new one.</td>
</tr>
<tr>
<td><code>delivery.timeout</code></td>
<td><code>'15s'</code></td>
<td>One attempt: DNS, connection, TLS, request and response. Shorter than <code>worker.lease</code>.</td>
</tr>
<tr>
<td><code>delivery.allowHttp</code></td>
<td><code>false</code></td>
<td>Accepts <code>http://</code> endpoint URLs. For development.</td>
</tr>
<tr>
<td><code>delivery.allowPrivateNetworks</code></td>
<td><code>false</code></td>
<td>Delivers to loopback, private, shared-address and unique-local ranges. For development. Link-local and cloud metadata addresses stay blocked.</td>
</tr>
<tr>
<td><code>delivery.allowedAddresses</code></td>
<td>none</td>
<td>CIDR ranges, such as <code>10.20.0.0/16</code>, delivered to although they'd be blocked.</td>
</tr>
<tr>
<td><code>delivery.maxResponseSize</code></td>
<td>4096</td>
<td>Bytes of the response body read and kept in the log.</td>
</tr>
<tr>
<td><code>delivery.userAgent</code></td>
<td><code>NestJS-Webhooks/1.0</code></td>
<td>The <code>User-Agent</code> header.</td>
</tr>
<tr>
<td><code>worker.enabled</code></td>
<td><code>true</code></td>
<td>Delivers in this process. <code>false</code> in instances that only dispatch.</td>
</tr>
<tr>
<td><code>worker.pollInterval</code></td>
<td><code>'1s'</code></td>
<td>The wait between polls when idle. <code>notify()</code> polls at once.</td>
</tr>
<tr>
<td><code>worker.batchSize</code></td>
<td>50</td>
<td>Deliveries claimed per poll.</td>
</tr>
<tr>
<td><code>worker.concurrency</code></td>
<td>10</td>
<td>Endpoints delivered to in parallel. One endpoint's deliveries go one at a time.</td>
</tr>
<tr>
<td><code>worker.lease</code></td>
<td><code>'1m'</code></td>
<td>How long a claim is exclusive. Longer than <code>delivery.timeout</code>.</td>
</tr>
<tr>
<td><code>encryption</code></td>
<td>off</td>
<td>Seals endpoint secrets at rest. <code>keys</code> lists 32-byte <code>Buffer</code>s or strings of at least 32 characters, newest first: the first key encrypts, every key decrypts.</td>
</tr>
<tr>
<td><code>receivers</code></td>
<td>none</td>
<td>The senders whose webhooks this application accepts, by the name <code>@VerifyWebhook()</code> uses (see the next table).</td>
</tr>
<tr>
<td><code>transport</code></td>
<td><code>HttpWebhookTransport</code></td>
<td>A <code>WebhookTransport</code> class at the top level, or an instance from the async factory.</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td>Lets a production application start without registered stores.</td>
</tr>
<tr>
<td><code>outgoing</code></td>
<td><code>true</code></td>
<td>Top level only. <code>false</code> in a service that only receives webhooks: no endpoints, deliveries, worker or stores.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>none</td>
<td>Top level only. Modules whose exports a transport class injects.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Top level only. Registers the module globally.</td>
</tr>
</tbody></table>
<p>Durations are milliseconds or strings such as <code>'15s'</code>, <code>'24h'</code> or <code>'5d'</code>. The options' injection token is <code>WEBHOOKS_MODULE_OPTIONS</code>.</p>
<p>Each entry of <code>receivers</code> takes these options (see <a href="#/http/webhooks#receive-the-payment-providers-webhooks">Receive the payment provider's webhooks</a> and <a href="#/http/webhooks#receive-the-carriers-stripe-like-webhooks">Receive the carrier's Stripe-like webhooks</a>):</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Applies to</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>scheme</code></td>
<td>all</td>
<td>required</td>
<td><code>'standard'</code>, <code>'stripe'</code>, <code>'github'</code>, or an instance of a class extending <code>WebhookSignatureScheme</code></td>
</tr>
<tr>
<td><code>secret</code></td>
<td>all</td>
<td>required</td>
<td>One secret, or an array while the sender rotates. Every one is tried.</td>
</tr>
<tr>
<td><code>tolerance</code></td>
<td><code>standard</code>, <code>stripe</code>, custom</td>
<td><code>'5m'</code></td>
<td>The largest accepted distance between the signed timestamp and now, in either direction</td>
</tr>
<tr>
<td><code>header</code></td>
<td><code>stripe</code></td>
<td><code>'stripe-signature'</code></td>
<td>The signature header, for senders that copied Stripe's scheme</td>
</tr>
<tr>
<td><code>id</code></td>
<td><code>stripe</code>, <code>github</code></td>
<td>the payload's <code>id</code>; the <code>X-GitHub-Delivery</code> header, which isn't signed (see <a href="#/http/webhooks#other-senders">Other senders</a>)</td>
<td>A function of the payload and the headers that returns the deduplication id, of at most 255 characters</td>
</tr>
<tr>
<td><code>dedupe</code></td>
<td>all</td>
<td><code>true</code></td>
<td>Skips a webhook id this receiver already processed</td>
</tr>
<tr>
<td><code>consumer</code></td>
<td>all</td>
<td><code>webhooks:&lt;name&gt;</code></td>
<td>The inbox consumer name. Keep it stable. At most 255 characters, the default included: a longer one fails the startup with a <code>TypeError</code></td>
</tr>
</tbody></table>
<h3 id="postgresql-and-mysql-stores">PostgreSQL and MySQL stores</h3>
<p><code>new PostgresWebhookStore(options, webhooksStorage)</code>, from <code>@nestjs/webhooks/postgres</code>, and <code>new MySqlWebhookStore(options, webhooksStorage)</code>, from <code>@nestjs/webhooks/mysql</code>, take these options. The outbox's <code>PostgresOutboxStore</code> and <code>MySqlOutboxStore</code> take the same, with <code>'nest_outbox'</code> as the default <code>schema</code>:</p>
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
<td>How the store reaches the database: <code>fromDrizzle(db)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma, options)</code>, <code>fromKysely(db)</code>, and <code>fromPg(pool)</code> on PostgreSQL or <code>fromMysql2(pool)</code> on MySQL, imported from the store's own subpath: the other dialect's executor doesn't compile</td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_webhooks'</code></td>
<td>On PostgreSQL, the schema of its tables, which its first migration creates: letters, digits and underscores, not starting with a digit, at most 63 characters. On MySQL, the prefix of its tables in the connection's database (<code>nest_webhooks_endpoints</code>...): lowercase letters, digits and underscores, not starting with a digit, at most 40 characters</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>, except with <code>NODE_ENV=production</code></td>
<td>Apply the pending migrations when the application starts. With <code>false</code>, startup fails with a <code>WebhookSchemaError</code> while the schema is behind</td>
</tr>
</tbody></table>
<p>Each executor takes your database client, and its own kind of transaction object, which <code>dispatch()</code> and <code>processInTransaction()</code> then take:</p>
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
<td>A Drizzle database: on PostgreSQL, whichever its driver; on MySQL, <code>drizzle-orm/mysql2</code>'s</td>
<td>The <code>tx</code> that <code>db.transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td>A <code>DataSource</code> of type <code>postgres</code> or <code>mysql</code></td>
<td>The <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, or a <code>QueryRunner</code> after <code>startTransaction()</code></td>
</tr>
<tr>
<td><code>fromPg(pool)</code></td>
<td>A node-postgres <code>Pool</code>, on PostgreSQL</td>
<td>A client from <code>pool.connect()</code>, after <code>BEGIN</code></td>
</tr>
<tr>
<td><code>fromMysql2(pool)</code></td>
<td>A <code>mysql2/promise</code> pool, on MySQL</td>
<td>A connection from <code>pool.getConnection()</code>, after <code>beginTransaction()</code></td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>A Prisma client, through a driver adapter such as <code>@prisma/adapter-pg</code>, or <code>@prisma/adapter-mariadb</code> on MySQL. <code>maxWait</code> (default <code>'10s'</code>) and <code>timeout</code> (default <code>'1m'</code>) limit the stores' own transactions</td>
<td>The transaction client that <code>prisma.$transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>A <code>Kysely</code> instance with a PostgreSQL or MySQL dialect</td>
<td>The transaction that <code>db.transaction().execute()</code> hands its callback</td>
</tr>
</tbody></table>
<p>The store's <code>migrate()</code> method applies the pending migrations at once, whatever the <code>migrate</code> option says, and resolves with the versions it applied. <code>PostgresWebhookStore.migrationSql()</code> and <code>MySqlWebhookStore.migrationSql()</code> return their SQL, with the bookkeeping. Their options are the <code>schema</code>, the versions to go <code>from</code> (default <code>0</code>, a new database) and <code>to</code> (default: the one the package needs), and <code>statementBreakpoints</code>, which puts drizzle-kit's <code>--&gt; statement-breakpoint</code> between the statements. On PostgreSQL, from version 0, the SQL starts with <code>CREATE SCHEMA IF NOT EXISTS</code>, which needs the CREATE privilege on the database: leave it out if someone created the schema for you. <code>MySqlWebhookStore.migrationStatements()</code> returns MySQL's statements one per string, to run in order, each once. <code>schemaVersion</code> is the version the package needs. A schema's own version is the highest applied in its <code>migrations</code> table.</p>
<p>The command line, <code>npx @nestjs/webhooks</code>, takes <code>--url</code> (default <code>DATABASE_URL</code>), whose scheme picks the store: <code>postgres://</code> or <code>postgresql://</code> for <code>PostgresWebhookStore</code>'s schema, <code>mysql://</code> for <code>MySqlWebhookStore</code>'s tables. It takes <code>--schema</code> too (default <code>nest_webhooks</code>). <code>npx @nestjs/outbox</code> does the same for the outbox's stores:</p>
<table>
<thead>
<tr>
<th>Command</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>migrate</code></td>
<td>Applies the pending migrations, as <code>migrate: true</code> does at startup. Needs <code>pg</code> or <code>mysql2</code> installed</td>
</tr>
<tr>
<td><code>status</code></td>
<td>Prints the schema's version and the one the package needs, and exits with 1 while the schema is behind</td>
</tr>
<tr>
<td><code>sql</code></td>
<td>Prints the SQL of <code>migrationSql()</code>, from <code>--from</code> to <code>--to</code>, without a database: PostgreSQL's, or MySQL's with <code>--dialect mysql</code>. <code>--statement-breakpoints</code> separates the statements for drizzle-kit</td>
</tr>
</tbody></table>
<h3 id="services-and-decorators">Services and decorators</h3>
<ul>
<li><code>Webhooks</code>: <code>dispatch(tx, message)</code> takes one message or an array, with <code>type</code>, <code>data</code>, <code>tenant</code> and an optional <code>id</code>, and throws a <code>TypeError</code> for an unknown type, data that isn't JSON-serializable or an invalid id. <code>notify()</code> runs the relay now.</li>
<li><code>WebhookEndpoints</code>: <code>create(input)</code>, <code>list(query)</code>, <code>get(id, scope)</code>, <code>update(id, changes, scope)</code>, <code>delete(id, scope)</code>, <code>getSecret(id, scope)</code> and <code>rotateSecret(id, options)</code>, where <code>options</code> takes <code>tenant</code>, <code>overlap</code> and <code>secret</code>. <code>create()</code> takes a <code>secret</code> too, an existing <code>whsec_…</code> used instead of a generated one. See <a href="#/http/webhooks#let-partners-subscribe">Let partners subscribe</a>.</li>
<li><code>WebhookDeliveries</code>: <code>list(query)</code>, <code>get(id, scope)</code>, <code>retry(idOrFilter, scope)</code>, <code>stats()</code> and <code>prune(olderThan)</code>. See <a href="#/http/webhooks#retries-the-delivery-log-and-replay">Retries, the delivery log and replay</a>.</li>
<li><code>WebhookWorker</code>: the deliverer, started when the application boots unless <code>worker.enabled</code> is <code>false</code>. <code>start()</code>; <code>stop()</code>, which stops claiming, waits for the attempts in flight and releases the deliveries it hasn't started; <code>running</code>; <code>notify()</code>, which polls now instead of at the next tick; <code>runOnce()</code>, which claims one batch and delivers it, resolving to how many it <code>claimed</code>, <code>delivered</code>, <code>retried</code>, <code>failed</code> and <code>released</code>, and on how many it lost the lease (<code>leaseLost</code>), and which works with the worker stopped, as the tests drive it; <code>stats()</code>, the same as <code>WebhookDeliveries.stats()</code>.</li>
<li><code>WEBHOOKS_OUTBOX_TOPIC</code>: the outbox topic that dispatched messages travel on, <code>'nestjs.webhooks.message'</code>, to the package's <code>@OnOutboxMessage()</code> handler, the fan-out. An outbox whose <code>route</code> picks among several transports sends this topic to <code>local</code>.</li>
<li><code>WebhookVerifier</code>: <code>verify(receiver, request)</code> checks a request that didn't arrive on an HTTP route, such as one stored in a queue, from its <code>headers</code> and <code>rawBody</code>.</li>
<li><code>@VerifyWebhook(receiver)</code> verifies and deduplicates, on a method or a controller. <code>@IncomingWebhook()</code> injects the verified webhook: <code>receiver</code>, <code>id</code>, <code>timestamp</code>, <code>payload</code>, <code>rawBody</code> and <code>processInTransaction()</code>. <code>@WebhookPayload()</code> injects the payload alone, and takes pipes like <code>@Body()</code>.</li>
</ul>
<h3 id="transports">Transports</h3>
<p>The worker sends through the <code>WebhookTransport</code> provider. The default, <code>HttpWebhookTransport</code>, is built from the <code>delivery</code> options: one <code>POST</code> per attempt over <code>node:http</code> and <code>node:https</code>, the host resolved once and every address it resolves to checked, the socket pinned to the checked address, redirects never followed, no proxy from the environment. Its constructor takes two options that <code>delivery</code> doesn't:</p>
<ul>
<li><code>ca</code>: certificate authorities to trust besides Node's own, for endpoints behind a private CA. They are added to Node's trust store, so public endpoints keep verifying.</li>
<li><code>lookup</code>: resolves a host name to every address it has, each an <code>address</code> and its <code>family</code> (4 or 6), in place of the system resolver. Every address it returns is still checked, and the connection goes to the first.</li>
</ul>
<p>To use them, pass an instance as <code>transport</code>, with the same <code>allowHttp</code>, <code>allowPrivateNetworks</code> and <code>allowedAddresses</code> as <code>delivery</code>: <code>delivery</code> still decides which URLs <code>WebhookEndpoints</code> accepts, and the transport what it connects to.</p>
<pre data-lang="typescript"><code>WebhooksModule.forRoot({
  delivery: { allowedAddresses: ['10.20.0.0/16'] },
  transport: new HttpWebhookTransport({
    allowedAddresses: ['10.20.0.0/16'],
    ca: readFileSync('/etc/ssl/partners-ca.pem'),
  }),
}),</code></pre>
<p>A transport of your own extends <code>WebhookTransport</code> and implements <code>send(request, options)</code>, where <code>options</code> has the attempt's <code>signal</code> and its <code>attempt</code> number. The request carries the <code>url</code>, the signed <code>headers</code> and the <code>body</code>, and the ids of its endpoint, delivery and message. Resolve with the response's <code>statusCode</code>, <code>headers</code> and the start of its <code>body</code>, whatever the status, and throw only when there is no response; stop when <code>signal</code> aborts, after <code>delivery.timeout</code>. <code>NonRetryableWebhookError</code> and <code>WebhookDestinationBlockedError</code> fail the delivery without a retry; any other error is retried. Pass the class as <code>transport</code> at the top level of <code>forRoot()</code> or <code>forRootAsync()</code>, where Nest instantiates it (<code>imports</code> for the modules it injects from), or an instance. It replaces the SSRF guard with whatever it does itself: sending through an egress proxy that enforces one, such as Smokescreen, is a reason to write one; wrapping <code>HttpWebhookTransport</code> keeps the guard.</p>
<p>For tests, <code>InMemoryWebhookTransport</code> records instead of sending, without network or address checks (see <a href="#/http/webhooks#testing">Testing</a>):</p>
<ul>
<li><code>sent</code>: every request, oldest first, as <code>SentWebhook</code>s. <code>clear()</code> empties it.</li>
<li><code>respondWith(answer)</code>: how the endpoint answers from now on, 200 until then. A status (<code>503</code>), a response (<code>statusCode</code>, <code>headers</code> such as <code>retry-after</code>, <code>body</code>), or a function of the request and the attempt number that returns either and throws to simulate no response.</li>
<li><code>filter(query)</code> and <code>single(query)</code>: the requests matching <code>type</code>, <code>url</code> (a string or a <code>RegExp</code>), <code>endpointId</code> and <code>messageId</code>, or a function of the <code>SentWebhook</code>. <code>single()</code> throws, listing what was sent, unless exactly one matches.</li>
</ul>
<p>A <code>SentWebhook</code> has the <code>request</code>, the <code>attempt</code> number within its round, <code>sentAt</code>, the request's <code>url</code>, <code>type</code>, <code>messageId</code>, <code>endpointId</code>, <code>deliveryId</code>, <code>headers</code> and <code>body</code>, <code>data</code> (the body's <code>data</code>, parsed), and <code>isSignedWith(secret)</code>, which checks a <code>v1</code> signature against an endpoint's secret.</p>
<h3 id="events">Events</h3>
<p><code>WebhooksEvents.events$</code> emits every event, and each is also published on the diagnostics channel <code>nestjs:webhooks:&lt;type&gt;</code>.</p>
<table>
<thead>
<tr>
<th>Type</th>
<th>Payload type</th>
<th>Fields besides <code>type</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>delivered</code></td>
<td><code>WebhooksDeliveredEvent</code></td>
<td><code>delivery</code>, <code>statusCode</code>, <code>attempt</code>, <code>durationMs</code></td>
</tr>
<tr>
<td><code>retry-scheduled</code></td>
<td><code>WebhooksRetryScheduledEvent</code></td>
<td><code>delivery</code>, <code>error</code>, <code>statusCode</code> (<code>null</code> without a response), <code>attempt</code>, <code>delayMs</code></td>
</tr>
<tr>
<td><code>delivery-failed</code></td>
<td><code>WebhooksDeliveryFailedEvent</code></td>
<td><code>delivery</code>, <code>error</code>, <code>statusCode</code>, <code>attempt</code>, <code>reason</code></td>
</tr>
<tr>
<td><code>endpoint-disabled</code></td>
<td><code>WebhooksEndpointDisabledEvent</code></td>
<td><code>endpointId</code>, <code>tenant</code>, <code>reason</code> (<code>'failing'</code> or <code>'gone'</code>)</td>
</tr>
<tr>
<td><code>destination-blocked</code></td>
<td><code>WebhooksDestinationBlockedEvent</code></td>
<td><code>endpointId</code>, <code>tenant</code>, <code>reason</code>, <code>address</code></td>
</tr>
<tr>
<td><code>verification-failed</code></td>
<td><code>WebhooksVerificationFailedEvent</code></td>
<td><code>receiver</code>, <code>reason</code></td>
</tr>
</tbody></table>
<p>A failed delivery's <code>reason</code> is <code>exhausted</code>, <code>rejected</code> (410 Gone, a blocked destination, <code>NonRetryableWebhookError</code> or <code>retryIf</code>), <code>endpoint-disabled</code> or <code>endpoint-deleted</code>. A verification failure's <code>reason</code> is <code>missing-header</code>, <code>malformed-header</code> (a webhook id longer than 255 characters too), <code>invalid-signature</code>, <code>timestamp-out-of-tolerance</code> or <code>invalid-payload</code>. <code>WebhooksEvent</code> is the union of all payload types.</p>
<h3 id="errors">Errors</h3>
<p>Every error except <code>NonRetryableWebhookError</code> extends <code>WebhooksError</code>. The ones with a <code>status</code> are meant for the partner API's exception filter, as in <a href="#/http/webhooks#let-partners-subscribe">Let partners subscribe</a>.</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>Status</th>
<th>Thrown when</th>
</tr>
</thead>
<tbody><tr>
<td><code>InvalidWebhookEndpointError</code></td>
<td>400</td>
<td>An endpoint's URL, event types or secret are refused. <code>field</code> names which one.</td>
</tr>
<tr>
<td><code>WebhookEndpointNotFoundError</code></td>
<td>404</td>
<td>The endpoint doesn't exist, or belongs to another tenant</td>
</tr>
<tr>
<td><code>WebhookDeliveryNotFoundError</code></td>
<td>404</td>
<td>The delivery doesn't exist, or belongs to another tenant</td>
</tr>
<tr>
<td><code>WebhookVerificationError</code></td>
<td>401, or 400 for <code>invalid-payload</code></td>
<td><code>WebhookVerifier.verify()</code> refuses a request. It has the <code>receiver</code> and the <code>reason</code>.</td>
</tr>
<tr>
<td><code>WebhookDestinationBlockedError</code></td>
<td>none</td>
<td>The endpoint's URL is, or resolves to, a blocked address. The delivery fails without a retry.</td>
</tr>
<tr>
<td><code>WebhookResponseError</code></td>
<td>none</td>
<td>The endpoint answered outside 2xx. It has the <code>statusCode</code>, and <code>retryAfterMs</code> from a <code>Retry-After</code> header.</td>
</tr>
<tr>
<td><code>WebhookDeliveryTimeoutError</code></td>
<td>none</td>
<td>No response within <code>delivery.timeout</code></td>
</tr>
<tr>
<td><code>NonRetryableWebhookError</code></td>
<td>none</td>
<td>A custom transport throws it to fail a delivery without a retry</td>
</tr>
<tr>
<td><code>WebhookSchemaError</code></td>
<td>none</td>
<td>A store's schema is behind the package's migrations while <code>migrate</code> is off, or applying them failed (<code>cause</code>): startup and every call fail until it's fixed. It has the <code>schema</code>, its <code>version</code> and the <code>requiredVersion</code>. From <code>@nestjs/webhooks/postgres</code> and <code>@nestjs/webhooks/mysql</code></td>
</tr>
</tbody></table>
<p><code>@VerifyWebhook()</code> answers a refused request with a 401 (a 400 for a signed body that isn't JSON) and a generic message, and the reason goes to the <code>verification-failed</code> event. A request whose body wasn't kept raw gets a 415 if it isn't JSON or a form, and a 500 that logs the missing <code>rawBody: true</code> otherwise.</p>
`
})
