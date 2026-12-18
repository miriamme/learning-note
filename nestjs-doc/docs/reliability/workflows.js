registerDocument("/reliability/workflows", {
  ko: `<p><code>@nestjs/workflows</code>은 작업이 완료된 작업과 같은 작업을 수행하며, 작업이 데이터베이스에 보관된 <code>async</code> 방식과 재시작을 보장합니다.</p>
<p>일부 사업 프로세스는 며칠과 여러 시스템을 가지고 있습니다. 고양이 식품 및 공급을위한 온라인 상점에서 주문 수단을 충족 :</p>
<ol>
<li>결제 프로바이더로 고객의 카드를 충전하십시오.</li>
<li>창고에 물건을 예약하십시오.</li>
<li>캐리어 <code>shipment.delivered</code> 웹훅을 위해 최대 3 일.</li>
<li>도착하지 않거나 캐리어는 소포를 다시 가져다, 책임과 주식을 해제. 그렇지 않으면, 7 일 대기하고 리뷰를 고객 요청.</li>
</ol>
<p>프로세스는 배포 및 충돌을 생존해야하며, 한 번 충전하고 실패하면 작업을 취소하고 모든 주문이 서있는 지원을 알려야합니다. <code>@nestjs/workflows</code>을 사용하면 주입 가능한 클래스에 하나의 <code>async</code> 메소드로 작성합니다. 각 부작용은 저널링 단계에서 실행됩니다. 다시 시작 후, 방법은 상단에서 다시 실행, 완료 단계는 두 번 실행 대신 기록 된 결과를 반환. 대기 및 수면은 자신의 데이터베이스에서 인스턴스를 주차, 어떤 호스트에 어떤 프로세스가 그것을 선택할 수 있습니다. 실행할 작업이 없습니다.</p>
<h2 id="workflows-queues-or-sagas">워크 플로우, 큐 또는 sagas?</h2>
<p>Nest는 이미 나중에 일어난 작업을위한 두 가지 도구가 있으며 각 작업에 적합한 선택을 유지합니다.</p>
<ul>
<li><strong>BullMQ</strong>는 이메일 전송 또는 비디오 전송과 같은 시간에 배경 작업의 한 단위를 실행, concurrency limits, rate limits, 우선 순위, 지연 또는 반복 작업. 단일 지연 작업 ("시간 내에 지불되지 않는 경우 주문을 할 수 있습니다")과 프로세스는 지연 작업과 상태 열입니다.</li>
<li><strong>CQRS sagas</strong>는 1개의 과정 안쪽에 명령으로 사건을 돌립니다. 재시작에 in-flight state를 잃는 반응을 준수합니다. 같은 이벤트가 시작될 수 있고, 신호 워크플로우는 CQRS를 참조할 수 있습니다. <a href="#/reliability/workflows#with-cqrs">↗ With CQRS</a></li>
<li><strong>Workflows</strong>는 타이머나 외부 이벤트를 위한 시간 또는 일 동안 기다리는 몇몇 단계로 과정을 적합하며, 재시작 및 배포를 살아야 하며 실패 또는 취소될 때 완료된 단계를 취소해야 합니다. 그들은 통화 제한, 속도 제한, 우선 및 그들의 일정을 가지고, 그리고 단계는 여전히 불맥주에 무거운 작업을 할 수 있습니다.</li>
</ul>
<p>워크플로우 인스턴스는 애플리케이션의 데이터베이스에서 행하므로, 주문 저장 <code>transaction</code>의 일부가 될 수 있습니다. <code>transaction</code>에서 <code>start()</code>을 <code>transaction</code> 옵션으로 전달합니다. 주문 및 그 fulfilment는 함께 또는 전혀하지 않습니다. 작업 큐는 자신의 연결 (Redis, 또는 BullMQ의 자신의 PostgreSQL 풀)을 통해 작성하므로 주문 저장 및 작업이 두 개의 쓰기이며, 그 사이에 충돌이 잃습니다. 같은 신호가 간다: webhook은 주문을 업데이트하고 하나의 <code>transaction</code>에서 워크플로를 깨울 수 있습니다.</p>
<p>아래 튜토리얼은 큐와 sagas가 실행되는 곳을 보여줍니다. 내구성이 뛰어나 (주간의 경우, 검토를 요청), 이벤트는 마감일 (배송 webhook)을 경주하고 충돌을 생존하는 보상 (고객 지원은 주문 취소). <a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">↗ Sleep for a week, then ask for a review</a> <a href="#/reliability/workflows#wait-for-the-delivery-webhook">↗ Wait for the delivery webhook</a> <a href="#/reliability/workflows#let-customer-support-cancel-an-order">↗ Let customer support cancel an order</a></p>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 의존도를 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/workflows</code></pre>
<p>튜토리얼은 PostgreSQL에서 워크플로를 유지하고 패키지 자체 저장소와 함께, Drizzle을 사용하고 <a href="#/data/drizzle">@nestjs/drizzle</a>을 통해 등록했습니다. 데이터베이스의 워크플로우를 유지하면 TypeORM을 사용하여 저장소를 표시하고, 패키지의 MySQL 저장소를 제공합니다. 이 페이지의 테스트는 <a href="https://pglite.dev">PGlite</a>를 사용하므로 서버가 필요하지 않습니다. <a href="#/reliability/workflows#keep-workflows-in-your-database">↗ Keep workflows in your database</a></p>
<p>예를 들어 Application's Own Table, <code>orders</code>에서 라이브 주문. 튜토리얼은 결제 프로바이더의 SDK(<code>PaymentProviderClient</code>), 주식표(<code>InventoryService</code>) 및 우편 프로바이더(<code>MailService</code>)에 대한 인 메모리 스탠드 인을 사용합니다. 실제 시스템처럼, 그들은 idempotency 키에 의해 요청을 deduplicate. 주문은 이 모양을 비치하고 있습니다:</p>
<pre data-lang='typescript title="orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
  /** Unit price in cents. */
  price: number;
}

/** How the carrier ships it. Express orders are fulfilled first. */
export type Shipping = 'standard' | 'express';

export type OrderStatus = 'placed' | 'delivered' | 'returned' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shipping: Shipping;
  /** In cents. */
  total: number;
  status: OrderStatus;
}

export class PlaceOrderDto {
  userId: string;
  items: OrderItem[];
  /** Default 'standard'. */
  shipping?: Shipping;
}

export interface FulfilmentResult {
  chargeId: string;
  trackingNumber: string;
}</code></pre>
<h3 id="register-the-module">모듈을 등록합니다.</h3>
<p><code>WorkflowsModule</code>을 한 번 가져 오기, 루트 모듈, <a href="#/data/drizzle">DrizzleModule</a> 옆에, 이는 <code>@InjectDrizzle()</code> 인젝터의 Drizzle 데이터베이스를 등록합니다. Workflow 클래스는 일반 <code>providers</code>이므로, 그들은 <code>providers</code>에 주입하는 서비스에. 이 모듈은 완료된 모듈입니다. 워크플로와 컨트롤러는 다음과 같은 섹션에서 작성되며, 첫 번째 프로바이더는 데이터베이스에서 워크플로를 유지하는 패키지의 PostgreSQL 저장소입니다. <a href="#/reliability/workflows#keep-workflows-in-your-database">↗ Keep workflows in your database</a></p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { WorkflowsModule, WorkflowStorage } from '@nestjs/workflows';
import { fromDrizzle, PostgresWorkflowStore } from '@nestjs/workflows/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { InventoryService } from './inventory/inventory.service.js';
import { InvoiceBatchWorkflow } from './invoices/invoice-batch.workflow.js';
import { InvoicesController } from './invoices/invoices.controller.js';
import { InvoicesService } from './invoices/invoices.service.js';
import { MailService } from './mail/mail.service.js';
import { OrderFulfilmentWorkflow } from './orders/order-fulfilment.workflow.js';
import { OrdersController } from './orders/orders.controller.js';
import { OrdersService } from './orders/orders.service.js';
import { PaymentProviderClient } from './payments/payment-provider.client.js';
import { PaymentsService } from './payments/payments.service.js';
import { CarrierWebhookController } from './shipping/carrier-webhook.controller.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // Drizzle on PostgreSQL: a pg pool on DATABASE_URL, closed after the worker handed its instances back
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    WorkflowsModule.forRoot({
      worker: {
        concurrency: 10, // instances this process executes at once
        leaseDuration: '30s', // how long a crashed process keeps its instances
        shutdownTimeout: '10s', // how long a deploy waits for running steps
      },
    }),
  ],
  controllers: [OrdersController, CarrierWebhookController, InvoicesController],
  providers: [
    {
      // Instances and journals in your database, in a schema of their own (nest_workflows)
      provide: PostgresWorkflowStore,
      inject: [getDrizzleToken(), WorkflowStorage],
      useFactory: (db: Database, workflowStorage: WorkflowStorage) =&gt;
        new PostgresWorkflowStore({ executor: fromDrizzle(db) }, workflowStorage),
    },
    OrdersService,
    PaymentProviderClient,
    PaymentsService,
    InventoryService,
    MailService,
    InvoicesService,
    OrderFulfilmentWorkflow,
    InvoiceBatchWorkflow,
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> 자습서는 <code>process.env</code>을 직접 읽고, 짧은 체류. 애플리케이션에서 검증 스키마 <a href="#/application/configuration">@nestjs/config</a>를 통해 환경을로드하므로 누락 된 <code>DATABASE_URL</code>는 시작시 애플리케이션을 중지하고 공장에서 <code>ConfigService</code>에서 읽습니다.</p>
</blockquote>
<p>모든 옵션은 선택 사항입니다. <code>WorkflowsModule.forRoot()</code>은 <code>ConfigService</code>에서 읽고, <code>forRootAsync()</code>를 공장으로 사용하거나 <code>WorkflowsOptionsFactory</code> 및 <code>createWorkflowsOptions()</code> 방법을 구현하는 <code>useClass</code> 클래스와 함께.</p>
<p><code>worker</code>은 응용 프로세스 내에서 실행됩니다. 그것은 인해 인스턴스를 위해 투표를 매 초, 로컬 <code>start()</code> 또는 <code>signal()</code> 즉시 발생. 임대된 경우의 경우를 주장하고 <code>leaseDuration</code>의 모든 세 번째 임대를 갱신합니다. 프로세스가 죽으면, 그 인스턴스는 다시 한 번의 임대가 만료됩니다. 시작, 신호 및 검사 작업 흐름을 검사하는 프로세스에 <code>worker: false</code>를 설정한다. API 팟과 같은. 단계는 기본적으로 3 시도를 얻고, 1 초에서 시작하고 최대 5 분까지 두 배로 돌아옵니다. <code>retry</code> 옵션은 기본적으로 변경됩니다.</p>
<p><code>main.ts</code>에서, 폐쇄 걸이를 가능하게 합니다. <code>SIGTERM</code>에서 노동자가 주장을 중지, 실행 단계의 <code>signal</code>를 낙관, <code>shutdownTimeout</code>까지 기다립니다, 그리고 그 인스턴스가 저장소로 다시 중지. 또 다른 프로세스는 임대를 기다리는 대신 한 번에 그들을 선택합니다.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // On SIGTERM, stop claiming work and hand running instances back.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h3 id="keep-workflows-in-your-database">데이터베이스에서 작업 흐름을 파악합니다.</h3>
<p>Workflow 인스턴스, 그들의 저널, 그들이 기다리고 신호는 저장에 살고 전송. 모듈은 메모리에 보관할 때까지: 첫 번째 실행에 대한 벌금, 그러나 다시 시작은 모든 실행 순서를 잃고, 두 프로세스는 그들을 공유하지 않습니다.</p>
<blockquote>
<p><code>NODE_ENV=production</code>과 <code>allowInMemoryStorage: true</code>를 설정하지 않는 매장 등록, 시작 실패, 경고.</p>
</blockquote>
<p>PostgreSQL에서 패키지의 저장소를 등록, <code>PostgresWorkflowStore</code> <code>@nestjs/workflows/postgres</code>에서. 데이터베이스 클라이언트를 통해 SQL을 실행하면 이미 애플리케이션을 가지고 있으므로 트랜잭션에 참여할 수 있습니다. 그것은 한 번 등록 된 일반 프로바이더, 루트 모듈에서 <code>WorkflowsModule</code> 옆에 : 모두 애플리케이션입니다. <code>AppModule</code> 위에, 그것은 첫번째 프로바이더입니다: 상점이 가진 자체를 등록하는 건조용 데이타베이스와 <code>WorkflowStorage</code> 레지스트리를 주입하는 공장.</p>
<p><code>fromDrizzle(db)</code>은 저장소의 실행자입니다. 저장의 문장을 통해 저장의 문장을 실행합니다. Drizzle Database, 어느 드라이버는 <code>pg</code> 또는 PGlite와 같은 사용. <code>fromPg(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> 및 <code>fromKysely(db)</code>은 노드 포스트 풀, TypeORM, Prisma 및 Kysely와 동일합니다. 시작시, 모듈 로그 <code>WorkflowStorage: PostgresWorkflowStore</code>.</p>
<p><code>schema</code>를. 워크플로우를 만들지 못합니다: 테이블, 엔티티티 또는 Prisma 모델. 가게는 <code>schema</code>의 테이블을 소유, <code>nest_workflows</code> (<code>schema</code> 옵션 이름은 또 다른), 생성하고 자체를 마이그레이션합니다. MySQL에서는 스키마가 없는 경우, <code>schema</code>의 이름과 연결 데이터베이스의 테이블이 있습니다. <code>nest_workflows_instances</code> 등.</p>
<table>
<thead>
<tr>
<th>테이블</th>
<th>그것이 무슨 일이 든 지</th>
</tr>
</thead>
<tbody><tr>
<td><code>nest_workflows.instances</code></td>
<td>각 작업 흐름 인스턴스: 입력, 상태, 출력 또는 오류, 때 그것은 발생, 그리고 그것의 임대</td>
</tr>
<tr>
<td><code>nest_workflows.journal</code></td>
<td>각 인스턴스의 기록 단계, 수면, 대기 및 보상, 결과와</td>
</tr>
<tr>
<td><code>nest_workflows.waits</code></td>
<td>신호는 중단된 인스턴스를 기다립니다</td>
</tr>
<tr>
<td><code>nest_workflows.signals</code></td>
<td><code>purge()</code>이 전송될 때까지 신호는, 인스턴스가 더 이상 걸릴 수 없습니다</td>
</tr>
<tr>
<td><code>nest_workflows.schedules</code></td>
<td>일정, spec, state 및 next run과 함께</td>
</tr>
<tr>
<td><code>nest_workflows.rate_limits</code></td>
<td>작업 흐름과 키 당 속도 제한 창</td>
</tr>
<tr>
<td><code>nest_workflows.migrations</code></td>
<td>매장의 스키마의 버전</td>
</tr>
</tbody></table>
<p>그들은 상점에 속합니다. 마이그레이션은 만들지 않으며, 자신의 테이블은 그들과 충돌 할 수 없습니다.</p>
<p><strong>Migrations.</strong> 패키지는 버전의 마이그레이션으로 스키마를 발송하고, 상점은 그 자체를 적용합니다. <code>migrate</code> 옵션으로, 그것은 삽입 잠금을 보유 한 거래에서 노동자 실행 전에 시작에 아직 없었던 스키마를 적용 : 함께 시작하는 여러 프로세스의, 하나의 마이그레이션, 다른 사람들이 아무것도 할 수 없습니다. <code>migrate</code>는 <code>NODE_ENV=production</code>를 제외한 <code>true</code>로 기본값입니다. 개발 및 테스트에서 상점은 첫 번째 시작에 스키마를 만들고, 마이그레이션은 자신의 테이블을 만들 만, 여기에 <code>orders</code>.</p>
<p>프로덕션에서, 애플리케이션의 새로운 버전이 시작되기 전에 마이그레이션을 적용, 당신은 자신의 적용으로, 그래서 프로세스가 스키마를 변경하지 않는 경우: 롤링 배포의 중간에, 그것은 바쁜 테이블을 잠금을 해제, 그리고 최소 - 개인 데이터베이스 사용자는 어쨌든 할 수 없습니다. 패키지의 명령줄은 <code>npx drizzle-kit migrate</code> 옆에 배치 단계에서 수행됩니다. <code>DATABASE_URL</code>, 또는 <code>--url</code>에서 데이터베이스를 읽고 <code>pg</code>가 설치되어야합니다.</p>
<pre data-lang="bash"><code>$ npx @nestjs/workflows status
Schema "nest_workflows" is at version 0; this version of @nestjs/workflows needs version 1.
$ npx @nestjs/workflows migrate
Migrated schema "nest_workflows" to version 1 (applied 1).</code></pre>
<p><code>status</code> 출구 1 의 스키마가 뒤에있는 동안, 이는 CI에 대한 체크를한다. 대신 자신의 마이그레이션 도구를 사용하여 마이그레이션을 적용하려면 <code>npx @nestjs/workflows sql</code>에서 SQL을 가져 오거나 <code>PostgresWorkflowStore.migrationSql()</code>에서 코드 : 각 마이그레이션의 문, 단락 당 하나, 버전 기록하는 책의. TypeORM과 Drizzle의 migrators로 한 거래에서 실행하십시오. TypeORM을 사용하면 자신의 마이그레이션이 아니라, 그 다음에 한 번에 그것은 당신의 필수품을 생성합니다.</p>
<pre data-lang='typescript title="typeorm/migrations/1790801342207-WorkflowStore.ts"'><code>import { PostgresWorkflowStore } from '@nestjs/workflows/postgres';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class WorkflowStore1790801342207 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
    await queryRunner.query(PostgresWorkflowStore.migrationSql());
  }

  async down(): Promise&lt;void&gt; {
    throw new Error('The workflow store has no down migrations.');
  }
}</code></pre>
<p>drizzle-kit을 사용하면 사용자 정의 마이그레이션을 만들고, SQL을 작성하고, <code>--&gt; statement-breakpoint</code> 라인의 문장 사이의: Drizzle의 migrator는 PGlite가 필요합니다. 코드에서 <code>migrationSql()</code> <code>statementBreakpoints: true</code>는 동일하게 반환합니다.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=workflows
$ npx @nestjs/workflows sql --statement-breakpoints &gt; drizzle/20261103120000_workflows/migration.sql</code></pre>
<p>MySQL에서 <code>MySqlWorkflowStore.migrationStatements()</code>은 문자열당 하나의 문들을 반환하고, TypeORM 마이그레이션은 호출당 하나씩 실행합니다.</p>
<pre data-lang='typescript title="typeorm/mysql-migrations/1790801342207-WorkflowStore.ts"'><code>for (const statement of MySqlWorkflowStore.migrationStatements()) {
  await queryRunner.query(statement);
}</code></pre>
<p><code>migrate</code>을 끄고, 스키마가 <code>WorkflowSchemaError</code>로 시작을 실패한 가게는 이 세 가지 방법을 이름을 붙이고, 스키마가 재시작하지 않고도 알 수 있는 동일한 방법을 호출합니다. Migrations는 테이블, 열 및 인덱스를 추가합니다. 롤링 배포 중에 이전 버전의 애플리케이션은 마이그레이션 된 스키마에서 실행 유지. 더 다운 마이그레이션이 없습니다.</p>
<p><strong>Transactions.</strong> <code>start()</code> 및 <code>signal()</code>는 <code>transaction</code> 옵션으로 <code>transaction</code>를 가져갑니다. Drizzle, <code>tx</code>는 <code>db.transaction()</code>가 콜백을 핸디로 주문 쇼로 시작합니다. 저장은 <code>transaction</code>에 대한 진술을 실행하므로 서면으로 다시 명령하거나 롤합니다. 데이터베이스 자체를 거부, 그의 진술은 자신의 것에 커밋 할 것, <code>TypeError</code>와 함께 전달하는 것을 말한다. 다른 실행자로, <code>BEGIN</code> (풀이 아닙니다), <code>dataSource.transaction()</code>, Prisma의 대화형 <code>transaction</code> 클라이언트 또는 Kysely <code>transaction</code>에서 TypeORM의 <code>EntityManager</code>을 통해 노드 포스트 클라이언트를 전달합니다. <a href="#/reliability/workflows#start-it-with-the-order">↗ Start it with the order</a></p>
<p><strong>Isolation.</strong> 저장소는 READ COMMITTED, PostgreSQL의 기본 격리 수준에 의존합니다. 각 다른 종의 종들은 연속화 오류로 실패할 수 있는 엄격한 수준에서 끝납니다. 시작시 데이터베이스의 <code>default_transaction_isolation</code>을 확인하고 엄격한 경우 실패합니다. 거래의 <code>signal()</code>는 READ COMMITTED 거래가 너무 필요하거나, 그 웨이크 업은 거래의 스냅 샷 후 약속된 대기를 놓을 수 있습니다. <code>TypeError</code>로 다른 경우 거절됩니다.</p>
<p>TypeORM. <code>TypeOrmModule</code>은 <code>DrizzleModule</code>의 <code>AppModule</code>의 자리를 차지하며 <code>DataSource</code>의 저장은 <code>fromTypeOrm()</code>를 통해 제공되며,</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>{
  // Instances and journals in your database, in a schema of their own (nest_workflows)
  provide: PostgresWorkflowStore,
  inject: [DataSource, WorkflowStorage],
  useFactory: (dataSource: DataSource, workflowStorage: WorkflowStorage) =&gt;
    new PostgresWorkflowStore({ executor: fromTypeOrm(dataSource) }, workflowStorage),
},</code></pre>
<p>튜토리얼이 Drizzle의 <code>tx</code>를 <code>start()</code> 및 <code>signal()</code>로 전달하면 <code>EntityManager</code>를 <code>dataSource.transaction()</code>가 콜백을 손에 넣습니다. 저장은 <code>dataSource.manager</code>를 거부, 그의 쓰기는 자신의 것에 커밋 할 것이다. 이 주문 서비스 <code>place()</code>, 시작부터 주문, TypeORM: <a href="#/reliability/workflows#start-it-with-the-order">↗ Start it with the order</a></p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>return this.dataSource.transaction(async (manager) =&gt; {
  await manager.insert(OrderEntity, order);
  // Same transaction: the fulfilment exists if and only if the order does.
  const fulfilment = await this.workflowClient.start(OrderFulfilmentWorkflow, order, {
    id: fulfilmentId(order.id),
    transaction: manager,
  });
  return { ...order, fulfilment };
});</code></pre>
<blockquote>
<p>Prisma와 <strong>Hint</strong>, <code>fromPrisma()</code>에 클라이언트를 통과, <code>transaction</code>로, <code>transaction</code> 클라이언트 <code>prisma.$transaction()</code>는 콜백을 손을. 저장의 자체 거래는 연결을위한 10 초까지 대기하고 Prisma의 기본보다 1 분까지 실행합니다. <code>fromPrisma()</code> 변경의 두 번째 인수는 <code>maxWait</code> 및 <code>timeout</code>와 함께합니다. 파열의 응용 신호가 있다면, 그 자체 트랜잭션이 더 긴 <code>maxWait</code>를 제공하여, 신호가 서로 뒤에 queue를 준다.</p>
</blockquote>
<p><strong>MySQL을 사용하여.</strong> 패키지에는 MySQL 8.4 LTS 및 9.x에 대한 저장소가 있습니다. <code>@nestjs/workflows/mysql</code>에서 mySqlWorkflowStore는 동일한 이름의 실행과 동일합니다. MariaDB는 아직 지원되지 않습니다 : 상점은 시작시에 거부합니다. 프로바이더는 MySQL 저장소의 클래스와 executor와 동일합니다. 이것은 mysql2 풀에 Drizzle이있는 <code>AppModule</code>입니다. 모드 : 'default'는 MySQL의 스키마를 설정하는 Drizzle 's 설정입니다.</p>
<pre data-lang='typescript title="mysql/app.module"'><code>import { fromDrizzle, MySqlWorkflowStore } from '@nestjs/workflows/mysql';
import { drizzle } from 'drizzle-orm/mysql2';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // Drizzle on MySQL: a mysql2 pool on DATABASE_URL (mysql://...), whose path names the database
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema, mode: 'default' as const }),
    }),
    // ...
  ],
  providers: [
    {
      // Instances and journals in your database, in tables of their own (nest_workflows_*)
      provide: MySqlWorkflowStore,
      inject: [getDrizzleToken(), WorkflowStorage],
      useFactory: (db: Database, workflowStorage: WorkflowStorage) =&gt;
        new MySqlWorkflowStore({ executor: fromDrizzle(db) }, workflowStorage),
    },
    // ...
  ],
})
export class AppModule {}</code></pre>
<p><code>fromMysql2(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> 및 <code>fromKysely(db)</code>는 mysql2 풀, TypeORM, Prisma (<code>@prisma/adapter-mariadb</code>를 통해) 및 Kysely와 동일합니다. <code>start()</code> 및 <code>signal()</code>은 PostgreSQL과 같은 거래 객체를 가지고 있으며, <code>beginTransaction()</code> 이후 mysql2와 연결됩니다. PostgreSQL과는 다른 점은:</p>
<ul>
<li><strong>테이블.</strong> MySQL은 데이터베이스 내에서 스키마가 없습니다. 따라서 저장소는 연결의 데이터베이스에 테이블을 유지하고, URL의 경로 이름 중 하나이며, <code>schema</code> 옵션은 이름의 접두사입니다. <code>nest_workflows_instances</code>, <code>nest_workflows_signals</code> 등, <code>nest_workflows_migrations</code> 및 <code>nest_workflows_locks</code> 옆에 버전과 잠금을 보유합니다.</li>
<li><strong>경계 열쇠.</strong> Ids, 이름 및 열쇠는 한정된 길이의 열 색인을 붙입니다. 인스턴스 <code>id</code>, 워크플로 또는 신호명, 신호의 <code>key</code> 및 <code>id</code>, 그리고 concurrency 또는 rate-limit <code>key</code> 파악 255 자, 일정 <code>id</code> 230, 단계, 수면 또는 대기 이름 512. <code>start()</code> 및 <code>signal()</code>는 <code>RangeError</code>로 더 이상 모든 것을 기록합니다. Keys는 PostgreSQL에서 정확히 비교합니다.</li>
<li><strong>당신의 거래.</strong> <code>start()</code> 및 <code>signal()</code>는 <code>transaction</code> 옵션이 REPEATABLE READ, MySQL의 기본 및 READ COMMITTED에서 작동합니다. 깨어 있는 읽는 읽는 것을 가진 대기를 읽습니다. <code>transaction</code>의 스냅 샷 후 그를 볼 수도 있습니다. SERIALIZABLE을 피하기 위해 MySQL이 일반을 잠그는 것을 읽습니다. <code>transaction</code>가 <code>start()</code>이 <code>transaction</code>가 끝날 때까지 모든 신호를 붙들 것입니다.</li>
<li><strong>Deadlocks.</strong> MySQL은 트랜잭션 중 하나가 다시 회전하여 deadlock을 깰, 오류 1213 (<code>ER_LOCK_DEADLOCK</code>). 상점은 자체 거래를 다시 실행합니다. 당신의 경우, 롤백은 또한 당신의 쓰기를했다, 그래서 오류는 코드를 도달: 다시 거래를 실행. 순서와 그 후에 신호를 쓰고, 다른 1개의 신호가 있고 그 후에 동일한 순서를, 그 방법 씁니다.</li>
<li><strong>Migrations.</strong> MySQL은 각 DDL의 성명을 자체적으로 커밋하므로 마이그레이션은 하나의 트랜잭션에서 실행할 수 없습니다. 저장 및 <code>npx @nestjs/workflows migrate</code>은 잠금 (<code>GET_LOCK()</code>) 아래 한 번에 하나의 문서를 적용하므로 한 번에 여전히 마이그레이션을 시작하며, 반도 이력서를 중단했습니다. 명령행은 <code>mysql://</code> URL을 가지고 <code>mysql2</code>를 필요로 하며 <code>npx @nestjs/workflows sql --dialect mysql</code>는 SQL을 인쇄합니다. 자신의 도구로, 주문에 대한 성명을 적용, 각 한 번, 호출 당 하나, 위의 TypeORM 마이그레이션: drizzle-kit에 대 한, MySQL migrator는 Breakpoint 당 하나의 문, 추가 <code>--statement-breakpoints</code>.</li>
</ul>
<p>다른 데이터베이스에 대해, 자신의 상점을 작성: 저장 계약은 그것이해야 하는 것을 말한다. <a href="#/reliability/workflows#the-store-contract">↗ The store contract</a></p>
<h2 id="write-the-workflow">워크플로를 작성합니다.</h2>
<p>각 부작용은 idempotency 열쇠를 필요로 합니다. 단계는 적어도 한 번 실행합니다: 지불 프로바이더가 카드를 청구한 후에 과정이 죽으면 그러나 결과를 도달한 전, 단계는 다시 달립니다. 엔진 손은 각각 시도와 프로세스 (<code>&lt;instance id&gt;:&lt;step name&gt;</code>)를 통해 동일한 것을 유지하는 <code>idempotencyKey</code>을 단계. 전화 시스템을 통과하고, 효과는 한 번 발생합니다.</p>
<pre data-lang='typescript title="payments/payments.service"'><code>import { Injectable } from '@nestjs/common';
import { NonRetryableStepError } from '@nestjs/workflows';
import type { Order } from '../orders/order.js';
import { PaymentProviderClient } from './payment-provider.client.js';

export interface Charge {
  chargeId: string;
  amount: number;
}

@Injectable()
export class PaymentsService {
  constructor(private readonly paymentProviderClient: PaymentProviderClient) {}

  async charge(order: Order, idempotencyKey: string): Promise&lt;Charge&gt; {
    // The payment provider answers a repeated Idempotency-Key with the first response,
    // so a retried step never charges the card twice.
    const charge = await this.paymentProviderClient.createCharge(
      { amount: order.total, currency: 'USD', reference: order.id },
      { idempotencyKey },
    );
    if (charge.status === 'declined') {
      // Retrying won't help. Fail the step now.
      throw new NonRetryableStepError(\`The payment provider declined the card for order \${order.id}.\`);
    }
    return { chargeId: charge.id, amount: charge.amount };
  }

  async refund(chargeId: string, idempotencyKey: string): Promise&lt;void&gt; {
    await this.paymentProviderClient.createRefund({ chargeId }, { idempotencyKey });
  }
}</code></pre>
<p><code>InventoryService.reserve()</code>은 외부 API없이 동일한 아이디어를 따릅니다. 예약의 기본 키로 키를 사용합니다. 따라서 재량은 이미 예약을 찾습니다. 제품 재고가있을 때 <code>NonRetryableStepError</code>를 던집니다. <code>MailService</code>는 메시지 ID로 메일 프로바이더에게 열쇠를 전달합니다.</p>
<p>이제 워크플로우. <code>@Workflow()</code> 클래스를 장식하고 이름을 부여하고 <code>run()</code>를 구현합니다.</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner } from '@nestjs/workflows';
import { InventoryService } from '../inventory/inventory.service.js';
import { MailService } from '../mail/mail.service.js';
import { PaymentsService } from '../payments/payments.service.js';
import { shipmentDelivered } from '../shipping/carrier-event.js';
import type { FulfilmentResult, Order } from './order.js';

/** One fulfilment per order: the order id is the workflow instance id. */
export const fulfilmentId = (orderId: string) =&gt; \`order-\${orderId}\`;

@Workflow('order-fulfilment')
export class OrderFulfilmentWorkflow implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly inventoryService: InventoryService,
    private readonly mailService: MailService,
  ) {}

  async run(ctx: WorkflowContext, order: Order): Promise&lt;FulfilmentResult&gt; {
    const charge = await ctx.step(
      'charge-payment',
      ({ idempotencyKey }) =&gt; this.paymentsService.charge(order, idempotencyKey),
      {
        retry: { attempts: 5, backoff: { delay: '2s' } },
        compensate: (charge, { idempotencyKey }) =&gt; this.paymentsService.refund(charge.chargeId, idempotencyKey),
      },
    );

    await ctx.step(
      'reserve-stock',
      ({ idempotencyKey }) =&gt; this.inventoryService.reserve(order.items, idempotencyKey),
      { compensate: ({ reservationId }) =&gt; this.inventoryService.release(reservationId) },
    );

    // ...the delivery wait and the review request continue here
  }
}</code></pre>
<p><code>ctx.step()</code>은 한 번 기능을 실행하고 그 결과를 저널에 작성합니다. 예를 들어 다시 실행할 때 (경기 후, 수면 또는 충돌), <code>run()</code>는 상단에서 시작하고 <code>charge-payment</code>는 지불 프로바이더에게 전화하지 않고 저널링 충전을 반환합니다. 결과는 JSON-serializable이어야 하며, JSON 형태로 다시 돌아옵니다. 첫 번째 실행에서 <code>Date</code>는 문자열입니다. 반환 유형은 이렇게 말한다 (<code>Journaled&lt;Charge&gt;</code>), 그래서 TypeScript 플래그는 실제 객체로 저널 된 값을 치료하는 코드.</p>
<ul>
<li><strong>retry</strong>: <code>attempts</code>는 첫번째 시도를 너무 조사하고, <code>backoff</code>는 각 <code>retry</code>의 앞에 기다리게 놓습니다: <code>delay</code>, 성장 <code>factor</code>, <code>maxDelay</code> 모자 및 선택적인 <code>jitter</code>. <code>attempts</code>의 숫자는 짧은 시간이며 <code>false</code>은 단일 시도를 의미합니다. 실패한 시도는 <code>backoff</code>가 탈출 할 때까지 인스턴스를 주차하므로 <code>retry</code>은 다시 시작을 살아남습니다. 쇠퇴 카드와 같은 <code>NonRetryableStepError</code>는 한 번에 단계가 실패합니다.</li>
<li><strong>compensate</strong>: 단계가 완료되면 등록. 작업 흐름이 늦게 실패하거나 취소되면, 완료된 단계의 보상은 역순으로 실행됩니다. 각은 저널링과 같은 단계, 자신의 idempotency 열쇠. <code>reserve-stock</code>가 재고가 없어지면, 충전은 환불됩니다. 일주일에 수면, 다음 리뷰를 요청하면 주문이 전달되면이 끝날 방법을 보여줍니다. <a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">↗ Sleep for a week, then ask for a review</a></li>
</ul>
<p>단계는 또한 평행한에서 달릴 수 있습니다. 각 항목을 직접 예약하려면 아이템당 한 단계 시작하고 함께 기다려 주십시오. 각 단계는 자체 이름을 가지고, 항목의 인덱스에, 그래서 자신의 idempotency 키와 보상:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>// One step per item, all at once: each reserves its item under its own key, and
// releases it if the order is undone.
await Promise.all(
  order.items.map((item, i) =&gt;
    ctx.step(
      \`reserve-item-\${i}\`,
      ({ idempotencyKey }) =&gt; this.inventoryService.reserve([item], idempotencyKey),
      { compensate: ({ reservationId }) =&gt; this.inventoryService.release(reservationId) },
    ),
  ),
);</code></pre>
<p>1개의 상품이 재고가 발생하면, 그 단계는 실패, 다른 사람의 끝, 그리고 완료된 것의 보상: 예약이 공개되고, 그 다음 요금은 환불됩니다. 보상은 <code>ctx.step()</code> 통화의 역순으로 실행되며, 첫 단계가 완료되었습니다. 튜토리얼의 나머지는 단일 <code>reserve-stock</code> 단계를 유지합니다.</p>
<p>클래스는 모든 실행 순서에 의해 공유 한 단일 톤이며, 생성기 주입은 평소처럼 작동합니다. 로컬 변수의 per-order state를 유지, <code>this</code>에 절대.</p>
<h2 id="start-the-workflow">워크플로우를 시작합니다.</h2>
<h3 id="start-it-with-the-order">주문으로 시작합니다.</h3>
<p>주문과 그 fulfilment는 함께 속합니다: 아무 것도 fulfils가 결코 저장되지 않은 주문에 대한 fulfilment 충전으로 나쁜 순서는. <code>OrdersService</code>은 주문 저장을 저장하고 한 Drizzle 거래에서 워크플로를 시작합니다. <code>WorkflowClient</code>는 인스턴스를 시작합니다. 거래 <code>tx</code>를 전달하십시오.</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { randomUUID } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { WorkflowClient } from '@nestjs/workflows';
import { eq } from 'drizzle-orm';
import type { Database } from '../database/drizzle.js';
import { orders } from '../database/schema.js';
import { fulfilmentId, OrderFulfilmentWorkflow } from './order-fulfilment.workflow.js';
import type { Order, PlaceOrderDto } from './order.js';

@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly workflowClient: WorkflowClient,
  ) {}

  async place(dto: PlaceOrderDto) {
    const total = dto.items.reduce((sum, item) =&gt; sum + item.price * item.quantity, 0);
    const order: Order = {
      id: randomUUID().slice(0, 8),
      userId: dto.userId,
      items: dto.items,
      shipping: dto.shipping ?? 'standard',
      total,
      status: 'placed',
    };

    return this.db.transaction(async (tx) =&gt; {
      await tx.insert(orders).values(order);
      // Same transaction: the fulfilment exists if and only if the order does.
      const fulfilment = await this.workflowClient.start(OrderFulfilmentWorkflow, order, {
        id: fulfilmentId(order.id),
        transaction: tx,
      });
      return { ...order, fulfilment };
    });
  }

  async findOne(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    if (!order) {
      throw new NotFoundException(\`Order \${id} not found.\`);
    }
    return order;
  }

  // ...markDelivered() is added in the next section
}</code></pre>
<p><code>transaction</code>로 저장은 ORM을 넣으면 <code>transaction</code>을 통해 인스턴스를 생성하므로 주문과 함께 커밋하거나 콜백에서 나중에 다시 롤을 해제합니다. worker는 이제는 최상의 인스턴스를 볼 수 있습니다. 이 작업을 진행한 후 다음 설문 조사에서 이 것을 선택합니다. <code>transaction</code>을 통과, 데이터베이스가 아닌, 저장 거부 : <code>start()</code> 옵션이 자체에 쓰기없이, 듀얼는 옵션을 제거를 작성합니다. TypeORM을 통해 <code>transaction</code>의 <code>EntityManager</code>를 통과하고 Prisma, <code>transaction</code> 클라이언트와 함께 데이터베이스의 워크플로우를 유지하십시오. <a href="#/reliability/workflows#keep-workflows-in-your-database">↗ Keep workflows in your database</a></p>
<p>인스턴스 ID는 <code>start()</code> idempotent를 만드는 순서 ID에서 옵니다. 동일한 입력과 동일한 ID를 시작하면 기존 인스턴스를 <code>created: false</code>로 반환하고 다른 입력은 <code>WorkflowIdConflictError</code>를 던집니다. 재조합 작업은 두 번 충전하지 않고 다시 주문할 수 있습니다.</p>
<h3 id="report-its-status">그 상태를 보고합니다.</h3>
<p>컨트롤러 장소 주문 및 보고서는 fulfilment 스탠드:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { WorkflowClient } from '@nestjs/workflows';
import { fulfilmentId } from './order-fulfilment.workflow.js';
import { PlaceOrderDto } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly workflowClient: WorkflowClient,
  ) {}

  @Post()
  place(@Body() dto: PlaceOrderDto) {
    return this.ordersService.place(dto);
  }

  @Get(':id/fulfilment')
  async fulfilment(@Param('id') id: string) {
    const instance = await this.workflowClient.getStatus(fulfilmentId(id), { journal: true });
    if (!instance) {
      throw new NotFoundException(\`Order \${id} not found.\`);
    }
    return {
      status: instance.status,
      stage: instance.customStatus,
      waitingFor: instance.waits.map((wait) =&gt; wait.signal),
      wakeAt: instance.wakeAt === null ? null : new Date(instance.wakeAt).toISOString(),
      steps: Object.fromEntries(instance.journal.map((entry) =&gt; [entry.name, entry.status])),
      error: instance.error?.message ?? null,
    };
  }

  // ...cancel() is added for customer support, below
}</code></pre>
<p><code>getStatus()</code>는 인스턴스를 반환합니다: <code>status</code>, <code>wakeAt</code>, <code>waits</code> 신호를 <code>error</code> 또는 <code>output</code>, <code>journal</code> 옵션과 함께, 모든 단계. 상태는 <code>pending</code>, <code>running</code>, <code>suspended</code>, <code>compensating</code>, <code>completed</code>, <code>failed</code>, <code>cancelled</code> 및 <code>compensation_failed</code>입니다. 각 <code>status</code>는 각 의미와 그것에 대해 무엇을 의미하는지 어떻게 말합니다. endpoint는 작은 보기로 인스턴스를 맵니다. 입력 및 임대 세부 정보가 포함되기 때문에, 원시 인스턴스를 반환하지 마십시오. <a href="#/reliability/workflows#what-each-status-means">↗ What each status means</a></p>
<p>단계는 워크플로에서 온다. <code>ctx.setStatus()</code>는 인스턴스의 사용자 정의 상태를 설정하고, getStatus(() 및 <code>list()</code>가 <code>customStatus</code>로 반환하는 16 KiB의 JSON 값은 다음과 같습니다. 주문이 뜻인지. 순서가 켜져서, 일단 운반대가 배달한 대로 그것을 놓으십시오 (주를 위한 잠에서, 그 후에 검토를 요구하십시오): <a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">↗ Sleep for a week, then ask for a review</a></p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const charge = await ctx.step(
  'charge-payment',
  // ...the charge, as above
);
ctx.setStatus('paid');

await ctx.step(
  'reserve-stock',
  // ...the reservation, as above
);
ctx.setStatus('awaiting-delivery');</code></pre>
<p><code>status</code>는 저널이 아닙니다. 모든 실행은 <code>run()</code>을 재생, 그리고 <code>setStatus()</code> 통화로, 그래서 각 실행은 <code>status</code>을 통해 다시 설정, 루프에서 <code>status</code> 세트는 저널을 성장하지 않습니다. 워크플로우가 다시 읽지 못했습니다. 그래서 결정은 그것에 달려 있습니다. 다음 글과 같이 쓰입니다: 다음 단계가 시작될 때, 인스턴스 파크가 시작될 때 또는 종료될 때. <code>reserve-stock</code>가 재발행을 기다리는 동안 <code>paid</code>를 종료하면 <code>awaiting-delivery</code>가 한 번 캐리어에 인스턴스 파크를 표시합니다. <code>status</code> 워크플로우가 더 이상 변경되지 않는 경우 <code>awaiting-delivery</code>와 같은 취소 주문: <code>status</code>는 무슨 일이 있었는지 알려줍니다. JSON이 아닌 값은 16 KiB보다 JSON으로, <code>TypeError</code>과 인스턴스를 실패하고 <code>undefined</code>은 <code>status</code>을 삭제합니다. 각 서면 변경은 <code>custom-status</code> 이벤트로 방출됩니다.</p>
<h2 id="wait-for-signals-and-timers">신호와 타이머를 기다립니다.</h2>
<h3 id="wait-for-the-delivery-webhook">배달 webhook을 기다리고 있습니다.</h3>
<p>다음으로, 작업 흐름은 캐리어를 기다립니다. webhook과 워크플로는 신호를 공유합니다. 이름과 그 페이로드의 유형은 한 번 정의되므로, 이름을 놓거나 잘못된 모양을 보낼 수 없습니다.</p>
<pre data-lang='typescript title="shipping/carrier-event.ts"'><code>import { WorkflowSignal } from '@nestjs/workflows';

/** The body the carrier POSTs to our webhook. */
export interface CarrierEvent {
  type: 'shipment.in_transit' | 'shipment.delivered' | 'shipment.returned';
  /** The store's order id. */
  reference: string;
  trackingNumber: string;
  occurredAt: string;
}

/** Sent by the webhook, awaited by the fulfilment workflow. The order id is its key. */
export const shipmentDelivered = new WorkflowSignal&lt;CarrierEvent&gt;('shipment.delivered');</code></pre>
<p><code>reserve-stock</code> 이후 <code>run()</code>에 이것을 추가하십시오.</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const delivery = await ctx.waitForSignal('await-delivery', shipmentDelivered, {
  key: order.id,
  timeout: '3d',
});
if (!delivery) {
  ctx.fail(\`Order \${order.id} was not delivered within 3 days.\`);
}</code></pre>
<p><code>waitForSignal()</code>은 대기 및 공원을 기록합니다. 그 상태는 <code>suspended</code> 및 <code>wakeAt</code>이 마감됩니다. 기억, 타이머 또는 노동자는 그 3 일을 위해 붙들지 않습니다. 신호의 탑재량으로 해결되며 <code>CarrierEvent</code>로 입력하거나 <code>null</code>로 한 번의 타임아웃 패스를 전달합니다. <code>ctx.fail()</code>는 인스턴스를 실패하고, 보상은 역방향에서 실행됩니다. 주식이 출시되면 충전은 환불됩니다. <code>match</code> 옵션은 <code>match: (event) =&gt; event.trackingNumber !== ''</code>과 같은 페이로드로 신호를 더 필터링합니다. 모든 재생에서 다시 실행되므로 페이로드의 순수한 기능이어야합니다.</p>
<p>webhook는 전달된 순서로 표시하고 신호를 보냅니다. 두 가지는 새로운 <code>OrdersService.markDelivered()</code> 방법에서, 하나의 거래에서, 그래서 순서의 상태와 신호는 함께 커밋합니다. 그것을 추가하고, 신호의 가져오기:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { shipmentDelivered, type CarrierEvent } from '../shipping/carrier-event.js';

async markDelivered(event: CarrierEvent): Promise&lt;void&gt; {
  await this.db.transaction(async (tx) =&gt; {
    const updated = await tx
      .update(orders)
      .set({ status: 'delivered' })
      .where(eq(orders.id, event.reference))
      .returning({ id: orders.id });
    if (updated.length === 0) {
      throw new NotFoundException(\`Order \${event.reference} not found.\`);
    }
    // The order's new status and the signal commit together.
    await this.workflowClient.signal(shipmentDelivered, event, { key: event.reference, transaction: tx });
  });
}</code></pre>
<p>컨트롤러는 콜백과 손을 덮어줍니다.</p>
<pre data-lang='typescript title="shipping/carrier-webhook.controller"'><code>import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service.js';
import type { CarrierEvent } from './carrier-event.js';

@Controller('webhooks/carrier')
export class CarrierWebhookController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @HttpCode(200)
  async handle(@Body() event: CarrierEvent) {
    // Verify the carrier's signature header before trusting the body.
    if (event.type === 'shipment.delivered') {
      await this.ordersService.markDelivered(event);
    }
    return { received: true };
  }
}</code></pre>
<p><code>signal()</code>는 상관 <code>key</code> 신호와 신호를 저장하고 그 신호와 <code>key</code>를 기다리는 인스턴스를 깨어냅니다. 키는 정확히 일치하므로 주문 <code>id</code>는 다른 쪽을 쫓아서 하나의 주문의 배달을 유지하고 <code>key</code>없이 대기는 신호가 전송됩니다. 신호는 튼튼합니다. 워크플로우가 대기를 계속 넓히기 전에 도착한 웹훅은 여전히 카운트를 도달하고 각 신호는 인스턴스당 한 번에 소비되므로 캐리어의 저장소는 무해합니다. 그들은 여전히 <code>id</code>을 통과하지 않는 한 신호를 저장합니다. 추적 번호 : 동일한 이름과 <code>id</code>의 신호는 한 번 저장되며 반복은 <code>created: false</code>와 함께 첫 번째 <code>signalId</code>을 반환합니다. 마감일이 종료되면 작업자가 실행되지 않은 경우에도 종료 후 기록 된 배달.</p>
<p>컨트롤러는 <code>200</code>을 트랜잭션이 투입된 후만 응답합니다. 주문에 대한 배달 저장소는 <code>404</code>로 롤을 다시 알지 못하며, 뒤에 신호가 없어서 데이터베이스가 실패하면 캐리어가 오류를 얻고 webhook을 다시 전달합니다. 거래에 전송되는 신호는 서로 뒤에, 끝까지, 그래서 그런 거래를 짧은 유지. PostgreSQL에서 거래는 기본 READ COMMITTED 격리를 사용해야 합니다. 저장소는 ran이 ran이 되었지만, 등록된 것을 놓치지 않을 수 있는 엄격한 것을 거부합니다. MySQL에서, 기본 REPEATABLE READ는 작동뿐만 아니라.</p>
<h3 id="wait-for-whichever-comes-first">먼저 오는 것을 기다릴 것.</h3>
<p>캐리어는 항상 전달되지 않습니다. 그것이 할 수 없을 때, 그것은 창고로 소포를 가져와 <code>shipment.returned</code>을보고. 첫 번째 신호에 대한 두 번째 신호를 결정 :</p>
<pre data-lang='typescript title="shipping/carrier-event.ts"'><code>/** Sent by the webhook when the carrier brings the parcel back to the warehouse. The order id is its key. */
export const shipmentReturned = new WorkflowSignal&lt;CarrierEvent&gt;('shipment.returned');</code></pre>
<p>webhook는 납품을 보낼 때 그것을 보냅니다. 새로운 <code>OrdersService.markReturned()</code>는 <code>returned</code>에 순서의 상태를 놓고 <code>markDelivered()</code> 같이 1개의 거래에서 신호를, 보냅니다:</p>
<pre data-lang='typescript title="shipping/carrier-webhook.controller"'><code>if (event.type === 'shipment.returned') {
  await this.ordersService.markReturned(event);
}</code></pre>
<p>워크플로우는 이제 전달을 기다립니다., 반환 또는 3 일, 어느것이 먼저 온다. <code>waitForSignal()</code> 통화를 <code>ctx.waitForAny()</code>로 교체하십시오.</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const outcome = await ctx.waitForAny('await-delivery', {
  delivered: ctx.signalWait(shipmentDelivered, { key: order.id }),
  returned: ctx.signalWait(shipmentReturned, { key: order.id }),
  timedOut: ctx.timer('3d'),
});
if (outcome.key === 'returned') {
  ctx.fail(\`The carrier returned order \${order.id} to the warehouse.\`);
}
if (outcome.key === 'timedOut') {
  ctx.fail(\`Order \${order.id} was not delivered within 3 days.\`);
}
const delivery = outcome.value;</code></pre>
<p><code>ctx.signalWait()</code>과 <code>ctx.timer()</code>는 조건을 설명하고 <code>waitForAny()</code>는 함께 기다립니다. 그것은 예를 한 번 주차, 모든 신호와 함께 대기하고 가장 이른 마감일, 그리고 첫 번째 일어난 상태의 <code>key</code>와 해결 <code>value</code>: 신호의 페이로드, 또는 <code>null</code> 타이머. <code>key</code> 좁은 <code>value</code>를 확인, 그래서 두 체크 <code>delivery</code>이 <code>CarrierEvent</code>입니다. 반환된 소포는 인스턴스를 실패하고 보상은 창고에 돌아 오는 주식을 방출하고, 책임을 환불합니다. 상태 endpoint의 <code>waitingFor</code>는 두 신호가 모두 표시됩니다.</p>
<p>결과는 한 번의 입장으로 전표되어 있으므로, 이후의 실행은 동일한 수상자를 얻습니다. 몇 가지 조건이 한 번에 준비가되면 신호가 일치 한 첫 번째 승리를 기록했습니다. 타이머의 마감일이 카운트되지 않은 후 전송된 신호는 <code>waitForSignal()</code>의 <code>timeout</code> 및 타이머 카운트가 대기가 처음 도달하면됩니다. 승계 신호만 가지고 있습니다. 배송 후 반품이 동일한 인스턴스의 후속에 머물 것입니다. 대신 몇 가지 신호를 기다리려면 <code>Promise.all()</code>과 여러 <code>waitForSignal()</code> 통화를 기다립니다. 각각은 자체적으로 저널링되며 인스턴스 파크가 모두 들어 있습니다. 아이 워크플로우는 상태도 가능하므로, <a href="#/reliability/workflows#start-child-workflows">시작 아이 워크플로우</a>가 표시됩니다.</p>
<h3 id="sleep-for-a-week-then-ask-for-a-review">일주일에 수면을 설명하고, 검토를 요청합니다.</h3>
<p>반환의 점, 튼튼한 타이머 및 마지막 단계의 끝 <code>run()</code>:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>// Point of no return: the parcel arrived, so nothing from here on refunds
// the charge or releases the stock, not a failure and not a cancel.
ctx.commit('delivered');
ctx.setStatus('delivered');

await ctx.sleep('before-review-request', '7d');
await ctx.step('send-review-request', ({ idempotencyKey }) =&gt;
  this.mailService.sendReviewRequest(order, idempotencyKey),
);

return { chargeId: charge.chargeId, trackingNumber: delivery.trackingNumber };</code></pre>
<p><code>ctx.sleep()</code>는 웨이크 업 시간을 저장하고 대기처럼 인스턴스를 주차합니다. 7 일 후, 어떤 노동자가 그것을 다시 시작합니다 : 결코 일찍, 일반적으로 마감의 오염 간격 내에서. <code>run()</code>는 <code>charge-payment</code>과 <code>await-delivery</code>가 수록된 값들을 반환합니다. <code>charge</code>와 <code>delivery</code>는 일주일에 한 번에 걸쳐 범위에 있습니다. 지연된 작업은 계속 당신을 줄 수 없습니다. <code>until</code>을 대신하면 <code>until</code>, <code>Date</code> 또는 epoch milliseconds와 객체를 전달하여 <code>ctx.now()</code>와 같은 저널 값에서 계산됩니다.</p>
<p><code>ctx.commit()</code>는 반환의 포인트를 표시합니다. 소포가 <code>delivered</code>되면, 충전을 환불하면, 다음 일이 발생합니다. <code>commit()</code>는 지금까지 등록 된 보상을 버려. 리뷰가 이메일로 실패하면, 인스턴스는 <code>failed</code>로 끝나는 단계의 오류, 아무것도 환불 또는 해제됩니다. 이 지점에서 취소하지 않는 것은 아무것도. <code>commit()</code> 등록 보상 후 단계만 실행할 수 있습니다. 커밋 포인트는 그 이름 아래에서 저널링되므로 단계와 같은 재생을 하고, 상태 엔드포인트는 <code>delivered</code>로 표시됩니다.</p>
<h3 id="time-out-the-whole-workflow">전체 작업 흐름에서 시간</h3>
<p>대기의 <code>timeout</code>는 한 대기를 경계하고, 단계 <code>timeout</code>는 시도합니다. 전체 인스턴스를 바인딩하려면 워크플로를 실행 <code>timeout</code>:</p>
<pre data-lang="typescript"><code>@Workflow('order-fulfilment', { timeout: '30d' })</code></pre>
<p><code>deadline</code>은 인스턴스의 시작 플러스 <code>timeout</code>, 인스턴스에 저장 <code>deadline</code>, 그래서 그것은 다시 시작과 배포를 걸쳐 보유, 그리고 공원 인스턴스는 수면 또는 대기가 나중에 종료 될 때 그것을 위해 깨어. 일단 패스하면 다음 <code>ctx</code> 통화 (첫 번째 실행되는 단계), 보상 실행되고 <code>WorkflowTimeoutError</code>로 <code>failed</code>로 종료됩니다. 보상은 <code>deadline</code>에 의해 경계가 없습니다. 대기는 3 일 후에 일어나고 잠은 7, 그래서 30 일이 안전 그물입니다. <code>start()</code>는 <code>timeout</code> 옵션도 가지고 있으며, 그 인스턴스의 데코레이터를 무시합니다.</p>
<h2 id="cancel-and-operate-workflows">취소 및 작업 흐름을 작동</h2>
<h3 id="let-customer-support-cancel-an-order">고객이 주문을 취소 할 수 있도록</h3>
<p><code>cancel()</code> 경로 <code>OrdersController</code>, <code>ConflictException</code> 및 <code>HttpCode</code>를 <code>@nestjs/common</code> 가져 오기로 추가하십시오. <code>OrdersService.markCancelled()</code>는 주문의 상태를 설정합니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>// Customer support only: protect it with your staff guard.
@Post(':id/cancel')
@HttpCode(202)
async cancel(@Param('id') id: string, @Body('reason') reason: string) {
  const order = await this.ordersService.findOne(id);
  if (order.status === 'delivered') {
    throw new ConflictException(\`Order \${id} was delivered. Start a return instead.\`);
  }
  // accepted is false if the fulfilment already ended or was already cancelled.
  const { accepted } = await this.workflowClient.cancel(fulfilmentId(id), reason);
  if (accepted) {
    await this.ordersService.markCancelled(id);
  }
  return { accepted };
}</code></pre>
<p><code>cancel()</code>는 플래그를 설정합니다. 한 번에 주차 된 인스턴스가 발생합니다. 실행하는 것은 현재 단계의 끝을 하자 그리고 다음 <code>ctx</code> 통화에서 중지. (다른 프로세스에서 실행 인스턴스는 다음 임대 갱신에 플래그를 통지, <code>leaseDuration</code>의 세 내에서.) 어느 방법, 완료된 단계의 보상은 역방향에서 실행, 그리고 인스턴스는 <code>cancelled</code>로 오류 메시지로. <code>cancel()</code>는 <code>accepted</code> 플래그를 가진 인스턴스를 반환합니다. 이미 완료되거나 실패했을 때 <code>false</code>입니다. 실패를 이미 컴파일하거나 취소 또는 종료가 이미 요청되었을 때. 두 번째 취소는 아무것도 변경, 그리고 첫 번째 이유는 유지.</p>
<p>캐리어가 배달을보고되면, 경로 답변 <code>409</code>, 지원이 대신 반환을 시작해야한다. 작업 흐름은 그 체크에 의존하지 않습니다. <code>ctx.commit('delivered')</code>가 검토 요청을 중지하고 아무것도 환불 한 후 도달 취소. 배송을 소모하기 전에 취소하면 여전히 환불이 되지 않아 반품이 되지 않습니다.</p>
<h3 id="what-each-status-means">각 상태의 의미</h3>
<p>인스턴스의 <code>status</code>은 무엇을하고 있는지, 그리고 당신이 필요로하는지 말한다:</p>
<table>
<thead>
<tr>
<th>상태</th>
<th>그것이 무엇을 의미하는지</th>
<th>무엇을 할 것인가.</th>
</tr>
</thead>
<tbody><tr>
<td><code>pending</code></td>
<td>시작, 아직 노동자에 의해 주장. <code>pending</code> 유지 한 것은 비율 제한 창에 통화 슬롯 또는 룸에 대한 대기, 또는 버전의 실행 노동자 등록</td>
<td>제한이 없는 경우도 없습니다. 그렇지 않으면 그 버전으로 worker를 배포하거나 인스턴스를 삭제합니다.</td>
</tr>
<tr>
<td><code>running</code></td>
<td>리스너가 임대를 맡고 실행합니다.</td>
<td>아무것도. <code>cancel()</code>은 다음 <code>ctx</code> 통화에서 중지, 및 <code>terminate()</code>는 보상없이</td>
</tr>
<tr>
<td><code>suspended</code></td>
<td>수면에 주차, 대기 또는 재기의 backoff, <code>wakeAt</code> 또는 신호까지</td>
<td>아무것도 설명합니다. 신호 또는 <code>cancel()</code>는 그것을 깨어.</td>
</tr>
<tr>
<td><code>compensating</code></td>
<td>실패 또는 취소 후 완료된 단계를 취소</td>
<td>아무것도: <code>failed</code>, <code>cancelled</code> 또는 <code>compensation_failed</code>로 끝납니다. <code>terminate()</code>는 undo를 멈추습니다</td>
</tr>
<tr>
<td><code>completed</code></td>
<td><code>run()</code>의 결과와 Done을 <code>output</code>로</td>
<td>아무것도 설명합니다, 보존까지 그것을 뿌립니다.</td>
</tr>
<tr>
<td><code>cancelled</code></td>
<td>취소, 보상 후 랜, 또는 그(것)들 없이 종결 (<code>error.name</code>는 <code>WorkflowTerminatedError</code>). <code>error.message</code>는 이유입니다</td>
<td>아무것도 설명합니다, 보존까지 그것을 뿌립니다.</td>
</tr>
<tr>
<td><code>failed</code></td>
<td>단계가 포기, <code>ctx.fail()</code>는 호출되었다, 런 타임 아웃 통과 또는 저널은 그 한계를 명중, 그리고 그 보상은 ran. 또는 정의 오류는 재플레이를 파기하고, 보상하지 않고 실패</td>
<td>보상이 없다면 원인을 고치고 재시동합니다. 그렇지 않으면 완료된 단계는 undone이었습니다.</td>
</tr>
<tr>
<td><code>compensation_failed</code></td>
<td>undo는 반도를 포기했다. <code>error</code>은 <code>error.compensation</code>로 보상의 자신의 <code>error</code>과 함께 원래의 실패입니다</td>
<td>원인을 고치는 창고 API와 같은 아래로, 그리고 그것을 재발. 또는 손으로 undo를 완료하고 인스턴스를 삭제</td>
</tr>
</tbody></table>
<h3 id="retry-delete-or-terminate">Retry, delete 또는 종결</h3>
<p><code>WorkflowClient</code>은 테이블의 마지막 열에 대한 행동을 가지고 있습니다. 직원 전용 경로 또는 스크립트에서 호출 :</p>
<pre data-lang="typescript"><code>await this.workflowClient.retry(fulfilmentId(orderId));
await this.workflowClient.delete(fulfilmentId(orderId));
await this.workflowClient.terminate(fulfilmentId(orderId), 'Refunded by hand after a chargeback.');</code></pre>
<ul>
<li><strong>retry()</strong>은 <code>failed</code> 인스턴스를 다시 실행합니다. 이 문서는 완료된 단계가 결과를 반환하며, 그 시도를 다시 얻을 수 있고 수면을 기다리는 경우를 기다립니다. 다시 재생이 한 번 재생되는 배포판은 고정 코드 실행을 다시합니다. resuming이 undone 작업에 구축되기 때문에 보상이 ran이라는 인스턴스를 거부합니다. 대신 새로운 인스턴스를 시작합니다. <code>timeout</code>가 실행된 경우, <code>timeout</code> 옵션(현재) 또는 <code>false</code> 옵션으로 새로운 것을 필요로 합니다. <code>compensation_failed</code> 인스턴스는 다시 완료하지 않은 보상을 실행하고, 각 시도를 다시 완료하고, <code>failed</code> 또는 <code>cancelled</code>을 가지고 종료합니다.</li>
<li><strong>delete()</strong>은 그 저널로 완성된 인스턴스를 제거합니다. unfinished one needs the <code>force</code> option, and goes without running its rewards: use it for the 인스턴스 no worker can run any more, 같은 하나의 버전은 더 이상 배포하지 않습니다.</li>
<li><strong>cancel()</strong>, 위와 같이, 여전히 실행되는 인스턴스를 중지하고 보상을 실행합니다.</li>
<li><strong>terminate()</strong>은 보상을 실행하지 않고 인스턴스를 중지합니다. 즉, 취소가 안되거나 실행되지 않을 경우, 주문 지원과 같은 것은 이미 손으로 환불되었습니다. parked 인스턴스는 다음 <code>ctx</code> 통화에서 실행 한 번에 중지하고 보상이 실행된 후 하나를 보상합니다. <code>cancelled</code>로 끝나고 <code>WorkflowTerminatedError</code>로 메시지가 아닌 <code>Terminated.</code>가 됩니다. <code>cancel()</code>이 너무 뒤로 허용되며, 교체가 가능하며 <code>cancel()</code>이 거부됩니다. 그 아이들은 <code>parentClose</code>을 어떤 끝으로 가져갑니다.</li>
</ul>
<p><code>retry()</code>과 <code>delete()</code>는 <code>WorkflowStateError</code>를 던지고 <code>status</code>는 <code>409</code>이며, <code>status</code>는 의미가 없게 되고, 또 다른 변화가 인스턴스에 따라 달라집니다. 재량은 <code>$retry:1</code>, <code>$retry:2</code> 등으로 저널을 받았고 <code>status</code>와 오류가 재조정되고, <code>workflow-retried</code> 및 <code>workflow-deleted</code>로 두 행동이 방출됩니다.</p>
<h3 id="purge-finished-instances">Purge가 완료된 인스턴스</h3>
<p>완료된 인스턴스는, 그들의 저널과 함께, 당신은 그들을 뿌릴 때까지. <code>purge()</code>는 <code>olderThan</code> 옵션보다 더 오래 완료 한 것을 삭제하고, 시간에 배치, 신호는 더 이상 걸릴 수 없습니다. 인스턴스는 시작된 후만 전송되는 신호만, 일단 모든 unfinished 인스턴스가 신호 후에 시작되고, 신호는 <code>olderThan</code> 보다는 더 오래된, 갑니다; 최신 신호는 항상 체재합니다. <code>compensation_failed</code> 인스턴스는 사람을 기다립니다. 그래서 <code>status</code> 옵션에서 목록으로 만 추적됩니다. <code>@nestjs/schedule</code> 및 <code>@OnOneInstance()</code>에서 <code>@Cron()</code>와 <a href="#/reliability/locks">@nestjs/locks</a>에서 애플리케이션의 한 인스턴스에 매일 밤을 실행하십시오.</p>
<pre data-lang="typescript"><code>@Injectable()
export class WorkflowRetentionJob {
  constructor(private readonly workflowClient: WorkflowClient) {}

  @Cron('30 3 * * *')
  @OnOneInstance({ key: 'workflows:purge' })
  async purge() {
    return this.workflowClient.purge({ olderThan: '30d' });
  }
}</code></pre>
<p><code>purge()</code>은 <code>instances</code> 및 <code>signals</code>의 수와 함께 삭제 및 종료된 속도 제한 창의 (<code>rateLimits</code>)를 해결합니다. 신호가 저장되기 때문에 신호가 저장될 때 신호의 <code>id</code> deduplicates, 그래서 당신의 운반대 webhook retries와 같은 어떤 sender's redelivery 창 보다는 <code>olderThan</code>를 더 긴 지킵니다.</p>
<h2 id="limits-children-and-batch-work">제한, 어린이 및 배치 작업</h2>
<h3 id="limit-how-many-run-at-once">한 번에 몇 번 실행하는 방법을 제한합니다.</h3>
<p>worker는 모든 due 인스턴스를 실행합니다. 세 가지 옵션은 어떤 실행을 결정하고, 어떤 순서에서, 모든 노동자의 맞은편에: concurrency limit, 속도 제한 및 우선. fulfilment는 <code>@Workflow()</code>에서 첫번째 2를 놓습니다:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>@Workflow('order-fulfilment', {
  // One execution per customer at a time, so two of their orders never charge their card at once.
  concurrency: { limit: 1, key: (order: Order) =&gt; order.userId },
  // Each execution sends the payment provider one request at most: a charge, or a refund.
  rateLimit: { max: 10, duration: '1s' },
})</code></pre>
<p><strong>Concurrency.</strong> <code>concurrency</code> 캡은 한 번에 실행되는 많은 인스턴스가 작동하는지 확인합니다. 작업 흐름에 대한 <code>limit</code> 또는 <code>key</code> 당 <code>limit</code>는 <code>key</code> 기능으로, 여기에서 고객의 ID입니다. 배열은 각각 하나씩 걸립니다. 예를 들어, 실행이 실행되는 동안 슬롯을 보유, 보상 포함, 그것은 수면 또는 대기 중: <code>limit</code>는 단계 호출을 보호, 그리고 일 동안 주차 주문은 아무도를 보유. 한 번에 무료로 슬롯을 충돌하는 과정이 만료됩니다. <code>limit</code>가 발생하고 슬롯을 기다리는 지 여부, 가장 과도한 첫 번째, 전체 <code>key</code>가 지나서 통과되므로 바쁜 고객은 다른 주문이 다시 열지 않습니다. <code>key</code>는 인스턴스가 시작될 때 입력에서 계산되며 <code>start()</code>의 <code>concurrencyKey</code> 옵션은 <code>limit</code>가 <code>key</code>를 가지고 있는 워크플로우를 위해 다른 것을 설정합니다.</p>
<p>rate limits. <code>rateLimit</code> caps how many performs start per window: <code>max</code> per period for the 워크플로우, 또는 <code>key</code> with <code>key</code> function, which <code>start()</code>'s <code>rateLimitKey</code> option overrides. 모든 실행 수, 첫 번째 하나와 각 재개 후 수면, 신호, 재개의 백 오프 또는 취소, 각 제한 보호에 어떤 호출 할 수 있기 때문에. fulfilment는 지불 프로바이더에게 1개의 요구에 한 실행 당 대부분의, 이렇게 이 모자 그것의 요구, 그리고 아무도를 역시 보내는 실행을 보냅니다. 창은 이전 한 끝이 끝난 후 첫 번째 실행으로 열고 닫을 때까지 최대 실행을 인정하므로 두 창이 다시 한 번 최대 한 번 인정 할 수 있습니다. 결제 프로바이더는 20 요청을 두 번째로 허용 : 10을 허용한다.</p>
<p><strong>Priorities.</strong> <code>start()</code>의 <code>priority</code> 옵션은 먼저 주장하는 것을 결정합니다. 가장 낮은 <code>priority</code>, 그 다음 가장 과다. 1에서 2,097,151로 정수를 얻고, 모든 우선순위가 아닌 인스턴스가 시작되었습니다. 급행 순서는 첫째로 갑니다:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>const fulfilment = await this.workflowClient.start(OrderFulfilmentWorkflow, order, {
  id: fulfilmentId(order.id),
  transaction: tx,
  // Lower runs first: express orders before standard ones.
  priority: order.shipping === 'express' ? 1 : 2,
});</code></pre>
<p>우선순위가 없는 경우, 한 번 주문이 하나가 되면 다른 작업이 진행되어야 합니다. 송장 배치의 일정은 일정에 실행된 작업 흐름에서 10을 제공합니다. 예를 들어, 모든 실행에 대한 우선 순위를 유지하고, 아이들은 부모의 상속을받습니다. 우선 순위는 엄격합니다: 급행 순서의 꾸준한 시내는 표준 ones를 뒤 붙듭니다. <code>@StartOn()</code>은 CQRS 쇼와 같은 옵션을 갖는다. <a href="#/reliability/workflows#run-workflows-on-a-schedule">↗ Run workflows on a schedule</a> <a href="#/reliability/workflows#with-cqrs">↗ With CQRS</a></p>
<p>제한은 워크플로의 가장 높은 등록 버전에서 와서 모든 버전에 적용, 각 프로세스는 코드를 제한 적용, 그래서 모든 곳에서 변경을 배치. 클레임은 제한이 허용되지 않고, 순간에 더 적은을 인정 할 수 있습니다 : 동시에 직원은 짧은 창을 채우기 위해 몇 가지 오염을 취할 수 있으며, 통화 키와 속도 제한 키 모두 함께 다음 청구를 기다리는 데 필요한 핵심 패스를 통해 후보자. Claims는 또한 <code>wake_at</code>의 인덱스가 줄어들지 않는 우선순위로 인해 인스턴스를 정렬합니다. 예를 들어, 큰 백로로 눈에 띄는 경우가 적습니다. <code>drain()</code>는 아무 것도 남을 때 멈추지 않습니다.</p>
<h3 id="start-child-workflows">시작 아이 워크플로우</h3>
<p>배송 성장 : 캐리어의 픽업 예약, 주문이 undone 인 경우 취소, 그 다음 배달 또는 반품을 기다립니다. 자체의 과정이며, 자신의 단계, retries 및 상태와 함께, 그래서 자신의 작업 흐름을 제공, 그리고 fulfilment의 아이로 실행:</p>
<pre data-lang='typescript title="shipping/shipment.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner } from '@nestjs/workflows';
import type { Order } from '../orders/order.js';
import { shipmentDelivered, shipmentReturned, type CarrierEvent } from './carrier-event.js';
import { CarrierClient } from './carrier.client.js';

/** Books the carrier's pickup, and waits for the delivery: a child of the order's fulfilment. */
@Workflow('shipment')
export class ShipmentWorkflow implements WorkflowRunner&lt;Order, CarrierEvent&gt; {
  constructor(private readonly carrierClient: CarrierClient) {}

  async run(ctx: WorkflowContext, order: Order): Promise&lt;CarrierEvent&gt; {
    await ctx.step(
      'book-pickup',
      ({ idempotencyKey }) =&gt; this.carrierClient.bookPickup(order, idempotencyKey),
      { compensate: ({ pickupId }) =&gt; this.carrierClient.cancelPickup(pickupId) },
    );

    const outcome = await ctx.waitForAny('await-delivery', {
      delivered: ctx.signalWait(shipmentDelivered, { key: order.id }),
      returned: ctx.signalWait(shipmentReturned, { key: order.id }),
      timedOut: ctx.timer('3d'),
    });
    if (outcome.key === 'returned') {
      ctx.fail(\`The carrier returned order \${order.id} to the warehouse.\`);
    }
    if (outcome.key === 'timedOut') {
      ctx.fail(\`Order \${order.id} was not delivered within 3 days.\`);
    }
    return outcome.value;
  }
}</code></pre>
<p><code>CarrierClient</code>은 캐리어의 예약 API에 대한 스탠드 인이며, 지불 프로바이더와 마찬가지로 첫 번째 예약과 반복 된 idempotency 키에 응답합니다. fulfilment에서, 아이는 대기의 장소를 가지고:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>// Starts the shipment, and waits for it to end: its delivery, or a ChildWorkflowFailedError.
const delivery = await ctx.executeChild(ShipmentWorkflow, order);</code></pre>
<p><code>ShipmentWorkflow</code> 및 <code>CarrierClient</code>를 프로바이더와 같이 fulfilment 옆에 등록하십시오. 운반대의 webhook는 변화하지 않습니다: 그것은 순서의 ID를 신호하고, 선적은 지금 그(것)들을 대기합니다.</p>
<ul>
<li><strong>ctx.executeChild()</strong>는 아이를 시작하고 그 끝에 기다립니다. 둘 다 저널링, <code>$child:&lt;id&gt;</code> 및 <code>$result:&lt;id&gt;</code>, 그래서 다시 재생은 다른 시작 대신 동일한 아이를 다시 얻을, 그리고 그 사이에 fulfilment 공원. <code>ctx.startChild()</code>는 단지 그것을 시작하고, 손잡이를 반환합니다: 그것의 <code>result()</code>는 아이를 기다립니다, 그리고 손잡이는 <code>waitForAny()</code>의 상태, 타이머 또는 신호에 대하여 아이를 경주하기 위하여 입니다.</li>
<li><strong>Ids.</strong> 아이의 <code>id</code>는 부모의 <code>id</code>에 기본적으로, 워크플로우의 이름과 <code>order-71e1973d/shipment#1</code>과 같은 이 실행에서 그 워크플로의 어린이의 수를 나타냅니다. 아이들이 병렬 지점에서 시작하면 <code>id</code> 옵션이 데이터를 통해 파생되었으므로 다시 플레이 할 수 있으므로 다른 주문에 도달 할 수 있으므로 각 것을 찾으십시오.</li>
<li><strong>Failures.</strong> 아이가 실패하면 취소되거나 종료되면 <code>executeChild()</code>는 <code>ChildWorkflowFailedError</code>를 <code>status</code>로 던져 <code>cause</code>로 오류가 발생했습니다. 왼쪽 손상, 그것은 오류와 같은 fulfilment 실패 : 반환 소포는 선적 실패, 누가 그것의 예약을 취소, 그리고 그 보상은, 그 보상은 책임을 환불하고 주식을 해제. 다른 항공사와 같은 다른 것을 시도하려고합니다.</li>
<li><strong>parentClose</strong>은 부모가 종료되거나 보상을 시작할 때 여전히 실행되는 어린이에게 어떻게 발생했는지 결정합니다. <code>'cancel'</code>, 기본, 취소 및 보상은 실행되지 않습니다. <code>'terminate'</code>는 그없이 중지합니다. <code>'abandon'</code>는 실행을 나타냅니다. 배송은 배송료가 부과될 때, 배송료는 환불되지 않습니다.</li>
<li>아이는 <code>startChild()</code>이 하나가 얻지 않는 한 부모의 우선 순위를 상속하고 <code>concurrencyKey</code> 및 <code>rateLimitKey</code> 옵션이 <code>start()</code>이됩니다. <code>getStatus()</code> 옵션은 <code>children</code> 옵션이 <code>children</code>, <code>parentId</code>, <code>list()</code> 페이지와 각각을 <code>parentId</code>로 나열합니다.</li>
</ul>
<h3 id="long-running-steps">긴 실행 단계</h3>
<p>단계는 시간 동안 실행할 수 있습니다. 실행하는 동안, 노동자는 배경에 임대를 갱신 유지. 긴 일괄 작업에 대해 체크 포인트 진행을 통해 충돌이 0에서 작업을 다시 시작하지 않습니다. 여기에 매달 일괄 처리는 한 번에 청구서를 렌더링합니다.</p>
<pre data-lang='typescript title="invoices/invoice-batch.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner, type WorkflowStepContext } from '@nestjs/workflows';
import { InvoicesService } from './invoices.service.js';

interface Checkpoint {
  cursor: number | null;
  rendered: number;
}

@Workflow('invoice-batch')
export class InvoiceBatchWorkflow implements WorkflowRunner&lt;{ month: string }, { rendered: number }&gt; {
  constructor(private readonly invoicesService: InvoicesService) {}

  async run(ctx: WorkflowContext, { month }: { month: string }) {
    return ctx.step(
      'render-invoices',
      async ({ progress, heartbeat, signal }: WorkflowStepContext&lt;Checkpoint&gt;) =&gt; {
        // After a crash, the next attempt starts from the last checkpoint.
        let { cursor, rendered } = progress ?? { cursor: 0, rendered: 0 };
        while (cursor !== null) {
          const page = await this.invoicesService.renderPage(month, cursor, signal);
          cursor = page.nextCursor;
          rendered += page.rendered;
          await heartbeat({ cursor, rendered });
        }
        return { rendered };
      },
      { heartbeatTimeout: '2m' },
    );
  }
}</code></pre>
<ul>
<li><code>heartbeat(progress)</code>은 저널에 체크포인트를 작성합니다. 시도가 죽으면 다음 사람이 <code>progress</code>로받습니다. <code>WorkflowStepContext&lt;Checkpoint&gt;</code> 유형 모두로 매개 변수를 주석으로 변환합니다. 비행중인 페이지는 다시 렌더링되므로 <code>renderPage()</code>는 부과보다는 과잉해야 합니다.</li>
<li><code>heartbeatTimeout</code>은 <code>heartbeat()</code>를 호출하는 시도를 실패, 한 번은 걸려 소켓에 붙어, 프로세스가 여전히 살아있다. <code>timeout</code> 옵션 캡은 시도의 총 지속 시간을 캡.</li>
<li><code>signal</code>은 잃어버린 임대 및 그 타임 아웃에 폐쇄에 낙관됩니다. I / O로 전달하십시오.</li>
</ul>
<p>일정은, 아래, 매달 배치를 시작합니다. 작업이 자신의 프로세스에 속할 때, PDF 렌더링기의 풀과 같은, 단계에서 <a href="#/application/queues">BullMQ</a> 큐에 손을, 그리고 신호를 다시보고 작업을 기다립니다. 작업 ID는 단계 <code>idempotencyKey</code>이므로, 검색 단계는 두 번 허용하지 않습니다.</p>
<pre data-lang="typescript"><code>await ctx.step('enqueue-render', async ({ idempotencyKey }) =&gt; {
  await this.invoicesQueue.add('render', { month }, { jobId: idempotencyKey });
});
const rendered = await ctx.waitForSignal('await-render', invoicesRendered, { key: month, timeout: '6h' });</code></pre>
<p>queue의 프로세서는 작업이 수행 될 때 다시보고 :</p>
<pre data-lang="typescript"><code>await this.workflowClient.signal(invoicesRendered, result, { key: job.data.month, id: job.id });</code></pre>
<p><code>id</code>은 BullMQ가 다시 작업을 실행할 때 신호를 저장하고 워크플로우가 대기를 계속 횟수에 도달하기 전에 완료하는 작업이 내구성이 높기 때문에.</p>
<h3 id="run-workflows-on-a-schedule">일정에 작업 흐름</h3>
<p>청구서는 매월 1 일에 발생한다. 배치를 시작하면서 커런스 작업을 시작하면 워크플로우에 일정을 선언한다.</p>
<pre data-lang='typescript title="invoices/invoice-batch.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner, type WorkflowStepContext } from '@nestjs/workflows';

/** The month before the one \`at\` falls in, in UTC ('2026-09' in October 2026): 02:00 on the 1st in New York is the 1st in UTC too. */
const lastMonth = (at: number) =&gt; new Date(new Date(at).setUTCDate(0)).toISOString().slice(0, 7);

@Workflow('invoice-batch', {
  schedules: [
    {
      id: 'monthly-invoices',
      // At 02:00 on the 1st of every month, in the store's time zone: last month's invoices.
      cron: '0 2 1 * *',
      tz: 'America/New_York',
      // A deploy or an outage at 02:00 delays the batch instead of skipping a month.
      missed: 'once',
      // After the orders (express 1, standard 2): without a priority, it would go before them.
      priority: 10,
      input: ({ at }) =&gt; ({ month: lastMonth(at) }),
    },
  ],
})
export class InvoiceBatchWorkflow implements WorkflowRunner&lt;{ month: string }, { rendered: number }&gt; {
  // ...as before
}</code></pre>
<p>코드가 일정을 시작하면 발생을 결정하는 모든 작업자는 하나 개의 인스턴스를 시작하지만 많은 근로자가 있습니다. 즉, 일정의 ID와 발생 시간이며 월 - 인보이스 @2026-10-01T06:00:00.000Z와 같은 발생합니다. 입력 함수는 발생, 그 일정의 ID와 그 시간을 수신, 그래서 예를 들면, <code>ctx.schedule</code>, 예를 들어 <code>null</code>은 그렇지 않으면 시작.</p>
<ul>
<li><strong>When.</strong> <code>cron</code>는 5개의 필드를 가지고, 또는 6 초를 가진 첫번째, <code>every</code> 고정 간격, 그리고 <code>rrule</code> RFC 5545 재발 규칙을 가지고 갑니다. 시간은 <code>tz</code>, UTC의 시간이며, 배치는 시계가 변경된 후 뉴욕에서 02:00로 시작합니다. 시계가 돌아갈 때, 두 번 실행하는 현지 시간, 첫 번째 시간, 그래서 시간 일정은 반복 시간의 두 번째 패스를 건너. 그들이 앞으로 갈 때, 여전히 실행되지 않는 시간이, 시계가 점프만큼 나중에 : 02:30 03:30에서 실행. <code>every</code>는 <code>tz</code>가 없습니다. 시간대가 고정된 간격을 반복합니다. <code>startAt</code>, <code>endAt</code> 및 <code>limit</code> 일정을 경계합니다.</li>
<li><strong>missed</strong>은 작업자가 시작되지 않았던 일이 발생한다고 말합니다. 배포 또는 아웃리지 중. <code>'skip'</code>, 기본, 작업자가 시간의 분 안에 발견하는 경우에만 시작; <code>'once'</code>는 그들의 최신을 시작합니다; <code>'all'</code>는 그들 각각을 시작, 대부분의 최신 100, 그리고 <code>overlap: 'allow'</code>를 필요로 합니다. 발생하면 <code>schedule-skipped</code> 이벤트에서 패스가 표시됩니다.</li>
<li><strong>overlap</strong>은 발생이 발생하는 것을 말한다. 예를 들어 일정이 시작되지 않는 경우 : <code>'skip'</code>, 기본, <code>schedule-skipped</code> 이벤트와 함께 전달; <code>'allow'</code>는 어쨌든 시작; <code>'cancel-previous'</code>는 실행을 취소; <code>'buffer-one'</code>는 한 번 실행을 시작합니다.</li>
</ul>
<p>선언 된 일정은 코드에 속하며, 롤링 배포가 이전과 새로운 코드 측면을 사이드로 실행하는 동안. 각 프로세스는 작업자가 실행되는 동안 각 분마다 워크플로가 선언될 때 일정을 저장합니다. 프로세스는 다른 프로세스가 확인하는 동안 일정을 나타낸다. 자체 코드가 선언하지 않거나 워크플로우의 새로운 버전이 다르게 선언하면 됩니다. 프로세스가 5분 동안 확인되지 않은 경우, 프로세스는 일정을 선언하지 않는 일정을 삭제하고 일정의 워크플로를 실행하지 않고, 다른 선언을 자체로 대체합니다. 그래서 중간-롤 아웃을 다시 시작 하는 오래된 포드는 혼자 새로운 코드 추가 또는 새로운 버전 변경, 배포가 중단 된 이전 코드의 마지막 프로세스 후 약 5 분 정도 이동 하는 일정, 또한 배포가 워크플로를 제거할 때, 그리고 롤백 오래된 선언을 다시 가져옵니다.</p>
<p>다른 워크플로우의 작업자와 같은 동일한 데이터베이스에 다른 코드의 프로세스도, 또한 일정을 삭제할 때 코드가 5 분 동안 실행을 선언, 그 노동자가 0에 스케일. 코드가 시작된대로 다시 저장하는 다음 프로세스, 그리고 일정은 다음 발생으로부터 시작, 불투명, 그것의 실행과 함께 0.</p>
<p><code>WorkflowClient.schedules</code>, <code>WorkflowSchedules</code>로 주입 가능, <code>at</code> 실행 시간 일정을 처리합니다. <code>trigger('monthly-invoices')</code>는 <code>overlap</code>가 말하고 일정이 일시적으로 일시적으로 일시적 인 동안 <code>at</code>가 발생했습니다. <code>pause()</code>는 <code>resume()</code>까지 발생을 중지합니다. 처음 시작하면 다시 시작하십시오. <code>preview()</code>은 다음 발생을 반환, epoch milliseconds, 및 <code>get()</code> 및 <code>list()</code> 일정을 읽습니다. 고객이 하나씩 코드가 아닌 일정은 <code>upsert()</code>, <code>remove()</code>로 저장되며, 실행된 인스턴스를 남겨두는 경우를 삭제합니다.</p>
<pre data-lang="typescript"><code>await this.workflowClient.schedules.upsert(\`reorder-reminder-\${user.id}\`, {
  workflow: ReorderReminderWorkflow,
  // Every 4 weeks, on Saturdays at 09:00 in the customer's time zone
  rrule: 'FREQ=WEEKLY;INTERVAL=4;BYDAY=SA;BYHOUR=9;BYMINUTE=0',
  tz: user.timeZone,
  input: { userId: user.id },
});</code></pre>
<p><code>upsert()</code> 및 <code>remove()</code>는 선언 된 일정을 거부합니다. 이는 코드에 변경됩니다.</p>
<h3 id="wait-for-a-result">결과에 대한 기대</h3>
<p>대부분의 콜러는 워크플로를 시작하고 이동합니다. 일부에는 그 결과가 필요합니다. 월 청구서를 원하신다면, 일정 전에 해당 경로로 호출하여 렌더링하고 카운트에 대한 답변을 호출합니다. <code>startAndWait()</code>은 인스턴스를 시작하고 그에 대한 대기를 시작합니다.</p>
<pre data-lang='typescript title="invoices/invoices.controller"'><code>import { Controller, HttpCode, Param, Post, Res } from '@nestjs/common';
import { WorkflowClient, WorkflowResultTimeoutError } from '@nestjs/workflows';
import type { Response } from 'express';
import { InvoiceBatchWorkflow } from './invoice-batch.workflow.js';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly workflowClient: WorkflowClient) {}

  // Accounting only: protect it with your staff guard.
  @Post(':month')
  @HttpCode(200)
  async render(@Param('month') month: string, @Res({ passthrough: true }) response: Response) {
    try {
      // One batch per month: calling again, while it runs or after it ended, waits for the same one.
      return await this.workflowClient.startAndWait(InvoiceBatchWorkflow, { month }, { id: \`invoices-\${month}\` }, { timeout: '30s' });
    } catch (error) {
      if (!(error instanceof WorkflowResultTimeoutError)) {
        throw error;
      }
      // The batch keeps running: answer now, and let the accountant call again later.
      response.status(202);
      return { rendering: true };
    }
  }
}</code></pre>
<ul>
<li><code>startAndWait()</code>은 <code>start()</code>, <code>result()</code>이며, 그 출력을 종료하고 해결합니다. 예를 들어 이미 가지고있는 id를 들어, 그 것을 기다릴 수 있으므로, 다시 경로 호출을하면 일괄 실행 또는 종료 후, 동일한 배치를 가져옵니다. 대기의 옵션은 네 번째 인가져오기니다. 세 번째 <code>timeout</code>는 인스턴스의 실행 <code>timeout</code>를 유지합니다.</li>
<li>대기의 <code>timeout</code>을 지나서 모듈의 시계보다 벽시 시간에, <code>WorkflowResultTimeoutError</code>로 거부하고, 인스턴스가 실행되도록합니다. 경로 답변 <code>202</code>. <code>signal</code> 옵션은 콜러가 멀리 갈 때 낙관 될 때 기다립니다.</li>
<li>종료시, 노동자가 <code>shutdownTimeout</code>까지 실행 단계를 완료하는 동안 대기는 지속됩니다. 따라서 그 결과와 여전히 답변을 종료하는 인스턴스입니다. 그런 다음 <code>Error</code>를 다시 거부합니다. Nest가 HTTP 서버를 닫고 한 번에 경로 답변을 한 번에 <code>500</code>로 유지하면서 종료를 <code>timeout</code>로 유지하십시오.</li>
<li>실패한 경우, <code>WorkflowFailedError</code>로 취소 또는 종료된 거부가 <code>status</code>가 종료된 것과 <code>cause</code>가 오류가 있는 것을 말합니다. 여기에 <code>500</code>가 있습니다.</li>
<li><code>result()</code>는 id로 인스턴스를 기다립니다. 그런 다음 <code>trigger()</code>가 시작된 것과 같은 프로세스가 실행됩니다. <code>startAndWait()</code>는 <code>transaction</code> 커밋을 한 번만 사용할 수 있기 때문에 <code>transaction</code> 옵션이 거부합니다. <code>transaction</code>의 <code>start()</code>와 <code>result()</code>을 커밋 후 호출합니다.</li>
</ul>
<h2 id="deploy-changes-safely">Deploy가 안전하게 변경합니다.</h2>
<p>저널은 이름에 의해 키가 되며, 단계, 수면 및 대기 이름은 여전히 실행되는 모든 인스턴스와 계약을 맺습니다. 이름은 또한 idempotency 키의 일부입니다.</p>
<p><code>charge-payment</code>을 <code>charge-card</code>로 변경하고 배포합니다. 캐리어 이력서를 기다리고있는 순서는, 그 저널에 <code>charge-card</code> 항목을 찾을 수 없으며, 키 아래 카드가 다시 충전 할 것입니다 지불 프로바이더는 결코 본 적이 없습니다. 실행의 첫 번째 새로운 단계 전에, 엔진 체크 그 코드는 저널의 모든 단계에 도달. 여기에는 그렇지 않은, 그래서 인스턴스는 충전하지 않고 실패:</p>
<pre data-lang="text"><code>Instance "order-6d0f8c06" of workflow "order-fulfilment@1" does not match its journal:
"charge-payment", "reserve-stock", "await-delivery" were recorded by an earlier run but not
reached before the new step "charge-card". A deployed change renamed, removed or reordered steps.
Ship such changes as a new version (@Workflow(name, { version })) and keep the old class
registered until its instances finish.</code></pre>
<p>보상은 더 이상 일치하지 않는 코드에 의해 정의되기 때문에, 어느 것도 실행하지 않습니다. 인스턴스는 핸들을 위해 왼쪽입니다. 체크는 같은 이름을 유지 한 단계가 보이지 않지만 그 몸은 이제 다른 것을하지 않습니다.</p>
<p>몇몇 변화는 새로운 버전을 필요로 하지 않습니다:</p>
<ul>
<li>어떤 뜻인지 변하지 않고 단계의 몸을 바꾸기,</li>
<li>마지막 단계, 수면 후 단계 추가 또는 실행 인스턴스가 도달 한 것을 기다릴 수,</li>
<li>재량 옵션 및 타임아웃 변경.</li>
</ul>
<p>다른 어떤 배송은 새로운 버전입니다. 마케팅은 결제 후 주문 확인을 원합니다. <code>reserve-stock</code> 이전 단계 삽입은 재생이 무엇인지 변경, 그래서 클래스를 복사하고 그 버전을 범프 :</p>
<pre data-lang='typescript title="orders/order-fulfilment-v2.workflow"'><code>@Workflow('order-fulfilment', {
  version: 2,
  // The limits of the highest registered version apply to every version: keep them.
  concurrency: { limit: 1, key: (order: Order) =&gt; order.userId },
  rateLimit: { max: 10, duration: '1s' },
})
export class OrderFulfilmentWorkflowV2 implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  // ...same constructor as version 1

  async run(ctx: WorkflowContext, order: Order): Promise&lt;FulfilmentResult&gt; {
    const charge = await ctx.step(
      'charge-payment',
      // ...unchanged
    );
    ctx.setStatus('paid');

    await ctx.step('send-order-confirmation', ({ idempotencyKey }) =&gt;
      this.mailService.sendOrderConfirmation(order, idempotencyKey),
    );

    // ...the rest is unchanged from version 1
  }
}</code></pre>
<p>수업을 모두 등록하십시오. 인스턴스는 버전이 시작되고, 작업자는 버전이 등록되어 있으므로 이전과 새로운 팟은 롤링 배포 중에 측면에 의해 실행될 수 있습니다. 새 인스턴스는 컨트롤러가 여전히 <code>OrderFulfilmentWorkflow</code>을 통과할 때 가장 높은 등록 버전에서 시작하며 클래스는 워크플로우의 이름을 식별합니다. 하나 핀에 <code>version: 1</code>를 <code>start()</code> 옵션에 추가합니다. 워크플로우의 이름, <code>version: 1</code> 및 불확실한 상태 (<code>pending</code>, <code>running</code>, <code>suspended</code> 및 <code>compensating</code>)를 한 번 <code>list()</code> 버전을 제거하면 빈번하게됩니다.</p>
<h3 id="rules-for-workflow-code">워크플로 코드의 규칙</h3>
<p><code>run()</code>은 항상 상위에서 다시 실행합니다. 단계 사이의 코드는 각 실행에서 실행되므로 동시에 동일한 결정을해야 합니다.</p>
<ul>
<li>다른 모든 것을 터치하거나 단계로 외부 세계를 읽으십시오. HTTP 통화, 데이터베이스는 읽고 쓰기, 기능 플래그를 읽습니다.</li>
<li><code>ctx.now()</code>, <code>ctx.random()</code>, <code>ctx.uuid()</code> 대신 <code>Date.now()</code>, <code>Math.random()</code> 및 <code>randomUUID()</code>를 사용하여 외부 단계. 그들은 저널링.</li>
<li><code>run()</code>에서는 <code>await</code> <code>ctx</code> 작업과 순수한 계산만 가능합니다. 실제 타이머를 기다리지 마십시오.</li>
<li>단계, 수면 및 대기 이름은 실행 중 고유해야 합니다. 루프에서 <code>remind-1</code> 및 <code>remind-2</code>와 같은 이름에 인덱스를 추가합니다. 아이들이 병렬 지점에서 시작 <code>id</code> 자신의.</li>
<li>단계 함수 안쪽에 <code>ctx</code> 메소드를 호출하지 마십시오. 함수는 한번만 실행하고 다시 재생은 그 결과를 볼 수 있으므로, 엔진은 단계가 <code>ctx</code>을 호출할 때 인스턴스를 실패합니다. <code>ctx.fail()</code>를 호출 대신 단계에서 <code>NonRetryableStepError</code>를 던져.</li>
<li><code>run()</code>의 오류를 잡으면 핸들을 깰 수 없습니다. <code>isWorkflowInterrupt()</code>는 엔진의 제어 흐름을 식별합니다. 엔진은 그것에 의존하지 않습니다 : 제비가 중단되지 않은 후 단계가 실행되지 않고 <code>commit()</code>는 다시 던지고 취소는 여전히 취소됩니다. 그러나 <code>finally</code> 블록은 모든 서스펜션에서 실행되므로 부작용을 그대로 유지하십시오.</li>
<li><code>Promise.all()</code> 단계는 벌금이며 수면으로 동일한 <code>Promise.all()</code> 단계 또는 대기가 시작 후 시작합니다. <code>Promise.race()</code> 및 <code>Promise.any()</code>는 재플레이 안전하지 않습니다.</li>
<li>입력, 단계 결과 및 신호 탑재는 JSON-serializable이어야 합니다. <code>Date</code>은 문자열로 돌아옵니다. 첫 번째 실행과 모든 재생에서, 그리고 결과의 <code>Journaled</code> 유형과 페이로드가 이렇게 말했습니다.</li>
<li><code>this</code>에 대한 per-run 상태를 유지하십시오. 클래스의 한 인스턴스는 각 주문에 대해 제공합니다.</li>
</ul>
<h2 id="try-it-and-test-it">시험하고 테스트합니다.</h2>
<h3 id="try-it">그것을 시도한다.</h3>
<p>데이터베이스를 만들고 마이그레이션을 적용하고 <code>DATABASE_URL</code>의 데이터베이스에 대한 애플리케이션을 시작합니다.</p>
<pre data-lang="bash"><code>$ npm run start:dev
...
[Nest] 33662  - 09/30/2026, 1:28:30 PM     LOG [WorkflowsModule] WorkflowStorage: PostgresWorkflowStore
[Nest] 33662  - 09/30/2026, 1:28:30 PM     LOG [WorkflowsModule] PostgresWorkflowStore: migrated schema "nest_workflows" to version 1.
[Nest] 33662  - 09/30/2026, 1:28:30 PM     LOG [NestApplication] Nest application successfully started +8ms</code></pre>
<p>로그는 저장을 사용, in-memory 기본, 그리고 저장은 schema를 만든 말한다: 당신의 마이그레이션은 <code>orders</code>을 생성, 그리고 자신의 테이블을 저장. 주문할 때, 다음과 같은 것을 묻는:</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" \\
    -d '{"userId": "u_42", "items": [{"productId": "salmon-kibble-2kg", "quantity": 1, "price": 2499}]}'
{"id":"f7e1e1eb","userId":"u_42","items":[{"productId":"salmon-kibble-2kg","quantity":1,"price":2499}],"shipping":"standard","total":2499,"status":"placed","fulfilment":{"id":"order-f7e1e1eb","workflow":"order-fulfilment","version":1,"created":true,"status":"pending"}}

$ curl http://localhost:3000/orders/f7e1e1eb/fulfilment
{"status":"suspended","stage":"awaiting-delivery","waitingFor":["shipment.delivered","shipment.returned"],"wakeAt":"2026-10-03T11:28:42.251Z","steps":{"charge-payment":"completed","reserve-stock":"completed","await-delivery":"pending"},"error":null}</code></pre>
<p>주문과 그 fulfilment는 함께 투입되었습니다, 노동자는 예를 위로 떠받칩니다, 카드는 위탁됩니다, kibble는 예약되고, 예를 들면 운반대가 납품 또는 반환을 보고할 때까지 주차됩니다, 또는 <code>wakeAt</code>에 있는 3 일 마감은 통과합니다.</p>
<p>이제 캐리어를 재생하고 배달을보고 :</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/webhooks/carrier -H "Content-Type: application/json" \\
    -d '{"type": "shipment.delivered", "reference": "f7e1e1eb", "trackingNumber": "TRK123456789", "occurredAt": "2026-09-30T14:05:00Z"}'
{"received":true}

$ curl http://localhost:3000/orders/f7e1e1eb/fulfilment
{"status":"suspended","stage":"delivered","waitingFor":[],"wakeAt":"2026-10-07T11:28:58.885Z","steps":{"charge-payment":"completed","reserve-stock":"completed","await-delivery":"completed","delivered":"completed","before-review-request":"pending"},"error":null}</code></pre>
<p>예를 들어, 반환의 포인트를 통과하고 검토 요청이 7 일 때 수면입니다. 지원은 더 이상 주문 취소 할 수 없으며, 주문의 배송은 거절되지 않습니다.</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders/f7e1e1eb/cancel -H "Content-Type: application/json" -d '{"reason": "Changed my mind."}'
{"message":"Order f7e1e1eb was delivered. Start a return instead.","error":"Conflict","statusCode":409}

$ curl -X POST http://localhost:3000/webhooks/carrier -H "Content-Type: application/json" \\
    -d '{"type": "shipment.delivered", "reference": "nope", "trackingNumber": "TRK1", "occurredAt": "2026-09-30T14:05:00Z"}'
{"message":"Order nope not found.","error":"Not Found","statusCode":404}</code></pre>
<p>두 번째 명령 (이 id <code>58b424f5</code> 여기에 가져옵니다) 캐리어에 대한 대기 중 취소 :</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders/58b424f5/cancel -H "Content-Type: application/json" \\
    -d '{"reason": "Customer ordered the wrong size."}'
{"accepted":true}

$ curl http://localhost:3000/orders/58b424f5/fulfilment
{"status":"cancelled","stage":"awaiting-delivery","waitingFor":[],"wakeAt":null,"steps":{"charge-payment":"completed","reserve-stock":"completed","await-delivery":"cancelled","$compensate:reserve-stock":"completed","$compensate:charge-payment":"completed"},"error":"Customer ordered the wrong size."}</code></pre>
<p>저널은 보상을 모두 보여줍니다 : 주식은 먼저 출시 된 다음 책임은 환불되었습니다. 대기가 완료되지 않았으므로 <code>cancelled</code> 표시되어 있으며, 워크플로가 마지막으로 설정된 스테이지가 있습니다.</p>
<p>인스턴스는 데이터베이스에서 행이며, 저장소의 스키마에서 주문 옆에 있습니다.</p>
<pre data-lang="bash"><code>$ psql "$DATABASE_URL" -c "SELECT o.id, o.status, w.status AS fulfilment, w.runs FROM orders o JOIN nest_workflows.instances w ON w.id = 'order-' || o.id ORDER BY w.created_at"
    id    |  status   | fulfilment | runs
----------+-----------+------------+------
 f7e1e1eb | delivered | suspended  |    2
 58b424f5 | cancelled | cancelled  |    2
(2 rows)</code></pre>
<p>마지막으로, 애플리케이션을 다시 시작하고 다시 첫 번째 순서를 요청. 그 상태는 변경되지 않고, 상점은 아무것도 migrate하지 않았다. 동일한 데이터베이스에 대한 다른 포트에 두 번째 프로세스를 시작하고, 두 공유 작업 : 각 인스턴스는 한 번에 실행합니다. 3 일 대기하지 않고 3 일 타임 아웃을 볼 수 있도록 테스트 시계를 사용하십시오.</p>
<h3 id="test-with-a-manual-clock">수동 시계로 테스트</h3>
<p>두 가지 작업 흐름 테스트 빠르고 세심한:</p>
<ul>
<li>엔진 용도 (deadlines, 재시동 시간, 임대 만료 및 <code>ctx.now()</code>)는 모듈 <code>clock</code>에서 제공됩니다. <code>ManualWorkflowClock</code>는 <code>advance()</code>로 호출 할 때만 이동합니다.</li>
<li>노동자가 비활성화되어 배경에서 아무것도 실행하지 않습니다. <code>WorkflowWorker.drain()</code>은 시작할 수 없는 한, 시작할 수 없는, 그리고 시계가 통과한 일정의 발생을 시작합니다. 시계는 1 1 월 2026 00:00 UTC에서 시작되므로 일별 이동 테스트는 송장 배치의 첫 발생을 시작으로, 07:00 UTC.</li>
</ul>
<p>PGlite에서 테스트를 실행하면 실제 마이그레이션이 가능합니다. 데이터베이스 <code>DrizzleModule</code> 등록 (<code>getDrizzleToken()</code>는 PGlite에서 토큰을 반환)을 무시합니다. 워크플로우 저장소는 다음과 같이, 공장이 주입되기 때문에 애플리케이션이 시작될 때 스키마를 만듭니다. <code>ManualWorkflowClock</code> 및 장애인 노동자와 <code>WORKFLOWS_MODULE_OPTIONS</code>를 강화하십시오. 데이터베이스를 공유하고 애플리케이션간에 외부 API를 대면, 프로세스를 능가하기 때문에:</p>
<pre data-lang='typescript title="test/support.ts"'><code>import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { Test } from '@nestjs/testing';
import { ManualWorkflowClock, WORKFLOWS_MODULE_OPTIONS, WorkflowClient, WorkflowWorker } from '@nestjs/workflows';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
// ...AppModule, getDrizzleToken and the stand-in services

/**
 * PostgreSQL in-process (PGlite), with the app's migrations applied: the orders
 * table. The workflow store creates its own tables when the application starts.
 */
export async function createDatabase() {
  const client = new PGlite();
  const db = drizzle({ client });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  return { db, close: () =&gt; client.close() };
}

/** Your database and the external APIs. They outlive a process, so every "process" in a test shares them. */
export async function createWorld() {
  const database = await createDatabase();
  return {
    db: database.db,
    paymentProvider: new PaymentProviderClient(),
    inventory: new InventoryService(),
    mail: new MailService(),
    invoices: new InvoicesService(database.db as unknown as Database),
    close: database.close,
  };
}

export type World = Awaited&lt;ReturnType&lt;typeof createWorld&gt;&gt;;

export async function bootApp(clock: ManualWorkflowClock, world: World) {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getDrizzleToken())
    .useValue(world.db)
    .overrideProvider(WORKFLOWS_MODULE_OPTIONS)
    .useValue({ clock, worker: { enabled: false, shutdownTimeout: 50 } })
    .overrideProvider(PaymentProviderClient)
    .useValue(world.paymentProvider)
    .overrideProvider(InventoryService)
    .useValue(world.inventory)
    .overrideProvider(MailService)
    .useValue(world.mail)
    .overrideProvider(InvoicesService)
    .useValue(world.invoices)
    .compile();
  const app = moduleRef.createNestApplication({ logger: false });
  await app.listen(0, '127.0.0.1');
  return {
    app,
    url: await app.getUrl(),
    orders: app.get(OrdersService),
    workflows: app.get(WorkflowClient),
    worker: app.get(WorkflowWorker),
    close: () =&gt; app.close(),
  };
}

export type App = Awaited&lt;ReturnType&lt;typeof bootApp&gt;&gt;;</code></pre>
<p>수동 시계로, 3 일 타임 아웃은 1 <code>advance()</code> 통화입니다.</p>
<pre data-lang='typescript title="test/order-fulfilment.spec"'><code>describe('order fulfilment', () =&gt; {
  let clock: ManualWorkflowClock;
  let world: World;
  let node: App;

  beforeEach(async () =&gt; {
    clock = new ManualWorkflowClock();
    world = await createWorld();
    node = await bootApp(clock, world);
  });

  afterEach(async () =&gt; {
    await node.close();
    await world.close();
  });

  // ...

  it('refunds and releases the stock when the carrier never confirms delivery', async () =&gt; {
    const order = await node.orders.place({ userId: 'u_42', items: [{ productId: KIBBLE, quantity: 1, price: 2499 }] });
    await node.worker.drain(); // charge, reserve, then park for up to 3 days

    clock.advance('3d');
    await node.worker.drain(); // the wait times out and the compensations run

    const fulfilment = await node.workflows.getStatus(fulfilmentId(order.id), { journal: true });
    expect(fulfilment).toMatchObject({
      status: 'failed',
      error: { message: \`Order \${order.id} was not delivered within 3 days.\` },
    });
    // Compensations run in reverse: release the stock, then refund.
    expect(fulfilment!.journal.filter((entry) =&gt; entry.kind === 'compensation').map((entry) =&gt; entry.name)).toEqual([
      '$compensate:reserve-stock',
      '$compensate:charge-payment',
    ]);
    expect(world.paymentProvider.refunds).toHaveLength(1);
    expect(world.inventory.stock.get(KIBBLE)).toBe(25);
  });

  // ...

  it('saves the order and starts its fulfilment together, or neither', async () =&gt; {
    // The transaction fails after start(): say, the next statement hits a constraint.
    const original = node.workflows.start.bind(node.workflows);
    vi.spyOn(node.workflows, 'start').mockImplementationOnce(async (...args) =&gt; {
      await original(...args); // the instance is created in the transaction...
      throw new Error('insert or update on table "order_lines" violates foreign key constraint');
    });
    await expect(place()).rejects.toThrow('violates foreign key constraint');

    // ...and rolled back with it: no order, no fulfilment for the worker to charge.
    expect(await world.db.select().from(orders)).toEqual([]);
    expect(await node.workflows.list()).toEqual([]);
    expect(await node.worker.drain()).toBe(0);
    expect(world.paymentProvider.requests).toBe(0);
  });
});</code></pre>
<h3 id="test-crash-recovery">테스트 충돌 복구</h3>
<p><code>createWorld()</code>은 테스트 당 신선한 데이터베이스를 만듭니다. Crash 안전은 동일한 데이터베이스에 두 가지 애플리케이션을 필요로한다. 단계가 충돌을 시뮬레이션하면서 애플리케이션을 닫습니다. 폐쇄 시간 초과가 만료되고, 그 만료 될 때까지 데이터베이스에서 죽은 프로세스의 임대가 유지됩니다. 두 번째 애플리케이션은 그 후 수행:</p>
<pre data-lang='typescript title="test/crash-recovery.spec"'><code>it('survives a crash in the middle of an order', async () =&gt; {
  const first = await bootApp(clock, world);
  const order = await first.orders.place({ userId: 'u_42', items: [{ productId: KIBBLE, quantity: 1, price: 2499 }] });

  // The process dies while reserving stock, after the payment provider charged the card.
  const reserve = vi.spyOn(world.inventory, 'reserve').mockImplementationOnce(() =&gt; new Promise&lt;never&gt;(() =&gt; {}));
  void first.worker.drain();
  await vi.waitFor(() =&gt; expect(reserve).toHaveBeenCalled());
  await first.close();

  // Another process on the same database takes over once the dead one's lease expires.
  const second = await bootApp(clock, world);
  clock.advance('31s');
  await second.worker.drain();

  expect(await second.workflows.getStatus(fulfilmentId(order.id))).toMatchObject({
    status: 'suspended',
    waits: [
      { signal: 'shipment.delivered', key: order.id },
      { signal: 'shipment.returned', key: order.id },
    ],
  });
  expect(world.paymentProvider.charges).toHaveLength(1); // journaled: not charged again
  expect(reserve.mock.calls.map(([, key]) =&gt; key)).toEqual([
    \`order-\${order.id}:reserve-stock\`, // the attempt that died
    \`order-\${order.id}:reserve-stock\`, // the retry, with the same key
  ]);
  await second.close();
});</code></pre>
<p>동일한 설정은 보상의 중간에 충돌을 다룹니다. 다음 프로세스는 보상 목록을 다시 게시하기 위해 저널을 재생하고, 이미 한 것을 건너 뛰고 나머지와 계속. PGlite는 단일 연결이므로 동일한 인스턴스에 두 명의 근로자 경주를 표시 할 수 없습니다. 상점의 튜토리얼 테스트는 PostgreSQL 서버에서 계약의 레이스를 실행하고 3 가지 애플리케이션 공유 30 주문과 함께 실행합니다.</p>
<p>테스트에 대한 자체 저장소를 overriding 프로바이더없이, <code>moduleRef.get(WorkflowStorage)</code> <code>init()</code>에 <code>registerSource()</code> 호출, <code>replace: true</code> : 그것없이, 두 번째 등록 던지기. <code>clock</code> 옵션은 <code>WorkflowClock</code>, <code>now()</code>이 epoch milliseconds를 반환하는 객체를 가지고 있으므로 테스트는 <code>clock</code>에서 엔진을 이미 가지고 있습니다.</p>
<h2 id="with-cqrs">CQRS와</h2>
<p>애플리케이션이 CQRS 조리법을 따르면, 명령 핸들러는 이벤트를 게시하고, 이벤트 핸들러와 sagas는 그들에게 반응합니다. 그들은 메모리에 반응 : 프로세스가 결코 도달하지 전에 출판 된 이벤트, 두 번째 이벤트에 대한 대기는 다시 시작에 첫 번째 것을 잊어. <code>@nestjs/workflows/cqrs</code> 항목 포인트는 이벤트를 자체 시작 및 신호 워크플로우, durably, 코드가 실행 명령 및 게시 이벤트를 유지하면서. <code>@nestjs/cqrs</code> 11 이상으로 작동하며 <code>CqrsModule.forRoot()</code>에 등록 된 요리법입니다. <a href="#/recipes/cqrs">↗ CQRS recipe</a></p>
<h3 id="map-events-to-workflows">Map 이벤트를 워크플로우에</h3>
<p>이 fulfilment는 커미션이 전달될 때 커미션이 시작될 때 시작될 때, 이전에는 워크플로우 클라이언트 호출이 애플리케이션 코드에서 사라집니다. <code>CqrsModule</code> 및 <code>WorkflowsModule</code> 옆에 <code>WorkflowsCqrsModule</code> 가져 오기 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { CqrsModule } from '@nestjs/cqrs';
import { WorkflowsModule, WorkflowStorage } from '@nestjs/workflows';
import { WorkflowsCqrsModule } from '@nestjs/workflows/cqrs';

@Module({
  imports: [
    // ...DrizzleModule, as before
    CqrsModule.forRoot(),
    WorkflowsModule.forRoot(),
    WorkflowsCqrsModule, // mapped events start and signal workflows
  ],
  controllers: [OrdersController, CarrierWebhookController],
  providers: [
    // ...the store and the services, as before
    PlaceOrderHandler,
    MarkDeliveredHandler,
    ChargePaymentHandler,
    OrderFulfilmentWorkflow,
  ],
})
export class AppModule {}</code></pre>
<p>그런 다음 워크플로우 클래스에서 이벤트를 맵니다. <code>@StartOn()</code>은 이벤트가 게시될 때 워크플로우를 시작하고 <code>@SignalOn()</code>는 신호 중 하나를 보냅니다.</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>import { SignalOn, StartOn } from '@nestjs/workflows/cqrs';
import { OrderDeliveredEvent } from './order-delivered.event.js';
import { OrderPlacedEvent } from './order-placed.event.js';

@Workflow('order-fulfilment')
@StartOn(OrderPlacedEvent, {
  id: (event) =&gt; fulfilmentId(event.order.id),
  input: (event) =&gt; event.order,
  // Lower runs first: express orders before standard ones.
  priority: (event) =&gt; (event.order.shipping === 'express' ? 1 : 2),
})
@SignalOn(OrderDeliveredEvent, {
  signal: shipmentDelivered,
  key: (event) =&gt; event.delivery.reference,
  id: (event) =&gt; event.delivery.trackingNumber,
  payload: (event) =&gt; event.delivery,
})
export class OrderFulfilmentWorkflow implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  // ...the constructor, which now injects CommandBus too, and run()
}</code></pre>
<p><code>@StartOn()</code>의 <code>id</code>가 필요합니다. 그것은 비즈니스 키에서 인스턴스 <code>id</code>를 derives, 으로 <code>start()</code>, 그래서 두 번 게시 된 이벤트는 인스턴스를 처음 시작. <code>start()</code>의 <code>priority</code>, <code>concurrencyKey</code> 및 <code>rateLimitKey</code>, 이벤트의 값 또는 기능으로 각각 걸립니다. 여기에, Express 주문은 먼저 이동, 이전. <code>@SignalOn()</code>의 <code>id</code>는 선택적이며 신호의 <code>id</code>가됩니다. 배달 이벤트가 다시 출판되어 캐리어의 재향 군인을 위해 두 번째 신호를 저장합니다. <code>input</code>은 이벤트 자체에 기본적으로, 신호의 <code>payload</code>도. TypeScript는 <code>run()</code>과 <code>payload</code>에 대한 <code>input</code>을 신호의 유형에 대해 확인합니다. 이벤트는 <code>OrderPlacedEvent</code>과 같은 일반 클래스입니다. <code>readonly order: Order</code> 생성기 매개 변수.</p>
<p>명령 핸들러는 주문을 저장하고 하나의 트랜잭션에서 이벤트를 게시합니다.</p>
<pre data-lang='typescript title="orders/place-order.handler"'><code>import { randomUUID } from 'node:crypto';
import { CommandHandler, EventBus, type ICommandHandler } from '@nestjs/cqrs';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { Database } from '../database/drizzle.js';
import { orders } from '../database/schema.js';
import type { Order } from './order.js';
import { OrderPlacedEvent } from './order-placed.event.js';
import { PlaceOrderCommand } from './place-order.command.js';

@CommandHandler(PlaceOrderCommand)
export class PlaceOrderHandler implements ICommandHandler&lt;PlaceOrderCommand&gt; {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly eventBus: EventBus,
  ) {}

  async execute({ dto }: PlaceOrderCommand): Promise&lt;Order&gt; {
    const total = dto.items.reduce((sum, item) =&gt; sum + item.price * item.quantity, 0);
    const order: Order = {
      id: randomUUID().slice(0, 8),
      userId: dto.userId,
      items: dto.items,
      shipping: dto.shipping ?? 'standard',
      total,
      status: 'placed',
    };

    return this.db.transaction(async (tx) =&gt; {
      await tx.insert(orders).values(order);
      // The transaction rides along as the dispatcher context: the fulfilment
      // this event starts commits with the order, or rolls back with it.
      await this.eventBus.publish(new OrderPlacedEvent(order), { transaction: tx });
      return order;
    });
  }
}</code></pre>
<p><code>publish()</code>과 <code>publishAll()</code>의 두 번째 인수는 CQRS의 파견자 컨텍스트입니다. <code>WorkflowsCqrsModule</code>는 <code>transaction</code> 속성을 읽고 <code>start()</code> 및 <code>signal()</code>로 전달하므로 <code>transaction</code> 옵션과 정확히 <code>transaction</code> 옵션을 통해 인스턴스가 생성됩니다. TypeORM을 통해 파견자 컨텍스트는 <code>EntityManager</code>이 <code>dataSource.transaction()</code>이 동일한 <code>transaction</code> 속성에서 콜백을 핸디드합니다. <code>publish()</code>은 워크플로가 시작되고 신호가 시작되고, 그 후 이벤트가 이벤트 핸들러와 sagas에 도달합니다. 워크플로우 맵이 스트레이트를 통해 진행되지 않는 이벤트. 컨트롤러는 명령을 실행합니다. <code>POST /orders</code>는 <code>PlaceOrderCommand</code>을 실행하고 캐리어의 webhook은 <code>MarkDeliveredCommand</code>을 실행합니다. 즉, <code>MarkDeliveredHandler</code>는 납품과 동일합니다. 주문의 상태를 업데이트하고 <code>OrderDeliveredEvent</code>을 하나의 <code>transaction</code>에서 게시하므로 상태와 신호가 함께 커밋합니다.</p>
<p>이벤트 버스가 있는 모든 게시자가 없는 모듈랩은 <code>CqrsModule.forRoot()</code>의 <code>eventPublisher</code> 옵션(예를 들어 메시지 브로커)로 설정한 게시자로서 워크플로우가 끝난 후 모든 이벤트를 수신합니다. 시작 후 <code>EventBus.publisher</code>를 Replacing은 워크플로우를 우회할 것이므로 시작은 뭔가가 실패합니다. 워크플로우 맵 이벤트가 있을 때에도 <code>WorkflowsCqrsModule</code>가 가져올 수 없거나, 한 클래스 맵이 동일한 이벤트를 두 번 맵으로 맵을 하거나 <code>@StartOn()</code>가 키가 제한 없이 워크플로우에 키가 부여됩니다. 워크플로우의 두 버전이 등록되면, 가장 높은 버전의 <code>@StartOn()</code>가 시작되는 것을 결정하고, 신호는 한 번 보내진 대기 인스턴스에 도달하므로 <code>@SignalOn()</code> 선언은 유료로드 및 <code>id</code> : <code>publish()</code>가 거부 할 때에 동의해야 합니다.</p>
<p>mappings는 워크플로우 클래스에 살고 있으므로 매핑된 이벤트를 게시하는 프로세스는 템플릿을 하나의 작업 흐름을 실행하지 않고 API와 같은 작업을 실행할 수 있습니다. 클래스를 등록하고 저장을 평소처럼, <code>worker: false</code>을 <code>WorkflowsModule.forRoot()</code>로 전달합니다. 프로세스가 시작되고 워크플로를 신호하고, 작업자 프로세스가 실행됩니다. <code>WorkflowsCqrsModule</code>를 가져 오는 프로세스는 물론 이벤트 시작 및 신호가 아무것도 맵핑 할 워크플로우를 등록하고, 시작에 경고를 기록합니다.</p>
<h3 id="execute-commands-from-steps">단계에서 실행 명령</h3>
<p>단계는 명령을 실행할 수 있습니다. 명령과 함께 단계의 idempotency 키를 통과하고, 시스템에서 호출 할 수 있는 핸들러가 있습니다.</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const charge = await ctx.step(
  'charge-payment',
  ({ idempotencyKey }) =&gt; this.commandBus.execute(new ChargePaymentCommand(order, idempotencyKey)),
  {
    retry: { attempts: 5, backoff: { delay: '2s' } },
    compensate: (charge, { idempotencyKey }) =&gt; this.paymentsService.refund(charge.chargeId, idempotencyKey),
  },
);</code></pre>
<p><code>ChargePaymentHandler</code>은 키 <code>PaymentsService.charge()</code>를 호출하므로, 재발한 단계는 두 번 청구하지 않으며, 명령의 결과는 어떤 단계와 같이 저널링됩니다. 단계는 사건을 게시하고 신호를 역시 보낼 수 있습니다. 한 번 이상 실행되므로 단계에서 발표 된 이벤트는 다시 게시 될 수 있습니다. mapped start finds its example, so does a <code>start()</code> without <code>id</code> in a step: 그것은 단계의 <code>idempotencyKey</code>에서 파생 된 <code>id</code>를 가져옵니다, 워크플로의 이름과 그 자리 그 작업 흐름의 시작, 그리고 반복은 인스턴스를 처음 시작으로 반환, 입력 포함. 직접 또는 매핑 된 이벤트를 통해 한 단계로 전송 된 신호는 한 번 저장됩니다. <code>id</code> 자체가없는 한 단계 <code>idempotencyKey</code> 및 그 자리에서 동일한 이름과 키와 같은 단계의 신호로 파생됩니다. 고정 주문에서 사람들을 보내십시오. 한 이름과 키 동시로 여러 번 보내는 단계는 각각 <code>id</code>를 부여해야 합니다.</p>
<h3 id="what-each-way-of-publishing-guarantees">각 발행 보증의 방법</h3>
<p>보증은 방법에 따라 달라집니다. 이벤트가 게시됩니다.</p>
<table>
<thead>
<tr>
<th>이벤트가 게시되는 방법</th>
<th>워크플로의 시작 또는 신호</th>
<th>프로세스가 죽거나 쓰기가 실패한 경우</th>
</tr>
</thead>
<tbody><tr>
<td>귀하의 거래에서 파견자 상황에 대한 거래</td>
<td>당신의 쓰기와 Commits를 설명, 또는 전혀.</td>
<td>아무것도 반 완료. 실패 시작 또는 신호는 <code>publish()</code>을 거부, 당신의 거래는 다시 롤</td>
</tr>
<tr>
<td><code>commit()</code>에서 의 이벤트는 의 경우, 의 경우 <code>@nestjs/cqrs</code> 12.1 이상), 또는 <code>publishAll()</code> 거래에서, 아래에 표시된 것과 같이,</td>
<td>당신의 쓰기와 Commits를 설명, 또는 전혀.</td>
<td>위와 같이: 실패한 시작 또는 신호는 <code>commit()</code> 또는 <code>publishAll()</code>를, 그리고 당신의 거래 목록 뒤를 주입합니다</td>
</tr>
<tr>
<td>거래가 진행된 후</td>
<td><code>publish()</code>의 해결 전에 서면</td>
<td>커밋과 게시 간의 충돌이 잃습니다. 재건축 작업에서 다시 게시하십시오. 시작 <code>id</code>은 안전하다고 만들고, <code>@SignalOn()</code>가 한 번 설정하면 신호가됩니다.</td>
</tr>
<tr>
<td><code>commit()</code>에서 거래없이, 집단의 <code>EventPublisher</code>와 합병</td>
<td><code>commit()</code> (12.1 이상)을 기다리지 않는 한, 거래 밖에서 작성</td>
<td>충돌에 잃어버린 동안 아무것도 기다릴, 그리고 당신의 거래가 다시 롤 때 왼쪽. 실패는 <code>UnhandledExceptionBus</code>과 로그로 이동, 모듈은 이벤트 클래스 당 경고를 기록</td>
</tr>
<tr>
<td><code>commit()</code>에서 거래없이 <code>@Publishable()</code> 집계의</td>
<td><code>commit()</code> (12.1 이상)을 기다리지 않는 한, 거래 밖에서 작성</td>
<td>충돌에 잃어버린 동안 아무것도 기다릴, 그리고 당신의 거래가 다시 롤 때 왼쪽. Unawaited, 실패는 Node.js를 기본적으로 중지하는 unhandled 약속 거부입니다. 아무것도 평범한 <code>publish()</code>에서 출발한다고 말하므로 경고가 없습니다.</td>
</tr>
<tr>
<td>워크플로 단계에서</td>
<td>한 번 설명하지만 종종 단계가 실행됩니다.</td>
<td>검색 결과를 찾을 수 없음 한국어 사전에</td>
</tr>
</tbody></table>
<p><code>EventPublisher.mergeObjectContext()</code> 또는 <code>mergeClassContext()</code>로 병합 된 골재는 <code>@Publishable()</code>로 장식되며 <code>commit()</code>에서 이벤트를 게시합니다. <code>@nestjs/cqrs</code> 12.1 이상으로 <code>commit()</code>는 <code>publish()</code>이 되며 이벤트 버스가 반환되는지 확인합니다. 트랜잭션을 전달하고 명령 핸들러의 트랜잭션에서 기다립니다: 집계의 이벤트는 그 트랜잭션에서 시작 및 신호 워크플로를 시작하고 <code>commit()</code>는 시작 또는 신호가 실패할 때, 트랜잭션을 다시 롤합니다.</p>
<pre data-lang="typescript"><code>await order.commit({ transaction: tx });</code></pre>
<p><code>commit()</code>은 작업 흐름이 기록되기 전에, 그 위에 손을 잡을 때 집단의 이벤트를 명확하게하므로 실패 후, 새로 로드 된 집단으로 다시 명령을 실행하십시오.</p>
<p>파견자 컨텍스트가 없다면 <code>commit()</code>은 거래 밖에서 발행합니다. 워크플로우는 여전히 시작하지만, 롤백은 그 뒤에 남겨두고, 그들이 쓴 것의 앞에 충돌이 잃습니다. 시작 또는 신호 워크플로우를 게시할 수 없습니다. <code>@nestjs/cqrs</code> 12.0 이상으로 <code>commit()</code>은 컨텍스트가 없고, 기다리지 않고, 커넥티드의 트랜잭션에서 커넥티드 이벤트를 직접 게시하고, 그 다음 을 삭제합니다.</p>
<pre data-lang="typescript"><code>await this.eventBus.publishAll(order.getUncommittedEvents(), { transaction: tx });
order.uncommit();</code></pre>
<p>모듈은 트랜잭션 없이 합병된 집계 <code>commit()</code>에서 도착하면 됩니다. 처음에는 이벤트 클래스를 naming 경고를 기록합니다. <code>@Publishable()</code> 집계의 이벤트는 일반 <code>publish()</code> 전화와 같은 모든 파견자 컨텍스트없이 도착하므로 경고가 없습니다.</p>
<p>이벤트 핸들러와 sagas는 여전히 모든 이벤트를받습니다. 메모리는 워크플로우 후에도됩니다. 그들이 항상 했던대로, 그들이 뛰기 전에 거래 안에, 그래서 그들은 그 거래가 뒤로 구르는 사건에 반응할 수 있습니다. 한 개의 명령으로 한 개의 이벤트를 끄는 saga는 saga를 유지할 수 있습니다. 주문 후 결제를 기다리는 것과 같은 이벤트를 기억하고 시간 이후에 포기하는 것은 작업 흐름입니다. 첫 번째 이벤트에서 워크플로를 시작하면 다른 사람을 신호로 맵하고 <code>waitForSignal()</code>을 <code>timeout</code>로 대기하고 durably를하십시오.</p>
<h2 id="prepare-for-production">생산 준비</h2>
<h3 id="keep-journals-short">짧은 저널을 유지</h3>
<p>모든 실행은 인스턴스 전체 <code>journal</code> 및 재생 <code>run()</code>을 상단에서로드합니다. 고정된 단계의 프로세스는 <code>journal</code> 작은 유지하지만, 한 단계 또는 한쪽에 잠을 가진 루프는 실행으로 긴 항목에 추가하고, 각 실행은 느리게됩니다. <code>journal</code>가 1,000 항목 또는 1 MB에 도달 할 때 모듈 경고 : 예를 들어, 로그와 <code>journal-large</code> 이벤트로 행을 교차 할 때. 10,000 항목 또는 10 MB를 보유하면, 인스턴스는 다른 것을 기록하기 전에 실패합니다. 보상은 여전히 자신의 기록을 기록 할 수 있으며 <code>WorkflowJournalLimitError</code>로 <code>failed</code>로 끝납니다. 모듈의 <code>journal</code> 옵션은 모두 줄을 이동합니다. 객실과 함께 가장 긴 정규적인 작업 흐름에 크기로, <code>Infinity</code>에 한계를 설정하여 다음을 설정하십시오.</p>
<pre data-lang="typescript"><code>WorkflowsModule.forRoot({
  journal: { warnEntries: 500, maxEntries: 5_000 },
});</code></pre>
<p>월별 litter 구독과 같은 좋은 경우, 새로운 인스턴스에서 계속됩니다. 배달 년 후, 마지막 단계는 다음 해의 인스턴스를 시작, 현재 한 완료:</p>
<pre data-lang="typescript"><code>async run(ctx: WorkflowContext, subscription: Subscription) {
  for (let month = 1; month &lt;= 12; month++) {
    await ctx.step(\`ship-\${month}\`, ({ idempotencyKey }) =&gt; this.subscriptionsService.ship(subscription, idempotencyKey));
    await ctx.sleep(\`wait-\${month}\`, '30d');
  }

  const next = { ...subscription, year: subscription.year + 1 };
  return ctx.step('continue', async () =&gt; {
    const { id } = await this.workflowClient.start(LitterSubscriptionWorkflow, next, {
      id: \`subscription-\${subscription.id}-\${next.year}\`,
    });
    return id;
  });
}</code></pre>
<p>단계는 다음 인스턴스를 한 번 시작합니다. 검색된 단계는 인스턴스를 시작으로 찾습니다. 새로운 인스턴스에는 신선한 저널과 자체 ID가 있습니다. 그래서 완성 된 년은 보존이 제거 될 때까지 읽기를 유지한다. 동일한 ID의 밑에 계속하면 노동자의 임대하에, 장소에서 저널을 대체하기 위하여 각 상점이 필요로 할 것입니다; 새로운 ID는 상점에서 새로운 아무 것도 필요로 합니다. 각 라운드가 자신의 경우, 일정은 단순하지만 여전히: 그것은 발생 당 인스턴스를 시작, 각각의 저널과 함께, 일정에 실행 워크플로우. <a href="#/reliability/workflows#run-workflows-on-a-schedule">↗ Run workflows on a schedule</a></p>
<h3 id="encrypt-what-workflows-store">워크플로우 저장을 암호화합니다.</h3>
<p>이 저장소는 작업 흐름을 처리하는 것을 유지: 주문, 요금, 배달. 읽을 수 없는 유지하려면 데이터베이스 또는 백업을 읽을 수 있으며, 모듈을 <strong>payload codec</strong>로 제공합니다. <code>AesGcmPayloadCodec</code>는 비밀 관리자에서 키 아래 AES-256-GCM과 암호화합니다. 시작에서 실행되는 모듈의 공장에서 만들기:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { AesGcmPayloadCodec, WorkflowsModule, WorkflowStorage } from '@nestjs/workflows';

WorkflowsModule.forRootAsync({
  useFactory: () =&gt; ({
    worker: {
      // ...as before
    },
    // Encrypts what the store keeps. The key comes from your secret manager, through the environment.
    codec: new AesGcmPayloadCodec({
      keys: { '2026-09': process.env.WORKFLOWS_KEY_2026_09! },
      current: '2026-09',
    }),
  }),
}),</code></pre>
<p>키는 기본 64 (<code>openssl rand -base64 32</code>)의 32 임의 바이트이며, 선택의 ID 아래. 누락된 키(Unset 환경 변수), base64가 아닌 32 바이트가 시작되지 않았으며, 그 이름을 가진 오류가 발생한다.</p>
<ul>
<li>암호화 된 모든 것 : 데이터 보유. 입력 및 출력, 단계 결과 및 체크 포인트, 신호 페이로드, 사용자 정의 상태, 취소 이유, 일정 입력 및 오류의 메시지 및 스택. 각 페이로드는 암호화 된 키를 위해 파생 된 키 아래, 그것이 정통 데이터로 저장되는 곳, 그래서 변경 된 페이로드, 또는 다른 인스턴스 또는 필드로 이동, 읽기 대신 해독 실패. 1 KiB 이상의 유료로드는 압축 된 첫 번째입니다. payloads가 데이터와 비밀을 혼합하면 공격자는 선택, 공격자는 저장 크기를 볼 수 있으며 <code>compress: false</code>로 해제됩니다.</li>
<li>저장 일치, 필터, 주문 또는 계산 때문에 읽기 가능 여부: ids, 워크플로우 이름 및 버전, 상태, 신호 이름 및 키, 통화 및 속도 제한 키, 우선 순위, 부모와 일정, 저널 항목 이름 및 모든 시간. 오류는 <code>StepFailedError</code>과 같은 이름을 유지합니다. 그래서 아무것도 민감한 것을 말하는 ids와 열쇠를 선택하십시오 : <code>order-71e1973d</code>, 이메일 주소가 아닙니다. 여기서 concurrency key는 <code>concurrency_key</code>에서 읽을 수있는 고객의 ID입니다.</li>
<li>저장된 형태: <code>$wf1:aes-256-gcm:2026-09.</code>는 ciphertext에 의해, 동일한 JSON 란에 있는 끈, 그래서 상점 필요 변화도 따릅니다.</li>
</ul>
<p><strong>자전 열쇠.</strong> 키 추가, 그것을 <code>current</code>. 암호화 된 키와 함께 payload decrypts, 그리고 그 후에 <code>current</code>를 사용 하 여 작성된 모든. 벌크에서 재 암호화되지 않은 것은: 페이로드는 인스턴스 진행으로 재작성하고, 이전의 것들은 도료로 이동합니다. 암호화된 모든 것이 여전히 읽을 수 있는 동안 나열된 키를 유지하십시오. 불완전한 인스턴스, 아직 갇혀 있지 않은 신호, 그리고 그 밑에 저장된 일정. 선언 된 일정 입력은 <code>current</code> 키에서 다시 저장되지만, 다음 <code>upsert()</code> : <code>pause()</code> 및 <code>resume()</code>에 의해 한 번의 연속 저장됩니다.</p>
<pre data-lang="typescript"><code>codec: new AesGcmPayloadCodec({
  keys: {
    '2027-03': process.env.WORKFLOWS_KEY_2027_03!,
    '2026-09': process.env.WORKFLOWS_KEY_2026_09!,
  },
  current: '2027-03',
}),</code></pre>
<p>그 페이로드가 나열되지 않은 키가 필요하면 읽을 수 없습니다. <code>getStatus()</code>은 키 이름을 붙이고 <code>list()</code>는 그 페이로드없이 인스턴스를 보여줍니다. 그리고 노동자는 키가 다시 될 때까지 혼자두고, 그 다음 실행합니다.</p>
<p>코덱을 추가하면 실행되지 않습니다. 예를 들어, 저장된 값은 읽기 전에 저장되며, 새로운 글은 암호화됩니다. 그것은 또한 보호 끝이 있는 곳에. 데이터베이스에 쓸 수있는 누군가는 일반으로 암호화 된 페이로드를 대체 할 수 있으며, 읽고 있습니다. 코덱은 읽고 탬퍼링에 대해 인코딩 된 것을 보호하며, 작가에 대한 데이터베이스가 아닙니다.</p>
<p><code>codec</code>는 <code>WorkflowPayloadCodec</code>을 구현합니다. <code>id</code>는 각 페이로드 및 <code>encode()</code> 및 <code>decode()</code>로 저장되며 값과 저장되는 곳을받습니다. <code>codec</code> 등급을 통과하여 Nest가 KMS 클라이언트와 같은 글로벌 모듈의 의존성을 창출합니다. <code>codec</code>를 대체하려면 새로운 것을 먼저 나열하고 이전을 한 후 : 첫 번째 인코딩 및 각 페이로드는 <code>id</code>가 운반 한 <code>codec</code>에 의해 디코딩됩니다.</p>
<h3 id="production-checklist">생산 체크리스트</h3>
<ul>
<li>보상을 포함하여 <code>idempotencyKey</code>을 각 측 효과에 전달하십시오. 단계는 적어도 한 번 실행합니다.</li>
<li>보낸 사람의 보낸 사람이 두 번 실행할 때 신호 <code>id</code>, webhook the sender retries or a message consumer. 신호는 한 번 자동으로 전송됩니다.</li>
<li><code>enableShutdownHooks()</code>을 호출하고 플랫폼의 우아한 기간 ( Kubernetes의 기본으로 30 초) 아래 <code>shutdownTimeout</code>를 유지합니다.</li>
<li><code>leaseDuration</code>를 deliberately 선택하십시오. 다른 프로세스가 끝나기 전에 충돌 프로세스의 인스턴스가 대기하고, 더 이상 이벤트 루프가 인스턴스를 잃는 프로세스입니다. Lease expiry 다른 호스트에 의해 작성된 타임스탬프를 비교, 그래서 그들 사이 모든 골수 위의 sync (NTP) 및 <code>leaseDuration</code>에 자신의 시계를 유지.</li>
<li>데이터베이스에 저장 등록: <code>PostgresWorkflowStore</code>, <code>MySqlWorkflowStore</code>, 또는 사용자 중 하나. 메모리에서, 또는 컨테이너의 디스크에 파일에서, 상태는 인스턴스와 함께 죽는다. in-memory 기본값은 재시작에 모든 실행 순서를 잃고, 시작은 생산에 거부. CI에서 자체 저장소에 대한 계약 스위트를 실행, 데이터베이스에, <code>concurrent: true</code>.</li>
<li>새로운 버전이 시작되기 전에 상점의 마이그레이션을 적용, <code>npx @nestjs/workflows migrate</code> 또는 마이그레이션 도구, 그리고 <code>npx @nestjs/workflows status</code>와 CI에서 확인. <code>NODE_ENV=production</code>로, 상점은 시작에 기인하지 않습니다 : 대신 실패 한 스키마.</li>
<li>많은 호스트와 같이 많은 근로자로 실행합니다. 연결 풀 크기 : 각 실행 인스턴스는 임대를 갱신하고 풀을 통해 저널을 작성하고 각 설문 조사에 대한 연결을 보유합니다.</li>
<li>트랜잭션에서 워크플로우를 시작하면 비즈니스 행(<code>transaction: tx</code>, <code>EntityManager</code> with TypeORM)을 작성할 수 있으므로 두번 사이에 충돌하면 아무런 fulfils가 없을 수 있습니다. 거래를 통과, 루트 데이터베이스가없는. CQRS로, 그 거래 내에서 이벤트를 게시, 파견자 컨텍스트의 거래와.</li>
<li>신호를 보내는 트랜잭션을 유지: 신호와 그 뒤에 대기열을 등록하는 서스펜션. PostgreSQL에서 READ COMMITTED를 유지하고 데이터베이스의 기본 격리도 다음과 같이 유지하십시오. 저장소는 엄격한 것을 거부합니다. MySQL에서, REPEATABLE READ 또는 READ COMMITTED를 유지하고, 죽은록 (error 1213)로 실패하면 다시 거래를 실행합니다.</li>
<li>웹훅 서명을 검증하고 <code>2xx</code>을 신호로 트랜잭션 후 반환합니다.</li>
<li>사람이 필요한 인스턴스에 경고. <code>compensation_failed</code>은 undo가 반도를 포기하고 <code>failed</code> 인스턴스를 <code>WorkflowNonDeterminismError</code>로 썼습니다. <code>WorkflowClient.list()</code>는 그들을 발견하고 각 상태는 각각 무엇을 할지 말한다 : <code>retry()</code> 한 번 원인은 고정, 또는 <code>delete()</code>. 로그 및 메트릭의 경우 <code>WorkflowEvents.events$</code> 또는 Nest없이 도구 읽는 <code>nestjs:workflows:*</code> 진단 채널에 가입하십시오. <a href="#/reliability/workflows#events">이벤트</a>는 추적에 맵합니다. <a href="#/reliability/workflows#what-each-status-means">↗ What each status means</a></li>
<li><code>ctx.commit()</code>로 반품하지 않는 지점을 표시하십시오. 그 전에 모든 실패 및 완료 된 단계를 취소하십시오.</li>
<li>Purge는 <code>purge()</code>과 함께 모든 밤을 완료, 애플리케이션의 한 인스턴스에, Purge는 인스턴스를 완료. <code>olderThan</code>를 더 이상 어떤 sender의 redelivery 창 보다는 유지합니다: 신호가 저장되기 때문에 신호의 <code>id</code> deduplicates만. <a href="#/reliability/workflows#purge-finished-instances">↗ Purge finished instances</a></li>
<li><a href="#/reliability/workflows#keep-journals-short">짧은 저널을 유지</a>: 경계 루프, 그리고 새로운 인스턴스에서 끝나지 않는 한 계속 (Keep Journals Short). 몇 가지 지점에서 실행되는 시간을 줄이려면 프로세스를 제공합니다 (전체 워크플로우에서 시간). <a href="#/reliability/workflows#time-out-the-whole-workflow">↗ Time out the whole workflow</a></li>
<li>크기 concurrency 및 속도 제한은 단계 호출을하고, 변경을 모든 프로세스에 배치합니다. 각 코드의 한계를 적용하여 실행됩니다. 어떤 인스턴스가 우선 순위를 가지고 있다면 나머지를 1 개가 먼저 이동하지 않고, 나머지를 제공합니다.</li>
<li>워크플로우를 등록하는 모든 프로세스에 대한 선언된 일정을 배포합니다. 코드가 발생을 시작하게 되는 유일한 작업자. 배포가 하락하거나 작업 흐름이 제거되고, 이전 코드의 프로세스를 시작 유지하고, 그 결과의 마지막 후에 약 5 분이 소요됩니다. 작업자가 그 시간에 업을 할 때  건너 뛰지 않는 작업에 대한 <code>missed</code>을 설정합니다. 다른 코드 공유 데이터베이스의 프로세스가되면 코드가 5 분 동안 선언 한 작업자없이 일정을 남길 수 없습니다. 그들은 그것을 삭제하고 한 번 시작됩니다.</li>
<li>저장소가 코드를 유지하고, 비밀 관리자에서 키와 함께 암호화 (작업 워크플로우 저장을 암호화). 암호화 된 모든 것이 읽고, ids 및 키를 선택하여 아무것도 민감한 것을 말한다. 그들은 읽기 할 수 있습니다. <a href="#/reliability/workflows#encrypt-what-workflows-store">↗ Encrypt what workflows store</a></li>
</ul>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>WorkflowsModule.forRoot()</code>은 이러한 옵션을 가지고; <code>forRootAsync()</code>는 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> (<code>WorkflowsOptionsFactory</code>를 구현하는 클래스)에서 그들을 걸립니다. 옵션 토큰은 <code>WORKFLOWS_MODULE_OPTIONS</code>입니다. 저장소는 옵션이 아닙니다. <code>WorkflowStorage</code>로 등록하면 데이터베이스에서 작업 흐름을 유지하십시오. <a href="#/reliability/workflows#keep-workflows-in-your-database">↗ Keep workflows in your database</a></p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>worker.enabled</code></td>
<td><code>true</code></td>
<td>polling loop을 실행합니다. <code>worker: false</code>은 <code>enabled: false</code>에 대한 단축입니다. 프로세스가 시작되고 신호가 작동을 검사하고 <code>WorkflowWorker.drain()</code>는 수요에 따라 인스턴스가 실행됩니다.</td>
</tr>
<tr>
<td><code>worker.id</code></td>
<td><code>hostname:pid:random</code></td>
<td>worker의 이름은 인스턴스의 <code>leaseOwner</code>로 표시됩니다.</td>
</tr>
<tr>
<td><code>worker.concurrency</code></td>
<td><code>10</code></td>
<td>Instances 이 프로세스가 한 번에 실행합니다.</td>
</tr>
<tr>
<td><code>worker.pollInterval</code></td>
<td><code>'1s'</code></td>
<td>종종 발생하는 인스턴스를 찾습니다. 로컬 <code>start()</code> 또는 <code>signal()</code>는 한 번에 루프를 깨어</td>
</tr>
<tr>
<td><code>worker.leaseDuration</code></td>
<td><code>'30s'</code></td>
<td>긴 청구가 갱신하지 않고 유효하다는 것을, 그래서 얼마나 추락된 과정은 그 인스턴스를 유지</td>
</tr>
<tr>
<td><code>worker.heartbeatInterval</code></td>
<td><code>leaseDuration</code>의 3 번째</td>
<td>자주하는 질문은 임대를 갱신합니다.</td>
</tr>
<tr>
<td><code>worker.shutdownTimeout</code></td>
<td><code>'10s'</code></td>
<td>긴 폐쇄는 실행 실행을 위해 기다립니다.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>3 시도, <code>'1s'</code>는 <code>'5m'</code>까지 두드리고, 지터 없음</td>
<td>각 단계의 기본입니다. 아래 재try 필드를 참조하십시오.</td>
</tr>
<tr>
<td><code>journal.warnEntries</code>, <code>journal.warnBytes</code></td>
<td><code>1000</code>, <code>1000000</code></td>
<td>한 곳에서 경고를 기록하고 <code>journal-large</code>을 방출합니다. 예를 들어 (Keep Journals Short) <a href="#/reliability/workflows#keep-journals-short">↗ Keep journals short</a></td>
</tr>
<tr>
<td><code>journal.maxEntries</code>, <code>journal.maxBytes</code></td>
<td><code>10000</code>, <code>10000000</code></td>
<td>어느 쪽에서, 다른 항목에 기록하기 전에 <code>WorkflowJournalLimitError</code>과 함께 인스턴스를 실패. <code>Infinity</code>는 체크를 해제</td>
</tr>
<tr>
<td><code>clock</code></td>
<td>시스템 클럭</td>
<td><code>WorkflowClock</code>. 테스트는 <code>ManualWorkflowClock</code> (설명서 시계 테스트)를 통과합니다. <a href="#/reliability/workflows#test-with-a-manual-clock">↗ Test with a manual clock</a></td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td><code>NODE_ENV=production</code> 및 등록 된 상점과 함께, 시작 실패; <code>true</code>는 어쨌든 in-memory 저장소에 실행</td>
</tr>
<tr>
<td><code>codec</code></td>
<td>아무도</td>
<td><code>WorkflowPayloadCodec</code>, 클래스 또는 그 목록: 첫 인코딩, 각 디코딩을 인코딩 (작업 흐름 저장을 암호화) <a href="#/reliability/workflows#encrypt-what-workflows-store">↗ Encrypt what workflows store</a></td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>모듈을 전 세계적으로 등록합니다. <code>forRoot()</code> 및 <code>forRootAsync()</code>의 최고 수준</td>
</tr>
</tbody></table>
<p><code>retry</code> 옵션 (모듈, 단계 <code>retry</code> 또는 <code>compensateRetry</code>)는 하나의 시도를위한 <code>false</code>, 또는이 필드를 가진 객체의 가져오기니다. 단계 <code>retry</code>는 필드에 의해 모듈의 필드에 병합합니다.</p>
<table>
<thead>
<tr>
<th>필드</th>
<th>기본값</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>attempts</code></td>
<td><code>3</code></td>
<td>첫 번째를 포함한 총 시도</td>
</tr>
<tr>
<td><code>backoff.delay</code></td>
<td><code>'1s'</code></td>
<td>첫 번째 재시동의 앞에 대기</td>
</tr>
<tr>
<td><code>backoff.factor</code></td>
<td><code>2</code></td>
<td>재try 당 성장; <code>1</code>는 대기 일정을 지킵니다</td>
</tr>
<tr>
<td><code>backoff.maxDelay</code></td>
<td><code>'5m'</code></td>
<td>단일 대기의 캡</td>
</tr>
<tr>
<td><code>backoff.jitter</code></td>
<td><code>'none'</code></td>
<td><code>'full'</code> (오를 기다립니다), <code>'equal'</code> (모든 것을 할 수 있습니다) 또는 <code>'none'</code></td>
</tr>
<tr>
<td><code>retryIf</code></td>
<td>모든 오류</td>
<td><code>(error, attempt) =&gt; boolean</code> : <code>false</code>가 한 번에 단계가 실패합니다.</td>
</tr>
</tbody></table>
<p><code>backoff</code>은 또한 기능, <code>(attempt, error) =&gt; duration</code> 일 수 있습니다. <code>NonRetryableStepError</code>는 결코 retries.</p>
<h3 id="postgresql-store">PostgreSQL 저장소</h3>
<p><code>new PostgresWorkflowStore(options, workflowStorage)</code>, <code>@nestjs/workflows/postgres</code>에서,이 옵션을 가지고:</p>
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
<td>저장이 데이터베이스에 도달하는 방법 : <code>fromDrizzle(db)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPg(pool)</code>, <code>fromPrisma(prisma, options)</code> 또는 <code>fromKysely(db)</code></td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_workflows'</code></td>
<td>첫 번째 마이그레이션이 생성 된 테이블의 스키마. 편지, 손가락 및 밑줄, 손가락으로 시작하지, 대부분의 63 문자</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>을 제외한 <code>NODE_ENV=production</code></td>
<td>애플리케이션이 시작될 때 보류 마이그레이션을 적용합니다. <code>false</code>을 사용하면 schema가 뒤에있는 동안 <code>WorkflowSchemaError</code>로 시작이 실패합니다.</td>
</tr>
</tbody></table>
<p>각 executor는 데이터베이스 클라이언트를 취하며 <code>start()</code> 및 <code>signal()</code>의 <code>transaction</code> 객체의 자체 종류는 <code>transaction</code>로 가져갑니다.</p>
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
<td>Drizzle PostgreSQL 데이터베이스, 드라이버가 있습니다.</td>
<td><code>tx</code>이 <code>db.transaction()</code>가 콜백을 핸디하는 것</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td><code>postgres</code>, 또는 <code>manager</code>의 <code>DataSource</code></td>
<td><code>EntityManager</code>는 <code>dataSource.transaction()</code>가 콜백을 핸드, <code>QueryRunner</code>를 <code>startTransaction()</code> 후</td>
</tr>
<tr>
<td><code>fromPg(pool)</code></td>
<td>노드 포스트 <code>Pool</code> 또는 연결된 <code>Client</code></td>
<td><code>pool.connect()</code> 이후 <code>BEGIN</code>에서 클라이언트</td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>PostgreSQL의 Prisma 클라이언트는 <code>@prisma/adapter-pg</code> 또는 Prisma 엔진과 같은 드라이버 어댑터를 통해. <code>maxWait</code> (기본 <code>'10s'</code>) 및 <code>timeout</code> (기본 <code>'1m'</code>)는 저장소의 자신의 거래를 제한</td>
<td><code>prisma.$transaction()</code>의 거래 클라이언트는 콜백을 핸즈</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>PostgreSQL 방언을 가진 <code>Kysely</code> 인스턴스. 저장소의 진술은 플러그인을 건너 뛰기</td>
<td><code>db.transaction().execute()</code>의 통화백, 또는 통제된 거래가 있는 거래</td>
</tr>
</tbody></table>
<p><code>migrate()</code>의 저장 방법은 한 번에 <code>migrations</code>을 종료하고 <code>migrate</code> 옵션이 말한다면, 적용된 버전으로 해결됩니다. <code>PostgresWorkflowStore.migrationSql()</code>는 SQL을 반환, bookkeeping. 그것의 선택권은 <code>schema</code>, 버전 <code>to</code>는 <code>from</code> (기본값 <code>0</code>, 새로운 데이타베이스) 및 <code>to</code> (기본값: 1개의 포장 필요), 그리고 <code>statementBreakpoints</code>를, drizzle-kit의 <code>--&gt; statement-breakpoint</code> 선을 가진 문 분리합니다. 버전 <code>0</code>에서 데이터베이스에 CREATE 특권을 필요로하는 <code>CREATE SCHEMA IF NOT EXISTS</code>로 시작합니다. 누군가가 <code>schema</code>를 생성하면 그대로 남깁니다. <code>PostgresWorkflowStore.schemaVersion</code>은 패키지의 요구 사항입니다. <code>schema</code>의 자체 버전은 <code>migrations</code> 테이블에서 가장 높은 것입니다.</p>
<h3 id="mysql-store">MySQL 저장소</h3>
<p><code>new MySqlWorkflowStore(options, workflowStorage)</code>, <code>@nestjs/workflows/mysql</code>에서 MySQL 8.4 LTS 및 9.x에서 실행하고 이러한 옵션을 가지고:</p>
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
<td>저장이 데이터베이스에 도달하는 방법 : <code>fromDrizzle(db)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromMysql2(pool)</code>, <code>fromPrisma(prisma, options)</code> 또는 <code>fromKysely(db)</code>, <code>@nestjs/workflows/mysql</code>에서</td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_workflows'</code></td>
<td>그것의 테이블의 시작 이름 (<code>nest_workflows_instances</code>...), 연결의 데이터베이스에. 더 낮은 케이스 문자, 손가락과 밑줄, 숫자로 시작하지, 대부분의 40 문자</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>을 제외한 <code>NODE_ENV=production</code></td>
<td>애플리케이션이 시작될 때 보류 마이그레이션을 적용, 한 번에 한 문장. <code>false</code>으로 시작은 <code>WorkflowSchemaError</code>로 실패합니다. 테이블 뒤에는</td>
</tr>
</tbody></table>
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
<td>드리 즐 MySQL 데이터베이스 (<code>drizzle-orm/mysql2</code>)</td>
<td><code>tx</code>이 <code>db.transaction()</code>가 콜백을 핸디하는 것</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td><code>mysql</code>, 또는 <code>manager</code>의 <code>DataSource</code></td>
<td><code>EntityManager</code>는 <code>dataSource.transaction()</code>가 콜백을 핸드, <code>QueryRunner</code>를 <code>startTransaction()</code> 후</td>
</tr>
<tr>
<td><code>fromMysql2(pool)</code></td>
<td>mysql2 풀 또는 연결</td>
<td><code>pool.getConnection()</code> 이후 <code>beginTransaction()</code>와 같은 연결</td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>MySQL의 Prisma 클라이언트는 <code>@prisma/adapter-mariadb</code>을 통해 <code>maxWait</code> (기본 <code>'10s'</code>) 및 <code>timeout</code> (기본 <code>'1m'</code>)가 저장 자체 트랜잭션을 제한합니다. <code>migrate()</code> 포함 : <code>timeout</code>를 올리거나 명령줄에서 마이그레이션</td>
<td><code>prisma.$transaction()</code>의 거래 클라이언트는 콜백을 핸즈</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td><code>Kysely</code> 인스턴스는 <code>MysqlDialect</code>입니다. 저장소의 진술은 플러그인을 건너 뛸 수 있습니다.</td>
<td><code>db.transaction().execute()</code>의 통화백, 또는 통제된 거래가 있는 거래</td>
</tr>
</tbody></table>
<p>시작시, 저장소는 서버와 연결을 확인합니다 : MySQL, MariaDB; MySQL이 열에 너무 오래 줄을 잘라하지 않고 엄격한 <code>sql_mode</code> (<code>STRICT_TRANS_TABLES</code>, MySQL의 기본); 데이터베이스, 테이블이 이동합니다. 그것은 줄을 일치, 그래서 mysql2의 <code>FOUND_ROWS</code> 플래그를 유지, 기본적으로 (Prisma의 어댑터는 <code>foundRows</code>를 호출), 그리고 <code>NO_BACKSLASH_ESCAPES</code> SQL 모드를 해제.</p>
<p>그것의 ids, 이름 및 열쇠는 문자에서 경계된 길이의 열 색인을 붙입니다:</p>
<table>
<thead>
<tr>
<th>키</th>
<th>대부분의</th>
</tr>
</thead>
<tbody><tr>
<td>예를 들어, 아이 (기본 <code>&lt;parent id&gt;/&lt;workflow&gt;#&lt;n&gt;</code>)를 포함한 인스턴스 ID와 그 인스턴스의 일정이 시작(<code>&lt;schedule id&gt;@&lt;time&gt;</code>)</td>
<td>255</td>
</tr>
<tr>
<td>일정 ID</td>
<td>230</td>
</tr>
<tr>
<td>워크플로의 이름, 신호의 이름, <code>key</code> 및 <code>id</code>, concurrency <code>key</code>, rate-limit <code>key</code></td>
<td>255</td>
</tr>
<tr>
<td>저널 항목의 이름 : 단계, 수면 또는 대기의, 그리고 그 엔진은 <code>$compensate:&lt;step&gt;</code> 및 <code>$child:&lt;child id&gt;</code>와 같은 추가</td>
<td>512</td>
</tr>
</tbody></table>
<p>더 이상 <code>RangeError</code>이 SQL을 사용하기 전에 이름을 붙이고 실패합니다. <code>migrate()</code> 및 <code>MySqlWorkflowStore.schemaVersion</code>는 PostgreSQL 저장소입니다. <code>MySqlWorkflowStore.migrationSql()</code>는 동일한 옵션을 가지고 <code>to</code>은 주문에 적용, 각 한 번, <code>MySqlWorkflowStore.migrationStatements()</code>는 <code>schema</code>, <code>from</code> 및 <code>to</code>을 가져와 문자열 당 하나씩을 반환, 전화 당 하나의 문 실행 도구. <code>schema</code>의 자체 버전은 <code>&lt;schema&gt;_migrations</code> 테이블에 가장 높은 하나의 적용입니다.</p>
<h3 id="command-line">명령줄</h3>
<p><code>npx @nestjs/workflows</code>은 배포 단계에서 저장 이동 중 하나 또는 CI에서 확인을 적용합니다. <code>--url</code> (기본 <code>DATABASE_URL</code>) 및 <code>--schema</code> (기본 <code>nest_workflows</code>)가 필요합니다. URL은 저장을 선택합니다: <code>postgres://</code> 또는 <code>postgresql://</code> PostgreSQL에 대한 <code>pg</code> 설치, MySQL의 <code>mysql://</code>, <code>mysql2</code>을 필요로.</p>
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
<td><code>migrationSql()</code>의 SQL을 <code>--from</code>에서 <code>--to</code>로 출력합니다. 데이터베이스가없는 PostgreSQL의 또는 <code>--dialect mysql</code>로 MySQL의 값을 지정합니다. <code>--statement-breakpoints</code>는 drizzle-kit의 문에 분리합니다.</td>
</tr>
</tbody></table>
<h3 id="the-store-contract">상점 계약</h3>
<p><code>PostgresWorkflowStore</code> 및 <code>MySqlWorkflowStore</code>는 <code>WorkflowStore</code> 인터페이스를 구현합니다. 다른 데이터베이스에 대해, 당신의 자신의 프로바이더에서 구현. <code>WorkflowStore</code>의 각 방법의 JSDoc은 어떻게해야 하는지, 그리고 각 규칙이 방지하는지 말한다.</p>
<p><strong>Registration.</strong> 저장소는 <code>registerSource(this)</code>을 주입 가능한 <code>WorkflowStorage</code>를 구성기에 호출하는 정규적인 단일턴 프로바이더입니다. 레지스트리는 한 번에 모양을 체크하고 <code>replace: true</code>를 통과하지 않고 두 번째 등록을 거부하고 <code>WorkflowsModule</code> 초기화 될 때 잠금을 해제하고 사용중인 저장소를 기록합니다. 까다로운 모듈의 프로바이더, 또는 수명주기 후크가 너무 늦게 등록하고 던지기에 등록합니다. 등록된 것은 없는 모듈이 <code>InMemoryWorkflowStore</code>를 사용합니다. 재시작은 모든 실행 인스턴스를 잃고, 두 프로세스는 공유하지 않습니다. <code>transaction</code>을 한 번에 <code>transaction</code>로 <code>start()</code> 및 <code>signal()</code>에 가입 할 수 없으며 처음 경고를 기록 할 수 없습니다. <code>NODE_ENV=production</code>로, 시작은 대신 실패, 패키지의 상점과 인터페이스를 사용하여, 당신이 모듈 옵션에서 <code>allowInMemoryStorage: true</code>을 설정하지 않는.</p>
<p><strong>Atomicity.</strong> 노동자, 신호, 취소, retries, 도지 및 상점을 통해 서로 종결. <code>claim()</code>은 두 명의 근로자에게 한 인스턴스를 임대하지 않아야 하며, <code>write()</code>는 노동자의 임대 보유를 하면서만 쓰아야 하며 <code>signal()</code>는 중단된 인스턴스를 지나서 미끄러지지 않아야 합니다. 따라서 변경된 모든 방법은 상태의 한 상태의 문, 또는 오른쪽 잠금으로 하나의 트랜잭션, 쓰기에 따라 다시 읽지 않습니다. 두 가지 방법은 선택 사항입니다 : <code>createInTransaction()</code> 및 <code>signalInTransaction()</code>, <code>start()</code> 및 <code>signal()</code> 통화 거래 객체, 터치되지. 그들은 그것을 통해 작성해야, 그리고 루트 핸들을 거부, 그의 자신의 것에 대한 소송. PostgreSQL에서 <code>signalInTransaction()</code>는 스냅 샷 후 계속 대기 할 수 있도록 읽지 않은 트랜잭션을 거부합니다.</p>
<p><code>@nestjs/workflows/testing</code>에서 스위트로 <strong>테스트</strong>합니다. <code>workflowStoreContract()</code>는 테스트 케이스, 레이스 포함, 어떤 테스트 런너에 대 한 계약 반환. 튜토리얼의 테스트는 <code>PostgresWorkflowStore</code>에 대한 실행 Drizzle, 그리고 MySQL의 <code>MySqlWorkflowStore</code>에 대한, 당신은 당신의 것에 대해, 빈 테이블에 저장소를 반환 기능과 함께:</p>
<pre data-lang='typescript title="test/drizzle-workflow.store.spec"'><code>// The concurrency cases run too; with one connection, PGlite runs them one statement at a time.
const cases = workflowStoreContract(() =&gt; freshStore(db), { concurrent: true, transaction: (work) =&gt; db.transaction(work) });
for (const c of cases) {
  it(c.name, c.run);
}</code></pre>
<p><code>concurrent: true</code>로, 스위트 레이스는 (한도에 한계), 신호, 서스펜션, 어린이 최종 쓰기, 취소 및 종결, 화물, 도지 및 일정은 각 다른 것에 대해 주장합니다. 60 서스펜션에 대한 60 신호, 예를 들어. 연결 풀이 있는 데이터베이스 서버에서 실행할 수 있습니다. 오른쪽 잠금이 실패하지 않고 저장하는 곳. <code>transaction</code>로, 트랜잭션 중 하나를 열 수있는 기능, 두 가지 옵션 방법의 경우도 실행됩니다. 패키지의 자체 테스트는 손 웜 드리 즐 상점에 대한 스위트를 실행, 인터페이스에 대한 기록 된 상점이 그것을 통과하는 증거로.</p>
<p>작업 큐와 같은 엔진에 내장 된 패키지는 <code>@nestjs/workflows/core</code>에서 스토리지 장치 부품 (시, 화물, 페이로드 코덱, 제한, 임대 작업자 루프 및 일정)을 가져갑니다. 애플리케이션은 필요하지 않습니다.</p>
<h3 id="call-options">통화 옵션</h3>
<table>
<thead>
<tr>
<th>통화</th>
<th>옵션</th>
<th>Explained in</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Workflow(name, options)</code></td>
<td><code>version</code> (기본 <code>1</code>), <code>timeout</code> (<code>timeout</code> 실행; 기본 없음), <code>concurrency</code> (<code>limit</code>, <code>key</code> 당 <code>limit</code>에 대한 <code>key</code> 기능; 배열에서 각각 중 하나), <code>rateLimit</code> (<code>max</code>, <code>duration</code>, <code>key</code> 기능; 각 배열에서), <code>schedules</code> (아래 일정 옵션을 참조)</td>
<td>배포는 안전하게 변경, 전체 작업 흐름을 실행하는 시간, 한 번에 실행하는 방법 제한, 일정에 워크플로우 실행 <a href="#/reliability/workflows#deploy-changes-safely">↗ Deploy changes safely</a> <a href="#/reliability/workflows#time-out-the-whole-workflow">↗ Time out the whole workflow</a> <a href="#/reliability/workflows#limit-how-many-run-at-once">↗ Limit how many run at once</a> <a href="#/reliability/workflows#run-workflows-on-a-schedule">↗ Run workflows on a schedule</a></td>
</tr>
<tr>
<td><code>ctx.step(name, fn, options)</code></td>
<td><code>retry</code>, <code>timeout</code>, <code>heartbeatTimeout</code>, <code>compensate</code>, <code>compensateRetry</code></td>
<td>워크플로우, 롱런닝 단계 <a href="#/reliability/workflows#write-the-workflow">↗ Write the workflow</a> <a href="#/reliability/workflows#long-running-steps">↗ Long-running steps</a></td>
</tr>
<tr>
<td><code>ctx.waitForSignal(name, signal, options)</code></td>
<td><code>key</code>, <code>timeout</code> (<code>null</code>를 전달할 때 해결), <code>match</code> (페이로드에 순수한 필터)</td>
<td><a href="#/reliability/workflows#wait-for-the-delivery-webhook">배달 webhook을 기다리고 있습니다.</a></td>
</tr>
<tr>
<td><code>ctx.sleep(name, duration)</code></td>
<td><code>until</code> (<code>Date</code> 또는 epoch milliseconds)를 가진 기간, 또는 목표</td>
<td><a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">일주일에 수면을 설명하고, 검토를 요청합니다.</a></td>
</tr>
<tr>
<td><code>ctx.waitForAny(name, conditions)</code></td>
<td>조건의 객체: <code>ctx.signalWait(signal, options)</code> (<code>key</code>, <code>match</code>), <code>ctx.timer(duration)</code> (기간, <code>until</code>를 가진 객체), 또는 어린이 핸들. 수상자 <code>key</code> 및 <code>value</code>와 함께 해결</td>
<td><a href="#/reliability/workflows#wait-for-whichever-comes-first">먼저 오는 것을 기다릴 것.</a></td>
</tr>
<tr>
<td><code>ctx.startChild(workflow, input, options)</code>, <code>ctx.executeChild(workflow, input, options)</code></td>
<td><code>id</code> (기본적으로 부모의 <code>id</code>, 워크플로의 이름과 수, <code>order-71e1973d/shipment#1</code>, <code>version</code>, <code>timeout</code>, <code>parentClose</code> (<code>'cancel'</code>, <code>'terminate'</code> 또는 <code>'abandon'</code>; 기본 <code>'cancel'</code>), <code>priority</code> (기본 부모의), <code>concurrencyKey</code>, <code>rateLimitKey</code></td>
<td><a href="#/reliability/workflows#start-child-workflows">시작 아이 워크플로우</a></td>
</tr>
<tr>
<td><code>ctx.setStatus(status)</code></td>
<td>16 KiB 또는 <code>undefined</code>의 JSON 값은 삭제합니다.</td>
<td><a href="#/reliability/workflows#report-its-status">그 상태를 보고합니다.</a></td>
</tr>
<tr>
<td><code>ctx.schedule</code></td>
<td>호출이 아닌: 일정의 <code>id</code> 및 인스턴스를 시작된 발생시 <code>at</code>, <code>null</code></td>
<td><a href="#/reliability/workflows#run-workflows-on-a-schedule">일정에 작업 흐름</a></td>
</tr>
<tr>
<td><code>WorkflowClient.start(workflow, input, options)</code></td>
<td><code>id</code> (기본 임의 UUID, 또는 단계에서 파생 된 단계 하나), <code>version</code> (기본 가장 높은 등록), <code>timeout</code> (기본적으로 데코레이터), <code>transaction</code>, <code>priority</code> (1에서 2,097,151, 먼저 낮은; 기본 없음, 모든 이전), <code>concurrencyKey</code>, <code>rateLimitKey</code> (키의 상속)</td>
<td>주문으로 시작, 한 번에 몇 번 실행하는 방법 제한 <a href="#/reliability/workflows#start-it-with-the-order">↗ Start it with the order</a> <a href="#/reliability/workflows#limit-how-many-run-at-once">↗ Limit how many run at once</a></td>
</tr>
<tr>
<td><code>WorkflowClient.signal(signal, payload, options)</code></td>
<td><code>key</code>, <code>id</code> (동명과 <code>id</code> 신호를 한 번 저장; 단계 내부에서 파생), <code>transaction</code></td>
<td><a href="#/reliability/workflows#with-cqrs">CQRS와</a> 함께 <a href="#/reliability/workflows#wait-for-the-delivery-webhook">배달 webhook을 기다리고 있습니다.</a></td>
</tr>
<tr>
<td><code>WorkflowClient.startAndWait(workflow, input, options, wait)</code></td>
<td><code>start()</code>의 옵션, 하지만 <code>transaction</code>, <code>result()</code>의 <code>wait</code></td>
<td><a href="#/reliability/workflows#wait-for-a-result">결과에 대한 기대</a></td>
</tr>
<tr>
<td><code>WorkflowClient.result(id, options)</code></td>
<td><code>timeout</code> (벽시; 기본 없음), <code>signal</code> (지갑을 때 기다리십시오)</td>
<td><a href="#/reliability/workflows#wait-for-a-result">결과에 대한 기대</a></td>
</tr>
<tr>
<td><code>WorkflowClient.getStatus(id, options)</code></td>
<td><code>journal</code>, <code>children</code></td>
<td>상태를 보고, 자녀의 워크플로우를 시작합니다. <a href="#/reliability/workflows#report-its-status">↗ Report its status</a> <a href="#/reliability/workflows#start-child-workflows">↗ Start child workflows</a></td>
</tr>
<tr>
<td><code>WorkflowClient.cancel(id, reason)</code>, <code>terminate(id, reason)</code></td>
<td>아무도</td>
<td>고객 지원은 주문, 재량, 삭제 또는 종료를 취소 <a href="#/reliability/workflows#let-customer-support-cancel-an-order">↗ Let customer support cancel an order</a> <a href="#/reliability/workflows#retry-delete-or-terminate">↗ Retry, delete or terminate</a></td>
</tr>
<tr>
<td><code>WorkflowClient.list(filter)</code></td>
<td><code>status</code> (하나 또는 목록), <code>workflow</code>, <code>version</code>, <code>parentId</code>, <code>scheduleId</code>, <code>limit</code> (기본 <code>100</code>), <code>offset</code></td>
<td><a href="#/reliability/workflows#deploy-changes-safely">Deploy가 안전하게 변경합니다.</a></td>
</tr>
<tr>
<td><code>WorkflowClient.retry(id, options)</code></td>
<td><code>timeout</code> (현재 <code>timeout</code>을 실행하거나, <code>false</code>는 아무도; 기본값은 인스턴스의)</td>
<td><a href="#/reliability/workflows#retry-delete-or-terminate">Retry, delete 또는 종결</a></td>
</tr>
<tr>
<td><code>WorkflowClient.delete(id, options)</code></td>
<td><code>force</code> (불평한 인스턴스를 삭제; 기본 <code>false</code>)</td>
<td><a href="#/reliability/workflows#retry-delete-or-terminate">Retry, delete 또는 종결</a></td>
</tr>
<tr>
<td><code>WorkflowClient.purge(options)</code></td>
<td><code>olderThan</code> (필수), <code>status</code> (기본 <code>completed</code>, <code>failed</code> 및 <code>cancelled</code>), <code>batchSize</code> (기본 <code>500</code>)</td>
<td><a href="#/reliability/workflows#purge-finished-instances">Purge가 완료된 인스턴스</a></td>
</tr>
<tr>
<td><code>WorkflowClient.schedules</code> 또는 주입 가능한 <code>WorkflowSchedules</code></td>
<td><code>upsert(id, options)</code> (<code>workflow</code>, 옵션 및 <code>version</code> 및 JSON <code>input</code>), <code>get(id)</code>, <code>list(filter)</code> (<code>workflow</code>, <code>limit</code>, <code>offset</code>), <code>remove(id)</code>, <code>pause(id)</code> 및 <code>resume(id)</code> (Nither는 <code>input</code> 저장을 다시 암호화) <code>trigger(id)</code> (<code>workflow</code>를 등록하는 과정에서, 일정이 <code>version</code>를 핀하지 않고 <code>preview(schedule, options)</code> (스케일의 ID 또는 타이밍; <code>from</code>, <code>count</code>, 기본 <code>10</code>)</td>
<td><a href="#/reliability/workflows#run-workflows-on-a-schedule">일정에 작업 흐름</a></td>
</tr>
<tr>
<td><code>@StartOn(event, options)</code></td>
<td><code>id</code> (필수), <code>input</code> (기본 이벤트), <code>priority</code>, <code>concurrencyKey</code>, <code>rateLimitKey</code> (<code>start()</code>의 값으로, 또는 이벤트의 기능, <code>undefined</code>이 기본을 나타낸다)</td>
<td><a href="#/reliability/workflows#with-cqrs">CQRS와</a></td>
</tr>
<tr>
<td><code>@SignalOn(event, options)</code></td>
<td><code>signal</code>, <code>key</code>, <code>id</code>, <code>payload</code> (기본값 사건)</td>
<td><a href="#/reliability/workflows#with-cqrs">CQRS와</a></td>
</tr>
<tr>
<td><code>EventBus.publish(event, context)</code>, <code>publishAll(events, context)</code>, 골수 <code>commit(context)</code> (<code>@nestjs/cqrs</code> 12.1 이상)</td>
<td><code>transaction</code>, 한 번 <code>WorkflowsCqrsModule</code>가 가져오기 된 파견자 컨텍스트에서 읽으십시오</td>
<td><a href="#/reliability/workflows#with-cqrs">CQRS와</a></td>
</tr>
</tbody></table>
<p>단계의 기능은 <code>idempotencyKey</code>, <code>attempt</code>, <code>signal</code>, <code>progress</code> 및 <code>heartbeat()</code>를받습니다. 보상은 동일하게 수신되며 작업 흐름이 undone 인 이유를 포함합니다.</p>
<p><code>@Workflow()</code> 또는 <code>upsert()</code>로 저장 된 일정은 다음과 같은 옵션을 가지고 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>이름 *</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>@Workflow()</code>에서 필수</td>
<td>애플리케이션에서 고유 <code>:</code> 문자, 숫자, <code>.</code>, <code>:</code>, <code>_</code> 및 <code>-</code><code>.</code> <code>upsert()</code>는 첫 번째 인수로 취합니다<code>.</code></td>
</tr>
<tr>
<td><code>cron</code>, <code>every</code>, <code>rrule</code></td>
<td>3 중 하나가 필요합니다.</td>
<td>5개의 필드의 cron expression, 또는 6초의 첫 번째; <code>startAt</code>에서 계산된 최소 두 번째의 간격; 또는 RFC 5545 재발성 규칙</td>
</tr>
<tr>
<td><code>tz</code></td>
<td><code>'UTC'</code></td>
<td><code>cron</code>과 <code>rrule</code>의 IANA 시간대. <code>every</code>에 없습니다.</td>
</tr>
<tr>
<td><code>startAt</code>, <code>endAt</code></td>
<td>아무도</td>
<td><code>startAt</code> 이전의 발생이거나 <code>endAt</code> 이후의 발생이 없습니다.</td>
</tr>
<tr>
<td><code>limit</code></td>
<td>아무도</td>
<td>몇 가지가 종료되기 전에 시작</td>
</tr>
<tr>
<td><code>missed</code></td>
<td><code>'skip'</code></td>
<td>노동자가 시작되지 않았습니다 : <code>'skip'</code>, <code>'once'</code> 또는 <code>'all'</code></td>
</tr>
<tr>
<td><code>overlap</code></td>
<td><code>'skip'</code></td>
<td>시작된 경우 발생되는 발생은 다음과 같습니다. <code>'skip'</code>, <code>'allow'</code>, <code>'cancel-previous'</code> 또는 <code>'buffer-one'</code></td>
</tr>
<tr>
<td><code>priority</code></td>
<td>아무도</td>
<td>인스턴스의 우선 순위가 시작되었습니다.</td>
</tr>
<tr>
<td><code>input</code></td>
<td>아무도</td>
<td>인스턴스의 입력: JSON 값, 또는 <code>@Workflow()</code>에서 발생의 함수</td>
</tr>
</tbody></table>
<h3 id="events">이벤트</h3>
<p><code>WorkflowEvents.events$</code>는 각 사건을 방출하고, 예를 들면 <code>nestjs:workflows:step-failed</code>를 위한 <code>nestjs:workflows:&lt;type&gt;</code> 진단 수로에, 발행합니다. 모든 페이로드에는 <code>type</code>, <code>id</code> (예 :), <code>workflow</code>, <code>version</code> 및 <code>at</code> (밀리 초에서 엔진의 시간)가 있습니다.</p>
<table>
<thead>
<tr>
<th>이벤트</th>
<th>다른 필드</th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>workflow-started</code></td>
<td>아무도</td>
<td>인스턴스의 첫 번째 실행</td>
</tr>
<tr>
<td><code>workflow-resumed</code></td>
<td><code>run</code></td>
<td>나중에 실행 시작: 대기 후, 수면, 재발 또는 충돌</td>
</tr>
<tr>
<td><code>workflow-suspended</code></td>
<td><code>wakeAt</code>, <code>waits</code></td>
<td>인스턴스를 파는 실행</td>
</tr>
<tr>
<td><code>step-completed</code></td>
<td><code>step</code>, <code>attempt</code>, <code>durationMs</code></td>
<td>단계 시도가 성공했습니다.</td>
</tr>
<tr>
<td><code>step-failed</code></td>
<td><code>step</code>, <code>attempt</code>, <code>error</code>, <code>retryAt</code></td>
<td>단계 시도 실패; <code>retryAt</code>는 <code>null</code> 단계가 포기했을 때</td>
</tr>
<tr>
<td><code>signal-received</code></td>
<td><code>wait</code>, <code>signal</code>, <code>signalId</code></td>
<td>대기가 신호가 발생했습니다.</td>
</tr>
<tr>
<td><code>signal-timed-out</code></td>
<td><code>wait</code>, <code>signal</code></td>
<td>일치하는 신호 없이 통과된 대기의 마감</td>
</tr>
<tr>
<td><code>workflow-compensating</code></td>
<td><code>error</code></td>
<td>인스턴스가 실패하거나 취소되고, undoing 시작</td>
</tr>
<tr>
<td><code>step-compensated</code></td>
<td><code>step</code>, <code>attempt</code></td>
<td>단계의 보상을 완료했습니다.</td>
</tr>
<tr>
<td><code>workflow-completed</code></td>
<td><code>output</code></td>
<td>완료된 인스턴스</td>
</tr>
<tr>
<td><code>workflow-failed</code></td>
<td><code>error</code></td>
<td>인스턴스가 실패한 후 보상 ran</td>
</tr>
<tr>
<td><code>workflow-cancelled</code></td>
<td><code>error</code></td>
<td>이 인스턴스는 보상이 ran 후 취소되었습니다. <code>error.message</code>은 이유입니다.</td>
</tr>
<tr>
<td><code>workflow-compensation-failed</code></td>
<td><code>error</code></td>
<td>보상은 반도를 포기했다. 사람이 필요</td>
</tr>
<tr>
<td><code>journal-large</code></td>
<td><code>entries</code>, <code>bytes</code></td>
<td>저널은 <code>journal.warnEntries</code> 또는 <code>journal.warnBytes</code>에 도달; 한 번에 한 번</td>
</tr>
<tr>
<td><code>workflow-retried</code></td>
<td><code>from</code>, <code>error</code></td>
<td><code>retry()</code>는 <code>failed</code> 또는 <code>compensation_failed</code> 인스턴스를 다시 열었습니다. <code>error</code>는 한 가지가 있었습니다.</td>
</tr>
<tr>
<td><code>workflow-deleted</code></td>
<td><code>status</code></td>
<td><code>delete()</code>은 인스턴스를 제거; <code>status</code>는 한 가지가 있었다</td>
</tr>
<tr>
<td><code>custom-status</code></td>
<td><code>status</code></td>
<td>write는 인스턴스의 사용자 정의 상태를 변경</td>
</tr>
<tr>
<td><code>child-started</code></td>
<td><code>child</code>, <code>childWorkflow</code>, <code>childVersion</code></td>
<td>인스턴스가 아이를 시작한다고</td>
</tr>
<tr>
<td><code>schedule-skipped</code></td>
<td><code>reason</code> (<code>'missed'</code> 또는 <code>'overlap'</code>), <code>from</code>, <code>to</code></td>
<td>발생 시 일정이 종료됩니다. <code>id</code>은 일정입니다.</td>
</tr>
</tbody></table>
<p>인스턴스는 한 추적에 맵을 붙이고, 어느 프로세스가 그 일 또는 주 동안 실행되므로, 예를 들어 <code>id</code>에 의해 추적을 키우십시오. 예를 들어 <code>workflow-started</code>에서 최종 이벤트(<code>workflow-completed</code>, <code>workflow-failed</code>, <code>workflow-cancelled</code> 또는 <code>workflow-compensation-failed</code>)로 루트 스팬입니다. 각 실행은 <code>workflow-started</code> 또는 <code>workflow-resumed</code>에서 <code>workflow-suspended</code> 또는 최종 이벤트에 어린이 스팬입니다. 각 단계 시도는 <code>step-completed</code>에서 끝나는 그 안쪽에 경간, <code>durationMs</code>는 그것의 시작을, 또는 <code>step-failed</code>에 줍니다. 다른 행사는 실행의 경간에 이벤트입니다. Tracing 도구는 진단 채널에 가입하므로이 애플리케이션에 코드가 필요하지 않습니다.</p>
<h3 id="errors">오류</h3>
<p>패키지의 오류는 <code>WorkflowError</code>을 확장, 두 가지를 제외하고는 제어 흐름 또는 던지기로. 실패한 인스턴스에 발견 된 것은 <code>error</code>의 이름으로, 있습니다.</p>
<table>
<thead>
<tr>
<th>오류</th>
<th>HTTP 상태</th>
<th>때 제기</th>
</tr>
</thead>
<tbody><tr>
<td><code>WorkflowIdConflictError</code></td>
<td><code>409</code></td>
<td>기존 ID와 함께 시작하지만 다른 워크플로우 또는 입력, 신호()는 다른 키와 동일한 신호를 위해 이미 사용되거나 <code>startChild()</code>를 다른 워크플로우, 부모 또는 입력이 사용됨을 <code>id</code>로 사용합니다.</td>
</tr>
<tr>
<td><code>WorkflowNotFoundError</code></td>
<td><code>404</code></td>
<td><code>cancel()</code>, <code>terminate()</code>, <code>retry()</code>, <code>delete()</code> 또는 <code>result()</code>는 알 수없는 일정 ID, <code>start()</code> 또는 일정 <code>trigger()</code>의 워크플로우를 사용하여 일정 방법을 설명 할 수 없습니다.</td>
</tr>
<tr>
<td><code>WorkflowStateError</code></td>
<td><code>409</code></td>
<td><code>failed</code> 또는 <code>compensation_failed</code>이 아닌 경우 <code>retry()</code>, 또는 그 보상은 ran; <code>force</code>없이 불완전한 인스턴스의 <code>delete()</code>; 예를 들어 다른 변경을 경주 중; <code>upsert()</code> 또는 <code>remove()</code> 선언 된 일정</td>
</tr>
<tr>
<td><code>NonRetryableStepError</code></td>
<td>아무도</td>
<td>당신은 재발하지 않고 단계에 실패</td>
</tr>
<tr>
<td><code>StepFailedError</code></td>
<td>아무도</td>
<td><code>run()</code> 내부, <code>step</code>가 포기했습니다. <code>step</code>, <code>attempts</code> 및 <code>cause</code>로 원래 오류의 이름과 메시지</td>
</tr>
<tr>
<td><code>StepTimeoutError</code></td>
<td>아무도</td>
<td><code>timeout</code> 또는 <code>heartbeatTimeout</code>를 지나는 단계 시도. Retried</td>
</tr>
<tr>
<td><code>WorkflowFailedError</code></td>
<td>아무도</td>
<td><code>ctx.fail()</code>는 인스턴스를 실패했습니다. 또한 <code>result()</code>와 <code>startAndWait()</code>는, 그 인스턴스를 완료하지 않고 종료된 인스턴스를 위해, 그 상태와 그 오류가 발생하지 않습니다.</td>
</tr>
<tr>
<td><code>ChildWorkflowFailedError</code></td>
<td>아무도</td>
<td>아이가 실패한 경우, 취소되거나 종료되었습니다. <code>ctx.executeChild()</code>과 어린이 <code>result()</code>가 부모에 던지는 것은 어린이 <code>workflow</code>, <code>instanceId</code>, <code>status</code> 및 <code>cause</code>로 오류가 발생했습니다. <code>WorkflowFailedError</code> 확장</td>
</tr>
<tr>
<td><code>WorkflowResultTimeoutError</code></td>
<td>아무도</td>
<td><code>result()</code> 또는 <code>startAndWait()</code>는 <code>timeout</code>, <code>instanceId</code> 및 <code>timeoutMs</code>와 함께 시작되었습니다. 이 인스턴스는 실행 유지</td>
</tr>
<tr>
<td><code>WorkflowDefinitionError</code></td>
<td>아무도</td>
<td>한 번 실행하거나 <code>ctx</code> 호출에 사용되는 이름. 이 경우 보상이 없게됩니다.</td>
</tr>
<tr>
<td><code>WorkflowNonDeterminismError</code></td>
<td>아무도</td>
<td>인스턴스를 실행하는 배포, 삭제 또는 재주문 단계. <code>WorkflowDefinitionError</code> 확장. 안전하게 배포 <a href="#/reliability/workflows#deploy-changes-safely">↗ Deploy changes safely</a></td>
</tr>
<tr>
<td><code>WorkflowInterrupt</code></td>
<td>아무도</td>
<td>엔진의 제어 흐름 (스펜션, 취소). 그것을 재화; <code>isWorkflowInterrupt()</code> 그것을 식별</td>
</tr>
<tr>
<td><code>WorkflowTimeoutError</code></td>
<td>아무도</td>
<td>즉, 그 실행 시간의 끝을 ran 인스턴스에 의해서만: 그것은 보상 및 실패</td>
</tr>
<tr>
<td><code>WorkflowCancelledError</code></td>
<td>아무도</td>
<td>이름만 취소된 경우: 그 메시지는 이유입니다.</td>
</tr>
<tr>
<td><code>WorkflowTerminatedError</code></td>
<td>아무도</td>
<td><code>cancelled</code>로 끝나는 종결된 인스턴스에서만 해당 메시지는 이유입니다.</td>
</tr>
<tr>
<td><code>WorkflowDeletedError</code></td>
<td>아무도</td>
<td><code>delete()</code>가 <code>force</code>로 옮긴 부모 <code>ChildWorkflowFailedError</code>의 원인으로, 그 전에 아이를 제거하면</td>
</tr>
<tr>
<td><code>WorkflowJournalLimitError</code></td>
<td>아무도</td>
<td>이름에 의해, 그 저널이 <code>journal.maxEntries</code> 또는 <code>journal.maxBytes</code>에 도달 한 경우: 그것은 보상 및 실패</td>
</tr>
<tr>
<td><code>WorkflowSchemaError</code></td>
<td>아무도</td>
<td><code>schema</code>의 <code>PostgresWorkflowStore</code> 또는 <code>MySqlWorkflowStore</code>는 <code>migrate</code>가 꺼져 있거나 실패한 경우 패키지의 마이그레이션 뒤에 있습니다 (<code>cause</code>; MySQL에서 다음 실행 된 이력서가있는 메시지 이름) : 시작 및 모든 호출이 고정 될 때까지 실패합니다. <code>schema</code>, <code>version</code> 및 <code>requiredVersion</code>을 사용하여. <code>@nestjs/workflows/postgres</code>과 <code>@nestjs/workflows/mysql</code>에서</td>
</tr>
</tbody></table>
<p><code>MySqlWorkflowStore</code>은 SQL (<a href="#/reliability/workflows#mysql-store">MySQL 저장소</a>) 이전에 <code>RangeError</code>의 열보다 id, name 또는 key를 더 이상 거부합니다. 거래에 있는 deadlock는 MySQL의 오류 1213로 도달합니다. 저장소가 재발하지 않는 것이 아니라, 그 이후로도 쓰이는 것입니다.</p>
`,
  en: `<p><code>@nestjs/workflows</code> runs processes that take days, such as fulfilling an order, as one <code>async</code> method whose steps are kept in your database and survive restarts.</p>
<p>Some business processes take days and span several systems. In an online store for cat food and supplies, fulfilling an order means:</p>
<ol>
<li>Charge the customer's card with the payment provider.</li>
<li>Reserve the items in the warehouse.</li>
<li>Wait up to 3 days for the carrier's <code>shipment.delivered</code> webhook.</li>
<li>If it never arrives, or the carrier brings the parcel back, refund the charge and release the stock. Otherwise, wait 7 days and ask the customer for a review.</li>
</ol>
<p>The process must survive deploys and crashes, charge exactly once, undo its work when it fails, and tell support where every order stands. With <code>@nestjs/workflows</code> you write it as one <code>async</code> method on an injectable class. Each side effect runs in a journaled <strong>step</strong>. After a restart, the method runs again from the top, and completed steps return their recorded results instead of running twice. Waits and sleeps park the instance in your own database, where any process on any host can pick it up when it's due. There is no workflow server to run.</p>
<h2 id="workflows-queues-or-sagas">Workflows, queues or sagas?</h2>
<p>Nest already has two tools for work that happens later, and each stays the right choice for its job:</p>
<ul>
<li><strong><a href="#/application/queues#bullmq-installation">BullMQ</a></strong> runs one unit of background work at a time, such as sending an email or transcoding a video, with concurrency limits, rate limits, priorities, and delayed or repeatable jobs. A process with a single delayed action ("cancel the order if it isn't paid within an hour") is a delayed job plus a status column.</li>
<li><strong><a href="#/recipes/cqrs#sagas">CQRS sagas</a></strong> turn events into commands inside one process. They fit reactions where losing in-flight state on a restart is acceptable. Where it isn't, the same events can start and signal workflows: see <a href="#/reliability/workflows#with-cqrs">With CQRS</a>.</li>
<li><strong>Workflows</strong> fit a process with several steps that waits hours or days for timers or outside events, must survive restarts and deploys, and must undo its completed steps when it fails or is cancelled. They have concurrency limits, rate limits, priorities and schedules of their own, and a step can still hand heavy work to a BullMQ queue.</li>
</ul>
<p>A workflow instance is a row in your application's database, so starting one can be part of the transaction that saves the order: pass the transaction to <code>start()</code> as its <code>transaction</code> option. The order and its fulfilment commit together or not at all. A job queue writes through its own connection (Redis, or BullMQ's own PostgreSQL pool), so saving an order and enqueueing its job are two writes, and a crash between them loses one. The same goes for signals: a webhook can update the order and wake its workflow in one transaction.</p>
<p>The tutorial below shows where queues and sagas run out: code that continues after a durable wait (<a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">Sleep for a week, then ask for a review</a>), an event racing a deadline (<a href="#/reliability/workflows#wait-for-the-delivery-webhook">Wait for the delivery webhook</a>), and compensation that survives a crash (<a href="#/reliability/workflows#let-customer-support-cancel-an-order">Let customer support cancel an order</a>).</p>
<h2 id="installation">Installation</h2>
<p>To get started, install the required dependency:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/workflows</code></pre>
<p>The tutorial keeps its workflows in PostgreSQL, with the package's own store, and uses Drizzle, registered through <a href="#/data/drizzle"><code>@nestjs/drizzle</code></a>. <a href="#/reliability/workflows#keep-workflows-in-your-database">Keep workflows in your database</a> shows the store with TypeORM too, and the package's MySQL store. The tests on this page use <a href="https://pglite.dev">PGlite</a>, so they need no server.</p>
<p>Orders live in the example application's own table, <code>orders</code>. The tutorial uses in-memory stand-ins for the payment provider's SDK (<code>PaymentProviderClient</code>), the stock table (<code>InventoryService</code>) and the mail provider (<code>MailService</code>). Like the real systems, they deduplicate requests by idempotency key. Orders have this shape:</p>
<pre data-lang='typescript title="orders/order.ts"'><code>export interface OrderItem {
  productId: string;
  quantity: number;
  /** Unit price in cents. */
  price: number;
}

/** How the carrier ships it. Express orders are fulfilled first. */
export type Shipping = 'standard' | 'express';

export type OrderStatus = 'placed' | 'delivered' | 'returned' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shipping: Shipping;
  /** In cents. */
  total: number;
  status: OrderStatus;
}

export class PlaceOrderDto {
  userId: string;
  items: OrderItem[];
  /** Default 'standard'. */
  shipping?: Shipping;
}

export interface FulfilmentResult {
  chargeId: string;
  trackingNumber: string;
}</code></pre>
<h3 id="register-the-module">Register the module</h3>
<p>Import <code>WorkflowsModule</code> once, in the root module, next to <a href="#/data/drizzle"><code>DrizzleModule</code></a>, which registers the Drizzle database that <code>@InjectDrizzle()</code> injects. Workflow classes are ordinary providers, so they go in <code>providers</code> next to the services they inject. This is the finished module: the workflows and the controllers it lists are written in the following sections, and the first provider is the package's PostgreSQL store, which <a href="#/reliability/workflows#keep-workflows-in-your-database">Keep workflows in your database</a> explains.</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { WorkflowsModule, WorkflowStorage } from '@nestjs/workflows';
import { fromDrizzle, PostgresWorkflowStore } from '@nestjs/workflows/postgres';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Database } from './database/drizzle.js';
import * as schema from './database/schema.js';
import { InventoryService } from './inventory/inventory.service.js';
import { InvoiceBatchWorkflow } from './invoices/invoice-batch.workflow.js';
import { InvoicesController } from './invoices/invoices.controller.js';
import { InvoicesService } from './invoices/invoices.service.js';
import { MailService } from './mail/mail.service.js';
import { OrderFulfilmentWorkflow } from './orders/order-fulfilment.workflow.js';
import { OrdersController } from './orders/orders.controller.js';
import { OrdersService } from './orders/orders.service.js';
import { PaymentProviderClient } from './payments/payment-provider.client.js';
import { PaymentsService } from './payments/payments.service.js';
import { CarrierWebhookController } from './shipping/carrier-webhook.controller.js';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // Drizzle on PostgreSQL: a pg pool on DATABASE_URL, closed after the worker handed its instances back
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema }),
    }),
    WorkflowsModule.forRoot({
      worker: {
        concurrency: 10, // instances this process executes at once
        leaseDuration: '30s', // how long a crashed process keeps its instances
        shutdownTimeout: '10s', // how long a deploy waits for running steps
      },
    }),
  ],
  controllers: [OrdersController, CarrierWebhookController, InvoicesController],
  providers: [
    {
      // Instances and journals in your database, in a schema of their own (nest_workflows)
      provide: PostgresWorkflowStore,
      inject: [getDrizzleToken(), WorkflowStorage],
      useFactory: (db: Database, workflowStorage: WorkflowStorage) =&gt;
        new PostgresWorkflowStore({ executor: fromDrizzle(db) }, workflowStorage),
    },
    OrdersService,
    PaymentProviderClient,
    PaymentsService,
    InventoryService,
    MailService,
    InvoicesService,
    OrderFulfilmentWorkflow,
    InvoiceBatchWorkflow,
  ],
})
export class AppModule {}</code></pre>
<blockquote>
<p><strong>Hint</strong> The tutorial reads <code>process.env</code> directly, to stay short. In an application, load the environment through <a href="#/application/configuration"><code>@nestjs/config</code></a> with a validation schema, so a missing <code>DATABASE_URL</code> stops the application at startup, and read it from <code>ConfigService</code> in the factory.</p>
</blockquote>
<p>Every option is optional: <code>WorkflowsModule.forRoot()</code> works as is. To read them from <code>ConfigService</code>, use <code>forRootAsync()</code> with a factory, or with a <code>useClass</code> class that implements <code>WorkflowsOptionsFactory</code> and its <code>createWorkflowsOptions()</code> method.</p>
<p>The <code>worker</code> runs inside your application process. It polls for due instances every second, and a local <code>start()</code> or <code>signal()</code> wakes it immediately. It claims due instances under a lease and renews the lease every third of <code>leaseDuration</code>. If the process dies, its instances are claimable again once the lease expires. Set <code>worker: false</code> on processes that should only start, signal and inspect workflows, such as API pods. A step gets 3 attempts by default, with a backoff that starts at 1 second and doubles up to 5 minutes. A <code>retry</code> option here changes that default.</p>
<p>In <code>main.ts</code>, enable shutdown hooks. On <code>SIGTERM</code> the worker stops claiming, aborts the <code>signal</code> of running steps, waits up to <code>shutdownTimeout</code>, and hands the instances it stopped back to the store. Another process then picks them up at once instead of waiting for the lease.</p>
<pre data-lang='typescript title="main.ts"'><code>import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // On SIGTERM, stop claiming work and hand running instances back.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();</code></pre>
<h3 id="keep-workflows-in-your-database">Keep workflows in your database</h3>
<p>Workflow instances, their journals, the signals they wait for and the signals sent live in a <strong>store</strong>. Until you register one, the module keeps them in memory: fine for a first run, but a restart loses every running order, and two processes don't share them.</p>
<blockquote>
<p><strong>Warning</strong> With <code>NODE_ENV=production</code> and no store registered, startup fails, unless you set <code>allowInMemoryStorage: true</code>.</p>
</blockquote>
<p>On PostgreSQL, register the package's store, <code>PostgresWorkflowStore</code> from <code>@nestjs/workflows/postgres</code>. It runs its SQL through the database client your application already has, so it can join your transactions. It's an ordinary provider, registered once, in the root module, next to <code>WorkflowsModule</code>: both are application-wide. In <code>AppModule</code> above, it's the first provider: a factory that injects the Drizzle database and the <code>WorkflowStorage</code> registry, which the store registers itself with.</p>
<p><code>fromDrizzle(db)</code> is the store's <strong>executor</strong>: it runs the store's statements through your Drizzle database, whichever driver it uses, such as <code>pg</code> or PGlite. <code>fromPg(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> and <code>fromKysely(db)</code> do the same for a node-postgres pool, TypeORM, Prisma and Kysely. At startup, the module logs <code>WorkflowStorage: PostgresWorkflowStore</code>.</p>
<p><strong>The schema.</strong> There's nothing to create for workflows: no tables, entities or Prisma models. The store keeps its tables in a schema of its own, <code>nest_workflows</code> (the <code>schema</code> option names another), and creates and migrates it itself. On MySQL, which has no schemas, they're tables of the connection's database, with the schema's name as their prefix: <code>nest_workflows_instances</code> and so on.</p>
<table>
<thead>
<tr>
<th>Table</th>
<th>What it holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>nest_workflows.instances</code></td>
<td>Each workflow instance: its input, status, output or error, when it's due, and its lease</td>
</tr>
<tr>
<td><code>nest_workflows.journal</code></td>
<td>Each instance's recorded steps, sleeps, waits and compensations, with their results</td>
</tr>
<tr>
<td><code>nest_workflows.waits</code></td>
<td>The signals a suspended instance waits for</td>
</tr>
<tr>
<td><code>nest_workflows.signals</code></td>
<td>The signals sent, until <code>purge()</code> deletes the ones no instance can take any more</td>
</tr>
<tr>
<td><code>nest_workflows.schedules</code></td>
<td>The schedules, with their spec, state and next run</td>
</tr>
<tr>
<td><code>nest_workflows.rate_limits</code></td>
<td>The rate-limit windows, per workflow and key</td>
</tr>
<tr>
<td><code>nest_workflows.migrations</code></td>
<td>The versions of the store's schema applied</td>
</tr>
</tbody></table>
<p>They belong to the store: your migrations don't create them, and your own tables can't collide with them.</p>
<p><strong>Migrations.</strong> The package ships the schema as versioned migrations, and the store applies them itself. With the <code>migrate</code> option, it applies the ones the schema hasn't had yet at startup, before the worker runs, in one transaction that holds an advisory lock: of several processes that start together, one migrates, and the others find nothing left to do. <code>migrate</code> defaults to <code>true</code>, except with <code>NODE_ENV=production</code>. So in development and in tests, the store creates its schema on the first start, and your migrations only create your own tables, here <code>orders</code>.</p>
<p>In production, apply the migrations before the new version of your application starts, as you apply your own, so that no process changes the schema while it boots: in the middle of a rolling deploy, that would lock busy tables, and a least-privilege database user can't do it anyway. The package's command line does it from your deploy step, next to <code>npx drizzle-kit migrate</code>. It reads the database from <code>DATABASE_URL</code>, or from <code>--url</code>, and needs <code>pg</code> installed:</p>
<pre data-lang="bash"><code>$ npx @nestjs/workflows status
Schema "nest_workflows" is at version 0; this version of @nestjs/workflows needs version 1.
$ npx @nestjs/workflows migrate
Migrated schema "nest_workflows" to version 1 (applied 1).</code></pre>
<p><code>status</code> exits with 1 while the schema is behind, which makes it a check for CI. To apply the migrations with your own migration tool instead, take their SQL from <code>npx @nestjs/workflows sql</code>, or from <code>PostgresWorkflowStore.migrationSql()</code> in code: the statements of every migration, one per paragraph, with the bookkeeping that records the version. Run them in one transaction, as TypeORM's and Drizzle's migrators do. With TypeORM, that's a migration of your own, next to the ones it generates for your entities:</p>
<pre data-lang='typescript title="typeorm/migrations/1790801342207-WorkflowStore.ts"'><code>import { PostgresWorkflowStore } from '@nestjs/workflows/postgres';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class WorkflowStore1790801342207 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise&lt;void&gt; {
    await queryRunner.query(PostgresWorkflowStore.migrationSql());
  }

  async down(): Promise&lt;void&gt; {
    throw new Error('The workflow store has no down migrations.');
  }
}</code></pre>
<p>With drizzle-kit, create a custom migration, and fill the file it creates with the SQL, a <code>--&gt; statement-breakpoint</code> line between the statements: Drizzle's migrator then runs them one at a time, which PGlite requires. In code, <code>migrationSql()</code> with <code>statementBreakpoints: true</code> returns the same.</p>
<pre data-lang="bash"><code>$ npx drizzle-kit generate --custom --name=workflows
$ npx @nestjs/workflows sql --statement-breakpoints &gt; drizzle/20261103120000_workflows/migration.sql</code></pre>
<p>On MySQL, <code>MySqlWorkflowStore.migrationStatements()</code> returns the statements one per string, and a TypeORM migration runs them one per call:</p>
<pre data-lang='typescript title="typeorm/mysql-migrations/1790801342207-WorkflowStore.ts"'><code>for (const statement of MySqlWorkflowStore.migrationStatements()) {
  await queryRunner.query(statement);
}</code></pre>
<p>With <code>migrate</code> off, a store whose schema is behind fails the startup with a <code>WorkflowSchemaError</code> that names these three ways, and fails every call the same way until the schema catches up, which it notices without a restart. Migrations only ever add tables, columns and indexes, so during a rolling deploy, the previous version of your application keeps running on the migrated schema. There are no down migrations.</p>
<p><strong>Transactions.</strong> <code>start()</code> and <code>signal()</code> take your transaction as their <code>transaction</code> option: with Drizzle, the <code>tx</code> that <code>db.transaction()</code> hands its callback, as <a href="#/reliability/workflows#start-it-with-the-order">Start it with the order</a> shows. The store runs its statements on that transaction, so they commit or roll back with your writes. It refuses the database itself, whose statements would commit on their own, with a <code>TypeError</code> that says what to pass. With the other executors, pass a node-postgres client after <code>BEGIN</code> (not the pool), TypeORM's <code>EntityManager</code> from <code>dataSource.transaction()</code>, Prisma's interactive transaction client, or a Kysely transaction.</p>
<p><strong>Isolation.</strong> The store relies on READ COMMITTED, PostgreSQL's default isolation level: its statements race each other, and under a stricter level they would fail with serialization errors. At startup, it checks the database's <code>default_transaction_isolation</code>, and fails if it's stricter. A <code>signal()</code> in your transaction needs a READ COMMITTED transaction too, or its wake-ups could miss waits committed after the transaction's snapshot: it's refused with a <code>TypeError</code> otherwise.</p>
<p><strong>With TypeORM.</strong> <code>TypeOrmModule</code> takes the place of <code>DrizzleModule</code> in <code>AppModule</code>, and the store runs on the <code>DataSource</code> it provides, through <code>fromTypeOrm()</code>:</p>
<pre data-lang='typescript title="typeorm/app.module"'><code>{
  // Instances and journals in your database, in a schema of their own (nest_workflows)
  provide: PostgresWorkflowStore,
  inject: [DataSource, WorkflowStorage],
  useFactory: (dataSource: DataSource, workflowStorage: WorkflowStorage) =&gt;
    new PostgresWorkflowStore({ executor: fromTypeOrm(dataSource) }, workflowStorage),
},</code></pre>
<p>Where the tutorial passes Drizzle's <code>tx</code> to <code>start()</code> and <code>signal()</code>, pass the <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback. The store refuses <code>dataSource.manager</code>, whose writes would commit on their own. This is the order service's <code>place()</code>, from <a href="#/reliability/workflows#start-it-with-the-order">Start it with the order</a>, with TypeORM:</p>
<pre data-lang='typescript title="typeorm/orders.service"'><code>return this.dataSource.transaction(async (manager) =&gt; {
  await manager.insert(OrderEntity, order);
  // Same transaction: the fulfilment exists if and only if the order does.
  const fulfilment = await this.workflowClient.start(OrderFulfilmentWorkflow, order, {
    id: fulfilmentId(order.id),
    transaction: manager,
  });
  return { ...order, fulfilment };
});</code></pre>
<blockquote>
<p><strong>Hint</strong> With Prisma, pass the client to <code>fromPrisma()</code>, and as <code>transaction</code>, the transaction client that <code>prisma.$transaction()</code> hands its callback. The store's own transactions wait up to 10 seconds for a connection and run for up to a minute, longer than Prisma's defaults: the second argument of <code>fromPrisma()</code> changes that, with <code>maxWait</code> and <code>timeout</code>. If your application signals in bursts, give its own transactions a longer <code>maxWait</code> too, since signals queue behind each other.</p>
</blockquote>
<p><strong>With MySQL.</strong> The package has a store for MySQL 8.4 LTS and 9.x too, <code>MySqlWorkflowStore</code> from <code>@nestjs/workflows/mysql</code>, with executors of the same names. MariaDB isn't supported yet: the store refuses it at startup. The provider is the same, with the MySQL store's class and executor. This is <code>AppModule</code> with Drizzle on a mysql2 pool, where <code>mode: 'default'</code> is Drizzle's setting for a schema on MySQL:</p>
<pre data-lang='typescript title="mysql/app.module"'><code>import { fromDrizzle, MySqlWorkflowStore } from '@nestjs/workflows/mysql';
import { drizzle } from 'drizzle-orm/mysql2';

@Module({
  imports: [
    DrizzleModule.forRootAsync({
      // Drizzle on MySQL: a mysql2 pool on DATABASE_URL (mysql://...), whose path names the database
      useFactory: () =&gt; ({ drizzle, connection: process.env.DATABASE_URL!, schema, mode: 'default' as const }),
    }),
    // ...
  ],
  providers: [
    {
      // Instances and journals in your database, in tables of their own (nest_workflows_*)
      provide: MySqlWorkflowStore,
      inject: [getDrizzleToken(), WorkflowStorage],
      useFactory: (db: Database, workflowStorage: WorkflowStorage) =&gt;
        new MySqlWorkflowStore({ executor: fromDrizzle(db) }, workflowStorage),
    },
    // ...
  ],
})
export class AppModule {}</code></pre>
<p><code>fromMysql2(pool)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPrisma(prisma)</code> and <code>fromKysely(db)</code> do the same for a mysql2 pool, TypeORM, Prisma (through <code>@prisma/adapter-mariadb</code>) and Kysely. <code>start()</code> and <code>signal()</code> take the same transaction objects as on PostgreSQL, and with mysql2, a connection after <code>beginTransaction()</code>. What differs from PostgreSQL:</p>
<ul>
<li><strong>The tables.</strong> MySQL has no schemas inside a database, so the store keeps its tables in the connection's database, the one the URL's path names, and the <code>schema</code> option is the prefix of their names: <code>nest_workflows_instances</code>, <code>nest_workflows_signals</code> and so on, next to <code>nest_workflows_migrations</code> and <code>nest_workflows_locks</code>, which hold its versions and its locks.</li>
<li><strong>Bounded keys.</strong> Ids, names and keys are indexed columns of limited length. An instance id, a workflow or signal name, a signal's <code>key</code> and <code>id</code>, and a concurrency or rate-limit key hold 255 characters, a schedule id 230, and a step, sleep or wait name 512. <code>start()</code> and <code>signal()</code> reject a longer one with a <code>RangeError</code> before anything is written. Keys still compare exactly, as on PostgreSQL.</li>
<li><strong>Your transactions.</strong> <code>start()</code> and <code>signal()</code> with the <code>transaction</code> option work at REPEATABLE READ, MySQL's default, and at READ COMMITTED: the wake-up reads the waits with a locking read, which also sees those committed after your transaction's snapshot. Avoid SERIALIZABLE, where MySQL turns plain reads into locking ones: a <code>start()</code> in such a transaction would hold every signal up until the transaction ends.</li>
<li><strong>Deadlocks.</strong> MySQL breaks a deadlock by rolling back one of the transactions, with error 1213 (<code>ER_LOCK_DEADLOCK</code>). The store runs its own transactions again. In yours, the rollback also took your writes, so the error reaches your code: run the transaction again. A transaction that writes an order and then signals, while another one signals and then writes the same order, deadlocks that way.</li>
<li><strong>Migrations.</strong> MySQL commits each DDL statement on its own, so the migrations can't run in one transaction. The store and <code>npx @nestjs/workflows migrate</code> apply them one statement at a time, under a lock (<code>GET_LOCK()</code>), so processes that start together still migrate once, and a run that stopped halfway resumes where it stopped. The command line takes a <code>mysql://</code> URL and then needs <code>mysql2</code>, and <code>npx @nestjs/workflows sql --dialect mysql</code> prints the SQL. With your own tool, apply the statements in order, each once, one per call, as the TypeORM migration above does: for drizzle-kit, whose MySQL migrator sends one statement per breakpoint, add <code>--statement-breakpoints</code>.</li>
</ul>
<p>For another database, write a store of your own: <a href="#/reliability/workflows#the-store-contract">The store contract</a> says what it must do.</p>
<h2 id="write-the-workflow">Write the workflow</h2>
<p>Every side effect needs an idempotency key. A step runs <strong>at least once</strong>: if the process dies after the payment provider charged the card but before the result reached the journal, the step runs again. The engine hands each step an <code>idempotencyKey</code> that stays the same across attempts and processes (<code>&lt;instance id&gt;:&lt;step name&gt;</code>). Pass it to the system you call, and the effect happens once:</p>
<pre data-lang='typescript title="payments/payments.service"'><code>import { Injectable } from '@nestjs/common';
import { NonRetryableStepError } from '@nestjs/workflows';
import type { Order } from '../orders/order.js';
import { PaymentProviderClient } from './payment-provider.client.js';

export interface Charge {
  chargeId: string;
  amount: number;
}

@Injectable()
export class PaymentsService {
  constructor(private readonly paymentProviderClient: PaymentProviderClient) {}

  async charge(order: Order, idempotencyKey: string): Promise&lt;Charge&gt; {
    // The payment provider answers a repeated Idempotency-Key with the first response,
    // so a retried step never charges the card twice.
    const charge = await this.paymentProviderClient.createCharge(
      { amount: order.total, currency: 'USD', reference: order.id },
      { idempotencyKey },
    );
    if (charge.status === 'declined') {
      // Retrying won't help. Fail the step now.
      throw new NonRetryableStepError(\`The payment provider declined the card for order \${order.id}.\`);
    }
    return { chargeId: charge.id, amount: charge.amount };
  }

  async refund(chargeId: string, idempotencyKey: string): Promise&lt;void&gt; {
    await this.paymentProviderClient.createRefund({ chargeId }, { idempotencyKey });
  }
}</code></pre>
<p><code>InventoryService.reserve()</code> follows the same idea without an external API: it uses the key as the reservation's primary key, so a retry finds the reservation it already made. It throws <code>NonRetryableStepError</code> when a product is out of stock. <code>MailService</code> passes the key to the mail provider as the message id.</p>
<p>Now the workflow. Decorate a class with <code>@Workflow()</code>, give it a name, and implement <code>run()</code>:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner } from '@nestjs/workflows';
import { InventoryService } from '../inventory/inventory.service.js';
import { MailService } from '../mail/mail.service.js';
import { PaymentsService } from '../payments/payments.service.js';
import { shipmentDelivered } from '../shipping/carrier-event.js';
import type { FulfilmentResult, Order } from './order.js';

/** One fulfilment per order: the order id is the workflow instance id. */
export const fulfilmentId = (orderId: string) =&gt; \`order-\${orderId}\`;

@Workflow('order-fulfilment')
export class OrderFulfilmentWorkflow implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly inventoryService: InventoryService,
    private readonly mailService: MailService,
  ) {}

  async run(ctx: WorkflowContext, order: Order): Promise&lt;FulfilmentResult&gt; {
    const charge = await ctx.step(
      'charge-payment',
      ({ idempotencyKey }) =&gt; this.paymentsService.charge(order, idempotencyKey),
      {
        retry: { attempts: 5, backoff: { delay: '2s' } },
        compensate: (charge, { idempotencyKey }) =&gt; this.paymentsService.refund(charge.chargeId, idempotencyKey),
      },
    );

    await ctx.step(
      'reserve-stock',
      ({ idempotencyKey }) =&gt; this.inventoryService.reserve(order.items, idempotencyKey),
      { compensate: ({ reservationId }) =&gt; this.inventoryService.release(reservationId) },
    );

    // ...the delivery wait and the review request continue here
  }
}</code></pre>
<p><code>ctx.step()</code> runs the function once and writes its result to the journal. Whenever the instance runs again (after a wait, a sleep or a crash), <code>run()</code> starts from the top and <code>charge-payment</code> returns the journaled charge without calling the payment provider. Results must be JSON-serializable, and they come back in their JSON form, on the first run too: a <code>Date</code> is a string. The return type says so (<code>Journaled&lt;Charge&gt;</code>), so TypeScript flags code that treats a journaled value as a live object.</p>
<ul>
<li><strong><code>retry</code></strong>: <code>attempts</code> counts the first attempt too, and <code>backoff</code> sets the wait before each retry: a <code>delay</code>, a growth <code>factor</code>, a <code>maxDelay</code> cap and optional <code>jitter</code>. A number is shorthand for the attempts, and <code>false</code> means a single attempt. A failed attempt parks the instance until the backoff has elapsed, so a retry survives a restart too. A <code>NonRetryableStepError</code>, such as a declined card, fails the step at once.</li>
<li><strong><code>compensate</code></strong>: registered when the step completes. If the workflow later fails or is cancelled, the compensations of completed steps run in reverse order. Each is journaled and retried like a step, with its own idempotency key. If <code>reserve-stock</code> fails because an item is out of stock, the charge is refunded. <a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">Sleep for a week, then ask for a review</a> shows how to end this once the order is delivered.</li>
</ul>
<p>Steps can also run in parallel. To reserve each item on its own, start one step per item and wait for them together. Each step has its own name, with the item's index in it, and so its own idempotency key and compensation:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>// One step per item, all at once: each reserves its item under its own key, and
// releases it if the order is undone.
await Promise.all(
  order.items.map((item, i) =&gt;
    ctx.step(
      \`reserve-item-\${i}\`,
      ({ idempotencyKey }) =&gt; this.inventoryService.reserve([item], idempotencyKey),
      { compensate: ({ reservationId }) =&gt; this.inventoryService.release(reservationId) },
    ),
  ),
);</code></pre>
<p>If one item is out of stock, its step fails, the others finish, and the compensations of the ones that completed run: the reservations are released, then the charge is refunded. Compensations run in the reverse order of the <code>ctx.step()</code> calls, whichever step finished first. The rest of the tutorial keeps the single <code>reserve-stock</code> step.</p>
<p>The class is a singleton shared by every running order, and constructor injection works as usual. Keep per-order state in local variables, never on <code>this</code>.</p>
<h2 id="start-the-workflow">Start the workflow</h2>
<h3 id="start-it-with-the-order">Start it with the order</h3>
<p>An order and its fulfilment belong together: an order that nothing fulfils is as bad as a fulfilment charging for an order that was never saved. So <code>OrdersService</code> saves the order and starts the workflow in one Drizzle transaction. <code>WorkflowClient</code> starts instances; pass it the transaction's <code>tx</code>:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { randomUUID } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { WorkflowClient } from '@nestjs/workflows';
import { eq } from 'drizzle-orm';
import type { Database } from '../database/drizzle.js';
import { orders } from '../database/schema.js';
import { fulfilmentId, OrderFulfilmentWorkflow } from './order-fulfilment.workflow.js';
import type { Order, PlaceOrderDto } from './order.js';

@Injectable()
export class OrdersService {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly workflowClient: WorkflowClient,
  ) {}

  async place(dto: PlaceOrderDto) {
    const total = dto.items.reduce((sum, item) =&gt; sum + item.price * item.quantity, 0);
    const order: Order = {
      id: randomUUID().slice(0, 8),
      userId: dto.userId,
      items: dto.items,
      shipping: dto.shipping ?? 'standard',
      total,
      status: 'placed',
    };

    return this.db.transaction(async (tx) =&gt; {
      await tx.insert(orders).values(order);
      // Same transaction: the fulfilment exists if and only if the order does.
      const fulfilment = await this.workflowClient.start(OrderFulfilmentWorkflow, order, {
        id: fulfilmentId(order.id),
        transaction: tx,
      });
      return { ...order, fulfilment };
    });
  }

  async findOne(id: string): Promise&lt;Order&gt; {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    if (!order) {
      throw new NotFoundException(\`Order \${id} not found.\`);
    }
    return order;
  }

  // ...markDelivered() is added in the next section
}</code></pre>
<p>With <code>transaction</code>, the store creates the instance through the transaction your ORM handed the callback, so it commits with the order, or rolls back with it if anything later in the callback fails. The worker only ever sees committed instances: it picks this one up at its next poll after the commit. Pass the transaction, not the database, which the store refuses: <code>start()</code> without the option writes on its own, which is the dual write the option removes. With TypeORM, pass the transaction's <code>EntityManager</code>, and with Prisma, the transaction client, as <a href="#/reliability/workflows#keep-workflows-in-your-database">Keep workflows in your database</a> shows.</p>
<p>The instance id comes from the order id, which makes <code>start()</code> idempotent. Starting the same id with the same input returns the existing instance with <code>created: false</code>, and a different input throws <code>WorkflowIdConflictError</code>. A reconciliation job can call it again for an order without charging twice.</p>
<h3 id="report-its-status">Report its status</h3>
<p>The controller places orders and reports where their fulfilment stands:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { WorkflowClient } from '@nestjs/workflows';
import { fulfilmentId } from './order-fulfilment.workflow.js';
import { PlaceOrderDto } from './order.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly workflowClient: WorkflowClient,
  ) {}

  @Post()
  place(@Body() dto: PlaceOrderDto) {
    return this.ordersService.place(dto);
  }

  @Get(':id/fulfilment')
  async fulfilment(@Param('id') id: string) {
    const instance = await this.workflowClient.getStatus(fulfilmentId(id), { journal: true });
    if (!instance) {
      throw new NotFoundException(\`Order \${id} not found.\`);
    }
    return {
      status: instance.status,
      stage: instance.customStatus,
      waitingFor: instance.waits.map((wait) =&gt; wait.signal),
      wakeAt: instance.wakeAt === null ? null : new Date(instance.wakeAt).toISOString(),
      steps: Object.fromEntries(instance.journal.map((entry) =&gt; [entry.name, entry.status])),
      error: instance.error?.message ?? null,
    };
  }

  // ...cancel() is added for customer support, below
}</code></pre>
<p><code>getStatus()</code> returns the instance: its <code>status</code>, <code>wakeAt</code>, the signals it <code>waits</code> for, its <code>error</code> or <code>output</code>, and, with the <code>journal</code> option, every step. The statuses are <code>pending</code>, <code>running</code>, <code>suspended</code>, <code>compensating</code>, <code>completed</code>, <code>failed</code>, <code>cancelled</code> and <code>compensation_failed</code>; <a href="#/reliability/workflows#what-each-status-means">What each status means</a> says what each one means and what to do about it. The endpoint maps the instance to a small view. Don't return the raw instance to customers, because it includes the input and lease details.</p>
<p>The <code>stage</code> comes from the workflow. <code>ctx.setStatus()</code> sets the instance's <strong>custom status</strong>, a JSON value of up to 16 KiB that <code>getStatus()</code> and <code>list()</code> return as <code>customStatus</code>: here, a word for where the order stands. Set it in <code>run()</code> as the order moves on, and to <code>delivered</code> once the carrier has delivered it (in <a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">Sleep for a week, then ask for a review</a>):</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const charge = await ctx.step(
  'charge-payment',
  // ...the charge, as above
);
ctx.setStatus('paid');

await ctx.step(
  'reserve-stock',
  // ...the reservation, as above
);
ctx.setStatus('awaiting-delivery');</code></pre>
<p>The status isn't journaled. Every execution replays <code>run()</code>, and with it the <code>setStatus()</code> calls, so each execution sets the status again on its way through, and a status set in a loop doesn't grow the journal. The workflow never reads it back, so nothing it decides depends on it. It's written with the instance's next write: when the next step starts, when the instance parks, or when it ends. So the endpoint shows <code>paid</code> while <code>reserve-stock</code> waits for a retry, and <code>awaiting-delivery</code> once the instance parks for the carrier. A status the workflow no longer changes stays, such as <code>awaiting-delivery</code> on a cancelled order: <code>status</code> tells what happened. A value that isn't JSON, or takes more than 16 KiB as JSON, fails the instance with a <code>TypeError</code>, and <code>undefined</code> clears the status. Each written change is emitted as a <code>custom-status</code> event.</p>
<h2 id="wait-for-signals-and-timers">Wait for signals and timers</h2>
<h3 id="wait-for-the-delivery-webhook">Wait for the delivery webhook</h3>
<p>Next, the workflow waits for the carrier. The webhook and the workflow share a signal: a name and the type of its payload, defined once, so neither side can misspell the name or send the wrong shape:</p>
<pre data-lang='typescript title="shipping/carrier-event.ts"'><code>import { WorkflowSignal } from '@nestjs/workflows';

/** The body the carrier POSTs to our webhook. */
export interface CarrierEvent {
  type: 'shipment.in_transit' | 'shipment.delivered' | 'shipment.returned';
  /** The store's order id. */
  reference: string;
  trackingNumber: string;
  occurredAt: string;
}

/** Sent by the webhook, awaited by the fulfilment workflow. The order id is its key. */
export const shipmentDelivered = new WorkflowSignal&lt;CarrierEvent&gt;('shipment.delivered');</code></pre>
<p>Add this to <code>run()</code>, after <code>reserve-stock</code>:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const delivery = await ctx.waitForSignal('await-delivery', shipmentDelivered, {
  key: order.id,
  timeout: '3d',
});
if (!delivery) {
  ctx.fail(\`Order \${order.id} was not delivered within 3 days.\`);
}</code></pre>
<p><code>waitForSignal()</code> records the wait and parks the instance: its status becomes <code>suspended</code> and <code>wakeAt</code> is the deadline. No memory, timer or worker is held for those 3 days. It resolves with the signal's payload, typed as a <code>CarrierEvent</code>, or with <code>null</code> once the timeout passes. <code>ctx.fail()</code> then fails the instance, and the compensations run in reverse: the stock is released, then the charge is refunded. A <code>match</code> option filters the signals further by payload, such as <code>match: (event) =&gt; event.trackingNumber !== ''</code>; it runs again on every replay, so it must be a pure function of the payload.</p>
<p>The webhook marks the order as delivered and sends the signal. Both happen in a new <code>OrdersService.markDelivered()</code> method, in one transaction, so the order's status and the signal commit together. Add it, and the import of the signal:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>import { shipmentDelivered, type CarrierEvent } from '../shipping/carrier-event.js';

async markDelivered(event: CarrierEvent): Promise&lt;void&gt; {
  await this.db.transaction(async (tx) =&gt; {
    const updated = await tx
      .update(orders)
      .set({ status: 'delivered' })
      .where(eq(orders.id, event.reference))
      .returning({ id: orders.id });
    if (updated.length === 0) {
      throw new NotFoundException(\`Order \${event.reference} not found.\`);
    }
    // The order's new status and the signal commit together.
    await this.workflowClient.signal(shipmentDelivered, event, { key: event.reference, transaction: tx });
  });
}</code></pre>
<p>The controller verifies the callback and hands it over:</p>
<pre data-lang='typescript title="shipping/carrier-webhook.controller"'><code>import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service.js';
import type { CarrierEvent } from './carrier-event.js';

@Controller('webhooks/carrier')
export class CarrierWebhookController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @HttpCode(200)
  async handle(@Body() event: CarrierEvent) {
    // Verify the carrier's signature header before trusting the body.
    if (event.type === 'shipment.delivered') {
      await this.ordersService.markDelivered(event);
    }
    return { received: true };
  }
}</code></pre>
<p><code>signal()</code> stores the signal with a correlation <code>key</code> and wakes the instances waiting for that signal and key. Keys match exactly, so the order id keeps one order's delivery from waking another, and a wait without a key only takes signals sent without one. Signals are durable. A webhook that arrives before the workflow reaches the wait still counts, and each signal is consumed at most once per instance, so the carrier's retries are harmless. They still store a signal each, unless you pass an <code>id</code>, such as the tracking number: a signal with the same name and <code>id</code> is stored once, and a repeat returns the first one's <code>signalId</code> with <code>created: false</code>. A delivery recorded after the deadline loses to the timeout, even if no worker was running when the deadline passed.</p>
<p>The controller answers <code>200</code> only after the transaction has committed. A delivery for an order the store doesn't know rolls back with a <code>404</code>, leaving no signal behind, and if the database fails, the carrier gets an error and delivers the webhook again. Signals sent in a transaction queue behind each other until it ends, so keep such transactions short. On PostgreSQL, the transaction must use the default READ COMMITTED isolation; the store refuses a stricter one, which could miss a wait registered while it ran. On MySQL, the default REPEATABLE READ works as well.</p>
<h3 id="wait-for-whichever-comes-first">Wait for whichever comes first</h3>
<p>The carrier doesn't always deliver. When it can't, it brings the parcel back to the warehouse and reports <code>shipment.returned</code>. Declare a second signal, next to the first:</p>
<pre data-lang='typescript title="shipping/carrier-event.ts"'><code>/** Sent by the webhook when the carrier brings the parcel back to the warehouse. The order id is its key. */
export const shipmentReturned = new WorkflowSignal&lt;CarrierEvent&gt;('shipment.returned');</code></pre>
<p>The webhook sends it as it sends the delivery. A new <code>OrdersService.markReturned()</code> sets the order's status to <code>returned</code> and sends the signal, in one transaction, like <code>markDelivered()</code>:</p>
<pre data-lang='typescript title="shipping/carrier-webhook.controller"'><code>if (event.type === 'shipment.returned') {
  await this.ordersService.markReturned(event);
}</code></pre>
<p>The workflow now waits for the delivery, the return or 3 days, whichever comes first. Replace the <code>waitForSignal()</code> call with <code>ctx.waitForAny()</code>:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const outcome = await ctx.waitForAny('await-delivery', {
  delivered: ctx.signalWait(shipmentDelivered, { key: order.id }),
  returned: ctx.signalWait(shipmentReturned, { key: order.id }),
  timedOut: ctx.timer('3d'),
});
if (outcome.key === 'returned') {
  ctx.fail(\`The carrier returned order \${order.id} to the warehouse.\`);
}
if (outcome.key === 'timedOut') {
  ctx.fail(\`Order \${order.id} was not delivered within 3 days.\`);
}
const delivery = outcome.value;</code></pre>
<p><code>ctx.signalWait()</code> and <code>ctx.timer()</code> only describe a condition, and <code>waitForAny()</code> waits for them together. It parks the instance once, with every signal it waits for and the earliest deadline, and resolves with the <code>key</code> of the condition that happened first and its <code>value</code>: a signal's payload, or <code>null</code> for a timer. Checking <code>key</code> narrows <code>value</code>, so after the two checks <code>delivery</code> is a <code>CarrierEvent</code>. A returned parcel fails the instance, and the compensations release the stock, which is back in the warehouse, and refund the charge. The status endpoint's <code>waitingFor</code> lists both signals while the instance waits.</p>
<p>The outcome is journaled as one entry under the wait's name, so every later execution gets the same winner. When several conditions are ready at once, the signal recorded first wins, whichever condition it matched. A signal sent after a timer's deadline doesn't count, as with <code>waitForSignal()</code>'s <code>timeout</code>, and timers count from when the wait is first reached. Only the winning signal is taken: a return reported after the delivery would stay for a later wait of the same instance. To wait for all of several signals instead, await several <code>waitForSignal()</code> calls with <code>Promise.all()</code>: each is journaled on its own, and the instance parks once for all of them. A child workflow can be a condition too, as <a href="#/reliability/workflows#start-child-workflows">Start child workflows</a> shows.</p>
<h3 id="sleep-for-a-week-then-ask-for-a-review">Sleep for a week, then ask for a review</h3>
<p>Finish <code>run()</code> with the point of no return, a durable timer and the last step:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>// Point of no return: the parcel arrived, so nothing from here on refunds
// the charge or releases the stock, not a failure and not a cancel.
ctx.commit('delivered');
ctx.setStatus('delivered');

await ctx.sleep('before-review-request', '7d');
await ctx.step('send-review-request', ({ idempotencyKey }) =&gt;
  this.mailService.sendReviewRequest(order, idempotencyKey),
);

return { chargeId: charge.chargeId, trackingNumber: delivery.trackingNumber };</code></pre>
<p><code>ctx.sleep()</code> stores a wake-up time and parks the instance, like the wait. After 7 days, any worker resumes it: never early, and usually within a poll interval of the deadline. When it resumes, <code>run()</code> replays from the top: <code>charge-payment</code> and <code>await-delivery</code> return their journaled values, so <code>charge</code> and <code>delivery</code> are in scope a week later. A delayed job can't give you that continuation. To sleep until a point in time instead, pass an object with <code>until</code>, a <code>Date</code> or epoch milliseconds, computed from journaled values such as <code>ctx.now()</code>.</p>
<p><code>ctx.commit()</code> marks the point of no return. Once the parcel is delivered, refunding the charge would be wrong, whatever happens next. <code>commit()</code> discards the compensations registered so far. If the review email then fails for good, the instance ends as <code>failed</code> with the step's error, and nothing is refunded or released. A cancel past this point doesn't undo anything either. Only the steps after <code>commit()</code> register compensations that can still run. The commit point is journaled under its name, so it replays like a step, and the status endpoint lists it as <code>delivered</code>.</p>
<h3 id="time-out-the-whole-workflow">Time out the whole workflow</h3>
<p>A wait's <code>timeout</code> bounds one wait, and a step's <code>timeout</code> one attempt. To bound a whole instance, give the workflow a run timeout:</p>
<pre data-lang="typescript"><code>@Workflow('order-fulfilment', { timeout: '30d' })</code></pre>
<p>The deadline is the instance's start plus the timeout, stored with the instance as its <code>deadline</code>, so it holds across restarts and deploys, and a parked instance wakes for it even when its sleep or wait would end later. Once it passes, the instance stops at its next <code>ctx</code> call (a step that is running finishes first), its compensations run, and it ends as <code>failed</code> with a <code>WorkflowTimeoutError</code>. Compensations aren't bound by the deadline. Here the wait gives up after 3 days and the sleep takes 7, so 30 days is a safety net. <code>start()</code> takes a <code>timeout</code> option too, which overrides the decorator's for that instance.</p>
<h2 id="cancel-and-operate-workflows">Cancel and operate workflows</h2>
<h3 id="let-customer-support-cancel-an-order">Let customer support cancel an order</h3>
<p>Add a <code>cancel()</code> route to <code>OrdersController</code>, and <code>ConflictException</code> and <code>HttpCode</code> to its <code>@nestjs/common</code> import. <code>OrdersService.markCancelled()</code> sets the order's status:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>// Customer support only: protect it with your staff guard.
@Post(':id/cancel')
@HttpCode(202)
async cancel(@Param('id') id: string, @Body('reason') reason: string) {
  const order = await this.ordersService.findOne(id);
  if (order.status === 'delivered') {
    throw new ConflictException(\`Order \${id} was delivered. Start a return instead.\`);
  }
  // accepted is false if the fulfilment already ended or was already cancelled.
  const { accepted } = await this.workflowClient.cancel(fulfilmentId(id), reason);
  if (accepted) {
    await this.ordersService.markCancelled(id);
  }
  return { accepted };
}</code></pre>
<p><code>cancel()</code> sets a flag. A parked instance wakes at once. A running one lets its current step finish and stops at its next <code>ctx</code> call. (A running instance in another process notices the flag on its next lease renewal, within a third of <code>leaseDuration</code>.) Either way, the compensations of the completed steps run in reverse, and the instance ends as <code>cancelled</code> with the reason as its error message. <code>cancel()</code> returns the instance with an <code>accepted</code> flag. It's <code>false</code> when the instance had already completed or failed, when it is already compensating a failure, or when a cancel or a terminate was already requested. A second cancel changes nothing, and the first reason is kept.</p>
<p>Once the carrier has reported the delivery, the route answers <code>409</code>, because support should start a return instead. The workflow doesn't rely on that check. A cancel that reaches it after <code>ctx.commit('delivered')</code> stops the review request and refunds nothing. A cancel it sees before it has consumed the delivery event still refunds, because it hasn't reached its point of no return yet.</p>
<h3 id="what-each-status-means">What each status means</h3>
<p>An instance's <code>status</code> says what it's doing, and whether it needs you:</p>
<table>
<thead>
<tr>
<th>Status</th>
<th>What it means</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td><code>pending</code></td>
<td>Started, and not yet claimed by a worker. One that stays <code>pending</code> waits for a concurrency slot or room in a rate-limit window, or is of a version no running worker registers</td>
<td>Nothing while a limit holds it. Otherwise, deploy a worker with that version, or delete the instance</td>
</tr>
<tr>
<td><code>running</code></td>
<td>A worker holds its lease and executes it</td>
<td>Nothing. <code>cancel()</code> stops it at its next <code>ctx</code> call, and <code>terminate()</code> without compensating</td>
</tr>
<tr>
<td><code>suspended</code></td>
<td>Parked on a sleep, a wait or a retry's backoff, until <code>wakeAt</code> or a signal</td>
<td>Nothing. A signal or <code>cancel()</code> wakes it</td>
</tr>
<tr>
<td><code>compensating</code></td>
<td>Undoing its completed steps after a failure or a cancel</td>
<td>Nothing: it ends as <code>failed</code>, <code>cancelled</code> or <code>compensation_failed</code>. <code>terminate()</code> stops the undo</td>
</tr>
<tr>
<td><code>completed</code></td>
<td>Done, with the result of <code>run()</code> as its <code>output</code></td>
<td>Nothing, until retention purges it</td>
</tr>
<tr>
<td><code>cancelled</code></td>
<td>Cancelled, after its compensations ran, or terminated without them (<code>error.name</code> is <code>WorkflowTerminatedError</code>). <code>error.message</code> is the reason</td>
<td>Nothing, until retention purges it</td>
</tr>
<tr>
<td><code>failed</code></td>
<td>A step gave up, <code>ctx.fail()</code> was called, the run timeout passed or the journal hit its limit, and then its compensations ran. Or a definition error, such as a deploy that broke replay, failed it without compensating</td>
<td>If no compensation ran, fix the cause and retry it. Otherwise it's done: its completed steps were undone</td>
</tr>
<tr>
<td><code>compensation_failed</code></td>
<td>An undo gave up halfway. <code>error</code> is the original failure, with the compensation's own error as <code>error.compensation</code></td>
<td>Fix the cause, such as a warehouse API that was down, and retry it. Or finish the undo by hand and delete the instance</td>
</tr>
</tbody></table>
<h3 id="retry-delete-or-terminate">Retry, delete or terminate</h3>
<p><code>WorkflowClient</code> has the actions for the table's last column. Call them from a staff-only route or a script:</p>
<pre data-lang="typescript"><code>await this.workflowClient.retry(fulfilmentId(orderId));
await this.workflowClient.delete(fulfilmentId(orderId));
await this.workflowClient.terminate(fulfilmentId(orderId), 'Refunded by hand after a chargeback.');</code></pre>
<ul>
<li><strong><code>retry()</code></strong> runs a <code>failed</code> instance again from its journal: completed steps return their results, the step that gave up gets its attempts back, and sleeps and waits the instance left behind start over. A deploy that broke replay is retried once the fixed code runs. It refuses an instance whose compensations ran, since resuming would build on undone work: start a new instance instead. An instance past its run timeout needs a new one, as the <code>timeout</code> option (counted from now), or <code>false</code> for none. A <code>compensation_failed</code> instance runs the compensations that didn't complete again, each with its attempts back, and ends as it would have: <code>failed</code> or <code>cancelled</code>.</li>
<li><strong><code>delete()</code></strong> removes a finished instance with its journal. An unfinished one needs the <code>force</code> option, and goes without running its compensations: use it for an instance no worker can run any more, such as one of a version you no longer deploy.</li>
<li><strong><code>cancel()</code></strong>, as above, stops an instance that is still running, and runs its compensations.</li>
<li><strong><code>terminate()</code></strong> stops an instance without running its compensations, for one whose undo mustn't or can't run, such as an order support has already refunded by hand. A parked instance stops at once, a running one at its next <code>ctx</code> call, and a compensating one after the compensation it's running. It ends as <code>cancelled</code>, with a <code>WorkflowTerminatedError</code> whose message is the reason (<code>Terminated.</code> without one). It's accepted after a <code>cancel()</code> too, which it replaces, and a <code>cancel()</code> after it is refused. Its children get their <code>parentClose</code>, as for any end.</li>
</ul>
<p><code>retry()</code> and <code>delete()</code> throw a <code>WorkflowStateError</code>, whose <code>status</code> is <code>409</code>, for a status where they make no sense, and when another change to the instance races them. A retry is journaled as <code>$retry:1</code>, <code>$retry:2</code> and so on, with the status and error it retried, and both actions are emitted, as <code>workflow-retried</code> and <code>workflow-deleted</code>.</p>
<h3 id="purge-finished-instances">Purge finished instances</h3>
<p>Finished instances stay, with their journals, until you purge them. <code>purge()</code> deletes the ones that finished longer ago than its <code>olderThan</code> option, a batch at a time, and the signals no instance can take any more. An instance only takes signals sent after it started, so once every unfinished instance started after a signal, and the signal is older than <code>olderThan</code>, it goes; the newest signal always stays. <code>compensation_failed</code> instances wait for a person, so they're purged only when you list them in the <code>status</code> option. Run it every night, on one instance of your application, with <code>@Cron()</code> from <code>@nestjs/schedule</code> and <code>@OnOneInstance()</code> from <a href="#/reliability/locks"><code>@nestjs/locks</code></a>:</p>
<pre data-lang="typescript"><code>@Injectable()
export class WorkflowRetentionJob {
  constructor(private readonly workflowClient: WorkflowClient) {}

  @Cron('30 3 * * *')
  @OnOneInstance({ key: 'workflows:purge' })
  async purge() {
    return this.workflowClient.purge({ olderThan: '30d' });
  }
}</code></pre>
<p><code>purge()</code> resolves with the number of <code>instances</code> and <code>signals</code> it deleted, and of the rate-limit windows that ended (<code>rateLimits</code>). A signal's <code>id</code> deduplicates for as long as the signal is stored, so keep <code>olderThan</code> longer than any sender's redelivery window, such as your carrier's webhook retries.</p>
<h2 id="limits-children-and-batch-work">Limits, children and batch work</h2>
<h3 id="limit-how-many-run-at-once">Limit how many run at once</h3>
<p>A worker runs every due instance it has room for. Three options decide what runs, and in what order, across every worker: a concurrency limit, a rate limit and a priority. The fulfilment sets the first two in <code>@Workflow()</code>:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>@Workflow('order-fulfilment', {
  // One execution per customer at a time, so two of their orders never charge their card at once.
  concurrency: { limit: 1, key: (order: Order) =&gt; order.userId },
  // Each execution sends the payment provider one request at most: a charge, or a refund.
  rateLimit: { max: 10, duration: '1s' },
})</code></pre>
<p><strong>Concurrency.</strong> <code>concurrency</code> caps how many instances run at once: a <code>limit</code> for the workflow, or a <code>limit</code> per key with a <code>key</code> function, here the customer's id. An array takes one of each. An instance holds a slot only while an execution runs it, compensations included, not while it sleeps or waits: a limit protects what the steps call, and an order parked for days holds up nobody. A process that crashes frees its slots once its leases expire. Instances past a limit stay due and wait for a slot, most overdue first, and a full key is passed over, so one busy customer never holds back another's order. The key is computed from the input when the instance starts, and <code>start()</code>'s <code>concurrencyKey</code> option sets another, for a workflow whose limit has a key.</p>
<p><strong>Rate limits.</strong> <code>rateLimit</code> caps how many executions start per window: <code>max</code> per <code>duration</code> for the workflow, or per key with a <code>key</code> function, which <code>start()</code>'s <code>rateLimitKey</code> option overrides. Every execution counts, the first one and each resumption after a sleep, a signal, a retry's backoff or a cancel, because each can call what the limit protects. The fulfilment sends the payment provider one request per execution at most, so this caps its requests, and the executions that send none too. A window opens with the first execution after the previous one ended, and admits <code>max</code> executions until it closes, so two windows back to back can admit twice <code>max</code> within one <code>duration</code>. Say the payment provider allows 20 requests a second: allow 10.</p>
<p><strong>Priorities.</strong> <code>start()</code>'s <code>priority</code> option decides what is claimed first: the lowest priority, then the most overdue. It's an integer from 1 to 2,097,151, and instances started without one go before every prioritized one. Express orders go first:</p>
<pre data-lang='typescript title="orders/orders.service"'><code>const fulfilment = await this.workflowClient.start(OrderFulfilmentWorkflow, order, {
  id: fulfilmentId(order.id),
  transaction: tx,
  // Lower runs first: express orders before standard ones.
  priority: order.shipping === 'express' ? 1 : 2,
});</code></pre>
<p>Since instances without a priority go first, once orders have one, other work needs one to go after them: the invoice batch's schedule gives it 10, in <a href="#/reliability/workflows#run-workflows-on-a-schedule">Run workflows on a schedule</a>. An instance keeps its priority for every execution, and children inherit their parent's. Priorities are strict: a steady stream of express orders holds the standard ones back. <code>@StartOn()</code> takes the same option, as <a href="#/reliability/workflows#with-cqrs">With CQRS</a> shows.</p>
<p>Limits come from the highest registered version of the workflow and apply to all its versions, and each process applies the limits of the code it runs, so deploy a change to them everywhere. Claims never admit more than the limits allow, but can admit less for a moment: workers polling at the same time can take a few polls to fill a short window, and with both a concurrency key and a rate-limit key, a candidate that one kind of key passes over waits for the next claim. Claims also sort the due instances by priority, which the index on <code>wake_at</code> doesn't give them: cheap while few instances are due, noticeable with a large backlog. <code>drain()</code> stops when nothing left can start.</p>
<h3 id="start-child-workflows">Start child workflows</h3>
<p>Shipping grows: book the carrier's pickup, cancel it if the order is undone, then wait for the delivery or the return. It's a process of its own, with its own steps, retries and status, so give it a workflow of its own, and run it as a <strong>child</strong> of the fulfilment:</p>
<pre data-lang='typescript title="shipping/shipment.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner } from '@nestjs/workflows';
import type { Order } from '../orders/order.js';
import { shipmentDelivered, shipmentReturned, type CarrierEvent } from './carrier-event.js';
import { CarrierClient } from './carrier.client.js';

/** Books the carrier's pickup, and waits for the delivery: a child of the order's fulfilment. */
@Workflow('shipment')
export class ShipmentWorkflow implements WorkflowRunner&lt;Order, CarrierEvent&gt; {
  constructor(private readonly carrierClient: CarrierClient) {}

  async run(ctx: WorkflowContext, order: Order): Promise&lt;CarrierEvent&gt; {
    await ctx.step(
      'book-pickup',
      ({ idempotencyKey }) =&gt; this.carrierClient.bookPickup(order, idempotencyKey),
      { compensate: ({ pickupId }) =&gt; this.carrierClient.cancelPickup(pickupId) },
    );

    const outcome = await ctx.waitForAny('await-delivery', {
      delivered: ctx.signalWait(shipmentDelivered, { key: order.id }),
      returned: ctx.signalWait(shipmentReturned, { key: order.id }),
      timedOut: ctx.timer('3d'),
    });
    if (outcome.key === 'returned') {
      ctx.fail(\`The carrier returned order \${order.id} to the warehouse.\`);
    }
    if (outcome.key === 'timedOut') {
      ctx.fail(\`Order \${order.id} was not delivered within 3 days.\`);
    }
    return outcome.value;
  }
}</code></pre>
<p><code>CarrierClient</code> is a stand-in for the carrier's booking API, which, like the payment provider, answers a repeated idempotency key with the first booking. In the fulfilment, the child takes the place of the wait:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>// Starts the shipment, and waits for it to end: its delivery, or a ChildWorkflowFailedError.
const delivery = await ctx.executeChild(ShipmentWorkflow, order);</code></pre>
<p>Register <code>ShipmentWorkflow</code> and <code>CarrierClient</code> as providers, next to the fulfilment. The carrier's webhook doesn't change: it signals the order's id, and the shipment is now the instance waiting for it.</p>
<ul>
<li><strong><code>ctx.executeChild()</code></strong> starts the child and waits for its end. Both are journaled, as <code>$child:&lt;id&gt;</code> and <code>$result:&lt;id&gt;</code>, so a replay gets the same child back instead of starting another, and the fulfilment parks in the meantime. <code>ctx.startChild()</code> only starts it, and returns a handle: its <code>result()</code> waits for the child, and the handle is a condition of <code>waitForAny()</code>, to race the child against a timer or a signal.</li>
<li><strong>Ids.</strong> A child's id defaults to its parent's id, the workflow's name and a count of that workflow's children in this run, such as <code>order-71e1973d/shipment#1</code>. Give children started from parallel branches an <code>id</code> option derived from your data, so that a replay, which can reach them in another order, finds each one.</li>
<li><strong>Failures.</strong> If the child fails, is cancelled or is terminated, <code>executeChild()</code> throws a <code>ChildWorkflowFailedError</code>, with its <code>status</code> and its error as <code>cause</code>. Left uncaught, it fails the fulfilment like any error: a returned parcel fails the shipment, whose compensation cancels its booking, and then the fulfilment, whose compensations refund the charge and release the stock. Catch it to try something else, such as another carrier.</li>
<li><strong><code>parentClose</code></strong> decides what happens to a child that is still running when its parent ends or starts compensating: <code>'cancel'</code>, the default, cancels it, and its compensations run; <code>'terminate'</code> stops it without them; <code>'abandon'</code> leaves it running. When support cancels the order, the shipment is cancelled with it, and the pickup with the shipment.</li>
<li>A child inherits its parent's priority, unless <code>startChild()</code> gets one, and takes <code>concurrencyKey</code> and <code>rateLimitKey</code> options as <code>start()</code> does. <code>getStatus()</code> with the <code>children</code> option lists an instance's children, each with its <code>parentId</code>, and <code>list()</code> pages through them by <code>parentId</code>.</li>
</ul>
<h3 id="long-running-steps">Long-running steps</h3>
<p>A step can run for hours. While it runs, the worker keeps renewing the lease in the background. For long batch work, checkpoint progress so a crash doesn't restart the job from zero. Here, a monthly batch renders invoices one page at a time:</p>
<pre data-lang='typescript title="invoices/invoice-batch.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner, type WorkflowStepContext } from '@nestjs/workflows';
import { InvoicesService } from './invoices.service.js';

interface Checkpoint {
  cursor: number | null;
  rendered: number;
}

@Workflow('invoice-batch')
export class InvoiceBatchWorkflow implements WorkflowRunner&lt;{ month: string }, { rendered: number }&gt; {
  constructor(private readonly invoicesService: InvoicesService) {}

  async run(ctx: WorkflowContext, { month }: { month: string }) {
    return ctx.step(
      'render-invoices',
      async ({ progress, heartbeat, signal }: WorkflowStepContext&lt;Checkpoint&gt;) =&gt; {
        // After a crash, the next attempt starts from the last checkpoint.
        let { cursor, rendered } = progress ?? { cursor: 0, rendered: 0 };
        while (cursor !== null) {
          const page = await this.invoicesService.renderPage(month, cursor, signal);
          cursor = page.nextCursor;
          rendered += page.rendered;
          await heartbeat({ cursor, rendered });
        }
        return { rendered };
      },
      { heartbeatTimeout: '2m' },
    );
  }
}</code></pre>
<ul>
<li><code>heartbeat(progress)</code> writes the checkpoint to the journal. If the attempt dies, the next one receives it as <code>progress</code>. Annotating the parameter as <code>WorkflowStepContext&lt;Checkpoint&gt;</code> types both. The page that was in flight is rendered again, so <code>renderPage()</code> must overwrite rather than append.</li>
<li><code>heartbeatTimeout</code> fails an attempt that stops calling <code>heartbeat()</code>, such as one stuck on a hung socket, while the process is still alive. A <code>timeout</code> option caps the attempt's total duration.</li>
<li><code>signal</code> is aborted on shutdown, on a lost lease and on those timeouts. Pass it to your I/O.</li>
</ul>
<p>A schedule, below, starts the batch every month. When the work belongs on processes of its own, such as a pool of PDF renderers, hand it to a <a href="#/application/queues">BullMQ</a> queue from a step, and wait for the job to report back with a signal. The job id is the step's <code>idempotencyKey</code>, so a retried step doesn't enqueue it twice:</p>
<pre data-lang="typescript"><code>await ctx.step('enqueue-render', async ({ idempotencyKey }) =&gt; {
  await this.invoicesQueue.add('render', { month }, { jobId: idempotencyKey });
});
const rendered = await ctx.waitForSignal('await-render', invoicesRendered, { key: month, timeout: '6h' });</code></pre>
<p>The queue's processor reports back when the job is done:</p>
<pre data-lang="typescript"><code>await this.workflowClient.signal(invoicesRendered, result, { key: job.data.month, id: job.id });</code></pre>
<p>The <code>id</code> stores the signal once when BullMQ runs the job again, and a job that finishes before the workflow reaches the wait still counts, because signals are durable.</p>
<h3 id="run-workflows-on-a-schedule">Run workflows on a schedule</h3>
<p>The invoices are due on the 1st of every month. Instead of a cron job that starts the batch, declare a schedule on the workflow:</p>
<pre data-lang='typescript title="invoices/invoice-batch.workflow"'><code>import { Workflow, type WorkflowContext, type WorkflowRunner, type WorkflowStepContext } from '@nestjs/workflows';

/** The month before the one \`at\` falls in, in UTC ('2026-09' in October 2026): 02:00 on the 1st in New York is the 1st in UTC too. */
const lastMonth = (at: number) =&gt; new Date(new Date(at).setUTCDate(0)).toISOString().slice(0, 7);

@Workflow('invoice-batch', {
  schedules: [
    {
      id: 'monthly-invoices',
      // At 02:00 on the 1st of every month, in the store's time zone: last month's invoices.
      cron: '0 2 1 * *',
      tz: 'America/New_York',
      // A deploy or an outage at 02:00 delays the batch instead of skipping a month.
      missed: 'once',
      // After the orders (express 1, standard 2): without a priority, it would go before them.
      priority: 10,
      input: ({ at }) =&gt; ({ month: lastMonth(at) }),
    },
  ],
})
export class InvoiceBatchWorkflow implements WorkflowRunner&lt;{ month: string }, { rendered: number }&gt; {
  // ...as before
}</code></pre>
<p>Every worker whose code declares the schedule starts its occurrences, and each occurrence starts one instance, however many workers there are: its id is the schedule's id and the occurrence's time, such as <code>monthly-invoices@2026-10-01T06:00:00.000Z</code>. The <code>input</code> function receives the occurrence, its schedule's <code>id</code> and its time <code>at</code>, and so does the instance, as <code>ctx.schedule</code>, which is <code>null</code> for an instance started otherwise.</p>
<ul>
<li><strong>When.</strong> <code>cron</code> takes 5 fields, or 6 with the seconds first, <code>every</code> a fixed interval, and <code>rrule</code> an RFC 5545 recurrence rule. Times are wall-clock times in <code>tz</code>, UTC by default, so the batch starts at 02:00 in New York before and after the clocks change. When the clocks go back, a local time that occurs twice runs once, the first time, so an hourly schedule skips the second pass of the repeated hour. When they go forward, a time that doesn't exist still runs, as much later as the clocks jumped: 02:30 runs at 03:30. <code>every</code> takes no <code>tz</code>: it repeats a fixed interval whatever the time zone. <code>startAt</code>, <code>endAt</code> and <code>limit</code> bound a schedule.</li>
<li><strong><code>missed</code></strong> says what happens to occurrences no worker was up to start, during a deploy or an outage. <code>'skip'</code>, the default, starts one only if a worker finds it within a minute of its time; <code>'once'</code> starts the latest of them; <code>'all'</code> starts each of them, the latest 100 at most, and needs <code>overlap: 'allow'</code>. The occurrences it passes over are reported in a <code>schedule-skipped</code> event.</li>
<li><strong><code>overlap</code></strong> says what an occurrence does while an instance the schedule started is unfinished: <code>'skip'</code>, the default, passes it over, with a <code>schedule-skipped</code> event; <code>'allow'</code> starts it anyway; <code>'cancel-previous'</code> cancels the running one; <code>'buffer-one'</code> starts it once the running one ends.</li>
</ul>
<p>A declared schedule belongs to the code, also while a rolling deploy runs the old and the new code side by side. Each process saves the schedules that its workflows declare when it starts, and confirms them every minute while its worker runs. A process leaves a schedule as it is while another process confirms it, if its own code doesn't declare it or a newer version of the workflow declares it differently. Once no process has confirmed it for five minutes, a process deletes a schedule that its code doesn't declare, whether or not it runs the schedule's workflow, and replaces another declaration with its own. So an old pod that restarts mid-rollout leaves alone the schedules that the new code adds or a new version changes, a schedule that a deploy drops goes about five minutes after the last process of the old code stopped, also when the deploy removes its workflow, and a rollback brings the old declaration back.</p>
<p>Processes of other code on the same database, such as the workers of other workflows, also delete a schedule when no worker whose code declares it has run for five minutes, as while those workers are scaled to zero. The next process whose code declares it saves it again as it starts, and the schedule starts over: from its next occurrence, unpaused, with its runs counted from zero.</p>
<p><code>WorkflowClient.schedules</code>, also injectable as <code>WorkflowSchedules</code>, handles schedules at runtime. <code>trigger('monthly-invoices')</code> starts an occurrence now, whatever <code>overlap</code> says and even while the schedule is paused, with its time as <code>at</code>. <code>pause()</code> stops the occurrences until <code>resume()</code>, which starts again from the first one after now. <code>preview()</code> returns the next occurrences, in epoch milliseconds, and <code>get()</code> and <code>list()</code> read the schedules. A schedule that isn't in the code, such as one per customer, is saved with <code>upsert()</code>, and <code>remove()</code> deletes it, leaving the instances it started running:</p>
<pre data-lang="typescript"><code>await this.workflowClient.schedules.upsert(\`reorder-reminder-\${user.id}\`, {
  workflow: ReorderReminderWorkflow,
  // Every 4 weeks, on Saturdays at 09:00 in the customer's time zone
  rrule: 'FREQ=WEEKLY;INTERVAL=4;BYDAY=SA;BYHOUR=9;BYMINUTE=0',
  tz: user.timeZone,
  input: { userId: user.id },
});</code></pre>
<p><code>upsert()</code> and <code>remove()</code> refuse a declared schedule, which you change in the code.</p>
<h3 id="wait-for-a-result">Wait for a result</h3>
<p>Most callers start a workflow and move on. Some need its result: an accountant who wants a month's invoices now, before the schedule renders them, calls a route that renders them and answers with the count. <code>startAndWait()</code> starts the instance and waits for it to end:</p>
<pre data-lang='typescript title="invoices/invoices.controller"'><code>import { Controller, HttpCode, Param, Post, Res } from '@nestjs/common';
import { WorkflowClient, WorkflowResultTimeoutError } from '@nestjs/workflows';
import type { Response } from 'express';
import { InvoiceBatchWorkflow } from './invoice-batch.workflow.js';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly workflowClient: WorkflowClient) {}

  // Accounting only: protect it with your staff guard.
  @Post(':month')
  @HttpCode(200)
  async render(@Param('month') month: string, @Res({ passthrough: true }) response: Response) {
    try {
      // One batch per month: calling again, while it runs or after it ended, waits for the same one.
      return await this.workflowClient.startAndWait(InvoiceBatchWorkflow, { month }, { id: \`invoices-\${month}\` }, { timeout: '30s' });
    } catch (error) {
      if (!(error instanceof WorkflowResultTimeoutError)) {
        throw error;
      }
      // The batch keeps running: answer now, and let the accountant call again later.
      response.status(202);
      return { rendering: true };
    }
  }
}</code></pre>
<ul>
<li><code>startAndWait()</code> is <code>start()</code>, then <code>result()</code>, which waits for an instance to end and resolves with its output. For an id that has an instance already, it waits for that one, so the accountant calling the route again, while the batch runs or after it ended, gets the same batch. The wait's options are the fourth argument: the third one's <code>timeout</code> stays the instance's run timeout.</li>
<li>Past the wait's <code>timeout</code>, in wall-clock time rather than the module's clock, it rejects with <code>WorkflowResultTimeoutError</code>, and the instance keeps running: the route answers <code>202</code>. A <code>signal</code> option stops the wait when it's aborted, as when the caller goes away.</li>
<li>On shutdown, a wait lasts while the worker finishes its running steps, up to <code>shutdownTimeout</code>, so an instance that ends meanwhile still answers with its result. Then the wait rejects with an <code>Error</code>, before Nest closes the HTTP server, and the route answers at once, here with a <code>500</code>, instead of holding up the shutdown until its wait's <code>timeout</code>.</li>
<li>An instance that failed, was cancelled or terminated rejects with a <code>WorkflowFailedError</code>, whose <code>status</code> says how it ended and whose <code>cause</code> is its error. Here, that's a <code>500</code>.</li>
<li><code>result()</code> waits for an instance by its id, such as the one <code>trigger()</code> started, whichever process runs it. <code>startAndWait()</code> refuses the <code>transaction</code> option, since the instance only exists once your transaction commits: call <code>start()</code> in the transaction, and <code>result()</code> after the commit.</li>
</ul>
<h2 id="deploy-changes-safely">Deploy changes safely</h2>
<p>The journal is keyed by name, so step, sleep and wait names are a contract with every instance that is still running. The name is also part of the idempotency key.</p>
<p>Suppose you rename <code>charge-payment</code> to <code>charge-card</code> and deploy. An order that was waiting for the carrier resumes, finds no <code>charge-card</code> entry in its journal, and would charge the card again, under a key the payment provider has never seen. Before the first new step of an execution runs, the engine checks that the code reached every step in the journal. Here it didn't, so the instance fails without charging:</p>
<pre data-lang="text"><code>Instance "order-6d0f8c06" of workflow "order-fulfilment@1" does not match its journal:
"charge-payment", "reserve-stock", "await-delivery" were recorded by an earlier run but not
reached before the new step "charge-card". A deployed change renamed, removed or reordered steps.
Ship such changes as a new version (@Workflow(name, { version })) and keep the old class
registered until its instances finish.</code></pre>
<p>Its compensations don't run either, because they're defined by the code that no longer matches. The instance is left for a person to handle. The check doesn't see a step whose name stayed the same but whose body now does something different.</p>
<p>Some changes don't need a new version:</p>
<ul>
<li>changing a step's body without changing what it means,</li>
<li>adding steps after the last step, sleep or wait that any running instance has reached,</li>
<li>changing retry options and timeouts.</li>
</ul>
<p>Anything else ships as a new version. Say marketing wants an order confirmation right after payment. Inserting a step before <code>reserve-stock</code> changes what a replay sees, so copy the class and bump its version:</p>
<pre data-lang='typescript title="orders/order-fulfilment-v2.workflow"'><code>@Workflow('order-fulfilment', {
  version: 2,
  // The limits of the highest registered version apply to every version: keep them.
  concurrency: { limit: 1, key: (order: Order) =&gt; order.userId },
  rateLimit: { max: 10, duration: '1s' },
})
export class OrderFulfilmentWorkflowV2 implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  // ...same constructor as version 1

  async run(ctx: WorkflowContext, order: Order): Promise&lt;FulfilmentResult&gt; {
    const charge = await ctx.step(
      'charge-payment',
      // ...unchanged
    );
    ctx.setStatus('paid');

    await ctx.step('send-order-confirmation', ({ idempotencyKey }) =&gt;
      this.mailService.sendOrderConfirmation(order, idempotencyKey),
    );

    // ...the rest is unchanged from version 1
  }
}</code></pre>
<p>Register both classes. An instance keeps the version it started on, and a worker only claims versions it has registered, so old and new pods can run side by side during a rolling deploy. New instances start on the highest registered version, even when the controller still passes <code>OrderFulfilmentWorkflow</code>, because the class only identifies the workflow's name. To pin one, add <code>version: 1</code> to the <code>start()</code> options. Remove version 1 once <code>list()</code> with the workflow's name, <code>version: 1</code> and the unfinished statuses (<code>pending</code>, <code>running</code>, <code>suspended</code> and <code>compensating</code>) comes back empty.</p>
<h3 id="rules-for-workflow-code">Rules for workflow code</h3>
<p><code>run()</code> executes again from the top every time an instance resumes. Code between steps runs on every execution, so it must make the same decisions each time:</p>
<ul>
<li>Put anything that touches or reads the outside world in a step: HTTP calls, database reads and writes, feature flags.</li>
<li>Outside steps, use <code>ctx.now()</code>, <code>ctx.random()</code> and <code>ctx.uuid()</code> instead of <code>Date.now()</code>, <code>Math.random()</code> and <code>randomUUID()</code>. They're journaled.</li>
<li>In <code>run()</code>, only <code>await</code> <code>ctx</code> operations and pure computation. Never wait on a real timer.</li>
<li>Step, sleep and wait names must be unique within a run. In a loop, add the index to the name, such as <code>remind-1</code> and <code>remind-2</code>. Give children started from parallel branches an <code>id</code> of their own.</li>
<li>Don't call <code>ctx</code> methods inside a step's function. The function runs once and replays only see its result, so the engine fails the instance when a step calls <code>ctx</code>. Throw a <code>NonRetryableStepError</code> from a step instead of calling <code>ctx.fail()</code> there.</li>
<li>If you catch errors in <code>run()</code>, rethrow what you don't handle. <code>isWorkflowInterrupt()</code> identifies the engine's control flow. The engine doesn't depend on it: after a swallowed interrupt no step runs, <code>commit()</code> throws again, and a cancel still cancels. But <code>finally</code> blocks run at every suspension, so keep side effects out of them.</li>
<li><code>Promise.all()</code> over steps is fine, and a step in the same <code>Promise.all()</code> as a sleep or wait starts after it. <code>Promise.race()</code> and <code>Promise.any()</code> are not replay-safe.</li>
<li>Inputs, step results and signal payloads must be JSON-serializable. A <code>Date</code> comes back as a string, on the first run and on every replay, and the <code>Journaled</code> types of results and payloads say so.</li>
<li>Keep no per-run state on <code>this</code>: one instance of the class serves every order.</li>
</ul>
<h2 id="try-it-and-test-it">Try it and test it</h2>
<h3 id="try-it">Try it</h3>
<p>Create the database, apply your migrations, and start the application with <code>DATABASE_URL</code> pointing at the database:</p>
<pre data-lang="bash"><code>$ npm run start:dev
...
[Nest] 33662  - 09/30/2026, 1:28:30 PM     LOG [WorkflowsModule] WorkflowStorage: PostgresWorkflowStore
[Nest] 33662  - 09/30/2026, 1:28:30 PM     LOG [WorkflowsModule] PostgresWorkflowStore: migrated schema "nest_workflows" to version 1.
[Nest] 33662  - 09/30/2026, 1:28:30 PM     LOG [NestApplication] Nest application successfully started +8ms</code></pre>
<p>The log names the store in use, not the in-memory default, and says that the store created its schema: your migrations created <code>orders</code>, and the store its own tables. Place an order, then ask where it is:</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" \\
    -d '{"userId": "u_42", "items": [{"productId": "salmon-kibble-2kg", "quantity": 1, "price": 2499}]}'
{"id":"f7e1e1eb","userId":"u_42","items":[{"productId":"salmon-kibble-2kg","quantity":1,"price":2499}],"shipping":"standard","total":2499,"status":"placed","fulfilment":{"id":"order-f7e1e1eb","workflow":"order-fulfilment","version":1,"created":true,"status":"pending"}}

$ curl http://localhost:3000/orders/f7e1e1eb/fulfilment
{"status":"suspended","stage":"awaiting-delivery","waitingFor":["shipment.delivered","shipment.returned"],"wakeAt":"2026-10-03T11:28:42.251Z","steps":{"charge-payment":"completed","reserve-stock":"completed","await-delivery":"pending"},"error":null}</code></pre>
<p>The order and its fulfilment were committed together, the worker picked the instance up, the card is charged, the kibble is reserved, and the instance is parked until the carrier reports the delivery or the return, or the 3-day deadline in <code>wakeAt</code> passes.</p>
<p>Now play the carrier and report the delivery:</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/webhooks/carrier -H "Content-Type: application/json" \\
    -d '{"type": "shipment.delivered", "reference": "f7e1e1eb", "trackingNumber": "TRK123456789", "occurredAt": "2026-09-30T14:05:00Z"}'
{"received":true}

$ curl http://localhost:3000/orders/f7e1e1eb/fulfilment
{"status":"suspended","stage":"delivered","waitingFor":[],"wakeAt":"2026-10-07T11:28:58.885Z","steps":{"charge-payment":"completed","reserve-stock":"completed","await-delivery":"completed","delivered":"completed","before-review-request":"pending"},"error":null}</code></pre>
<p>The instance passed its point of no return and is sleeping until the review request is due in 7 days. Support can no longer cancel the order, and a delivery for an order the store doesn't know is refused:</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders/f7e1e1eb/cancel -H "Content-Type: application/json" -d '{"reason": "Changed my mind."}'
{"message":"Order f7e1e1eb was delivered. Start a return instead.","error":"Conflict","statusCode":409}

$ curl -X POST http://localhost:3000/webhooks/carrier -H "Content-Type: application/json" \\
    -d '{"type": "shipment.delivered", "reference": "nope", "trackingNumber": "TRK1", "occurredAt": "2026-09-30T14:05:00Z"}'
{"message":"Order nope not found.","error":"Not Found","statusCode":404}</code></pre>
<p>Place a second order (it gets id <code>58b424f5</code> here) and cancel it while it waits for the carrier:</p>
<pre data-lang="bash"><code>$ curl -X POST http://localhost:3000/orders/58b424f5/cancel -H "Content-Type: application/json" \\
    -d '{"reason": "Customer ordered the wrong size."}'
{"accepted":true}

$ curl http://localhost:3000/orders/58b424f5/fulfilment
{"status":"cancelled","stage":"awaiting-delivery","waitingFor":[],"wakeAt":null,"steps":{"charge-payment":"completed","reserve-stock":"completed","await-delivery":"cancelled","$compensate:reserve-stock":"completed","$compensate:charge-payment":"completed"},"error":"Customer ordered the wrong size."}</code></pre>
<p>The journal shows both compensations: the stock was released first, then the charge was refunded. The wait never finished, so it's marked <code>cancelled</code>, and the stage stays where the workflow last set it.</p>
<p>The instances are rows in your database, in the store's schema, next to the orders:</p>
<pre data-lang="bash"><code>$ psql "$DATABASE_URL" -c "SELECT o.id, o.status, w.status AS fulfilment, w.runs FROM orders o JOIN nest_workflows.instances w ON w.id = 'order-' || o.id ORDER BY w.created_at"
    id    |  status   | fulfilment | runs
----------+-----------+------------+------
 f7e1e1eb | delivered | suspended  |    2
 58b424f5 | cancelled | cancelled  |    2
(2 rows)</code></pre>
<p>Finally, restart the application and ask for the first order again. Its status hasn't changed, and the store found nothing to migrate. Start a second process on another port against the same database, and the two share the work: each instance runs on one of them at a time. To see the 3-day timeout without waiting 3 days, use a test clock, as the tests below do.</p>
<h3 id="test-with-a-manual-clock">Test with a manual clock</h3>
<p>Two things make workflow tests fast and deterministic:</p>
<ul>
<li>Every timestamp the engine uses (deadlines, retry times, lease expiry and <code>ctx.now()</code>) comes from the module's <code>clock</code>. A <code>ManualWorkflowClock</code> only moves when you call <code>advance()</code>.</li>
<li>With the worker disabled, nothing runs in the background. <code>WorkflowWorker.drain()</code> runs every due instance until none is left that can start, and starts the occurrences of schedules that the clock has passed. The clock starts on 1 January 2026 at 00:00 UTC, so a test that moves it by days also starts the invoice batch's first occurrence, at 07:00 UTC.</li>
</ul>
<p>Run the tests on PGlite, with your real migrations. Override the database <code>DrizzleModule</code> registers (<code>getDrizzleToken()</code> returns its token) with one on PGlite: the workflow store follows, because its factory injects it, and creates its schema there when the application starts. Override <code>WORKFLOWS_MODULE_OPTIONS</code> with a <code>ManualWorkflowClock</code> and a disabled worker. Share the database and the stand-ins for the external APIs between applications, because they outlive a process:</p>
<pre data-lang='typescript title="test/support.ts"'><code>import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { Test } from '@nestjs/testing';
import { ManualWorkflowClock, WORKFLOWS_MODULE_OPTIONS, WorkflowClient, WorkflowWorker } from '@nestjs/workflows';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
// ...AppModule, getDrizzleToken and the stand-in services

/**
 * PostgreSQL in-process (PGlite), with the app's migrations applied: the orders
 * table. The workflow store creates its own tables when the application starts.
 */
export async function createDatabase() {
  const client = new PGlite();
  const db = drizzle({ client });
  await migrate(db, { migrationsFolder: fileURLToPath(new URL('../drizzle', import.meta.url)) });
  return { db, close: () =&gt; client.close() };
}

/** Your database and the external APIs. They outlive a process, so every "process" in a test shares them. */
export async function createWorld() {
  const database = await createDatabase();
  return {
    db: database.db,
    paymentProvider: new PaymentProviderClient(),
    inventory: new InventoryService(),
    mail: new MailService(),
    invoices: new InvoicesService(database.db as unknown as Database),
    close: database.close,
  };
}

export type World = Awaited&lt;ReturnType&lt;typeof createWorld&gt;&gt;;

export async function bootApp(clock: ManualWorkflowClock, world: World) {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(getDrizzleToken())
    .useValue(world.db)
    .overrideProvider(WORKFLOWS_MODULE_OPTIONS)
    .useValue({ clock, worker: { enabled: false, shutdownTimeout: 50 } })
    .overrideProvider(PaymentProviderClient)
    .useValue(world.paymentProvider)
    .overrideProvider(InventoryService)
    .useValue(world.inventory)
    .overrideProvider(MailService)
    .useValue(world.mail)
    .overrideProvider(InvoicesService)
    .useValue(world.invoices)
    .compile();
  const app = moduleRef.createNestApplication({ logger: false });
  await app.listen(0, '127.0.0.1');
  return {
    app,
    url: await app.getUrl(),
    orders: app.get(OrdersService),
    workflows: app.get(WorkflowClient),
    worker: app.get(WorkflowWorker),
    close: () =&gt; app.close(),
  };
}

export type App = Awaited&lt;ReturnType&lt;typeof bootApp&gt;&gt;;</code></pre>
<p>With a manual clock, the 3-day timeout is one <code>advance()</code> call:</p>
<pre data-lang='typescript title="test/order-fulfilment.spec"'><code>describe('order fulfilment', () =&gt; {
  let clock: ManualWorkflowClock;
  let world: World;
  let node: App;

  beforeEach(async () =&gt; {
    clock = new ManualWorkflowClock();
    world = await createWorld();
    node = await bootApp(clock, world);
  });

  afterEach(async () =&gt; {
    await node.close();
    await world.close();
  });

  // ...

  it('refunds and releases the stock when the carrier never confirms delivery', async () =&gt; {
    const order = await node.orders.place({ userId: 'u_42', items: [{ productId: KIBBLE, quantity: 1, price: 2499 }] });
    await node.worker.drain(); // charge, reserve, then park for up to 3 days

    clock.advance('3d');
    await node.worker.drain(); // the wait times out and the compensations run

    const fulfilment = await node.workflows.getStatus(fulfilmentId(order.id), { journal: true });
    expect(fulfilment).toMatchObject({
      status: 'failed',
      error: { message: \`Order \${order.id} was not delivered within 3 days.\` },
    });
    // Compensations run in reverse: release the stock, then refund.
    expect(fulfilment!.journal.filter((entry) =&gt; entry.kind === 'compensation').map((entry) =&gt; entry.name)).toEqual([
      '$compensate:reserve-stock',
      '$compensate:charge-payment',
    ]);
    expect(world.paymentProvider.refunds).toHaveLength(1);
    expect(world.inventory.stock.get(KIBBLE)).toBe(25);
  });

  // ...

  it('saves the order and starts its fulfilment together, or neither', async () =&gt; {
    // The transaction fails after start(): say, the next statement hits a constraint.
    const original = node.workflows.start.bind(node.workflows);
    vi.spyOn(node.workflows, 'start').mockImplementationOnce(async (...args) =&gt; {
      await original(...args); // the instance is created in the transaction...
      throw new Error('insert or update on table "order_lines" violates foreign key constraint');
    });
    await expect(place()).rejects.toThrow('violates foreign key constraint');

    // ...and rolled back with it: no order, no fulfilment for the worker to charge.
    expect(await world.db.select().from(orders)).toEqual([]);
    expect(await node.workflows.list()).toEqual([]);
    expect(await node.worker.drain()).toBe(0);
    expect(world.paymentProvider.requests).toBe(0);
  });
});</code></pre>
<h3 id="test-crash-recovery">Test crash recovery</h3>
<p><code>createWorld()</code> creates a fresh database per test. Crash safety needs two applications on the same database. Closing an application while a step hangs simulates a crash: the shutdown timeout expires, and the dead process's lease stays in the database until it expires. The second application takes over after that:</p>
<pre data-lang='typescript title="test/crash-recovery.spec"'><code>it('survives a crash in the middle of an order', async () =&gt; {
  const first = await bootApp(clock, world);
  const order = await first.orders.place({ userId: 'u_42', items: [{ productId: KIBBLE, quantity: 1, price: 2499 }] });

  // The process dies while reserving stock, after the payment provider charged the card.
  const reserve = vi.spyOn(world.inventory, 'reserve').mockImplementationOnce(() =&gt; new Promise&lt;never&gt;(() =&gt; {}));
  void first.worker.drain();
  await vi.waitFor(() =&gt; expect(reserve).toHaveBeenCalled());
  await first.close();

  // Another process on the same database takes over once the dead one's lease expires.
  const second = await bootApp(clock, world);
  clock.advance('31s');
  await second.worker.drain();

  expect(await second.workflows.getStatus(fulfilmentId(order.id))).toMatchObject({
    status: 'suspended',
    waits: [
      { signal: 'shipment.delivered', key: order.id },
      { signal: 'shipment.returned', key: order.id },
    ],
  });
  expect(world.paymentProvider.charges).toHaveLength(1); // journaled: not charged again
  expect(reserve.mock.calls.map(([, key]) =&gt; key)).toEqual([
    \`order-\${order.id}:reserve-stock\`, // the attempt that died
    \`order-\${order.id}:reserve-stock\`, // the retry, with the same key
  ]);
  await second.close();
});</code></pre>
<p>The same setup covers a crash in the middle of the compensations: the next process replays the journal to rebuild the list of compensations, skips the ones already done, and continues with the rest. PGlite is a single connection, so it can't show two workers racing for the same instance; the tutorial's tests of the store run the contract's races on a PostgreSQL server, along with three applications sharing 30 orders.</p>
<p>To give a test its own store without overriding providers, call <code>registerSource()</code> on <code>moduleRef.get(WorkflowStorage)</code> before <code>init()</code>, with <code>replace: true</code>: without it, a second registration throws. The <code>clock</code> option takes any <code>WorkflowClock</code>, an object whose <code>now()</code> returns epoch milliseconds, so a test can drive the engine from a clock it already has.</p>
<h2 id="with-cqrs">With CQRS</h2>
<p>If your application follows the <a href="#/recipes/cqrs">CQRS recipe</a>, command handlers publish events, and event handlers and sagas react to them. They react in memory: an event published just before the process stops never reaches them, and a saga that waits for a second event forgets the first one on a restart. The <code>@nestjs/workflows/cqrs</code> entry point lets the events themselves start and signal workflows, durably, while your code keeps executing commands and publishing events. It works with <code>@nestjs/cqrs</code> 11 and later, registered with <code>CqrsModule.forRoot()</code> as in the recipe.</p>
<h3 id="map-events-to-workflows">Map events to workflows</h3>
<p>Here the fulfilment starts when the order is placed and wakes when the carrier reports the delivery, as before, but the workflow client calls are gone from the application code. Import <code>WorkflowsCqrsModule</code> next to <code>CqrsModule</code> and <code>WorkflowsModule</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { CqrsModule } from '@nestjs/cqrs';
import { WorkflowsModule, WorkflowStorage } from '@nestjs/workflows';
import { WorkflowsCqrsModule } from '@nestjs/workflows/cqrs';

@Module({
  imports: [
    // ...DrizzleModule, as before
    CqrsModule.forRoot(),
    WorkflowsModule.forRoot(),
    WorkflowsCqrsModule, // mapped events start and signal workflows
  ],
  controllers: [OrdersController, CarrierWebhookController],
  providers: [
    // ...the store and the services, as before
    PlaceOrderHandler,
    MarkDeliveredHandler,
    ChargePaymentHandler,
    OrderFulfilmentWorkflow,
  ],
})
export class AppModule {}</code></pre>
<p>Then map the events on the workflow class. <code>@StartOn()</code> starts the workflow when an event is published, and <code>@SignalOn()</code> sends one of its signals:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>import { SignalOn, StartOn } from '@nestjs/workflows/cqrs';
import { OrderDeliveredEvent } from './order-delivered.event.js';
import { OrderPlacedEvent } from './order-placed.event.js';

@Workflow('order-fulfilment')
@StartOn(OrderPlacedEvent, {
  id: (event) =&gt; fulfilmentId(event.order.id),
  input: (event) =&gt; event.order,
  // Lower runs first: express orders before standard ones.
  priority: (event) =&gt; (event.order.shipping === 'express' ? 1 : 2),
})
@SignalOn(OrderDeliveredEvent, {
  signal: shipmentDelivered,
  key: (event) =&gt; event.delivery.reference,
  id: (event) =&gt; event.delivery.trackingNumber,
  payload: (event) =&gt; event.delivery,
})
export class OrderFulfilmentWorkflow implements WorkflowRunner&lt;Order, FulfilmentResult&gt; {
  // ...the constructor, which now injects CommandBus too, and run()
}</code></pre>
<p><code>@StartOn()</code>'s <code>id</code> is required. It derives the instance id from the business key, as <code>start()</code> does, so an event published twice finds the instance the first one started. It also takes <code>start()</code>'s <code>priority</code>, <code>concurrencyKey</code> and <code>rateLimitKey</code>, each as a value or a function of the event: here, express orders go first, as before. <code>@SignalOn()</code>'s <code>id</code> is optional, and becomes the signal's <code>id</code>: a delivery event published again, say for the carrier's retried webhook, stores no second signal. <code>input</code> defaults to the event itself, and a signal's <code>payload</code> too. TypeScript checks the input against <code>run()</code> and the payload against the signal's type. The events are plain classes, such as <code>OrderPlacedEvent</code> with a <code>readonly order: Order</code> constructor parameter.</p>
<p>The command handler saves the order and publishes the event in one transaction:</p>
<pre data-lang='typescript title="orders/place-order.handler"'><code>import { randomUUID } from 'node:crypto';
import { CommandHandler, EventBus, type ICommandHandler } from '@nestjs/cqrs';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { Database } from '../database/drizzle.js';
import { orders } from '../database/schema.js';
import type { Order } from './order.js';
import { OrderPlacedEvent } from './order-placed.event.js';
import { PlaceOrderCommand } from './place-order.command.js';

@CommandHandler(PlaceOrderCommand)
export class PlaceOrderHandler implements ICommandHandler&lt;PlaceOrderCommand&gt; {
  constructor(
    @InjectDrizzle() private readonly db: Database,
    private readonly eventBus: EventBus,
  ) {}

  async execute({ dto }: PlaceOrderCommand): Promise&lt;Order&gt; {
    const total = dto.items.reduce((sum, item) =&gt; sum + item.price * item.quantity, 0);
    const order: Order = {
      id: randomUUID().slice(0, 8),
      userId: dto.userId,
      items: dto.items,
      shipping: dto.shipping ?? 'standard',
      total,
      status: 'placed',
    };

    return this.db.transaction(async (tx) =&gt; {
      await tx.insert(orders).values(order);
      // The transaction rides along as the dispatcher context: the fulfilment
      // this event starts commits with the order, or rolls back with it.
      await this.eventBus.publish(new OrderPlacedEvent(order), { transaction: tx });
      return order;
    });
  }
}</code></pre>
<p>The second argument of <code>publish()</code> and <code>publishAll()</code> is CQRS's dispatcher context. <code>WorkflowsCqrsModule</code> reads its <code>transaction</code> property and passes it to <code>start()</code> and <code>signal()</code>, so the instance is created through your transaction, exactly as with the <code>transaction</code> option. With TypeORM, the dispatcher context carries the <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, under the same <code>transaction</code> property. <code>publish()</code> resolves once the workflows are started and signalled, and only then does the event reach your event handlers and sagas. Events that no workflow maps go straight through, unchanged. The controllers execute the commands: <code>POST /orders</code> executes <code>PlaceOrderCommand</code>, and the carrier's webhook executes <code>MarkDeliveredCommand</code>, whose <code>MarkDeliveredHandler</code> does the same for the delivery: it updates the order's status and publishes <code>OrderDeliveredEvent</code> in one transaction, so the status and the signal commit together.</p>
<p>The module wraps whatever publisher the event bus has, so a publisher you set with <code>CqrsModule.forRoot()</code>'s <code>eventPublisher</code> option (a message broker, for example) still receives every event, after the workflows. Replacing <code>EventBus.publisher</code> after startup would bypass the workflows, so startup fails if something does. It also fails when a workflow maps events but <code>WorkflowsCqrsModule</code> isn't imported, when one class maps the same event twice, or when <code>@StartOn()</code> gives a key to a workflow without a limit per key. When two versions of a workflow are registered, the highest version's <code>@StartOn()</code> decides what starts, and a signal reaches the waiting instances of every version, sent once, so their <code>@SignalOn()</code> declarations must agree on its payload and <code>id</code>: <code>publish()</code> rejects when they don't.</p>
<p>The mappings live on the workflow classes, so every process that publishes mapped events registers them, including one that runs no workflows, such as an API that only places orders. Register the classes and the store there as usual, and pass <code>worker: false</code> to <code>WorkflowsModule.forRoot()</code>: the process starts and signals the workflows, and the worker processes execute them. A process that imports <code>WorkflowsCqrsModule</code> but registers no workflow that maps an event starts and signals nothing, and logs a warning at startup saying so.</p>
<h3 id="execute-commands-from-steps">Execute commands from steps</h3>
<p>A step can execute commands. Pass the step's idempotency key along with the command, and have the handler hand it to the system it calls:</p>
<pre data-lang='typescript title="orders/order-fulfilment.workflow"'><code>const charge = await ctx.step(
  'charge-payment',
  ({ idempotencyKey }) =&gt; this.commandBus.execute(new ChargePaymentCommand(order, idempotencyKey)),
  {
    retry: { attempts: 5, backoff: { delay: '2s' } },
    compensate: (charge, { idempotencyKey }) =&gt; this.paymentsService.refund(charge.chargeId, idempotencyKey),
  },
);</code></pre>
<p><code>ChargePaymentHandler</code> calls <code>PaymentsService.charge()</code> with the key, so a retried step never charges twice, and the command's result is journaled like any step's. A step can publish events and send signals too. It runs at least once, so an event published from a step may be published again. A mapped start finds its instance, and so does a <code>start()</code> without an <code>id</code> in a step: it gets an id derived from the step's <code>idempotencyKey</code>, the workflow's name and its place among the step's starts of that workflow, and a repeat returns the instance as first started, input included. A signal sent from inside a step, directly or through a mapped event, is stored once: without an <code>id</code> of its own, it gets one derived from the step's <code>idempotencyKey</code> and its place among the step's signals with the same name and key. Send those in a fixed order. A step that sends several with one name and key concurrently should give each its own <code>id</code>.</p>
<h3 id="what-each-way-of-publishing-guarantees">What each way of publishing guarantees</h3>
<p>The guarantee depends on how, and when, the event is published:</p>
<table>
<thead>
<tr>
<th>How the event is published</th>
<th>The workflow's start or signal</th>
<th>If the process dies or a write fails</th>
</tr>
</thead>
<tbody><tr>
<td>In your transaction, with the transaction in the dispatcher context</td>
<td>Commits with your writes, or not at all</td>
<td>Nothing is half done. A failed start or signal rejects <code>publish()</code>, and your transaction rolls back</td>
</tr>
<tr>
<td>An aggregate's events, from <code>commit()</code> with the transaction in the dispatcher context (<code>@nestjs/cqrs</code> 12.1 or later), or with <code>publishAll()</code> in your transaction, as shown below</td>
<td>Commits with your writes, or not at all</td>
<td>As above: a failed start or signal rejects <code>commit()</code> or <code>publishAll()</code>, and your transaction rolls back</td>
</tr>
<tr>
<td>After your transaction commits</td>
<td>Written before <code>publish()</code> resolves</td>
<td>A crash between your commit and the publish loses it. Publish again from a reconciliation job: the start's <code>id</code> makes that safe, and so does a signal's, if <code>@SignalOn()</code> sets one</td>
</tr>
<tr>
<td>From <code>commit()</code> without a transaction, of an aggregate merged with <code>EventPublisher</code></td>
<td>Written outside your transaction, in the background unless you await <code>commit()</code> (12.1 or later)</td>
<td>Lost on a crash while nothing waits for it, and left behind when your transaction rolls back. Failures go to the <code>UnhandledExceptionBus</code> and the log, and the module logs a warning once per event class</td>
</tr>
<tr>
<td>From <code>commit()</code> without a transaction, of a <code>@Publishable()</code> aggregate</td>
<td>Written outside your transaction, in the background unless you await <code>commit()</code> (12.1 or later)</td>
<td>Lost on a crash while nothing waits for it, and left behind when your transaction rolls back. Unawaited, a failure is an unhandled promise rejection, which stops Node.js by default. Nothing tells it apart from a plain <code>publish()</code>, so there's no warning</td>
</tr>
<tr>
<td>From a workflow step</td>
<td>Once, however often the step runs</td>
<td>A retried step starts nothing new, and stores no second signal</td>
</tr>
</tbody></table>
<p>An aggregate merged with <code>EventPublisher.mergeObjectContext()</code> or <code>mergeClassContext()</code>, or decorated with <code>@Publishable()</code>, publishes its events from <code>commit()</code>. With <code>@nestjs/cqrs</code> 12.1 or later, <code>commit()</code> takes a dispatcher context, as <code>publish()</code> does, and returns what the event bus returns. Pass it your transaction and await it in the command handler's transaction: the aggregate's events then start and signal workflows in that transaction, and <code>commit()</code> rejects when a start or signal fails, which rolls the transaction back:</p>
<pre data-lang="typescript"><code>await order.commit({ transaction: tx });</code></pre>
<p><code>commit()</code> clears the aggregate's events when it hands them over, before the workflows are written, so after a failure, run the command again with a freshly loaded aggregate.</p>
<p>Without a dispatcher context, <code>commit()</code> publishes outside your transaction: the workflows still start, but a rollback leaves them behind, and a crash before they're written loses them. Don't let it publish events that start or signal workflows. With <code>@nestjs/cqrs</code> 12.0 or earlier, <code>commit()</code> takes no context and returns nothing to wait for, so publish the aggregate's events yourself, in the command handler's transaction, and then clear them:</p>
<pre data-lang="typescript"><code>await this.eventBus.publishAll(order.getUncommittedEvents(), { transaction: tx });
order.uncommit();</code></pre>
<p>The module tells you when a mapped event arrives from a merged aggregate's <code>commit()</code> without a transaction: the first time, it logs a warning naming the event class. A <code>@Publishable()</code> aggregate's events arrive without any dispatcher context, like an ordinary <code>publish()</code> call, so they get no warning.</p>
<p>Your event handlers and sagas still receive every event, in memory, after the workflows. Inside a transaction they run before it commits, as they always did, so they can react to an event whose transaction then rolls back. A saga that turns one event into one command can stay a saga. A saga that remembers events, such as one that waits for the payment after the order and gives up after an hour, is a workflow in disguise: start the workflow from the first event, map the others to signals, and let <code>waitForSignal()</code> with a <code>timeout</code> do the waiting, durably.</p>
<h2 id="prepare-for-production">Prepare for production</h2>
<h3 id="keep-journals-short">Keep journals short</h3>
<p>Every execution loads the instance's whole journal and replays <code>run()</code> from the top. A process with a fixed number of steps keeps its journal small, but a loop with a step or a sleep per round adds entries for as long as it runs, and each execution gets slower. The module warns when a journal reaches 1,000 entries or 1 MB: once per instance, when it crosses the line, in the log and as a <code>journal-large</code> event. Once it holds 10,000 entries or 10 MB, the instance fails before it records another one: its compensations run, which may still record theirs, and it ends as <code>failed</code> with a <code>WorkflowJournalLimitError</code>. The module's <code>journal</code> option moves both lines. Size them to your longest regular workflow with room to spare, and set a limit to <code>Infinity</code> to turn it off:</p>
<pre data-lang="typescript"><code>WorkflowsModule.forRoot({
  journal: { warnEntries: 500, maxEntries: 5_000 },
});</code></pre>
<p>A process that goes on for good, such as a monthly litter subscription, continues in a new instance instead. After a year of deliveries, its last step starts the next year's instance, and the current one completes:</p>
<pre data-lang="typescript"><code>async run(ctx: WorkflowContext, subscription: Subscription) {
  for (let month = 1; month &lt;= 12; month++) {
    await ctx.step(\`ship-\${month}\`, ({ idempotencyKey }) =&gt; this.subscriptionsService.ship(subscription, idempotencyKey));
    await ctx.sleep(\`wait-\${month}\`, '30d');
  }

  const next = { ...subscription, year: subscription.year + 1 };
  return ctx.step('continue', async () =&gt; {
    const { id } = await this.workflowClient.start(LitterSubscriptionWorkflow, next, {
      id: \`subscription-\${subscription.id}-\${next.year}\`,
    });
    return id;
  });
}</code></pre>
<p>The step starts the next instance once: a retried step finds the instance it started. The new instance has a fresh journal and its own id, so the finished year stays readable until retention purges it. Continuing under the same id would need every store to replace a journal in place, under the worker's lease; a new id needs nothing new from the store. When each round stands on its own, a schedule is simpler still: it starts an instance per occurrence, each with a journal of its own, as <a href="#/reliability/workflows#run-workflows-on-a-schedule">Run workflows on a schedule</a> shows.</p>
<h3 id="encrypt-what-workflows-store">Encrypt what workflows store</h3>
<p>The store keeps what your workflows handle: orders, charges, deliveries. To keep that unreadable to whoever reads the database or its backups, give the module a <strong>payload codec</strong>. <code>AesGcmPayloadCodec</code> encrypts with AES-256-GCM, under keys from your secret manager. Create it in the module's factory, which runs at startup:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { AesGcmPayloadCodec, WorkflowsModule, WorkflowStorage } from '@nestjs/workflows';

WorkflowsModule.forRootAsync({
  useFactory: () =&gt; ({
    worker: {
      // ...as before
    },
    // Encrypts what the store keeps. The key comes from your secret manager, through the environment.
    codec: new AesGcmPayloadCodec({
      keys: { '2026-09': process.env.WORKFLOWS_KEY_2026_09! },
      current: '2026-09',
    }),
  }),
}),</code></pre>
<p>A key is 32 random bytes in base64 (<code>openssl rand -base64 32</code>), under an id of your choice. A key that is missing (an unset environment variable), isn't base64 or isn't 32 bytes fails the startup, with an error that names it.</p>
<ul>
<li><strong>What it encrypts</strong>: everything that holds your data. Inputs and outputs, step results and checkpoints, signal payloads, custom statuses, cancel reasons, schedules' inputs, and the messages and stacks of errors. Each payload is encrypted under a key derived for it, with where it's stored as authenticated data, so a payload that was changed, or moved to another instance or field, fails to decrypt instead of being read. Payloads of 1 KiB or more are compressed first. If payloads mix secrets with data an attacker chooses, and attackers can see stored sizes, turn that off with <code>compress: false</code>.</li>
<li><strong>What stays readable</strong>, because the store matches, filters, orders or counts on it: ids, workflow names and versions, statuses, signal names and keys, concurrency and rate-limit keys, priorities, links to parents and schedules, journal entry names, and all times. Errors keep their names, such as <code>StepFailedError</code>. So pick ids and keys that say nothing sensitive: <code>order-71e1973d</code>, not an email address. Here the concurrency key is the customer's id, readable in <code>concurrency_key</code>.</li>
<li><strong>Stored form</strong>: <code>$wf1:aes-256-gcm:2026-09.</code> followed by the ciphertext, a string in the same JSON columns, so the store needs no change.</li>
</ul>
<p><strong>Rotating keys.</strong> Add a key, and make it <code>current</code>. A payload decrypts with the key that encrypted it, and everything written from then on uses the current one. Nothing is re-encrypted in bulk: payloads are rewritten as instances progress, and old ones go with purges. So keep a key listed while anything it encrypted may still be read: unfinished instances, signals not purged yet, and schedules saved under it. A declared schedule's input is saved again under the current key at startup and every minute, but an upserted one's only by its next <code>upsert()</code>: <code>pause()</code> and <code>resume()</code> keep it as stored.</p>
<pre data-lang="typescript"><code>codec: new AesGcmPayloadCodec({
  keys: {
    '2027-03': process.env.WORKFLOWS_KEY_2027_03!,
    '2026-09': process.env.WORKFLOWS_KEY_2026_09!,
  },
  current: '2027-03',
}),</code></pre>
<p>An instance whose payloads need a key that isn't listed can't be read: <code>getStatus()</code> throws an error that names the key, <code>list()</code> shows the instance without its payloads, and workers leave it alone until the key is back, then run it.</p>
<p>Adding a codec breaks no running instance: payloads stored before it are read as they are, and new writes are encrypted. That is also where the protection ends. Someone who can write to the database can replace an encrypted payload with a plain one, and have it read: the codec protects what it encoded against reading and tampering, not the database against its writers.</p>
<p>A codec of your own implements <code>WorkflowPayloadCodec</code>: an <code>id</code>, stored with each payload, and <code>encode()</code> and <code>decode()</code>, which receive the value and where it's stored. Pass its class to <code>codec</code> to have Nest create it, with its dependencies from global modules, such as a KMS client. To replace a codec, list the new one first and the old one after it: the first one encodes, and each payload is decoded by the codec whose id it carries.</p>
<h3 id="production-checklist">Production checklist</h3>
<ul>
<li>Pass the <code>idempotencyKey</code> to every side effect, including compensations. Steps run at least once.</li>
<li>Give signals an <code>id</code> when their sender can run twice, such as a webhook the sender retries or a message consumer. Signals sent from a step get one automatically.</li>
<li>Call <code>enableShutdownHooks()</code>, and keep <code>shutdownTimeout</code> below your platform's grace period (30 seconds by default on Kubernetes).</li>
<li>Choose <code>leaseDuration</code> deliberately. It's how long a crashed process's instances wait before another process takes over, and a process whose event loop stalls for longer loses its instances. Lease expiry compares timestamps written by different hosts, so keep their clocks in sync (NTP) and <code>leaseDuration</code> well above any skew between them.</li>
<li>Register a store on your database: <code>PostgresWorkflowStore</code>, <code>MySqlWorkflowStore</code>, or one of your own. In memory, or in a file on the container's disk, state dies with the instance: the in-memory default loses every running order on restart, and startup refuses it in production. Run the contract suite against a store of your own in CI, on its database, with <code>concurrent: true</code>.</li>
<li>Apply the store's migrations before a new version starts, with <code>npx @nestjs/workflows migrate</code> or your migration tool, and check them in CI with <code>npx @nestjs/workflows status</code>. With <code>NODE_ENV=production</code>, the store doesn't migrate at startup: a schema that's behind fails it instead.</li>
<li>Run as many workers as you like, on as many hosts. Size the connection pool for them: each running instance renews its lease and writes its journal through the pool, and each poll holds a connection for its claim.</li>
<li>Start workflows in the transaction that writes their business rows (<code>transaction: tx</code>, or the <code>EntityManager</code> with TypeORM), so a crash between the two can't leave an order that nothing fulfils. Pass the transaction, never the root database. With CQRS, publish the events inside that transaction, with the transaction in the dispatcher context.</li>
<li>Keep transactions that send signals short: signals and the suspensions that register waits queue behind them. On PostgreSQL, keep them READ COMMITTED, and the database's default isolation too: the store refuses a stricter one. On MySQL, keep them REPEATABLE READ or READ COMMITTED, and run a transaction again when it fails with a deadlock (error 1213).</li>
<li>Verify webhook signatures, and return <code>2xx</code> only after the transaction with the signal has committed.</li>
<li>Alert on instances that need a person. <code>compensation_failed</code> means an undo gave up halfway, and a <code>failed</code> instance with <code>WorkflowNonDeterminismError</code> means a deploy broke replay. <code>WorkflowClient.list()</code> finds them, and <a href="#/reliability/workflows#what-each-status-means">What each status means</a> says what to do with each: <code>retry()</code> once the cause is fixed, or <code>delete()</code>. For logs and metrics, subscribe to <code>WorkflowEvents.events$</code>, or to the <code>nestjs:workflows:*</code> diagnostics channels that tracing tools read without Nest; <a href="#/reliability/workflows#events">Events</a> maps them onto a trace.</li>
<li>Mark your point of no return with <code>ctx.commit()</code>. Before it, every failure and cancel undoes the completed steps.</li>
<li>Purge finished instances every night with <code>purge()</code>, on one instance of the application, as <a href="#/reliability/workflows#purge-finished-instances">Purge finished instances</a> shows. Keep its <code>olderThan</code> longer than any sender's redelivery window: a signal's <code>id</code> deduplicates only as long as the signal is stored.</li>
<li>Keep journals short: bound loops, and continue one that never ends in a new instance (<a href="#/reliability/workflows#keep-journals-short">Keep journals short</a>). Give a process that must give up at some point a run timeout (<a href="#/reliability/workflows#time-out-the-whole-workflow">Time out the whole workflow</a>).</li>
<li>Size concurrency and rate limits to what the steps call, and deploy a change to them to every process: each applies the limits of the code it runs. Once some instances have a priority, give the rest one too, since instances without one go first.</li>
<li>Deploy a declared schedule to every process that registers its workflow: only workers whose code declares it start its occurrences. A schedule that a deploy drops, or whose workflow it removes, keeps starting on the processes of the old code, and goes about five minutes after the last of them stopped. Set <code>missed</code> for work that mustn't be skipped when no worker is up at its time. If processes of other code share the database, don't leave a schedule without a worker whose code declares it for five minutes: they delete it, and it starts over once one starts.</li>
<li>Encrypt what the store keeps with a codec, with keys from your secret manager (<a href="#/reliability/workflows#encrypt-what-workflows-store">Encrypt what workflows store</a>). Keep an old key listed while anything it encrypted may be read, and pick ids and keys that say nothing sensitive: they stay readable.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>WorkflowsModule.forRoot()</code> takes these options; <code>forRootAsync()</code> takes them from <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code> (a class implementing <code>WorkflowsOptionsFactory</code>). The options token is <code>WORKFLOWS_MODULE_OPTIONS</code>. The store isn't an option: register it with <code>WorkflowStorage</code>, as in <a href="#/reliability/workflows#keep-workflows-in-your-database">Keep workflows in your database</a>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>worker.enabled</code></td>
<td><code>true</code></td>
<td>Run the polling loop. <code>worker: false</code> is shorthand for <code>enabled: false</code>: the process starts, signals and inspects workflows, and <code>WorkflowWorker.drain()</code> runs due instances on demand</td>
</tr>
<tr>
<td><code>worker.id</code></td>
<td><code>hostname:pid:random</code></td>
<td>The worker's name, shown as the instance's <code>leaseOwner</code></td>
</tr>
<tr>
<td><code>worker.concurrency</code></td>
<td><code>10</code></td>
<td>Instances this process executes at once</td>
</tr>
<tr>
<td><code>worker.pollInterval</code></td>
<td><code>'1s'</code></td>
<td>How often to look for due instances. A local <code>start()</code> or <code>signal()</code> wakes the loop at once</td>
</tr>
<tr>
<td><code>worker.leaseDuration</code></td>
<td><code>'30s'</code></td>
<td>How long a claim is valid without a renewal, so how long a crashed process keeps its instances</td>
</tr>
<tr>
<td><code>worker.heartbeatInterval</code></td>
<td>A third of <code>leaseDuration</code></td>
<td>How often a running instance renews its lease</td>
</tr>
<tr>
<td><code>worker.shutdownTimeout</code></td>
<td><code>'10s'</code></td>
<td>How long shutdown waits for running executions before handing them back</td>
</tr>
<tr>
<td><code>retry</code></td>
<td>3 attempts, <code>'1s'</code> doubling up to <code>'5m'</code>, no jitter</td>
<td>The default for every step. See the retry fields below</td>
</tr>
<tr>
<td><code>journal.warnEntries</code>, <code>journal.warnBytes</code></td>
<td><code>1000</code>, <code>1000000</code></td>
<td>At either, log a warning and emit <code>journal-large</code>, once per instance (<a href="#/reliability/workflows#keep-journals-short">Keep journals short</a>)</td>
</tr>
<tr>
<td><code>journal.maxEntries</code>, <code>journal.maxBytes</code></td>
<td><code>10000</code>, <code>10000000</code></td>
<td>At either, fail the instance with a <code>WorkflowJournalLimitError</code> before it records another entry. <code>Infinity</code> turns a check off</td>
</tr>
<tr>
<td><code>clock</code></td>
<td>The system clock</td>
<td>A <code>WorkflowClock</code>. Tests pass a <code>ManualWorkflowClock</code> (<a href="#/reliability/workflows#test-with-a-manual-clock">Test with a manual clock</a>)</td>
</tr>
<tr>
<td><code>allowInMemoryStorage</code></td>
<td><code>false</code></td>
<td>With <code>NODE_ENV=production</code> and no registered store, startup fails; <code>true</code> runs on the in-memory store anyway</td>
</tr>
<tr>
<td><code>codec</code></td>
<td>None</td>
<td>A <code>WorkflowPayloadCodec</code>, its class, or a list of them: the first encodes, and each decodes the payloads it encoded (<a href="#/reliability/workflows#encrypt-what-workflows-store">Encrypt what workflows store</a>)</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Registers the module globally. Top level of <code>forRoot()</code> and <code>forRootAsync()</code></td>
</tr>
</tbody></table>
<p>A <code>retry</code> option (the module's, a step's <code>retry</code> or its <code>compensateRetry</code>) is a number of attempts, <code>false</code> for a single attempt, or an object with these fields. A step's <code>retry</code> merges over the module's field by field.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Default</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>attempts</code></td>
<td><code>3</code></td>
<td>Total attempts, including the first</td>
</tr>
<tr>
<td><code>backoff.delay</code></td>
<td><code>'1s'</code></td>
<td>The wait before the first retry</td>
</tr>
<tr>
<td><code>backoff.factor</code></td>
<td><code>2</code></td>
<td>Growth per retry; <code>1</code> keeps the wait constant</td>
</tr>
<tr>
<td><code>backoff.maxDelay</code></td>
<td><code>'5m'</code></td>
<td>The cap for a single wait</td>
</tr>
<tr>
<td><code>backoff.jitter</code></td>
<td><code>'none'</code></td>
<td><code>'full'</code> (zero to the wait), <code>'equal'</code> (half to all of it) or <code>'none'</code></td>
</tr>
<tr>
<td><code>retryIf</code></td>
<td>Every error</td>
<td><code>(error, attempt) =&gt; boolean</code>: <code>false</code> fails the step at once</td>
</tr>
</tbody></table>
<p><code>backoff</code> can also be a function, <code>(attempt, error) =&gt; duration</code>. A <code>NonRetryableStepError</code> never retries.</p>
<h3 id="postgresql-store">PostgreSQL store</h3>
<p><code>new PostgresWorkflowStore(options, workflowStorage)</code>, from <code>@nestjs/workflows/postgres</code>, takes these options:</p>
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
<td>How the store reaches the database: <code>fromDrizzle(db)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromPg(pool)</code>, <code>fromPrisma(prisma, options)</code> or <code>fromKysely(db)</code></td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_workflows'</code></td>
<td>The schema of its tables, which its first migration creates. Letters, digits and underscores, not starting with a digit, at most 63 characters</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>, except with <code>NODE_ENV=production</code></td>
<td>Apply the pending migrations when the application starts. With <code>false</code>, startup fails with a <code>WorkflowSchemaError</code> while the schema is behind</td>
</tr>
</tbody></table>
<p>Each executor takes your database client, and its own kind of transaction object, which <code>start()</code> and <code>signal()</code> then take as <code>transaction</code>:</p>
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
<td>A Drizzle PostgreSQL database, whichever its driver</td>
<td>The <code>tx</code> that <code>db.transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td>A <code>DataSource</code> of type <code>postgres</code>, or its <code>manager</code></td>
<td>The <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, or a <code>QueryRunner</code> after <code>startTransaction()</code></td>
</tr>
<tr>
<td><code>fromPg(pool)</code></td>
<td>A node-postgres <code>Pool</code>, or a connected <code>Client</code></td>
<td>A client, such as one from <code>pool.connect()</code>, after <code>BEGIN</code></td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>A Prisma client on PostgreSQL, through a driver adapter such as <code>@prisma/adapter-pg</code> or Prisma's engine. <code>maxWait</code> (default <code>'10s'</code>) and <code>timeout</code> (default <code>'1m'</code>) limit the store's own transactions</td>
<td>The transaction client that <code>prisma.$transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>A <code>Kysely</code> instance with a PostgreSQL dialect. The store's statements skip its plugins</td>
<td>The transaction that <code>db.transaction().execute()</code> hands its callback, or a controlled transaction</td>
</tr>
</tbody></table>
<p>The store's <code>migrate()</code> method applies the pending migrations at once, whatever the <code>migrate</code> option says, and resolves with the versions it applied. <code>PostgresWorkflowStore.migrationSql()</code> returns their SQL, with the bookkeeping. Its options are the <code>schema</code>, the versions to go <code>from</code> (default <code>0</code>, a new database) and <code>to</code> (default: the one the package needs), and <code>statementBreakpoints</code>, which separates the statements with drizzle-kit's <code>--&gt; statement-breakpoint</code> lines. From version 0, it starts with <code>CREATE SCHEMA IF NOT EXISTS</code>, which needs the CREATE privilege on the database: leave it out if someone created the schema for you. <code>PostgresWorkflowStore.schemaVersion</code> is the version the package needs. A schema's own version is the highest in its <code>migrations</code> table.</p>
<h3 id="mysql-store">MySQL store</h3>
<p><code>new MySqlWorkflowStore(options, workflowStorage)</code>, from <code>@nestjs/workflows/mysql</code>, runs on MySQL 8.4 LTS and 9.x, and takes these options:</p>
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
<td>How the store reaches the database: <code>fromDrizzle(db)</code>, <code>fromTypeOrm(dataSource)</code>, <code>fromMysql2(pool)</code>, <code>fromPrisma(prisma, options)</code> or <code>fromKysely(db)</code>, from <code>@nestjs/workflows/mysql</code></td>
</tr>
<tr>
<td><code>schema</code></td>
<td><code>'nest_workflows'</code></td>
<td>The start of its tables' names (<code>nest_workflows_instances</code>...), in the connection's database. Lowercase letters, digits and underscores, not starting with a digit, at most 40 characters</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>true</code>, except with <code>NODE_ENV=production</code></td>
<td>Apply the pending migrations when the application starts, one statement at a time. With <code>false</code>, startup fails with a <code>WorkflowSchemaError</code> while the tables are behind</td>
</tr>
</tbody></table>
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
<td>A Drizzle MySQL database (<code>drizzle-orm/mysql2</code>)</td>
<td>The <code>tx</code> that <code>db.transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromTypeOrm(dataSource)</code></td>
<td>A <code>DataSource</code> of type <code>mysql</code>, or its <code>manager</code></td>
<td>The <code>EntityManager</code> that <code>dataSource.transaction()</code> hands its callback, or a <code>QueryRunner</code> after <code>startTransaction()</code></td>
</tr>
<tr>
<td><code>fromMysql2(pool)</code></td>
<td>A mysql2 pool, or a connection</td>
<td>A connection, such as one from <code>pool.getConnection()</code>, after <code>beginTransaction()</code></td>
</tr>
<tr>
<td><code>fromPrisma(prisma, options)</code></td>
<td>A Prisma client on MySQL, through <code>@prisma/adapter-mariadb</code>. <code>maxWait</code> (default <code>'10s'</code>) and <code>timeout</code> (default <code>'1m'</code>) limit the store's own transactions, <code>migrate()</code> included: raise <code>timeout</code> for it, or migrate from the command line</td>
<td>The transaction client that <code>prisma.$transaction()</code> hands its callback</td>
</tr>
<tr>
<td><code>fromKysely(db)</code></td>
<td>A <code>Kysely</code> instance with a <code>MysqlDialect</code>. The store's statements skip its plugins</td>
<td>The transaction that <code>db.transaction().execute()</code> hands its callback, or a controlled transaction</td>
</tr>
</tbody></table>
<p>At startup, the store checks the server and the connection: MySQL, not MariaDB; a strict <code>sql_mode</code> (<code>STRICT_TRANS_TABLES</code>, MySQL's default), without which MySQL would cut a value too long for its column; and a database, where its tables go. It counts the rows an update matched, so keep mysql2's <code>FOUND_ROWS</code> flag, which is on by default (Prisma's adapter calls it <code>foundRows</code>), and leave the <code>NO_BACKSLASH_ESCAPES</code> SQL mode off.</p>
<p>Its ids, names and keys are indexed columns of bounded length, in characters:</p>
<table>
<thead>
<tr>
<th>Key</th>
<th>At most</th>
</tr>
</thead>
<tbody><tr>
<td>An instance id, including a child's (by default <code>&lt;parent id&gt;/&lt;workflow&gt;#&lt;n&gt;</code>) and that of an instance a schedule starts (<code>&lt;schedule id&gt;@&lt;time&gt;</code>)</td>
<td>255</td>
</tr>
<tr>
<td>A schedule id</td>
<td>230</td>
</tr>
<tr>
<td>A workflow's name, a signal's name, <code>key</code> and <code>id</code>, a concurrency key, a rate-limit key</td>
<td>255</td>
</tr>
<tr>
<td>A journal entry's name: a step's, a sleep's or a wait's, and those the engine adds, such as <code>$compensate:&lt;step&gt;</code> and <code>$child:&lt;child id&gt;</code></td>
<td>512</td>
</tr>
</tbody></table>
<p>A longer one fails with a <code>RangeError</code> that names it, before any SQL. <code>migrate()</code> and <code>MySqlWorkflowStore.schemaVersion</code> are the PostgreSQL store's. <code>MySqlWorkflowStore.migrationSql()</code> takes the same options and returns the statements to apply in order, each once, and <code>MySqlWorkflowStore.migrationStatements()</code> takes the <code>schema</code>, <code>from</code> and <code>to</code> and returns them one per string, for a tool that runs one statement per call. A schema's own version is the highest one applied in its <code>&lt;schema&gt;_migrations</code> table.</p>
<h3 id="command-line">Command line</h3>
<p><code>npx @nestjs/workflows</code> applies either store's migrations from a deploy step or checks them in CI. It takes <code>--url</code> (default <code>DATABASE_URL</code>) and <code>--schema</code> (default <code>nest_workflows</code>). The URL picks the store: <code>postgres://</code> or <code>postgresql://</code> for PostgreSQL, which needs <code>pg</code> installed, and <code>mysql://</code> for MySQL, which needs <code>mysql2</code>.</p>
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
<td>Prints the SQL of <code>migrationSql()</code>, from <code>--from</code> to <code>--to</code>, without a database: PostgreSQL's, or MySQL's with <code>--dialect mysql</code>. <code>--statement-breakpoints</code> separates the statements for drizzle-kit</td>
</tr>
</tbody></table>
<h3 id="the-store-contract">The store contract</h3>
<p><code>PostgresWorkflowStore</code> and <code>MySqlWorkflowStore</code> implement the <code>WorkflowStore</code> interface. For another database, implement it in a provider of your own. The JSDoc of each method on <code>WorkflowStore</code> says what the method must do, and which race each rule prevents.</p>
<p><strong>Registration.</strong> The store is an ordinary singleton provider that calls <code>registerSource(this)</code> on the injectable <code>WorkflowStorage</code> in its constructor. The registry checks the shape at once, refuses a second registration unless it passes <code>replace: true</code>, and locks when <code>WorkflowsModule</code> initializes, logging the store in use. A request-scoped provider, a provider in a lazy-loaded module, or a lifecycle hook registers too late, and throws. With nothing registered, the module uses <code>InMemoryWorkflowStore</code>: a restart loses every running instance, and two processes don't share them. It can't join your transaction either, so <code>start()</code> and <code>signal()</code> with <code>transaction</code> write at once, and it logs a warning the first time. With <code>NODE_ENV=production</code>, startup fails instead, with an error that names the package's stores and the interface to implement, unless you set <code>allowInMemoryStorage: true</code> in the module options.</p>
<p><strong>Atomicity.</strong> Workers, signals, cancels, retries, purges and schedules race each other through the store. <code>claim()</code> must never lease one instance to two workers, <code>write()</code> must write only while the worker's lease holds, and <code>signal()</code> must not slip past an instance that is suspending. So every method that changes state is one conditional statement, or one transaction with the right lock, never a read followed by a write. Two methods are optional: <code>createInTransaction()</code> and <code>signalInTransaction()</code>, which <code>start()</code> and <code>signal()</code> call with your transaction object, untouched. They must write through it, and refuse the root handle, whose writes commit on their own. On PostgreSQL, <code>signalInTransaction()</code> also refuses a transaction that isn't READ COMMITTED, whose wake-up could miss waits committed after its snapshot.</p>
<p><strong>Test it</strong> with the suite from <code>@nestjs/workflows/testing</code>. <code>workflowStoreContract()</code> returns the contract as test cases, races included, for any test runner. The tutorial's tests run it against <code>PostgresWorkflowStore</code> through Drizzle, and against <code>MySqlWorkflowStore</code> on MySQL, as you would against yours, with a function that returns a store on emptied tables:</p>
<pre data-lang='typescript title="test/drizzle-workflow.store.spec"'><code>// The concurrency cases run too; with one connection, PGlite runs them one statement at a time.
const cases = workflowStoreContract(() =&gt; freshStore(db), { concurrent: true, transaction: (work) =&gt; db.transaction(work) });
for (const c of cases) {
  it(c.name, c.run);
}</code></pre>
<p>With <code>concurrent: true</code>, the suite races claims (under limits too), signals, suspensions, children's final writes, cancels and terminates, retries, purges and schedule claims against each other: 60 signals against 60 suspensions, for example. Run it on a database server with a connection pool too, where a store without the right locks fails it. With <code>transaction</code>, a function that opens one of your transactions, the cases of the two optional methods run as well. The package's own tests run the suite against a hand-written Drizzle store, as the proof that a store written against the interface passes it.</p>
<p>Packages built on the engine, such as a job queue, take its storage-agnostic parts (clocks, retries, payload codecs, limits, the leased worker loop and schedules) from <code>@nestjs/workflows/core</code>; applications don't need it.</p>
<h3 id="call-options">Call options</h3>
<table>
<thead>
<tr>
<th>Call</th>
<th>Options</th>
<th>Explained in</th>
</tr>
</thead>
<tbody><tr>
<td><code>@Workflow(name, options)</code></td>
<td><code>version</code> (default <code>1</code>), <code>timeout</code> (a run timeout; default none), <code>concurrency</code> (<code>limit</code>, and a <code>key</code> function for a limit per key; one of each in an array), <code>rateLimit</code> (<code>max</code>, <code>duration</code>, and a <code>key</code> function; one of each in an array), <code>schedules</code> (see the schedule options below)</td>
<td><a href="#/reliability/workflows#deploy-changes-safely">Deploy changes safely</a>, <a href="#/reliability/workflows#time-out-the-whole-workflow">Time out the whole workflow</a>, <a href="#/reliability/workflows#limit-how-many-run-at-once">Limit how many run at once</a>, <a href="#/reliability/workflows#run-workflows-on-a-schedule">Run workflows on a schedule</a></td>
</tr>
<tr>
<td><code>ctx.step(name, fn, options)</code></td>
<td><code>retry</code>, <code>timeout</code>, <code>heartbeatTimeout</code>, <code>compensate</code>, <code>compensateRetry</code></td>
<td><a href="#/reliability/workflows#write-the-workflow">Write the workflow</a>, <a href="#/reliability/workflows#long-running-steps">Long-running steps</a></td>
</tr>
<tr>
<td><code>ctx.waitForSignal(name, signal, options)</code></td>
<td><code>key</code>, <code>timeout</code> (resolves <code>null</code> when it passes), <code>match</code> (a pure filter over the payload)</td>
<td><a href="#/reliability/workflows#wait-for-the-delivery-webhook">Wait for the delivery webhook</a></td>
</tr>
<tr>
<td><code>ctx.sleep(name, duration)</code></td>
<td>A duration, or an object with <code>until</code> (a <code>Date</code> or epoch milliseconds)</td>
<td><a href="#/reliability/workflows#sleep-for-a-week-then-ask-for-a-review">Sleep for a week, then ask for a review</a></td>
</tr>
<tr>
<td><code>ctx.waitForAny(name, conditions)</code></td>
<td>An object of conditions: <code>ctx.signalWait(signal, options)</code> (<code>key</code>, <code>match</code>), <code>ctx.timer(duration)</code> (a duration, or an object with <code>until</code>), or a child's handle. Resolves with the winner's <code>key</code> and <code>value</code></td>
<td><a href="#/reliability/workflows#wait-for-whichever-comes-first">Wait for whichever comes first</a></td>
</tr>
<tr>
<td><code>ctx.startChild(workflow, input, options)</code>, <code>ctx.executeChild(workflow, input, options)</code></td>
<td><code>id</code> (default the parent's id, the workflow's name and a count, such as <code>order-71e1973d/shipment#1</code>), <code>version</code>, <code>timeout</code>, <code>parentClose</code> (<code>'cancel'</code>, <code>'terminate'</code> or <code>'abandon'</code>; default <code>'cancel'</code>), <code>priority</code> (default the parent's), <code>concurrencyKey</code>, <code>rateLimitKey</code></td>
<td><a href="#/reliability/workflows#start-child-workflows">Start child workflows</a></td>
</tr>
<tr>
<td><code>ctx.setStatus(status)</code></td>
<td>A JSON value of up to 16 KiB, or <code>undefined</code> to clear it</td>
<td><a href="#/reliability/workflows#report-its-status">Report its status</a></td>
</tr>
<tr>
<td><code>ctx.schedule</code></td>
<td>Not a call: the <code>id</code> of the schedule and the time <code>at</code> of the occurrence that started the instance, or <code>null</code></td>
<td><a href="#/reliability/workflows#run-workflows-on-a-schedule">Run workflows on a schedule</a></td>
</tr>
<tr>
<td><code>WorkflowClient.start(workflow, input, options)</code></td>
<td><code>id</code> (default a random UUID, or inside a step one derived from the step), <code>version</code> (default the highest registered), <code>timeout</code> (default the decorator's), <code>transaction</code>, <code>priority</code> (1 to 2,097,151, lower first; default none, which goes before all), <code>concurrencyKey</code>, <code>rateLimitKey</code> (instead of the keys the limits compute)</td>
<td><a href="#/reliability/workflows#start-it-with-the-order">Start it with the order</a>, <a href="#/reliability/workflows#limit-how-many-run-at-once">Limit how many run at once</a></td>
</tr>
<tr>
<td><code>WorkflowClient.signal(signal, payload, options)</code></td>
<td><code>key</code>, <code>id</code> (stores a signal with the same name and id once; derived from the step inside a step), <code>transaction</code></td>
<td><a href="#/reliability/workflows#wait-for-the-delivery-webhook">Wait for the delivery webhook</a>, <a href="#/reliability/workflows#with-cqrs">With CQRS</a></td>
</tr>
<tr>
<td><code>WorkflowClient.startAndWait(workflow, input, options, wait)</code></td>
<td><code>start()</code>'s options, but not <code>transaction</code>, and <code>result()</code>'s as <code>wait</code></td>
<td><a href="#/reliability/workflows#wait-for-a-result">Wait for a result</a></td>
</tr>
<tr>
<td><code>WorkflowClient.result(id, options)</code></td>
<td><code>timeout</code> (wall-clock; default none), <code>signal</code> (stops waiting when aborted)</td>
<td><a href="#/reliability/workflows#wait-for-a-result">Wait for a result</a></td>
</tr>
<tr>
<td><code>WorkflowClient.getStatus(id, options)</code></td>
<td><code>journal</code>, <code>children</code></td>
<td><a href="#/reliability/workflows#report-its-status">Report its status</a>, <a href="#/reliability/workflows#start-child-workflows">Start child workflows</a></td>
</tr>
<tr>
<td><code>WorkflowClient.cancel(id, reason)</code>, <code>terminate(id, reason)</code></td>
<td>None</td>
<td><a href="#/reliability/workflows#let-customer-support-cancel-an-order">Let customer support cancel an order</a>, <a href="#/reliability/workflows#retry-delete-or-terminate">Retry, delete or terminate</a></td>
</tr>
<tr>
<td><code>WorkflowClient.list(filter)</code></td>
<td><code>status</code> (one or a list), <code>workflow</code>, <code>version</code>, <code>parentId</code>, <code>scheduleId</code>, <code>limit</code> (default <code>100</code>), <code>offset</code></td>
<td><a href="#/reliability/workflows#deploy-changes-safely">Deploy changes safely</a></td>
</tr>
<tr>
<td><code>WorkflowClient.retry(id, options)</code></td>
<td><code>timeout</code> (a new run timeout from now, or <code>false</code> for none; default the instance's)</td>
<td><a href="#/reliability/workflows#retry-delete-or-terminate">Retry, delete or terminate</a></td>
</tr>
<tr>
<td><code>WorkflowClient.delete(id, options)</code></td>
<td><code>force</code> (delete an unfinished instance too; default <code>false</code>)</td>
<td><a href="#/reliability/workflows#retry-delete-or-terminate">Retry, delete or terminate</a></td>
</tr>
<tr>
<td><code>WorkflowClient.purge(options)</code></td>
<td><code>olderThan</code> (required), <code>status</code> (default <code>completed</code>, <code>failed</code> and <code>cancelled</code>), <code>batchSize</code> (default <code>500</code>)</td>
<td><a href="#/reliability/workflows#purge-finished-instances">Purge finished instances</a></td>
</tr>
<tr>
<td><code>WorkflowClient.schedules</code>, or the injectable <code>WorkflowSchedules</code></td>
<td><code>upsert(id, options)</code> (the schedule options, with <code>workflow</code>, and optionally <code>version</code> and a JSON <code>input</code>), <code>get(id)</code>, <code>list(filter)</code> (<code>workflow</code>, <code>limit</code>, <code>offset</code>), <code>remove(id)</code>, <code>pause(id)</code> and <code>resume(id)</code> (neither re-encrypts the stored input), <code>trigger(id)</code> (in a process that registers the workflow, unless the schedule pins a <code>version</code>), and <code>preview(schedule, options)</code> (a schedule's id or timing; <code>from</code>, and <code>count</code>, default <code>10</code>)</td>
<td><a href="#/reliability/workflows#run-workflows-on-a-schedule">Run workflows on a schedule</a></td>
</tr>
<tr>
<td><code>@StartOn(event, options)</code></td>
<td><code>id</code> (required), <code>input</code> (default the event), <code>priority</code>, <code>concurrencyKey</code>, <code>rateLimitKey</code> (as <code>start()</code>'s: a value, or a function of the event, where <code>undefined</code> leaves the default)</td>
<td><a href="#/reliability/workflows#with-cqrs">With CQRS</a></td>
</tr>
<tr>
<td><code>@SignalOn(event, options)</code></td>
<td><code>signal</code>, <code>key</code>, <code>id</code>, <code>payload</code> (default the event)</td>
<td><a href="#/reliability/workflows#with-cqrs">With CQRS</a></td>
</tr>
<tr>
<td><code>EventBus.publish(event, context)</code>, <code>publishAll(events, context)</code>, an aggregate's <code>commit(context)</code> (<code>@nestjs/cqrs</code> 12.1 or later)</td>
<td><code>transaction</code>, read from the dispatcher context once <code>WorkflowsCqrsModule</code> is imported</td>
<td><a href="#/reliability/workflows#with-cqrs">With CQRS</a></td>
</tr>
</tbody></table>
<p>A step's function receives <code>idempotencyKey</code>, <code>attempt</code>, <code>signal</code>, <code>progress</code> and <code>heartbeat()</code>; a compensation receives the same, plus the reason the workflow is being undone.</p>
<p>A schedule, declared in <code>@Workflow()</code> or saved with <code>upsert()</code>, takes these options:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td>Required in <code>@Workflow()</code></td>
<td>Unique across the application: letters, digits, <code>.</code>, <code>:</code>, <code>_</code> and <code>-</code>. <code>upsert()</code> takes it as its first argument</td>
</tr>
<tr>
<td><code>cron</code>, <code>every</code>, <code>rrule</code></td>
<td>One of the three is required</td>
<td>A cron expression of 5 fields, or 6 with the seconds first; an interval of at least a second, counted from <code>startAt</code>; or an RFC 5545 recurrence rule</td>
</tr>
<tr>
<td><code>tz</code></td>
<td><code>'UTC'</code></td>
<td>The IANA time zone of <code>cron</code> and <code>rrule</code>. Not with <code>every</code></td>
</tr>
<tr>
<td><code>startAt</code>, <code>endAt</code></td>
<td>None</td>
<td>No occurrence before <code>startAt</code>, or after <code>endAt</code></td>
</tr>
<tr>
<td><code>limit</code></td>
<td>None</td>
<td>How many occurrences it starts before it ends</td>
</tr>
<tr>
<td><code>missed</code></td>
<td><code>'skip'</code></td>
<td>Occurrences no worker was up to start: <code>'skip'</code>, <code>'once'</code> or <code>'all'</code></td>
</tr>
<tr>
<td><code>overlap</code></td>
<td><code>'skip'</code></td>
<td>An occurrence due while an instance it started is unfinished: <code>'skip'</code>, <code>'allow'</code>, <code>'cancel-previous'</code> or <code>'buffer-one'</code></td>
</tr>
<tr>
<td><code>priority</code></td>
<td>None</td>
<td>The priority of the instances it starts</td>
</tr>
<tr>
<td><code>input</code></td>
<td>None</td>
<td>The instances' input: a JSON value, or in <code>@Workflow()</code> a function of the occurrence</td>
</tr>
</tbody></table>
<h3 id="events">Events</h3>
<p><code>WorkflowEvents.events$</code> emits each event, and publishes it on the <code>nestjs:workflows:&lt;type&gt;</code> diagnostics channel, for example <code>nestjs:workflows:step-failed</code>. Every payload has <code>type</code>, <code>id</code> (the instance), <code>workflow</code>, <code>version</code> and <code>at</code> (the engine's time, in milliseconds).</p>
<table>
<thead>
<tr>
<th>Event</th>
<th>Other fields</th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>workflow-started</code></td>
<td>None</td>
<td>The first execution of an instance began</td>
</tr>
<tr>
<td><code>workflow-resumed</code></td>
<td><code>run</code></td>
<td>A later execution began: after a wait, a sleep, a retry or a crash</td>
</tr>
<tr>
<td><code>workflow-suspended</code></td>
<td><code>wakeAt</code>, <code>waits</code></td>
<td>An execution parked the instance</td>
</tr>
<tr>
<td><code>step-completed</code></td>
<td><code>step</code>, <code>attempt</code>, <code>durationMs</code></td>
<td>A step attempt succeeded</td>
</tr>
<tr>
<td><code>step-failed</code></td>
<td><code>step</code>, <code>attempt</code>, <code>error</code>, <code>retryAt</code></td>
<td>A step attempt failed; <code>retryAt</code> is <code>null</code> when the step gave up</td>
</tr>
<tr>
<td><code>signal-received</code></td>
<td><code>wait</code>, <code>signal</code>, <code>signalId</code></td>
<td>A wait took a signal</td>
</tr>
<tr>
<td><code>signal-timed-out</code></td>
<td><code>wait</code>, <code>signal</code></td>
<td>A wait's deadline passed without a matching signal</td>
</tr>
<tr>
<td><code>workflow-compensating</code></td>
<td><code>error</code></td>
<td>The instance failed or was cancelled, and starts undoing</td>
</tr>
<tr>
<td><code>step-compensated</code></td>
<td><code>step</code>, <code>attempt</code></td>
<td>A step's compensation completed</td>
</tr>
<tr>
<td><code>workflow-completed</code></td>
<td><code>output</code></td>
<td>The instance completed</td>
</tr>
<tr>
<td><code>workflow-failed</code></td>
<td><code>error</code></td>
<td>The instance failed, after its compensations ran</td>
</tr>
<tr>
<td><code>workflow-cancelled</code></td>
<td><code>error</code></td>
<td>The instance was cancelled, after its compensations ran; <code>error.message</code> is the reason</td>
</tr>
<tr>
<td><code>workflow-compensation-failed</code></td>
<td><code>error</code></td>
<td>A compensation gave up halfway. Needs a person</td>
</tr>
<tr>
<td><code>journal-large</code></td>
<td><code>entries</code>, <code>bytes</code></td>
<td>The journal reached <code>journal.warnEntries</code> or <code>journal.warnBytes</code>; once per instance</td>
</tr>
<tr>
<td><code>workflow-retried</code></td>
<td><code>from</code>, <code>error</code></td>
<td><code>retry()</code> reopened a <code>failed</code> or <code>compensation_failed</code> instance; <code>error</code> is the one it had</td>
</tr>
<tr>
<td><code>workflow-deleted</code></td>
<td><code>status</code></td>
<td><code>delete()</code> removed an instance; <code>status</code> is the one it had</td>
</tr>
<tr>
<td><code>custom-status</code></td>
<td><code>status</code></td>
<td>A write changed the instance's custom status</td>
</tr>
<tr>
<td><code>child-started</code></td>
<td><code>child</code>, <code>childWorkflow</code>, <code>childVersion</code></td>
<td>The instance started a child</td>
</tr>
<tr>
<td><code>schedule-skipped</code></td>
<td><code>reason</code> (<code>'missed'</code> or <code>'overlap'</code>), <code>from</code>, <code>to</code></td>
<td>A schedule passed over occurrences. Its <code>id</code> is the schedule's</td>
</tr>
</tbody></table>
<p>An instance maps onto one trace, whichever processes run it over its days or weeks, so key the trace by the instance <code>id</code>. The instance is the root span, from <code>workflow-started</code> to its final event (<code>workflow-completed</code>, <code>workflow-failed</code>, <code>workflow-cancelled</code> or <code>workflow-compensation-failed</code>). Each execution is a child span, from <code>workflow-started</code> or <code>workflow-resumed</code> to <code>workflow-suspended</code> or the final event. Each step attempt is a span inside it that ends at <code>step-completed</code>, whose <code>durationMs</code> gives its start, or at <code>step-failed</code>. The other events are events on the execution's span. Tracing tools subscribe to the diagnostics channels, so this needs no code in your application.</p>
<h3 id="errors">Errors</h3>
<p>The package's errors extend <code>WorkflowError</code>, except the two that are control flow or yours to throw. The ones found on a failed instance are there by name, in its <code>error</code>.</p>
<table>
<thead>
<tr>
<th>Error</th>
<th>HTTP status</th>
<th>Raised when</th>
</tr>
</thead>
<tbody><tr>
<td><code>WorkflowIdConflictError</code></td>
<td><code>409</code></td>
<td><code>start()</code> with an existing id, but a different workflow or input, <code>signal()</code> with an <code>id</code> already used for the same signal with another key, or <code>startChild()</code> with an id that another workflow, parent or input uses</td>
</tr>
<tr>
<td><code>WorkflowNotFoundError</code></td>
<td><code>404</code></td>
<td><code>cancel()</code>, <code>terminate()</code>, <code>retry()</code>, <code>delete()</code> or <code>result()</code> of an unknown id, a schedule method with an unknown schedule id, or <code>start()</code> or a schedule's <code>trigger()</code> of a workflow this application can't resolve</td>
</tr>
<tr>
<td><code>WorkflowStateError</code></td>
<td><code>409</code></td>
<td><code>retry()</code> of an instance that isn't <code>failed</code> or <code>compensation_failed</code>, or whose compensations ran; <code>delete()</code> of an unfinished instance without <code>force</code>; either racing another change to the instance; <code>upsert()</code> or <code>remove()</code> of a declared schedule</td>
</tr>
<tr>
<td><code>NonRetryableStepError</code></td>
<td>None</td>
<td>You throw it from a step to fail the step without retrying</td>
</tr>
<tr>
<td><code>StepFailedError</code></td>
<td>None</td>
<td>Inside <code>run()</code>, a step gave up; <code>step</code>, <code>attempts</code>, and the original error's name and message as <code>cause</code></td>
</tr>
<tr>
<td><code>StepTimeoutError</code></td>
<td>None</td>
<td>A step attempt ran past its <code>timeout</code> or <code>heartbeatTimeout</code>. Retried</td>
</tr>
<tr>
<td><code>WorkflowFailedError</code></td>
<td>None</td>
<td><code>ctx.fail()</code> failed the instance. Also what <code>result()</code> and <code>startAndWait()</code> reject with for an instance that ended without completing, with its <code>instanceId</code>, its <code>status</code> and its error as <code>cause</code></td>
</tr>
<tr>
<td><code>ChildWorkflowFailedError</code></td>
<td>None</td>
<td>A child failed, was cancelled or was terminated: what <code>ctx.executeChild()</code> and a child's <code>result()</code> throw in the parent, with the child's <code>workflow</code>, <code>instanceId</code>, <code>status</code> and error as <code>cause</code>. Extends <code>WorkflowFailedError</code></td>
</tr>
<tr>
<td><code>WorkflowResultTimeoutError</code></td>
<td>None</td>
<td><code>result()</code> or <code>startAndWait()</code> waited past its <code>timeout</code>, with the <code>instanceId</code> and <code>timeoutMs</code>. The instance keeps running</td>
</tr>
<tr>
<td><code>WorkflowDefinitionError</code></td>
<td>None</td>
<td>A name used twice in one run, or a <code>ctx</code> call inside a step. The instance fails without compensation</td>
</tr>
<tr>
<td><code>WorkflowNonDeterminismError</code></td>
<td>None</td>
<td>A deploy renamed, removed or reordered steps that running instances journaled. Extends <code>WorkflowDefinitionError</code>. <a href="#/reliability/workflows#deploy-changes-safely">Deploy changes safely</a></td>
</tr>
<tr>
<td><code>WorkflowInterrupt</code></td>
<td>None</td>
<td>The engine's control flow (a suspension, a cancel). Rethrow it; <code>isWorkflowInterrupt()</code> identifies it</td>
</tr>
<tr>
<td><code>WorkflowTimeoutError</code></td>
<td>None</td>
<td>Only by name, on an instance that ran past its run timeout: it compensated and failed</td>
</tr>
<tr>
<td><code>WorkflowCancelledError</code></td>
<td>None</td>
<td>Only by name, on a cancelled instance: its message is the reason</td>
</tr>
<tr>
<td><code>WorkflowTerminatedError</code></td>
<td>None</td>
<td>Only by name, on a terminated instance, which ends as <code>cancelled</code>: its message is the reason</td>
</tr>
<tr>
<td><code>WorkflowDeletedError</code></td>
<td>None</td>
<td>Only by name, as the cause of a parent's <code>ChildWorkflowFailedError</code>, when <code>delete()</code> with <code>force</code> removed the child before it ended</td>
</tr>
<tr>
<td><code>WorkflowJournalLimitError</code></td>
<td>None</td>
<td>Only by name, on an instance whose journal reached <code>journal.maxEntries</code> or <code>journal.maxBytes</code>: it compensated and failed</td>
</tr>
<tr>
<td><code>WorkflowSchemaError</code></td>
<td>None</td>
<td>The schema of <code>PostgresWorkflowStore</code> or <code>MySqlWorkflowStore</code> is behind the package's migrations while <code>migrate</code> is off, or applying them failed (<code>cause</code>; on MySQL, the message names the statement where the next run resumes): startup and every call fail until it's fixed. With the <code>schema</code>, its <code>version</code> and the <code>requiredVersion</code>. From <code>@nestjs/workflows/postgres</code> and <code>@nestjs/workflows/mysql</code></td>
</tr>
</tbody></table>
<p><code>MySqlWorkflowStore</code> also rejects an id, name or key longer than its column with a <code>RangeError</code>, before any SQL (<a href="#/reliability/workflows#mysql-store">MySQL store</a>). A deadlock in your transaction reaches you as MySQL's error 1213, which the store doesn't retry, since it rolled back your writes too.</p>
`
})
